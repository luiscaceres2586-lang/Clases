# FUENTE de recursos/js/aula-cuadernos-datos.js. Edita aquí y exporta con: python3 herramientas/exportar_cuadernos.py
# -*- coding: utf-8 -*-
# Contenido de los dos cuadernos de cada clase. SE COPIA A MANO en el cuaderno físico (nada se escribe en el PC).
# PLANTILLA OBLIGATORIA: docs/PLANTILLA_CUADERNOS.md (modelo: mat4_p1_s1).
D = {}
def c(k, tema, teoria, ejemplo, taller, formulas=None, grafico=''):
    assert len(taller) == 5, (k, len(taller))
    assert 2 <= len(teoria) <= 4, (k, len(teoria))
    D[k] = {'tema': tema, 'teoria': teoria, 'formulas': formulas or [], 'ejemplo': ejemplo, 'taller': taller}
    if grafico: D[k]['grafico'] = grafico

# ───────── ARITMÉTICA 4° · PERÍODO 4 ─────────
c('mat4_p4_s1', 'El número decimal',
  ['Un número decimal tiene **parte entera** y **parte decimal**, separadas por una coma.',
   '**Décima** = 1.ª cifra después de la coma. **Centésima** = 2.ª. **Milésima** = 3.ª.'],
  'En 12,05: la parte entera es 12; el 0 son décimas y el 5 son centésimas. Se lee «doce enteros con cinco centésimas».',
  ['Escribe con palabras: a) 0,4   b) 0,58   c) 3,207   d) 12,9',
   'Indica cuál cifra es décima, cuál centésima y cuál milésima en: a) 5,3   b) 8,26   c) 0,914',
   'Un boleto cuesta $2,75. Escríbelo con palabras y di cuántas décimas y centésimas tiene.',
   'Escribe con cifras: a) cinco décimas   b) doce centésimas   c) tres enteros con siete milésimas',
   'Escribe 3 decimales distintos: uno con décimas, uno con centésimas y uno con milésimas.'],
  ['1 entero = 10 décimas = 100 centésimas = 1.000 milésimas'])
c('mat4_p4_s2', 'Patrón del ×10 y ÷10',
  ['Cada posición vale **10 veces más** que la que está a su derecha.',
   'Al **multiplicar por 10**, la coma se mueve 1 lugar a la **derecha**.',
   'Al **dividir entre 10**, la coma se mueve 1 lugar a la **izquierda**.'],
  '3,2 × 10 = 32      32 ÷ 10 = 3,2',
  ['Multiplica por 10: a) 2,5   b) 0,8   c) 4,13',
   'Divide entre 10: a) 60   b) 3,4   c) 125',
   'Escribe si la cifra subrayada es décima, centésima o milésima: a) 0,_5_   b) 0,3_4_   c) 0,12_6_',
   'Completa la tabla de 4,567: Unidades = ?   Décimas = ?   Centésimas = ?   Milésimas = ?',
   'Completa: 0,6 × 10 = ___      6 ÷ 10 = ___'],
  [])
c('mat4_p4_s3', 'Las piezas del decimal',
  ['**Bloque** = 1 · **Placa** = 0,1 · **Barra** = 0,01 · **Cubito** = 0,001.',
   'Juntar **10 piezas** iguales forma 1 pieza mayor (×10).',
   'Partir **1 pieza** en 10 forma piezas menores (÷10).'],
  '2,34 = 2 bloques + 3 placas + 4 barras.',
  ['¿Cuántas placas forman 1 bloque? ¿Y cuántas barras forman 1 placa?',
   'Si juntas 10 cubitos, ¿qué pieza formas?',
   'Escribe qué pieza representa: a) 0,1   b) 0,01   c) 0,001',
   'Arma el pedido 2,345: ¿cuántos bloques, placas, barras y cubitos necesitas?',
   'Dibuja las piezas que forman el número 1,23.'],
  ['10 cubitos = 1 barra · 10 barras = 1 placa · 10 placas = 1 bloque'])
c('mat4_p4_s4', 'Recta numérica y comparar decimales',
  ['En la recta, los números crecen de **izquierda a derecha**. De 0 a 1, cada rayita vale 0,1.',
   'Para comparar: primero la parte entera, luego las décimas, luego las centésimas.',
   'Un cero a la derecha no cambia el valor: **0,5 = 0,50**.'],
  '0,45 y 0,5 → 0,5 = 0,50 → 50 > 45 → entonces 0,5 > 0,45.',
  ['En la recta de 0 a 1 con 10 partes, ¿qué número marca la 6.ª rayita? ¿Y la 9.ª?',
   'Escribe un número que quede entre 0,4 y 0,5.',
   'Compara con <, > o =:   a) 0,3 ___ 0,30   b) 0,45 ___ 0,5   c) 1,2 ___ 1,02',
   'Ordena de menor a mayor: 0,8 – 0,08 – 0,18 – 0,88',
   'Ordena de mayor a menor: 0,6 – 0,06 – 1,6 – 0,66'],
  ['<  menor que      >  mayor que      =  igual a'])
c('mat4_p4_s5', 'Comparar y ordenar decimales (podio)',
  ['Se compara de izquierda a derecha: entero, décimas, centésimas, milésimas. **Gana el primer lugar donde se diferencian.**',
   'Igualo cifras con ceros: **7,5 = 7,50 = 7,500**.',
   'En una carrera gana el **MENOR** tiempo. En un salto gana la **MAYOR** distancia.'],
  '12,4 y 12,38 → 12,40 > 12,38. En una carrera gana 12,38.',
  ['Compara con <, > o =:   a) 7,3 ___ 7,28   b) 5,6 ___ 5,60   c) 0,899 ___ 0,9',
   'Tiempos: 12,4 s – 12,38 s – 12,04 s – 12,9 s. Arma el podio (1.º, 2.º y 3.º).',
   'Saltos: Ana 3,45 m – Luis 3,5 m – Eva 3,405 m. ¿Quién gana? ¿Por qué?',
   'Escribe tres números que sean iguales a 2,5.',
   'Ordena de menor a mayor: 5,2 – 5,02 – 5,22 – 5,202'])
c('mat4_p4_s6', 'Sumar y restar decimales',
  ['**Alinea las comas**: coma debajo de coma. Completa con ceros: 2,8 = 2,80.',
   'Suma o resta de **derecha a izquierda** y baja la coma.',
   '**Total** = suma de los precios.   **Vuelto** = lo que pago − el total.'],
  '10,00 − 7,35 = 2,65.  Compruebo: 2,65 + 7,35 = 10,00.',
  ['Suma en columna: a) 3,45 + 2,8   b) 0,75 + 1,6   c) 4,05 + 0,95',
   'Resta en columna: a) 7,2 − 3,85   b) 5 − 1,75   c) 9,06 − 4,8',
   'Compras cuaderno 3,50 + jugo 1,25 + lápiz 0,80 y pagas con 10,00. ¿Cuál es el total? ¿Y el vuelto?',
   '¿Te alcanza 4,00 para una empanada de 1,50 y dos jugos de 1,25? Explícalo con una suma y una resta.',
   'Inventa una compra de 2 artículos. Escribe el total y el vuelto si pagas con 5,00.'],
  ['Vuelto = pago − total de la compra'])

# ───────── ARITMÉTICA 5° · PERÍODO 4 ─────────
c('mat5_p4_s1', 'El número decimal',
  ['Un número decimal tiene **parte entera** y **parte decimal**, separadas por una coma.',
   '**Décima** = 1.ª cifra después de la coma. **Centésima** = 2.ª. **Milésima** = 3.ª.'],
  'En 12,05: la parte entera es 12; el 0 son décimas y el 5 son centésimas. Se lee «doce enteros con cinco centésimas».',
  ['Escribe con palabras: a) 0,4   b) 0,58   c) 3,207   d) 12,9',
   'Indica cuál cifra es décima, cuál centésima y cuál milésima en: a) 5,3   b) 8,26   c) 0,914',
   'Un boleto cuesta $2,75. Escríbelo con palabras y di cuántas décimas y centésimas tiene.',
   'Escribe con cifras: a) siete décimas   b) veinticinco centésimas   c) once enteros con tres milésimas',
   'Escribe 3 decimales distintos: uno con décimas, uno con centésimas y uno con milésimas.'],
  ['1 entero = 10 décimas = 100 centésimas = 1.000 milésimas'])
