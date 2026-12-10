/* Aula calma · contador «Slide x / N» entre Anterior y Siguiente (clases del motor v43). Solo muestra; no cambia nada de la clase. */
(function () {
  'use strict';
  function pinta() {
    var n = document.getElementById('btn-next'), A = window.CLASE_API;
    if (!n || !A || !A.SL || !A.estado) return;
    var s = document.getElementById('cq-contador');
    if (!s) { s = document.createElement('span'); s.id = 'cq-contador'; n.parentNode.insertBefore(s, n); }
    try { s.textContent = 'Slide ' + (A.estado().slide + 1) + ' / ' + A.SL.length; } catch (e) {}
  }
  function init() {
    pinta();
    var st = document.getElementById('stage');
    if (st && window.MutationObserver) new MutationObserver(pinta).observe(st, { attributes: true, childList: true });
    document.addEventListener('click', function () { setTimeout(pinta, 80); }, true);
    setInterval(pinta, 1500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else setTimeout(init, 300);
})();
