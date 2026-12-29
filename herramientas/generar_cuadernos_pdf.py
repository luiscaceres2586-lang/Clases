#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Genera los cuadernos de TEORÍA y de TALLER en PDF (para enviar por WhatsApp) a partir de herramientas/cuadernos_fuente.py.

  python3 herramientas/generar_cuadernos_pdf.py

Crea en cuadernos/:
  · <curso>_p<N>_teoria.pdf   cuaderno de teoría del período completo (todas las semanas)
  · <curso>_p<N>_taller.pdf   cuaderno de taller del período completo
  · semanas/<curso>_p<N>_s<S>.pdf   la semana sola (teoría + taller)
  · indice.json               lo que lee el panel del docente (pestaña «Cuadernos»)
Necesita:  pip install playwright && playwright install chromium
Cada vez que cambies cuadernos_fuente.py (y exportes), vuelve a ejecutar este archivo.
"""
import html, json, os, re, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(RAIZ, 'herramientas'))
from cuadernos_fuente import D  # noqa: E402
from playwright.sync_api import sync_playwright  # noqa: E402

SALIDA = os.path.join(RAIZ, 'cuadernos')
TMP = '/tmp/cuadernos_html'
IMG = 'file://' + os.path.join(RAIZ, 'recursos', 'imagenes')
FNT = 'file://' + os.path.join(RAIZ, 'recursos', 'fuentes')

CURSOS = {
    'mat': dict(nombre='Aritmética', icono='🔢', c1='#1d4fd8', c2='#0b2a8f', claro='#e8f0ff', acento='#f59e0b',
                mascota='personajes/personajes_boli-birrete.png'),
    'tec': dict(nombre='Tecnología', icono='💻', c1='#7c3aed', c2='#4c1d95', claro='#f1e9ff', acento='#06b6d4',
                mascota='personajes/personajes_boli-v2-laptop.png'),
}
ICONOS = ['📘', '✏️', '🔎', '⭐']
ESCUDO = IMG + '/escudo/escudo_simon-bolivar-oficial.png'


def md(t):
    """**x** -> resaltado; el resto se escapa."""
    t = html.escape(str(t), quote=False)
    return re.sub(r'\*\*(.+?)\*\*', r'<mark>\1</mark>', t)


def css(c):
    return f"""
