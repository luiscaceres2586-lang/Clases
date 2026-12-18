#!/usr/bin/env python3
"""Saca las imágenes incrustadas (data:image/...;base64,...) de las páginas y las guarda como archivos.

Por qué: cada clase llevaba sus imágenes DENTRO del HTML (hasta 9 MB por página) y las mismas imágenes
estaban repetidas en muchas páginas. Así cada clase tarda mucho en abrir en un celular con pocos datos.

Qué hace:
  · busca en periodo-*/*/*.html todas las imágenes incrustadas, de dos formas:
      - «data:image/png;base64,....» directamente en el HTML, y
      - constantes de JavaScript tipo  const B64_MASCOT = 'iVBORw0KGgo...'  (el código les antepone data:image/png;base64,);
  · las junta por contenido (si una imagen está en 20 páginas, se guarda UNA vez);
  · PNG/JPG → WebP (misma imagen, mucho más liviana). SVG y GIF se dejan igual;
  · las guarda en recursos/imagenes/incrustadas/ y deja en el HTML la ruta relativa.

Uso (desde la raíz del repo):
    python herramientas/optimizar_imagenes.py --prueba     # solo muestra cuánto ahorraría, no cambia nada
    python herramientas/optimizar_imagenes.py              # aplica los cambios
    python herramientas/crear_manifiesto.py                # después, actualiza la lista de «Sin internet»

Se puede ejecutar varias veces sin problema: lo que ya está convertido no se vuelve a tocar.
Requiere:  pip install pillow
"""
import argparse, base64, fnmatch, glob, hashlib, io, math, os, re, sys

try:
    from PIL import Image, ImageChops, ImageStat
except ImportError:
    sys.exit('Falta Pillow. Instálalo con:  pip install pillow')

RAIZ = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
DESTINO = os.path.join(RAIZ, 'recursos', 'imagenes', 'incrustadas')
RX = re.compile(r'data:image/(png|jpeg|jpg|webp|gif|svg\+xml);base64,([A-Za-z0-9+/=]+)')
# Cadenas base64 «crudas» (sin data:) que empiezan con la firma de PNG, JPG, WebP, GIF o SVG
RX_CRUDO = re.compile(r"""(['"])((?:iVBORw0KGgo|/9j/|UklGR|R0lGOD|PHN2Zy|PD94b)[A-Za-z0-9+/=]{1500,})\1""")
FIRMA = (('iVBORw0KGgo', 'png'), ('/9j/', 'jpeg'), ('UklGR', 'webp'), ('R0lGOD', 'gif'), ('PHN2Zy', 'svg+xml'), ('PD94b', 'svg+xml'))
# Uso típico:  src="data:image/png;base64,${img}"  → cuando la constante pasa a ser una ruta, sobra el prefijo
RX_PREFIJO = re.compile(r'data:image/(?:png|jpeg|webp|gif|svg\+xml);base64,(?=\$\{)')
CONSERVAR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'conservar_imagenes.txt')   # clases que NO se aligeran (peso = riqueza gráfica)


def patrones_conservar():
    """Patrones (glob, relativos a la raíz del repo) de las clases cuyas imágenes deben seguir DENTRO del HTML."""
    pats = []
    if os.path.exists(CONSERVAR):
        for linea in open(CONSERVAR, encoding='utf-8'):
            linea = linea.split('#')[0].strip()
            if linea:
                pats.append(linea)
    return pats


def se_conserva(ruta, pats):
    rel = os.path.relpath(ruta, RAIZ).replace(os.sep, '/')
    return any(fnmatch.fnmatch(rel, p) for p in pats)


MAX_LADO = 1400        # ninguna imagen necesita más píxeles que esto en una pantalla de celular
UMBRAL_DB = 36         # fidelidad mínima aceptada frente al original (si no la alcanza, sube la calidad)
EXT = {'png': 'png', 'jpeg': 'jpg', 'jpg': 'jpg', 'webp': 'webp', 'gif': 'gif', 'svg+xml': 'svg'}


def _psnr(a, b):
    """Fidelidad entre dos imágenes (dB). Más de ~34 dB = no se distingue a simple vista."""
    def blanco(im):
        im = im.convert('RGBA')
        fondo = Image.new('RGBA', im.size, (255, 255, 255, 255))
        fondo.alpha_composite(im)
        return fondo.convert('RGB')
    d = ImageChops.difference(blanco(a), blanco(b))
    st = ImageStat.Stat(d)
    mse = sum(st.sum2) / (d.size[0] * d.size[1] * 3)
    return 99.0 if mse == 0 else 10 * math.log10(255 ** 2 / mse)


