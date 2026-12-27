# -*- coding: utf-8 -*-
"""Uso: python3 build5.py v5w1  → gen/semanaN_mat5_p1.html (clase de 3 horas, plantilla del repo, imágenes incrustadas)"""
import re, sys, json, base64, importlib, subprocess
sys.path.insert(0, '/home/claude/w/gen')
W = importlib.import_module(sys.argv[1]); T = W.T; N = W.NUM
s = open('/home/claude/w/gen/base5.html', encoding='utf8').read()
OUT = '/home/claude/w/gen/semana%d_mat5_p1.html' % N
n_rep = 0
js = lambda o: json.dumps(o, ensure_ascii=False)
def rep(old, new):
    global s, n_rep
    assert old in s, 'NO ENCONTRADO: ' + old[:90]
    s = s.replace(old, new); n_rep += 1
def rex(pat, new, flags=re.S):
    global s, n_rep
    m = re.search(pat, s, flags); assert m, 'REGEX NO ENCONTRADO: ' + pat[:80]
    s = s[:m.start()] + new + s[m.end():]; n_rep += 1
SAKI = '../../recursos/imagenes/guias/sakura-saludo.webp'; KAGI = '../../recursos/imagenes/guias/antarez-celebra2.webp'; VICT = '../../recursos/imagenes/guias/sakura-victoria.webp'

rex(r'<title>.*?</title>', '<title>Semana %d · %s · Aritmética 5° · Período 1</title>' % (N, T['titulo_doc']))
m = re.search(r'const IMG = \{(.*?)\n\};', s, re.S)
keep = [l for l in m.group(1).split('\n') if any(k in l for k in ('chip_pieza_correcta', 'chip_sigue_armando', 'char_robot', 'logo_lockup'))]
lines = list(keep)
for k in W.IMGS:
    lines.append('  %s: "data:image/png;base64,%s"' % (k, base64.b64encode(open('/home/claude/w/gen/%s/%s.png' % (W.OUTDIR, k), 'rb').read()).decode()))
s = s[:m.start()] + 'const IMG = {\n' + ',\n'.join(l.rstrip(',') for l in lines) + '\n};' + s[m.end():]

rep('const SEMANA_NUM = 3;', 'const SEMANA_NUM = %d;' % N)
NQ1, NQ2, NQF = W.NQ; NT = NQ1 + NQ2 + NQF
rep("// 🆕 Avatares temáticos de la Alcaldía para elegir en el intro", "// 🆕 Avatares temáticos para elegir en el intro")
rep("const AVATARES_TEMA = ['🏛️','🚧','🧱','🪙'];", "const AVATARES_TEMA = %s;" % js(T['avatares']).replace('"', "'"))
rep("const AVATAR_TEMA_ICONO = '🏛️';", "const AVATAR_TEMA_ICONO = '%s';" % T['icono'])
rex(r'const SORPRESAS_CARTA = .*?;\n', 'const SORPRESAS_CARTA = %s;\n' % js(W.SORPRESAS_CARTA))
rex(r'const CLASE_META = \{.*?\n\};', 'const CLASE_META = {\n  materia:  %s,\n  grado:    %s,\n  tema:     %s,\n  objetivo: %s\n};' % tuple(js(W.CLASE_META[k]) for k in ('materia', 'grado', 'tema', 'objetivo')))
rex(r'const GLOSARIO = .*?;\n', 'const GLOSARIO = %s;\n' % js(W.GLOSARIO))
rex(r'const CUADERNO2_EJS = .*?;\n', 'const CUADERNO2_EJS = %s;\n' % js(W.CUADERNO2_EJS))
rex(r'const PREGUNTAS_ORALES = .*?;\n', 'const PREGUNTAS_ORALES = %s;\n' % js(W.PREGUNTAS_ORALES))
rex(r'const SL = \[\n.*?\n\];\nconst TOT = SL\.length;', W.SL_BLOCK + 'const TOT = SL.length;')
rex(r'const SIDEBAR_SECS = \[.*?\n\];', 'const SIDEBAR_SECS = [' + ',\n'.join(js(d) for d in W.SIDEBAR_SECS) + '\n];')
rex(r'const EXP_ITEMS = .*?;\n', 'const EXP_ITEMS = %s;\n' % js(W.EXP_ITEMS))
rex(r'const BADGE_LABELS = .*?;\n', 'const BADGE_LABELS = %s;\n' % js(W.BADGE_LABELS))
rex(r'const SLOT_PREGUNTAS = .*?;\n', 'const SLOT_PREGUNTAS = %s;\n' % js(W.SLOT_PREGUNTAS))
rex(r'const DRAG_FRACCIONES = .*?;\n', 'const DRAG_FRACCIONES = %s;\n' % js(W.DRAG_FRACCIONES))
rex(r'const FILL_EJS = .*?;\n', 'const FILL_EJS = %s;\n' % js(W.FILL_EJS))
rex(r'const MATCH_PARES = .*?;\n', 'const MATCH_PARES = %s;\n' % js(W.MATCH_PARES))
rex(r"const WS_PALABRAS = \[.*?\];", "const WS_PALABRAS = %s;" % js(W.WS_PALABRAS).replace('"', "'"))
b1, b2, b3 = W.BADGE_LABELS[0], W.BADGE_LABELS[2], W.BADGE_LABELS[4]
rep('title="Explorador del Escritorio"', 'title="%s"' % b1); rep('alt="Explorador del Escritorio"', 'alt="%s"' % b1)
rep('title="Alcalde Veloz"', 'title="%s"' % b2); rep('alt="Alcalde Veloz"', 'alt="%s"' % b2)
rep('title="Campeón de la Alcaldía"', 'title="%s"' % b3); rep('alt="Campeón de la Alcaldía"', 'alt="%s"' % b3)
rep("'💰 Alcalde Veloz'", "'💎 %s'" % b2); rep("'🏆 Campeón de la Alcaldía'", "'🏆 %s'" % b3)

