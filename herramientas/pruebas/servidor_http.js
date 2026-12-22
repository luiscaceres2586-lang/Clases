/* Servidor LOCAL de pruebas: ejecuta servidor/Code.gs simulado (con estudiantes inventados) para probar el panel del docente.
   USO:  node herramientas/pruebas/servidor_http.js   →  http://localhost:8787   (usuario: profe · clave: ClaveDePrueba-2026) */
const http = require('http'); const { crear } = require('./servidor_simulado.js'); const { sembrar } = require('./datos_demo.js');
const s = crear(); sembrar(s); const c = s.ctx; c.docConfigurar('profe', 'ClaveDePrueba-2026');
const E = s.hojas[c.__CFG.HOJA_ESTADOS], now = Date.now();
const tele = (id, clave, sem, o) => E.appendRow([id, clave, JSON.stringify({ t: 1, n: id, k: { [sem]: JSON.stringify(Object.assign({ f: now - 6e5, u: now - 3e5 }, o)) } }), '2026-12-10 10:00']);
tele('d01', 't.mat5_p4', 1, { s: 1500, a: 2, am: 40, o: 2, i: 1, v: 0, mn: 4.6, h: [4.6] }); tele('d01', 't.mat5_p4', 2, { s: 1100, a: 3, am: 70, o: 2, i: 2, v: 1, mn: 4.1, h: [3.2, 4.1] });
tele('d02', 't.mat5_p4', 1, { s: 380, a: 19, am: 640, o: 4, i: 4, v: 3, mn: 2.4, h: [1.2, 1.8, 2.0, 2.4] }); tele('d03', 't.mat5_p4', 1, { s: 140, a: 0, am: 0, o: 1, i: 1, v: 0, mn: 5.0, h: [5.0] });
tele('d03', 't.mat5_p4', 4, { s: 70, a: 1, am: 5, o: 1, i: 1, v: 0, mn: 4.9, h: [4.9] }); tele('d04', 't.tec5_p4', 1, { s: 900, a: 6, am: 200, o: 3, i: 2, v: 1, mn: 3.6, h: [2.8, 3.6] });
E.appendRow(['d02', 'l.semana1_mat5_p4', JSON.stringify({ t: 5, n: 'x', k: { mat_5_501_p4_s1_luchox_data: JSON.stringify({ vidasUsadas: 3, intentos: 4 }) } }), '2026-12-10 10:00']);
http.createServer((q, r) => {
  const cab = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*', 'Content-Type': 'application/json' };
  if (q.method === 'OPTIONS') { r.writeHead(204, cab); return r.end(); }
  let b = ''; q.on('data', d => b += d); q.on('end', () => { let o; try { o = JSON.parse(b || '{}'); } catch (e) { o = {}; }
    const out = q.method === 'GET' ? { ok: true, servicio: 'simulado' } : s.llamar(o); r.writeHead(200, cab); r.end(JSON.stringify(out)); });
}).listen(8787, () => console.log('Servidor de pruebas en http://localhost:8787'));