c('mat5_p4_s2', 'Comparar y ordenar decimales',
  ['Se compara **cifra por cifra desde la izquierda**: entero, décimas, centésimas.',
   'Un cero al final no cambia el valor: **2,7 = 2,70**.',
   'Para ordenar, igualo las cifras con ceros y comparo de dos en dos.'],
  '3,45 y 3,54 → en las décimas 4 < 5 → entonces 3,45 < 3,54.',
  ['Compara con <, > o =:   a) 3,45 ___ 3,54   b) 2,7 ___ 2,70   c) 9,80 ___ 45,00',
   'Ordena de menor a mayor: a) 5,84 – 5,8 – 5,48      b) 0,04 – 0,004 – 0,4',
   'Dos tiendas venden el mismo juguete: $12,05 y $12,5. ¿Cuál es más caro? Explica por qué.',
   'Ordena de mayor a menor: 6,07 – 6,7 – 6,007 – 7,06',
   'Escribe tres precios distintos que sean equivalentes entre sí (usa ceros al final).'],
  ['<  menor que      >  mayor que      =  igual a'])
c('mat5_p4_s3', 'Fracciones decimales y decimales',
  ['Una **fracción decimal** tiene denominador 10, 100 o 1.000.',
   '**Fracción → decimal:** tantos ceros en el denominador = tantas cifras decimales.',
   '**Decimal → fracción:** tantas cifras decimales = tantos ceros en el denominador.'],
  '3/4 = 75/100 = 0,75',
  ['Escribe como decimal: a) 3/10   b) 45/100   c) 7/1000',
   'Escribe como fracción decimal: a) 0,6   b) 0,25   c) 0,008',
   'Una pizza se parte en 4 pedazos iguales y comes 3. Escribe esa cantidad como fracción y como decimal.',
   'Compara con <, > o =:   a) 9/10 ___ 0,09   b) 3/10 ___ 0,3   c) 25/100 ___ 0,5',
   'Escribe tres pares fracción-decimal equivalentes (por ejemplo 1/2 y 0,5).'],
  ['45/100 = 0,45      0,6 = 6/10'])
c('mat5_p4_s4', 'Sumar y restar decimales (la tienda)',
  ['**Alinea la coma** y completa con ceros a la derecha.',
   'Suma o resta de derecha a izquierda (llevando o prestando) y **baja la coma**.',
   '**Vuelto** = lo que pagas − lo que cuesta la compra.'],
  '4,3 + 2,05 → 4,30 + 2,05 = 6,35',
  ['Suma alineando la coma: a) 3,50 + 1,20   b) 4,25 + 3,50   c) 2,10 + 3,05 + 0,80',
   'Resta alineando la coma: a) 10,00 − 6,35   b) 5,4 − 2,15   c) 9,50 − 3,80',
   'Compras un cuaderno de $3,45, un lápiz de $0,85 y un borrador de $0,60. ¿Cuál es el total?',
   'Pagas con $5,00 un helado de $2,75. ¿Cuánto es el vuelto?',
   'Inventa una compra de 3 artículos. Escribe el total y el vuelto si pagas con $20,00.'],
  ['Suma: sumando + sumando = total', 'Resta: minuendo − sustraendo = diferencia'])
c('mat5_p4_s5', 'Multiplicar un decimal por un entero',
  ['Se multiplica **como si fueran enteros** y luego se pone la coma.',
   'El resultado lleva **tantas cifras decimales como tenga el factor decimal**.',
   '**Factores** = números que se multiplican. **Producto** = resultado.'],
  '2,50 × 3 → 250 × 3 = 750 → 7,50',
  ['Multiplica: a) 1,50 × 4   b) 2,25 × 3   c) 3,10 × 5',
   'El kilo de mango cuesta $2,40. ¿Cuánto pagas por 3 kilos?',
   'Compras 2 kilos de tomate a $1,80 el kilo y 3 kilos de papa a $1,20 el kilo. Halla el costo de cada uno y el total.',
   'Compara con <, > o =:   a) 2,00 × 3 ___ 5,50   b) 1,50 × 4 ___ 6,00   c) 0,50 × 5 ___ 3,00',
   'Inventa una compra con 2 productos: precio por kilo, kilos y total.'],
  ['precio por kilo × kilos = total a pagar'])
c('mat5_p4_s6', 'Dividir un decimal entre un entero',
  ['Se divide como con enteros; al **bajar la coma** del dividendo, se escribe la coma en el cociente.',
   '**Dividendo** = lo que se reparte. **Divisor** = entre cuántos. **Cociente** = lo que le toca a cada uno.',
   'Si sobra, se agregan ceros al dividendo y se sigue repartiendo.'],
  '7,50 ÷ 3 = 2,50      Compruebo: 2,50 × 3 = 7,50',
  ['Divide: a) 6,80 ÷ 2   b) 9,60 ÷ 3   c) 12,50 ÷ 5',
   '4 amigos se reparten $10,40 de empanadas. ¿Cuánto le toca a cada uno? Comprueba con una multiplicación.',
   'El bus cuesta $18,00 y van 8 personas. ¿Cuánto paga cada una?',
   'Divide y comprueba: 9 ÷ 2',
   'Inventa un reparto entre amigos: escribe el total, el número de amigos y lo que le toca a cada uno.'],
  ['cociente × divisor = dividendo'])
c('mat5_p4_s7', 'Razón, tasa de cambio y proporción',
  ['**Razón:** compara dos cantidades con una división. Se escribe **a : b**.',
   '**Tasa de cambio:** cuántos pesos vale 1 US$. La tabla de equivalencias multiplica las dos cantidades por el mismo número.',
   '**Proporción:** igualdad de dos razones. Se comprueba con el **producto cruzado**.'],
  'Si 1 US$ = 4 mil pesos, entonces 3 US$ = 12 mil pesos.  Compruebo: 1/4 = 3/12 → 1 × 12 = 4 × 3.',
  ['Con 1 US$ = 4 mil pesos, arma una tabla de equivalencias de 1 a 6 US$.',
   'Simplifica las razones: a) 4 : 8   b) 6 : 9   c) 10 : 25',
   'Completa y comprueba con producto cruzado: 1/4 = 7/?     2/3 = ?/12',
   'Con 1 US$ = 4 mil pesos, ¿cuántos pesos son 9 US$?',
   'Inventa una tasa de cambio y calcula 3 conversiones con ella.'],
  ['a/b = c/d   →   a × d = b × c'])

# ───────── TECNOLOGÍA 4° · PERÍODO 4 ─────────
c('tec4_p4_s1', 'Tipos de información en internet',
  ['**Noticia:** cuenta un hecho reciente.   **Video tutorial:** enseña paso a paso cómo hacer algo.',
   '**Infografía:** imagen que resume datos de forma visual.',
   '**Página educativa:** sitio que explica un tema para aprender, como una enciclopedia en línea.'],
  'Una enciclopedia en línea sobre el ciclo del agua es una página educativa.',
  ['Escribe un ejemplo de cada tipo: noticia, video tutorial, infografía y página educativa.',
   'Escribe el nombre de tu red social favorita, tu usuario (si tienes) y para qué la usas.',
   'Investiga: ¿quién creó Roblox y quién creó Minecraft?',
   'Investiga: ¿qué empresas creó Elon Musk?',
   'Escribe una diferencia entre una página educativa y una publicación en una red social.'])
c('tec4_p4_s2', 'URL, dominio y navegador',
  ['**URL:** dirección única de una página web.',
   '**Dominio:** final de la URL que dice el tipo de sitio: **.com** empresa · **.edu** educación · **.gov** gobierno · **.org** organización.',
   '**Navegador:** programa para abrir páginas (Chrome, Edge, Firefox).',
   '**Página confiable:** información correcta, actualizada y de fuente segura.'],
  'www.mineducacion.gov.co tiene dominio .gov.co: es un sitio del gobierno, confiable para tareas.',
  ['Escribe el nombre de una página web que uses seguido.',
   'Escribe qué dominio tiene esa página (.com, .edu, .gov u .org).',
   'Une cada dominio con su tipo: .edu · .gov · .org · .com  →  educación · gobierno · organización · empresa',
   'Escribe UNA pista para saber si una página es confiable.',
   'Escribe 3 páginas seguras para investigar trabajos del colegio.'])
c('tec4_p4_s3', 'Escudo digital',
  ['**Contraseña segura:** mezcla letras, números y símbolos; es difícil de adivinar.',
   '**Información personal** (nombre completo, dirección, teléfono, colegio): no se comparte con desconocidos.',
   'Si algo te incomoda en internet, **avisa a un adulto de confianza**.'],
  'Sol7!Verde$92 es segura.   maria2015 es débil.',
  ['Escribe un ejemplo de contraseña segura (NO la tuya).',
   'Escribe UN dato personal que nunca compartes con un desconocido.',
   'Escribe UNA buena práctica para navegar seguro.',
   'Escribe el nombre de un adulto de confianza a quien le contarías si algo te incomoda.',
   'Explica por qué «maria2015» es una contraseña débil.'])
