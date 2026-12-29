/* Aula Gamificada — LOS DOS CUADERNOS (teoría y taller en clase)
   Funciona en CUALQUIER clase, sin importar su motor. Contenido: aula-cuadernos-datos.js (clave p. ej. mat4_p4_s1).
   Reglas del Profe (docs/REGLAS_DE_CLASE.md §6):
   · Se COPIAN A MANO en el cuaderno físico. En el computador NO se escribe nada (no hay ningún campo de texto).
   · Teoría = lo básico y corto (título, teoría, fórmula, ejemplo). Taller = 5 ejercicios.
   · Nada de esto entra en la nota: la nota final sale SOLO de los quizzes. El docente califica el taller en el cuaderno físico. */
(function () {
  'use strict';
  if (window.AulaCuadernos) return;
  var m = location.pathname.match(/semana(\d+)_(mat|tec)(\d)_p(\d)/);
  if (!m) return;
  var KEY = m[2] + m[3] + '_p' + m[4] + '_s' + m[1];
  var D = (window.AULA_CUADERNOS || {})[KEY];
  if (!D) { try { console.warn('[cuadernos] Falta el contenido de ' + KEY + ' en aula-cuadernos-datos.js'); } catch (e) {} return; }

  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function rico(parent, txt) {                       // **resaltado** sin innerHTML
    String(txt).split(/(\*\*[^*]+\*\*)/).forEach(function (p) {
      if (!p) return;
      if (/^\*\*[^*]+\*\*$/.test(p)) parent.appendChild(el('mark', 'cq-mk', p.slice(2, -2))); else parent.appendChild(document.createTextNode(p));
    });
    return parent;
  }
  function usuario() { try { var s = JSON.parse(localStorage.getItem('aula_sesion_v1') || '{}'); return (s.nombre || 'anon'); } catch (e) { return 'anon'; } }
  var K = function (t) { return 'aula_cuad_' + KEY + '_' + t + '_' + usuario(); };
  function marcado(t) { try { return !!localStorage.getItem(K(t)); } catch (e) { return false; } }
  function marcar(t, v) {
    try { if (v) localStorage.setItem(K(t), '1'); else localStorage.removeItem(K(t)); } catch (e) {}
    try { var a = (t === 'teoria') ? 'cuaderno1_confirmado' : 'taller_visto'; st.acts[a] = !!v; save(); if (typeof actualizarBadgesCuadernos === 'function') actualizarBadgesCuadernos(); } catch (e) {}   // clases del Período 4
    pintaDock();
  }

  /* ───────────── estilos ───────────── */
  var css = el('style'); css.textContent = '' +
    '#cq-dock{position:fixed;right:8px;top:50%;transform:translateY(-50%);z-index:1500;display:flex;flex-direction:column;gap:10px;font-family:"Nunito",system-ui,sans-serif}' +
    '.cq-tab{position:relative;display:flex;flex-direction:column;align-items:center;gap:1px;width:112px;padding:9px 6px 8px;border:3px solid #fff;border-radius:16px;color:#fff;cursor:pointer;font:inherit;font-weight:900;line-height:1.05;text-align:center;box-shadow:0 5px 0 rgba(0,0,0,.35),0 8px 18px rgba(0,0,0,.35);touch-action:manipulation}' +
    '.cq-tab b{font-size:1.55rem;line-height:1}.cq-tab span{font-size:.62rem;letter-spacing:.06em;opacity:.92}.cq-tab strong{font-size:.95rem;letter-spacing:.02em}' +
    '.cq-tab.t{background:linear-gradient(160deg,#7c5cff,#4338ca)}.cq-tab.k{background:linear-gradient(160deg,#22c55e,#15803d)}' +
    '.cq-tab:active{transform:translateY(3px);box-shadow:0 2px 0 rgba(0,0,0,.35)}' +
    '.cq-tab .ok{position:absolute;top:-9px;right:-7px;width:26px;height:26px;border-radius:50%;background:#facc15;color:#422006;border:3px solid #fff;display:none;place-items:center;font-size:.9rem}' +
    '.cq-tab.hecho .ok{display:grid}' +
    '.cq-tab.pulso{animation:cqPulso 1.2s ease-in-out 5}@keyframes cqPulso{50%{transform:scale(1.1);box-shadow:0 0 0 8px rgba(250,204,21,.45),0 5px 0 rgba(0,0,0,.35)}}' +
    '#cq-aviso{position:fixed;right:132px;top:50%;transform:translateY(-50%);z-index:1500;background:#fff;color:#1b1448;border:3px solid #facc15;border-radius:14px;padding:8px 12px;font:900 .85rem "Nunito",system-ui,sans-serif;box-shadow:0 6px 16px rgba(0,0,0,.4);display:none;max-width:190px}' +
    '#cq-aviso::after{content:"";position:absolute;right:-12px;top:50%;margin-top:-8px;border:8px solid transparent;border-left:12px solid #facc15;border-right:0}' +
    'body.v38 #cq-dock{top:auto;bottom:70px;transform:none;right:6px}body.v38 .cq-tab{width:calc(clamp(118px,8.5vw,142px) - 12px);padding:7px 4px}body.v38 #cq-aviso{right:calc(clamp(118px,8.5vw,142px) + 8px);top:auto;bottom:120px;transform:none}' +
    '@media(max-width:1100px){#cq-dock,body.v38 #cq-dock{top:auto;bottom:72px;left:50%;right:auto;transform:translateX(-50%);flex-direction:row;gap:8px}.cq-tab,body.v38 .cq-tab{width:auto;flex-direction:row;gap:6px;padding:6px 12px}.cq-tab span{display:none}.cq-tab b{font-size:1.2rem}.cq-tab strong{font-size:.85rem}#cq-aviso,body.v38 #cq-aviso{display:none!important}}' +
    /* ventana */
    '#cq-ov{position:fixed;inset:0;z-index:2147483100;background:rgba(5,8,26,.9);display:none;align-items:center;justify-content:center;padding:calc(var(--aula-h,0px) + 8px) 8px 8px;font-family:"Nunito",system-ui,sans-serif}#cq-ov.ver{display:flex}' +
    '.cq-caja{width:min(98vw,860px);max-height:100%;display:flex;flex-direction:column;background:#1b1448;border:4px solid #facc15;border-radius:22px;box-shadow:0 0 0 3px #0a0630,0 16px 50px rgba(0,0,0,.7);overflow:hidden}' +
    '.cq-top{display:flex;align-items:stretch;gap:6px;padding:8px 8px 0;background:#2b1b6b}' +
    '.cq-sw{flex:1;font:inherit;font-weight:900;font-size:clamp(.85rem,1.6vw,1.05rem);color:#cbd5ff;background:#3a2a8a;border:0;border-radius:12px 12px 0 0;padding:9px 6px;cursor:pointer}' +
    '.cq-sw.on{color:#1b1448;background:#fffdf5}.cq-sw.on.k{background:#fffdf5}' +
    '.cq-x{flex:none;width:40px;font:inherit;font-size:1.3rem;font-weight:900;color:#fff;background:#dc2626;border:0;border-radius:12px 12px 0 0;cursor:pointer}' +
    '.cq-cuerpo{overflow:auto;background:#fffdf5;padding:12px 14px 14px}' +
    '.cq-aviso-copia{display:flex;gap:10px;align-items:center;background:linear-gradient(135deg,#fde68a,#fbbf24);border:3px solid #92400e;border-radius:14px;padding:9px 12px;margin-bottom:12px;color:#3b2200;font-weight:900;font-size:clamp(.9rem,1.7vw,1.1rem);line-height:1.25}' +
    '.cq-aviso-copia .l{font-size:1.9rem;flex:none}.cq-aviso-copia small{display:block;font-weight:800;font-size:.8em;opacity:.85}' +
    '.cq-papel{position:relative;border:3px solid #1b1448;border-radius:14px;padding:12px 14px 12px 58px;background-color:#fff;' +
      'background-image:linear-gradient(90deg,transparent 42px,#f87171 42px,#f87171 44px,transparent 44px),repeating-linear-gradient(#fff 0,#fff 33px,#bfdbfe 33px,#bfdbfe 35px);background-position:0 0,0 8px}' +
    '.cq-papel::before{content:"";position:absolute;left:11px;top:14px;bottom:14px;width:18px;background:radial-gradient(circle,#1b1448 0 5px,transparent 6px) 0 0/18px 44px repeat-y;opacity:.7}' +
    '.cq-papel .cq-etq-borde{position:absolute;top:-13px;left:60px;background:#1b1448;color:#fde047;font-weight:900;font-size:.8rem;letter-spacing:.08em;padding:2px 12px;border-radius:99px}' +
    '.cq-lineas{list-style:none;margin:6px 0 0;padding:0;display:grid;gap:10px}' +
    '.cq-l{position:relative;color:#1b1448;font-size:clamp(1rem,1.9vw,1.25rem);line-height:1.4;font-weight:700}' +
    '.cq-n{position:absolute;left:-52px;top:1px;width:28px;height:28px;border-radius:50%;background:#4F46E5;color:#fff;border:2px solid #1b1448;display:grid;place-items:center;font-weight:900;font-size:.9rem}' +
    '.cq-etq{display:block;font-size:.68rem;font-weight:900;letter-spacing:.1em;color:#6d28d9;margin-bottom:1px}' +
    '.cq-titulo .cq-txt{font-family:"Fredoka One","Nunito",system-ui,sans-serif;font-weight:400;font-size:clamp(1.4rem,3vw,2rem);color:#4338ca;text-decoration:underline wavy #facc15;text-underline-offset:6px;line-height:1.2}' +
    '.cq-formula{background:#ecfccb;border:3px dashed #65a30d;border-radius:12px;padding:6px 10px;margin-left:-6px}.cq-formula .cq-etq{color:#3f6212}.cq-formula .cq-txt{font-weight:900;font-size:1.08em;color:#14532d}' +
    '.cq-ejemplo{background:#e0f2fe;border:3px solid #38bdf8;border-radius:12px;padding:6px 10px;margin-left:-6px}.cq-ejemplo .cq-etq{color:#075985}' +
    '.cq-mk{background:linear-gradient(transparent 38%,#fde047 38%);color:inherit;padding:0 2px;border-radius:3px}' +
    '.cq-ej-txt{white-space:pre-wrap}' +
    '.cq-pie{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:12px}' +
    '.cq-btn{font:inherit;font-weight:900;font-size:clamp(.95rem,1.8vw,1.1rem);border:3px solid #1b1448;border-radius:14px;padding:10px 18px;cursor:pointer;color:#1b1448;box-shadow:0 4px 0 #0a0630;touch-action:manipulation}' +
    '.cq-btn.v{background:#86efac}.cq-btn.g{background:#e5e7eb}.cq-btn.v.hecho{background:#facc15}' +
    '.cq-btn:active{transform:translateY(2px);box-shadow:0 2px 0 #0a0630}' +
    '.cq-nota-pie{margin-top:8px;text-align:center;font-size:.8rem;font-weight:800;color:#6b7280}' +
    '@media(max-width:560px){.cq-papel{padding-left:50px}.cq-n{left:-44px}.cq-papel::before{left:8px}}';
  document.head.appendChild(css);

  /* ───────────── contenido ───────────── */
  function lista(tipo) {
    var L = [];
    if (tipo === 'teoria') {
      L.push({ c: 'cq-titulo', e: 'TÍTULO · escríbelo y subráyalo', t: D.tema + ':' });
      D.teoria.forEach(function (x) { L.push({ c: '', e: '', t: x }); });
      if (D.grafico) L.push({ c: '', e: 'COPIA ESTE CUADRO', h: D.grafico, t: '' });
      (D.formulas || []).forEach(function (x) { L.push({ c: 'cq-formula', e: '📐 FÓRMULA / REGLA', t: x }); });
      L.push({ c: 'cq-ejemplo', e: '✏️ EJEMPLO', t: D.ejemplo });
    } else {
      L.push({ c: 'cq-titulo', e: 'TÍTULO · escríbelo y subráyalo', t: 'Taller en clase: ' + D.tema });
      D.taller.forEach(function (x, i) { L.push({ c: '', e: 'EJERCICIO ' + (i + 1), t: x, ej: true }); });
    }
    return L;
  }
  var ov = el('div'); ov.id = 'cq-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); document.body.appendChild(ov);
  var actual = 'teoria';
  function pintar(tipo) {
    actual = tipo; var T = tipo === 'teoria', L = lista(tipo);
    ov.textContent = '';
    var caja = el('div', 'cq-caja'), top = el('div', 'cq-top');
    [['teoria', '📒 Cuaderno de TEORÍA', 't'], ['taller', '📝 Cuaderno de TALLER', 'k']].forEach(function (x) {
      var b = el('button', 'cq-sw ' + x[2] + (x[0] === tipo ? ' on' : ''), x[1] + (marcado(x[0]) ? ' ✓' : '')); b.type = 'button'; b.onclick = function () { pintar(x[0]); }; top.appendChild(b);
    });
    var cx = el('button', 'cq-x', '✕'); cx.type = 'button'; cx.setAttribute('aria-label', 'Cerrar'); cx.onclick = cerrar; top.appendChild(cx);
    var cu = el('div', 'cq-cuerpo');
    var av = el('div', 'cq-aviso-copia'); av.appendChild(el('div', 'l', '✍️'));
    var tx = el('div'); tx.appendChild(document.createTextNode(T ? 'Copia en tu CUADERNO DE TEORÍA lo que está dentro del cuaderno de abajo.' : 'Copia en tu CUADERNO DE TALLER el título y los 5 ejercicios. Resuélvelos allí.'));
    tx.appendChild(el('small', '', (T ? 'Son ' + L.length + ' líneas numeradas.' : 'Son el título y 5 ejercicios numerados.') + ' No escribas nada en el computador.'));
    av.appendChild(tx); cu.appendChild(av);
    var pa = el('div', 'cq-papel'); pa.appendChild(el('span', 'cq-etq-borde', T ? '📒 TEORÍA' : '📝 TALLER EN CLASE'));
    var ol = el('ol', 'cq-lineas');
    L.forEach(function (l, i) {
      var li = el('li', 'cq-l ' + l.c); li.appendChild(el('span', 'cq-n', (!T && i === 0) ? '★' : String(T ? i + 1 : i))); li.appendChild(el('span', 'cq-etq', l.e));
      var sp = el('span', 'cq-txt' + (l.ej ? ' cq-ej-txt' : '')); if (l.h) sp.innerHTML = l.h; else rico(sp, l.t); li.appendChild(sp); ol.appendChild(li);
    });
    pa.appendChild(ol); cu.appendChild(pa);
    var pie = el('div', 'cq-pie');
    var ya = el('button', 'cq-btn v' + (marcado(tipo) ? ' hecho' : ''), marcado(tipo) ? '✅ Ya lo copié (toca para quitar)' : '✅ Ya lo copié en mi cuaderno'); ya.type = 'button';
    ya.onclick = function () { marcar(tipo, !marcado(tipo)); pintar(tipo); };
    var ot = el('button', 'cq-btn g', T ? '📝 Ver el taller →' : '← Ver la teoría'); ot.type = 'button'; ot.onclick = function () { pintar(T ? 'taller' : 'teoria'); };
    var ce = el('button', 'cq-btn g', 'Cerrar'); ce.type = 'button'; ce.onclick = cerrar;
    pie.appendChild(ya); pie.appendChild(ot); pie.appendChild(ce); cu.appendChild(pie);
    cu.appendChild(el('div', 'cq-nota-pie', T ? 'La teoría no tiene nota.' : 'Tu profe califica el taller en tu cuaderno físico.'));
    caja.appendChild(top); caja.appendChild(cu); ov.appendChild(caja); cu.scrollTop = 0;
  }
  function abrir(t) { pintar(t === 'taller' ? 'taller' : 'teoria'); ov.classList.add('ver'); try { sessionStorage.setItem('aula_cuad_vistos', '1'); } catch (e) {} aviso(false); }
  function cerrar() { ov.classList.remove('ver'); }
  ov.addEventListener('click', function (e) { if (e.target === ov) cerrar(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ov.classList.contains('ver')) cerrar(); });

  /* ───────────── botones siempre visibles ───────────── */
  /* botones compactos con arte del juego */
  var ARTE = '../../recursos/imagenes/interfaz/';
  try { ARTE = new URL('../imagenes/interfaz/', document.querySelector('script[src*="aula-cuadernos.js"]').src).href; } catch (e) {}
  var arte = document.createElement('style'); arte.textContent =
    '#cq-dock .cq-tab,body.v38 #cq-dock .cq-tab{width:76px;height:76px;flex-direction:column;justify-content:flex-end;gap:2px;padding:0 0 5px;border:3px solid #ffd54a;border-radius:20px;background:radial-gradient(circle at 50% 18%,#b388ff,#5b2fd6 60%,#2b1180);box-shadow:0 6px 0 #1b0a57,0 0 16px #9b6bff,inset 0 3px 0 rgba(255,255,255,.35);transition:scale .15s,filter .15s}' +
    '#cq-dock .cq-tab.k,body.v38 #cq-dock .cq-tab.k{background:radial-gradient(circle at 50% 18%,#6dffc1,#0fae6b 60%,#05603c);box-shadow:0 6px 0 #03422a,0 0 16px #35e59b,inset 0 3px 0 rgba(255,255,255,.35)}' +
    '#cq-dock .cq-tab img{width:46px;height:44px;object-fit:contain;filter:drop-shadow(0 3px 2px rgba(0,0,0,.45))}' +
    '#cq-dock .cq-tab strong{font-size:.68rem;line-height:1.5;padding:0 7px;border-radius:99px;background:rgba(0,0,0,.42);text-shadow:0 1px 2px #000}' +
    '#cq-dock .cq-tab:hover{filter:brightness(1.12);scale:1.08}' +
    '@media(prefers-reduced-motion:no-preference){#cq-dock .cq-tab img{animation:cqFlota 2.4s ease-in-out infinite}#cq-dock .cq-tab.k img{animation-delay:-1.2s}}@keyframes cqFlota{50%{transform:translateY(-3px) rotate(-6deg)}}' +
    '@media(max-width:1100px){#cq-dock .cq-tab,body.v38 #cq-dock .cq-tab{width:62px;height:60px;border-radius:16px;padding-bottom:3px}#cq-dock .cq-tab img{width:34px;height:32px}#cq-dock .cq-tab strong{font-size:.56rem;padding:0 4px}}';
  document.head.appendChild(arte);
  var dock = el('div'); dock.id = 'cq-dock'; dock.setAttribute('aria-label', 'Cuadernos');
  function tab(tipo, ic, peq, gr, cls) {
    var b = el('button', 'cq-tab ' + cls); b.type = 'button'; b.dataset.cq = tipo; b.setAttribute('aria-label', 'Abrir ' + peq + ' ' + gr);
    var im = el('img'); im.alt = ''; im.src = ARTE + 'btn_' + tipo + '.webp'; b.appendChild(im); b.appendChild(el('strong', '', gr)); b.appendChild(el('i', 'ok', '✓'));
    b.onclick = function () { abrir(tipo); }; return b;
  }
  dock.appendChild(tab('teoria', '📒', 'CUADERNO DE', 'TEORÍA', 't')); dock.appendChild(tab('taller', '📝', 'CUADERNO DE', 'TALLER', 'k'));
  document.body.appendChild(dock);
  var av = el('div', '', '¡Aquí están tus dos cuadernos! 📒📝 Tócalos para ver qué copiar.'); av.id = 'cq-aviso'; document.body.appendChild(av);
  function aviso(v) { av.style.display = v ? 'block' : 'none'; }
  function pintaDock() { dock.querySelectorAll('.cq-tab').forEach(function (b) { b.classList.toggle('hecho', marcado(b.dataset.cq)); }); }
  pintaDock();
  var visto = false; try { visto = sessionStorage.getItem('aula_cuad_vistos') === '1'; } catch (e) {}
  if (!visto && window.innerWidth > 1100) {
    dock.querySelectorAll('.cq-tab').forEach(function (b) { b.classList.add('pulso'); });
    setTimeout(function () { aviso(true); }, 1200); setTimeout(function () { aviso(false); }, 9000);
  }

  /* clases del Período 4: sus botones del HUD abren ESTE cuaderno (sin cuadros para escribir) */
  try { if (typeof window.abrirCuadernoFlotante === 'function') window.abrirCuadernoFlotante = function (n) { abrir(n === 1 ? 'teoria' : 'taller'); }; } catch (e) {}

  window.AulaCuadernos = { abrir: abrir, cerrar: cerrar, clave: KEY, datos: D };
})();
