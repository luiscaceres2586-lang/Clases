# -*- coding: utf-8 -*-
"""Clases de 3 horas (Sesión 1 = 60 min + Sesión 2 = 120 min) para Aritmética 5°."""
import json, random
P = '../../recursos/imagenes/'
SAK = P + 'guias/sakura-saludo.webp'; SAK2 = P + 'guias/sakura-victoria.webp'; KAG = P + 'guias/antarez-celebra2.webp'; KAG2 = P + 'guias/antarez-1.webp'
OB = P + 'juego-ninja/objetos-comunes/'
ESTR, GEMA, CORA, RAYO, CUBO, POCI = [OB + n + '.webp' for n in ('estrella_dorada', 'gema_verde_diamante', 'corazon_rojo', 'rayo_dorado', 'cubo_amatista', 'pocion_azul')]
def fmt(n): return '{:,}'.format(n).replace(',', '.')
def mc(txt, extra=''): return '<div class="mc" style="margin-bottom:12px"><p style="font-size:1rem;font-weight:900;color:var(--primary);line-height:1.6">%s</p>%s</div>' % (txt, extra)
def sub(txt): return '<p style="font-size:.82rem;color:var(--text2);margin-top:6px">%s</p>' % txt
def tag(t, cls='gr'): return '<div class="ttag %s">%s</div>' % (cls, t)
def im(key, alt, mw=440): return ('<div style="text-align:center;margin-bottom:14px"><img src="${IMG.%s}" alt="%s" style="max-width:%dpx;width:100%%;border-radius:16px;border:3px solid var(--accent);box-shadow:0 6px 18px rgba(10,20,60,.28)"></div>' % (key, alt, mw))
def guia(src, alt, txt, flip=False):
    fl = 'transform:scaleX(-1);' if flip else ''
    return ('<div style="display:flex;align-items:center;justify-content:center;gap:16px;flex-wrap:wrap;margin-bottom:14px"><img src="%s" alt="%s" style="width:120px;height:auto;%sfilter:drop-shadow(0 6px 10px rgba(0,0,0,.35))">'
            '<div class="mc" style="max-width:400px;margin:0"><p style="font-size:.95rem;font-weight:900;color:var(--primary);line-height:1.6">%s</p></div></div>' % (src, alt, fl, txt))
def caja(titulo, lineas, bg='#EAF4FF'):
    return ('<div style="background:%s;border:3px solid var(--accent);border-radius:12px;padding:12px;margin-bottom:12px"><p style="font-family:var(--font-ui);color:var(--primary-dark);font-size:.82rem;margin-bottom:8px">%s</p>'
            '<div style="font-size:.86rem;line-height:2;color:var(--text2)">%s</div></div>' % (bg, titulo, ''.join('<p>%s</p>' % l for l in lineas)))
def reto(icono, titulo, pregunta, respuesta):
    return ('<details style="background:linear-gradient(135deg,#1B2B6B,#3B1F7A);border:3px solid var(--gold);border-radius:14px;padding:10px 14px;margin:10px 0 14px;color:#fff">'
            '<summary style="cursor:pointer;font-family:var(--font-ui);font-size:.9rem;list-style:none"><img src="%s" alt="" style="width:28px;height:28px;vertical-align:middle;margin-right:8px">%s <span style="color:var(--gold)">— toca para jugar</span></summary>'
            '<p style="font-size:.92rem;font-weight:800;margin:10px 0 6px;line-height:1.5">%s</p><p style="font-size:.86rem;background:rgba(255,255,255,.14);border-radius:10px;padding:8px 10px;line-height:1.5">✅ <strong>Respuesta:</strong> %s</p></details>' % (icono, titulo, pregunta, respuesta))
def exp_item(i, emoji, nombre, desc): return {"id": "e%d" % i, "emoji": emoji, "nombre": nombre, "desc": desc}
def slot(preg, ok, malas, retro):
    ops = [{"t": ok, "c": True}] + [{"t": m, "c": False} for m in malas]; random.Random(len(preg)).shuffle(ops); return {"pregunta": preg, "opciones": ops, "retro": retro}
def drag_items(pairs): return [{"id": "d%d" % (i + 1), "texto": t, "tipo": 'propia' if z == 1 else 'impropia'} for i, (t, z) in enumerate(pairs)]
def check(qs, n):
    assert len(qs) == n
    for q in qs: assert sum(o['correcta'] for o in q['opciones']) == 1

TIPO_SIDEBAR = {'intro': 'intro', 'info': 'info', 'interactive': 'act', 'drag': 'act', 'fill': 'act', 'match': 'act', 'quiz': 'quiz', 'repaso': 'info', 'repaso2': 'info', 'wordsearch': 'act', 'slot': 'act', 'final': 'final'}
def tiempo(min_, txt=''):
    return ('<div style="display:flex;justify-content:flex-end;margin:-4px 0 8px"><span style="background:#1B2B6B;color:#FFD700;font-family:var(--font-ui);font-size:.72rem;border-radius:20px;padding:3px 12px;border:2px solid #FFD700">⏱️ %d min%s</span></div>' % (min_, (' · ' + txt) if txt else ''))
