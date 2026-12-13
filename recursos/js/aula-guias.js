/* aula-guias.js · Los personajes del juego guían las clases.
   - Sakura (pelo rosa con morado) reemplaza a ARIA: panel, reacciones, botón flotante y textos.
   - En cada diapositiva aparece un guía según el tipo de actividad:
       Sensei = teoría · Sakura = guía y repaso · Antarez = práctica, juegos y comprobar · Fénec = ayuda y festejo.
   - Sirve para las dos plantillas: «v38» (#stage) y «P4» (#slide-content con SL[]).
   - Es solo una capa visual: si algo falla, la clase sigue funcionando igual (todo va en try/catch).
   Imágenes: recursos/imagenes/guias/ (WebP livianos). Respeta «reducir movimiento». */
(function () {
  'use strict';
  if (window.__aulaGuias) return; window.__aulaGuias = true;

  var SCRIPT = document.currentScript;
  var BASE;
  try { BASE = new URL('../imagenes/guias/', SCRIPT ? SCRIPT.src : location.href).href; }
  catch (e) { BASE = '../../recursos/imagenes/guias/'; }
  function G(n) { return BASE + n + '.webp'; }

  /* ───────── El elenco ───────── */
  var CAST = {
    sakura:  { n: 'Sakura',         rol: 'Guía de la misión',     col: '#db2777' },
    antarez: { n: 'Antarez',        rol: 'Retos y práctica',      col: '#2563eb' },
    fenec:   { n: 'Fénec',          rol: 'Ayudante y festejo',    col: '#d97706' },
    sensei:  { n: 'Maestro Sensei', rol: 'Explica la teoría',     col: '#a16207' }
  };

  /* Cada etapa: guía, imágenes (una o dos) y frases (se rotan por diapositiva).
     Las frases son generales a propósito: valen para cualquier semana. */
  var ETAPAS = {
    mision:   { g: 'sakura',  figs: ['sakura-saludo'], l: ['Hoy tu misión es aprender algo nuevo. ¡Yo te acompaño en cada paso!', 'Con calma y atención, esta misión es tuya. ¡Vamos!'] },
    calienta: { g: 'sakura',  figs: ['sakura-reposo'], alt: { g: 'antarez', figs: ['antarez-1'] }, l: ['Calentemos el cerebro: no importa si dudas, ¡intentar es aprender!', 'Responde lo que creas. Aquí equivocarse también enseña.'] },
    aprende:  { g: 'sensei',  figs: ['sensei'],        l: ['Lee con calma. Lo que aprendas aquí lo vas a usar en cada reto.', 'Fíjate en lo que está marcado: es lo más importante.', 'Si algo no queda claro, léelo otra vez. ¡Sin afán!'] },
    juntos:   { g: 'sakura',  figs: ['sakura-guardia'], alt: { g: 'sensei', figs: ['sensei'] }, l: ['Vamos juntos: yo te muestro el paso y luego lo repites tú.', 'Mira cómo se hace y después inténtalo a tu manera.'] },
    tu:       { g: 'antarez', figs: ['antarez-3'],     l: ['¡Tu turno! Ya sabes cómo hacerlo. Revisa antes de responder.', 'Hazlo a tu ritmo. Un paso a la vez te lleva lejos.', 'Piensa, resuelve y comprueba. ¡Tú puedes!'] },
    juego:    { g: 'antarez', figs: ['antarez-2'],     l: ['¡A jugar! Aprender también puede ser divertido.', 'Cada acierto te acerca a la meta. ¡Con ganas!'], compacta: true },
    comprueba:{ g: 'antarez', figs: ['antarez-guardia'],        l: ['Comprobemos lo que aprendiste. Lee bien cada pregunta.', 'Sin prisa: piensa y luego responde.'] },
    explica:  { g: 'sensei',  figs: ['sensei'],        l: ['Explícalo con tus palabras: si puedes enseñarlo, ya lo aprendiste.', 'Cuéntalo como si se lo explicaras a un amigo.'] },
    reto:     { g: 'sakura',  figs: ['sakura-tajo'],        l: ['¡Reto final! Respira, repasa tus pasos y confía en ti.', 'Todo lo que practicaste te prepara para esto.'] },
    repaso:   { g: 'sakura',  figs: ['sakura-piensa'], alt: { g: 'antarez', figs: ['antarez-piensa'] }, l: ['Repasemos lo importante antes de seguir.', 'Volver a mirar lo aprendido lo deja bien guardado.'] },
    final:    { g: 'sakura',  figs: ['sakura-celebra', 'antarez-celebra'], l: ['¡Misión cumplida! Lo lograste. ¡Estoy muy orgullosa de ti!', '¡Gran trabajo! Cada semana aprendes más y mejor.'] }
  };

  /* Plantilla v38: tipo de diapositiva → etapa (por si falta la cinta de etapa) */
  var POR_TIPO_V38 = { intro: 'mision', info: 'aprende', tf: 'juntos', fill: 'juntos', quiz: 'comprueba', final: 'final', abierta: 'explica', cuaderno: 'explica', evalFinal: 'reto', memoria: 'juego', relampago: 'juego', minijuego: 'juego', sopa: 'juego', detective: 'juego', candado: 'juego' };
  /* Plantilla P4: SL[i].type → etapa */
  var POR_TIPO_P4 = { intro: 'mision', info: 'aprende', interactive: 'juntos', quiz: 'comprueba', drag: 'tu', fill: 'tu', match: 'tu', slot: 'tu', repaso: 'repaso', repaso2: 'repaso', wordsearch: 'juego', final: 'final' };

  /* Expresiones de ARIA (plantilla P4) → pose de Sakura */
  var CAT_POSE = {
    saludo: ['sakura-saludo'], carino: ['sakura-festeja'], duda: ['sakura-pensando'], academico: ['sakura-guardia', 'sakura-pista'],
    logro: ['sakura-victoria', 'sakura-festeja'], pensando: ['sakura-pensando', 'sakura-reposo'], confundida: ['sakura-pensando'],
    pena: ['sakura-golpe'], animo: ['sakura-animo'], triste: ['sakura-caida'], alerta: ['sakura-correr'], motivacion: ['sakura-animo', 'sakura-reto'],
    dormida: ['sakura-reposo'], pista: ['sakura-pista'], despedida: ['sakura-saludo'], practica: ['sakura-guardia', 'sakura-reto'], regalo: ['sakura-festeja']
  };

  var oculto = false;           // el estudiante puede ocultar el banner
  var movimiento = !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* ───────── Estilos ───────── */
  function css() {
    if (document.getElementById('aula-guias-css')) return;
    var s = document.createElement('style'); s.id = 'aula-guias-css';
    s.textContent =
      '.guia-escena{position:relative;display:flex;align-items:flex-end;gap:12px;margin:34px 0 14px;padding:8px 38px 10px 12px;border-radius:18px;' +
      'background:linear-gradient(135deg,#fff7e6,#ffe9f3);border:3px solid var(--guia-col,#db2777);box-shadow:0 4px 0 rgba(0,0,0,.18);color:#2b1b3d;text-align:left;font-family:inherit}' +
      (movimiento ? '.guia-escena{animation:guiaIn .35s both}@keyframes guiaIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}' : '') +
      '.guia-figs{display:flex;align-items:flex-end;gap:2px;flex:none;margin-top:-34px}' +
      '.guia-fig{height:118px;width:auto;max-width:130px;object-fit:contain;filter:drop-shadow(0 4px 6px rgba(0,0,0,.3))}' +
      '.guia-figs .guia-fig+.guia-fig{height:78px}' +
      '.guia-globo{flex:1;min-width:0;padding:2px 0}' +
      '.guia-nom{display:block;font-weight:900;font-size:.9rem;color:var(--guia-col,#db2777);line-height:1.2}' +
      '.guia-nom small{font-weight:700;color:#6b5a7b;font-size:.72rem}' +
      '.guia-globo p{margin:3px 0 0;font-size:.98rem;font-weight:700;line-height:1.35;color:#2b1b3d}' +
      '.guia-min{position:absolute;top:6px;right:8px;width:24px;height:24px;border-radius:50%;border:2px solid #cbb8d6;background:#fff;color:#6b5a7b;font-weight:900;line-height:1;cursor:pointer;padding:0}' +
      '.guia-compacta{margin-top:26px;padding-top:5px;padding-bottom:6px}.guia-compacta .guia-figs{margin-top:-24px}.guia-compacta .guia-fig{height:84px}.guia-compacta .guia-globo p{font-size:.9rem}' +
      '#aria-fab{width:76px}' +
      'body.v38 #aria-v38 .aria-img{width:auto;max-width:100%;max-height:150px;object-fit:contain}' +
      '@media(max-width:1100px){body.v38 #aria-v38 .aria-img{width:64px;height:64px;max-height:none;object-fit:cover;object-position:50% 8%}}' +
      '@media(max-width:560px){body.v38 #aria-v38 .aria-img{width:46px;height:46px}}' +
      '.guia-mini{position:absolute;top:2px;right:96px;margin:0;padding:0;border:0;background:none;box-shadow:none;display:block;width:auto;z-index:6;animation:none;outline:none}' +
      '.guia-mini .guia-fig{height:74px;display:block}.guia-mini-nom{display:block;margin:-6px auto 0;width:max-content;max-width:110px;padding:1px 8px;border-radius:9px;background:var(--guia-col,#db2777);color:#fff;font-size:.62rem;font-weight:900;line-height:1.35;text-align:center}' +
      '.guia-mini-globo{display:none;position:absolute;top:4px;right:100%;margin-right:6px;width:220px;padding:7px 10px;border-radius:12px;background:#fff7e6;border:2px solid var(--guia-col,#db2777);color:#2b1b3d;font-size:.8rem;font-weight:700;line-height:1.3;box-shadow:0 3px 0 rgba(0,0,0,.18)}' +
      '.guia-mini:hover .guia-mini-globo,.guia-mini:focus .guia-mini-globo,.guia-mini:focus-within .guia-mini-globo{display:block}' +
      '.guia-equipo.chico .g1,.guia-equipo.chico .g3{height:84px}.guia-equipo.chico .g2{height:108px}.guia-equipo.chico .g4{height:74px}.guia-equipo.chico .pie{font-size:.8rem}' +
      '.guia-equipo{display:inline-flex;flex-direction:column;align-items:center;gap:6px;max-width:100%}' +
      '.guia-equipo .fila{display:flex;align-items:flex-end;justify-content:center;gap:4px;flex-wrap:nowrap}' +
      '.guia-equipo img{width:auto;object-fit:contain;filter:drop-shadow(0 6px 8px rgba(0,0,0,.35))}' +
      '.guia-equipo .g1{height:150px}.guia-equipo .g2{height:190px}.guia-equipo .g3{height:150px}.guia-equipo .g4{height:128px}' +
      '.guia-equipo .pie{font-weight:800;font-size:.9rem;line-height:1.3;text-align:center;opacity:.95}' +
      '@media(max-width:640px){.guia-mini{right:8px;top:-4px}.guia-mini .guia-fig{height:58px}.guia-mini-globo{width:170px}.guia-fig{height:84px}.guia-figs .guia-fig+.guia-fig{display:none}.guia-globo p{font-size:.88rem}.guia-equipo .g1,.guia-equipo .g3{height:100px}.guia-equipo .g2{height:128px}.guia-equipo .g4{height:88px}}';
    (document.head || document.documentElement).appendChild(s);
  }

  /* ───────── Utilidades ───────── */
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function pick(arr, n) { return arr[Math.abs(n | 0) % arr.length]; }
  function hash(s) { var h = 0; s = String(s); for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); }
  function propia(src) { return src && src.indexOf('/imagenes/guias/') > -1; }

  /* ───────── 1) Sustituir las imágenes de ARIA por las de Sakura ───────── */
  var SRC_CAT = null, SRC_V38 = null;
  function mapas() {
    if (!SRC_CAT) { SRC_CAT = {}; try { Object.keys(ARIA_AVATAR_IMG).forEach(function (k) { SRC_CAT[ARIA_AVATAR_IMG[k].src] = ARIA_AVATAR_IMG[k].cat; }); } catch (e) { /* plantilla v38 */ } }
    if (!SRC_V38) {
      SRC_V38 = {};
      try {
        if (IMG.ariaCorrecto) SRC_V38[IMG.ariaCorrecto] = 'sakura-festeja';
        if (IMG.ariaGenial) SRC_V38[IMG.ariaGenial] = 'sakura-victoria';
        if (IMG.ariaDificil) SRC_V38[IMG.ariaDificil] = 'sakura-animo';
        if (IMG.ariaListo) SRC_V38[IMG.ariaListo] = 'sakura-saludo';
      } catch (e) { /* plantilla P4 */ }
    }
  }
  function esAria(img) {
    var src = img.getAttribute('src') || '', alt = img.getAttribute('alt') || '';
    if (propia(src)) return false;
    if (/\bARIA\b|robot/i.test(alt)) return true;
    if (img.classList.contains('aria-img') || img.classList.contains('aria-esquina')) return true;
    if (img.id === 'aria-fab-img' || img.id === 'aria-avatar-img') return true;
    mapas();
    return !!(SRC_CAT[src] || SRC_V38[src]);
  }
  function poseDe(img) {
    mapas();
    var src = img.getAttribute('src') || '', alt = (img.getAttribute('alt') || '').toLowerCase();
    if (SRC_V38[src]) return SRC_V38[src];
    if (SRC_CAT[src] && CAT_POSE[SRC_CAT[src]]) return pick(CAT_POSE[SRC_CAT[src]], hash(src));
    if (/celebr|gana|logr|cumpl|genial|correcto/.test(alt)) return 'sakura-victoria';
    if (/dific|pens|duda|pregunta|confund/.test(alt)) return 'sakura-pensando';
    if (/explica|lee|aprend/.test(alt)) return 'sensei';
    return 'sakura-saludo';
  }
  function cambiarImagen(img) {
    if (img.dataset.guiaOk === '1' && propia(img.getAttribute('src'))) return;
    if (!esAria(img)) return;
    /* Presentación del equipo: en vez de una sola imagen, la fila de héroes */
    var alt = img.getAttribute('alt') || '';
    var enPanel = !!img.closest('#aria-v38, #aria-panel, #aria-fab, .aria-esquina');
    if (!enPanel && /saluda|tu mascota|tu guía|lista para empezar/i.test(alt) && !img.classList.contains('aria-esquina')) {
      var eq = equipo(); img.replaceWith(eq); return;
    }
    var pose = poseDe(img);
    img.dataset.guiaOk = '1';
    img.setAttribute('src', G(pose));
    img.setAttribute('alt', pose === 'sensei' ? 'El Maestro Sensei, tu guía' : 'Sakura, tu guía ninja');
    var st = img.style;
    if (img.id === 'aria-fab-img' || img.id === 'aria-avatar-img') {        // botón redondo: solo cara y hombros
      st.objectFit = 'cover'; st.objectPosition = '50% 8%';
    } else if (img.classList.contains('aria-img')) {                         // panel derecho: lo dimensiona el CSS de abajo
      st.objectFit = 'contain';
    } else if (img.classList.contains('aria-esquina')) {                     // reacción en la esquina
      st.width = 'auto'; st.height = '170px'; st.objectFit = 'contain';
    } else {                                                                 // dentro de la diapositiva
      st.width = 'auto'; st.height = 'auto'; st.maxHeight = '190px'; st.maxWidth = '100%'; st.objectFit = 'contain';
    }
  }

  function equipo() {
    var d = document.createElement('div'); d.className = 'guia-equipo' + ((window.innerHeight < 840 || window.innerWidth < 1150) ? ' chico' : ''); d.setAttribute('data-guia-equipo', '1');
    d.innerHTML =
      '<div class="fila">' +
      '<img class="g1" src="' + G('antarez-1') + '" alt="Antarez, el héroe de los retos">' +
      '<img class="g2" src="' + G('sakura-saludo') + '" alt="Sakura, tu guía ninja">' +
      '<img class="g3" src="' + G('zorro-celebra') + '" alt="Fénec, el zorro ayudante">' +
      '<img class="g4" src="' + G('sensei') + '" alt="El Maestro Sensei">' +
      '</div><div class="pie">Hoy te acompañan <b>Sakura</b>, <b>Antarez</b>, <b>Fénec</b> y el <b>Maestro Sensei</b>. ¡Vamos!</div>';
    return d;
  }

  /* ───────── 2) Cambiar el nombre «ARIA» por «Sakura» en lo que se ve ───────── */
  var OMITIR = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, NOSCRIPT: 1, CODE: 1, PRE: 1 };
  function renombrar(raiz) {
    if (!raiz) return;
    if (raiz.nodeType === 3) { if (/\bARIA\b/.test(raiz.nodeValue) && !OMITIR[raiz.parentNode && raiz.parentNode.nodeName]) raiz.nodeValue = raiz.nodeValue.replace(/\bARIA\b/g, 'Sakura'); return; }
    if (raiz.nodeType !== 1 || OMITIR[raiz.nodeName]) return;
    var w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT, null), n, lote = [];
    while ((n = w.nextNode())) { if (/\bARIA\b/.test(n.nodeValue) && !OMITIR[n.parentNode.nodeName]) lote.push(n); }
    lote.forEach(function (t) { t.nodeValue = t.nodeValue.replace(/\bARIA\b/g, 'Sakura'); });
    var attrs = ['aria-label', 'title', 'placeholder', 'alt'];
    var els = raiz.querySelectorAll ? raiz.querySelectorAll('[aria-label],[title],[placeholder],[alt]') : [];
    for (var i = 0; i < els.length; i++) attrs.forEach(function (a) { var v = els[i].getAttribute(a); if (v && /\bARIA\b/.test(v)) els[i].setAttribute(a, v.replace(/\bARIA\b/g, 'Sakura')); });
    attrs.forEach(function (a) { var v = raiz.getAttribute && raiz.getAttribute(a); if (v && /\bARIA\b/.test(v)) raiz.setAttribute(a, v.replace(/\bARIA\b/g, 'Sakura')); });
  }

  /* ───────── 3) El guía de cada diapositiva ───────── */
  function contexto() {
    var st = document.getElementById('stage');
    if (st && (st.hasAttribute('data-tipo') || st.querySelector('.v36-etapa'))) {   // plantilla v38 (y variantes anteriores con cinta de etapa)
      var cinta = st.querySelector('.v36-etapa'), clave = cinta && cinta.getAttribute('data-etapa');
      var et = (clave && ETAPAS[clave]) ? clave : POR_TIPO_V38[st.getAttribute('data-tipo')];
      var ancla = null, hijos = st.children;
      for (var i = 0; i < hijos.length; i++) { if (/^H[12]$/.test(hijos[i].nodeName)) { ancla = hijos[i]; break; } }
      return et && { cont: st, etapa: et, clave: st.getAttribute('data-slide') || (et + '|' + (ancla ? ancla.textContent.slice(0, 40) : '')), ancla: ancla || cinta, panel: !!document.getElementById('aria-v38'), v38: true };
    }
    var sc = document.getElementById('slide-content');
    if (sc) {                                                      // plantilla P4
      var cnt = document.getElementById('slide-counter'), m = cnt && cnt.textContent.match(/(\d+)\s*\/\s*(\d+)/);
      var idx = m ? parseInt(m[1], 10) - 1 : -1, tipo = null;
      try { tipo = SL[idx].type; } catch (e) { /* sin SL */ }
      var et4 = POR_TIPO_P4[tipo];
      var tit = sc.querySelector('.slide-title');
      return et4 && { cont: sc, etapa: et4, clave: 'p4-' + idx, ancla: tit };
    }
    return null;
  }

  function modoDe(ctx) {
    /* «full» solo si la diapositiva puede crecer sin romper nada: se desplaza (overflow) y hay alto suficiente */
    if (!ctx.v38) return 'full';              // plantilla P4: la página crece y se desplaza, no hay alto fijo
    try {
      var cs = getComputedStyle(ctx.cont);
      return (cs.overflowY !== 'visible' && ctx.cont.clientHeight >= 600) ? 'full' : 'mini';
    } catch (e) { return 'mini'; }
  }

  function armar(ctx, modo) {
    var E0 = ETAPAS[ctx.etapa], E = (ctx.panel && E0.alt) ? { g: E0.alt.g, figs: E0.alt.figs, l: E0.l, compacta: E0.compacta } : E0, C = CAST[E.g], n = hash(ctx.clave);
    var texto = pick(E.l, n);
    var a = document.createElement('aside');
    a.className = 'guia-escena' + (modo === 'mini' ? ' guia-mini' : (E.compacta ? ' guia-compacta' : ''));
    a.setAttribute('data-guia-escena', ctx.clave); a.setAttribute('data-guia', E.g); a.setAttribute('data-modo', modo); a.setAttribute('role', 'note');
    a.style.setProperty('--guia-col', C.col);
    if (modo === 'mini') {
      a.setAttribute('tabindex', '0'); a.setAttribute('aria-label', C.n + ': ' + texto);
      a.innerHTML = '<img class="guia-fig" src="' + G(E.figs[0]) + '" alt="' + esc(C.n) + '"><span class="guia-mini-nom">' + esc(C.n) + '</span><span class="guia-mini-globo"><b>' + esc(C.n) + ':</b> ' + esc(texto) + '</span>';
      return a;
    }
    var figs = E.figs.map(function (f, i) { return '<img class="guia-fig" src="' + G(f) + '" alt="' + (i ? 'Su compañero' : esc(C.n)) + '">'; }).join('');
    a.innerHTML = '<div class="guia-figs">' + figs + '</div><div class="guia-globo"><b class="guia-nom">' + esc(C.n) + ' <small>· ' + esc(C.rol) + '</small></b><p>' + esc(texto) + '</p></div>' +
      '<button type="button" class="guia-min" aria-label="Ocultar al guía" title="Ocultar">–</button>';
    a.querySelector('.guia-min').addEventListener('click', function () { oculto = true; a.remove(); });
    return a;
  }

  function asegurarGuia() {
    var viejo = document.querySelector('.guia-escena');
    var ctx = contexto();
    if (!ctx || !ctx.cont) { if (viejo) viejo.remove(); return; }
    if (oculto || ctx.etapa === 'mision') { if (viejo) viejo.remove(); return; }     // en la intro ya está el equipo completo
    var modo = modoDe(ctx);
    if (viejo && viejo.getAttribute('data-guia-escena') === ctx.clave && viejo.getAttribute('data-modo') === modo && ctx.cont.contains(viejo)) return;
    if (viejo) viejo.remove();
    /* «Profes héroes» (aula-heroes.js) ya acompañan las lecturas con previa/pasos: no se duplica el guía */
    if (ctx.v38 && window.__AULA_HEROES && ctx.cont.querySelector('.v38-previa, .v38-pasos, .hr-card')) return;
    /* si la diapositiva ya trae a un personaje grande, no se repite */
    var yaHay = ctx.cont.querySelector('img[data-guia-ok="1"]');
    if (yaHay && ctx.etapa !== 'final') return;
    var el = armar(ctx, modo);
    if (modo === 'mini') {
      try { if (getComputedStyle(ctx.cont).position === 'static') ctx.cont.style.position = 'relative'; } catch (e) { /* idem */ }
      ctx.cont.appendChild(el);
    } else if (ctx.ancla && ctx.ancla.parentNode === ctx.cont) ctx.ancla.insertAdjacentElement('afterend', el);
    else ctx.cont.insertAdjacentElement('afterbegin', el);
  }

  /* ───────── Motor: observa cambios y aplica ───────── */
  var pendientes = [], programado = false;
  function programar(n) { if (n) pendientes.push(n); if (programado) return; programado = true; (window.requestAnimationFrame || setTimeout)(procesar); }
  function procesar() {
    programado = false;
    var lote = pendientes; pendientes = [];
    try {
      lote.forEach(function (n) {
        if (!n || (n.nodeType !== 1 && n.nodeType !== 3)) return;
        if (n.nodeType === 1) {
          if (n.nodeName === 'IMG') cambiarImagen(n);
          else if (n.querySelectorAll) { var im = n.querySelectorAll('img'); for (var i = 0; i < im.length; i++) cambiarImagen(im[i]); }
        }
        renombrar(n);
      });
    } catch (e) { /* capa visual: nunca rompe la clase */ }
    try { asegurarGuia(); } catch (e) { /* idem */ }
  }

  function iniciar() {
    try { css(); } catch (e) { /* idem */ }
    programar(document.body);
    var ob = new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var m = muts[i];
        if (m.type === 'childList') { for (var j = 0; j < m.addedNodes.length; j++) { var n = m.addedNodes[j]; if (!(n.nodeType === 1 && n.classList && n.classList.contains('guia-escena'))) pendientes.push(n); } }
        else if (m.type === 'attributes') pendientes.push(m.target);
      }
      programar();
    });
    var rt = null; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { programar(); }, 200); });
    ob.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['src', 'data-slide', 'data-tipo'] });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