c('tec4_p4_s4', 'Word: tablas, listas y formato',
  ['**Tabla:** filas y columnas. La **celda** es donde se cruzan una fila y una columna.',
   '**Viñetas:** lista donde el orden no importa.   **Numeración:** lista donde el orden sí importa.',
   '**Negrita** resalta palabras importantes. **Cursiva** da énfasis o marca títulos.'],
  'Una tabla de 3 filas × 2 columnas tiene 6 celdas.',
  ['Escribe un título para una tabla de 2 columnas y 3 filas y cuántas celdas tiene.',
   'Escribe una lista CON VIÑETAS de 3 útiles escolares.',
   'Escribe una lista NUMERADA con los pasos para prender el computador.',
   'Escribe una palabra que pondrías en negrita y otra en cursiva.',
   '¿Cuántas celdas tiene una tabla de 4 filas y 3 columnas?'],
  ['filas × columnas = número de celdas'])
c('tec4_p4_s5', 'Word: formato de página',
  ['**Fuente** = tipo de letra. **Tamaño** = qué tan grande se ve. El título va más grande.',
   '**Alineación:** izquierda, centro, derecha o justificado. Los títulos van al centro.',
   '**Márgenes:** espacio en blanco alrededor del texto. **Interlineado:** espacio entre renglones. **Orientación:** vertical u horizontal.',
   '**Imagen:** Insertar → Imágenes. Para agrandarla sin deformarla, se jala una esquina.'],
  'Título en Arial 18 centrado + párrafo en tamaño 12 justificado = documento ordenado.',
  ['Escribe tu nombre y di qué letra y qué tamaño elegirías para un título.',
   'Escribe qué alineación usarías para un título y cuál para un párrafo largo.',
   'Dibuja una hoja y marca con color dónde estarían los márgenes.',
   'Escribe dos pasos para insertar una imagen en Word y cómo cambiarle el tamaño sin deformarla.',
   'Escribe la diferencia entre orientación vertical y horizontal.'])
c('tec4_p4_s6', 'Presupuesto familiar',
  ['**Ingreso:** dinero que entra (sueldo, ventas).   **Gasto:** dinero que sale (mercado, arriendo, servicios).',
   '**Presupuesto:** plan que compara ingresos y gastos para saber cuánto sobra.',
   'En Word se organiza en una **tabla** con tres columnas: Concepto, Tipo y Valor.'],
  'Entran $600.000 y salen $450.000 → sobran $150.000.',
  ['Escribe tres ingresos y tres gastos que pueda tener una familia.',
   'Si entran $600.000 y salen $450.000, ¿cuánto sobra? Escribe la resta.',
   'Dibuja una tabla de 3 columnas con los encabezados: Concepto, Tipo y Valor.',
   'Escribe dos formas de hacer que una tabla se vea más ordenada.',
   'Si entran $500.000 y salen $520.000, ¿alcanza el dinero? ¿Cuánto falta?'],
  ['Lo que sobra = ingresos − gastos'])
c('tec4_p4_s7', 'Datos bajo llave',
  ['**Datos personales:** nombre completo, dirección, teléfono, colegio, fotos. Van **bajo llave**.',
   '**Privacidad:** tú decides quién ve lo tuyo. Solo se comparten gustos generales (color, deporte).',
   '**Contraseña segura:** letras, números y un símbolo; sin tu nombre ni tu cumpleaños.',
   '**Cerrar sesión** al terminar. Si algo te incomoda: no respondas y cuéntale a un adulto.'],
  'maria2015 es débil.   R!oAzul47* es fuerte.',
  ['Escribe tres datos que SÍ puedes compartir y tres que NO debes compartir con desconocidos.',
   'Inventa una contraseña de EJEMPLO (no la tuya) con letras, números y un símbolo. Explica por qué es fuerte.',
   'Dibuja una tabla de 2 columnas: «Lo puedo compartir» y «Va bajo llave». Escribe 3 datos en cada una.',
   'Escribe qué harías si un desconocido te pide tu dirección en un juego.',
   'Escribe qué es cerrar sesión y por qué importa en un computador compartido.'])

# ───────── TECNOLOGÍA 5° · PERÍODO 4 ─────────
c('tec5_p4_s1', 'Tipos de información en internet',
  ['**Noticia:** cuenta un hecho reciente.   **Video tutorial:** enseña paso a paso cómo hacer algo.',
   '**Infografía:** imagen que resume datos de forma visual.',
   '**Página educativa:** sitio que explica un tema para aprender, como una enciclopedia en línea.'],
  'Una enciclopedia en línea sobre el ciclo del agua es una página educativa.',
  ['Escribe el creador y el año de creación de: a) Facebook   b) YouTube   c) Instagram   d) WhatsApp',
   'Escribe tu red social favorita y para qué la usas.',
   'Busca un ejemplo real de noticia, de video, de infografía y de página educativa. Anota de dónde lo sacaste.',
   'Escribe una diferencia entre una noticia y una infografía.',
   'Elige un canal de videojuegos: ¿qué información comparte y por qué crees que es confiable o no?'])
c('tec5_p4_s2', 'Investigar en internet',
  ['**Investigar:** buscar en varias fuentes, compararlas y sacar tus propias conclusiones.',
   '**Palabra clave:** palabra corta y específica para el buscador.',
   '**Fuente:** el lugar de donde sacaste la información. Siempre se anota.',
   '**Comparar:** revisar si varias páginas dicen lo mismo.'],
  'Tema «volcanes en Colombia» → palabras clave: volcanes activos Colombia.',
  ['Escribe 3 palabras clave para investigar sobre «los volcanes en Colombia».',
   'Explica con tus palabras qué es una pestaña del navegador y para qué sirve al investigar.',
   'Escribe 2 razones por las que es mejor revisar varias páginas y no confiar solo en la primera.',
   'Escribe cómo anotarías la fuente de una página: su nombre y su dirección (URL).',
   'Elige un tema que te interese, escribe 3 palabras clave y una página confiable donde buscarías.'])
c('tec5_p4_s3', 'Duda antes de creer',
  ['**Duda:** frenar y pensar antes de creer algo.',
   '**Hecho:** se puede comprobar.   **Opinión:** lo que piensas o sientes.',
   '**Señales de alerta:** MAYÚSCULAS, «solo hoy», «gratis», sin autor ni fecha, o que da miedo o rabia.',
   '**Verificar:** comprobar en otra fuente confiable antes de creer o compartir.'],
  'Anuncio «¡10.000 monedas gratis, solo hoy!» → tiene señales de alerta → no dar clic ni escribir la contraseña.',
  ['Escribe 1 hecho y 1 opinión sobre tu videojuego, equipo o cantante favorito.',
   'Mensaje: «¡GANASTE 10.000 MONEDAS GRATIS! Solo HOY. Da clic y escribe tu contraseña». Escribe 3 señales de alerta.',
   '¿Algo es verdad solo porque lo dice alguien famoso? Escribe tu respuesta y por qué.',
   'Te reenvían: «Reenvía a 10 personas o tendrás mala suerte». Escribe qué haces.',
   'Escribe 2 formas de verificar una noticia.'])
c('tec5_p4_s4', 'Virus informáticos',
  ['**Virus informático:** programa dañino que se copia y daña archivos.',
   '**Gusano:** virus que se envía solo a otras computadoras. **ILOVEYOU** (año 2000) llegó por correo con un archivo adjunto.',
   '**Antivirus:** programa que busca y elimina virus; debe estar actualizado.',
   '**Buenos hábitos:** no abrir adjuntos de desconocidos, contraseñas seguras y copias de seguridad.'],
  'Correo «ILOVEYOU» de un desconocido con un adjunto → no abrirlo y avisar a un adulto.',
  ['Explica con tus palabras la diferencia entre un virus y un gusano.',
   'Te llega un correo de un desconocido con el asunto «ILOVEYOU» y un adjunto. Escribe qué haces.',
   'Escribe 3 hábitos para proteger tu computador.',
   'Escribe qué es un antivirus y por qué debe estar actualizado.',
   'Explícale a tu familia qué fue el virus ILOVEYOU sin usar palabras técnicas.'])
