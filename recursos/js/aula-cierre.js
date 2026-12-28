/* Cierre general de sesiones pedido por el docente (requiere el servidor actualizado). */
(function () {
  var K = 'aula_sesion_v1';
  if (window.__aulaCierre || /\/docente\//.test(location.pathname)) return; window.__aulaCierre = 1;
  function mirar() {
    var s; try { s = JSON.parse(localStorage.getItem(K) || 'null'); } catch (e) { return; }
    if (!s || !s.token || !s.api) return;
    fetch(s.api, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ accion: 'cierre' }) })
      .then(function (r) { return r.json(); }).then(function (j) {
        if (!j.ok || !j.cierre) return;
        var exp = Number(atob(s.token.split('.')[0].replace(/-/g, '+').replace(/_/g, '/')).split('.')[1]);
        if (exp - j.dias * 86400 >= j.cierre) return;
        try { if (typeof save === 'function') save(); } catch (e) {}
        var envio = window.AulaSync && AulaSync.empujar ? AulaSync.empujar() : null;
        Promise.race([envio, new Promise(function (ok) { setTimeout(ok, 6000); })]).catch(function () {}).then(function () {
          try { studentName = ''; } catch (e) {}
          Object.keys(localStorage).forEach(function (k) { if (k === K || /_current_(student|grupo)$/.test(k)) localStorage.removeItem(k); });
          sessionStorage.clear();
          var p = location.pathname.match(/periodo-\d\/[^/]+\//);
          if (p) location.replace('../../index.html'); else location.reload();
        });
      }).catch(function () {});
  }
  setTimeout(mirar, 3000); setInterval(mirar, 45000);
})();
