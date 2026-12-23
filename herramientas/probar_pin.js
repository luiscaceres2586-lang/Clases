#!/usr/bin/env node
/* Pruebas de las reglas de PIN de servidor/Code.gs (sin Google, con un entorno simulado).
 *
 * Uso (desde la raíz del repo):   node herramientas/probar_pin.js
 *
 * Comprueba:
 *   1) qué PIN se rechazan por ser muy fáciles (1111, 0000, 1234, 4321, 1212...) y cuáles se aceptan;
 *   2) que al CAMBIAR el PIN también valga el límite de 5 intentos y el bloqueo de 15 minutos;
 *   3) que un cambio correcto deje los contadores en cero.
 */
const vm = require('vm'), fs = require('fs'), path = require('path');
const codigo = ['Code.gs', 'Planilla.gs'].map(f => fs.readFileSync(path.join(__dirname, '..', 'servidor', f), 'utf8')).join('\n');

const ctx = { console, Utilities: { getUuid: () => require('crypto').randomUUID() }, PropertiesService: {}, CacheService: {}, LockService: {}, SpreadsheetApp: {}, ContentService: {} };
vm.createContext(ctx);
vm.runInContext(codigo, ctx);
const run = c => vm.runInContext(c, ctx);

let fallos = 0, pruebas = 0;
const ok = (cond, msg) => { pruebas++; if (!cond) { fallos++; console.log('  ✗ FALLA:', msg); } };

// 1) PIN débiles y buenos
const debiles = ['1111', '0000', '9999', '1234', '2345', '6789', '7890', '8901', '4321', '3210', '9876', '1212', '2580', '6969', '0123'];
const buenos = ['4827', '1359', '7302', '2916', '5081', '1985', '3047', '8264', '1945', '2019'];
debiles.forEach(p => ok(run(`esPinDebil('${p}')`) === true, 'debería rechazar ' + p));
buenos.forEach(p => ok(run(`esPinDebil('${p}')`) === false, 'debería aceptar ' + p));
['123', '12345', 'abcd', '12 3', ''].forEach(p => {
  let t = false; try { run(`validarPinNuevo(${JSON.stringify(p)})`); } catch (e) { t = e.codigo === 'pin'; }
  ok(t, 'formato inválido debe rechazarse: "' + p + '"');
});
let cod = ''; try { run("validarPinNuevo('0000')"); } catch (e) { cod = e.codigo; }
ok(cod === 'pin_debil', 'código de error pin_debil');
console.log('PIN débiles/buenos:', debiles.length + buenos.length, 'casos revisados');

// 2) Bloqueo al cambiar el PIN (el servidor se simula: sin hoja de Google)
run(`
  var _t = 1000000;
  function ahora() { return _t; }
  var _j = { p: [], s: ['u1', 'H4827', 'SAL', 1, 0, 0, '{}'], filaS: 2 };
  function autenticar() { return _j; }
  function conLock(f) { return f(); }
  function hashPin(p, s) { return 'H' + p; }
  function hoja() { return { getRange: function () { return { setValues: function () {} }; } }; }
  function guardarJugador() {}
  function crearToken() { return 'tok'; }
`);
const intento = (act, nue) => {
  try { return run(`accionCambiarPin({token:'x',pinActual:'${act}',pinNuevo:'${nue}'})`); }
  catch (e) { return { err: e.codigo, msg: e.message }; }
};
let r;
for (let i = 1; i <= 4; i++) { r = intento('0001', '5936'); ok(r.err === 'pin_incorrecto', 'intento ' + i + ' debe ser "incorrecto"'); }
ok(/queda 1 intento/.test(r.msg), 'el 4.º intento avisa que queda 1');
r = intento('0001', '5936'); ok(r.err === 'bloqueado', 'el 5.º intento debe bloquear el perfil');
r = intento('4827', '5936'); ok(r.err === 'bloqueado', 'aun con el PIN correcto, durante el bloqueo no se cambia');
run('_t += 16 * 60000');   // pasan 16 minutos
r = intento('4827', '1234'); ok(r.err === 'pin_debil', 'PIN nuevo débil se rechaza');
r = intento('4827', '5936'); ok(r.ok === true, 'cambio correcto después del bloqueo');
ok(run('_j.s[4]') === 0 && run('_j.s[5]') === 0, 'contadores en cero tras un cambio correcto');
console.log('Bloqueo al cambiar PIN: probado');

console.log(fallos ? `\n✗ ${fallos} de ${pruebas} pruebas fallaron` : `\n✓ ${pruebas} pruebas pasaron`);
process.exit(fallos ? 1 : 0);
