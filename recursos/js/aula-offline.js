/* Panel «Usar sin internet»: una tarjeta por período para guardar sus clases en el equipo y abrirlas sin conexión.
   Solo funciona cuando la página se abre por internet (https). Con la copia descargada (archivos) ya funciona sin internet. */
(function () {
  'use strict';
  var CACHE = 'aula-offline-v1', btn = document.getElementById('verOffline'), box = document.getElementById('offPanel');
  if (!btn || !box) return;
  var ZIP = 'https://github.com/luiscaceres2586-lang/Clases/archive/refs/heads/main.zip';
  var ok = 'serviceWorker' in navigator && window.caches && /^https?:/.test(location.protocol), man = null, ocupado = false;
  var TEMAS = { 1: ['#2f6bff', '#1d4fd8', '🌱'], 2: ['#16a34a', '#0f7a37', '🚀'], 3: ['#f59e0b', '#c76d00', '🔭'], 4: ['#8b5cf6', '#6233c9', '🏆'] };
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function mb(b) { return (b / 1048576).toFixed(b > 5e7 ? 0 : 1) + ' MB'; }
  function nombre(k) { var p = k.split('-'); return (p[1] === 'aritmetica' ? '🔢 Aritmética ' : '💻 Tecnología ') + p[2] + '°'; }
  function abs(u) { return new URL(u, new URL('.', location.href)).href; }
  function claves(n) { return Object.keys(man.cursos).filter(function (k) { return k.split('-')[0] === String(n); }); }
  function lista(n) { var v = {}, a = man.nucleo.slice(); claves(n).forEach(function (k) { a = a.concat(man.cursos[k]); }); a.forEach(function (i) { v[i.u] = i; }); return Object.keys(v).map(function (u) { return v[u]; }); }
  function peso(a) { return a.reduce(function (s, i) { return s + i.s; }, 0); }
  function cuantos(a) {
    return caches.open(CACHE).then(function (c) { return Promise.all(a.map(function (i) { return c.match(abs(i.u), { ignoreSearch: true }); })).then(function (r) { return { n: r.filter(Boolean).length, t: a.length }; }); });
  }
  function guardar(a, fill, txt) {
    var hecho = 0, fallos = 0, sig = 0;
    return caches.open(CACHE).then(function (c) {
      function uno() {
        if (sig >= a.length) return; var i = a[sig++];
        return fetch(abs(i.u), { cache: 'reload' }).then(function (r) { if (!r.ok) throw 0; return c.put(abs(i.u), r); })
          .catch(function () { fallos++; }).then(function () { hecho++; var p = Math.round(100 * hecho / a.length); fill.style.width = p + '%'; txt.textContent = p + '% · ' + hecho + ' de ' + a.length + ' archivos'; return uno(); });
      }
      return Promise.all([uno(), uno(), uno()]);
    }).then(function () { return fallos; });
  }
  function tarjeta(n, per) {
    var t = TEMAS[n], ks = claves(n), listo = ks.length > 0, a = listo ? lista(n) : [];
    var c = el('article', 'off-card' + (listo ? '' : ' pronto')); c.style.setProperty('--c', t[0]); c.style.setProperty('--c2', t[1]);
    var top = el('div', 'off-top'); top.appendChild(el('span', 'off-num', String(n)));
    var tt = el('div', 'off-tt'); tt.appendChild(el('b', '', 'Período ' + n)); top.appendChild(tt);
    tt.appendChild(el('span', 'off-tag', !listo ? '🔜 Pronto' : (n === per ? '⭐ En curso' : '✔ Disponible'))); c.appendChild(top);
    var body = el('div', 'off-body');
    if (!listo) { body.appendChild(el('p', 'off-vacio', t[2] + ' Las clases de este período se publicarán pronto.')); c.appendChild(body); return c; }
    var ul = el('ul', 'off-cur'); ks.forEach(function (k) { ul.appendChild(el('li', '', nombre(k))); }); body.appendChild(ul);
    body.appendChild(el('div', 'off-size', '📦 ' + mb(peso(a)) + ' · ' + ks.length + (ks.length === 1 ? ' curso' : ' cursos')));
    var est = el('div', 'off-est', 'Revisando…'), bar = el('div', 'off-bar'), fill = el('i'), pr = el('small', 'off-pr'); bar.appendChild(fill);
    var b = el('button', 'btn', '📥 Descargar período ' + n); b.type = 'button';
    function estado() {
      cuantos(a).then(function (r) {
        var lleno = r.n === r.t; est.className = 'off-est' + (lleno ? ' ok' : '');
        est.textContent = lleno ? '✅ Listo: ya funciona sin internet' : (r.n ? '⬇ Falta guardar ' + (r.t - r.n) + ' de ' + r.t + ' archivos' : '⬇ Aún no está en este equipo');
        b.textContent = lleno ? '🔄 Actualizar período ' + n : (r.n ? '📥 Completar período ' + n : '📥 Descargar período ' + n);
      });
    }
    b.addEventListener('click', function () {
      if (ocupado) { est.textContent = '⏳ Espera: hay otra descarga en curso'; return; }
      ocupado = true; b.disabled = true; bar.style.display = 'block'; fill.style.width = '0%'; est.className = 'off-est'; est.textContent = 'Descargando…';
      guardar(a, fill, pr).then(function (f) {
        ocupado = false; b.disabled = false; bar.style.display = 'none'; pr.textContent = ''; estado();
        if (f) { est.className = 'off-est mal'; est.textContent = '⚠️ ' + f + ' archivo(s) no se pudieron guardar. Revisa tu internet y vuelve a intentarlo.'; }
      });
    });
    body.appendChild(est); body.appendChild(bar); body.appendChild(pr); body.appendChild(b); c.appendChild(body); estado();
    return c;
  }
  function pintar() {
    box.innerHTML = '';
    var h = el('div', 'off-head'); h.appendChild(el('h3', '', '📥 Descargas para usar sin internet')); box.appendChild(h);
    if (!ok) { h.appendChild(el('p', '', location.protocol === 'file:' ? 'Estás usando la copia descargada: ya funciona sin internet. No necesitas guardar nada.' : 'Este navegador no permite guardar las clases para usarlas sin internet. Usa Chrome o Edge.')); return; }
    h.appendChild(el('p', '', 'Elige un período y toca el botón. Se guarda UNA vez, con internet, y después abre aunque se vaya la señal.'));
    var z = el('div', 'off-zip'), zt = el('div', 'off-t'); zt.appendChild(el('b', '', '🗂️ ¿Prefieres todo el aula en una carpeta?'));
    zt.appendChild(el('small', '', 'Descarga el ZIP completo, descomprímelo y abre index.html con doble clic.'));
    var za = el('a', 'btn sec', '⬇ Descargar ZIP completo'); za.href = ZIP; za.rel = 'noopener'; z.appendChild(zt); z.appendChild(za); box.appendChild(z);
    var cargando = el('p', 'off-cargando', 'Buscando las clases…'); box.appendChild(cargando);
    fetch('offline-manifest.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (m) {
      man = m; cargando.remove(); var per = Number((window.AULA_CONFIG || {}).PERIODO_ACTUAL || 1), g = el('div', 'off-grid');
      [1, 2, 3, 4].forEach(function (n) { g.appendChild(tarjeta(n, per)); }); box.appendChild(g);
    }).catch(function () { cargando.textContent = 'No pude leer la lista de clases. Conéctate a internet e inténtalo otra vez.'; });
  }
  function abrir(a) { box.hidden = !a; btn.setAttribute('aria-expanded', String(a)); if (a) { pintar(); try { box.scrollIntoView({ behavior: 'smooth' }); } catch (e) {} } }
  btn.addEventListener('click', function () { abrir(box.hidden); });
  if (/sin-internet/.test(location.hash)) abrir(true);
})();
