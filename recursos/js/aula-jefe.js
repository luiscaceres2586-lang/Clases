/* Aula Gamificada — QUIZ COMO BATALLA DE JEFE
   Cada quiz es un combate: cada acierto golpea al jefe, cada fallo te golpea a ti. Es SOLO presentación:
   la nota, los aciertos y las vidas los calcula la clase exactamente igual que antes (nunca se tocan aquí).
   Funciona en cualquier clase (motor del Período 4 o motor nuevo) sin modificar su código: se engancha a las respuestas del quiz.
   Arte y animación: juego de Luis (Sakura, Antarez y el Mago del Caos). Reglas: docs/REGLAS_DE_CLASE.md §8. */
(function () {
  'use strict';
  if (window.AulaJefe) return;
  var scr = document.currentScript;
  var BASE = (scr && scr.src) ? scr.src.replace(/js\/[^\/?#]*(\?.*)?$/, '') : '../../recursos/';
  var IMG = function (n) { return BASE + 'imagenes/jefe/' + n + '.webp'; };
  /* Héroe del combate: Sakura (pelo rosa y morado) o Antarez (pelo plateado). Se alterna por clase; se puede fijar con localStorage aula_heroe_jefe. */
  var HEROE = (function () {
    try { var h = localStorage.getItem('aula_heroe_jefe'); if (h === 'sakura' || h === 'antarez') return h; } catch (e) {}
    var t = 0, r = String(location.pathname || ''); for (var i = 0; i < r.length; i++) t += r.charCodeAt(i);
    return t % 2 ? 'sakura' : 'antarez';
  })();
  var FONDO = BASE + 'imagenes/juego-v38/fondo-noche.webp';
  var REDUCIR = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var JEFES = [
    { n: 'ONI DE PAPEL', hue: 0, aura: '#ef4444', spr: 'oni' },
    { n: 'ZORRO VELOZ', hue: 0, aura: '#3b82f6', spr: 'veloz' },
    { n: 'SEÑOR DEL CAOS', hue: -55, aura: '#3b82f6' },
    { n: 'REY DEL CAOS', hue: 55, aura: '#facc15', grande: true }
  ];

  /* ───────── utilidades ───────── */
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  var ac = null;
  function beep(f1, f2, d, tipo, vol) {
    try {
      if (typeof ariaSonidoActivo !== 'undefined' && !ariaSonidoActivo) return;
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      var o = ac.createOscillator(), g = ac.createGain(); o.type = tipo || 'sine';
      o.frequency.setValueAtTime(f1, ac.currentTime); o.frequency.exponentialRampToValueAtTime(Math.max(30, f2), ac.currentTime + d);
      g.gain.value = vol || 0.07; g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + d);
      o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + d);
    } catch (e) {}
  }
  var SFX = {
    golpe: function () { beep(900, 140, .18, 'sawtooth', .08); setTimeout(function () { beep(300, 80, .15, 'square', .06); }, 60); },
    critico: function () { beep(1200, 100, .3, 'sawtooth', .1); setTimeout(function () { beep(700, 60, .35, 'square', .08); }, 90); },
    dano: function () { beep(220, 60, .3, 'square', .09); },
    gana: function () { [523, 659, 784, 1046].forEach(function (f, i) { setTimeout(function () { beep(f, f, .22, 'triangle', .08); }, i * 110); }); },
    huye: function () { beep(300, 90, .6, 'sawtooth', .06); },
    aparece: function () { beep(110, 55, .8, 'sawtooth', .09); setTimeout(function () { beep(90, 45, .7, 'square', .06); }, 250); }
  };

  /* ───────── adaptadores: leen el estado de cada motor sin modificarlo ───────── */
  var ADAPT = null;
  function detectar() {
    if (ADAPT) return ADAPT;
    if (typeof responderQuiz === 'function' && typeof st !== 'undefined' && st && st.quizActs && document.getElementById('slide-content')) {
      ADAPT = {
        nombre: 'p4', cont: function () { return document.getElementById('slide-content'); },
        ctx: function () {
          var s = SL[st.slide]; if (!s || ['quiz', 'evalFinal'].indexOf(s.type) < 0) return null;
          var qKey = s.qKey || s.type, qa = st.quizActs[qKey] || {}, resps = qa.resps || [];
          return calc(s, resps.map(function (r) { return !!r.correcta; }), (st.intentos || 1) + '_' + (st.vidasUsadas || 0), SL.filter(function (x) { return x.type === 'quiz'; }).indexOf(s));
        }
      };
    } else if (window.CLASE_API && document.getElementById('stage')) {
      ADAPT = {
        nombre: 'motor', cont: function () { return document.getElementById('stage'); },
        ctx: function () {
          var e = CLASE_API.estado(); if (e.tipo !== 'quiz' && e.tipo !== 'evalFinal') return null;
          var s = CLASE_API.SL[e.slide], resps = e.acts['quiz_resps_' + s.id] || [];
          return calc(s, resps.map(function (r) { return !!r.correcta; }), (e.intentos || 1) + '_' + (e.vidasUsadas || 0), CLASE_API.SL.filter(function (x) { return x.type === 'quiz'; }).indexOf(s));
        }
      };
    }
    return ADAPT;
  }
  function calc(s, oks, intento, ordenQuiz) {
    var total = (s.preguntas || []).length, bien = oks.filter(Boolean).length, racha = 0;
    for (var i = oks.length - 1; i >= 0 && oks[i]; i--) racha++;
    var final = s.type === 'evalFinal', j = final ? JEFES[3] : JEFES[Math.max(0, Math.min(2, ordenQuiz))];
    return { id: s.id, total: total, hechas: oks.length, bien: bien, mal: oks.length - bien, racha: racha, intento: intento, jefe: j, final: final,
             terminado: oks.length >= total && total > 0, titulo: s.titulo || s.title || '' };
  }

  /* ───────── estilos ───────── */
  var css = el('style'); css.textContent = '' +
    '.jf-strip{display:flex;align-items:center;gap:10px;margin:0 0 12px;padding:8px 12px;border-radius:16px;color:#fff;font-family:"Nunito",system-ui,sans-serif;' +
      'background:linear-gradient(135deg,#1a1054,#3b1d8a 55%,#1a1054);border:3px solid #FFC933;box-shadow:0 4px 0 #0a0630,0 0 18px rgba(124,92,255,.5)}' +
    '.jf-lado{display:flex;align-items:center;gap:8px;flex:1;min-width:0}.jf-der{flex-direction:row-reverse;text-align:right}' +
    '.jf-ret{flex:none;width:52px;height:52px;border-radius:50%;border:3px solid #FFC933;background:#2b1b6b;object-fit:cover}' +
    '.jf-der .jf-ret{border-color:#f87171}' +
    '.jf-barra{flex:1;min-width:0}.jf-nom{display:block;font-weight:900;font-size:.72rem;letter-spacing:.06em;margin-bottom:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.jf-hp{height:14px;border-radius:9px;background:#0b0840;border:2px solid #0a0630;overflow:hidden}.jf-hp i{display:block;height:100%;width:100%;transition:width .7s cubic-bezier(.2,.9,.3,1)}' +
    '.jf-hp.h i{background:linear-gradient(#86efac,#16a34a)}.jf-hp.b i{background:linear-gradient(#fca5a5,#b91c1c)}' +
    '.jf-centro{flex:none;text-align:center;line-height:1.15;max-width:34%}.jf-centro b{display:block;font-size:.8rem;color:#fde047;letter-spacing:.04em}.jf-centro small{display:block;font-size:.72rem;font-weight:800;opacity:.9}' +
    '.jf-racha{display:inline-block;margin-top:2px;font-weight:900;font-size:.72rem;color:#3a1a00;background:linear-gradient(90deg,#fb923c,#facc15);border-radius:99px;padding:1px 9px}' +
    '@media(max-width:560px){.jf-ret{width:40px;height:40px}.jf-centro b{font-size:.68rem}.jf-nom{font-size:.62rem}}' +
    /* escena de combate */
    '#jf-ov{position:fixed;inset:0;z-index:2147483200;display:none;align-items:center;justify-content:center;background:rgba(5,8,26,.72);touch-action:none;-webkit-user-select:none;user-select:none}' +
    '#jf-ov.ver{display:flex;animation:jfIn .18s ease-out}@keyframes jfIn{from{opacity:0}to{opacity:1}}' +
    '.jf-escena{--k:.7;--dx:min(30vw,270px);position:relative;width:min(96vw,800px);height:min(62vh,360px);border-radius:22px;overflow:hidden;border:4px solid #FFC933;box-shadow:0 0 0 3px #0a0630,0 0 60px rgba(124,92,255,.7);' +
      'background:linear-gradient(rgba(10,6,48,.35),rgba(10,6,48,.55)),url(' + FONDO + ') center bottom/cover,#1a1054}' +
    '.jf-escena.sacude{animation:jfSac .45s}@keyframes jfSac{15%{transform:translate(-9px,4px)}35%{transform:translate(8px,-5px)}55%{transform:translate(-6px,3px)}75%{transform:translate(4px,-2px)}}' +
    '.jf-escena.destello::after{content:"";position:absolute;inset:0;background:#fff;animation:jfFl .3s forwards;pointer-events:none}@keyframes jfFl{from{opacity:.85}to{opacity:0}}' +
    '.jf-escena.rojo::after{content:"";position:absolute;inset:0;background:radial-gradient(transparent 35%,rgba(220,38,38,.75));animation:jfFl .5s forwards;pointer-events:none}' +
    '.jf-hud{position:absolute;left:12px;right:12px;top:10px;display:flex;gap:12px;justify-content:space-between;z-index:3}.jf-hud .jf-lado{flex:1}' +
    '.jf-hud .jf-ret{width:46px;height:46px}' +
    '.jf-heroe,.jf-boss{position:absolute;bottom:26px;width:calc(290px*var(--k));height:calc(290px*var(--k));transition:transform .3s cubic-bezier(.2,.9,.3,1)}' +
    '.jf-heroe{left:7%}.jf-boss{right:7%;width:calc(270px*var(--k));height:calc(270px*var(--k))}' +
    '.jf-heroe.dash{transform:translateX(var(--dx))}.jf-boss.dash{transform:translateX(calc(var(--dx)*-1))}' +
    '.jf-flip{width:100%;height:100%;transform:scaleX(-1)}.jf-flip.izq{transform:none}' +
    '.jf-spr{width:290px;height:290px;background-repeat:no-repeat;transform:scale(var(--k));transform-origin:0 100%;position:absolute;left:0;bottom:0}' +
    '.jf-heroe .jf-spr{background-image:url(' + IMG(HEROE + '_idle') + ');background-size:1740px 290px;animation:jfH .72s steps(6) infinite}' +
    '.jf-heroe.atk .jf-spr{background-image:url(' + IMG(HEROE + '_atk') + ');animation:jfHA .5s steps(5) forwards}' +
    '.jf-heroe.hurt .jf-spr{background-image:url(' + IMG(HEROE + '_hurt') + ');animation:jfHA .55s steps(5) forwards}' +
    '@keyframes jfH{to{background-position:-1740px 0}}@keyframes jfHA{from{background-position:0 0}to{background-position:-1450px 0}}' +
    '.jf-boss .jf-spr{width:270px;height:270px;background-image:url(' + IMG('villano') + ');background-size:3510px 270px;animation:jfV 1.15s steps(13) infinite;' +
      'filter:hue-rotate(var(--hue,0deg)) drop-shadow(0 0 16px var(--aura,#a855f7));transform-origin:100% 100%;left:auto;right:0}' +
    '@keyframes jfV{to{background-position:-3510px 0}}' +
    '.jf-boss.golpe .jf-spr{filter:hue-rotate(var(--hue,0deg)) brightness(3) saturate(.2)}' +
    '.jf-boss.tiembla{animation:jfTi .35s}@keyframes jfTi{20%{margin-right:-10px}40%{margin-right:8px}60%{margin-right:-6px}80%{margin-right:3px}}' +
    '.jf-boss.muere .jf-flip{animation:jfMu 1.1s ease-in forwards}@keyframes jfMu{0%{clip-path:inset(0 0 0 0);filter:brightness(2)}100%{clip-path:inset(100% 0 0 0);filter:brightness(4) blur(3px)}}' +
    '.jf-boss.huye{transition:transform .9s ease-in,opacity .9s;transform:translateX(160%);opacity:0}' +
    '.jf-slash{position:absolute;left:34%;top:34%;width:36%;height:7px;border-radius:9px;background:linear-gradient(90deg,transparent,#fde047,#fff,transparent);box-shadow:0 0 24px #fde047;transform:rotate(-10deg) scaleX(0);opacity:0}' +
    '.jf-slash.ya{animation:jfSl .35s forwards}@keyframes jfSl{0%{transform:rotate(-10deg) scaleX(0);opacity:1}50%{transform:rotate(-10deg) scaleX(1);opacity:1}100%{transform:rotate(-10deg) scaleX(1.1);opacity:0}}' +
    '.jf-slash.crit{height:12px;background:linear-gradient(90deg,transparent,#fb923c,#fff,#fb923c,transparent);box-shadow:0 0 36px #f97316}' +
    '.jf-num{position:absolute;z-index:4;left:50%;top:26%;transform:translate(-50%,0) scale(.3);opacity:0;font-family:"Fredoka One","Nunito",system-ui,sans-serif;font-size:clamp(2rem,6vw,3.6rem);text-shadow:0 4px 0 #0008,0 0 24px currentColor;text-align:center;line-height:1}' +
    '.jf-num.ya{animation:jfNum 1s forwards}@keyframes jfNum{0%{transform:translate(-50%,0) scale(.3);opacity:0}20%{transform:translate(-50%,-6px) scale(1.25);opacity:1}70%{transform:translate(-50%,-24px) scale(1);opacity:1}100%{transform:translate(-50%,-44px) scale(1);opacity:0}}' +
    '.jf-num small{display:block;font-size:.4em;letter-spacing:.1em}' +
    '.jf-banner{position:absolute;z-index:5;left:0;right:0;bottom:16%;text-align:center;font-family:"Fredoka One","Nunito",system-ui,sans-serif;font-size:clamp(1.5rem,5vw,2.8rem);transform:scale(.4);opacity:0;text-shadow:0 5px 0 #0009,0 0 30px currentColor}' +
    '.jf-banner.ya{animation:jfBn .7s cubic-bezier(.2,1.6,.4,1) forwards}@keyframes jfBn{to{transform:scale(1);opacity:1}}' +
    '.jf-banner small{display:block;font-family:"Nunito",system-ui,sans-serif;font-weight:800;font-size:.38em;color:#fff;margin-top:4px;text-shadow:0 2px 0 #000a}' +
    /* intro del jefe */
    '#jf-intro{position:fixed;inset:0;z-index:2147483200;display:none;background:rgba(2,3,18,.97);color:#fff;font-family:"Nunito",system-ui,sans-serif;cursor:pointer}' +
    '#jf-intro.ver{display:block;animation:jfIn .25s}' +
    '.jf-bar-cine{position:absolute;left:0;right:0;height:13vh;background:#000;z-index:3}.jf-bar-cine.a{top:0}.jf-bar-cine.b{bottom:0}' +
    '.jf-ci{--k:1.05;position:absolute;inset:0;display:grid;place-items:start center;padding-top:15vh;box-sizing:border-box}' +
    '.jf-ci .jf-boss{position:relative;right:auto;bottom:auto;transition:none;animation:jfEnt 1s cubic-bezier(.2,.9,.3,1) both,jfLev 2.4s ease-in-out 1s infinite alternate}' +
    '@keyframes jfEnt{from{transform:translateX(70vw) scale(.6);opacity:0}to{transform:none;opacity:1}}@keyframes jfLev{to{transform:translateY(-12px)}}' +
    '.jf-ci-txt{position:absolute;left:0;right:0;bottom:17vh;text-align:center;z-index:4;padding:0 10px}' +
    '.jf-ci-txt h2{margin:0;font-family:"Fredoka One","Nunito",system-ui,sans-serif;font-weight:400;font-size:clamp(1.6rem,6vw,3.4rem);letter-spacing:.04em;text-shadow:0 5px 0 #000,0 0 30px var(--aura,#a855f7);animation:jfBn2 .8s .5s cubic-bezier(.2,1.6,.4,1) both}' +
    '@keyframes jfBn2{from{transform:scale(.3);opacity:0}to{transform:scale(1);opacity:1}}' +
    '.jf-ci-txt p{margin:6px 0 10px;font-weight:800;font-size:clamp(.9rem,2.4vw,1.2rem);color:#e0e7ff}' +
    '.jf-ci-btn{font:inherit;font-weight:900;font-size:clamp(1rem,2.6vw,1.3rem);color:#3a2600;background:linear-gradient(#fde047,#f59e0b);border:3px solid #fff;border-radius:14px;padding:10px 26px;cursor:pointer;box-shadow:0 5px 0 #92400e;animation:jfPul 1s ease-in-out infinite alternate}' +
    '@keyframes jfPul{to{transform:scale(1.07)}}' +
    '@media(max-width:700px){.jf-escena{--k:.46;--dx:26vw;height:min(52vh,300px)}.jf-ci{--k:.75}}.jf-strip.jf-aj{margin-right:96px}.jf-strip.jf-aj-m{margin-right:0}' +
    '@media(prefers-reduced-motion:reduce){.jf-heroe .jf-spr,.jf-boss .jf-spr,.jf-ci .jf-boss,.jf-ci-btn{animation:none!important}}';
  document.head.appendChild(css);

  /* ───────── franja de estado (siempre visible en el quiz) ───────── */
  var HPPREV = {};
  function retrato(pct) { return IMG(pct >= 75 ? 'ret_' + HEROE + '_radiante' : pct >= 50 ? 'ret_' + HEROE + '_normal' : pct >= 25 ? 'ret_' + HEROE + '_herido' : 'ret_' + HEROE + '_agotado'); }
  function franja(c) {
    var heroe = Math.round((c.total - c.mal) / c.total * 100), jefe = Math.round((c.total - c.bien) / c.total * 100), k = c.id + '_' + c.intento;
    var prev = HPPREV[k] || { h: 100, b: 100 }; HPPREV[k] = { h: heroe, b: jefe };
    var d = el('div', 'jf-strip' + (document.getElementById('v37-ajustes') ? ' jf-aj' : '')); d.setAttribute('data-jf', '1'); d.setAttribute('aria-label', 'Batalla contra el jefe');
    var li = el('div', 'jf-lado'), im = el('img', 'jf-ret'); im.src = retrato(heroe); im.alt = ''; li.appendChild(im);
    var bl = el('div', 'jf-barra'); bl.appendChild(el('span', 'jf-nom', 'TÚ · ' + Math.max(0, c.total - c.mal) + '/' + c.total)); var hl = el('div', 'jf-hp h'), il = el('i'); il.style.width = prev.h + '%'; hl.appendChild(il); bl.appendChild(hl); li.appendChild(bl);
    var ce = el('div', 'jf-centro'); ce.appendChild(el('b', '', '⚔️ ' + c.jefe.n)); ce.appendChild(el('small', '', c.terminado ? 'Batalla terminada' : 'Pregunta ' + (c.hechas + 1) + ' de ' + c.total));
    if (c.racha >= 2) ce.appendChild(el('span', 'jf-racha', '🔥 racha ×' + c.racha));
    var ld = el('div', 'jf-lado jf-der'), imb = el('img', 'jf-ret'); imb.src = IMG(c.jefe.spr ? 'ret_' + c.jefe.spr : 'ret_villano'); imb.alt = ''; imb.style.filter = 'hue-rotate(' + c.jefe.hue + 'deg)'; ld.appendChild(imb);
    var br = el('div', 'jf-barra'); br.appendChild(el('span', 'jf-nom', 'JEFE · ' + Math.max(0, c.total - c.bien) + '/' + c.total)); var hb = el('div', 'jf-hp b'), ib = el('i'); ib.style.width = prev.b + '%'; hb.appendChild(ib); br.appendChild(hb); ld.appendChild(br);
    d.appendChild(li); d.appendChild(ce); d.appendChild(ld);
    requestAnimationFrame(function () { requestAnimationFrame(function () { il.style.width = heroe + '%'; ib.style.width = jefe + '%'; }); });   // las barras se deslizan desde el valor anterior
    return d;
  }

  /* ───────── combate ───────── */
  var ocupado = false;
  function esperar(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function escena(c) {
    var ov = document.getElementById('jf-ov'); if (!ov) { ov = el('div'); ov.id = 'jf-ov'; ov.setAttribute('aria-hidden', 'true'); document.body.appendChild(ov); }
    ov.textContent = '';
    var es = el('div', 'jf-escena'); es.style.setProperty('--hue', c.jefe.hue + 'deg'); es.style.setProperty('--aura', c.jefe.aura); if (c.final) es.style.setProperty('--k', 'var(--kf,.72)');
    var hud = el('div', 'jf-hud'), l = el('div', 'jf-lado'), r = el('div', 'jf-lado jf-der');
    var ih = el('img', 'jf-ret'); ih.src = IMG('ret_' + HEROE + '_normal'); ih.alt = ''; l.appendChild(ih);
    var bh = el('div', 'jf-barra'); bh.appendChild(el('span', 'jf-nom', 'TÚ')); var hh = el('div', 'jf-hp h'), ii = el('i'); hh.appendChild(ii); bh.appendChild(hh); l.appendChild(bh);
    var ib2 = el('img', 'jf-ret'); ib2.src = IMG(c.jefe.spr ? 'ret_' + c.jefe.spr : 'ret_villano'); ib2.alt = ''; ib2.style.filter = 'hue-rotate(' + c.jefe.hue + 'deg)'; r.appendChild(ib2);
    var bb = el('div', 'jf-barra'); bb.appendChild(el('span', 'jf-nom', c.jefe.n)); var hb = el('div', 'jf-hp b'), ij = el('i'); hb.appendChild(ij); bb.appendChild(hb); r.appendChild(bb);
    hud.appendChild(l); hud.appendChild(r);
    var he = el('div', 'jf-heroe'); he.appendChild(el('div', 'jf-spr'));
    var bo = el('div', 'jf-boss'), fl = el('div', 'jf-flip' + (c.jefe.spr ? ' izq' : '')), sp0 = el('div', 'jf-spr'); if (c.jefe.spr) sp0.style.backgroundImage = 'url(' + IMG(c.jefe.spr) + ')'; fl.appendChild(sp0); bo.appendChild(fl);
    var sl = el('div', 'jf-slash'), nu = el('div', 'jf-num'), bn = el('div', 'jf-banner');
    [hud, he, bo, sl, nu, bn].forEach(function (x) { es.appendChild(x); }); ov.appendChild(es);
    ii.style.width = Math.round((c.total - c.mal) / c.total * 100) + '%'; ij.style.width = Math.round((c.total - c.bien) / c.total * 100) + '%';
    return { ov: ov, es: es, he: he, bo: bo, sl: sl, nu: nu, bn: bn, ii: ii, ij: ij };
  }
  function texto(nu, html, color) { nu.innerHTML = html; nu.style.color = color; nu.classList.remove('ya'); void nu.offsetWidth; nu.classList.add('ya'); }
  function combate(c, ok) {
    if (REDUCIR) return Promise.resolve();
    ocupado = true;
    var S = escena(c), fin = c.hechas + 1 >= c.total, bienDespues = c.bien + (ok ? 1 : 0), malDespues = c.mal + (ok ? 0 : 1);
    var gana = fin && bienDespues >= Math.ceil(c.total * 0.6), crit = ok && c.racha >= 2;
    S.ov.classList.add('ver');
    return esperar(280).then(function () {
      if (ok) {
        S.he.classList.add('dash', 'atk'); return esperar(330).then(function () {
          S.sl.className = 'jf-slash ya' + (crit ? ' crit' : ''); S.bo.classList.add('golpe', 'tiembla'); S.es.classList.add('destello'); if (crit) S.es.classList.add('sacude');
          S.ij.style.width = Math.round((c.total - bienDespues) / c.total * 100) + '%'; (crit ? SFX.critico : SFX.golpe)();
          texto(S.nu, (crit ? '¡CRÍTICO!<small>racha ×' + (c.racha + 1) + '</small>' : '¡-1!') , crit ? '#fb923c' : '#fde047');
        }).then(function () { return esperar(380); }).then(function () { S.bo.classList.remove('golpe'); S.he.classList.remove('dash'); return esperar(300); });
      }
      S.bo.classList.add('dash'); return esperar(300).then(function () {
        S.he.classList.add('hurt'); S.es.classList.add('rojo', 'sacude'); S.ii.style.width = Math.round((c.total - malDespues) / c.total * 100) + '%'; SFX.dano();
        texto(S.nu, '¡Ay! -1 ❤️', '#f87171');
      }).then(function () { return esperar(420); }).then(function () { S.bo.classList.remove('dash'); return esperar(300); });
    }).then(function () {
      if (!fin) return null;
      if (gana) {
        S.ij.style.width = '0%'; S.bo.classList.add('muere'); SFX.gana();
        S.bn.innerHTML = '🏆 ¡JEFE DERROTADO!<small>' + bienDespues + ' de ' + c.total + ' golpes certeros</small>'; S.bn.style.color = '#fde047'; S.bn.classList.add('ya'); return esperar(1700);
      }
      S.bo.classList.add('huye'); SFX.huye();
      S.bn.innerHTML = '😈 El jefe escapa herido…<small>Repasa y vuelve por la revancha</small>'; S.bn.style.color = '#fca5a5'; S.bn.classList.add('ya'); return esperar(1700);
    }).then(function () { S.ov.classList.remove('ver'); ocupado = false; }, function () { S.ov.classList.remove('ver'); ocupado = false; });
  }

  /* ───────── aparición del jefe ───────── */
  function intro(c) {
    return new Promise(function (resolve) {
      if (REDUCIR) return resolve();
      var o = document.getElementById('jf-intro'); if (!o) { o = el('div'); o.id = 'jf-intro'; document.body.appendChild(o); }
      o.textContent = ''; o.style.setProperty('--hue', c.jefe.hue + 'deg'); o.style.setProperty('--aura', c.jefe.aura);
      var a = el('div', 'jf-bar-cine a'), b = el('div', 'jf-bar-cine b'), ci = el('div', 'jf-ci'); if (c.final) ci.style.setProperty('--k', '1.1');
      var bo = el('div', 'jf-boss'), fl = el('div', 'jf-flip' + (c.jefe.spr ? ' izq' : '')), sp = el('div', 'jf-spr'); sp.style.setProperty('--hue', c.jefe.hue + 'deg'); sp.style.setProperty('--aura', c.jefe.aura); if (c.jefe.spr) sp.style.backgroundImage = 'url(' + IMG(c.jefe.spr) + ')'; fl.appendChild(sp); bo.appendChild(fl); ci.appendChild(bo);
      var t = el('div', 'jf-ci-txt'); t.appendChild(el('h2', '', (c.final ? '👑 ' : '👹 ') + c.jefe.n));
      t.appendChild(el('p', '', c.final ? '¡El jefe final! Todo lo aprendido está en juego · ' + c.total + ' preguntas' : 'Responde bien para vencerlo · ' + c.total + ' preguntas'));
      var bt = el('button', 'jf-ci-btn', '⚔️ ¡A pelear!'); bt.type = 'button'; t.appendChild(bt);
      [ci, t, a, b].forEach(function (x) { o.appendChild(x); }); o.classList.add('ver'); SFX.aparece();
      var hecho = false; function cerrar() { if (hecho) return; hecho = true; o.classList.remove('ver'); resolve(); }
      o.onclick = cerrar; bt.onclick = function (e) { e.stopPropagation(); cerrar(); };
    });
  }

  /* ───────── enganche con la clase ───────── */
  var vistas = {};
  function montar() {
    var A = detectar(); if (!A) return; var cont = A.cont(); if (!cont) return;
    var c = null; try { c = A.ctx(); } catch (e) { c = null; }
    var prev = cont.querySelector('[data-jf]');
    if (!c || !c.total) { if (prev) prev.remove(); return; }
    if (!prev) cont.insertBefore(franja(c), cont.firstChild);
    var k = c.id + '_' + c.intento;
    if (c.hechas === 0 && !vistas[k] && !sessionStorage.getItem('jf_' + location.pathname + k)) {
      vistas[k] = 1; try { sessionStorage.setItem('jf_' + location.pathname + k, '1'); } catch (e) {}
      setTimeout(function () { intro(c); }, 350);
    }
  }
  var obs = null;
  function iniciar() {
    var A = detectar(); if (!A) return false;
    var cont = A.cont();
    obs = new MutationObserver(function () { montar(); });
    obs.observe(cont, { childList: true });
    montar();
    if (A.nombre === 'p4') {                                       // clases del Período 4: se envuelve responderQuiz
      var orig = window.responderQuiz;
      window.responderQuiz = function (sId, qKey, opId, correcta) {
        var args = arguments, self = this, c = null; try { c = A.ctx(); } catch (e) {}
        if (ocupado || !c || c.id !== sId || c.terminado) return orig.apply(self, args);
        var ok = !!correcta;
        if (typeof correcta === 'number') { try { ok = !!vistaPreguntaQuiz(SL.find(function (x) { return x.id === sId; }), qKey, correcta).opcs[Number(opId)].correcta; } catch (e) {} }
        return combate(c, ok).then(function () { return orig.apply(self, args); });
      };
    } else {                                                       // motor nuevo: se intercepta el clic de la opción y se repite al terminar
      var repite = false;
      document.addEventListener('click', function (e) {
        var b = e.target.closest && e.target.closest('[data-accion="opcion"]'); if (!b || repite) return;
        if (ocupado) { e.stopImmediatePropagation(); e.preventDefault(); return; }
        var c = null; try { c = A.ctx(); } catch (x) {} if (!c || c.terminado) return;
        var cor = null; try { cor = CLASE_API.opcionCorrectaActual(); } catch (x) {} if (!cor) return;
        e.stopImmediatePropagation(); e.preventDefault();
        combate(c, b.dataset.op === cor.id).then(function () { repite = true; try { b.click(); } finally { repite = false; } });
      }, true);
    }
    return true;
  }
  window.AulaJefe = {
    probar: function (ok, ultima) { var c = (detectar() && detectar().ctx()) || calc({ id: 'demo', type: 'quiz', preguntas: [1, 2, 3, 4, 5] }, [true, true], 'demo', 0); if (ultima) { c.hechas = c.total - 1; } return combate(c, ok !== false); },
    intro: function () { var c = calc({ id: 'demo', type: 'quiz', preguntas: [1, 2, 3, 4, 5] }, [], 'demo', 0); return intro(c); },
    montar: montar
  };
  function arrancar() { if (!iniciar()) setTimeout(function () { iniciar(); }, 600); }
  if (document.readyState === 'complete') setTimeout(arrancar, 50); else window.addEventListener('load', function () { setTimeout(arrancar, 50); });
})();
