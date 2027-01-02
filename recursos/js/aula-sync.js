/* ===========================================================================
   AULA ONLINE · SINCRONIZACIÓN v6   (Profe Luis · Colegio Simón Bolívar)
   Guarda el avance de cada estudiante EN LÍNEA (Google Sheets) y lo recupera
   en cualquier computador o celular, sin tocar la lógica de cada clase.

   Cómo se usa: una sola línea, como PRIMERA etiqueta dentro de <head> de
   cada índice de curso y de cada clase (semana):
        <script src="../aula-sync.js?v=20270101b"></script>

   Qué hace:
   · Lee la sesión que el estudiante abrió en la portada (apodo + PIN).
   · Clase: al abrir, trae su avance del servidor; mientras trabaja, copia al
     servidor (cada ~15 s y al salir) todo lo que la clase guarda en el
     navegador. Si no hay internet, la clase sigue y se sincroniza al volver.
   · Índice del curso: entra solo con la sesión del Aula (sin otro registro) y
     trae el avance de todas las semanas para mostrar notas y progreso.
   · Si la clase define window.AULA_RESUMEN() → {materia, semana, avance,
     aciertos, preguntas, nota}, ese resumen llena la hoja "Notas y avance".

   Compatibilidad: AulaOnline.sesion/actividad/guardar/cargar (del puente anterior).
   Nunca rompe la clase: si algo falla, la clase funciona como antes (local).
   =========================================================================== */
