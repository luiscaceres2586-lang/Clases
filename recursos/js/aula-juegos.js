/* Semana 1 · seis cifras: ábaco, fichas, lupa, recta, cheque, reto por parejas y pregunta de paso. Sin nota. */
(function(){
const N=['CM','DM','UM','C','D','U'],COL=['#d6336c','#e8590c','#b08900','#2b8a3e','#1971c2','#7048e8'];
const pun=n=>n.toLocaleString('de-DE'),azar=a=>a[Math.random()*a.length|0],$=i=>document.getElementById(i);
const U=',uno,dos,tres,cuatro,cinco,seis,siete,ocho,nueve,diez,once,doce,trece,catorce,quince,dieciséis,diecisiete,dieciocho,diecinueve,veinte,veintiuno,veintidós,veintitrés,veinticuatro,veinticinco,veintiséis,veintisiete,veintiocho,veintinueve'.split(',');
const Dz=',,,treinta,cuarenta,cincuenta,sesenta,setenta,ochenta,noventa'.split(','),Cn=',ciento,doscientos,trescientos,cuatrocientos,quinientos,seiscientos,setecientos,ochocientos,novecientos'.split(',');
const tres=n=>n===100?'cien':[Cn[n/100|0],n%100<30?U[n%100]:Dz[n%100/10|0]+(n%10?' y '+U[n%10]:'')].filter(Boolean).join(' ');
const letras=n=>{if(!n)return'cero';const m=n/1000|0,r=n%1000;return[m?(m===1?'mil':tres(m).replace(/veintiuno$/,'veintiún').replace(/uno$/,'un')+' mil'):'',tres(r)].filter(Boolean).join(' ')};
const B='font:inherit;font-weight:800;border:2px solid #7048e8;border-radius:10px;background:#fff;color:#1d2160;padding:8px 10px;margin:3px;cursor:pointer';
const bt=(t,f,x)=>`<button style="${B};${x||''}" onclick="${f}">${t}</button>`;
const casa=(i,inner)=>`<div style="flex:1;max-width:58px;text-align:center"><b style="display:block;color:#fff;background:${COL[i]};border-radius:8px 8px 0 0">${N[i]}</b>${inner}</div>`;
const fila=h=>`<div style="display:flex;gap:3px;justify-content:center;margin:6px 0">${h}</div>`;
const caja=h=>`<div class="mc" style="text-align:center;padding:10px">${h}</div>`;
const msg=(t,ok)=>{const m=$('jg-m');if(m){m.textContent=t;m.style.color=ok?'#1b7a34':'#a61e4d'}};
const pie='<p id="jg-m" style="font-weight:800;min-height:1.4em"></p>';
let ab,meta,arm,pos,nr,obj,ch,par;
const J={
 /* 1 · ábaco */
 abaco(){ab=[0,0,0,0,0,0];meta=azar([305207,48060,700415,90909,512003]);return caja(`Forma el número <b>${pun(meta)}</b> poniendo cuentas.<div id="jg-ab">${J.pintaAb()}</div>${pie}`)},
 pintaAb(){const v=+ab.join('');return fila(ab.map((d,i)=>casa(i,`${bt('+',`JG.cuenta(${i},1)`,'width:100%;margin:2px 0')}<div style="height:64px;display:flex;flex-direction:column-reverse;align-items:center">${`<i style="width:24px;height:5px;flex:0 0 5px;margin:1px;border-radius:8px;background:${COL[i]}"></i>`.repeat(d)}</div><b>${d}</b>${bt('−',`JG.cuenta(${i},-1)`,'width:100%;margin:2px 0')}`)).join(''))+`<b style="font-size:1.6rem">${pun(v)}</b><br><i>${letras(v)}</i>`},
 cuenta(i,s){ab[i]=Math.max(0,Math.min(9,ab[i]+s));$('jg-ab').innerHTML=J.pintaAb();msg(+ab.join('')===meta?'🏆 ¡Número formado!':'',true)},
 /* 2 · fichas */
 fichas(){nr=azar([305200,412058,90640,607309]);arm=[];return caja(`Arma con fichas: <b>«${letras(nr)}»</b><div id="jg-ar">${J.pintaAr()}</div>${pie}`)},
 pintaAr(){return fila(N.map((n,i)=>casa(i,`<div style="font:900 1.5rem/2 system-ui;border:2px dashed ${COL[i]}">${arm[i]??'·'}</div>`)).join(''))+[0,1,2,3,4,5,6,7,8,9].map(d=>bt(d,`JG.ficha(${d})`)).join('')+bt('⌫','JG.ficha(-1)')},
 ficha(d){if(d<0)arm.pop();else if(arm.length<6)arm.push(d);$('jg-ar').innerHTML=J.pintaAr();if(arm.length===6){const ok=+arm.join('')===nr;msg(ok?'🏆 ¡Correcto!':'Revisa los ceros y el orden de las casas.',ok)}else msg('')},
 /* 3 · lupa */
 lupa(){const n=String(100000+(Math.random()*900000|0));return caja('🔍 Toca cada cifra para ver cuánto vale.'+fila(n.split('').map((d,i)=>casa(i,bt(d,`JG.lup(${d},${i})`,'width:100%;font-size:1.5rem;margin:2px 0'))).join(''))+pie)},
 lup(d,i){msg(`${d} está en ${['las centenas de mil','las decenas de mil','las unidades de mil','las centenas','las decenas','las unidades'][i]}: vale ${pun(d*10**(5-i))}`,true)},
 /* 4 · recta numérica */
 recta(){obj=azar([250000,700000,100000,850000,400000]);return caja(`🥷 Toca la recta donde va <b id="jg-o">${pun(obj)}</b>.<div onclick="JG.toca(event,this)" style="position:relative;height:80px;margin:14px 10px;cursor:pointer"><i style="position:absolute;top:38px;left:0;right:0;height:6px;background:#7048e8"></i>${[0,1,2,3,4,5,6,7,8,9,10].map(k=>`<i style="position:absolute;left:${k*10}%;top:30px;width:2px;height:22px;background:#1d2160"></i>`).join('')}<small style="position:absolute;left:0;top:56px">0</small><small style="position:absolute;left:50%;top:56px;transform:translateX(-50%)">500.000</small><small style="position:absolute;right:0;top:56px">1.000.000</small><span id="jg-n" style="position:absolute;top:0;left:0;transform:translateX(-50%);font-size:1.6rem">🥷</span></div>${pie}`)},
 toca(e,el){const r=el.getBoundingClientRect(),p=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),v=Math.round(p*1e6);$('jg-n').style.left=p*100+'%';if(Math.abs(v-obj)<=35000){msg('🎯 ¡Ahí va '+pun(obj)+'!',true);obj=azar([150000,300000,550000,650000,900000]);$('jg-o').textContent=pun(obj)}else msg(v<obj?'Más a la derecha: es mayor.':'Más a la izquierda: es menor.')},
 /* 5 · cheque */
 cheque(){nr=azar([235400,508090,170006,964015]);ch=[];const p=letras(nr).split(' ');J.bien=p.join(' ');J.mez=p.concat(['cien','mil','once']).sort(()=>Math.random()-.5);return caja(`<div style="border:3px double #2b8a3e;background:#f1fbf3;border-radius:10px;padding:8px"><small>🏦 BANCO DEL DOJO</small><br><b style="font-size:1.4rem">$ ${pun(nr)}</b><p id="jg-ch" style="border-bottom:2px solid #1d2160;min-height:2.6em"></p></div>Toca las palabras en orden.<br>${J.mez.map((w,i)=>bt(w,`JG.palabra(${i},this)`)).join('')}<br>${bt('↺ Borrar',"JG.borra(this)")}${pie}`)},
 palabra(i,b){ch.push(J.mez[i]);b.disabled=true;b.style.opacity=.35;const t=ch.join(' ');$('jg-ch').textContent=t;if(t===J.bien)msg('✍️ ¡Cheque bien escrito!',true);else if(!J.bien.startsWith(t))msg('Esa palabra no va ahí. Toca «Borrar».')},
 borra(b){ch=[];$('jg-ch').textContent='';b.parentNode.querySelectorAll('button').forEach(x=>{x.disabled=false;x.style.opacity=1});msg('')},
 /* 7 · parejas */
 parejas(){const d=Array.from({length:6},()=>Math.random()*10|0);if(!Math.max(...d))d[0]=7;par={d,max:+[...d].sort((a,b)=>b-a).join(''),r:[[],[]]};return caja(`👫 Por turnos: formen el número <b>mayor</b> con estas cifras.<div id="jg-pa">${J.pintaPa()}</div>${pie}`)},
 pintaPa(){return[0,1].map(j=>`<p><b>Jugador ${j+1}:</b> <span style="font-size:1.4rem">${par.r[j].map(i=>par.d[i]).join('')||'______'}</span><br>${par.d.map((x,i)=>bt(x,`JG.juega(${j},${i})`,par.r[j].includes(i)?'opacity:.25':'')).join('')}</p>`).join('')},
 juega(j,i){if(par.r[j].includes(i))return;par.r[j].push(i);$('jg-pa').innerHTML=J.pintaPa();if(par.r.every(r=>r.length===6)){const g=par.r.map(r=>+r.map(k=>par.d[k]).join('')===par.max);msg(g[0]&&g[1]?'🤝 ¡Los dos lograron '+pun(par.max)+'!':g[0]?'🏆 Gana el jugador 1':g[1]?'🏆 Gana el jugador 2':'El mayor era '+pun(par.max),true)}},
 insertar(SL){let i=SL.map(s=>!!s.qKey).lastIndexOf(true);i=SL.findIndex(s=>s.id==='lec0');if(i<0)return;
  SL.splice(i,0,...[['🧮 El ábaco del Dojo','abaco'],['🃏 Arma el número','fichas'],['🔍 La lupa del valor','lupa'],['📏 La recta del ninja','recta'],['🏦 El cheque del Dojo','cheque'],['👫 Reto por parejas','parejas']].map((x,n)=>({id:'mv'+n,type:'info',title:x[0],body:()=>J[x[1]]()})))}
};
window.JG=J;
/* 6 · pregunta de paso (antes de salir de cada teoría) */
const P=[['¿Cuál es el primer número de seis cifras?',['100.000','99.999','1.000'],0],['En 345.678, ¿cuánto vale el 4?',['4.000','40.000','400'],1],['¿Qué número es «doscientos mil cincuenta»?',['200.050','250.000','2.050'],0],['¿Cuál es mayor?',['98.999','101.000','99.990'],1],['¿Cómo se descompone 305.000?',['30.000 + 5.000','300.000 + 500','300.000 + 5.000'],2]];
const hecha={};let k=0;
document.addEventListener('DOMContentLoaded',enganchar);if(document.readyState!=='loading')enganchar();
function enganchar(){
 const antes=window.nextSlide;if(typeof antes!=='function'||antes.jg)return;
 window.nextSlide=function(){let s;try{s=SL[st.slide]}catch(e){}
  if(!s||st.modoAdmin||st.reintentoActivo||s.type!=='info'||/^(lec|mv)/.test(s.id||'')||hecha[st.slide])return antes.apply(this,arguments);
  if($('jg-q'))return;const q=P[k%P.length],sl=st.slide,d=document.createElement('div');d.id='jg-q';
  d.style.cssText='position:fixed;inset:0;z-index:2147480000;background:rgba(10,12,40,.75);display:flex;align-items:center;justify-content:center;padding:16px';
  d.innerHTML=`<div style="background:#fff;color:#1d2160;border-radius:16px;padding:16px;max-width:360px;width:100%;text-align:center"><b>Antes de seguir: ${q[0]}</b><div></div><p></p></div>`;
  q[1].forEach((t,i)=>{const b=document.createElement('button');b.textContent=t;b.style.cssText=B+';display:block;width:100%;margin:6px 0';b.onclick=()=>{if(i!==q[2]){d.querySelector('p').textContent='Casi. Vuelve a pensarlo.';return}hecha[sl]=1;k++;d.remove();window.nextSlide()};d.querySelector('div div').appendChild(b)});
  const x=document.createElement('button');x.textContent='Volver a leer';x.style.cssText=B;x.onclick=()=>d.remove();d.firstChild.appendChild(x);document.body.appendChild(d)};
 window.nextSlide.jg=1;
}
})();

