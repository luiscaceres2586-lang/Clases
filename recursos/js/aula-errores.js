/* Guarda las preguntas que el estudiante falla, para que practique justo esas desde el panel de familias. */
(function () {
  var KS = 'aula_sesion_v1', KQ = 'aula_errores_cola', enviando = false;
  function lee(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }
  function pon(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function txt(el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; }
  function esCorrecta(boton, pos) {
    var oc = boton.getAttribute('onclick') || '';
    if (/,\s*true\s*[,)]/.test(oc)) return true;
    if (/,\s*false\s*[,)]/.test(oc)) return false;
    var m = /^responder\w*\('([^']*)','([^']*)',\s*(\d+),\s*(\d+)\)/.exec(oc);
    try { var s = SL.find(function (x) { return x.id === m[1]; }); return !!vistaPreguntaQuiz(s, m[2], +m[4]).opcs[pos].correcta; } catch (e) { return null; }
  }
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest && ev.target.closest('.quiz-opt'), ses = lee(KS, null);
    if (!b || b.disabled || !ses || !ses.token) return;
    var caja = b.parentNode, ops = [].slice.call(caja.querySelectorAll('.quiz-opt')), pos = ops.indexOf(b), ok = -1;
    ops.forEach(function (o, i) { if (esCorrecta(o, i) === true) ok = i; });
    if (ok < 0 || ok === pos) return;
    var mc = caja.previousElementSibling; while (mc && !mc.classList.contains('mc')) mc = mc.previousElementSibling;
    var q = txt(mc).replace(/^❓\s*/, ''), ctx = mc && mc.previousElementSibling;
    if (!q) return;
    var cola = lee(KQ, []);
    cola.push({ token: ses.token, api: ses.api, clase: location.pathname.split('/').pop().replace('.html', ''), q: q.slice(0, 400),
      ctx: ctx && ctx.classList.contains('quiz-ctx') ? txt(ctx).replace(/^📖 Lee con atención:\s*/, '').slice(0, 500) : '',
      ops: ops.map(function (o) { return txt(o.lastElementChild || o).slice(0, 150); }), ok: ok });
    pon(KQ, cola.slice(-40));
    setTimeout(enviar, 1500);
  }, true);
  function enviar() {
    var cola = lee(KQ, []);
    if (enviando || !cola.length || !navigator.onLine) return;
    var it = cola[0]; enviando = true;
    fetch(it.api || AULA_CONFIG.API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ accion: 'errorGuardar', token: it.token, clase: it.clase, q: it.q, ctx: it.ctx, ops: it.ops, ok: it.ok }) })
      .then(function (r) { return r.json(); })
      .then(function (j) { enviando = false; if (j.ok || j.codigo === 'sesion') { pon(KQ, lee(KQ, []).slice(1)); enviar(); } })
      .catch(function () { enviando = false; });
  }
  window.addEventListener('online', enviar);
  setTimeout(enviar, 4000);
})();
