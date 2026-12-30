/* Arte nuevo de Aritmética: menú, botones, marcos, ruleta, sopa, guías y Mago. Solo aspecto: no toca notas ni respuestas.
   Imágenes: recursos/imagenes/plantilla-arit/ */
(function () {
  'use strict';
  if (window.__arteArit) return; window.__arteArit = 1;
  var yo = document.currentScript, B = new URL('../imagenes/plantilla-arit/', yo.src).href;
  function u(n) { return B + n + '.webp'; }
  function marco(sel, n, s, w) { return sel + '{border-style:solid!important;border-color:transparent!important;border-width:' + w + '!important;border-image:url(' + u(n) + ') ' + s + ' fill / ' + w + ' stretch!important;background:none!important;border-radius:0!important;box-shadow:none!important}'; }
  var css =
    marco('#stage-inner .key,#stage-inner .v-c.v-C', 'marco-concepto', '110 60 60 120', '34px 20px 20px 38px') +
    marco('#slide-content .guia-escena', 'marco-guia', '90 90 80 80', '24px 26px 22px 30px') + marco('#stage-inner .v-c.v-R', 'marco-recuerda', '110 50 50 110', '34px 18px 18px 36px') +
    marco('#slide-content .banner-sin-guardar', 'marco-aviso', '100 95 50 95', '30px 30px 16px 30px') +
    marco('#slide-content .card', 'marco-actividad', '65', '22px') +
    marco('#slide-content #ws-grid-s17', 'marco-actividad', '65', '22px') +
    '.slide-title::after{content:"";display:block;height:34px;margin-top:2px;background:url(' + u('divisor') + ') center/contain no-repeat}.slide-title{border-bottom:0!important}' +
    /* botones de abajo y Guardar */
    '#btn-prev:has(img),#btn-next:has(img){width:150px;height:56px!important;background:url(' + u('btn-anterior') + ') center/100% 100% no-repeat!important;border:0!important;box-shadow:none!important;color:#fff;font:400 1.05rem T,sans-serif;text-shadow:0 2px 2px #0008;padding:0 8px 0 30px!important}' +
    '#btn-next:has(img){background-image:url(' + u('btn-siguiente') + ')!important;padding:0 34px 0 8px!important}#btn-prev img,#btn-next img{display:none!important}#btn-prev:has(img)::after{content:"Anterior"}#btn-next:has(img)::after{content:"Siguiente"}' +
    'button.v-salir{background:url(' + u('btn-guardar') + ') center/100% 100% no-repeat!important;border:0!important;box-shadow:none!important;min-height:66px;padding:0 4px 0 56px!important;font-size:.78rem!important;line-height:1.1;text-shadow:0 1px 2px #0009}' +
    /* menú de fases */
    '#mapa button[data-arte]{display:grid;grid-template-columns:44px 1fr;column-gap:8px;align-items:center;border:2px solid #24408e;box-shadow:inset 0 0 0 2px #ffc83d}#mapa button[data-arte]>img{width:44px;height:44px;object-fit:contain;grid-row:1/span 3}#mapa button[data-arte]>*:not(img){grid-column:2}' +
    /* sopa de letras */
    '#slide-content .ws-cell{background:linear-gradient(#fffdf4,#f6ead0);border:2px solid #24408e;border-radius:8px;box-shadow:0 2px 0 #24408e}#slide-content .ws-cell.sel{background:linear-gradient(#5ff0f5,#10b8c4);color:#06283d}#slide-content .ws-cell.found{background:linear-gradient(#ffe37a,#ffb51f);color:#3b2200;border-color:#a85f00}' +
    /* ruleta */
    '.arte-maq{display:flex;justify-content:center;align-items:flex-end;margin:0 auto 8px}.arte-cuerpo{position:relative;width:min(250px,62vw)}.arte-cuerpo>img{width:100%;display:block}.arte-ventanas{position:absolute;left:21%;width:59%;top:46.5%;height:24%;display:grid;grid-template-columns:repeat(3,1fr);place-items:center}.arte-ventanas img{width:88%;max-height:80%;object-fit:contain}.arte-palanca{height:110px;width:80px;object-fit:contain;object-position:left bottom;margin:0 0 40px -6px}' +
    '.slot-spin-btn img{width:96px!important;height:96px!important;object-fit:contain}' +
    /* Mago */
    '#bm .mago{background:url(' + u('villano-ataca') + ') center/contain no-repeat!important;width:110px!important;height:110px!important}#bm.arte-vencido .mago{background-image:url(' + u('villano-confuso') + ')!important}' +
    '@media(max-width:600px){#btn-prev:has(img),#btn-next:has(img){width:118px;height:46px!important;font-size:.85rem}}';
  var st_ = document.createElement('style'); st_.textContent = css; document.head.appendChild(st_);

  var FASES = { Descubre: 'fase-descubre', Practica: 'fase-practica', Repasa: 'fase-repasa', 'Gran reto': 'fase-reto' };
  var GUIAS = { 'sakura-saludo': 'sakura-pulgar', 'sakura-reposo': 'sakura-reposo', 'sakura-piensa': 'sakura-calma', 'sakura-guardia': 'sakura-reto', 'sakura-celebra': 'sakura-salto',
    'antarez-1': 'antarez-brazos', 'antarez-2': 'antarez-alegre', 'antarez-3': 'antarez-anima', 'antarez-guardia': 'antarez-guardia', 'antarez-piensa': 'antarez-duda', sensei: 'sensei-libro' };
  var SIMB = ['simbolo-shuriken', 'simbolo-flor', 'simbolo-pergamino'];

  function maquina(palanca, sims) {
    return '<div class="arte-cuerpo"><img src="' + u('maquina') + '" alt="Máquina ninja"><div class="arte-ventanas">' +
      sims.map(function (s) { return '<img src="' + u(s) + '" alt="">'; }).join('') + '</div></div><img class="arte-palanca" src="' + u(palanca) + '" alt="">';
  }
  function aplica() {
    /* menú: emblema en lugar del emoji */
    document.querySelectorAll('#mapa button:not([data-arte])').forEach(function (b) {
      var f = Object.keys(FASES).filter(function (k) { return b.textContent.indexOf(k) > -1 && b.textContent.indexOf('monedas') < 0; })[0];
      if (!f) return;
      var t = document.createTreeWalker(b, NodeFilter.SHOW_TEXT).nextNode();
      if (t) t.nodeValue = t.nodeValue.slice(t.nodeValue.indexOf(f) > -1 ? t.nodeValue.indexOf(f) : 0);
      b.setAttribute('data-arte', '1'); b.insertAdjacentHTML('afterbegin', '<img src="' + u(FASES[f]) + '" alt="">');
    });
    /* guías con expresiones nuevas */
    document.querySelectorAll('img.guia-fig').forEach(function (i) {
      var m = (i.getAttribute('src') || '').match(/imagenes\/guias\/([\w-]+)\.webp/);
      if (m && GUIAS[m[1]]) i.setAttribute('src', u(GUIAS[m[1]]));
    });
    /* ruleta */
    var h = document.querySelector('#slide-content img[alt="Máquina tragamonedas"]');
    if (h) { var d = document.createElement('div'); d.className = 'arte-maq'; d.innerHTML = maquina('palanca-arriba', SIMB); h.replaceWith(d); }
    var g = document.querySelector('.slot-spin-btn img[alt="Girar"]');
    if (g && g.src !== u('btn-girar')) g.src = u('btn-girar');
    /* Mago vencido */
    var bm = document.getElementById('bm');
    if (bm) bm.classList.toggle('arte-vencido', bm.textContent.indexOf('Venciste') > -1);
  }
  /* el giro muestra los símbolos dentro de la máquina */
  if (typeof window.prepararSpin === 'function' && typeof window.girarRuleta === 'function') {
    window.prepararSpin = function (id) {
      var btn = document.getElementById('slot-spin-' + id); if (btn) btn.disabled = true;
      var maq = document.querySelector('.arte-maq'), n = 0;
      clearInterval(window.__slotInterval);
      window.__slotInterval = setInterval(function () {
        if (maq) maq.innerHTML = maquina(n < 4 ? 'palanca-abajo' : 'palanca-arriba', [0, 1, 2].map(function () { return SIMB[Math.random() * 3 | 0]; }));
        if (++n > 14) { clearInterval(window.__slotInterval); window.__slotInterval = null; window.girarRuleta(id); }
      }, 90);
    };
  }
  var pendiente;
  new MutationObserver(function () { if (!pendiente) pendiente = requestAnimationFrame(function () { pendiente = 0; try { aplica(); } catch (e) {} }); })
    .observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });
  aplica();
})();
