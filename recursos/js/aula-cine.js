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
