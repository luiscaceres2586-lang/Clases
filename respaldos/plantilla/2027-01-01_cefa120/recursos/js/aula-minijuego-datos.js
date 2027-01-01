/* Contenido del minijuego de cada clase. Clave: area+grado_pPERIODO_sSEMANA (mat4_p4_s1 = Aritmética 4°, período 4, semana 1).
   Para cambiar un minijuego solo edita su bloque. Tipos: atrapa · clasifica · ordena · pares · canon
   - atrapa:    rondas:[{q, buenas:[..], malas:[..]}]
   - clasifica: cajas:[A,B], items:[[texto, 0|1], ...]
   - ordena:    rondas:[{q, orden:[..en el orden correcto..]}]
   - pares:     pares:[[a,b], ...]
   - canon:     rondas:[{q, ops:[..], ok:índice_correcto}] */
window.AULA_MINIJUEGOS = {

  /* ================= ARITMÉTICA 5° · PERÍODO 1 ================= */
  'mat5_p1_s1': { juego: 'atrapa', titulo: 'Atrapa el producto',
    instr: 'Caen productos de las tablas. Atrapa con la cesta SOLO los que cumplen la regla. ¡Cuidado con los intrusos!',
    rondas: [
      { q: 'Atrapa los productos de la TABLA DEL 5', buenas: ['35', '40', '55', '70'], malas: ['42', '63', '38', '72'] },
      { q: 'Atrapa los NÚMEROS CUADRADOS perfectos', buenas: ['16', '25', '49', '81'], malas: ['18', '27', '48', '72'] },
      { q: 'Atrapa los productos de la TABLA DEL 9 (sus dígitos suman 9)', buenas: ['54', '63', '72', '81'], malas: ['56', '64', '48', '45'] }
    ] },

  /* ================= ARITMÉTICA 4° · PERÍODO 1 ================= */
  'mat4_p1_s1': { juego: 'atrapa', titulo: 'Atrapa el número', despues: 't08',
    instr: 'Caen números de varias cifras. Atrapa con la cesta SOLO los que cumplen la regla. ¡Cuidado con los intrusos!',
    rondas: [
      { q: 'Atrapa los que tienen un 3 en las CENTENAS DE MIL', buenas: ['372.000', '315.400', '398.100', '341.000'], malas: ['37.200', '231.400', '83.100', '43.100'] },
      { q: 'Atrapa los números MAYORES que 500.000', buenas: ['500.001', '612.000', '999.999', '750.300'], malas: ['499.999', '89.000', '100.000', '50.000'] },
      { q: 'Atrapa los números de SEIS cifras', buenas: ['100.000', '345.678', '999.999', '204.050'], malas: ['99.999', '45.600', '8.450', '10.000'] }
    ] },

  'mat4_p1_s2': { juego: 'atrapa', titulo: 'Atrapa el millón', despues: 't09',
    instr: 'Caen números grandes. Atrapa con la cesta SOLO los que cumplen la regla. ¡Cuidado con los intrusos!',
    rondas: [
      { q: 'Atrapa los que tienen un 5 en las CENTENAS DE MIL', buenas: ['1.520.000', '3.580.000', '7.540.000', '2.500.000'], malas: ['5.020.000', '4.050.000', '6.005.000', '8.250.000'] },
      { q: 'Atrapa los números MAYORES que 5.000.000', buenas: ['5.000.001', '6.450.000', '9.999.999', '7.020.000'], malas: ['4.999.999', '1.250.000', '500.000', '4.500.000'] },
      { q: 'Atrapa los números de SIETE cifras', buenas: ['1.000.000', '4.250.300', '9.999.999', '2.050.000'], malas: ['999.999', '45.600', '100.000', '850.000'] }
    ] },

  'mat4_p1_s3': { juego: 'canon', titulo: 'Cañón de la alcaldía',
    instr: 'Dispara a la respuesta correcta: calcula cuánto cuestan las obras o cuánto queda del presupuesto.',
    rondas: [
      { q: '2.500.000 + 3.750.000 = ?', ops: ['6.250.000', '5.250.000', '6.150.000'], ok: 0 },
      { q: 'Hay 900.000 y se gastan 250.000. ¿Cuánto queda?', ops: ['750.000', '650.000', '550.000'], ok: 1 },
      { q: '1.000.000 − 5 = ?', ops: ['999.005', '995.000', '999.995'], ok: 2 },
      { q: '4.500.000 + 3.600.000 = ?', ops: ['8.100.000', '7.100.000', '8.000.000'], ok: 0 }
    ] },

  'mat4_p1_s4': { juego: 'canon', titulo: 'Cañón de la fábrica',
    instr: 'Dispara a la respuesta correcta: usa las propiedades para calcular rápido.',
    rondas: [
      { q: '2 × 9 × 5 = ?', ops: ['90', '19', '180'], ok: 0 },
      { q: '4 × 7 × 25 = ?', ops: ['28', '700', '7.000'], ok: 1 },
      { q: '8 × 6 = 6 × ?', ops: ['6', '48', '8'], ok: 2 },
      { q: '25 × 4 × 3 = ?', ops: ['300', '100', '75'], ok: 0 }
    ] },

  'mat4_p1_s5': { juego: 'canon', titulo: 'Cañón de la constructora',
    instr: 'Dispara a la respuesta correcta: rompe el número y calcula de cabeza.',
    rondas: [
      { q: '5 × 12 = ?', ops: ['60', '52', '17'], ok: 0 },
      { q: '4 × 13 = ?', ops: ['43', '52', '17'], ok: 1 },
      { q: '6 × 15 = ?', ops: ['65', '21', '90'], ok: 2 },
      { q: '7 × 102 = ?', ops: ['714', '709', '7.014'], ok: 0 }
    ] },

  'mat4_p1_s6': { juego: 'canon', titulo: 'Cañón del mercado mágico',
    instr: 'Dispara a la respuesta correcta: agrega ceros o multiplica llevando.',
    rondas: [
      { q: '45 × 100 = ?', ops: ['4.500', '450', '45.000'], ok: 0 },
      { q: '34 × 1.000 = ?', ops: ['3.400', '34.000', '340.000'], ok: 1 },
      { q: '345 × 6 = ?', ops: ['1.800', '2.007', '2.070'], ok: 2 },
      { q: '8 × 6 = 48: escribo 8 y llevo...', ops: ['4', '8', '6'], ok: 0 }
    ] },

  'mat4_p1_s7': { juego: 'canon', titulo: 'Cañón del salón de baldosas',
    instr: 'Dispara a la respuesta correcta: multiplica por dos cifras con el escalón.',
    rondas: [
      { q: '23 × 14 = ?', ops: ['322', '115', '3.220'], ok: 0 },
      { q: '12 × 13 = ?', ops: ['36', '156', '25'], ok: 1 },
      { q: '45 × 32 = ?', ops: ['1.350', '90', '1.440'], ok: 2 },
      { q: '31 × 22 = ?', ops: ['682', '62', '93'], ok: 0 }
    ] },

  'mat4_p1_s8': { juego: 'canon', titulo: 'Cañón de la fábrica de juguetes',
    instr: 'Dispara a la respuesta correcta: multiplica por tres cifras.',
    rondas: [
      { q: '234 × 100 = ?', ops: ['2.340', '23.400', '234.000'], ok: 1 },
      { q: '15.000 × 4 = ?', ops: ['60.000', '30.000', '45.000'], ok: 0 },
      { q: '1.250 × 365 = ?', ops: ['45.625', '4.562.500', '456.250'], ok: 2 },
      { q: '¿Cuántos espacios en la fila de centenas?', ops: ['Dos', 'Uno', 'Tres'], ok: 0 }
    ] },

  /* ================= TECNOLOGÍA 4° · PERÍODO 1 ================= */
  'tec4_p1_s1': { juego: 'canon', titulo: 'Cañón del buen guardián', despues: 't06',
    instr: 'Dispara a la respuesta correcta para cuidar la sala. Apunta arrastrando y suelta para lanzar.',
    rondas: [
      { q: '¿Qué NO se lleva a la sala de informática?', ops: ['Cuaderno', 'Bebidas', 'Lápiz'], ok: 1 },
      { q: '¿Cómo pides la palabra en clase?', ops: ['Gritando', 'Levantando la mano', 'Golpeando la mesa'], ok: 1 },
      { q: '¿Qué haces antes de apagar el computador?', ops: ['Guardar el trabajo', 'Halar el cable', 'Cerrar de golpe'], ok: 0 },
      { q: 'Si el mouse no responde, ¿qué haces?', ops: ['Lo golpeo', 'Aviso al docente', 'Lo cambio sin avisar'], ok: 1 }
    ] },

  'tec4_p1_s2': { juego: 'canon', titulo: 'Cañón del detective', despues: 't08',
    instr: 'Dispara a la respuesta correcta para descubrir la tecnología. Apunta arrastrando y suelta para lanzar.',
    rondas: [
      { q: '¿Qué parte de la naturaleza NO es un artefacto?', ops: ['Una piedra', 'Un lápiz', 'Un reloj'], ok: 0 },
      { q: '¿Qué artefacto sirve para cortar papel?', ops: ['Tijeras', 'Cuchara', 'Linterna'], ok: 0 },
      { q: '¿Qué necesidad resuelve el teléfono?', ops: ['Cocinar', 'Comunicarse', 'Cortar'], ok: 1 },
      { q: '¿Cuál es un buen uso de la tecnología?', ops: ['Golpear el teclado', 'Hacer la tarea', 'Mojar el equipo'], ok: 1 }
    ] },

  'tec4_p1_s3': {"juego": "canon", "titulo": "Cañón del taller", "instr": "Dispara a la herramienta correcta.", "rondas": [{"q": "¿Qué herramienta sirve para CORTAR?", "ops": ["Tijeras", "Regla", "Lápiz"], "ok": 0}, {"q": "¿Qué herramienta sirve para CLAVAR?", "ops": ["Pegante", "Martillo", "Borrador"], "ok": 1}, {"q": "¿Qué herramienta sirve para MEDIR?", "ops": ["Regla", "Tijeras", "Grapadora"], "ok": 0}, {"q": "¿Qué herramienta sirve para UNIR hojas?", "ops": ["Martillo", "Destornillador", "Grapadora"], "ok": 2}], "despues": "t09"},

  'tec4_p1_s4': {"juego": "ordena", "titulo": "Ordena el proceso", "instr": "Ordena los pasos del proceso artesanal.", "rondas": [{"q": "Ordena: hacer una vasija", "orden": ["Amasar la arcilla", "Moldear con las manos", "Dejar secar", "Cocer en el horno"]}, {"q": "Ordena: tejer una mochila", "orden": ["Escoger los hilos", "Montar el telar", "Tejer", "Coser los bordes"]}], "despues": "t09"},

  'tec4_p1_s5': {"juego": "clasifica", "titulo": "Artesanal o industrial", "instr": "Arrastra cada producto a su caja.", "cajas": ["Artesanal", "Industrial"], "items": [["Vasija a mano", 0], ["Mochila wayúu", 0], ["Botella de plástico", 1], ["Galletas de paquete", 1], ["Sombrero tejido", 0], ["Juguete de fábrica", 1]], "despues": "t09"},

  'tec4_p1_s6': {"juego": "atrapa", "titulo": "Atrapa la conexión", "instr": "Caen palabras. Atrapa con la cesta SOLO las que cumplen la regla.", "rondas": [{"q": "Atrapa lo que se CONECTA a Internet", "buenas": ["Computador", "Celular", "Tablet", "Televisor inteligente"], "malas": ["Lápiz", "Piedra", "Cuaderno", "Cuchara"]}, {"q": "Atrapa usos de Internet", "buenas": ["Aprender", "Comunicarse", "Informarse", "Investigar"], "malas": ["Cortar", "Clavar", "Medir telas", "Hornear"]}], "despues": "t09"},

  'tec4_p1_s7': {"juego": "clasifica", "titulo": "Navegador o buscador", "instr": "Arrastra cada nombre a su caja.", "cajas": ["Navegador", "Buscador"], "items": [["Chrome", 0], ["Google", 1], ["Edge", 0], ["Bing", 1], ["Firefox", 0], ["DuckDuckGo", 1]], "despues": "t09"},

  'tec4_p1_s8': {"juego": "clasifica", "titulo": "Mensaje amable o no", "instr": "Arrastra cada mensaje a su caja.", "cajas": ["Amable", "No se envía"], "items": [["Gracias por ayudarme", 0], ["Eres tonto", 1], ["Buen trabajo", 0], ["Cállate", 1], ["Feliz cumpleaños", 0], ["No te quiero", 1]], "despues": "t09"},

  'tec4_p1_s9': {"juego": "clasifica", "titulo": "Se comparte o no", "instr": "Arrastra cada dato a su caja.", "cajas": ["Puedo compartir", "No se comparte"], "items": [["Mi dibujo", 0], ["Mi contraseña", 1], ["Un chiste amable", 0], ["Mi dirección", 1], ["Mi comida favorita", 0], ["Mi teléfono", 1]], "despues": "t09"},

  /* ================= ARITMÉTICA 4° · PERÍODO 4 ================= */
  'mat4_p4_s1': { juego: 'atrapa', titulo: 'Atrapa el decimal',
    instr: 'Caen números decimales. Atrapa con la cesta SOLO los que cumplen la regla. ¡Cuidado con los intrusos!',
    rondas: [
      { q: 'Atrapa los decimales con 5 en las DÉCIMAS', buenas: ['3,5', '12,57', '0,5', '8,52'], malas: ['3,05', '5,3', '0,05', '2,15'] },
      { q: 'Atrapa los decimales con 7 en las CENTÉSIMAS', buenas: ['1,37', '4,07', '0,17', '6,87'], malas: ['1,73', '4,70', '0,71', '6,78'] },
      { q: 'Atrapa los decimales MENORES que 1', buenas: ['0,9', '0,45', '0,08', '0,3'], malas: ['1,2', '3,5', '10,1', '2,05'] }
    ] },

  'mat4_p4_s2': { juego: 'canon', titulo: 'Cañón del patrón',
    instr: 'Apunta y dispara a la respuesta correcta. Recuerda el patrón: ×10 mueve la coma a la derecha y ÷10 a la izquierda.',
    rondas: [
      { q: '3,5 × 10 = ?', ops: ['0,35', '35', '350'], ok: 1 },
      { q: '4,2 ÷ 10 = ?', ops: ['42', '4,02', '0,42'], ok: 2 },
      { q: '0,7 × 10 = ?', ops: ['7', '70', '0,07'], ok: 0 },
      { q: '56 ÷ 10 = ?', ops: ['560', '5,6', '0,56'], ok: 1 },
      { q: '12,5 × 10 = ?', ops: ['1,25', '1250', '125'], ok: 2 }
    ] },

  'mat4_p4_s3': { juego: 'pares', titulo: 'Memoria de piezas',
    instr: 'Encuentra cada pieza de la fábrica con su valor decimal.',
    pares: [['Bloque entero', '1,0'], ['Una décima', '0,1'], ['Una centésima', '0,01'], ['3 décimas', '0,3'], ['5 centésimas', '0,05'], ['2 enteros y 4 décimas', '2,4']] },

  'mat4_p4_s4': { juego: 'clasifica', titulo: 'Antes o después del 1',
    instr: 'En la pista numérica: cada tarjeta cae. Toca si el número va ANTES del 1 o DESPUÉS del 1.',
    q: '¿Dónde queda este número en la pista?',
    cajas: ['⬅️ Antes del 1 (menor que 1)', 'Después del 1 ➡️ (mayor que 1)'],
    items: [['0,6', 0], ['1,4', 1], ['0,95', 0], ['1,05', 1], ['0,2', 0], ['1,9', 1], ['0,99', 0], ['1,01', 1]] },

  'mat4_p4_s5': { juego: 'ordena', titulo: 'Arma el podio',
    instr: 'Ordena los tiempos: el MENOR tiempo es el más rápido y va primero en el podio.',
    rondas: [
      { q: 'Del más RÁPIDO al más lento', orden: ['12,48 s', '12,5 s', '12,53 s', '12,9 s'] },
      { q: 'Del más RÁPIDO al más lento', orden: ['9,87 s', '9,9 s', '10,05 s', '10,5 s'] },
      { q: 'Del más RÁPIDO al más lento (¡milésimas!)', orden: ['8,124 s', '8,13 s', '8,2 s', '8,21 s'] }
    ] },

  'mat4_p4_s6': { juego: 'canon', titulo: 'Cañón de la tienda',
    instr: 'Dispara a la respuesta correcta: calcula el total o el vuelto de cada compra.',
    rondas: [
      { q: 'Pagas con 10,00 una compra de 7,50. ¿Vuelto?', ops: ['2,50', '3,50', '2,05'], ok: 0 },
      { q: 'Pagas con 5,00 una compra de 3,25. ¿Vuelto?', ops: ['2,25', '1,75', '1,25'], ok: 1 },
      { q: '2,35 + 1,40 = ?', ops: ['3,05', '3,35', '3,75'], ok: 2 },
      { q: 'Pagas con 20,00 una compra de 14,80. ¿Vuelto?', ops: ['6,20', '5,20', '5,80'], ok: 1 }
    ] },

  /* ================= ARITMÉTICA 5° · PERÍODO 4 ================= */
  'mat5_p4_s1': { juego: 'clasifica', titulo: 'Décimas o centésimas',
    instr: 'Cada tarjeta cae: toca la caja que dice en qué posición está el dígito 7.',
    q: '¿Dónde está el 7 en este número?',
    cajas: ['El 7 está en las DÉCIMAS', 'El 7 está en las CENTÉSIMAS'],
    items: [['3,72', 0], ['5,07', 1], ['0,7', 0], ['1,47', 1], ['8,75', 0], ['2,97', 1], ['0,07', 1], ['6,7', 0]] },

  'mat5_p4_s2': { juego: 'canon', titulo: 'Cañón de la torre',
    instr: 'Dispara al símbolo correcto (<, > o =) para comparar los precios de la torre.',
    rondas: [
      { q: '3,45  __  3,5', ops: ['<', '>', '='], ok: 0 },
      { q: '2,7  __  2,70', ops: ['<', '=', '>'], ok: 1 },
      { q: '0,9  __  0,89', ops: ['>', '<', '='], ok: 0 },
      { q: '4,08  __  4,8', ops: ['>', '=', '<'], ok: 2 },
      { q: '12,3  __  12,03', ops: ['<', '=', '>'], ok: 2 }
    ] },

  'mat5_p4_s3': { juego: 'pares', titulo: 'Gemelos de la galaxia',
    instr: 'Cada fracción decimal tiene un gemelo decimal. ¡Encuentra todas las parejas!',
    pares: [['3/10', '0,3'], ['7/100', '0,07'], ['25/100', '0,25'], ['5/10', '0,5'], ['9/100', '0,09'], ['125/100', '1,25']] },

  'mat5_p4_s4': { juego: 'atrapa', titulo: 'Atrapa el total',
    instr: 'Caen sumas y restas de decimales. Atrapa SOLO las que dan el resultado pedido.',
    rondas: [
      { q: 'Atrapa las cuentas que dan 7,50', buenas: ['3,25 + 4,25', '10,00 − 2,50', '5,10 + 2,40', '8,75 − 1,25'], malas: ['3,25 + 4,00', '10,00 − 3,50', '5,10 + 2,10', '8,75 − 1,00'] },
      { q: 'Atrapa las cuentas que dan 2,75', buenas: ['1,50 + 1,25', '4,00 − 1,25', '0,75 + 2,00', '3,50 − 0,75'], malas: ['1,50 + 1,50', '4,00 − 1,50', '0,75 + 2,25', '3,50 − 0,50'] }
    ] },

  'mat5_p4_s5': { juego: 'canon', titulo: 'Cañón de la plaza',
    instr: 'Dispara al resultado correcto de cada multiplicación del mercado.',
    rondas: [
      { q: '0,5 × 4 = ?', ops: ['0,2', '2', '20'], ok: 1 },
      { q: '1,25 × 2 = ?', ops: ['2,05', '3,25', '2,5'], ok: 2 },
      { q: '2,4 × 3 = ?', ops: ['6,12', '7,2', '72'], ok: 1 },
      { q: '0,25 × 4 = ?', ops: ['1', '0,1', '10'], ok: 0 },
      { q: '3,5 × 2 = ?', ops: ['6,10', '1,75', '7'], ok: 2 }
    ] },

  'mat5_p4_s6': { juego: 'atrapa', titulo: 'Atrapa el reparto',
    instr: 'Caen divisiones de decimales. Atrapa SOLO las que dan el cociente pedido.',
    rondas: [
      { q: 'Atrapa las divisiones que dan 1,5', buenas: ['3 ÷ 2', '4,5 ÷ 3', '6 ÷ 4', '7,5 ÷ 5'], malas: ['3 ÷ 3', '4,5 ÷ 5', '6 ÷ 3', '7,5 ÷ 3'] },
      { q: 'Atrapa las divisiones que dan 0,5', buenas: ['1 ÷ 2', '2,5 ÷ 5', '3 ÷ 6', '4 ÷ 8'], malas: ['1 ÷ 4', '2,5 ÷ 2', '3 ÷ 3', '4 ÷ 4'] },
      { q: 'Atrapa las divisiones que dan 2,4', buenas: ['4,8 ÷ 2', '7,2 ÷ 3', '9,6 ÷ 4', '12 ÷ 5'], malas: ['4,8 ÷ 3', '7,2 ÷ 2', '9,6 ÷ 3', '12 ÷ 4'] }
    ] },

  'mat5_p4_s7': { juego: 'canon', titulo: 'Cañón de proporciones',
    instr: 'Dispara a la respuesta que completa cada razón o proporción.',
    rondas: [
      { q: '2 : 3 = 4 : ?', ops: ['5', '6', '7'], ok: 1 },
      { q: '1 : 5 = 3 : ?', ops: ['10', '8', '15'], ok: 2 },
      { q: 'Si 1 dólar valiera 4.000 pesos, 2 dólares valen…', ops: ['6.000', '8.000', '4.000'], ok: 1 },
      { q: 'Si 1 euro valiera 5.000 pesos, 3 euros valen…', ops: ['15.000', '8.000', '5.003'], ok: 0 }
    ] },

  /* ================= TECNOLOGÍA 4° · PERÍODO 4 ================= */
  'tec4_p4_s1': { juego: 'clasifica', titulo: 'Fuente confiable o con cuidado',
    instr: 'Cada tarjeta cae: toca si esa información es confiable o si hay que revisarla con cuidado.',
    q: '¿Confío o reviso con cuidado?',
    cajas: ['✅ Información confiable', '⚠️ Revisar con cuidado'],
    items: [['Página de un museo oficial', 0], ['Mensaje de cadena sin autor', 1], ['Enciclopedia en línea con autor', 0], ['Anuncio que promete premios gratis', 1], ['Página de una universidad', 0], ['Rumor viral sin fuente', 1], ['Sitio de un ministerio', 0], ['Video «¡NO LO CREERÁS!»', 1]] },

  'tec4_p4_s2': { juego: 'pares', titulo: 'Memoria web',
    instr: 'Une cada término de la web con lo que significa.',
    pares: [['.edu', 'Instituciones educativas'], ['.gov', 'Gobierno'], ['.org', 'Organizaciones'], ['.com', 'Comercial (empresas)'], ['🔒 https', 'Conexión protegida'], ['URL', 'Dirección de una página']] },

  'tec4_p4_s3': { juego: 'atrapa', titulo: 'Atrapa el escudo',
    instr: 'Atrapa SOLO lo que fortalece tu escudo digital. Lo peligroso te quita vidas.',
    rondas: [
      { q: 'Atrapa las contraseñas SEGURAS', buenas: ['T0m@te#2026x', 'Mi$Gato_Vuela9!', 'R4n4Azul*77', 'L1bro$Nube_58'], malas: ['123456', 'juan2015', 'contraseña', 'qwerty'] },
      { q: 'Atrapa las BUENAS prácticas', buenas: ['Cerrar sesión al terminar', 'Pedir permiso a un adulto', 'Desconfiar de premios gratis', 'Cambiar la clave si la comparto'], malas: ['Compartir mi clave', 'Abrir enlaces desconocidos', 'Dar mi dirección a extraños', 'Usar la misma clave siempre'] }
    ] },

  'tec4_p4_s4': { juego: 'pares', titulo: 'Memoria de Word',
    instr: 'Une cada herramienta de Word con su función.',
    pares: [['B (Negrita)', 'Texto con trazo grueso'], ['I (Cursiva)', 'Texto inclinado'], ['Viñetas', 'Lista con puntos'], ['Numeración', 'Lista con números'], ['Tabla', 'Filas y columnas'], ['Celda', 'Cruce de fila y columna']] },

  'tec4_p4_s5': { juego: 'clasifica', titulo: '¿Letras o página?',
    instr: 'Cada tarjeta cae: toca si esa herramienta cambia las LETRAS o la PÁGINA.',
    q: '¿Qué cambia esta herramienta?',
    cajas: ['🔤 Cambia las LETRAS', '📄 Cambia la PÁGINA'],
    items: [['Fuente', 0], ['Márgenes', 1], ['Tamaño de letra', 0], ['Orientación horizontal', 1], ['Negrita', 0], ['Orientación vertical', 1], ['Color del texto', 0], ['Margen izquierdo', 1]] },

  'tec4_p4_s6': { juego: 'ordena', titulo: 'Ordena los pasos',
    instr: 'Pon los pasos en el orden correcto para armar tu presupuesto en Word.',
    rondas: [
      { q: 'Pasos para insertar una tabla en Word', orden: ['Clic en Insertar', 'Elegir Tabla', 'Escoger filas y columnas', 'Escribir los datos'] },
      { q: 'Pasos para armar un presupuesto', orden: ['Anotar los ingresos', 'Anotar los gastos', 'Sumar los totales', 'Comparar: ¿alcanza?'] }
    ] },

  'tec4_p4_s7': { juego: 'canon', titulo: 'Cañón de la bóveda',
    instr: 'Dispara a la decisión correcta para proteger tus datos personales.',
    rondas: [
      { q: 'Un desconocido te pide tu contraseña. ¿Qué haces?', ops: ['Se la doy', 'No la comparto y aviso a un adulto', 'La cambio por un premio'], ok: 1 },
      { q: 'Un juego pide tu dirección y teléfono. ¿Qué haces?', ops: ['Los escribo rápido', 'Pregunto a un adulto antes', 'Pongo los de un vecino'], ok: 1 },
      { q: 'Para una clave segura debo…', ops: ['Usar mi nombre', 'Usar 1234', 'Mezclar letras, números y símbolos'], ok: 2 },
      { q: 'Terminé en un computador compartido. ¿Qué hago?', ops: ['Cierro la sesión', 'Dejo la sesión abierta', 'Solo apago el monitor'], ok: 0 },
      { q: 'Algo en línea me incomoda. ¿Qué hago?', ops: ['Lo guardo en secreto', 'Se lo cuento a un adulto de confianza', 'Respondo molesto'], ok: 1 }
    ] },

  /* ================= TECNOLOGÍA 5° · PERÍODO 4 ================= */
  'tec5_p4_s1': { juego: 'atrapa', titulo: 'Atrapa la buena fuente',
    instr: 'Atrapa SOLO lo que corresponde a una buena búsqueda. Lo dudoso te quita vidas.',
    rondas: [
      { q: 'Atrapa las FUENTES confiables', buenas: ['Sitio de una universidad', 'Página de un ministerio', 'Enciclopedia con autor', 'Museo oficial'], malas: ['Cadena de WhatsApp', 'Rumor sin fuente', 'Premios gratis', 'Foto sin autor'] },
      { q: 'Atrapa las buenas prácticas de BÚSQUEDA', buenas: ['Usar palabras clave', 'Comparar varias páginas', 'Revisar quién escribe', 'Anotar la fuente'], malas: ['Creer el 1.er resultado', 'Copiar y pegar todo', 'Ignorar la fecha', 'Fiarme de los anuncios'] }
    ] },

  'tec5_p4_s2': { juego: 'ordena', titulo: 'Ruta del investigador',
    instr: 'Ordena los pasos de una buena investigación en internet.',
    rondas: [
      { q: 'Pasos para investigar', orden: ['Elegir el tema', 'Buscar con palabras clave', 'Comparar varias páginas', 'Tomar notas con mis palabras', 'Anotar la fuente'] },
      { q: 'De MENOS a MÁS confiable', orden: ['Rumor sin fuente', 'Blog personal', 'Medio de prensa', 'Entidad oficial o universidad'] }
    ] },

  'tec5_p4_s3': { juego: 'clasifica', titulo: 'Hecho u opinión',
    instr: 'Cada tarjeta cae: toca si es un HECHO (se puede comprobar) o una OPINIÓN (depende de cada persona).',
    q: '¿Hecho u opinión?',
    cajas: ['🔬 Hecho', '💭 Opinión'],
    items: [['El agua hierve a 100 °C al nivel del mar', 0], ['Este video es el mejor', 1], ['Bogotá es la capital de Colombia', 0], ['Ese juego es aburrido', 1], ['La Tierra gira alrededor del Sol', 0], ['El helado de fresa es el más rico', 1], ['Un año tiene 12 meses', 0], ['Los lunes son horribles', 1]] },

  'tec5_p4_s4': { juego: 'canon', titulo: 'Cañón antivirus',
    instr: 'Dispara a la respuesta correcta sobre virus, gusanos y el caso ILOVEYOU.',
    rondas: [
      { q: '¿Cómo se propagó el virus ILOVEYOU?', ops: ['Por un correo con archivo adjunto', 'Por un disquete mágico', 'Por la lluvia'], ok: 0 },
      { q: '¿En qué año ocurrió el caso ILOVEYOU?', ops: ['1990', '2000', '2010'], ok: 1 },
      { q: 'Recibes un adjunto de un desconocido. ¿Qué haces?', ops: ['Lo abro rápido', 'Lo reenvío', 'No lo abro y aviso a un adulto'], ok: 2 },
      { q: 'Programa que ayuda a proteger tu equipo', ops: ['Antivirus', 'Emoji', 'Salvapantallas'], ok: 0 },
      { q: 'Un gusano informático se caracteriza por…', ops: ['No hacer nada', 'Copiarse solo a otros equipos', 'Funcionar sin internet'], ok: 1 }
    ] },

  'tec5_p4_s5': { juego: 'pares', titulo: 'Memoria de pioneros',
    instr: 'Une a cada pionero (o invento) de internet con su aporte.',
    pares: [['ARPANET', 'Primera red (1969)'], ['Cerf y Kahn', 'Idioma común de internet (TCP/IP)'], ['Tim Berners-Lee', 'La Web (WWW)'], ['Ray Tomlinson', 'Primer correo con @'], ['Grace Hopper', 'Lenguajes de programación'], ['Jake Feinler', 'Directorio y nombres de dominio']] }
};
