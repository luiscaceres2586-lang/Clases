/* Prueba de rediseño: solo Semana 1 Aritmética 4° P4. Para deshacer, quitar su <script>. */
(function(){
const B='../../recursos/imagenes/', $=(s,r=document)=>r.querySelector(s);
const el=(h)=>{const d=document.createElement('div');d.innerHTML=h.trim();return d.firstChild};
document.head.appendChild(el(`<style>
#slide-content{font-family:Nunito,sans-serif;font-size:1.05rem;line-height:1.7;max-width:980px;margin:auto}
#slide-content .slide-title{font-family:'Fredoka One',Nunito,sans-serif;font-weight:400;font-size:clamp(1.4rem,3vw,2rem);color:#26367a;background:#fff;border:3px solid #26367a;border-radius:18px;box-shadow:0 6px 0 #ffc83d;padding:12px 20px;margin-bottom:24px;text-align:center}
#slide-content h2,#slide-content h3{font-family:'Fredoka One',Nunito,sans-serif;font-weight:400;color:#26367a}
#slide-content p{margin-block:10px}
#slide-content .quiz-ctx,#slide-content details{background:#fff8dc;border:2px dashed #e0a100;border-radius:14px;padding:14px 18px;margin-block:14px;color:#3d3000}
#slide-list>*{border-radius:14px!important;margin-bottom:6px!important;box-shadow:0 3px 0 rgba(20,30,80,.25)}
.v5duelo{display:flex;justify-content:space-between;align-items:flex-end;background:linear-gradient(#8fd3ff,#dff4ff 70%,#76c65b 70%);border:3px solid #26367a;border-radius:18px;padding:8px 18px;margin-bottom:14px}
.v5duelo img{height:110px;transition:transform .35s}
.v5vida{flex:1;margin:0 16px;align-self:center;text-align:center;font-family:'Fredoka One';color:#26367a}
.v5vida i{display:block;height:14px;background:#e5484d;border:2px solid #26367a;border-radius:9px;margin:auto}
.v5duelo.ok .h{transform:translateX(120px) rotate(8deg)}.v5duelo.ok .m{transform:rotate(25deg) scale(.8)}
.v5duelo.mal .m{transform:translateX(-120px)}.v5duelo.mal .h{transform:rotate(-20deg)}
.v5ops{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px!important}
.v5ops .quiz-opt{min-height:72px;margin:0;font:800 1.05rem Nunito;border:3px solid #26367a!important;box-shadow:0 5px 0 #26367a}
.v5caja{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:22px;background:#f1f6ff;border-radius:20px;padding:18px;margin-bottom:20px}
.v5globo{background:#fff;border:3px solid #26367a;border-radius:18px;padding:12px 16px;margin:0}
.v5cien{display:grid;grid-template-columns:repeat(10,1fr);gap:2px;max-width:300px;margin:auto}
.v5cien b{aspect-ratio:1;background:#fff;border:1px solid #8aa0d0;border-radius:3px;cursor:pointer}
.v5num{font:400 2.4rem 'Fredoka One';text-align:center;color:#26367a}
.v5btn{font:400 1rem 'Fredoka One';background:#ffc83d;color:#26367a;border:3px solid #26367a;border-radius:30px;padding:9px 20px;cursor:pointer;box-shadow:0 4px 0 #26367a}
.v5lapiz{position:fixed;left:12px;bottom:80px;z-index:900}
.v5capa{position:fixed;inset:0;z-index:5000;background:#14204ddd;display:flex;align-items:center;justify-content:center;padding:12px}
.v5hoja{background:#fff;border-radius:22px;padding:16px;width:min(720px,100%);text-align:center;max-height:96vh;overflow:auto}
.v5hoja canvas{width:100%;border:3px solid #26367a;border-radius:12px;touch-action:none}
.v5hoja img{height:110px}
</style>`));

/* Lectura de centésimas */
const U=['cero','una','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce','trece','catorce','quince','dieciséis','diecisiete','dieciocho','diecinueve','veinte','veintiuna','veintidós','veintitrés','veinticuatro','veinticinco','veintiséis','veintisiete','veintiocho','veintinueve'];
const D={3:'treinta',4:'cuarenta',5:'cincuenta',6:'sesenta',7:'setenta',8:'ochenta',9:'noventa'};
const leer=n=>n==100?'cien':n<30?U[n]:D[n/10|0]+(n%10?' y '+U[n%10]:'');
const dec=n=>(n/100).toFixed(2).replace('.',',');

/* Pintar para entender */
function pintar(){
 const c=el(`<div class="v5caja"><div><p class="v5globo">🌸 <b>Sakura:</b> El cuadro grande es <b>1 entero</b>. Lo partí en <b>100</b> cuadritos iguales: cada uno es una <b>centésima</b>. ¡Píntalos!</p><div class="v5num"></div><p class="v5globo v5lee"></p><p class="v5globo v5reto"></p></div><div><div class="v5cien"></div></div></div>`);
 let meta=30;const g=$('.v5cien',c);
 const ver=()=>{const n=g.querySelectorAll('[data-on]').length;$('.v5num',c).textContent=dec(n);
  $('.v5lee',c).innerHTML=`<b>${n/10|0}</b> columnas completas (décimas) y <b>${n%10}</b> cuadritos sueltos.<br>Se lee: <b>${leer(n)} centésima${n==1?'':'s'}</b>.`;
  $('.v5reto',c).innerHTML=n==meta?'🎉 ¡Lo lograste! <button class="v5btn">Otro reto</button>':`🎯 Reto: pinta <b>${dec(meta)}</b>`;};
 for(let i=0;i<100;i++){const b=el('<b></b>');b.style.order=(i%10)*10+(i/10|0);b.onclick=()=>{b.toggleAttribute('data-on');b.style.background=b.hasAttribute('data-on')?'#ff6fa5':'';ver()};g.appendChild(b)}
 $('.v5reto',c).onclick=e=>{if(e.target.tagName=='BUTTON'){meta=5+Math.random()*90|0;g.querySelectorAll('b').forEach(b=>{b.removeAttribute('data-on');b.style.background=''});ver()}};
 ver();return c;
}

/* Pizarra */
function pizarra(){
 const m=el(`<div class="v5capa"><div class="v5hoja"><canvas width="1000" height="600"></canvas><p>${['#26367a','#e5484d','#1f9d55','#ffb000'].map(k=>`<button class="v5btn" data-c="${k}" style="background:${k}">&nbsp;</button>`).join(' ')} <button class="v5btn" data-c="#fff">Borrador</button> <button class="v5btn" data-a="limpiar">Limpiar</button> <button class="v5btn" data-a="x">Cerrar</button></p></div></div>`);
 const cv=$('canvas',m),x=cv.getContext('2d');let col='#26367a',on=false;
 const hoja=()=>{x.fillStyle='#fff';x.fillRect(0,0,1000,600);x.strokeStyle='#b9c8ee';x.lineWidth=2;x.fillStyle='#26367a';x.font='32px Nunito';x.textAlign='center';
  ['Unidades','Décimas','Centésimas','Milésimas'].forEach((t,i)=>{x.fillText(t,125+250*i,45);x.strokeRect(250*i,0,250,600)});x.fillText(',',250,330)};
 const p=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*1000/r.width,(e.clientY-r.top)*600/r.height]};
 cv.onpointerdown=e=>{on=true;cv.setPointerCapture(e.pointerId);x.beginPath();x.moveTo(...p(e))};
 cv.onpointermove=e=>{if(!on)return;x.lineTo(...p(e));x.strokeStyle=col;x.lineCap='round';x.lineWidth=col=='#fff'?40:8;x.stroke()};
 cv.onpointerup=()=>on=false;
 m.onclick=e=>{const d=e.target.dataset;if(d.c)col=d.c;if(d.a=='limpiar')hoja();if(d.a=='x')m.remove()};
 hoja();document.body.appendChild(m);
}