c('tec5_p4_s5', 'Pioneros de internet',
  ['**Internet:** red de redes que conecta computadores de todo el mundo.',
   '**ARPANET** (1969): primera red experimental, origen de internet.',
   '**TCP/IP:** reglas comunes entre computadores, creadas por Vint Cerf y Bob Kahn.',
   '**La web:** páginas con enlaces que se abren con un navegador; la inventó Tim Berners-Lee. No es lo mismo que internet.'],
  'Al abrir YouTube: primero te conectas a internet (la red) y luego abres una página de la web.',
  ['Explica la diferencia entre internet y la web.',
   'Elige un pionero: escribe qué hizo y por qué merece estar en el Salón de la Fama.',
   'Escribe 2 cosas que cambiaron entre el primer correo (1971) y WhatsApp, y 1 que sigue igual.',
   'Explica en máximo 4 líneas por qué nadie inventó internet solo.',
   'Une: ARPANET · TCP/IP · la web · correo con @  →  Berners-Lee · Tomlinson · red de 1969 · Cerf y Kahn'])

# ───────── PERÍODO 1 ─────────
c('mat4_p1_s1', 'Números de seis cifras',
  ['Son números de **100.000 a 999.999**, agrupados en **miles** y **unidades**. Cada cifra vale según el lugar que ocupa.', '**Para leer:** di los miles, la palabra «mil» y las unidades. El **cero** guarda un lugar vacío: 305.020.', '**Para comparar:** es mayor el que tiene más cifras; si tienen igual cantidad, decide la primera cifra distinta desde la izquierda.', '**Para ordenar:** de menor a mayor es ascendente; de mayor a menor, descendente.'],
  '¿Dónde lo usamos? En los precios: una bicicleta cuesta $450.000 (cuatrocientos cincuenta mil pesos).',
  ['Escribe con cifras: ciento veinte mil trescientos cuarenta.', '¿Cuánto vale el 7 en 270.419?', 'Descompón: a) 640.200   b) 502.040', 'Compara con <, > o =:   a) 98.765 ___ 100.000   b) 250.300 ___ 250.030', 'Ordena de menor a mayor: 450.000 – 45.000 – 405.000 – 540.000'],
  [],
  grafico='<svg viewBox="0 0 340 104" width="100%" style="max-width:340px;display:block;font-weight:900;fill:#1b1448" role="img" aria-label="450.000: 450 miles y 000 unidades"><text x="78" y="22" font-size="15" text-anchor="middle">MILES</text><text x="254" y="22" font-size="15" text-anchor="middle">UNIDADES</text><rect x="6" y="34" width="44" height="44" rx="6" fill="#fff" stroke="#b4235a" stroke-width="3"/><text x="28" y="65" font-size="26" text-anchor="middle">4</text><text x="28" y="96" font-size="14" text-anchor="middle" fill="#b4235a">CM</text><rect x="56" y="34" width="44" height="44" rx="6" fill="#fff" stroke="#b4235a" stroke-width="3"/><text x="78" y="65" font-size="26" text-anchor="middle">5</text><text x="78" y="96" font-size="14" text-anchor="middle" fill="#b4235a">DM</text><rect x="106" y="34" width="44" height="44" rx="6" fill="#fff" stroke="#b4235a" stroke-width="3"/><text x="128" y="65" font-size="26" text-anchor="middle">0</text><text x="128" y="96" font-size="14" text-anchor="middle" fill="#b4235a">UM</text><rect x="182" y="34" width="44" height="44" rx="6" fill="#fff" stroke="#155e9c" stroke-width="3"/><text x="204" y="65" font-size="26" text-anchor="middle">0</text><text x="204" y="96" font-size="14" text-anchor="middle" fill="#155e9c">C</text><rect x="232" y="34" width="44" height="44" rx="6" fill="#fff" stroke="#155e9c" stroke-width="3"/><text x="254" y="65" font-size="26" text-anchor="middle">0</text><text x="254" y="96" font-size="14" text-anchor="middle" fill="#155e9c">D</text><rect x="282" y="34" width="44" height="44" rx="6" fill="#fff" stroke="#155e9c" stroke-width="3"/><text x="304" y="65" font-size="26" text-anchor="middle">0</text><text x="304" y="96" font-size="14" text-anchor="middle" fill="#155e9c">U</text><text x="166" y="66" font-size="28" text-anchor="middle">.</text></svg>')
c('mat4_p1_s2', 'Los millones',
  ['**Mil miles forman un millón:** 1.000.000 (seis ceros).',
   'Los puntos separan grupos de tres cifras: **millones · miles · unidades**.',
   'Para comparar, mira de izquierda a derecha: **la primera cifra distinta decide**.'],
  '4.250.300 → 4 millones, 250 miles y 300 unidades: «cuatro millones doscientos cincuenta mil trescientos».',
  ['Escribe con palabras: a) 3.400.000   b) 1.050.000',
   'Escribe con cifras: cinco millones doscientos mil.',
   'Completa: 100 billetes de $10.000 = $ ______________',
   'Compara con <, > o =:   a) 2.450.000 ___ 2.540.000   b) 9.999.999 ___ 10.000.000',
   'Ordena de menor a mayor: 3.200.000 – 2.300.000 – 3.020.000 – 2.030.000'],
  ['1.000 × 1.000 = 1.000.000'])
c('mat4_p1_s3', 'Suma y resta de grandes números',
  ['**Alinear a la derecha:** unidades con unidades, decenas con decenas.',
   '**Sumar:** de derecha a izquierda; si una columna pasa de 9, escribo la unidad y **llevo 1**.',
   '**Restar:** si la cifra de arriba es menor, **pido prestado**; con ceros en medio, los ceros se vuelven **9**.',
   '**Prueba de la resta:** diferencia + sustraendo = minuendo.'],
  '800.000.000 − 350.500.200 = 449.499.800. Prueba: 449.499.800 + 350.500.200 = 800.000.000.',
  ['Suma: a) 2.450.300 + 38.750   b) 4.586.300 + 2.739.800',
   'Resta: a) 7.826.450 − 3.419.275   b) 1.000.000 − 5',
   'Una obra cuesta $2.500.000 y otra $3.750.000. ¿Cuánto cuestan juntas?',
   'La alcaldía tiene $600.000.000 y gasta $245.800.000. ¿Cuánto queda? Comprueba con una suma.',
   'Explica con tus palabras por qué los ceros se vuelven 9 al restar 1.000.000 − 5.'],
  ['diferencia + sustraendo = minuendo'])
c('mat4_p1_s4', 'Propiedades de la multiplicación (1)',
  ['**Conmutativa:** cambiar el orden de los factores no cambia el producto (a × b = b × a).',
   '**Asociativa:** cambiar la agrupación no cambia el producto ((a × b) × c = a × (b × c)).',
   '**Parejas mágicas:** 2 × 5 = 10, 4 × 25 = 100, 8 × 125 = 1.000.',
   '**La resta no es conmutativa:** 8 − 3 ≠ 3 − 8.'],
  '4 × 7 × 25 = (4 × 25) × 7 = 100 × 7 = 700.',
  ['Completa: a) 8 × 6 = 6 × ___   b) 25 × 4 = ___ × 25',
   'Calcula agrupando: a) 2 × 9 × 5   b) 4 × 7 × 25   c) 5 × 8 × 20',
   'Una caja trae 4 paquetes de 25 galletas. ¿Cuántas galletas hay en 7 cajas? Agrupa para calcular rápido.',
   'Escribe una igualdad que muestre la propiedad asociativa.',
   'Explica por qué 8 − 3 no es igual a 3 − 8.'],
  ['a × b = b × a   ·   (a × b) × c = a × (b × c)'])
c('mat4_p1_s5', 'Propiedad distributiva',
  ['**Romper el número:** 13 = 10 + 3 · 102 = 100 + 2.',
   '**Distributiva:** a × (b + c) = a × b + a × c.',
   '**Esquema de áreas:** rectángulo partido en dos; el área total es la suma.',
   '**Cuidado:** multiplica TODAS las partes (5 × 12 ≠ 5 × 10 + 2).'],
  '6 × 15 = 6 × 10 + 6 × 5 = 60 + 30 = 90.',
  ['Rompe y calcula: a) 5 × 12   b) 4 × 13   c) 6 × 15',
   'Dibuja un rectángulo de 3 × 21 partido en 3 × 20 y 3 × 1.',
   'Calcula: a) 7 × 102   b) 8 × 105',
   'Un salón tiene 6 filas de 14 baldosas. ¿Cuántas baldosas hay?',
   'Explica por qué 5 × 12 no es 5 × 10 + 2.'],
  ['a × (b + c) = a × b + a × c'])
