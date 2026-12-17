/* ===========================================================================
   AULA · MENÚ DE JUEGO (Profe Luis)
   Un solo menú en lugar de tres franjas (barra de contexto + aviso rojo + encabezado de la clase).
   · Barra delgada: orbe de Sakura (abre el menú) · período/área/semana · nota · botón para retraer.
   · Retraída: solo queda el orbe flotando en la esquina → la clase usa toda la pantalla.
   · Panel tipo videojuego: título, jugador y nota, y las acciones de la clase (Copiar teoría, Taller,
     Guardar, Reintentar, Semanas, Inicio, Guardar y volver, En línea/Sin internet).
   · No duplica lógica: cada botón del panel «pulsa» el botón original de la clase (que queda oculto).
   · Arte: juego de Luis (recursos/imagenes/menu/). Respeta «reducir movimiento».
   · Lo carga aula-contexto.js en las clases (semanaN_...). Si algo falla, vuelve la barra de siempre.
   =========================================================================== */
(function () {
  'use strict';
  if (window.AulaMenu) return;
  var doc = document, root = doc.documentElement;

  /* ───────── Rutas del arte ───────── */
  var BASE = '';
  try { BASE = new URL('../imagenes/menu/', doc.currentScript.src).href; } catch (e) { /* abajo */ }
  if (!BASE) { try { BASE = new URL('../imagenes/menu/', doc.querySelector('script[src*="aula-contexto.js"]').src).href; } catch (e2) { BASE = '../../recursos/imagenes/menu/'; } }
  function IM(n) { return BASE + n + '.webp'; }

  var movimiento = !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var KEY = 'aula_menu_retraido';
  function leerPref() { try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } }
  function guardarPref(v) { try { localStorage.setItem(KEY, v ? '1' : '0'); } catch (e) { /* sin almacenamiento */ } }

  /* ───────── Estilos (se ponen ya, en el <head>, para que no parpadee la barra vieja) ───────── */
  var CSS =
    /* se oculta el encabezado propio de la clase: su información y botones viven ahora en el menú */
    'html.aula-m #hud,html.aula-m #barra{display:none!important}' +
    'html.aula-m #aula-ctx{background:linear-gradient(180deg,#1b1556 0%,#0b1130 100%)!important;border-bottom:3px solid #f5c542!important;box-shadow:0 3px 14px rgba(0,0,0,.5)!important}' +
    'html.aula-m #aula-ctx.am-oculta{display:none!important}' +
    '.am-strip{display:flex;align-items:center;gap:8px;height:42px;padding:0 8px 0 6px;font-family:"Nunito","Trebuchet MS",system-ui,sans-serif;color:#fff;box-sizing:border-box}' +
    '#aula-ctx .am-orb{position:relative;width:38px;height:38px;flex:none;padding:0;margin:0;border:0;background:none;cursor:pointer;border-radius:50%;-webkit-tap-highlight-color:transparent;box-shadow:none}' +
    '#aula-ctx .am-orb img{width:100%;height:100%;display:block;filter:drop-shadow(0 2px 3px rgba(0,0,0,.55));transition:transform .15s}' +
    '#aula-ctx .am-orb:hover img,#aula-ctx .am-orb:focus-visible img{transform:scale(1.1)}#aula-ctx .am-orb:focus-visible{outline:3px solid #fff;outline-offset:2px}' +
    '.am-dot{position:absolute;right:-2px;top:-2px;width:13px;height:13px;border-radius:50%;background:#ff3b5c;border:2px solid #fff;display:none}' +
    '.am-orb.alerta .am-dot,.am-mini.alerta .am-dot{display:block}' +
    '.am-ctx{display:flex;align-items:center;gap:6px;flex:none}' +
    '.am-chip{display:inline-block;font-weight:900;font-size:.76rem;line-height:1;letter-spacing:.03em;padding:5px 10px;border-radius:999px;white-space:nowrap}' +
    '.am-chip.per{background:#fff;color:#0d1b3d}' +
    '.am-chip.ar{background:linear-gradient(135deg,var(--am-c,#ffb020),var(--am-d,#ff6a00));color:#101938}' +
    '.am-chip.sem{border:2px solid var(--am-c,#ffb020);color:var(--am-c,#ffb020);padding:3px 9px}' +
    '.am-chip.fuera{background:#e11d48;color:#fff}' +
    '.am-titulo{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:800;font-size:.86rem;opacity:.92;padding-left:4px}' +
    '.am-sp{flex:1}' +
    '.am-stat{display:inline-flex;align-items:center;gap:4px;font-weight:900;font-size:.82rem;white-space:nowrap}' +
    '.am-stat img{height:20px;width:auto;display:block}' +
    '#aula-ctx .am-nota{display:inline-flex;align-items:center;gap:5px;flex:none;padding:3px 10px 3px 6px;border-radius:999px;border:2px solid #f5c542;background:rgba(255,255,255,.08);color:#fff;font:inherit;font-weight:900;font-size:.9rem;cursor:pointer;white-space:nowrap}' +
    '#aula-ctx .am-nota img{height:20px;width:auto}#aula-ctx .am-nota small{font-size:.66rem;opacity:.75;font-weight:800}#aula-ctx .am-nota.invalida{border-color:#ff6b81}' +
    '#aula-ctx .am-retraer{flex:none;width:28px;height:28px;border-radius:50%;border:2px solid #f5c542;background:rgba(0,0,0,.25);color:#f5c542;font-size:.8rem;line-height:1;cursor:pointer;padding:0;margin:0}' +
    '#aula-ctx .am-retraer:hover,#aula-ctx .am-nota:hover{background:rgba(245,197,66,.25)}' +
    /* orbe flotante cuando la barra está retraída */
    '.am-mini{position:fixed;top:6px;right:8px;z-index:2147483000;width:46px;height:46px;padding:0;border:0;background:none;cursor:pointer;display:none;-webkit-tap-highlight-color:transparent}' +
    '.am-mini.on{display:block}.am-mini img.o{width:100%;height:100%;display:block;filter:drop-shadow(0 3px 6px rgba(0,0,0,.6))}' +
    '.am-mini .nn{position:absolute;left:-10px;bottom:-4px;background:#0b1130;color:#fff;border:2px solid #f5c542;border-radius:999px;font:900 .68rem/1 Nunito,system-ui,sans-serif;padding:2px 6px}' +
    '.am-mini:hover img.o{transform:scale(1.08)}' +
    /* panel */
    '.am-fondo{position:fixed;inset:0;z-index:2147483001;background:rgba(6,6,26,.58);opacity:0;pointer-events:none;transition:opacity .18s}' +
    '.am-fondo.on{opacity:1;pointer-events:auto}' +
    '.am-panel{position:fixed;top:calc(var(--aula-h,0px) + 8px);left:8px;z-index:2147483002;width:min(448px,calc(100vw - 16px));max-height:calc(100vh - var(--aula-h,0px) - 18px);max-height:calc(100dvh - var(--aula-h,0px) - 18px);overflow:auto;box-sizing:border-box;' +
      'padding:12px 12px 12px;border-radius:24px;border:3px solid #f5c542;color:#fff;font-family:"Nunito","Trebuchet MS",system-ui,sans-serif;' +
      'background:radial-gradient(120% 90% at 0% 0%,rgba(255,122,184,.22),transparent 55%),radial-gradient(120% 90% at 100% 100%,rgba(122,92,255,.28),transparent 55%),linear-gradient(180deg,#1d1760,#0d1236);' +
      'box-shadow:0 14px 44px rgba(0,0,0,.65),inset 0 0 0 2px rgba(255,255,255,.07);opacity:0;pointer-events:none;transform:translateY(-8px) scale(.98);transition:opacity .16s,transform .16s;overscroll-behavior:contain}' +
    '.am-panel.on{opacity:1;pointer-events:auto;transform:none}' +
    '.am-cerrar{position:absolute;top:8px;right:10px;width:30px;height:30px;border-radius:50%;border:2px solid #f5c542;background:rgba(0,0,0,.35);color:#fff;font-size:1rem;line-height:1;cursor:pointer;padding:0;z-index:2}' +
    '.am-cab{position:relative;text-align:center;padding:20px 62px 16px;background:url(' + '%PLACA%' + ') center/100% 100% no-repeat;min-height:64px;box-sizing:border-box;margin:0 14px 8px}' +
    '.am-cab .t{font-weight:900;font-size:.95rem;line-height:1.2;color:#fff7d6;text-shadow:0 2px 0 #3a2208,0 0 10px rgba(255,207,74,.5)}' +
    '.am-cab .s{font-weight:700;font-size:.72rem;opacity:.85;margin-top:3px}' +
    '.am-fichas{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:2px 0 8px}' +
    '.am-alerta{margin:0 0 8px;padding:8px 12px;border-radius:14px;background:linear-gradient(135deg,#e11d48,#9f1239);font-weight:900;font-size:.82rem;line-height:1.3;text-align:center;border:2px solid #ffb3c1}' +
    '.am-jug{display:flex;align-items:center;gap:10px;padding:8px 10px;margin:0 0 8px;border-radius:18px;background:rgba(255,255,255,.07);border:2px solid rgba(245,197,66,.55)}' +
    '.am-jug img.r{width:56px;height:56px;flex:none;filter:drop-shadow(0 2px 4px rgba(0,0,0,.5))}' +
    '.am-jug .q{flex:1;min-width:0}.am-jug .n{font-weight:900;font-size:1rem;line-height:1.15;overflow:hidden;text-overflow:ellipsis}' +
    '.am-jug .g{font-weight:800;font-size:.72rem;opacity:.85;margin-top:2px}' +
    '.am-jug.invalido .g{display:inline-block;background:#e11d48;border-radius:8px;padding:2px 8px;opacity:1}' +
    '.am-jug .nota{display:flex;align-items:center;gap:4px;flex:none;font-weight:900;font-size:1.5rem;line-height:1}' +
    '.am-jug .nota img{height:30px;width:auto}.am-jug .nota small{font-size:.7rem;opacity:.75;font-weight:800}' +
    '.am-hint{margin:-2px 0 8px;font-size:.74rem;font-weight:800;text-align:center;color:#ffd9df}' +
    '.am-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:0 0 8px}' +
    '.am-st{display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 2px;border-radius:14px;background:rgba(255,255,255,.07);font-weight:900;font-size:.8rem;text-align:center;line-height:1.1}' +
    '.am-st img{height:22px;width:auto;display:block}.am-st small{font-size:.62rem;opacity:.8;font-weight:800}' +
    '.am-cofres{margin:0 0 8px;padding:8px 10px;border-radius:16px;background:rgba(255,255,255,.07)}' +
    '.am-cofres .f{display:flex;justify-content:space-between;align-items:flex-end;gap:4px;margin-bottom:6px}' +
    '.am-cofres .f img{height:34px;width:auto;opacity:.5;filter:grayscale(.6)}.am-cofres .f img.ab{opacity:1;filter:none}' +
    '.am-cofres .b{height:8px;border-radius:6px;background:rgba(0,0,0,.35);overflow:hidden}.am-cofres .b i{display:block;height:100%;background:linear-gradient(90deg,#ffcf4a,#ff7ab8)}' +
    '.am-cofres .p{margin-top:5px;font-size:.7rem;font-weight:800;text-align:center;opacity:.9}' +
    '.am-grid{display:grid;grid-template-columns:1fr 1fr;gap:7px}' +
    '.am-tile{position:relative;display:flex;align-items:center;gap:8px;min-height:50px;padding:6px 10px 6px 6px;border-radius:16px;border:2px solid #6f58ff;background:linear-gradient(180deg,#2c2478,#1b1556);color:#fff;font:inherit;font-weight:900;font-size:.82rem;line-height:1.15;text-align:left;cursor:pointer;box-shadow:0 3px 0 #0a0a30;-webkit-tap-highlight-color:transparent}' +
    '.am-tile img{width:36px;height:36px;object-fit:contain;flex:none;filter:drop-shadow(0 2px 2px rgba(0,0,0,.5))}' +
    '.am-tile small{display:block;font-size:.62rem;font-weight:800;opacity:.8;margin-top:1px}' +
    '.am-tile:hover,.am-tile:focus-visible{border-color:#f5c542;background:linear-gradient(180deg,#3a30a0,#241c70);transform:translateY(-1px)}.am-tile:focus-visible{outline:3px solid #fff}' +
    '.am-tile:active{transform:translateY(1px);box-shadow:0 1px 0 #0a0a30}' +
    '.am-tile.off{opacity:.42;cursor:not-allowed;filter:grayscale(.5)}' +
    '.am-tile.on-red{border-color:#8dffbd}.am-tile.off-red{border-color:#c4cce0;background:linear-gradient(180deg,#566079,#394258)}' +
    '.am-tile .bd{position:absolute;right:6px;top:4px;min-width:18px;height:18px;border-radius:9px;background:#22c55e;color:#04210f;font-size:.66rem;line-height:18px;text-align:center;padding:0 4px;display:none}' +
    '.am-tile .bd.on{display:block}' +
    '.am-main{grid-column:1/-1;display:flex;align-items:center;justify-content:center;gap:8px;height:56px;border:0;border-radius:0;background:url(' + '%PRINCIPAL%' + ') center/100% 100% no-repeat;color:#3a1d00;font:inherit;font-weight:900;font-size:.95rem;text-shadow:0 1px 0 rgba(255,255,255,.55);cursor:pointer;padding:0 40px;filter:drop-shadow(0 3px 3px rgba(0,0,0,.5))}' +
    '.am-main img{height:34px;width:auto}.am-main:hover{filter:drop-shadow(0 3px 3px rgba(0,0,0,.5)) brightness(1.08)}.am-main:focus-visible{outline:3px solid #fff;outline-offset:2px}' +
    '.am-pie{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:10px}' +
    '.am-pie button{font:inherit;font-weight:800;font-size:.76rem;color:#ffe9a8;background:rgba(0,0,0,.3);border:2px solid rgba(245,197,66,.6);border-radius:999px;padding:5px 12px;cursor:pointer}' +
    '.am-pie .l{opacity:.4;padding:3px 9px;font-size:.7rem}' +
    '@media(max-width:700px){.am-titulo{display:none}.am-sp{display:block}.am-chip.ar .tx{display:none}.am-stat.xp{display:none}}' +
    '@media(max-width:430px){.am-chip.sem .lg,.am-chip.per .lg{display:none}.am-grid{grid-template-columns:1fr 1fr}.am-tile{font-size:.76rem}}' +
    (movimiento ? '' : '.am-panel,.am-fondo{transition:none}.am-orb img,.am-mini img{transition:none}');

  function inyectarCSS() {
    if (doc.getElementById('aula-menu-css')) return;
    var s = doc.createElement('style'); s.id = 'aula-menu-css';
    s.textContent = CSS.replace('%PLACA%', IM('placa-dorada')).replace('%PRINCIPAL%', IM('btn-principal'));
    (doc.head || root).appendChild(s);
  }

  /* Se activa ya: la barra vieja no llega a pintarse. Si el montaje falla se desactiva (ver abajo). */
  root.classList.add('aula-m');
  inyectarCSS();
  var montado = false;
  function desactivar() { root.classList.remove('aula-m'); }
  setTimeout(function () { if (!montado && !doc.getElementById('aula-menu-panel')) desactivar(); }, 5000);

  /* ───────── Utilidades ───────── */
  function $(s, r) { return (r || doc).querySelector(s); }
  function el(t, c, h) { var e = doc.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function tx(e) { return e ? (e.textContent || '').replace(/\s+/g, ' ').trim() : ''; }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function pulsar(e) { if (!e) return; try { e.click(); } catch (x) { /* el botón original manda */ } }
  function img(n, alt, cls) { return '<img ' + (cls ? 'class="' + cls + '" ' : '') + 'src="' + IM(n) + '" alt="' + esc(alt || '') + '" draggable="false">'; }

  /* ───────── Lectura de lo que hay en la clase ───────── */
  function leer() {
    var d = {};
    var hud = $('#hud'), barra = $('#barra');
    d.familia = hud ? 'A' : (barra ? 'B' : 'N');
    d.titulo = tx($('.hud-title')) || tx($('h1')) || doc.title.replace(/^P\d.*?·\s*/, '');
    d.sub = tx($('.hud-sub'));
    var n = tx($('#nota-hud')) || tx($('#hud-nota'));
    var mn = n.match(/\d+(?:[.,]\d+)?/); d.nota = mn ? mn[0].replace(',', '.') : '0.0';
    d.nombre = tx($('#hud-nombre-texto')); d.grupo = tx($('#hud-grupo-texto'));
    var ins = $('#hud-nombre-badge'); d.invalido = !!(ins && ins.classList.contains('invalido')) || /SIN NOMBRE/i.test(d.nombre);
    d.aciertos = tx($('#aciertos-hud'));
    d.vidas = $('#vidas-hud') ? $('#vidas-hud').querySelectorAll('img').length : -1;
    var mon = tx($('#v35-cofre .mon')); var mm = mon.match(/\d+/); d.monedas = mm ? mm[0] : '';
    d.xp = tx($('#v35-cofre .xp')).replace(/^⭐\s*/, '') || tx($('#xp-hud'));
    d.prox = tx($('#v35-cofre .prox'));
    var cs = []; var lis = doc.querySelectorAll('#v35-cofre .c');
    for (var i = 0; i < lis.length; i++) cs.push({ ab: lis[i].getAttribute('data-abierto') === '1', t: lis[i].getAttribute('title') || '' });
    d.cofres = cs; var bi = $('#v35-cofre .barra i'); d.prog = bi ? parseFloat(bi.style.width) || 0 : 0;
    d.guardado = tx($('#save-indicator'));
    d.badge1 = tx($('#nb1-badge')); d.badge2 = tx($('#nb2-badge'));
    return d;
  }

  /* ───────── El menú ───────── */
  var M = {};   // referencias
  function montar(b, c) {
    if (montado) return;
    try {
      var fuera = !!c.fuera, retraido = leerPref();
      var strip = el('div', 'am-strip');
      b.style.setProperty('--am-c', c.c); b.style.setProperty('--am-d', c.d);
      /* orbe */
      var orb = el('button', 'am-orb' + (fuera ? ' alerta' : ''), img('orbe-sakura', 'Sakura') + '<span class="am-dot"></span>');
      orb.type = 'button'; orb.setAttribute('aria-label', 'Abrir el menú de la clase'); orb.setAttribute('aria-haspopup', 'dialog'); orb.setAttribute('aria-expanded', 'false');
      orb.title = 'Menú de la clase';
      var ctx = el('div', 'am-ctx',
        '<span class="am-chip per' + (fuera ? ' fuera' : '') + '"><span class="lg">PERÍODO </span>' + c.per + '</span>' +
        '<span class="am-chip ar">' + c.icono + ' <span class="tx">' + esc(c.area) + ' · </span>' + c.grado + '°</span>' +
        '<span class="am-chip sem"><span class="lg">SEMANA </span>' + (c.sem || '') + '</span>');
      var titulo = el('div', 'am-titulo');
      var stats = el('div', 'am-stats-strip', '');
      stats.style.cssText = 'display:flex;align-items:center;gap:10px;flex:none';
      var nota = el('button', 'am-nota', img('estrella', '') + '<span class="v">0.0</span><small>/5</small>');
      nota.type = 'button'; nota.title = 'Tu nota en esta clase. Toca para abrir el menú';
      var retr = el('button', 'am-retraer', '▲'); retr.type = 'button'; retr.title = 'Retraer la barra (más espacio para la clase)'; retr.setAttribute('aria-label', 'Retraer la barra');
      strip.appendChild(orb); strip.appendChild(ctx); strip.appendChild(titulo); strip.appendChild(stats); strip.appendChild(nota); strip.appendChild(retr);

      /* Nombre del estudiante y nota bien visibles: si otra persona abre el equipo, sabe de quién es la clase */
      (function () {
        var st = el('style'); st.textContent =
          '.am-quien{display:flex;align-items:center;gap:8px;flex:0 1 auto;min-width:0;margin-left:auto;padding:2px 16px 3px 6px;border-radius:999px;border:3px solid #fff;background:linear-gradient(100deg,#ff2e88,#8b3dff,#0ea5e9,#8b3dff,#ff2e88);background-size:300% 100%;color:#fff;box-shadow:0 0 14px #ff6bd5,0 0 26px #7c5cff}' +
          '.am-quien i{font-style:normal;font-size:1.35rem}.am-quien span{display:flex;flex-direction:column;line-height:1.05;min-width:0;text-align:left}' +
          '.am-quien small{font-size:.58rem;font-weight:900;letter-spacing:.08em;text-transform:uppercase;color:#fff3a6}' +
          '.am-quien b{font-size:1.15rem;font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:34vw;text-shadow:0 2px 3px #0009}' +
          '.am-quien.sin{background:#d81b45}' +
          '.am-nota.am-viva{margin:0 6px;padding:0 14px 0 8px!important;border:3px solid #fff!important;background:linear-gradient(180deg,#ffe45c,#ff9d00)!important;color:#3a2200!important;box-shadow:0 0 14px #ffd400,0 0 26px #ff9d00}' +
          '.am-nota.am-viva .v{font-size:1.3rem;font-weight:900}.am-nota.am-viva img{height:24px}' +
          '@media(prefers-reduced-motion:no-preference){.am-quien{animation:amQ 4s linear infinite}.am-quien i{animation:amS 1.6s ease-in-out infinite}.am-nota.am-viva{animation:amL 1.8s ease-in-out infinite}.am-nota.am-viva img{animation:amG 3s ease-in-out infinite}.am-nota.am-sube{animation:amP .5s ease 3}}' +
          '@keyframes amQ{to{background-position:300% 0}}@keyframes amS{50%{transform:translateY(-3px) rotate(10deg)}}@keyframes amL{50%{transform:scale(1.04)}}@keyframes amG{50%{transform:rotate(180deg) scale(1.15)}}@keyframes amP{50%{transform:scale(1.3)}}' +
          '@media(max-width:700px){.am-quien{padding:1px 8px 2px 4px;border-width:2px;gap:4px}.am-quien i{font-size:1rem}.am-quien b{font-size:.9rem;max-width:40vw}div:has(>.am-quien) .am-chip.per,div:has(>.am-quien) .am-chip.ar{display:none}.am-quien small{display:none}.am-nota.am-viva{padding:1px 7px 1px 4px!important}.am-nota.am-viva .v{font-size:1.1rem}.am-nota.am-viva img{height:20px}}';
        doc.head.appendChild(st);
        var quien = el('div', 'am-quien', '<i>👑</i><span><small>Clase de</small><b></b></span>');
        strip.insertBefore(quien, stats); nota.classList.add('am-viva');
        var antes = null;
        function ver() {
          var n = tx($('#hud-nombre-texto')), ins = $('#hud-nombre-badge');
          var sin = !n || n === '…' || /SIN NOMBRE/i.test(n) || !!(ins && ins.classList.contains('invalido'));
          var texto = sin ? 'Sin nombre' : n;
          if (quien.querySelector('b').textContent !== texto) { quien.querySelector('b').textContent = texto; quien.title = 'Clase de ' + texto; }
          quien.classList.toggle('sin', sin);
          var v = parseFloat(tx($('#nota-hud')) || tx($('#hud-nota'))) || 0;
          if (antes !== null && v > antes) { nota.classList.add('am-sube'); setTimeout(function () { nota.classList.remove('am-sube'); }, 1600); }
          antes = v;
        }
        ver(); setInterval(ver, 700);
      })();

      /* orbe flotante (barra retraída) */
      var mini = el('button', 'am-mini' + (fuera ? ' alerta' : ''), img('orbe-sakura', 'Sakura', 'o') + '<span class="nn">0.0</span><span class="am-dot"></span>');
      mini.type = 'button'; mini.setAttribute('aria-label', 'Abrir el menú de la clase'); mini.title = 'Menú de la clase';

      /* panel */
      var fondo = el('div', 'am-fondo'); fondo.id = 'aula-menu-fondo';
      var panel = el('div', 'am-panel'); panel.id = 'aula-menu-panel'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-modal', 'true'); panel.setAttribute('aria-label', 'Menú de la clase');
      M = { b: b, c: c, strip: strip, orb: orb, ctx: ctx, titulo: titulo, stats: stats, nota: nota, retr: retr, mini: mini, fondo: fondo, panel: panel, abierto: false };

      /* todo listo: se reemplaza la barra vieja de una vez */
      b.textContent = ''; b.classList.add('am-hecha'); b.appendChild(strip);
      doc.body.appendChild(mini); doc.body.appendChild(fondo); doc.body.appendChild(panel);

      orb.addEventListener('click', function () { alternar(); });
      mini.addEventListener('click', function () { alternar(); });
      nota.addEventListener('click', function () { alternar(); });
      retr.addEventListener('click', function () { retraer(true); });
      fondo.addEventListener('click', function () { cerrar(); });
      doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && M.abierto) { cerrar(); try { (retraidoAhora() ? mini : orb).focus(); } catch (x) { /* nada */ } } });

      montado = true;
      retraer(retraido, true);
      refrescar();
      vigilar();
      window.addEventListener('resize', function () { if (M.abierto) posicionar(); });
    } catch (err) { desactivar(); throw err; }
  }

  function retraidoAhora() { return M.b && M.b.classList.contains('am-oculta'); }
  function retraer(si, silencioso) {
    if (!M.b) return;
    M.b.classList.toggle('am-oculta', !!si); M.mini.classList.toggle('on', !!si);
    if (!silencioso) guardarPref(!!si);
    if (M.abierto) posicionar();
    /* la clase recalcula su alto (aula-contexto escucha el cambio de tamaño) */
    try { window.dispatchEvent(new Event('resize')); } catch (e) { /* nada */ }
    if (M.pie) M.pie.querySelector('.rt').textContent = si ? '▼ Mostrar la barra' : '▲ Retraer la barra';
  }

  function posicionar() {
    var h = M.b && !retraidoAhora() ? M.b.offsetHeight : 0;
    M.panel.style.top = (h + 8) + 'px';
  }
  function alternar() { if (M.abierto) cerrar(); else abrir(); }
  function abrir() {
    refrescar(true); posicionar();
    M.abierto = true; M.fondo.classList.add('on'); M.panel.classList.add('on');
    M.orb.setAttribute('aria-expanded', 'true');
    try { var p = M.panel.querySelector('.am-tile:not(.off),.am-main'); if (p) p.focus({ preventScroll: true }); } catch (e) { /* nada */ }
  }
  function cerrar() {
    M.abierto = false; M.fondo.classList.remove('on'); M.panel.classList.remove('on'); M.orb.setAttribute('aria-expanded', 'false');
  }

  /* acciones del panel según el tipo de encabezado de la clase */
  function fuente(sel) { return $(sel); }
  function acciones(d) {
    var A = [];
    var hud = d.familia === 'A';
    if (hud) {
      A.push({ id: 'teoria', ico: 'ico-pergamino', t: 'Copiar teoría', f: function () { return $('#hud .nb1') || $('.topbtn-img.nb1'); }, bd: d.badge1 });
      A.push({ id: 'taller', ico: 'ico-fuego', t: 'Taller en clase', f: function () { return $('#hud .nb2') || $('.topbtn-img.nb2'); }, bd: d.badge2 });
      A.push({ id: 'guardar', ico: 'ico-escudo', t: 'Guardar', sub: d.guardado, f: function () { return $('#hud .hbtn.save') || $('.hbtn.save'); } });
      A.push({ id: 'reint', ico: 'ico-corazon', t: 'Reintentar', f: function () { return $('#btn-reintentar'); } });
    } else if (d.familia === 'B' && $('#v39-btn')) {
      A.push({ id: 'menu', ico: 'btn-config', t: 'Menú de la clase', sub: 'guardar, salir…', f: function () { return $('#v39-btn'); } });
    }
    A.push({ id: 'semanas', ico: 'ico-medalla', t: 'Semanas', href: M.c.hrefSemanas });
    A.push({ id: 'inicio', ico: 'ico-sakura', t: 'Inicio', href: M.c.hrefInicio });
    A.push({ id: 'red', ico: 'ico-rayo', t: 'En línea', f: function () { return M.c.bt; }, red: true });
    return A;
  }

  /* ───────── Pintar / refrescar ───────── */
  var ultimoPanel = '';
  function refrescar(forzar) {
    if (!montado) return;
    var d = leer(), c = M.c;
    /* barra */
    M.titulo.textContent = d.titulo;
    M.nota.querySelector('.v').textContent = d.nota; M.nota.classList.toggle('invalida', !!d.invalido);
    M.mini.querySelector('.nn').textContent = d.nota;
    var alerta = !!c.fuera || !!d.invalido;
    M.orb.classList.toggle('alerta', alerta); M.mini.classList.toggle('alerta', alerta);
    var s = '';
    if (d.familia === 'B') {
      if (d.monedas !== '') s += '<span class="am-stat">' + img('moneda', 'monedas') + d.monedas + '</span>';
      if (d.xp) s += '<span class="am-stat xp">' + img('estrella', 'XP') + esc(d.xp.replace(/\s*XP.*$/, '')) + ' XP</span>';
      if (d.vidas >= 0) s += '<span class="am-stat">' + img('corazon', 'vidas') + d.vidas + '</span>';
    }
    if (M.stats.innerHTML !== s) M.stats.innerHTML = s;
    /* panel (solo si está abierto o se fuerza) */
    if (!M.abierto && !forzar) return;
    pintarPanel(d);
  }

  function pintarPanel(d) {
    var c = M.c, p = M.panel;
    var h = '';
    h += '<button type="button" class="am-cerrar" aria-label="Cerrar el menú">✕</button>';
    h += '<div class="am-cab"><div class="t">' + esc(d.titulo) + '</div>' + (d.sub ? '<div class="s">' + esc(d.sub) + '</div>' : '') + '</div>';
    h += '<div class="am-fichas"><span class="am-chip per' + (c.fuera ? ' fuera' : '') + '">PERÍODO ' + c.per + '</span><span class="am-chip ar">' + c.icono + ' ' + esc(c.area) + ' · ' + c.grado + '°</span><span class="am-chip sem">SEMANA ' + (c.sem || '') + '</span></div>';
    if (c.fuera) h += '<div class="am-alerta">⚠️ ¡Cuidado! Esta clase es del PERÍODO ' + c.per + ' y ahora vamos en el PERÍODO ' + c.actual + '</div>';
    /* jugador */
    var nombre = d.nombre || 'Jugador';
    h += '<div class="am-jug' + (d.invalido ? ' invalido' : '') + '">' + img('orbe-sakura-feliz', 'Sakura', 'r') +
      '<div class="q"><div class="n">' + esc(nombre) + '</div>' + (d.grupo ? '<div class="g">' + esc(d.grupo) + '</div>' : '') + '</div>' +
      '<div class="nota">' + img('estrella', '') + '<span>' + esc(d.nota) + '</span><small>/5.0</small></div></div>';
    if (d.invalido) h += '<div class="am-hint">Entra desde el índice de tu materia para que tu nota cuente.</div>';
    /* tablero del juego (monedas, XP, vidas, cofres) */
    if (d.familia === 'B') {
      h += '<div class="am-stats">' +
        '<div class="am-st">' + img('moneda', '') + (d.monedas !== '' ? d.monedas : '0') + '<small>monedas</small></div>' +
        '<div class="am-st">' + img('estrella', '') + esc((d.xp || '').replace(/\s*XP.*$/, '') || '0') + '<small>XP</small></div>' +
        '<div class="am-st">' + img('corazon', '') + (d.vidas >= 0 ? d.vidas : '') + '<small>vidas</small></div>' +
        '<div class="am-st">✅<span>' + esc(d.aciertos.replace(/\s*✅/, '') || '—') + '</span><small>aciertos</small></div></div>';
      if (d.cofres.length) {
        h += '<div class="am-cofres"><div class="f">' + d.cofres.map(function (k) { return '<img class="' + (k.ab ? 'ab' : '') + '" src="' + IM(k.ab ? 'cofre-abierto' : 'cofre-cerrado') + '" alt="' + (k.ab ? 'cofre abierto' : 'cofre cerrado') + '" title="' + esc(k.t) + '">'; }).join('') +
          '</div><div class="b"><i style="width:' + Math.max(0, Math.min(100, d.prog)) + '%"></i></div>' + (d.prox ? '<div class="p">' + esc(d.prox) + '</div>' : '') + '</div>';
      }
    }
    /* acciones */
    var A = acciones(d); h += '<div class="am-grid">';
    A.forEach(function (a, i) {
      var f = a.f ? a.f() : null, dis = false, rotulo = a.t, sub = a.sub || '', cls = 'am-tile';
      if (a.red) { var off = /sin internet/i.test(tx(f)) || (f && f.classList.contains('off')); rotulo = off ? 'Sin internet' : 'En línea'; sub = 'toca para cambiar'; cls += off ? ' off-red' : ' on-red'; }
      if (a.f && !f) dis = true;
      if (f && (f.disabled || f.classList.contains('disabled') || f.getAttribute('aria-disabled') === 'true' || (a.id === 'reint' && f.offsetParent === null && getComputedStyle(f).display === 'none'))) dis = true;
      if (a.id === 'reint' && f) { var cs = getComputedStyle(f); if (cs.opacity !== '' && parseFloat(cs.opacity) < 0.6) dis = true; }
      h += '<button type="button" class="' + cls + (dis ? ' off' : '') + '" data-i="' + i + '"' + (dis ? ' aria-disabled="true"' : '') + '>' + img(a.ico, '') + '<span>' + esc(rotulo) + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</span>' + (a.bd ? '<span class="bd on">' + esc(a.bd) + '</span>' : '<span class="bd"></span>') + '</button>';
    });
    /* salir guardando: botón principal dorado (solo clases con encabezado propio) */
    var salir = d.familia === 'A' ? $('#btn-inicio') : null;
    if (salir) h += '<button type="button" class="am-main" data-main="1">' + img('btn-regreso', '') + 'Guardar y volver al índice</button>';
    h += '</div>';
    h += '<div class="am-pie"><button type="button" class="rt">' + (retraidoAhora() ? '▼ Mostrar la barra' : '▲ Retraer la barra') + '</button>' + (($('#pd-secret-L') || $('#v39-secret')) ? '<button type="button" class="l" title="Docente">ℒ</button>' : '') + '</div>';
    if (h === ultimoPanel && !M._rehacer) return;
    ultimoPanel = h; M._rehacer = false;
    p.innerHTML = h; M.pie = p.querySelector('.am-pie');
    p.querySelector('.am-cerrar').onclick = function () { cerrar(); };
    var tiles = p.querySelectorAll('.am-tile');
    for (var i = 0; i < tiles.length; i++) (function (t) {
      t.onclick = function () {
        var a = A[+t.getAttribute('data-i')]; if (!a || t.classList.contains('off')) return;
        if (a.href) { location.href = a.href; return; }
        var f = a.f ? a.f() : null;
        if (a.red) { pulsar(f); setTimeout(function () { refrescar(true); }, 120); return; }   // alterna En línea / Sin internet sin cerrar
        cerrar(); setTimeout(function () { pulsar(f); }, 60);
      };
    })(tiles[i]);
    var mn = p.querySelector('.am-main'); if (mn) mn.onclick = function () { cerrar(); setTimeout(function () { pulsar($('#btn-inicio')); }, 60); };
    p.querySelector('.rt').onclick = function () { retraer(!retraidoAhora()); posicionar(); refrescar(true); };
    var l = p.querySelector('.l'); if (l) l.onclick = function () { cerrar(); setTimeout(function () { pulsar($('#pd-secret-L') || $('#v39-secret')); }, 60); };
  }

  /* ───────── Mantener la información al día ───────── */
  var tmr = null;
  function programar() { clearTimeout(tmr); tmr = setTimeout(function () { try { refrescar(); } catch (e) { /* nada */ } }, 150); }
  function vigilar() {
    var intentos = 0;
    (function enganchar() {
      var src = [$('#hud'), $('#barra'), M.c && M.c.bt, $('#save-indicator')].filter(Boolean);
      if (!src.length && intentos++ < 20) { setTimeout(enganchar, 250); return; }
      if (!window.MutationObserver) return;
      src.forEach(function (s) { try { new MutationObserver(programar).observe(s, { subtree: true, childList: true, characterData: true, attributes: true }); } catch (e) { /* nada */ } });
    })();
    setInterval(function () { try { refrescar(); } catch (e) { /* nada */ } }, 2500);   // respaldo (por si algo cambia sin avisar)
  }

  window.AulaMenu = {
    montar: montar, desactivar: desactivar, abrir: function () { if (montado) abrir(); }, cerrar: function () { if (montado) cerrar(); },
    retraer: function (v) { if (montado) retraer(v); }, estado: function () { return { montado: montado, abierto: !!M.abierto, retraido: retraidoAhora() }; }
  };
})();

