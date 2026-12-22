# Clases de Tecnología 4° · período 1

Tienen el **mismo diseño y motor** que las de Aritmética 4° P1 (panel lateral, nota, vidas, ARIA, cuadernos, ruleta, sopa de letras…).
Solo cambian la paleta (azul y morado), los íconos y el contenido.

- Contenido: `contenido/semanaN_tec4_p1.json` · Cuaderno: `herramientas/cuadernos_fuente.py`
- Construir: `python3 herramientas/monolito_tec/construir_tecnologia_p1.py` (todas) o `... 3 4` (algunas)
- Menú: `python3 herramientas/crear_indice_galaxia.py 1 tec`
- Sin conexión: `python3 herramientas/crear_manifiesto.py`
- La base es `recursos/plantillas/monolito-base-p1.html` (copia congelada de `semana8_mat4_p1`). Si algún día se mejora el motor de Aritmética, copia esa clase sobre la base y vuelve a construir.

Cada clase tiene 21 diapositivas: bienvenida, 3 de apertura, 3 de lectura, explorador, Quiz 1 (6), clasificar, completar, el orden, unir pares, Quiz 2 (6), refuerzo en casa, mapa mental, tabla, sopa de letras, ruleta de retos, evaluación final (10) y cierre. La nota se calcula sobre 22 preguntas.

## Imágenes
Los dibujos de cada lectura están en `recursos/imagenes/tec4-p1/*.svg`. Para que la clase pese y se vea como las de Aritmética, cada dibujo se convierte en un banner (arte del juego + el dibujo + un guía ninja) y se **incrusta** en el HTML:

1. `python3 herramientas/monolito_tec/ilustrar.py` (necesita `pip install pillow cairosvg`) crea los banners en `recursos/imagenes/tec4-p1/banners/` (no se suben a git).
2. `python3 herramientas/monolito_tec/construir_tecnologia_p1.py` arma las clases y las incrusta (cada una pesa unos 4 MB).

## Juego de memoria de parejas
Las tarjetas ocupan solo el tamaño de su texto, caben todas en pantalla y llevan un dibujo pequeño (un emoji según la palabra; `herramientas/monolito_tec/memoria_parche.py` tiene la lista). En el motor v38 se puede fijar el dibujo de una pareja con `ia` / `ib` en cada par.