c('mat4_p1_s6', 'Multiplicación por 1 cifra y por 10, 100, 1.000',
  ['**Cero mágico:** × 10 agrega 1 cero, × 100 agrega 2 y × 1.000 agrega 3.',
   '**Por una cifra:** de derecha a izquierda, escribo la unidad y llevo el resto.',
   '**Lo que llevo** vale decenas, centenas o miles según la columna.',
   '**Estimar:** 345 × 6 ≈ 300 × 6 = 1.800.'],
  '345 × 6 = 2.070 · 45 × 100 = 4.500.',
  ['Calcula: a) 5 × 100   b) 45 × 100   c) 34 × 1.000   d) 120 × 10',
   'Multiplica: a) 345 × 6   b) 1.234 × 7   c) 4.567 × 8',
   'Una boleta cuesta $15.000. ¿Cuánto cuestan 4 boletas?',
   'Escribe las tablas del 6, 7, 8 y 9.',
   'Explica por qué al multiplicar por 100 se agregan dos ceros.'],
  ['n × 10 = n0  ·  n × 100 = n00  ·  n × 1.000 = n000'])
c('mat4_p1_s7', 'Multiplicación por 2 cifras',
  ['**Primera fila:** multiplico por las unidades.',
   '**El escalón:** dejo un cero porque multiplico por decenas (× 10).',
   '**Segunda fila:** multiplico por las decenas.',
   '**Suma:** sumo las dos filas para obtener el producto.'],
  '23 × 14 = 92 + 230 = 322.',
  ['Multiplica: a) 23 × 14   b) 12 × 13   c) 31 × 22',
   'Multiplica: a) 45 × 32   b) 36 × 24',
   'Un salón tiene 23 filas de 14 baldosas. ¿Cuántas baldosas hay?',
   'Estima 48 × 21 y luego calcula.',
   'Explica por qué se deja el escalón.'],
  ['23 × 14 = 23 × 4 + 23 × 10'])
c('mat4_p1_s8', 'Multiplicación por 3 cifras y problemas',
  ['**Tres filas:** unidades, decenas (un espacio) y centenas (dos espacios); luego se suman.',
   '**Problemas (Polya):** leer y entender, planear, resolver y comprobar.',
   '**Palabras clave:** «cada uno», «por», «veces» indican multiplicación.',
   '**Verificar** con la calculadora y buscar el error si no coincide.'],
  '234 × 123 = 702 + 4.680 + 23.400 = 28.782.',
  ['Multiplica: a) 234 × 123   b) 145 × 112   c) 321 × 105',
   'La fábrica produce 1.250 juguetes al día. ¿Cuántos en 365 días?',
   'Una boleta cuesta $15.000. ¿Cuánto cuestan 12 boletas?',
   'Inventa un problema que requiera multiplicar por 3 cifras y resuélvelo.',
   'Explica por qué la tercera fila lleva dos espacios.'],
  ['234 × 123 = 234 × 3 + 234 × 20 + 234 × 100'])
c('tec4_p1_s1', 'Normas y cuidado de la sala',
  ['Las **normas** son acuerdos que nos ayudan a convivir y a cuidar los computadores de todos.',
   '**Reglas de oro:** manos limpias, nada de comida ni bebidas, y tocar el equipo con suavidad.',
   '**Para apagar:** guardo mi trabajo, cierro los programas y uso Inicio → Apagar (nunca halo el cable).'],
  'Si mi mouse no responde, no lo golpeo: levanto la mano y aviso a mi docente.',
  ['Escribe tres normas de la sala de informática.',
   'Explica por qué no se puede comer ni beber en la sala.',
   'Escribe en orden los pasos para apagar bien el computador.',
   'Dibuja una postura sana frente al computador y escribe dos cuidados del cuerpo.',
   'Escribe qué harías si ves a un compañero borrando el trabajo de otro.'])
c('tec4_p1_s2', '¿Qué es la tecnología?',
  ['La **tecnología** son los conocimientos y objetos que las personas inventan para resolver problemas y necesidades.',
   'Un **artefacto** es un objeto creado por las personas: lápiz, tijeras, bicicleta, computador.',
   'Lo **natural** existe sin que las personas lo fabriquen: río, montaña, árbol.'],
  'El lápiz es un artefacto: lo inventaron las personas para escribir.',
  ['Escribe qué es la tecnología con tus palabras.',
   'Dibuja tres artefactos de tu casa y escribe para qué sirve cada uno.',
   'Escribe tres elementos naturales y tres artefactos.',
   'Escribe qué necesidad resuelve el teléfono.',
   'Escribe dos formas de usar la tecnología con responsabilidad.'])
c('tec4_p1_s3', 'Herramientas simples',
  ['Una **herramienta** es un objeto que ayuda a hacer una tarea con menos esfuerzo.', 'Son **extensiones del cuerpo**: tijeras (cortar), martillo (clavar), destornillador (atornillar).', 'Se usan con **seguridad**: sentado, con calma y guardadas en su lugar.'],
  'Para unir hojas uso una grapadora.',
  ['Dibuja 3 herramientas de tu casa.', 'Escribe para qué sirve cada una.', 'Une: tijeras, martillo, regla con su tarea.', 'Explica una norma para usar tijeras.', 'Escribe qué pasaría sin herramientas.'],
  [])
c('tec4_p1_s4', 'Proceso artesanal',
  ['Lo **artesanal** se hace a mano con herramientas simples.', 'Cada pieza es **única**: nunca queda idéntica a otra.', 'Ejemplos: vasijas de Ráquira y mochilas wayúu de La Guajira.'],
  'Para una vasija: amasar, moldear, secar y cocer.',
  ['Dibuja una artesanía de Colombia.', 'Escribe los pasos para hacer una vasija.', 'Explica por qué una pieza artesanal es única.', 'Pregunta a un abuelo qué sabe hacer con las manos y escríbelo.', 'Inventa el nombre de tu pieza para el museo.'],
  [])
c('tec4_p1_s5', 'Proceso industrial',
  ['La **industria** produce muchos objetos iguales con máquinas.', '**Producción en serie:** cada trabajador hace una parte del producto.', 'Artesanal: a mano, único, lento. Industrial: con máquinas, igual, rápido.'],
  'Una fábrica de lápices hace miles iguales en un día.',
  ['Dibuja una línea de producción de tres puestos.', 'Escribe 2 ventajas de la fábrica.', 'Escribe 2 cuidados que debe tener una fábrica.', 'Compara en un cuadro lo artesanal y lo industrial.', 'Pega 3 recortes de productos hechos en fábricas.'],
  [])
c('tec4_p1_s6', 'Internet',
  ['**Internet** es una red mundial que conecta computadores y otros aparatos.', 'Una **red** es un grupo de puntos conectados, como una telaraña.', 'Un mensaje viaja de un computador a otro por la red.'],
  'Mi mensaje sale de mi computador y llega al de mi amigo.',
  ['Dibuja cómo te imaginas Internet.', 'Escribe qué es una red.', 'Escribe 3 usos de Internet.', 'Explica qué pasa si se corta una conexión.', 'Pregunta a tus padres para qué usan Internet y anótalo.'],
  [])
c('tec4_p1_s7', 'Navegadores y buscadores',
  ['El **navegador** es el programa para entrar a Internet: Chrome, Edge, Firefox.', 'El **buscador** encuentra información: Google, Bing.', 'Para buscar: abro el navegador, escribo en el buscador y elijo un resultado.'],
  'Abro Chrome y escribo «fotos de gatos» en Google.',
  ['Dibuja el logo del navegador que usas en casa.', 'Escribe 3 navegadores y 2 buscadores.', 'Explica la diferencia entre navegador y buscador.', 'Escribe los pasos para buscar «fotos de gatos».', 'Dibuja la barra de direcciones y una pestaña.'],
  [])
c('tec4_p1_s8', 'Comunicación y redes',
  ['**Comunicarse** es compartir mensajes. Antes: señales de humo y cartas. Hoy: correo, chat y videollamada.', 'Los mensajes digitales llegan en **segundos**.', 'En línea también hay **respeto**: pienso antes de enviar y pido permiso a un adulto.'],
  'Mensaje amable: «Gracias por ayudarme».',
  ['Escribe 2 formas de comunicación de antes y 2 de hoy.', 'Escribe un mensaje amable para un compañero.', 'Dibuja un parque con normas para una red social.', 'Pregunta a tus padres cómo se comunicaban cuando eran niños y anótalo.', 'Escribe 2 normas para usar redes con respeto.'],
  [])
c('tec4_p1_s9', 'Seguridad y netiqueta',
  ['**Datos privados:** contraseña, dirección y teléfono. No se comparten con desconocidos.', '**Semáforo:** rojo (paro y aviso), amarillo (pienso y pregunto), verde (es seguro).', '**Netiqueta:** buenos modales en Internet. Si algo me asusta, se lo cuento a un adulto.'],
  'Si un desconocido pide mi dirección, el semáforo está en rojo.',
  ['Dibuja un semáforo y escribe un ejemplo para cada color.', 'Escribe 3 datos privados.', 'Escribe una contraseña fuerte de ejemplo (sin usar la tuya).', 'Escribe 3 normas de netiqueta.', 'Explica qué harías si algo en línea te asusta.'],
  [])