# conteos de preguntas (clase de 3 horas)
m_ = re.search(r"const EVAL_CONFIG = \{.*?\};", s, re.S); assert m_, 'EVAL_CONFIG'
blk = m_.group(0); blk = re.sub(r"(quiz1:\s*\{[^}]*preguntas:\s*)8", r"\g<1>%d" % NQ1, blk); blk = re.sub(r"(quiz2:\s*\{[^}]*preguntas:\s*)8", r"\g<1>%d" % NQ2, blk); blk = re.sub(r"(evalFinal:\s*\{[^}]*preguntas:\s*)14", r"\g<1>%d" % NQF, blk)
s = s[:m_.start()] + blk + s[m_.end():]; n_rep += 1
rep("const TOTAL_PREGS = 30;", "const TOTAL_PREGS = %d;" % NT)
for a, b in [("${q1ok}/8", "${q1ok}/%d" % NQ1), ("${q2ok}/8", "${q2ok}/%d" % NQ2), ("${efok}/14", "${efok}/%d" % NQF), ("${aciertos}/30", "${aciertos}/%d" % NT), ("${q1}/8", "${q1}/%d" % NQ1), ("${q2}/8", "${q2}/%d" % NQ2), ("${ef}/14", "${ef}/%d" % NQF), ("quizScore(q1,8)", "quizScore(q1,%d)" % NQ1), ("quizScore(q2,8)", "quizScore(q2,%d)" % NQ2), ("quizScore(ef,14)", "quizScore(ef,%d)" % NQF), (">0 / 30<", ">0 / %d<" % NT)]: rep(a, b)
rep("st.acts['exp_min_s7']", "st.acts['exp_min_%s']" % W.EXPLORER_ID)

