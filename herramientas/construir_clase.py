#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Construye una clase a partir de su contenido (JSON) + la plantilla de juego v38.

Uso:   python3 herramientas/construir_clase.py contenido/semana1_mat4_p1.json
El JSON lleva: ruta (salida), tituloPagina, h1, sub, meta{...}, slides[...]
Cada diapositiva «info» puede llevar:  previa{q,ops,ok,porQue}  y  pasos[{t,d,ej}]
Plantilla: recursos/plantillas/clase-motor.html   ·   Diseño: recursos/css/aula-juego-v38.css + herramientas/v38.js · Guardado/menú/panel docente: herramientas/v39.js · Nota gigante + reintento: herramientas/v40.js · Reglas: docs/REGLAS_DE_CLASE.md
"""
import json, os, re, sys
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def construir(ruta_json):
    c = json.load(open(ruta_json, encoding='utf-8'))
    h = open(os.path.join(RAIZ, 'recursos/plantillas/clase-motor.html'), encoding='utf-8').read()
    v38 = open(os.path.join(RAIZ, 'herramientas/v38.js'), encoding='utf-8').read()
    v39 = open(os.path.join(RAIZ, 'herramientas/v39.js'), encoding='utf-8').read().replace('__CLAVE_DOC__', open(os.path.join(RAIZ, 'herramientas/clave_docente.txt')).read().strip())
    v40 = open(os.path.join(RAIZ, 'herramientas/v40.js'), encoding='utf-8').read()
    datos = json.dumps({'meta': c['meta'], 'slides': c['slides']}, ensure_ascii=False, indent=1)
    h = h.replace('__DATOS__', datos.replace('</', '<\\/'))
    h = h.replace('__TITULO_PAGINA__', c['tituloPagina']).replace('__H1__', c['h1']).replace('__SUB__', c['sub'])
    marca = 'window.CLASE_API ='
    assert h.count(marca) == 1, 'no encuentro el punto de inyección del diseño'
    h = h.replace(marca, v38 + '\n' + v39 + '\n' + v40 + '\n' + marca, 1)
    salida = os.path.join(RAIZ, c['ruta'])
    os.makedirs(os.path.dirname(salida), exist_ok=True)
    open(salida, 'w', encoding='utf-8').write(h)
    print('✔', c['ruta'], len(c['slides']), 'diapositivas')
    # cada clase DEBE tener su contenido de cuadernos (teoría corta + taller de 5 ejercicios)
    m = re.match(r'semana(\d+)_(mat|tec)(\d)_p(\d)', c['meta']['claseId'])
    clave = m.group(2) + m.group(3) + '_p' + m.group(4) + '_s' + m.group(1)
    datos_c = open(os.path.join(RAIZ, 'recursos/js/aula-cuadernos-datos.js'), encoding='utf-8').read()
    if '"' + clave + '"' not in datos_c:
        print('⚠️  FALTA el contenido de los cuadernos de', clave, 'en recursos/js/aula-cuadernos-datos.js (teoría corta + 5 ejercicios de taller)')

if __name__ == '__main__':
    for p in sys.argv[1:] or []: construir(p)