(function () {
  'use strict';
  var KS = 'aula_sesion_v1', LS, SS;
  try { LS = window.localStorage; SS = window.sessionStorage; LS.getItem('x'); } catch (e) { return; }
  var _set = Storage.prototype.setItem;
  function leer(k) { try { return LS.getItem(k); } catch (e) { return null; } }
  function escribir(k, v) { try { _set.call(LS, k, v); } catch (e) {} }
  function quitar(k) { try { LS.removeItem(k); } catch (e) {} }
  function ses() { try { var s = JSON.parse(leer(KS)); return (s && s.token && s.api) ? s : null; } catch (e) { return null; } }

  /* ---------- llamadas al servidor ---------- */
  function llamar(accion, datos, op) {
    var s = ses(); op = op || {};
    if (!s) return Promise.reject(Object.assign(new Error('sin-sesion'), { codigo: 'sesion' }));
    var cuerpo = JSON.stringify(Object.assign({ accion: accion, token: s.token }, datos || {}));
    if (cuerpo.length > 59000) return Promise.reject(Object.assign(new Error('Solicitud demasiado grande'), { codigo: 'tamano' }));
    function una(k) {
      var ctrl = ('AbortController' in window) ? new AbortController() : null;
      var tm = setTimeout(function () { if (ctrl) ctrl.abort(); }, op.timeout || 30000);
      /* keepalive solo admite ~64 KB: si cabe, la petición sobrevive al cierre de la pestaña */
      return fetch(s.api, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, keepalive: !!op.keepalive && cuerpo.length < 55000,
        body: cuerpo, signal: ctrl ? ctrl.signal : undefined })
        .then(function (r) { return r.json(); })
        .then(function (j) { clearTimeout(tm); if (!j || j.ok !== true) { var e = new Error((j && j.error) || 'error'); e.codigo = j && j.codigo; throw e; } return j; })
        .catch(function (e) {
          clearTimeout(tm);
          /* servidor "ocupado" (muchos a la vez): no se ejecutó nada, así que es seguro esperar un rato al azar y repetir */
          if (e && e.codigo === 'ocupado' && k < 5 && !op.keepalive) return new Promise(function (ok) { setTimeout(ok, 1200 + Math.random() * 1800 * k); }).then(function () { return una(k + 1); });
          throw e;
        });
    }
    return una(1);
  }

  var S = ses();
  /* ---------- compatibilidad con el puente anterior ---------- */
  window.AulaOnline = {
    sesion: function () { var s = ses(); return s ? { apodo: s.apodo, grupo: s.grupo, grado: s.grado } : null; },
    actividad: function (mundo, clave, puntos) { return llamar('actividad', { mundo: mundo, clave: clave, puntos: puntos }).catch(function () { return { ok: false, otorgado: 0 }; }); },
    guardar: function (clave, objeto) { return llamar('estadoGuardar', { clave: 'c.' + clave, datos: JSON.stringify({ k: { obj: JSON.stringify(objeto) } }) }).catch(function () { return { ok: false }; }); },
    cargar: function (clave) { return llamar('estadoCargar', { clave: 'c.' + clave }).then(function (j) { var r = j.datos ? JSON.parse(j.datos) : null; return r && r.k && r.k.obj ? JSON.parse(r.k.obj) : null; }).catch(function () { return null; }); }
  };
  /* Equipos de pocos recursos: sin desenfoques de vidrio ni fondos en movimiento */
  try { var liv = document.createElement('style'); liv.textContent = '*,*::before,*::after{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}@media (pointer:fine){.jf-escena::before{animation:none!important}}'; (document.head || document.documentElement).appendChild(liv); } catch (e) {}
  /* Nota del intento en curso (tras usar una vida), en pequeño bajo la nota que se conserva */
  setInterval(function () {
    try {
      var h = document.querySelector('.am-nota') || document.getElementById('hud-nota'); if (!h || typeof calcIntento !== 'function') return;
      var r = h.getBoundingClientRect(), b = document.getElementById('nota-intento');
      if (!(((st.vidasUsadas || 0) > 0 || (st.intentos > 1 && calcTotal() > calcIntento() + .001)) && !st.notaAjustada && r.width)) { if (b) b.remove(); return; }
      if (!b) {
        b = document.createElement('small'); b.id = 'nota-intento';
        b.style.cssText = 'position:absolute;left:50%;bottom:-9px;transform:translateX(-50%);white-space:nowrap;font:800 9px/1.1 system-ui,sans-serif;background:#1b1446;color:#fff;border:1px solid #ffd54a;border-radius:99px;padding:1px 8px;pointer-events:none;z-index:2147482000';
        h.appendChild(b);
      }
      if (b.parentNode !== h) h.appendChild(b);
      h.style.overflow = 'visible'; if (getComputedStyle(h).position === 'static') h.style.position = 'relative';
      var t = 'Intento ' + (st.intentos || 1) + ': ' + calcIntento().toFixed(1);
      if (b.textContent !== t) b.textContent = t;
    } catch (e) {}
  }, 700);
  if (!S) { window.AulaSync = { activo: false, sesion: function () { return null; } }; return; }

  var nombreReal = function () { var s = ses() || S; return s.nombre || s.apodo || ''; };
  window.AulaSync = { activo: true, nombre: nombreReal, sesion: function () { var s = ses(); return s ? { id: s.id, apodo: s.apodo, nombre: s.nombre || s.apodo, grupo: s.grupo, grado: s.grado, avatar: s.avatar } : null; } };

  /* ---------- identidad de esta página ---------- */
  var stem = decodeURIComponent((location.pathname.split('/').pop() || 'index').replace(/\.html?$/i, '')).replace(/[^A-Za-z0-9_.-]/g, '_').slice(0, 44);
  var rol = /^index/i.test(stem) ? 'indice' : 'leccion';
  var claveL = 'l.' + stem, claveI = 'i.' + stem;
  var dev = leer('aula_dev'); if (!dev) { dev = Math.random().toString(36).slice(2, 10); escribir('aula_dev', dev); }
  var normal = function (t) { return String(t || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '_'); };

  /* ---------- aviso visual pequeño ---------- */
  var chip = null, chipT;
  function aviso(txt, tipo, ms) {
    try {
      if (!chip) {
        chip = document.createElement('div');
        chip.setAttribute('role', 'status');
        chip.style.cssText = 'position:fixed;left:10px;bottom:10px;z-index:2147483000;padding:5px 11px;border-radius:999px;font:700 12px/1.2 system-ui,sans-serif;color:#fff;background:#1d4fd8;box-shadow:0 2px 8px rgba(0,0,0,.35);opacity:0;transition:opacity .25s;pointer-events:none';
        (document.body || document.documentElement).appendChild(chip);
      }
      chip.textContent = txt; chip.style.background = tipo === 'mal' ? '#c2410c' : tipo === 'ok' ? '#15803d' : '#1d4fd8';
      chip.style.opacity = '1'; clearTimeout(chipT); if (ms) chipT = setTimeout(function () { chip.style.opacity = '0'; }, ms);
    } catch (e) {}
  }
  var velo = null;
  function veloOn(txt) {
    try {
      velo = document.createElement('div');
      velo.style.cssText = 'position:fixed;inset:0;z-index:2147483600;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:14px;background:rgba(8,18,50,.93);color:#fff;font:800 18px system-ui,sans-serif;text-align:center';
      velo.innerHTML = '<div style="width:46px;height:46px;border:5px solid rgba(255,255,255,.25);border-top-color:#ffd23f;border-radius:50%;animation:aulaspin .8s linear infinite"></div><div id="aulavt">' + txt + '</div><style>@keyframes aulaspin{to{transform:rotate(360deg)}}</style>';
      document.documentElement.appendChild(velo);
    } catch (e) {}
  }
  function veloOff() { try { if (velo && velo.parentNode) velo.parentNode.removeChild(velo); } catch (e) {} velo = null; }

  /* ---------- claves sucias (cambios aún no enviados) ---------- */
  var KD = 'aula_dirty:' + claveL;
  function sucias() { try { var a = JSON.parse(leer(KD) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function guardarSucias(a) { if (a.length) escribir(KD, JSON.stringify(a)); else quitar(KD); }
  var estabaSucio = sucias().length > 0;
  var hidratando = false, duranteHidratacion = {}, enVuelo = false, timer = null, fin = false;
  var bloqueado = false;      // la página está por recargarse con el avance recuperado: no dejar que lo pise
  var sinHidratar = false;    // no pude consultar el servidor: no subir nada que lo pueda pisar

  /* ---------- espejo: observar lo que la clase guarda ---------- */
  if (rol === 'leccion') {
    Storage.prototype.setItem = function (k) {
      if (bloqueado && this === window.localStorage && String(k).indexOf('aula_') !== 0) return;
      var r = _set.apply(this, arguments);
      try { if (this === window.localStorage) notar(String(k)); } catch (e) {}
      return r;
    };
  }
  /* firma de una nota: si cambia la nota, el avance o «completada», se envía enseguida (no hay que esperar 15 s) */
  var ultFirma = {};
  function firma(v) { try { var o = JSON.parse(v), p = o.porcentajeAvance != null ? o.porcentajeAvance : o.porcentaje; return String(o.nota) + '|' + String(p) + '|' + (o.completada ? 1 : 0); } catch (e) { return null; } }
  try { for (var ii = 0; ii < LS.length; ii++) { var kk = LS.key(ii); if (kk && /_(data|resumen)$/.test(kk)) ultFirma[kk] = firma(leer(kk)); } } catch (e) {}
  function notar(k) {
    if (k.indexOf('aula_') === 0 || fin) return;
    if (hidratando) { duranteHidratacion[k] = 1; return; }
    var a = sucias(); if (a.indexOf(k) < 0) { a.push(k); guardarSucias(a); }
    var rapido = false;
    if (/_(data|resumen)$/.test(k)) { var f = firma(leer(k)); if (f && f !== ultFirma[k]) { ultFirma[k] = f; rapido = true; } }
    programar(rapido ? 1200 : 2000);      // cada cambio de diapositiva se guarda en ~2 s (antes hasta 15 s)
  }
  var venceEn = 0;
  var ultEnvio = 0, GAP = 5000;          // como mínimo 5 s entre dos envíos (muchos estudiantes a la vez)
  function programar(ms) {
    if (fin) return;
    var espera = ms || 8000;
    if (espera < 5000) espera = Math.max(espera, ultEnvio + GAP - Date.now());   // respeta la pausa mínima desde el último envío
    espera += Math.random() * (espera < 5000 ? 1500 : 5000);   // 30 celulares no envían en el mismo instante
    var vence = Date.now() + espera;
    if (timer && venceEn <= vence) return;            // ya hay un envío programado que llega antes
    clearTimeout(timer); venceEn = vence;
    timer = setTimeout(function () { timer = null; venceEn = 0; empujar(false); }, espera);
  }

  /* estado visible para depurar y para mostrar «pendiente» */
  var fallos = 0, ultimoOk = 0, ultimoError = '', bloqueadas = {};
  function peso(x) { return /_(data|resumen)$/.test(x) ? 0 : 1; }
  /* reparte las claves en grupos que caben en una petición (el servidor rechaza más de 60 000 caracteres) */
  function grupos(vals) {
    var orden = Object.keys(vals).sort(function (a, b) { return peso(a) - peso(b); }), out = [], act = {}, tam = 0, n = 0;
    orden.forEach(function (x) {
      var t = x.length + vals[x].length + 12;
      if (n && tam + t > 30000) { out.push(act); act = {}; tam = 0; n = 0; }
      act[x] = vals[x]; tam += t; n++;
    });
    if (n) out.push(act);
    return out;
  }
  function esRed(e) { return !(e && e.codigo) || e.codigo === 'ocupado' || e.codigo === 'servidor'; }

  /* Envío de «última hora» con sendBeacon: el navegador lo completa aunque la pestaña se cierre, y no se pierde
     si justo había otro envío en curso. Las claves siguen marcadas hasta que un envío normal lo confirme (repetirlo no daña: el servidor fusiona). */
  function salida() {
    if (pausado || hidratando || fin || bloqueado || sinHidratar) return;
    var claves = sucias(); if (!claves.length) return;
    var sx = ses(); if (!sx) return;
    var resumen = null; try { if (typeof window.AULA_RESUMEN === 'function') resumen = window.AULA_RESUMEN() || null; } catch (e) {}
    var vals = {}, ki = {};
    claves.forEach(function (x) { var v = leer(x); if (v !== null && v.length <= 30000) { vals[x] = v; if (/_(data|resumen)$/.test(x)) ki[x] = v; } });
    var gs = grupos(vals); if (!gs.length) return;
    var items = [{ clave: claveL, datos: JSON.stringify({ n: nombreReal(), k: gs[0] }), merge: true }];
    if (resumen) items[0].resumen = resumen;
    if (Object.keys(ki).length) items.push({ clave: claveI, datos: JSON.stringify({ n: nombreReal(), k: ki }), merge: true });
    var cuerpo = JSON.stringify({ accion: 'estadoGuardarLote', token: sx.token, items: items });
    if (cuerpo.length > 59000) return;
    var ok = false;
    try { if (navigator.sendBeacon) ok = navigator.sendBeacon(sx.api, new Blob([cuerpo], { type: 'text/plain;charset=utf-8' })); } catch (e) {}
    if (!ok) { try { fetch(sx.api, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: cuerpo }).catch(function () {}); } catch (e) {} }
  }

  function empujar(urgente) {
    if (pausado || hidratando || fin || bloqueado) return Promise.resolve();
    if (sinHidratar) return reintentar();
    if (enVuelo) { programar(2000); return Promise.resolve(); }
    var claves = sucias().filter(function (x) { return !(bloqueadas[x] && bloqueadas[x] > Date.now()); });
    var resumen = null;
    try { if (typeof window.AULA_RESUMEN === 'function') resumen = window.AULA_RESUMEN() || null; } catch (e) {}
    if (!claves.length) return Promise.resolve();
    var vals = {}, enviados = {};
    claves.forEach(function (x) { var v = leer(x); if (v !== null && v.length <= 30000) { vals[x] = v; enviados[x] = v; } });
    var ki = {};
    Object.keys(vals).forEach(function (x) { if (/_(data|resumen)$/.test(x)) ki[x] = vals[x]; });
    /* diapositiva actual y total (para la vista «en vivo» del docente); sale de lo que la clase ya guarda */
    if (resumen) {
      try {
        Object.keys(ki).forEach(function (x) {
          if (resumen.total) return; var o = JSON.parse(ki[x]), q = (o && o.slideActual != null) ? o : null;
          if (!q && o && typeof o === 'object') Object.keys(o).forEach(function (u) { if (!q && o[u] && typeof o[u] === 'object' && o[u].slideActual != null) q = o[u]; });
          if (q && q.totalSlides > 0) resumen = Object.assign({}, resumen, { slide: parseInt(q.slideActual, 10) || 0, total: parseInt(q.totalSlides, 10) || 0 });
        });
      } catch (e) {}
    }
    var gs = grupos(vals); if (!gs.length) gs = [{}];
    enVuelo = true; ultEnvio = Date.now(); pendiente(true); aviso('☁️ Guardando…', 'info');
    var xpTotal = 0, notaSrv = null, sinCabida = false;

    function enviar(idx) {
      if (idx >= gs.length) return Promise.resolve();
      var k = gs[idx], items = [{ clave: claveL, datos: JSON.stringify({ n: nombreReal(), k: k }), merge: true }];
      if (idx === 0) {
        if (resumen) items[0].resumen = resumen;
        if (Object.keys(ki).length) items.push({ clave: claveI, datos: JSON.stringify({ n: nombreReal(), k: ki }), merge: true });
      }
      return llamar('estadoGuardarLote', { items: items }, { keepalive: !!urgente && idx === 0 }).catch(function (e) {
        /* El avance no cabe o el servidor lo rechaza: la NOTA (resumen) debe llegar igual → envío ligero sin claves */
        if (e && !esRed(e) && e.codigo !== 'sesion' && idx === 0 && resumen) {
          return llamar('estadoGuardarLote', { items: [{ clave: claveL, datos: JSON.stringify({ n: nombreReal(), k: {} }), merge: true, resumen: resumen }] }, { keepalive: !!urgente })
            .then(function (j2) { sinCabida = true; return j2; });
        }
        throw e;
      }).then(function (j) {
        if (j.t && j.t[0]) escribir('aula_t:' + claveL, String(j.t[0]));
        if (idx === 0 && j.t && j.t[1]) escribir('aula_t:' + claveI, String(j.t[1]));
        if (j.avisos && j.avisos.length) sinCabida = true;
        xpTotal += j.xp || 0;
        if (j.notas && j.notas[0] && j.notas[0].nota != null) notaSrv = j.notas[0].nota;
        Object.keys(k).forEach(function (x) { if (!sinCabida) delete bloqueadas[x]; });
        if (sinCabida) Object.keys(k).forEach(function (x) { bloqueadas[x] = Date.now() + 10 * 60 * 1000; });
        return enviar(idx + 1);
      });
    }
    return enviar(0).then(function () {
      fallos = 0; ultimoOk = Date.now(); ultimoError = '';
      var ahora = sucias().filter(function (x) { return !(x in enviados) || leer(x) !== enviados[x] || (bloqueadas[x] && bloqueadas[x] > Date.now()); });
      guardarSucias(ahora);
      if (sinCabida) aviso('✅ Tu nota quedó guardada · ⚠️ el avance detallado de esta clase es muy grande', 'mal', 6000);
      else aviso(notaSrv != null ? ('☁️ Nota guardada: ' + Number(notaSrv).toFixed(1)) : '☁️ Avance guardado', 'ok', 2200);
      if (xpTotal > 0) aviso('⭐ ¡+' + xpTotal + ' XP por completar la clase!', 'ok', 4500);
    }).catch(function (e) {
      fallos++; ultimoError = (e && (e.codigo || e.message)) || 'error';
      if (e && e.codigo === 'sesion') { fin = true; aviso('⚠️ Tu sesión venció: entra de nuevo por la portada', 'mal'); }
      else if (esRed(e)) aviso('⚠️ Sin conexión · tu avance está a salvo en este equipo y se guardará al volver', 'mal');
      else if (ultimoError === 'ocupado') aviso('⏳ Pendiente de enviar · no cierres la clase', 'mal');
      else aviso('⚠️ No se pudo guardar (' + ultimoError + '). Avísale al profe', 'mal', 6000);
    }).then(function () {
      enVuelo = false; pendiente(false);
      if (fin) return;
      var queda = sucias().filter(function (x) { return !(bloqueadas[x] && bloqueadas[x] > Date.now()); });
      if (queda.length) {
        /* espera creciente con azar: 4 s, 8 s, 16 s … hasta 60 s (no saturar al servidor cuando hay muchos conectados) */
        var espera = fallos ? Math.min(60000, 4000 * Math.pow(2, fallos - 1)) * (0.8 + Math.random() * 0.4) : 15000;
        programar(espera);
      }
    });
  }
  /* Para el panel de la clase: pausar el envío (antes de borrar una nota) y enviar ya con respuesta real */
  var pausado = false;
  function libre() { return new Promise(function (ok) { var n = 0; (function ver() { if (!enVuelo || ++n > 200) return ok(); setTimeout(ver, 150); })(); }); }
  window.AulaSync.pausar = function (v) { pausado = !!v; if (pausado) { clearTimeout(timer); timer = null; venceEn = 0; return libre(); } return Promise.resolve(); };
  window.AulaSync.ahora = function () {
    pausado = false; clearTimeout(timer); timer = null; venceEn = 0;
    return libre().then(function () { return empujar(false); }).then(libre).then(function () { return !sucias().length && !sinHidratar && !fin; });
  };
  function pendiente(v) { try { window.__aulaSyncPendiente = !!v; } catch (e) {} }

  /* ---------- traer el avance del servidor ---------- */
  function renombrar(k, viejo, nuevo) {
    if (!viejo || !nuevo || viejo === nuevo) return k;
    var nv = normal(viejo), nn = normal(nuevo), o = {};
    Object.keys(k).forEach(function (x) {
      var kk = nv && nn ? x.split(nv).join(nn) : x, vv = k[x];
      if (typeof vv === 'string' && vv.indexOf(viejo) >= 0) vv = vv.split(viejo).join(nuevo);
      o[kk] = vv;
    });
    return o;
  }
  /* Vidas que el docente devolvió: se aplican SIEMPRE una sola vez, aunque este equipo tenga cambios sin enviar
     (si no, ese avance local —que gana— volvería a dejar las vidas gastadas). rec.vr = { n: n.º de reposición, tot: vidas devueltas en total } */
  function aplicarRepuestas(rec) {
    try {
      var vr = rec && rec.vr; if (!vr) return false;
      var n = Number(vr.n) || 0, visto = Number(leer('aula_vr:' + claveL) || 0); if (n <= visto) return false;
      var tot = Number(vr.tot) || 0, delta = Math.max(0, tot - Number(leer('aula_vq:' + claveL) || 0)), cambio = false;
      Object.keys(renombrar(rec.k || {}, rec.n, nombreReal())).forEach(function (x) {
        var v = leer(x); if (!v || v.charAt(0) !== '{') return; var o; try { o = JSON.parse(v); } catch (e) { return; }
        if (o && typeof o === 'object' && Number(o.vidasUsadas) > 0) { o.vidasUsadas = Math.max(0, Number(o.vidasUsadas) - delta); try { LS.setItem(x, JSON.stringify(o)); cambio = true; } catch (e2) {} }
      });
      escribir('aula_vr:' + claveL, String(n)); escribir('aula_vq:' + claveL, String(tot)); return cambio;
    } catch (e) { return false; }
  }
  function aplicar(rec, clave) {
    /* El docente reinició esta clase: se borra el avance guardado en este equipo (solo las claves que el servidor indica) */
    if (rec.reset && Array.isArray(rec.borrar)) rec.borrar.forEach(function (x) { x = String(x); if (x.indexOf('aula_') !== 0) { try { quitar(x); } catch (e) {} } });
    var k = renombrar(rec.k || {}, rec.n, nombreReal());
    Object.keys(k).forEach(function (x) { if (typeof k[x] === 'string') escribir(x, k[x]); });
    escribir('aula_t:' + clave, String(rec.t));
  }
  // Si no pude consultar el servidor, no subo nada hasta poder hacerlo (así no piso el avance guardado)
  function reintentar() {
    return llamar('estadoCargar', { clave: claveL }, { timeout: 7000 }).then(function (j) {
      if (!j.datos) { sinHidratar = false; return empujar(false); }                       // no había nada guardado: ya puedo subir
      var rec = JSON.parse(j.datos);
      if (String(rec.t) === leer('aula_t:' + claveL)) { sinHidratar = false; return empujar(false); }
      if (sucias().length && !rec.reset) { sinHidratar = false; return empujar(false); }          // mi avance sin enviar se fusiona con lo que ya hay en línea (nada se pierde)
      aviso('⚠️ Tu avance anterior está en línea: recarga la página para recuperarlo', 'mal');
    }).catch(function () { aviso('⚠️ Sin conexión · tu avance de hoy se guardará al volver', 'mal', 4000); programar(); });
  }
  function terminar(cambio, flag, fallo) {
    hidratando = false;
    if (fallo) { sinHidratar = true; aviso('⚠️ Sin conexión: tu avance anterior no se pudo cargar', 'mal', 6000); }
    if (cambio && !SS.getItem(flag)) { bloqueado = true; try { SS.setItem(flag, '1'); } catch (e) {} aviso('☁️ Avance recuperado', 'ok'); location.reload(); return; }
    try { SS.removeItem(flag); } catch (e) {}
    veloOff();
    var a = sucias(); Object.keys(duranteHidratacion).forEach(function (x) { if (a.indexOf(x) < 0) a.push(x); }); duranteHidratacion = {};
    if (a.length) { guardarSucias(a); programar(); }
  }

  /* ---------- lecciones: cargar el avance antes de arrancar (máx. 5 s de espera) ---------- */
  if (rol === 'leccion') {
    hidratando = true; veloOn('☁️ Cargando tu avance…');
    llamar('estadoCargar', { clave: claveL }, { timeout: 5000 }).then(function (j) {
      if (!j.datos) return false;
      var rec = JSON.parse(j.datos), rep = aplicarRepuestas(rec);
      if (String(rec.t) === leer('aula_t:' + claveL)) return rep;       // ya tengo lo último
      if (estabaSucio && !rec.reset) return rep;                           // cambios sin enviar ganan, salvo si el docente reinició la clase
      if (rec.reset) estabaSucio = false;
      aplicar(rec, claveL); guardarSucias([]);
      return true;
    }).catch(function (e) {
      if (e && e.codigo === 'sesion') { aviso('⚠️ Tu sesión venció: entra de nuevo por la portada', 'mal'); return false; }
      return 'fallo';
    }).then(function (c) { terminar(c === true, 'aula_hyd:' + claveL, c === 'fallo'); });
  } else {
    /* ---------- índices: se pintan YA con lo que hay en el equipo; el servidor se consulta en segundo plano
       y, si trae algo nuevo, la pantalla se actualiza sola (antes: velo de hasta 8 s y recarga completa) ---------- */
    hidratando = false;
    var ultPull = 0, tirando = false;
    var firmaIndice = function () {
      try {
        if (typeof progreso === 'function' && typeof SEMANAS !== 'undefined') return SEMANAS.map(function (x) { return JSON.stringify(progreso(x.n)); }).join('|');
      } catch (e) {}
      return null;
    };
    var refrescarVistas = function (antes) {
      try { window.dispatchEvent(new CustomEvent('aula-sync-actualizado')); } catch (e) {}
      var vivo = typeof window.renderizarSemanas === 'function' || typeof window.AulaIndiceRefrescar === 'function';
      if (vivo) {
        try { if (typeof window.AulaIndiceRefrescar === 'function') window.AulaIndiceRefrescar(); else window.dispatchEvent(new Event('storage')); } catch (e) {}
        return;
      }
      /* índice sencillo (se pinta una sola vez): solo se recarga si lo que se ve cambió de verdad, y como máximo una vez cada 20 s */
      var ahora = firmaIndice();
      if (ahora !== null && antes !== null && ahora === antes) return;
      var ult = Number(SS.getItem('aula_hydi_r') || 0);
      if (Date.now() - ult < 20000) return;
      try { SS.setItem('aula_hydi_r', String(Date.now())); } catch (e) {}
      location.reload();
    };
    var traerIndice = function () {
      if (tirando) return; tirando = true;
      var antes = firmaIndice();
      llamar('estadoCargarPrefijo', { prefijo: 'i.' }, { timeout: 8000 }).then(function (j) {
        var cambio = false;
        Object.keys(j.estados || {}).forEach(function (clave) {
          try {
            var rec = JSON.parse(j.estados[clave]);
            if (String(rec.t) === leer('aula_t:' + clave)) return;
            var hermana = 'aula_dirty:l.' + clave.slice(2);
            if ((leer(hermana) || '[]') !== '[]') return;                   // esa clase tiene cambios sin enviar en este equipo
            aplicar(rec, clave); cambio = true;
          } catch (e) {}
        });
        return cambio;
      }).catch(function (e) { if (e && e.codigo === 'sesion') aviso('⚠️ Tu sesión venció: entra de nuevo por la portada', 'mal'); return false; })
        .then(function (c) { tirando = false; ultPull = Date.now(); if (c) refrescarVistas(antes); });
    };
    traerIndice();
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible' && Date.now() - ultPull > 30000) traerIndice(); });
    window.addEventListener('focus', function () { if (Date.now() - ultPull > 30000) traerIndice(); });
    window.AulaSync.refrescar = traerIndice;

    /* ---------- notas oficiales: si el docente ajustó una nota, el índice muestra ESA (igual que la portada) ---------- */
    (function () {
      var firmaOf = '';
      var oficiales = function () { try { return window.AulaNotas ? AulaNotas.semanas({}) : []; } catch (e) { return []; } };
      var conOficial = function (r, pk) {
        var m = /^(mat|tec)_(\d)_[A-Za-z0-9]+_p(\d)_s(\d+)$/.exec(String(pk));
        if (!m || !r) return r;
        var L = oficiales();
        for (var i = 0; i < L.length; i++) {
          var x = L[i];
          if (x.area === m[1] && +x.grado === +m[2] && +x.periodo === +m[3] && +x.semana === +m[4]) {
            if (x.docente == null) return r;                      // sin ajuste del docente: manda la nota que sacó en la clase
            var o = {}; for (var k in r) o[k] = r[k];
            o.nota = typeof r.nota === 'string' ? String(x.nota) : x.nota; o._oficial = true; return o;
          }
        }
        return r;
      };
      var enganchar = function () {
        var f = window.leerProgresoUniversal;
        if (typeof f !== 'function') return false;
        if (f.__of) return true;
        var nf = function (pk, nombre) { var r = f.apply(this, arguments); try { return conOficial(r, pk); } catch (e) { return r; } };
        nf.__of = true; window.leerProgresoUniversal = nf; return true;
      };
      var repintar = function () {
        var f = JSON.stringify(oficiales().map(function (x) { return [x.area, x.grado, x.periodo, x.semana, x.nota, x.docente]; }));
        if (f === firmaOf) return; firmaOf = f;
        try { if (typeof window.AulaIndiceRefrescar === 'function') window.AulaIndiceRefrescar(); else { if (typeof window.cargarDatosDashboard === 'function') window.cargarDatosDashboard(); if (typeof window.renderizarSemanas === 'function') window.renderizarSemanas(); } } catch (e) {}
      };
      var arrancar = function () {
        var intentos = 0, t = setInterval(function () {
          if (enganchar()) { clearInterval(t); try { AulaNotas.escuchar(function () { enganchar(); repintar(); }); AulaNotas.traer({ min: 45000 }); } catch (e) {} repintar(); }
          else if (++intentos > 60) clearInterval(t);
        }, 250);
      };
      try {
        var tag = document.querySelector('script[src*="aula-sync.js"]'), base = tag ? tag.src.replace(/aula-sync\.js.*$/, '') : '';
        if (window.AulaNotas) arrancar();
        else if (base) { var sc = document.createElement('script'); sc.src = base + 'aula-notas.js?v=20261220a'; sc.async = true; sc.onload = arrancar; (document.head || document.documentElement).appendChild(sc); }
      } catch (e) {}
    })();
  }

  /* ---------- guardar al salir o al cambiar de pestaña ---------- */
  /* ---------- tiempo de trabajo en la clase (con o sin internet) ----------
     Cuenta solo mientras la pestaña está visible y hay actividad reciente (clic, teclado, toque o desplazamiento).
     Se guarda en este equipo y se reporta al servidor cuando hay conexión (aunque la clase ya se haya cerrado). */
  var KTP = 'aula_tiempo:';
  function hoyLocal() { var d = new Date(), z = function (n) { return (n < 10 ? '0' : '') + n; }; return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()); }
  function dispositivo() { var d = leer('aula_disp'); if (!d) { d = 'd' + Math.random().toString(36).slice(2, 10); escribir('aula_disp', d); } return d; }
  function leerT(k) { try { var o = JSON.parse(leer(k) || '{}'); if (!o || typeof o !== 'object') o = {}; o.dias = o.dias || {}; o.rep = o.rep || {}; return o; } catch (e) { return { dias: {}, rep: {} }; } }
  var tenviando = false;
  function enviarTiempos(urgente) {
    if (fin || tenviando || !ses() || navigator.onLine === false) return Promise.resolve();
    var recs = [], refs = [], disp = dispositivo();
    try {
      for (var i = 0; i < LS.length && recs.length < 12; i++) {
        var k = LS.key(i); if (!k || k.indexOf(KTP) !== 0) continue;
        var o = leerT(k), cl = k.slice(KTP.length);
        Object.keys(o.dias).sort().forEach(function (d) {
          var nuevo = o.dias[d] - (o.rep[d] || 0);
          if (recs.length < 12 && nuevo >= (urgente ? 1 : 90)) { recs.push({ c: cl, d: d, p: disp, s: o.dias[d] }); refs.push({ k: k, d: d, s: o.dias[d] }); }
        });
      }
    } catch (e) {}
    if (!recs.length) return Promise.resolve();
    tenviando = true;
    return llamar('tiempo', { r: recs }, { timeout: 15000, keepalive: !!urgente }).then(function () {
      refs.forEach(function (x) { var o = leerT(x.k); o.rep[x.d] = Math.max(o.rep[x.d] || 0, x.s); escribir(x.k, JSON.stringify(o)); });
    }).catch(function (e) { if (e && e.codigo === 'sesion') fin = true; }).then(function () { tenviando = false; });
  }
  var delta = {}, ultAct = Date.now(), KT = null;
  function volcarTiempo() {
    if (!KT) return;
    var d = Object.keys(delta); if (!d.length) return;
    var o = leerT(KT); d.forEach(function (x) { o.dias[x] = (o.dias[x] || 0) + delta[x]; }); delta = {};
    escribir(KT, JSON.stringify(o));
  }
  if (rol === 'leccion') {
    KT = KTP + claveL;
    ['pointerdown', 'keydown', 'touchstart', 'wheel', 'scroll'].forEach(function (ev) { window.addEventListener(ev, function () { ultAct = Date.now(); }, { passive: true, capture: true }); });
    window.addEventListener('mousemove', function () { if (Date.now() - ultAct > 1500) ultAct = Date.now(); }, { passive: true });
    var tickN = 0;
    setInterval(function () {
      if (document.visibilityState !== 'visible' || Date.now() - ultAct > 90000) return;
      var d = hoyLocal(); delta[d] = (delta[d] || 0) + 5;
      if (++tickN % 3 === 0) volcarTiempo();                                   // se guarda en el equipo cada ~15 s
    }, 5000);
    setInterval(function () { volcarTiempo(); enviarTiempos(false); }, 40000);
    setTimeout(function () { enviarTiempos(false); }, 8000);                  // al abrir: por si quedó tiempo sin reportar
  }
  window.addEventListener('online', function () { setTimeout(function () { enviarTiempos(false); }, 1500); });

  /* latido: avisa al servidor cada ~40 s cuántos cambios tiene sin enviar (y cuándo sale de la clase).
     Si deja de latir sin avisar que salió, el docente ve «sin señal» (probablemente sin internet). */
  function latido(salio) {
    if (fin || rol !== 'leccion' || !ses()) return;
    if (!salio && navigator.onLine === false) return;
    llamar('latido', { clave: claveL, n: (fallos > 0 ? sucias().length : 0), salio: salio ? 1 : 0 }, { timeout: 8000, keepalive: !!salio }).catch(function (e) { if (e && e.codigo === 'sesion') fin = true; });
  }
  if (rol === 'leccion') { setTimeout(function () { latido(false); }, 5000); setInterval(function () { latido(false); }, 40000); }
  function salidaSegura() { clearTimeout(timer); timer = null; venceEn = 0; volcarTiempo(); salida(); empujar(true); latido(true); enviarTiempos(true); }
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') salidaSegura(); });
  window.addEventListener('pagehide', salidaSegura);
  document.addEventListener('freeze', salidaSegura);
  window.addEventListener('beforeunload', function (e) {
    salidaSegura();
    /* solo molesta si de verdad quedan cambios sin enviar y el envío ya venía fallando (sin internet) */
    if (rol === 'leccion' && !fin && sucias().length && (fallos > 0 || sinHidratar || navigator.onLine === false)) { e.preventDefault(); e.returnValue = ''; return ''; }
  });
  window.addEventListener('online', function () { if (sucias().length) empujar(false); vaciarOtras(); });
  /* ---------- pendientes de otras clases: si el estudiante salió sin internet y no volvió a abrir esa clase,
     su avance y su nota igual llegan al servidor desde la portada, un índice u otra clase ---------- */
  var otrasBusy = false;
  function pendientesOtras() {
    var out = [];
    try {
      for (var i = 0; i < LS.length; i++) {
        var k = LS.key(i), m = k && /^aula_dirty:(l\.[A-Za-z0-9_.-]+)$/.exec(k);
        if (!m || m[1] === claveL) continue;
        var a = JSON.parse(leer(k) || '[]'); if (Array.isArray(a) && a.length) out.push({ clave: m[1], kd: k, claves: a });
      }
    } catch (e) {}
    return out;
  }
  function resumenDeLocal(claves) {          // arma el resumen de la nota con lo que la clase dejó guardado en este equipo
    var kd = null, i;
    for (i = 0; i < claves.length; i++) if (/_data$/.test(claves[i])) { kd = claves[i]; break; }
    if (!kd) return null;
    try {
      var m = /^(mat|tec)_(\d)_.*_p\d_s(\d+)_/.exec(kd), o = JSON.parse(leer(kd));
      if (!m || !o) return null;
      return { materia: (m[1] === 'mat' ? 'Aritmética ' : 'Tecnología ') + m[2] + '°', semana: +m[3] || +o.semana || 0,
        avance: o.completada ? 100 : Math.max(0, Math.min(100, parseInt(o.porcentajeAvance != null ? o.porcentajeAvance : o.porcentaje, 10) || 0)),
        aciertos: parseInt(o.aciertos, 10) || 0, preguntas: parseInt(o.totalPregs, 10) || 0, nota: Math.max(0, Math.min(5, parseFloat(o.nota) || 0)) };
    } catch (e) { return null; }
  }
  function vaciarOtras() {
    if (otrasBusy || fin || !ses() || navigator.onLine === false) return;
    var lista = pendientesOtras(); if (!lista.length) return;
    var p = lista[0], vals = {}, env = {}, ki = {};
    p.claves.forEach(function (x) { var v = leer(x); if (v !== null && v.length <= 30000) { vals[x] = v; env[x] = v; if (/_(data|resumen)$/.test(x)) ki[x] = v; } });
    var gs = grupos(vals), resumen = resumenDeLocal(p.claves), stemO = p.clave.slice(2); otrasBusy = true;
    function enviar(idx) {
      if (idx >= gs.length) return Promise.resolve();
      var items = [{ clave: p.clave, datos: JSON.stringify({ n: nombreReal(), k: gs[idx] }), merge: true }];
      if (idx === 0) { if (resumen) items[0].resumen = resumen; if (Object.keys(ki).length) items.push({ clave: 'i.' + stemO, datos: JSON.stringify({ n: nombreReal(), k: ki }), merge: true }); }
      return llamar('estadoGuardarLote', { items: items }, { timeout: 20000 }).then(function (j) { if (j.t && j.t[0]) escribir('aula_t:' + p.clave, String(j.t[0])); return enviar(idx + 1); });
    }
    (gs.length ? enviar(0) : Promise.resolve()).then(function () {
      /* se limpia solo lo que no cambió mientras tanto */
      var quedan = p.claves.filter(function (x) { return !(x in env) ? true : leer(x) !== env[x]; });
      try { if (quedan.length) escribir(p.kd, JSON.stringify(quedan)); else quitar(p.kd); } catch (e) {}
    }).catch(function (e) { if (e && e.codigo === 'sesion') fin = true; })
      .then(function () { otrasBusy = false; if (!fin && pendientesOtras().some(function (x) { return x.clave !== p.clave; })) setTimeout(vaciarOtras, 1500); });
  }
  setTimeout(function () { vaciarOtras(); enviarTiempos(false); }, 3500);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') setTimeout(vaciarOtras, 1200); });
  window.AulaSync.vaciarOtras = vaciarOtras;
  window.AulaSync.empujar = function () { return empujar(false); };
  /* envío inmediato (p. ej. al terminar el reto final) y estado para mostrar «pendiente» */
  window.AulaSync.empujarYa = function () { clearTimeout(timer); timer = null; venceEn = 0; return empujar(true); };
  window.AulaSync.estado = function () { return { activo: true, pendientes: sucias().length, otras: pendientesOtras().length, enVuelo: enVuelo, fallos: fallos, ultimoOk: ultimoOk, ultimoError: ultimoError, hidratando: hidratando, sinHidratar: sinHidratar }; };
})();
