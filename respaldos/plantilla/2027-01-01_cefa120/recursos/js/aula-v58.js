/* FORMA: una ventana a la vez y actividad sin estorbos. */
(function () {
  var sc = document.getElementById('slide-content'); if (!sc || typeof SL === 'undefined' || typeof st === 'undefined') return;
  document.head.insertAdjacentHTML('beforeend', `<style>
  .v-espera{display:none!important}
  body.v-foco .guia-escena{display:none!important}
  .banner-sin-guardar{padding:4px 10px!important;margin:0 0 6px!important;font-size:.75rem!important;line-height:1.4!important}
  .banner-sin-guardar br{display:none}
  #v39-btn,[title="Menú de la clase"]{background:#ffc83d!important;border:3px solid #fff!important;border-radius:12px!important;font-size:0!important}
  #v39-btn>*,[title="Menú de la clase"]>*{display:none!important}
  #v39-btn::after,[title="Menú de la clase"]::after{content:'☰';font:900 24px sans-serif;color:#1e2a5a}
  #aria-fab{transform:scale(.6);transform-origin:100% 100%}
  </style>`);
  /* En orden de importancia: solo se muestra la primera que esté abierta. */
  var COLA = ['#v-idle', '#modal-overlay.vis', '#lec', '#jf-intro.ver', '#alb'], AVISOS = ['#cel', '#toast', '#cq-aviso'];
  function fila() {
    var abiertas = [];
    COLA.forEach(function (q) { var e = document.querySelector(q); if (e) abiertas.push(e); });
    var vistos = new Set(abiertas.slice(1));
    if (abiertas.length) AVISOS.forEach(function (q) { var e = document.querySelector(q); if (e) vistos.add(e); });
    document.querySelectorAll('.v-espera').forEach(function (e) { if (!vistos.has(e)) e.classList.remove('v-espera'); });
    vistos.forEach(function (e) { e.classList.add('v-espera'); });
  }
  var antes = null;
  function foco() {
    var s = SL[st.slide]; if (!s || antes === st.slide) return; antes = st.slide;
    var quiz = !!sc.querySelector('.quiz-opt');
    document.body.classList.toggle('v-foco', quiz);
    if (quiz) setTimeout(function () { var m = sc.querySelector('.tg .mc, .mc'); if (m) m.scrollIntoView({ block: 'start', behavior: 'smooth' }); }, 400);
  }
  sc.addEventListener('pointerdown', function () {
    var s = SL[st.slide]; if (s && s.type !== 'info' && s.type !== 'intro') document.body.classList.add('v-foco');
  });
  setInterval(function () { fila(); foco(); }, 250);
})();
