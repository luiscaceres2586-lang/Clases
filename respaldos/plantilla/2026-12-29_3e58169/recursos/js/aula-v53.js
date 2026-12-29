/* Menú, accesos pequeños y quiz de puntería: Semana 1 Aritmética 4° P1. */
(function(){
const I='../../recursos/imagenes/jefe/';
document.head.insertAdjacentHTML('beforeend',`<style>
#v39-btn,[title="Menú de la clase"]{background:#ffc83d!important;border:3px solid #fff!important;border-radius:12px!important;font-size:0!important}
#v39-btn>*,[title="Menú de la clase"]>*{display:none!important}
#v39-btn::after,[title="Menú de la clase"]::after{content:'☰';font:900 24px sans-serif;color:#1e2a5a}
#aria-fab{transform:scale(.6);transform-origin:100% 100%}
#cq-dock{transform:scale(.65);transform-origin:100% 50%}
.v-f{left:auto!important;right:10px;bottom:84px!important;font-size:.8rem!important;padding:5px 10px!important}
.v-juego>.guia-escena,.v-juego .quiz-ctx{display:none!important}
.v-juego .mc{background:linear-gradient(#1b2a6b 0,#5b4bb7 55%,#f59e7a 85%,#2f6b3c 85%)!important;border:4px solid #26367a!important;border-radius:24px!important;padding:16px!important;position:relative}
.v-juego .mc p{background:#fff3cf;border:4px solid #8a5a22;border-radius:14px;padding:12px;text-align:center;font-size:1.25rem!important;color:#3b2506!important}
.v-blancos{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px!important;align-items:end}
.v-blancos .quiz-opt{display:flex!important;flex-direction:column;align-items:center;justify-content:flex-end;gap:6px;min-height:170px!important;border:4px solid #8a5a22!important;border-radius:18px!important;font-size:1.15rem!important;text-align:center;transition:transform .2s}
.v-blancos .quiz-opt::before{content:'';width:100px;height:100px;background:var(--m) 0 0/1300% 100% no-repeat;animation:v-13 1.3s steps(13,jump-none) infinite}
.v-blancos .quiz-opt:not(:disabled):hover{transform:translateY(-8px)}
@keyframes v-13{to{background-position-x:100%}}
@media(prefers-reduced-motion:reduce){.v-blancos .quiz-opt::before{animation:none}}
</style>`);
const M=['oni','villano','veloz','oni'];
const sc=document.getElementById('slide-content');
function montar(){
 const ops=sc.querySelectorAll('.quiz-opt');sc.classList.toggle('v-juego',!!ops.length);
 const mc=ops[0]&&sc.querySelector('.tg .mc');if(!mc||mc.contains(ops[0]))return;
 const caja=ops[0].parentNode;caja.classList.add('v-blancos');
 ops.forEach((b,i)=>b.style.setProperty('--m',`url(${I}${M[i%4]}.webp)`));
 mc.appendChild(caja);mc.insertAdjacentHTML('beforeend',`<div class="v-heroe" role="img" aria-label="Sakura"></div>`);
}
new MutationObserver(montar).observe(sc,{childList:true,subtree:true});montar();
})();
