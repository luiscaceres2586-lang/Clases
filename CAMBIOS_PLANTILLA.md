# Cambios de la clase guía

## 01/01/2027: panel del Sensei más seguro (todas las clases que lo usan)
- El panel guarda su propia mejor nota: reiniciar ya no la borra de la pantalla en ninguna clase.
- «Servidor actualizado» solo aparece si el envío llegó. Antes de borrar una nota se pausa el guardado.
- Reiniciar limpia minijuegos y cuadernos de la semana y recarga la clase (teoría obligatoria desde cero).
- Una sola etiqueta «Intento» arriba y una en la barra lateral.
- Aviso rojo sin texto tapado y botones bloqueados mientras el panel trabaja.

## 30/12/2026: panel del Sensei y diapositivas compactas (todas las clases)
- Sale el bloque de usuario y contraseña. La clave docente solo se pide al borrar una nota.
- «Reiniciar desde cero» conserva la nota más alta y actualiza el servidor; «Borrar la nota» deja todo en cero.
- Herramientas nuevas: vidas +1 y −1, ir a una diapositiva, copiar resumen, pantalla completa y guardar ahora.
- Sub nota «intento» bajo la nota cuando la mejor es mayor.
- Módulo nuevo `aula-compacto.js` (menos espacio entre cuadros).

## 29/12/2026: arte nuevo en Aritmética 4° P1, semana 1 (solo esta clase)
- Módulo `recursos/js/arte-arit.js` e imágenes en `recursos/imagenes/plantilla-arit/`: menú de fases, botones, marcos, guías, ruleta, sopa de letras y Mago del Caos.
- No está en `FORMA`: falta aprobación para pasarlo a las demás clases.

## 29/12/2026 (commit 3e58169)
- Primer inventario completo (docs/PLANTILLA_MAESTRA.md) y primer respaldo en `respaldos/plantilla/`.
- Para restaurar: copiar los archivos del respaldo a las mismas rutas en la raíz. Las imágenes quedan en el historial de git.

## 29/12/2026: primera actualización del repositorio
- Parte común de la guía aplicada a las clases semanales (menú por fases, guía de pantallas, quiz en modo juego, tienda del dojo, guardar y salir, panel docente, contraste).
- `aula-v56.js` y `panel-clase.js` ya no dependen de Aritmética 4° período 1.
- Respaldo previo en `respaldos/plantilla/2026-12-29_b7d464a/`. Las clases anteriores se recuperan del commit anterior a este.

## 29/12/2026: perfil del portal
- 12 clases (Aritmética 5° y Tecnología 4° y 5° del período 4) ahora reconocen la sesión del portal aunque se abran sin pasar por el índice.

## 29/12/2026: arte nuevo en todo el sitio
- `arte-arit.js` (menú, botones, marcos, guías, ruleta, sopa y Mago) entra en `FORMA` y llega a todas las clases y áreas.
- El respaldo ahora incluye también los módulos que carga `plantilla-maestra.js`.
- Corrección en `arte-arit.js`: las placas de Anterior y Siguiente solo se aplican a botones con imagen.

## 30/12/2026: forma de la semana 1 en las demás clases
- `aula-forma.js`: guías compactas, jefe solo en la evaluación final, opciones de quiz más grandes, sin selector de avatar y reto de 2 minutos con preguntas de quizzes ya terminados (práctica, sin nota).
- Pendiente por lección: ilustraciones, explicaciones por pasos, «Pruébalo tú» y héroes.
