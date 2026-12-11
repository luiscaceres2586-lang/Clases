#!/usr/bin/env python3
"""Crea el menú «galaxia» de un período copiando el estilo del menú del período 4.

USO
  python herramientas/crear_indice_galaxia.py 1            # Aritmética 4°, período 1
Edita la lista SEMANAS de abajo cuando agregues clases nuevas (tema, subtítulo, universo, color, ícono)
y vuelve a ejecutarlo. Las semanas cuya clase no existe en la carpeta salen «En construcción».
"""
import os, re, sys, json
RAIZ = os.path.normpath(os.path.join(os.path.dirname(__file__), '..'))
PLANTILLA = os.path.join(RAIZ, 'periodo-4', 'aritmetica-4', 'index_aritmetica4_p4.html')   # menú de referencia

# ── Misiones por período (solo se listan las que ya tienen nombre; las demás salen como «próxima misión») ──
SEMANAS = {
 1: {1: dict(tema="🔢 Números de seis cifras", sub="Lee, escribe y compara números hasta 999.999", universo="Centro de Cifras", color="#3ABEDB", icon="🔢"),
     2: dict(tema="🏙️ Los millones de la feria", sub="Lee, escribe y compara números hasta los millones", universo="Feria de Cúcuta", color="#7C3AED", icon="🏙️"),
     3: dict(tema="➕ Suma y resta de grandes números", sub="Suma y resta con números grandes", universo="Taller de Cálculo", color="#F59E0B", icon="➕")},
}
TEMA = {1: ('ARENA GAMER DE CIFRAS', 'NÚMEROS GRANDES')}
PEND = dict(tema="🔒 Próxima misión", sub="Se activará muy pronto", universo="En construcción", color="#6B7280", icon="🔒")

def crear(periodo):
    t = open(PLANTILLA, encoding='utf-8').read()
    carpeta = os.path.join(RAIZ, f'periodo-{periodo}', 'aritmetica-4')
    metas = []
    for n in range(1, 10):
        d = dict(SEMANAS.get(periodo, {}).get(n, PEND))
        f = f'semana{n}_mat4_p{periodo}.html'
        d['archivo'] = f if os.path.exists(os.path.join(carpeta, f)) else None
        d['num'] = n
        metas.append(d)
    js = 'const INDEX_SEMANAS_META = [\n' + ',\n'.join('  ' + json.dumps(m, ensure_ascii=False) for m in metas) + '\n];'
    t, k = re.subn(r'const INDEX_SEMANAS_META = \[.*?\n\];', lambda _: js, t, count=1, flags=re.S)
    assert k == 1, 'no se encontró INDEX_SEMANAS_META'
    tv, titulo = TEMA.get(periodo, ('ARENA GAMER', 'NÚMEROS'))
    t = re.sub(r'(?i)per[ií]odo 4', lambda m: m.group(0)[:-1] + str(periodo), t)
    t = t.replace('_p4', f'_p{periodo}').replace('periodo:       4,', f'periodo:       {periodo},')
    t = t.replace('ARENA GAMER DECIMAL', tv).replace('NÚMEROS DECIMALES', titulo)
    t = t.replace('con los decimales', 'con los números')
    t = t.replace('mat4_p4', f'mat4_p{periodo}')
    # para que crear_indice.py no lo pise: no debe contener el nombre de ese script en las primeras líneas
    destino = os.path.join(carpeta, f'index_aritmetica4_p{periodo}.html')
    open(destino, 'w', encoding='utf-8').write(t)
    print(f'  ✓ {os.path.relpath(destino, RAIZ)}  ({sum(1 for m in metas if m["archivo"])} de 9 semanas listas)')

if __name__ == '__main__':
    crear(int(sys.argv[1]) if len(sys.argv) > 1 else 1)
