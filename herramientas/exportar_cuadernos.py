#!/usr/bin/env python3
"""Exporta herramientas/cuadernos_fuente.py -> recursos/js/aula-cuadernos-datos.js (y valida: teoría 2-4 líneas, taller = 5 ejercicios)."""
import json, os, sys
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(RAIZ, 'herramientas'))
from cuadernos_fuente import D
js = ('/* Contenido de los dos cuadernos de cada clase (se copian a mano en el cuaderno físico; nada se escribe en el PC).\n'
      '   Clave: area+grado_pPERIODO_sSEMANA. Reglas: docs/REGLAS_DE_CLASE.md §6. teoria: 2-4 líneas · formulas: 0-2 · ejemplo: 1 · taller: EXACTAMENTE 5. **x** = resaltado. */\n'
      'window.AULA_CUADERNOS = ' + json.dumps(D, ensure_ascii=False, indent=1) + ';\n')
open(os.path.join(RAIZ, 'recursos/js/aula-cuadernos-datos.js'), 'w', encoding='utf-8').write(js)
print('✔', len(D), 'clases exportadas')
