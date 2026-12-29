/* Tienda del dojo, cupones y segunda oportunidad (Profe Luis) */
(()=>{
const COSTO=8,R='../../recursos/imagenes/';
const T=[['sakura','Jugar los quizzes con Sakura',15],['marco','Marco dorado en tu menú',10],['oro','Pintura dorada para las casas',5]];
const C=[['ayudante','Ser ayudante del profe',40],['juego','Escoger el juego de la pausa',30],['nota','Felicitación para la casa',25]];
document.head.insertAdjacentHTML('beforeend',`<style>#dj{position:fixed;inset:0;background:#0e1330f2;z-index:10001;overflow:auto;padding:14px}#dj>div{max-width:520px;margin:auto;background:#fff;color:#182653;border-radius:20px;padding:16px;text-align:center}#dj p{display:flex;justify-content:space-between;align-items:center;gap:8px;border:2px solid #dbe3f8;border-radius:12px;padding:8px;text-align:left}#dj button,#djBtn,.dj2{font-weight:700;border:0;border-radius:12px;padding:10px 14px;margin:4px;background:#ffd84d;color:#182653;cursor:pointer}#dj button:disabled{opacity:.45}body.marco #sidebar{box-shadow:inset 0 0 0 5px #ffd84d}</style>`);
const tengo=()=>st.dojo||(st.dojo={items:[],cupones:[]});
function aplicar(){const d=tengo();document.body.classList.toggle('marco',d.items.includes('marco'));
 const h=document.querySelector('.qa .h');if(h&&d.items.includes('sakura')&&!h.src.includes('sakura')){h.src=R+'guias/sakura-saludo.webp';h.alt='Sakura'}}
function tienda(){document.getElementById('dj')?.remove();const d=tengo(),s=st.monedas||0,o=document.createElement('div');o.id='dj';
 const fila=(k,n,p,ya)=>`<p><span>${n}<br><small>${p} monedas</small></span><button data-k="${k}" ${ya||s<p?'disabled':''}>${ya?'Ya es tuyo':'Comprar'}</button></p>`;
 o.innerHTML=`<div><button data-x>Cerrar</button><h2>Tienda del dojo</h2><b>Tienes ${s} monedas</b><h3>Para tu ninja</h3>${T.map(i=>fila(...i,d.items.includes(i[0]))).join('')}${d.items.includes('oro')?'<button data-pintar>Usar pintura dorada</button>':''}<h3>Cupones de aula</h3>${C.map(i=>fila(...i,false)).join('')}<h3>Mis cupones</h3>${d.cupones.map((c,i)=>`<p><span>${c.n}<br><small>${c.q} · ${c.f} · ${c.ok?'Entregado':'Muéstraselo al profe'}</small></span>${st.modoAdmin&&!c.ok?`<button data-ok="${i}">Entregado</button>`:''}</p>`).join('')||'<small>Aún no tienes.</small>'}</div>`;
 o.onclick=e=>{const x=e.target.dataset;if('x' in x)return o.remove();if('pintar' in x){window.tinta='#ffc400';return o.remove()}
  if(x.ok){d.cupones[x.ok].ok=1}else if(x.k){const it=[...T,...C].find(i=>i[0]===x.k);if((st.monedas||0)<it[2])return;st.monedas-=it[2];
   if(T.includes(it))d.items.push(it[0]);else d.cupones.push({n:it[1],q:localStorage.getItem('mat4p1_current_student')||'Sin nombre',f:new Date().toLocaleDateString('es-CO'),ok:0})}else return;
  save();aplicar();tienda()};document.body.append(o)}
/* Segunda oportunidad: solo quiz 1 y 2, una vez por quiz, sin haber visto la explicación */
function segunda(){const box=document.getElementById('modal-box'),r=box?.querySelector('[data-retro-quiz]');if(!r||box.querySelector('.dj2'))return;
 const s=SL[st.slide],k=s?.qKey;if(k!=='quiz1'&&k!=='quiz2')return;const q=st.quizActs[k],idx=(q?.idx||0)-1,res=q?.resps?.find(x=>x.idx===idx);
 st.v2seg=st.v2seg||{};if(!res||res.correcta||st.v2seg[k]||(st.monedas||0)<COSTO)return;
 const ocultos=[...box.children].map(e=>[e,e.style.display]);ocultos.forEach(([e])=>e.style.display='none');
 const p=document.createElement('div');p.innerHTML=`<h3>Casi, ninja</h3><p>Puedes repetir esta pregunta por ${COSTO} monedas (una vez en este quiz).</p><button class="dj2" data-a="si">Segunda oportunidad</button><button class="dj2" data-a="no">Ver la explicación</button>`;box.append(p);
 const volver=()=>{p.remove();ocultos.forEach(([e,d])=>e.style.display=d)};
 p.onclick=e=>{const a=e.target.dataset.a;if(a==='no'){volver();p.className='';const m=document.createElement('i');m.className='dj2';m.hidden=true;box.append(m)}
  if(a==='si'){p.innerHTML=/semana1_mat4_/.test(location.pathname)||typeof GLOSARIO==='undefined'?'<h3>Mini repaso</h3><p>Desde la derecha: unidades, decenas, centenas, unidades de mil, decenas de mil, centenas de mil.</p><p>Para comparar, mira cifra por cifra desde la izquierda.</p><button class="dj2" data-a="ya">Reintentar</button>':'<h3>Mini repaso</h3>'+GLOSARIO.slice(0,3).map(g=>'<p><b>'+g.termino+':</b> '+g.definicion+'</p>').join('')+'<button class="dj2" data-a="ya">Reintentar</button>'}
  if(a==='ya'){st.monedas-=COSTO;st.v2seg[k]=1;q.resps=q.resps.filter(x=>x!==res);q.idx=idx;q.completado=false;delete st.acts['quiz_retro_pend_'+k];st.aciertos=aciertosReal();save();updateScoreUI();volver();
   (window.closeModal||window.cerrarModal||(()=>{}))();render()}}}
const b=document.createElement('button');b.id='djBtn';b.textContent='🛒 Tienda del dojo';b.onclick=tienda;document.getElementById('slide-list')?.before(b);
new MutationObserver(()=>{aplicar();segunda()}).observe(document.body,{childList:true,subtree:true});aplicar();
})();