/* Mejoras visuales: guía delgada, tarjetas limpias, respuesta visible y ejemplo dibujado. */
(function(){
const s=document.createElement('style');
s.textContent=`
html body #stage-inner aside.guia-escena{border:0!important;border-left:5px solid #7048e8!important;border-image:none!important;background:#fff!important;border-radius:10px!important;padding:4px 8px!important;min-height:0!important;margin:2px 0 6px!important;box-shadow:0 2px 8px rgba(29,33,96,.12)!important;font-size:.85rem!important}
html body #stage-inner aside.guia-escena::before,html body #stage-inner aside.guia-escena::after{display:none!important}
html body #stage-inner aside.guia-escena img{width:38px!important;height:38px!important;min-width:0!important}
html body #stage-inner :is(.mc,#v51 .v-c){border:2px solid #d9dcf5!important;border-image:none!important;background:#fff!important;border-radius:14px!important}
html body #stage-inner #v51 .v-c::before,html body #stage-inner #v51 .v-c::after{display:none!important}
#jg-m.jg-bien{background:#d3f9d8;border-radius:10px;padding:6px;animation:jgBien .5s}
#jg-m.jg-bien::before{content:"🥷✨ "}
#jg-m.jg-mal{background:#ffe3e3;border-radius:10px;padding:6px;animation:jgMal .4s}
@keyframes jgBien{50%{transform:scale(1.08)}}
@keyframes jgMal{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
#jg-dib{display:flex;gap:3px;margin:6px 0;text-align:center}
#jg-dib>div{flex:1;font:800 .62rem/1.5 system-ui;color:#1d2160}
#jg-dib b{display:block;font-size:1.5rem;color:#fff;border-radius:8px}`;
document.head.appendChild(s);
const C=['#d6336c','#e8590c','#b08900','#2b8a3e','#1971c2','#7048e8'];
setInterval(function(){
 const m=document.getElementById('jg-m');
 if(m&&m.textContent!==m.dataset.t){m.dataset.t=m.textContent;m.className='';void m.offsetWidth;if(m.textContent)m.className=m.style.color==='rgb(27, 122, 52)'?'jg-bien':'jg-mal'}
 let sl;try{sl=SL[st.slide]}catch(e){return}
 const si=sl&&sl.type==='info'&&/Leer, escribir|Descomponer/.test(sl.title||''),d=document.getElementById('jg-dib');
 if(!si){if(d)d.remove();return}
 const caja=[].filter.call(document.getElementById('stage-inner').children,e=>e.offsetHeight>200)[0];if(!caja||(d&&caja.contains(d)))return;if(d)d.remove();
 const n=document.createElement('div');n.id='jg-dib';
 n.innerHTML='345678'.split('').map((x,i)=>`<div><b style="background:${C[i]}">${x}</b>↓<br>${(x*10**(5-i)).toLocaleString('de-DE')}</div>`).join('');
 const t=caja.querySelector('h2,.slide-title');t?t.after(n):caja.prepend(n);
},300);
})();
