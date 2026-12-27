/*****************************************************************************
 *  PLANILLAS POR GRUPO · BUZÓN DEL ESTUDIANTE · CONTROL DOCENTE   (módulo v3)
 *  Va en el MISMO proyecto de Apps Script que Code.gs (archivo nuevo: Planilla.gs).
 *
 *  Qué agrega:
 *   - Una hoja por grupo ("Grupo 401", "Grupo 402"…) lista para imprimir: estudiantes, nota de cada
 *     semana, promedio, % de avance, veces que trabajó la clase, XP, racha y conteo de anotaciones.
 *   - Anotaciones en la misma fila del estudiante: eliges el Tipo, escribes el mensaje y se envía solo
 *     al buzón de su perfil (fallas, disciplina, sin tarea, no trabaja, felicitación, aviso, nota privada).
 *   - Hoja "Anotaciones": historial completo (puedes ocultar o borrar mensajes).
 *   - Hoja "Panel docente": resumen por grupo y lista de estudiantes en alerta.
 *   - Agregar o eliminar estudiantes desde el menú, aviso a todo un grupo, modo impresión y copia fija.
 *****************************************************************************/

/* ===========================================================================
   ▶ PARA EJECUTAR DESDE EL EDITOR DE APPS SCRIPT
   Elige PASO_1_ACTIVAR_PLANILLAS en la lista de funciones de arriba y pulsa «Ejecutar» (solo la primera vez).
   Las funciones que empiezan con guion bajo (_) son piezas internas: NO se ejecutan solas.
   =========================================================================== */
function PASO_1_ACTIVAR_PLANILLAS() {
  var msg = activarPlanillas();
  Logger.log(msg);
  try { SpreadsheetApp.getUi().alert('Aula Gamificada', msg, SpreadsheetApp.getUi().ButtonSet.OK); } catch (e) {}
}
function PASO_2_DESBLOQUEAR_DOCENTE() {
  cache().remove('dl:bloq'); cache().remove('dl:n');
  Logger.log('Acceso docente desbloqueado.');
}

var ASIS = {
  HOJA_T: 'Tiempo', HOJA_A: 'Asistencia', HOJA_S: 'Sesiones', NC_T: 7, NC_A: 12, NC_S: 10,
  MIN_EN_LINEA: 10,      // «más de 10 estudiantes del grupo en línea en esa clase» = hubo clase (en grupos de 10 o menos: la mitad)
  MIN_ASISTE: 30,        // minutos trabajando ese día en esa materia para contar como asistencia
  VENTANA_MS: 240000,    // un estudiante cuenta «en línea» si su clase latió hace menos de 4 minutos
  CIERRE_MIN: 45,        // la sesión se da por terminada cuando nadie del grupo está en línea hace 45 minutos
  DIAS_REVISION: 7       // se recalcula hasta 7 días atrás (el tiempo trabajado sin internet llega después)
};
var PL = {
  HOJA_ANOT: 'Anotaciones', HOJA_PANEL: 'Panel docente', PRE: 'Grupo ',
  FILA_CAB: 5, FILA1: 6, SEMANAS: 9, MAX_SEMANAS: 14, MAX_MSG: 400, MAX_DIAS_CLAVES: 300,
  T_TIPO: '✍️ Tipo', T_MENSAJE: '✍️ Mensaje al estudiante', T_ULTIMO: 'Último mensaje enviado',
  INSTITUCION: 'COLEGIO INTEGRADO SIMÓN BOLÍVAR · SEDE SAN MARTÍN · CÚCUTA', DOCENTE: 'Profe Luis',
  NAVY: '#0b1440', AZUL: '#1d4fd8', NARANJA: '#f59e0b', CREMA: '#fff7e0'
};
// c = nombre de la columna contador en la planilla ('' = no cuenta) · v = visible para el estudiante
var TIPOS = [
  { k: 'Aviso',        i: '📢', c: '',           v: true },
  { k: 'Falla',        i: '📅', c: 'Fallas',     v: true },
  { k: 'Disciplina',   i: '🚫', c: 'Reportes',   v: true },
  { k: 'Sin tarea',    i: '📚', c: 'Sin tarea',  v: true },
  { k: 'No trabaja',   i: '😴', c: 'No trabaja', v: true },
  { k: 'Felicitación', i: '🌟', c: '⭐',         v: true },
  { k: 'Nota privada', i: '🔒', c: '',           v: false }
];
var CONTADORES = ['Fallas', 'Reportes', 'Sin tarea', 'No trabaja', '⭐'];
var A = { FECHA: 0, GRUPO: 1, LISTA: 2, NOMBRE: 3, TIPO: 4, MENSAJE: 5, ESTADO: 6, ID: 7, IDN: 8 };
var NC_A = 9;

/* ============================== AUXILIARES ============================== */
function _tipoLabel(t) { return t.i + ' ' + t.k; }
function _tipoDe(txt) {
  var s = sinTildes(String(txt || ''));
  for (var i = 0; i < TIPOS.length; i++) if (s && s.indexOf(sinTildes(TIPOS[i].k)) >= 0) return TIPOS[i];
  return TIPOS[0];
}
function _tipoExacto(txt) {   // devuelve el tipo solo si el texto realmente lo nombra (sin valor por defecto)
  var s = sinTildes(String(txt || '')); if (!s) return null;
  for (var i = 0; i < TIPOS.length; i++) if (s.indexOf(sinTildes(TIPOS[i].k)) >= 0) return TIPOS[i];
  return null;
}
function _txtF(v) {   // celda → texto (las fechas que Sheets convierta se devuelven como yyyy-MM-dd HH:mm)
  if (v instanceof Date) return Utilities.formatDate(v, CFG.ZONA, 'yyyy-MM-dd HH:mm');
  return String(v == null ? '' : v);
}
function _limpiarMsg(t) {
  t = String(t == null ? '' : t).replace(/\s+/g, ' ').replace(/^[=+\-@]+\s*/, '').trim();
  return t.slice(0, PL.MAX_MSG);
}
function _esPlanilla(nombre) { return new RegExp('^' + PL.PRE + '\\d{3}$').test(String(nombre)); }
function _nomPlanilla(g) { return PL.PRE + g; }
function _fechaCorta(s) { s = _txtF(s); return s.length >= 10 ? s.slice(8, 10) + '/' + s.slice(5, 7) : s; }
function _periodoPlanilla() { var p = Number(props().getProperty('PERIODO_PLANILLA')); return p >= 1 && p <= 4 ? p : 4; }
function _colPorTitulo(sh, titulo) {
  var n = sh.getLastColumn(); if (n < 1) return 0;
  var cab = sh.getRange(PL.FILA_CAB, 1, 1, n).getValues()[0];
  for (var i = 0; i < cab.length; i++) if (String(cab[i]) === titulo) return i + 1;
  return 0;
}
function _numeroColumna(c) { var s = ''; while (c > 0) { var m = (c - 1) % 26; s = String.fromCharCode(65 + m) + s; c = Math.floor((c - 1) / 26); } return s; }

/* ======================= CONTEO DE DÍAS DE TRABAJO ======================= */
// Cuenta en cuántos días DISTINTOS trabajó el estudiante cada clase (se llama desde _upsertNota de Code.gs)
function _contarDia(j, clave) {
  var d = j.prog.dias = j.prog.dias || {}, hoy = hoyStr(), r = d[clave];
  if (!r) { if (Object.keys(d).length >= PL.MAX_DIAS_CLAVES) return; d[clave] = [1, hoy]; j._dirty = true; }
  else if (r[1] !== hoy) { r[0] = Number(r[0]) + 1; r[1] = hoy; j._dirty = true; }
}

/* =============================== ANOTACIONES ============================= */
function _leerAnot() {
  var h = libro().getSheetByName(PL.HOJA_ANOT);
  if (!h || h.getLastRow() < 2) return [];
  return h.getRange(2, 1, h.getLastRow() - 1, NC_A).getValues();
}
// Guarda una anotación para el estudiante j. Debe llamarse dentro de conLock.
function _registrarAnotacion(j, tipoTxt, mensaje, grupoYaGuardado) {
  var t = _tipoDe(tipoTxt), msg = _limpiarMsg(mensaje);
  if (!msg) throw new ErrorApi('Escribe el mensaje.', 'dato');
  var h = libro().getSheetByName(PL.HOJA_ANOT);
  if (!h) throw new ErrorApi('Falta la hoja "' + PL.HOJA_ANOT + '". Usa el menú → Planillas y buzón → Activar.', 'config');
  h.appendRow([horaStr(), String(j.p[P.GRUPO]), Number(j.p[P.LISTA]) || '', String(j.p[P.NOMBRE] || j.p[P.APODO] || ''),
    _tipoLabel(t), msg, t.v ? 'Nuevo' : 'Privada', String(j.p[P.ID]), 'n' + aleatorio(8)]);
  if (t.v) { j.prog.buzon = (Number(j.prog.buzon) || 0) + 1; guardarJugador(j); }
  return t;
}
function _contadoresDe(anot) {   // id → { Fallas: n, … }
  var m = {};
  anot.forEach(function (f) {
    if (String(f[A.ESTADO]) === 'Oculta') return;
    var t = _tipoDe(f[A.TIPO]); if (!t.c) return;
    var id = String(f[A.ID]); m[id] = m[id] || {}; m[id][t.c] = (m[id][t.c] || 0) + 1;
  });
  return m;
}
function _ultimoMensaje(anot, id) {
  for (var i = anot.length - 1; i >= 0; i--) {
    if (String(anot[i][A.ID]) !== id || String(anot[i][A.ESTADO]) === 'Oculta') continue;
    var m = String(anot[i][A.MENSAJE]);
    return _fechaCorta(anot[i][A.FECHA]) + ' · ' + String(anot[i][A.TIPO]) + ' · ' + (m.length > 70 ? m.slice(0, 67) + '…' : m);
  }
  return '';
}

