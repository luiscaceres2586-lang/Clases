/* Lectura de misterio + actividades de comprensión. Cada clase define su historia en H[claseId]. */
(function(){
/* Compañeros que aparecen en las historias: cambiar por nombres reales del curso. */
const AMIGOS=['Valentina','Santiago','Mariana'];
const yo=()=>{let n='';try{n=String(studentName||'').trim().split(/\s+/)[0]}catch(e){}n=n.replace(/[<>&"']/g,'');return n?n[0].toUpperCase()+n.slice(1).toLowerCase():'Detective'};
const txt=t=>t.replace(/\{yo\}/g,yo()).replace(/\{a(\d)\}/g,(m,i)=>AMIGOS[i]);
const H={semana1_mat4_p1:{
 titulo:'El misterio del trofeo desaparecido',
 partes:[
 [['m1','Eran las seis de la tarde cuando {yo} vio una luz encendida en el colegio vacío. El trofeo de matemáticas había desaparecido. {a0}, {a1} y {a2} juraron no haber sido. Solo quedaba una nota: <b>405.208</b>.'],
  [null,'{yo} no leyó la nota cifra por cifra. La separó con el punto en dos grupos: <b>405</b> miles y <b>208</b> unidades. «Cuatrocientos cinco mil doscientos ocho», susurró. En ese instante, algo crujió en la biblioteca.'],
  ['m2','Entre los libros había una tabla con seis casillas: de derecha a izquierda, <b>unidades, decenas, centenas, unidades de mil, decenas de mil y centenas de mil</b>. Debajo decía: «La misma cifra cambia de valor según su casa. En 372.000, ¿cuánto vale el 7?».'],
  [null,'{a0} dijo que siete. {yo} negó con la cabeza: el 7 está en las decenas de mil, así que vale <b>70.000</b>. Al pronunciarlo, un estante giró solo y apareció un pasillo oscuro…']],
 [['m3','Al fondo esperaban tres puertas: <b>58.940</b>, <b>508.490</b> y <b>580.094</b>. «Solo la mayor es segura», advertía un cartel. {a1} quiso abrir la primera porque empezaba con 5 y 8.'],
  [null,'—¡Espera! —dijo {yo}—. Primero se cuentan las cifras: 58.940 tiene cinco y las otras tienen seis, así que es menor. Luego se compara de izquierda a derecha: en 508.490 y 580.094 ambas tienen 5 centenas de mil, pero 8 decenas de mil le ganan a 0. ¡La puerta es <b>580.094</b>!'],
  ['m4','Detrás había una bóveda con seis ruedas. Una voz dijo: «3 centenas de mil, ninguna decena de mil, 5 unidades de mil, 2 centenas, ninguna decena y 7 unidades». {a2} temblaba. El reloj marcaba las siete.'],
  [null,'{yo} recordó el secreto: cuando una casa está vacía se escribe <b>0</b> para guardar el puesto. Además, el número se puede descomponer: 300.000 + 5.000 + 200 + 7. Puso la mano en la primera rueda… y detrás de la puerta alguien estornudó. ¿Quién estaba adentro?']]],
 preguntas:[
  ['¿Qué había desaparecido?',['El trofeo de matemáticas','Un libro','El reloj'],0],
  ['¿Cómo leyó {yo} la nota 405.208?',['Cuatro mil cincuenta y dos','Cuatrocientos cinco mil doscientos ocho','Cuarenta y cinco mil doscientos ocho'],1],
  ['¿Cuánto vale el 7 en 372.000?',['7','7.000','70.000'],2],
  ['¿Por qué 58.940 no podía ser el mayor?',['Porque tiene menos cifras','Porque termina en 0','Porque empieza en 5'],0],
  ['¿Qué pista muestra que alguien estaba en la bóveda?',['Una luz roja','Un estornudo','Una carta'],1]],
 orden:['{yo} encontró la nota','Un estante giró y apareció un pasillo','{yo} eligió la puerta mayor','Alguien estornudó en la bóveda'],
 clave:'305207'
}};
let h;
const img=n=>n?`<img src="../../recursos/imagenes/lectura/${n}.svg?v=2" alt="Escena de la historia" style="width:100%;max-width:440px;display:block;margin:10px auto;border-radius:16px">`:'';
const btn='font:inherit;font-weight:800;border:2px solid #7e6bd6;border-radius:12px;padding:10px 14px;margin:5px;background:#fff;color:#1b1446;cursor:pointer';
const caja=(x)=>`<div class="mc" style="max-width:640px;margin:0 auto 10px;line-height:1.7;font-size:1rem">${x}</div>`;
const casas=num=>'<div class="casas">'+num.split('').map((d,i)=>{const k=num.length-1-i;return `<span style="--c:${['#7048e8','#1971c2','#2b8a3e','#b08900','#e8590c','#d6336c'][k]}">${d}<small>${['U','D','C','UM','DM','CM'][k]}</small></span>`}).join('')+'</div>';
const DIB=[[null,casas('405208'),casas('372000'),caja('El 7 → <b>70.000</b>')],[null,casas('580094')+casas('508490'),null,casas('305207')]];
const leer=i=>h.partes[i].map((p,j)=>img(p[0])+caja(txt(p[1]))+(DIB[i][j]||'')).join('');
const quiz=()=>h.preguntas.map((q,i)=>caja(`<b>🔎 ${i+1}. ${txt(q[0])}</b><br>`+q[1].map((o,j)=>`<button style="${btn}" onclick="LEC.resp(this,${j===q[2]})">${o}</button>`).join(''))).join('');
let paso=0;
const orden=()=>{paso=0;return caja('<b>Toca los hechos en el orden en que pasaron.</b><br>'+[2,0,3,1].map(i=>`<button style="${btn};display:block;width:100%" onclick="LEC.orden(this,${i})">${txt(h.orden[i])}</button>`).join('')+'<p id="lec-o"></p>')};
const boveda=()=>img('m4')+caja('<b>Abre la bóveda:</b> 3 CM, 0 DM, 5 UM, 2 C, 0 D y 7 U. Toca cada rueda hasta formar el número.<br><div style="display:flex;justify-content:center;flex-wrap:wrap">'+['CM','DM','UM','C','D','U'].map(n=>`<span style="text-align:center">${n}<br><button class="lec-r" style="${btn};padding:10px;margin:2px;font-size:1.3rem" onclick="this.textContent=(+this.textContent+1)%10">0</button></span>`).join('')+`</div><button style="${btn}" onclick="LEC.abrir()">🔓 Abrir</button><p id="lec-b"></p>`);
window.LEC={
 resp(b,ok){b.style.background=ok?'#c9f2d0':'#ffd6d6';b.textContent=b.textContent.replace(/ [✅❌]$/,'')+(ok?' ✅':' ❌')},
 orden(b,i){const m=document.getElementById('lec-o');if(i!==paso){m.textContent='Todavía no. Vuelve a la lectura y piensa qué pasó antes.';return}paso++;b.disabled=true;b.style.background='#c9f2d0';b.textContent=paso+'. '+b.textContent;m.textContent=paso===h.orden.length?'🏆 ¡Historia ordenada!':'¡Bien!'},
 abrir(){const v=[...document.querySelectorAll('.lec-r')].map(x=>x.textContent).join('');document.getElementById('lec-b').innerHTML=v===h.clave?txt('🎉 ¡Clic! Adentro estaban el trofeo… y Fénec, resfriado, que lo escondió para que {yo} practicara. 🦊'):'La bóveda no abre. Revisa cada casa.'},
 insertar(SL,id){h=H[id];if(!h)return;let i=SL.map(s=>!!s.qKey).lastIndexOf(true);i=i<0?SL.length-1:i;
  SL.splice(i,0,...[['📖 '+h.titulo+' · Parte 1',()=>leer(0)],['📖 '+h.titulo+' · Parte 2',()=>leer(1)],['🔎 Detectives de la lectura',quiz],['🧩 ¿Qué pasó primero?',orden],['🔐 La bóveda secreta',boveda]]
   .map((x,n)=>({id:'lec'+n,type:'info',title:x[0],body:x[1]})))}
};})();