c('mat5_p1_s1', 'Tablas y patrones multiplicativos',
  ['La **tabla pitagórica** reúne las tablas del 1 al 10: el producto está donde se cruzan fila y columna (7 × 8 = **56**).', 'Es **simétrica**: a × b = b × a (propiedad conmutativa). En la diagonal están los **cuadrados**: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100.', 'Patrones: la tabla del **5** termina en 0 o 5; en la del **9** los dígitos suman 9; **múltiplos** = productos de un número; **factores** = lo que lo divide exacto.'],
  '7 × 8 = (5 + 2) × 8 = 5 × 8 + 2 × 8 = 40 + 16 = 56',
  ['Completa en tu cuaderno la fila del 7 y la del 8 de la tabla pitagórica (del 1 al 10).', 'Escribe 5 cuadrados perfectos y la tabla del 9 con la suma de dígitos de cada producto.', 'Calcula con dobles o descomponiendo: a) 6 × 8   b) 14 × 5   c) 9 × 7.', 'Escribe los múltiplos de 7 hasta 70 y los factores de 36.', 'Resuelve: 12 bandejas con 25 galletas cada una. ¿Cuántas galletas hay en total?'],
  ['a × b = b × a   ·   7 × 8 = 5 × 8 + 2 × 8'])


# --- Semanas 2 a 8 de 4° P1 con la forma del modelo (docs/PLANTILLA_CUADERNOS.md). El taller no cambia. ---
def _cajas(etiqueta, *filas):
    s, y = '', 8
    for fila in filas:
        w = 320 / len(fila)
        for i, (arriba, abajo) in enumerate(fila):
            x, col = 10 + i * w, '#c92a2a' if i % 2 == 0 else '#1864ab'
            s += (f'<rect x="{x+3:.0f}" y="{y}" width="{w-6:.0f}" height="46" rx="8" fill="#fff" stroke="{col}" stroke-width="3"/>'
                  f'<text x="{x+w/2:.0f}" y="{y+23}" text-anchor="middle" font-size="18" font-weight="700" fill="{col}">{arriba}</text>'
                  f'<text x="{x+w/2:.0f}" y="{y+39}" text-anchor="middle" font-size="11" fill="#1e2a5a">{abajo}</text>')
        y += 56
    return f'<svg viewBox="0 0 340 {y}" style="max-width:340px" role="img" aria-label="{etiqueta}">{s}</svg>'

def _v(n, concepto, clave, uso, etiqueta, *filas):
    D[f'mat4_p1_s{n}'].update(teoria=[concepto, 'Lo más importante: ' + clave], formulas=[], ejemplo='¿Dónde lo usamos? ' + uso, grafico=_cajas(etiqueta, *filas))

_v(2, 'Son números que tienen siete cifras o más. Se leen en grupos de tres: millones, miles y unidades. Sirven para contar cantidades muy grandes.',
   'mil miles forman un millón.', 'En los habitantes de un país: Colombia tiene más de 50 millones de personas.',
   '4.250.300: 4 millones, 250 miles y 300 unidades', [('4', 'millones'), ('250', 'miles'), ('300', 'unidades')])
_v(3, 'La suma junta cantidades y la resta quita o compara. Con números grandes se escriben uno debajo del otro y se calcula de derecha a izquierda.',
   'alinear unidades con unidades antes de calcular.', 'En la tienda: si compras $12.500 y $8.700, pagas $21.200. Con $50.000 te devuelven $28.800.',
   '12.500 más 8.700 es 21.200', [('12.500', 'sumando'), ('8.700', 'sumando'), ('21.200', 'suma')])
_v(4, 'Son reglas de la multiplicación. La conmutativa permite cambiar el orden y la asociativa permite agrupar de otra forma. Sirven para calcular más rápido.',
   'el producto no cambia.', 'Al contar 7 cajas con 4 paquetes de 25 galletas: primero 4 × 25 = 100 y luego 7 × 100 = 700.',
   '4 por 7 por 25 es igual a 100 por 7, que es 700', [('4 × 7 × 25', 'operación')], [('100 × 7', 'agrupo 4 × 25'), ('700', 'producto')])
_v(5, 'Es una forma de multiplicar partiendo un número en dos partes. Se multiplica cada parte y luego se suman los resultados.',
   'hay que multiplicar las dos partes.', 'Al contar 6 cajas de 15 colores: 6 × 10 = 60 y 6 × 5 = 30. En total, 90 colores.',
   '6 por 15 es 60 más 30, igual a 90', [('6 × 10 = 60', 'parte 1'), ('6 × 5 = 30', 'parte 2')], [('90', 'total')])
_v(6, 'Multiplicar por una cifra es sumar varias veces el mismo número. Se empieza por las unidades y se suma lo que se lleva.',
   'por 10, 100 o 1.000 se agregan uno, dos o tres ceros a un número natural.', 'Al comprar 4 boletas de $15.000 se pagan $60.000.',
   '45 por 10 es 450, por 100 es 4.500 y por 1.000 es 45.000', [('450', '45 × 10'), ('4.500', '45 × 100'), ('45.000', '45 × 1.000')])
_v(7, 'Se multiplica primero por las unidades y después por las decenas. Al final se suman las dos filas.',
   'la segunda fila vale decenas; por eso lleva un cero.', 'En un salón con 23 filas de 14 baldosas hay 322 baldosas.',
   '23 por 14 es 92 más 230, igual a 322', [('92', '23 × 4'), ('230', '23 × 10')], [('322', '23 × 14')])
_v(8, 'Se multiplica por las unidades, las decenas y las centenas. Luego se suman las tres filas.',
   'leer, planear, calcular y comprobar.', 'En una fábrica que hace 1.250 juguetes al día, en 365 días hace 456.250.',
   '234 por 123 es 702 más 4.680 más 23.400, igual a 28.782', [('702', '× 3'), ('4.680', '× 20'), ('23.400', '× 100')], [('28.782', '234 × 123')])

# Teoría más completa, como la semana 1 actual: concepto y hasta tres puntos del tema.
import ast as _ast
_orig = {}
for _n in _ast.walk(_ast.parse(open(__file__, encoding='utf-8').read())):
    if isinstance(_n, _ast.Call) and getattr(_n.func, 'id', '') == 'c' and len(_n.args) > 2:
        _orig[_ast.literal_eval(_n.args[0])] = _ast.literal_eval(_n.args[2])
for _i in range(2, 9):
    _d = D[f'mat4_p1_s{_i}']
    _d['teoria'] = [_d['teoria'][0]] + _orig[f'mat4_p1_s{_i}'][:3]

# Tecnología 4° P1: dibujo para copiar en cada semana.
for _i, _cols in enumerate([
        ['cuidar', 'ordenar', 'apagar'], ['necesidad', 'idea', 'solución'], ['palanca', 'rueda', 'polea'],
        ['material', 'manos', 'producto'], ['material', 'máquinas', 'productos'], ['equipo', 'red', 'servidor'],
        ['navegador', 'buscador', 'página'], ['emisor', 'mensaje', 'receptor'], ['clave', 'cuidado', 'respeto']], 1):
    D[f'tec4_p1_s{_i}']['grafico'] = _cajas(', '.join(_cols), [(p, str(k)) for k, p in enumerate(_cols, 1)])

# ───────── Teorías de Aritmética según docs/PLANTILLA_CUADERNOS.md ─────────
def _svg(label, alto, cuerpo):
    return f'<svg viewBox="0 0 340 {alto}" width="100%" style="max-width:340px;display:block;font-weight:900;fill:#1b1448" role="img" aria-label="{label}">{cuerpo}</svg>'
def _t(x, y, s, n=15, col='#1b1448'):
    return f'<text x="{x}" y="{y}" font-size="{n}" text-anchor="middle" fill="{col}">{s}</text>'
def _g(*filas):
    """Cada fila es una lista de textos en casillas; la primera fila va en rojo y las demás en azul."""
    out = ''
    for i, f in enumerate(filas):
        w, col = 336 / len(f), '#b4235a' if i == 0 else '#155e9c'
        for j, s in enumerate(f):
            out += f'<rect x="{2+j*w+2:.0f}" y="{4+i*44}" width="{w-4:.0f}" height="36" rx="6" fill="#fff" stroke="{col}" stroke-width="2.5"/>'
            out += _t(f'{2+j*w+w/2:.0f}', 28 + i * 44, s, min(17, max(11, int((w - 8) / (0.6 * max(1, len(s)))))))
    return _svg(' ; '.join(' , '.join(f) for f in filas), 44 * len(filas) + 4, out)
