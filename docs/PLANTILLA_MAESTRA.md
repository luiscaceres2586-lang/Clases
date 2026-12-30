# Plantilla maestra

Clase guía: `periodo-1/aritmetica-4/semana1_mat4_p1.html`
Versión documentada: commit `3e58169` (29/12/2026). **No es la definitiva**: seguirá cambiando.

## Regla (29/12/2026, reemplaza «solo cuando el profe diga actualiza el repo»)
Toda mejora de **forma** hecha para la clase guía pasa **automáticamente** a todas las clases semanales.
El motor es `recursos/js/plantilla-maestra.js`: lo carga `aula-config.js` y este carga los módulos de su lista `FORMA`.

| Cambio | Ejemplos | Dónde va |
|---|---|---|
| Forma | menú, botones, colores, letras, ventanas, animaciones, juegos genéricos, sesión | Módulo en `recursos/js/` agregado a `FORMA` |
| Tema | textos, ejemplos, números, preguntas, teoría, imágenes propias de la lección | Solo en la clase. Nunca en `FORMA` |

Un módulo de `FORMA`: no menciona datos del tema ni claves de una sola clase; comprueba que existan `SL`, `st` y
`#slide-content` antes de usarlos; no cambia notas ni respuestas; se prueba en todas las clases antes de subir.
Las mejoras de forma se escriben en módulos, **no** dentro del HTML de la guía (lo incrustado no se propaga).

## Inventario de la clase guía

### A. Recorrido (21 pantallas, 4 fases)
| Fase | Pantallas |
|---|---|
| 1. Descubre | s0 portada con objetivo · s1 repaso de lo anterior · s2 qué se hará · s3 marcas del cuaderno · s4 historia del villano · s5 y s6 explicación · s7 explorador interactivo |
| 2. Practica | s8 Quiz 1 · s9 arrastrar · s10 completar · s11 explicación · s12 unir · s13 Quiz 2 |
| 3. Repasa | s14 refuerzo en casa · s15 mapa mental · s16 tabla comparativa · s17 sopa de letras · s18 ruleta de retos |
| 4. Gran reto | s19 evaluación final · s20 cierre |

### B. Menú, navegación y guía
- Mapa de 4 fases con «Estás aquí», «Completado» y lista de pantallas plegable (`v3menu`). El estudiante no salta evaluaciones.
- Franja de guía con fase, instrucción según el tipo de pantalla y avance (`v7guia`, `v7css`).
- Menú único retráctil (lo carga `aula-contexto.js`), barra de período, área, grado y semana, aviso de otro período.
- Modo en línea y sin internet. Herramientas dentro del menú (`ui-semana1`, `aula-v53`).

### C. Aspecto
- Fuentes locales, tema visual (`v2css`), ilustraciones SVG propias: casas, ábaco, recta numérica (`v2js`, `v6extra`).
- Imágenes que se amplían al tocarlas (`mejoras-visuales`). Corrección de contraste (`aula-contraste`).
- Ventanas emergentes con heroína (`aula-v55`). Orden visual (`aula-v51`).
- Guías según la actividad: Sensei, Sakura, Antarez, Fénec (`aula-guias`). Profes héroes en las lecturas (`aula-heroes`).
- Sakura y Antarez actuales; no usar Kage ni las versiones antiguas.

### D. Aprendizaje y juego
- «Aprende antes de jugar» y marcos del juego (`ui-semana1`).
- «Pruébalo tú»: constructor y comparador (`aula-visual`).
- Minirretos de 2 minutos con comodines y monedas (`v2js`, `aula-v52`).
- Minijuego «Respiro» tras el Quiz 1 (`aula-minijuego` y sus datos).
- Cuadernos de teoría (4 líneas) y taller (`aula-cuadernos` y sus datos; ver PLANTILLA_CUADERNOS.md).
- Quiz como batalla de jefe (`aula-jefe`), en modo juego (`quiz-juegos`) y arrastrando para lanzar, con explosión y racha (`aula-v57`).
- Batalla de las casas contra el Mago del Caos (`mejoras-semana1`).
- Tienda del cajero con pesos colombianos (`aula-v54`). Tienda del dojo, cupones y segunda oportunidad (`dojo`).
- Álbum de villanos (`album-villanos`). Confeti y sonido sintetizado.

### E. Asistente
ARIA: chat, voz, avatar arrastrable, lector del contenido de la clase, diccionario, banco de métodos, filtro de lenguaje y consulta opcional a Wikipedia y Gemini. **La clave de Gemini nunca se sube al repositorio.**

### F. Nota, guardado y sesión
- 30 preguntas evaluables, 8 vidas (`MAX_VIDAS`). La nota sale solo de los quizzes.
- Cronómetro de lectura antes de habilitar «Siguiente». Nota visible al terminar y reintento (REGLAS_DE_CLASE.md).
- Sincronización con el servidor (`aula-sync`), configuración (`aula-config`), resumen `AULA_RESUMEN`.
- El estudiante entra una sola vez; guardar y salir; cierre a los 10 minutos sin actividad (`aula-v56`).
- Panel docente: vidas, reinicio, modo de clase (`panel-clase`).

## Cómo actualizar («actualiza el repo»)
1. `git pull` y `git diff <última sincronización> HEAD -- periodo-1/aritmetica-4/semana1_mat4_p1.html recursos/`
2. `python3 herramientas/respaldar_plantilla.py`
3. Anotar las mejoras nuevas en `CAMBIOS_PLANTILLA.md` y en este inventario.
4. Aplicarlas a las demás clases, adaptando los datos de cada lección (claves de minijuego, cuadernos, héroes, «Pruébalo tú», glosario).
5. Probar cada clase en el navegador: abre sin errores, avanza, califica y guarda.
6. Regenerar `offline-manifest.json`, subir a `main` y anotar el commit como última sincronización.

## Cuidados
- Varios módulos están hechos solo para esta semana (`v2js`, `v6extra`, `aula-v51` a `aula-v54`, `mejoras-semana1`): tienen textos e ids de matemáticas. No se copian tal cual; hay que generalizarlos.
- `herramientas/construir_clase.py` **no** reproduce esta clase (se pierden menú, dojo y más). No usarlo para actualizar.
- `herramientas/aplicar_plantilla.py` agrega a cada clase solo las piezas comunes que le falten; si una pieza de la guía cambia dentro del HTML, hay que reemplazarla en las demás.

## Última sincronización
29/12/2026: parte común aplicada a las clases semanales con `herramientas/aplicar_plantilla.py`, partiendo de la guía en `3e58169`.

Pendiente (necesita contenido propio de cada lección): ilustraciones y retos (`v2js`, `v6extra`, `aula-v51`, `aula-v52`, `aula-v54`), Profes héroes y «Pruébalo tú».
Por revisar: el botón «Pizarra» tapa parte del menú en Aritmética 4° del período 4.

Última revisión: arte de `796799e` llevado a todas las clases mediante `FORMA` (29/12/2026).
