# -*- coding: utf-8 -*-
from wlib5 import *
NUM = 1; OUTDIR = 'out51'
C = Clase(1); Q = C.Q
IMGS = ['t_titulo', 't_agenda1', 't_agenda2', 't_dragon', 't_arreglo', 't_tabla', 't_simetria', 't_cuadrados', 't_terminan', 't_nueve', 't_reloj', 't_dobles', 't_descomp5', 't_x10b', 't_multiplos', 't_factores', 't_criterios', 't_problema51', 't_problema52', 't_podio5', 't_cuaderno', 't_reto5_1', 't_meta5_1', 't_mapa5_1']
assert 7 * 8 == 56 and 9 * 7 == 63 and 125 * 8 == 1000 and 36 * 20 == 720 and 12 * 25 == 300 and 125 * 16 == 2000 and 15 * 12 == 180

def ejemplo(titulo, enun, sol):
    return ('<details class="mv-ej" style="background:#F3F8FF;border:2px solid #1E88E5;border-radius:12px;padding:9px 12px;margin:7px 0"><summary style="cursor:pointer;font-family:var(--font-ui);font-size:.86rem;color:#1B2B6B;list-style:none">🔎 %s — toca para ver la solución</summary>'
            '<p style="font-size:.9rem;margin:8px 0 4px;color:#1B2B6B"><strong>%s</strong></p><p style="font-size:.88rem;background:#E8F5E9;border-radius:8px;padding:7px 10px;color:#1B5E20">✅ %s</p></details>' % (titulo, enun, sol))

# ───────────────────────── SESIÓN 1 · 60 minutos ─────────────────────────
C.intro("🏟️ Semana 1 — Olimpiadas de las Tablas", "Descubrir y usar los patrones de la multiplicación (tabla pitagórica, cuadrados, terminaciones y reloj de multiplicar) para dominar las tablas, en dos sesiones: 1 hora + 2 horas.", 3)

C.info("🕐 Sesión 1 · Agenda de hoy (60 min)",
       tiempo(2) + im('t_agenda1', 'Línea de tiempo de la sesión 1 con 60 minutos', 520)
       + sesion_banner(1, 'Descubre los patrones', 60, [(3, 'Bienvenida y elegir tu avatar'), (8, 'Agenda, cuaderno e historia'), (29, 'Tabla pitagórica y patrones'), (4, 'Explorador'), (5, 'Copiar la teoría en el cuaderno'), (6, 'Quiz 1'), (5, 'Juego y cierre de la sesión')]),
       'Agenda', 1, 2)

C.info("🎨 Así marcamos tu cuaderno esta semana",
       tiempo(3) + im('t_cuaderno', 'Hoja de cuaderno con el título de la semana', 460)
       + caja('✏️ TU MARCADO DEBE INCLUIR:', ['① Título en rojo: <strong>SEMANA 1 — TABLAS Y PATRONES MULTIPLICATIVOS</strong>', '② Área y período: <strong>ARITMÉTICA — 5° PERÍODO 1</strong>', '③ Tu nombre completo, grado y grupo', '④ Un dibujo corto: ¡un trofeo, una medalla o un rayo ninja!', '⑤ Deja una hoja para la TEORÍA (sesión 1 y 2) y otra para el TALLER'], '#FFF1EE')
       + guia(SAK, 'Sakura, tu guía ninja', '¡Hola! Soy <strong>Sakura</strong>. Esta semana tendrás <strong>3 horas</strong> de clase: <strong>1 hora</strong> hoy y <strong>2 horas</strong> en la otra sesión. ¡Tu cuaderno será tu mapa del tesoro!'),
       'Cuaderno', 1, 3)

C.info("🏟️ El Maestro del Estadio y las Olimpiadas",
       tiempo(3) + im('t_dragon', 'El Maestro del Estadio reta a Sakura y Antarez', 480)
       + guia(KAG2, 'Antarez listo para competir', '¡Soy <strong>Antarez</strong>! El <strong>Maestro del Estadio</strong> organiza las <strong>Olimpiadas de las Tablas</strong>: para ganar necesitamos <strong>patrones</strong>, no solo memoria.', True)
       + mc('Esta semana descubrirás <strong>por qué</strong> las tablas de multiplicar funcionan y cómo usar sus <strong>patrones</strong> para calcular rápido y sin errores.', sub('🎮 Cada patrón es un poder: ¡colecciónalos todos!'))
       + reto(ESTR, 'Mini-reto de Antarez', '¿Cuánto es 6 × 7?', '<strong>42</strong>. Y 7 × 6 también es 42: ¡ya hay un patrón escondido!'),
       'La historia', 1, 3)

C.info("✖️ Multiplicar: grupos iguales y arreglos",
       tiempo(5) + im('t_arreglo', 'Arreglo de 4 filas de 6 galletas: 4 por 6 igual a 24', 460)
       + tag('✖️ MULTIPLICAR')
       + mc('Multiplicar es <strong>sumar grupos iguales</strong>: 4 × 6 = 6 + 6 + 6 + 6 = <strong>24</strong>. Los números que se multiplican se llaman <strong>factores</strong> y el resultado es el <strong>producto</strong>.')
       + mc('Un <strong>arreglo</strong> acomoda los objetos en <strong>filas y columnas</strong>. Si hay 4 filas de 6 galletas, hay 4 × 6 = 24 galletas.', sub('💡 El arreglo también te sirve para ver propiedades y áreas.'))
       + reto(GEMA, 'Mini-reto de Sakura', 'Un estante tiene 3 filas con 8 libros cada una. ¿Cuántos libros hay?', '<strong>24 libros</strong>: 3 × 8 = 8 + 8 + 8.'),
       'Multiplicar', 1, 5)

C.info("🔲 La tabla pitagórica",
       tiempo(5) + im('t_tabla', 'Tabla pitagórica de 10 por 10 con la diagonal de cuadrados', 520)
       + tag('🔲 CÓMO SE LEE')
       + mc('La <strong>tabla pitagórica</strong> reúne todas las tablas de multiplicar del 1 al 10. Para encontrar un producto, <strong>cruza una fila con una columna</strong>: la fila 7 y la columna 8 se cruzan en <strong>56</strong>.')
       + caja('🧭 Pasos para leerla:', ['① Busca el primer factor en la <strong>fila</strong> (izquierda).', '② Busca el segundo factor en la <strong>columna</strong> (arriba).', '③ El número donde se cruzan es el <strong>producto</strong>.'], '#EAF4FF')
       + reto(RAYO, 'Mini-reto de Antarez', '¿Qué número está en la fila 6 y la columna 9?', '<strong>54</strong>: 6 × 9 = 54.'),
       'Tabla pitagórica', 1, 5)

