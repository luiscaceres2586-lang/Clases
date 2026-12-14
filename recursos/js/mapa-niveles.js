/* Mapa de misiones estilo videojuego. Solo cambia la apariencia: lee lo que ya pinta renderCaminoGeneral(). */
(function(){
var D=document,cont=D.getElementById('camino-general');if(!cont)return;
var card=cont.closest('.camino-card'),R=(D.currentScript.src.split('js/')[0]),tec=/tecnologia/i.test(location.pathname);
var st=D.createElement('style');st.textContent=`
.camino-card.mn{--c1:${tec?'#22d3ee':'#ffb627'};--c2:${tec?'#2563eb':'#f4631e'};position:relative;overflow:hidden;border:4px solid var(--c1)!important;border-radius:28px!important;
 background:radial-gradient(circle at 15% 0,${tec?'#1c5fa8':'#3f7a3a'} 0,transparent 45%),radial-gradient(circle at 90% 100%,#6d2fb8 0,transparent 50%),#14134a!important;box-shadow:0 8px 0 #07072a,0 0 34px ${tec?'#22d3ee55':'#ffb62755'}!important}
.mn .sec-title{font-size:1.35rem!important;text-shadow:0 3px 0 #000a}
.mn-hud{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin:12px 0 2px}
.mn-barra{flex:1;min-width:200px;height:28px;border-radius:99px;background:#05062a;border:3px solid #fff;overflow:hidden;position:relative}
.mn-barra i{display:block;height:100%;width:0;background:linear-gradient(90deg,#22c55e,#a3e635,#facc15);transition:width 1.2s cubic-bezier(.2,.9,.3,1)}
.mn-barra i::after{content:"";display:block;height:100%;background:repeating-linear-gradient(45deg,#fff3 0 10px,transparent 10px 20px);animation:mnRaya 1s linear infinite}
.mn-barra b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:.9rem;color:#fff;text-shadow:0 1px 3px #000,0 0 3px #000}
.mn-dato{padding:5px 14px;border-radius:99px;background:linear-gradient(180deg,#fff,#dbe4ff);color:#15175a;font-weight:900;box-shadow:0 4px 0 #6c74b8}
.mn .camino-track{padding:88px 34px 72px!important;align-items:center;min-width:max-content;width:100%;justify-content:space-between}
.mn .cam-casilla{position:relative;flex:none;width:92px!important;height:92px!important;border-radius:50%;border:5px solid #fff!important;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:visible!important;cursor:pointer;transition:scale .2s;translate:0 22px}
.mn .cam-casilla.mn-alto{translate:0 -22px}
.mn .cam-casilla:hover{scale:1.14;z-index:3}
.mn .cam-casilla::before{content:"";position:absolute;inset:6px 14px auto;height:24px;border-radius:50%;background:#fff6}
.mn .cam-verde{background:linear-gradient(180deg,#4ade80,#0f8a47)!important;box-shadow:0 9px 0 #075c2e,0 0 22px #4ade80aa!important}
.mn .cam-amarillo{background:linear-gradient(180deg,#fde047,#e58a00)!important;box-shadow:0 9px 0 #8a5000,0 0 18px #fde04788!important}
.mn .cam-azul{background:linear-gradient(180deg,#67e8f9,#1d6fe0)!important;box-shadow:0 9px 0 #0e3f8c,0 0 22px #67e8f9aa!important}
.mn .cam-gris{background:linear-gradient(180deg,#8f93c4,#454873)!important;box-shadow:0 9px 0 #23254a!important}
.mn .cam-emoji{font-size:2.1rem!important;line-height:1;position:relative;filter:drop-shadow(0 3px 2px #0007)}
.mn .cam-numero{font-size:.95rem!important;font-weight:900!important;color:#fff!important;text-shadow:0 2px 2px #000;position:relative}
.mn .cam-nota{position:absolute;top:auto!important;bottom:-52px!important;left:50%;right:auto!important;translate:-50% 0;white-space:nowrap;font-size:.75rem;background:#05062acc;border-radius:99px;padding:1px 8px;color:#fff}
.mn-est{position:absolute;bottom:-30px;left:50%;translate:-50% 0;white-space:nowrap;font-size:1.2rem;letter-spacing:1px;color:#ffffff3d;text-shadow:0 2px 0 #000}
.mn-est em{font-style:normal;color:#ffd400;text-shadow:0 0 8px #ffd400,0 2px 0 #8a5000}
.mn .cam-avatar{width:58px!important;height:58px!important;background:none!important;border:0!important;overflow:visible!important;position:absolute;top:-62px!important;left:50%!important;translate:-50% 0;z-index:4}
.mn .cam-avatar img{width:54px!important;height:54px!important;border-radius:50%;border:4px solid #ffd400;box-shadow:0 0 16px #ffd400}
.mn .mn-actual{scale:1.12}
.mn .mn-actual::after{content:"";position:absolute;inset:-13px;border-radius:50%;border:4px dashed #ffd400;animation:mnGira 8s linear infinite}
.mn .cam-linea{flex:1!important;min-width:16px;height:12px!important;margin:0 2px;border-radius:9px;background:repeating-linear-gradient(90deg,#ffffff55 0 10px,transparent 10px 18px)!important}
.mn .cam-linea-verde{background:repeating-linear-gradient(90deg,#4ade80 0 10px,#bbf7d0 10px 18px)!important;animation:mnCorre 1s linear infinite}
.mn-meta{flex:none;width:96px;margin-left:14px;filter:drop-shadow(0 0 14px #ffd400)}
.mn-meta.no{filter:grayscale(.85) brightness(.75)}
@media(max-width:700px){.mn .camino-track{justify-content:flex-start}.mn .cam-linea{flex:none!important;width:22px}}
@keyframes mnRaya{to{background-position:28px 0}}@keyframes mnCorre{to{background-position:18px 0}}@keyframes mnGira{to{rotate:360deg}}
@keyframes mnSalta{50%{translate:-50% -9px}}@keyframes mnFlota{50%{translate:0 -10px}}
@media(prefers-reduced-motion:no-preference){.mn .cam-avatar{animation:mnSalta 1.2s ease-in-out infinite}.mn-meta:not(.no){animation:mnFlota 3s ease-in-out infinite}}`;
D.head.appendChild(st);card.classList.add('mn');
var hud=D.createElement('div');hud.className='mn-hud';hud.innerHTML='<div class="mn-barra" role="progressbar" aria-label="Avance del período" aria-valuemin="0" aria-valuemax="100"><i></i><b></b></div><span class="mn-dato"></span><span class="mn-dato"></span>';
card.querySelector('.camino-header').after(hud);
function pintar(){
  var n=cont.querySelectorAll('.cam-casilla');if(!n.length||cont.querySelector('.mn-meta'))return;
  var ok=0,estrellas=0,actual=null;
  [].forEach.call(n,function(c,i){if(i%2)c.classList.add("mn-alto");
    var t=c.querySelector('.cam-nota'),v=t?parseFloat(t.textContent.replace(/[^0-9.]/g,'')):0,e=v>=4.5?3:v>=3.8?2:v>=3?1:0;
    if(c.classList.contains('cam-verde'))ok++;estrellas+=e;
    var s=D.createElement('span');s.className='mn-est';s.innerHTML='<em>'+'★'.repeat(e)+'</em>'+'★'.repeat(3-e);s.setAttribute('aria-label',e+' de 3 estrellas');c.appendChild(s);
    if(c.querySelector('.cam-avatar'))actual=c;});
  if(actual)actual.classList.add('mn-actual');
  var m=D.createElement('img');m.className='mn-meta'+(ok<n.length?' no':'');m.alt='Cofre del final del período';m.src=R+'imagenes/interfaz/cofre_abierto.webp';cont.appendChild(m);
  var p=Math.round(ok*100/n.length),b=hud.querySelector('.mn-barra');b.setAttribute('aria-valuenow',p);
  b.querySelector('i').style.width=p+'%';b.querySelector('b').textContent='Llevas '+p+'% · '+ok+' de '+n.length+' niveles superados';
  var d=hud.querySelectorAll('.mn-dato');d[0].textContent='⭐ '+estrellas+' / '+n.length*3;d[1].textContent=p===100?'🏆 ¡Período completo!':'🎯 Faltan '+(n.length-ok);
}
new MutationObserver(pintar).observe(cont,{childList:true});pintar();
})();
