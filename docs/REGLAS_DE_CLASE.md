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

## 3b. Guías: los personajes del juego (aula-guias.js)
- **Sakura** (pelo rosa con morado) reemplaza a ARIA: panel derecho, reacciones, botón flotante, asistente y textos. Lo hace `recursos/js/aula-guias.js`
  (una sola capa visual, se carga al final de cada clase; si falla, la clase funciona igual). Imágenes livianas en `recursos/imagenes/guias/` (WebP, sí van en la descarga sin internet).
- En cada diapositiva aparece un guía según la actividad: **Maestro Sensei** = teoría y explicar · **Sakura** = guiar, repasar y final · **Antarez** = práctica, juegos y comprobar · **Fénec** = ayudante y festejo.
- Pantallas con poco alto (semanas 1 y 2): el guía sale como figura pequeña en la esquina (no quita espacio); con pantalla alta sale la tarjeta completa. En la plantilla P4 (semanas 3 en adelante) siempre sale la tarjeta.
- Convive con los **Profes héroes** (sección 10): en las lecturas con previa/pasos de la plantilla v38 el guía de `aula-guias.js` no aparece, para no duplicar.
- Está en todas las clases de Aritmética y Tecnología (Período 1 y Período 4) y en la plantilla `clase-motor.html`: las clases nuevas lo traen solo. Si falta, agrega `<script src="../../recursos/js/aula-guias.js?v=..."></script>` al final del HTML (después de los demás scripts) y regenera el manifiesto. Para quitarlo en una clase: borra esa línea.

## 3c. Menú de juego único (aula-menu.js)
- **Una sola barra delgada** (≈45 px) reemplaza las tres franjas de antes (barra Período/Área/Semana + aviso rojo + encabezado de la clase). Orbe de Sakura · período/área/semana · título · nota · botón ▲ para retraer.
- **Retraída**, solo queda el orbe flotando arriba a la derecha: la clase usa toda la pantalla. La preferencia se recuerda (`aula_menu_retraido`).
- **El orbe abre el panel** tipo videojuego: título de la clase, jugador y nota, tablero (monedas, XP, vidas, cofres en las clases con juego) y las acciones: Copiar teoría, Taller en clase, Guardar, Reintentar, Semanas, Inicio, En línea/Sin internet y «Guardar y volver al índice». El aviso «esta clase es del Período X y ahora vamos en el Período Y» vive en el panel (y un punto rojo en el orbe avisa).
- **No duplica lógica**: cada botón del panel «pulsa» el botón original de la clase (el encabezado original queda oculto, no borrado). Si el menú falla, vuelve la barra de siempre.
- **Cómo se carga**: `aula-contexto.js` lo trae solo en las clases (archivos `semanaN_...`); no hay que agregar nada a cada clase. Los índices del curso conservan la barra anterior.
- Arte del juego (`recursos/imagenes/menu/`): iconos, placa dorada, botón principal, cofres y retratos. Para cambiar el orbe o los iconos, cambia esos archivos.

## 4. Diseño de juego a pantalla completa (v38)
- La clase usa **todo el alto y el ancho**: mapa de misión (izquierda, delgado) · escenario ancho (centro) · Sakura y metas (derecha, delgado).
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

## 6. Los dos cuadernos: TEORÍA y TALLER EN CLASE (aula-cuadernos.js)
Reglas del Profe. Valen para **todas** las clases (ya hechas y nuevas):
- **Se copian a mano en el cuaderno físico. En el computador NO se escribe nada**: los cuadernos no tienen campos de texto.
- **Nada de esto entra en la nota.** La nota final sale **solo de los quizzes** (para que el cálculo sea exacto). El docente califica el taller
  en el cuaderno físico del estudiante.
- **Cuaderno de TEORÍA** (corto, solo lo básico): título · 2–4 líneas de teoría · 0–2 fórmulas/reglas · 1 ejemplo. Sin cosas que confundan.
  Cada línea va numerada y dice qué es (TÍTULO, TEORÍA, FÓRMULA, EJEMPLO) para que el estudiante sepa **exactamente qué copiar**.
- **Cuaderno de TALLER EN CLASE**: el título + **exactamente 5 ejercicios** del tema, numerados.
- **Siempre visibles**: dos botones grandes «📒 CUADERNO DE TEORÍA» y «📝 CUADERNO DE TALLER» (borde derecho en computador; barra inferior en celular).
  En el Período 4 los botones del HUD abren este mismo cuaderno. «✅ Ya lo copié» pone una ✓ (solo es una marca, no es nota).