def _recta(marcas, punto):
    out = '<line x1="10" y1="30" x2="330" y2="30" stroke="#1b1448" stroke-width="3"/>'
    for i, m in enumerate(marcas):
        x = 20 + i * 300 / (len(marcas) - 1)
        out += f'<line x1="{x:.0f}" y1="22" x2="{x:.0f}" y2="38" stroke="#155e9c" stroke-width="3"/>' + _t(f'{x:.0f}', 56, m, 12)
        if m == punto: out += f'<circle cx="{x:.0f}" cy="30" r="8" fill="#b4235a"/>'
    return _svg('Recta numérica con ' + punto + ' marcado', 62, out)
def _n(k, concepto, clave, uso, g):
    D[k].update(teoria=[concepto, 'Lo más importante: ' + clave], formulas=[], ejemplo='¿Dónde lo usamos? ' + uso, grafico=g)

_n('mat4_p1_s2', 'Un millón son mil veces mil: 1.000.000. Los números de millones se leen en tres grupos: millones, miles y unidades. Sirven para contar cantidades muy grandes.',
   'cada punto separa un grupo de tres cifras y ayuda a leer el número.', 'Una casa puede costar $85.000.000: ochenta y cinco millones de pesos.',
   _g(['MILLONES', 'MILES', 'UNIDADES'], ['3', '450', '000']))
_n('mat4_p1_s3', 'Sumar es juntar cantidades y restar es quitar o hallar la diferencia. En los números grandes se opera columna por columna, empezando por las unidades.',
   'los números se escriben alineados por la derecha, cada cifra en su lugar.', 'Para saber cuánto se gasta en dos compras y cuánto dinero sobra.',
   _g(['345.678 + 122.111 = 467.789'], ['467.789 − 122.111 = 345.678']))
_n('mat4_p1_s4', 'Las propiedades de la multiplicación son reglas que ayudan a calcular más fácil: cambiar el orden o agrupar los factores no cambia el producto.',
   'multiplicar por 1 deja igual el número y multiplicar por 0 da 0.', '4 bolsas de 25 dulces son los mismos dulces que 25 bolsas de 4: 100.',
   _g(['4 × 25 = 25 × 4'], ['(2×5)×9 = 2×(5×9)'], ['8 × 1 = 8', '8 × 0 = 0']))
_n('mat4_p1_s5', 'La propiedad distributiva permite partir un factor en una suma, multiplicar cada parte y luego sumar los resultados.',
   'se multiplican todas las partes, no solo la primera.', '6 cajas de 14 colores: 6 × 10 más 6 × 4 son 84 colores.',
   _g(['6 × 14'], ['6 × 10 = 60', '6 × 4 = 24'], ['60 + 24 = 84']))
_n('mat4_p1_s6', 'Multiplicar es sumar varias veces la misma cantidad. Con un multiplicador de una cifra se multiplica cada cifra de derecha a izquierda y se suma lo que se lleva.',
   'para multiplicar por 10, 100 o 1.000 se agregan 1, 2 o 3 ceros al número natural.', 'Si un cuaderno vale $2.000, diez cuadernos valen $20.000.',
   _g(['234 × 3 = 702'], ['35 × 10 = 350', '35 × 100 = 3.500']))
_n('mat4_p1_s7', 'Para multiplicar por dos cifras se multiplica primero por las unidades, después por las decenas y al final se suman los dos productos.',
   'el producto de las decenas se corre un lugar a la izquierda.', '12 filas de 34 sillas en un salón de actos son 408 sillas.',
   _g(['34 × 12'], ['34 × 2 = 68', '34 × 10 = 340'], ['68 + 340 = 408']))
_n('mat4_p1_s8', 'Para multiplicar por tres cifras se hacen tres productos: por las unidades, las decenas y las centenas. Luego se suman.',
   'en un problema primero identifico el dato, la pregunta y la operación.', 'Para calcular cuánto recoge un teatro que vende 213 boletas durante 123 funciones.',
   _g(['213 × 123'], ['639', '4.260', '21.300'], ['= 26.199']))

_dec = 'Un número decimal tiene una parte entera y una parte decimal separadas por una coma. Sirve para expresar cantidades que no son completas.'
for k in ('mat4_p4_s1', 'mat5_p4_s1'):
    _n(k, _dec, 'después de la coma vienen las décimas, las centésimas y las milésimas.', 'En la estatura: 1,45 metros; o en el peso: 2,5 kilos de papa.',
       _g(['ENTERO', 'DÉCIMAS', 'CENTÉSIMAS'], ['12,', '0', '5']))
_n('mat4_p4_s2', 'En los decimales cada posición vale 10 veces más que la de su derecha. Por eso al multiplicar o dividir por 10 las cifras cambian de posición.',
   'al multiplicar por 10 la coma se corre a la derecha y al dividir, a la izquierda.', 'Si un confite pesa 3,2 gramos, 10 confites pesan 32 gramos.',
   _g(['0,32', '3,2', '32'], ['0,32 × 10 = 3,2', '32 ÷ 10 = 3,2']))
_n('mat4_p4_s3', 'El bloque representa 1 entero; la placa, una décima; la barra, una centésima, y el cubito, una milésima.',
   'diez piezas iguales forman la pieza que le sigue en tamaño.', 'Con monedas pasa parecido: 10 monedas de $100 forman $1.000.',
   _g(['BLOQUE', 'PLACA', 'BARRA', 'CUBITO'], ['1', '0,1', '0,01', '0,001']))
_n('mat4_p4_s4', 'La recta numérica muestra los números en orden. Entre 0 y 1 se puede dividir en 10 partes iguales y cada una vale 0,1.',
   'el número que está más a la derecha es el mayor.', 'En una regla: cada rayita pequeña es un milímetro, la décima parte de un centímetro.',
   _recta(['0', '0,1', '0,2', '0,3', '0,4', '0,5', '0,6', '0,7', '0,8', '0,9', '1'], '0,7'))
for k in ('mat4_p4_s5', 'mat5_p4_s2'):
    _n(k, 'Comparar decimales es saber cuál es mayor. Se mira primero la parte entera, luego las décimas y después las centésimas.',
       'agregar un cero a la derecha no cambia el valor: 0,5 = 0,50.', 'Para saber quién ganó una carrera: 9,85 segundos es menos que 9,9.',
       _g(['0,50 > 0,45'], ['1.º  9,85', '2.º  9,90']))
for k in ('mat4_p4_s6', 'mat5_p4_s4'):
    _n(k, 'Los decimales se suman y restan como los números naturales, ordenando cada cifra según su posición.',
       'la coma va debajo de la coma, también en el resultado.', 'En la tienda: un jugo de 2,50 y un pan de 1,75 cuestan 4,25.',
       _g(['  2,50'], ['+ 1,75'], ['= 4,25']))
_n('mat5_p4_s3', 'Una fracción decimal tiene denominador 10, 100 o 1.000. Toda fracción decimal se puede escribir como número decimal.',
   'los ceros del denominador indican cuántas cifras van después de la coma.', 'Media libra de queso es 5 décimas de libra: 0,5.',
   _g(['7/10', '25/100', '8/1.000'], ['0,7', '0,25', '0,008']))
_n('mat5_p4_s5', 'Multiplicar un decimal por un entero es sumar ese decimal varias veces.',
   'se multiplica sin la coma y el resultado lleva las mismas cifras decimales.', 'Cuatro botellas de 1,25 litros son 5 litros.',
   _g(['1,25', '1,25', '1,25', '1,25'], ['1,25 × 4 = 5,00']))
_n('mat5_p4_s6', 'Dividir un decimal entre un entero es repartirlo en partes iguales.',
   'al pasar la coma del dividendo se pone la coma en el cociente.', 'Repartir 7,5 metros de cinta entre 3 personas: 2,5 metros cada una.',
   _g(['7,5 ÷ 3'], ['2,5', '2,5', '2,5']))
_n('mat5_p4_s7', 'Una razón compara dos cantidades. Una proporción es la igualdad de dos razones; la tasa dice cuánto corresponde a una unidad.',
   'si una cantidad se duplica, en una proporción directa la otra también.', 'Si 3 cuadernos valen $6.000, cada uno vale $2.000 y 5 valen $10.000.',
   _g(['1', '3', '5'], ['$2.000', '$6.000', '$10.000']))
_n('mat5_p1_s1', 'Un patrón multiplicativo es una secuencia en la que cada número se obtiene multiplicando por una misma regla. Las tablas ayudan a descubrirlo.',
   'para hallar la regla comparo cada número con su posición o con el anterior.', 'Para saber cuántas empanadas hay en varias bandejas de 3.',
   _g(['1', '2', '3', '4'], ['3', '6', '9', '12']))

