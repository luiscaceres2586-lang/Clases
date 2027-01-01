/* PLANTILLA MAESTRA: mejoras de FORMA para todas las clases. Regla en docs/PLANTILLA_MAESTRA.md.
   Para que una mejora llegue a todo el sitio, agregar aquí el nombre del módulo. Nunca módulos de TEMA. */
(function () {
  var FORMA = ['aula-v55', 'aula-v56', 'aula-v57', 'aula-v58', 'aula-contraste', 'arte-arit', 'aula-forma', 'aula-compacto'];
  var yo = document.currentScript; if (!yo || window.__plantilla) return; window.__plantilla = 1;
  var base = yo.src.replace(/plantilla-maestra\.js.*$/, ''), sello = Math.floor(Date.now() / 36e5);
  function cargar() {
    FORMA.forEach(function (n) {
      if (document.querySelector('script[src*="/' + n + '.js"]')) return;
      var s = document.createElement('script'); s.src = base + n + '.js?h=' + sello; s.async = false; document.body.appendChild(s);
    });
  }
  if (document.readyState === 'complete') cargar(); else addEventListener('load', cargar);
})();
