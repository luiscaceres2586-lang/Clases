/* Herramientas y retos: Semana 1 Aritmética 4° P1. */
(function(){
const C=['#d6336c','#e8590c','#b08900','#2b8a3e','#1971c2','#7048e8'],N=['CM','DM','UM','C','D','U'],f=n=>n.toLocaleString('de-DE');
document.head.insertAdjacentHTML('beforeend',`<style>
.v-arma,.v-pinta{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}
.v-col{background:#fff;border:3px solid;border-radius:14px;padding:6px;width:74px}.v-col strong{display:block;font-size:2.4rem}
.v-col button{width:100%;font-size:1.3rem;border:0;border-radius:8px;cursor:pointer;margin:2px 0}
.v-msg{width:100%;font-weight:800;font-size:1.2rem}
.v-d{font:400 3.6rem 'Fredoka One';width:70px;background:#fff;border:3px dashed #8da2e8;border-radius:14px;color:#94a3b8;cursor:pointer}
.v-pal{width:52px;height:52px;border-radius:50%;border:4px solid #fff;box-shadow:0 0 0 2px #26367a;color:#fff;font-weight:800;cursor:pointer}
.v-pal.on{transform:scale(1.25)}
.v-f{position:fixed;left:12px;bottom:90px;z-index:900;font:400 1rem 'Fredoka One';background:#ffc83d;border:3px solid #26367a;border-radius:30px;padding:8px 16px;cursor:pointer}
.v-capa{position:fixed;inset:0;z-index:5000;background:#14204de6;display:flex;align-items:center;justify-content:center;padding:10px}
.v-hoja{background:#fff;border-radius:20px;padding:16px;width:min(760px,100%);text-align:center;color:#1e2a5a}
.v-hoja canvas{width:100%;border:3px solid #26367a;border-radius:12px;touch-action:none}
.v-hoja button,.v-reto button{font:400 1.2rem 'Fredoka One';background:#ffc83d;border:3px solid #26367a;border-radius:30px;padding:8px 18px;margin:6px;cursor:pointer}
.v-reto{text-align:center;padding-bottom:130px}
.am-panel{border-radius:28px!important}.am-grid{gap:12px!important}.am-tile{min-height:66px;border-radius:20px!important;box-shadow:0 5px 0 #0007;font-size:1.05rem}
#slide-list>*{border-radius:30px!important;margin:0 6px 8px!important;background:#fff;border:2px solid #8da2e8;box-shadow:0 3px 0 #8da2e8}
#slide-list>.active,#slide-list>[aria-current]{background:#ffc83d!important}
#slide-content .quiz-opt{min-height:64px;font-size:1.1rem;border-width:3px;box-shadow:0 4px 0 #26367a55}
</style>`);
const gen=(el)=>{
 if(el.classList.contains('v-arma')&&!el.firstChild){el.innerHTML=N.map((n,i)=>`<div class="v-col" style="border-color:${C[i]};color:${C[i]}">${n}<strong>0</strong><button data-s="1">+</button><button data-s="-1">−</button></div>`).join('')+`<p class="v-msg">🎯 Arma el <b>${f(+el.dataset.meta)}</b></p>`}
 if(el.classList.contains('v-pinta')&&!el.firstChild){el.innerHTML=[...'513842'].map((d,i)=>`<button class="v-d" data-i="${i}">${d}</button>`).join('')+'<p class="v-msg">'+N.map((n,i)=>`<button class="v-pal" data-p="${i}" style="background:${C[i]}">${n}</button>`).join(' ')+'</p><p class="v-msg"></p>'}
};
let pin=0;
document.addEventListener('click',e=>{const t=e.target,a=t.closest('.v-arma'),p=t.closest('.v-pinta');
 if(a&&t.dataset.s){const s=t.parentNode.querySelector('strong');s.textContent=(+s.textContent+ +t.dataset.s+10)%10;
  const v=+[...a.querySelectorAll('strong')].map(x=>x.textContent).join(''),m=+a.dataset.meta;
  a.querySelector('.v-msg').innerHTML=v==m?'🎉 ¡Lo lograste!':`🎯 Arma el <b>${f(m)}</b> · llevas ${f(v)}`}
 if(p&&t.dataset.p){pin=+t.dataset.p;p.querySelectorAll('.v-pal').forEach(x=>x.classList.toggle('on',x==t))}
 if(p&&t.dataset.i){const ok=+t.dataset.i==pin;if(ok){t.style.cssText=`background:${C[pin]};color:#fff`;t.dataset.ok=1}
  p.lastChild.textContent=p.querySelectorAll('[data-ok]').length==6?'🎉 ¡Pintaste todas las casas!':ok?'✅ ¡Esa es su casa!':'🤔 Ese color es de otra casa. Cuenta desde la derecha.'}
});
function capa(h){const m=document.createElement('div');m.className='v-capa';m.innerHTML=`<div class="v-hoja">${h}<br><button data-x>Cerrar</button></div>`;document.body.appendChild(m);m.addEventListener('click',e=>{if('x'in e.target.dataset)m.remove()});return m}
function pizarra(){const m=capa('<canvas width="1200" height="640"></canvas><br><button data-b>Limpiar</button>'),c=m.querySelector('canvas'),x=c.getContext('2d');let on;
 const hoja=()=>{x.clearRect(0,0,1200,640);x.lineWidth=2;x.strokeStyle='#8da2e8';x.font='bold 34px Nunito';x.textAlign='center';N.forEach((n,i)=>{x.fillStyle=C[i];x.fillText(n,100+200*i,45);x.strokeRect(200*i,0,200,640)})};
 const xy=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*1200/r.width,(e.clientY-r.top)*640/r.height]};
 c.onpointerdown=e=>{on=1;c.setPointerCapture(e.pointerId);x.beginPath();x.moveTo(...xy(e))};c.onpointermove=e=>{if(on){x.lineTo(...xy(e));x.strokeStyle='#1e2a5a';x.lineWidth=8;x.lineCap='round';x.stroke()}};c.onpointerup=()=>on=0;
 m.querySelector('[data-b]').onclick=hoja;hoja()}