def cuaderno_bloque(titulo, lineas, color='#FFF8E1'):
    filas = ''.join('<p style="margin:5px 0;font-size:.9rem;line-height:1.55;color:#1B2B6B">%s</p>' % l for l in lineas)
    return ('<div style="background:%s;border:3px dashed #C98A00;border-radius:12px;padding:12px 14px;margin:8px 0 12px;background-image:repeating-linear-gradient(transparent,transparent 27px,#E8D9A8 28px)">'
            '<p style="font-family:var(--font-ui);color:#8A5A00;font-size:.85rem;margin-bottom:6px">📒 COPIA EN TU CUADERNO · %s</p>%s<p style="font-size:.74rem;color:#8A5A00;margin-top:6px">✍️ Títulos en rojo, texto en negro. El Profe Luis revisa que quede idéntico.</p></div>' % (color, titulo, filas))
def sesion_banner(n, titulo, minutos, bloques):
    tot = sum(m for m, _ in bloques)
    filas = ''.join('<div style="display:flex;gap:10px;align-items:center;padding:7px 10px;border-radius:10px;background:%s;margin-bottom:5px"><span style="min-width:62px;font-family:var(--font-ui);color:#FFD700;font-size:.8rem;background:#1B2B6B;border-radius:8px;padding:3px 8px;text-align:center">%d min</span><span style="font-size:.88rem;color:var(--text2)">%s</span></div>' % ('#EEF3FF' if i % 2 == 0 else '#FFF8E8', m, t) for i, (m, t) in enumerate(bloques))
    return ('<div class="ttag gd" style="font-size:.95rem;margin-bottom:8px">🕐 SESIÓN %d · %d MINUTOS</div>' % (n, minutos) + filas + '<p style="font-size:.78rem;color:var(--muted);margin-top:6px">Total de la agenda: %d min. Si el tiempo se acaba, tu avance queda guardado y continúas en la siguiente clase.</p>' % tot)
class Clase:
    def __init__(self, num, seed=0):
        self.num = num; self.rnd = random.Random(20261220 + num + seed); self.items = []; self.min = {1: 0, 2: 0}
    def Q(self, qid, ctx, preg, correcta, malas, retro, pista):
        ops = [(correcta, True)] + [(m, False) for m in malas]
        assert len(ops) == 4, preg
        assert len(set(t for t, _ in ops)) == 4, 'opciones repetidas: ' + preg
        self.rnd.shuffle(ops)
        return {"id": qid, "contexto": ctx, "pregunta": "❓ " + preg, "opciones": [{"id": "abcd"[i], "texto": t, "correcta": c} for i, (t, c) in enumerate(ops)], "retro": retro, "pistaAyuda": pista}
    def _add(self, tipo, titulo, nombre, extra='', sesion=1, minutos=0):
        i = len(self.items); self.items.append(dict(i=i, tipo=tipo, titulo=titulo, nombre=nombre, extra=extra, sesion=sesion)); self.min[sesion] = self.min.get(sesion, 0) + minutos; return i
    def intro(self, titulo, obj, minutos=3): return self._add('intro', titulo, '👋 Bienvenida', ', obj:%s' % json.dumps(obj, ensure_ascii=False), 1, minutos)
    def info(self, titulo, body, nombre, sesion, minutos): return self._add('info', titulo, nombre, ',\n   body: () => `%s`' % body, sesion, minutos)
    def fixed(self, tipo, titulo, nombre, sesion, minutos): return self._add(tipo, titulo, nombre, '', sesion, minutos)
    def quiz(self, key, titulo, nombre, qs, sesion, minutos): return self._add('quiz', titulo, nombre, ', qKey:%s,\n   preguntas:%s' % (json.dumps(key), json.dumps(qs, ensure_ascii=False)), sesion, minutos)
    def block(self):
        return 'const SL = [\n' + '\n'.join("  {id:'s%d', type:'%s', title:%s%s}," % (it['i'], it['tipo'], json.dumps(it['titulo'], ensure_ascii=False), it['extra']) for it in self.items) + '\n];\n'
    def sidebar(self):
        res = []
        for it in self.items:
            d = {"nombre": (('① ' if it['sesion'] == 1 else '② ') + it['nombre']) if it['tipo'] not in ('intro', 'final') else it['nombre'], "rango": [it['i'], it['i']], "tipo": TIPO_SIDEBAR[it['tipo']]}
            if it['tipo'] == 'quiz': d["qKey"] = it['extra'].split('qKey:')[1].split(',')[0].strip('"')
            res.append(d)
        return res
