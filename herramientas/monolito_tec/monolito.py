# -*- coding: utf-8 -*-
"""Convierte contenido/semanaN_tec4_p1.json al motor «monolito» de las clases de Aritmética P1
(panel lateral, nota, vidas, ARIA...) cambiando solo paleta, íconos y contenido."""
import json, re, sys, html, os, base64
sys.path.insert(0, os.path.dirname(__file__))
from scan import find_const, find_func
from memoria_parche import ICONOS_JS

REPO = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
# Plantilla congelada: es la clase semana8_mat4_p1 de Aritmética (motor y diseño del Aula). No se edita a mano.
TPL = open(os.path.join(REPO, 'recursos', 'plantillas', 'monolito-base-p1.html'), encoding='utf-8').read()
IMGP = '../../recursos/imagenes/'

def uri(ruta_rel, base_dir):
    """Incrusta una imagen como data URI (así la clase pesa y funciona sin cargar archivos sueltos)."""
    f = os.path.normpath(os.path.join(base_dir, ruta_rel))
    if not os.path.exists(f):
        return ruta_rel
    mime = {'.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg'}.get(os.path.splitext(f)[1].lower(), 'application/octet-stream')
    return f'data:{mime};base64,' + base64.b64encode(open(f, 'rb').read()).decode()

def E(x):  # texto seguro para HTML dentro de plantilla JS
    return html.escape(str(x), quote=False).replace('`', "'").replace('${', '$ {').replace('\\', '/')

def J(o):
    return json.dumps(o, ensure_ascii=False)

def strip_pre(t):  # «Misión 1 · Título» -> «Título»
    return re.sub(r'^(Misión\s*\d+\s*·\s*|Quiz\s*\d+\s*·\s*)', '', t).strip()

# ---------- piezas de HTML (mismas clases CSS del motor) ----------
def img_block(src, alt, mw=460):
    return (f'<div style="text-align:center;margin-bottom:14px"><img src="{src}" alt="{E(alt)}" style="max-width:{mw}px;width:100%;border-radius:16px;'
            f'border:3px solid var(--accent);box-shadow:0 6px 18px rgba(10,20,60,.28)"></div>')

def ttag(t, c='gr'):
    return f'<div class="ttag {c}">{E(t)}</div>'

def mc(*ps, last=True):
    inner = ''.join(f'<p style="font-size:{1 if i == 0 else .9}rem;font-weight:{900 if i == 0 else 700};color:var(--{"primary" if i == 0 else "text2"});line-height:1.6;margin-top:{0 if i == 0 else 6}px">{p}</p>' for i, p in enumerate(ps))
    return f'<div class="mc" style="margin-bottom:12px">{inner}</div>'

def guia(img, alt, texto, flip=False):
    st = 'width:120px;height:auto;filter:drop-shadow(0 6px 10px rgba(0,0,0,.35))' + (';transform:scaleX(-1)' if flip else '')
    return (f'<div style="display:flex;align-items:center;justify-content:center;gap:16px;flex-wrap:wrap;margin-bottom:14px"><img src="../../recursos/imagenes/guias/{img}" alt="{E(alt)}" style="{st}">'
            f'<div class="mc" style="max-width:400px;margin:0"><p style="font-size:.95rem;font-weight:900;color:var(--primary);line-height:1.6">{texto}</p></div></div>')

def caja(titulo, lineas):
    ps = ''.join(f'<p>{l}</p>' for l in lineas)
    return (f'<div style="background:var(--primary-light);border:3px solid var(--accent);border-radius:12px;padding:12px;margin-bottom:12px"><p style="font-family:var(--font-ui);color:var(--primary-dark);font-size:.82rem;margin-bottom:8px">{titulo}</p>'
            f'<div style="font-size:.86rem;line-height:2;color:var(--text2)">{ps}</div></div>')

ESTR = ['estrella_dorada', 'rayo_dorado', 'gema_verde_diamante']
def reto(q, resp, k=0):
    return (f'<details style="background:linear-gradient(135deg,#1B2B6B,#3B1F7A);border:3px solid var(--gold);border-radius:14px;padding:10px 14px;margin:10px 0 14px;color:#fff"><summary style="cursor:pointer;font-family:var(--font-ui);font-size:.9rem;list-style:none">'
            f'<img src="../../recursos/imagenes/juego-ninja/objetos-comunes/{ESTR[k % 3]}.webp" alt="" style="width:28px;height:28px;vertical-align:middle;margin-right:8px">Mini-reto de Sakura <span style="color:var(--gold)">— toca para jugar</span></summary>'
            f'<p style="font-size:.92rem;font-weight:800;margin:10px 0 6px;line-height:1.5">{E(q)}</p><p style="font-size:.86rem;background:rgba(255,255,255,.14);border-radius:10px;padding:8px 10px;line-height:1.5">✅ <strong>Respuesta:</strong> {E(resp)}</p></details>')

def body(s):
    return '   body: () => `' + s + '`}'

def slide(sid, tipo, title, extra='', cuerpo=None):
    h = f"  {{id:'{sid}', type:'{tipo}', title:{J(title)}{extra}"
    if cuerpo is None:
        return h + '},'
    return h + ',\n' + body(cuerpo) + ','

def preguntas(qs, pre, ctx_icon):
    out = []
    for i, q in enumerate(qs):
        out.append({'id': f'{pre}_{i+1}', 'contexto': f'{ctx_icon} {q.get("ctx", "Pregunta")}.', 'pregunta': '❓ ' + q['p'],
                    'opciones': [{'id': 'abcd'[k], 'texto': o[0], 'correcta': bool(o[1])} for k, o in enumerate(q['ops'])],
                    'retro': q['retro']})
    return out

def qs_from(slide_q):
    r = []
    for q in slide_q['preguntas']:
        r.append({'p': q['enunciado'], 'ops': [(o['texto'], o['correcta']) for o in q['opciones']], 'retro': q.get('retroalimentacion') or 'Revisa el paso a paso de la clase.',
                  'ctx': {'recordar': 'Recordar', 'comprender': 'Comprender', 'aplicar': 'Aplicar', 'analizar': 'Analizar'}.get(q.get('nivel'), 'Pregunta')})
    return r

