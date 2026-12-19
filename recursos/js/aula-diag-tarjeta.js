/* ===========================================================================
   TARJETA DEL DIAGNÓSTICO en el índice de cada curso (período 1).
   Se coloca justo encima de las semanas: «Misión Explorador». Muestra si el estudiante ya lo hizo.
   El enlace sale del nombre de la página: index_tecnologia4_p1.html → diagnostico_tec4_p1.html
   =========================================================================== */
(function () {
  'use strict';
  var m = /index_(aritmetica|tecnologia)(\d)_p(\d)\.html/.exec(location.pathname); if (!m) return;
  var area = m[1] === 'aritmetica' ? 'mat' : 'tec', grado = m[2], per = m[3], materia = m[1] === 'aritmetica' ? 'Aritmética' : 'Tecnología';
  if (per !== '1') return;                                   // por ahora solo existe el diagnóstico de inicio de año (período 1)
  var archivo = 'diagnostico_' + area + grado + '_p' + per + '.html', id = 'diag_' + area + grado + '_p' + per;
  function norm(t) { return String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, ''); }
  function estado() {
    var s = null; try { s = JSON.parse(localStorage.getItem('aula_sesion_v1') || 'null'); } catch (e) { }
    if (!s || !s.token) return 'nuevo';
    try { var d = JSON.parse(localStorage.getItem('aula_diag_' + id + '_' + norm((s.nombre || s.apodo) + '_' + (s.grupo || ''))) || 'null'); if (d && d.enviado) return 'hecho'; if (d && d.resp && Object.keys(d.resp).length) return 'curso'; } catch (e) { }
    return 'nuevo';
  }
  function poner() {
    var destino = document.getElementById('grid') || document.getElementById('semanas-grid'); if (!destino || document.getElementById('diag-tarjeta')) return;
    var e = estado(), a = document.createElement('a'); a.id = 'diag-tarjeta'; a.href = archivo;
    a.style.cssText = 'display:flex;align-items:center;gap:14px;margin:0 0 14px;padding:12px 16px;border-radius:22px;text-decoration:none;color:#fff;border:4px solid #ffb800;background:linear-gradient(120deg,#5b21b6,#2563eb);box-shadow:0 8px 22px rgba(20,10,80,.35);font-family:inherit';
    var im = document.createElement('img'); im.src = '../../recursos/imagenes/guias/sakura-saludo.webp'; im.alt = ''; im.style.cssText = 'height:84px;width:auto;flex:none;filter:drop-shadow(0 4px 6px rgba(0,0,0,.4))';
    var tx = document.createElement('div'); tx.style.cssText = 'flex:1;min-width:0';
    var t1 = document.createElement('div'); t1.style.cssText = 'font-weight:900;font-size:1.2rem;line-height:1.15'; t1.textContent = '🧭 Misión Explorador · ' + materia + ' ' + grado + '°';
    var t2 = document.createElement('div'); t2.style.cssText = 'font-weight:700;opacity:.92;margin-top:2px'; t2.textContent = e === 'hecho' ? '✅ ¡Ya completaste tu diagnóstico! Mira de nuevo tu carta de explorador.' : e === 'curso' ? '📌 Lo dejaste a medias. ¡Sigue donde quedaste!' : 'Antes de la semana 1: cuéntame qué te gusta y qué recuerdas. ¡Son juegos y no tiene nota!';
    var b = document.createElement('span'); b.style.cssText = 'flex:none;background:linear-gradient(180deg,#22c55e,#15803d);border:3px solid #fff;border-radius:999px;padding:8px 16px;font-weight:900;white-space:nowrap'; b.textContent = e === 'hecho' ? 'Ver mi carta' : e === 'curso' ? 'Continuar' : '¡Empezar!';
    tx.appendChild(t1); tx.appendChild(t2); a.appendChild(im); a.appendChild(tx); a.appendChild(b); destino.parentNode.insertBefore(a, destino);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', poner); else poner();
  setTimeout(poner, 800);
})();