/* ---- Lado del estudiante (buzón en su perfil) ---- */
function accionBuzon(req) {
  var j = autenticar(req.token), id = String(j.p[P.ID]), filas = _leerAnot(), out = [], nuevos = 0;
  for (var i = filas.length - 1; i >= 0 && out.length < 60; i--) {
    var f = filas[i]; if (String(f[A.ID]) !== id) continue;
    var e = String(f[A.ESTADO]); if (e !== 'Nuevo' && e !== 'Leído') continue;
    var t = _tipoDe(f[A.TIPO]); if (!t.v) continue;
    out.push({ id: String(f[A.IDN]), fecha: _txtF(f[A.FECHA]), tipo: t.k, icono: t.i, mensaje: String(f[A.MENSAJE]), leido: e === 'Leído' });
    if (e === 'Nuevo') nuevos++;
  }
  return { ok: true, nuevos: nuevos, mensajes: out };
}
function accionBuzonLeido(req) {
  return conLock(function () {
    var j = autenticar(req.token), id = String(j.p[P.ID]), h = libro().getSheetByName(PL.HOJA_ANOT), n = h ? h.getLastRow() : 0, cambios = 0;
    if (n >= 2) {
      var rg = h.getRange(2, 1, n - 1, NC_A).getValues(), est = [];
      rg.forEach(function (f) {
        if (String(f[A.ID]) === id && String(f[A.ESTADO]) === 'Nuevo') { f[A.ESTADO] = 'Leído'; cambios++; }
        est.push([f[A.ESTADO]]);
      });
      if (cambios) h.getRange(2, A.ESTADO + 1, est.length, 1).setValues(est);
    }
    j.prog.buzon = 0; guardarJugador(j);
    return { ok: true, marcados: cambios, perfil: perfilPropio(j) };
  });
}
// Desde el panel docente web (docente/index.html)
function accionDocAnotar(req) {
  _leerTokenDoc(req.token);
  return conLock(function () {
    var j = cargarJugador(String(req.id || '')); if (!j) throw new ErrorApi('No existe ese estudiante.', 'no_existe');
    _registrarAnotacion(j, req.tipo, req.mensaje);
    return { ok: true, mensaje: 'Mensaje enviado a ' + (j.p[P.APODO] || j.p[P.NOMBRE]) + '.' };
  });
}

/* ================= TRIGGER: escribir en la planilla = enviar mensaje ================= */
// Instalable (se crea con el menú «Activar planillas y buzón»). Funciona al editar la columna «✍️ Mensaje».
function alEditar(e) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  try {
    if (!e || !e.range) return;
    var sh = e.range.getSheet(); if (!_esPlanilla(sh.getName())) return;
    var cM = _colPorTitulo(sh, PL.T_MENSAJE), cT = _colPorTitulo(sh, PL.T_TIPO), cU = _colPorTitulo(sh, PL.T_ULTIMO);
    if (!cM || !cT) return;
    var r = e.range;
    if (r.getColumn() > cM || r.getLastColumn() < cM || r.getLastRow() < PL.FILA1) return;
    var f1 = Math.max(r.getRow(), PL.FILA1), n = r.getLastRow() - f1 + 1;
    var ids = sh.getRange(f1, 1, n, 1).getValues(), msgs = sh.getRange(f1, cM, n, 1).getValues(), tipos = sh.getRange(f1, cT, n, 1).getValues();
    var pendientes = [];
    for (var i = 0; i < n; i++) if (String(ids[i][0]) && String(msgs[i][0]).trim()) pendientes.push(i);
    if (!pendientes.length) return;
    var hechos = [];
    conLock(function () {
      pendientes.forEach(function (i) {
        var fila = f1 + i, msg = String(msgs[i][0]), tipoTxt = String(tipos[i][0] || '');
        try {
          var j = cargarJugador(String(ids[i][0]));
          if (!j) throw new ErrorApi('No encontré a ese estudiante.', 'no_existe');
          if (!tipoTxt.trim()) {   // atajo: «falla: no asistió»  /  «disciplina: usó el celular»
            var m = /^\s*([^:]{3,20}):\s*([\s\S]+)$/.exec(msg), tp = m && _tipoExacto(m[1]);
            if (tp) { tipoTxt = tp.k; msg = m[2]; }
          }
          var t = _registrarAnotacion(j, tipoTxt, msg);
          hechos.push({ fila: fila, id: String(ids[i][0]), nombre: String(j.p[P.NOMBRE] || j.p[P.APODO]), t: t });
        } catch (err) {
          sh.getRange(fila, cU || cM).setValue('❌ ' + (err && err.esApi ? err.message : 'No se pudo enviar'));
        }
      });
    });
    if (!hechos.length) return;
    var anot = _leerAnot(), cont = _contadoresDe(anot);
    var cCont = {}; CONTADORES.forEach(function (c) { cCont[c] = _colPorTitulo(sh, c); });
    hechos.forEach(function (x) {
      sh.getRange(x.fila, cT).clearContent(); sh.getRange(x.fila, cM).clearContent();
      if (cU) sh.getRange(x.fila, cU).setValue(_ultimoMensaje(anot, x.id));
      CONTADORES.forEach(function (c) { if (cCont[c]) sh.getRange(x.fila, cCont[c]).setValue((cont[x.id] && cont[x.id][c]) || 0); });
    });
    ss.toast(hechos.length === 1 ? '✅ Enviado a ' + hechos[0].nombre + ' (' + _tipoLabel(hechos[0].t) + ')' : '✅ ' + hechos.length + ' mensajes enviados al buzón', 'Buzón', 5);
  } catch (err2) {
    try { ss.toast(err2 && err2.esApi ? err2.message : 'No se pudo enviar el mensaje: ' + err2, 'Buzón', 8); } catch (x) {}
  }
}

/* ============================ ACTIVAR (una vez) ============================ */
function activarPlanillas() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  props().setProperty('SS_ID', ss.getId()); _ss = null;
  var h = ss.getSheetByName(PL.HOJA_ANOT);
  if (!h) h = ss.insertSheet(PL.HOJA_ANOT);
  if (h.getLastRow() < 1) h.getRange(1, 1, 1, NC_A).setValues([['Fecha', 'Grupo', 'N°', 'Estudiante', 'Tipo', 'Mensaje', 'Estado', 'ID', 'ID nota']]);
  var cab = h.getRange(1, 1, 1, NC_A); cab.setFontWeight('bold'); cab.setBackground(PL.AZUL); cab.setFontColor('#ffffff'); h.setFrozenRows(1);
  if (h.getMaxRows() < 3000) h.insertRowsAfter(h.getMaxRows(), 3000 - h.getMaxRows());
  h.getRange(2, 1, h.getMaxRows() - 1, NC_A).setNumberFormat('@');
  h.getRange(2, 7, h.getMaxRows() - 1, 1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['Nuevo', 'Leído', 'Oculta', 'Privada'], true).build());
  h.setColumnWidth(1, 120); h.setColumnWidth(4, 240); h.setColumnWidth(5, 150); h.setColumnWidth(6, 480);
  h.hideColumns(8, 2);
  h.getRange(1, 11).setValue('CÓMO USARLA: aquí queda el historial de mensajes. Para RETIRAR un mensaje del buzón del estudiante cambia su Estado a "Oculta". Estados: Nuevo (aún no lo lee) · Leído · Privada (solo tú) · Oculta (retirada).').setWrap(true);
  h.setColumnWidth(11, 520);
  var instalado = ScriptApp.getProjectTriggers().some(function (t) { return t.getHandlerFunction() === 'alEditar'; });
  if (!instalado) ScriptApp.newTrigger('alEditar').forSpreadsheet(ss).onEdit().create();
  _prepararHojasAsistencia(ss);
  var extra = '';
  try { _instalarTriggers(); } catch (eT) { extra += '• No pude crear las tareas automáticas (' + eT + ').\n'; }
  try { respaldoDiario(); } catch (eR) { extra += '• La copia de seguridad en Drive necesita permiso: vuelve a ejecutar y acepta el acceso a Drive.\n'; }
  actualizarPlanillas();
  actualizarPanel();
  return 'Listo ✅\n\n• Se crearon las hojas "Grupo …" (una por grupo), "' + PL.HOJA_ANOT + '" y "' + PL.HOJA_PANEL + '".\n' +
    '• Para escribirle a un estudiante: en su fila elige el Tipo y escribe el mensaje en "' + PL.T_MENSAJE + '". Se envía solo.\n' +
    '• Asistencia automática y horas en línea activadas (revisa cada 10 minutos). Copia de seguridad diaria en Drive.\n' + extra +
    (instalado ? '' : '• La primera vez Google te pidió permisos: es normal.\n');
}
function menuActivarPlanillas() { _seguro(activarPlanillas); }

