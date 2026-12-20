#!/usr/bin/env python3
"""Construye las clases de Tecnología 4° (período 1) con el MISMO diseño y motor que las de Aritmética P1.

  python3 herramientas/monolito_tec/construir_tecnologia_p1.py          # las 9 semanas
  python3 herramientas/monolito_tec/construir_tecnologia_p1.py 3 4      # solo algunas

Lee contenido/semanaN_tec4_p1.json (el contenido) y herramientas/cuadernos_fuente.py (el cuaderno),
y escribe periodo-1/tecnologia-4/semanaN_tec4_p1.html.  Solo cambian la paleta, los íconos y el contenido.
Después ejecuta:  python3 herramientas/crear_indice_galaxia.py 1 tec   y   python3 herramientas/crear_manifiesto.py
"""
import sys, json, os
AQUI = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, AQUI)
import monolito
R = monolito.REPO
ns = {}
exec(open(os.path.join(R, 'herramientas', 'cuadernos_fuente.py'), encoding='utf-8').read(), ns)
D = ns['D']
for n in ([int(x) for x in sys.argv[1:]] or range(1, 10)):
    c = json.load(open(os.path.join(R, 'contenido', f'semana{n}_tec4_p1.json'), encoding='utf-8'))
    d = D[f'tec4_p1_s{n}']
    html, info = monolito.build(c, (d['tema'], d['teoria'], d['ejemplo'], d['taller'], d['formulas']))
    open(os.path.join(R, 'periodo-1', 'tecnologia-4', f'semana{n}_tec4_p1.html'), 'w', encoding='utf-8').write(html)
    print(f'  ✓ semana{n}_tec4_p1.html  {c["meta"]["titulo"]}  {info}  {len(html)//1024} KB')
