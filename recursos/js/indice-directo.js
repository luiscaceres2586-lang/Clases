/* Índice del curso sin pantallas de bienvenida: entra directo al mapa con la sesión del Aula. */
(function(){
var D=document;
/* también se lee el avance de las clases del motor nuevo (Tecnología) */
(function(){var o=window.leerProgresoUniversal;if(typeof o!=='function'||!window.AulaProgresoV2)return;
 function norm(t){return String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim().replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'')}
 window.leerProgresoUniversal=function(pk,nombre){var r=o(pk,nombre);if(r&&r.nota!=null&&r._formato!=='C')return r;
  var S=window.sesionActiva||{},m=String(pk).match(/_s(\d+)$/),usr=(nombre===S.nombre||!nombre)?S.usuario:norm(nombre);
  var v=m&&usr?AulaProgresoV2.leer(+m[1],S.grupo,usr):null;return v||r}})();
/* sin la espera de «Viajando hacia tu galaxia…» */
window.mostrarBienvenida=function(){mostrarDashboard()};
/* salir lleva a la portada, no al selector de grado */
window.cerrarSesion=function(){['sesion_activa','edu_session','clase_contexto'].forEach(function(k){sessionStorage.removeItem(k)});sesionActiva=null;irAlInicioAula()};
if(typeof sesionActiva!=='undefined'&&sesionActiva){document.documentElement.classList.add('indice-listo');return}
/* sin sesión válida: a la portada; con sesión de otro grado: aviso amable */
var a=null;try{a=window.AulaSync&&AulaSync.activo&&AulaSync.sesion()}catch(e){}
if(!a){location.replace('../../index.html');return}
var m=D.createElement('div');m.style.cssText='position:fixed;inset:0;z-index:99999;display:grid;place-items:center;padding:20px;background:linear-gradient(180deg,#2f8cff,#9fdcff)';
m.innerHTML='<div style="max-width:420px;text-align:center;background:#fff;border:5px solid #ffd54a;border-radius:26px;padding:24px;font-family:Nunito,system-ui,sans-serif;color:#14235c;box-shadow:0 10px 0 #1577c4"><div style="font-size:3rem">🧭</div><h2 style="margin:6px 0">Esta clase es de otro grado</h2><p style="font-weight:700">Entraste como '+(a.apodo||a.nombre||'estudiante')+' (grupo '+a.grupo+'). Elige tu grado en la portada.</p><button id="idv" style="font:900 1.1rem Nunito,system-ui;padding:12px 22px;border:0;border-radius:16px;background:linear-gradient(180deg,#ffd84a,#ff9d00);box-shadow:0 5px 0 #b86a00;cursor:pointer">🏠 Ir a la portada</button></div>';
D.body.appendChild(m);D.getElementById('idv').onclick=irAlInicioAula;
})();