/* ============================ DATOS PARA LAS HOJAS ============================ */
function _datosBase() {
  var per = leerTabla(hoja(CFG.HOJA_PERFILES), NC_P), notas = leerTabla(hoja(CFG.HOJA_NOTAS), NC_N), seg = leerTabla(hoja(CFG.HOJA_SEG), NC_S), prog = {};
  seg.forEach(function (s) { var id = String(s[S.ID]); if (!id) return; try { prog[id] = JSON.parse(s[S.PROG] || '{}'); } catch (e) { prog[id] = {}; } });
  var agr = {}, dias = {}, diasSem = {}, maxSem = {};
  function claveInfo(cl) {
    var m = /_(mat|tec)(\d)_/.exec(cl); if (!m) return null;
    return { mat: m[1] + m[2], per: _periodoDe(cl), sem: (/semana(\d+)/.exec(cl) || [])[1] };
  }
  notas.forEach(function (f) {
    var id = String(f[N.ID]), cl = String(f[N.CLAVE] || ''); if (!id) return;
    var ci = claveInfo(cl); if (!ci || !ci.per) return;
    var sem = Number(f[N.SEMANA]) || Number(ci.sem) || 0; if (!sem) return;
    var docente = f[N.DOCENTE], k = id + '|' + ci.mat + '|' + ci.per + '|' + sem;
    var nota = (docente !== '' && docente != null && isFinite(Number(docente))) ? Number(docente) : (Number(f[N.NOTA]) || 0), av = Number(f[N.AVANCE]) || 0;   // = columna «Nota final» (la nota del docente manda)
    var a = agr[k] = agr[k] || { nota: 0, avance: 0 };
    a.nota = Math.max(a.nota, nota); a.avance = Math.max(a.avance, av);
    var mk = ci.mat + '|' + ci.per; maxSem[mk] = Math.max(maxSem[mk] || 0, sem);
  });
  Object.keys(prog).forEach(function (id) {
    var d = prog[id].dias || {};
    Object.keys(d).forEach(function (cl) {
      var ci = claveInfo(cl); if (!ci || !ci.per) return;
      var n = Number(d[cl][0]) || 0, k = id + '|' + ci.mat + '|' + ci.per; dias[k] = (dias[k] || 0) + n;
      if (ci.sem) { var ks = k + '|' + Number(ci.sem); diasSem[ks] = (diasSem[ks] || 0) + n; }
    });
  });
  /* tiempo de trabajo (hoja Tiempo) y asistencia (hoja Asistencia) */
  var tm = {}, tmd = {}, asis = {}, asRows = [], sesRows = [], hT = libro().getSheetByName(ASIS.HOJA_T), hA2 = libro().getSheetByName(ASIS.HOJA_A), hS2 = libro().getSheetByName(ASIS.HOJA_S);
  if (hT && hT.getLastRow() >= 2) hT.getRange(2, 1, hT.getLastRow() - 1, 7).getValues().forEach(function (f) {
    var m = /_(mat|tec)(\d)_/.exec(String(f[2])); if (!m) return;
    var seg = Number(f[5]) || 0, id = String(f[1]), mat = m[1] + m[2], k1 = id + '|' + mat + '|' + _periodoDe(f[2]), k2 = id + '|' + mat + '|' + _txtF(f[3]).slice(0, 10);
    tm[k1] = (tm[k1] || 0) + seg; tmd[k2] = (tmd[k2] || 0) + seg;
  });
  if (hA2 && hA2.getLastRow() >= 2) hA2.getRange(2, 1, hA2.getLastRow() - 1, ASIS.NC_A).getValues().forEach(function (f) {
    var id = String(f[11]); if (!id) return;
    var man = String(f[9] || '').trim(), est = man || String(f[7]), pr = Number(f[6]) || 0, k = id + '|' + pr;
    asRows.push({ id: id, fecha: _txtF(f[1]).slice(0, 10), grupo: String(f[2]), mat: String(f[5]), per: pr, estado: est, min: Number(f[8]) || 0, manual: !!man });
    var a = asis[k] = asis[k] || { a: 0, f: 0, p: 0, e: 0 };
    if (/^Asisti/.test(est)) a.a++; else if (/^Falla/.test(est)) a.f++; else if (/^Parcial/.test(est)) a.p++; else if (/^Excus/.test(est)) a.e++;
  });
  if (hS2 && hS2.getLastRow() >= 2) hS2.getRange(2, 1, hS2.getLastRow() - 1, ASIS.NC_S).getValues().forEach(function (f) {
    sesRows.push([_txtF(f[1]).slice(0, 10), String(f[2]), String(f[3]), Number(f[4]) || 0, _txtF(f[5]).slice(11, 16), _txtF(f[6]).slice(11, 16), Number(f[7]) || 0]);
  });
  return { per: per, prog: prog, agr: agr, dias: dias, diasSem: diasSem, maxSem: maxSem, anot: _leerAnot(), tm: tm, tmd: tmd, asis: asis, asRows: asRows, sesRows: sesRows };
}
function _materiasDe(grado) {
  return [{ k: 'mat' + grado, t: '🔢 Aritmética ' + grado + '°', c: '#1d4fd8' }, { k: 'tec' + grado, t: '💻 Tecnología ' + grado + '°', c: '#7c3aed' }];
}
function _prom(a) { var v = a.filter(function (x) { return x > 0; }); return v.length ? Math.round(v.reduce(function (s, x) { return s + x; }, 0) / v.length * 10) / 10 : ''; }

