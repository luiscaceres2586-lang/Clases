/* Semana 1 · Aritmética 4° P1: lectura compacta, sin paneles ni animaciones decorativas. */
(function(){
var s=document.createElement('style');
s.textContent=`
html body #stage-inner .slide-title{margin:0 0 6px!important;padding-top:2px!important;padding-bottom:4px!important;line-height:1.15!important}
html body #stage-inner .slide-sub{margin:2px 0 6px!important}
html body #stage-inner :is(p,li,.mc,.guia-escena){line-height:1.35!important;letter-spacing:normal!important}
html body #stage-inner p{margin-top:4px!important;margin-bottom:4px!important}
html body #stage-inner :is(.mc,.guia-escena){margin-top:4px!important;margin-bottom:6px!important}
html body #slide-content{padding-top:6px!important;gap:6px!important}
html body #stage-inner{padding-top:6px!important;padding-bottom:6px!important}
html body #v51{padding-top:0!important;padding-bottom:70px!important}
html body #v51 h2{margin:0 0 4px!important;padding:2px 0 6px!important;line-height:1.15!important}
html body #v51 .v-g{margin-bottom:6px!important;gap:8px!important}
html body #v51 .v-g p{padding:8px 10px!important;margin:0!important}
html body #v51 .v-r{margin:2px 0!important;padding:4px 8px!important}
html body #v51 .v-c{margin-top:6px!important;padding-top:4px!important;padding-bottom:4px!important}
html body #v51 .v-an button span{padding:2px!important}
html body #v51 .v-an{gap:5px!important}`;
document.head.appendChild(s);
})();

/* Lectura obligatoria: no se avanza en teoría hasta abrir todas las partes («Seguir», «Siguiente idea») y llegar al final. */
(function(){
var leidas={},st1=document.createElement('style');
st1.textContent='#btn-next.falta{opacity:.4!important;filter:grayscale(1)!important}#v51 .v-btn{animation:pideToque 1.1s ease-in-out infinite}@keyframes pideToque{50%{transform:scale(1.05);box-shadow:0 0 0 7px rgba(255,190,40,.45)}}';
document.head.appendChild(st1);
function visible(e){return e&&e.getClientRects().length>0}
function falta(){
 try{
  var s=SL[st.slide];if(st.modoAdmin||st.reintentoActivo||!s||(s.type!=='info'&&s.type!=='intro'))return '';
  if([].some.call(document.querySelectorAll('#v51 .v-btn'),visible))return '👆 Primero toca el botón amarillo para ver lo que falta';
  if(leidas[st.slide])return '';
  var cajas=['stage-inner','slide-content'].map(function(i){return document.getElementById(i)}).filter(visible);
  if(!cajas.length)return '';
  if(cajas.some(function(c){return c.scrollHeight-c.scrollTop-c.clientHeight>40}))return '👇 Baja hasta el final de la explicación';
  leidas[st.slide]=1;return '';
 }catch(e){return ''}
}
var antes=window.nextSlide;
if(typeof antes!=='function')return;
window.nextSlide=function(){var m=falta();if(m){if(typeof showToast==='function')showToast(m);return}return antes.apply(this,arguments)};
var ult=-1,desde=0;
setInterval(function(){
 var b=document.getElementById('btn-next');if(!b)return;
 try{if(st.slide!==ult){ult=st.slide;desde=Date.now()}}catch(e){return}
 /* espera a que la diapositiva termine de armarse antes de darla por leída */
 b.classList.toggle('falta',Date.now()-desde<900||!!falta());
},300);
var sig=window.nextSlide;window.nextSlide=function(){if(Date.now()-desde<900)return;return sig.apply(this,arguments)};
})();

