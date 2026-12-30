/* Panel de familias. Clave inicial 1111; la familia debe cambiarla antes de ver datos. El docente puede restablecerla. */
// Comprueba la clave y cuenta intentos. Devuelve el registro guardado, o null si aún tiene la inicial.
function _claveFamilia(id, pin) {
  if (!cache().get('pn:' + id) && !cargarJugador(id)) throw new ErrorApi('No se encontró el estudiante.', 'dato');
  var c = cache(), k = 'pad:' + id, n = Number(c.get(k)) || 0;
  if (n >= CFG.MAX_INTENTOS) throw new ErrorApi('Demasiados intentos. Espere ' + CFG.BLOQUEO_MIN + ' minutos o pida al Profe restablecer la clave.', 'bloqueado');
  pin = String(pin || '');
  var r = JSON.parse(props().getProperty('PADRE_' + id) || 'null');
  if (r ? !igualSeguro(hashPin(pin, r.s), r.h) : pin !== CFG.PIN_INICIAL) {
    c.put(k, String(n + 1), CFG.BLOQUEO_MIN * 60);
    throw new ErrorApi('Clave incorrecta. Si la olvidó, pida al Profe restablecerla.', 'pin');
  }
  c.remove(k);
  return r;
}
function accionPadresCambiar(req) {
  var id = String(req.id || '');
  return conLock(function () {
    _claveFamilia(id, req.codigo);
    var nuevo = validarPinNuevo(req.nuevo), sal = 's' + aleatorio(16);
    props().setProperty('PADRE_' + id, JSON.stringify({ s: sal, h: hashPin(nuevo, sal) }));
    return { ok: true };
  });
}
function accionDocPadrePin(req) {
  _leerTokenDoc(req.token);
  var id = String(req.id || '');
  props().deleteProperty('PADRE_' + id); cache().remove('pad:' + id);
  return { ok: true, mensaje: 'La clave de la familia volvió a ' + CFG.PIN_INICIAL + '.' };
}
function accionPadresLista(req) {
  var g = String(req.grupo), c = cache(), memo = c.get('plista:' + g);
  if (memo) return { ok: true, estudiantes: JSON.parse(memo) };   // respuesta rápida: se guarda 10 minutos
  var lista = leerTabla(hoja(CFG.HOJA_PERFILES), NC_P)
    .filter(function (f) { return f[P.ID] && String(f[P.GRUPO]) === g && f[P.ESTADO] !== 'Bloqueado'; })
    .map(function (f) { return { id: String(f[P.ID]), nombre: String(f[P.NOMBRE] || f[P.APODO]) }; })
    .sort(function (a, b) { return a.nombre.localeCompare(b.nombre); });
  try { c.put('plista:' + g, JSON.stringify(lista), 1500); } catch (e) {}
  return { ok: true, estudiantes: lista };
}
function accionPadresVer(req) {
  var id = String(req.id || '');
  if (!_claveFamilia(id, req.codigo)) throw new ErrorApi('Cree una clave nueva para continuar.', 'cambiar');
  // Respuesta rápida: resumen ya calculado, sin leer ninguna hoja. La página pide luego la completa.
  if (req.rapido) {
    var memo = cache().get('pn:' + id);
    if (memo) { var r = JSON.parse(memo); r.parcial = true; r.chat = []; r.avisos = []; r.errores = []; r.excusas = []; return r; }
  }
  var d = _nucleos(id)[id];
  if (!d) throw new ErrorApi('No se encontró el estudiante.', 'dato');
  _guardarNucleo(id, d);
  d.avisos = _avisosDe(d.grupo, id); d.errores = _erroresDe(id);
  d.excusas = _excusas().filter(function (e) { return e.id === id; }).reverse();
  d.chat = _chat().filter(function (m) { return m.id === id; });
  return d;
}
function _guardarNucleo(id, d) { try { cache().put('pn:' + id, JSON.stringify(d), 1500); } catch (e) {} }
// Calcula el resumen de un estudiante (soloId) o de todos, leyendo cada hoja una sola vez.
function _nucleos(soloId) {
  var per = leerTabla(hoja(CFG.HOJA_PERFILES), NC_P).filter(function (f) { return f[P.ID]; }), base = {}, out = {}, grupos = {};
  per.forEach(function (f) {
    var id = String(f[P.ID]), g = String(f[P.GRUPO]);
    base[id] = { f: f, g: g, s: 0, n: 0, semanas: [], dias: [], asistencia: [], mensajes: [] };
    if (f[P.ESTADO] !== 'Bloqueado') (grupos[g] = grupos[g] || []).push(id);
  });
  leerTabla(hoja(CFG.HOJA_NOTAS), NC_N).forEach(function (f) {
    var x = base[f[N.ID]], d = f[N.DOCENTE], nota = (d !== '' && d != null && isFinite(Number(d))) ? Number(d) : Number(f[N.NOTA]) || 0;
    if (!x) return;
    if (nota > 0 && Number(f[N.AVANCE]) >= 80) { x.s += nota; x.n++; }
    x.semanas.push({ clave: String(f[N.CLAVE]), materia: String(f[N.MATERIA]), periodo: _periodoDe(f[N.CLAVE]), semana: Number(f[N.SEMANA]) || 0,
      avance: Number(f[N.AVANCE]) || 0, aciertos: Number(f[N.ACIERTOS]) || 0, preguntas: Number(f[N.PREG]) || 0, nota: nota });
  });
  var h = libro().getSheetByName(ASIS.HOJA_T);
  if (h && h.getLastRow() >= 2) h.getRange(2, 1, h.getLastRow() - 1, 7).getValues().forEach(function (f) {
    var x = base[f[1]];
    if (x && (!soloId || String(f[1]) === soloId)) x.dias.push({ clase: String(f[2]), dia: _txtF(f[3]).slice(0, 10), seg: Number(f[5]) || 0, hora: _txtF(f[6]).slice(11, 16) });
  });
  var a = libro().getSheetByName(ASIS.HOJA_A);
  if (a && a.getLastRow() >= 2) a.getRange(2, 1, a.getLastRow() - 1, ASIS.NC_A).getValues().forEach(function (f) {
    var x = base[f[11]];
    if (x && (!soloId || String(f[11]) === soloId)) x.asistencia.push({ fecha: _txtF(f[1]).slice(0, 10), estado: String(f[9] || '').trim() || String(f[7]) });
  });
  _leerAnot().forEach(function (f) {
    var x = base[f[A.ID]], t = _tipoExacto(f[A.TIPO]);
    if (x && t && t.v) x.mensajes.push({ fecha: _txtF(f[A.FECHA]).slice(0, 10), tipo: String(f[A.TIPO]), mensaje: String(f[A.MENSAJE]) });
  });
  Object.keys(grupos).forEach(function (g) {
    grupos[g].sort(function (i, j) { var A1 = base[i], B1 = base[j]; return (B1.n ? B1.s / B1.n : 0) - (A1.n ? A1.s / A1.n : 0) || (Number(B1.f[P.XP]) || 0) - (Number(A1.f[P.XP]) || 0); });
  });
  (soloId ? [soloId] : Object.keys(base)).forEach(function (id) {
    var x = base[id]; if (!x) return;
    var orden = grupos[x.g] || [];
    out[id] = { ok: true, nombre: String(x.f[P.NOMBRE] || x.f[P.APODO]), grupo: x.g, puesto: orden.indexOf(id) + 1, total: orden.length, hora: horaStr(),
      avatar: Number(x.f[P.AVATAR]) || 1, semanas: x.semanas, dias: x.dias, asistencia: x.asistencia, mensajes: x.mensajes };
  });
  return out;
}
// Lo ejecuta un activador cada 10 minutos: deja listos los resúmenes y las listas.
function PADRES_PRECALCULAR() {
  var todos = _nucleos(), listas = {};
  Object.keys(todos).forEach(function (id) { _guardarNucleo(id, todos[id]); });
  CFG.GRUPOS.forEach(function (g) { cache().remove('plista:' + g); accionPadresLista({ grupo: g }); });
}
// Ejecutar UNA vez desde el editor.
function PADRES_ACTIVAR_RAPIDO() {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'PADRES_PRECALCULAR') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('PADRES_PRECALCULAR').timeBased().everyMinutes(10).create();
  PADRES_PRECALCULAR();
}

