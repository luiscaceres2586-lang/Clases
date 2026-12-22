# -*- coding: utf-8 -*-
"""Actividad «Encuentra las parejas»: tarjetas del tamaño de su texto (caben todas en pantalla) y con un dibujo pequeño de referencia.
Parchea el motor v38 (recursos/plantillas/clase-motor.html y las clases que lo llevan incrustado)."""
import re, sys, os
R = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))

ICONOS = [
 ('mouse|raton', '🖱️'), ('teclado', '⌨️'), ('monitor|pantalla', '🖥️'), ('impresora', '🖨️'), ('computador|computadora|laptop|portatil|equipo', '💻'),
 ('wifi|inalambr', '📶'), ('internet|telarana|\\\\bred\\\\b', '🌐'), ('navegador|chrome|edge|firefox', '🧭'), ('buscador|google|bing|buscar', '🔎'),
 ('correo|carta|mensaje|email', '✉️'), ('chat|conversa', '💬'), ('videollamada|video', '📹'), ('celular|telefono|movil', '📱'),
 ('contrasena|clave|candado|privad', '🔒'), ('seguro|seguridad|proteg|escudo', '🛡️'), ('netiqueta|respeto|amable|gracias', '🤝'),
 ('tijera|cortar', '✂️'), ('martillo|clavar', '🔨'), ('destornillador|atornill|tornillo', '🪛'), ('regla|medir|metro', '📏'), ('lapiz|escribir', '✏️'),
 ('cuaderno|libreta', '📓'), ('grapadora|grapa', '📎'), ('arbol|bosque', '🌳'), ('madera', '🪵'), ('lana|oveja', '🐑'), ('algodon|camiseta', '👕'),
 ('hierro|metal|mineral|roca|piedra', '⛏️'), ('arcilla|vasija|alfar', '🏺'), ('mochila|tejid|tejer|telar', '🧶'), ('fabrica|industr|serie|maquina', '🏭'),
 ('robot', '🤖'), ('artesan|a mano', '🖐️'), ('natural|planta|flor|\\\\brio\\\\b|montana', '🌿'), ('artificial|carro|casa', '🏠'), ('procesado|jugo|botella', '🧃'),
 ('agua|lluvia', '💧'), ('animal|vaca|leche|cuero', '🐄'), ('vegetal', '🌱'), ('sumar|suma\\\\b', '➕'), ('restar|resta\\\\b', '➖'), ('multiplic', '✖️'),
 ('divis|repartir', '➗'), ('fraccion|mitad|cuarto|pizza', '🍕'), ('decimal', '🔢'), ('dinero|moneda|precio|cambio', '💰'), ('reloj|hora|tiempo', '⏰'),
 ('area|perimetro|angulo|triangulo|cuadrado|circulo|figura', '📐'), ('numero|cifra|valor', '🔢'), ('norma|orden', '📜'), ('postura|espalda|cuerpo', '🧍'),
 ('apag', '🔌'), ('semaforo|rojo|verde', '🚦'), ('ayuda|adulto|familia', '🧑‍🤝‍🧑'), ('dato', '🗂️'), ('herramienta', '🧰'), ('idea|inventa|invento', '💡'),
 ('necesidad', '🎯'), ('problema|reto', '🧩'),
]
ICONOS_JS = '[' + ','.join("['%s','%s']" % (a, b) for a, b in ICONOS) + ']'

# ---- v38 ----
CSS_VIEJO = re.compile(r"    '\.v28-mem\{display:grid;grid-template-columns:repeat\(3,1fr\);gap:8px;margin:10px 0\}' \+\n    '\.v28-mem button\{[^\n]*\n    '\.v28-mem button\.vista\{[^\n]*\n")
CSS_NUEVO = ("    '.v28-mem{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin:10px 0}' +\n"
             "    '.v28-mem button{flex:0 0 auto;min-height:84px;border:3px solid #6d28d9;border-radius:14px;background:linear-gradient(135deg,#6d28d9,#3b82f6);color:#fff;font:inherit;cursor:pointer;padding:8px 10px;touch-action:manipulation;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;line-height:1.2}.v28-mem button .mi{font-size:1.7rem;line-height:1}.v28-mem button .mt{font-size:.85rem;font-weight:700}' +\n"
             "    '.v28-mem button.vista{background:#fff;color:#1f2937}.v28-mem button.par{background:#dcfce7;color:#14532d;border-color:#22c55e;cursor:default}' +\n")
FUNC_V38 = ("const V28_ICONOS = " + ICONOS_JS + ";\n"
            "function v28Ico(t, lado, par) { const o = lado === 'a' ? (par && par.ia) : (par && par.ib); if (o) return o; const n = String(t).normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').toLowerCase();\n"
            "  for (const [re, e] of V28_ICONOS) if (new RegExp(re).test(n)) return e; return lado === 'a' ? '🧩' : '💡'; }\n"
            "function v28MemW(t) { return Math.round(Math.min(176, Math.max(98, 24 + 8.5 * Math.min(String(t).length, 17)))); }\n")
BTN1 = ("""'"' + (par ? ' disabled' : '') + ' aria-label="'""", """'" style="width:' + v28MemW(s.pares[p][cara]) + 'px"' + (par ? ' disabled' : '') + ' aria-label="'""")
BTN2 = ("""(vis ? esc(s.pares[p][cara]) : '❓') + '</button>'""", """(vis ? '<span class="mi">' + v28Ico(s.pares[p][cara], cara, s.pares[p]) + '</span><span class="mt">' + esc(s.pares[p][cara]) + '</span>' : '<span class="mi">❓</span>') + '</button>'""")

def parchear_v38(ruta):
    t = open(ruta, encoding='utf-8').read()
    if 'v28Ico' in t:
        return 'ya estaba'
    t, a = CSS_VIEJO.subn(lambda m: CSS_NUEVO, t, count=1)
    b = int(t.count(BTN1[0]) == 1 and t.count(BTN2[0]) == 1)
    if b:
        t = t.replace(BTN1[0], BTN1[1]).replace(BTN2[0], BTN2[1])
    i = t.find('function rMemoria(')
    if not (a and b and i > 0):
        return f'NO se pudo (css={a} btn={b} fn={i})'
    t = t[:i] + FUNC_V38 + t[i:]
    open(ruta, 'w', encoding='utf-8').write(t)
    return 'ok'

if __name__ == '__main__':
    for f in sys.argv[1:] or ['recursos/plantillas/clase-motor.html', 'periodo-1/aritmetica-4/semana2_mat4_p1_islas.html', 'periodo-1/aritmetica-4/semana2_mat4_p1_historia.html']:
        print(f, parchear_v38(os.path.join(R, f)))
