// ═══ v39 · AUTOGUARDADO GARANTIZADO · MENÚ DEL ESTUDIANTE · PANEL DOCENTE ═══
// · Guarda en cada pantalla/respuesta, cada 4 s, al ocultar la pestaña y al cerrar; y empuja al servidor (aula-sync).
// · Menú ☰: Guardar · Guardar y salir (semanas) · Portada · Cerrar sesión.
// · Panel docente (la «ℒ» secreta del HUD + clave numérica, igual que en el Período 4).
(function () {
  'use strict';
  const CLAVE_DOC = '__CLAVE_DOC__';
  const partes = location.pathname.split('/'), carpetaCurso = partes[partes.length - 2] || '', carpetaPer = partes[partes.length - 3] || '';
  const per = (carpetaPer.match(/(\d+)/) || [, '1'])[1], areaGrado = carpetaCurso.replace('-', '');
  const URL_INDICE = 'index_' + areaGrado + '_p' + per + '.html', URL_PORTADA = '../../index.html';
  const hora = d => new Date(d).toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  let ultimoGuardado = 0, estadoNube = '';

  /* ───────── 1 · AUTOGUARDADO ───────── */
  const save0 = save;
  save = function () { save0(); ultimoGuardado = Date.now(); pintarEstadoGuardado(); };
  const empujarNube = () => { try { return (window.AulaSync && AulaSync.activo && AulaSync.empujar) ? Promise.resolve(AulaSync.empujar()) : Promise.resolve(); } catch (e) { return Promise.resolve(); } };
  const guardarTodo = () => { save(); return empujarNube(); };
  setInterval(() => { save(); }, 4000);                                        // cada 4 s, pase lo que pase
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') { registrarFoco('pestaña'); save(); } });
  window.addEventListener('pagehide', () => { save(); });
  window.addEventListener('beforeunload', () => { save(); });
  window.addEventListener('online', () => { guardarTodo(); });
  const render1 = render;
  render = function (e) { render1(e); try { save(); } catch (x) { /* nunca romper la clase */ } };   // cada slide y cada respuesta se guarda

  /* ───────── 2 · ESTADO DE GUARDADO VISIBLE ───────── */
  function pintarEstadoGuardado() {
    const t = document.getElementById('v39-estado');
    if (t) t.textContent = '💾 Guardado ' + hora(ultimoGuardado) + (window.AulaSync && AulaSync.activo ? ' · ☁️ en línea' : ' · en este equipo');
  }

  /* ───────── 3 · MENÚ DEL ESTUDIANTE ───────── */
  const css = document.createElement('style');
  css.textContent = `
  #v39-btn{order:9;flex:none;font:inherit;font-weight:900;font-size:.85rem;color:#fff;background:linear-gradient(#8b5cf6,#4F46E5);border:2px solid #1b1448;border-radius:10px;padding:3px 10px;cursor:pointer;box-shadow:0 2px 0 #0a0630}
  #v39-pie-mapa{display:flex;gap:4px;margin-top:6px}
  #v39-pie-mapa button{flex:1;font:inherit;font-weight:900;font-size:.68rem;color:#fff;background:#ffffff1f;border:2px solid #ffffff55;border-radius:9px;padding:4px 2px;cursor:pointer}
  #v39-pie-mapa button:hover{background:#ffffff40}
  .v39-ov{position:fixed;inset:0;z-index:2147483100;padding-top:calc(var(--aula-h,56px) + 8px)!important;background:rgba(5,8,26,.82);display:none;align-items:center;justify-content:center;padding:10px}
  .v39-ov.ver{display:flex}
  .v39-caja{width:min(94vw,440px);background:linear-gradient(180deg,#1d1566,#0e0a3c);border:3px solid #FFC933;border-radius:20px;color:#fff;padding:16px;box-shadow:0 14px 40px #000a;max-height:92vh;overflow:auto}
  .v39-caja h2{margin:0 0 4px;font-size:1.25rem;color:#ffe27a}
  .v39-caja .sub{font-size:.85rem;opacity:.85;margin-bottom:10px}
  .v39-caja .estado{font-size:.8rem;background:#ffffff18;border-radius:10px;padding:6px 10px;margin-bottom:10px;font-weight:800}
  .v39-op{display:flex;align-items:center;gap:10px;width:100%;text-align:left;font:inherit;font-weight:900;font-size:1rem;color:#1b1448;background:#fff;border:3px solid #1b1448;border-radius:14px;padding:11px 14px;margin:0 0 9px;cursor:pointer;box-shadow:0 4px 0 #0a0630}
  .v39-op small{display:block;font-weight:700;opacity:.7;font-size:.74rem}
  .v39-op.verde{background:#bbf7d0}.v39-op.rojo{background:#fecaca}.v39-op.azul{background:#dbeafe}
  .v39-op:active{transform:translateY(2px);box-shadow:0 2px 0 #0a0630}
  #v39-secret{order:0;flex:none;font-family:"UnifrakturMaguntia",serif;font-size:1.5rem;color:rgba(255,255,255,.28);line-height:1;cursor:default;user-select:none;padding:0 6px;background:none;border:0}
  #v39-secret.escuchando{color:#ffd54a;text-shadow:0 0 10px #ffd54a}
  #v39-clave{order:0;flex:none;font-size:.7rem;letter-spacing:3px;font-weight:900;background:#0008;border-radius:6px;padding:2px 8px;display:none}
  /* panel docente */
  #v39-doc .v39-caja{width:min(96vw,640px);background:#0d0d14;border-color:#c0392b;padding:0;display:flex;flex-direction:column;overflow:hidden;max-height:92vh}
  .pd-hdr{display:flex;align-items:center;gap:10px;padding:12px 16px;background:linear-gradient(135deg,#1a0505,#2d0808);border-bottom:1px solid #1B3E9C55}
  .pd-hdr b{flex:1;font-size:.8rem;letter-spacing:2px;color:#e85a4a}
  .pd-tabs{display:flex;overflow-x:auto;background:#0d0d14;border-bottom:1px solid #1B3E9C33;padding:0 8px}
  .pd-tab{flex:none;font:inherit;font-size:.78rem;font-weight:800;color:#ffffff77;padding:10px;background:none;border:0;border-bottom:3px solid transparent;cursor:pointer}
  .pd-tab.on{color:#e85a4a;border-bottom-color:#e85a4a}
  .pd-body{flex:1;overflow-y:auto;padding:14px}
  .pd-card{background:#ffffff0a;border:1px solid #1B3E9C44;border-radius:12px;padding:12px;margin-bottom:10px}
  .pd-card h4{margin:0 0 8px;font-size:.72rem;letter-spacing:1px;color:#e85a4a}
  .pd-row{display:flex;justify-content:space-between;gap:10px;padding:4px 0;border-bottom:1px solid #ffffff10;font-size:.82rem;color:#ffffffbb}.pd-row strong{color:#fff;text-align:right}
  .pd-btn{display:block;width:100%;font:inherit;font-weight:800;font-size:.8rem;border:1px solid;border-radius:9px;padding:8px 12px;margin:0 0 6px;cursor:pointer;background:transparent;text-align:left}
  .pd-btn.ok{color:#22c55e;border-color:#22c55e}.pd-btn.warn{color:#f59e0b;border-color:#f59e0b}.pd-btn.danger{color:#ef4444;border-color:#ef4444}.pd-btn.blue{color:#60a5fa;border-color:#60a5fa}
  .pd-inp{width:100%;box-sizing:border-box;font:inherit;font-size:.85rem;background:#ffffff12;border:1px solid #1B3E9C66;border-radius:8px;padding:7px 10px;color:#fff;margin-bottom:6px}
  .pd-nota{font-size:2.4rem;text-align:center;font-weight:900;color:#FFD700}
  .pd-timer{font-size:1.9rem;text-align:center;font-weight:900;color:#22c55e;padding:6px 0}.pd-timer.rojo{color:#ef4444}
  .pd-flex{display:flex;gap:6px;flex-wrap:wrap}.pd-flex .pd-btn{flex:1;width:auto;text-align:center}
  .pd-badge{font-size:.7rem;font-weight:900;padding:3px 9px;border-radius:8px;border:1px solid}.pd-badge.on{color:#22c55e;border-color:#22c55e;background:#22c55e22}.pd-badge.off{color:#ffffff77;border-color:#ffffff33}
  .pd-resp{background:#ffffff0d;border-left:3px solid #60a5fa;border-radius:6px;padding:7px 9px;margin-bottom:6px;font-size:.82rem;color:#ffffffdd;white-space:pre-wrap}
  @media(max-width:1100px){#v39-pie-mapa{display:none}}`;
  document.head.appendChild(css);

  const menu = document.createElement('div'); menu.className = 'v39-ov'; menu.id = 'v39-menu';
  menu.innerHTML = '<div class="v39-caja" role="dialog" aria-label="Menú del estudiante"><h2>☰ Menú</h2><div class="sub" id="v39-quien"></div><div class="estado" id="v39-estado"></div>' +
    '<button class="v39-op verde" data-v39="guardar">💾<span>Guardar ahora<small>Guarda tu avance y lo envía al servidor</small></span></button>' +
    '<button class="v39-op azul" data-v39="salir">🚪<span>Guardar y salir de la clase<small>Vuelves a las semanas; tu avance queda guardado</small></span></button>' +
    '<button class="v39-op azul" data-v39="portada">🏠<span>Guardar e ir a la portada<small>Elegir otra materia o grado</small></span></button>' +
    '<button class="v39-op rojo" data-v39="cerrar">🔒<span>Cerrar sesión<small>Guarda y cierra tu perfil (para prestar el equipo)</small></span></button>' +
    '<button class="v39-op" data-v39="seguir">▶️<span>Seguir en la clase</span></button></div>';
  document.body.appendChild(menu);
  const abrirMenu = () => { document.getElementById('v39-quien').textContent = NOMBRE + ' · Grupo ' + GRUPO; pintarEstadoGuardado(); menu.classList.add('ver'); };
  const cerrarMenu = () => menu.classList.remove('ver');
  menu.addEventListener('click', e => { if (e.target === menu) cerrarMenu(); });

  const conTope = (p, ms) => Promise.race([p, new Promise(r => setTimeout(r, ms))]);
  async function accion(a) {
    if (a === 'seguir') return cerrarMenu();
    if (a === 'guardar') { showToast('💾 Guardando…'); await conTope(guardarTodo(), 5000); pintarEstadoGuardado(); showToast('✅ Avance guardado'); return; }
    if (a === 'cerrar' && !confirm('¿Cerrar sesión? Tu avance se guarda primero.')) return;
    showToast('💾 Guardando…'); await conTope(guardarTodo(), 5000);
    if (a === 'salir') location.href = URL_INDICE;
    if (a === 'portada') location.href = URL_PORTADA;
    if (a === 'cerrar') { try { localStorage.removeItem('aula_sesion_v1'); } catch (e) {} try { sessionStorage.removeItem('aula_sesion_v1'); } catch (e) {} location.href = URL_PORTADA; }
  }
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-v39]'); if (b) accion(b.dataset.v39); });

  const barra = $('barra');
  const bm = document.createElement('button'); bm.id = 'v39-btn'; bm.type = 'button'; bm.textContent = '☰ Menú'; bm.title = 'Guardar, salir y cerrar sesión'; bm.addEventListener('click', abrirMenu); barra.appendChild(bm);
  const mapaEl = $('mapa-v38');
  if (mapaEl) { const p = document.createElement('div'); p.id = 'v39-pie-mapa'; p.innerHTML = '<button type="button" data-v39="guardar" title="Guardar ahora">💾 Guardar</button><button type="button" data-v39="salir" title="Guardar y salir">🚪 Salir</button>'; mapaEl.appendChild(p);
    new MutationObserver(() => { if (!mapaEl.contains(p)) mapaEl.appendChild(p); }).observe(mapaEl, { childList: true }); }

  /* ───────── 4 · PANEL DOCENTE ───────── */
  let focoLog = [];
  function registrarFoco(tipo) { try { const l = st.acts.__foco = st.acts.__foco || []; l.push({ tipo, hora: hora(Date.now()), slide: st.slide }); if (l.length > 60) l.shift(); } catch (e) {} }
  const secret = document.createElement('button'); secret.id = 'v39-secret'; secret.type = 'button'; secret.textContent = 'ℒ'; secret.tabIndex = -1; secret.setAttribute('aria-hidden', 'true');
  const ind = document.createElement('span'); ind.id = 'v39-clave';
  barra.insertBefore(ind, barra.firstChild); barra.insertBefore(secret, barra.firstChild);
  let escuchando = false, buf = '', segs = 0, tmr = null;
  function escuchaOff(ok) { escuchando = false; buf = ''; clearInterval(tmr); document.removeEventListener('keydown', onKey); secret.classList.remove('escuchando'); ind.style.display = 'none'; if (ok) abrirDoc('stats'); }
  function onKey(e) {
    if (!escuchando) return;
    if (/^\d$/.test(e.key)) { buf += e.key; ind.textContent = '●'.repeat(buf.length) + '○'.repeat(Math.max(0, CLAVE_DOC.length - buf.length)); if (buf.length >= CLAVE_DOC.length) escuchaOff(buf === CLAVE_DOC); }
    else if (e.key === 'Backspace') { buf = buf.slice(0, -1); ind.textContent = '●'.repeat(buf.length) + '○'.repeat(CLAVE_DOC.length - buf.length); }
    else if (e.key === 'Escape') escuchaOff(false);
  }
  secret.addEventListener('click', () => {
    if (escuchando) return; escuchando = true; buf = ''; segs = 8; secret.classList.add('escuchando'); ind.style.display = 'inline'; ind.textContent = '○'.repeat(CLAVE_DOC.length);
    tmr = setInterval(() => { if (--segs <= 0) escuchaOff(false); }, 1000); document.addEventListener('keydown', onKey);
  });

  const doc = document.createElement('div'); doc.className = 'v39-ov'; doc.id = 'v39-doc'; document.body.appendChild(doc);
  doc.addEventListener('click', e => { if (e.target === doc) doc.classList.remove('ver'); });
  let tabActiva = 'stats', tSecs = 0, tInt = null, tCorre = false;
  const TABS = [['stats', '📊 Stats'], ['resps', '📝 Respuestas'], ['reset', '🔄 Reset'], ['tools', '🛠️ Herramientas'], ['foco', '👁️ Foco']];
  function abrirDoc(t) { tabActiva = t || tabActiva; doc.innerHTML = '<div class="v39-caja"><div class="pd-hdr"><span style="font-size:1.6rem">🔐</span><b>PANEL DOCENTE<br><small style="letter-spacing:0;color:#ffffff88">' + esc(CONFIG_CLASE.materia) + ' ' + CONFIG_CLASE.grado + '° · SEMANA ' + CONFIG_CLASE.semana + '</small></b><span class="pd-badge ' + (st.modoAdmin ? 'on' : 'off') + '">' + (st.modoAdmin ? '⚡ ADMIN' : '🔒 NORMAL') + '</span><button type="button" id="pd-x" style="background:none;border:0;color:#fff9;font-size:1.4rem;cursor:pointer">✕</button></div><div class="pd-tabs">' + TABS.map(t => '<button type="button" class="pd-tab' + (t[0] === tabActiva ? ' on' : '') + '" data-pdt="' + t[0] + '">' + t[1] + '</button>').join('') + '</div><div class="pd-body" id="pd-body"></div></div>'; doc.classList.add('ver'); $('pd-body').innerHTML = PD[tabActiva](); $('pd-x').onclick = () => doc.classList.remove('ver'); }
  doc.addEventListener('click', e => {
    const t = e.target.closest('[data-pdt]'); if (t) { abrirDoc(t.dataset.pdt); return; }
    const a = e.target.closest('[data-pda]'); if (a && PA[a.dataset.pda]) PA[a.dataset.pda](a.dataset.arg);
  });
  const fila = (k, v) => '<div class="pd-row"><span>' + k + '</span><strong>' + v + '</strong></div>';
  const PD = {
    stats() { const n = notaOficial(), pct = Math.round(st.seen.size / TOT * 100), col = n >= 4 ? '#22c55e' : n >= 3 ? '#f59e0b' : '#ef4444';
      return '<div class="pd-card"><h4>ESTUDIANTE</h4>' + fila('Nombre', esc(NOMBRE)) + fila('Grupo', esc(GRUPO)) + fila('Intento', st.intentos || 1) + fila('Vidas usadas', (st.vidasUsadas || 0) + '/' + MAX_VIDAS) + fila('Modo Admin', st.modoAdmin ? '⚡ ACTIVO' : 'Inactivo') + '</div>' +
        '<div class="pd-card"><h4>NOTA ACTUAL</h4><div class="pd-nota" style="color:' + col + '">' + n.toFixed(1) + '<small style="font-size:1rem;color:#fff5"> /5.0</small></div>' + fila('Aciertos', (st.aciertos || 0) + '/' + totalPreguntasReales()) + fila('Mejor nota', (st.mejorNota || 0).toFixed(1)) + (st.acts.__notaAj ? fila('Nota ajustada', st.acts.__notaAj.valor + ' — ' + esc(st.acts.__notaAj.motivo)) : '') + '</div>' +
        '<div class="pd-card"><h4>PROGRESO Y GUARDADO</h4>' + fila('Diapositivas vistas', st.seen.size + '/' + TOT) + fila('Avance', pct + '%') + fila('Slide actual', (st.slide + 1) + ' — ' + esc(SL[st.slide].titulo || '')) + fila('XP', st.xp || 0) + fila('Último guardado', ultimoGuardado ? hora(ultimoGuardado) : '—') + fila('Servidor', window.AulaSync && AulaSync.activo ? '☁️ conectado' : 'solo este equipo') + fila('Clave', '<span style="font-size:.6rem;word-break:break-all">' + esc(SKEY) + '</span>') + '</div>'; },
    resps() { const ab = SL.filter(s => s.type === 'abierta'); return ab.map(s => { const t = (st.acts['abierta_txt_' + s.id] || '').trim(); return '<div class="pd-card"><h4>' + esc(s.titulo) + '</h4>' + (t ? '<div class="pd-resp">' + esc(t) + '</div>' : '<p style="font-size:.8rem;color:#ffffff77">⏳ Sin respuesta todavía</p>') + '</div>'; }).join('') +
        SL.filter(s => s.previa).map(s => { const r = st.acts['previa_' + s.id]; return r ? fila('Previa «' + esc(s.titulo.slice(0, 28)) + '»', r.ok ? '✅' : '💡') : ''; }).join('') ; },
    reset() { return '<div class="pd-card"><h4>NUEVO INTENTO (consume 1 vida)</h4><button class="pd-btn warn" data-pda="intento">🔄 Reiniciar quizzes — usar 1 vida</button></div><div class="pd-card"><h4>REACTIVAR VIDAS</h4><p style="font-size:.8rem;color:#fff9;margin:0 0 8px">Usadas: ' + (st.vidasUsadas || 0) + '/' + MAX_VIDAS + '</p><button class="pd-btn ok" data-pda="vidas">❤️ Reactivar las vidas</button></div><div class="pd-card"><h4>RESET COMPLETO</h4><p style="font-size:.8rem;color:#fff9;margin:0 0 8px">⚠️ Borra TODO el progreso de este estudiante en esta clase.</p><button class="pd-btn danger" data-pda="todo">💥 Reset COMPLETO</button></div>'; },
    tools() { const ops = '<option value="">Ir a la diapositiva…</option>' + SL.map((s, i) => '<option value="' + i + '">' + (i + 1) + '. ' + esc(String(s.titulo || '').slice(0, 40)) + '</option>').join('');
      return '<div class="pd-card"><h4>MODO ADMINISTRADOR</h4><p style="font-size:.8rem;color:#fff9;margin:0 0 8px">Quita bloqueos y cronómetros: se puede avanzar libremente.</p><button class="pd-btn ' + (st.modoAdmin ? 'danger' : 'ok') + '" data-pda="admin">' + (st.modoAdmin ? '🔒 Desactivar Modo Admin' : '⚡ Activar Modo Admin') + '</button><select class="pd-inp" id="pd-ir">' + ops + '</select><button class="pd-btn blue" data-pda="ir">➡️ Ir a esa diapositiva</button></div>' +
        '<div class="pd-card"><h4>AJUSTE MANUAL DE NOTA</h4><input class="pd-inp" id="pd-nota" type="number" min="0" max="5" step="0.1" placeholder="Nota (0.0 – 5.0)"><input class="pd-inp" id="pd-motivo" type="text" placeholder="Motivo del ajuste"><button class="pd-btn ok" data-pda="nota">✅ Aplicar nota manual</button></div>' +
        '<div class="pd-card"><h4>CRONÓMETRO DOCENTE</h4><div class="pd-timer" id="pd-timer">' + fmt(tSecs) + '</div><div class="pd-flex">' + [5, 10, 15, 20].map(m => '<button class="pd-btn blue" data-pda="t" data-arg="' + m * 60 + '">' + m + ' min</button>').join('') + '</div><div class="pd-flex"><button class="pd-btn ok" data-pda="tplay">▶ Iniciar</button><button class="pd-btn warn" data-pda="tpausa">⏸ Pausar</button><button class="pd-btn danger" data-pda="tstop">⏹ Detener</button></div></div>' +
        '<div class="pd-card"><h4>SEMÁFORO DE PARTICIPACIÓN</h4><div class="pd-flex"><button class="pd-btn" data-pda="sem" data-arg="🔴 No participa" style="font-size:1.6rem;text-align:center">🔴</button><button class="pd-btn" data-pda="sem" data-arg="🟡 Participa poco" style="font-size:1.6rem;text-align:center">🟡</button><button class="pd-btn" data-pda="sem" data-arg="🟢 Participa bien" style="font-size:1.6rem;text-align:center">🟢</button></div></div>' +
        '<div class="pd-card"><h4>PREGUNTA ORAL ALEATORIA</h4><div class="pd-resp" id="pd-oral" style="border-color:#f59e0b">Toca el botón para ver una pregunta</div><button class="pd-btn blue" data-pda="oral">🎲 Nueva pregunta oral</button></div>'; },
    foco() { const l = st.acts.__foco || []; return '<div class="pd-card"><h4>RESUMEN DE FOCO</h4>' + fila('Salidas de la pestaña', l.length) + fila('Intentos', st.intentos || 1) + fila('Diapositivas vistas', st.seen.size) + '</div><div class="pd-card"><h4>HISTORIAL</h4>' + (l.length ? l.slice().reverse().map((x, i) => fila((l.length - i) + '. ' + esc(x.tipo) + ' · slide ' + (x.slide + 1), x.hora)).join('') : '<p style="font-size:.8rem;color:#fff8">Sin salidas registradas</p>') + '</div>'; }
  };
  const fmt = s => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  const pintaT = () => { const d = $('pd-timer'); if (d) { d.textContent = fmt(tSecs); d.classList.toggle('rojo', tSecs <= 60 && tSecs > 0); } };
  const PA = {
    admin() { st.modoAdmin = !st.modoAdmin; save(); if (st.modoAdmin) habilitarBtnNext(); showToast(st.modoAdmin ? '⚡ Modo Admin ACTIVO' : '🔒 Modo Admin desactivado'); render(false); abrirDoc('tools'); },
    ir() { const v = $('pd-ir').value; if (v === '') return; doc.classList.remove('ver'); st.modoAdmin = true; irA(+v); },
    nota() { const n = parseFloat($('pd-nota').value); if (isNaN(n) || n < 0 || n > 5) return showToast('⚠️ Nota inválida (0.0 – 5.0)'); st.acts.__notaAj = { valor: n.toFixed(1), motivo: $('pd-motivo').value || 'Ajuste manual' }; save(); showToast('✅ Nota ajustada a ' + n.toFixed(1)); render(false); abrirDoc('stats'); },
    intento() { if (!confirm('¿Reiniciar quizzes? Consumirá 1 vida.')) return; doc.classList.remove('ver'); iniciarNuevoIntento(); showToast('🔄 Nuevo intento · mejor nota conservada'); },
    vidas() { st.vidasUsadas = 0; st.reintentoActivo = false; save(); render(false); abrirDoc('reset'); showToast('❤️ Vidas reactivadas'); },
    todo() { if (!confirm('¿Borrar TODO el progreso? No se puede deshacer.')) return; st = estadoEnCero(); save(); doc.classList.remove('ver'); render(true); showToast('♻️ Reset completo realizado'); },
    t(s) { tSecs = +s; pintaT(); }, tplay() { if (tCorre) return; tCorre = true; tInt = setInterval(() => { if (tSecs <= 0) { clearInterval(tInt); tCorre = false; showToast('⏰ ¡Tiempo!'); return; } tSecs--; pintaT(); }, 1000); },
    tpausa() { clearInterval(tInt); tCorre = false; }, tstop() { clearInterval(tInt); tCorre = false; tSecs = 0; pintaT(); },
    sem(t) { showToast(t); }, oral() { const q = []; SL.forEach(s => (s.preguntas || []).forEach(p => q.push(p.enunciado))); if (!q.length) return; $('pd-oral').textContent = q[Math.floor(Math.random() * q.length)]; }
  };
  /* la nota ajustada por el docente manda sobre el cálculo automático */
  const notaOficial0 = notaOficial;
  notaOficial = function () { const aj = st.acts && st.acts.__notaAj; return aj ? parseFloat(aj.valor) : notaOficial0(); };
})();
