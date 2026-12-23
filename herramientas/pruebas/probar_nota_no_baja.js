const { crear } = require('./servidor_simulado.js'); const assert = require('assert');
const s = crear(), c = s.ctx; s.agregarEstudiante('u1', 'Gómez Ana', 'Ana', 5, '501', '1234');
const enviar = (avance, aciertos) => { const out = {}; const j = c.cargarJugador('u1');
  c._upsertNota(j, 'l.semana1_mat5_p4', { materia: 'Aritmética', semana: 1, avance, aciertos, preguntas: 30, nota: aciertos / 30 * 5 }, out); return out; };
enviar(40, 24);
const b = enviar(90, 12);
assert.strictEqual(b.nota, 4); assert.strictEqual(b.avance, 90);
console.log('LA NOTA NO BAJA AL SUBIR EL AVANCE');
