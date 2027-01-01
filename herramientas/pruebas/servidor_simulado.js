/* Simula Google Apps Script (hojas, propiedades, caché, cifrado) para probar servidor/Code.gs sin tocar la hoja real.
   USO (Node):  const {crear} = require('./servidor_simulado.js'); const s = crear(); s.llamar({accion:'docLogin',...}) */
const vm = require('vm'), fs = require('fs'), path = require('path'), crypto = require('crypto');
class Rango { constructor(h, r, c, nr, nc) { Object.assign(this, { h, r, c, nr, nc }); }
  getValues() { const o = []; for (let i = 0; i < this.nr; i++) { const f = []; for (let j = 0; j < this.nc; j++) f.push(this.h.leer(this.r + i, this.c + j)); o.push(f); } return o; }
  getValue() { return this.h.leer(this.r, this.c); }
  setValues(v) { for (let i = 0; i < v.length; i++) for (let j = 0; j < v[i].length; j++) this.h.d[this.r + i - 1][this.c + j - 1] = v[i][j]; return this; }
  setValue(x) { this.h.d[this.r - 1][this.c - 1] = x; return this; }
  setFormula(f) { this.h.formulas[this.r + ',' + this.c] = f; return this; } }
class Hoja { constructor(n, filas) { this.n = n; this.d = filas || [[]]; this.formulas = {}; }
  getName() { return this.n; } getLastRow() { return this.d.length; } getLastColumn() { return Math.max(...this.d.map(f => f.length)); }
  leer(r, c) { const f = this.d[r - 1]; let v = f ? f[c - 1] : ''; if (v === undefined || v === null) v = '';
    if (this.n === 'Notas y avance' && c === 10 && r > 1) { const I = f[8], H = f[7]; return I !== '' && I != null ? I : H; } return v; }
  getRange(r, c, nr, nc) { while (this.d.length < r + (nr || 1) - 1) this.d.push([]); return new Rango(this, r, c, nr || 1, nc || 1); }
  appendRow(a) { this.d.push(a.slice()); } deleteRow(n) { this.d.splice(n - 1, 1); } }