function reto(mayor){const m=capa('<h2></h2><p></p><div></div>'),h=m.querySelector('h2'),p=m.querySelector('p'),j=m.querySelector('.v-hoja>div');let t=120,pts=0;
 const marc=()=>p.textContent=`⏱️ ${t} s · ⭐ ${pts}`;
 const ronda=()=>{const base=100000+(Math.random()*899000|0),s=new Set([base]);while(s.size<(mayor?2:4)){const d=[...String(base)],i=Math.random()*5|0;[d[i],d[i+1]]=[d[i+1],d[i]];if(d[0]!='0')s.add(+d.join(''));if(Math.random()<.5)s.add(base+1000*(1+Math.random()*9|0))}
  const a=[...s].slice(0,mayor?2:4).sort(()=>Math.random()-.5),ok=mayor?Math.max(...a):a[Math.random()*a.length|0],g=Math.floor(ok/1000),r=ok%1000;
  h.textContent=mayor?'⚔️ ¡Toca el número MAYOR!':`🎯 ¿Cuál tiene ${g} miles y ${r} unidades?`;j.innerHTML='';
  a.forEach(n=>{const b=document.createElement('button');b.textContent=f(n);b.onclick=()=>{if(n==ok){pts++;ronda();marc()}else b.disabled=true};j.appendChild(b)})};
 const i=setInterval(()=>{t--;marc();if(!t||!m.isConnected){clearInterval(i);j.innerHTML='';h.textContent=`¡Tiempo! Lograste ${pts} ⭐`}},1000);ronda();marc()}
const sc=document.getElementById('slide-content'),st_=document.getElementById('stage-inner');
new MutationObserver(()=>st_.querySelectorAll('.v-arma,.v-pinta').forEach(gen)).observe(st_,{childList:true,subtree:true});
let u=null;const vig=()=>{if(u===st.slide)return;u=st.slide;st_.querySelector('.v-reto')?.remove();
 const t=SL[u]?.type,r=t==='drag'||t==='fill'?0:t==='match'?1:null;
 if(r!==null){const d=document.createElement('div');d.className='v-reto';d.innerHTML='<button>⚡ Reto de 2 minutos</button>';d.firstChild.onclick=()=>reto(r);st_.appendChild(d)}};
new MutationObserver(vig).observe(sc,{childList:true});vig();st_.querySelectorAll('.v-arma,.v-pinta').forEach(gen);
const l=document.createElement('button');l.className='v-f';l.textContent='✏️ Pizarra';l.onclick=pizarra;document.body.appendChild(l);
})();
