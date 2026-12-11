#!/usr/bin/env python3
"""Protege de la actualización automática (flujo diario) las clases hechas con el constructor de ESTE repo.

Por qué: el actualizador del repo creador pasa al motor 43 toda clase que tenga el bloque id="datos-clase".
Las clases hechas con herramientas/construir_clase.py (mapa de misión a la izquierda, previa y pasos, jefe, cuadernos)
llevan ese mismo bloque y se quedarían sin su diseño. Aquí se marcan para que el actualizador las trate como ajenas.

Qué se protege: las rutas de contenido/*.json (campo "ruta") y las líneas de herramientas/clases_propias.txt.
Uso:
  python herramientas/proteger_clases.py --proteger          # antes de actualizar
  python herramientas/proteger_clases.py --restaurar         # después (el flujo lo ejecuta SIEMPRE, aunque algo falle)
  python herramientas/proteger_clases.py --anotar ESTADO_CLASES.md   # marca esas clases como «protegida» en el informe
"""
import glob, json, os, re, sys
RAIZ = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
ON, OFF = 'id="datos-clase"', 'id="datos-clase-protegida"'

def rutas():
    r = set()
    for j in glob.glob(os.path.join(RAIZ, 'contenido', '*.json')):
        try: r.add(json.load(open(j, encoding='utf-8'))['ruta'])
        except Exception: pass
    p = os.path.join(RAIZ, 'herramientas', 'clases_propias.txt')
    if os.path.exists(p):
        for l in open(p, encoding='utf-8'):
            l = l.split('#')[0].strip()
            if l: r.add(l)
    return sorted(r)

def proteger():
    n = 0
    for ruta in rutas():
        f = os.path.join(RAIZ, ruta)
        if not os.path.exists(f): continue
        h = open(f, encoding='utf-8').read()
        if ON in h: open(f, 'w', encoding='utf-8').write(h.replace(ON, OFF, 1)); n += 1
    print(f'Protegidas: {n} clase(s) no se actualizarán solas.')

def restaurar():
    n = 0
    for f in glob.glob(os.path.join(RAIZ, 'periodo-*', '**', '*.html'), recursive=True):
        h = open(f, encoding='utf-8', errors='replace').read()
        if OFF in h: open(f, 'w', encoding='utf-8').write(h.replace(OFF, ON, 1)); n += 1
    print(f'Restauradas: {n} clase(s).')

def anotar(archivo):
    prot = set(rutas()); f = os.path.join(RAIZ, archivo)
    if not os.path.exists(f): return
    lineas = open(f, encoding='utf-8').read().split('\n'); out = []
    for l in lineas:
        m = re.match(r'\| `([^`]+)` \|', l)
        if m and m.group(1) in prot:
            l = f'| `{m.group(1)}` | constructor del repo | 🛡️ protegida | hecha con herramientas/construir_clase.py: no se pasa sola al motor 43 (se reconstruye con ese constructor) |'
        out.append(l)
    texto = '\n'.join(out)
    filas = [l for l in out if l.startswith('| `')]
    c = lambda s: sum(1 for l in filas if s in l)
    resumen = (f'**{c("✅") + c("↻")}** al día · **{c("🛡️")}** protegidas (constructor del repo) · '
               f'**{c("📜")}** en formato antiguo / otra plantilla · **{c("❌")}** rechazadas')
    texto = re.sub(r'^\*\*\d+\*\* al día.*$', resumen, texto, count=1, flags=re.M)
    open(f, 'w', encoding='utf-8').write(texto)
    print('Informe anotado:', resumen)

if __name__ == '__main__':
    a = sys.argv[1:]
    if '--proteger' in a: proteger()
    elif '--restaurar' in a: restaurar()
    elif '--anotar' in a: anotar(a[a.index('--anotar') + 1])
    else: print(__doc__)