/* ---- Mensajes familia ↔ docente ---- */
function _hojaMsg() {
  var ss = libro(), h = ss.getSheetByName('Mensajes familias');
  if (!h) { h = ss.insertSheet('Mensajes familias'); h.getRange('A:F').setNumberFormat('@'); h.appendRow(['Fecha', 'ID', 'Grupo', 'Estudiante', 'De', 'Mensaje']); h.setFrozenRows(1); }
  return h;
}
function _chat() {
  var h = libro().getSheetByName('Mensajes familias');
  if (!h || h.getLastRow() < 2) return [];
  return h.getRange(2, 1, h.getLastRow() - 1, 6).getValues().map(function (f) { return { fecha: _txtF(f[0]), id: String(f[1]), grupo: String(f[2]), nombre: String(f[3]), de: String(f[4]), texto: String(f[5]) }; });
}
function _guardarMsg(id, de, texto) {
  texto = String(texto || '').trim().slice(0, 500).replace(/^[=+\-@]+/, '');
  if (!texto) throw new ErrorApi('Escriba un mensaje.', 'dato');
  return conLock(function () {
    var j = cargarJugador(id); if (!j) throw new ErrorApi('No se encontró el estudiante.', 'dato');
    _hojaMsg().appendRow([horaStr(), id, String(j.p[P.GRUPO]), String(j.p[P.NOMBRE] || j.p[P.APODO]), de, texto]);
    return { ok: true, fecha: horaStr() };
  });
}
function accionPadresMensaje(req) {
  var id = String(req.id || '');
  if (!_claveFamilia(id, req.codigo)) throw new ErrorApi('Cree una clave nueva para continuar.', 'cambiar');
  var c = cache(), n = Number(c.get('pm:' + id)) || 0;
  if (n >= 10) throw new ErrorApi('Ha enviado muchos mensajes. Intente en una hora.', 'limite');
  c.put('pm:' + id, String(n + 1), 3600);
  return _guardarMsg(id, 'familia', req.texto);
}
function accionDocMensajes(req) { _leerTokenDoc(req.token); return { ok: true, mensajes: _chat() }; }
function accionDocResponder(req) { _leerTokenDoc(req.token); return _guardarMsg(String(req.id || ''), 'profe', req.texto); }

