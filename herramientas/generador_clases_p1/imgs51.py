# -*- coding: utf-8 -*-
"""Ilustraciones Aritmética 5° · P1 · Semana 1 (tablas y patrones multiplicativos)"""
import sys, math; sys.path.insert(0, '/home/claude/w/gen')
from art5 import *
import art5
setout('out51')
CL = ['#E53935', '#FB8C00', '#FDD835', '#43A047', '#1E88E5', '#8E24AA', '#00ACC1', '#F06292', '#7CB342', '#FF7043']

def timeline(name, tit, bloques, k, seed, total):
    b, d = titulo_bg(k, seed, tit, 40)
    x = 40; W_ = 880
    for i, (m, t) in enumerate(bloques):
        w = max(70, int(W_ * m / total)); col = CL[i % len(CL)]
        rrect(d, [x, 120, x + w - 4, 190], 10, col, '#0A1230', 3); text(d, (x + w // 2 - 2, 155), '%d′' % m, font('fredoka', 26), '#fff', '#0A1230', 4)
        yy = 215 + (i % 4) * 58
        d.line([(x + w // 2 - 2, 190), (x + w // 2 - 2, yy - 18)], fill=col, width=3)
        text(d, (min(max(x + w // 2, 150), 800), yy), t, font('nunito900', 22), '#fff', '#0A1230', 4)
        x += w
    text(d, (W // 2, 480), 'Total: %d minutos' % total, font('fredoka', 34), '#FFD700', '#0A1230', 6)
    sakura(b, 10, 410, 105); kage(b, 840, 410, 105, flip=True)
    return save(b, name)

def i_titulo(): return portada('t_titulo', 'OLIMPIADAS DE LAS TABLAS', 'Aritmética 5° · Semana 1 · Patrones multiplicativos', '7 × 8 = 56', k=0, seed=201, items=('trofeo', 'moneda', 'diam'))
def i_agenda1(): return timeline('t_agenda1', 'Tu ruta de la sesión 1 (60 min)', [(3, 'Bienvenida'), (8, 'Agenda e historia'), (29, 'Tabla pitagórica y patrones'), (4, 'Explorador'), (5, 'Copiar teoría'), (6, 'Quiz 1'), (5, 'Juego y cierre')], 3, 202, 60)
def i_agenda2(): return timeline('t_agenda2', 'Tu ruta de la sesión 2 (120 min)', [(7, 'Repaso'), (33, 'Estrategias, múltiplos y divisibilidad'), (8, 'Copiar teoría'), (12, 'Juegos'), (9, 'Quiz 2'), (30, 'Taller guiado'), (21, 'Repaso y evaluación')], 1, 203, 120)
def i_dragon(): return guardian('t_dragon', 'dragon', '¡Soy el Maestro del Estadio!', 'Domina las tablas y pasa', k=0, seed=204, item='trofeo', col=(255, 120, 40))

def i_arreglo():
    b, d = titulo_bg(1, 205, 'Multiplicar es sumar grupos iguales', 40)
    rrect(d, [40, 90, 500, 340], 18, '#10163D', '#FFD700', 5); cookie_grid(d, 70, 110, 4, 6, 24, 4)
    text(d, (270, 365), '4 filas de 6  =  4 × 6', font('fredoka', 34), '#fff', '#0A1230', 5)
    text(d, (730, 140), '6 + 6 + 6 + 6', font('fredoka', 40), '#FFD54F', '#0A1230', 6); text(d, (730, 205), '= 24', font('fredoka', 56), '#69F0AE', '#0A1230', 7)
    text(d, (730, 290), 'factor × factor', font('nunito900', 28), '#fff', '#0A1230', 5); text(d, (730, 330), '= producto', font('nunito900', 28), '#4DD0E1', '#0A1230', 5)
    sub(d, 440, 'Un arreglo muestra filas y columnas: ¡el área es el producto!', 26); sub(d, 490, '4 × 6 = 24 galletas', 28, '#FFEB3B'); sakura(b, 820, 360, 130); return save(b, 't_arreglo')

def i_tabla():
    b, d = titulo_bg(2, 206, 'La tabla pitagórica', 40)
    x0, y0, c = 60, 88, 40
    for j in range(1, 11): rrect(d, [x0 + j * c, y0, x0 + j * c + c - 3, y0 + c - 3], 6, '#7C3AED', '#0A1230', 2); text(d, (x0 + j * c + c // 2 - 1, y0 + c // 2 - 2), str(j), font('fredoka', 20), '#fff', '#0A1230', 3)
    for i in range(1, 11):
        rrect(d, [x0, y0 + i * c, x0 + c - 3, y0 + i * c + c - 3], 6, '#7C3AED', '#0A1230', 2); text(d, (x0 + c // 2 - 1, y0 + i * c + c // 2 - 2), str(i), font('fredoka', 20), '#fff', '#0A1230', 3)
        for j in range(1, 11):
            col = '#FFB300' if i == j else ('#E53935' if (i, j) in ((7, 8), (8, 7)) else '#1A2A66')
            rrect(d, [x0 + j * c, y0 + i * c, x0 + j * c + c - 3, y0 + i * c + c - 3], 6, col, '#0A1230', 2)
            text(d, (x0 + j * c + c // 2 - 1, y0 + i * c + c // 2 - 2), str(i * j), font('nunito900', 15 if i * j > 99 else 18), '#fff' if col != '#FFB300' else '#0A1230', '#0A1230' if col != '#FFB300' else '#FFB300', 3 if col != '#FFB300' else 1)
    text(d, (740, 150), 'Cruza una FILA', font('fredoka', 34), '#fff', '#0A1230', 5); text(d, (740, 195), 'con una COLUMNA', font('fredoka', 34), '#fff', '#0A1230', 5)
    text(d, (740, 270), 'fila 7 × columna 8', font('nunito900', 26), '#FF8A80', '#0A1230', 5); text(d, (740, 315), '= 56', font('fredoka', 60), '#FF8A80', '#0A1230', 7)
    text(d, (740, 400), 'Diagonal dorada:', font('nunito900', 24), '#FFD54F', '#0A1230', 4); text(d, (740, 435), 'los cuadrados', font('nunito900', 24), '#FFD54F', '#0A1230', 4)
    return save(b, 't_tabla')

def i_simetria():
    b, d = titulo_bg(3, 207, 'Simetría: 3 × 7 = 7 × 3', 44)
    x0, y0, c = 60, 70, 52
    for i in range(1, 8):
        for j in range(1, 8):
            col = '#1A2A66'
            if (i, j) == (3, 7): col = '#E53935'
            if (i, j) == (7, 3): col = '#1E88E5'
            if i == j: col = '#FFB300'
            rrect(d, [x0 + j * c, y0 + i * c - 10, x0 + j * c + c - 4, y0 + i * c + c - 14], 6, col, '#0A1230', 2)
            text(d, (x0 + j * c + c // 2 - 2, y0 + i * c + c // 2 - 12), str(i * j), font('nunito900', 22), '#fff' if col != '#FFB300' else '#0A1230', '#0A1230' if col != '#FFB300' else '#FFB300', 3 if col != '#FFB300' else 1)
    text(d, (710, 160), 'La tabla se dobla', font('fredoka', 34), '#fff', '#0A1230', 5); text(d, (710, 205), 'por la diagonal', font('fredoka', 34), '#fff', '#0A1230', 5)
    caja_txt(d, [530, 260, 900, 330], '3 × 7 = 21', fs=40, outline='#E53935'); caja_txt(d, [530, 350, 900, 420], '7 × 3 = 21', fs=40, outline='#1E88E5')
    sub(d, 490, 'Propiedad conmutativa: el orden no cambia el producto', 25); return save(b, 't_simetria')

def i_cuadrados():
    b, d = titulo_bg(0, 208, 'Los números cuadrados', 44)
    x = 50
    for n in range(1, 7):
        s = 22 + n * 12
        d.rectangle([x, 440 - s * 1.0 - 80, x + s, 440 - 80], fill=CL[n - 1], outline='#0A1230', width=4)
        text(d, (x + s // 2, 440 - 80 - s // 2), str(n * n), font('fredoka', 20 + n * 2), '#fff', '#0A1230', 4)
        text(d, (x + s // 2, 440 - 56), '%d × %d' % (n, n), font('nunito900', 20), '#fff', '#0A1230', 4)
        x += s + 28
    text(d, (W // 2, 110), '1, 4, 9, 16, 25, 36, 49, 64, 81, 100', font('fredoka', 34), '#FFD54F', '#0A1230', 6)
    sub(d, 485, 'Un número por sí mismo forma un cuadrado perfecto', 27); return save(b, 't_cuadrados')

def i_terminan():
    b, d = titulo_bg(1, 209, 'Patrones de terminación', 44)
    filas = [('× 2', '2 · 4 · 6 · 8 · 10 · 12', 'siempre PAR (0, 2, 4, 6 u 8)'), ('× 5', '5 · 10 · 15 · 20 · 25 · 30', 'termina en 0 o en 5'), ('× 10', '10 · 20 · 30 · 40 · 50 · 60', 'termina en 0')]
    for i, (a, c, z) in enumerate(filas):
        y = 100 + i * 120
        caja_txt(d, [40, y, 190, y + 90], a, fs=44, fill='#7C3AED'); caja_txt(d, [210, y, 920, y + 52], c, fs=34, outline='#FFD700'); text(d, (565, y + 75), z, font('nunito900', 26), '#69F0AE', '#0A1230', 5)
    sub(d, 480, 'Mira el último dígito y verifica tus respuestas', 27); put(b, sp('moneda', h=60), 880, 440); return save(b, 't_terminan')

def i_nueve():
    b, d = titulo_bg(2, 210, 'El truco del 9 y del 11', 44)
    for i in range(1, 7):
        y = 92 + (i - 1) * 54; p = 9 * i
        text(d, (110, y + 20), '9 × %d = %d' % (i, p), font('fredoka', 32), '#fff', '#0A1230', 5); text(d, (330, y + 20), '%d + %d = 9' % (p // 10, p % 10), font('nunito900', 28), '#FFD54F', '#0A1230', 5)
    rrect(d, [470, 90, 920, 260], 16, '#10163D', '#FFD700', 5)
    text(d, (695, 130), 'Los dígitos de los productos', font('nunito900', 24), '#fff', '#0A1230', 4); text(d, (695, 168), 'del 9 siempre suman 9', font('fredoka', 32), '#69F0AE', '#0A1230', 5)
    rrect(d, [470, 280, 920, 440], 16, '#10163D', '#4DD0E1', 5)
    text(d, (695, 318), '11 × 3 = 33   11 × 7 = 77', font('fredoka', 30), '#fff', '#0A1230', 5); text(d, (695, 366), '11 × 9 = 99', font('fredoka', 30), '#fff', '#0A1230', 5); text(d, (695, 412), 'el dígito se repite', font('nunito900', 24), '#4DD0E1', '#0A1230', 4)
    sakura(b, 20, 420, 100); return save(b, 't_nueve')

def i_reloj():
    b, d = titulo_bg(3, 211, 'El reloj de multiplicar', 44)
    for cx, k, col in ((250, 2, '#FFD54F'), (710, 3, '#4DD0E1')):
        cy, r = 290, 150
        d.ellipse([cx - r - 20, cy - r - 20, cx + r + 20, cy + r + 20], fill='#10163D', outline='#FFD700', width=5)
        pts = [(cx + r * math.sin(2 * math.pi * i / 10), cy - r * math.cos(2 * math.pi * i / 10)) for i in range(10)]
        for i in range(10): d.line([pts[i], pts[(i * k) % 10]], fill=col, width=4)
        for i, (px, py) in enumerate(pts): d.ellipse([px - 16, py - 16, px + 16, py + 16], fill=CL[i], outline='#0A1230', width=3); text(d, (px, py), str(i), font('fredoka', 22), '#fff', '#0A1230', 3)
        text(d, (cx, 100), 'Tabla del %d' % k, font('fredoka', 34), col, '#0A1230', 5)
    sub(d, 495, 'Une cada número con el último dígito de su producto', 25); return save(b, 't_reloj')

def i_dobles():
    b, d = titulo_bg(0, 212, 'Estrategia: dobles y mitades', 42)
    rows = [('Doble de 4', '4 × 2 = 8', '× 4 = doble del doble'), ('6 × 8', '3 × 8 = 24 → doble = 48', 'mitad × 2'), ('12 × 5', '12 × 10 = 120 → mitad = 60', '× 5 = mitad de × 10')]
    for i, (a, c, z) in enumerate(rows):
        y = 100 + i * 110; caja_txt(d, [40, y, 260, y + 80], a, fs=32, fill='#7C3AED'); caja_txt(d, [280, y, 700, y + 80], c.replace('→', 'y el'), fs=30, outline='#FFD700'); text(d, (810, y + 40), z, font('nunito900', 22), '#69F0AE', '#0A1230', 4)
    sub(d, 470, 'Duplica, divide a la mitad y usa lo que ya sabes', 27); kage(b, 10, 410, 100); return save(b, 't_dobles')

def i_descomp():
    b, d = titulo_bg(1, 213, 'Estrategia: descomponer un factor', 40)
    text(d, (W // 2, 120), '7 × 8 = (5 + 2) × 8', font('fredoka', 52), '#fff', '#0A1230', 6)
    caja_txt(d, [60, 190, 440, 270], '5 × 8 = 40', fs=40, outline='#FFD54F'); caja_txt(d, [520, 190, 900, 270], '2 × 8 = 16', fs=40, outline='#4DD0E1'); text(d, (W // 2 - 20, 230), '+', font('fredoka', 52), '#FFD700', '#0A1230', 6)
    text(d, (W // 2, 340), '40 + 16 = 56', font('fredoka', 58), '#69F0AE', '#0A1230', 7)
    sub(d, 420, 'Si no recuerdas 7 × 8, usa las tablas que sí sabes', 27); sakura(b, 10, 400, 110); put(b, sp('orbe', h=70), 860, 430); return save(b, 't_descomp5')

def i_x10():
    b, d = titulo_bg(2, 214, 'Por 10, 100 y 1.000', 44)
    for i, (a, c, z) in enumerate([('36 × 10', '360', 'agrego 1 cero'), ('36 × 100', '3.600', 'agrego 2 ceros'), ('36 × 1.000', '36.000', 'agrego 3 ceros')]):
        y = 100 + i * 105; caja_txt(d, [40, y, 360, y + 80], a, fs=40, fill='#7C3AED'); text(d, (395, y + 40), '=', font('fredoka', 44), '#FFD700', '#0A1230', 5); caja_txt(d, [430, y, 700, y + 80], c, fs=44, outline='#69F0AE'); text(d, (810, y + 40), z, font('nunito900', 24), '#FFEB3B', '#0A1230', 5)
    sub(d, 440, '36 × 20 = 36 × 2 × 10 = 720', 28, '#4DD0E1'); sub(d, 490, 'Los ceros finales viajan con el producto', 26); put(b, sp('pocion', h=70), 860, 410); return save(b, 't_x10b')

def i_multiplos():
    b, d = titulo_bg(3, 215, 'Los múltiplos de 6', 44)
    d.line([(40, 300), (920, 300)], fill='#FFD700', width=6)
    for k in range(0, 13):
        x = 50 + k * 70; d.line([(x, 285), (x, 315)], fill='#fff', width=3); text(d, (x, 335), str(k * 6), font('nunito900', 20), '#fff' if k else '#FFD54F', '#0A1230', 4)
        if k:
            d.ellipse([x - 20, 280, x + 20, 320], fill=CL[k % 10], outline='#0A1230', width=3); text(d, (x, 300), str(k * 6), font('fredoka', 18), '#fff', '#0A1230', 3)
            d.arc([x - 70, 220, x, 290], 180, 360, fill='#4DD0E1', width=3)
    text(d, (W // 2, 140), '6 × 1, 6 × 2, 6 × 3, 6 × 4 …', font('fredoka', 36), '#FFD54F', '#0A1230', 6); text(d, (W // 2, 195), '6 · 12 · 18 · 24 · 30 · 36 · 42', font('fredoka', 36), '#fff', '#0A1230', 5)
    sub(d, 420, 'Un múltiplo es el producto de ese número por 1, 2, 3, 4…', 25); sub(d, 470, 'Saltos de 6 en la recta numérica', 27, '#69F0AE'); return save(b, 't_multiplos')

def i_factores():
    b, d = titulo_bg(0, 216, 'Factores de 24', 44)
    for i, (a, c) in enumerate([(1, 24), (2, 12), (3, 8), (4, 6)]):
        y = 100 + i * 82; caja_txt(d, [60, y, 330, y + 66], '%d × %d = 24' % (a, c), fs=34, outline=CL[i + 2])
    text(d, (640, 150), 'Factores de 24:', font('fredoka', 36), '#FFD54F', '#0A1230', 6); text(d, (640, 215), '1, 2, 3, 4, 6, 8, 12, 24', font('fredoka', 36), '#fff', '#0A1230', 5)
    text(d, (640, 300), '8 factores', font('fredoka', 52), '#69F0AE', '#0A1230', 7); sub(d, 440, 'Un factor divide al número sin dejar residuo', 26); kage(b, 780, 380, 120, flip=True); return save(b, 't_factores')

def i_criterios():
    b, d = titulo_bg(1, 217, 'Criterios de divisibilidad', 44)
    rows = [('÷ 2', 'termina en 0, 2, 4, 6 u 8', '138'), ('÷ 5', 'termina en 0 o 5', '245'), ('÷ 10', 'termina en 0', '370'), ('÷ 3', 'sus dígitos suman múltiplo de 3', '144: 9'), ('÷ 9', 'sus dígitos suman múltiplo de 9', '729: 18')]
    for i, (a, c, z) in enumerate(rows):
        y = 90 + i * 76; caja_txt(d, [30, y, 150, y + 62], a, fs=32, fill=CL[i]); caja_txt(d, [165, y, 740, y + 62], c, fs=26, outline='#FFD700'); caja_txt(d, [755, y, 930, y + 62], z, fs=28, outline='#69F0AE')
    sub(d, 490, 'Se pueden saber sin dividir', 27); return save(b, 't_criterios')

def i_problema1():
    b, d = titulo_bg(2, 218, 'Problema: los equipos', 44)
    for i in range(7): put(b, sp('estr', h=60), 70 + i * 125, 100)
    text(d, (W // 2, 205), '8 equipos de 7 atletas cada uno', font('nunito900', 30), '#fff', '#0A1230', 5)
    caja_txt(d, [120, 250, 840, 330], '8 × 7 = 7 × 8 = 56 atletas', fs=40, outline='#69F0AE'); text(d, (W // 2, 400), '¿Y si cada equipo recibe 6 medallas?', font('nunito900', 28), '#FFD54F', '#0A1230', 5); text(d, (W // 2, 450), '8 × 6 = 48 medallas', font('fredoka', 40), '#69F0AE', '#0A1230', 6)
    sakura(b, 10, 420, 100); kage(b, 850, 420, 100, flip=True); return save(b, 't_problema51')

def i_problema2():
    b, d = titulo_bg(3, 219, 'Problema: el podio de medallas', 40)
    tiles(b, 80, 100, 6, 9, 'b_oro', 38, 3)
    text(d, (W // 2, 360), '6 filas de 9 medallas', font('nunito900', 30), '#fff', '#0A1230', 5); text(d, (W // 2, 415), '6 × 9 = 54  ·  5 + 4 = 9', font('fredoka', 40), '#69F0AE', '#0A1230', 6); sub(d, 480, 'El producto de la tabla del 9 suma 9', 26); return save(b, 't_problema52')

def i_podio():
    b, d = titulo_bg(1, 220, 'El podio de la olimpiada', 44)
    for (t, h, x, c, n) in [('Plata', 190, 130, '#90A4AE', '2.º'), ('Oro', 270, 380, '#FFB300', '1.º'), ('Bronce', 130, 630, '#A1887F', '3.º')]:
        rrect(d, [x, 470 - h, x + 200, 470], 14, c, '#0A1230', 5); text(d, (x + 100, 470 - h + 50), n, font('fredoka', 52), '#fff', '#0A1230', 6); text(d, (x + 100, 470 - h + 110), t, font('nunito900', 28), '#fff', '#0A1230', 5)
    put(b, sp('trofeo', h=100), 420, 90); put(b, sp('corona', h=80), 160, 130); put(b, sp('diam', h=70), 680, 270)
    sub(d, 500, 'Gana quien domina las tablas y los patrones', 26); return save(b, 't_podio5')

def i_cuaderno():
    b, d = titulo_bg(0, 221, 'Así debe quedar tu cuaderno', 44)
    rrect(d, [150, 90, 810, 470], 14, '#FFF8E1', '#C98A00', 6)
    for y in range(130, 460, 30): d.line([(170, y), (790, y)], fill='#E8D9A8', width=2)
    text(d, (480, 125), 'SEMANA 1 · TABLAS Y PATRONES', font('fredoka', 30), '#C62828', '#fff', 0); text(d, (480, 160), 'ARITMÉTICA — 5° PERÍODO 1', font('fredoka', 24), '#C62828', '#fff', 0)
    for i, t in enumerate(['Producto: resultado de multiplicar.', 'Factores: los números que se multiplican.', '7 × 8 = 8 × 7 (conmutativa)', 'Cuadrados: 1, 4, 9, 16, 25 …', 'Tabla del 5: termina en 0 o 5']): text(d, (480, 215 + i * 45), t, font('nunito900', 26), '#1B2B6B', '#fff', 0)
    sakura(b, 20, 360, 150); return save(b, 't_cuaderno')

def i_reto(): return reto('t_reto5_1', '8 × 7 × 5 = ?', 'dragon', k=2, seed=222, col=(255, 120, 40), sub_txt='Derrota al Maestro con tus tablas')
def i_meta(): return meta('t_meta5_1', '¡OLIMPIADAS DE LAS TABLAS', 'GANADAS!', 'Dominas las tablas y sus patrones', k=3, seed=223, items=('trofeo', 'corona', 'cofre_a', 'diam'))
def i_mapa(): return mapa('t_mapa5_1', 'Tu ruta por las Olimpiadas', ['1 · La tabla', '2 · Patrones', '3 · Estrategias', '4 · Múltiplos', '5 · Problemas'], k=1, seed=224, ico='trofeo')

ALL = [i_titulo, i_agenda1, i_agenda2, i_dragon, i_arreglo, i_tabla, i_simetria, i_cuadrados, i_terminan, i_nueve, i_reloj, i_dobles, i_descomp, i_x10, i_multiplos, i_factores, i_criterios, i_problema1, i_problema2, i_podio, i_cuaderno, i_reto, i_meta, i_mapa]
if __name__ == '__main__':
    tot = sum(os.path.getsize(f()) for f in ALL); print('TOTAL', tot // 1024, 'KB', len(ALL))
