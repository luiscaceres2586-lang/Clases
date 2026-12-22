/* Mapa de misiones estilo videojuego. Solo cambia la apariencia: lee lo que ya pinta renderCaminoGeneral(). */
(function(){
var D=document,cont=D.getElementById('camino-general');if(!cont)return;
var card=cont.closest('.camino-card'),R=(D.currentScript.src.split('js/')[0]),tec=/tecnologia/i.test(location.pathname);
var st=D.createElement('style');st.textContent=`
.camino-card.mn{border:4px solid #fff!important;border-radius:22px!important;padding:10px 12px!important;background:${tec?'#1583d6':'#1f9d55'}!important;box-shadow:0 6px 0 ${tec?'#0b5a99':'#11703a'}!important}
.mn .camino-header{display:none!important}
.mn-hud{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 8px}
.mn-barra{flex:1;min-width:180px;height:24px;border-radius:99px;background:#062046;border:3px solid #fff;overflow:hidden;position:relative}
.mn-barra i{display:block;height:100%;width:0;background:linear-gradient(90deg,#22c55e,#a3e635,#facc15);transition:width 1.2s}
.mn-barra b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:.8rem;color:#fff;text-shadow:0 1px 3px #000,0 0 3px #000}
.mn-dato{padding:2px 12px;border-radius:99px;background:#fff;color:#15175a;font-weight:900;font-size:.9rem}
.mn .camino-scroll-wrap{border-radius:16px;overflow:hidden;background:url(${R}imagenes/interfaz/mapa/fondo_${tec?'t':'a'}.webp) center/cover}
.mn .cam-arrow{display:none!important}
.mn .camino-scroll{overflow-x:auto;scrollbar-width:none;margin:0!important;padding:0!important}.mn .camino-scroll::-webkit-scrollbar{display:none}
.mn .camino-track{display:flex;width:100%;min-width:640px;padding:30px 6px 8px!important;justify-content:space-between;align-items:center}
.mn .cam-linea,.mn .cam-emoji,.mn .cam-nota{display:none!important}
.mn .cam-casilla{position:relative;flex:1 1 0;min-width:0;max-width:110px;width:auto!important;height:96px!important;margin:0!important;padding:0!important;border:0!important;border-radius:14px!important;background:center top/contain no-repeat!important;box-shadow:none!important;overflow:visible!important;display:block;cursor:pointer;translate:0 6px;transition:scale .2s}
.mn .cam-casilla::before,.mn .cam-casilla::after{display:none}
.mn .cam-casilla.mn-alto{translate:0 -6px}.mn .cam-casilla:hover{scale:1.15;z-index:3}
.mn .mn-isla{position:absolute;left:4%;top:0;width:92%;height:74px;object-fit:contain;filter:drop-shadow(0 5px 4px #0007)}
.mn .cam-gris .mn-isla{filter:saturate(.35) brightness(.92) drop-shadow(0 5px 4px #0007)}
.mn .mn-cri{position:absolute;right:14%;top:-6px;height:32px;filter:drop-shadow(0 0 7px #fff)}
.mn .cam-numero{position:absolute;left:50%;top:38px;translate:-50% 0;z-index:2;font-size:.85rem!important;font-weight:900!important;color:#fff!important;padding:0 8px;border-radius:99px;border:2px solid #fff;background:#475569;line-height:1.5}
.mn .cam-verde .cam-numero{background:#16a34a}.mn .cam-amarillo .cam-numero{background:#e8590c}.mn .cam-azul .cam-numero{background:#2563eb}
.mn-est{position:absolute;bottom:0;left:50%;translate:-50% 0;white-space:nowrap;font-size:.95rem;color:#ffffff99;text-shadow:0 1px 3px #000}
.mn-est em{font-style:normal;color:#ffd400}
.mn .mn-actual .mn-isla{filter:drop-shadow(0 0 8px #ffd400) drop-shadow(0 0 16px #ffd400)}
.mn .cam-avatar{position:absolute!important;top:-24px!important;left:50%!important;translate:-50% 0;z-index:4;width:36px!important;height:36px!important;border:0!important;background:none!important;overflow:visible!important}
.mn .cam-avatar img{width:34px!important;height:34px!important;border-radius:50%;border:3px solid #ffd400;box-shadow:0 0 10px #ffd400}
.mn-meta{flex:none;width:66px;margin-left:4px;filter:drop-shadow(0 0 12px #ffd400)}.mn-meta.no{filter:drop-shadow(0 4px 4px #0007)}
@keyframes mnFlota{50%{translate:0 -5px}}@keyframes mnSalta{50%{translate:-50% -6px}}
@media(prefers-reduced-motion:no-preference){.mn .mn-isla{animation:mnFlota 3s ease-in-out infinite}.mn .mn-alto .mn-isla{animation-delay:-1.5s}.mn .cam-avatar{animation:mnSalta 1.2s ease-in-out infinite}}
.mn .cam-casilla{height:124px!important}
.mn-info{position:absolute;left:50%;bottom:0;translate:-50% 0;width:78px;display:flex;flex-direction:column;align-items:center;gap:2px;z-index:2}
.mn-info b{font-size:1.15rem;font-weight:900;line-height:1.2;padding:0 10px;border-radius:99px;border:2px solid #fff;background:#64748b;color:#fff;box-shadow:0 2px 4px #0006}
.mn-info.fin b{background:#16a34a}.mn-info.par b{background:#e8590c}
.mn-info>span{position:relative;width:100%;height:15px;border-radius:99px;background:#062046cc;border:1.5px solid #fff;overflow:hidden}
.mn-info i{position:absolute;left:0;top:0;bottom:0;background:#22c55e}
.mn-info small{position:absolute;inset:0;font-size:.68rem;font-weight:900;color:#fff;line-height:12px;text-align:center;text-shadow:0 1px 2px #000}
body.mn-claro{background:#cdeeff!important}
body.mn-claro::before,body.mn-claro::after,body.mn-claro #starfield,body.mn-claro .nebula-blob,body.mn-claro .bg-planet{display:none!important}
body.mn-claro #main-wrap{padding-top:0!important}`;
D.head.appendChild(st);card.classList.add('mn');
var hud=D.createElement('div');hud.className='mn-hud';hud.innerHTML='<div class="mn-barra" role="progressbar" aria-label="Avance del período" aria-valuemin="0" aria-valuemax="100"><i></i><b></b></div><span class="mn-dato"></span><span class="mn-dato"></span>';
card.querySelector('.camino-header').after(hud);
function pintar(){
  var n=cont.querySelectorAll('.cam-casilla');if(!n.length||cont.querySelector('.mn-meta'))return;
  var ok=0,estrellas=0,actual=null;
  [].forEach.call(n,function(c,i){if(i%2)c.classList.add("mn-alto");
    var is=D.createElement('img');is.className='mn-isla';is.alt='';is.src=R+'imagenes/interfaz/mapa/isla'+(i%5)+'.webp';c.prepend(is);
    if(c.classList.contains('cam-verde')){var cr=D.createElement('img');cr.className='mn-cri';cr.alt='';cr.src=R+'imagenes/interfaz/mapa/cristal.webp';c.appendChild(cr)}
    var t=c.querySelector('.cam-nota'),v=t?parseFloat(t.textContent.replace(/[^0-9.]/g,'')):0,e=v>=4.5?3:v>=3.8?2:v>=3?1:0;
    if(c.classList.contains('cam-verde'))ok++;estrellas+=e;
    var num=parseInt(c.querySelector('.cam-numero').textContent.replace(/\D/g,'')),d=null;d=window.AulaProgresoV2?AulaProgresoV2.semana(num):null;
    var nota=d&&d.nota!=null?parseFloat(d.nota)||0:v,av=d?Math.max(0,Math.min(100,parseInt(d.porcentajeAvance)||0)):0,fin=av>=100;
    var info=D.createElement('span');info.className='mn-info'+(nota>0?(fin?' fin':' par'):'');
    var nt=D.createElement('b');nt.textContent=nota>0?nota.toFixed(1):'—';var br=D.createElement('span'),fi=D.createElement('i'),tx=D.createElement('small');fi.style.width=av+'%';tx.textContent=av+'%';br.appendChild(fi);br.appendChild(tx);info.appendChild(nt);info.appendChild(br);c.appendChild(info);
    c.title='Semana '+num+': '+(nota>0?'nota '+(fin?'final ':'parcial ')+nota.toFixed(1):'sin nota')+', avance '+av+'%';c.setAttribute('aria-label',c.title);
    if(c.querySelector('.cam-avatar'))actual=c;});
  if(actual)actual.classList.add('mn-actual');
  var m=D.createElement('img');m.className='mn-meta'+(ok<n.length?' no':'');m.alt='Cofre del final del período';m.src=R+'imagenes/interfaz/mapa/cofre_'+(ok<n.length?'c':'a')+'.webp';cont.appendChild(m);
  var p=Math.round(ok*100/n.length),b=hud.querySelector('.mn-barra');b.setAttribute('aria-valuenow',p);
  b.querySelector('i').style.width=p+'%';b.querySelector('b').textContent='🗺️ Llevas '+p+'% · '+ok+' de '+n.length+' niveles';
  var d=hud.querySelectorAll('.mn-dato');d[0].textContent='⭐ '+estrellas+' / '+n.length*3;d[1].textContent=p===100?'🏆 ¡Período completo!':'🎯 Faltan '+(n.length-ok);
}
/* sin franja vacía: el contenido empieza justo debajo de la barra superior */
var dash=D.getElementById('screen-dashboard');
function ajustar(){
  var ve=dash&&!dash.classList.contains('hidden');D.body.classList.toggle('mn-claro',!!ve);if(!ve)return;
  var abajo=0;['aula-ctx','app-header'].forEach(function(i){var e=D.getElementById(i);if(e&&e.offsetHeight&&getComputedStyle(e).position==='fixed')abajo=Math.max(abajo,e.getBoundingClientRect().bottom)});
  if(abajo&&!D.getElementById('bc'))dash.style.setProperty('padding-top',Math.max(0,Math.round(abajo-(dash.getBoundingClientRect().top+scrollY)))+'px','important');
}
if(dash){new MutationObserver(ajustar).observe(dash,{attributes:true,attributeFilter:['class']});addEventListener('resize',ajustar);setInterval(ajustar,700);ajustar()}
new MutationObserver(pintar).observe(cont,{childList:true});pintar();
})();
