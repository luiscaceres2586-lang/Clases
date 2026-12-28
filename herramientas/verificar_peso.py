#!/usr/bin/env python3
"""Verifica el peso mínimo de las clases (herramientas/peso_minimo.txt).

Uso:  python herramientas/verificar_peso.py           # informa y sale con 1 si alguna clase pesa menos del mínimo
      python herramientas/verificar_peso.py --aviso   # solo avisa (salida 0)
Por qué: una clase de menos de 2 MB casi siempre le falta algo (gráficos, juegos o planeación).
"""
import fnmatch, glob, os, re, sys

RAIZ = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))


def peso(ruta):
    """HTML más las imágenes que la clase carga de recursos/imagenes/incrustadas/."""
    with open(ruta, encoding='utf-8', errors='replace') as f:
        usadas = set(re.findall(r'recursos/imagenes/incrustadas/([0-9a-f]{14}\.\w+)', f.read()))
    total = os.path.getsize(ruta)
    for n in usadas:
        img = os.path.join(RAIZ, 'recursos', 'imagenes', 'incrustadas', n)
        if os.path.isfile(img):
            total += os.path.getsize(img)
    return total


def main():
    aviso = '--aviso' in sys.argv
    minimo, pats = 2.0, []
    ruta = os.path.join(RAIZ, 'herramientas', 'peso_minimo.txt')
    if os.path.exists(ruta):
        for linea in open(ruta, encoding='utf-8'):
            linea = linea.split('#')[0].strip()
            if not linea:
                continue
            if linea.upper().startswith('MINIMO_MB'):
                minimo = float(linea.split('=')[1].strip())
            else:
                pats.append(linea)
    paginas = sorted(glob.glob(os.path.join(RAIZ, 'periodo-*', '*', '*.html')))
    bajas = []
    print(f'Peso mínimo exigido: {minimo:.1f} MB')
    for p in paginas:
        rel = os.path.relpath(p, RAIZ).replace(os.sep, '/')
        if not any(fnmatch.fnmatch(rel, q) for q in pats):
            continue
        mb = peso(p) / 1048576
        ok = mb >= minimo
        print(f"  {'OK ' if ok else 'BAJA'}  {mb:5.2f} MB  {rel}")
        if not ok:
            bajas.append((rel, mb))
    for rel, mb in bajas:
        print(f'::warning::{rel} pesa {mb:.2f} MB (mínimo {minimo:.1f} MB): le faltan gráficos, juegos o contenido')
    if bajas:
        print(f'\n{len(bajas)} clase(s) por debajo del mínimo.')
        return 0 if aviso else 1
    print('\nTodas las clases cumplen el peso mínimo.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
