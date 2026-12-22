#!/usr/bin/env python3
"""Banners ilustrados de Tecnología 4° P1: arte del juego (fondo) + el dibujo de la clase (SVG) + un guía ninja.
Genera recursos/imagenes/tec4-p1/banners/sN-k.png  (k = 1..6, uno por lectura de la clase).

  python3 herramientas/monolito_tec/ilustrar.py 3 4      # solo esas semanas   (sin argumentos: 1 a 9)
Necesita:  pip install pillow cairosvg
"""
import sys, os, json, glob, io
from PIL import Image, ImageDraw, ImageFilter, ImageFont
import cairosvg
R = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
IM = os.path.join(R, 'recursos', 'imagenes')
FONDOS = [os.path.join(IM, 'juego-ninja', 'niveles', 'nivel2', 'ambientes', f) for f in ('fondo_templo.webp', 'fondo_cielo.webp', 'fondo_mina.webp')]
GUIAS = ['sakura-saludo', 'antarez-celebra2', 'sakura-pensando', 'antarez-piensa', 'sakura-reto', 'antarez-guardia', 'sakura-victoria', 'antarez-celebra']
W, H = 1500, 625
FONT = next((f for f in ['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'] if os.path.exists(f)), None)

def cubrir(im, w, h, fx=0.5):
    r = max(w / im.width, h / im.height); im = im.resize((int(im.width * r) + 1, int(im.height * r) + 1), Image.LANCZOS)
    x, y = int((im.width - w) * fx), (im.height - h) // 2
    return im.crop((x, y, x + w, y + h))

def componer(svg, fondo, guia, rotulo, destino, fx=0.5):
    bg = cubrir(Image.open(fondo).convert('RGB'), W, H, fx)
    lienzo = bg.convert('RGBA')
    vel = Image.new('RGBA', (W, H), (8, 12, 40, 70)); lienzo.alpha_composite(vel)
    # cartel con la ilustración
    cx, cy, cw, ch = 45, 98, 1025, 482
    sombra = Image.new('RGBA', (W, H), (0, 0, 0, 0)); ImageDraw.Draw(sombra).rounded_rectangle((cx + 6, cy + 10, cx + cw + 6, cy + ch + 10), 30, fill=(0, 0, 0, 150))
    lienzo.alpha_composite(sombra.filter(ImageFilter.GaussianBlur(10)))
    d = ImageDraw.Draw(lienzo)
    d.rounded_rectangle((cx - 6, cy - 6, cx + cw + 6, cy + ch + 6), 34, fill=(255, 196, 40, 255))
    d.rounded_rectangle((cx, cy, cx + cw, cy + ch), 28, fill=(255, 255, 255, 255))
    png = cairosvg.svg2png(url=svg, output_width=cw - 24)
    ill = Image.open(io.BytesIO(png)).convert('RGBA')
    blanco = Image.new('RGBA', ill.size, (255, 255, 255, 255)); blanco.alpha_composite(ill); ill = blanco
    ill = ill.resize((cw - 24, int((cw - 24) * ill.height / ill.width)), Image.LANCZOS)
    mask = Image.new('L', ill.size, 0); ImageDraw.Draw(mask).rounded_rectangle((0, 0, ill.width - 1, ill.height - 1), 22, fill=255)
    lienzo.paste(ill, (cx + 12, cy + (ch - ill.height) // 2), mask)
    # guía ninja
    g = Image.open(os.path.join(IM, 'guias', guia + '.webp')).convert('RGBA')
    k = 500 / g.height; g = g.resize((int(g.width * k), 500), Image.LANCZOS)
    br = Image.new('RGBA', (W, H), (0, 0, 0, 0)); br.paste(g, (W - g.width - 60, H - 500 - 14), g)
    sh = br.split()[3].filter(ImageFilter.GaussianBlur(8)); oscuro = Image.new('RGBA', (W, H), (0, 0, 0, 0)); oscuro.putalpha(sh.point(lambda v: v // 2))
    lienzo.alpha_composite(oscuro); lienzo.alpha_composite(br)
    # cinta con el título
    f = ImageFont.truetype(FONT, 38) if FONT else ImageFont.load_default()
    tw = int(d.textlength(rotulo, font=f)); d = ImageDraw.Draw(lienzo)
    d.rounded_rectangle((cx, 18, cx + tw + 60, 78), 29, fill=(29, 78, 216, 245), outline=(255, 196, 40, 255), width=5)
    d.text((cx + 30, 26), rotulo, font=f, fill=(255, 255, 255, 255))
    os.makedirs(os.path.dirname(destino), exist_ok=True)
    lienzo.convert('RGB').save(destino, optimize=True)
    return os.path.getsize(destino)

def main():
    sem = [int(x) for x in sys.argv[1:]] or range(1, 10)
    for n in sem:
        c = json.load(open(os.path.join(R, 'contenido', f'semana{n}_tec4_p1.json'), encoding='utf-8'))
        infos = [s for s in c['slides'] if s['type'] == 'info']
        tot = 0
        for k, inf in enumerate(infos[:6], 1):
            svg = os.path.join(IM, 'tec4-p1', os.path.basename(inf.get('imagen', '')))
            if not svg.endswith('.svg') or not os.path.exists(svg):
                continue
            titulo = inf['titulo'].split('·')[-1].strip()[:34]
            tot += componer(svg, FONDOS[(n + k) % 3], GUIAS[(n + k) % len(GUIAS)], f'SEMANA {n} · {titulo}', os.path.join(IM, 'tec4-p1', 'banners', f's{n}-{k}.png'), fx=((k * 37) % 100) / 100)
        # si la clase tiene menos de 6 lecturas, se completan banners de repaso (se usan en «El orden» y «Para reforzar en casa»)
        base = [i for i in infos[:6] if i.get('imagen', '').endswith('.svg')]
        for e in range(len(base), 6):
            inf = base[e % len(base)]
            svg = os.path.join(IM, 'tec4-p1', os.path.basename(inf['imagen']))
            tot += componer(svg, FONDOS[(n + e + 1) % 3], GUIAS[(n + e + 3) % len(GUIAS)], f'SEMANA {n} · Repaso', os.path.join(IM, 'tec4-p1', 'banners', f's{n}-{e + 1}.png'), fx=((e * 53 + 11) % 100) / 100)
        print(f'  ✓ semana {n}: 6 banners  {tot // 1024} KB')

if __name__ == '__main__':
    main()
