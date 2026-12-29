/* Panel de familias. Clave inicial 1111; la familia debe cambiarla antes de ver datos. El docente puede restablecerla. */
// Comprueba la clave y cuenta intentos. Devuelve el registro guardado, o null si aún tiene la inicial.
function _claveFamilia(id, pin) {
  if (!cargarJugador(id)) throw new ErrorApi('No se encontró el estudiante.', 'dato');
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
  try { c.put('plista:' + g, JSON.stringify(lista), 600); } catch (e) {}
  return { ok: true, estudiantes: lista };
}
function accionPadresVer(req) {
  var id = String(req.id || '');
  if (!_claveFamilia(id, req.codigo)) throw new ErrorApi('Cree una clave nueva para continuar.', 'cambiar');
  var D = { per: leerTabla(hoja(CFG.HOJA_PERFILES), NC_P), anot: _leerAnot() }, yo = D.per.filter(function (f) { return String(f[P.ID]) === id; })[0];
  if (!yo) throw new ErrorApi('No se encontró el estudiante.', 'dato');
  var grupo = String(yo[P.GRUPO]), porId = {};
  D.per.forEach(function (f) { if (f[P.ID] && String(f[P.GRUPO]) === grupo && f[P.ESTADO] !== 'Bloqueado') porId[f[P.ID]] = { s: 0, n: 0, xp: Number(f[P.XP]) || 0 }; });
  var semanas = [];
  leerTabla(hoja(CFG.HOJA_NOTAS), NC_N).forEach(function (f) {
    var x = porId[f[N.ID]], d = f[N.DOCENTE], nota = (d !== '' && d != null && isFinite(Number(d))) ? Number(d) : Number(f[N.NOTA]) || 0;
    if (!x) return;
    if (nota > 0 && Number(f[N.AVANCE]) >= 80) { x.s += nota; x.n++; }   // solo clases recorridas
    if (String(f[N.ID]) === id) semanas.push({ clave: String(f[N.CLAVE]), materia: String(f[N.MATERIA]), periodo: _periodoDe(f[N.CLAVE]), semana: Number(f[N.SEMANA]) || 0,
      avance: Number(f[N.AVANCE]) || 0, aciertos: Number(f[N.ACIERTOS]) || 0, preguntas: Number(f[N.PREG]) || 0, nota: nota });
  });
  var orden = Object.keys(porId).sort(function (a, b) { var A = porId[a], B = porId[b]; return (B.n ? B.s / B.n : 0) - (A.n ? A.s / A.n : 0) || B.xp - A.xp; });
  var dias = [], h = libro().getSheetByName(ASIS.HOJA_T);
  if (h && h.getLastRow() >= 2) h.getRange(2, 1, h.getLastRow() - 1, 7).getValues().forEach(function (f) {
    if (String(f[1]) === id) dias.push({ clase: String(f[2]), dia: _txtF(f[3]).slice(0, 10), seg: Number(f[5]) || 0, hora: _txtF(f[6]).slice(11, 16) });
  });
  var mensajes = D.anot.filter(function (a) { var t = _tipoExacto(a[A.TIPO]); return String(a[A.ID]) === id && t && t.v; })
    .map(function (a) { return { fecha: _txtF(a[A.FECHA]).slice(0, 10), tipo: String(a[A.TIPO]), mensaje: String(a[A.MENSAJE]) }; });
  return { ok: true, nombre: String(yo[P.NOMBRE] || yo[P.APODO]), grupo: grupo, puesto: orden.indexOf(id) + 1, total: orden.length, hora: horaStr(),
    semanas: semanas, dias: dias, asistencia: _asistenciaDe(id), mensajes: mensajes, avisos: _avisosDe(grupo, id), avatar: Number(yo[P.AVATAR]) || 1, chat: _chat().filter(function (m) { return m.id === id; }) };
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