C.info("↔️ Simetría de la tabla: la propiedad conmutativa",
       tiempo(4) + im('t_simetria', 'La tabla pitagórica es simétrica respecto de la diagonal', 500)
       + tag('↔️ SIMETRÍA')
       + mc('Si doblas la tabla por la <strong>diagonal</strong>, los números coinciden: <strong>3 × 7 = 7 × 3 = 21</strong>. Esto se llama <strong>propiedad conmutativa</strong>: el orden de los factores no cambia el producto.')
       + mc('¡Gran ahorro! Solo necesitas <strong>aprender la mitad de la tabla</strong>: si sabes 6 × 8 = 48, también sabes 8 × 6 = 48.')
       + reto(CORA, 'Mini-reto de Sakura', 'Si 9 × 4 = 36, ¿cuánto es 4 × 9?', '<strong>36</strong>: el orden no cambia el producto.'),
       'Simetría', 1, 4)

C.info("🟨 La diagonal de los números cuadrados",
       tiempo(4) + im('t_cuadrados', 'Cuadrados perfectos del 1 al 36', 500)
       + tag('🟨 CUADRADOS PERFECTOS')
       + mc('En la diagonal de la tabla están los productos de un número por sí mismo: <strong>1, 4, 9, 16, 25, 36, 49, 64, 81 y 100</strong>. Se llaman <strong>números cuadrados</strong> porque forman un <strong>cuadrado</strong> de puntos.')
       + mc('Ejemplo: <strong>5 × 5 = 25</strong> forma un cuadrado de 5 filas y 5 columnas.', sub('📚 Más adelante lo escribiremos como 5² (potenciación).'))
       + reto(CUBO, 'Mini-reto de Antarez', '¿Cuál es el cuadrado perfecto que sigue después de 49?', '<strong>64</strong>, porque 8 × 8 = 64.'),
       'Cuadrados', 1, 4)

C.info("🔢 Patrones de terminación: ×2, ×5 y ×10",
       tiempo(4) + im('t_terminan', 'Terminaciones de las tablas del 2, 5 y 10', 500)
       + tag('🔢 ÚLTIMO DÍGITO')
       + caja('🧩 Mira cómo terminan los productos:', ['✖️ <strong>Tabla del 2:</strong> siempre terminan en 0, 2, 4, 6 u 8 (números <strong>pares</strong>).', '✖️ <strong>Tabla del 5:</strong> terminan en <strong>0 o 5</strong>.', '✖️ <strong>Tabla del 10:</strong> terminan en <strong>0</strong>.'], '#FFF8E1')
       + mc('Si un producto de la tabla del 5 termina en 3, ¡hay un <strong>error</strong>! Los patrones sirven para <strong>revisar</strong> tus respuestas.')
       + reto(GEMA, 'Mini-reto de Sakura', '¿Puede 5 × 7 terminar en 4? ¿Cuánto es?', '<strong>No</strong>: 5 × 7 = 35 termina en 5.'),
       'Terminaciones', 1, 4)

C.info("9️⃣ El truco del 9 y del 11",
       tiempo(4) + im('t_nueve', 'Los dígitos de los productos del 9 suman 9', 500)
       + tag('9️⃣ TABLA DEL 9')
       + mc('En la <strong>tabla del 9</strong>, los dígitos de cada producto <strong>suman 9</strong>: 9 × 7 = 63 → 6 + 3 = 9. Además, las decenas aumentan de 1 en 1 y las unidades disminuyen de 1 en 1: 09, 18, 27, 36, 45, 54, 63, 72, 81, 90.')
       + tag('1️⃣1️⃣ TABLA DEL 11', 'gd')
       + mc('Hasta 9, el <strong>11 repite el dígito</strong>: 11 × 3 = 33; 11 × 7 = 77; 11 × 9 = 99.')
       + reto(RAYO, 'Mini-reto de Antarez', '¿Cuánto es 9 × 8? Comprueba con la suma de dígitos.', '<strong>72</strong>: 7 + 2 = 9 ✔.'),
       'Trucos del 9 y 11', 1, 4)

C.info("🕰️ El reloj de multiplicar",
       tiempo(3) + im('t_reloj', 'Reloj de multiplicar de las tablas del 2 y del 3', 520)
       + tag('🕰️ PATRONES GEOMÉTRICOS')
       + mc('Dibuja un círculo con los dígitos <strong>0 al 9</strong>. Para la tabla del 2, une cada número con el <strong>último dígito</strong> de su producto: 1→2, 2→4, 3→6, 4→8, 5→0… Se forma una <strong>estrella</strong>. Cada tabla dibuja su propio patrón.')
       + mc('Las tablas del 2 y 8, del 3 y 7, del 4 y 6 forman figuras <strong>simétricas</strong>. ¡Los patrones también se ven!', sub('🎨 En tu taller dibujarás el reloj de la tabla del 4.'))
       + reto(CUBO, 'Mini-reto de Sakura', 'En el reloj del 3, ¿a qué número se une el 4?', '<strong>2</strong>, porque 3 × 4 = 12 y el último dígito es 2.'),
       'Reloj de multiplicar', 1, 3)

EXPL = C.fixed('interactive', "🧭 Explorador: El Mapa de los Patrones", 'Explorador', 1, 4)

C.info("📒 Copia en tu cuaderno: teoría de la sesión 1",
       tiempo(5, 'escribe y revisa') + cuaderno_bloque('TEORÍA · SESIÓN 1', [
           '<strong style="color:#C62828">Multiplicar:</strong> sumar grupos iguales. 4 × 6 = 6 + 6 + 6 + 6 = 24.',
           '<strong style="color:#C62828">Factores y producto:</strong> los números que se multiplican son factores; el resultado es el producto.',
           '<strong style="color:#C62828">Tabla pitagórica:</strong> se cruza una fila con una columna. 7 × 8 = 56.',
           '<strong style="color:#C62828">Conmutativa:</strong> a × b = b × a (la tabla es simétrica por la diagonal).',
           '<strong style="color:#C62828">Cuadrados:</strong> 1, 4, 9, 16, 25, 36, 49, 64, 81, 100.',
           '<strong style="color:#C62828">Terminaciones:</strong> ×2 pares; ×5 termina en 0 o 5; ×10 termina en 0.',
           '<strong style="color:#C62828">Truco del 9:</strong> los dígitos del producto suman 9 (9 × 7 = 63 → 6 + 3).'])
       + mc('Cuando termines, abre el <strong>📒 Cuaderno de Teoría</strong> (botón flotante) y compara con lo que escribiste.', sub('Tienes 5 minutos. ¡Letra clara y ordenada!'))
       + guia(SAK2, 'Sakura animando', '¡Copiar y entender es la mejor forma de aprender! 💪'),
       'Copiar teoría', 1, 5)