ik, ia = T['intro_img']
intro = '''function rIntro(s) {
  return `<div style="text-align:center;padding:10px 0 20px">
    <img src="${IMG.%s}" alt="%s" style="width:420px;max-width:92%%;border-radius:18px;margin-bottom:10px;border:3px solid var(--accent);filter:drop-shadow(0 8px 14px rgba(10,20,60,.35));animation:floatY 3s ease-in-out infinite">
    <div class="ttag gd" style="font-size:.9rem;margin-bottom:10px">SEMANA %d — PERÍODO 1 · ARITMÉTICA 5°</div>
    <h1 style="font-family:var(--font-ui);font-size:clamp(1.3rem,3vw,2rem);color:var(--primary-dark);margin-bottom:8px">%s</h1>
    <p style="font-size:.95rem;color:var(--text2);margin-bottom:18px;line-height:1.7">%s</p>
    <div style="display:flex;align-items:center;justify-content:center;gap:16px;flex-wrap:wrap;margin-bottom:14px">
      <img src="%s" alt="Sakura, guía ninja" style="width:120px;height:auto;filter:drop-shadow(0 6px 10px rgba(0,0,0,.35))">
      <div class="mc" style="max-width:380px;text-align:left;margin:0">
        <p style="font-family:var(--font-ui);color:var(--primary-dark);font-size:.9rem;margin-bottom:8px">🎯 Hoy vamos a:</p>
        <div style="font-size:.85rem;color:var(--text2);line-height:2">%s</div>
      </div>
      <img src="%s" alt="Antarez, guía ninja" style="width:120px;height:auto;transform:scaleX(-1);filter:drop-shadow(0 6px 10px rgba(0,0,0,.35))">
    </div>
    <p style="font-size:.78rem;color:var(--muted);margin-top:8px">👤 Hola, <strong>${studentName||'Explorador/a'}</strong> — Grupo ${studentGrupo} · IE Simón Bolívar · Profe Luis</p>
    ${renderSelectorAvatar()}
  </div>`;
}
''' % (ik, ia, N, T['intro_h1'], T['intro_p'], SAKI, ''.join('<p>%s</p>' % x for x in T['intro_list']), KAGI)
rex(r'function rIntro\(s\) \{.*?\n\}\n', intro)

rep('Toca cada botón del escritorio del alcalde para descubrir cómo se suman y se restan los números grandes', T['exp_sub'])
rep('sobre suma y resta de números grandes', T['slot_sub'])
rep('🧮 Arrastra cada situación: ¿se resuelve con una SUMA o con una RESTA?', T['drag_title'])
rep('➕ SUMA<br><span style="font-size:.68rem;color:var(--muted)">(juntar o añadir)</span>', T['z1']); rep('Suelta aquí las situaciones de SUMA', T['z1_hint'])
rep('➖ RESTA<br><span style="font-size:.68rem;color:var(--muted)">(quitar o comparar)</span>', T['z2']); rep('Suelta aquí las situaciones de RESTA', T['z2_hint'])
rep('>➕ SUMA</button>', '>%s</button>' % T['btn1']); rep('>➖ RESTA</button>', '>%s</button>' % T['btn2'])
rep("'es una SUMA':'es una RESTA'", "'%s':'%s'" % (T['verd1'], T['verd2']))
rep('✏️ Completa las cuentas del presupuesto y verifícalas', T['fill_sub'])
mk, ma = T['match_img']; rep('${IMG.t_presupuesto}" alt="Barra del presupuesto de 800.000.000 pesos con la parte gastada"', '${IMG.%s}" alt="%s"' % (mk, ma))
rep('Busca en YouTube: "suma y resta de números grandes con llevadas grado 4 primaria"', 'Busca en YouTube: "%s"' % T['yt'])

