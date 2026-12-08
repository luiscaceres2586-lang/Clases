/* Aula Gamificada — Minijuego "Respiro" (uno por clase)
   Se abre solo al terminar el Quiz 1 (al pulsar «Siguiente»). Es opcional (botón Saltar),
   NO cambia la nota ni el avance: solo es un descanso con refuerzo del tema.
   Contenido de cada clase: recursos/js/aula-minijuego-datos.js
   Tipos: atrapa · clasifica · ordena · pares · canon */
(function () {
  'use strict';
  if (window.__AULA_MJ) return; window.__AULA_MJ = 1;

  var scr = document.currentScript;
  var BASE = (scr && scr.src) ? scr.src.replace(/js\/[^\/?#]*(\?.*)?$/, '') : '../../recursos/';
  var m = location.pathname.match(/semana(\d+)_(mat|tec)(\d)_p(\d)/);
  if (!m) return;
  var KEY = m[2] + m[3] + '_p' + m[4] + '_s' + m[1];
  var D = (window.AULA_MINIJUEGOS || {})[KEY];
  if (!D) return;

  /* ---------- utilidades ---------- */
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function img(n, cls) { var i = new Image(); i.src = BASE + 'imagenes/minijuegos/mj_' + n + '.webp'; i.alt = ''; if (cls) i.className = cls; i.draggable = false; return i; }
  var actx = null;
  function beep(f, d, tipo) {
    try {
      if (typeof ariaSonidoActivo !== 'undefined' && !ariaSonidoActivo) return;
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      var o = actx.createOscillator(), g = actx.createGain();
      o.type = tipo || 'sine'; o.frequency.value = f; g.gain.value = 0.06;
      o.connect(g); g.connect(actx.destination); o.start();
      g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + d); o.stop(actx.currentTime + d);
    } catch (e) {}
  }
  var sonOk = function () { beep(660, .12); setTimeout(function () { beep(880, .14); }, 90); };
  var sonMal = function () { beep(180, .22, 'square'); };
  function usuario() { try { return (typeof usuarioKey === 'function') ? usuarioKey() : 'anon'; } catch (e) { return 'anon'; } }
  function claveJugado() { return 'aula_mj_' + KEY + '_' + usuario(); }
  function yaJugado() { try { return !!localStorage.getItem(claveJugado()); } catch (e) { return false; } }
  function marcar(estrellas) { try { localStorage.setItem(claveJugado(), String(estrellas || 1)); } catch (e) {} }

  /* ---------- estilos ---------- */
  var css = '' +
    '#mj-ov{position:fixed;inset:0;z-index:3000;background:rgba(5,8,26,.88);display:flex;align-items:center;justify-content:center;padding:8px;font-family:"Nunito",system-ui,sans-serif;-webkit-user-select:none;user-select:none;touch-action:none}' +
    '#mj-box{width:min(760px,100%);height:min(640px,100%);background:linear-gradient(180deg,#0e1a4d,#0a1233);border:3px solid #FFB800;border-radius:18px;box-shadow:0 12px 40px rgba(0,0,0,.6);display:flex;flex-direction:column;overflow:hidden;color:#fff}' +
    '#mj-top{display:flex;align-items:center;gap:8px;padding:8px 12px;background:#152B6B;border-bottom:2px solid #FFB80088;flex-shrink:0}' +
    '#mj-tit{font-family:"Fredoka One",system-ui,sans-serif;font-size:1.05rem;color:#FFD700;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '@media(max-width:480px){.mj-tt{display:none}}#mj-info{font-weight:800;font-size:.95rem;white-space:nowrap}' +
    '.mj-btn{font-family:"Fredoka One",system-ui,sans-serif;font-size:1rem;border:0;border-radius:12px;padding:10px 18px;cursor:pointer;color:#0A1633;background:linear-gradient(#FFD34D,#FFB800);box-shadow:0 4px 0 #b57f00;touch-action:manipulation}' +
    '.mj-btn:active{transform:translateY(2px);box-shadow:0 2px 0 #b57f00}' +
    '.mj-btn.sec{background:#2a3a7a;color:#fff;box-shadow:0 4px 0 #14214f;font-size:.85rem;padding:6px 12px}' +
    '#mj-area{flex:1;min-height:0;display:flex;flex-direction:column;position:relative}' +
    '.mj-q{padding:8px 14px;font-weight:900;font-size:1.05rem;text-align:center;background:#ffffff12;flex-shrink:0;line-height:1.25}' +
    '.mj-sub{padding:2px 14px 6px;text-align:center;font-size:.85rem;color:#b9c6ff;flex-shrink:0}' +
    '.mj-wrap{flex:1;min-height:0;position:relative;overflow:hidden}' +
    '.mj-wrap canvas{position:absolute;inset:0;width:100%;height:100%;display:block}' +
    '.mj-center{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px;text-align:center;overflow:auto}' +
    '.mj-center img{width:110px;height:auto}' +
    '.mj-center h2{font-family:"Fredoka One",system-ui,sans-serif;font-size:1.5rem;color:#FFD700;font-weight:400}' +
    '.mj-center p{max-width:520px;font-size:1.05rem;line-height:1.4}' +
    '.mj-stars{font-size:2.4rem;letter-spacing:6px}' +
    '.cl-field{flex:1;min-height:0;position:relative;overflow:hidden}' +
    '.cl-card{position:absolute;left:50%;top:0;transform:translateX(-50%);max-width:88%;background:#fff;color:#0A1633;font-weight:900;font-size:1.1rem;padding:12px 18px;border-radius:14px;border:3px solid #1B3E9C;box-shadow:0 6px 0 #0006;text-align:center;line-height:1.25}' +
    '.cl-card.ok{background:#bbf7d0;transition:opacity .25s;opacity:0}.cl-card.mal{background:#fecaca}' +
    '.cl-bins{display:flex;gap:10px;padding:10px;flex-shrink:0}' +
    '.cl-bins .mj-btn{flex:1;font-size:.95rem;line-height:1.2;padding:14px 8px}' +
    '.or-slots{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;padding:12px;min-height:72px;flex-shrink:0}' +
    '.or-slot{min-width:84px;padding:10px 12px;border:2px dashed #ffffff66;border-radius:12px;font-weight:900;text-align:center;color:#ffffff66;font-size:1rem}' +
    '.or-slot.lleno{border:2px solid #22C55E;background:#14532d;color:#fff}' +
    '.or-pool{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-content:center;padding:12px;flex:1;overflow:auto}' +
    '.or-tile{background:#fff;color:#0A1633;font-weight:900;font-size:1.05rem;border:3px solid #1B3E9C;border-radius:12px;padding:12px 16px;cursor:pointer;box-shadow:0 4px 0 #0006;touch-action:manipulation}' +
    '.or-tile[disabled]{opacity:.25;cursor:default}' +
    '.mj-shake{animation:mjsh .35s}@keyframes mjsh{20%{transform:translateX(-8px)}40%{transform:translateX(8px)}60%{transform:translateX(-6px)}80%{transform:translateX(6px)}}' +
    '.pa-grid{flex:1;min-height:0;display:grid;gap:8px;padding:10px;align-content:center;grid-template-columns:repeat(3,minmax(0,1fr))}' +
    '@media(min-width:560px){.pa-grid{grid-template-columns:repeat(4,minmax(0,1fr))}}' +
    '.pa-card{box-sizing:border-box;min-width:0;overflow:hidden;word-break:break-word;min-height:62px;border:3px solid #1B3E9C;border-radius:12px;background:#2a3a7a;color:transparent;font-weight:900;font-size:.95rem;display:flex;align-items:center;justify-content:center;text-align:center;padding:4px;cursor:pointer;line-height:1.15;touch-action:manipulation}' +
    '.pa-card.abierta{background:#fff;color:#0A1633}.pa-card.hecha{background:#14532d;color:#fff;border-color:#22C55E;cursor:default}' +
    '.pa-card:not(.abierta):not(.hecha)::before{content:"❓";color:#FFD700;font-size:1.4rem}';
  var estilo = el('style'); estilo.textContent = css; document.head.appendChild(estilo);

  /* ---------- fin de partida ---------- */
  function estrellasStr(n) { return '⭐⭐⭐'.slice(0, n) + '☆☆☆'.slice(0, 3 - n); }

  /* =====================  JUEGO 1: ATRAPA  ===================== */
  function atrapa(area, cfg, fin, ui) {
    var q = el('div', 'mj-q'), sub = el('div', 'mj-sub', 'Mueve la cesta con el dedo o el mouse (o con ← →)'), wrap = el('div', 'mj-wrap'), cv = el('canvas');
    wrap.appendChild(cv); area.appendChild(q); area.appendChild(sub); area.appendChild(wrap);
    var dpr = window.devicePixelRatio || 1, W = wrap.clientWidth, H = wrap.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; var c = cv.getContext('2d'); c.scale(dpr, dpr);
    var ronda = 0, vidas = 3, err = 0, buenas = 0, META = 4, items = [], fx = [], spawn = 0, px = W / 2, tpx = W / 2, parado = false, pausa = 0, raf, last = performance.now();
    function setRonda() { var r = cfg.rondas[ronda]; q.textContent = '🧺 ' + r.q; buenas = 0; items = []; pausa = 0.9; info(); }
    function info() { ui.info('❤️'.repeat(vidas) + '  ⭐ ' + buenas + '/' + META + '  · ' + (ronda + 1) + '/' + cfg.rondas.length); }
    function crear() {
      var r = cfg.rondas[ronda], bueno = Math.random() < 0.55, lista = bueno ? r.buenas : r.malas, t = lista[Math.floor(Math.random() * lista.length)];
      c.font = '800 16px Nunito,sans-serif'; var w = Math.min(W * .45, c.measureText(t).width + 26);
      items.push({ t: t, w: w, h: 34, x: Math.max(w / 2, Math.min(W - w / 2, Math.random() * W)), y: -20, vy: 50 + ronda * 18, bueno: bueno });
    }
    function mover(e) { var rc = cv.getBoundingClientRect(); tpx = e.clientX - rc.left; }
    cv.addEventListener('pointermove', mover); cv.addEventListener('pointerdown', mover);
    function tecla(e) { if (e.key === 'ArrowLeft') tpx -= 50; if (e.key === 'ArrowRight') tpx += 50; }
    window.addEventListener('keydown', tecla);
    function paso(t) {
      var dt = Math.min(0.05, (t - last) / 1000); last = t;
      if (!parado) {
        px += (tpx - px) * Math.min(1, dt * 14); px = Math.max(30, Math.min(W - 30, px));
        if (pausa > 0) pausa -= dt; else { spawn -= dt; if (spawn <= 0) { crear(); spawn = Math.max(.55, .95 - ronda * .1); } }
        var py = H - 46;
        for (var i = items.length - 1; i >= 0; i--) {
          var it = items[i]; it.vy += 230 * dt; it.y += it.vy * dt;
          if (it.y + it.h / 2 >= py - 12 && it.y - it.h / 2 <= py + 24 && Math.abs(it.x - px) < it.w / 2 + 28) {
            items.splice(i, 1);
            if (it.bueno) { buenas++; sonOk(); fx.push({ t: '+1', x: it.x, y: py - 20, c: '#4ade80', l: .8 }); }
            else { vidas--; err++; sonMal(); fx.push({ t: '✗', x: it.x, y: py - 20, c: '#f87171', l: .8 }); }
            info();
            if (vidas <= 0) { parado = true; return fin(1); }
            if (buenas >= META) { ronda++; if (ronda >= cfg.rondas.length) { parado = true; return fin(err === 0 ? 3 : err === 1 ? 2 : 1); } setRonda(); }
          } else if (it.y > H + 30) items.splice(i, 1);
        }
      }
      c.clearRect(0, 0, W, H);
      items.forEach(function (it) {
        c.fillStyle = '#2563eb'; c.strokeStyle = '#93c5fd'; c.lineWidth = 2;
        c.beginPath(); c.roundRect ? c.roundRect(it.x - it.w / 2, it.y - it.h / 2, it.w, it.h, 12) : c.rect(it.x - it.w / 2, it.y - it.h / 2, it.w, it.h); c.fill(); c.stroke();
        c.fillStyle = '#fff'; c.font = '800 16px Nunito,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(it.t, it.x, it.y + 1);
      });
      c.font = '46px serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('🧺', px, H - 40);
      for (var k = fx.length - 1; k >= 0; k--) { var f = fx[k]; f.l -= dt; f.y -= 40 * dt; if (f.l <= 0) { fx.splice(k, 1); continue; } c.globalAlpha = Math.max(0, f.l); c.fillStyle = f.c; c.font = '900 22px Nunito,sans-serif'; c.fillText(f.t, f.x, f.y); c.globalAlpha = 1; }
      raf = requestAnimationFrame(paso);
    }
    setRonda(); raf = requestAnimationFrame(paso);
    return function () { parado = true; cancelAnimationFrame(raf); window.removeEventListener('keydown', tecla); };
  }

  /* =====================  JUEGO 2: CLASIFICA  ===================== */
  function clasifica(area, cfg, fin, ui) {
    var items = shuffle(cfg.items), idx = 0, vidas = 3, err = 0, parado = false, raf, y = 0, T = 6, card = el('div', 'cl-card'), last = performance.now(), bloqueado = false;
    var sub = el('div', 'mj-sub', 'La tarjeta cae: toca la caja correcta antes de que llegue al fondo (o usa ← →)');
    var field = el('div', 'cl-field'), bins = el('div', 'cl-bins');
    field.appendChild(card); area.appendChild(el('div', 'mj-q', cfg.q || 'Clasifica cada tarjeta')); area.appendChild(sub); area.appendChild(field); area.appendChild(bins);
    cfg.cajas.forEach(function (n, i) { var b = el('button', 'mj-btn', n); b.type = 'button'; b.onclick = function () { responder(i); }; bins.appendChild(b); });
    function info() { ui.info('❤️'.repeat(Math.max(0, vidas)) + '  ' + Math.min(idx + 1, items.length) + '/' + items.length); }
    function nuevo() {
      if (idx >= items.length) { parado = true; return fin(err === 0 ? 3 : err <= 2 ? 2 : 1); }
      card.className = 'cl-card'; card.textContent = items[idx][0]; y = 0; T = Math.max(3.4, 7 - idx * .3); bloqueado = false; info();
    }
    function siguiente() { idx++; setTimeout(nuevo, 260); }
    function responder(i) {
      if (bloqueado || parado) return; bloqueado = true;
      if (i === items[idx][1]) { card.classList.add('ok'); sonOk(); siguiente(); }
      else { card.classList.add('mal'); sonMal(); err++; vidas--; field.classList.add('mj-shake'); setTimeout(function () { field.classList.remove('mj-shake'); }, 360); falloFin(); }
    }
    function falloFin() { info(); if (vidas <= 0) { parado = true; return fin(1); } siguiente(); }
    function tecla(e) { if (e.key === 'ArrowLeft') responder(0); if (e.key === 'ArrowRight') responder(1); }
    window.addEventListener('keydown', tecla);
    function paso(t) {
      var dt = Math.min(.05, (t - last) / 1000); last = t;
      if (!parado && !bloqueado) {
        var lim = Math.max(10, field.clientHeight - card.offsetHeight - 6); y += lim * dt / T; card.style.top = Math.min(y, lim) + 'px';
        if (y >= lim) { bloqueado = true; err++; vidas--; sonMal(); card.classList.add('mal'); falloFin(); }
      }
      raf = requestAnimationFrame(paso);
    }
    nuevo(); raf = requestAnimationFrame(paso);
    return function () { parado = true; cancelAnimationFrame(raf); window.removeEventListener('keydown', tecla); };
  }

  /* =====================  JUEGO 3: ORDENA  ===================== */
  function ordena(area, cfg, fin, ui) {
    var r = 0, pos = 0, err = 0, q = el('div', 'mj-q'), sub = el('div', 'mj-sub', 'Toca las fichas en el orden correcto'), slots = el('div', 'or-slots'), pool = el('div', 'or-pool');
    area.appendChild(q); area.appendChild(sub); area.appendChild(slots); area.appendChild(pool);
    function montar() {
      var R = cfg.rondas[r]; q.textContent = '🔢 ' + R.q; slots.innerHTML = ''; pool.innerHTML = ''; pos = 0; ui.info('Ronda ' + (r + 1) + '/' + cfg.rondas.length + ' · ❌ ' + err);
      R.orden.forEach(function (_, i) { slots.appendChild(el('div', 'or-slot', String(i + 1))); });
      var mez = shuffle(R.orden); if (mez.join() === R.orden.join() && mez.length > 1) mez.reverse();
      mez.forEach(function (t) {
        var b = el('button', 'or-tile', t); b.type = 'button';
        b.onclick = function () {
          if (b.disabled) return;
          if (t === R.orden[pos]) {
            b.disabled = true; var s = slots.children[pos]; s.textContent = t; s.className = 'or-slot lleno'; pos++; sonOk();
            if (pos >= R.orden.length) { r++; setTimeout(function () { if (r >= cfg.rondas.length) fin(err <= 1 ? 3 : err <= 4 ? 2 : 1); else montar(); }, 650); }
          } else { err++; sonMal(); b.classList.add('mj-shake'); setTimeout(function () { b.classList.remove('mj-shake'); }, 360); ui.info('Ronda ' + (r + 1) + '/' + cfg.rondas.length + ' · ❌ ' + err); }
        };
        pool.appendChild(b);
      });
    }
    montar(); return function () {};
  }

  /* =====================  JUEGO 4: PARES (memoria)  ===================== */
  function pares(area, cfg, fin, ui) {
    var n = cfg.pares.length, cartas = [];
    cfg.pares.forEach(function (p, i) { cartas.push({ t: p[0], p: i }); cartas.push({ t: p[1], p: i }); });
    cartas = shuffle(cartas);
    var grid = el('div', 'pa-grid'), abiertas = [], hechas = 0, fallos = 0, bloq = false;
    area.appendChild(el('div', 'mj-q', cfg.q || 'Encuentra las parejas')); area.appendChild(el('div', 'mj-sub', 'Toca dos tarjetas: si hacen pareja se quedan abiertas')); area.appendChild(grid);
    function info() { ui.info('Parejas ' + hechas + '/' + n + ' · ❌ ' + fallos); } info();
    cartas.forEach(function (cd) {
      var b = el('button', 'pa-card', cd.t); b.type = 'button';
      b.onclick = function () {
        if (bloq || b.classList.contains('abierta') || b.classList.contains('hecha')) return;
        b.classList.add('abierta'); abiertas.push({ b: b, cd: cd });
        if (abiertas.length === 2) {
          var a = abiertas[0], z = abiertas[1]; bloq = true;
          if (a.cd.p === z.cd.p) { setTimeout(function () { a.b.className = z.b.className = 'pa-card hecha'; hechas++; sonOk(); abiertas = []; bloq = false; info(); if (hechas >= n) setTimeout(function () { fin(fallos <= n ? 3 : fallos <= 2 * n ? 2 : 1); }, 500); }, 350); }
          else { fallos++; sonMal(); setTimeout(function () { a.b.classList.remove('abierta'); z.b.classList.remove('abierta'); abiertas = []; bloq = false; info(); }, 900); }
        }
      };
      grid.appendChild(b);
    });
    return function () {};
  }

  /* =====================  JUEGO 5: CAÑÓN (física de proyectil)  ===================== */
  function canon(area, cfg, fin, ui) {
    var q = el('div', 'mj-q'), sub = el('div', 'mj-sub', 'Arrastra hacia la respuesta correcta y suelta para disparar'), wrap = el('div', 'mj-wrap'), cv = el('canvas');
    wrap.appendChild(cv); area.appendChild(q); area.appendChild(sub); area.appendChild(wrap);
    var dpr = window.devicePixelRatio || 1, W = wrap.clientWidth, H = wrap.clientHeight; cv.width = W * dpr; cv.height = H * dpr;
    var c = cv.getContext('2d'); c.scale(dpr, dpr);
    var G = 640, K = 3.4, MAXD = Math.min(W, H * 1.3) * .85, CX = 44, CY = H - 38, ronda = 0, err = 0, tiros = 4, objetivos = [], bola = null, apunta = null, fx = [], parado = false, raf, last = performance.now(), espera = 0, resuelta = false;
    var spr = img('proyectil-dorado'), cofre = img('cofre');
    function montar() {
      var R = cfg.rondas[ronda]; q.textContent = '🎯 ' + R.q; tiros = 4; resuelta = false; bola = null; fx = [];
      var ys = shuffle([.2, .45, .7]); c.font = '800 16px Nunito,sans-serif';
      objetivos = R.ops.map(function (t, i) {
        var w = Math.min(W * .4, Math.max(64, c.measureText(t).width + 26));
        return { t: t, ok: i === R.ok, w: w, h: 40, x: Math.min(W - w / 2 - 8, W * (.62 + (i % 2) * .08)), y: Math.max(28, (H - 70) * ys[i % 3] + 18), est: 0 };
      });
      info();
    }
    function info() { ui.info('🎯 ' + (ronda + 1) + '/' + cfg.rondas.length + '  · tiros: ' + '🟡'.repeat(tiros) + ' · ❌ ' + err); }
    function pos(e) { var rc = cv.getBoundingClientRect(); return { x: e.clientX - rc.left, y: e.clientY - rc.top }; }
    cv.addEventListener('pointerdown', function (e) { if (bola || resuelta || parado) return; try { cv.setPointerCapture(e.pointerId); } catch (x) {} apunta = pos(e); });
    cv.addEventListener('pointermove', function (e) { if (apunta) apunta = pos(e); });
    function soltar() {
      if (!apunta) return; var dx = apunta.x - CX, dy = apunta.y - CY, d = Math.sqrt(dx * dx + dy * dy); apunta = null;
      if (d < 18 || tiros <= 0 || bola || resuelta) return;
      var f = Math.min(d, MAXD) / d; tiros--; info();
      bola = { x: CX, y: CY, vx: dx * f * K, vy: dy * f * K, r: 0 }; beep(300, .1, 'triangle');
    }
    cv.addEventListener('pointerup', soltar); cv.addEventListener('pointercancel', function () { apunta = null; });
    function traza() {
      var dx = apunta.x - CX, dy = apunta.y - CY, d = Math.sqrt(dx * dx + dy * dy) || 1, f = Math.min(d, MAXD) / d, vx = dx * f * K, vy = dy * f * K;
      c.fillStyle = '#ffffffaa';
      for (var t = 0.06; t < 1.8; t += 0.06) { var x = CX + vx * t, y = CY + vy * t + .5 * G * t * t; if (x > W || y > H) break; c.beginPath(); c.arc(x, y, 3, 0, 6.3); c.fill(); }
    }
    function chispas(x, y, col) { for (var i = 0; i < 14; i++) fx.push({ x: x, y: y, vx: (Math.random() - .5) * 260, vy: (Math.random() - .8) * 240, l: .7, c: col }); }
    function terminarRonda(acerto) {
      resuelta = true; objetivos.forEach(function (o) { if (o.ok) o.est = 1; });
      setTimeout(function () { ronda++; if (ronda >= cfg.rondas.length) { parado = true; var R = cfg.rondas.length; fin(err <= Math.ceil(R * .8) ? 3 : err <= R * 2 ? 2 : 1); } else montar(); }, acerto ? 900 : 1500);
    }
    function paso(t) {
      var dt = Math.min(.04, (t - last) / 1000); last = t;
      if (!parado) {
        if (bola) {
          bola.vy += G * dt; bola.x += bola.vx * dt; bola.y += bola.vy * dt; bola.r += dt * 12;
          for (var i = 0; i < objetivos.length; i++) {
            var o = objetivos[i];
            if (Math.abs(bola.x - o.x) < o.w / 2 + 10 && Math.abs(bola.y - o.y) < o.h / 2 + 10) {
              if (o.ok) { o.est = 1; sonOk(); chispas(o.x, o.y, '#4ade80'); bola = null; terminarRonda(true); }
              else { o.est = 2; err++; sonMal(); chispas(o.x, o.y, '#f87171'); bola = null; info(); if (tiros <= 0) terminarRonda(false); }
              break;
            }
          }
          if (bola && (bola.y > H + 20 || bola.x > W + 30 || bola.x < -30)) { bola = null; err++; sonMal(); info(); if (tiros <= 0 && !resuelta) terminarRonda(false); }
        }
      }
      c.clearRect(0, 0, W, H);
      c.fillStyle = '#16a34a55'; c.fillRect(0, H - 14, W, 14);
      objetivos.forEach(function (o) {
        c.fillStyle = o.est === 1 ? '#16a34a' : o.est === 2 ? '#dc2626' : '#2563eb'; c.strokeStyle = o.est === 1 ? '#bbf7d0' : '#93c5fd'; c.lineWidth = 3;
        c.beginPath(); c.roundRect ? c.roundRect(o.x - o.w / 2, o.y - o.h / 2, o.w, o.h, 14) : c.rect(o.x - o.w / 2, o.y - o.h / 2, o.w, o.h); c.fill(); c.stroke();
        c.fillStyle = '#fff'; c.font = '800 16px Nunito,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(o.t, o.x, o.y + 1);
      });
      if (cofre.complete) c.drawImage(cofre, CX - 22, CY - 22, 44, 44);
      if (apunta && !bola) traza();
      if (bola && spr.complete) { c.save(); c.translate(bola.x, bola.y); c.rotate(bola.r); c.drawImage(spr, -16, -16, 32, 32); c.restore(); }
      for (var k = fx.length - 1; k >= 0; k--) { var f = fx[k]; f.l -= dt; if (f.l <= 0) { fx.splice(k, 1); continue; } f.vy += 500 * dt; f.x += f.vx * dt; f.y += f.vy * dt; c.globalAlpha = Math.max(0, f.l * 1.4); c.fillStyle = f.c; c.fillRect(f.x, f.y, 5, 5); c.globalAlpha = 1; }
      raf = requestAnimationFrame(paso);
    }
    montar(); raf = requestAnimationFrame(paso);
    return function () { parado = true; cancelAnimationFrame(raf); };
  }

  var JUEGOS = { atrapa: atrapa, clasifica: clasifica, ordena: ordena, pares: pares, canon: canon };

  /* ---------- ventana del minijuego ---------- */
  function abrir(alTerminar) {
    var cerrado = false, limpiar = function () {};
    var ov = el('div'); ov.id = 'mj-ov';
    var box = el('div'); box.id = 'mj-box';
    var top = el('div'); top.id = 'mj-top';
    var tit = el('div'); tit.id = 'mj-tit'; tit.innerHTML = '🎮<span class="mj-tt"></span>'; tit.lastChild.textContent = ' ' + (D.titulo || 'Minijuego');
    var inf = el('div'); inf.id = 'mj-info';
    var skip = el('button', 'mj-btn sec', 'Saltar ⏭'); skip.type = 'button';
    top.appendChild(tit); top.appendChild(inf); top.appendChild(skip);
    var area = el('div'); area.id = 'mj-area';
    box.appendChild(top); box.appendChild(area); ov.appendChild(box); document.body.appendChild(ov);
    var ui = { info: function (t) { inf.textContent = t; } };
    function cerrar(estrellas) {
      if (cerrado) return; cerrado = true; try { limpiar(); } catch (e) {} ov.remove(); marcar(estrellas); alTerminar();
    }
    skip.onclick = function () { cerrar(0); };

    function intro() {
      area.innerHTML = ''; var c = el('div', 'mj-center');
      c.appendChild(img('boli-salta')); c.appendChild(el('h2', null, '¡Un respiro de ' + (D.titulo || 'juego') + '!')); c.appendChild(el('p', null, D.instr || 'Juega un ratito y sigue con la clase.'));
      var b = el('button', 'mj-btn', '¡Jugar! 🎮'); b.type = 'button'; b.onclick = jugar; c.appendChild(b); area.appendChild(c);
    }
    function jugar() {
      area.innerHTML = ''; ui.info('');
      var fn = JUEGOS[D.juego]; if (!fn) return cerrar(0);
      limpiar = fn(area, D, resultado, ui) || function () {};
    }
    function resultado(est) {
      try { limpiar(); } catch (e) {} limpiar = function () {};
      area.innerHTML = ''; ui.info(''); var c = el('div', 'mj-center');
      c.appendChild(img(est >= 2 ? 'boli-celebra' : 'boli-quieto'));
      c.appendChild(el('div', 'mj-stars', estrellasStr(est)));
      c.appendChild(el('h2', null, est === 3 ? '¡Perfecto!' : est === 2 ? '¡Muy bien!' : '¡Buen intento!'));
      c.appendChild(el('p', null, D.cierre || 'Sigue con la clase: ya repasaste el tema jugando.'));
      var b = el('button', 'mj-btn', 'Continuar la clase →'); b.type = 'button'; b.onclick = function () { cerrar(est); }; c.appendChild(b);
      var o = el('button', 'mj-btn sec', '🔁 Jugar otra vez'); o.type = 'button'; o.onclick = jugar; c.appendChild(o);
      area.appendChild(c);
      if (est >= 2) { sonOk(); try { if (window.confetti) window.confetti({ particleCount: 90, spread: 70, origin: { y: .6 }, zIndex: 3500 }); } catch (e) {} }
    }
    intro();
  }

  /* ---------- gancho: al pulsar «Siguiente» en el Quiz 1 ---------- */
  /* Slide actual: clases con SL/st globales, o (p. ej. Período 1, motor dentro de una función) leída del DOM */
  function slideActual() {
    try { var a = SL[st.slide]; if (a) return a; } catch (x) {}
    var g = document.getElementById('stage');
    return (g && g.dataset && g.dataset.slide) ? { id: g.dataset.slide, type: g.dataset.tipo } : null;
  }
  var reabriendo = false;
  document.addEventListener('click', function (e) {
    if (reabriendo) return;
    var b = e.target && e.target.closest && e.target.closest('#btn-next'); if (!b) return;
    var s = slideActual(); if (!s) return;
    if (!s || !(s.qKey === 'quiz1' || (D.despues && s.id === D.despues))) return;
    try { if (typeof puedeAvanzar === 'function' && !puedeAvanzar(s)) return; } catch (x) {}
    if (yaJugado()) return;
    if (document.body.classList.contains('v40-retry-on')) return;   // en «volver a hacerla» solo pasa por lo que cuenta para la nota
    e.stopImmediatePropagation(); e.preventDefault();
    abrir(function () { reabriendo = true; try { b.click(); } finally { reabriendo = false; } });
  }, true);

  /* para probar a mano desde la consola: AulaMinijuego.abrir() */
  window.AulaMinijuego = { abrir: function () { abrir(function () {}); }, clave: KEY };
})();