def a_webp(datos):
    """Devuelve los bytes WebP, o None si no se pudo / no conviene.
    Calidad adaptable: prueba 82; si la imagen se degrada (bordes nítidos, texto, transparencias)
    sube a 92 y, si aún no basta, usa WebP sin pérdida."""
    im = Image.open(io.BytesIO(datos))
    im.load()
    if getattr(im, 'is_animated', False):
        return None
    if max(im.size) > MAX_LADO:
        im.thumbnail((MAX_LADO, MAX_LADO), Image.LANCZOS)
    tiene_alfa = im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info)
    im = im.convert('RGBA' if tiene_alfa else 'RGB')
    mejor = None
    for opciones in ({'quality': 82}, {'quality': 92}, {'lossless': True, 'quality': 100}):
        sal = io.BytesIO()
        im.save(sal, 'WEBP', method=4, alpha_quality=100, **opciones)
        mejor = sal.getvalue()
        if opciones.get('lossless') or _psnr(im, Image.open(io.BytesIO(mejor))) >= UMBRAL_DB:
            break
    return mejor


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--prueba', action='store_true', help='solo calcula el ahorro; no escribe nada')
    a = ap.parse_args()

    paginas = sorted(glob.glob(os.path.join(RAIZ, 'periodo-*', '*', '*.html')))
    nuevos = {}        # hash → (nombre de archivo, bytes finales)
    cache = {}         # hash de la cadena base64 → nombre de archivo
    antes = despues_html = 0
    reemplazos = 0

    conservar = patrones_conservar()
    omitidas = [p for p in paginas if se_conserva(p, conservar)]
    paginas = [p for p in paginas if p not in omitidas]
    for p in paginas:
        txt = open(p, encoding='utf-8').read()
        n0 = len(txt.encode('utf-8'))

        def guardar_img(tipo, b64):
            """Devuelve la ruta relativa del archivo para esta imagen (o None si no se pudo leer)."""
            clave = hashlib.sha1(b64.encode()).hexdigest()
            if clave not in cache:
                try:
                    datos = base64.b64decode(b64, validate=True)
                except Exception:
                    cache[clave] = None
                    return None
                ext = EXT[tipo]
                final = datos
                if ext in ('png', 'jpg') or (ext == 'webp' and len(datos) > 40_000):
                    try:
                        w = a_webp(datos)
                        if w and len(w) < len(datos) * 0.9:     # solo si de verdad pesa menos
                            final, ext = w, 'webp'
                    except Exception:
                        pass
                nombre = hashlib.sha1(final).hexdigest()[:14] + '.' + ext
                nuevos[nombre] = final
                cache[clave] = nombre
            if cache[clave] is None:
                return None
            return os.path.relpath(os.path.join(DESTINO, cache[clave]), os.path.dirname(p)).replace(os.sep, '/')

        def cambiar(m):
            nonlocal reemplazos
            ruta = guardar_img(m.group(1), m.group(2))
            if ruta is None:
                return m.group(0)
            reemplazos += 1
            return ruta

        crudas = 0
        def cambiar_crudo(m):
            nonlocal reemplazos, crudas
            b64 = m.group(2)
            tipo = next(t for f, t in FIRMA if b64.startswith(f))
            ruta = guardar_img(tipo, b64)
            if ruta is None:
                return m.group(0)
            reemplazos += 1
            crudas += 1
            return m.group(1) + ruta + m.group(1)

        nuevo = RX.sub(cambiar, txt)
        nuevo = RX_CRUDO.sub(cambiar_crudo, nuevo)
        if crudas:
            nuevo = RX_PREFIJO.sub('', nuevo)
        antes += n0
        despues_html += len(nuevo.encode('utf-8'))
        if nuevo != txt and not a.prueba:
            open(p, 'w', encoding='utf-8', newline='').write(nuevo)

    img = sum(len(b) for b in nuevos.values())
    mb = lambda x: f'{x / 1048576:7.1f} MB'
    print(f'Páginas revisadas:        {len(paginas)}')
    print(f'Páginas que conservan sus imágenes (conservar_imagenes.txt): {len(omitidas)}')
    print(f'Imágenes incrustadas:     {reemplazos}  →  {len(nuevos)} archivos distintos')
    print(f'HTML antes:               {mb(antes)}')
    print(f'HTML después:             {mb(despues_html)}')
    print(f'Imágenes (archivos):      {mb(img)}')
    print(f'Total antes → después:    {mb(antes)} → {mb(despues_html + img)}')
    if a.prueba:
        print('\n(Prueba: no se cambió nada. Ejecútalo sin --prueba para aplicar.)')
        return
    os.makedirs(DESTINO, exist_ok=True)
    for nombre, datos in nuevos.items():
        with open(os.path.join(DESTINO, nombre), 'wb') as f:
            f.write(datos)
    print('\nListo. Ahora ejecuta:  python herramientas/crear_manifiesto.py')


if __name__ == '__main__':
    main()
