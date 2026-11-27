/* Prueba de carga (simulada): 34 estudiantes del 502 hacen su primer ingreso y luego inician sesión.
   Cuenta cuántas lecturas/escrituras de hoja hace el servidor (cada una cuesta tiempo real en Google).
   USO:  node herramientas/pruebas/carga_34.js */
const { crear } = require('./servidor_simulado.js');
const s = crear(), c = s.ctx, P = c.__P, C = c.__CFG;
let m = { lec: 0, cel: 0, esc: 0, blec: 0, bcel: 0, besc: 0 }, enBloqueo = false;
c.LockService = { getScriptLock: () => ({ waitLock() { enBloqueo = true; }, releaseLock() { enBloqueo = false; } }) };
Object.values(s.hojas).forEach(h => {
  const go = h.getRange.bind(h);
  h.getRange = (...a) => { const r = go(...a), gv = r.getValues.bind(r), sv = r.setValues.bind(r), sv1 = r.setValue.bind(r);
    r.getValues = () => { m.lec++; m.cel += r.nr * r.nc; if (enBloqueo) { m.blec++; m.bcel += r.nr * r.nc; } return gv(); };
    r.setValues = v => { m.esc++; if (enBloqueo) m.besc++; return sv(v); }; r.setValue = v => { m.esc++; if (enBloqueo) m.besc++; return sv1(v); }; return r; };
  const ap = h.appendRow.bind(h); h.appendRow = a => { m.esc++; if (enBloqueo) m.besc++; return ap(a); };
});
const GR = ['401', '402', '403', '501', '502'], N = 34;
let k = 0;
GR.forEach(g => { const n = g === '502' ? N : 34; for (let i = 1; i <= n; i++) { k++; s.agregarEstudiante('u' + k, 'ESTUDIANTE ' + g + ' NUMERO ' + i, '', Number(g[0]), g, '1111'); } });
const filas = s.hojas[C.HOJA_PERFILES].d;
for (let i = 1; i < filas.length; i++) { filas[i][P.ESTADO] = 'Pendiente'; filas[i][P.APODO] = ''; filas[i][P.LISTA] = ((i - 1) % 34) + 1; filas[i][P.XP] = 0; }
s.cacheMem = s.cacheMem;
const IDS = filas.slice(1).filter(f => f[P.GRUPO] === '502').map(f => String(f[P.ID]));
const tot = {}, medir = (nombre, fn) => { const a = { ...m }; const r = fn(); const d = { lec: m.lec - a.lec, cel: m.cel - a.cel, esc: m.esc - a.esc, blec: m.blec - a.blec, bcel: m.bcel - a.bcel, besc: m.besc - a.besc };
  const t = tot[nombre] = tot[nombre] || { n: 0, lec: 0, cel: 0, esc: 0, blec: 0, bcel: 0, besc: 0 }; t.n++; for (const k in d) t[k] += d[k]; return r; };
const errores = [];
IDS.forEach((id, i) => {
  const L = medir('1 lista de nombres', () => s.llamar({ accion: 'listaPrimerIngreso', grupo: '502' }));
  if (!L.ok) errores.push('lista: ' + L.error);
  const E = medir('2 entrar (PIN 1111)', () => s.llamar({ accion: 'entrar', id, pin: '1111' }));
  if (!E.ok) { errores.push('entrar: ' + E.error); return; }
  const A = medir('3 activar (apodo + PIN)', () => s.llamar({ accion: 'activar', token: E.token, apodo: 'Estu' + String(i + 1).padStart(2, '0') + 'X', avatar: 2, pinNuevo: '2468' }));
  if (!A.ok) errores.push('activar: ' + A.error);
});
// segunda mañana: todos inician sesión con su apodo y PIN
IDS.forEach((id, i) => { const E = medir('4 entrar (día normal)', () => s.llamar({ accion: 'entrar', apodo: 'Estu' + String(i + 1).padStart(2, '0') + 'X', pin: '2468' })); if (!E.ok) errores.push('entrar2: ' + E.error);
  if (E.ok) medir('5 sincronizar', () => s.llamar({ accion: 'sincronizar', token: E.token })); });
console.log('Estudiantes en la hoja:', filas.length - 1, '· del 502:', IDS.length);
let T = { lec: 0, esc: 0, cel: 0 };
Object.keys(tot).sort().forEach(n => { const t = tot[n]; console.log(n.padEnd(26), 'por llamada → lecturas:', (t.lec / t.n).toFixed(1), '· celdas leídas:', Math.round(t.cel / t.n), '· escrituras:', (t.esc / t.n).toFixed(1)); });
// Modelo de tiempo (SUPUESTOS, no medidas reales de Google): lectura 120 ms + 0,02 ms/celda · escritura 180 ms
// Lo que forma la "fila de espera" es SOLO lo que ocurre dentro del bloqueo.
const msB = t => (t.blec * 120 + t.bcel * 0.02 + t.besc * 180) / t.n;
const ops = ['2 entrar (PIN 1111)', '3 activar (apodo + PIN)', '4 entrar (día normal)'];
ops.forEach(n => console.log('  dentro del bloqueo', n.padEnd(26), '≈', Math.round(msB(tot[n])), 'ms'));
const serial = (msB(tot[ops[0]]) + msB(tot[ops[1]])) * N / 1000, serial2 = msB(tot[ops[2]]) * N / 1000;
console.log('Fila de espera si los 34 llegan juntos → primer ingreso: el último espera ≈', serial.toFixed(0), 's · día normal: ≈', serial2.toFixed(0), 's  (el servidor se rinde a los 20 s)');
console.log('Errores:', errores.length ? errores.slice(0, 5) : 'ninguno');
