# -*- coding: utf-8 -*-
"""Dibujo de ilustraciones con el arte del juego (Sakura, Antarez, objetos, fondos)."""
import os, random, math
from PIL import Image, ImageDraw, ImageFilter, ImageFont
W, H = 960, 540
R = '/home/claude/w/clases/recursos/imagenes/'
JA = '/home/claude/w/juego/assets/'
F = '/home/claude/w/gen/fonts/'
OUT = '/home/claude/w/gen/out/'
def setout(d):
    global OUT
    OUT = '/home/claude/w/gen/%s/' % d; os.makedirs(OUT, exist_ok=True)
def font(n, s): return ImageFont.truetype(F + n + '.ttf', s)
def load(p, h=None, w=None):
    im = Image.open(R + p).convert('RGBA')
    if h: im = im.resize((int(im.width * h / im.height), h), Image.LANCZOS)
    if w: im = im.resize((w, int(im.height * w / im.width)), Image.LANCZOS)
    return im
def jl(p, h=None, w=None):
    im = Image.open(JA + p).convert('RGBA')
    if h: im = im.resize((int(im.width * h / im.height), h), Image.LANCZOS)
    if w: im = im.resize((w, int(im.height * w / im.width)), Image.LANCZOS)
    return im
_SK = {'idle_00': 'guias/sakura-celebra2.webp', 'extra_03': 'guias/sakura-celebra.webp', 'atk_03': 'guias/sakura-animo.webp', 'piensa': 'guias/sakura-piensa.webp'}
_AN = {'idle_00': 'guias/antarez-celebra2.webp', 'atk_03': 'guias/antarez-1.webp', 'piensa': 'guias/antarez-piensa.webp'}
A = dict(cofre_a='nivel2/objetos/cofre_abierto.png', moneda='nivel10/items/item_moneda_shuriken.png', corona='nivel10/items/item_corona_gema_laurel.png', diam='nivel10/items/item_diamante_destellos.png',
         dragon='nivel10/jefes/jefe_dragon_fuego.png', orbe='nivel10/gemas/orbe_misterioso.png', reloj='nivel10/poderes/poder_reloj_arena_dorado.png', trofeo='nivel2/objetos/trofeo_escorpion.png',
         estr='nivel10/items/item_estrella_aura_dorada.png', pocion='nivel10/items/item_pocion_morada.png', b_oro='nivel4/bloques/bloque_dorado.png')
def sp(k, h=None, w=None): return jl(A[k], h=h, w=w)
FONDOS = ['nivel2/fondo/fondo_piramide_templo.png', 'nivel2/fondo/fondo_cavernas_cristales.png', 'nivel2/fondo/fondo_obeliscos_ruinas.png', 'nivel2/fondo/fondo_banco_nubes.png']
def bg2(k=0, seed=1, tint=(10, 10, 40, 120)):
    rnd = random.Random(seed)
    f = Image.open(JA + FONDOS[k % 4]).convert('RGBA')
    f = f.resize((int(f.width * H / f.height), H), Image.LANCZOS) if f.width * H / f.height >= W else f.resize((W, int(f.height * W / f.width)), Image.LANCZOS)
    x0 = (f.width - W) // 2; y0 = (f.height - H) // 2
    b = f.crop((x0, y0, x0 + W, y0 + H)); b.alpha_composite(Image.new('RGBA', (W, H), tint))
    d = ImageDraw.Draw(b)
    for _ in range(80):
        x, y, r = rnd.randint(0, W), rnd.randint(0, H), rnd.choice([1, 2, 2, 3]); d.ellipse([x - r, y - r, x + r, y + r], fill=(255, 235, 150, rnd.randint(80, 220)))
    v = Image.new('RGBA', (W, H), (0, 0, 0, 0)); vd = ImageDraw.Draw(v)
    for i in range(40): vd.rectangle([i, i, W - i, H - i], outline=(0, 0, 0, int(120 * (1 - i / 40))))
    b.alpha_composite(v); return b
def text(d, xy, s, f, fill='#fff', stroke='#0A1230', sw=4, anchor='mm'):
    d.text(xy, s, font=f, fill=fill, stroke_width=sw, stroke_fill=stroke, anchor=anchor, align='center')