Q1 = [
    Q('q1_1', '🔲 Tabla.', '¿Cuánto es 6 × 7?', '42', ['49', '36', '48'], '6 × 7 = 42.', 'Repite 7 seis veces.'),
    Q('q1_2', '↔️ Conmutativa.', 'Si 6 × 7 = 42, ¿cuánto es 7 × 6?', '42', ['13', '36', '49'], 'La multiplicación es conmutativa.', 'El orden no cambia el producto.'),
    Q('q1_3', '🟨 Cuadrados.', '¿Cuánto es 8 × 8?', '64', ['56', '72', '16'], '8 × 8 = 64, un cuadrado perfecto.', 'Es el cuadrado de 8.'),
    Q('q1_4', '🟨 Cuadrados.', '¿Cuál NO es un número cuadrado perfecto?', '72', ['49', '64', '81'], '72 no es un número por sí mismo (8 × 9).', 'Busca el que no está en la diagonal.'),
    Q('q1_5', '🔢 Terminaciones.', 'Los productos de la tabla del 5 terminan en…', '0 o 5', ['solo 5', '2, 4, 6, 8', 'cualquier dígito'], 'La tabla del 5 siempre termina en 0 o 5.', 'Mira 5, 10, 15, 20…'),
    Q('q1_6', '🔢 Terminaciones.', '¿Cuál número NO está en la tabla del 5?', '52', ['35', '40', '45'], '52 no termina en 0 ni en 5.', 'Mira el último dígito.'),
    Q('q1_7', '9️⃣ Truco del 9.', 'En 9 × 7 = 63, ¿cuánto suman los dígitos del producto?', '9', ['7', '10', '6'], '6 + 3 = 9.', 'Suma 6 y 3.'),
    Q('q1_8', '9️⃣ Truco del 9.', '¿Cuánto es 9 × 8?', '72', ['81', '64', '63'], '9 × 8 = 72 y 7 + 2 = 9.', 'Usa el truco de la suma de dígitos.'),
    Q('q1_9', '✖️ Suma repetida.', '¿Cuál suma repetida representa 4 × 6?', '6 + 6 + 6 + 6', ['4 + 6', '4 + 4 + 4', '6 + 6 + 6'], '4 grupos de 6.', 'Hay cuatro grupos de seis.'),
    Q('q1_10', '🧱 Arreglos.', 'Un arreglo tiene 3 filas de 8 objetos. ¿Cuántos objetos hay?', '24', ['11', '32', '21'], '3 × 8 = 24.', 'Multiplica filas por columnas.'),
    Q('q1_11', '🔲 Tabla.', 'En la tabla pitagórica, ¿qué número está en la fila 7 y la columna 8?', '56', ['54', '63', '48'], '7 × 8 = 56.', 'Cruza fila y columna.'),
    Q('q1_12', '1️⃣1️⃣ Tabla del 11.', '¿Cuánto es 11 × 7?', '77', ['18', '70', '707'], 'El 11 repite el dígito: 77.', 'Repite el 7.'),
]
C.quiz('quiz1', "📝 Quiz 1 — Tabla, Simetría y Patrones", 'Quiz 1', Q1, 1, 6)

C.fixed('drag', "🧮 Actividad: ¿Está en la tabla del 5?", 'Clasifica', 1, 3)

C.info("🛑 Fin de la sesión 1: balance y tarea",
       tiempo(2) + mc('¡Terminaste la <strong>Sesión 1</strong>! Descubriste la tabla pitagórica, la simetría, los cuadrados, las terminaciones, el truco del 9 y el reloj de multiplicar.', sub('🏅 Tu avance se guarda automáticamente. Cierra con tranquilidad.'))
       + caja('📋 Antes de la próxima sesión:', ['① Repasa tu cuaderno de teoría (7 conceptos).', '② Escribe la tabla del 7 y la del 8 con sus patrones.', '③ Dibuja el reloj de multiplicar de la tabla del 4.', '④ Trae tus dudas: ¡las resolvemos al inicio!'], '#EAF4FF')
       + guia(KAG, 'Antarez celebrando', '¡Gran trabajo! En la <strong>Sesión 2</strong> (2 horas) aprenderás <strong>estrategias</strong>, <strong>múltiplos</strong>, <strong>factores</strong> y resolverás el <strong>taller</strong>. 🚀'),
       'Cierre sesión 1', 1, 2)

# ───────────────────────── SESIÓN 2 · 120 minutos ─────────────────────────
C.info("🕑 Sesión 2 · Agenda de hoy (120 min)",
       tiempo(2) + im('t_agenda2', 'Línea de tiempo de la sesión 2 con 120 minutos', 520)
       + sesion_banner(2, 'Domina las tablas', 120, [(7, 'Repaso de la sesión 1'), (33, 'Estrategias, múltiplos, factores y divisibilidad'), (8, 'Copiar la teoría en el cuaderno'), (12, 'Juegos: completar, conectar, sopa y ruleta'), (9, 'Quiz 2'), (30, 'Taller guiado en el cuaderno'), (21, 'Repaso, casa y evaluación final')]),
       'Agenda', 2, 2)

C.info("🔁 Repaso exprés de la sesión 1",
       tiempo(5) + im('t_podio5', 'Podio de la olimpiada de las tablas', 460)
       + mc('Antes de seguir, revisa con tu compañero. Responde sin mirar el cuaderno y luego compara.')
       + reto(ESTR, 'Reto 1', '¿Cómo se llama el resultado de una multiplicación y cómo los números que se multiplican?', 'Producto y factores.')
       + reto(GEMA, 'Reto 2', 'Si 8 × 6 = 48, ¿cuánto es 6 × 8 y qué propiedad usaste?', '<strong>48</strong>, propiedad conmutativa.')
       + reto(RAYO, 'Reto 3', 'Nombra tres cuadrados perfectos y la terminación de la tabla del 5.', 'Por ejemplo 9, 16 y 25; la tabla del 5 termina en 0 o 5.'),
       'Repaso', 2, 5)

C.info("🧠 Estrategia 1: dobles y mitades",
       tiempo(5) + im('t_dobles', 'Dobles y mitades para multiplicar', 480)
       + tag('🧠 DOBLES Y MITADES')
       + mc('Si no recuerdas una tabla, usa <strong>otra que sí sepas</strong>: la tabla del 4 es el <strong>doble del doble</strong> (4 × 7 = 2 × 14 = 28) y la del 6 es el doble de la del 3 (6 × 8 = 2 × 24 = 48).')
       + mc('La tabla del <strong>5</strong> es la <strong>mitad de la del 10</strong>: 12 × 5 = 120 ÷ 2 = <strong>60</strong>.')
       + reto(CUBO, 'Mini-reto de Antarez', '¿Cuánto es 14 × 5 usando la mitad de 14 × 10?', '<strong>70</strong>: 140 ÷ 2.'),
       'Dobles y mitades', 2, 5)

C.info("🧱 Estrategia 2: descomponer un factor",
       tiempo(6) + im('t_descomp5', 'Descomponer 7 en 5 más 2 para calcular 7 por 8', 480)
       + tag('🧱 DESCOMPONER')
       + mc('Separa un factor en dos partes fáciles: <strong>7 × 8 = (5 + 2) × 8 = 5 × 8 + 2 × 8 = 40 + 16 = 56</strong>.')
       + mc('También sirve con 9: <strong>9 × 6 = (10 − 1) × 6 = 60 − 6 = 54</strong>.', sub('📚 Esto se llama propiedad distributiva (la verás en la semana 2).'))
       + reto(RAYO, 'Mini-reto de Sakura', '¿Cuánto es 6 × 7 si lo piensas como 5 × 7 + 1 × 7?', '<strong>42</strong>: 35 + 7.'),
       'Descomponer', 2, 6)

