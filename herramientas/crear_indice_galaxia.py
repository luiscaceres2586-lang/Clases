#!/usr/bin/env python3
"""Crea el menú «galaxia» de un período copiando el estilo del menú del período 4.

USO
  python herramientas/crear_indice_galaxia.py 1            # Aritmética 4°, período 1
  python herramientas/crear_indice_galaxia.py 1 tec        # Tecnología 4°, período 1 (mismo menú, con sus colores e íconos)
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
SEMANAS_TEC = {
 1: {1: dict(tema="🧼 Guardianes de la sala", sub="Normas y cuidado del equipo de la sala", universo="Sala de Informática", color="#3ABEDB", icon="🧼"),
     2: dict(tema="🔍 Detectives de la tecnología", sub="Qué es la tecnología y para qué se inventa", universo="Laboratorio de Inventos", color="#7C3AED", icon="🔍"),
     3: dict(tema="✂️ Herramientas simples", sub="Elige la herramienta justa para cada tarea", universo="Taller de Inventores", color="#F59E0B", icon="✂️"),
     4: dict(tema="🏺 Proceso artesanal", sub="Hecho a mano: cada pieza es única", universo="Taller de Artesanos", color="#E4372B", icon="🏺"),
     5: dict(tema="🏭 Proceso industrial", sub="Producción en serie con máquinas", universo="La Gran Fábrica", color="#16A34A", icon="🏭"),
     6: dict(tema="🌐 Introducción a Internet", sub="La gran red que conecta el mundo", universo="Telaraña Digital", color="#EC4899", icon="🌐"),
     7: dict(tema="🧭 Navegadores y buscadores", sub="Navega y busca información con seguridad", universo="Puerto del Navegante", color="#0EA5E9", icon="🧭"),
     8: dict(tema="✉️ Comunicación y redes", sub="Mensajes con respeto, antes y ahora", universo="Correo Galáctico", color="#F97316", icon="✉️"),
     9: dict(tema="🛡️ Seguridad y netiqueta", sub="Cuida tus datos y trata bien a los demás", universo="Escudo Digital", color="#8B5CF6", icon="🛡️")},
}
AREAS = {
 'mat': dict(carpeta='aritmetica-4', pref='mat4', plantilla=('periodo-4', 'aritmetica-4', 'index_aritmetica4_p4.html'), indice='index_aritmetica4_p{p}.html', semanas=SEMANAS),
 'tec': dict(carpeta='tecnologia-4', pref='tec4', plantilla=('periodo-4', 'tecnologia-4', 'index_tecnologia4_p4.html'), indice='index_tecnologia4_p{p}.html', semanas=SEMANAS_TEC),
}
PEND = dict(tema="🔒 Próxima misión", sub="Se activará muy pronto", universo="En construcción", color="#6B7280", icon="🔒")

def crear(periodo, area='mat'):
    A = AREAS[area]
    t = open(os.path.join(RAIZ, *A['plantilla']), encoding='utf-8').read()
    carpeta = os.path.join(RAIZ, f'periodo-{periodo}', A['carpeta'])
    metas = []
    for n in range(1, 10):
        d = dict(A['semanas'].get(periodo, {}).get(n, PEND))
        f = f"semana{n}_{A['pref']}_p{periodo}.html"
        d['archivo'] = f if os.path.exists(os.path.join(carpeta, f)) else None
        d['num'] = n
        metas.append(d)
    js = 'const INDEX_SEMANAS_META = [\n' + ',\n'.join('  ' + json.dumps(m, ensure_ascii=False) for m in metas) + '\n];'
    t, k = re.subn(r'const INDEX_SEMANAS_META = \[.*?\n\];', lambda _: js, t, count=1, flags=re.S)
    assert k == 1, 'no se encontró INDEX_SEMANAS_META'
    t = re.sub(r'(?i)per[ií]odo 4', lambda m: m.group(0)[:-1] + str(periodo), t)
    t = t.replace('_p4', f'_p{periodo}').replace('periodo:       4,', f'periodo:       {periodo},').replace('periodo:4,', f'periodo:{periodo},')
    if area == 'mat':
        tv, titulo = TEMA.get(periodo, ('ARENA GAMER', 'NÚMEROS'))
        t = t.replace('ARENA GAMER DECIMAL', tv).replace('NÚMEROS DECIMALES', titulo).replace('con los decimales', 'con los números')
    t = t.replace(f"{A['pref']}_p4", f"{A['pref']}_p{periodo}")
    # para que crear_indice.py no lo pise: no debe contener el nombre de ese script en las primeras líneas
    destino = os.path.join(carpeta, A['indice'].format(p=periodo))
    open(destino, 'w', encoding='utf-8').write(t)
    print(f'  ✓ {os.path.relpath(destino, RAIZ)}  ({sum(1 for m in metas if m["archivo"])} de 9 semanas listas)')

if __name__ == '__main__':
    crear(int(sys.argv[1]) if len(sys.argv) > 1 else 1, sys.argv[2] if len(sys.argv) > 2 else 'mat')
