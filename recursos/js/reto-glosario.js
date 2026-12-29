/* Batalla del guardián (pantalla 5) y cartas ninja (pantalla 6), hechas con el GLOSARIO de cada clase. No cambia la nota. */
(()=>{
if(typeof GLOSARIO==='undefined'||GLOSARIO.length<4)return;
const tec=/_tec4_/.test(location.pathname),fondo=tec?'linear-gradient(#06403c,#0f766e)':'linear-gradient(#1b1f4b,#3b2a6e)';
document.head.insertAdjacentHTML('beforeend',`<style>
.rg{max-width:720px;margin:12px auto;background:${fondo};border-radius:18px;padding:12px;color:#fff;text-align:center;font-family:B,sans-serif}
.rg h3{font-family:T,sans-serif;font-weight:400;margin:0 0 6px;color:#ffe08a}
.rg .top{display:flex;gap:12px;align-items:center}
.rg .malo{width:84px;height:84px;flex:none;background:url(../../recursos/imagenes/jefe/villano.webp) 0 0/1300% 100% no-repeat}
.rg .vida{height:14px;background:#0006;border-radius:9px;overflow:hidden;margin:6px 0}.rg .vida i{display:block;height:100%;background:linear-gradient(90deg,#ff6b6b,#ffd43b);transition:width .4s}
.rg .def{font-weight:800;font-size:1.05rem;margin:8px 0}
.rg .ops,.rg .cartas{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.rg button{font:800 1rem B,sans-serif;border:0;border-radius:14px;padding:10px 14px;background:#ffe29a;color:#3b2200;box-shadow:0 4px 0 #b88a1e;cursor:pointer;min-height:48px}
.rg button:disabled{opacity:.45}
.rg .cartas button{flex:1 1 180px;min-height:96px}.rg .cartas button.abierta{background:#fff;color:#182653}
.rg.golpe .malo{animation:rg-g .45s}@keyframes rg-g{25%{transform:translateX(-10px);filter:brightness(2)}75%{transform:translateX(10px)}}
.rg.fin .malo{opacity:.25;transform:rotate(80deg);transition:1s}
</style>`);
const mezcla=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const tapa=g=>g.definicion.split(g.termino).join('_____');
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function batalla(){const c=document.createElement('div');c.className='rg';let lista=mezcla(GLOSARIO).slice(0,5),n=0,ops,msg='Cada acierto le quita poder.';
 const nueva=()=>ops=n<lista.length?mezcla([lista[n],...mezcla(GLOSARIO.filter(g=>g.termino!==lista[n].termino)).slice(0,2)]):[];
 const pinta=()=>{const fin=n===lista.length;c.classList.toggle('fin',fin);
  c.innerHTML=`<div class="top"><div class="malo" role="img" aria-label="Guardián"></div><div style="flex:1"><h3>⚔️ Vence al guardián</h3><div class="vida"><i style="width:${(lista.length-n)/lista.length*100}%"></i></div></div></div>
  <div class="def">${fin?'🏆 ¡Venciste al guardián!':'¿Qué es? «'+esc(tapa(lista[n]))+'»'}</div><div class="ops">${fin?'<button type="button" data-otra>Jugar otra vez</button>':ops.map(g=>`<button type="button" data-t="${esc(g.termino)}">${esc(g.termino)}</button>`).join('')}</div><p aria-live="polite">${fin?'':msg}</p>`};
 c.onclick=e=>{e.stopPropagation();const b=e.target.closest('button');if(!b)return;
  if('otra'in b.dataset){lista=mezcla(GLOSARIO).slice(0,5);n=0;msg='¡Otra vez!';nueva();pinta()}
  else if(b.dataset.t===lista[n].termino){msg='⚔️ ¡Golpe certero!';n++;nueva();pinta();c.classList.remove('golpe');void c.offsetWidth;c.classList.add('golpe')}
  else{b.disabled=true;c.querySelector('p').textContent='Casi. Lee la pista otra vez.'}};
 nueva();pinta();return c}
function cartas(){const c=document.createElement('div');c.className='rg';
 c.innerHTML=`<h3>🃏 Cartas ninja: toca para descubrir</h3><div class="cartas">${GLOSARIO.slice(0,6).map((g,i)=>`<button type="button" data-i="${i}">${esc(g.termino)}</button>`).join('')}</div>`;
 c.onclick=e=>{e.stopPropagation();const b=e.target.closest('[data-i]');if(!b)return;const g=GLOSARIO[b.dataset.i],a=b.classList.toggle('abierta');b.textContent=a?g.definicion:g.termino};return c}
const hechos={4:batalla,5:cartas},nodos={};
setInterval(()=>{const sc=document.getElementById('slide-content'),f=hechos[st.slide];
 for(const k in nodos)if(+k!==st.slide)nodos[k].remove();
 if(!sc||!f||!sc.children.length)return;const x=nodos[st.slide]||(nodos[st.slide]=f());if(x.parentNode!==sc)sc.appendChild(x)},300);
})();