C.info("🔟 Multiplicar por 10, 100 y 1.000",
       tiempo(5) + im('t_x10b', 'Multiplicar 36 por 10, 100 y 1.000', 480)
       + tag('🔟 AGREGA CEROS')
       + mc('Al multiplicar por <strong>10, 100 o 1.000</strong> se agregan <strong>1, 2 o 3 ceros</strong>: 36 × 10 = 360; 36 × 100 = 3.600; 36 × 1.000 = 36.000.')
       + mc('Con decenas exactas: <strong>36 × 20 = 36 × 2 × 10 = 72 × 10 = 720</strong>.')
       + reto(GEMA, 'Mini-reto de Antarez', '¿Cuánto es 45 × 100 y 45 × 30?', '<strong>4.500</strong> y <strong>1.350</strong> (45 × 3 = 135 y un cero).'),
       'Por 10, 100, 1.000', 2, 5)

C.info("🔁 Múltiplos: la fila de cada número",
       tiempo(6) + im('t_multiplos', 'Múltiplos de 6 en la recta numérica', 500)
       + tag('🔁 MÚLTIPLOS')
       + mc('Los <strong>múltiplos</strong> de un número son los productos de ese número por 1, 2, 3, 4… Los múltiplos de 6 son <strong>6, 12, 18, 24, 30, 36, 42…</strong> (saltos de 6).')
       + mc('Cada fila de la tabla pitagórica es la lista de múltiplos de un número. Un número tiene <strong>infinitos múltiplos</strong>.')
       + reto(CORA, 'Mini-reto de Sakura', '¿Cuáles son los múltiplos de 7 menores que 50?', '<strong>7, 14, 21, 28, 35, 42 y 49</strong>.'),
       'Múltiplos', 2, 6)

C.info("👪 Factores y parejas de factores",
       tiempo(6) + im('t_factores', 'Parejas de factores de 24', 480)
       + tag('👪 FACTORES')
       + mc('Los <strong>factores</strong> de un número son los que se multiplican para obtenerlo. Las parejas de 24 son 1 × 24, 2 × 12, 3 × 8 y 4 × 6: sus factores son <strong>1, 2, 3, 4, 6, 8, 12 y 24</strong>.')
       + mc('Cada factor <strong>divide exacto</strong> al número: 24 ÷ 6 = 4. Los <strong>múltiplos</strong> crecen y los <strong>factores</strong> son finitos.')
       + reto(RAYO, 'Mini-reto de Antarez', '¿Cuáles son los factores de 12?', '<strong>1, 2, 3, 4, 6 y 12</strong> (seis factores).'),
       'Factores', 2, 6)

C.info("✅ Criterios de divisibilidad",
       tiempo(5) + im('t_criterios', 'Criterios de divisibilidad por 2, 5, 10, 3 y 9', 500)
       + tag('✅ SIN DIVIDIR')
       + caja('🧪 Reglas rápidas:', ['<strong>÷ 2:</strong> termina en 0, 2, 4, 6 u 8.', '<strong>÷ 5:</strong> termina en 0 o 5.', '<strong>÷ 10:</strong> termina en 0.', '<strong>÷ 3:</strong> la suma de sus dígitos es múltiplo de 3 (144 → 1 + 4 + 4 = 9).', '<strong>÷ 9:</strong> la suma de sus dígitos es múltiplo de 9 (729 → 18).'], '#EAF4FF')
       + reto(CUBO, 'Mini-reto de Sakura', '¿El número 135 es divisible por 5, por 3 y por 9?', '<strong>Sí a los tres</strong>: termina en 5 y 1 + 3 + 5 = 9.'),
       'Divisibilidad', 2, 5)

C.info("📒 Copia en tu cuaderno: teoría de la sesión 2",
       tiempo(8, 'escribe y revisa') + cuaderno_bloque('TEORÍA · SESIÓN 2', [
           '<strong style="color:#C62828">Dobles y mitades:</strong> ×4 = doble del doble; ×5 = mitad de ×10. 12 × 5 = 60.',
           '<strong style="color:#C62828">Descomponer:</strong> 7 × 8 = 5 × 8 + 2 × 8 = 40 + 16 = 56.',
           '<strong style="color:#C62828">Por 10, 100, 1.000:</strong> agrega 1, 2 o 3 ceros. 36 × 100 = 3.600.',
           '<strong style="color:#C62828">Múltiplos:</strong> productos de un número por 1, 2, 3… (6, 12, 18, 24…).',
           '<strong style="color:#C62828">Factores:</strong> números que dividen exacto. Factores de 24: 1, 2, 3, 4, 6, 8, 12, 24.',
           '<strong style="color:#C62828">Divisibilidad:</strong> ÷2 pares; ÷5 termina en 0 o 5; ÷10 termina en 0; ÷3 y ÷9 por suma de dígitos.'])
       + mc('Revisa con el <strong>📒 Cuaderno de Teoría</strong> y completa lo que te falte.', sub('Tienes 8 minutos. Escribe con letra clara.')),
       'Copiar teoría', 2, 8)

C.fixed('fill', "✏️ Completa las Cuentas de las Olimpiadas", 'Completa', 2, 3)
C.fixed('match', "🔗 Conecta: Idea ↔ Ejemplo", 'Conecta', 2, 3)

Q2 = [
    Q('q2_1', '🧱 Descomponer.', '¿Cuál descomposición sirve para calcular 7 × 8?', '5 × 8 + 2 × 8', ['5 × 8 + 2', '7 × 5 + 8', '7 + 8 × 2'], '(5 + 2) × 8 = 40 + 16 = 56.', 'Separa el 7 en 5 + 2.'),
    Q('q2_2', '🧠 Dobles.', '¿Cuánto es 6 × 8 si 3 × 8 = 24?', '48', ['32', '30', '54'], 'El doble de 24 es 48.', '6 es el doble de 3.'),
    Q('q2_3', '🧠 Mitades.', '¿Cuánto es 12 × 5 usando la mitad de 12 × 10?', '60', ['50', '70', '120'], '120 ÷ 2 = 60.', '12 × 10 = 120.'),
    Q('q2_4', '🔟 Por 10.', '¿Cuánto es 35 × 10?', '350', ['3.500', '45', '305'], 'Agregas un cero.', 'Un cero a la derecha.'),
    Q('q2_5', '🔟 Por 100.', '¿Cuánto es 35 × 100?', '3.500', ['350', '35.000', '135'], 'Agregas dos ceros.', 'Dos ceros a la derecha.'),
    Q('q2_6', '🔟 Por 1.000.', '¿Cuánto es 35 × 1.000?', '35.000', ['3.500', '350.000', '1.035'], 'Agregas tres ceros.', 'Tres ceros a la derecha.'),
    Q('q2_7', '🔟 Decenas.', '¿Cuánto es 40 × 30?', '1.200', ['120', '12.000', '70'], '4 × 3 = 12 y dos ceros.', 'Multiplica 4 × 3 y agrega los ceros.'),
    Q('q2_8', '🔁 Múltiplos.', '¿Cuál NO es múltiplo de 6?', '45', ['24', '36', '54'], '45 no está en la tabla del 6.', 'Busca el que no sale de 6 × n.'),
    Q('q2_9', '👪 Factores.', '¿Cuál NO es factor de 24?', '9', ['3', '6', '8'], '24 ÷ 9 no es exacto.', 'Prueba dividir 24 entre cada uno.'),
    Q('q2_10', '👪 Factores.', '¿Cuántos factores tiene el 12?', '6', ['4', '5', '8'], '1, 2, 3, 4, 6 y 12.', 'Haz las parejas de factores.'),
    Q('q2_11', '✅ Divisibilidad.', '¿Cuál número es divisible por 9?', '729', ['722', '726', '731'], '7 + 2 + 9 = 18, múltiplo de 9.', 'Suma los dígitos.'),
    Q('q2_12', '✅ Divisibilidad.', '¿Cuál número es divisible por 2 y por 5?', '130', ['135', '128', '125'], 'Termina en 0.', 'Debe terminar en 0.'),
    Q('q2_13', '🔁 Múltiplos.', '¿Cuál es el primer múltiplo de 7 mayor que 50?', '56', ['49', '54', '63'], '7 × 8 = 56.', 'Sigue contando de 7 en 7.'),
    Q('q2_14', '🧱 Descomponer.', '¿Cuánto es 15 × 12 con 15 × 10 + 15 × 2?', '180', ['150', '170', '30'], '150 + 30 = 180.', 'Suma ambos productos.'),
    Q('q2_15', '🧠 Cálculo.', '¿Cuánto es 25 × 8?', '200', ['150', '250', '180'], '25 × 4 = 100 y el doble es 200.', 'Piensa en monedas de 25.'),
    Q('q2_16', '❓ Factor que falta.', '___ × 9 = 72', '8', ['7', '9', '6'], '8 × 9 = 72.', 'Divide 72 entre 9.'),
]
C.quiz('quiz2', "📝 Quiz 2 — Estrategias, Múltiplos y Factores", 'Quiz 2', Q2, 2, 9)

