/* Portada con profundidad 3D: intro, islas que siguen el cursor, vuelo y Bolí. No cambia la lógica de la portada. */
(function(){
var D=document,box=D.getElementById('ptMundos');if(!box)return;
var V='recursos/imagenes/portada-viva/',quieto=matchMedia('(prefers-reduced-motion: reduce)').matches;
var st=D.createElement('style');st.textContent=
'#ptMundos{perspective:900px}#ptMundos .pt-card{transition:transform .5s cubic-bezier(.2,1.3,.4,1),opacity .4s,filter .4s}'+
'#ptMundos.p3 .pt-card:not(.on){transform:translateZ(-90px);opacity:.78}#ptMundos.p3 .pt-card.on{transform:translateZ(60px)}'+
'#ptMundos .pt-card.on img.isla{filter:drop-shadow(0 0 16px #ffe45c) drop-shadow(0 18px 12px rgba(10,40,110,.4))}'+
'.p3-boli{position:absolute;right:-6px;top:-18px;width:66px;z-index:3;pointer-events:none;animation:p3salto .6s ease-out}'+
'@keyframes p3salto{from{translate:0 -40px;scale:.3}}'+
'#p3i{position:fixed;inset:0;z-index:100000;overflow:hidden;perspective:700px;background:linear-gradient(#1557c0,#7fd0ff 70%,#d9f3ff);transition:opacity .45s}'+
'#p3i img{position:absolute}#p3i .n{width:60vmax;animation:p3nube 2s ease-in forwards}'+
'@keyframes p3nube{from{transform:translateZ(-500px)}to{transform:translateZ(620px);opacity:0}}'+
'#p3i h1{position:absolute;top:18%;width:100%;text-align:center;margin:0;color:#fffbe0;font:900 clamp(34px,8vw,88px)/1 "Arial Black",sans-serif;text-shadow:0 6px 0 #17338f,0 14px 24px #0006;animation:p3tit .8s .9s cubic-bezier(.2,1.5,.4,1) both}'+
'@keyframes p3tit{from{transform:translateZ(-600px);opacity:0}}'+
'#p3i .f{position:absolute;left:0;right:0;top:46%;display:flex;justify-content:center;gap:3vw}'+
'#p3i .f img{position:static;width:20vw;max-width:210px;animation:p3sube .7s cubic-bezier(.2,1.4,.4,1) both}'+
'@keyframes p3sube{from{transform:translateY(70vh) rotateY(70deg)}}'+
'#p3i button{position:absolute;right:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));border:0;border-radius:99px;padding:10px 18px;font-weight:800;background:#fff;color:#17338f;cursor:pointer}';
D.head.appendChild(st);

function intro(){
  try{if(sessionStorage.getItem('p3intro'))return;sessionStorage.setItem('p3intro','1')}catch(e){}
  var i=D.createElement('div');i.id='p3i';
  var h=[[2,8,0],[55,4,.25],[20,55,.5],[62,60,.1]].map(function(n){return '<img class="n" alt="" src="'+V+'nube.webp" style="left:'+n[0]+'%;top:'+n[1]+'%;animation-delay:'+n[2]+'s">'}).join('');
  h+='<h1>AULA GAMIFICADA</h1><div class="f">'+['a4','a5','t4','t5'].map(function(k,j){return '<img alt="" src="'+V+'i_'+k+'.webp" style="animation-delay:'+(1.5+j*.25)+'s">'}).join('')+'</div><button type="button">Saltar ⏭</button>';
  i.innerHTML=h;D.body.appendChild(i);
  var fin=function(){i.style.opacity=0;setTimeout(function(){i.remove()},450)};
  i.querySelector('button').onclick=fin;setTimeout(fin,3600);
}

var boli=D.createElement('img');boli.className='p3-boli';boli.alt='';boli.src=V+'b_saluda.webp';
function posar(){var c=box.querySelector('.pt-card.on');if(c&&boli.parentNode!==c)c.appendChild(boli)}
new MutationObserver(posar).observe(box,{subtree:true,attributes:true,attributeFilter:['class']});posar();
box.addEventListener('click',function(e){if(e.target.closest('.pt-card'))box.classList.add('p3')});

function girar(x,y){if(quieto)return;var dx=x/innerWidth-.5,dy=y/innerHeight-.5;
  [].forEach.call(box.querySelectorAll('img.isla'),function(m){m.style.transform='perspective(600px) rotateY('+(dx*34).toFixed(1)+'deg) rotateX('+(-dy*18).toFixed(1)+'deg)'})}
addEventListener('pointermove',function(e){girar(e.clientX,e.clientY)},{passive:true});

if(!quieto)intro();
})();