/* ============================= PLANILLA POR GRUPO ============================ */
function actualizarPlanillas(soloGrupo) {
  var ss = libro(), D = _datosBase(), periodo = _periodoPlanilla(), cont = _contadoresDe(D.anot), n = 0;
  CFG.GRUPOS.forEach(function (g) { if (soloGrupo && soloGrupo !== g) return; _planilla(ss, g, periodo, D, cont); n++; });
  return n;
}
function _planilla(ss, g, periodo, D, cont) {
  var grado = Number(g.charAt(0)), mats = _materiasDe(grado), nombre = _nomPlanilla(g);
  var sh = ss.getSheetByName(nombre) || ss.insertSheet(nombre);
  var alumnos = D.per.filter(function (f) { return f[P.ID] && String(f[P.GRUPO]) === g; })
    .sort(function (a, b) { return (Number(a[P.LISTA]) || 999) - (Number(b[P.LISTA]) || 999) || String(a[P.NOMBRE]).localeCompare(String(b[P.NOMBRE]), 'es'); });

  // Columnas
  var cols = [], bandas = [];
  function col(t, w, fmt, tipo) { cols.push({ t: t, w: w, fmt: fmt || '@', tipo: tipo || '' }); return cols.length; }
  col('ID', 60); col('N°', 38, '0'); col('Estudiante', 250); col('Apodo', 105); col('Estado', 82);
  mats.forEach(function (m) {
    var W = Math.min(PL.MAX_SEMANAS, Math.max(PL.SEMANAS, D.maxSem[m.k + '|' + periodo] || 0)), ini = cols.length + 1;
    for (var s = 1; s <= W; s++) col('S' + s, 40, '0.0', 'nota');
    col('Prom.', 52, '0.0', 'prom'); col('Avance', 60, '0"%"', 'avance'); col('Veces', 48, '0', 'veces');
    bandas.push({ de: ini, a: cols.length, t: m.t, c: m.c, W: W, m: m });
  });
  var iGlob = cols.length + 1;
  col('Nivel', 46, '0'); col('XP', 52, '0'); col('Racha', 48, '0'); col('Último ingreso', 100);
  var iAs = cols.length + 1;
  col('Asistió', 52, '0'); col('Faltas', 50, '0', 'veces'); col('Horas', 52, '0.0', 'veces');
  var iCont = cols.length + 1;
  CONTADORES.forEach(function (c) { col(c, 56, '0', 'cont'); });
  var cUlt = col(PL.T_ULTIMO, 270), cTipo = col(PL.T_TIPO, 140), cMsg = col(PL.T_MENSAJE, 340);
  var nc = cols.length, nf = alumnos.length, filaFin = PL.FILA1 + nf - 1;

  // Datos
  var filas = alumnos.map(function (f) {
    var id = String(f[P.ID]), r = [id, Number(f[P.LISTA]) || '', String(f[P.NOMBRE] || ''), String(f[P.APODO] || ''), f[P.ESTADO] === 'Pendiente' ? 'Sin activar' : String(f[P.ESTADO])];
    bandas.forEach(function (b) {
      var notas = [], suma = 0;
      for (var s = 1; s <= b.W; s++) {
        var a = D.agr[id + '|' + b.m.k + '|' + periodo + '|' + s];
        r.push(a ? Math.round(a.nota * 10) / 10 : ''); if (a) { notas.push(a.nota); suma += a.avance; }
      }
      r.push(_prom(notas)); r.push(Math.round(suma / b.W)); r.push(D.dias[id + '|' + b.m.k + '|' + periodo] || 0);
    });
    r.push(Number(f[P.NIVEL]) || 1, Number(f[P.XP]) || 0, Number(f[P.RACHA]) || 0, _txtF(f[P.ULT]).slice(0, 16));
    var as1 = D.asis[id + '|' + periodo] || { a: 0, f: 0 }, seg1 = 0; mats.forEach(function (mm) { seg1 += D.tm[id + '|' + mm.k + '|' + periodo] || 0; });
    r.push(as1.a, as1.f, Math.round(seg1 / 360) / 10);
    CONTADORES.forEach(function (c) { r.push((cont[id] && cont[id][c]) || 0); });
    r.push(_ultimoMensaje(D.anot, id), '', '');
    return r;
  });

  // Limpiar la hoja y asegurar tamaño
  sh.getRange(1, 1, sh.getMaxRows(), sh.getMaxColumns()).breakApart().clearDataValidations();
  sh.clear(); sh.clearConditionalFormatRules(); sh.showColumns(1, sh.getMaxColumns());
  if (sh.getMaxColumns() < nc) sh.insertColumnsAfter(sh.getMaxColumns(), nc - sh.getMaxColumns());
  var filasNecesarias = filaFin + 8; if (sh.getMaxRows() < filasNecesarias) sh.insertRowsAfter(sh.getMaxRows(), filasNecesarias - sh.getMaxRows());
  sh.setHiddenGridlines(true);

  // Encabezados
  // Títulos SIN combinar celdas (si se combinan a lo ancho, Google no deja congelar las columnas del nombre).
  // El texto va en la columna C y se extiende solo hacia la derecha.
  sh.getRange(1, 1, 1, nc).setBackground(PL.NAVY).setFontColor('#ffffff').setFontWeight('bold').setFontSize(13);
  sh.getRange(1, 3).setValue(PL.INSTITUCION);
  sh.getRange(2, 1, 1, nc).setBackground(PL.AZUL).setFontColor('#ffffff').setFontWeight('bold');
  sh.getRange(2, 3).setValue('PLANILLA DE NOTAS Y AVANCE · GRUPO ' + g + ' · PERÍODO ' + periodo + ' · Docente: ' + PL.DOCENTE + ' · Corte: ' + horaStr());
  sh.getRange(3, 1, 1, nc).setFontStyle('italic').setFontSize(9).setFontColor('#475569');
  sh.getRange(3, 3).setValue('Notas de 0.0 a 5.0 · S = semana · Prom. = promedio de las semanas con nota · Avance = % del período completado · Veces = días distintos en que trabajó la clase · Columnas ✍️ (derecha): elige el Tipo y escribe el mensaje para el estudiante.');
  sh.getRange(1, 1, 3, nc).setHorizontalAlignment('left').setWrap(false);
  var cab = cols.map(function (c) { return c.t; });
  sh.getRange(PL.FILA_CAB, 1, 1, nc).setValues([cab]).setBackground(PL.AZUL).setFontColor('#ffffff').setFontWeight('bold').setHorizontalAlignment('center').setVerticalAlignment('middle').setWrap(true);
  sh.setRowHeight(PL.FILA_CAB, 34);
  // Banda de materias (fila 4)
  sh.getRange(4, 1, 1, nc).setBackground('#e2e8f0');
  bandas.forEach(function (b) {
    sh.getRange(4, b.de, 1, b.a - b.de + 1).merge().setValue(b.t).setBackground(b.c).setFontColor('#ffffff').setFontWeight('bold').setHorizontalAlignment('center');
    sh.getRange(PL.FILA_CAB, b.de, 1, b.a - b.de + 1).setBackground(b.c);
  });
  sh.getRange(4, iGlob, 1, 4).merge().setValue('👤 Perfil en el aula').setBackground('#334155').setFontColor('#ffffff').setFontWeight('bold').setHorizontalAlignment('center');
  sh.getRange(PL.FILA_CAB, iGlob, 1, 4).setBackground('#334155');
  sh.getRange(4, iAs, 1, 3).merge().setValue('⏱️ Asistencia y tiempo').setBackground('#0f766e').setFontColor('#ffffff').setFontWeight('bold').setHorizontalAlignment('center');
  sh.getRange(PL.FILA_CAB, iAs, 1, 3).setBackground('#0f766e');
  sh.getRange(4, iCont, 1, CONTADORES.length).merge().setValue('📝 Anotaciones').setBackground('#b91c1c').setFontColor('#ffffff').setFontWeight('bold').setHorizontalAlignment('center');
  sh.getRange(PL.FILA_CAB, iCont, 1, CONTADORES.length).setBackground('#b91c1c');
  sh.getRange(4, cUlt, 1, 1).setValue('Buzón').setBackground('#334155').setFontColor('#ffffff').setFontWeight('bold').setHorizontalAlignment('center');
  sh.getRange(PL.FILA_CAB, cUlt).setBackground('#334155');
  sh.getRange(4, cTipo, 1, 2).merge().setValue('✍️ Escribe aquí (no se imprime)').setBackground(PL.NARANJA).setFontColor('#ffffff').setFontWeight('bold').setHorizontalAlignment('center');
  sh.getRange(PL.FILA_CAB, cTipo, 1, 2).setBackground(PL.NARANJA);

  if (nf) {
    sh.getRange(PL.FILA1, 1, nf, nc).setValues(filas);
    // Formatos por columna
    cols.forEach(function (c, i) { if (c.fmt !== '@') sh.getRange(PL.FILA1, i + 1, nf, 1).setNumberFormat(c.fmt); sh.setColumnWidth(i + 1, c.w); });
    sh.getRange(PL.FILA1, 1, nf, nc).setVerticalAlignment('middle').setBorder(true, true, true, true, true, true, '#cbd5e1', SpreadsheetApp.BorderStyle.SOLID);
    sh.getRange(PL.FILA1, 2, nf, 1).setHorizontalAlignment('center');
    sh.getRange(PL.FILA1, 5, nf, nc - 4).setHorizontalAlignment('center');
    sh.getRange(PL.FILA1, cUlt, nf, 1).setHorizontalAlignment('left').setFontSize(9).setWrap(true);
    sh.getRange(PL.FILA1, 3, nf, 2).setHorizontalAlignment('left');
    var fondo = []; for (var i = 0; i < nf; i++) { var fila = []; for (var k = 0; k < nc; k++) fila.push(i % 2 ? '#f8fafc' : '#ffffff'); fondo.push(fila); }
    sh.getRange(PL.FILA1, 1, nf, nc).setBackgrounds(fondo);
    sh.getRange(PL.FILA1, cTipo, nf, 2).setBackground(PL.CREMA);
    sh.getRange(PL.FILA1, cTipo, nf, 1).setDataValidation(SpreadsheetApp.newDataValidation()
      .requireValueInList(TIPOS.map(_tipoLabel), true).setAllowInvalid(true).build());
    sh.getRange(PL.FILA1, cMsg, nf, 1).setWrap(true);
    // Fila de promedios del grupo + firma
    var fp = filaFin + 1, resumen = [];
    for (var c2 = 0; c2 < nc; c2++) resumen.push('');
    resumen[2] = 'PROMEDIO DEL GRUPO';
    cols.forEach(function (c, i) {
      if (c.tipo === 'nota' || c.tipo === 'prom' || c.tipo === 'avance' || c.tipo === 'veces') {
        var v = filas.map(function (r) { return Number(r[i]) || 0; });
        if (c.tipo === 'avance' || c.tipo === 'veces') resumen[i] = Math.round(v.reduce(function (s, x) { return s + x; }, 0) / v.length * 10) / 10;
        else resumen[i] = _prom(v);
      }
    });
    sh.getRange(fp, 1, 1, nc).setValues([resumen]).setFontWeight('bold').setBackground('#e2e8f0').setHorizontalAlignment('center');
    sh.getRange(fp, 3).setHorizontalAlignment('left');
    cols.forEach(function (c, i) { if (c.fmt !== '@' && c.tipo !== 'cont') sh.getRange(fp, i + 1).setNumberFormat(c.fmt); });
    sh.getRange(fp + 2, 3).setValue('Firma del docente: ______________________________      Fecha: ____ / ____ / ________').setFontWeight('bold');
    // Reglas condicionales
    var reglas = [], rn = [];
    bandas.forEach(function (b) {
      var rgN = sh.getRange(PL.FILA1, b.de, nf, b.W + 1);
      reglas.push(SpreadsheetApp.newConditionalFormatRule().whenNumberBetween(0.1, 2.94).setBackground('#fecaca').setFontColor('#991b1b').setRanges([rgN]).build());
      reglas.push(SpreadsheetApp.newConditionalFormatRule().whenNumberBetween(2.95, 3.94).setBackground('#fef08a').setRanges([rgN]).build());
      reglas.push(SpreadsheetApp.newConditionalFormatRule().whenNumberGreaterThanOrEqualTo(3.95).setBackground('#bbf7d0').setFontColor('#14532d').setRanges([rgN]).build());
      reglas.push(SpreadsheetApp.newConditionalFormatRule()
        .setGradientMinpointWithValue('#ffffff', SpreadsheetApp.InterpolationType.NUMBER, '0')
        .setGradientMaxpointWithValue('#4ade80', SpreadsheetApp.InterpolationType.NUMBER, '100')
        .setRanges([sh.getRange(PL.FILA1, b.a - 1, nf, 1)]).build());
    });
    var rF = sh.getRange(PL.FILA1, iCont, nf, 2);
    reglas.push(SpreadsheetApp.newConditionalFormatRule().whenNumberGreaterThanOrEqualTo(3).setBackground('#fecaca').setFontColor('#991b1b').setBold(true).setRanges([rF]).build());
    reglas.push(SpreadsheetApp.newConditionalFormatRule().whenNumberGreaterThan(0).setBackground('#fed7aa').setRanges([rF]).build());
    reglas.push(SpreadsheetApp.newConditionalFormatRule().whenNumberGreaterThan(0).setBackground('#fed7aa').setRanges([sh.getRange(PL.FILA1, iCont + 2, nf, 2)]).build());
    reglas.push(SpreadsheetApp.newConditionalFormatRule().whenNumberGreaterThan(0).setBackground('#bbf7d0').setRanges([sh.getRange(PL.FILA1, iCont + 4, nf, 1)]).build());
    reglas.push(SpreadsheetApp.newConditionalFormatRule().whenNumberGreaterThan(0).setBackground('#fecaca').setFontColor('#991b1b').setBold(true).setRanges([sh.getRange(PL.FILA1, iAs + 1, nf, 1)]).build());
    reglas.push(SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo('Sin activar').setFontColor('#94a3b8').setRanges([sh.getRange(PL.FILA1, 5, nf, 1)]).build());
    reglas.push(SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo('Bloqueado').setBackground('#fecaca').setRanges([sh.getRange(PL.FILA1, 5, nf, 1)]).build());
    sh.setConditionalFormatRules(reglas);
  } else {
    cols.forEach(function (c, i) { sh.setColumnWidth(i + 1, c.w); });
    sh.getRange(PL.FILA1, 3).setValue('Aún no hay estudiantes en este grupo. Usa el menú → Planillas y buzón → Agregar un estudiante (o carga la lista).');
  }
  sh.hideColumns(1);
  sh.setFrozenRows(PL.FILA_CAB); sh.setFrozenColumns(3);
  sh.setTabColor(bandas[0].c);
  return sh;
}

