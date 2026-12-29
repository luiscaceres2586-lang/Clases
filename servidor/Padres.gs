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
  var g = String(req.grupo);
  return { ok: true, estudiantes: leerTabla(hoja(CFG.HOJA_PERFILES), NC_P)
    .filter(function (f) { return f[P.ID] && String(f[P.GRUPO]) === g && f[P.ESTADO] !== 'Bloqueado'; })
    .map(function (f) { return { id: String(f[P.ID]), nombre: String(f[P.NOMBRE] || f[P.APODO]) }; })
    .sort(function (a, b) { return a.nombre.localeCompare(b.nombre); }) };
}
function accionPadresVer(req) {
  var id = String(req.id || '');
  if (!_claveFamilia(id, req.codigo)) throw new ErrorApi('Cree una clave nueva para continuar.', 'cambiar');
  var D = _datosBase(), yo = D.per.filter(function (f) { return String(f[P.ID]) === id; })[0];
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
    semanas: semanas, dias: dias, asistencia: D.asRows.filter(function (r) { return r.id === id; }), mensajes: mensajes, avatar: Number(yo[P.AVATAR]) || 1, chat: _chat().filter(function (m) { return m.id === id; }) };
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
