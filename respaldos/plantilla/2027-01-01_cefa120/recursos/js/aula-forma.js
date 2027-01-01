/* Forma de la semana 1 (Aritmética 4° P1) para las demás clases. La guía tiene sus propios módulos (aula-v51 a v54).
   No cambia lecciones ni notas: el reto usa solo preguntas de quizzes que el estudiante ya terminó. */
(function(){
if(/semana1_mat4_p1\.html/.test(location.pathname)||window.__aulaForma)return;window.__aulaForma=1;
const sc=document.getElementById('slide-content'),caja=document.getElementById('stage-inner');
if(!sc||!caja||typeof SL==='undefined')return;
window.renderSelectorAvatar=()=>'';
document.head.insertAdjacentHTML('beforeend',`<style>
.guia-escena{padding:6px 12px!important;margin-bottom:8px!important;min-height:0!important}
.guia-escena img{max-height:56px!important;width:auto!important}
body.v-nojefe :is(.jf-strip,.arena,#jf-intro){display:none!important}
#slide-content .quiz-opt{min-height:64px;font-size:1.1rem;border-width:3px}
.af-btn{display:block;margin:10px auto 130px;font:400 1.1rem 'Fredoka One',Nunito;background:#ffc83d;color:#1e2a5a;border:3px solid #26367a;border-radius:30px;padding:8px 18px;cursor:pointer}
#af-reto{position:fixed;inset:0;z-index:5000;background:#14204de6;overflow:auto;padding:12px;font-family:Nunito,sans-serif}
#af-reto>div{max-width:720px;margin:auto;background:#fff;color:#1e2a5a;border-radius:20px;padding:16px;text-align:center}
#af-reto button{display:block;width:100%;margin:8px 0;padding:12px;font:800 1.05rem Nunito;color:#1e2a5a;background:#fff;border:3px solid #26367a;border-radius:14px;cursor:pointer}
#af-reto button:disabled{opacity:.35}</style>`);
const hechas=()=>SL.filter(s=>s.qKey&&s.preguntas&&((st.quizActs||{})[s.qKey]?.resps||[]).length>=s.preguntas.length).flatMap(s=>s.preguntas).filter(p=>p.opciones);
function reto(){
  const banco=hechas().sort(()=>Math.random()-.5);let t=120,pts=0,i=0;
  const o=document.createElement('div');o.id='af-reto';
  o.innerHTML='<div><h2>⚡ Reto de 2 minutos</h2><p class="af-m"></p><p class="af-c"></p><h3></h3><section></section><button data-x>Cerrar</button></div>';
  document.body.appendChild(o);
  const q=s=>o.querySelector(s),marca=()=>q('.af-m').textContent=`⏱️ ${t} s · ⭐ ${pts} (práctica, no da nota)`;
  const fin=()=>{clearInterval(c);q('.af-c').textContent='';q('h3').textContent=`Terminaste con ${pts} ⭐`;q('section').innerHTML=''};
  const ronda=()=>{const p=banco[i++%banco.length];q('.af-c').innerHTML=p.contexto||'';q('h3').innerHTML=p.pregunta;q('section').innerHTML='';
    [...p.opciones].sort(()=>Math.random()-.5).forEach(a=>{const b=document.createElement('button');b.innerHTML=a.texto;
      b.onclick=()=>{if(a.correcta){pts++;marca();ronda()}else b.disabled=true};q('section').appendChild(b)})};
  const c=setInterval(()=>{if(!o.isConnected)return clearInterval(c);t--;marca();if(t<=0)fin()},1000);
  q('[data-x]').onclick=()=>{clearInterval(c);o.remove()};marca();ronda();
}
let u=null;
function vig(){
  const s=SL[st.slide];if(!s)return;
  document.body.classList.toggle('v-nojefe',s.qKey!=='evalFinal');
  if(u===st.slide)return;u=st.slide;caja.querySelector(':scope>.af-btn')?.remove();
  if(['drag','fill','match'].includes(s.type)&&hechas().length){const b=document.createElement('button');b.className='af-btn';b.textContent='⚡ Reto de 2 minutos';b.onclick=reto;caja.appendChild(b)}
}
new MutationObserver(vig).observe(sc,{childList:true});vig();
})();
