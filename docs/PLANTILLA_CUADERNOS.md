# Plantilla de los cuadernos de teoría y taller

Modelo oficial: **semana 1 de Aritmética 4°, período 1** (`mat4_p1_s1`). Toda clase nueva y toda clase que se actualice sigue esta forma.

## Objetivo
El estudiante copia **poco pero importante**, sin cansarse, y el cuaderno muestra a la familia qué aprendió.

## Teoría (en este orden)
1. **Título:** el nombre del tema. El diseño agrega los dos puntos (`Números de seis cifras:`).
2. **Concepto:** la definición del tema en 2 o 3 frases sencillas. Empieza directo («Son números que…»), **sin** la etiqueta «¿Qué es?». Dice qué es, cómo está formado y para qué sirve.
3. **Lo más importante:** una sola idea clave, en una frase que empieza con «Lo más importante:».
4. **Dibujo con información:** pequeño, fácil de copiar, que explique el tema por sí solo (casillas, esquema, recta, partes rotuladas). No es decoración.
5. **Ejemplo de la vida diaria:** empieza con «¿Dónde lo usamos?» y da una situación cercana (precios en pesos, hora, medidas, objetos de casa o del colegio).

Reglas:
- **Sin resaltados amarillos** (no usar `**texto**`).
- Sin listas largas ni varios conceptos a la vez. Guía: unas 80 palabras en total, sin contar el dibujo.
- Sin fórmulas aparte (`formulas` vacío), salvo que el tema no se entienda sin una.

## Taller
- Título automático: `Taller en clase: <tema>`.
- **Exactamente 5 ejercicios**, cortos y numerados, de lo fácil a lo difícil. En el modelo: escribir con cifras, hallar el valor de una cifra, descomponer, comparar y ordenar.
- Solo se pregunta lo que se explica en la teoría o en la clase.
- Nada se escribe en el computador y no tiene nota automática.

## Diseño
- Hoja de cuaderno con renglones, margen rojo y cada bloque numerado.
- Título grande morado con subrayado ondulado; texto azul oscuro.
- Dibujo en SVG, ancho máximo 340 px, con pocos colores (en el modelo, rojo para miles y azul para unidades), letras grandes y `aria-label`.
- Ejemplo dentro del recuadro celeste.

## Cómo aplicarla
1. Editar la entrada en `herramientas/cuadernos_fuente.py`:
   `c(clave, tema, [concepto, "Lo más importante: …"], "¿Dónde lo usamos? …", [5 ejercicios], grafico='<svg …>…</svg>')`
   Copiar el SVG de `mat4_p1_s1` y cambiarlo según el tema.
2. `python3 herramientas/exportar_cuadernos.py`
3. `python3 herramientas/generar_cuadernos_pdf.py` (actualiza los PDF de la pestaña «Cuadernos» del panel docente).
4. Cambiar el número `?v=` de `aula-cuadernos-datos.js` en la clase y revisar que se vea bien antes de subir.
