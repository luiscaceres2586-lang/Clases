#!/usr/bin/env python3
"""Construye los diagnósticos iniciales (uno por materia y grado) a partir de contenido/diagnostico_*.json.

Uso:  python3 herramientas/construir_diagnostico.py            → los construye todos
      python3 herramientas/construir_diagnostico.py contenido/diagnostico_mat4_p1.json

Cada JSON se valida (ids únicos, tipos conocidos, una sola respuesta correcta, etc.), las respuestas
correctas de los quiz se reparten entre A, B y C (no queda siempre la primera) y se escribe el HTML en
la carpeta del curso. Para editar una pregunta basta cambiar el JSON y volver a ejecutar este comando."""
import glob, json, os, re, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TIPOS = {'tarjetas', 'chips', 'duelo', 'escala', 'semaforo', 'texto', 'quiz', 'unir', 'clasificar', 'ordenar', 'relampago'}
GUIAS = {'sakura', 'antarez', 'fenec', 'sensei', 'tanuki'}


def validar(d, ruta):
    err = []
    for k in ('id', 'materia', 'area', 'grado', 'periodo', 'anio', 'titulo', 'ruta', 'mundo', 'estaciones'):
        if k not in d: err.append('falta «%s»' % k)
    if not re.match(r'^diag_[a-z0-9_]{3,40}$', str(d.get('id', ''))): err.append('id inválido (diag_xxx en minúsculas)')
    ids = set()
    for e in d.get('estaciones', []):
        if e.get('guia') not in GUIAS: err.append('estación %s: guía desconocida' % e.get('id'))
        for p in e.get('pasos', []):
            pid = p.get('id'); t = p.get('tipo')
            if not pid or pid in ids: err.append('id de paso repetido o vacío: %s' % pid)
            ids.add(pid)
            if t not in TIPOS: err.append('%s: tipo desconocido %s' % (pid, t)); continue
            if t in ('tarjetas', 'chips'):
                if len(p.get('opciones', [])) < 2: err.append('%s: necesita 2 o más opciones' % pid)
                if len({o['v'] for o in p['opciones']}) != len(p['opciones']): err.append('%s: valores repetidos' % pid)
            if t == 'duelo' and len(p.get('pares', [])) < 3: err.append('%s: mínimo 3 duelos' % pid)
            if t in ('escala', 'semaforo') and not p.get('items'): err.append('%s: sin items' % pid)
            if t == 'quiz':
                if sum(1 for o in p.get('opciones', []) if o.get('ok')) != 1: err.append('%s: debe tener exactamente 1 opción ok' % pid)
                if not 2 <= len(p.get('opciones', [])) <= 4: err.append('%s: de 2 a 4 opciones' % pid)
            if t == 'unir' and len(p.get('pares', [])) < 3: err.append('%s: mínimo 3 pares' % pid)
            if t == 'clasificar':
                zs = {z['id'] for z in p.get('zonas', [])}
                if not 2 <= len(zs) <= 3: err.append('%s: 2 o 3 zonas' % pid)
                if any(i.get('z') not in zs for i in p.get('items', [])) or len(p.get('items', [])) < 4: err.append('%s: items con zona inválida o menos de 4' % pid)
            if t == 'ordenar' and len(p.get('items', [])) < 3: err.append('%s: mínimo 3 elementos' % pid)
            if t == 'relampago' and len(p.get('items', [])) < 4: err.append('%s: mínimo 4 frases' % pid)
            if t in ('quiz', 'unir', 'clasificar', 'ordenar', 'relampago') and not p.get('tema'): err.append('%s: falta «tema» (sirve para el resumen por tema)' % pid)
    for c in d.get('resumenCampos', []):
        if c['paso'] not in ids: err.append('resumenCampos apunta a un paso que no existe: %s' % c['paso'])
    for i in d.get('insignias', []):
        s = i.get('si', {})
        if s.get('tipo') in ('incluye', 'igual') and s.get('paso') not in ids: err.append('insignia %s apunta a un paso que no existe' % i.get('id'))
    if err: raise SystemExit('✗ %s\n  - ' % ruta + '\n  - '.join(err))


def repartir_quiz(d):
    """La opción correcta rota entre A, B, C… para que no sea siempre la primera."""
    n = 0
    for e in d['estaciones']:
        for p in e['pasos']:
            if p['tipo'] == 'quiz':
                ops = p['opciones']; ci = [i for i, o in enumerate(ops) if o.get('ok')][0]
                t = n % len(ops); n += 1; ops.insert(t, ops.pop(ci))


def construir(ruta_json):
    d = json.load(open(ruta_json, encoding='utf8')); validar(d, ruta_json); repartir_quiz(d)
    plantilla = open(os.path.join(RAIZ, 'recursos/plantillas/diagnostico.html'), encoding='utf8').read()
    datos = json.dumps(d, ensure_ascii=False).replace('</', '<\\/')
    html = plantilla.replace('@@TITULO@@', d['titulo'] + ' · ' + d['materia'] + ' ' + str(d['grado']) + '°').replace('@@DATOS@@', datos)
    salida = os.path.join(RAIZ, d['ruta']); os.makedirs(os.path.dirname(salida), exist_ok=True)
    open(salida, 'w', encoding='utf8').write(html)
    pasos = sum(len(e['pasos']) for e in d['estaciones'])
    print('✔ %s  (%d estaciones · %d pasos · %.0f KB)' % (d['ruta'], len(d['estaciones']), pasos, len(html) / 1024))


if __name__ == '__main__':
    archivos = sys.argv[1:] or sorted(glob.glob(os.path.join(RAIZ, 'contenido/diagnostico_*.json')))
    if not archivos: raise SystemExit('No hay contenido/diagnostico_*.json')
    for a in archivos: construir(a)
