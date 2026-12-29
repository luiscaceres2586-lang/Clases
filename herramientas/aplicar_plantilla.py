#!/usr/bin/env python3
"""Copia la FORMA de la semana 1 de Aritmética 4° (menú, guía, estilos y herramientas) a las demás clases de 4° P1. No toca el contenido. Se puede repetir sin duplicar."""
import glob,re
base=open('periodo-1/aritmetica-4/semana1_mat4_p1.html',encoding='utf-8').read()
def bloque(t,i): return re.search(rf'<{t} id="{i}">.*?</{t}>',base,re.S)[0]
def externo(n): return re.search(rf'<script src="[^"]*/{n}\.js[^"]*"></script>',base)[0]
TEC='''<style id="tema-tec">#sidebar,#guia7,#slide-list{background:#06403c!important}
#aula-ctx,.am-strip,#nav-bot{background:linear-gradient(#0b5c55,#06403c)!important}
#slide-content h2,.slide-title{color:#06514b}</style>'''
for f in sorted(glob.glob('periodo-1/aritmetica-4/semana?_mat4_p1.html')+glob.glob('periodo-1/tecnologia-4/semana?_tec4_p1.html')):
    s=open(f,encoding='utf-8',newline='').read()
    if f.endswith('semana1_mat4_p1.html') or 'id="v3menu"' in s: continue
    tec='_tec4_' in f
    css,menu=bloque('style','v2css'),bloque('script','v3menu')
    if tec:
        css=css.replace('#182653','#06403c')
        menu=menu.replace('#182653','#06403c').replace("'🧭','Descubre'","'💡','Descubre'").replace("'✏️','Practica'","'⌨️','Practica'").replace("'🗺️','Repasa'","'💾','Repasa'").replace("'🏆','Gran reto'","'🚀','Gran reto'").replace('monedas ninja','bits ninja').replace('🪙','🔷')
    partes=[css,menu]+[externo(n) for n in (('quiz-juegos','dojo') if tec else ('album-villanos','quiz-juegos','dojo'))]+[bloque('style','v7css'),bloque('script','v7guia')]
    partes+=[externo(n) for n in ('ui-semana1','mejoras-semana1','aula-v55','aula-v56','panel-clase','aula-contraste','aula-v57')]+([TEC] if tec else [])
    s=re.sub(r'<script src="[^"]*/(album-villanos|quiz-juegos|dojo)\.js[^"]*"></script>\n?','',s)
    i=s.rindex('</body>'); s=s[:i]+'\n'.join(partes)+'\n'+s[i:]
    open(f,'w',encoding='utf-8',newline='').write(s); print('✔',f)