@font-face{{font-family:Nunito;font-weight:400;src:url({FNT}/nunito-latin-400-normal.woff2)}}
@font-face{{font-family:Nunito;font-weight:600;src:url({FNT}/nunito-latin-600-normal.woff2)}}
@font-face{{font-family:Nunito;font-weight:700;src:url({FNT}/nunito-latin-700-normal.woff2)}}
@font-face{{font-family:Nunito;font-weight:800;src:url({FNT}/nunito-latin-800-normal.woff2)}}
@font-face{{font-family:Nunito;font-weight:900;src:url({FNT}/nunito-latin-900-normal.woff2)}}
@font-face{{font-family:Fredoka;font-weight:400;src:url({FNT}/fredoka-one-latin-400-normal.woff2)}}
:root{{--c1:{c['c1']};--c2:{c['c2']};--claro:{c['claro']};--ac:{c['acento']}}}
*{{box-sizing:border-box}}html,body{{margin:0}}
body{{font-family:Nunito,'Segoe UI',Arial,sans-serif;color:#14213d;font-size:13.5pt;-webkit-print-color-adjust:exact;print-color-adjust:exact}}
.pag{{page-break-after:always;break-after:page}}.pag:last-child{{page-break-after:auto;break-after:auto}}
mark{{background:#fff0a6;color:inherit;padding:.2mm 1.4mm;border-radius:1.2mm;font-weight:800}}
/* portada */
.portada{{height:262mm;display:flex;flex-direction:column;align-items:center;text-align:center;padding:10mm 8mm 0;background:radial-gradient(circle at 85% 8%,var(--ac) 0,transparent 24%),linear-gradient(170deg,var(--claro),#fff 55%);border-radius:10mm;position:relative;overflow:hidden}}
.portada:before{{content:"";position:absolute;inset:0 0 auto 0;height:64mm;background:linear-gradient(135deg,var(--c1),var(--c2))}}
.portada>*{{position:relative}}
.portada .esc{{height:30mm;margin-top:2mm;filter:drop-shadow(0 2mm 2mm rgba(0,0,0,.35))}}
.portada .cole{{color:#fff;font-weight:900;letter-spacing:.04em;font-size:12pt;margin-top:1mm;text-transform:uppercase}}
.portada .sede{{color:#dbe7ff;font-weight:700;font-size:10pt}}
.portada .tipo{{margin-top:14mm;display:inline-block;background:var(--ac);color:#fff;font-weight:900;font-size:15pt;border-radius:99px;padding:2mm 8mm;box-shadow:0 1.5mm 0 rgba(0,0,0,.2)}}
.portada h1{{font-family:Fredoka,Nunito,sans-serif;font-weight:400;font-size:40pt;line-height:1.05;margin:6mm 0 2mm;color:var(--c2)}}
.portada .per{{font-weight:900;font-size:19pt;color:var(--c1)}}
.portada img.mas{{height:78mm;margin:5mm 0 3mm;filter:drop-shadow(0 3mm 3mm rgba(0,0,0,.25))}}
.indice{{width:100%;max-width:150mm;background:#fff;border:.6mm solid var(--c1);border-radius:6mm;padding:3.5mm 6mm;text-align:left;box-shadow:0 1.5mm 0 var(--c1)}}
.indice b{{display:block;color:var(--c1);font-size:12pt;margin-bottom:1mm}}
.indice div{{font-size:10.5pt;font-weight:700;display:flex;gap:2.5mm;padding:.5mm 0}}.indice span{{display:inline-block;min-width:16mm;color:var(--c1);font-weight:900}}
.portada .pie{{margin-top:auto;padding:3mm 0 5mm;font-size:10pt;font-weight:800;color:#64748b}}
/* semana */
.sem{{padding-top:1mm}}
.banda{{display:flex;align-items:center;gap:5mm;background:linear-gradient(135deg,var(--c1),var(--c2));color:#fff;border-radius:6mm;padding:4mm 6mm;box-shadow:0 1.5mm 0 rgba(0,0,0,.18)}}
.banda .num{{flex:none;width:17mm;height:17mm;border-radius:50%;background:#fff;color:var(--c1);display:grid;place-items:center;font-family:Fredoka,Nunito;font-size:25pt}}
.banda small{{display:block;font-weight:800;opacity:.85;font-size:10pt;letter-spacing:.08em;text-transform:uppercase}}
.banda h2{{margin:0;font-size:19pt;line-height:1.1;font-weight:900}}
.banda .tipo{{margin-left:auto;background:var(--ac);border-radius:99px;padding:1.5mm 5mm;font-weight:900;font-size:10.5pt;white-space:nowrap}}
h3.sec{{margin:6mm 0 3mm;font-size:14pt;color:var(--c2);display:flex;align-items:center;gap:2.5mm}}
h3.sec:after{{content:"";flex:1;height:.5mm;background:repeating-linear-gradient(90deg,var(--c1) 0 2mm,transparent 2mm 4mm);opacity:.5}}
.punto{{display:flex;gap:4mm;align-items:flex-start;background:var(--claro);border-left:2.2mm solid var(--c1);border-radius:3mm 5mm 5mm 3mm;padding:3.2mm 5mm;margin-bottom:3mm;line-height:1.38;page-break-inside:avoid}}
.punto i{{flex:none;font-style:normal;font-size:15pt;line-height:1}}
.formulas{{border:.7mm dashed var(--ac);background:#fffaf0;border-radius:5mm;padding:3.5mm 6mm;margin-top:4mm;page-break-inside:avoid}}
.formulas b{{color:#b45309}}.formulas div{{font-weight:900;font-size:14.5pt;margin-top:1.5mm;font-family:Nunito}}
.dibujo{{margin:4mm 0;page-break-inside:avoid;font-family:Nunito}}.dibujo svg{{margin:0 auto;max-width:120mm!important}}
.ejemplo{{margin-top:4mm;background:#ecfdf5;border:.6mm solid #34d399;border-radius:5mm;padding:3.5mm 6mm;page-break-inside:avoid}}
.ejemplo b{{color:#047857}}.ejemplo p{{margin:1.5mm 0 0;font-weight:700;line-height:1.4}}
.nota{{margin-top:5mm;font-size:10pt;color:#64748b;font-weight:700;text-align:center}}
/* taller */
.ej{{display:flex;gap:4mm;margin-bottom:5.5mm;page-break-inside:avoid}}
.ej .n{{flex:none;width:10mm;height:10mm;border-radius:50%;background:var(--c1);color:#fff;display:grid;place-items:center;font-weight:900;font-size:14pt;box-shadow:0 1mm 0 var(--c2)}}
.ej .cuerpo{{flex:1}}.ej p{{margin:.8mm 0 2mm;font-weight:700;line-height:1.38}}
.lineas{{height:19mm;background:repeating-linear-gradient(transparent 0 6.1mm,#b8c4de 6.1mm 6.5mm);border-radius:1mm}}
.listo{{margin-top:3mm;text-align:center;font-weight:900;color:var(--c1);font-size:12pt}}
"""


def portada(c, titulo, tipo, periodo, semanas):
    ind = ''.join(f'<div><span>Semana {s}</span>{html.escape(D[k]["tema"])}</div>' for s, k in semanas)
    return f"""<section class="pag"><div class="portada">
<img class="esc" src="{ESCUDO}"><div class="cole">Colegio Integrado Simón Bolívar</div><div class="sede">Sede San Martín · Cúcuta</div>
<div class="tipo">{tipo}</div><h1>{html.escape(titulo)}</h1><div class="per">PERÍODO {periodo}</div>
<img class="mas" style="height:{max(46, 78 - 5 * max(0, len(semanas) - 6))}mm" src="{IMG}/{c['mascota']}"><div class="indice"><b>📌 Contenido</b>{ind}</div>
<div class="pie">Profe Luis · Aula Gamificada</div></div></section>"""


def banda(c, s, tema, tipo):
    return f'<div class="banda"><div class="num">{s}</div><div><small>Semana {s}</small><h2>{html.escape(tema)}</h2></div><div class="tipo">{tipo}</div></div>'


def teoria_html(c, s, k):
    d = D[k]
    pts = ''.join(f'<div class="punto"><i>{ICONOS[i % 4]}</i><div>{md(t)}</div></div>' for i, t in enumerate(d['teoria']))
    fx = ''
    if d['formulas']:
        fx = '<div class="formulas"><b>🧮 Recuerda las fórmulas</b>' + ''.join(f'<div>{md(f)}</div>' for f in d['formulas']) + '</div>'
    if d.get('grafico'):
        pts += f'<div class="dibujo">{d["grafico"]}</div>'
    ej = f'<div class="ejemplo"><b>💡 Ejemplo</b><p>{md(d["ejemplo"])}</p></div>'
    return f'{banda(c, s, d["tema"], c["icono"] + " Teoría")}<h3 class="sec">📖 Lo que debes saber</h3>{pts}{fx}{ej}<div class="nota">✍️ Copia la teoría en tu cuaderno con tu mejor letra.</div>'


def taller_html(c, s, k, peq=False):
    d = D[k]
    ejs = ''.join(f'<div class="ej"><div class="n">{i + 1}</div><div class="cuerpo"><p>{md(t)}</p><div class="lineas"></div></div></div>' for i, t in enumerate(d['taller']))
    return f'{banda(c, s, d["tema"], "✏️ Taller")}<h3 class="sec">📝 Resuelve en tu cuaderno</h3>{ejs}<div class="listo">⭐ ¡Cuando termines, revisa tus respuestas!</div>'


def documento(c, cuerpo):
    return f'<!doctype html><html lang="es"><head><meta charset="utf-8"><style>{css(c)}</style></head><body>{cuerpo}</body></html>'


def main():
    os.makedirs(TMP, exist_ok=True)
    os.makedirs(os.path.join(SALIDA, 'semanas'), exist_ok=True)
    grupos = {}
    for k in D:
        area_g, per, sem = k.split('_')
        grupos.setdefault((area_g, int(per[1:])), []).append((int(sem[1:]), k))
    indice = []
    with sync_playwright() as pw:
        nav = pw.chromium.launch()
        pag = nav.new_page()

        def pdf(nombre, cuerpo, c, ruta):
            f = os.path.join(TMP, nombre + '.html')
            open(f, 'w', encoding='utf-8').write(documento(c, cuerpo))
            pag.goto('file://' + f)
            pag.wait_for_timeout(250)
            pag.pdf(path=ruta, format='A4', print_background=True, margin=dict(top='11mm', bottom='15mm', left='13mm', right='13mm'),
                    display_header_footer=True, header_template='<span></span>',
                    footer_template='<div style="width:100%;font-size:8px;color:#64748b;text-align:center;font-family:Arial">Profe Luis · Colegio Integrado Simón Bolívar · Sede San Martín &nbsp;—&nbsp; página <span class="pageNumber"></span> de <span class="totalPages"></span></div>')
            return os.path.getsize(ruta)

        for (ag, per), sems in sorted(grupos.items()):
            area, grado = ag[:3], int(ag[3:])
            c = CURSOS[area]
            titulo = f'{c["nombre"]} {grado}°'
            sems.sort()
            base = f'{ag}_p{per}'
            ent = dict(id=base, area=area, grado=grado, periodo=per, titulo=titulo, icono=c['icono'], color=c['c1'], semanas=[])
            # período completo
            for tipo, fn, etiqueta in (('teoria', teoria_html, '📖 Cuaderno de Teoría'), ('taller', taller_html, '✏️ Cuaderno de Taller')):
                cuerpo = portada(c, titulo, etiqueta, per, sems) + ''.join(f'<section class="pag sem">{fn(c, s, k)}</section>' for s, k in sems)
                ent[tipo] = f'cuadernos/{base}_{tipo}.pdf'
                ent[tipo + '_kb'] = round(pdf(f'{base}_{tipo}', cuerpo, c, os.path.join(SALIDA, f'{base}_{tipo}.pdf')) / 1024)
            # cada semana (teoría + taller)
            for s, k in sems:
                cuerpo = f'<section class="pag sem">{teoria_html(c, s, k)}</section><section class="pag sem">{taller_html(c, s, k)}</section>'
                ruta = os.path.join(SALIDA, 'semanas', f'{base}_s{s}.pdf')
                kb = round(pdf(f'{base}_s{s}', cuerpo, c, ruta) / 1024)
                ent['semanas'].append(dict(n=s, tema=D[k]['tema'], pdf=f'cuadernos/semanas/{base}_s{s}.pdf', kb=kb))
            indice.append(ent)
            print('✔', titulo, 'período', per, '·', len(sems), 'semanas')
        nav.close()
    json.dump(dict(generado=__import__('datetime').date.today().isoformat(), cuadernos=indice), open(os.path.join(SALIDA, 'indice.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('Listo:', len(indice), 'cuadernos →', SALIDA)


if __name__ == '__main__':
    main()
