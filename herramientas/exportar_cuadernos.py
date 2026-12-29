#!/usr/bin/env python3
"""Exporta herramientas/cuadernos_fuente.py -> recursos/js/aula-cuadernos-datos.js (y valida: teoría 2-4 líneas, taller = 5 ejercicios)."""
import json, os, sys
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(RAIZ, 'herramientas'))
from cuadernos_fuente import D
js = ('/* Contenido de los dos cuadernos de cada clase (se copian a mano en el cuaderno físico; nada se escribe en el PC).\n'
      '   Clave: area+grado_pPERIODO_sSEMANA. Plantilla obligatoria: docs/PLANTILLA_CUADERNOS.md. */\n'
      'window.AULA_CUADERNOS = ' + json.dumps(D, ensure_ascii=False, indent=1) + ';\n')
open(os.path.join(RAIZ, 'recursos/js/aula-cuadernos-datos.js'), 'w', encoding='utf-8').write(js)
print('✔', len(D), 'clases exportadas')
