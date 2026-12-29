/* Tienda del cajero ninja (no da nota) y ajustes de orden: Semana 1 Aritmética 4° P1. */
(function(){
const f=n=>'$'+n.toLocaleString('de-DE'),sc=document.getElementById('slide-content'),caja=document.getElementById('stage-inner');
const D=[[100000,'#8fd3a8'],[50000,'#c9a7e8'],[20000,'#f5b679'],[10000,'#f2a0a0'],[5000,'#b5cf8f'],[2000,'#9cc4ee'],[1000],[500],[200],[100],[50]];
const P=[['una bicicleta',345650],['una tableta',527300],['un balón firmado',120450],['un computador',908100],['una guitarra',263500]];
document.head.insertAdjacentHTML('beforeend',`<style>
.guia-escena{padding:6px 12px!important;margin-bottom:8px!important;min-height:0!important}
.guia-escena img{max-height:56px!important;width:auto!important}
body.v-nojefe :is(.jf-strip,.arena,#jf-intro){display:none!important}
#tn{position:fixed;inset:0;z-index:2147483200;background:#0e1330f2;overflow:auto;padding:10px;font-family:Nunito,sans-serif}
#tn>div{max-width:720px;margin:auto;background:#fff;border-radius:22px;padding:14px;text-align:center;color:#1e2a5a}
#tn h2,#tn h3{margin:4px;font-family:'Fredoka One',Nunito}
.tn-b{touch-action:none;cursor:grab;margin:4px;font-weight:900;font-size:1rem;color:#1e2a5a;border:3px solid #26367a;border-radius:8px;width:118px;height:56px}
.tn-m{width:60px;height:60px;border-radius:50%;background:#e8c766}
.tn-mesa{min-height:110px;border:4px dashed #d97706;border-radius:16px;background:#fff8e6;margin:8px 0;padding:6px}
.tn-ok{font:400 1rem 'Fredoka One';background:#ffc83d;border:3px solid #26367a;border-radius:30px;padding:8px 18px;cursor:pointer;margin:4px}
.v-tienda{display:block;margin:10px auto 130px}
</style>`);
function tienda(){let k=0,puesto=[];const o=document.createElement('div');o.id='tn';document.body.appendChild(o);
 const chip=(v,c)=>`<button class="tn-b ${c?'':'tn-m'}" style="${c?'background:'+c:''}" data-v="${v}">${v.toLocaleString('de-DE')}</button>`;
 o.innerHTML=`<div><h2>🏪 Tienda del cajero ninja</h2><h3></h3><p>Arrastra (o toca) billetes y monedas hasta la mesa.</p><div>${D.map(d=>chip(...d)).join('')}</div><div class="tn-mesa"></div><h3></h3><button class="tn-ok" data-n>Otro producto</button><button class="tn-ok" data-l>Vaciar mesa</button><button class="tn-ok" data-x>Cerrar</button></div>`;
 const [t,msg]=o.querySelectorAll('h3'),mesa=o.querySelector('.tn-mesa');
 const ver=()=>{const [n,p]=P[k],s=puesto.reduce((a,b)=>a+b,0);t.textContent=`Cobra ${n}: ${f(p)}`;
  mesa.innerHTML=puesto.map((v,i)=>chip(v,(D.find(d=>d[0]===v)||[])[1]).replace('data-v',`data-q="${i}" data-z`)).join('');
  msg.textContent=s===p?'🎉 ¡Pago exacto! Descompusiste el precio.':s>p?`Te pasaste por ${f(s-p)}. Toca uno de la mesa para quitarlo.`:`Llevas ${f(s)}. Faltan ${f(p-s)}.`};
 o.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-v]');if(!b)return;e.preventDefault();
  const g=b.cloneNode(true),x0=e.clientX,y0=e.clientY;g.style.cssText+=';position:fixed;pointer-events:none;z-index:2147483250;opacity:.85';
  const mv=a=>{g.style.left=a.clientX-40+'px';g.style.top=a.clientY-28+'px'};mv(e);o.appendChild(g);
  const fin=a=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',fin);removeEventListener('pointercancel',fin);g.remove();
   const r=mesa.getBoundingClientRect(),toque=Math.hypot(a.clientX-x0,a.clientY-y0)<8,dentro=a.clientY>r.top&&a.clientY<r.bottom&&a.clientX>r.left&&a.clientX<r.right;
   if(a.type==='pointerup'&&(toque||dentro)){puesto.push(+b.dataset.v);ver()}};
  addEventListener('pointermove',mv);addEventListener('pointerup',fin);addEventListener('pointercancel',fin)});
 o.onclick=e=>{const d=e.target.dataset;if('x'in d)o.remove();if('q'in d){puesto.splice(+d.q,1);ver()}if('l'in d){puesto=[];ver()}if('n'in d){k=(k+1)%P.length;puesto=[];ver()}};
 ver()}
let u=null;function vig(){const s=SL[st.slide];if(!s)return;const final=s.qKey==='evalFinal';
 document.body.classList.toggle('v-nojefe',!final);
 if(!final)sc.querySelectorAll('img[alt*="reto final" i]').forEach(i=>i.outerHTML=`<h3 style="text-align:center">⚡ ${s.qKey==='quiz2'?'¡Segundo reto!':'¡Primer reto!'}</h3>`);
 if(u===st.slide)return;u=st.slide;caja.querySelector('.v-tienda')?.remove();
 if(/Descompon/i.test(s.titulo||s.title||'')){const b=document.createElement('button');b.className='tn-ok v-tienda';b.textContent='🏪 Abrir la tienda del cajero ninja';b.onclick=tienda;caja.appendChild(b)}}
new MutationObserver(vig).observe(sc,{childList:true,subtree:true});vig();
})();
