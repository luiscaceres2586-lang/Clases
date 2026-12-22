# Diagnóstico inicial · «Misión Explorador» (período 1 · 2027)

Antes de la semana 1, cada estudiante recorre una aventura corta (unos 15 minutos, **sin nota**) que le dice a tu hoja de cálculo
qué le gusta, qué recuerda del año pasado, qué sabe de los temas que vienen y cómo prefiere aprender.
Hay **uno por materia y grado**: Aritmética 4°, Aritmética 5°, Tecnología 4° y Tecnología 5°.

## Qué contiene (5 estaciones, 23 pasos)
| Estación | Qué recoge | Cómo |
|---|---|---|
| 🧭 Conóceme | gustos, materia favorita, cómo aprende, algo divertido de él/ella, qué quiere ser | duelos «¿con cuál te quedas?», tarjetas, 2 textos cortos |
| 🧠 Mi recuerdo | cuánto le gustó/costó la materia el año pasado, qué temas recuerda, lo que más le gustó y lo más difícil | caritas, selección de temas, 2 textos, tarjeta |
| 🎯 Mini retos | qué sabe hoy (prerrequisitos del período) | 4 preguntas, unir, clasificar, ordenar y un relámpago |
| 🚦 Mi confianza | semáforo por cada tema del período + qué estilo de clase prefiere | semáforo y caritas |
| 🚀 Mis metas | qué quiere lograr y qué le pediría al profe | tarjetas + texto |

Al final el estudiante recibe su **carta de explorador** (insignias, estrellas y sus gustos) y gana 10 XP una sola vez.
Los retos **no muestran si acertó o falló** (para que no se sienta examen); tú ves el resultado en el Excel.

## Cómo verlo sin contestar (vista docente)
* **Desde el panel docente** → pestaña **📋 Diagnóstico** → botón **👁 Ver**. Se abre en vista docente: recorres todo, saltas a cualquier paso
  (lista de arriba), puedes marcar «ver respuestas correctas» y **no se guarda ni se envía nada**.
* **Desde la propia página del diagnóstico:** botón discreto «👩‍🏫» abajo a la izquierda → tu usuario y clave del panel docente.

## Dónde quedan los datos y cómo sacarlos a Excel
1. Cada envío crea/actualiza dos hojas en tu libro de Google Sheets (se crean solas la primera vez):
   * **Diagnóstico**: una fila por estudiante (grupo, nombre, aciertos, % y un resumen de gustos).
   * **Diagnóstico respuestas**: una fila por pregunta (ideal para tablas dinámicas).
2. En el panel docente → **📋 Diagnóstico → ⬇ Descargar Excel (.xlsx)** baja un libro con:
   `Resumen` · una hoja **por materia y grado** (una fila por estudiante y una columna por pregunta) · `Respuestas (detalle)`.
3. También puedes usar *Archivo → Descargar → Microsoft Excel* directamente en Google Sheets.

> ⚠️ **Hay que actualizar el servidor una vez.** El módulo nuevo vive en `servidor/Code.gs` (acciones `diagGuardar` y `docDiagnostico`).
> Copia el archivo completo en Apps Script y publica una **nueva versión** (ver `docs/ACTUALIZAR_SERVIDOR_NOTAS.md`).
> Mientras no lo hagas, el diagnóstico funciona igual: las respuestas quedan guardadas en el equipo del estudiante, la carta final
> dice «guardado en este equipo» y se **reenvían solas** la próxima vez que abra la página con el servidor ya actualizado.

## Cómo cambiar preguntas
Todo está en `contenido/diagnostico_<mat|tec><grado>_p1.json` (textos, opciones, respuestas correctas, insignias).
Edita el JSON y ejecuta `python3 herramientas/construir_diagnostico.py`: valida el archivo y regenera las 4 páginas.
Tipos de paso: `tarjetas`, `chips`, `duelo`, `escala`, `semaforo`, `texto`, `quiz`, `unir`, `clasificar`, `ordenar`, `relampago`.
La respuesta correcta de cada `quiz` se reparte sola entre A, B y C.

## Privacidad
No se piden datos personales: el estudiante entra con su perfil del Aula. Los textos libres llevan el aviso «no escribas datos privados»;
aun así revisa los textos antes de compartirlos fuera del colegio.