/* ============================== PANEL DOCENTE ============================== */
function actualizarPanel() {
  var ss = libro(), h = ss.getSheetByName(PL.HOJA_PANEL) || ss.insertSheet(PL.HOJA_PANEL, 0), D = _datosBase(), cont = _contadoresDe(D.anot), periodo = _periodoPlanilla(), hoy = hoyStr();
  h.getRange(1, 1, h.getMaxRows(), h.getMaxColumns()).breakApart(); h.clear(); h.setHiddenGridlines(true);
  var nom = {}; D.per.forEach(function (f) { nom[String(f[P.ID])] = f; });
  var notasPorId = {}, avPorId = {};
  Object.keys(D.agr).forEach(function (k) {
    var p = k.split('|'); if (Number(p[2]) !== periodo) return;
    (notasPorId[p[0]] = notasPorId[p[0]] || []).push(D.agr[k].nota); (avPorId[p[0]] = avPorId[p[0]] || []).push(D.agr[k].avance);
  });
  var cab = ['Grupo', 'Estudiantes', 'Activaron perfil', 'Sin activar', 'Entraron hoy', 'Nota promedio (P' + periodo + ')', 'Clases iniciadas', 'Fallas', 'Reportes', 'Sin tarea', 'No trabaja', '⭐'];
  var filas = [], alertas = [];
  CFG.GRUPOS.forEach(function (g) {
    var est = D.per.filter(function (f) { return f[P.ID] && String(f[P.GRUPO]) === g; }), ns = [], act = 0, hoyN = 0, clases = 0, t = {};
    CONTADORES.forEach(function (c) { t[c] = 0; });
    est.forEach(function (f) {
      var id = String(f[P.ID]); if (f[P.ESTADO] !== 'Pendiente') act++;
      if (String(f[P.ULT]).slice(0, 10) === hoy) hoyN++;
      (notasPorId[id] || []).forEach(function (x) { if (x > 0) ns.push(x); }); clases += (notasPorId[id] || []).length;
      CONTADORES.forEach(function (c) { t[c] += (cont[id] && cont[id][c]) || 0; });
      var motivos = [], c = cont[id] || {}, prom = _prom(notasPorId[id] || []);
      if ((c['Fallas'] || 0) >= 3) motivos.push(c['Fallas'] + ' fallas');
      if ((c['Reportes'] || 0) >= 2) motivos.push(c['Reportes'] + ' reportes de disciplina');
      if ((c['Sin tarea'] || 0) >= 3) motivos.push(c['Sin tarea'] + ' veces sin tarea');
      if ((c['No trabaja'] || 0) >= 3) motivos.push('no trabaja en clase (' + c['No trabaja'] + ')');
      if (prom !== '' && prom < 3) motivos.push('promedio ' + prom);
      if (f[P.ESTADO] === 'Pendiente') motivos.push('no ha activado su perfil');
      if (motivos.length) alertas.push([g, Number(f[P.LISTA]) || '', String(f[P.NOMBRE] || f[P.APODO]), motivos.join(' · ')]);
    });
    filas.push([g, est.length, act, est.length - act, hoyN, _prom(ns), clases, t['Fallas'], t['Reportes'], t['Sin tarea'], t['No trabaja'], t['⭐']]);
  });
  h.getRange(1, 1, 1, cab.length).merge().setValue('📊 PANEL DOCENTE · ' + PL.INSTITUCION.split(' · ')[0] + ' · Actualizado ' + horaStr()).setBackground(PL.NAVY).setFontColor('#ffffff').setFontWeight('bold').setFontSize(13).setHorizontalAlignment('center');
  h.getRange(3, 1, 1, cab.length).setValues([cab]).setBackground(PL.AZUL).setFontColor('#ffffff').setFontWeight('bold').setHorizontalAlignment('center').setWrap(true);
  h.setRowHeight(3, 40);
  if (filas.length) h.getRange(4, 1, filas.length, cab.length).setValues(filas).setHorizontalAlignment('center').setBorder(true, true, true, true, true, true, '#cbd5e1', SpreadsheetApp.BorderStyle.SOLID);
  var r0 = 4 + filas.length + 2;
  h.getRange(r0, 1, 1, cab.length).merge().setValue('⚠️ ESTUDIANTES EN ALERTA (3+ fallas, 2+ reportes, 3+ sin tarea, promedio menor a 3 o sin activar)').setBackground('#b91c1c').setFontColor('#ffffff').setFontWeight('bold');
  h.getRange(r0 + 1, 1, 1, 4).setValues([['Grupo', 'N°', 'Estudiante', 'Motivo']]).setFontWeight('bold').setBackground('#fee2e2');
  if (alertas.length) {
    alertas.sort(function (a, b) { return String(a[0]).localeCompare(String(b[0])) || (Number(a[1]) || 0) - (Number(b[1]) || 0); });
    h.getRange(r0 + 2, 1, alertas.length, 4).setValues(alertas);
  } else h.getRange(r0 + 2, 1).setValue('Sin alertas 🎉');
  h.getRange(1, 1, h.getMaxRows(), 1).setNumberFormat('@');
  h.getRange(4, 6, filas.length || 1, 1).setNumberFormat('0.0');
  h.setColumnWidth(1, 90); h.setColumnWidth(2, 90); h.setColumnWidth(3, 260); h.setColumnWidth(4, 420);
  for (var c3 = 5; c3 <= cab.length; c3++) h.setColumnWidth(c3, 95);
  h.setTabColor('#0b1440');
  return 'Panel actualizado.';
}

/* ====================== ESTUDIANTES: AGREGAR, ELIMINAR, AVISOS ====================== */
function _purgarEstudiante(j) {
  var id = String(j.p[P.ID]), ss = libro(), i;
  [[CFG.HOJA_ESTADOS, 0], [CFG.HOJA_NOTAS, N.ID], [PL.HOJA_ANOT, A.ID]].forEach(function (x) {
    var h = ss.getSheetByName(x[0]); if (!h) return;
    var n = h.getLastRow(); if (n < 2) return;
    var ids = h.getRange(2, x[1] + 1, n - 1, 1).getValues();
    for (i = ids.length - 1; i >= 0; i--) if (String(ids[i][0]) === id) h.deleteRow(i + 2);
  });
  hoja(CFG.HOJA_SEG).deleteRow(j.filaS); hoja(CFG.HOJA_PERFILES).deleteRow(j.filaP);
  try { cache().remove('rk'); cache().remove('lpi:' + String(j.p[P.GRUPO])); } catch (e) {}
}
function adminEliminarPorLista(grupo, lista) {
  return conLock(function () {
    var id = idPorLista(grupo, lista); if (!id) throw new ErrorApi('No encontré al estudiante N° ' + lista + ' del grupo ' + grupo + '.', 'no_existe');
    var j = cargarJugador(id), nombre = String(j.p[P.NOMBRE] || j.p[P.APODO]);
    _purgarEstudiante(j);
    return 'Estudiante eliminado (con sus notas, progreso y mensajes): ' + nombre;
  });
}
function menuAgregarEstudiante() {
  var g = _pedir('Agregar estudiante', 'Grupo (' + CFG.GRUPOS.join(', ') + '):'); if (!g) return;
  var num = _pedir('Agregar estudiante', 'N° de lista (1 a 99):'); if (!num) return;
  var nom = _pedir('Agregar estudiante', 'Nombre completo:'); if (!nom) return;
  _seguro(function () {
    var hl = hoja(CFG.HOJA_LISTA); hl.appendRow([String(g).trim(), Number(num), String(nom).trim()]);
    var msg = cargarLista(); actualizarPlanillas(String(g).trim()); actualizarPanel();
    return msg + '\n\nLa planilla del grupo ' + g + ' ya está actualizada.';
  });
}
function menuEliminarEstudiante() {
  var g = _pedir('Eliminar estudiante', 'Grupo del estudiante:'); if (!g) return;
  var num = _pedir('Eliminar estudiante', 'N° de lista del estudiante a ELIMINAR (se borran también sus notas, progreso y mensajes; no se puede deshacer):'); if (!num) return;
  _seguro(function () { var m = adminEliminarPorLista(String(g).trim(), Number(num)); actualizarPlanillas(String(g).trim()); actualizarPanel(); return m; });
}
function menuAvisoGrupo() {
  var g = _pedir('Aviso a un grupo', 'Grupo que recibirá el aviso (' + CFG.GRUPOS.join(', ') + '):'); if (!g) return;
  var m = _pedir('Aviso a un grupo', 'Mensaje para TODOS los estudiantes del grupo ' + g + ':'); if (!m) return;
  _seguro(function () {
    g = String(g).trim(); if (CFG.GRUPOS.indexOf(g) < 0) throw new ErrorApi('Ese grupo no existe.', 'grupo');
    var n = conLock(function () { return _difundir(_idsDeGrupo(g), 'Aviso', m); });
    return 'Aviso enviado a ' + n + ' estudiante(s) del grupo ' + g + '.';
  });
}

