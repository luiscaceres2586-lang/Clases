/* Semana 2, Aritmética 4° P1: Los millones */
(function(){
const svg=(h,c,a)=>`<svg viewBox="0 0 640 ${h}" role="img" aria-label="${a}">${c}</svg>`;
const t=(x,y,s,f=22,c='#1e2a5a')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${f}" fill="${c}">${s}</text>`;
const r=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${c}"/>`;
const C=['#d6336c','#1971c2','#2b8a3e'];
const grupos=(a,n=['MILLONES','MILES','UNIDADES'],txt)=>svg(txt?190:150,a.map((v,i)=>r(20+i*205,10,190,90,C[i])+t(115+i*205,70,v,44,'#fff')+t(115+i*205,130,n[i],22,C[i])+(txt?t(115+i*205,170,txt[i],18):'')).join(''),a.join('.'));
const bolsa=(x,y)=>`<path d="M${x+10} ${y}h20l-5 10c18 8 22 34 8 38h-26c-14-4-10-30 8-38z" fill="#c9862b"/>`;
const escalera=svg(260,['1','10','100','1.000','10.000','100.000','1.000.000'].map((v,i)=>r(8+i*90,220-(i+1)*28,84,(i+1)*28,i==6?'#d6336c':'#1971c2')+t(50+i*90,212-(i+1)*28,v,i==6?17:18)).join('')+t(320,248,'cada escalón vale 10 veces el anterior',18),'Escalera de 1 a 1.000.000');
const recta=svg(130,'<path d="M30 70H610" stroke="#26367a" stroke-width="6"/>'+[[110,'1.250.000'],[290,'1.520.000'],[540,'1.905.000']].map(([x,v],i)=>`<circle cx="${x}" cy="70" r="13" fill="${C[i]}"/>`+t(x,40,v,22,C[i])).join('')+t(320,115,'menor → mayor',20),'Recta numérica');
window.PASOS={
s1:[['La semana pasada llegamos hasta 999.999. ¿Qué pasa si sumas 1?',svg(120,r(20,20,220,80,'#1971c2')+t(130,72,'999.999',38,'#fff')+t(285,72,'+ 1 =',34)+r(340,20,280,80,'#d6336c')+t(480,72,'1.000.000',40,'#fff'),'999.999 más 1 es un millón'),'Aparece un número de <b>siete cifras</b>: un millón.']],
s4:[['Una bolsa guarda 1.000 monedas.',svg(110,bolsa(300,20)+t(320,95,'1.000 monedas'),'Una bolsa'),'Empezamos con mil.'],
 ['El cofre se llena con 1.000 bolsas como esa.',svg(150,Array.from({length:10},(_,i)=>bolsa(20+i*62,10)).join('')+t(320,85,'… y así hasta completar 1.000 bolsas',18)+t(320,130,'1.000 × 1.000 = 1.000.000',32,'#d6336c'),'Mil bolsas de mil monedas'),'<b>Un millón es mil veces mil.</b>']],
s5:[['Sube la escalera: en cada escalón multiplicas por 10.',escalera,'Después de 100.000 viene el millón.'],
 ['Los números grandes se parten en grupos de tres cifras.',grupos(['4','250','300']),'Los <b>puntos</b> separan millones, miles y unidades.']],
s6:[['Lee un grupo a la vez, de izquierda a derecha.',grupos(['5','320','140'],undefined,['cinco millones','trescientos veinte mil','ciento cuarenta']),'Al primer grupo se le dice «millones» y al segundo «mil».'],
 ['¿Y si un grupo tiene solo ceros en algunas casas?',grupos(['4','005','000'],undefined,['cuatro millones','cinco mil','(no se lee)']),'Los ceros no se leen, pero <b>guardan el lugar</b>.']],
s11:[['Descomponer es separar lo que vale cada cifra.',svg(100,['3.000.000','200.000','50.000','400'].map((v,i)=>r(8+i*160,20,140,60,C[i%3])+t(78+i*160,58,v,24,'#fff')+(i<3?t(158+i*160,60,'+',28):'')).join(''),'3.250.400 descompuesto'),'3.250.400: las casas con cero no se escriben.'],
 ['Para comparar, mira de izquierda a derecha.',svg(150,[['2.450.000',45],['2.540.000',115]].map(([v,y],i)=>t(320,y,`2.<tspan fill="#d6336c">${i?'540':'450'}</tspan>.000`,44)).join(''),'2.450.000 es menor que 2.540.000'),'Los millones empatan. En los miles 450 es menor que 540: <b>2.450.000 &lt; 2.540.000</b>.'],
 ['En la recta numérica, el que está más a la derecha es mayor.',recta,'Así se ordenan de menor a mayor.']]};
})();
