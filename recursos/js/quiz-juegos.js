/* Quiz en modo juego (Profe Luis). No califica: al final pulsa el botón original. */
(()=>{
const R='../../recursos/imagenes/',sc=document.getElementById('slide-content');if(!sc)return;
const M=[
 {t:'Tiro shuriken',d:'Toca la diana de tu respuesta',bg:'night',tiro:'✴️'},
 {t:'Carrera de portales',d:'Toca el portal y Antarez corre hasta él',bg:'jungle'},
 {t:'Batalla contra la Sombra',d:'Elige tu hechizo para atacar',bg:'desert',tiro:'🔥',jefe:1}];
const P='#slide-content .qj';
document.head.insertAdjacentHTML('beforeend',`<style>
#slide-content .v5duelo,#slide-content .v-heroe{display:none!important}
body:has(#slide-content .qj) #aria-fab{display:none!important}
#slide-content.v-juego .quiz-ctx{display:block!important}
.qa{position:relative;height:170px;border-radius:20px 20px 0 0;background:center bottom/cover;color:#fff;overflow:hidden;margin-top:10px}
.qa header{background:#0b102bcc;padding:8px;text-align:center;font:400 1.15rem T,sans-serif}.qa header small{display:block;font:600 .8rem B,sans-serif}
.qa .h{position:absolute;left:12px;bottom:4px;height:96px}.qa .j{position:absolute;right:12px;bottom:4px;height:104px}.qa progress{position:absolute;right:12px;top:58px;width:110px}
${P}{display:grid!important;grid-template-columns:1fr 1fr!important;gap:12px!important;padding:14px!important;background:#141a3d;border-radius:0 0 20px 20px;margin:0 0 12px}
${P} .quiz-opt{position:relative;margin:0!important;min-height:96px!important;font:400 1.15rem T,sans-serif!important;color:#182653!important;background:#fff!important;border:4px solid #ffd84d!important;box-shadow:0 6px 0 #0008!important;cursor:pointer;transition:transform .12s}
${P} .quiz-opt:not(:disabled):hover,${P} .quiz-opt:focus-visible{transform:translateY(-5px) scale(1.02)}
${P} .quiz-opt::after{content:attr(data-n);position:absolute;top:4px;left:8px;width:22px;height:22px;border-radius:50%;background:#182653;color:#fff;font:700 .8rem/22px B}
${P}.q0 .quiz-opt{border-radius:999px!important;border-color:#e8456b!important;background:radial-gradient(#fff 55%,#ffd7df 56% 68%,#fff 69% 80%,#ff9db0 81%)!important}
${P}.q1 .quiz-opt{border-radius:70px 70px 12px 12px!important;border:6px solid #38e0c8!important;background:radial-gradient(#fff 55%,#b9fff2)!important}
${P}.q2 .quiz-opt{border-radius:14px!important;background:linear-gradient(#fff,#ffe9b0)!important;border-color:#f07b00!important}
/* Pregunta y respuestas juntas en una sola pantalla */
#slide-content:has(.qj)>:is(.guia-escena,.slide-title,.slide-sub){display:none!important}
#slide-content .quiz-ctx{margin:0 0 6px!important;padding:6px 14px!important;font-size:1rem!important;line-height:1.3!important;text-align:center}
#slide-content .quiz-ctx br{display:none}
#slide-content:has(.qj) .mc{margin:0 0 8px!important;padding:10px 16px!important;text-align:center}
#slide-content:has(.qj) .mc p{margin:0!important;font-size:clamp(1.4rem,4.2vh,2.1rem)!important;font-weight:800!important;line-height:1.25!important;color:#182653!important}
#slide-content .qa{height:66px!important;margin:0!important;border-radius:14px 14px 0 0}
#slide-content .qa header{padding:4px;font-size:1rem}#slide-content .qa header small{font-size:.75rem}
#slide-content .qa .h{height:60px!important;bottom:0}#slide-content .qa .j{height:60px!important;bottom:0}#slide-content .qa progress{top:auto;bottom:6px;right:80px;width:80px}
${P}{padding:10px!important;gap:10px!important}
${P} .quiz-opt,${P}.q0 .quiz-opt,${P}.q1 .quiz-opt,${P}.q2 .quiz-opt{display:flex!important;align-items:center;justify-content:center;gap:12px;min-height:clamp(62px,12vh,96px)!important;padding:8px 14px 8px 34px!important;font-size:clamp(1.25rem,3.6vh,1.8rem)!important;background:#fff!important;border-radius:18px!important}
#slide-content:has(.qj)>:is(.quiz-ctx,.mc,.qa,.qj){width:100%;max-width:920px;margin-left:auto!important;margin-right:auto!important;box-sizing:border-box}
${P}{padding:8px!important;gap:8px!important}
${P} .quiz-opt,${P}.q0 .quiz-opt,${P}.q1 .quiz-opt,${P}.q2 .quiz-opt{min-height:clamp(56px,10.5vh,84px)!important;padding:6px 14px 6px 50px!important}
${P} .quiz-opt::after{top:50%;left:10px;transform:translateY(-50%);width:32px;height:32px;line-height:32px;text-align:center;font-size:1rem;font-weight:800;background:linear-gradient(#ffe57a,#ffc21f);color:#182653;border:2px solid #182653;box-shadow:0 3px 0 #18265355}
@media(max-width:560px){${P}{grid-template-columns:1fr!important}#slide-content .qa{display:none}}
</style>`);
let quiz=-1,clave='';
function montar(){
 const b=sc.querySelector('.quiz-opt[onclick]');if(!b)return;const caja=b.parentNode;if(caja.classList.contains('qj'))return;
 const titulo=(sc.querySelector('.slide-title')||{}).textContent||'';
 const k=typeof st==='undefined'?0:st.slide;
 const lista=typeof SL==='undefined'?[]:SL.map((s,i)=>s.preguntas?i:-1).filter(i=>i>=0);
 const n=Math.max(0,lista.indexOf(k))%3,m=M[n];
 caja.classList.remove('v5ops','v-blancos');caja.classList.add('qj','q'+n);
 sc.querySelector('.qa')?.remove();
 const c=sc.textContent.match(/(\d+)\s*(?:\/|de)\s*(\d+)/),vida=c?c[2]-c[1]+1:1,max=c?+c[2]:1;
 caja.insertAdjacentHTML('beforebegin',`<div class="qa" style="background-image:url(${R}quiz/${m.bg}.webp)"><header>${m.t}<small>${m.d}</small></header><img class="h" src="${R}juego-ninja/personajes/antarez/mov_01.webp" alt="Antarez">${m.jefe?`<progress max="${max}" value="${vida}" aria-label="Vida del jefe"></progress><img class="j" src="${R}juego-ninja/jefe_sombra.webp" alt="Ninja sombra">`:''}</div>`);
 caja.querySelectorAll('.quiz-opt').forEach((x,i)=>x.dataset.n=i+1);
 requestAnimationFrame(()=>(sc.querySelector('.quiz-ctx')||sc.querySelector('.mc'))?.scrollIntoView({block:'nearest'}));
}
function jugar(b){
 const caja=b.parentNode,m=M[+caja.className.match(/q(\d)/)[1]],h=sc.querySelector('.qa .h'),j=sc.querySelector('.qa .j');
 caja.dataset.ocupado=1;const a=h.getBoundingClientRect(),z=(j||b).getBoundingClientRect();
 const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const p=document.createElement(m.tiro?'span':'img');if(m.tiro)p.textContent=m.tiro;else{p.src=h.src;h.style.visibility='hidden'}
 p.style.cssText=`position:fixed;z-index:9999;pointer-events:none;left:${a.left}px;top:${a.top+(m.tiro?30:0)}px;font-size:42px;height:${m.tiro?'auto':'96px'}`;document.body.append(p);
 p.animate([{transform:'none'},{transform:`translate(${z.left+z.width/2-a.left-30}px,${z.top+z.height/2-a.top-40}px) ${m.tiro?'rotate(720deg)':'scale(.4)'}`}],{duration:quieto?1:550,easing:'ease-in',fill:'forwards'});
 setTimeout(()=>{p.remove();j?.animate([{transform:'translateX(-14px)',filter:'brightness(3)'},{transform:'none'}],350);
  b.dataset.ok=1;b.click();delete caja.dataset.ocupado;h.style.visibility=''},quieto?20:600);
}
window.addEventListener('click',e=>{const b=e.target.closest?.('#slide-content .qj .quiz-opt');if(!b||b.disabled)return;
 if(b.dataset.ok){delete b.dataset.ok;return}
 e.stopImmediatePropagation();e.preventDefault();if(!b.parentNode.dataset.ocupado)jugar(b)},true);
document.addEventListener('keydown',e=>{if(!/^[1-4]$/.test(e.key)||e.target.matches('input,textarea'))return;sc.querySelector(`.qj .quiz-opt[data-n="${e.key}"]`)?.click()});
new MutationObserver(montar).observe(sc,{childList:true,subtree:true});montar();
})();