/* ================================ MENÚ DEL DOCENTE ================================ */
function menuActualizarPlanillas() { _seguro(function () { var n = actualizarPlanillas(); actualizarPanel(); return 'Planillas actualizadas (' + n + ' grupos) y panel docente al día.'; }); }
function menuPeriodoPlanilla() {
  var r = _pedir('Período de las planillas', 'Ahora muestran el período ' + _periodoPlanilla() + '. Escribe 1, 2, 3 o 4:'); if (!r) return;
  r = Number(r); if (!(r >= 1 && r <= 4)) { _avisar('Escribe un número del 1 al 4.'); return; }
  props().setProperty('PERIODO_PLANILLA', String(r));
  _seguro(function () { actualizarPlanillas(); actualizarPanel(); return 'Planillas del período ' + r + ' listas.'; });
}
function _planillasHojas() { return libro().getSheets().filter(function (s) { return _esPlanilla(s.getName()); }); }
function menuModoImpresion() {
  _seguro(function () {
    _planillasHojas().forEach(function (sh) {
      var a = _colPorTitulo(sh, PL.T_ULTIMO), b = _colPorTitulo(sh, PL.T_MENSAJE);
      if (a && b) sh.hideColumns(a, b - a + 1);
    });
    return '🖨️ Modo impresión: se ocultaron las columnas de escritura.\nAbre la planilla → Archivo → Imprimir → Horizontal y "Ajustar al ancho".\nCuando termines usa "Modo edición" para volver a escribir mensajes.';
  });
}
function menuModoEdicion() {
  _seguro(function () {
    _planillasHojas().forEach(function (sh) {
      var a = _colPorTitulo(sh, PL.T_ULTIMO), b = _colPorTitulo(sh, PL.T_MENSAJE);
      if (a && b) sh.showColumns(a, b - a + 1);
    });
    return '✍️ Modo edición: ya puedes escribir mensajes a los estudiantes.';
  });
}
function menuCopiaFija() {
  _seguro(function () {
    var ss = libro(), sello = Utilities.formatDate(new Date(ahora()), CFG.ZONA, 'yyyy-MM-dd'), n = 0;
    _planillasHojas().forEach(function (sh) {
      var cp = sh.copyTo(ss), a = _colPorTitulo(cp, PL.T_ULTIMO), b = _colPorTitulo(cp, PL.T_MENSAJE);
      if (a && b) cp.deleteColumns(a, b - a + 1);
      var base = 'Copia ' + sh.getName().replace(PL.PRE, '') + ' P' + _periodoPlanilla() + ' ' + sello, nombre = base, k = 2;
      while (ss.getSheetByName(nombre)) nombre = base + ' (' + (k++) + ')';
      cp.setName(nombre); cp.setTabColor('#64748b'); n++;
    });
    return '📄 Se guardaron ' + n + ' copias fijas (sin las columnas de escritura). No cambian aunque los estudiantes sigan trabajando; ideales para entregar o archivar.';
  });
}
function menuActualizacionAuto() {
  var ts = ScriptApp.getProjectTriggers().filter(function (t) { return t.getHandlerFunction() === 'actualizarPlanillasAuto'; });
  if (ts.length) { ts.forEach(function (t) { ScriptApp.deleteTrigger(t); }); _avisar('⏱️ Actualización automática DESACTIVADA.'); return; }
  ScriptApp.newTrigger('actualizarPlanillasAuto').timeBased().everyHours(1).create();
  _avisar('⏱️ Actualización automática ACTIVADA: las planillas y el panel se renuevan cada hora.');
}
function actualizarPlanillasAuto() { try { actualizarPlanillas(); actualizarPanel(); } catch (e) { try { console.error(String(e)); } catch (x) {} } }
function menuActualizarPanel() { _seguro(actualizarPanel); }

// Quita el bloqueo de 15 minutos del panel docente (se activa tras 5 intentos fallidos de clave)
function menuDesbloquearDocente() {
  _seguro(function () { cache().remove('dl:bloq'); cache().remove('dl:n'); return '🔓 Acceso docente desbloqueado. Ya puedes entrar al panel con tu usuario y clave.'; });
}

function agregarMenuPlanillas(ui) {
  return ui.createMenu('📑 Planillas y buzón')
    .addItem('🚀 Activar planillas y buzón (una sola vez)', 'menuActivarPlanillas')
    .addItem('🔄 Actualizar planillas y panel', 'menuActualizarPlanillas')
    .addItem('📅 Elegir el período de las planillas', 'menuPeriodoPlanilla')
    .addItem('⏱️ Actualización automática cada hora (sí/no)', 'menuActualizacionAuto')
    .addSeparator()
    .addItem('🖨️ Modo impresión (ocultar columnas de escritura)', 'menuModoImpresion')
    .addItem('✍️ Modo edición (mostrar columnas de escritura)', 'menuModoEdicion')
    .addItem('📄 Guardar copia fija de las planillas (para entregar)', 'menuCopiaFija')
    .addSeparator()
    .addItem('➕ Agregar un estudiante', 'menuAgregarEstudiante')
    .addItem('🗑️ Eliminar un estudiante (grupo y N° de lista)', 'menuEliminarEstudiante')
    .addItem('📢 Enviar un aviso a todo un grupo', 'menuAvisoGrupo')
    .addSeparator()
    .addItem('⏱️ Revisar la asistencia ahora', 'menuRevisarAsistencia')
    .addItem('💾 Hacer una copia de seguridad ahora', 'menuRespaldo')
    .addSeparator()
    .addItem('🔓 Desbloquear el acceso del docente', 'menuDesbloquearDocente');
}

/* ===================== TABLERO WEB (docente/dashboard.html) ===================== */
// Entrega todo lo que muestran las planillas en un solo paquete. Exige la sesión del docente.
function accionDocResumen(req) {
  _leerTokenDoc(req.token);
  var D = _datosBase(), cont = _contadoresDe(D.anot), en = {}, claves = [], i, k;
  for (i = 0; i < D.per.length; i++) claves.push('on:' + D.per[i][P.ID]);
  for (i = 0; i < claves.length; i += 90) { var got = cache().getAll(claves.slice(i, i + 90)); for (k in got) if (got[k]) en[k] = true; }
  var jug = D.per.filter(function (f) { return f[P.ID]; }).map(function (f) {
    var id = String(f[P.ID]);
    return { id: id, nombre: String(f[P.NOMBRE] || ''), apodo: String(f[P.APODO] || ''), grupo: String(f[P.GRUPO]), lista: Number(f[P.LISTA]) || 0,
      estado: String(f[P.ESTADO] || ''), nivel: Number(f[P.NIVEL]) || 1, xp: Number(f[P.XP]) || 0, racha: Number(f[P.RACHA]) || 0,
      ult: _txtF(f[P.ULT]).slice(0, 16), enLinea: !!en['on:' + id], cont: cont[id] || {}, buzon: Number((D.prog[id] || {}).buzon) || 0 };
  });
  var sem = Object.keys(D.agr).map(function (k) { var p = k.split('|'), a = D.agr[k]; return [p[0], p[1], Number(p[2]), Number(p[3]), Math.round(a.nota * 10) / 10, Math.round(a.avance)]; });
  var dias = Object.keys(D.dias).map(function (k) { var p = k.split('|'); return [p[0], p[1], Number(p[2]), D.dias[k]]; });
  var ds = Object.keys(D.diasSem).map(function (k) { var p = k.split('|'); return [p[0], p[1], Number(p[2]), Number(p[3]), D.diasSem[k]]; });
  var anot = D.anot.filter(function (f) { return String(f[A.ESTADO]) !== 'Oculta'; }).slice(-300).reverse().map(function (f) {
    return { idn: String(f[A.IDN]), fecha: _txtF(f[A.FECHA]), grupo: String(f[A.GRUPO]), lista: Number(f[A.LISTA]) || 0, nombre: String(f[A.NOMBRE]), tipo: String(f[A.TIPO]), mensaje: String(f[A.MENSAJE]), estado: String(f[A.ESTADO]), id: String(f[A.ID]) };
  });
  var tmL = Object.keys(D.tm).map(function (k) { var p = k.split('|'); return [p[0], p[1], Number(p[2]), D.tm[k]]; });
  var pp = _periodosPublicos();
  return { tm: tmL, as: D.asRows.slice(-4000), ses: D.sesRows, ok: true, hora: horaStr(), hoy: hoyStr(), periodo: pp ? pp.activo : _periodoPlanilla(), periodos: pp, grupos: CFG.GRUPOS, jugadores: jug, sem: sem, dias: dias, ds: ds, anot: anot };
}

/* ============ ENVÍO MASIVO · PERÍODOS ACTIVOS · CONTROL DESDE EL PANEL DOCENTE ============ */
function _idsDeGrupo(g) {
  var out = [];
  leerTabla(hoja(CFG.HOJA_PERFILES), NC_P).forEach(function (f) { if (f[P.ID] && (!g || String(f[P.GRUPO]) === g)) out.push(String(f[P.ID])); });
  return out;
}
// Un mensaje para muchos estudiantes de una sola vez (rápido: 2 escrituras en total). Llamar dentro de conLock.
function _difundir(ids, tipoTxt, mensaje) {
  var t = _tipoDe(tipoTxt), msg = _limpiarMsg(mensaje);
  if (!msg) throw new ErrorApi('Escribe el mensaje.', 'dato');
  var hA = libro().getSheetByName(PL.HOJA_ANOT);
  if (!hA) throw new ErrorApi('Falta la hoja "' + PL.HOJA_ANOT + '". Usa el menú → Planillas y buzón → Activar.', 'config');
  var set = {}; ids.forEach(function (i) { set[String(i)] = true; });
  var fecha = horaStr(), filas = [], ok = {};
  leerTabla(hoja(CFG.HOJA_PERFILES), NC_P).forEach(function (f) {
    var id = String(f[P.ID]); if (!id || !set[id] || f[P.ESTADO] === 'Bloqueado') return;
    ok[id] = true;
    filas.push([fecha, String(f[P.GRUPO]), Number(f[P.LISTA]) || '', String(f[P.NOMBRE] || f[P.APODO] || ''), _tipoLabel(t), msg, t.v ? 'Nuevo' : 'Privada', id, 'n' + aleatorio(8)]);
  });
  if (!filas.length) return 0;
  hA.getRange(hA.getLastRow() + 1, 1, filas.length, NC_A).setValues(filas);
  if (t.v) {
    var hs = hoja(CFG.HOJA_SEG), n = hs.getLastRow();
    if (n >= 2) {
      var col = hs.getRange(2, 1, n - 1, NC_S).getValues().map(function (s) {
        if (!ok[String(s[S.ID])]) return [s[S.PROG]];
        var p; try { p = JSON.parse(s[S.PROG] || '{}'); } catch (e) { p = {}; }
        p.buzon = (Number(p.buzon) || 0) + 1; return [JSON.stringify(p)];
      });
      hs.getRange(2, S.PROG + 1, col.length, 1).setValues(col);
    }
  }
  return filas.length;
}
function accionDocAviso(req) {
  _leerTokenDoc(req.token);
  var alc = String(req.alcance || ''), ids;
  if (alc === 'todos') ids = _idsDeGrupo('');
  else if (alc === 'grupo') { var g = String(req.grupo || ''); if (CFG.GRUPOS.indexOf(g) < 0) throw new ErrorApi('Ese grupo no existe.', 'grupo'); ids = _idsDeGrupo(g); }
  else if (alc === 'ids') { ids = Array.isArray(req.ids) ? req.ids.slice(0, 250).map(String) : []; if (!ids.length) throw new ErrorApi('No hay destinatarios.', 'dato'); }
  else throw new ErrorApi('Destinatarios no válidos.', 'dato');
  return conLock(function () {
    var n = _difundir(ids, req.tipo, req.mensaje);
    if (!n) throw new ErrorApi('No encontré estudiantes para ese envío.', 'no_existe');
    return { ok: true, enviados: n, mensaje: 'Mensaje enviado a ' + n + (n === 1 ? ' estudiante.' : ' estudiantes.') };
  });
}
// Retirar o devolver un mensaje del buzón del estudiante (cambia el Estado en la hoja Anotaciones)
function accionDocAnotEstado(req) {
  _leerTokenDoc(req.token);
  var lista = Array.isArray(req.idns) ? req.idns.slice(0, 300).map(String) : (req.idn ? [String(req.idn)] : []), nuevo = String(req.estado || '');
  if (!lista.length || ['Oculta', 'Nuevo'].indexOf(nuevo) < 0) throw new ErrorApi('Datos inválidos.', 'dato');
  var set = {}; lista.forEach(function (i) { set[i] = true; });
  return conLock(function () {
    var h = libro().getSheetByName(PL.HOJA_ANOT), n = h ? h.getLastRow() : 0;
    if (n < 2) throw new ErrorApi('No hay mensajes.', 'no_existe');
    var rg = h.getRange(2, 1, n - 1, NC_A).getValues(), col = [], cambios = 0;
    rg.forEach(function (f) {
      var est = f[A.ESTADO];
      if (set[String(f[A.IDN])] && est !== nuevo) { est = nuevo; cambios++; }
      col.push([est]);
    });
    if (!cambios) throw new ErrorApi('No encontré esos mensajes.', 'no_existe');
    h.getRange(2, A.ESTADO + 1, col.length, 1).setValues(col);
    return { ok: true, cambios: cambios, mensaje: nuevo === 'Oculta' ? 'Mensaje retirado del buzón (' + cambios + ').' : 'Mensaje devuelto al buzón (' + cambios + ').' };
  });
}