def taller(n, imagen, intro_txt, ejs, haz):
    body = tiempo(10, 'taller en el cuaderno') + tag('🏋️ TALLER %d' % n) + im(imagen[0], imagen[1], 420) + mc(intro_txt)
    body += ''.join(ejemplo('Ejemplo %d' % (i + 1), e, s) for i, (e, s) in enumerate(ejs))
    return body + cuaderno_bloque('AHORA TÚ · TALLER %d' % n, haz, '#EEF8EE')
C.info("🏋️ Taller guiado 1: tablas y patrones",
       taller(1, ('t_tabla', 'Tabla pitagórica'), 'Resuelve los ejemplos mirando la solución solo después de intentar. Luego copia y resuelve la lista «Ahora tú» en tu cuaderno.',
              [('¿Cuál es el producto de la fila 8 y la columna 9?', '8 × 9 = 72 (7 + 2 = 9 ✔)'), ('Escribe los cuadrados perfectos hasta 100.', '1, 4, 9, 16, 25, 36, 49, 64, 81, 100'), ('¿Qué terminaciones tiene la tabla del 5?', '0 y 5, alternadas: 5, 10, 15, 20…')],
              ['1) Completa en tu cuaderno la fila del 7 y la del 8 de la tabla pitagórica (del 1 al 10).', '2) Escribe 5 cuadrados perfectos y explica por qué se llaman así.', '3) Escribe la tabla del 9 y marca que la suma de dígitos es 9.', '4) Dibuja el reloj de multiplicar de la tabla del 4 (círculo con 0 al 9).', '5) Marca con rojo los productos de la tabla del 5 en una lista del 1 al 60.']),
       'Taller 1', 2, 10)
C.info("🏋️ Taller guiado 2: estrategias, múltiplos y factores",
       taller(2, ('t_descomp5', 'Descomponer'), 'Usa las estrategias de la sesión: dobles y mitades, descomponer y los múltiplos y factores.',
              [('Calcula 6 × 8 con dobles.', '3 × 8 = 24 y 24 × 2 = 48'), ('Calcula 9 × 7 descomponiendo.', '(10 − 1) × 7 = 70 − 7 = 63'), ('Halla los factores de 36.', '1, 2, 3, 4, 6, 9, 12, 18, 36 (nueve factores)')],
              ['1) Calcula con dobles o mitades: a) 6 × 8  b) 14 × 5  c) 4 × 9.', '2) Descompón y calcula: a) 7 × 8  b) 9 × 6  c) 8 × 7.', '3) Calcula: a) 36 × 10  b) 36 × 100  c) 36 × 1.000  d) 36 × 20.', '4) Escribe los múltiplos de 7 hasta 70 y los factores de 36.', '5) Di si 135, 144, 270 y 729 son divisibles por 2, 3, 5, 9 y 10.']),
       'Taller 2', 2, 10)
C.info("🏋️ Taller guiado 3: problemas de la olimpiada",
       taller(3, ('t_problema51', 'Problema de los equipos'), 'Lee con calma: identifica los datos, escoge la operación y escribe la respuesta con unidades.',
              [('8 equipos de 7 atletas cada uno. ¿Cuántos atletas hay?', '8 × 7 = 56 atletas'), ('Cada equipo recibe 6 medallas. ¿Cuántas medallas se entregan?', '8 × 6 = 48 medallas'), ('Una fila del podio tiene 9 medallas y hay 6 filas. ¿Cuántas medallas hay?', '6 × 9 = 54 medallas (5 + 4 = 9 ✔)')],
              ['1) 12 bandejas con 25 galletas cada una. ¿Cuántas galletas hay en total?', '2) Un tablero tiene 7 filas y 8 columnas. ¿Cuántas casillas tiene?', '3) 24 estudiantes se organizan en filas de 4. ¿Cuántas filas se forman?', '4) Inventa y resuelve un problema de olimpiada con 9 × 8.', '5) Explica en una frase cómo comprobaste uno de tus resultados con patrones.']),
       'Taller 3', 2, 10)

C.fixed('wordsearch', "🔍 Sopa de Letras de las Olimpiadas", 'Sopa de letras', 2, 3)
C.fixed('slot', "🎰 Máquina Ninja — Ruleta de Retos", 'Ruleta', 2, 3)
C.fixed('repaso', "🗺️ Mapa Mental — Tablas y Patrones", 'Mapa mental', 2, 2)
C.fixed('repaso2', "📊 Tabla Comparativa — Cómo Usar las Tablas", 'Tabla comparativa', 2, 2)

C.info("🏡 Para reforzar en casa",
       tiempo(2) + im('t_mapa5_1', 'Ruta de cinco misiones por las olimpiadas', 440)
       + mc('Con ayuda de un adulto, repasa la tabla pitagórica, tus trucos y tus patrones.', sub('Cada día 10 minutos valen más que una hora antes del examen.'))
       + caja('📋 Tu misión en casa:', ['① Escribe de memoria las tablas del 6, 7, 8 y 9.', '② Busca 3 números que sean divisibles por 2, 3 y 5 a la vez.', '③ Escribe los factores de 18 y los múltiplos de 8 hasta 80.', '④ Inventa un problema con un arreglo de filas y columnas.'], '#EAF4FF')
       + guia(SAK2, 'Sakura animando', '¡Practicar un poquito cada día te hace campeón de las Olimpiadas! 💪'),
       'Refuerzo en casa', 2, 2)