/* Retos de 2 minutos (no dan nota) */
function reto(tipo){
 const m=el(`<div class="v5capa"><div class="v5hoja"><img src="${B}jefe/${tipo?'veloz':'villano'}.webp" alt=""><h3></h3><p class="v5marc"></p><div class="v5j"></div><p><button class="v5btn" data-a="x">Salir del reto</button></p></div></div>`);
 let t=120,pts=0;const j=$('.v5j',m),marc=()=>$('.v5marc',m).textContent=`⏱️ ${t} s · ⭐ ${pts}`;
 const ronda=()=>{const s=new Set();while(s.size<(tipo?2:4))s.add(1+Math.random()*99|0);const a=[...s],ok=tipo?Math.max(...a):a[Math.random()*4|0];
  $('h3',m).textContent=tipo?'¡Toca el número MAYOR!':`¡Golpea: ${leer(ok)} centésima${ok==1?'':'s'}!`;j.innerHTML='';
  a.forEach(n=>{const b=el(`<button class="v5btn" style="font-size:1.8rem;margin:10px">${dec(n)}</button>`);b.onclick=()=>{if(n==ok){pts++;ronda()}else{b.disabled=true;b.style.opacity=.35}marc()};j.appendChild(b)})};
 const i=setInterval(()=>{t--;marc();if(!t||!m.isConnected){clearInterval(i);j.innerHTML=`<h3>¡Tiempo! Lograste ${pts} ⭐</h3>`}},1000);
 m.onclick=e=>{if(e.target.dataset.a=='x')m.remove()};ronda();marc();document.body.appendChild(m);
}