/* ---- Avisos del docente a las familias y confirmación «Enterado» ---- */
function _hojaFam(nombre, cab) {
  var ss = libro(), h = ss.getSheetByName(nombre);
  if (!h) { h = ss.insertSheet(nombre); h.getRange(1, 1, h.getMaxRows(), cab.length).setNumberFormat('@'); h.appendRow(cab); h.setFrozenRows(1); }
  return h;
}
function _hAvisos() { return _hojaFam('Avisos familias', ['Aviso', 'Publicado', 'Grupo', 'Tipo', 'Texto', 'Para el día']); }
function _hLecturas() { return _hojaFam('Lecturas familias', ['Aviso', 'ID', 'Fecha']); }
function _filasDe(h, n) { return h.getLastRow() < 2 ? [] : h.getRange(2, 1, h.getLastRow() - 1, n).getValues(); }
function _avisos() { return _filasDe(_hAvisos(), 6).map(function (f) { return { aviso: String(f[0]), fecha: _txtF(f[1]), grupo: String(f[2]), tipo: String(f[3]), texto: String(f[4]), dia: _txtF(f[5]).slice(0, 10) }; }); }
function _avisosDe(grupo, id) {
  var leidos = {};
  _filasDe(_hLecturas(), 2).forEach(function (f) { if (String(f[1]) === id) leidos[f[0]] = true; });
  return _avisos().filter(function (a) { return a.grupo === grupo || a.grupo === 'Todos'; }).map(function (a) { a.leido = !!leidos[a.aviso]; return a; }).reverse();
}
function accionPadresEnterado(req) {
  var id = String(req.id || ''), av = String(req.aviso || '');
  if (!_claveFamilia(id, req.codigo)) throw new ErrorApi('Cree una clave nueva para continuar.', 'cambiar');
  return conLock(function () {
    var grupo = String(cargarJugador(id).p[P.GRUPO]);
    var mio = _avisosDe(grupo, id).filter(function (a) { return a.aviso === av; })[0];
    if (!mio) throw new ErrorApi('Ese aviso ya no existe.', 'dato');
    if (!mio.leido) _hLecturas().appendRow([av, id, horaStr()]);
    return { ok: true };
  });
}
function accionDocFamAvisos(req) {
  _leerTokenDoc(req.token);
  var leyo = {};
  _filasDe(_hLecturas(), 2).forEach(function (f) { leyo[f[0] + '|' + f[1]] = true; });
  var est = leerTabla(hoja(CFG.HOJA_PERFILES), NC_P).filter(function (f) { return f[P.ID] && f[P.ESTADO] !== 'Bloqueado'; });
  return { ok: true, avisos: _avisos().reverse().map(function (a) {
    a.si = []; a.no = [];
    est.forEach(function (f) { if (a.grupo === 'Todos' || String(f[P.GRUPO]) === a.grupo) (leyo[a.aviso + '|' + f[P.ID]] ? a.si : a.no).push(String(f[P.NOMBRE] || f[P.APODO])); });
    return a;
  }) };
}
function accionDocFamPublicar(req) {
  _leerTokenDoc(req.token);
  var texto = String(req.texto || '').trim().slice(0, 500).replace(/^[=+\-@]+/, ''), g = String(req.grupo), tipo = String(req.tipo);
  if (!texto) throw new ErrorApi('Escriba el aviso.', 'dato');
  if (g !== 'Todos' && CFG.GRUPOS.indexOf(g) < 0) throw new ErrorApi('Grupo inválido.', 'dato');
  if (['Tarea', 'Evaluación', 'Reunión', 'Aviso'].indexOf(tipo) < 0) tipo = 'Aviso';
  return conLock(function () {
    _hAvisos().appendRow(['a' + aleatorio(8), horaStr(), g, tipo, texto, /^\d{4}-\d\d-\d\d$/.test(req.dia) ? req.dia : '']);
    return { ok: true };
  });
}
function accionDocFamBorrar(req) {
  _leerTokenDoc(req.token);
  return conLock(function () {
    var h = _hAvisos(), filas = _filasDe(h, 1);
    for (var i = 0; i < filas.length; i++) if (String(filas[i][0]) === String(req.aviso)) { h.deleteRow(i + 2); break; }
    return { ok: true };
  });
}

