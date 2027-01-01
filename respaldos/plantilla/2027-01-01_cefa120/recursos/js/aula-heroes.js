/* Aula Héroes · «Profes héroes»: un héroe del juego acompaña cada misión y ayuda a explicar el tema.
   Sakura, Antarez y el zorro Fénec aparecen en las lecturas (diapositivas «info»): primero piensan contigo (pregunta de arranque)
   y, al aparecer la explicación, celebran y te dan una pista corta con un ejemplo.
   Solo acompaña: NO toca la nota, el avance ni las monedas. Cada clase se activa con su entrada en CFG (más abajo). */
(function () {
  'use strict';
  if (window.__AULA_HEROES) return; window.__AULA_HEROES = 1;
  var m = location.pathname.match(/semana(\d+)_(mat|tec)(\d)_p(\d)/); if (!m) return;
  var KEY = m[2] + m[3] + '_p' + m[4] + '_s' + m[1];
  var RUTA = '../../recursos/imagenes/heroes/';
  var H = {
    sakura:  { nombre: 'Profe Sakura',  color: '#ec4899', fondo: '#fdf2f8', piensa: 'Antes de empezar, ¡piensa tú! Yo me quedo a tu lado.', fx: '🌸' },
    antarez: { nombre: 'Profe Antarez', color: '#3b82f6', fondo: '#eff6ff', piensa: 'Hmm… ¿qué crees tú? Elige con calma, no tiene nota.', fx: '🔥' },
    fenec:   { nombre: 'Fénec, el zorro ayudante', color: '#f59e0b', fondo: '#fffbeb', piensa: '¡Ojo alerta! Responde lo que creas, yo te ayudo después.', fx: '⭐' }
  };
  var CFG = {
    'mat4_p1_s1': {
      t03: ['sakura',  'Cada cifra vale según su lugar. En 345.678, el 3 no es solo «tres»: ¡vale 300.000!'],
      t09: ['antarez', 'Leo primero el grupo de los miles y digo «mil»; después leo el último grupo: trescientos cuarenta y cinco mil seiscientos setenta y ocho.'],
      t10: ['antarez', 'El cero es un guardián: si quito los ceros de 503.040, queda 534. ¡Un número mucho más pequeño!'],
      t13: ['sakura',  'Descomponer es separar por lugares: 345.678 = 300.000 + 40.000 + 5.000 + 600 + 70 + 8.'],
      t18: ['fenec',   'Mira de izquierda a derecha. En 120.500 y 125.000 la primera cifra distinta es el 0 contra el 5: ¡gana 125.000!'],
      t22: ['antarez', 'Para ordenar, compara de dos en dos: 120.500 < 125.000 < 210.000, de menor a mayor.']
    },
    'mat4_p1_s2': {
      t03: ['sakura',  'Mil miles son un millón. Cuenta conmigo: 1.000 × 1.000 = 1.000.000, ¡con seis ceros!'],
      t04: ['sakura',  'Si cada bolsa guarda 1.000 monedas, necesito 1.000 bolsas para llenar el cofre del millón.'],
      t10: ['antarez', 'Cada escalón multiplica por 10: 100.000 × 10 = 1.000.000. ¡Un cero más en cada paso!'],
      t11: ['antarez', 'En 4.250.300 hay tres grupos: 4 millones, 250 miles y 300 unidades. Se leen en ese orden.'],
      t13: ['antarez', 'Leo grupo por grupo: 5.320.140 es cinco millones, trescientos veinte mil, ciento cuarenta.'],
      t19: ['fenec',   'En 2.450.000 y 2.540.000 los millones son iguales; en los miles, 450 es menor que 540. ¡Gana el segundo!'],
      t20: ['fenec',   'Más a la derecha en la recta, ¡más grande! 6.150.000 queda a la izquierda de 6.540.000.']
    }
  };
  var C = CFG[KEY]; if (!C) return;

  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  var css = el('style'); css.textContent =
    '.hr-card{display:flex;align-items:flex-end;gap:10px;margin:8px 0 10px;animation:hr-in .45s ease-out both}' +
    '.hr-img{width:96px;height:auto;max-height:130px;object-fit:contain;flex:none;filter:drop-shadow(0 4px 4px #0004)}' +
    '.hr-card.cele .hr-img{animation:hr-salto .9s ease-out 1}' +
    '.hr-bub{position:relative;flex:1;border:3px solid var(--hc);background:var(--hf);color:#1e1b4b;border-radius:16px;padding:8px 12px 10px;font:700 1rem/1.4 Nunito,system-ui,sans-serif;box-shadow:0 3px 0 var(--hc)}' +
    '.hr-bub:before{content:"";position:absolute;left:-12px;bottom:18px;border:9px solid transparent;border-right-color:var(--hc);border-left:0}' +
    '.hr-nom{display:block;font:800 .78rem Nunito,system-ui,sans-serif;color:var(--hc);margin-bottom:2px;letter-spacing:.2px}' +
    '@keyframes hr-in{from{opacity:0;transform:translateX(-14px)}to{opacity:1;transform:none}}' +
    '@keyframes hr-salto{0%{transform:translateY(0)}35%{transform:translateY(-14px) rotate(-3deg)}70%{transform:translateY(0) rotate(2deg)}100%{transform:none}}' +
    '@media (max-width:520px){.hr-img{width:74px}.hr-bub{font-size:.94rem}}' +
    '@media (prefers-reduced-motion:reduce){.hr-card,.hr-card.cele .hr-img{animation:none}}';
  document.head.appendChild(css);

  function revisa() {
    var st = document.getElementById('stage'); if (!st || !st.dataset) return;
    var cfg = C[st.dataset.slide], card = st.querySelector('.hr-card');
    if (!cfg || !st.querySelector('.v38-previa')) { if (card && !cfg) card.remove(); return; }
    var h = H[cfg[0]], cele = !!st.querySelector('.v38-pasos'), estado = cele ? 'c' : 'p';
    if (card && card.dataset.e === estado && card.dataset.s === st.dataset.slide) return;
    var nuevo = el('div', 'hr-card' + (cele ? ' cele' : '')); nuevo.dataset.e = estado; nuevo.dataset.s = st.dataset.slide;
    nuevo.style.setProperty('--hc', h.color); nuevo.style.setProperty('--hf', h.fondo);
    var img = el('img', 'hr-img'); img.src = RUTA + cfg[0] + (cele ? '-celebra' : '-piensa') + '.webp'; img.alt = h.nombre; img.loading = 'eager';
    var bub = el('div', 'hr-bub'); bub.appendChild(el('span', 'hr-nom', h.fx + ' ' + h.nombre)); bub.appendChild(document.createTextNode(cele ? cfg[1] : h.piensa));
    nuevo.appendChild(img); nuevo.appendChild(bub);
    if (card) card.replaceWith(nuevo); else { var t = st.querySelector('h2'); if (t && t.parentNode) t.parentNode.insertBefore(nuevo, t.nextSibling); else st.insertBefore(nuevo, st.firstChild); }
  }
  function init() {
    revisa(); var st = document.getElementById('stage');
    if (st && window.MutationObserver) new MutationObserver(revisa).observe(st, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-slide'] });
    setInterval(revisa, 1200);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else setTimeout(init, 300);
})();