function crear() {
  const props = {}, cacheMem = {}, hojas = {};
  const PS = { getProperty: k => (k in props ? props[k] : null), setProperty: (k, v) => { props[k] = String(v); }, deleteProperty: k => { delete props[k]; }, getProperties: () => ({ ...props }) };
  const bytes = b => Array.from(b).map(x => (x > 127 ? x - 256 : x));
  const ctx = { console, Math, JSON, Date, Object, Array, String, Number, RegExp, Error, parseInt, parseFloat, isNaN, Buffer,
    PropertiesService: { getScriptProperties: () => PS },
    CacheService: { getScriptCache: () => ({ get: k => (k in cacheMem ? cacheMem[k] : null), put: (k, v) => { cacheMem[k] = String(v); }, remove: k => { delete cacheMem[k]; }, getAll: ks => { const o = {}; ks.forEach(k => { if (k in cacheMem) o[k] = cacheMem[k]; }); return o; } }) },
    LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
    ContentService: { createTextOutput: s => ({ s, setMimeType() { return this; } }), MimeType: { JSON: 'json' } },
    SpreadsheetApp: { openById: () => libro, getActiveSpreadsheet: () => libro, getUi: () => ({ prompt() {}, alert() {}, ButtonSet: {}, Button: {} }) },
    Utilities: { DigestAlgorithm: { SHA_256: 'sha256' }, Charset: { UTF_8: 'utf8' },
      computeDigest: (a, s) => bytes(crypto.createHash('sha256').update(typeof s === 'string' ? s : Buffer.from(s)).digest()),
      computeHmacSha256Signature: (t, k) => bytes(crypto.createHmac('sha256', k).update(t).digest()),
      base64EncodeWebSafe: x => (typeof x === 'string' ? Buffer.from(x, 'utf8') : Buffer.from(x.map(n => (n + 256) % 256))).toString('base64').replace(/\+/g, '-').replace(/\//g, '_'),
      base64DecodeWebSafe: s => bytes(Buffer.from(s.replace(/-/g, '+').replace(/_/g, '/'), 'base64')),
      newBlob: b => ({ getDataAsString: () => Buffer.from(b.map(n => (n + 256) % 256)).toString('utf8') }),
      getUuid: () => crypto.randomUUID(),
      formatDate: (d, z, f) => { const p = n => String(n).padStart(2, '0'), o = new Date(d.getTime() - 5 * 3600e3); const Y = o.getUTCFullYear(), M = p(o.getUTCMonth() + 1), D = p(o.getUTCDate()), h = p(o.getUTCHours()), m = p(o.getUTCMinutes()); return f === 'yyyy-MM-dd' ? `${Y}-${M}-${D}` : `${Y}-${M}-${D} ${h}:${m}`; } } };
  const libro = { getSheetByName: n => hojas[n] || null };
  vm.createContext(ctx);
  vm.runInContext(['Code.gs', 'Planilla.gs', 'Padres.gs'].map(f => fs.existsSync(path.join(__dirname, '..', '..', 'servidor', f)) ? fs.readFileSync(path.join(__dirname, '..', '..', 'servidor', f), 'utf8') : '').join('\n') + '\n;this.__P=P;this.__N=N;this.__S=S;this.__CFG=CFG;', ctx);
  props.SS_ID = 'simulado'; props.SECRETO = 'secreto-de-prueba'; props.PEPPER = 'pimienta-de-prueba';
  const C = ctx.__CFG, P = ctx.__P, N = ctx.__N, S = ctx.__S;
  hojas[C.HOJA_PERFILES] = new Hoja(C.HOJA_PERFILES, [['ID', 'Nombre', 'Lista', 'Apodo', 'Avatar', 'Grado', 'Grupo', 'Nivel', 'XP', 'Monedas', 'Racha', 'Última', 'Creado', 'Estado']]);
  hojas[C.HOJA_SEG] = new Hoja(C.HOJA_SEG, [['ID', 'Hash', 'Sal', 'Ver', 'Int', 'Bloq', 'Prog']]);
  hojas[C.HOJA_ESTADOS] = new Hoja(C.HOJA_ESTADOS, [['ID', 'Clave', 'Datos', 'Actualizado']]);
  hojas[C.HOJA_NOTAS] = new Hoja(C.HOJA_NOTAS, [['Grupo', 'Nombre', 'Materia', 'Semana', 'Avance', 'Aciertos', 'Preguntas', 'Nota', 'Docente', 'Final', 'Última', 'Apodo', 'ID', 'Clave']]);
  hojas[C.HOJA_AVANCES] = new Hoja(C.HOJA_AVANCES, [['Hora', 'ID', 'Apodo', 'Mundo', 'Actividad', 'XP']]);
  function agregarEstudiante(id, nombre, apodo, grado, grupo, pin) {
    const f = []; f[P.ID] = id; f[P.NOMBRE] = nombre; f[P.LISTA] = 1; f[P.APODO] = apodo; f[P.AVATAR] = 3; f[P.GRADO] = grado; f[P.GRUPO] = grupo; f[P.NIVEL] = 1; f[P.XP] = 40; f[P.MON] = 4; f[P.RACHA] = 2; f[P.ULT] = '2026-11-10 08:00'; f[P.CREADO] = '2026-11-01 08:00'; f[P.ESTADO] = 'Activo';
    hojas[C.HOJA_PERFILES].appendRow(f);
    const s = []; s[S.ID] = id; s[S.SAL] = 's' + id; s[S.HASH] = ctx.hashPin(pin, 's' + id); s[S.VER] = 1; s[S.INT] = 0; s[S.BLOQ] = 0; s[S.PROG] = '{}'; hojas[C.HOJA_SEG].appendRow(s); }
  function agregarNota(id, apodo, nombre, grupo, materia, semana, avance, nota, clave, docente) {
    const f = []; f[N.GRUPO] = grupo; f[N.NOMBRE] = nombre; f[N.MATERIA] = materia; f[N.SEMANA] = semana; f[N.AVANCE] = avance; f[N.ACIERTOS] = 5; f[N.PREG] = 8; f[N.NOTA] = nota; f[N.DOCENTE] = docente == null ? '' : docente; f[N.FINAL] = ''; f[N.ULT] = '2026-11-12 09:30'; f[N.APODO] = apodo; f[N.ID] = id; f[N.CLAVE] = clave; hojas[C.HOJA_NOTAS].appendRow(f); }
  return { ctx, hojas, props, cacheMem, agregarEstudiante, agregarNota,
    llamar(req) { return JSON.parse(ctx.doPost({ postData: { contents: JSON.stringify(req) } }).s); } };
}
module.exports = { crear };