box = lambda col, t, l: '<div class="mapa-box" style="border-color:%s"><div class="mapa-titulo" style="color:%s">%s</div><p style="font-size:.8rem;color:var(--text2);line-height:1.6">%s</p></div>' % (col, col, t, l)
bx = [box(c, t, l) for c, t, l in T['boxes']]; rk, ra = T['mapa_img']
repaso = '''function rRepaso(s) {
  return `<div class="slide-title">${s.title}</div>
    <p class="slide-sub">🗺️ Organiza en tu mente todo lo que descubriste esta semana</p>
    <div style="text-align:center;margin-bottom:12px">
      <img src="${IMG.%s}" alt="%s" style="max-width:420px;width:100%%;border-radius:16px;border:3px solid var(--accent);margin-bottom:12px">
      <div style="background:var(--primary);color:#fff;border-radius:12px;padding:10px 20px;display:inline-block;font-family:var(--font-ui);font-size:1rem;margin-bottom:14px">%s</div>
<div class="g2" style="gap:10px;margin-bottom:10px">%s%s</div><div class="g2" style="gap:10px;margin-bottom:10px">%s%s</div><div class="g2" style="gap:10px">%s</div>
    </div>`;
}
''' % (rk, ra, T['centro'], bx[0], bx[1], bx[2], bx[3], bx[4])
rex(r'function rRepaso\(s\) \{.*?\n\}\n', repaso)
r2k, r2a = T['repaso2_img']
repaso2 = '''function rRepaso2(s) {
  return `<div class="slide-title">${s.title}</div>
    <div style="text-align:center;margin-bottom:14px"><img src="${IMG.%s}" alt="%s" style="max-width:340px;width:100%%;border-radius:16px;border:3px solid var(--accent);box-shadow:0 6px 18px rgba(10,20,60,.28)"></div>
    <p class="slide-sub">%s</p>
    <div style="overflow-x:auto"><table style="width:100%%;border-collapse:collapse;font-size:.82rem"><thead><tr><th style="background:var(--primary);color:#fff;padding:9px 12px;font-family:var(--font-ui)">Paso</th><th style="background:var(--accent2);color:#fff;padding:9px 12px;font-family:var(--font-ui)">Qué hago</th><th style="background:var(--primary-dark);color:#fff;padding:9px 12px;font-family:var(--font-ui)">%s</th></tr></thead><tbody>${%s.map((f,i)=>`<tr style="background:${i%%2?'#fff':'var(--primary-light)'}"><td style="padding:8px 12px;font-weight:900;color:var(--primary-dark)">${f[0]}</td><td style="padding:8px 12px;color:var(--text2)">${f[1]}</td><td style="padding:8px 12px;color:var(--primary);font-weight:800">${f[2]}</td></tr>`).join('')}</tbody></table></div>
    <div class="mc" style="margin-top:10px"><p style="font-family:var(--font-ui);color:var(--primary-dark);font-size:.82rem">📝 Pregunta rápida oral:</p><p style="font-size:.84rem;color:var(--text2);margin-top:4px">%s</p></div>`;
}
''' % (r2k, r2a, T['repaso2_sub'], T['repaso2_col3'], js(T['filas']), T['repaso_q'])
rex(r'function rRepaso2\(s\) \{.*?\n\}\n', repaso2)

rex(r'const conceptos=\[.*?\];\n', 'const conceptos=%s;\n' % js(T['conceptos']))
rep('🏛️ Suma y Resta de Grandes Números</p>', T['cuad_titulo'] + '</p>')
rex(r'La alcaldía tiene <strong>\$800\.000\.000</strong>.*?Quedan <strong>\$449\.499\.800</strong>\.', T['ejemplo'])
rep('Hoy aprendí que para sumar o restar números grandes primero alineo a la derecha y después... La prueba de la resta se hace...', T['placeholder'])
rep('Tema: Suma y Resta de Grandes Números — llevar, pedir prestado y la prueba', 'Tema: ' + T['export_tema'])
for old, new in zip(['• Alinear: unidades con unidades, siempre a la derecha', '• Sumar: de derecha a izquierda, llevando (2.348.675 + 1.529.847 = 3.878.522)', '• Restar: de derecha a izquierda, prestando; los ceros en medio se vuelven 9 (1.000.000 − 5 = 999.995)', '• Prueba: diferencia + sustraendo = minuendo'], T['export_b']): rep(old, new)

