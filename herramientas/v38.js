// ═══ v38 · DISEÑO DE JUEGO A PANTALLA COMPLETA ═══
// Mapa de misión (izquierda) · escenario ancho · panel de ARIA con meta (derecha)
// + «pregunta previa» antes de explicar + explicación por pasos. Solo presentación: no cambia la nota.
(function () {
  'use strict';
  const ICONO = { intro: '🚀', tf: '🤔', info: '📘', fill: '✏️', enlazar: '🔗', memoria: '🃏', abierta: '✍️', quiz: '📝', ordenar: '🔢', relampago: '⚡', drag: '🧲', sopa: '🔎', minijuego: '🎮', evalFinal: '🏆', candado: '🔐', final: '🏁' };
  const CONSEJO = {
    intro: '¡Hola! Soy ARIA. Hoy superamos misiones, ganamos 🪙 y abrimos cofres. ¡Vamos!',
    tf: 'Calentamos el cerebro: no pasa nada si dudas, ¡así se aprende!',
    info: 'Primero respondes la pregunta de arranque; luego te explico paso a paso.',
    fill: 'Escribe la respuesta y pulsa «Verificar». Si fallas, te explico por qué.',
    enlazar: 'Toca un elemento de cada columna para unirlos.',
    memoria: 'Voltea dos cartas. ¡Si hacen pareja, se quedan!',
    abierta: 'Cuéntalo con tus palabras: tu docente lo va a leer.',
    quiz: 'Respira, piensa y elige. Aquí cuenta tu nota.',
    ordenar: 'Usa las flechas ▲ ▼ para dejar todo en orden.',
    relampago: '¡Rápido! Cada acierto suma puntos y racha.',
    drag: 'Toca una ficha y luego la zona donde va.',
    sopa: 'Lee la pista y busca la palabra en la sopa.',
    minijuego: '¡Carrera! Elige la respuesta antes de que se acabe el tiempo.',
    evalFinal: 'Reto final: demuestra todo lo que aprendiste.',
    candado: 'Cada acertijo te da un dígito del candado.',
    final: '¡Misión cumplida! Eres un crack.'
  };
  const app = $('app'), stage = $('stage');
  document.body.classList.add('v38'); document.documentElement.classList.add('v38');

  /* ── paneles laterales ── */
  const mapa = document.createElement('aside'); mapa.id = 'mapa-v38'; mapa.className = 'v38-panel'; mapa.setAttribute('aria-label', 'Mapa de la misión');
  const aria = document.createElement('aside'); aria.id = 'aria-v38'; aria.className = 'v38-panel'; aria.setAttribute('aria-live', 'polite');
  app.insertBefore(mapa, stage); app.appendChild(aria);
  const ARIA_IMG = '../../recursos/imagenes/incrustadas/3c09fcd92dbbbf.webp', IMG = '../../recursos/imagenes/juego-v38/';
  const tituloCorto = s => String(s.titulo || '').replace(/^(Misión\s*\d+\s*·\s*)/, '').replace(/^(Quiz\s*\d+:\s*)/, 'Quiz: ').slice(0, 44);
  const maxVisto = () => Math.max(0, ...SL.map((s, i) => (st.seen.has(s.id) ? i : -1)));

  function pintarMapa() {
    const mv = maxVisto(), hecha = (s, i) => i < st.slide || (st.seen.has(s.id) && i !== st.slide && puedeAvanzar(s));
    mapa.innerHTML = '<h3><img src="' + IMG + 'bandera-meta.webp" alt="">Mapa de la misión</h3><ol>' + SL.map((s, i) => {
      const act = i === st.slide, ok = !act && hecha(s, i), bloq = i > mv + 1 && !act;
      const hito = s.type === 'quiz' || s.type === 'evalFinal' || s.type === 'candado';
      return '<li class="' + (act ? 'actual ' : '') + (ok ? 'hecho ' : '') + (bloq ? 'bloq ' : '') + (hito ? 'hito' : '') + '"><button type="button" data-v38-ir="' + i + '"' + (bloq ? ' disabled' : '') + '><span class="ic">' + (ok ? '✓' : bloq ? '🔒' : (ICONO[s.type] || '⭐')) + '</span><span>' + esc(tituloCorto(s)) + '</span></button></li>';
    }).join('') + '</ol>';
    const a = mapa.querySelector('li.actual'); if (a) { const ol = mapa.querySelector('ol'); ol.scrollTop = Math.max(0, a.offsetTop - ol.clientHeight / 2); }
  }
  mapa.addEventListener('click', e => { const b = e.target.closest('[data-v38-ir]'); if (!b || b.disabled) return; irA(+b.dataset.v38Ir); });

  function pintarAria() {
    const s = SL[st.slide], pct = Math.round((st.slide + 1) / TOT * 100);
    const razon = (typeof razonBloqueo === 'function') ? razonBloqueo(s) : '';
    aria.innerHTML = '<img class="aria-img" src="' + ARIA_IMG + '" alt="ARIA">' +
      '<div class="burbuja">' + esc(s.tip || CONSEJO[s.type] || '¡Tú puedes!') + '</div>' +
      '<div class="meta">' + (razon ? '🎯 <b>Para seguir:</b> ' + esc(razon.replace(/^[^\wÁÉÍÓÚÜÑ¡¿]+/, '')) : '✅ <b>¡Listo!</b> Pulsa «Siguiente».') + '</div>' +
      '<div class="fila"><span class="chip-v38"><img src="' + IMG + 'moneda.webp" alt="">' + esc(String(st.xp || 0)) + ' XP' + '</span><span class="chip-v38">📍 ' + (st.slide + 1) + '/' + TOT + '</span><span class="chip-v38">⚡ ' + pct + '%</span></div>';
  }

  /* ── pregunta previa + explicación por pasos (diapositivas «info») ── */
  RENDER.info = function (s) {
    const pv = s.previa, r = st.acts['previa_' + s.id];
    let h = '<h2>' + esc(s.titulo) + '</h2>';
    if (pv) {
      h += '<div class="v38-previa" data-test="previa"><span class="et">🧠 Antes de empezar</span><div class="q">' + esc(pv.q) + '</div>';
      if (r == null) {
        h += '<div class="ops">' + pv.ops.map((o, i) => '<button type="button" class="btn" data-test="previa-op" data-accion="v38-previa" data-i="' + i + '">' + esc(o) + '</button>').join('') + '</div>' +
          '<p class="sin-nota">Elige lo que crees. No tiene nota: ¡es para activar tu cerebro!</p>';
      } else {
        h += '<div class="ops">' + pv.ops.map((o, i) => '<button type="button" class="btn" disabled' + (i === pv.ok ? ' style="border-color:#1FAF55;background:#d9f9e3"' : (i === r.i ? ' style="background:#fff3df"' : '')) + '>' + esc(o) + '</button>').join('') + '</div>' +
          '<div class="fbk ' + (r.ok ? 'ok' : 'mal') + '">' + (r.ok ? '✅ ¡Muy bien pensado! ' : '💡 Buena idea, mira cómo funciona: ') + esc(pv.porQue) + '</div>';
      }
      h += '</div>';
    }
    if (pv && r == null) return h;   // la explicación aparece después de pensar
    if (s.texto) h += '<p class="v38-lead">' + esc(s.texto) + '</p>';
    if (s.pasos) h += '<ol class="v38-pasos" data-test="pasos">' + s.pasos.map(p => '<li><span class="t">' + esc(p.t) + '</span><span class="d">' + esc(p.d) + '</span>' + (p.ej ? '<span class="ej">' + esc(p.ej) + '</span>' : '') + '</li>').join('') + '</ol>';
    if (s.ejemplo) h += '<div class="v38-ejemplo" data-test="ejemplo"><strong>📘 Ejemplo resuelto:</strong> ' + esc(s.ejemplo) + '</div>';
    h += imgApoyo(s);
    return h;
  };
  stage.addEventListener('click', e => {
    const b = e.target.closest('[data-accion="v38-previa"]'); if (!b || b.disabled) return;
    const s = SL[st.slide]; if (!s.previa || st.acts['previa_' + s.id] != null) return;
    const i = +b.dataset.i, ok = i === s.previa.ok; st.acts['previa_' + s.id] = { i, ok };
    sumarXP(ok ? 6 : 3); Juego.evento(ok ? 'acierto' : 'casi'); save(); render(false);
  });
  const puedeAvanzar0 = puedeAvanzar;
  puedeAvanzar = function (s) { if (s && s.type === 'info' && s.previa && !st.modoAdmin && !st.acts['previa_' + s.id]) return false; return puedeAvanzar0(s); };
  const razonBloqueo0 = razonBloqueo;
  razonBloqueo = function (s) { if (s && s.type === 'info' && s.previa && !st.modoAdmin && !st.acts['previa_' + s.id]) return '🧠 Responde la pregunta de arranque para ver la explicación.'; return razonBloqueo0(s); };

  /* ── repintar los paneles en cada pantalla ── */
  const render0 = render;
  render = function (entrando) { render0(entrando); try { pintarMapa(); pintarAria(); } catch (e) { /* lo visual nunca rompe la clase */ } };
  new MutationObserver(() => { try { pintarAria(); } catch (e) {} }).observe($('razon-bloqueo'), { childList: true, characterData: true, subtree: true });
})();
