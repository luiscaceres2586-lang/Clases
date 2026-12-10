/* Aula Visual · «Pruébalo tú»: exploradores interactivos dentro de las lecturas (slides de tipo info).
   No cambia la nota, ni el avance, ni las monedas. Solo ayuda a entender antes de evaluar.
   Tipos: cons (constructor de números con flechas, lectura en letras y descomposición) · comp (comparador cifra por cifra).
   Configuración por clase: más abajo, en CFG (clave p. ej. mat4_p1_s2; «mapa» = id de slide → tipo). */
(function () {
  'use strict';
  if (window.__AULA_VZ) return; window.__AULA_VZ = 1;
  var m = location.pathname.match(/semana(\d+)_(mat|tec)(\d)_p(\d)/); if (!m) return;
  var KEY = m[2] + m[3] + '_p' + m[4] + '_s' + m[1];
  var CFG = {
    'mat4_p1_s1': { n: 6, mapa: { t03: 'cons', t09: 'cons', t10: 'cons', t13: 'cons', t18: 'comp', t22: 'comp' } },
    'mat4_p1_s2': { n: 7, mapa: { t03: 'cons', t04: 'cons', t10: 'cons', t11: 'cons', t13: 'cons', t19: 'comp', t20: 'comp' } }
  };
  var C = CFG[KEY]; if (!C) return;

  /* ---------- utilidades ---------- */
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  var U = ['cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce','trece','catorce','quince','dieciséis','diecisiete','dieciocho','diecinueve','veinte','veintiuno','veintidós','veintitrés','veinticuatro','veinticinco','veintiséis','veintisiete','veintiocho','veintinueve'];
  var T = ['','','','treinta','cuarenta','cincuenta','sesenta','setenta','ochenta','noventa'];
  var CC = ['','ciento','doscientos','trescientos','cuatrocientos','quinientos','seiscientos','setecientos','ochocientos','novecientos'];
  function h(n) { if (!n) return ''; if (n === 100) return 'cien'; var c = Math.floor(n / 100), r = n % 100, s = CC[c]; if (r) s += (s ? ' ' : '') + (r < 30 ? U[r] : T[Math.floor(r / 10)] + (r % 10 ? ' y ' + U[r % 10] : '')); return s; }
  function pal(n) {
    if (!n) return 'cero';
    var mi = Math.floor(n / 1e6), k = Math.floor(n % 1e6 / 1e3), u = n % 1e3, s = [];
    if (mi) s.push(mi === 1 ? 'un millón' : h(mi) + ' millones');
    if (k) s.push(k === 1 ? 'mil' : h(k).replace('veintiuno', 'veintiún').replace(/uno$/, 'un') + ' mil');
    if (u) s.push(h(u));
    return s.join(' ');
  }
  var LUG7 = ['unidades de millón', 'centenas de mil', 'decenas de mil', 'unidades de mil', 'centenas', 'decenas', 'unidades'];
  var ABR7 = ['M', 'CM', 'DM', 'UM', 'C', 'D', 'U'];
  var COL = { m: '#3abedb', k: '#ffb020', u: '#2fd08a' };
  function grupo(i, n) { var f = i - (7 - n); return f < 0 ? 'm' : (f < 3 ? 'k' : 'u'); }   // columna i de n cifras
  function colDe(i, n) { var p = i + (7 - n); return p === 0 ? COL.m : (p <= 3 ? COL.k : COL.u); }

  /* ---------- estilos ---------- */
  var css = el('style'); css.textContent =
    '.vz-btn{display:block;margin:14px auto 4px;background:linear-gradient(160deg,#a78bfa,#6d28d9);color:#fff;border:3px solid #fff;border-radius:16px;padding:12px 20px;font:800 1.05rem Nunito,system-ui,sans-serif;cursor:pointer;box-shadow:0 5px 0 #4c1d95}' +
    '.vz-btn:active{transform:translateY(3px);box-shadow:0 2px 0 #4c1d95}' +
    '#vz-ov{position:fixed;inset:0;z-index:3000;background:#0b0a2acc;display:flex;align-items:center;justify-content:center;padding:12px;font-family:Nunito,system-ui,sans-serif}' +
    '#vz-box{background:#fffdf8;color:#1e1b4b;border:4px solid #7c3aed;border-radius:22px;max-width:520px;width:100%;max-height:94vh;overflow:auto;padding:16px 14px 14px;box-shadow:0 8px 0 #4c1d95}' +
    '#vz-box h3{margin:0 0 8px;font-size:1.2rem;color:#6d28d9}#vz-box p{margin:6px 0;font-size:1.02rem;line-height:1.45}' +
    '.vz-row{display:flex;gap:5px;justify-content:center;margin:6px 0}.vz-col{display:flex;flex-direction:column;align-items:center;gap:3px;flex:1;max-width:58px}' +
    '.vz-st{width:100%;height:34px;border:3px solid #1e1b4b;border-radius:10px;background:#ede9fe;font-size:1rem;cursor:pointer;padding:0;color:#1e1b4b;font-weight:800}' +
    '.vz-dg{width:100%;text-align:center;font:800 1.9rem Nunito,system-ui,sans-serif;border:4px solid #1e1b4b;border-radius:12px;padding:4px 0;color:#1e1b4b;cursor:pointer}' +
    '.vz-dg.sel{outline:4px solid #ef4444;outline-offset:2px}.vz-lab{font-size:.72rem;font-weight:800;color:#6b7280}' +
    '.vz-gr{display:flex;gap:5px;justify-content:center;margin-top:2px}.vz-gr span{font-size:.72rem;font-weight:800;color:#1e1b4b;border-radius:8px;padding:2px 0;text-align:center;border:2px solid #1e1b4b}' +
    '.vz-big{font:800 2.1rem Nunito,system-ui,sans-serif;text-align:center;color:#6d28d9;margin:8px 0 2px}.vz-pal{text-align:center;font-weight:800;color:#1e1b4b}' +
    '.vz-desc{text-align:center;font-weight:700;color:#0f766e;background:#ccfbf1;border-radius:12px;padding:6px 8px;margin:8px 0}' +
    '.vz-info{text-align:center;font-weight:700;background:#fee2e2;border-radius:12px;padding:6px 8px;min-height:2.6em}' +
    '.vz-acc{display:flex;gap:8px;justify-content:center;margin-top:10px;flex-wrap:wrap}' +
    '.vz-b{border:3px solid #1e1b4b;border-radius:14px;padding:9px 14px;font:800 .98rem Nunito,system-ui,sans-serif;cursor:pointer;background:#22c55e;color:#fff;box-shadow:0 4px 0 #166534}.vz-b.c{background:#6b7280;box-shadow:0 4px 0 #374151}.vz-b.a{background:#3b82f6;box-shadow:0 4px 0 #1d4ed8}' +
    '.vz-n{width:clamp(30px,10vw,46px);text-align:center;font:800 clamp(1.3rem,5vw,1.9rem) Nunito,system-ui,sans-serif;border:3px solid #1e1b4b;border-radius:10px;padding:4px 0;background:#e9e5ff}' +
    '.vz-n.eq{background:#bbf7d0}.vz-n.df{background:#fde047;outline:3px solid #ef4444}.vz-sp{margin-left:10px}';
  document.head.appendChild(css);

  function cerrar() { var o = document.getElementById('vz-ov'); if (o) o.remove(); }
  function modal(titulo) {
    cerrar(); var o = el('div'); o.id = 'vz-ov'; var b = el('div'); b.id = 'vz-box'; b.appendChild(el('h3', 0, titulo)); o.appendChild(b);
    o.addEventListener('click', function (e) { if (e.target === o) cerrar(); });
    document.body.appendChild(o); return b;
  }

  /* ---------- constructor de números ---------- */
  function constructor(n) {
    var b = modal('🧪 Constructor de números'), d = []; for (var i = 0; i < n; i++) d.push(0);
    var sel = -1;
    b.appendChild(el('p', 0, 'Toca ▲ y ▼ para cambiar cada cifra. Toca una cifra para ver cuánto vale.'));
    var gr = el('div', 'vz-gr'), up = el('div', 'vz-row'), dg = el('div', 'vz-row'), dn = el('div', 'vz-row'), lb = el('div', 'vz-row');
    var gs = [['m', 'MILLONES'], ['k', 'MILES'], ['u', 'UNIDADES']].map(function (g) {
      var cnt = 0; for (var i = 0; i < n; i++) if (grupo(i, n) === g[0]) cnt++;
      if (!cnt) return null; var s = el('span', 0, g[1]); s.style.flex = String(cnt); s.style.background = COL[g[0]]; return s; }).filter(Boolean);
    gs.forEach(function (s) { gr.appendChild(s); });
    var cols = [];
    for (var i = 0; i < n; i++) (function (i) {
      var a = el('div', 'vz-col'), bu = el('button', 'vz-st', '▲'), bd = el('button', 'vz-st', '▼'), x = el('div', 'vz-dg', '0');
      x.style.borderColor = colDe(i, n); x.style.background = '#fff';
      bu.onclick = function () { d[i] = (d[i] + 1) % 10; sel = i; pinta(); }; bd.onclick = function () { d[i] = (d[i] + 9) % 10; sel = i; pinta(); }; x.onclick = function () { sel = i; pinta(); };
      var c1 = el('div', 'vz-col'); c1.appendChild(bu); up.appendChild(c1);
      var c2 = el('div', 'vz-col'); c2.appendChild(x); dg.appendChild(c2);
      var c3 = el('div', 'vz-col'); c3.appendChild(bd); dn.appendChild(c3);
      var c4 = el('div', 'vz-col'); c4.appendChild(el('div', 'vz-lab', ABR7[i + (7 - n)])); lb.appendChild(c4);
      cols.push(x);
    })(i);
    var big = el('div', 'vz-big'), pl = el('div', 'vz-pal'), de = el('div', 'vz-desc'), inf = el('div', 'vz-info');
    [gr, up, dg, dn, lb, big, pl, de, inf].forEach(function (e) { b.appendChild(e); });
    function pinta() {
      var v = +d.join(''), partes = [];
      cols.forEach(function (x, i) { x.textContent = d[i]; x.className = 'vz-dg' + (i === sel ? ' sel' : ''); });
      big.textContent = fmt(v); pl.textContent = pal(v);
      for (var i = 0; i < n; i++) if (d[i]) partes.push(fmt(d[i] * Math.pow(10, n - 1 - i)));
      de.textContent = v ? partes.join(' + ') + ' = ' + fmt(v) : 'Mueve las flechas para armar un número';
      if (sel < 0) inf.textContent = '👆 Toca una cifra para ver su valor.';
      else { var val = d[sel] * Math.pow(10, n - 1 - sel); inf.textContent = 'El ' + d[sel] + ' está en las ' + LUG7[sel + (7 - n)] + (d[sel] ? ' y vale ' + fmt(val) + '.' : ': el cero guarda el lugar.'); }
    }
    var ac = el('div', 'vz-acc'), r = el('button', 'vz-b a', '🎲 Número al azar'), z = el('button', 'vz-b c', '↺ Borrar'), cl = el('button', 'vz-b', '✔ Listo');
    r.onclick = function () { for (var i = 0; i < n; i++) d[i] = Math.floor(Math.random() * 10); if (!d[0]) d[0] = 1 + Math.floor(Math.random() * 9); sel = -1; pinta(); };
    z.onclick = function () { for (var i = 0; i < n; i++) d[i] = 0; sel = -1; pinta(); }; cl.onclick = cerrar;
    ac.appendChild(r); ac.appendChild(z); ac.appendChild(cl); b.appendChild(ac); pinta();
  }

  /* ---------- comparador cifra por cifra ---------- */
  function comparador(n) {
    var b = modal('🔍 Comparador cifra por cifra'), A, B, j;
    b.appendChild(el('p', 0, 'Se mira de izquierda a derecha. La primera cifra distinta decide cuál número es mayor.'));
    var ra = el('div', 'vz-row'), rb = el('div', 'vz-row'), msg = el('div', 'vz-info'), ac = el('div', 'vz-acc');
    [ra, rb, msg, ac].forEach(function (e) { b.appendChild(e); });
    var paso = el('button', 'vz-b a', '🔍 Mirar siguiente cifra'), otro = el('button', 'vz-b c', '🎲 Otro ejemplo'), cl = el('button', 'vz-b', '✔ Listo');
    ac.appendChild(paso); ac.appendChild(otro); ac.appendChild(cl); cl.onclick = cerrar;
    function nuevo() {
      var k = 1 + Math.floor(Math.random() * (n - 3)), a = [], i;
      for (i = 0; i < n; i++) a.push(i === 0 ? 1 + Math.floor(Math.random() * 9) : Math.floor(Math.random() * 10));
      var c = a.slice(); c[k] = (a[k] + 1 + Math.floor(Math.random() * 8)) % 10;
      for (i = k + 1; i < n; i++) c[i] = Math.floor(Math.random() * 10);
      A = a.join(''); B = c.join(''); j = -1; paso.disabled = false;
      [ra, rb].forEach(function (r, q) { r.innerHTML = ''; var s = q ? B : A;
        for (var i = 0; i < n; i++) { var x = el('div', 'vz-n', s[i]); x.id = 'vzc' + q + '_' + i; if ((n - i) % 3 === 0 && i > 0) x.className += ' vz-sp'; r.appendChild(x); } });
      msg.textContent = '👆 Pulsa «Mirar siguiente cifra».';
    }
    paso.onclick = function () {
      j++; var x = A[j], y = B[j], q;
      for (q = 0; q < 2; q++) document.getElementById('vzc' + q + '_' + j).className += (x === y ? ' eq' : ' df');
      if (x === y) { msg.textContent = 'Cifra ' + (j + 1) + ': ' + x + ' y ' + y + '. ¡Son iguales! Seguimos a la derecha.'; }
      else { var mayor = +x > +y; msg.textContent = 'Cifra ' + (j + 1) + ': ' + x + ' y ' + y + '. ¡Son diferentes! ' + fmt(A) + (mayor ? ' > ' : ' < ') + fmt(B) + '.'; paso.disabled = true; }
    };
    otro.onclick = nuevo; nuevo();
  }

  /* ---------- botón dentro de la lectura ---------- */
  function revisa() {
    var st = document.getElementById('stage'); if (!st || !st.dataset) return;
    var tipo = C.mapa[st.dataset.slide], hay = st.querySelector('.vz-btn'), listo = st.querySelector('.v38-pasos, .v27-ex');
    if (!tipo || !listo) { if (hay) hay.remove(); return; }   // solo se ofrece cuando ya se ve la explicación
    if (hay) return;
    var btn = el('button', 'vz-btn', tipo === 'cons' ? '🧪 Pruébalo tú: arma números' : '🔍 Pruébalo tú: compara números');
    btn.onclick = function () { (tipo === 'cons' ? constructor : comparador)(C.n); };
    var ref = st.querySelector('.v27-ex, .v38-pasos'); if (ref && ref.parentNode) ref.parentNode.insertBefore(btn, ref); else st.appendChild(btn);
  }
  function init() {
    revisa(); var st = document.getElementById('stage');
    if (st && window.MutationObserver) new MutationObserver(function () { revisa(); }).observe(st, { childList: true, attributes: true, attributeFilter: ['data-slide'] });
    setInterval(revisa, 1200);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else setTimeout(init, 300);
})();