Q3 = [
    Q('qf_1', '🏟️ Problema.', '8 equipos de 7 atletas cada uno. ¿Cuántos atletas hay?', '56', ['54', '15', '63'], '8 × 7 = 56.', 'Multiplica equipos por atletas.'),
    Q('qf_2', '🏟️ Problema.', '6 filas de 9 medallas. ¿Cuántas medallas hay?', '54', ['45', '63', '15'], '6 × 9 = 54.', 'Usa el truco del 9.'),
    Q('qf_3', '🧠 Estrategia.', '¿Cuánto es 125 × 8?', '1.000', ['800', '1.200', '900'], '125 × 8 = 1.000.', '125 es la mitad de 250: ocho veces 125.'),
    Q('qf_4', '9️⃣ Patrón.', '¿Qué tabla produce 18, 27, 36 y 45?', 'La del 9', ['La del 6', 'La del 7', 'La del 8'], 'Son múltiplos de 9 y sus dígitos suman 9.', 'Suma los dígitos.'),
    Q('qf_5', '🏟️ Problema.', '24 estudiantes se organizan en filas de 4. ¿Cuántas filas hay?', '6', ['8', '20', '28'], '24 ÷ 4 = 6 porque 6 × 4 = 24.', '¿Cuántas veces cabe el 4 en 24?'),
    Q('qf_6', '↔️ Conmutativa.', 'Si 9 × 6 = 54, ¿cuánto es 6 × 9?', '54', ['45', '15', '63'], 'La multiplicación es conmutativa.', 'Cambia el orden.'),
    Q('qf_7', '🟨 Cuadrados.', '¿Cuál es el cuadrado de 9?', '81', ['72', '18', '99'], '9 × 9 = 81.', 'Multiplica 9 por sí mismo.'),
    Q('qf_8', '🔁 Múltiplos.', '¿Cuántos múltiplos de 8 hay menores que 50?', '6', ['5', '7', '8'], '8, 16, 24, 32, 40 y 48.', 'Cuenta los saltos de 8.'),
    Q('qf_9', '🔢 Múltiplos de 5.', '¿Cuál es el mayor múltiplo de 5 menor que 100?', '95', ['99', '90', '100'], '5 × 19 = 95.', 'Debe terminar en 0 o 5.'),
    Q('qf_10', '🔟 Decenas.', '¿Cuánto es 50 × 60?', '3.000', ['300', '30.000', '110'], '5 × 6 = 30 y dos ceros.', 'Cuenta los ceros.'),
    Q('qf_11', '✅ Divisibilidad.', '¿Cuál número es divisible por 3?', '123', ['124', '125', '131'], '1 + 2 + 3 = 6, múltiplo de 3.', 'Suma los dígitos.'),
    Q('qf_12', '👪 Factores.', '¿Cuál NO es factor de 18?', '4', ['2', '6', '9'], '18 ÷ 4 no es exacto.', 'Prueba dividir 18.'),
    Q('qf_13', '🧱 Arreglos.', 'Un tablero tiene 7 filas y 8 columnas. ¿Cuántas casillas tiene?', '56', ['15', '48', '63'], '7 × 8 = 56.', 'Filas por columnas.'),
    Q('qf_14', '🕰️ Reloj.', 'En el reloj de multiplicar del 7, ¿a qué dígito llega el 8? (7 × 8)', '6', ['5', '7', '8'], '7 × 8 = 56 y el último dígito es 6.', 'Mira la terminación.'),
    Q('qf_15', '🔟 Decenas.', '¿Cuánto es 15 × 20?', '300', ['30', '350', '3.000'], '15 × 2 = 30 y un cero.', 'Multiplica por 2 y agrega un cero.'),
    Q('qf_16', '🔟 Por 10.', '¿Cuánto es 99 × 10?', '990', ['909', '9.900', '109'], 'Agregas un cero.', 'Un cero a la derecha.'),
    Q('qf_17', '9️⃣ Patrón.', '¿Cuál de estos números está en la tabla del 9?', '108', ['106', '110', '112'], '1 + 0 + 8 = 9 y 9 × 12 = 108.', 'Suma los dígitos.'),
    Q('qf_18', '🏟️ Problema.', '12 bandejas con 25 galletas cada una. ¿Cuántas galletas hay?', '300', ['250', '350', '37'], '12 × 25 = 300.', '25 × 4 = 100; 12 = 4 × 3.'),
    Q('qf_19', '🧠 Estrategia.', '¿Cuánto es 5 × 7 × 2?', '70', ['14', '45', '57'], '(5 × 2) × 7 = 70.', 'Agrupa 5 × 2.'),
    Q('qf_20', '↔️ Propiedad.', '¿Qué propiedad muestra 4 × 9 = 9 × 4?', 'Conmutativa', ['Asociativa', 'Distributiva', 'Elemento neutro'], 'Cambia el orden de los factores.', 'No hay paréntesis, solo cambia el orden.'),
    Q('qf_21', '👪 Factores.', '¿Cuál pareja NO da 36?', '5 × 7', ['4 × 9', '6 × 6', '3 × 12'], '5 × 7 = 35.', 'Calcula cada producto.'),
    Q('qf_22', '🏆 Reto.', '¿Cuánto es 125 × 16?', '2.000', ['1.600', '2.500', '1.250'], '125 × 8 = 1.000 y el doble es 2.000.', '16 = 8 × 2.'),
]
C.quiz('evalFinal', "🏆 Evaluación Final — Tablas y Patrones", 'Evaluación Final', Q3, 2, 14)
C.fixed('final', "🏆 ¡Olimpiadas de las Tablas Ganadas — Semana 1 Completada!", '🎉 ¡Olimpiadas Ganadas!', 2, 1)
EXPLORER_ID = 's%d' % EXPL
NQ = (len(Q1), len(Q2), len(Q3))
check(Q1, 12); check(Q2, 16); check(Q3, 22)
assert C.min[1] == 60 and C.min[2] == 120, C.min
SL_BLOCK = C.block(); SIDEBAR_SECS = C.sidebar()