rk2, ra2 = T['reto_img']; rep('${IMG.t_reto_s3}" alt="¡Nuevo reto: el puente peatonal!"', '${IMG.%s}" alt="%s"' % (rk2, ra2))
rep('sobre sumar y restar números grandes?', T['reflex']); rep("eres un campeón de la Alcaldía!", T['camp']); rep("¡Dominas las sumas y restas de números grandes!", T['domin'])
mk2, ma2 = T['meta_img']; rep('${IMG.t_meta_final_s3}" alt="¡Presupuesto salvado!"', '${IMG.%s}" alt="%s"' % (mk2, ma2))
rex(r'<img src="\$\{IMG\.char_robot\}" alt="Robot celebrando"[^>]*>', '<img src="%s" alt="Sakura celebrando" style="width:110px;height:auto;filter:drop-shadow(0 6px 10px rgba(0,0,0,.35))">' % VICT)
rep("Revisa los slides anteriores — ahí están los ejemplos resueltos. Recuerda: alinea a la derecha, lleva o pide prestado y comprueba la resta con una suma.", T['hint_quiz'])
rep("Para cada situación pregúntate: ¿estoy juntando cantidades (suma) o quitando y comparando (resta)?", T['hint_drag'])
rep("Úsala para verificar tus sumas y restas de números grandes", T['hint_calc']); rep("Suma y Resta de Grandes Números</p>", T['cuad_tema'] + '</p>')
rep("¡La clase de sumas y restas sigue aquí!", T['msg_a']); rep("Demuestra que sabes sumar y restar números grandes. ¡Tú puedes!", T['msg_b']); rep("Se nota tu esfuerzo con las sumas y restas. Sigue así.", T['msg_c'])
rep("pregúntame cómo se suman o se restan los números grandes y lo repasamos con calma.", T['msg_d'])

# cabecera, semana, insignia y claves de sincronización de esta clase
rep('<div class="hud-title">🏛️ Suma y Resta de Grandes Números</div>', '<div class="hud-title">%s %s</div>' % (T['icono'], T['titulo_doc']))
rep('Período 1 · Semana 3', 'Período 1 · Semana %d' % N)
rep("'🏛️ Explorador del Escritorio'", "'🧭 %s'" % b1)
rep("const CLASE_ID = 'mat_5_p1_s3', SEM = 3;", "const CLASE_ID = 'mat_5_p1_s%d', SEM = %d;" % (N, N))
rep("endsWith('_s3') && (claseCtx.semana == null || Number(claseCtx.semana) === 3)", "endsWith('_s%d') && (claseCtx.semana == null || Number(claseCtx.semana) === %d)" % (N, N))
s = re.sub(r'(PERÍODO 1 — SEMANA )3(\s+Tema:)', lambda mm: mm.group(1) + str(N) + mm.group(2), s)
h = '<script src="../../recursos/js/aula-heroes.js?v=20261212a"></script>'; g = '<script src="../../recursos/js/aula-guias.js?v=20261212b"></script>'
s = re.sub(r'<script src="[^"]*aula-(?:heroes|guias)[^"]*"></script>\n?', '', s)
mm = list(re.finditer(r'<script src="\.\./\.\./recursos/js/[^"]+"></script>', s))[-1]
s = s[:mm.end()] + '\n' + h + '\n' + g + s[mm.end():]
s = s.replace('</body>', open('/home/claude/w/gen/mejoras.html', encoding='utf8').read() + '\n</body>', 1)
open(OUT, 'w', encoding='utf8').write(s)
print('5° semana', N, '| reemplazos', n_rep, '| MB', round(len(s.encode('utf8')) / 1048576, 2))
used = set(re.findall(r'IMG\.(\w+)', s)); defined = set(re.findall(r'^\s{2}(\w+): "', re.search(r'const IMG = \{(.*?)\n\};', s, re.S).group(1), re.M)); print('IMG sin definir:', used - defined)
blocks = re.findall(r'<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>', s, re.S); bad = 0
for i, b in enumerate(blocks):
    open('/tmp/v%d_%d.js' % (N, i), 'w', encoding='utf8').write(b)
    r = subprocess.run(['node', '--check', '/tmp/v%d_%d.js' % (N, i)], capture_output=True, text=True)
    if r.returncode: bad += 1; print('ERR JS bloque', i, r.stderr[:300])
print('JS bloques', len(blocks), 'errores', bad)
for w in ['alcald', 'Alcald', 'presupuest', 'Escritorio', 'Suma y Resta de Grandes', 'Semana 3']:
    if w in re.sub(r'base64,[A-Za-z0-9+/=]{100,}', '', s): print('RESTO', w)
