/* Semana 1: herramientas en el menú, marcos del juego y "aprende antes de jugar" (Profe Luis) */
(()=>{
const U='../../recursos/imagenes/ui/',bg=n=>`url(${U}${n}.webp) center/100% 100% no-repeat`,S='#slide-content,#v51';
document.head.insertAdjacentHTML('beforeend',`<style>
#herr7{display:grid;gap:8px;padding:8px;justify-items:stretch}
#herr7>*{position:static!important;transform:none!important;inset:auto!important;margin:0!important;display:flex;align-items:center;justify-content:center;gap:8px;max-width:100%}
#herr7 #aria-fab{width:100%!important;height:64px!important;background:#fff!important;border-radius:16px!important}#herr7 #aria-fab img{width:52px!important;height:52px!important;object-fit:contain}#herr7 #aria-fab::after{content:'Pregúntale a ARIA';font:400 1rem T,sans-serif;color:#182653}
#app #stage{padding-bottom:0!important}#herr7 #aria-fab{transform:none!important;font-size:1rem}
:is(${S}) :is(.slide-title,h1,h2){background:${bg('placa_violeta_fina')}!important;border:0!important;box-shadow:none!important;color:#fff!important;text-shadow:0 2px 3px #000a;padding:30px 62px!important;line-height:1.2;font-size:1.2rem!important;text-align:center!important;border-radius:0!important}
:is(${S}) :is(.v-btn,.go){background:${bg('placa_dorada_fina')}!important;border:0!important;box-shadow:none!important;color:#3b1d00!important;padding:16px 36px!important;border-radius:0!important}
:is(${S}) :is(.guia-escena,.card,.key){border:3px solid #d99a1b!important;border-radius:16px!important;box-shadow:0 4px 0 #3b2a6333!important}
#lec{position:fixed;inset:0;z-index:2147483300;background:#0e1330f2;overflow:auto;padding:12px;font-family:B,sans-serif}
#lec .m{max-width:520px;margin:auto;background:#f6f4ff;border:5px solid #d99a1b;border-radius:22px;padding:14px;text-align:center;color:#182653}
#lec h2{font:400 1.25rem T,sans-serif;color:#fff;background:${bg('placa_violeta_fina')};padding:20px 30px;margin:0}
#lec .ic{width:74px}#lec .dv{width:80%}#lec .n6{display:flex;justify-content:center;gap:4px;margin:10px 0}#lec .n6 b{font:400 1.7rem T;color:#fff;border-radius:10px;width:40px;padding:6px 0}#lec .n6 small{display:block;font:700 .65rem B}
#lec p{font-size:1.02rem;line-height:1.45}#lec button{font:400 1.05rem T,sans-serif;border:0;cursor:pointer;margin:5px;padding:12px 22px;border-radius:14px;background:#fff;box-shadow:0 4px 0 #3b2a6355;color:#182653}#lec .si{background:${bg('placa_dorada_fina')};box-shadow:none;padding:16px 38px}</style>`);
const C=['#d6336c','#e8590c','#b08900','#2b8a3e','#1971c2','#7048e8'],N=['CM','DM','UM','C','D','U'];
const num=s=>`<div class="n6">${[...s].map((d,i)=>`<span><b style="display:block;background:${C[6-s.length+i]}">${d}</b><small>${N[6-s.length+i]}</small></span>`).join('')}</div>`;
/* cada lección: pasos [número, texto] y una prueba sin nota [pregunta, opciones, correcta, por qué]. Los números no son los de las preguntas. */
const L={
8:['Las posiciones',[['527304','Cada cifra vive en una casa. Se cuentan desde la derecha: U, D, C, UM, DM, CM.'],['527304','El 5 está en las centenas de mil: vale 500.000.'],['527304','Se lee por grupos: quinientos veintisiete mil trescientos cuatro.']],['En 527.304, ¿cuánto vale el 2?',['2.000','20.000','200'],'20.000','El 2 está en las decenas de mil.']],
9:['¿Cuántas cifras tiene?',[['64120','Cuenta los dígitos, sin contar el punto: 64.120 tiene cinco cifras.'],['164120','164.120 tiene seis cifras: ya usa las centenas de mil.']],['¿Cuál tiene seis cifras?',['87.500','210.000','9.999'],'210.000','Tiene 2, 1, 0, 0, 0 y 0: son seis.']],
10:['Completar números',[['238051','Mira la casa: el 3 está en las decenas de mil.'],['238051','Para saber su valor, pon ceros en las casas de la derecha: 30.000.']],['En 238.051, ¿en qué casa está el 8?',['Unidades de mil','Centenas','Decenas'],'Unidades de mil','Es la tercera casa desde la izquierda.']],
12:['Unir ideas',[['406090','El cero guarda una casa vacía: aquí no hay unidades de mil.'],['406090','Descomponer es sumar valores: 400.000 + 6.000 + 90.']],['¿Qué hace el cero?',['Nada, se borra','Guarda el lugar','Duplica el número'],'Guarda el lugar','Sin él las otras cifras cambiarían de casa.']],
13:['Comparar y ordenar',[['482150','Primero cuenta las cifras: el que tiene más cifras es mayor.'],['482150','Si tienen las mismas, compara desde la izquierda. 482.150 y 428.150: las centenas de mil empatan.'],['428150','En las decenas de mil, 8 es mayor que 2. Entonces 482.150 > 428.150.']],['¿Qué signo va? 615.200 ___ 651.200',['>','<','='],'<','1 decena de mil es menor que 5.']],
19:['Repaso antes del gran reto',[['709418','Se lee: setecientos nueve mil cuatrocientos dieciocho.'],['709418','Se descompone: 700.000 + 9.000 + 400 + 10 + 8.'],['709418','Para comparar, empieza por la izquierda y busca la primera casa distinta.']],['¿Cómo se escribe trescientos dos mil cinco?',['302.005','320.005','302.500'],'302.005','Los ceros guardan las casas vacías.']]};
const vistas=new Set();
function leccion(i){const [t,pasos,q]=L[i];let k=0;const o=document.createElement('div');o.id='lec';document.body.append(o);
 const pinta=()=>{const listo=k>=pasos.length;o.innerHTML=`<div class="m"><img class="ic" src="${U}${listo?'icono_medalla':'icono_pergamino'}.webp" alt=""><h2>${listo?'Prueba sin nota':t}</h2><img class="dv" src="${U}divisor.webp" alt="">`+(listo?`<p><b>${q[0]}</b></p>${q[1].map((x,j)=>`<button data-j="${j}">${x.replace('<','&lt;')}</button>`).join('')}<p id="lr" aria-live="polite"></p>`:`<p>Ejemplo ${k+1} de ${pasos.length}</p>${num(pasos[k][0])}<p>${pasos[k][1]}</p><button class="si">${k+1<pasos.length?'Siguiente ejemplo':'Ahora pruebo yo'}</button>`)+(st.modoAdmin?'<br><button data-x>Saltar (admin)</button>':'')+'</div>'};
 o.onclick=e=>{const b=e.target.closest('button');if(!b)return;if('x' in b.dataset||b.dataset.fin){o.remove();return}
  if(b.dataset.j!==undefined){const bien=q[1][b.dataset.j]===q[2],r=o.querySelector('#lr');r.innerHTML=bien?`¡Correcto! ${q[3]}<br><button class="si" data-fin="1">¡A jugar!</button>`:'Casi. Mira otra vez las casas y prueba de nuevo.';return}
  k++;pinta()};pinta()}
const caja=document.createElement('div');caja.id='herr7';document.getElementById('slide-list')?.before(caja);
document.head.insertAdjacentHTML('beforeend',`<style>#app #herr7 #aria-fab{scale:none!important;animation:none!important}
.am-strip #cq-dock{position:static!important;inset:auto!important;transform:none!important;display:flex!important;flex-direction:row!important;gap:4px;margin:0 0 0 auto!important;flex:none}.am-strip .cq-tab{position:relative;transform:none!important;translate:none!important;animation:none!important;margin:0!important;top:0!important;width:38px!important;height:36px!important;min-width:0!important;padding:1px!important;display:flex!important;flex-direction:column;align-items:center;justify-content:center}.am-strip .cq-tab img{width:19px!important;height:19px!important}.am-strip .cq-tab strong{font-size:.5rem!important;line-height:1.1}
@media(max-width:600px){.am-strip{gap:4px!important}.am-strip .am-quien{max-width:104px;overflow:hidden}.am-strip .am-ctx{display:none!important}}
.r8{background:#fff;border:3px solid #d99a1b;border-radius:16px;padding:12px;margin:12px 0;color:#182653;text-align:center}.r8 svg{width:100%}.r8+details summary{cursor:pointer;font:400 1.05rem T;background:#ffe08a;border-radius:12px;padding:12px;text-align:center}</style>`);
const paso=(ic,a,b)=>`<div style="display:flex;gap:12px;align-items:center;text-align:left;margin:8px 0"><img src="${U}${ic}.webp" alt="" style="width:54px"><span><b>${a}</b><br>${b}</span></div>`;
const t=(x,y,s,f,c='#182653')=>`<text x="${x}" y="${y}" font-family="T" font-size="${f}" fill="${c}">${s}</text>`;
const RES={2:['Tu misión de hoy',()=>paso('emblema_sakura','1. Descubre','Las 6 casas de un número como 527.304.')+paso('icono_pergamino','2. Practica','Leer, escribir y descomponer.')+paso('icono_medalla','3. Vence el reto','Comparar y ordenar hasta 999.999.')],
3:['Así marcas tu cuaderno',()=>`<svg viewBox="0 0 320 220" role="img" aria-label="Hoja de cuaderno marcada"><rect x="10" y="5" width="300" height="210" rx="10" fill="#fffdf3" stroke="#8a5a22" stroke-width="3"/>${[60,95,130,165].map(y=>`<path d="M20 ${y}H300" stroke="#9cc3ee"/>`).join('')}<path d="M48 5V215" stroke="#e8456b" stroke-width="2"/>${t(60,55,'SEMANA 1',24)}${t(60,90,'Números de seis cifras',20)}${t(60,125,'Aritmética · 4° período 1',17)}${t(60,160,'Fecha y tu nombre',17,'#667')}${t(200,200,'⭐ 💎 ⚡',26)}</svg>`]};
function resumen(){const r=RES[st.slide],sc=document.getElementById('slide-content');if(!r||sc.querySelector('.r8'))return;
 const ti=sc.querySelector('.slide-title,h2');if(!ti)return;const g=ti.nextElementSibling?.matches('.guia-escena,aside')?ti.nextElementSibling:ti;
 const resto=[];for(let n=g.nextElementSibling;n;n=n.nextElementSibling)resto.push(n);
 g.insertAdjacentHTML('afterend',`<div class="r8"><h3>${r[0]}</h3>${r[1]()}</div><details><summary>Leer la explicación completa</summary></details>`);
 g.nextElementSibling.nextElementSibling.append(...resto)}
let dock;
setInterval(()=>{resumen();dock=document.getElementById('cq-dock')||dock;const barra=document.querySelector('.am-strip');
 if(dock&&barra&&dock.parentNode!==barra)barra.insertBefore(dock,barra.querySelector('.am-nota'));document.querySelectorAll('#aria-fab,button.v-f').forEach(e=>{if(e.parentNode!==caja&&!e.parentElement.closest('#herr7'))caja.append(e)});
 const l=document.getElementById('lec'),j=document.getElementById('jf-intro');if(l&&j&&(l.compareDocumentPosition(j)&4))document.body.append(l);
 const i=st.slide;if(!L[i])return;if(!vistas.has(i)&&!document.getElementById('lec')){vistas.add(i);leccion(i)}},500);
})();