def qs_from_rel(items, tope):
    r = []
    for it in items[:tope]:
        ok = it['correcta']  # 0 = cierto, 1 = falso
        r.append({'p': f'¿Es cierta esta frase? «{it["texto"]}»', 'ops': [('Cierto', ok == 0), ('Falso', ok == 1)], 'retro': it['porQue'], 'ctx': 'Cierto o falso'})
    return r

# ---------- reemplazos en la plantilla ----------
def rep_const(t, name, nuevo):
    a, b = find_const(t, name)
    return t[:a] + nuevo + t[b:]

def rep_func(t, name, nuevo):
    a, b = find_func(t, name)
    return t[:a] + nuevo + t[b:]

def sub1(t, a, b, count=1):
    assert t.count(a) >= 1, ('no encontrado', a[:80])
    return t.replace(a, b) if count == 0 else t.replace(a, b, count)

def build(c, cuad, mini=None, area_label='Tecnología e Informática'):
    """c: dict del JSON; cuad: (tema, teoria[], ejemplo, taller[], formulas) del cuaderno."""
    M = c['meta']; n = M['semana']; S = c['slides']
    by = lambda tp: [s for s in S if s['type'] == tp]
    infos, quizzes, evalf = by('info'), by('quiz'), by('evalFinal')
    ico = M['cofres'][0]['icono'] if M.get('cofres') else '💻'
    titulo = M['titulo']; h1 = strip_pre(c.get('h1', titulo)).replace('Misión:', '').strip().capitalize()
    mision = [s for s in S if s['type'] == 'intro'][0].get('mision', [])
    t = TPL
    for inf in infos:
        inf['imagen'] = inf.get('imagen') or inf.get('aria') or '../../recursos/imagenes/guias/sakura-saludo.webp'
        inf['alt'] = inf.get('alt') or strip_pre(inf['titulo'])
        if not inf.get('pasos'):
            fr = [x.strip() for x in re.split(r'(?<=[.!?])\s+', inf['texto']) if x.strip()]
            inf['pasos'] = [{'t': strip_pre(inf['titulo']), 'd': fr[0] if fr else inf['texto'], 'ej': inf.get('ejemplo', '')}]
        for p in inf['pasos']:
            p.setdefault('ej', p.get('ejemplo', ''))

    # ===== IMG =====
    keys = ['t_a', 't_b', 't_c', 't_d', 't_e', 't_f']
    ban = os.path.join(REPO, 'recursos', 'imagenes', 'tec4-p1', 'banners')
    imgs = {}
    for i in range(6):
        bp = os.path.join(ban, f's{n}-{i+1}.png')
        if os.path.exists(bp):
            imgs[keys[i]] = uri(os.path.relpath(bp, os.path.join(REPO, 'periodo-1', 'tecnologia-4')), os.path.join(REPO, 'periodo-1', 'tecnologia-4'))
        elif i < len(infos):
            imgs[keys[i]] = infos[i]['imagen']
    base = ['chip_pieza_correcta', 'chip_sigue_armando', 'char_robot', 'logo_lockup']
    a, b = find_const(t, 'IMG'); bloque = t[a:b]
    keep = [l for l in bloque.split('\n') if any(l.strip().startswith(k + ':') for k in base)]
    lines = [l.rstrip(',') for l in keep] + [f'  {k}: {J(v)}' for k, v in imgs.items()]
    ultima = [k for k in keys if k in imgs][-1]
    t = rep_const(t, 'IMG', 'const IMG = {\n' + ',\n'.join(lines) + '\n};\nIMG.t_titulo = IMG.t_a; IMG.t_mapa = IMG.t_c || IMG.t_a; IMG.t_meta = IMG.' + ultima + ';')
    IK = lambda i: f'${{IMG.{keys[min(i, len([k for k in keys if k in imgs]) - 1)]}}}'
    HAY = len([k for k in keys if k in imgs])

    # ===== datos simples =====
    t = rep_const(t, 'SEMANA_NUM', f'const SEMANA_NUM = {n};')
    t = rep_const(t, 'AVATARES_TEMA', f"const AVATARES_TEMA = {J([ico, '🥷', '🦊', '💻'])};")
    t = rep_const(t, 'SORPRESAS_CARTA', 'const SORPRESAS_CARTA = ' + J([
        {'tipo': 'xp', 'valor': 15, 'texto': f'¡Vas muy bien en «{titulo}»! +15 XP de regalo ⭐'},
        {'tipo': 'mensaje', 'texto': f'¡Sigue así! Cada acierto te acerca al reto final {ico}'},
        {'tipo': 'accesorio', 'valor': '💎', 'texto': '¡Ganaste una gema para tu avatar! 💎'}]) + ';')
    t = rep_const(t, 'INDEX_URL', "const INDEX_URL = './index_tecnologia4_p1.html';")
    pasos = [p for inf in infos for p in inf['pasos']]
    t = rep_const(t, 'CLASE_META', 'const CLASE_META = ' + J({'materia': area_label, 'grado': '4°', 'tema': titulo,
        'objetivo': f'Hoy vas a trabajar «{titulo}» con retos, juegos y quizzes, con Sakura y Antarez como guías.'}) + ';')
    glos = []
    for inf in infos:
        for p in inf['pasos'][:2]:
            glos.append({'termino': p['t'], 'definicion': p['d']})
    t = rep_const(t, 'GLOSARIO', 'const GLOSARIO = ' + J(glos[:9]) + ';')
    taller = list(cuad[3]) if cuad else []
    ejs = [{'enunciado': f'{["✏️", "🧩", "📝", "🔍", "🎨"][i % 5]} {x}', 'slideEjemplo': [5, 6, 11, 6, 5][i % 5]} for i, x in enumerate(taller[:5])]
    t = rep_const(t, 'CUADERNO2_EJS', 'const CUADERNO2_EJS = ' + J(ejs) + ';')
    orales = [s['prompts'][0] for s in by('abierta') if s.get('prompts')] + [inf['previa']['q'] for inf in infos]
    t = rep_const(t, 'PREGUNTAS_ORALES', 'const PREGUNTAS_ORALES = ' + J(orales[:5]) + ';')

    # ===== quizzes =====
    q1 = qs_from(quizzes[0]) + (qs_from(quizzes[1]) if len(quizzes) > 1 else [])
    rel = [s for s in by('relampago')]
    relitems = rel[0]['items'] if rel else []
    q2 = (qs_from(quizzes[2]) if len(quizzes) > 2 else []) + qs_from_rel(relitems, 3)
    qf = qs_from(evalf[0]) + qs_from_rel(relitems[3:], 4)
    n1, n2, nf = len(q1), len(q2), len(qf)
    t = rep_const(t, 'EVAL_CONFIG', f"const EVAL_CONFIG = {{\n  quiz1:    {{ nombre:'Quiz 1',           preguntas:{n1}  }},\n  quiz2:    {{ nombre:'Quiz 2',           preguntas:{n2}  }},\n  evalFinal:{{ nombre:'Evaluación Final', preguntas:{nf} }}\n}};")
    t = rep_const(t, 'TOTAL_PREGS', f'const TOTAL_PREGS = {n1+n2+nf};')

    # ===== slides de lectura =====
    cal = [s for s in S if s['type'] == 'tf']
    recap = ''.join(f'<p style="font-size:.9rem;line-height:1.6;margin:6px 0;color:var(--text2)">{"✅ <strong>Cierto</strong>" if it["v"] else "❌ <strong>Falso</strong>"}: {E(it["t"])} <em>{E(it["porQue"])}</em></p>' for it in (cal[0]['items'] if cal else []))
    g = len(infos); tamp = max(1, -(-g // 3))
    grupos = [infos[i:i + tamp] for i in range(0, g, tamp)][:3]
    while len(grupos) < 3: grupos.append(grupos[-1])

    def cuerpo_grupo(gr, k0):
        out = ''
        for j, inf in enumerate(gr):
            gi = infos.index(inf)
            pas = ''.join(f'<p style="font-size:.88rem;line-height:1.7;margin-top:4px">{"①②③④"[x]} <strong>{E(p["t"])}</strong>: {E(p["d"])} <em style="color:var(--muted)">(Ej.: {E(p["ej"])})</em></p>' for x, p in enumerate(inf['pasos'][:4]))
            out += img_block(IK(gi), inf['alt'], 460 if j == 0 else 440)
            out += ttag(strip_pre(inf['titulo']).upper(), 'gr' if j % 2 == 0 else 'gd')
            out += mc(E(inf['texto']), 'Ejemplo: ' + E(inf['ejemplo'])) + pas + '<div style="height:8px"></div>'
        pv = gr[-1]['previa']
        out += reto(pv['q'], pv['ops'][pv['ok']] + ' ' + pv['porQue'], k0)
        return out

    s1 = guia('sakura-saludo.webp', 'Sakura, tu guía ninja', f'¡Hola! Soy <strong>Sakura</strong>. Antes de empezar «{E(titulo)}», recordemos lo que ya sabemos.') + \
        (f'<div class="mc" style="margin-bottom:12px">{recap}</div>' if recap else '') + \
        (reto(cal[0]['items'][0]['t'], ('Cierto. ' if cal[0]['items'][0]['v'] else 'Falso. ') + cal[0]['items'][0]['porQue'], 0) if cal else '')
    obj = ''.join(f'<p>{E(x)}</p>' for x in mision)
    s2 = ttag(f'{ico} MISIÓN DE LA SEMANA', 'gr') + mc(f'Entramos a <strong>{E(h1)}</strong> con <strong>Sakura</strong> y <strong>Antarez</strong>. Hoy aprenderás «{E(titulo)}» y lo pondrás a prueba con retos y juegos.') + \
        f'<div style="background:var(--primary-light);border:3px solid var(--accent);border-radius:12px;padding:12px;margin-bottom:12px"><p style="font-family:var(--font-ui);color:var(--primary-dark);font-size:.82rem;margin-bottom:8px">🎯 En esta semana vamos a:</p><div style="font-size:.86rem;line-height:2;color:var(--text2)">{obj}</div></div>' + \
        guia('antarez-celebra2.webp', 'Antarez, tu guía ninja', '¡Soy <strong>Antarez</strong>! Cada acierto te da <strong>⭐ estrellas</strong>, <strong>💎 gemas</strong> y <strong>❤️ vidas</strong>. ¡Vamos!')
    s3 = mc(f'Marca la hoja con estilo <strong>ninja</strong>: un {ico}, una gema o un rayo en una esquina.') + \
        caja('✏️ TU MARCADO DEBE INCLUIR:', [f'① Título: <strong>SEMANA {n} — {E(titulo.upper())}</strong>', '② Área y período: <strong>TECNOLOGÍA E INFORMÁTICA — 4° PERÍODO 1</strong>', '③ Tu nombre completo y el grado', f'④ Decóralo con un {ico}, una gema o un rayo ninja']) + \
        '<div style="display:flex;justify-content:center;gap:18px;margin:6px 0 12px">' + ''.join(f'<img src="../../recursos/imagenes/juego-ninja/objetos-comunes/{x}.webp" alt="" style="height:56px">' for x in ESTR) + '</div>'
    s4, s5, s6 = (cuerpo_grupo(grupos[i], i) for i in range(3))
    ord_ = by('ordenar')
    pasos_o = ''
    if ord_:
        pasos_o = ''.join(f'<p style="font-size:.95rem;font-weight:800;margin:6px 0;color:var(--primary-dark)">{"①②③④⑤⑥"[i]} {E(x)}</p>' for i, x in enumerate(ord_[0]['items']))
    hechos = ''.join(f'<p style="font-size:.88rem;line-height:1.6;margin:4px 0;color:var(--text2)">{"✅" if it["correcta"] == 0 else "❌"} {E(it["texto"])}: <em>{E(it["porQue"])}</em></p>' for it in relitems[:4])
    s11 = img_block(IK(4 if HAY >= 5 else min(3, g - 1)), infos[min(3, g - 1)]['alt'], 440) + ttag('🪜 EL ORDEN IMPORTA', 'gd') + \
        mc(E(ord_[0]['instruccion']) if ord_ else 'Repasa el orden de los pasos.', E(ord_[0]['porQue']) if ord_ else '') + (f'<div class="mc" style="margin-bottom:12px">{pasos_o}</div>' if pasos_o else '') + \
        (ttag('🔎 DATOS CLAVE', 'gr') + f'<div class="mc" style="margin-bottom:12px">{hechos}</div>' if hechos else '')
    tareas = ''.join(f'<p>{["✏️", "🧩", "📝", "🔍", "🎨"][i % 5]} {E(x)}</p>' for i, x in enumerate(taller[:5]))
    ab = by('abierta')
    s14 = img_block(IK(5 if HAY >= 6 else 0), infos[0]['alt'], 440) + ttag('🏡 PARA TU CUADERNO', 'gr') + caja('📝 Taller de la semana:', [x.replace('✏️ ', '') for x in [tareas]] if False else [f'{["✏️", "🧩", "📝", "🔍", "🎨"][i % 5]} {E(x)}' for i, x in enumerate(taller[:5])]) + \
        (mc('🗣️ Cuéntaselo a tu familia: ' + E(ab[0]['prompts'][0])) if ab else '')

    infos_sl = [
        slide('s1', 'info', '🔁 Recordamos lo de la clase anterior', cuerpo=s1),
        slide('s2', 'info', '🥷 ¿Qué vamos a hacer esta semana?', cuerpo=s2),
        slide('s3', 'info', '🎨 Así marcamos tu cuaderno esta semana', cuerpo=s3),
        slide('s4', 'info', f'{ico} {strip_pre(grupos[0][0]["titulo"])}', cuerpo=s4),
        slide('s5', 'info', f'🧩 {strip_pre(grupos[1][0]["titulo"])}', cuerpo=s5),
        slide('s6', 'info', f'🚀 {strip_pre(grupos[2][0]["titulo"])}', cuerpo=s6),
    ]
    sl_txt = ['const SL = [',
              f"  {{id:'s0', type:'intro', title:{J(f'{ico} Semana {n} — {h1}')}, obj:{J(M.get('tema_obj') or ('Aprender «' + titulo + '» con retos, juegos y quizzes, guiados por Sakura y Antarez.'))}}},",
              infos_sl[0], infos_sl[1], infos_sl[2], infos_sl[3], infos_sl[4], infos_sl[5],
              slide('s7', 'interactive', f'🧭 Explorador: {h1}'),
              slide('s8', 'quiz', f'📝 Quiz 1 — {titulo}', extra=f', qKey:"quiz1",\n    preguntas:{J(preguntas(q1, "q1", "📌"))}'),
              slide('s9', 'drag', '🧮 Actividad: ¡Clasifica!'),
              slide('s10', 'fill', '✏️ Completa las frases'),
              slide('s11', 'info', f'🪜 El orden y los datos clave', cuerpo=s11),
              slide('s12', 'match', '🔗 Conecta: Idea ↔ Ejemplo'),
              slide('s13', 'quiz', f'📝 Quiz 2 — {titulo}', extra=f', qKey:"quiz2",\n    preguntas:{J(preguntas(q2, "q2", "📌"))}'),
              slide('s14', 'info', '🏡 Para reforzar en casa', cuerpo=s14),
              slide('s15', 'repaso', f'🗺️ Mapa Mental — {titulo}'),
              slide('s16', 'repaso2', f'📊 Tabla Comparativa — {titulo}'),
              slide('s17', 'wordsearch', '🔍 Sopa de Letras'),
              slide('s18', 'slot', '🎰 Máquina Ninja — Ruleta de Retos'),
              slide('s19', 'quiz', f'🏆 Evaluación Final — {titulo}', extra=f', qKey:"evalFinal",\n    preguntas:{J(preguntas(qf, "qf", "🏁"))}'),
              slide('s20', 'final', f'🏆 ¡{h1} — Semana {n} Completada!'),
              '];']
    a, b = find_const(t, 'SL')
    t = t[:a] + '\n'.join(sl_txt) + t[b:]

    # ===== barra lateral =====
    nm = [f'👋 Bienvenida', '🔁 Recordamos', '🥷 Qué Haremos', '🎨 Marcar el Cuaderno', f'{ico} Primeros Pasos', '🧩 Seguimos', '🚀 Último Tema', '🧭 Explorador',
          '📝 Quiz 1', '🧮 Clasifica', '✏️ Completa', '🪜 El Orden', '🔗 Conecta Pares', '📝 Quiz 2', '🏡 Refuerzo en Casa', '🗺️ Mapa Mental', '📊 Tabla Comparativa',
          '🔍 Sopa de Letras', '🎰 Ruleta de Retos', '🏆 Evaluación Final', '🎉 ¡Misión Cumplida!']
    tp = ['intro'] + ['info'] * 6 + ['act', 'quiz', 'act', 'act', 'info', 'act', 'quiz', 'info', 'info', 'info', 'act', 'act', 'quiz', 'final']
    sec = []
    for i, (x, y) in enumerate(zip(nm, tp)):
        d = {'nombre': x, 'rango': [i, i], 'tipo': y}
        if i == 8: d['qKey'] = 'quiz1'
        if i == 13: d['qKey'] = 'quiz2'
        if i == 19: d['qKey'] = 'evalFinal'
        sec.append(J(d))
    t = rep_const(t, 'SIDEBAR_SECS', 'const SIDEBAR_SECS = [' + ',\n'.join(sec) + '\n];')

    # ===== explorador =====
    emo = ['1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣']
    exp = []
    for i, inf in enumerate(infos[:6]):
        p = inf['pasos'][0]
        exp.append({'id': f'e{i}', 'emoji': emo[i], 'nombre': p['t'], 'desc': f'<strong>{E(p["d"])}</strong> Ejemplo: {E(p["ej"])}.'})
    k = 0
    while len(exp) < 6 and k < len(pasos):
        p = pasos[k]; k += 1
        if not any(e['nombre'] == p['t'] for e in exp):
            exp.append({'id': f'e{len(exp)}', 'emoji': emo[len(exp)], 'nombre': p['t'], 'desc': f'<strong>{E(p["d"])}</strong> Ejemplo: {E(p["ej"])}.'})
    t = rep_const(t, 'EXP_ITEMS', 'const EXP_ITEMS = ' + J(exp) + ';')
    ne = len(exp)
    t = sub1(t, '🧭 Toca cada botón del plano de la fábrica para descubrir cómo multiplicar por tres cifras', f'🧭 Toca cada botón para descubrir los pasos de «{E(titulo)}»')
    t = sub1(t, '${abiertos}/6</strong>', '${abiertos}/' + str(ne) + '</strong>')
    t = sub1(t, '🧭 ¿Puedes explicar cada paso con tus palabras?', '🧭 ¿Puedes explicar cada paso con tus palabras?')

    # ===== insignias =====
    t = rep_const(t, 'BADGE_LABELS', 'const BADGE_LABELS = ' + J([f'Explorador: {h1}', 'Maestro Quiz 1', 'Jugador Veloz', 'Maestro Quiz 2', f'Campeón: {h1}'][:5]) + ';')

    # ===== ruleta =====
    car = by('minijuego')
    slot = []
    if car:
        for r in car[0].get('rondas', []):
            slot.append({'pregunta': r['q'], 'opciones': [{'t': o, 'c': i == r['ok']} for i, o in enumerate(r['ops'])], 'retro': r.get('porQue', 'Repasa la clase.')})
    for q in qf:
        if len(slot) >= 5: break
        slot.append({'pregunta': q['p'], 'opciones': [{'t': o[0], 'c': bool(o[1])} for o in q['ops']], 'retro': q['retro']})
    t = rep_const(t, 'SLOT_PREGUNTAS', 'const SLOT_PREGUNTAS = ' + J(slot[:5]) + ';')

    # ===== arrastrar (2 zonas) =====
    dr = by('drag')[0]
    z = dr['zonas'][:2]
    chips = [ch for ch in dr['chips'] if ch['z'] in (z[0]['id'], z[1]['id'])][:8]
    t = rep_const(t, 'DRAG_FRACCIONES', 'const DRAG_FRACCIONES = ' + J([{'id': f'd{i+1}', 'texto': ch['t'], 'tipo': 'propia' if ch['z'] == z[0]['id'] else 'impropia'} for i, ch in enumerate(chips)]) + ';')
    t = sub1(t, '🧮 Arrastra cada multiplicación: ¿es de la fila de UNIDADES o de la fila de CENTENAS/DECENAS?', f'🧮 Arrastra cada elemento a su grupo: {E(z[0]["nombre"])} o {E(z[1]["nombre"])}')
    t = sub1(t, '1️⃣ FILA DE UNIDADES<br><span style="font-size:.68rem;color:var(--muted)">(sin ceros)</span>', f'1️⃣ {E(z[0]["nombre"].upper())}')
    t = sub1(t, 'Suelta aquí las de la fila de UNIDADES', f'Suelta aquí los de {E(z[0]["nombre"])}')
    t = sub1(t, '🪜 DECENAS O CENTENAS<br><span style="font-size:.68rem;color:var(--muted)">(con escalón)</span>', f'2️⃣ {E(z[1]["nombre"].upper())}')
    t = sub1(t, 'Suelta aquí las de DECENAS o CENTENAS', f'Suelta aquí los de {E(z[1]["nombre"])}')

    # ===== completar =====
    fl = by('fill'); fi = []
    for f in fl[:2]:
        for it in f['items']:
            fi.append({'antes': it['antes'].rstrip() + ' ', 'blank': it['ans'][0], 'despues': it['despues'] or '.', 'hint': 'Número' if re.match(r'^[\d.,]+$', it['ans'][0]) else 'Una palabra'})
    t = rep_const(t, 'FILL_EJS', 'const FILL_EJS = ' + J(fi[:4]) + ';')

    # ===== unir =====
    en = by('enlazar')[0]
    t = rep_const(t, 'MATCH_PARES', 'const MATCH_PARES = ' + J([{'izq': p['izq'], 'der': p['der']} for p in en['pares'][:5]]) + ';')

    # ===== sopa =====
    so = by('sopa')[0]['palabras']
    pal = [re.sub(r'[^A-Z]', '', p['palabra'].upper()) for p in so]
    pal = [p for p in pal if 3 <= len(p) <= 10][:5]
    t = rep_const(t, 'WS_PALABRAS', 'const WS_PALABRAS = ' + J(pal).replace('"', "'") + ';')

    # ===== mapa mental y tabla =====
    cols = ['var(--primary)', 'var(--accent2)', 'var(--accent3)']
    cajas = []
    for i, inf in enumerate(infos[:6]):
        p = inf['pasos'][0]
        cajas.append(f'<div class="mapa-box" style="border-color:{cols[i % 3]}"><div class="mapa-titulo" style="color:{cols[i % 3]}">{emo[i]} {E(strip_pre(inf["titulo"]).upper())}</div><p style="font-size:.8rem;color:var(--text2);line-height:1.6">• {E(p["t"])}: {E(p["d"])}<br>• Ej.: {E(p["ej"])}</p></div>')
    filas = ''.join('<div class="g2" style="gap:10px;margin-bottom:10px">' + ''.join(cajas[i:i + 2]) + '</div>' for i in range(0, len(cajas), 2))
    rr = ('function rRepaso(s) {\n  return `<div class="slide-title">${s.title}</div>\n    <p class="slide-sub">🗺️ Organiza en tu mente todo lo que descubriste esta semana</p>\n    <div style="text-align:center;margin-bottom:12px">\n'
          f'      <img src="${{{"IMG.t_mapa"}}}" alt="{E(titulo)}" style="max-width:420px;width:100%;border-radius:16px;border:3px solid var(--accent);margin-bottom:12px">\n'
          f'      <div style="background:var(--primary);color:#fff;border-radius:12px;padding:10px 20px;display:inline-block;font-family:var(--font-ui);font-size:1rem;margin-bottom:14px">{ico} {E(titulo.upper())}</div>\n{filas}\n    </div>`;\n}}')
    t = rep_func(t, 'rRepaso', rr)
    tab = [[f'{i+1}. {strip_pre(inf["titulo"])}', inf['pasos'][0]['d'], inf['pasos'][0]['ej']] for i, inf in enumerate(infos[:6])]
    r2 = ('function rRepaso2(s) {\n  return `<div class="slide-title">${s.title}</div>\n'
          f'    <div style="text-align:center;margin-bottom:14px"><img src="${{IMG.t_a}}" alt="{E(titulo)}" style="max-width:340px;width:100%;border-radius:16px;border:3px solid var(--accent);box-shadow:0 6px 18px rgba(10,20,60,.28)"></div>\n'
          f'    <p class="slide-sub">📊 Repasa «{E(titulo)}» paso a paso</p>\n'
          '    <div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:.82rem"><thead><tr><th style="background:var(--primary);color:#fff;padding:9px 12px;font-family:var(--font-ui)">Tema</th><th style="background:var(--accent2);color:#fff;padding:9px 12px;font-family:var(--font-ui)">Qué recuerdo</th><th style="background:var(--primary-dark);color:#fff;padding:9px 12px;font-family:var(--font-ui)">Ejemplo</th></tr></thead>'
          '<tbody>${' + J([[E(x) for x in f] for f in tab]) + '.map((f,i)=>`<tr style="background:${i%2?\'#fff\':\'var(--primary-light)\'}"><td style="padding:8px 12px;font-weight:900;color:var(--primary-dark)">${f[0]}</td><td style="padding:8px 12px;color:var(--text2)">${f[1]}</td><td style="padding:8px 12px;color:var(--primary);font-weight:800">${f[2]}</td></tr>`).join(\'\')}</tbody></table></div>\n'
          f'    <div class="mc" style="margin-top:10px"><p style="font-family:var(--font-ui);color:var(--primary-dark);font-size:.82rem">📝 Pregunta rápida oral:</p><p style="font-size:.84rem;color:var(--text2);margin-top:4px">{E(orales[0])}</p></div>`;\n}}')
    t = rep_func(t, 'rRepaso2', r2)

    # ===== intro =====
    li = ''.join(f'<p>{E(x)}</p>' for x in mision)
    ri = ('function rIntro(s) {\n  return `<div style="text-align:center;padding:10px 0 20px">\n'
          f'    <img src="${{IMG.t_titulo}}" alt="{E(titulo)}" style="width:420px;max-width:92%;border-radius:18px;margin-bottom:10px;border:3px solid var(--accent);filter:drop-shadow(0 8px 14px rgba(10,20,60,.35));animation:floatY 3s ease-in-out infinite">\n'
          f'    <div class="ttag gd" style="font-size:.9rem;margin-bottom:10px">SEMANA {n} — PERÍODO 1 · TECNOLOGÍA 4°</div>\n'
          f'    <h1 style="font-family:var(--font-ui);font-size:clamp(1.3rem,3vw,2rem);color:var(--primary-dark);margin-bottom:8px">¡{E(h1)}!</h1>\n'
          f'    <p style="font-size:.95rem;color:var(--text2);margin-bottom:18px;line-height:1.7">Hoy trabajamos <strong style="color:var(--primary)">{E(titulo)}</strong> con <strong style="color:var(--accent2)">Sakura</strong> y <strong style="color:var(--accent3)">Antarez</strong>. {ico}</p>\n'
          '    <div style="display:flex;align-items:center;justify-content:center;gap:16px;flex-wrap:wrap;margin-bottom:14px">\n'
          '      <img src="../../recursos/imagenes/guias/sakura-saludo.webp" alt="Sakura, guía ninja" style="width:120px;height:auto;filter:drop-shadow(0 6px 10px rgba(0,0,0,.35))">\n'
          f'      <div class="mc" style="max-width:380px;text-align:left;margin:0">\n        <p style="font-family:var(--font-ui);color:var(--primary-dark);font-size:.9rem;margin-bottom:8px">🎯 Hoy vamos a:</p>\n        <div style="font-size:.85rem;color:var(--text2);line-height:2">{li}</div>\n      </div>\n'
          '      <img src="../../recursos/imagenes/guias/antarez-celebra2.webp" alt="Antarez, guía ninja" style="width:120px;height:auto;transform:scaleX(-1);filter:drop-shadow(0 6px 10px rgba(0,0,0,.35))">\n    </div>\n'
          '    <p style="font-size:.78rem;color:var(--muted);margin-top:8px">👤 Hola, <strong>${studentName||\'Explorador/a\'}</strong> — Grupo ${studentGrupo} · IE Simón Bolívar · Profe Luis</p>\n    ${renderSelectorAvatar()}\n  </div>`;\n}')
    t = rep_func(t, 'rIntro', ri)

    # ===== pantalla final =====
    a, b = find_func(t, 'rFinal'); fn = t[a:b]
    fn = fn.replace('IMG.t_meta_final_s8', 'IMG.t_meta').replace('¡Fábrica de Juguetes dominada!', E(h1))
    fn = fn.replace('PERÍODO 1 · ARITMÉTICA 4°', 'PERÍODO 1 · TECNOLOGÍA 4°')
    fn = fn.replace('¡${nombre}, eres un campeón de la Fábrica de Juguetes!', f'¡${{nombre}}, eres un campeón de «{E(h1)}»!')
    fn = fn.replace('¡Dominas la multiplicación por tres cifras!', f'¡Dominas «{E(titulo)}»!')
    fn = fn.replace('${q1ok}/8', '${q1ok}/' + str(n1)).replace('${q2ok}/8', '${q2ok}/' + str(n2)).replace('${efok}/14', '${efok}/' + str(nf)).replace('${aciertos}/30', '${aciertos}/' + str(n1 + n2 + nf))
    fn = fn.replace('Período 1 · Semana 8', f'Período 1 · Semana {n}')
    t = t[:a] + fn + t[b:]

    # ===== textos sueltos del motor que mencionaban la clase de Aritmética =====
    def swap_line(t, needle, nueva):
        ls = t.split('\n'); ix = [i for i, l in enumerate(ls) if needle in l]
        assert len(ix) == 1, (needle[:60], len(ix))
        ls[ix[0]] = nueva
        return '\n'.join(ls)
    teo = [re.sub(r'\*\*(.+?)\*\*', r'\1', x) for x in (cuad[1] if cuad else [])]
    conc = []
    for raw, limpio in zip(cuad[1] if cuad else [], teo):
        m = re.match(r'\*\*(.+?)\*\*', raw)
        conc.append({'titulo': ('📌 ' + (m.group(1).strip(': ') if m else limpio.split('.')[0][:40])), 'definicion': limpio})
    t = swap_line(t, 'const conceptos=[', '  const conceptos=' + J(conc[:5]) + ';')
    t = swap_line(t, '<title>Semana 8', f'<title>Semana {n} · {E(titulo)} · Tecnología 4° · Período 1</title>')
    t = swap_line(t, '<div class="hud-title">', f'<div class="hud-title">{ico} {E(titulo)}</div>')
    t = sub1(t, '<p class="agenda-titulo">🧸 Multiplicación por 3 Cifras y Problemas</p>', f'<p class="agenda-titulo">{ico} {E(titulo)}</p>')
    ej_txt = E(cuad[2]) if cuad else ''
    t = swap_line(t, 'EJEMPLO RESUELTO PASO A PASO:</p><p', f'        <p style="font-family:var(--font-ui);color:var(--primary-dark);font-size:.82rem;margin-bottom:6px">✏️ EJEMPLO:</p><p style="font-size:.82rem;color:var(--text2);line-height:1.7">{ej_txt}</p>')
    t = sub1(t, '¿Qué aprendí hoy sobre multiplicar por tres cifras y los problemas de proporcionalidad?', f'¿Qué aprendí hoy sobre {E(titulo)}?')
    t = sub1(t, 'Hoy aprendí que al multiplicar por tres cifras hago... Un problema de proporcionalidad es...', 'Hoy aprendí que... Lo que más me gustó fue...')
    a0 = t.index('CONCEPTOS CLAVE:\n'); a1 = t.index('Lo que aprendí: ${st.acts')
    bl = 'CONCEPTOS CLAVE:\n' + ''.join(f'• {c["definicion"]}\n' for c in conc[:5]).replace('`', "'") + '\nEJEMPLO:\n' + (cuad[2] if cuad else '').replace('`', "'") + '\n\n'
    t = t[:a0] + bl + t[a1:]
    t = re.sub(r'Tema: Multiplicación por 3 Cifras y Problemas[^\n]*', f'Tema: {titulo}', t)
    t = swap_line(t, "if(['quiz','evalFinal'].includes(s.type)) pista=", "    if(['quiz','evalFinal'].includes(s.type)) pista='Revisa los slides anteriores: ahí están los ejemplos y los pasos de la clase.';")
    t = swap_line(t, "else if(s.type==='drag') pista=", "    else if(s.type==='drag') pista='Pregúntate: ¿a cuál de los dos grupos pertenece cada elemento y por qué?';")
    t = sub1(t, 'Úsala para verificar tus multiplicaciones', 'Úsala para verificar tus cuentas')
    t = sub1(t, '<br>Multiplicación por 3 Cifras y Problemas</p>', f'<br>{E(titulo)}</p>')
    t = sub1(t, 'La misión de la fábrica sigue aquí', 'La misión sigue aquí')
    t = sub1(t, 'Demuestra que sabes multiplicar por tres cifras', 'Demuestra lo que aprendiste')
    t = sub1(t, 'Se nota tu esfuerzo con la multiplicación por tres cifras', 'Se nota tu esfuerzo en esta clase')
    t = sub1(t, 'es de la fila de UNIDADES', f'es de «{E(z[0]["nombre"])}»')
    t = sub1(t, 'es de una fila con ESCALÓN', f'es de «{E(z[1]["nombre"])}»')
    t = sub1(t, 'IMG.t_reto8', 'IMG.t_meta'); t = sub1(t, 'Antarez frente al Zorro Jefe: ¡reto final!', '¡Reto final!')
    t = sub1(t, 'IMG.t_tres_filas', 'IMG.t_b', 0); t = sub1(t, 'Multiplicación de 245 por 136 con tres filas', E(titulo), 0)
    t = sub1(t, 'sobre multiplicación por 3 cifras y problemas', f'sobre «{E(titulo)}»')
    t = sub1(t, 'Completa las cuentas de la fábrica y verifícalas', 'Completa las frases y verifícalas')
    t = sub1(t, 'multiplicación por tres cifras y proporcionalidad directa grado 4 primaria', f'{E(titulo)} tecnología grado 4 primaria')
    for viejo, nuevo in [('Explorador de la Fábrica', f'Explorador: {h1}'), ('Campeón de la Fábrica', f'Campeón: {h1}'), ('Fabricante Veloz', 'Jugador Veloz')]:
        t = t.replace(viejo, nuevo)
    for viejo, nuevo in [('mat4p1_', 'tec4p1_'), ('mat4_logros_', 'tec4_logros_'), ('mat_4_', 'tec_4_'), ('MAT4_SCORE', 'TEC4_SCORE'), ('Aula de Aritmética 4°', 'Aula de Tecnología 4°'),
                         ('ARITMÉTICA 4°', 'TECNOLOGÍA 4°'), ('Aritmética 4°', 'Tecnología 4°'), ('SINCRONIZACIÓN CON INDEX ARITMÉTICA', 'SINCRONIZACIÓN CON INDEX TECNOLOGÍA')]:
        t = t.replace(viejo, nuevo)

    t = sub1(t, '<span id="sd-tot">0 / 30</span>', f'<span id="sd-tot">0 / {n1+n2+nf}</span>')
    t = sub1(t, 'quizScore(q1,8)', f'quizScore(q1,{n1})'); t = sub1(t, 'quizScore(q2,8)', f'quizScore(q2,{n2})'); t = sub1(t, 'quizScore(ef,14)', f'quizScore(ef,{nf})')
    t = sub1(t, '${q1}/8 ', '${q1}/' + str(n1) + ' '); t = sub1(t, '${q2}/8 ', '${q2}/' + str(n2) + ' '); t = sub1(t, '${ef}/14 ', '${ef}/' + str(nf) + ' ')
    t = sub1(t, "{qKey:'quiz1',nombre:'Quiz 1',pregs:8}", "{qKey:'quiz1',nombre:'Quiz 1',pregs:" + str(n1) + "}")
    t = sub1(t, "{qKey:'quiz2',nombre:'Quiz 2',pregs:8}", "{qKey:'quiz2',nombre:'Quiz 2',pregs:" + str(n2) + "}")
    t = sub1(t, "{qKey:'evalFinal',nombre:'Evaluación Final',pregs:14}", "{qKey:'evalFinal',nombre:'Evaluación Final',pregs:" + str(nf) + "}")

    # ===== juego extra: memoria de parejas (tarjetas del tamaño del texto y con dibujo pequeño) =====
    me = by('memoria')
    mp = [{'a': x['a'], 'b': x['b']} for x in (me[0]['pares'] if me else [{'a': q['izq'], 'b': q['der']} for q in en['pares']])][:5]
    mem_js = ("const MEM_PARES = " + J(mp) + ";\nconst MEM_ICONOS = " + ICONOS_JS + ";\nlet MEMJ = null;\n"
        "function memEsc(x){return String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/\"/g,'&quot;');}\n"
        "function memIcono(t,lado){const n=String(t).normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase();for(const [re,e] of MEM_ICONOS){if(new RegExp(re).test(n))return e;}return lado==='a'?'🧩':'💡';}\n"
        "function memIniciar(){const n=MEM_PARES.length,c=[...Array(2*n).keys()];for(let i=c.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[c[i],c[j]]=[c[j],c[i]];}MEMJ={c:c,vol:[],hechos:[],jug:0,bloq:false,fb:''};}\n"
        "function memCartas(){const n=MEM_PARES.length,g=MEMJ;return g.c.map((v,i)=>{const p=v%n,lado=v<n?'a':'b',par=g.hechos.includes(p),vis=par||g.vol.includes(i),txt=MEM_PARES[p][lado],w=Math.round(Math.min(176,Math.max(98,24+8.5*Math.min(String(txt).length,17))));\n"
        "  return `<button type=\"button\" class=\"mem-c ${par?'par':vis?'vista':''}\" style=\"width:${w}px\" ${par?'disabled':''} onclick=\"memClick(${i})\" aria-label=\"${vis?memEsc(txt):'Carta oculta'}\">${vis?`<span class=\"mi\">${memIcono(txt,lado)}</span><span class=\"mt\">${memEsc(txt)}</span>`:'<span class=\"mi\">❓</span>'}</button>`;}).join('');}\n"
        "function memBloque(){if(!MEMJ)memIniciar();const g=MEMJ,n=MEM_PARES.length,fin=g.hechos.length===n;\n"
        "  return `<div id=\"mem-box\" class=\"mem-box\"><p class=\"mem-t\">🧠 Juego extra: memoria de parejas</p><p class=\"mem-s\">Toca dos cartas: si son pareja se quedan descubiertas. <strong>Jugadas: ${g.jug} · Parejas: ${g.hechos.length}/${n}</strong></p><div class=\"mem-grid\">${memCartas()}</div><p class=\"mem-f\">${fin?'🎉 ¡Todas las parejas en '+g.jug+' jugadas!':g.fb}</p><button class=\"mbtn\" style=\"margin-top:6px\" onclick=\"memReiniciar()\">🔄 Jugar otra vez</button></div>`;}\n"
        "function memPintar(){const b=document.getElementById('mem-box');if(b){const t=document.createElement('div');t.innerHTML=memBloque();b.replaceWith(t.firstChild);}}\n"
        "function memReiniciar(){memIniciar();memPintar();}\n"
        "function memClick(i){const g=MEMJ,n=MEM_PARES.length;if(!g||g.bloq||g.vol.includes(i)||g.hechos.includes(g.c[i]%n))return;g.vol.push(i);\n"
        "  if(g.vol.length===2){g.jug++;const pa=g.c[g.vol[0]]%n,pb=g.c[g.vol[1]]%n;if(pa===pb){g.hechos.push(pa);g.vol=[];g.fb='✅ ¡Pareja!';if(g.hechos.length===n){try{dispararConfeti({particleCount:70,spread:75,origin:{y:.6}});}catch(e){}}}\n"
        "  else{g.bloq=true;g.fb='❌ No son pareja, inténtalo otra vez';setTimeout(()=>{g.vol=[];g.bloq=false;g.fb='';memPintar();},900);}}memPintar();}\n")
    t = sub1(t, "function rMatch(s) {", mem_js + "function rMatch(s) {")
    a, b = find_func(t, 'rMatch'); fn = t[a:b]
    cola = "✅ Completado</p></div>`}`;\n}"
    assert fn.endswith(cola), repr(fn[-80:])
    t = t[:a] + fn[:-len("`}`;\n}")] + "`}\n    ${memBloque()}`;\n}" + t[b:]
    css_mem = (".mem-box{margin-top:16px;padding:12px;border:3px dashed var(--accent2);border-radius:14px;background:#fff}.mem-t{font-family:var(--font-ui);color:var(--primary-dark);font-size:.9rem;margin-bottom:4px}"
               ".mem-s{font-size:.8rem;color:var(--text2);margin-bottom:8px}.mem-grid{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin:8px 0}"
               ".mem-c{flex:0 0 auto;min-height:84px;border:3px solid var(--accent2);border-radius:14px;background:linear-gradient(135deg,var(--accent2),var(--primary));color:#fff;font:inherit;cursor:pointer;padding:8px 10px;touch-action:manipulation;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;line-height:1.2}"
               ".mem-c .mi{font-size:1.7rem;line-height:1}.mem-c .mt{font-size:.85rem;font-weight:700}.mem-c.vista{background:#fff;color:#1f2937}.mem-c.par{background:#dcfce7;color:#14532d;border-color:#22c55e;cursor:default}.mem-f{min-height:1.2em;font-weight:800;font-size:.85rem;color:var(--primary-dark)}")
    i = t.index('</style>'); t = t[:i] + css_mem + '\n' + t[i:]

    # ===== paleta Tecnología (solo color) =====
    for x, y in [('--primary:#D93025;', '--primary:#1D4ED8;'), ('--primary-light:#FFE9E5;', '--primary-light:#E8F0FF;'), ('--accent:#FFC21A;', '--accent:#FFB800;'), ('--accent2:#0B8A75;', '--accent2:#8B3DF0;'),
                 ('--accent3:#1D8FE1;', '--accent3:#E4372B;'), ('rgba(217,48,37,.28)', 'rgba(139,61,240,.35)'), ('rgba(255,194,26,.14)', 'rgba(255,184,0,.10)'), ('#d9f7e8);color:var(--primary-dark)', '#ffe8e0);color:var(--primary-dark)')]:
        t = sub1(t, x, y)
    return t, dict(n1=n1, n2=n2, nf=nf)