# Sin resaltados en ningún cuaderno
for _d in D.values():
    for _k in ('teoria', 'formulas', 'taller'):
        _d[_k] = [x.replace('**', '') for x in _d[_k]]
    _d['ejemplo'] = _d['ejemplo'].replace('**', '')

# ───────── Teorías de Tecnología según docs/PLANTILLA_CUADERNOS.md ─────────
_n('tec4_p1_s1', 'Las normas de la sala de informática son acuerdos para trabajar con orden, cuidar los equipos y protegernos de accidentes.',
   'entrar con calma, no comer cerca del computador y avisar si algo falla.', 'En el colegio y en casa: con las manos secas se evitan daños y corrientazos.',
   _g(['ENTRAR', 'TRABAJAR', 'SALIR'], ['con calma', 'con cuidado', 'apagar']))
_n('tec4_p1_s2', 'La tecnología es el conjunto de conocimientos que usamos para crear objetos y procesos que resuelven necesidades.',
   'no es solo lo electrónico: una cuchara y un puente también son tecnología.', 'La estufa resuelve la necesidad de cocinar y el bus, la de transportarnos.',
   _g(['NECESIDAD', 'IDEA', 'SOLUCIÓN'], ['sed', 'guardar agua', 'botella']))
_n('tec4_p1_s3', 'Una herramienta es un objeto que ayuda a hacer una tarea con menos esfuerzo. Las simples funcionan con la fuerza de las personas.',
   'cada herramienta tiene una función y se usa con cuidado.', 'Las tijeras cortan, el martillo clava y la rueda facilita mover cargas.',
   _g(['PALANCA', 'RUEDA', 'CUÑA'], ['levanta', 'mueve', 'corta']))
_n('tec4_p1_s4', 'El proceso artesanal elabora productos a mano o con herramientas sencillas, casi siempre en pequeñas cantidades.',
   'cada pieza es única porque la hace directamente una persona.', 'En las arepas hechas en casa o en un bolso tejido a mano.',
   _g(['MATERIAL', 'MANOS', 'PRODUCTO'], ['arcilla', 'moldear', 'olla']))
_n('tec4_p1_s5', 'El proceso industrial transforma materias primas en muchos productos iguales usando máquinas y trabajadores organizados.',
   'produce más rápido y en grandes cantidades que el artesanal.', 'En las fábricas de cuadernos, zapatos o gaseosas.',
   _g(['MATERIA PRIMA', 'MÁQUINAS', 'PRODUCTOS'], ['madera', 'fábrica', 'lápices']))
_n('tec4_p1_s6', 'Internet es una red mundial que conecta computadores y celulares para compartir información y comunicarse.',
   'no todo lo que aparece en Internet es verdadero: hay que comprobarlo.', 'Para hacer una videollamada, consultar una tarea o ver un mapa.',
   _g(['TU EQUIPO', 'RED', 'SERVIDOR'], ['pide', 'transporta', 'responde']))
_n('tec4_p1_s7', 'El navegador es el programa que abre páginas web. El buscador es una página que encuentra información con palabras clave.',
   'primero se abre el navegador y dentro de él se usa el buscador.', 'Se abre Chrome y en Google se escribe: animales de Colombia.',
   _g(['NAVEGADOR', 'BUSCADOR'], ['Chrome, Edge', 'Google, Bing']))
_n('tec4_p1_s8', 'Comunicarse es compartir un mensaje. En toda comunicación hay alguien que lo envía, un medio y alguien que lo recibe.',
   'el mensaje debe ser claro y respetuoso.', 'Cuando envías un audio a un familiar: el celular es el medio.',
   _g(['EMISOR', 'MENSAJE', 'RECEPTOR'], ['habla', 'viaja', 'escucha']))
_n('tec4_p1_s9', 'La seguridad digital protege nuestra información. La netiqueta son las normas de buen trato en Internet.',
   'los datos personales y las contraseñas no se comparten con desconocidos.', 'En un chat: saludar, no insultar y avisar a un adulto si algo incomoda.',
   _g(['PIENSO', 'PROTEJO', 'RESPETO'], ['antes de enviar', 'mi clave', 'a otros']))

for _k in ('tec4_p4_s1', 'tec5_p4_s1'):
    _n(_k, 'En Internet hay distintos tipos de información: noticias, tutoriales, publicidad y opiniones. Cada una tiene un propósito diferente.',
       'antes de usar una información miro quién la publica y para qué.', 'Para aprender una receta se busca un tutorial, no un anuncio.',
       _g(['NOTICIA', 'TUTORIAL', 'ANUNCIO'], ['informa', 'enseña', 'vende']))
_n('tec4_p4_s2', 'La URL es la dirección única de una página. El dominio es el nombre del sitio y el navegador es el programa que la abre.',
   'una dirección mal escrita puede llevar a un sitio falso.', 'Al escribir la dirección de la página del colegio.',
   _g(['https://', 'colegio', '.edu.co'], ['protocolo', 'nombre', 'terminación']))
_n('tec4_p4_s3', 'El escudo digital son los hábitos que protegen nuestras cuentas y equipos, como usar contraseñas seguras.',
   'una clave segura mezcla letras, números y símbolos y no se comparte.', 'Para proteger el celular de la familia: clave y nada de enlaces raros.',
   _g(['LETRAS', 'NÚMEROS', 'SÍMBOLOS'], ['Ga', '47', '#!']))
_n('tec4_p4_s4', 'En Word, las tablas organizan datos en filas y columnas, y las listas ordenan ideas con números o viñetas.',
   'la celda es el cruce de una fila y una columna.', 'Para hacer el horario de clases o la lista del mercado.',
   _g(['DÍA', 'CLASE'], ['Lunes', 'Tecnología'], ['Martes', 'Aritmética']))
_n('tec4_p4_s5', 'El formato de un documento es la manera como se ve: tipo y tamaño de letra, color, alineación y márgenes.',
   'el formato debe ayudar a leer, no llenar de adornos.', 'En una cartelera: título grande y centrado, texto claro.',
   _g(['TÍTULO: grande y centrado'], ['Texto: claro y alineado'], ['márgenes a los lados']))
_n('tec4_p4_s6', 'Un presupuesto es un plan para organizar el dinero: compara lo que entra (ingresos) con lo que sale (gastos).',
   'saldo = ingresos − gastos; si sobra, se puede ahorrar.', 'La familia recibe $900.000, gasta $800.000 y ahorra $100.000.',
   _g(['INGRESOS', 'GASTOS', 'SALDO'], ['900.000', '800.000', '100.000']))
_n('tec4_p4_s7', 'Los datos personales identifican a alguien: nombre completo, dirección, teléfono, colegio y fotos.',
   'antes de entregar un dato pregunto a un adulto de confianza.', 'Si un juego pide tu dirección, no la escribas y avisa.',
   _g(['COMPARTO', 'CUIDO'], ['mi apodo', 'mi dirección'], ['un dibujo', 'mi clave']))
_n('tec5_p4_s2', 'Investigar en Internet es buscar respuestas en varias fuentes, compararlas y explicar lo aprendido con palabras propias.',
   'no se copia y pega: se comprueba y se cita la fuente.', 'Para una exposición sobre el río Zulia consultando dos páginas confiables.',
   _g(['PREGUNTO', 'BUSCO', 'COMPARO', 'CUENTO']))
_n('tec5_p4_s3', 'Una noticia falsa es información inventada o engañosa que parece real. Dudar es detenerse a comprobarla.',
   'si no puedo comprobarlo, no lo reenvío.', 'Ante una cadena de WhatsApp que anuncia que mañana no hay clases.',
   _g(['¿QUIÉN?', '¿CUÁNDO?', '¿DÓNDE MÁS?'], ['autor', 'fecha', 'otra fuente']))
_n('tec5_p4_s4', 'Un virus informático es un programa dañino que se copia, altera archivos o roba información.',
   'no abro archivos ni enlaces desconocidos y mantengo un antivirus.', 'Con una memoria USB ajena: se analiza antes de abrirla.',
   _g(['ENTRA', 'SE COPIA', 'DAÑA'], ['enlace, USB', 'archivos', 'o roba datos']))
_n('tec5_p4_s5', 'Internet nació de redes entre universidades y creció gracias a muchas personas. La Web son las páginas que usamos en Internet.',
   'Vint Cerf y Bob Kahn crearon el protocolo TCP/IP y Tim Berners-Lee, la Web.', 'Cada vez que abres un enlace usas la idea de Berners-Lee.',
   _g(['1969', '1974', '1989'], ['ARPANET', 'TCP/IP', 'la Web']))