// Solo la asistencia de este estudiante (no se leen las demás planillas).
function _asistenciaDe(id) {
  var h = libro().getSheetByName(ASIS.HOJA_A);
  if (!h || h.getLastRow() < 2) return [];
  return h.getRange(2, 1, h.getLastRow() - 1, ASIS.NC_A).getValues().filter(function (f) { return String(f[11]) === id; })
    .map(function (f) { return { fecha: _txtF(f[1]).slice(0, 10), estado: String(f[9] || '').trim() || String(f[7]) }; });
}

/* ---- Preguntas falladas ---- */
function _hErr() { return _hojaFam('Errores familias', ['ID', 'Llave', 'Datos', 'Fecha']); }
function accionErrorGuardar(req) {
  var id = String(autenticar(req.token).p[P.ID]);
  var d = { clase: String(req.clase).slice(0, 60), q: String(req.q || '').slice(0, 400), ctx: String(req.ctx || '').slice(0, 500),
    ops: (req.ops || []).slice(0, 6).map(function (o) { return String(o).slice(0, 150); }), ok: Number(req.ok) };
  if (!d.q || !(d.ok >= 0 && d.ok < d.ops.length)) throw new ErrorApi('Dato inválido.', 'dato');
  var llave = hex(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, d.clase + d.q, Utilities.Charset.UTF_8));
  return conLock(function () {
    var h = _hErr(), filas = _filasDe(h, 2), mias = [];
    for (var i = 0; i < filas.length; i++) if (String(filas[i][0]) === id) { if (String(filas[i][1]) === llave) return { ok: true }; mias.push(i + 2); }
    h.appendRow([id, llave, JSON.stringify(d), horaStr()]);
    if (mias.length >= 60) h.deleteRow(mias[0]);
    return { ok: true };
  });
}
function _erroresDe(id) {
  return _filasDe(_hErr(), 3).filter(function (f) { return String(f[0]) === id; }).slice(-30).reverse().map(function (f) { return JSON.parse(f[2]); });
}
/* ---- Excusas de inasistencia ---- */
function _hExc() { return _hojaFam('Excusas familias', ['Excusa', 'Enviada', 'ID', 'Grupo', 'Estudiante', 'Día', 'Motivo', 'Estado']); }
function _excusas() { return _filasDe(_hExc(), 8).map(function (f) { return { excusa: String(f[0]), fecha: _txtF(f[1]), id: String(f[2]), grupo: String(f[3]), nombre: String(f[4]), dia: _txtF(f[5]).slice(0, 10), motivo: String(f[6]), estado: String(f[7]) }; }); }
function accionPadresExcusa(req) {
  var id = String(req.id || ''), dia = String(req.dia || ''), motivo = String(req.motivo || '').trim().slice(0, 300).replace(/^[=+\-@]+/, '');
  if (!_claveFamilia(id, req.codigo)) throw new ErrorApi('Cree una clave nueva para continuar.', 'cambiar');
  if (!/^\d{4}-\d\d-\d\d$/.test(dia) || !motivo) throw new ErrorApi('Escriba la fecha y el motivo.', 'dato');
  var dif = diasEntre(hoyStr(), dia);
  if (!(dif >= -30 && dif <= 7)) throw new ErrorApi('Elija una fecha de los últimos 30 días o de la próxima semana.', 'dato');
  return conLock(function () {
    var mias = _excusas().filter(function (e) { return e.id === id; });
    if (mias.some(function (e) { return e.dia === dia && e.estado !== 'Rechazada'; })) throw new ErrorApi('Ya hay una excusa para ese día.', 'dato');
    if (mias.filter(function (e) { return e.estado === 'Pendiente'; }).length >= 5) throw new ErrorApi('Tiene 5 excusas sin revisar.', 'limite');
    var j = cargarJugador(id);
    _hExc().appendRow(['e' + aleatorio(8), horaStr(), id, String(j.p[P.GRUPO]), String(j.p[P.NOMBRE] || j.p[P.APODO]), dia, motivo, 'Pendiente']);
    return { ok: true };
  });
}
function accionDocExcusas(req) { _leerTokenDoc(req.token); return { ok: true, excusas: _excusas().reverse() }; }
function accionDocExcusaResolver(req) {
  _leerTokenDoc(req.token);
  var e = _excusas().filter(function (x) { return x.excusa === String(req.excusa); })[0];
  if (!e || e.estado !== 'Pendiente') throw new ErrorApi('Esa excusa ya fue revisada.', 'dato');
  if (req.aprobar) {
    var h = libro().getSheetByName(ASIS.HOJA_A);
    if (!h) throw new ErrorApi('Falta activar la asistencia (menú → Planillas y buzón → Activar).', 'config');
    var mats = _filasDe(h, ASIS.NC_A).filter(function (f) { return String(f[11]) === e.id && _txtF(f[1]).slice(0, 10) === e.dia; }).map(function (f) { return String(f[5]); });
    if (!mats.length) mats = ['mat' + e.grupo.charAt(0), 'tec' + e.grupo.charAt(0)];
    mats.forEach(function (m) { accionDocAsistenciaManual({ token: req.token, id: e.id, fecha: e.dia, mat: m, estado: 'Excusa' }); });
  }
  return conLock(function () {
    var h = _hExc(), f = _filasDe(h, 1);
    for (var i = 0; i < f.length; i++) if (String(f[i][0]) === e.excusa) h.getRange(i + 2, 8).setValue(req.aprobar ? 'Aprobada' : 'Rechazada');
    return { ok: true };
  });
}
/* ---- Resumen semanal por WhatsApp ---- */
function _hTel() { return _hojaFam('Teléfonos familias', ['ID', 'Teléfono']); }
function accionDocResumenFam(req) {
  _leerTokenDoc(req.token);
  var g = String(req.grupo), desde = Utilities.formatDate(new Date(ahora() - 7 * 86400000), CFG.ZONA, 'yyyy-MM-dd'), tel = {}, por = {};
  _filasDe(_hTel(), 2).forEach(function (f) { tel[f[0]] = String(f[1]); });
  leerTabla(hoja(CFG.HOJA_PERFILES), NC_P).forEach(function (f) {
    if (f[P.ID] && String(f[P.GRUPO]) === g && f[P.ESTADO] !== 'Bloqueado') por[f[P.ID]] = { id: String(f[P.ID]), nombre: String(f[P.NOMBRE] || f[P.APODO]), tel: tel[f[P.ID]] || '', min: 0, clases: [], semana: {} };
  });
  var h = libro().getSheetByName(ASIS.HOJA_T);
  if (h) _filasDe(h, 7).forEach(function (f) { var x = por[f[1]]; if (x && _txtF(f[3]).slice(0, 10) > desde) { x.min += (Number(f[5]) || 0) / 60; x.semana[f[2]] = true; } });
  leerTabla(hoja(CFG.HOJA_NOTAS), NC_N).forEach(function (f) {
    var x = por[f[N.ID]], d = f[N.DOCENTE]; if (!x) return;
    x.clases.push({ clave: String(f[N.CLAVE]), materia: String(f[N.MATERIA]), semana: Number(f[N.SEMANA]) || 0, avance: Number(f[N.AVANCE]) || 0,
      nota: (d !== '' && d != null && isFinite(Number(d))) ? Number(d) : Number(f[N.NOTA]) || 0 });
  });
  return { ok: true, estudiantes: Object.keys(por).map(function (k) { return por[k]; }).sort(function (a, b) { return a.nombre.localeCompare(b.nombre); }) };
}
function accionDocFamTel(req) {
  _leerTokenDoc(req.token);
  var id = String(req.id || ''), t = String(req.tel || '').replace(/\D/g, '');
  if (t.length === 10) t = '57' + t;
  if (t && (t.length < 11 || t.length > 15)) throw new ErrorApi('Número inválido: escriba los 10 dígitos del celular.', 'dato');
  return conLock(function () {
    var h = _hTel(), f = _filasDe(h, 1);
    for (var i = 0; i < f.length; i++) if (String(f[i][0]) === id) { h.getRange(i + 2, 2).setValue(t); return { ok: true, tel: t }; }
    h.appendRow([id, t]);
    return { ok: true, tel: t };
  });
}
