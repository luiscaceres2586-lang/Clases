/* Quiz más interactivo: arrastrar para lanzar, explosión, sacudida y racha. La nota la sigue poniendo la clase. */
(function(){
const sc=document.getElementById('slide-content');if(!sc||typeof SL==='undefined'||typeof st==='undefined')return;
const J={quiz1:['✴️','Arrastra la shuriken hasta tu respuesta'],quiz2:['🥷','Arrastra al ninja hasta el portal'],evalFinal:['🔥','Arrastra la bola de fuego contra tu respuesta']};
document.head.insertAdjacentHTML('beforeend',`<style>
html body #alb{z-index:2147483250!important;overflow:auto}
html body #alb>div{margin-top:12px!important;margin-bottom:12px!important;max-height:calc(100vh - 24px);overflow:auto}
body.v-uno #cq-aviso{display:none!important}
html body #cq-aviso{top:56px!important;bottom:auto!important;right:90px!important;left:auto!important;max-width:220px}
.v-lanza{text-align:center;margin:10px 0 4px;color:#1e2a5a;font-weight:800}
.v-ficha{display:block;margin:0 auto 4px;width:84px;height:84px;border-radius:50%;font-size:44px;border:4px solid #fff;background:radial-gradient(#ffe27a,#f59e0b);box-shadow:0 0 0 4px #7c3aed,0 6px 14px #0006;cursor:grab;touch-action:none;animation:v-late 1.2s ease-in-out infinite}
.v-vuela{position:fixed!important;margin:0!important;z-index:2147483300;pointer-events:none;animation:v-gira .6s linear infinite!important}
.qj .quiz-opt.v-mira{transform:scale(1.07)!important;box-shadow:0 0 0 5px #ffd23f,0 0 24px #ffd23f!important}
.v-chispa{position:fixed;z-index:2147483300;pointer-events:none;font-size:26px;transition:transform .8s ease-out,opacity .8s}
.v-grito{position:fixed;left:0;right:0;top:36%;z-index:2147483300;pointer-events:none;text-align:center;font:400 clamp(2rem,8vw,4rem) 'Fredoka One',Nunito;color:#ffd23f;-webkit-text-stroke:2px #3b1a6b;animation:v-sube 1.3s forwards}
.v-temblor{animation:v-temblor .5s}
@keyframes v-late{50%{transform:scale(1.1)}}@keyframes v-gira{to{rotate:360deg}}
@keyframes v-sube{0%{transform:scale(.3);opacity:0}30%{transform:scale(1.15);opacity:1}100%{transform:translateY(-60px);opacity:0}}
@keyframes v-temblor{20%,60%{transform:translateX(-12px)}40%,80%{transform:translateX(12px)}}
@media(prefers-reduced-motion:reduce){.v-ficha,.v-temblor{animation:none}.v-chispa{display:none}}
</style>`);
const clave=()=>{const s=SL[st.slide];return s&&J[s.qKey]?s.qKey:null};
function poner(){const k=clave(),c=sc.querySelector('.qj');if(!k||!c||!c.querySelector('.quiz-opt:not(:disabled)')){return}
 if(sc.querySelector('.v-lanza'))return;
 const d=document.createElement('div');d.className='v-lanza';d.innerHTML=`<button type="button" class="v-ficha">${J[k][0]}</button>${J[k][1]} (o tócala)`;c.after(d);
 const f=d.firstChild;f.onpointerdown=e=>{e.preventDefault();const v=f.cloneNode(true);v.classList.add('v-vuela');document.body.appendChild(v);let o=null;
  const mv=a=>{v.style.left=a.clientX-42+'px';v.style.top=a.clientY-42+'px';const n=document.elementFromPoint(a.clientX,a.clientY)?.closest('.qj .quiz-opt:not(:disabled)')||null;if(n!==o){o?.classList.remove('v-mira');n?.classList.add('v-mira');o=n}};
  const fin=a=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',fin);removeEventListener('pointercancel',fin);v.remove();o?.classList.remove('v-mira');if(o&&a.type==='pointerup')o.click()};
  mv(e);addEventListener('pointermove',mv);addEventListener('pointerup',fin);addEventListener('pointercancel',fin)}}
function grito(t){const g=document.createElement('div');g.className='v-grito';g.textContent=t;document.body.appendChild(g);setTimeout(()=>g.remove(),1400)}
function fiesta(){for(let i=0;i<18;i++){const p=document.createElement('span');p.className='v-chispa';p.textContent=['⭐','✨','💥','🌸'][i%4];p.style.cssText=`left:${innerWidth/2}px;top:${innerHeight*.45}px`;document.body.appendChild(p);
 requestAnimationFrame(()=>requestAnimationFrame(()=>{const a=i/18*6.283,r=120+Math.random()*160;p.style.transform=`translate(${Math.cos(a)*r}px,${Math.sin(a)*r}px) rotate(360deg)`;p.style.opacity=0}));setTimeout(()=>p.remove(),900)}}
const vistas={};let racha=0;
function mirar(){for(const k in J){const r=st.quizActs?.[k]?.resps||[],n=r.length;
 if(k in vistas&&n===vistas[k]+1){if(r[n-1].correcta){racha++;fiesta();grito(racha>1?`¡Racha x${racha}!`:'¡Golpe certero!')}else{racha=0;sc.classList.remove('v-temblor');void sc.offsetWidth;sc.classList.add('v-temblor');grito('¡Casi! Lee la pista')}}
 vistas[k]=n}}
setInterval(()=>{mirar();poner()},300);
})();
