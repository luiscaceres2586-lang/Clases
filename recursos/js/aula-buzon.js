/* ===========================================================================
   AULA · BUZÓN DEL PROFE (mensajes del docente al estudiante)
   Se carga solo desde aula-config.js, en la portada y en todas las clases.
   · Botón 📬 siempre visible; si hay mensajes nuevos parpadea y muestra un contador rojo.
   · Cuando llega un mensaje nuevo aparece un aviso arriba (y suena un «ding» si el navegador lo permite).
   · Al abrir el buzón los mensajes se marcan como leídos (el docente ve «leído» en su panel).
   Usa la sesión que el estudiante abrió en la portada. Sin sesión o sin internet no hace nada.
   Nunca interrumpe la clase: si algo falla, simplemente no se muestra.
   =========================================================================== */
(function () {
  'use strict';
  if (window.__aulaBuzon) return; window.__aulaBuzon = 1;
  if (/\/docente\//.test(location.pathname)) return;
  var KS = 'aula_sesion_v1', KV = 'aula_buzon_visto', TITULO = document.title;
  var msgs = [], nuevos = 0, avisado = 0, timer = null, busy = false, parar = false, modalAbierto = false;

  function ses() { try { var s = JSON.parse(localStorage.getItem(KS)); return (s && s.token && s.api) ? s : null; } catch (e) { return null; } }
  function sinRed() { try { return !!(window.AulaModo && AulaModo.sinRed()) || navigator.onLine === false; } catch (e) { return false; } }
  function llamar(accion) {
    var s = ses(); if (!s) return Promise.reject(new Error('sin-sesion'));
    return fetch(s.api, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ accion: accion, token: s.token }) })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (!j || !j.ok) { var e = new Error((j && j.error) || 'error'); e.codigo = j && j.codigo; throw e; } return j; });
  }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function fecha(f) { f = String(f || ''); return f.length >= 16 ? f.slice(8, 10) + '/' + f.slice(5, 7) + ' ' + f.slice(11, 16) : f; }

  /* ---------- estilos ---------- */
  var st = document.createElement('style');
  st.textContent = '\
#ab-btn{position:fixed;right:12px;top:58px;z-index:2147482000;width:54px;height:54px;border-radius:50%;border:3px solid #fff;background:linear-gradient(#2f6bff,#1d3fae);color:#fff;font-size:1.6rem;line-height:1;cursor:pointer;box-shadow:0 5px 14px rgba(0,0,0,.45);display:none;padding:0}\
#ab-btn.on{display:block}body.ab-portada #ab-btn{top:136px}body.ab-portada #ab-aviso{top:138px}#ab-btn:hover{transform:scale(1.08)}\
#ab-btn .n{position:absolute;top:-7px;right:-7px;min-width:24px;height:24px;border-radius:99px;background:#ef233c;border:2px solid #fff;font:900 .8rem/20px system-ui,sans-serif;display:none}\
#ab-btn.nuevo{background:linear-gradient(#ffb020,#ff6a00);animation:abPulso 1s ease-in-out infinite}#ab-btn.nuevo .n{display:block}\
@keyframes abPulso{0%,100%{transform:scale(1) rotate(0);box-shadow:0 0 0 0 rgba(255,176,32,.85),0 5px 14px rgba(0,0,0,.45)}25%{transform:scale(1.14) rotate(-10deg)}50%{transform:scale(1.14) rotate(10deg);box-shadow:0 0 0 16px rgba(255,176,32,0),0 5px 14px rgba(0,0,0,.45)}75%{transform:scale(1.1) rotate(-6deg)}}\
#ab-aviso{position:fixed;left:50%;top:56px;visibility:hidden;opacity:0;pointer-events:none;transform:translate(-50%,calc(-100% - 90px));z-index:2147482500;width:min(460px,94vw);background:linear-gradient(135deg,#ffd23f,#ffb000);color:#3b2a00;border:3px solid #fff;border-radius:20px;padding:10px 14px;display:flex;align-items:center;gap:10px;font-family:"Trebuchet MS",system-ui,sans-serif;box-shadow:0 12px 30px rgba(0,0,0,.5);transition:transform .45s cubic-bezier(.2,1.3,.4,1),opacity .3s,visibility 0s .45s}\
#ab-aviso.on{visibility:visible;opacity:1;pointer-events:auto;transform:translate(-50%,0);transition:transform .45s cubic-bezier(.2,1.3,.4,1),opacity .3s,visibility 0s}#ab-aviso .ic{font-size:2rem;animation:abPulso 1s ease-in-out infinite}\
#ab-aviso b{display:block;font-size:1rem}#ab-aviso span{display:block;font-size:.84rem;font-weight:700;opacity:.9;max-height:2.6em;overflow:hidden}\
#ab-aviso button{border:0;border-radius:12px;padding:8px 12px;font-weight:900;cursor:pointer;background:#0b1a5c;color:#fff}#ab-aviso .x{background:transparent;color:#3b2a00;font-size:1.1rem;padding:4px 8px}\
#ab-modal{position:fixed;inset:0;z-index:2147482800;background:rgba(5,12,45,.72);display:none;align-items:center;justify-content:center;padding:14px;font-family:"Trebuchet MS",system-ui,sans-serif}#ab-modal.on{display:flex}\
#ab-box{width:min(540px,100%);max-height:88vh;display:flex;flex-direction:column;background:#fff;border-radius:26px;border:4px solid #ffd23f;box-shadow:0 26px 70px rgba(0,0,0,.6);overflow:hidden}\
#ab-box header{background:linear-gradient(135deg,#0b1a5c,#1d3fae);color:#fff;padding:14px 18px;display:flex;align-items:center;gap:10px}#ab-box header h2{margin:0;font-size:1.2rem;flex:1}\
#ab-box header button{border:0;background:#ffffff26;color:#fff;border-radius:12px;width:36px;height:36px;font-size:1.1rem;cursor:pointer}\
#ab-lista{overflow:auto;padding:12px 14px;display:grid;gap:10px}\
.ab-m{border-radius:16px;padding:10px 14px;background:#f1f5ff;border-left:7px solid #2f6bff;color:#0f1b3d}.ab-m.nv{background:#fff7d6;box-shadow:0 0 0 3px #ffd23f}\
.ab-m.t-Falla,.ab-m.t-Disciplina{border-left-color:#ef233c}.ab-m.t-Felicitación{border-left-color:#f5b301}.ab-m.t-Sin{border-left-color:#ff8a00}.ab-m.t-No{border-left-color:#ff8a00}\
.ab-m h4{margin:0 0 3px;font-size:.92rem;display:flex;gap:8px;align-items:center}.ab-m h4 small{margin-left:auto;font-weight:700;color:#64748b}.ab-m h4 em{font-style:normal;background:#ef233c;color:#fff;border-radius:99px;font-size:.66rem;padding:1px 7px}\
.ab-m p{margin:0;font-size:.98rem;line-height:1.35;white-space:pre-wrap;word-break:break-word}.ab-v{padding:28px 16px;text-align:center;color:#64748b;font-weight:700}\
@media(prefers-reduced-motion:reduce){#ab-btn.nuevo,#ab-aviso .ic{animation:none}}';
  document.head.appendChild(st);

  /* ---------- elementos ---------- */
  var btn = el('button'); btn.id = 'ab-btn'; btn.type = 'button'; btn.title = 'Buzón del profe'; btn.setAttribute('aria-label', 'Buzón del profe'); btn.textContent = '📬';
  var nb = el('span', 'n'); btn.appendChild(nb);
  var av = el('div'); av.id = 'ab-aviso'; av.setAttribute('role', 'status');
  var avIc = el('span', 'ic', '📬'), avT = el('div'), avB = el('b', '', '¡Mensaje nuevo de tu profe!'), avS = el('span'), avGo = el('button', '', 'Leer'), avX = el('button', 'x', '✕');
  avGo.type = avX.type = 'button'; avT.appendChild(avB); avT.appendChild(avS); av.appendChild(avIc); av.appendChild(avT); av.appendChild(avGo); av.appendChild(avX);
  var mo = el('div'); mo.id = 'ab-modal';
  var box = el('div'); box.id = 'ab-box'; var hd = el('header'), h2 = el('h2', '', '📬 Buzón de tu profe'), cx = el('button', '', '✕'); cx.type = 'button'; cx.setAttribute('aria-label', 'Cerrar');
  hd.appendChild(h2); hd.appendChild(cx); var lista = el('div'); lista.id = 'ab-lista'; box.appendChild(hd); box.appendChild(lista); mo.appendChild(box);
  function montar() { if (!document.body) return false; if (document.getElementById('opsPer')) document.body.classList.add('ab-portada'); document.body.appendChild(btn); document.body.appendChild(av); document.body.appendChild(mo); return true; }

  /* ---------- pintar ---------- */
  function pintarBoton() {
    btn.classList.toggle('nuevo', nuevos > 0); nb.textContent = nuevos > 9 ? '9+' : String(nuevos);
    btn.title = nuevos ? 'Tienes ' + nuevos + ' mensaje' + (nuevos === 1 ? '' : 's') + ' nuevo' + (nuevos === 1 ? '' : 's') + ' de tu profe' : 'Buzón del profe';
    try { document.title = nuevos ? '📬 (' + nuevos + ') ' + TITULO : TITULO; } catch (e) {}
  }
  function pintarLista(marcarNuevos) {
    lista.innerHTML = '';
    if (!msgs.length) { lista.appendChild(el('div', 'ab-v', 'Aún no tienes mensajes de tu profe. 😊')); return; }
    msgs.forEach(function (m) {
      var d = el('div', 'ab-m t-' + String(m.tipo || '').split(' ')[0] + (marcarNuevos && marcarNuevos[m.id] ? ' nv' : ''));
      var h = el('h4'); h.appendChild(el('span', '', (m.icono || '📢') + ' ' + (m.tipo || 'Aviso')));
      if (marcarNuevos && marcarNuevos[m.id]) h.appendChild(el('em', '', 'NUEVO'));
      h.appendChild(el('small', '', fecha(m.fecha))); d.appendChild(h); d.appendChild(el('p', '', m.mensaje)); lista.appendChild(d);
    });
  }
  function sonido() {
    try {
      if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
      var C = window.AudioContext || window.webkitAudioContext; if (!C) return; var c = new C(), t = c.currentTime;
      [880, 1175].forEach(function (f, i) { var o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t + i * .16); g.gain.exponentialRampToValueAtTime(.25, t + i * .16 + .02); g.gain.exponentialRampToValueAtTime(.0001, t + i * .16 + .22); o.connect(g); g.connect(c.destination); o.start(t + i * .16); o.stop(t + i * .16 + .25); });
      setTimeout(function () { try { c.close(); } catch (e) {} }, 800);
    } catch (e) {}
  }
  function mostrarAviso() {
    var primero = msgs.filter(function (m) { return !m.leido; })[0]; if (!primero) return;
    avB.textContent = nuevos > 1 ? '¡Tienes ' + nuevos + ' mensajes nuevos de tu profe!' : '¡Mensaje nuevo de tu profe!';
    avS.textContent = (primero.icono || '') + ' ' + primero.mensaje; av.classList.add('on'); sonido();
    clearTimeout(mostrarAviso.t); mostrarAviso.t = setTimeout(function () { av.classList.remove('on'); }, 14000);
  }

  /* ---------- consulta al servidor ---------- */
  function revisar() {
    if (parar || busy || modalAbierto || !ses() || sinRed() || document.hidden) return;
    busy = true;
    llamar('buzon').then(function (j) {
      busy = false; msgs = j.mensajes || []; nuevos = Number(j.nuevos) || 0;
      btn.classList.add('on'); pintarBoton();
      if (nuevos > avisado) { mostrarAviso(); }
      avisado = nuevos;
    }).catch(function (e) { busy = false; if (e && e.codigo === 'sesion') parar = true; });   // sesión vencida: se detiene en silencio
  }
  function abrir() {
    av.classList.remove('on'); modalAbierto = true;
    var nv = {}; msgs.forEach(function (m) { if (!m.leido) nv[m.id] = 1; });
    pintarLista(nv); mo.classList.add('on');
    if (nuevos > 0 && ses() && !sinRed()) {
      llamar('buzonLeido').then(function () { nuevos = 0; avisado = 0; msgs.forEach(function (m) { m.leido = true; }); pintarBoton(); }).catch(function () {});
    }
  }
  function cerrar() { mo.classList.remove('on'); modalAbierto = false; pintarBoton(); setTimeout(revisar, 500); }
  btn.onclick = abrir; avGo.onclick = abrir; avX.onclick = function () { av.classList.remove('on'); }; cx.onclick = cerrar;
  mo.addEventListener('click', function (e) { if (e.target === mo) cerrar(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modalAbierto) cerrar(); });

  function iniciar() {
    if (!montar()) return;
    if (ses()) btn.classList.add('on');
    setTimeout(revisar, 1800);
    timer = setInterval(function () { if (ses()) btn.classList.add('on'); revisar(); }, 45000);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) setTimeout(revisar, 400); });
    window.addEventListener('online', function () { setTimeout(revisar, 800); });
    window.addEventListener('storage', function (e) { if (e.key === KS) { parar = false; if (ses()) { btn.classList.add('on'); setTimeout(revisar, 600); } } });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
  window.AulaBuzon = { revisar: revisar, abrir: abrir };
})();
