/* Pone en los índices sencillos (crear_indice.py) la misma barra, mapa y selector que en los demás.
   Adapta CURSO, SEMANAS, SES, progreso() e irAClase() a lo que esos tres módulos esperan. */
(function(){
if(typeof SEMANAS==='undefined'||document.getElementById('screen-dashboard'))return;
var D=document,base=D.currentScript.src.replace(/indice-juego\.js.*/,'');
window.INDEX_SEMANAS_META=SEMANAS.map(function(s){return{num:s.n,archivo:s.listo?s.archivo:'',tema:s.titulo,disponible:!!s.listo}});
window.obtenerDataSemana=function(a,n){var v=SES&&window.AulaProgresoV2?AulaProgresoV2.leer(n,SES.grupo,SES.usuario):null;if(v)return{nota:v.nota,porcentajeAvance:v.porcentajeAvance};var p=SES?progreso(n):null;return p?{nota:p.nota||null,porcentajeAvance:p.ok?100:p.pct}:null};
window.abrirSemana=function(n){var s=SEMANAS.filter(function(x){return x.n===n})[0];if(s)irAClase(s)};
window.mostrarToast=function(t){toast(t)};
window.irAlInicioAula=function(){window.AulaFX?AulaFX.ir('../../index.html'):(location.href='../../index.html')};
window.cerrarSesion=function(){['sesion_activa','edu_session','clase_contexto'].forEach(function(k){sessionStorage.removeItem(k)});irAlInicioAula()};
var wrap=D.querySelector('.wrap');if(wrap)wrap.style.display='none';
var dash=D.createElement('div');dash.id='screen-dashboard';
dash.innerHTML='<div class="dash-inner" style="max-width:1300px;margin:0 auto;padding-left:14px;padding-right:14px;display:flex;flex-direction:column;gap:14px">'+
 '<div class="camino-card"><div class="camino-header"></div><div class="camino-scroll-wrap"><div class="camino-scroll"><div class="camino-track" id="camino-general"></div></div></div></div>'+
 '<div id="semanas-grid"><i></i></div></div>'+
 '<div hidden><span id="h-name"></span><span id="h-avatar"></span><span id="h-nota-badge" class="hidden"></span></div>';
D.body.appendChild(dash);
/* casillas del mapa */
var camino=D.getElementById('camino-general'),actual=false,suma=0,cuantas=0;
SEMANAS.forEach(function(s){
  var p=s.listo&&SES?progreso(s.n):null,v2=s.listo&&SES&&window.AulaProgresoV2?AulaProgresoV2.leer(s.n,SES.grupo,SES.usuario):null,c=D.createElement('div');
  if(v2)p={nota:v2.nota||0,pct:v2.porcentajeAvance,ok:v2.completada,curso:!v2.completada};
  var cl=p&&p.ok?(p.nota>=3?'verde':'amarillo'):p?'azul':'gris';
  if(p&&p.nota>0){suma+=p.nota;cuantas++}
  c.className='cam-casilla cam-'+cl;c.setAttribute('role','button');c.tabIndex=0;
  c.innerHTML='<span class="cam-numero">S'+s.n+'</span>';
  if(!actual&&SES&&s.listo&&!(p&&p.ok)){actual=true;c.insertAdjacentHTML('beforeend','<span class="cam-avatar"><img alt="" src="'+avatarSrc(SES.avatar)+'"></span>')}
  c.onclick=function(){irAClase(s)};c.onkeydown=function(e){if(e.key==='Enter'){irAClase(s)}};
  camino.appendChild(c);
});
if(SES){D.getElementById('h-name').textContent=SES.nombreCorto;var im=D.createElement('img');im.alt='';im.src=avatarSrc(SES.avatar);D.getElementById('h-avatar').appendChild(im);
  if(cuantas){var b=D.getElementById('h-nota-badge');b.textContent='⭐ '+(suma/cuantas).toFixed(1);b.classList.remove('hidden')}}
['mapa-niveles.js?v=6','selector-niveles.js?v=3','barra-curso.js?v=20261217c'].forEach(function(f){var s=D.createElement('script');s.src=base+f;s.async=false;D.body.appendChild(s)});
if(AVISO)toast(AVISO);
addEventListener('pageshow',function(e){if(e.persisted)location.reload()});
})();
