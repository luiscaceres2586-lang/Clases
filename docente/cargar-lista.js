/* Cargar lista de estudiantes desde el panel docente: curso + nombres completos pegados.
   Usa api(), $, D, cargar() y TK del script principal de index.html. */
(function () {
  'use strict';
  function el(t, txt, css) { var e = document.createElement(t); if (txt) e.textContent = txt; if (css) e.style.cssText = css; return e; }
  var abrirB = el('button', '📥 Cargar lista'); abrirB.type = 'button'; abrirB.className = 'b g';
  $('ctl').insertBefore(abrirB, $('ctl').firstChild);

  var fondo = el('div', '', 'position:fixed;inset:0;z-index:10000;background:#0b1a5c99;display:none;place-items:center;padding:14px');
  var caja = el('div', '', 'background:#fff;color:#0b1a5c;border-radius:20px;padding:18px;width:min(560px,100%);max-height:92vh;overflow:auto');
  var sel = el('select', '', 'width:100%;padding:10px;border:2px solid #0b1a5c;border-radius:10px;margin:4px 0 12px');
  var txt = el('textarea', '', 'width:100%;height:260px;padding:10px;border:2px solid #0b1a5c;border-radius:10px;font:inherit;margin-top:4px');
  txt.placeholder = 'Pega aquí los nombres completos, uno por línea';
  var info = el('div', '0 estudiantes', 'font-weight:800;margin:6px 0;white-space:pre-line');
  var fila = el('div', '', 'display:flex;gap:8px;justify-content:flex-end');
  var cerrar = el('button', 'Cerrar'); cerrar.type = 'button'; cerrar.className = 'b';
  var subir = el('button', 'Cargar al servidor'); subir.type = 'button'; subir.className = 'b p';
  fila.append(cerrar, subir);
  caja.append(el('h2', '📥 Cargar lista de estudiantes', 'margin:0 0 10px'), el('b', 'Grado y curso'), sel, el('b', 'Nombres completos'), txt, info, fila);
  fondo.appendChild(caja); document.body.appendChild(fondo);

  // Acepta texto pegado de Excel o Word: quita numeración y une las columnas
  function nombres() {
    return txt.value.split(/\r?\n/).map(function (l) { return l.replace(/\s+/g, ' ').replace(/^[\s\d.\-)]+/, '').trim(); })
      .filter(function (l) { return l.length >= 3; });
  }
  txt.oninput = function () { info.textContent = nombres().length + ' estudiantes'; };
  sel.onchange = function () { txt.oninput(); };
  abrirB.onclick = function () {
    if (!D) { info.textContent = ''; alert('Espera un momento a que cargue el panel.'); return; }
    var v = sel.value; sel.innerHTML = '';
    var o0 = el('option', 'Elige el curso…'); o0.value = ''; sel.appendChild(o0);
    D.grupos.forEach(function (g) { var o = el('option', g.charAt(0) + '° · curso ' + g); o.value = g; sel.appendChild(o); });
    sel.value = v; fondo.style.display = 'grid';
  };
  cerrar.onclick = function () { fondo.style.display = 'none'; };
  $('sal').addEventListener('click', function () { fondo.style.display = 'none'; txt.value = ''; });
  subir.onclick = function () {
    var g = sel.value, L = nombres();
    if (!g) { info.textContent = '⚠️ Elige el curso.'; return; }
    if (!L.length) { info.textContent = '⚠️ Pega los nombres.'; return; }
    if (!confirm('¿Cargar ' + L.length + ' estudiantes en el curso ' + g + '?')) return;
    subir.disabled = true; info.textContent = 'Cargando… puede tardar un momento.';
    api('docCargarLista', { grupo: g, nombres: L }).then(function (r) {
      txt.value = '';
      info.textContent = '✅ Nuevos en ' + g + ': ' + r.nuevos + '\nYa estaban: ' + r.repetidos +
        (r.sinCupo ? '\nSin cupo (máximo 99 por curso): ' + r.sinCupo : '') + '\nPIN inicial: ' + r.pin +
        (r.abierto ? '' : '\n⚠️ El primer ingreso está cerrado: ábrelo desde el menú de la hoja.');
      cargar(true);
    }).catch(function (e) {
      info.textContent = '❌ ' + (/desconocida/i.test(e.message) ? 'Falta actualizar Code.gs y publicar una nueva versión.' : e.message);
    }).then(function () { subir.disabled = false; });
  };
})();
