/* Explicaciones por pasos con dibujos (como en la semana 1). El contenido va en recursos/pasos/<clase>.js (window.PASOS).
   Al terminar los pasos se ve la diapositiva original completa. */
(function(){
const M=window.PASOS,sc=document.getElementById('slide-content'),caja=document.getElementById('stage-inner');
if(!M||!sc||!caja)return;
document.head.insertAdjacentHTML('beforeend',`<style>
#stage-inner.ap>:not(#ap){display:none!important}
#ap{max-width:860px;margin:0 auto;padding:12px 12px 130px;text-align:center;color:#1e2a5a;font-family:Nunito,sans-serif}
#ap h2{font:400 clamp(1.4rem,3.5vw,2.2rem) 'Fredoka One',Nunito;background:#fff;border:3px solid #26367a;border-radius:20px;box-shadow:0 6px 0 #ffc83d;padding:12px}
.ap-g{display:flex;gap:14px;align-items:center;justify-content:center;margin:16px 0;text-align:left}.ap-g img{height:100px}
.ap-g p{background:#fff;border:3px solid #26367a;border-radius:20px;padding:10px 16px;font-weight:800;font-size:1.1rem;max-width:480px;margin:0}
#ap svg{width:100%;max-width:640px;height:auto;font-family:'Fredoka One',Nunito}
.ap-c{background:#e6efff;border:3px solid #1d4ed8;border-radius:16px;padding:10px 16px;font-weight:800;text-align:left;margin-top:14px}
.ap-b{font:400 1.1rem 'Fredoka One',Nunito;background:#ffc83d;border:3px solid #26367a;border-radius:30px;padding:10px 22px;margin-top:14px;cursor:pointer;color:#1e2a5a}</style>`);
let u=null;
function vestir(){
  const s=SL[st.slide];if(!s||u===st.slide)return;u=st.slide;
  document.getElementById('ap')?.remove();caja.classList.remove('ap');
  const P=M[s.id];if(!P||s.type!=='info')return;let n=0;
  const hoja=()=>{const [dice,dibujo,clave]=P[n];return `<h2>${s.title}</h2><div class="ap-g"><img src="../../recursos/imagenes/guias/sakura-saludo.webp" alt="Sakura"><p>${dice}</p></div>${dibujo}<div class="ap-c">🔑 ${clave}</div><button class="ap-b">${n<P.length-1?`Siguiente paso (${n+1}/${P.length})`:'Ver la lección completa'}</button>`};
  caja.insertAdjacentHTML('afterbegin',`<div id="ap">${hoja()}</div>`);caja.classList.add('ap');caja.scrollTop=0;
  const v=document.getElementById('ap');
  v.onclick=e=>{if(!e.target.classList.contains('ap-b'))return;if(++n<P.length){v.innerHTML=hoja();caja.scrollTop=0}else{caja.classList.remove('ap');v.remove()}};
}
new MutationObserver(vestir).observe(sc,{childList:true});if(sc.children.length)vestir();
})();
