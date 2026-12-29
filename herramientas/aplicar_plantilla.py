#!/usr/bin/env python3
"""Lleva la FORMA común de la clase guía (semana 1, Aritmética 4° P1) a todas las clases. No toca las lecciones.
Solo agrega lo que falte, así que se puede repetir. No copia los módulos atados al contenido de la guía
(v2js, v6extra, aula-v51, v52, v54, héroes y «Pruébalo tú»)."""
import glob, re
G = 'periodo-1/aritmetica-4/semana1_mat4_p1.html'
base = open(G, encoding='utf-8').read()
def bloque(t, i): return re.search(rf'<{t} id="{i}">.*?</{t}>', base, re.S)[0]
def externo(n): return re.search(rf'<script src="[^"]*/{n}\.js[^"]*"></script>', base)[0]

# Fases según las evaluaciones de cada clase (en la guía: 0, 8, 14, 19)
FASES = ("const QZ=SL.map((s,i)=>s.qKey?i:-1).filter(i=>i>=0),N=SL.length;"
         "const A=[0,QZ[0]??Math.round(N*.4),QZ.length>2?QZ[1]+1:Math.round(N*.65),QZ.length>1?QZ[QZ.length-1]:N-2];")
menu = bloque('script', 'v3menu')
menu = menu.replace("(()=>{const E=[['🧭','Descubre',0],['✏️','Practica',8],['🗺️','Repasa',14],['🏆','Gran reto',19]];",
    "(()=>{" + FASES + "const E=[['🧭','Descubre',A[0]],['✏️','Practica',A[1]],['🗺️','Repasa',A[2]],['🏆','Gran reto',A[3]]];")
guia = bloque('script', 'v7guia')
guia = guia.replace('const f=i<8?0:i<14?1:i<19?2:3;', 'const f=i<A[1]?0:i<A[2]?1:i<A[3]?2:3;').replace("(()=>{const F=", "(()=>{" + FASES + "const F=")
assert 'A[3]' in menu and 'A[3]' in guia, 'cambió el menú o la guía de la clase base: revisar este script'

TEC = '''<style id="tema-tec">#sidebar,#guia7,#slide-list{background:#06403c!important}
#aula-ctx,.am-strip,#nav-bot{background:linear-gradient(#0b5c55,#06403c)!important}
#slide-content h2,.slide-title{color:#06514b}</style>'''

for f in sorted(glob.glob('periodo-*/*/semana?_*_p?.html')):
    if f == G: continue
    s = open(f, encoding='utf-8', newline='').read()
    tec = '_tec' in f
    def tiene(n): return re.search(rf'<script src="[^"]*/{n}\.js', s)
    partes = []
    if 'id="v2css"' not in s:
        css = bloque('style', 'v2css'); partes.append(css.replace('#182653', '#06403c') if tec else css)
    if 'id="mejoras-visuales-v3"' not in s:
        partes += [bloque('style', 'mejoras-visuales-v3'), bloque('script', 'mejoras-visuales-js-v3')]
    if 'id="v3menu"' not in s:
        m = menu
        if tec: m = m.replace('#182653', '#06403c').replace("'🧭','Descubre'", "'💡','Descubre'").replace("'✏️','Practica'", "'⌨️','Practica'").replace("'🗺️','Repasa'", "'💾','Repasa'").replace("'🏆','Gran reto'", "'🚀','Gran reto'").replace('monedas ninja', 'bits ninja').replace('🪙', '🔷')
        partes.append(m)
    partes += [externo(n) for n in ([] if tec else ['album-villanos']) + ['aula-v53', 'quiz-juegos', 'dojo'] if not tiene(n)]
    if 'id="v7guia"' not in s: partes += [bloque('style', 'v7css'), guia]
    partes += [externo(n) for n in ('ui-semana1', 'mejoras-semana1', 'aula-v55', 'aula-v56', 'panel-clase', 'aula-contraste', 'aula-v57') if not tiene(n)]
    if tec and 'id="tema-tec"' not in s: partes.append(TEC)
    if not partes: continue
    i = s.rindex('</body>'); s = s[:i] + '\n'.join(partes) + '\n' + s[i:]
    open(f, 'w', encoding='utf-8', newline='').write(s); print('✔', f, len(partes))
