/* Semana 1: batalla de las casas contra el Mago del Caos y pantallas sin estorbos (no cambia la nota) */
(()=>{
document.head.insertAdjacentHTML('beforeend',`<style>
#cq-aviso{display:none!important}
.cq-tab{animation:bm-brillo 1.4s ease-in-out 5}
@keyframes bm-brillo{50%{filter:drop-shadow(0 0 8px #ffd43b) brightness(1.25)}}
#slide-content h2,#v51 h2{margin-block:4px!important;padding-block:2px 6px!important}
#slide-content .r8 svg{max-height:40vh}
#v51 .v-g img{max-height:84px;width:auto}
#bm{max-width:720px;margin:6px auto;background:linear-gradient(#1b1f4b,#3b2a6e);border-radius:18px;padding:10px;color:#fff;text-align:center;font-family:B,sans-serif}
#bm .top{display:flex;gap:12px;align-items:center;text-align:left}
#bm .mago{width:96px;height:96px;flex:none;background:url(../../recursos/imagenes/jefe/villano.webp) 0 0/1300% 100% no-repeat}
#bm .vida{height:16px;background:#0006;border-radius:9px;overflow:hidden;margin:5px 0}
#bm .vida i{display:block;height:100%;background:linear-gradient(90deg,#ff6b6b,#ffd43b);transition:width .4s}
#bm .num{font-weight:900;font-size:1.05rem;color:#ffe08a}
#bm .casas,#bm .fichas{display:flex;justify-content:center;gap:6px;margin-top:8px;min-height:52px}
#bm button{font:900 1.5rem T,B,sans-serif;width:min(48px,13vw);height:50px;border-radius:12px;border:0;cursor:pointer;padding:0}
#bm .casa{background:#ffffff1f;border:2px dashed #fff8;color:#fff;position:relative}
#bm .casa small{display:block;font:800 .62rem B,sans-serif}
#bm .casa.ok{background:#2b8a3e;border-style:solid}
#bm .ficha{background:#ffe29a;color:#3b2200;box-shadow:0 4px 0 #b88a1e;touch-action:none;position:relative;z-index:2}
#bm .ficha.sel{outline:4px solid #4dd4ff}
#bm .msg{margin-top:6px;min-height:1.4em;font-weight:800}
#bm.golpe .mago{animation:bm-golpe .45s}
@keyframes bm-golpe{25%{transform:translateX(-10px);filter:brightness(2)}75%{transform:translateX(10px)}}
#bm.fin .mago{opacity:.25;transform:rotate(80deg);transition:1s}
@media(max-width:600px){#bm .mago{width:72px;height:72px}#bm .casas,#bm .fichas{gap:3px}}
</style>`);
const N=['CM','DM','UM','C','D','U'],LARGO=['centenas de mil','decenas de mil','unidades de mil','centenas','decenas','unidades'];
const RETO='438205',LEIDO='cuatrocientos treinta y ocho mil doscientos cinco';
const orden=['0','8','5','4','2','3'],puestas=[];let sel=null,msg='Arrastra cada cifra a su casa (o tócala y luego toca la casa).';
function pinta(c){const n=puestas.filter(Boolean).length,fin=n===6;c.classList.toggle('fin',fin);
 c.innerHTML=`<div class="top"><div class="mago" role="img" aria-label="Mago del Caos"></div><div style="flex:1"><b>Mago del Caos</b><div class="vida" role="progressbar" aria-label="Vida del mago" aria-valuemin="0" aria-valuemax="6" aria-valuenow="${6-n}"><i style="width:${(6-n)/6*100}%"></i></div><div class="num">Forma el número: ${LEIDO}</div></div></div>
 <div class="casas">${N.map((h,i)=>`<button type="button" class="casa ${puestas[i]?'ok':''}" data-casa="${i}" aria-label="${LARGO[i]}">${puestas[i]||'?'}<small>${h}</small></button>`).join('')}</div>
 <div class="fichas">${fin?'<button type="button" data-otra style="width:auto;padding:0 18px;font-size:1rem" class="ficha">Jugar otra vez</button>':orden.filter(d=>!puestas.includes(d)).map(d=>`<button type="button" class="ficha ${sel===d?'sel':''}" data-d="${d}">${d}</button>`).join('')}</div>
 <div class="msg" aria-live="polite">${fin?'🏆 ¡Venciste al Mago! Formaste 438.205.':msg}</div>`}
function poner(c,d,i){if(puestas[i])return;sel=null;
 if(RETO[i]===d){puestas[i]=d;msg=`⚔️ ¡Golpe! El ${d} está en las ${LARGO[i]}.`;pinta(c);c.classList.remove('golpe');void c.offsetWidth;c.classList.add('golpe')}
 else{msg=`Casi. El ${d} no va en las ${LARGO[i]}. Lee el número otra vez.`;pinta(c)}}
function crear(){const c=document.createElement('div');c.id='bm';let a=null,arrastro=false;
 c.addEventListener('pointerdown',e=>{const f=e.target.closest('[data-d]');if(!f)return;a={f,x:e.clientX,y:e.clientY};arrastro=false;f.setPointerCapture(e.pointerId)});
 c.addEventListener('pointermove',e=>{if(!a)return;const x=e.clientX-a.x,y=e.clientY-a.y;if(Math.hypot(x,y)>8)arrastro=true;if(arrastro)a.f.style.transform=`translate(${x}px,${y}px)`});
 c.addEventListener('pointerup',e=>{if(!a)return;const f=a.f;a=null;if(!arrastro)return;f.style.visibility='hidden';const t=document.elementFromPoint(e.clientX,e.clientY)?.closest('#bm [data-casa]');f.style.visibility=f.style.transform='';if(t)poner(c,f.dataset.d,+t.dataset.casa)});
 c.addEventListener('pointercancel',()=>{if(a)a.f.style.transform='';a=null});
 c.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('button');if(!b)return;if(arrastro&&e.detail){arrastro=false;return}
  if('otra'in b.dataset){puestas.length=0;sel=null;msg='¡Otra vez! Ordena las cifras.';pinta(c)}
  else if(b.dataset.d){sel=b.dataset.d;msg=`Ahora toca la casa del ${sel}.`;pinta(c)}
  else if(sel)poner(c,sel,+b.dataset.casa)});
 pinta(c);return c}
setInterval(()=>{const v=[...document.querySelectorAll('img[alt="Mago"]')].find(i=>i.offsetParent&&!i.dataset.bm);if(!v||document.getElementById('bm')?.offsetParent)return;
 document.getElementById('bm')?.remove();v.style.display='none';v.dataset.bm=1;v.after(crear());const g=v.parentElement.querySelector(".v-g");if(g)g.style.display="none"},300);
})();
