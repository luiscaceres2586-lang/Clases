/* ===========================================================================
   AULA · NOTAS  v1  (Profe Luis · Colegio Simón Bolívar)
   Una sola fuente para «la nota que lleva» el estudiante, usada por la portada,
   los índices y el selector de semanas.

   De dónde sale la nota (en este orden de confianza):
     1. OFICIAL  → hoja «Notas y avance» del servidor (acción notasPropias): incluye el ajuste del docente.
     2. LOCAL    → lo que las clases guardan en este equipo (claves «{area}_{grado}_{grupo}_p{periodo}_s{n}_{usuario}_data»).
   Siempre se muestra la mejor de las dos (la nota nunca baja por un equipo atrasado).

   API:  AulaNotas.semanas({area,grado,periodo})  → [{area,grado,periodo,semana,nota,avance,final,docente}]
         AulaNotas.resumen({area,grado,periodo})  → {n, finales, prom, semanas}
         AulaNotas.traer({min})                   → pide al servidor las notas oficiales (con tope de frecuencia)
         AulaNotas.escuchar(fn)                   → fn() cada vez que algo cambia
   Nunca lanza errores: si algo falla, devuelve lo que haya en el equipo.
   =========================================================================== */
(function () {
  'use strict';
  var KS = 'aula_sesion_v1', KO = 'aula_notas_oficiales';
  function leer(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function ses() { try { var s = JSON.parse(leer(KS)); return (s && s.token && s.api) ? s : null; } catch (e) { return null; } }
  function normal(t) { return String(t || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '_'); }
  var RB = /^(mat|tec)_(\d)_([A-Za-z0-9]+)_p(\d)_s(\d+)_(.+)_(data|resumen)$/, RA = /^(mat|tec)_(\d)_([A-Za-z0-9]+)_p(\d)_s(\d+)_(data|resumen)$/;

  function fila(o) {
    if (!o || typeof o !== 'object') return null;
    var p = o.porcentajeAvance != null ? o.porcentajeAvance : o.porcentaje, av = Math.max(0, Math.min(100, parseInt(p, 10) || 0));
    var nota = Math.max(0, Math.min(5, parseFloat(String(o.nota == null ? '' : o.nota).replace(',', '.')) || 0));      // «4,5» también vale
    if (!nota && !av && !o.completada) return null;
    return { nota: nota, avance: o.completada ? 100 : av };
  }
  function mejor(a, b) {            // el de más avance; a igual avance, el de más nota
    if (!a) return b; if (!b) return a;
    if (b.avance !== a.avance) return b.avance > a.avance ? b : a;
    return b.nota > a.nota ? b : a;
  }
  function id(x) { return x.area + '|' + x.grado + '|' + x.periodo + '|' + x.semana; }

  function locales() {
    var s = ses(), out = {};
    if (!s) return out;
    var u = normal(s.nombre || s.apodo), u2 = normal(s.apodo);
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i), m = RB.exec(k), r = null, base = null;
        if (m && (m[6] === u || m[6] === u2)) { try { r = fila(JSON.parse(leer(k))); } catch (e) {} base = m; }
        else if ((m = RA.exec(k))) { try { var o = JSON.parse(leer(k)); r = fila(o && (o[u] || o[u2])); } catch (e) {} base = m; }
        if (!r || !base) continue;
        var it = { area: base[1], grado: +base[2], periodo: +base[4], semana: +base[5], nota: r.nota, avance: r.avance, docente: null };
        out[id(it)] = mejor(out[id(it)], it);
      }
    } catch (e) {}
    return out;
  }
  function oficiales() { try { var o = JSON.parse(leer(KO)); return (o && o.uid === (ses() || {}).id && Array.isArray(o.notas)) ? o.notas : []; } catch (e) { return []; } }

  function semanas(f) {
    f = f || {};
    var L = locales(), res = {}, k;
    for (k in L) res[k] = L[k];
    oficiales().forEach(function (o) {
      var dc = (o.docente != null && isFinite(Number(o.docente))) ? Number(o.docente) : null;
      /* la nota del docente manda; si no hay, la que envió la clase (nunca un 0 por una fórmula de la hoja sin calcular) */
      var nv = dc != null ? dc : (parseFloat(o.nota) > 0 ? parseFloat(o.nota) : (parseFloat(o.final) || 0));
      var it = { area: o.area, grado: +o.grado, periodo: +o.periodo, semana: +o.semana, nota: Math.max(0, Math.min(5, nv)), avance: Math.max(0, Math.min(100, parseInt(o.avance, 10) || 0)), docente: dc };
      var previo = res[id(it)];
      if (!previo) { res[id(it)] = it; return; }
      /* la oficial manda en la nota (puede traer el ajuste del docente); el avance es el mayor de los dos */
      it.avance = Math.max(it.avance, previo.avance);
      if (o.docente == null && previo.nota > it.nota) it.nota = previo.nota;
      res[id(it)] = it;
    });
    var out = [];
    for (k in res) {
      var x = res[k];
      if ((f.area && x.area !== f.area) || (f.grado && x.grado !== +f.grado) || (f.periodo && x.periodo !== +f.periodo)) continue;
      x.final = x.avance >= 100; out.push(x);
    }
    out.sort(function (a, b) { return a.periodo - b.periodo || a.area.localeCompare(b.area) || a.grado - b.grado || a.semana - b.semana; });
    return out;
  }
  function resumen(f) {
    var L = semanas(f), con = L.filter(function (x) { return x.nota > 0; });
    var suma = con.reduce(function (t, x) { return t + x.nota; }, 0);
    return { n: con.length, finales: L.filter(function (x) { return x.final; }).length, prom: con.length ? suma / con.length : 0, semanas: L };
  }

  /* ---------- servidor ---------- */
  var ultimo = 0, enCurso = null, oyentes = [];
  function avisar() { oyentes.forEach(function (fn) { try { fn(); } catch (e) {} }); try { window.dispatchEvent(new CustomEvent('aula-notas')); } catch (e) {} }
  function parseClave(c) {
    var m = /semana(\d+)_(mat|tec)(\d)_p(\d)/.exec(String(c)); return m ? { semana: +m[1], area: m[2], grado: +m[3], periodo: +m[4] } : null;
  }
  function traer(op) {
    op = op || {}; var s = ses();
    if (!s) return Promise.resolve(false);
    if (enCurso) return enCurso;
    if (Date.now() - ultimo < (op.min != null ? op.min : 30000)) return Promise.resolve(false);
    ultimo = Date.now();
    var ctrl = ('AbortController' in window) ? new AbortController() : null, tm = setTimeout(function () { if (ctrl) ctrl.abort(); }, 8000);
    enCurso = fetch(s.api, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ accion: 'notasPropias', token: s.token }), signal: ctrl ? ctrl.signal : undefined })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        clearTimeout(tm);
        if (!j || j.ok !== true) return false;                              // servidor anterior sin esta acción: se usa lo local
        var notas = [];
        (j.notas || []).forEach(function (n) { var c = parseClave(n.clave); if (c) notas.push({ area: c.area, grado: c.grado, periodo: c.periodo, semana: c.semana, nota: n.nota, final: n.final, docente: n.docente, avance: n.avance }); });
        try { localStorage.setItem(KO, JSON.stringify({ t: Date.now(), uid: s.id, notas: notas })); } catch (e) {}
        avisar(); return true;
      })
      .catch(function () { clearTimeout(tm); ultimo = Date.now() - 20000; return false; })   // si falla, se reintenta pronto
      .then(function (v) { enCurso = null; return v; });
    return enCurso;
  }
  function escuchar(fn) { if (typeof fn === 'function') oyentes.push(fn); }
  window.addEventListener('storage', function () { avisar(); });
  window.addEventListener('aula-sync-actualizado', function () { avisar(); });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') { avisar(); traer({ min: 30000 }); } });
  window.addEventListener('pageshow', function () { avisar(); });
  window.AulaNotas = { semanas: semanas, resumen: resumen, traer: traer, escuchar: escuchar, version: 2 };
})();
