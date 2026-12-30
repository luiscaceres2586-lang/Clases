#!/usr/bin/env python3
"""Guarda una copia fechada de la clase guía y de todo el código que carga. Uso: python3 herramientas/respaldar_plantilla.py"""
import os, re, shutil, subprocess, datetime
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
G = 'periodo-1/aritmetica-4/semana1_mat4_p1.html'
def archivos():
    s = open(os.path.join(R, G), encoding='utf-8').read()
    f = [G] + re.findall(r'(?:src|href)="\.\./\.\./(recursos/[^"?]+\.(?:js|css))', s)
    m = open(os.path.join(R, 'recursos/js/plantilla-maestra.js'), encoding='utf-8').read()
    f += ['recursos/js/plantilla-maestra.js'] + [f'recursos/js/{n}.js' for n in re.findall(r"'([\w-]+)'", re.search(r'FORMA = \[(.*?)\]', m)[1])]
    return [x for x in dict.fromkeys(f) if os.path.isfile(os.path.join(R, x))]
if __name__ == '__main__':
    c = subprocess.check_output(['git', '-C', R, 'rev-parse', '--short', 'HEAD'], text=True).strip()
    d = f'respaldos/plantilla/{datetime.date.today()}_{c}'
    for x in archivos():
        os.makedirs(os.path.dirname(os.path.join(R, d, x)), exist_ok=True)
        shutil.copy2(os.path.join(R, x), os.path.join(R, d, x))
    print(d, len(archivos()), 'archivos')