/* ---- Período activo y períodos abiertos (los demás quedan cerrados «temporalmente» para los estudiantes) ---- */
function _periodosPublicos() {
  var t = props().getProperty('PERIODOS'); if (!t) return null;
  try {
    var o = JSON.parse(t), act = Number(o.activo), ab = (o.abiertos || []).map(Number).filter(function (n) { return n >= 1 && n <= 4; });
    if (!(act >= 1 && act <= 4)) return null;
    if (ab.indexOf(act) < 0) ab.push(act);
    ab.sort();
    return { activo: act, abiertos: ab };
  } catch (e) { return null; }
}
function accionDocPeriodos(req) { _leerTokenDoc(req.token); return { ok: true, periodos: _periodosPublicos() }; }
function accionDocPeriodoGuardar(req) {
  _leerTokenDoc(req.token);
  var act = Math.floor(Number(req.activo));
  if (!(act >= 1 && act <= 4)) throw new ErrorApi('Elige un período del 1 al 4.', 'dato');
  var ab = (Array.isArray(req.abiertos) ? req.abiertos : []).map(Number).filter(function (n) { return n >= 1 && n <= 4; });
  if (ab.indexOf(act) < 0) ab.push(act);
  ab = ab.filter(function (n, i) { return ab.indexOf(n) === i; }).sort();
  props().setProperty('PERIODOS', JSON.stringify({ activo: act, abiertos: ab }));
  props().setProperty('PERIODO_PLANILLA', String(act));
  return { ok: true, periodos: _periodosPublicos(), mensaje: 'Período activo: ' + act + ' · abiertos: ' + ab.join(', ') + '.' };
}

/* ---- Latido de la clase: el estudiante avisa cuántos cambios tiene sin enviar; el docente lo ve en el panel ---- */
function accionLatido(req) {
  var t = leerToken(req.token);                    // solo valida la firma de la sesión: no lee hojas, es muy liviano
  var n = Math.max(0, Math.min(999, Math.floor(Number(req.n) || 0)));
  try {
    cache().put('pd:' + t.id, JSON.stringify({ n: n, s: req.salio ? 1 : 0, c: String(req.clave || '').slice(0, 60), t: ahora() }), 7200);
    marcarEnLinea(t.id);
  } catch (e) {}
  return { ok: true };
}

/* =============== TIEMPO EN CLASE · ASISTENCIA AUTOMÁTICA · COPIAS DE SEGURIDAD =============== */
function _hojaAsis(ss, nombre, cab, textoHasta, oculta) {
  var h = ss.getSheetByName(nombre) || ss.insertSheet(nombre);
  if (h.getLastRow() < 1) h.getRange(1, 1, 1, cab.length).setValues([cab]);
  var c = h.getRange(1, 1, 1, cab.length); c.setFontWeight('bold'); c.setBackground(PL.AZUL); c.setFontColor('#ffffff'); h.setFrozenRows(1);
  if (h.getMaxRows() < 5000) h.insertRowsAfter(h.getMaxRows(), 5000 - h.getMaxRows());
  textoHasta.forEach(function (col) { h.getRange(2, col, h.getMaxRows() - 1, 1).setNumberFormat('@'); });
  if (oculta) h.hideColumns(1);
  return h;
}
function _prepararHojasAsistencia(ss) {
  _hojaAsis(ss, ASIS.HOJA_T, ['Llave', 'ID', 'Clase', 'Día', 'Dispositivo', 'Segundos', 'Actualizado'], [1, 2, 3, 4, 5, 7], true);
  _hojaAsis(ss, ASIS.HOJA_S, ['Llave', 'Fecha', 'Grupo', 'Materia', 'Período', 'Inicio', 'Fin', 'Pico en línea', 'InicioMs', 'FinMs'], [1, 2, 3, 4, 6, 7], true);
  var ha = _hojaAsis(ss, ASIS.HOJA_A, ['Llave', 'Fecha', 'Grupo', 'N°', 'Estudiante', 'Materia', 'Período', 'Estado', 'Minutos', 'Estado manual (escribe aquí)', 'Actualizado', 'ID'], [1, 2, 3, 5, 6, 8, 10, 11, 12], true);
  ha.getRange(2, 10, ha.getMaxRows() - 1, 1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['Asistió', 'Excusa', 'Falla', 'Parcial'], true).setAllowInvalid(false).build());
  ha.getRange(1, 10).setBackground(PL.NARANJA); ha.setColumnWidth(5, 240); ha.setColumnWidth(10, 190); ha.hideColumns(12);
  ha.getRange(1, 14).setValue('CÓMO FUNCIONA: se llena sola. Estado = Asistió (30+ min ese día), Parcial (menos de 30) o Falla (no inició). Para corregir, elige una opción en «Estado manual»; esa manda sobre la automática.').setWrap(true);
  ha.setColumnWidth(14, 520);
}
function _instalarTriggers() {
  var ex = ScriptApp.getProjectTriggers().map(function (t) { return t.getHandlerFunction(); });
  if (ex.indexOf('alEditar') < 0) ScriptApp.newTrigger('alEditar').forSpreadsheet(libro()).onEdit().create();
  if (ex.indexOf('tareaAsistencia') < 0) ScriptApp.newTrigger('tareaAsistencia').timeBased().everyMinutes(10).create();
  if (ex.indexOf('respaldoDiario') < 0) ScriptApp.newTrigger('respaldoDiario').timeBased().everyDays(1).atHour(2).create();
}
function tareaAsistencia() { try { revisarAsistencia(); } catch (e) { try { console.error(String(e)); } catch (x) {} } }

/* Recibe del estudiante los segundos que trabajó cada clase (también lo hecho sin internet). Idempotente: guarda el MÁXIMO por día y equipo. */
function accionTiempo(req) {
  var t = leerToken(req.token), recs = Array.isArray(req.r) ? req.r.slice(0, 12) : [], ok = [];
  recs.forEach(function (x) {
    var cl = String(x.c || ''), dia = String(x.d || ''), dp = String(x.p || ''), seg = Math.round(Number(x.s) || 0);
    if (/^l\.[A-Za-z0-9_.-]{3,70}$/.test(cl) && /^\d{4}-\d{2}-\d{2}$/.test(dia) && /^[A-Za-z0-9]{3,16}$/.test(dp) && seg > 0 && seg <= 43200) ok.push([cl, dia, dp, seg]);
  });
  if (!ok.length) return { ok: true, n: 0 };
  return conLock(function () {
    var h = libro().getSheetByName(ASIS.HOJA_T); if (!h) throw new ErrorApi('Falta activar la asistencia (menú → Planillas y buzón → Activar).', 'config');
    var n = h.getLastRow(), keys = n >= 2 ? h.getRange(2, 1, n - 1, 1).getValues() : [], ix = {}, nuevas = [], hora = horaStr();
    keys.forEach(function (k, i) { ix[String(k[0])] = i + 2; });
    ok.forEach(function (r) {
      var k = t.id + '|' + r[0] + '|' + r[1] + '|' + r[2], fila = ix[k];
      if (fila) { var cur = Number(h.getRange(fila, 6).getValue()) || 0; if (r[3] > cur) h.getRange(fila, 6, 1, 2).setValues([[r[3], hora]]); }
      else nuevas.push([k, t.id, r[0], r[1], r[2], r[3], hora]);
    });
    if (nuevas.length) h.getRange(h.getLastRow() + 1, 1, nuevas.length, ASIS.NC_T).setValues(nuevas);
    return { ok: true, n: ok.length };
  });
}
function _restarDias(fecha, d) { var t = Date.UTC(+fecha.slice(0, 4), +fecha.slice(5, 7) - 1, +fecha.slice(8, 10)) - d * 86400000; return Utilities.formatDate(new Date(t), 'UTC', 'yyyy-MM-dd'); }