SORPRESAS_CARTA = [{"tipo": "xp", "valor": 15, "texto": "¡Tabla perfecta! +15 XP de regalo ⭐"}, {"tipo": "mensaje", "texto": "¡Sigue así! Cada patrón que descubres te acerca al podio 🏟️"}, {"tipo": "accesorio", "valor": "💎", "texto": "¡Ganaste una gema para tu avatar! 💎"}]
GLOSARIO = [
    {"termino": "Factor", "definicion": "Cada número que se multiplica. En 7 × 8, los factores son 7 y 8."},
    {"termino": "Producto", "definicion": "El resultado de multiplicar. 7 × 8 = 56: el producto es 56."},
    {"termino": "Tabla pitagórica", "definicion": "Cuadro que reúne las tablas del 1 al 10; el producto está donde se cruzan fila y columna."},
    {"termino": "Propiedad conmutativa", "definicion": "El orden de los factores no cambia el producto: a × b = b × a."},
    {"termino": "Número cuadrado", "definicion": "Producto de un número por sí mismo: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100."},
    {"termino": "Arreglo", "definicion": "Objetos organizados en filas y columnas; sirve para ver una multiplicación."},
    {"termino": "Múltiplo", "definicion": "Producto de un número por 1, 2, 3, 4… Los múltiplos de 6: 6, 12, 18, 24…"},
    {"termino": "Factor (divisor)", "definicion": "Número que divide exacto a otro. Los factores de 24 son 1, 2, 3, 4, 6, 8, 12 y 24."},
    {"termino": "Criterio de divisibilidad", "definicion": "Regla para saber si un número se divide exacto sin hacer la división."},
    {"termino": "Reloj de multiplicar", "definicion": "Círculo con los dígitos 0 al 9 donde se unen los productos de una tabla para ver su patrón."},
]
CUADERNO2_EJS = [
    {"enunciado": "🔲 Completa la fila del 7 y la del 8 de la tabla pitagórica (del 1 al 10).", "slideEjemplo": 5},
    {"enunciado": "🟨 Escribe 5 cuadrados perfectos y explica por qué se llaman así.", "slideEjemplo": 7},
    {"enunciado": "9️⃣ Escribe la tabla del 9 y marca que la suma de dígitos de cada producto es 9.", "slideEjemplo": 9},
    {"enunciado": "🕰️ Dibuja el reloj de multiplicar de la tabla del 4.", "slideEjemplo": 10},
    {"enunciado": "🧠 Calcula con dobles o mitades: a) 6 × 8  b) 14 × 5  c) 4 × 9.", "slideEjemplo": 18},
    {"enunciado": "🧱 Descompón y calcula: a) 7 × 8  b) 9 × 6  c) 8 × 7.", "slideEjemplo": 19},
    {"enunciado": "🔟 Calcula: a) 36 × 10  b) 36 × 100  c) 36 × 1.000  d) 36 × 20.", "slideEjemplo": 20},
    {"enunciado": "🔁 Escribe los múltiplos de 7 hasta 70 y los factores de 36.", "slideEjemplo": 22},
    {"enunciado": "✅ Di si 135, 144, 270 y 729 son divisibles por 2, 3, 5, 9 y 10.", "slideEjemplo": 23},
    {"enunciado": "🏟️ Problemas: 12 bandejas de 25 galletas; tablero de 7 × 8; 24 estudiantes en filas de 4.", "slideEjemplo": 30},
]
PREGUNTAS_ORALES = ["¿Por qué la tabla pitagórica es simétrica?", "¿Cómo reconoces un cuadrado perfecto?", "¿Cómo compruebas un producto de la tabla del 5 o del 9?", "¿Qué diferencia hay entre un múltiplo y un factor?", "Da un ejemplo de tu vida donde uses una multiplicación en un arreglo."]
CLASE_META = {"materia": "Aritmética", "grado": "5°", "tema": "Tablas de multiplicar y patrones multiplicativos: tabla pitagórica, cuadrados, múltiplos, factores y divisibilidad", "objetivo": "Hoy vas a descubrir y usar los patrones de la multiplicación (tabla pitagórica, cuadrados, terminaciones, estrategias, múltiplos y factores) en 3 horas de clase, con Sakura y Antarez como guías."}
EXP_ITEMS = [
    exp_item(0, '🔲', 'Tabla pitagórica', 'Cruza una <strong>fila</strong> con una <strong>columna</strong>: fila 7 × columna 8 = <strong>56</strong>.'),
    exp_item(1, '↔️', 'Simetría', 'La tabla se dobla por la diagonal: <strong>3 × 7 = 7 × 3</strong> (propiedad conmutativa).'),
    exp_item(2, '🟨', 'Cuadrados', 'En la diagonal: <strong>1, 4, 9, 16, 25, 36, 49, 64, 81, 100</strong>.'),
    exp_item(3, '🔢', 'Terminaciones', '×2 pares; ×5 termina en <strong>0 o 5</strong>; ×10 termina en <strong>0</strong>.'),
    exp_item(4, '9️⃣', 'Truco del 9', 'Los dígitos del producto suman 9: <strong>9 × 7 = 63 → 6 + 3 = 9</strong>.'),
    exp_item(5, '🕰️', 'Reloj de multiplicar', 'Une cada número con el último dígito de su producto y aparece un <strong>patrón</strong>.'),
]
BADGE_LABELS = ["Explorador de Patrones", "Maestro Quiz 1", "Atleta Veloz", "Maestro Quiz 2", "Campeón de las Olimpiadas"]
SLOT_PREGUNTAS = [
    slot('¿Cuánto es 7 × 8?', '56', ['54', '63', '48'], '7 × 8 = 56.'),
    slot('¿Cuánto es 36 × 100?', '3.600', ['360', '36.000', '136'], 'Agregas dos ceros.'),
    slot('Los productos de la tabla del 5 terminan en…', '0 o 5', ['solo 5', '2, 4, 6, 8', 'cualquier dígito'], 'Siempre 0 o 5.'),
    slot('¿Cuál es el cuadrado de 7?', '49', ['14', '42', '56'], '7 × 7 = 49.'),
    slot('¿Cuántos factores tiene el 12?', '6', ['4', '5', '8'], '1, 2, 3, 4, 6 y 12.'),
    slot('¿Cuánto es 25 × 8?', '200', ['150', '250', '180'], '25 × 4 = 100 y el doble es 200.'),
]
DRAG_FRACCIONES = drag_items([('35', 1), ('42', 2), ('40', 1), ('63', 2), ('55', 1), ('72', 2)])
FILL_EJS = [
    {"antes": "7 × 8 = ", "blank": "56", "despues": ".", "hint": "Número"},
    {"antes": "9 × 6 = ", "blank": "54", "despues": ".", "hint": "Número"},
    {"antes": "Los productos de la tabla del 5 terminan en 0 o ", "blank": "5", "despues": ".", "hint": "Dígito"},
    {"antes": "El producto de un número por sí mismo se llama número ", "blank": "cuadrado", "despues": ".", "hint": "Una palabra"},
    {"antes": "36 × 100 = ", "blank": "3.600", "despues": ".", "hint": "Número"},
]
MATCH_PARES = [
    {"izq": "Factor", "der": "Número que se multiplica"},
    {"izq": "Producto", "der": "Resultado de multiplicar"},
    {"izq": "Conmutativa", "der": "a × b = b × a"},
    {"izq": "Cuadrado perfecto", "der": "Un número por sí mismo: 49 = 7 × 7"},
    {"izq": "Múltiplo de 6", "der": "6, 12, 18, 24…"},
    {"izq": "Criterio del 9", "der": "Sus dígitos suman 9, 18, 27…"},
]
WS_PALABRAS = ['FACTOR', 'PRODUCTO', 'MULTIPLO', 'CUADRADO', 'TABLA']

