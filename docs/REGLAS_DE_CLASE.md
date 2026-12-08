# Reglas de diseño de TODAS las clases (Aula Gamificada)

Estas reglas son del Profe. Se aplican **solas** a toda clase que se cree con `herramientas/construir_clase.py`
(el constructor inyecta los módulos `v38`, `v39` y `v40`). Si una clase se hace a mano, debe cumplirlas igual.

## 1. Nota al terminar (v40)
- **Apenas termina la última actividad que cuenta para la nota** (el reto final), aparece una pantalla completa con
  **«TU NOTA EN ESTA CLASE»** en el tamaño más grande posible (más de 200 px en computador), con color
  (verde ≥ 4,0 · ámbar ≥ 3,0 · rojo < 3,0), mensaje, «X de Y preguntas correctas» y el botón **Volver a hacerla**.
- La **diapositiva final** abre con esa misma nota gigante y el botón, **antes** de medallas, logros e insignia.
- El estudiante debe saber cuánto sacó **sin buscarlo**: nunca se esconde la nota al final de una página larga.
- Si la nota es 5,0 se muestra «¡Nota perfecta!»; si no quedan oportunidades, se avisa.

## 2. «Volver a hacerla» (reintento) (v40)
- Cuesta 1 oportunidad de práctica (`MAX_VIDAS`); **la mejor nota siempre se conserva**.
- En el reintento **solo se pasa por lo que influye en la nota** (quizzes y reto final). Todo lo demás se omite:
  lecciones, juegos, sopa, memoria, minijuego «Respiro», candado, tickets, etc.
- Se puede entrar a cualquier otra diapositiva **solo si el estudiante quiere** (leer o repasar) desde el mapa de la izquierda.
  En modo reintento el mapa marca **⭐ NOTA** en lo que cuenta y **«opcional»** en lo demás, y hay un aviso amarillo arriba.

## 3. Guardado (v39)
- **Autoguardado garantizado**: en cada pantalla, en cada respuesta, cada 4 s, al ocultar la pestaña y al cerrar. `aula-sync.js`
  envía al servidor (y lo deja pendiente si no hay internet). La plantilla **debe cargar** `aula-sync.js` (primero),
  `aula-config.js` y `aula-contexto.js`.
- **Menú del estudiante «☰ Menú»**: 💾 Guardar ahora · 🚪 Guardar y salir (semanas) · 🏠 Guardar e ir a la portada ·
  🔒 Cerrar sesión (guarda y cierra el perfil). Además botones 💾/🚪 al pie del mapa en computador.
- **Panel docente**: la «ℒ» secreta del HUD + clave numérica (`herramientas/clave_docente.txt`): Stats, Respuestas, Reset,
  Herramientas (modo admin, ir a slide, ajuste de nota, cronómetro, semáforo, pregunta oral) y Foco.

## 4. Diseño de juego a pantalla completa (v38)
- La clase usa **todo el alto y el ancho**: mapa de misión (izquierda, delgado) · escenario ancho (centro) · ARIA y metas (derecha, delgado).
- HUD y barra de contexto **compactos**; no hay scroll de página en computador (solo el escenario).
- Arte tomado del juego (Luis): fondos, cristales, monedas, insignias (`recursos/imagenes/juego-v38/`).
- **Cada Misión (diapositiva «info») lleva**: `previa` (pregunta de arranque sin nota, obligatoria antes de ver la explicación)
  y `pasos` (3–4 pasos numerados con ejemplo), más `texto` (idea clave) y `ejemplo` resuelto.
- **Minijuego «Respiro»** opcional tras el Quiz 1 (`recursos/js/aula-minijuego-datos.js`).
- Texto de respuestas: dejar siempre el espacio de la letra A/B/C (`padding-left: 62px`).

## 5. Cómo crear una clase nueva
1. Copia `contenido/semana1_mat4_p1.json` a `contenido/<claseId>.json` y cambia ruta, textos, `meta` y diapositivas.
2. `python3 herramientas/construir_clase.py contenido/<claseId>.json`
3. Agrega su minijuego en `recursos/js/aula-minijuego-datos.js` (clave `mat4_p1_s2`, etc.; `despues` = id del primer quiz).
4. Activa la semana en el índice del curso, regenera el manifiesto (`herramientas/crear_manifiesto.py`) y prueba en navegador.
