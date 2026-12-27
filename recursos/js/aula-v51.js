/* Orden visual: solo Semana 1 Aritmética 4° P1. Para deshacer, quitar su <script>. */
(function(){
window.renderSelectorAvatar=()=>'';
const C=['#c2410c','#a21caf','#6d28d9','#1d4ed8','#047857','#b91c1c'];
const P=['Centenas de mil','Decenas de mil','Unidades de mil','Centenas','Decenas','Unidades'];
const V=[100000,10000,1000,100,10,1], f=n=>n.toLocaleString('de-DE');
const num=(s,m='')=>[...s.replace('.','')].map((d,i)=>`<b style="color:${C[i]}" class="${m.includes(i)?'v-m':''}">${d}</b>`).join('');
const anat=s=>`<div class="v-an">${[...s.replace('.','')].map((d,i)=>`<button style="--c:${C[i]}" data-v="${d} está en las ${P[i].toLowerCase()}: vale ${f(d*V[i])}"><strong>${d}</strong><i>▲</i><span>${P[i]}</span></button>`).join('')}</div><p class="v-r">👆 Toca una cifra para descubrir cuánto vale.</p>`;
const vs=(a,x,b,y,m)=>`<div class="v-vs"><div><strong>${num(a,m)}</strong>${x}</div><div><strong>${num(b,m)}</strong>${y}</div></div>`;
const caja=(t,x)=>`<div class="v-c v-${t[0]}"><h4>${{C:'🔑 Concepto clave',R:'📌 Recuerda',S:'💡 ¿Sabías que…?'}[t]}</h4>${x}</div>`;
/* clave: comienzo del título; lista de ideas [diálogo, dibujo, recuadro] */
const M={
'Recordamos':[['Ya sabes contar hasta 99.999. ¿Qué pasa si sumas 1?','<div class="v-sum"><b style="background:#1d4ed8">99.999</b> + <b style="background:#047857">1</b> = <b style="background:#c2410c">100.000</b></div>',caja('C','<b>100.000</b> es el primer número de seis cifras.')]],
'Mago':[['¡El Mago del Caos revolvió las cifras! Ordena sus casas para vencerlo.','<img src="../../recursos/imagenes/jefe/villano.webp" alt="Mago" style="height:220px">',caja('R','Cada acierto le quita poder.')]],
'Posiciones':[['Cada cifra tiene su casa. ¡Mira dónde vive cada una en 345.678!',anat('345.678'),caja('C','El <b>lugar</b> de una cifra decide cuánto vale.')],['Ahora construye tú. Usa + y − en cada casa.','<div class="v-arma" data-meta="245030"></div>',caja('R','Una casa vacía se marca con <b>0</b>.')],['Elige un color de abajo y pinta cada cifra según su casa.','<div class="v-pinta"></div>',caja('S','Seis cifras forman dos grupos: <b>miles</b> y <b>unidades</b>.')]],
'Leer':[['Parte el número en dos grupos de tres y lee cada uno.',vs('345','trescientos cuarenta y cinco <b>mil</b>','678','seiscientos setenta y ocho'),caja('R','El punto se lee <b>«mil»</b>.')],['Compara: ¿qué pasa si borramos el cero?',vs('305.020','trescientos cinco mil veinte','35.020','treinta y cinco mil veinte'),caja('R','El cero no suma, pero <b>guarda el lugar</b>.')]],
'Descomponer':[['Desarmamos 345.678 como piezas de construcción.',`<div class="v-sum">${[...'345678'].map((d,i)=>`<b style="background:${C[i]}">${f(d*V[i])}</b>`).join(' + ')}</div>`,caja('C','Descomponer es escribir el número como <b>suma</b> del valor de sus cifras.')],['Mira de izquierda a derecha hasta hallar la primera cifra diferente.',vs('345.678','tiene 7 decenas','345.687','tiene 8 decenas',[4])+'<p class="v-r">345.678 &lt; 345.687</p>',caja('R','La boca abierta del signo mira al número <b>mayor</b>.')],['Ponlos en fila, como una escalera.',`<div class="v-esc">${['120.500','125.000','345.678'].map((n,i)=>`<b style="height:${60+i*40}px">${n}</b>`).join('')}</div>`,caja('S','De menor a mayor se llama orden <b>ascendente</b>.')]]};
const RUTA=['Las posiciones','Leer y escribir','Descomponer','Comparar','Ordenar'];
document.head.insertAdjacentHTML('beforeend',`<style>
#stage-inner.v51>:not(#v51){display:none!important}
#v51{font-family:Nunito,sans-serif;max-width:920px;margin:0 auto;padding:12px 12px 130px;color:#1e2a5a;text-align:center}
#v51 h2,#v51 h4{font-family:'Fredoka One',Nunito,sans-serif;font-weight:400;margin:0}
#v51 h2{font-size:clamp(1.5rem,4vw,2.4rem);background:#fff;border:3px solid #26367a;border-radius:20px;box-shadow:0 6px 0 #ffc83d;padding:14px;margin-bottom:20px}
.v-g{display:flex;gap:14px;align-items:center;justify-content:center;text-align:left;margin-bottom:18px}.v-g img{height:110px}
.v-g p{background:#fff;border:3px solid #26367a;border-radius:20px;padding:12px 18px;font-weight:800;margin:0;max-width:460px}
.v-an{display:grid;grid-template-columns:repeat(6,1fr);gap:8px}
.v-an button{background:none;border:0;padding:0;cursor:pointer;font-family:inherit;display:flex;flex-direction:column}
.v-an strong{font-size:clamp(2rem,7vw,4rem);color:#fff;background:var(--c);border-radius:14px}
.v-an i{color:var(--c);font-style:normal}
.v-an span{background:#fff;border:2px solid var(--c);border-radius:10px;padding:6px 2px;font:800 clamp(.6rem,1.6vw,.9rem) Nunito;flex:1}
.v-r{font-weight:800;background:#fff;border-radius:12px;padding:8px}
.v-vs{display:grid;grid-template-columns:1fr 1fr;gap:14px}.v-vs>div{background:#fff;border:3px solid #8da2e8;border-radius:18px;padding:14px}
.v-vs strong{display:block;font-size:clamp(1.8rem,6vw,3.2rem)}.v-m{background:#ffe066;border-radius:8px}
.v-sum b,.v-esc b{display:inline-block;color:#fff;border-radius:10px;padding:8px 12px;margin:4px;font-size:1.2rem}
.v-esc{display:flex;justify-content:center;align-items:flex-end}.v-esc b{background:#1d4ed8}
.v-c{border-radius:16px;padding:12px 18px;margin-top:18px;text-align:left}
.v-C{background:#e6efff;border:3px solid #1d4ed8}.v-R{background:#fff4e0;border:3px dashed #d97706}.v-S{background:#f2eaff;border:3px solid #7c3aed}
.v-ruta{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;padding:0;list-style:none}
.v-ruta li{flex:1 1 140px;background:#fff;border:3px solid #26367a;border-radius:16px;padding:10px;font-weight:800}
.v-ruta em{display:block;font:400 1.8rem 'Fredoka One';color:#d97706}
.v-btn{font:400 1rem 'Fredoka One';background:#ffc83d;border:3px solid #26367a;border-radius:30px;padding:10px 22px;margin-top:18px;cursor:pointer;color:#1e2a5a}
</style>`);
let ult=null;
function vestir(){
 const caj=document.getElementById('stage-inner'),s=SL[st.slide];if(!s||ult===st.slide)return;ult=st.slide;
 document.getElementById('v51')?.remove();caj.classList.remove('v51');
 const tit=s.titulo||s.title||'';
 const k=s.type==='info'&&Object.keys(M).find(k=>tit.includes(' '+k));
 if(!k&&s.type!=='intro')return;
 const ideas=M[k];let n=0;
 const hoja=()=>{const m=ideas&&ideas[n];return m?`<h2>${tit}</h2><div class="v-g"><img src="../../recursos/imagenes/guias/sakura-saludo.webp" alt="Sakura"><p>${m[0]}</p></div>${m[1]}${m[2]}<button class="v-btn">${n<ideas.length-1?`Siguiente idea (${n+1} de ${ideas.length}) ▶`:'Seguir: ejemplo paso a paso ▼'}</button>`
 :`<h2>Números de seis cifras</h2>${caja('C','Hoy aprenderás a <b>leer, escribir, descomponer, comparar y ordenar</b> números hasta 999.999.')}<h4 style="margin-top:20px">Tu camino en 5 pasos</h4><ol class="v-ruta">${RUTA.map((r,i)=>`<li><em>${i+1}</em>${r}</li>`).join('')}</ol><button class="v-btn">Comenzar ▼</button>`};
 caj.insertAdjacentHTML('afterbegin',`<div id="v51">${hoja()}</div>`);
 caj.classList.add('v51');caj.scrollTop=0;
 const v=document.getElementById('v51');
 v.onclick=e=>{const b=e.target.closest('[data-v]');if(b)v.querySelector('.v-r').textContent=b.dataset.v;
  if(e.target.classList.contains('v-btn')){if(ideas&&n<ideas.length-1){n++;v.innerHTML=hoja();caj.scrollTop=0}else{caj.classList.remove('v51');v.remove()}}};
}
const o=document.getElementById('slide-content');
new MutationObserver(vestir).observe(o,{childList:true});if(o.children.length)vestir();
})();