/* Mejoras visuales: batalla por capas, sombras, impactos, paleta, botones y casas de cifras. */
(function(){
var s=document.createElement('style');
var lomas=function(c){return "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 100' preserveAspectRatio='none'%3E%3Cpath fill='"+c+"' d='M0 70Q50 20 100 60T200 55T300 45T400 70V100H0Z'/%3E%3C/svg%3E\")"};
s.textContent=`
/* 1. profundidad: dos capas de montañas, niebla y faroles */
.jf-escena{isolation:isolate}
.jf-escena::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:
 radial-gradient(circle,#ffd36b 0 2px,rgba(255,170,40,.35) 3px,transparent 9px) 0 62%/130px 100% repeat-x,
 linear-gradient(transparent 62%,rgba(190,170,255,.28) 78%,transparent 92%),
 ${lomas('%23140f33')} 0 100%/400px 34% repeat-x,
 ${lomas('%233a2d6b')} 0 82%/520px 40% repeat-x;animation:capas 24s linear infinite}
@keyframes capas{to{background-position:130px 62%,0 0,400px 100%,-520px 82%}}
/* 2. sombra en el piso y borde de luz */
.jf-heroe,.jf-boss{filter:drop-shadow(0 0 2px rgba(255,235,190,.9))}
.jf-heroe::before,.jf-boss::before{content:"";position:absolute;left:24%;right:24%;bottom:3%;height:9%;border-radius:50%;background:radial-gradient(rgba(0,0,0,.65),transparent 70%);z-index:-1}
/* 3. chispas y rastro */
.jf-escena.destello::before{z-index:3;animation:chispa .35s ease-out;background:repeating-conic-gradient(from 0deg at 50% 62%,#fff6b0 0 2deg,transparent 2deg 24deg);-webkit-mask:radial-gradient(circle at 50% 62%,transparent 6%,#000 9%,transparent 30%);mask:radial-gradient(circle at 50% 62%,transparent 6%,#000 9%,transparent 30%)}
@keyframes chispa{from{transform:scale(.3);opacity:1}to{transform:scale(1.4);opacity:0}}
.jf-heroe.dash{filter:drop-shadow(-16px 0 5px rgba(120,210,255,.55))}.jf-boss.dash{filter:drop-shadow(16px 0 5px rgba(255,110,110,.55))}
/* 4 y 6. paleta unificada, contraste y relieve en lo que se toca */
html body #stage-inner :is(h2,.slide-title){color:#1d2160!important}
html body #stage-inner :is(.mc,.guia-escena){box-shadow:0 4px 12px rgba(29,33,96,.14)}
html body #stage-inner button:not(:disabled){box-shadow:inset 0 2px 0 rgba(255,255,255,.5),inset 0 -4px 0 rgba(0,0,0,.16),0 4px 9px rgba(29,33,96,.22)}
/* 5. casas de cifras */
.casas{display:flex;justify-content:center;gap:4px;margin:6px 0}
.casas span{flex:0 1 52px;text-align:center;font:900 1.5rem/1.5 system-ui;color:#fff;border-radius:10px 10px 4px 4px;background:var(--c);box-shadow:inset 0 -4px 0 rgba(0,0,0,.2)}
.casas small{display:block;font:800 .65rem/1.4 system-ui;background:#fff;color:#1d2160}`;
document.head.appendChild(s);
})();

/* Lectura en las clases del otro motor: pone el nombre del estudiante y el dibujo de cada parte. */
(function(){
var caja=document.getElementById('stage');if(!caja)return;
var x=null,z=null;try{x=JSON.parse(localStorage.getItem('aula_sesion_v1')||'null')}catch(e){}try{z=JSON.parse(sessionStorage.getItem('clase_contexto')||'null')}catch(e){}
var yo=String((x&&(x.nombre||x.apodo))||(z&&z.studentName)||new URLSearchParams(location.search).get('est')||'Invitado').trim().split(' ')[0];yo=!yo||yo==='Invitado'?'Detective':yo[0].toUpperCase()+yo.slice(1).toLowerCase();
function pintar(){
 var h=caja.querySelector('h2');if(!h)return;
 var it=document.createTreeWalker(caja,NodeFilter.SHOW_TEXT),n;while((n=it.nextNode()))if(n.nodeValue.indexOf('{yo}')>=0)n.nodeValue=n.nodeValue.split('{yo}').join(yo);
 var m=h.textContent.match(/📖 .* · (\d)/),w=(location.pathname.match(/semana(\d+)_/)||[])[1];
 if(m&&!caja.querySelector('.dibujo-lec')){var i=document.createElement('img');i.className='dibujo-lec';i.alt='Escena de la historia';i.src='../../recursos/imagenes/lectura/s'+w+'abc'[m[1]-1]+'.svg';i.style.cssText='display:block;width:100%;max-width:440px;margin:6px auto;border-radius:16px';h.after(i)}
}
new MutationObserver(pintar).observe(caja,{childList:true,subtree:true});pintar();
})();
