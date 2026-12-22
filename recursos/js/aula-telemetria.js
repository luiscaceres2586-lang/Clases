/* ===========================================================================
   TELEMETRÍA DE LA CLASE (para el Centro de control del docente) + CLASES PAUSADAS
   Mide, por estudiante y por semana: tiempo activo en pantalla, veces que salió de la pestaña,
   tiempo fuera, veces que abrió la clase e intentos / vidas / mejor nota (leídos del avance de la clase).
   No guarda nada más: ni lo que escribe ni lo que responde.
   También consulta si el docente pausó esta clase y muestra el aviso del profe.
   =========================================================================== */
(function () {
  'use strict';
  var m = location.pathname.match(/semana(\d+)_(mat|tec)(\d)_p(\d)(?:[^/]*)\.html$/);
  if (!m) return;
  var sem = +m[1], mat = m[2], gr = m[3], per = m[4], stem = 'semana' + sem + '_' + mat + gr + '_p' + per;
  var KS = 'aula_sesion_v1', D = document, LS, SS;
  try { LS = window.localStorage; SS = window.sessionStorage; LS.getItem('x'); } catch (e) { return; }
  function ses() { try { var s = JSON.parse(LS.getItem(KS)); return (s && s.token && s.api) ? s : null; } catch (e) { return null; } }
  function llamar(accion, datos, opc) {
    var s = ses(); if (!s) return Promise.reject(new Error('sin-sesion'));
    return fetch(s.api, { method: 'POST', keepalive: !!(opc && opc.keepalive), headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(Object.assign({ accion: accion, token: s.token }, datos || {})) }).then(function (r) { return r.json(); })
      .then(function (j) { if (!j || j.ok !== true) throw new Error((j && j.error) || 'error'); return j; });
  }

  /* ---------- 1) clase pausada por el docente / aviso ---------- */
  function configurar(c) {
    if (!c) return;
    if (c.aviso && !SS.getItem('aula_aviso:' + c.aviso)) {
      try { SS.setItem('aula_aviso:' + c.aviso, '1'); } catch (e) {}
      var b = D.createElement('div'); b.setAttribute('role', 'status');
      b.style.cssText = 'position:fixed;left:50%;top:70px;translate:-50% 0;z-index:2147483500;max-width:min(560px,92vw);padding:10px 18px;border-radius:16px;border:3px solid #fff;background:linear-gradient(180deg,#ffd84a,#ff9d00);color:#3a2200;font:900 1rem Nunito,system-ui,sans-serif;box-shadow:0 8px 24px #0006;text-align:center;cursor:pointer';
      b.textContent = '📢 ' + c.aviso; b.onclick = function () { b.remove(); };
      D.body.appendChild(b); setTimeout(function () { b.remove(); }, 9000);
    }
    if ((c.bloqueadas || []).indexOf(stem) < 0 || D.getElementById('aula-pausa')) return;
    var o = D.createElement('div'); o.id = 'aula-pausa';
    o.style.cssText = 'position:fixed;inset:0;z-index:2147483600;display:grid;place-items:center;padding:20px;background:linear-gradient(180deg,#2f8cff,#9fdcff);font-family:Nunito,system-ui,sans-serif';
    o.innerHTML = '<div style="max-width:420px;text-align:center;background:#fff;border:5px solid #ffd54a;border-radius:26px;padding:26px;color:#14235c;box-shadow:0 10px 0 #1577c4"><div style="font-size:3.2rem">🔒</div><h2 style="margin:6px 0">Esta clase está en pausa</h2><p style="font-weight:700">Tu profe la abrirá pronto. Mientras tanto, practica otra misión.</p><button style="font:900 1.1rem Nunito,system-ui;padding:12px 22px;border:0;border-radius:16px;background:linear-gradient(180deg,#ffd84a,#ff9d00);box-shadow:0 5px 0 #b86a00;cursor:pointer">🗺️ Volver al mapa</button></div>';
    o.querySelector('button').onclick = function () { location.href = 'index_' + (mat === 'mat' ? 'aritmetica' : 'tecnologia') + gr + '_p' + per + '.html'; };
    D.body.appendChild(o);
  }
  function consultarConfig() {
    var s = ses(), api = (s && s.api) || (window.AULA_CONFIG || {}).API_URL; if (!api) return;
    try { var c = JSON.parse(SS.getItem('aula_cfg') || 'null'); if (c && Date.now() - c.t < 60000) { configurar(c.d); return; } } catch (e) {}
    fetch(api, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ accion: 'config' }) })
      .then(function (r) { return r.json(); }).then(function (j) { if (j && j.ok) { try { SS.setItem('aula_cfg', JSON.stringify({ t: Date.now(), d: j })); } catch (e) {} configurar(j); } }).catch(function () {});
  }

  /* ---------- 2) telemetría ---------- */
  function iniciar() {
    consultarConfig();
    var s0 = ses(); if (!s0) return;
    var usr = String(s0.apodo || s0.id || 'x'), LK = 'aula_tele_v1:' + stem + ':' + usr;
    var T; try { T = JSON.parse(LS.getItem(LK)); } catch (e) { T = null; }
    T = T && typeof T === 'object' ? T : {};
    ['s', 'a', 'am', 'o'].forEach(function (k) { T[k] = +T[k] || 0; });
    T.f = T.f || Date.now();
    if (!SS.getItem('aula_tele_o:' + stem)) { try { SS.setItem('aula_tele_o:' + stem, '1'); } catch (e) {} T.o++; }
    var ultInput = Date.now(), fuera = false, desde = 0, sucio = true, enviado = '';
    function toque() { ultInput = Date.now(); }
    ['pointerdown', 'keydown', 'touchstart', 'wheel', 'scroll'].forEach(function (ev) { addEventListener(ev, toque, { passive: true, capture: true }); });
    addEventListener('pointermove', function () { if (Date.now() - ultInput > 4000) toque(); }, { passive: true });
    function salida() { if (!fuera) { fuera = true; desde = Date.now(); T.a++; sucio = true; } }
    function regreso() { if (fuera) { fuera = false; T.am += Math.round((Date.now() - desde) / 1000); sucio = true; } }
    D.addEventListener('visibilitychange', function () { if (D.hidden) salida(); else if (D.hasFocus()) regreso(); });
    addEventListener('blur', function () { setTimeout(function () { if (!D.hasFocus()) salida(); }, 120); });
    addEventListener('focus', function () { if (!D.hidden) regreso(); });
    /* cada segundo: cuenta tiempo ACTIVO (pestaña visible, con foco y con movimiento en el último minuto) */
    setInterval(function () { if (!D.hidden && D.hasFocus() && Date.now() - ultInput < 60000) { T.s++; sucio = true; } }, 1000);

    /* intentos, vidas y mejor nota: se leen del avance que ya guarda la clase */
    function estadoClase() {
      var out = {};
      try {
        for (var i = 0; i < LS.length; i++) {
          var k = LS.key(i);
          if (!(k.indexOf('aula:' + stem + ':') === 0 || new RegExp('^' + mat + '_' + gr + '_\\d+_p' + per + '_s' + sem + '_.+_data$').test(k))) continue;
          var o = JSON.parse(LS.getItem(k)); if (!o || typeof o !== 'object') continue;
          if (typeof o.intentos === 'number') out.i = Math.max(out.i || 0, o.intentos);
          if (typeof o.vidasUsadas === 'number') out.v = Math.max(out.v || 0, o.vidasUsadas);
          if (typeof o.mejorNota === 'number') out.mn = Math.max(out.mn || 0, Math.round(o.mejorNota * 10) / 10);
          var h = o.historialIntentos || o.historial;
          if (Array.isArray(h) && h.length) out.h = h.slice(-12).map(function (x) { var n = x && typeof x === 'object' ? (x.nota != null ? x.nota : x.n) : x; n = parseFloat(n); return isFinite(n) ? Math.round(n * 10) / 10 : 0; });
        }
      } catch (e) {}
      return out;
    }
    function paquete() {
      if (fuera) { /* lo que lleva fuera hasta ahora también cuenta */ }
      var o = Object.assign({ s: T.s, a: T.a, am: T.am + (fuera ? Math.round((Date.now() - desde) / 1000) : 0), o: T.o, f: T.f, u: Date.now() }, estadoClase());
      return o;
    }
    function enviar(urgente) {
      var p = paquete(), firma = JSON.stringify([p.s, p.a, p.am, p.o, p.i, p.v, p.mn, (p.h || []).join()]);
      try { LS.setItem(LK, JSON.stringify(T)); } catch (e) {}
      if (firma === enviado) return;
      var k = {}; k['' + sem] = JSON.stringify(p);
      llamar('estadoGuardar', { clave: 't.' + mat + gr + '_p' + per, datos: JSON.stringify({ n: String(s0.nombre || s0.apodo || ''), k: k }), merge: true }, { keepalive: !!urgente })
        .then(function () { enviado = firma; }).catch(function () {});
    }
    /* se parte de lo MÁS ALTO entre este equipo y lo que ya guardó el servidor (por si usó otro dispositivo) */
    llamar('estadoCargar', { clave: 't.' + mat + gr + '_p' + per }).then(function (j) {
      var rec = j.datos ? JSON.parse(j.datos) : null, w = rec && rec.k && rec.k['' + sem] ? JSON.parse(rec.k['' + sem]) : null;
      if (w) { ['s', 'a', 'am', 'o'].forEach(function (x) { if (+w[x] > T[x]) T[x] = +w[x]; }); if (w.f && w.f < T.f) T.f = w.f; }
    }).catch(function () {}).then(function () { setTimeout(function () { enviar(false); }, 8000); setInterval(function () { if (!D.hidden || sucio) enviar(false); sucio = false; }, 45000); });
    addEventListener('pagehide', function () { regreso(); enviar(true); });
    D.addEventListener('visibilitychange', function () { if (D.hidden) enviar(true); });
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