def rrect(d, box, r=18, fill='#fff', outline='#0A1230', w=4): d.rounded_rectangle(box, radius=r, fill=fill, outline=outline, width=w)
def titulo(d, s, y=44, size=46): text(d, (W // 2, y), s, font('fredoka', size), fill='#FFD700', sw=6)
def shadow(img, base, xy, blur=8, op=120):
    sh = Image.new('RGBA', img.size, (0, 0, 0, 0)); sh.putalpha(img.getchannel('A').point(lambda a: int(a * op / 255))); sh = sh.filter(ImageFilter.GaussianBlur(blur)); base.alpha_composite(sh, (xy[0] + 6, xy[1] + 10))
def put(base, im, x, y, flip=False, glow=None):
    if flip: im = im.transpose(Image.FLIP_LEFT_RIGHT)
    if glow:
        g = Image.new('RGBA', im.size, glow + (0,)); g.putalpha(im.getchannel('A').filter(ImageFilter.GaussianBlur(14)).point(lambda a: int(a * 0.8)))
        big = Image.new('RGBA', (im.width + 80, im.height + 80), (0, 0, 0, 0)); big.alpha_composite(g, (40, 40)); big = big.filter(ImageFilter.GaussianBlur(6)); base.alpha_composite(big, (x - 40, y - 40))
    shadow(im, base, (x, y)); base.alpha_composite(im, (x, y))
def save(img, name):
    im = img.convert('RGB').resize((640, 360), Image.LANCZOS); im.save(OUT + name + '.png', optimize=True); return OUT + name + '.png'
def kage(b, x, y, h=250, flip=False, pose='idle_00'): put(b, load(_AN.get(pose, _AN['idle_00']), h=h), x, y, flip=flip, glow=(90, 170, 255))
def sakura(b, x, y, h=250, flip=False, pose='idle_00'): put(b, load(_SK.get(pose, _SK['idle_00']), h=h), x, y, flip=flip, glow=(255, 60, 200))
def caja_txt(d, box, txt, fill='#1A1040', outline='#FFD700', fs=34, col='#fff', w=5):
    rrect(d, box, 20, fill, outline, w); text(d, ((box[0] + box[2]) // 2, (box[1] + box[3]) // 2), txt, font('fredoka', fs), col, '#0A1230', 5)
def sub(d, y, txt, fs=27, col='#fff'): text(d, (W // 2, y), txt, font('nunito900', fs), col, '#0A1230', 5)
def titulo_bg(k, seed, tit, size=44, tint=(10, 10, 40, 120)):
    b = bg2(k, seed, tint=tint); d = ImageDraw.Draw(b); titulo(d, tit, size=size); return b, d
def portada(name, titulo_txt, subt, expr, k=0, seed=1, items=('cofre_a', 'moneda', 'diam')):
    b = bg2(k, seed); d = ImageDraw.Draw(b)
    sakura(b, 30, 215, 300); kage(b, 710, 205, 300, flip=True)
    put(b, sp(items[0], h=170), 395, 335); put(b, sp(items[1], h=80), 300, 400); put(b, sp(items[1], h=80), 580, 400); put(b, sp(items[2], h=70), 340, 330); put(b, sp(items[2], h=70), 560, 320)
    text(d, (W // 2, 62), titulo_txt, font('fredoka', 56), '#FFD700', '#0A1230', 8); text(d, (W // 2, 118), subt, font('nunito900', 28), '#fff', '#0A1230', 5)
    text(d, (W // 2, 215), expr, font('fredoka', 72 if len(expr) < 16 else 54), '#fff', '#0A1230', 9); return save(b, name)
def guardian(name, boss, frase1, frase2, k=2, seed=11, item='cofre_a', col=(80, 200, 80)):
    b = bg2(k, seed); d = ImageDraw.Draw(b)
    put(b, sp(boss, h=440), 560, 50, glow=col); put(b, sp(item, h=150), 680, 370); kage(b, 40, 240, 250); sakura(b, 230, 260, 230)
    rrect(d, [60, 40, 560, 170], 22, '#1A2410', '#FFD700', 5); text(d, (310, 82), frase1, font('fredoka', 36), '#fff', '#0A1230', 5); text(d, (310, 130), frase2, font('fredoka', 30), '#FFEB3B', '#0A1230', 5); return save(b, name)
def reto(name, expr, boss='dragon', k=0, seed=12, sub_txt='Derrota al guardián con tu mejor cálculo', col=(80, 200, 80)):
    b = bg2(k, seed, tint=(40, 10, 40, 130)); d = ImageDraw.Draw(b)
    kage(b, 70, 200, 260, pose='atk_03'); put(b, sp(boss, h=400), 650, 90, glow=col)
    text(d, (W // 2, 58), '¡RETO FINAL!', font('fredoka', 74), '#FFD700', '#0A1230', 8); text(d, (W // 2, 134), sub_txt, font('nunito900', 27), '#fff', '#0A1230', 5)
    caja_txt(d, [300, 230, 650, 330], expr, fs=34 if len(expr) < 18 else 28); put(b, sp('reloj', h=100), 440, 350); return save(b, name)
def meta(name, l1, l2, pie, k=3, seed=13, items=('cofre_a', 'corona', 'trofeo', 'diam')):
    b = bg2(k, seed); d = ImageDraw.Draw(b)
    sakura(b, 70, 200, 290, pose='extra_03'); kage(b, 620, 190, 300, flip=True)
    put(b, sp(items[0], h=190), 385, 270); put(b, sp(items[1], h=90), 430, 160); put(b, sp(items[2], h=80), 330, 215); put(b, sp(items[3], h=70), 560, 225)
    text(d, (W // 2, 55), l1, font('fredoka', 56), '#FFD700', '#0A1230', 8); text(d, (W // 2, 112), l2, font('fredoka', 56), '#FFD700', '#0A1230', 8); text(d, (W // 2, 495), pie, font('nunito900', 27), '#fff', '#0A1230', 5); return save(b, name)
def mapa(name, tit, nombres, k=1, seed=14, ico='cofre_a'):
    b = bg2(k, seed); d = ImageDraw.Draw(b); titulo(d, tit, size=40)
    pts = [(110, 380), (265, 230), (430, 330), (600, 200), (775, 320)]
    for a, c in zip(pts, pts[1:]): d.line([a, c], fill='#FFD700', width=10)
    cols = ['#7C3AED', '#E53935', '#FB8C00', '#43A047', '#1E88E5']
    for i, ((x, y), n) in enumerate(zip(pts, nombres)):
        d.ellipse([x - 42, y - 42, x + 42, y + 42], fill=cols[i], outline='#0A1230', width=6); text(d, (x, y), str(i + 1), font('fredoka', 50), '#fff', '#0A1230', 5); text(d, (x, y + 76), n, font('nunito900', 22), '#fff', '#0A1230', 4)
    put(b, sp(ico, h=120), 820, 70); kage(b, 20, 120, 110); return save(b, name)
def tiles(b, x0, y0, rows, cols, key, size=44, gap=3):
    t = jl(A[key], h=size)
    for i in range(rows):
        for j in range(cols): b.alpha_composite(t, (x0 + j * (size + gap), y0 + i * (size + gap)))
def cookie(d, cx, cy, r=22):
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill='#E0A85C', outline='#7A4A1E', width=3); d.ellipse([cx - r + 4, cy - r + 4, cx + r - 6, cy + r - 6], outline='#F3C98B', width=2)
    for dx, dy in ((-r // 3, -r // 3), (r // 3, -r // 4), (0, r // 3), (-r // 2, r // 5), (r // 2, r // 2.6)): d.ellipse([cx + dx - 3, cy + dy - 3, cx + dx + 3, cy + dy + 3], fill='#4E2A12')
def cookie_grid(d, x0, y0, rows, cols, r=20, gap=6):
    for i in range(rows):
        for j in range(cols): cookie(d, x0 + j * (2 * r + gap) + r, y0 + i * (2 * r + gap) + r, r)
def fmt(n): return '{:,}'.format(n).replace(',', '.')
