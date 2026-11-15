/* Siembra estudiantes INVENTADOS en el servidor simulado, solo para probar el panel del docente. */
module.exports.sembrar = function (s) {
  const c = s.ctx, fmt = m => c.Utilities.formatDate(new Date(Date.now() - m * 60000), 'America/Bogota', 'yyyy-MM-dd HH:mm');
  const E = [['d01', 'Prueba Alfa Ana María', 'AnaLuz', 5, '501'], ['d02', 'Prueba Beta Luis Carlos', 'LuchoX', 5, '501'], ['d03', 'Prueba Gamma Sofía', 'SofiStar', 5, '501'], ['d04', 'Prueba Delta Pedro', 'PedroC', 5, '502'], ['d05', 'Prueba Épsilon Valentina', 'Vale9', 5, '502'],
    ['d06', 'Prueba Zeta Juan David', 'JuanD', 4, '401'], ['d07', 'Prueba Eta Camila', 'CamiCat', 4, '401'], ['d08', 'Prueba Theta Samuel', 'SamiRay', 4, '402'], ['d09', 'Prueba Iota Isabella', 'Isa22', 4, '402'], ['d10', 'Prueba Kappa Mateo', 'MateoZ', 4, '403']];
  E.forEach(e => s.agregarEstudiante(e[0], e[1], e[2], e[3], e[4], '1234'));
  const A = 'Aritmética', T = 'Tecnología';
  const N = (i, sem, av, nota, mat, min, doc) => { const e = E[i], pre = mat === A ? 'mat' : 'tec', g = e[3]; s.agregarNota(e[0], e[2], e[1], e[4], mat, sem, av, nota, `l.semana${sem}_${pre}${g}_p4`, doc); const f = s.hojas[c.__CFG.HOJA_NOTAS].d; f[f.length - 1][c.__N.ULT] = fmt(min); };
  N(0, 1, 100, 4.6, A, 600); N(0, 2, 100, 4.1, A, 400); N(0, 3, 100, 3.8, A, 200); N(0, 4, 65, 3.2, A, 5);
  N(1, 1, 100, 2.4, A, 700); N(1, 2, 45, 1.9, A, 120); N(2, 1, 100, 5.0, A, 900); N(2, 2, 100, 4.8, A, 300); N(2, 3, 100, 4.7, A, 90); N(2, 4, 100, 4.9, A, 30, 5.0);
  N(3, 1, 100, 3.6, T, 800); N(3, 2, 30, 2.8, T, 15); N(4, 1, 100, 4.0, T, 500); N(4, 2, 100, 3.9, T, 250); N(4, 3, 20, 3.0, T, 2);
  N(5, 1, 100, 3.3, A, 1500); N(6, 1, 100, 4.4, A, 60); N(6, 2, 50, 3.1, A, 10); N(7, 1, 40, 2.2, T, 3000); N(8, 1, 100, 4.0, T, 45);
  E.forEach((e, i) => { const f = s.hojas[c.__CFG.HOJA_PERFILES].d; f[i + 1][c.__P.ULT] = fmt([5, 120, 30, 15, 2, 1500, 10, 3000, 45, 99999][i]); });
  s.cacheMem['on:d01'] = '1'; s.cacheMem['on:d05'] = '1';
  [['a5', 'semana4_mat5_p4 abierta', 0, 'd01', 'AnaLuz'], ['a5', 'semana3_mat5_p4 completada', 20, 'd03', 'SofiStar'], ['t5', 'semana2_tec5_p4 abierta', 0, 'd04', 'PedroC']].forEach((a, i) => s.hojas[c.__CFG.HOJA_AVANCES].appendRow([fmt(5 + i * 20), a[3], a[4], a[0], a[1], a[2]]));
};
