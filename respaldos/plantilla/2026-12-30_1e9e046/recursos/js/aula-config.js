/* ===========================================================================
   CONFIGURACIÓN DEL AULA · Profe Luis  (lo único que cambias al avanzar de período)
   PERIODO_ACTUAL   → período en curso (1, 2, 3 o 4) · 2027 empieza en el 1. Se resalta en la portada y avisa
                      en rojo si un estudiante abre una clase de otro período.
   PERIODOS_LISTOS  → períodos que ya tienen clases publicadas (los demás dicen «Pronto»).
   AVATARES         → cuántos avatares se ofrecen (8 o 10). Súbelo a 10 SOLO después de volver a
                      implementar servidor/Code.gs (ya trae AVATARES: 10), si no el servidor los rechaza.
   =========================================================================== */
/* API_URL → dirección del servidor de Google (la usa el panel del docente). Debe ser la misma de index.html */
window.AULA_CONFIG = { PERIODO_ACTUAL: 1, PERIODOS_LISTOS: [1, 4], AVATARES: 8, API_URL: 'https://script.google.com/macros/s/AKfycbyzyANDVQFpH5RKlsCi-6H0ghFV78caxkGYLTmDS5EdkwAgRnpOymJZ0g7vBjcfyJIOUA/exec' };

/* ===========================================================================
   PERÍODOS DESDE EL PANEL DEL DOCENTE (pestaña «⚙️ Períodos»)
   El período activo y los períodos abiertos se guardan en el servidor. Cada equipo los recuerda (para que
   funcione aunque se vaya el internet) y los vuelve a consultar cada 10 minutos. Si el docente no ha
   configurado nada, se usan los valores de arriba. Un período cerrado muestra un candado a los estudiantes
   (es un bloqueo de pantalla para ordenar el trabajo, no un sistema de seguridad).
   =========================================================================== */
(function () { if (window.AULA_FAMILIAS) return;
  var C = window.AULA_CONFIG, KP = 'aula_periodos', KT = 'aula_periodos_t';
  function leer() { try { var s = JSON.parse(localStorage.getItem(KP) || 'null'); return s && s.activo >= 1 && s.activo <= 4 && s.abiertos ? s : null; } catch (e) { return null; } }
  var cache = leer();
  if (cache) { C.PERIODO_ACTUAL = cache.activo; C.PERIODOS_ABIERTOS = cache.abiertos; }
  function esDocente() { try { return +localStorage.getItem('aula_vista_docente') > Date.now(); } catch (e) { return false; } }
  /* consulta al servidor (como mucho cada 10 minutos) */
  if (C.API_URL && /^https?:/.test(location.protocol) && window.fetch) {
    var t = 0; try { t = +localStorage.getItem(KT) || 0; } catch (e) {}
    if (Date.now() - t > 600000 && navigator.onLine !== false) {
      fetch(C.API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ accion: 'estado' }) })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          try { localStorage.setItem(KT, String(Date.now())); } catch (e) {}
          if (!j || !j.ok || !j.periodos) return;
          var nuevo = JSON.stringify(j.periodos), viejo = ''; try { viejo = JSON.stringify(leer()); } catch (e) {}
          if (nuevo === viejo) { try { sessionStorage.removeItem('aula_per_recarga'); } catch (e) {} return; }
          try { localStorage.setItem(KP, nuevo); } catch (e) {}
          /* solo la portada se recarga sola (en una clase no se interrumpe el trabajo del estudiante) */
          if (document.getElementById('opsPer') && !sessionStorage.getItem('aula_per_recarga')) { try { sessionStorage.setItem('aula_per_recarga', '1'); } catch (e) {} location.reload(); }
        }).catch(function () {});
    }
  }
  /* candado: clases de un período cerrado */
  var m = /periodo-(\d)\//.exec(location.pathname), AB = C.PERIODOS_ABIERTOS;
  if (m && AB && AB.indexOf(+m[1]) < 0 && !esDocente()) {
    var base = ''; try { var cs = document.currentScript; base = cs && cs.src ? cs.src.split('recursos/')[0] : ''; } catch (e) {}
    function poner() {
      if (document.getElementById('aula-candado')) return;
      var d = document.createElement('div'); d.id = 'aula-candado';
      d.style.cssText = 'position:fixed;inset:0;z-index:2147483647;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:24px;text-align:center;color:#fff;font-family:"Trebuchet MS",system-ui,sans-serif;background:linear-gradient(160deg,#0b1a5c,#1d3fae)';
      d.innerHTML = '<img src="' + base + 'recursos/imagenes/personajes/personajes_boli-duerme.png" alt="" style="height:190px;width:auto;filter:drop-shadow(0 10px 14px rgba(0,0,0,.4))">' +
        '<h1 style="margin:0;font-size:1.7rem">🔒 El período ' + m[1] + ' está cerrado por ahora</h1>' +
        '<p style="margin:0;max-width:30em;font-weight:700;font-size:1.05rem">Tu profe lo abrirá cuando toque. Ahora vamos en el <b>período ' + C.PERIODO_ACTUAL + '</b>.</p>' +
        '<a href="' + base + 'index.html" style="margin-top:8px;background:#ffd23f;color:#3b2a00;font-weight:900;border-radius:999px;padding:12px 26px;text-decoration:none;box-shadow:0 5px 0 #b57e00">🏠 Volver al inicio</a>';
      (document.body || document.documentElement).appendChild(d);
      try { document.documentElement.style.overflow = 'hidden'; } catch (e) {}
    }
    if (document.body) poner(); else document.addEventListener('DOMContentLoaded', poner);
    setInterval(poner, 1500);
  }
})();

/* Cierre general de sesiones (aula-cierre.js), en todo el sitio. */
(function () { if (window.AULA_FAMILIAS) return; try { var yo = document.currentScript; if (!yo) return; var s = document.createElement('script'); s.src = yo.src.replace(/aula-config\.js.*$/, 'aula-cierre.js?v=1'); document.head.appendChild(s); } catch (e) {} })();
/* Plantilla maestra: mejoras de forma en todas las clases semanales. */
(function () { try { var yo = document.currentScript; if (!yo || !/semana\d+_/.test(location.pathname)) return; var s = document.createElement('script'); s.src = yo.src.replace(/aula-config\.js.*$/, 'plantilla-maestra.js?h=' + Math.floor(Date.now() / 36e5)); document.head.appendChild(s); } catch (e) {} })();
/* Buzón del profe: se carga en la portada y en todas las clases (aula-buzon.js). No se carga en el panel del docente. */
(function () { if (window.AULA_FAMILIAS) return;
  try {
    if (/\/docente\//.test(location.pathname)) return;
    var cs = document.currentScript; if (!cs || !cs.src) return;
    var s = document.createElement('script'); s.src = cs.src.replace(/aula-config\.js.*$/, 'aula-buzon.js?v=20261219b'); s.async = true;
    (document.head || document.documentElement).appendChild(s);
  } catch (e) {}
})();

/* Preguntas falladas (aula-errores.js): se carga en las clases. */
(function () { try { var yo = document.currentScript; if (!yo || !/\/periodo-\d\//.test(location.pathname)) return; var s = document.createElement('script'); s.src = yo.src.replace(/aula-config\.js.*$/, 'aula-errores.js?v=1'); document.head.appendChild(s); } catch (e) {} })();
