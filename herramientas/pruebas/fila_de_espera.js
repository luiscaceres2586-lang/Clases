/* Simulación de la fila del bloqueo: N estudiantes envían la misma petición casi a la vez.
   Modelo: 1 bloqueo (atiende de a uno), espera máxima 20 s, tope de 30 ejecuciones simultáneas de Google.
   Los tiempos de servicio son SUPUESTOS (ver carga_34.js). USO: node herramientas/pruebas/fila_de_espera.js */
function sim({ N, dispersion, serv, reintentos, maxOcup, cap = 30, semilla = 7 }) {
  let seed = semilla; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const ev = []; const add = (t, f) => ev.push({ t, f }); const cola = []; let libreEn = 0, activas = 0;
  const est = Array.from({ length: N }, () => ({ ocup: 0, red: 0, ok: false, falla: '', fin: 0, ini: 0 }));
  function enviar(i, t) {
    if (activas >= cap) { return fallar(i, t, 'red'); }
    activas++; cola.push({ i, t, limite: t + 20 }); atender(t);
  }
  function fallar(i, t, tipo) {
    const e = est[i];
    if (tipo === 'ocupado' && e.ocup < maxOcup) { e.ocup++; return add(t + 1 + rnd() * 2.5 * e.ocup, tt => enviar(i, tt)); }
    if (tipo === 'red' && e.red < reintentos) { e.red++; return add(t + 1 + rnd() * 2, tt => enviar(i, tt)); }
    e.falla = tipo; e.fin = t;
  }
  function atender(t) {
    while (cola.length) {
      const c = cola[0], ini = Math.max(libreEn, t);
      if (ini > c.limite) { cola.shift(); activas--; add(c.limite, tt => fallar(c.i, tt, 'ocupado')); continue; }   // se cansó de esperar el bloqueo
      cola.shift(); libreEn = ini + serv; add(libreEn, tt => { activas--; est[c.i].ok = true; est[c.i].fin = tt; }); 
    }
  }
  for (let i = 0; i < N; i++) add(rnd() * dispersion, t => { est[i].ini = t; enviar(i, t); });
  while (ev.length) { ev.sort((a, b) => a.t - b.t); const e = ev.shift(); e.f(e.t); }
  const ok = est.filter(e => e.ok).length, vio = est.filter(e => e.ocup || e.red).length;
  const tmax = Math.max(...est.filter(e => e.ok).map(e => e.fin - e.ini));
  return { ok, fallan: N - ok, vieronError: vio, espera_max: Math.round(tmax) };
}
const N = 34;
const esc = [['TODOS en el mismo segundo', 1], ['repartidos en 15 s', 15], ['repartidos en 30 s', 30]];
const op = [
  ['Primer ingreso (activar)', 1.367, 0.839, 0],   // activar no se repite solo ante fallo de red (podría ejecutarse dos veces)
  ['Día normal (entrar)',      1.007, 0.671, 2]
];
for (const [nom, antes, desp, rr] of op) {
  console.log('\n' + nom);
  for (const [txt, disp] of esc) {
    const a = sim({ N, dispersion: disp, serv: antes, reintentos: 0, maxOcup: 0 });
    const d = sim({ N, dispersion: disp, serv: desp, reintentos: rr, maxOcup: 4 });
    console.log(('  ' + txt).padEnd(32), '| ANTES: entran', String(a.ok).padStart(2), '/ 34, con error', String(a.fallan).padStart(2), '| DESPUÉS: entran', String(d.ok).padStart(2), '/ 34, con error', String(d.fallan).padStart(2), '· ven un aviso/reintento:', String(d.vieronError).padStart(2), '· espera máx.', d.espera_max, 's');
  }
}