/* Quiz como duelo: la calificación la sigue haciendo la clase */
document.addEventListener('click',e=>{const b=e.target.closest('.v5ops .quiz-opt');if(!b||b.disabled||b.v5)return;
 const a=$('.v5duelo');if(!a)return;e.stopPropagation();e.preventDefault();
 if(a.dataset.ocupado)return;a.dataset.ocupado=1;
 a.classList.add(/,\s*true\s*[,)]/.test(b.getAttribute('onclick'))?'ok':'mal');
 setTimeout(()=>{b.v5=1;b.click()},650);},true);

function vestir(){
 const s=$('#slide-content');if(!s)return;const t=($('.slide-title',s)||{}).textContent||'';
 const op=$('.quiz-opt[onclick^="responder"]',s);
 if(op&&!$('.v5duelo',s)){const z=op.parentNode;z.classList.add('v5ops');
  const n=(s.textContent.match(/(\d+)\s*\/\s*(\d+)/)||[0,1,1]),q=100-(n[1]-1)/n[2]*100;
  const a=el(`<div class="v5duelo"><img class="h" src="${B}jefe/sakura_idle.webp" alt="Sakura"><div class="v5vida">¡Elige la respuesta para atacar!<i style="width:${q}%"></i></div><img class="m" src="${B}jefe/villano.webp" alt="Villano"></div>`);
  z.before(a);}
 if(/Valor Posicional de|Cómo Leer|Cómo Escribir/.test(t)&&!/Quiz|Mapa/.test(t)&&!$('.v5caja',s))$('.slide-title',s).after(pintar());
 const r=/Clasifica|Completa los/.test(t)?0:/Recta|Mapa Mental/.test(t)?1:null;
 if(r!==null&&!$('.v5reto-btn',s)){const b=el('<p class="v5reto-btn" style="text-align:center"><button class="v5btn">⚡ Reto de 2 minutos para despejarte</button></p>');b.onclick=()=>reto(r);s.appendChild(b)}
}
function iniciar(){const s=$('#slide-content');if(!s)return setTimeout(iniciar,300);
 new MutationObserver(vestir).observe(s,{childList:true,subtree:true});vestir();
 const l=el('<button class="v5btn v5lapiz">✏️ Pizarra</button>');l.onclick=pizarra;document.body.appendChild(l);}
document.readyState=='loading'?addEventListener('DOMContentLoaded',iniciar):iniciar();
})();