T = dict(
    titulo_doc='Tablas y Patrones Multiplicativos', avatares=['🏟️', '🥷', '🏅', '🐉'], icono='🏟️',
    intro_img=('t_titulo', 'Sakura y Antarez en las Olimpiadas de las Tablas'), intro_h1='¡Gana las Olimpiadas de las Tablas!',
    intro_p='El <strong style="color:var(--primary)">Maestro del Estadio</strong> organiza unas olimpiadas muy especiales: ¡ganan quienes descubren los <strong style="color:var(--accent2)">patrones</strong> de la multiplicación! Hoy tienes <strong>3 horas</strong> de clase: <strong>1 hora</strong> + <strong>2 horas</strong>. 🏟️',
    intro_list=['🔲 Tabla pitagórica y simetría', '🔢 Cuadrados y terminaciones', '🧠 Estrategias de cálculo', '🔁 Múltiplos, factores y divisibilidad'],
    exp_sub='Toca cada botón del mapa para descubrir los patrones de la multiplicación', slot_sub='sobre tablas y patrones multiplicativos',
    drag_title='🧮 Arrastra cada número: ¿está en la tabla del 5 o no?',
    z1='✅ TABLA DEL 5<br><span style="font-size:.68rem;color:var(--muted)">(termina en 0 o 5)</span>', z1_hint='Suelta aquí los números de la tabla del 5',
    z2='❌ NO ES DEL 5<br><span style="font-size:.68rem;color:var(--muted)">(otra terminación)</span>', z2_hint='Suelta aquí los que NO son de la tabla del 5',
    btn1='✅ TABLA DEL 5', btn2='❌ NO ES DEL 5', verd1='está en la tabla del 5', verd2='NO está en la tabla del 5',
    fill_sub='✏️ Completa las cuentas de las olimpiadas y verifícalas', match_img=('t_criterios', 'Criterios de divisibilidad'),
    yt='tabla pitagórica patrones multiplicativos grado 5 primaria', cuad_titulo='🏟️ Tablas y Patrones Multiplicativos', cuad_tema='Tablas y Patrones Multiplicativos',
    ejemplo='Queremos calcular <strong>7 × 8</strong>. ① Descomponemos 7 = 5 + 2. ② 5 × 8 = 40 y 2 × 8 = 16. ③ 40 + 16 = <strong>56</strong>. Comprobación: 8 × 7 = 56 (conmutativa) y 56 termina en 6 como en el reloj del 7.',
    placeholder='Hoy aprendí que la tabla pitagórica sirve para... Un patrón que descubrí es...',
    export_tema='Tablas y Patrones Multiplicativos — tabla pitagórica, cuadrados, múltiplos y factores',
    export_b=['• Tabla pitagórica: se cruza fila con columna (7 × 8 = 56)', '• Conmutativa: a × b = b × a; cuadrados: 1, 4, 9, 16, 25…', '• Patrones: ×5 termina en 0 o 5; ×9 suma de dígitos 9', '• Múltiplos, factores y criterios de divisibilidad'],
    reto_img=('t_reto5_1', 'Antarez frente al Maestro del Estadio: ¡reto final!'), reflex='sobre tablas y patrones multiplicativos?',
    camp='eres un campeón de las Olimpiadas de las Tablas!', domin='¡Dominas las tablas y sus patrones!', meta_img=('t_meta5_1', '¡Olimpiadas de las Tablas ganadas!'),
    hint_quiz='Revisa los slides anteriores — ahí están los ejemplos resueltos. Recuerda: usa los patrones (terminaciones, cuadrados, suma de dígitos) para revisar.',
    hint_drag='Para cada número pregúntate: ¿termina en 0 o en 5?', hint_calc='Úsala para verificar tus productos',
    msg_a='¡Las Olimpiadas de las Tablas siguen aquí!', msg_b='Demuestra que dominas las tablas y sus patrones. ¡Tú puedes!', msg_c='Se nota tu esfuerzo con las tablas. Sigue así.',
    msg_d='pregúntame cómo funcionan los patrones de las tablas de multiplicar y lo repasamos con calma.',
    centro='🏟️ TABLAS Y PATRONES MULTIPLICATIVOS', mapa_img=('t_mapa5_1', 'Ruta de cinco misiones por las Olimpiadas'),
    boxes=[('var(--primary)', '🔲 TABLA PITAGÓRICA', '• Fila × columna<br>• Simétrica por la diagonal<br>• 7 × 8 = 56'),
           ('var(--accent2)', '🟨 CUADRADOS', '• Número por sí mismo<br>• 1, 4, 9, 16, 25…<br>• Están en la diagonal'),
           ('var(--accent3)', '🔢 PATRONES', '• ×2 pares; ×5 → 0 o 5<br>• ×9 suma de dígitos 9<br>• ×11 repite el dígito'),
           ('var(--primary)', '🧠 ESTRATEGIAS', '• Dobles y mitades<br>• Descomponer un factor<br>• Por 10, 100, 1.000'),
           ('var(--accent2)', '🔁 MÚLTIPLOS Y FACTORES', '• Múltiplos: saltos del número<br>• Factores: dividen exacto<br>• Criterios de divisibilidad')],
    repaso2_img=('t_tabla', 'Tabla pitagórica de 10 por 10'), repaso2_sub='📊 Repasa cómo usar las tablas y sus patrones paso a paso', repaso2_col3='Ejemplo',
    filas=[['1. Ubico los factores', 'Identifico fila y columna', '7 y 8'], ['2. Busco un patrón', 'Terminación, cuadrado o suma de dígitos', '56 termina en 6'], ['3. Uso una estrategia', 'Dobles, mitades o descomponer', '5 × 8 + 2 × 8'], ['4. Calculo', 'Sumo los productos parciales', '40 + 16 = 56'], ['5. Compruebo', 'Cambio el orden o uso el patrón', '8 × 7 = 56']],
    repaso_q='¿Cómo compruebas que 9 × 7 = 63 sin mirar la tabla? (Tip: suma los dígitos)',
    conceptos=[{"titulo": "✖️ Multiplicar", "definicion": "Sumar grupos iguales: 4 × 6 = 6 + 6 + 6 + 6 = 24. Los números que se multiplican son factores y el resultado es el producto."},
               {"titulo": "🔲 Tabla pitagórica", "definicion": "Se cruza una fila con una columna. 7 × 8 = 56. Es simétrica por la diagonal (conmutativa)."},
               {"titulo": "🟨 Cuadrados perfectos", "definicion": "Producto de un número por sí mismo: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100."},
               {"titulo": "🔢 Patrones de terminación", "definicion": "×2 pares; ×5 termina en 0 o 5; ×10 termina en 0. La tabla del 9 suma 9 en sus dígitos; el 11 repite el dígito."},
               {"titulo": "🧠 Estrategias", "definicion": "Dobles y mitades; descomponer (7 × 8 = 5 × 8 + 2 × 8 = 56); por 10, 100, 1.000 se agregan ceros."},
               {"titulo": "🔁 Múltiplos", "definicion": "Productos de un número por 1, 2, 3…: 6, 12, 18, 24, 30… Hay infinitos múltiplos."},
               {"titulo": "👪 Factores", "definicion": "Números que dividen exacto. Factores de 24: 1, 2, 3, 4, 6, 8, 12, 24."},
               {"titulo": "✅ Divisibilidad", "definicion": "÷2 pares; ÷5 termina en 0 o 5; ÷10 termina en 0; ÷3 y ÷9 si la suma de dígitos es múltiplo de 3 o 9."}],
)
