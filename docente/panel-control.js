/* ===========================================================================
   PANEL DE CONTROL DEL DOCENTE · Planilla, Clase por semanas, Mensajes y Períodos
   Se carga después del script principal de docente/index.html y usa sus funciones (api, $, toast, manejar).
   Datos: acción «docResumen» del servidor (servidor/Planilla.gs).
   =========================================================================== */
(function () {
  'use strict';
  var R = null, IX = {}, per = 0, grp = '', mat = '', sem = 1, cargando = null, tCarga = 0, q = '', SEM = 9, tabAct = '';
  var IMG = '../recursos/imagenes/';
  var TIPOS = [['Aviso', '📢'], ['Falla', '📅'], ['Disciplina', '🚫'], ['Sin tarea', '📚'], ['No trabaja', '😴'], ['Felicitación', '🌟'], ['Nota privada', '🔒']];
  var CONT = ['Fallas', 'Reportes', 'Sin tarea', 'No trabaja', '⭐'], CCLS = ['f', 'r', 't', 's', 'e'];
  var MIS = { pla: 1, cla: 1, men: 1, per: 1, asi: 1, cua: 1 };
  function g(i) { return document.getElementById(i); }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function opts(arr, sel) { return arr.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(sel) ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join(''); }
  function msg(t) { if (window.toast) toast(t); }

  /* ---------- datos ---------- */
  function cargar(forzar) {
    if (cargando) return cargando;
    if (R && !forzar && Date.now() - tCarga < 45000) return Promise.resolve(R);
    cargando = api('docResumen').then(function (j) {
      R = j; tCarga = Date.now(); cargando = null;
      if (!per) per = Number(j.periodo) || 1;
      if (!grp) grp = j.grupos[0];
      indexar(); return j;
    }).catch(function (e) { cargando = null; if (window.manejar) manejar(e); throw e; });
    return cargando;
  }
  function indexar() {
    IX = { s: {}, d: {}, ds: {}, max: {} };
    R.sem.forEach(function (x) { IX.s[x[0] + '|' + x[1] + '|' + x[2] + '|' + x[3]] = x; var k = x[1] + '|' + x[2]; IX.max[k] = Math.max(IX.max[k] || 0, x[3]); });
    R.dias.forEach(function (x) { IX.d[x[0] + '|' + x[1] + '|' + x[2]] = x[3]; });
    (R.ds || []).forEach(function (x) { IX.ds[x[0] + '|' + x[1] + '|' + x[2] + '|' + x[3]] = x[4]; });
    IX.tm = {}; (R.tm || []).forEach(function (x) { IX.tm[x[0] + '|' + x[1] + '|' + x[2]] = x[3]; });
    IX.as = {}; (R.as || []).forEach(function (a) { var k = a.id + '|' + a.per; var o = IX.as[k] = IX.as[k] || { a: 0, f: 0, p: 0, e: 0 }; if (/^Asisti/.test(a.estado)) o.a++; else if (/^Falla/.test(a.estado)) o.f++; else if (/^Parcial/.test(a.estado)) o.p++; else if (/^Excus/.test(a.estado)) o.e++; });
  }
  function mats(gr) { var n = gr.charAt(0); return [{ k: 'mat' + n, t: 'Aritmética ' + n + '°', i: '🔢', c: '#1d4fd8' }, { k: 'tec' + n, t: 'Tecnología ' + n + '°', i: '💻', c: '#7c3aed' }]; }
  function alumnos(gr) { return R.jugadores.filter(function (p) { return p.grupo === gr; }).sort(function (a, b) { return (a.lista || 999) - (b.lista || 999); }); }
  function resumenMat(id, m) {
    var ns = [], av = 0, W = Math.max(SEM, IX.max[m.k + '|' + per] || 0), w = [];
    for (var s = 1; s <= W; s++) { var x = IX.s[id + '|' + m.k + '|' + per + '|' + s]; w.push(x ? x[4] : null); if (x) { av += x[5]; if (x[4] > 0) ns.push(x[4]); } }
    var prom = ns.length ? Math.round(ns.reduce(function (a, b) { return a + b; }, 0) / ns.length * 10) / 10 : null;
    return { w: w, W: W, prom: prom, av: Math.round(av / W), veces: IX.d[id + '|' + m.k + '|' + per] || 0 };
  }
  function nc(v) { return v === null || v === undefined || v === '' ? 'n-0' : (v >= 4 ? 'n-ok' : (v >= 3 ? 'n-mid' : (v > 0 ? 'n-bad' : 'n-0'))); }
  function fmt(v) { return v === null || v === undefined ? '·' : (Math.round(v * 10) / 10).toFixed(1); }
  function selectGP(conSem) {
    var h = '<select id="pc-g" class="pc-sel">' + opts(R.grupos.map(function (x) { return [x, 'Curso ' + x]; }), grp) + '</select>';
    h += '<select id="pc-p" class="pc-sel">' + opts([1, 2, 3, 4].map(function (n) { return [n, 'Período ' + n + (R.periodos && R.periodos.activo === n ? ' ⭐' : '')]; }), per) + '</select>';
    return h;
  }
  function ligarGP(fn) {
    g('pc-g').onchange = function () { grp = this.value; mat = ''; fn(); };
    g('pc-p').onchange = function () { per = Number(this.value); fn(); };
  }

  /* ---------- ventana para escribir mensajes ---------- */
  function modal() {
    var m = g('pc-modal');
    if (!m) { m = document.createElement('div'); m.id = 'pc-modal'; m.className = 'pc-modal'; document.body.appendChild(m); m.addEventListener('click', function (e) { if (e.target === m) m.style.display = 'none'; }); }
    return m;
  }
  /* o = { titulo, sub, alcance:'id'|'grupo'|'todos'|'ids', id, grupo, ids, tipo, texto } */
  function redactar(o) {
    var m = modal();
    m.innerHTML = '<div class="pc-mb"><h3>✉️ ' + esc(o.titulo) + '</h3><p class="pc-sub">' + esc(o.sub || '') + ' · le llega al buzón de su perfil</p>' +
      '<select id="pc-mt" class="pc-sel" style="width:100%">' + TIPOS.map(function (t) { return '<option' + (o.tipo === t[0] ? ' selected' : '') + ' value="' + esc(t[0]) + '">' + t[1] + ' ' + t[0] + '</option>'; }).join('') + '</select>' +
      '<textarea id="pc-mx" maxlength="400" placeholder="Escribe el mensaje…">' + esc(o.texto || '') + '</textarea>' +
      '<div class="pc-fila"><button class="b" id="pc-mc">Cancelar</button><button class="b p" id="pc-me">Enviar al buzón</button></div></div>';
    m.style.display = 'grid'; g('pc-mx').focus();
    g('pc-mc').onclick = function () { m.style.display = 'none'; };
    g('pc-me').onclick = function () {
      var t = g('pc-mx').value.trim(); if (!t) { msg('Escribe el mensaje'); return; }
      var b = g('pc-me'); b.disabled = true; b.textContent = 'Enviando…';
      var req = o.alcance === 'id' ? api('docAnotar', { id: o.id, tipo: g('pc-mt').value, mensaje: t })
        : api('docAviso', { alcance: o.alcance, grupo: o.grupo, ids: o.ids, tipo: g('pc-mt').value, mensaje: t });
      req.then(function (j) { msg('✅ ' + j.mensaje); m.style.display = 'none'; return cargar(true).then(function () { mostrar(tabAct); }); })
        .catch(function (e) { msg('❌ ' + e.message); b.disabled = false; b.textContent = 'Enviar al buzón'; });
    };
  }

  /* ---------- PLANILLA (se imprime) ---------- */
  function pPlanilla() {
    var c = g('t-pla'), ms = mats(grp), al = alumnos(grp), ql = q.toLowerCase();
    if (ql) al = al.filter(function (p) { return (p.nombre + ' ' + p.apodo).toLowerCase().indexOf(ql) >= 0; });
    var Ws = ms.map(function (m) { return Math.max(SEM, IX.max[m.k + '|' + per] || 0); });
    var h = '<div class="pc-ctl noprint">' + selectGP() + '<input id="pc-q" class="pc-sel" type="search" placeholder="🔎 Buscar…" value="' + esc(q) + '">' +
      '<span class="sp"></span><button class="b p" id="pc-grp">✉️ Mensaje a todo el curso</button><button class="b" id="pc-csv">⬇ Excel (CSV)</button><button class="b p" id="pc-pr">🖨️ Imprimir planilla</button></div>';
    h += '<div class="pc-print"><b>COLEGIO INTEGRADO SIMÓN BOLÍVAR · SEDE SAN MARTÍN · CÚCUTA</b><br>Planilla de notas y avance · Curso ' + esc(grp) + ' · Período ' + per + ' · Docente: Profe Luis · Corte: ' + esc(R.hora) + '</div>';
    h += '<div class="pc-scroll"><table class="pc-t"><thead><tr><th class="nm" rowspan="2">Estudiante</th><th rowspan="2">Estado</th>';
    ms.forEach(function (m, i) { h += '<th class="band" style="background:' + m.c + '" colspan="' + (Ws[i] + 3) + '">' + m.i + ' ' + m.t + '</th>'; });
    h += '<th rowspan="2">XP</th><th class="band" style="background:#0f766e" colspan="3">⏱️ Asistencia</th><th class="band" style="background:#b91c1c" colspan="5">Anotaciones</th><th rowspan="2" class="noprint">✉️</th></tr><tr>';
    ms.forEach(function (m, i) { for (var s = 1; s <= Ws[i]; s++) h += '<th>S' + s + '</th>'; h += '<th>Prom</th><th>Avance</th><th>Veces</th>'; });
    h += '<th>Asistió</th><th>Faltas</th><th>Horas</th>'; CONT.forEach(function (x) { h += '<th>' + esc(x) + '</th>'; }); h += '</tr></thead><tbody>';
    var sum = ms.map(function () { return { p: [], a: [], v: [], w: [] }; });
    al.forEach(function (p) {
      var rs = ms.map(function (m) { return resumenMat(p.id, m); }), est = p.estado === 'Pendiente' ? ['p', 'Sin activar'] : (p.estado === 'Bloqueado' ? ['b', 'Bloqueado'] : ['a', 'Activo']);
      h += '<tr><td class="nm">' + (p.lista ? '<span class="gris">' + p.lista + '.</span> ' : '') + esc(p.nombre || p.apodo || '(sin nombre)') + (p.buzon ? ' <span class="pc-ch t" title="Mensajes que aún no lee">📬' + p.buzon + '</span>' : '') + '</td><td><span class="pc-est ' + est[0] + '">' + est[1] + '</span></td>';
      rs.forEach(function (r, i) {
        for (var s = 0; s < Ws[i]; s++) h += '<td><span class="n ' + nc(r.w[s]) + '">' + fmt(r.w[s]) + '</span></td>';
        h += '<td><span class="n ' + nc(r.prom) + '">' + fmt(r.prom) + '</span></td><td><span class="pc-bar"><i style="width:' + r.av + '%"></i></span> <b class="mini">' + r.av + '%</b></td><td><b>' + r.veces + '</b></td>';
        if (r.prom !== null) sum[i].p.push(r.prom); sum[i].a.push(r.av); sum[i].v.push(r.veces);
        r.w.forEach(function (v, k) { sum[i].w[k] = sum[i].w[k] || []; if (v !== null && v > 0) sum[i].w[k].push(v); });
      });
      h += '<td><b>' + p.xp + '</b></td>';
      var as1 = IX.as[p.id + '|' + per] || { a: 0, f: 0 }, seg1 = 0; ms.forEach(function (mm) { seg1 += IX.tm[p.id + '|' + mm.k + '|' + per] || 0; });
      h += '<td><b>' + as1.a + '</b></td><td>' + (as1.f ? '<span class="pc-ch f">' + as1.f + '</span>' : '<span class="gris">0</span>') + '</td><td><b>' + (Math.round(seg1 / 360) / 10).toFixed(1) + '</b></td>';
      CONT.forEach(function (x, i) { var v = (p.cont || {})[x] || 0; h += '<td>' + (v ? '<span class="pc-ch ' + CCLS[i] + '">' + v + '</span>' : '<span class="gris">0</span>') + '</td>'; });
      h += '<td class="noprint"><button class="b p mini" data-m="' + esc(p.id) + '">✉️</button></td></tr>';
    });
    function pr(a) { return a.length ? Math.round(a.reduce(function (x, y) { return x + y; }, 0) / a.length * 10) / 10 : null; }
    if (al.length) {
      h += '<tr class="pie"><td class="nm">PROMEDIO DEL CURSO</td><td></td>';
      ms.forEach(function (m, i) { for (var s = 0; s < Ws[i]; s++) h += '<td>' + fmt(pr(sum[i].w[s] || [])) + '</td>'; h += '<td>' + fmt(pr(sum[i].p)) + '</td><td>' + Math.round(pr(sum[i].a) || 0) + '%</td><td>' + (pr(sum[i].v) || 0) + '</td>'; });
      h += '<td colspan="10"></td></tr>';
    } else h += '<tr><td colspan="40" class="vacio">No hay estudiantes para mostrar.</td></tr>';
    h += '</tbody></table></div><div class="pc-print firma">Firma del docente: ______________________________ &nbsp;&nbsp; Fecha: ____ / ____ / ________</div>';
    c.innerHTML = h; ligarGP(pPlanilla);
    g('pc-q').oninput = function () { q = this.value.trim(); var pos = this.selectionStart; pPlanilla(); var n = g('pc-q'); n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) {} };
    g('pc-pr').onclick = function () { window.print(); };
    g('pc-csv').onclick = function () { csv(ms, al); };
    g('pc-grp').onclick = function () { redactar({ titulo: 'Mensaje a todo el curso ' + grp, sub: 'Lo reciben los ' + alumnos(grp).length + ' estudiantes del curso ' + grp, alcance: 'grupo', grupo: grp }); };
    [].forEach.call(c.querySelectorAll('[data-m]'), function (b) { b.onclick = function () { var p = R.jugadores.filter(function (x) { return x.id === b.getAttribute('data-m'); })[0]; redactar({ titulo: 'Mensaje para ' + (p.nombre || p.apodo), sub: 'Curso ' + p.grupo, alcance: 'id', id: p.id }); }; });
  }
  function csv(ms, al) {
    var rows = [], cab = ['N°', 'Estudiante', 'Estado'];
    ms.forEach(function (m) { var W = Math.max(SEM, IX.max[m.k + '|' + per] || 0); for (var s = 1; s <= W; s++) cab.push(m.t + ' S' + s); cab.push(m.t + ' Prom', m.t + ' Avance %', m.t + ' Veces'); });
    cab = cab.concat(['XP'], CONT); rows.push(cab);
    al.forEach(function (p) {
      var r = [p.lista, p.nombre || p.apodo, p.estado === 'Pendiente' ? 'Sin activar' : p.estado];
      ms.forEach(function (m) { var x = resumenMat(p.id, m); for (var s = 0; s < x.W; s++) r.push(x.w[s] === null || x.w[s] === undefined ? '' : x.w[s]); r.push(x.prom === null ? '' : x.prom, x.av, x.veces); });
      r.push(p.xp); CONT.forEach(function (c) { r.push((p.cont || {})[c] || 0); }); rows.push(r);
    });
    var t = '\ufeff' + rows.map(function (r) { return r.map(function (v) { v = String(v == null ? '' : v); return /[",;\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(';'); }).join('\r\n');
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([t], { type: 'text/csv;charset=utf-8' })); a.download = 'planilla_curso_' + grp + '_periodo_' + per + '.csv'; document.body.appendChild(a); a.click(); a.remove();
  }

  /* ---------- CLASE: curso · materia · semana ---------- */
  function pClase() {
    var c = g('t-cla'), ms = mats(grp); if (!mat || !ms.some(function (m) { return m.k === mat; })) mat = ms[0].k;
    var m = ms.filter(function (x) { return x.k === mat; })[0], W = Math.max(SEM, IX.max[m.k + '|' + per] || 0); if (sem > W) sem = 1;
    var al = alumnos(grp).filter(function (p) { return p.estado !== 'Bloqueado'; });
    function est(p, s) { var x = IX.s[p.id + '|' + m.k + '|' + per + '|' + s]; if (x && x[5] >= 100) return 'ok'; if (x && (x[5] > 0 || x[4] > 0)) return 'en'; return 'no'; }
    function prom(s) { var v = []; al.forEach(function (p) { var x = IX.s[p.id + '|' + m.k + '|' + per + '|' + s]; if (x && x[4] > 0) v.push(x[4]); }); return v.length ? v.reduce(function (a, b) { return a + b; }, 0) / v.length : null; }
    var h = '<div class="pc-ctl noprint">' + selectGP() + '<select id="pc-m" class="pc-sel">' + opts(ms.map(function (x) { return [x.k, x.i + ' ' + x.t]; }), mat) + '</select><span class="sp"></span><button class="b" id="pc-pr2">🖨️ Imprimir</button></div>';
    // resumen por semanas
    h += '<h3 class="pc-h">📅 ' + m.i + ' ' + m.t + ' · curso ' + esc(grp) + ' · período ' + per + ' <small>(toca una semana)</small></h3><div class="pc-sems">';
    for (var s = 1; s <= W; s++) {
      var n = al.filter(function (p) { return est(p, s) === 'ok'; }).length, pc = al.length ? Math.round(n / al.length * 100) : 0, pm = prom(s);
      h += '<button class="pc-sem' + (s === sem ? ' on' : '') + '" data-s="' + s + '"><b>S' + s + '</b><span class="pc-bar"><i style="width:' + pc + '%"></i></span><small>' + n + '/' + al.length + ' · ' + (pm ? pm.toFixed(1) : '—') + '</small></button>';
    }
    h += '</div>';
    var ok = al.filter(function (p) { return est(p, sem) === 'ok'; }), en = al.filter(function (p) { return est(p, sem) === 'en'; }), no = al.filter(function (p) { return est(p, sem) === 'no'; });
    var pend = en.concat(no), pm = prom(sem);
    h += '<div class="pc-kp"><div class="v"><b>' + ok.length + '</b><span>✅ Terminaron</span></div><div class="a"><b>' + en.length + '</b><span>🟡 En curso</span></div><div class="r"><b>' + no.length + '</b><span>⚪ Sin empezar</span></div><div><b>' + (pm ? pm.toFixed(1) : '—') + '</b><span>⭐ Promedio</span></div></div>';
    h += '<div class="pc-ctl noprint"><button class="b p" id="pc-rec"' + (pend.length ? '' : ' disabled') + '>✉️ Recordar a los que no terminaron (' + pend.length + ')</button><button class="b" id="pc-fel"' + (ok.length ? '' : ' disabled') + '>🌟 Felicitar a los que terminaron (' + ok.length + ')</button><button class="b" id="pc-todo">✉️ Mensaje a todo el curso</button></div>';
    h += '<div class="pc-scroll"><table class="pc-t"><thead><tr><th class="nm">Estudiante</th><th>Semana ' + sem + '</th><th>Nota</th><th>Avance</th><th>Veces</th><th>Última entrada</th><th class="noprint">✉️</th></tr></thead><tbody>';
    al.forEach(function (p) {
      var e = est(p, sem), x = IX.s[p.id + '|' + m.k + '|' + per + '|' + sem], v = IX.ds[p.id + '|' + m.k + '|' + per + '|' + sem] || 0;
      h += '<tr><td class="nm">' + (p.lista ? '<span class="gris">' + p.lista + '.</span> ' : '') + esc(p.nombre || p.apodo) + '</td><td><span class="pc-est ' + (e === 'ok' ? 'a' : (e === 'en' ? 'y' : 'p')) + '">' + (e === 'ok' ? '✅ Terminada' : (e === 'en' ? '🟡 En curso' : '⚪ Sin empezar')) + '</span></td><td><span class="n ' + nc(x ? x[4] : null) + '">' + fmt(x ? x[4] : null) + '</span></td><td><span class="pc-bar"><i style="width:' + (x ? x[5] : 0) + '%"></i></span> <b class="mini">' + (x ? x[5] : 0) + '%</b></td><td><b>' + v + '</b></td><td class="gris">' + esc(p.ult || '—') + '</td><td class="noprint"><button class="b p mini" data-m="' + esc(p.id) + '">✉️</button></td></tr>';
    });
    h += '</tbody></table></div>';
    c.innerHTML = h; ligarGP(pClase);
    g('pc-m').onchange = function () { mat = this.value; pClase(); };
    g('pc-pr2').onclick = function () { window.print(); };
    [].forEach.call(c.querySelectorAll('[data-s]'), function (b) { b.onclick = function () { sem = Number(b.getAttribute('data-s')); pClase(); }; });
    var nom = m.t + ', semana ' + sem;
    g('pc-rec').onclick = function () { redactar({ titulo: 'Recordatorio a ' + pend.length + ' estudiantes', sub: 'Curso ' + grp + ' · ' + nom, alcance: 'ids', ids: pend.map(function (p) { return p.id; }), tipo: 'Aviso', texto: 'Recuerda terminar la clase de ' + nom + '. ¡Tú puedes!' }); };
    g('pc-fel').onclick = function () { redactar({ titulo: 'Felicitar a ' + ok.length + ' estudiantes', sub: 'Curso ' + grp + ' · ' + nom, alcance: 'ids', ids: ok.map(function (p) { return p.id; }), tipo: 'Felicitación', texto: '¡Felicitaciones! Terminaste la clase de ' + nom + '.' }); };
    g('pc-todo').onclick = function () { redactar({ titulo: 'Mensaje a todo el curso ' + grp, sub: al.length + ' estudiantes', alcance: 'grupo', grupo: grp }); };
    [].forEach.call(c.querySelectorAll('[data-m]'), function (b) { b.onclick = function () { var p = R.jugadores.filter(function (x) { return x.id === b.getAttribute('data-m'); })[0]; redactar({ titulo: 'Mensaje para ' + (p.nombre || p.apodo), sub: 'Curso ' + p.grupo, alcance: 'id', id: p.id }); }; });
  }

  /* ---------- MENSAJES: redactar + historial ---------- */
  function pMensajes() {
    var c = g('t-men'), h = '<div class="pc-comp"><h3 class="pc-h">✉️ Escribir un mensaje</h3><div class="pc-ctl">' +
      '<select id="pc-dest" class="pc-sel"><option value="id">👤 A un estudiante</option><option value="grupo">👥 A todo un curso</option><option value="todos">🌎 A todos mis cursos</option></select>' +
      '<select id="pc-cg" class="pc-sel">' + opts(R.grupos.map(function (x) { return [x, 'Curso ' + x]; }), grp) + '</select><select id="pc-ce" class="pc-sel"></select>' +
      '<select id="pc-ct" class="pc-sel">' + TIPOS.map(function (t) { return '<option value="' + esc(t[0]) + '">' + t[1] + ' ' + t[0] + '</option>'; }).join('') + '</select></div>' +
      '<textarea id="pc-ctx" maxlength="400" placeholder="Escribe el mensaje que verá el estudiante en su buzón…"></textarea><div class="pc-ctl"><span class="gris" id="pc-cnt">0/400</span><span class="sp"></span><button class="b p" id="pc-env">Enviar al buzón</button></div></div>';
    // historial agrupado (mismo envío a varios estudiantes = una sola línea)
    var G = {}, orden = [];
    R.anot.forEach(function (a) { var k = a.fecha + '|' + a.tipo + '|' + a.mensaje; if (!G[k]) { G[k] = { a: a, n: [], idns: [], nuevo: 0 }; orden.push(k); } G[k].n.push(a); G[k].idns.push(a.idn); if (a.estado === 'Nuevo') G[k].nuevo++; });
    h += '<h3 class="pc-h">📬 Mensajes enviados <small>(el estudiante los ve en su buzón)</small></h3><div class="pc-scroll"><table class="pc-t"><thead><tr><th>Fecha</th><th>Para</th><th>Tipo</th><th class="msgc">Mensaje</th><th>Lectura</th><th></th></tr></thead><tbody>';
    if (!orden.length) h += '<tr><td colspan="6" class="vacio">Aún no has enviado mensajes.</td></tr>';
    orden.slice(0, 80).forEach(function (k) {
      var x = G[k], a = x.a, n = x.n.length, para = n === 1 ? esc(a.nombre) + ' <span class="gris">(' + esc(a.grupo) + ')</span>' : (function () { var gs = {}; x.n.forEach(function (z) { gs[z.grupo] = 1; }); return '👥 ' + n + ' estudiantes <span class="gris">(' + Object.keys(gs).join(', ') + ')</span>'; })();
      var priv = a.estado === 'Privada', leidos = n - x.nuevo;
      h += '<tr><td class="gris">' + esc(a.fecha) + '</td><td class="nm2">' + para + '</td><td>' + esc(a.tipo) + '</td><td class="msgc">' + esc(a.mensaje) + '</td><td>' + (priv ? '<span class="gris">🔒 privada</span>' : (x.nuevo ? '<span class="pc-ch t">' + leidos + '/' + n + ' leído</span>' : '<span class="pc-ch e">✓ leído</span>')) + '</td><td><button class="b mini" data-r="' + esc(k) + '" title="Retirar del buzón">✖ Retirar</button></td></tr>';
    });
    h += '</tbody></table></div>';
    c.innerHTML = h;
    function lista() { var gr = g('pc-cg').value; g('pc-ce').innerHTML = alumnos(gr).map(function (p) { return '<option value="' + esc(p.id) + '">' + (p.lista || '') + '. ' + esc(p.nombre || p.apodo) + '</option>'; }).join(''); }
    function vista() { var d = g('pc-dest').value; g('pc-cg').style.display = d === 'todos' ? 'none' : ''; g('pc-ce').style.display = d === 'id' ? '' : 'none'; }
    g('pc-dest').onchange = vista; g('pc-cg').onchange = lista; lista(); vista();
    g('pc-ctx').oninput = function () { g('pc-cnt').textContent = this.value.length + '/400'; };
    g('pc-env').onclick = function () {
      var t = g('pc-ctx').value.trim(), d = g('pc-dest').value; if (!t) { msg('Escribe el mensaje'); return; }
      var b = g('pc-env'); b.disabled = true; b.textContent = 'Enviando…';
      var req = d === 'id' ? api('docAnotar', { id: g('pc-ce').value, tipo: g('pc-ct').value, mensaje: t }) : api('docAviso', { alcance: d, grupo: g('pc-cg').value, tipo: g('pc-ct').value, mensaje: t });
      req.then(function (j) { msg('✅ ' + j.mensaje); return cargar(true).then(function () { pMensajes(); }); }).catch(function (e) { msg('❌ ' + e.message); b.disabled = false; b.textContent = 'Enviar al buzón'; });
    };
    [].forEach.call(c.querySelectorAll('[data-r]'), function (b) {
      b.onclick = function () {
        var x = G[b.getAttribute('data-r')]; if (!confirm('¿Retirar este mensaje del buzón de ' + x.n.length + ' estudiante(s)?')) return;
        b.disabled = true; api('docAnotEstado', { idns: x.idns, estado: 'Oculta' }).then(function (j) { msg('✅ ' + j.mensaje); return cargar(true).then(function () { pMensajes(); }); }).catch(function (e) { msg('❌ ' + e.message); b.disabled = false; });
      };
    });
  }

  /* ---------- PERÍODOS: cuál está activo y cuáles están abiertos ---------- */
  function pPeriodos() {
    var c = g('t-per'), P = R.periodos, cfg = window.AULA_CONFIG || {}, conf = !!P;
    var act = P ? P.activo : (Number(cfg.PERIODO_ACTUAL) || 1), ab = P ? P.abiertos.slice() : [act], listos = cfg.PERIODOS_LISTOS || [1, 2, 3, 4];
    var h = '<div class="pc-aviso">' + (conf ? '✅ Tus estudiantes ya usan esta configuración del servidor.' : '⚠️ Aún no has guardado nada aquí: los estudiantes usan los valores del archivo <b>aula-config.js</b>. Al guardar, este panel manda.') +
      '<br>Un período <b>cerrado</b> muestra un candado a los estudiantes (portada y clases). El período activo siempre queda abierto. Los cambios llegan a cada equipo en unos minutos.</div><div class="pc-per">';
    for (var n = 1; n <= 4; n++) {
      var pronto = listos.indexOf(n) < 0;
      h += '<label class="pc-pc' + (n === act ? ' act' : '') + (ab.indexOf(n) < 0 ? ' cer' : '') + '" data-n="' + n + '"><img src="' + IMG + 'periodos/periodos_periodo-' + n + '.png" alt=""><b>Período ' + n + '</b>' + (pronto ? '<small class="gris">🚧 sin clases publicadas aún</small>' : '') +
        '<span class="rad"><input type="radio" name="pc-act" value="' + n + '"' + (n === act ? ' checked' : '') + '> ⭐ Período activo (en curso)</span>' +
        '<span class="chk"><input type="checkbox" class="pc-ab" value="' + n + '"' + (ab.indexOf(n) >= 0 ? ' checked' : '') + (n === act ? ' disabled' : '') + '> 🔓 Abierto para estudiantes</span></label>';
    }
    h += '</div><div class="pc-ctl"><button class="b" id="pc-solo">Abrir solo el activo</button><button class="b" id="pc-todos">Abrir todos</button><span class="sp"></span><button class="b p" id="pc-gp">💾 Guardar períodos</button></div>';
    c.innerHTML = h;
    function leer() { var a = Number((c.querySelector('input[name=pc-act]:checked') || {}).value) || act, o = []; [].forEach.call(c.querySelectorAll('.pc-ab'), function (i) { if (i.checked || Number(i.value) === a) o.push(Number(i.value)); }); return { activo: a, abiertos: o }; }
    function refrescar() { var s = leer(); [].forEach.call(c.querySelectorAll('.pc-pc'), function (l) { var n = Number(l.getAttribute('data-n')), i = l.querySelector('.pc-ab'); i.disabled = n === s.activo; if (n === s.activo) i.checked = true; l.classList.toggle('act', n === s.activo); l.classList.toggle('cer', !i.checked); }); }
    [].forEach.call(c.querySelectorAll('input'), function (i) { i.onchange = refrescar; });
    g('pc-solo').onclick = function () { var s = leer(); [].forEach.call(c.querySelectorAll('.pc-ab'), function (i) { i.checked = Number(i.value) === s.activo; }); refrescar(); };
    g('pc-todos').onclick = function () { [].forEach.call(c.querySelectorAll('.pc-ab'), function (i) { i.checked = true; }); refrescar(); };
    g('pc-gp').onclick = function () {
      var s = leer(), b = g('pc-gp'); b.disabled = true;
      api('docPeriodoGuardar', s).then(function (j) { msg('✅ ' + j.mensaje); R.periodos = j.periodos; per = j.periodos.activo; pPeriodos(); }).catch(function (e) { msg('❌ ' + e.message); b.disabled = false; });
    };
  }

  /* ---------- ASISTENCIA AUTOMÁTICA Y HORAS EN LÍNEA ---------- */
  function mediana(a) { a = a.slice().sort(function (x, y) { return x - y; }); var n = a.length; return n ? (n % 2 ? a[(n - 1) / 2] : (a[n / 2 - 1] + a[n / 2]) / 2) : 0; }
  function pAsistencia() {
    var c = g('t-asi'), ms = mats(grp); if (!mat || !ms.some(function (m) { return m.k === mat; })) mat = ms[0].k;
    var m = ms.filter(function (x) { return x.k === mat; })[0], al = alumnos(grp).filter(function (p) { return p.estado !== 'Bloqueado'; });
    var ses = (R.ses || []).filter(function (x) { return x[1] === grp && x[2] === mat && x[3] === per; }).sort(function (a, b) { return a[0] < b[0] ? -1 : 1; });
    var A = {}; (R.as || []).forEach(function (a) { if (a.grupo === grp && a.mat === mat && a.per === per) A[a.id + '|' + a.fecha] = a; });
    var filas = al.map(function (p) {
      var a = 0, f = 0, pa = 0, e = 0; ses.forEach(function (s) { var x = A[p.id + '|' + s[0]]; if (!x) return; if (/^Asisti/.test(x.estado)) a++; else if (/^Falla/.test(x.estado)) f++; else if (/^Parcial/.test(x.estado)) pa++; else if (/^Excus/.test(x.estado)) e++; });
      var hrs = (IX.tm[p.id + '|' + mat + '|' + per] || 0) / 3600, av = resumenMat(p.id, m).av;
      return { p: p, a: a, f: f, pa: pa, e: e, hrs: hrs, av: av, pct: (ses.length - e) > 0 ? Math.round(a / (ses.length - e) * 100) : null };
    });
    var medH = mediana(filas.filter(function (x) { return x.hrs > 0; }).map(function (x) { return x.hrs; })), medA = mediana(filas.filter(function (x) { return x.av > 0; }).map(function (x) { return x.av; }));
    filas.forEach(function (x) {
      x.ind = (x.hrs === 0 && x.av === 0) ? ['n', '💤 Sin actividad'] :
        (medH && x.hrs < .4 * medH && x.av >= medA && x.av > 0) ? ['w', '⚡ Avanza con muy poco tiempo (revisar)'] :
        (medH && x.hrs > 1.6 * medH && x.av < .7 * medA) ? ['w', '🐢 Mucho tiempo y poco avance'] : ['o', '✅ Acorde'];
    });
    var totSes = ses.length, pcts = filas.filter(function (x) { return x.pct !== null; }).map(function (x) { return x.pct; }), hp = filas.length ? filas.reduce(function (s, x) { return s + x.hrs; }, 0) / filas.length : 0;
    var h = '<div class="pc-ctl noprint">' + selectGP() + '<select id="pc-m" class="pc-sel">' + opts(ms.map(function (x) { return [x.k, x.i + ' ' + x.t]; }), mat) + '</select><span class="sp"></span><button class="b" id="pc-rev">🔄 Revisar asistencia ahora</button><button class="b" id="pc-csva">⬇ Excel (CSV)</button><button class="b p" id="pc-pra">🖨️ Imprimir</button></div>';
    h += '<div class="pc-print"><b>COLEGIO INTEGRADO SIMÓN BOLÍVAR · SEDE SAN MARTÍN · CÚCUTA</b><br>Asistencia y horas en línea · ' + esc(m.t) + ' · Curso ' + esc(grp) + ' · Período ' + per + ' · Corte: ' + esc(R.hora) + '</div>';
    h += '<div class="pc-kp"><div><b>' + totSes + '</b><span>📅 Clases detectadas</span></div><div class="v"><b>' + (pcts.length ? Math.round(pcts.reduce(function (a, b) { return a + b; }, 0) / pcts.length) + '%' : '—') + '</b><span>✅ Asistencia media</span></div><div><b>' + hp.toFixed(1) + ' h</b><span>⏱️ Horas por estudiante</span></div><div class="r"><b>' + filas.filter(function (x) { return x.ind[0] === 'n'; }).length + '</b><span>💤 Sin actividad</span></div></div>';
    h += '<p class="pc-nota noprint">Una clase se detecta cuando <b>más de 10 estudiantes</b> del curso están en línea en la misma materia. Cuenta como <b>asistencia</b> quien trabaja <b>30 min o más</b> ese día (con o sin internet; el tiempo sin conexión llega cuando vuelve a conectarse). Quien no inició queda con <b>falla</b>. Toca una casilla para corregirla a mano.</p>';
    h += '<div class="pc-scroll"><table class="pc-t"><thead><tr><th class="nm">Estudiante</th>' + ses.map(function (s) { return '<th title="' + esc(s[0]) + ' · ' + esc(s[4]) + ' a ' + esc(s[5]) + ' · pico ' + s[6] + ' en línea">' + esc(s[0].slice(8, 10) + '/' + s[0].slice(5, 7)) + '</th>'; }).join('') + '<th>✅</th><th>🟡</th><th>❌</th><th>%</th><th>Horas</th><th>Avance</th><th>Min/1%</th><th>¿Acorde?</th></tr></thead><tbody>';
    if (!ses.length) h += '<tr><td colspan="30" class="vacio">Aún no se ha detectado ninguna clase de ' + esc(m.t) + ' en el curso ' + esc(grp) + ' (período ' + per + '). Se detecta sola cuando más de 10 estudiantes están en línea a la vez.</td></tr>';
    filas.forEach(function (x) {
      h += '<tr><td class="nm">' + (x.p.lista ? '<span class="gris">' + x.p.lista + '.</span> ' : '') + esc(x.p.nombre || x.p.apodo) + '</td>';
      ses.forEach(function (s) {
        var a = A[x.p.id + '|' + s[0]], ic = '<span class="gris">·</span>', cl = '';
        if (a) { var e = a.estado; ic = /^Asisti/.test(e) ? '✅' : (/^Falla/.test(e) ? '❌' : (/^Parcial/.test(e) ? '🟡' : (/^Excus/.test(e) ? '🟣' : '·'))); if (a.manual) ic += '<sup>✎</sup>'; if (a.min && !/^Asisti/.test(e)) ic += '<small class="gris"> ' + a.min + 'm</small>'; }
        h += '<td class="pc-ca" data-id="' + esc(x.p.id) + '" data-f="' + esc(s[0]) + '" title="' + (a ? esc(a.estado) + ' · ' + a.min + ' min' : 'Sin registro todavía') + '">' + ic + '</td>';
      });
      h += '<td><b>' + x.a + '</b></td><td>' + x.pa + '</td><td>' + (x.f ? '<span class="pc-ch f">' + x.f + '</span>' : '0') + '</td><td>' + (x.pct === null ? '—' : x.pct + '%') + '</td><td><b>' + x.hrs.toFixed(1) + '</b></td><td><span class="pc-bar"><i style="width:' + x.av + '%"></i></span> <b class="mini">' + x.av + '%</b></td><td>' + (x.av > 0 && x.hrs > 0 ? Math.round(x.hrs * 60 / x.av) : '—') + '</td><td class="ind-' + x.ind[0] + '">' + x.ind[1] + '</td></tr>';
    });
    h += '</tbody></table></div><div class="pc-print firma">Firma del docente: ______________________________ &nbsp;&nbsp; Fecha: ____ / ____ / ________</div>';
    c.innerHTML = h; ligarGP(pAsistencia);
    g('pc-m').onchange = function () { mat = this.value; pAsistencia(); };
    g('pc-pra').onclick = function () { window.print(); };
    g('pc-rev').onclick = function () { var b = g('pc-rev'); b.disabled = true; b.textContent = 'Revisando…'; api('docRevisarAsistencia').then(function (j) { msg('✅ ' + j.mensaje); return cargar(true).then(function () { pAsistencia(); }); }).catch(function (e) { msg('❌ ' + e.message); b.disabled = false; b.textContent = '🔄 Revisar asistencia ahora'; }); };
    g('pc-csva').onclick = function () {
      var rows = [['N°', 'Estudiante'].concat(ses.map(function (s) { return s[0]; }), ['Asistió', 'Parcial', 'Faltas', '% asistencia', 'Horas', 'Avance %', 'Min por 1% avance', 'Observación'])];
      filas.forEach(function (x) { rows.push([x.p.lista, x.p.nombre || x.p.apodo].concat(ses.map(function (s) { var a = A[x.p.id + '|' + s[0]]; return a ? a.estado : ''; }), [x.a, x.pa, x.f, x.pct === null ? '' : x.pct, x.hrs.toFixed(2), x.av, x.av > 0 && x.hrs > 0 ? Math.round(x.hrs * 60 / x.av) : '', x.ind[1]])); });
      var t = '\ufeff' + rows.map(function (r) { return r.map(function (v) { v = String(v == null ? '' : v); return /[",;\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(';'); }).join('\r\n');
      var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([t], { type: 'text/csv;charset=utf-8' })); a.download = 'asistencia_' + grp + '_' + mat + '_p' + per + '.csv'; document.body.appendChild(a); a.click(); a.remove();
    };
    [].forEach.call(c.querySelectorAll('.pc-ca'), function (td) {
      td.onclick = function () {
        var id = td.getAttribute('data-id'), f = td.getAttribute('data-f'), p = R.jugadores.filter(function (z) { return z.id === id; })[0], mo = modal();
        mo.innerHTML = '<div class="pc-mb"><h3>📋 Asistencia · ' + esc(p.nombre || p.apodo) + '</h3><p class="pc-sub">' + esc(f) + ' · ' + esc(m.t) + '</p><select id="pc-ae" class="pc-sel" style="width:100%"><option value="">🤖 Automática (la que calcula el sistema)</option><option>Asistió</option><option>Excusa</option><option>Falla</option><option>Parcial</option></select><div class="pc-fila" style="margin-top:12px"><button class="b" id="pc-ac">Cancelar</button><button class="b p" id="pc-ag">Guardar</button></div></div>';
        mo.style.display = 'grid'; g('pc-ac').onclick = function () { mo.style.display = 'none'; };
        g('pc-ag').onclick = function () { var b = g('pc-ag'); b.disabled = true; api('docAsistenciaManual', { id: id, fecha: f, mat: mat, estado: g('pc-ae').value }).then(function (j) { msg('✅ ' + j.mensaje); mo.style.display = 'none'; return cargar(true).then(function () { pAsistencia(); }); }).catch(function (e) { msg('❌ ' + e.message); b.disabled = false; }); };
      };
    });
  }

  /* ---------- CUADERNOS (teoría y taller en PDF) ---------- */
  var CQ = null;
  function urlAbs(r) { return new URL('../' + r, location.href).href; }
  function pCuadernos() {
    var c = g('t-cua');
    function pintar() {
      var h = '<div class="pc-aviso">📚 Cuadernos listos para enviar por WhatsApp: <b>teoría</b> y <b>taller</b> de cada período, o una <b>semana</b> suelta. No necesitas entrar a ninguna clase. Toca <b>⬇</b> para descargar el PDF, <b>📤</b> para compartirlo directo (celular) o <b>📲</b> para mandar el enlace por WhatsApp.</div>';
      CQ.cuadernos.forEach(function (q) {
        h += '<div class="pc-cq" style="--cq:' + q.color + '"><div class="pc-cqh"><span>' + q.icono + '</span><b>' + esc(q.titulo) + '</b><em>Período ' + q.periodo + '</em><small>' + q.semanas.length + ' semanas</small></div>';
        [['teoria', '📖 Cuaderno de Teoría'], ['taller', '✏️ Cuaderno de Taller']].forEach(function (t) {
          h += '<div class="pc-cqr"><b>' + t[1] + '</b><small class="gris">período completo · ' + q[t[0] + '_kb'] + ' KB</small>' + botones(q[t[0]], t[1] + ' · ' + q.titulo + ' · Período ' + q.periodo) + '</div>';
        });
        h += '<details><summary>📅 Ver las semanas (teoría + taller de cada una)</summary>';
        q.semanas.forEach(function (s) { h += '<div class="pc-cqr pc-cqs"><b>Semana ' + s.n + '</b><span>' + esc(s.tema) + '</span><small class="gris">' + s.kb + ' KB</small>' + botones(s.pdf, 'Semana ' + s.n + ' · ' + s.tema + ' · ' + q.titulo + ' · Período ' + q.periodo) + '</div>'; });
        h += '</details></div>';
      });
      c.innerHTML = h;
      [].forEach.call(c.querySelectorAll('[data-sh]'), function (b) { b.onclick = function () { compartir(b.getAttribute('data-sh'), b.getAttribute('data-t')); }; });
    }
    function botones(ruta, titulo) {
      var u = urlAbs(ruta), wa = 'https://wa.me/?text=' + encodeURIComponent('📚 ' + titulo + '\n' + u);
      return '<span class="pc-bt"><a class="b p mini" href="' + esc(u) + '" download target="_blank" rel="noopener" title="Descargar">⬇ PDF</a>' + (navigator.share ? '<button class="b mini" data-sh="' + esc(u) + '" data-t="' + esc(titulo) + '" title="Compartir el archivo">📤</button>' : '') + '<a class="b mini" href="' + wa + '" target="_blank" rel="noopener" title="Enviar el enlace por WhatsApp">📲</a></span>';
    }
    function compartir(u, t) {
      fetch(u).then(function (r) { return r.blob(); }).then(function (b) {
        var f = new File([b], t.replace(/[^\wáéíóúñÁÉÍÓÚÑ ._-]/g, '').trim().replace(/\s+/g, '_') + '.pdf', { type: 'application/pdf' });
        if (navigator.canShare && navigator.canShare({ files: [f] })) return navigator.share({ files: [f], title: t, text: t });
        return navigator.share({ title: t, text: t, url: u });
      }).catch(function (e) { if (e && e.name !== 'AbortError') msg('No se pudo compartir; usa ⬇ PDF o 📲.'); });
    }
    if (CQ) { pintar(); return; }
    c.innerHTML = '<div class="vacio">Cargando los cuadernos…</div>';
    fetch('../cuadernos/indice.json', { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) { CQ = j; pintar(); })
      .catch(function () { c.innerHTML = '<div class="pc-aviso">No encontré los cuadernos. Ejecuta <b>python3 herramientas/generar_cuadernos_pdf.py</b> y sube la carpeta <b>cuadernos/</b> al repositorio.</div>'; });
  }

  /* ---------- enlace con el panel principal ---------- */
  function mostrar(t) {
    tabAct = t; var b = document.querySelector('.barra'); if (b) b.classList.toggle('hid', !!MIS[t]);
    if (!MIS[t]) return;
    var c = g('t-' + t); if (!R) c.innerHTML = '<div class="vacio">Cargando…</div>';
    cargar(false).then(function () {
      if (tabAct !== t) return;
      ({ pla: pPlanilla, cla: pClase, men: pMensajes, per: pPeriodos, asi: pAsistencia, cua: pCuadernos })[t]();
    }).catch(function (e) {
      var m = String((e && e.message) || '');
      c.innerHTML = /desconocida/i.test(m)
        ? '<div class="pc-aviso">🛠️ <b>Falta actualizar el servidor de Google.</b><br>En Apps Script reemplaza <b>Code.gs</b> y agrega <b>Planilla.gs</b> (carpeta <i>servidor/</i> del repositorio) y luego usa <b>Implementar → Administrar implementaciones → editar → Nueva versión</b>. Después toca ↻ Actualizar.</div>'
        : '<div class="vacio">No pude cargar los datos (' + esc(m) + '). Toca ↻ Actualizar.</div>';
    });
  }
  window.PC = {
    mostrar: mostrar,
    entrar: function () { R = null; tCarga = 0; try { localStorage.setItem('aula_vista_docente', String(Date.now() + 6 * 3600000)); } catch (e) {} },
    salir: function () { R = null; try { localStorage.removeItem('aula_vista_docente'); } catch (e) {} },
    recargar: function () { return cargar(true).then(function () { if (MIS[tabAct]) mostrar(tabAct); }); }
  };
  /* ---------- EN VIVO: qué está haciendo cada estudiante ahora (usa los datos que ya trae el panel) ---------- */
  var sigVivo = '';
  function pintarVivo() {
    var box = g('vivo'); if (!box) return;
    var Dd = window.D; if (!Dd || !Dd.jugadores) return;
    var en = Dd.jugadores.filter(function (j) { return j.enLinea || (j.vivo && Dd.ahora && Dd.ahora - j.vivo.t < 300000); });
    /* ¿a quién le falta guardar? (sale del «latido» que cada clase manda al servidor cada ~40 s) */
    var ahoraS = Dd.ahora || Date.now(), prob = [];
    Dd.jugadores.forEach(function (x) {
      var p = x.pd; if (!p || !p.c || p.s) return;               // sin latido, o salió bien de la clase
      var edad = ahoraS - p.t, m = null;
      if (edad > 150000 && edad < 7200000) m = 'Sin señal: dejó de reportar sin avisar que salió (¿se quedó sin internet?)';
      else if (p.n > 0 && edad <= 150000) m = p.n + ' cambio' + (p.n === 1 ? '' : 's') + ' sin enviar (falló el último guardado)';
      if (m) prob.push({ j: x, m: m });
    });
    var sg = JSON.stringify([en.map(function (j) { return [j.id, j.enLinea, j.vivo && [j.vivo.c, j.vivo.a, j.vivo.n, j.vivo.t, j.vivo.sl]]; }), prob.map(function (q) { return [q.j.id, q.m]; })]);
    if (sg === sigVivo) return; sigVivo = sg;
    if (!en.length && !prob.length) { box.style.display = 'none'; return; }
    box.style.display = '';
    var h = '';
    if (prob.length) {
      h += '<h2 class="pc-vh pc-vp">⚠️ Revisar guardado <span class="pc-ch f">' + prob.length + '</span><small>su avance podría no haber llegado al servidor</small></h2><div class="pc-prob">';
      prob.forEach(function (q) { h += '<div><b>' + esc(q.j.nombre || q.j.apodo) + '</b> <span class="gris">· ' + esc(q.j.grupo) + '</span><span>' + esc(q.m) + '</span></div>'; });
      h += '<p class="gris">No se pierde: queda guardado en su equipo y se envía solo cuando vuelva la conexión (al abrir su clase o el índice del curso).</p></div>';
    }
    if (en.length) h += '<h2 class="pc-vh">🟢 En vivo ahora <span class="pc-ch e">' + en.length + '</span><small>lo que hacen tus estudiantes en este momento</small></h2><div class="pc-vivo">';
    en.sort(function (a, b) { return (b.vivo ? b.vivo.t : 0) - (a.vivo ? a.vivo.t : 0); }).forEach(function (j) {
      var v = j.vivo;
      h += '<div class="pc-vc"><b>' + esc(j.nombre || j.apodo) + '</b> <span class="gris">· ' + esc(j.grupo) + '</span>';
      if (v) {
        h += '<div class="pc-vm">' + esc(v.m || 'Clase') + (v.s ? ' · Semana ' + v.s : '') + '</div>' + (v.tt ? '<div class="pc-vs">📍 Diapositiva ' + ((v.sl || 0) + 1) + ' de ' + v.tt + '</div>' : '') +
          '<div class="pc-vb"><span class="pc-bar" style="width:100%"><i style="width:' + (v.a || 0) + '%"></i></span><b>' + (v.a || 0) + '%</b></div>' +
          '<div class="pc-vn"><span class="n ' + nc(v.n) + '">⭐ ' + fmt(v.n) + '</span>' + (v.p ? ' <span class="gris">' + v.ac + '/' + v.p + ' aciertos</span>' : '') + '</div>';
      } else h += '<div class="pc-vm gris">En la plataforma (sin clase abierta)</div>';
      h += '</div>';
    });
    box.innerHTML = en.length ? h + '</div>' : h;
  }
  setInterval(function () { try { pintarVivo(); } catch (e) {} }, 2000);
  var ref = g('ref'); if (ref) ref.addEventListener('click', function () { if (MIS[tabAct]) PC.recargar(); });
  try { if (sessionStorage.getItem('aula_doc_token')) PC.entrar(); } catch (e) {}
})();
