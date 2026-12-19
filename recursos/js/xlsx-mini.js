/* ===========================================================================
   XLSX MINI · crea archivos Excel reales (.xlsx) en el navegador, sin internet ni librerías.
   Uso:  var blob = AulaXlsx.crear([{ nombre: 'Hoja 1', filas: [['Título A', 'Título B'], ['x', 12]], anchos: [20, 10] }]);
   · La primera fila es el encabezado (negrita, fondo azul claro, fija al desplazarse y con filtros).
   · Los números se guardan como número; el resto como texto (nada se interpreta como fórmula).
   =========================================================================== */
(function (g) {
  'use strict';
  var CRC = (function () { var t = [], c, n, k; for (n = 0; n < 256; n++) { c = n; for (k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc32(b) { var c = 0xFFFFFFFF; for (var i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  function utf8(s) { return new TextEncoder().encode(s); }
  function u16(n) { return [n & 255, (n >>> 8) & 255]; }
  function u32(n) { return [n & 255, (n >>> 8) & 255, (n >>> 16) & 255, (n >>> 24) & 255]; }
  function unir(listas) { var n = 0, i; listas.forEach(function (l) { n += l.length; }); var r = new Uint8Array(n), o = 0; listas.forEach(function (l) { r.set(l, o); o += l.length; }); return r; }
  function zip(archivos) {
    var partes = [], cd = [], off = 0;
    archivos.forEach(function (a) {
      var nom = utf8(a.nombre), d = a.datos, c = crc32(d);
      var lh = new Uint8Array([].concat(u32(0x04034b50), u16(20), u16(0x0800), u16(0), u16(0), u16(0x21), u32(c), u32(d.length), u32(d.length), u16(nom.length), u16(0)));
      partes.push(lh, nom, d);
      cd.push(new Uint8Array([].concat(u32(0x02014b50), u16(20), u16(20), u16(0x0800), u16(0), u16(0), u16(0x21), u32(c), u32(d.length), u32(d.length), u16(nom.length), u16(0), u16(0), u16(0), u16(0), u32(0), u32(off))), nom);
      off += lh.length + nom.length + d.length;
    });
    var cdBytes = unir(cd), fin = new Uint8Array([].concat(u32(0x06054b50), u16(0), u16(0), u16(archivos.length), u16(archivos.length), u32(cdBytes.length), u32(off), u16(0)));
    return unir(partes.concat([cdBytes, fin]));
  }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, ' '); }
  function col(n) { var s = ''; n++; while (n > 0) { var m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; }
  function hoja(h) {
    var filas = h.filas || [], nc = filas.reduce(function (m, f) { return Math.max(m, f.length); }, 1), x = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="15"/>';
    var an = h.anchos || []; x += '<cols>'; for (var k = 0; k < nc; k++) x += '<col min="' + (k + 1) + '" max="' + (k + 1) + '" width="' + (an[k] || 16) + '" customWidth="1"/>'; x += '</cols><sheetData>';
    filas.forEach(function (f, i) {
      x += '<row r="' + (i + 1) + '">';
      f.forEach(function (v, j) {
        var ref = col(j) + (i + 1);
        if (v === null || v === undefined || v === '') return;
        if (typeof v === 'number' && isFinite(v) && i > 0) x += '<c r="' + ref + '"><v>' + v + '</v></c>';
        else x += '<c r="' + ref + '" t="inlineStr"' + (i === 0 ? ' s="1"' : '') + '><is><t xml:space="preserve">' + esc(v) + '</t></is></c>';
      });
      x += '</row>';
    });
    x += '</sheetData>' + (filas.length > 1 ? '<autoFilter ref="A1:' + col(nc - 1) + filas.length + '"/>' : '') + '</worksheet>';
    return x;
  }
  function nombreHoja(n, usados) { var s = String(n).replace(/[\\\/?*\[\]:]/g, ' ').trim().slice(0, 31) || 'Hoja', b = s, k = 2; while (usados.indexOf(s.toLowerCase()) >= 0) s = b.slice(0, 28) + ' ' + (k++); usados.push(s.toLowerCase()); return s; }
  function crear(hojas) {
    var usados = [], nombres = hojas.map(function (h) { return nombreHoja(h.nombre, usados); });
    var ct = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>';
    hojas.forEach(function (_, i) { ct += '<Override PartName="/xl/worksheets/sheet' + (i + 1) + '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>'; }); ct += '</Types>';
    var rels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>';
    var wb = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>';
    nombres.forEach(function (n, i) { wb += '<sheet name="' + esc(n) + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>'; }); wb += '</sheets></workbook>';
    var wbr = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">';
    hojas.forEach(function (_, i) { wbr += '<Relationship Id="rId' + (i + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet' + (i + 1) + '.xml"/>'; });
    wbr += '<Relationship Id="rId' + (hojas.length + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>';
    var st = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFDCE8FF"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';
    var arch = [{ nombre: '[Content_Types].xml', datos: utf8(ct) }, { nombre: '_rels/.rels', datos: utf8(rels) }, { nombre: 'xl/workbook.xml', datos: utf8(wb) }, { nombre: 'xl/_rels/workbook.xml.rels', datos: utf8(wbr) }, { nombre: 'xl/styles.xml', datos: utf8(st) }];
    hojas.forEach(function (h, i) { arch.push({ nombre: 'xl/worksheets/sheet' + (i + 1) + '.xml', datos: utf8(hoja(h)) }); });
    return new Blob([zip(arch)], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  }
  g.AulaXlsx = { crear: crear };
  if (typeof module !== 'undefined') module.exports = g.AulaXlsx;
})(typeof window !== 'undefined' ? window : globalThis);
