# Generador de las clases de Aritmética 5° Período 1 (clases de 3 horas)

Cada semana = 1 HTML con **Sesión 1 (60 min)** + **Sesión 2 (120 min)**, ~38 pantallas, 50 preguntas, ~24 ilustraciones incrustadas (peso ≥ 2 MB).

Pasos (desde esta carpeta, con los repos `Clases` y `Luis` clonados en `/home/claude/w/clases` y `/home/claude/w/juego`):
1. `base5.html` = plantilla del repo (Aritmética 4° P1 Semana 3 original: `git show 19edc7d^:periodo-1/aritmetica-4/semana3_mat4_p1.html`) con 4°→5° (`mat_4_`→`mat_5_`, `mat4p1`→`mat5p1`, `401`→`501`, `Aritmética 4°`→`Aritmética 5°`).
2. `python3 imgs51.py` genera las ilustraciones en `out51/` (usa `art5.py`, fuentes de `recursos/fuentes` convertidas a TTF en `gen/fonts/`).
3. `python3 build5.py v5w1` genera `semana1_mat5_p1.html` (contenido en `v5w1.py`; ayudas en `wlib5.py`).
4. Registrar: `recursos/js/aula-minijuego-datos.js` y `aula-cuadernos-datos.js` (clave `mat5_p1_sN`), `python herramientas/crear_indice.py N aritmetica 5`, `python herramientas/crear_manifiesto.py`.
Para otra semana: copiar `v5w1.py` → `v5wN.py` (NUM, OUTDIR, contenido) y `imgs51.py` → `imgs5N.py`.