/* Cada 10 minutos: detecta las clases (más de 10 estudiantes de un grupo en línea en la misma materia),
   y marca asistencia (30+ min trabajando ese día), parcial (menos) o falla (no inició). */
function revisarAsistencia() {
  var ss = libro(), hS = ss.getSheetByName(ASIS.HOJA_S), hA = ss.getSheetByName(ASIS.HOJA_A), hT = ss.getSheetByName(ASIS.HOJA_T);
  if (!hS || !hA || !hT) return 'Falta activar (menú → Planillas y buzón → Activar).';
  return conLock(function () {
    var per = leerTabla(hoja(CFG.HOJA_PERFILES), NC_P).filter(function (f) { return f[P.ID] && f[P.ESTADO] !== 'Bloqueado'; }), hoy = hoyStr(), t0 = ahora(), grupo = {}, porId = {}, i, k;
    per.forEach(function (f) { var g = String(f[P.GRUPO]); (grupo[g] = grupo[g] || []).push(String(f[P.ID])); porId[String(f[P.ID])] = f; });
    /* 1) ¿quién está en línea ahora, en qué grupo y en qué materia? (latido de cada clase) */
    var keys = per.map(function (f) { return 'pd:' + f[P.ID]; }), pd = {};
    for (i = 0; i < keys.length; i += 90) { var got = cache().getAll(keys.slice(i, i + 90)); for (k in got) if (got[k]) { try { pd[k.slice(3)] = JSON.parse(got[k]); } catch (e) {} } }
    var cuenta = {};
    per.forEach(function (f) {
      var id = String(f[P.ID]), p = pd[id]; if (!p || p.s || !p.c || t0 - p.t > ASIS.VENTANA_MS) return;
      var m = /_(mat|tec)(\d)_/.exec(p.c); if (!m) return;
      var kk = String(f[P.GRUPO]) + '|' + m[1] + m[2], c = cuenta[kk] = cuenta[kk] || { n: 0, pr: {} }, pr = _periodoDe(p.c);
      c.n++; c.pr[pr] = (c.pr[pr] || 0) + 1;
    });
    /* 2) sesiones del día */
    var nS = hS.getLastRow(), filasS = nS >= 2 ? hS.getRange(2, 1, nS - 1, ASIS.NC_S).getValues() : [], ixS = {}, nuevasS = [], tocS = false, ahoraTxt = horaStr();
    filasS.forEach(function (f, j) { ixS[String(f[0])] = j; });
    Object.keys(cuenta).forEach(function (kk) {
      var g = kk.split('|')[0], mat = kk.split('|')[1], tam = (grupo[g] || []).length, umbral = Math.min(ASIS.MIN_EN_LINEA, Math.floor(tam / 2)), c = cuenta[kk];
      if (!(c.n > umbral)) return;
      var pr = Number(Object.keys(c.pr).sort(function (a, b) { return c.pr[b] - c.pr[a]; })[0]) || 0, key = hoy + '|' + kk, ix = ixS[key];
      if (ix === undefined) nuevasS.push([key, hoy, g, mat, pr, ahoraTxt, ahoraTxt, c.n, t0, t0]);
      else { var f = filasS[ix]; f[6] = ahoraTxt; f[7] = Math.max(Number(f[7]) || 0, c.n); f[9] = t0; if (pr) f[4] = pr; tocS = true; }
    });
    if (tocS) hS.getRange(2, 1, filasS.length, ASIS.NC_S).setValues(filasS);
    if (nuevasS.length) { hS.getRange(hS.getLastRow() + 1, 1, nuevasS.length, ASIS.NC_S).setValues(nuevasS); filasS = filasS.concat(nuevasS); }
    /* 3) asistencia de las sesiones recientes con el tiempo trabajado por cada estudiante ese día en esa materia */
    var desde = _restarDias(hoy, ASIS.DIAS_REVISION), tmd = {}, nT = hT.getLastRow();
    if (nT >= 2) hT.getRange(2, 1, nT - 1, ASIS.NC_T).getValues().forEach(function (f) {
      var m = /_(mat|tec)(\d)_/.exec(String(f[2])); if (!m) return;
      var kk = String(f[1]) + '|' + m[1] + m[2] + '|' + _txtF(f[3]).slice(0, 10); tmd[kk] = (tmd[kk] || 0) + (Number(f[5]) || 0);
    });
    var nA = hA.getLastRow(), filasA = nA >= 2 ? hA.getRange(2, 1, nA - 1, ASIS.NC_A).getValues() : [], ixA = {}, nuevasA = [], cambios = false;
    filasA.forEach(function (f, j) { ixA[String(f[0])] = j; });
    filasS.forEach(function (sf) {
      var fecha = _txtF(sf[1]).slice(0, 10); if (fecha < desde) return;
      var g = String(sf[2]), mat = String(sf[3]), pr = Number(sf[4]) || 0, cerrada = fecha < hoy || (t0 - (Number(sf[9]) || 0)) > ASIS.CIERRE_MIN * 60000;
      (grupo[g] || []).forEach(function (id) {
        var f = porId[id], min = Math.round((tmd[id + '|' + mat + '|' + fecha] || 0) / 60), est = min >= ASIS.MIN_ASISTE ? 'Asistió' : (min > 0 ? 'Parcial' : 'Falla');
        if (!cerrada && est !== 'Asistió') return;                      // mientras la clase sigue, no se marca falla todavía
        var key = id + '|' + fecha + '|' + mat, ix = ixA[key];
        if (ix === undefined) nuevasA.push([key, fecha, g, Number(f[P.LISTA]) || '', String(f[P.NOMBRE] || f[P.APODO] || ''), mat, pr, est, min, '', ahoraTxt, id]);
        else { var fa = filasA[ix]; if (String(fa[7]) !== est || Number(fa[8]) !== min) { fa[7] = est; fa[8] = min; fa[10] = ahoraTxt; cambios = true; } }
      });
    });
    if (cambios) {
      hA.getRange(2, 8, filasA.length, 2).setValues(filasA.map(function (f) { return [f[7], f[8]]; }));
      hA.getRange(2, 11, filasA.length, 1).setValues(filasA.map(function (f) { return [f[10]]; }));
    }
    if (nuevasA.length) hA.getRange(hA.getLastRow() + 1, 1, nuevasA.length, ASIS.NC_A).setValues(nuevasA);
    return 'Sesiones hoy: ' + filasS.filter(function (f) { return _txtF(f[1]).slice(0, 10) === hoy; }).length + ' · asistencias nuevas: ' + nuevasA.length;
  });
}
function menuRevisarAsistencia() { _seguro(function () { return revisarAsistencia(); }); }

/* El docente corrige a mano: estado '' = volver a la automática */
function accionDocAsistenciaManual(req) {
  _leerTokenDoc(req.token);
  var est = String(req.estado || ''), fecha = String(req.fecha || ''), mat = String(req.mat || ''), id = String(req.id || '');
  if (['', 'Asistió', 'Excusa', 'Falla', 'Parcial'].indexOf(est) < 0 || !/^\d{4}-\d{2}-\d{2}$/.test(fecha) || !/^(mat|tec)\d$/.test(mat) || !id) throw new ErrorApi('Datos inválidos.', 'dato');
  return conLock(function () {
    var h = libro().getSheetByName(ASIS.HOJA_A); if (!h) throw new ErrorApi('Falta activar la asistencia.', 'config');
    var n = h.getLastRow(), keys = n >= 2 ? h.getRange(2, 1, n - 1, 1).getValues() : [], key = id + '|' + fecha + '|' + mat, fila = 0;
    for (var i = 0; i < keys.length; i++) if (String(keys[i][0]) === key) { fila = i + 2; break; }
    if (fila) h.getRange(fila, 10).setValue(est);
    else if (est) {
      var j = cargarJugador(id); if (!j) throw new ErrorApi('No existe ese estudiante.', 'no_existe');
      h.appendRow([key, fecha, String(j.p[P.GRUPO]), Number(j.p[P.LISTA]) || '', String(j.p[P.NOMBRE] || j.p[P.APODO] || ''), mat, _periodoPlanilla(), '', 0, est, horaStr(), id]);
    }
    return { ok: true, mensaje: est ? 'Asistencia marcada: ' + est + '.' : 'Vuelve a ser automática.' };
  });
}

/* ---- Copia de seguridad diaria en Drive (se conservan las últimas 30) ---- */
function respaldoDiario() {
  var ss = libro(), it = DriveApp.getFoldersByName('Respaldos Aula Gamificada'), carpeta = it.hasNext() ? it.next() : DriveApp.createFolder('Respaldos Aula Gamificada');
  var nombre = 'Respaldo Aula · ' + hoyStr(), ya = carpeta.getFilesByName(nombre);
  if (!ya.hasNext()) DriveApp.getFileById(ss.getId()).makeCopy(nombre, carpeta);
  var arr = [], fs = carpeta.getFiles();
  while (fs.hasNext()) { var f = fs.next(); if (/^Respaldo Aula · /.test(f.getName())) arr.push(f); }
  arr.sort(function (a, b) { return a.getName() < b.getName() ? 1 : -1; });
  arr.slice(30).forEach(function (f) { f.setTrashed(true); });
  return 'Copia lista en la carpeta «Respaldos Aula Gamificada» de tu Drive (' + Math.min(arr.length, 30) + ' guardadas).';
}
function menuRespaldo() { _seguro(respaldoDiario); }

function accionDocRevisarAsistencia(req) {
  _leerTokenDoc(req.token);
  return { ok: true, mensaje: String(revisarAsistencia()) };
}
