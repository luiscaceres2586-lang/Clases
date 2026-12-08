// ═══ v40 · NOTA GIGANTE AL TERMINAR + REINTENTO SOLO POR LO QUE CUENTA PARA LA NOTA ═══
// Reglas del Profe (quedan en docs/REGLAS_DE_CLASE.md y valen para TODAS las clases nuevas):
//  1) Apenas termina la última actividad evaluada se muestra la nota, lo más grande posible.
//  2) La diapositiva final abre con la nota gigante y el botón «Volver a hacerla».
//  3) «Volver a hacerla» solo pasa por lo que cuenta para la nota (quizzes y reto final); lo demás se omite,
//     y el estudiante entra a otras diapositivas solo si quiere (mapa de la izquierda).
(function () {
  'use strict';
  const EVAL = SL.filter(x => TIPOS_EVALUABLES.includes(x.type)), ULT = EVAL[EVAL.length - 1];
  const css = document.createElement('style');
  css.textContent = `
  .v40-nota{text-align:center;padding:4px 0 12px;margin-bottom:10px;border-bottom:4px dashed #cfc7f7}
  .v40-et{font-weight:900;letter-spacing:.2em;font-size:clamp(.85rem,1.5vw,1.35rem);color:#4F46E5}
  .v40-num{font-weight:900;font-family:"Fredoka One","Nunito",system-ui,sans-serif;font-size:clamp(7rem,min(36vh,28vw),24rem);line-height:.88;margin:2px 0 0;
    text-shadow:0 6px 0 #0002,0 0 46px currentColor;animation:v40Pop .8s cubic-bezier(.2,1.6,.4,1) both}
  .v40-max{font-weight:900;font-size:clamp(1.2rem,2.4vw,2.2rem);color:#6b7280;margin-top:-4px}
  .v40-msg{font-weight:900;font-size:clamp(1.3rem,2.6vw,2.4rem);color:#1b1448;margin:6px 0 2px}
  .v40-det{font-weight:800;font-size:clamp(.95rem,1.5vw,1.3rem);color:#4b5563;margin-bottom:10px}
  .v40-retry{font-size:clamp(1.15rem,1.9vw,1.7rem)!important;padding:12px 26px!important;max-width:100%}
  .v40-retry small{display:block;font-size:.62em;font-weight:700;opacity:.85;margin-top:2px}
  .v40-sin{font-weight:900;font-size:clamp(1.1rem,1.8vw,1.6rem);color:#166534}
  @keyframes v40Pop{from{transform:scale(.3);opacity:0}to{transform:none;opacity:1}}
  .v40-ov{position:fixed;inset:0;z-index:2147483100;background:rgba(5,8,26,.92);display:none;align-items:center;justify-content:center;padding:calc(var(--aula-h,56px) + 6px) 10px 10px}
  .v40-ov.ver{display:flex}
  .v40-caja{width:min(96vw,980px);max-height:100%;overflow:auto;background:linear-gradient(180deg,#fff,#f1edff);border:5px solid #FFC933;border-radius:26px;padding:14px 18px 18px;box-shadow:0 0 0 4px #1b1448,0 0 60px #FFC93399;text-align:center}
  .v40-caja .v40-seguir{margin-top:10px}
  .v40-reintento{background:linear-gradient(90deg,#fde68a,#fbbf24);color:#4b2e00;font-weight:900;border:3px solid #92400e;border-radius:12px;padding:6px 12px;margin:0 0 10px;font-size:clamp(.85rem,1.2vw,1.05rem)}
  #mapa-v38 li.cuenta button .ic{box-shadow:0 0 0 2px #FFC933}
  #mapa-v38 li.cuenta button::after{content:"⭐ NOTA";margin-left:auto;flex:none;font-size:.58rem;font-weight:900;color:#3a2600;background:#FFC933;border-radius:6px;padding:1px 4px}
  body.v38.v40-retry-on #mapa-v38 li:not(.cuenta):not(.actual) button{opacity:.55}
  body.v38.v40-retry-on #mapa-v38 li:not(.cuenta) button::after{content:"opcional";margin-left:auto;flex:none;font-size:.55rem;font-weight:800;color:#cbd5e1;border:1px solid #cbd5e1;border-radius:6px;padding:0 4px}
  @media(max-width:1100px){#mapa-v38 li.cuenta button::after,#mapa-v38 li:not(.cuenta) button::after{display:none}}`;
  document.head.appendChild(css);

  const color = n => n >= 4 ? '#16a34a' : n >= 3 ? '#d97706' : '#dc2626';
  const mensaje = n => n >= 5 ? '¡PERFECTO! 🏆' : n >= 4.5 ? '¡Excelente! 🌟' : n >= 4 ? '¡Muy bien! 🎉' : n >= 3 ? '¡Aprobaste! 💪' : '¡Tú puedes mejorarla! 🌱';
  function notaHero() {
    const n = notaOficial(), tot = totalPreguntasReales(), ac = (st.mejorNota || 0) > calcTotal() + 1e-9 ? (st.mejorAciertos | 0) : (st.aciertos | 0);
    const quedan = Math.max(0, MAX_VIDAS - (st.vidasUsadas || 0)), puede = quedan > 0 && n < 5;
    return '<section class="v40-nota" data-test="nota-final" aria-live="polite"><div class="v40-et">TU NOTA EN ESTA CLASE</div>' +
      '<div class="v40-num" data-test="nota-gigante" style="color:' + color(n) + '">' + n.toFixed(1) + '</div><div class="v40-max">de 5.0</div>' +
      '<div class="v40-msg">' + mensaje(n) + '</div><div class="v40-det">' + ac + ' de ' + tot + ' preguntas correctas' + ((st.intentos || 1) > 1 ? ' · mejor de ' + st.intentos + ' intentos' : '') + '</div>' +
      (puede ? '<button type="button" class="btn dorado v40-retry" data-accion="reintentar" data-test="reintentar-grande">🔁 Volver a hacerla<small>Solo repites lo que cuenta para la nota · te quedan ' + quedan + ' oportunidad' + (quedan === 1 ? '' : 'es') + '</small></button>'
        : '<div class="v40-sin" data-test="sin-reintento">' + (n >= 5 ? '🏆 ¡Nota perfecta!' : 'Ya usaste tus oportunidades de práctica') + '</div>') + '</section>';
  }

  /* 1 · diapositiva final: la nota gigante va primero y la copia vieja del botón se quita */
  const final0 = RENDER.final;
  RENDER.final = function (s) {
    let h = final0(s);
    h = h.replace(/<p data-test="final-nota">[\s\S]*?<\/p>/, '').replace(/<p>Te quedan <strong>[\s\S]*?<\/p><button[^>]*data-test="reintentar"[\s\S]*?<\/button>/, '').replace('<p>¡Gran trabajo! Sigue practicando en tu cuaderno.</p>', '');
    return notaHero() + h;
  };

  /* 2 · apenas termina la última actividad evaluada: pantalla completa con la nota */
  const ov = document.createElement('div'); ov.className = 'v40-ov'; ov.id = 'v40-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Tu nota'); document.body.appendChild(ov);
  let tNota = null;
  function mostrarNota() { ov.innerHTML = '<div class="v40-caja">' + notaHero() + '<button type="button" class="btn verde v40-seguir" id="v40-seguir">Seguir ▶</button></div>'; ov.classList.add('ver'); try { Juego.evento('hito'); } catch (e) {} }
  ov.addEventListener('click', e => { if (e.target.id === 'v40-seguir' || e.target === ov) ov.classList.remove('ver'); });
  function revisarFin() {
    if (!ULT || SL[st.slide].id !== ULT.id || !st.acts['completado_' + ULT.id]) return;
    const k = 'nota_vista_' + (st.intentos || 1); if (st.acts[k]) return; st.acts[k] = true; save();
    clearTimeout(tNota); tNota = setTimeout(mostrarNota, 1400);   // un respiro para leer la retroalimentación
  }

  /* 3 · «Volver a hacerla»: aviso claro y solo pasa por lo que cuenta */
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-accion="reintentar"]'); if (!b) return;
    e.stopImmediatePropagation(); e.preventDefault(); ov.classList.remove('ver');
    const n = EVAL.map(x => x.titulo).join(' · ');
    showModal('<h2>¿Volver a hacerla?</h2><p>Usarás <strong>1 oportunidad de práctica</strong> y <strong>tu mejor nota se queda segura</strong>.</p><p>Esta vez <strong>solo pasas por lo que cuenta para la nota</strong>: ' + esc(n) + '. Lo demás se omite; si quieres repasar algo, ábrelo desde el mapa.</p><button type="button" class="btn verde" data-test="confirmar-reintento" data-accion="confirmar-reintento">Sí, ¡vamos!</button> <button type="button" class="btn" data-test="cancelar" onclick="closeModal()">Ahora no</button>');
  }, true);

  /* 4 · marcas en el mapa, aviso de reintento y consejo de ARIA */
  const render0 = render;
  render = function (en) {
    render0(en);
    try {
      document.body.classList.toggle('v40-retry-on', !!st.reintentoActivo);
      document.querySelectorAll('#mapa-v38 li').forEach((li, i) => li.classList.toggle('cuenta', TIPOS_EVALUABLES.includes(SL[i].type)));
      if (st.reintentoActivo && SL[st.slide].type !== 'final') {
        const sg = $('stage'); sg.insertAdjacentHTML('afterbegin', '<div class="v40-reintento" data-test="aviso-reintento">🔁 Modo reintento · solo pasas por lo que cuenta para tu nota. ¿Quieres repasar algo? Ábrelo en el mapa.</div>');
        const bur = document.querySelector('#aria-v38 .burbuja'); if (bur) bur.textContent = '🔁 Reintento: ¡vamos por una mejor nota! Lo demás lo omitimos.';
      }
      revisarFin();
    } catch (x) { /* lo visual nunca rompe la clase */ }
  };
})();