- **Contenido** de cada clase: `herramientas/cuadernos_fuente.py` → `python3 herramientas/exportar_cuadernos.py` → `recursos/js/aula-cuadernos-datos.js`
  (clave `mat4_p1_s2` = área+grado_período_semana). El constructor avisa si a una clase le falta su contenido.
- Toda página de clase debe cargar, al final de `<body>`: `aula-cuadernos-datos.js` y `aula-cuadernos.js`.

## 7. Texto para pegar en el «prompt de creación de clases»
> Cada clase debe cargar `recursos/js/aula-cuadernos-datos.js` y `aula-cuadernos.js` y agregar su entrada en `herramientas/cuadernos_fuente.py`:
> Cuaderno de TEORÍA corto (título, 2–4 líneas de teoría, fórmula si aplica, 1 ejemplo) y Cuaderno de TALLER EN CLASE con exactamente 5 ejercicios.
> Ambos se copian a mano en el cuaderno físico: **nunca** pedir que escriban nada en el computador. La nota final sale solo de los quizzes.
> Además: nota gigante apenas termina el reto final y botón «Volver a hacerla» que solo pasa por los quizzes (ver §1 y §2),
> autoguardado + menú del estudiante + panel docente (§3), y diseño a pantalla completa (§4).

## 8. Quiz como BATALLA DE JEFE (aula-jefe.js)
Regla del Profe: **todo quiz y el reto final son una batalla**. Es solo presentación: **la nota, los aciertos y las vidas los calcula la clase igual que siempre**.
- **Jefe**: aparece con una escena cinemática (saltable) al empezar cada quiz: 1.º SOMBRA DE LA DUDA · 2.º GUARDIÁN DEL ERROR · 3.º SEÑOR DEL CAOS · reto final REY DEL CAOS.
- **Franja de batalla** siempre arriba del quiz: retrato del estudiante (radiante / normal / herido / agotado según sus errores), barra de vida de cada uno, racha 🔥.
- **Cada respuesta es un combate** (≈1,2 s) antes de ver la retroalimentación: acierto = Sakura o Antarez golpea al jefe (con **CRÍTICO** si lleva racha ×3); fallo = el jefe golpea y se pierde un corazón.
- **Final**: si acierta al menos el 60 % → «🏆 ¡JEFE DERROTADO!»; si no → «el jefe escapa herido… repasa y vuelve». No es la nota: la nota gigante se muestra aparte (§1).
- Estado derivado de las respuestas reales del quiz (no se guarda nada aparte): se reinicia solo en «Volver a hacerla».
- Funciona en cualquier clase sin tocar su código: toda página de clase carga `recursos/js/aula-jefe.js` al final de `<body>` (el constructor ya lo incluye).
- Arte del juego de Luis en `recursos/imagenes/jefe/` (≈0,4 MB compartido). Respeta «reducir movimiento» (sin animaciones).
- Texto para el prompt: «Cargar `aula-jefe.js`: cada quiz es una batalla de jefe (solo visual; no modifica la nota, los aciertos ni las vidas).»

## 9. «Pruébalo tú»: exploradores interactivos en las lecturas (aula-visual.js)
- Botón morado dentro de las misiones (diapositivas «info»), **solo después de la pregunta de arranque**: abre un **constructor de números** (flechas ▲▼, lectura en letras, descomposición, valor de cada cifra) o un **comparador cifra por cifra**.
- Es solo explicación: **no toca la nota, el avance ni las monedas**. Cada clase se activa agregando su entrada en `CFG` al inicio de `recursos/js/aula-visual.js` (clave `mat4_p1_s2`, número de cifras `n` y `mapa` de id de diapositiva → `cons` o `comp`). Sin entrada, no hace nada.
- La plantilla `clase-motor.html` ya carga el módulo en toda clase nueva.

## 10. Profes héroes (aula-heroes.js)
- Un héroe del juego acompaña cada misión de las lecturas (diapositivas «info»): **Profe Sakura, Profe Antarez y el zorro Fénec**. Antes de la explicación aparece **pensando** y una frase corta («piensa tú, no tiene nota»); cuando se ve la explicación **celebra** y da una pista con un ejemplo.
- Solo acompaña: **no toca la nota, el avance ni las monedas**. Cada clase se activa agregando su entrada en `CFG` al inicio de `recursos/js/aula-heroes.js` (clave `mat4_p1_s2`; por cada id de lectura: `['sakura'|'antarez'|'fenec', 'frase con un ejemplo correcto']`). Sin entrada, no hace nada.
- Las imágenes están en `recursos/imagenes/heroes/` (`<heroe>-piensa.webp` y `<heroe>-celebra.webp`). La plantilla `clase-motor.html` ya carga el módulo en toda clase nueva.