/* ═══ barra inferior compacta (Anterior · avance · cronómetro · Siguiente) ═══ */
(function () {
  var D = document;
  function montar() {
    var nav = D.getElementById('nav-bot') || D.querySelector('#pie .nav'); if (!nav || D.getElementById('nb-juego-css')) return;
    var nuevo = nav.id !== 'nav-bot'; nav.classList.add('nb-juego');
    var I = '../../recursos/imagenes/interfaz/';
    var st = D.createElement('style'); st.id = 'nb-juego-css';
    st.textContent =
      'body .nb-juego.nb-juego{display:flex!important;align-items:center;justify-content:space-between;gap:10px;min-height:0!important;height:auto!important;padding:5px 12px calc(5px + env(safe-area-inset-bottom,0px))!important;background:linear-gradient(90deg,#1b1760,#2b2390 50%,#1b1760)!important;border-top:3px solid #ffd54a!important}' +
      'body .nb-juego.nb-juego #btn-prev,body .nb-juego.nb-juego #btn-next{flex:0 0 auto!important;min-width:0!important;margin:0!important;display:flex!important;align-items:center;justify-content:center;gap:7px;width:auto!important;height:42px!important;min-height:0!important;padding:0 14px!important;border:2px solid #fff!important;border-radius:14px!important;cursor:pointer;color:#fff;font:900 .95rem Nunito,system-ui,sans-serif;text-shadow:0 2px 2px rgba(0,0,0,.45);background:linear-gradient(180deg,#a78bfa,#6d28d9)!important;box-shadow:0 4px 0 #3b0f7a!important;transition:scale .15s,filter .15s}' +
      'body .nb-juego.nb-juego #btn-next{background:linear-gradient(180deg,#4ade80,#0f9d58)!important;box-shadow:0 4px 0 #05603c!important}' +
      'body .nb-juego.nb-juego #btn-prev>*,body .nb-juego.nb-juego #btn-next>*{display:none!important}body .nb-juego.nb-juego #btn-prev,body .nb-juego.nb-juego #btn-next{font-size:0!important}body .nb-juego.nb-juego #btn-prev::after,body .nb-juego.nb-juego #btn-next::before{font:900 .95rem Nunito,system-ui,sans-serif}' +
      'body .nb-juego.nb-juego #btn-prev::before,body .nb-juego.nb-juego #btn-next::after{content:""!important;width:28px;height:28px;flex:none;background:url(' + I + 'nav_shuriken.webp) center/contain no-repeat}' +
      'body .nb-juego.nb-juego #btn-next::after{width:32px;height:32px;background-image:url(' + I + 'nav_cohete.webp)}' +
      'body .nb-juego.nb-juego #btn-prev::after{content:"❮ Anterior"!important}body .nb-juego.nb-juego #btn-next::before{content:"Siguiente ❯"!important}body .nb-juego.nb-juego #btn-next[data-fin]::before{content:attr(data-fin)!important}' +
      'body .nb-juego.nb-juego button:hover:not(:disabled){filter:brightness(1.12);scale:1.05}body .nb-juego.nb-juego button:active:not(:disabled){translate:0 3px}' +
      'body .nb-juego.nb-juego button:disabled{filter:grayscale(.9) brightness(.8);cursor:not-allowed;opacity:.75}' +
      'body .nb-juego.nb-juego #slide-counter{position:relative;margin:0 auto;padding:3px 16px 9px;border-radius:99px;background:#0b0840;border:2px solid #7c6cff;color:#fff!important;font:900 .85rem Nunito,system-ui,sans-serif;white-space:nowrap}' +
      'body .nb-juego.nb-juego #slide-counter::after{content:"";position:absolute;left:10px;bottom:4px;height:4px;border-radius:9px;width:calc((100% - 20px) * var(--pr,0));background:linear-gradient(90deg,#22d3ee,#a3e635,#ffd54a);transition:width .4s}' +
      /* cronómetro: aro que se vacía con los segundos */
      'body .nb-juego.nb-juego #cronometro-lect{display:flex!important;flex:none;font-size:0!important;align-items:center;gap:8px;margin:0!important;padding:0!important;width:auto!important;min-width:0!important;background:none!important;border:0!important;box-shadow:none!important}' +
      'body .nb-juego.nb-juego #cronometro-lect>*{display:none!important}' +
      'body .nb-juego.nb-juego #cronometro-lect::before{content:attr(data-s);flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;color:#fff;font:900 1.05rem Nunito,system-ui,sans-serif;background:radial-gradient(closest-side,#0b0840 72%,transparent 74% 100%),conic-gradient(var(--c,#22d3ee) calc(var(--p,1)*360deg),rgba(255,255,255,.2) 0);box-shadow:0 0 12px var(--c,#22d3ee)}' +
      'body .nb-juego.nb-juego #cronometro-lect::after{content:"⏳ Lee con atención";color:#fff3a6;font:900 .72rem Nunito,system-ui,sans-serif;white-space:nowrap}' +
      '@media(prefers-reduced-motion:no-preference){body .nb-juego.nb-juego #btn-prev:not(:disabled)::before{animation:nbG 6s linear infinite}body .nb-juego.nb-juego #btn-next:not(:disabled)::after{animation:nbV 1.4s ease-in-out infinite}body .nb-juego.nb-juego #cronometro-lect.urge::before{animation:nbL .5s ease-in-out infinite}}' +
      '@keyframes nbG{to{rotate:360deg}}@keyframes nbV{50%{translate:5px -2px}}@keyframes nbL{50%{scale:1.14}}' +
      '@media(max-width:700px){body .nb-juego.nb-juego{gap:5px;padding-left:6px!important;padding-right:6px!important}body .nb-juego.nb-juego #btn-prev,body .nb-juego.nb-juego #btn-next{padding:0 9px!important;height:40px!important}body .nb-juego.nb-juego #btn-prev::after{content:"❮"!important}body .nb-juego.nb-juego #btn-next::before{content:"❯"!important}body .nb-juego.nb-juego #cronometro-lect::after{display:none}body .nb-juego.nb-juego #cronometro-lect::before{width:40px;height:40px;font-size:.95rem}body .nb-juego.nb-juego #slide-counter{padding:3px 9px 9px;font-size:.72rem}}';
    D.head.appendChild(st);
    var sig = D.getElementById('btn-next');
    if (nuevo) {
      nav.style.cssText += ';border-radius:16px;flex-wrap:nowrap';
      var cont = D.createElement('span'); cont.id = 'slide-counter'; nav.insertBefore(cont, sig);
      /* El motor 44 va encerrado y cuenta 12 s de lectura sin mostrarlos. Se lee su aviso
         «⏱️ Lee con calma» para dibujar el aro, y sus datos para saber en qué diapositiva va. */
      var ids = [];
      try { ids = JSON.parse(D.getElementById('datos-clase').textContent).slides.map(function (x) { return String(x.id); }); } catch (e) {}
      var fin = 0, vista = '';
      setInterval(function () {
        var stage = D.getElementById('stage'), razon = D.getElementById('razon-bloqueo');
        var id = stage ? stage.dataset.slide : '', n = ids.indexOf(id);
        if (n >= 0) { var t = (n + 1) + ' / ' + ids.length; if (cont.textContent !== t) cont.textContent = t; }
        var leyendo = !!razon && razon.textContent.indexOf('⏱') === 0, c = D.getElementById('cronometro-lect');
        if (id !== vista) { vista = id; fin = 0; if (c) { c.remove(); c = null; } }
        if (!leyendo) { fin = 0; if (c) c.remove(); }
        else {
          if (!fin) fin = Date.now() + 12000;
          var q = Math.ceil((fin - Date.now()) / 1000);
          if (q > 0) {
            if (!c) { c = D.createElement('div'); c.id = 'cronometro-lect'; nav.insertBefore(c, sig); }
            if (c.textContent !== q + ' s') c.textContent = q + ' s';
          } else if (c) c.remove();
        }
        var x = sig.textContent.trim(); if (x && !/siguiente/i.test(x)) sig.dataset.fin = x; else delete sig.dataset.fin;
        ver();
      }, 400);
    }
    function ver() {
      var c = D.getElementById('slide-counter'), m = c && c.textContent.match(/(\d+)\s*\/\s*(\d+)/);
      if (m) c.style.setProperty('--pr', (m[1] / m[2]).toFixed(3));
      var cr = D.getElementById('cronometro-lect'); if (!cr) return;
      var t = cr.textContent.replace(/\s+/g, ' '), x = t.match(/(\d+)\s*s\b/) || t.match(/(\d+)/); if (!x) return;
      var seg = +x[1]; if (!cr._total || seg > cr._total) cr._total = seg || 1;
      if (cr.dataset.s !== String(seg)) {
        cr.dataset.s = seg; cr.title = 'Continúa en ' + seg + ' segundos';
        cr.style.setProperty('--p', (seg / cr._total).toFixed(3));
        cr.style.setProperty('--c', seg <= 5 ? '#ff5d7a' : seg <= 10 ? '#ffd54a' : '#22d3ee');
        cr.classList.toggle('urge', seg <= 5);
      }
    }
    new MutationObserver(ver).observe(nav, { childList: true, subtree: true, characterData: true }); ver();
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', montar); else montar();
})();
