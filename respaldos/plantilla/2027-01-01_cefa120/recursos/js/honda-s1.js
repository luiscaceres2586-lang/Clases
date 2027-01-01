/* Mini juego "Torres del Dojo" (inspirado en el nivel 9 de NINJA X). Diapositiva aparte; no cambia la nota. */
(function(){
'use strict';
var Q=[['¿Cuánto vale la cifra 4 en 482.915?',['400.000','40.000','4.000'],'El 4 está en las centenas de mil.'],
['¿Cómo se escribe «trescientos cinco mil veinte»?',['305.020','350.020','305.200'],'305 mil y 20: los lugares vacíos llevan 0.'],
['¿Qué número es 600.000 + 40.000 + 200?',['640.200','604.200','640.020'],'6 centenas de mil, 4 decenas de mil y 2 centenas.'],
['¿Cuál es el número mayor?',['345.687','345.678','98.999'],'Tiene seis cifras y gana en las decenas: 8 es más que 7.']];
var W=360,H=440,O={x:62,y:322},G=.35,K=.165,img={};
['caja','kunai','cerezo','torii'].forEach(function(n){img[n]=new Image();img[n].src='../../recursos/imagenes/honda/'+n+'.webp';});
var id,c,x,n,ok,torres,tiro,jalon,fin,raf=0,t0,acum,aviso;
function armar(){
 var ops=Q[n][1].map(function(v,i){return {v:v,bien:i===0};}).sort(function(){return Math.random()-.5;});
 torres=ops.map(function(o,i){
  var alto=[2,3,2][i],cx=160+i*76,cajas=[];
  for(var k=0;k<alto;k++)cajas.push({x:cx,y:400-22-k*44,vx:0,vy:0,a:0,va:0});
  return {v:o.v,bien:o.bien,cx:cx,top:400-alto*44,cajas:cajas,caida:false,mal:false};
 });
 tiro=null;jalon=null;fin=0;aviso='Jala el kunai hacia atrás y suelta.';ui();
}
function ui(){
 var e=document.getElementById('hd-q');if(!e)return;
 e.textContent=n<Q.length?'Pregunta '+(n+1)+' de '+Q.length+': '+Q[n][0]:'¡Terminaste! Acertaste '+ok+' de '+Q.length+' al primer tiro.';
 document.getElementById('hd-m').textContent=n<Q.length?aviso:'';
 document.getElementById('hd-r').style.display=n<Q.length?'none':'inline-block';
}
var primero=true;
function paso(){
 if(tiro){
  tiro.vy+=G;tiro.x+=tiro.vx;tiro.y+=tiro.vy;
  var t=torres.find(function(t){return !t.caida&&Math.abs(tiro.x-t.cx)<30&&tiro.y>t.top-34&&tiro.y<400;});
  if(t){
   if(t.bien){t.caida=true;t.cajas.forEach(function(b,i){b.vx=2+i+Math.random()*2;b.vy=-4-i*1.5;b.va=.1+Math.random()*.2;});
    if(primero)ok++;fin=100;aviso='✅ ¡Correcto! '+Q[n][2];
    if(typeof dispararConfeti==='function')dispararConfeti({particleCount:40,spread:70,origin:{y:.6}});}
   else{t.mal=true;primero=false;aviso='❌ '+t.v+' no es. ¡Intenta con otra torre!';}
   tiro=null;ui();
  }else if(tiro.x>W+30||tiro.y>400){tiro=null;aviso='Casi. Prueba otro ángulo o más fuerza.';ui();}
 }
 torres.forEach(function(t){if(t.caida)t.cajas.forEach(function(b){b.vy+=G;b.x+=b.vx;b.y+=b.vy;b.a+=b.va;});});
 if(fin&&!--fin){n++;primero=true;if(n<Q.length)armar();else{st.acts['honda_done_'+id]=true;save();if(typeof habilitarBtnNext==='function')habilitarBtnNext();ui();}}
}
function pon(i,px,py,w,a){if(!i.complete||!i.naturalWidth)return;var h=w*i.naturalHeight/i.naturalWidth;x.save();x.translate(px,py);x.rotate(a||0);x.drawImage(i,-w/2,-h/2,w,h);x.restore();}
function dibujar(){
 var g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#2b1a4a');g.addColorStop(1,'#ff9f5a');x.fillStyle=g;x.fillRect(0,0,W,H);
 x.globalAlpha=.45;pon(img.torii,235,310,190);pon(img.cerezo,40,230,120);x.globalAlpha=1;
 x.fillStyle='#4a2414';x.fillRect(0,400,W,40);x.fillStyle='#6fae3c';x.fillRect(0,400,W,7);
 torres.forEach(function(t){
  t.cajas.forEach(function(b){pon(img.caja,b.x,b.y,48,b.a);});
  if(t.caida)return;
  x.fillStyle=t.mal?'#c9b8b8':'#fff4d6';x.strokeStyle=t.mal?'#c0262c':'#8a4b12';x.lineWidth=3;x.fillRect(t.cx-34,t.top-32,68,28);x.strokeRect(t.cx-34,t.top-32,68,28);
  x.fillStyle='#2a1606';x.font='bold 15px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(t.v,t.cx,t.top-18);
 });
 x.strokeStyle='#5a2d0c';x.lineWidth=8;x.lineCap='round';x.beginPath();x.moveTo(O.x,400);x.lineTo(O.x,352);x.lineTo(O.x-16,O.y);x.moveTo(O.x,352);x.lineTo(O.x+16,O.y);x.stroke();
 if(tiro){pon(img.kunai,tiro.x,tiro.y,38,Math.atan2(tiro.vy,tiro.vx));return;}
 if(n>=Q.length||fin)return;
 var p=jalon||O;x.strokeStyle='#ffd24a';x.lineWidth=3;x.beginPath();x.moveTo(O.x-16,O.y);x.lineTo(p.x,p.y);x.lineTo(O.x+16,O.y);x.stroke();
 pon(img.kunai,p.x,p.y,38,jalon?Math.atan2(O.y-p.y,O.x-p.x):-.6);
 if(jalon){var vx=(O.x-p.x)*K,vy=(O.y-p.y)*K,px=p.x,py=p.y;x.fillStyle='#fff';for(var i=1;i<=24;i++){vy+=G;px+=vx;py+=vy;if(i%3===0){x.beginPath();x.arc(px,py,3,0,7);x.fill();}}}
}
function ciclo(t){
 if(!c.isConnected){raf=0;return;}
 acum+=Math.min(100,t-(t0||t));t0=t;while(acum>=16){paso();acum-=16;}
 dibujar();raf=requestAnimationFrame(ciclo);
}
function punto(e){var r=c.getBoundingClientRect();return {x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height};}
function jalar(p){var dx=p.x-O.x,dy=p.y-O.y,d=Math.hypot(dx,dy),m=Math.min(1,80/(d||1));return {x:O.x+dx*m,y:O.y+dy*m};}
window.rHonda=function(s){
 return '<div class="slide-title">'+s.title+'</div><div style="max-width:min(460px,100%);margin:0 auto;text-align:center;font-family:var(--font-ui,sans-serif)">'+
 '<div id="hd-q" style="font-weight:900;font-size:16px;color:#24408e;min-height:44px"></div>'+
 '<canvas id="hd-c" width="720" height="880" style="width:100%;max-height:50vh;object-fit:contain;aspect-ratio:9/11;border-radius:16px;touch-action:none;display:block;margin:auto"></canvas>'+
 '<div id="hd-m" aria-live="polite" style="font-weight:800;min-height:40px;margin-top:6px;font-size:14px"></div><button type="button" id="hd-r" class="mbtn gr">Jugar otra vez</button></div>';
};
window.initHonda=function(s){
 c=document.getElementById('hd-c');if(!c||c.dataset.listo)return;c.dataset.listo=1;id=s.id;x=c.getContext('2d');x.setTransform(2,0,0,2,0,0);
 /* la altura manda en pantallas bajas: ancho proporcional para que no se deforme el toque */
 c.style.width='min(100%,'+(50*9/11)+'vh)';c.style.maxHeight='none';
 n=0;ok=0;primero=true;armar();
 c.onpointerdown=function(e){if(tiro||fin||n>=Q.length)return;var p=punto(e);if(Math.hypot(p.x-O.x,p.y-O.y)>70)return;e.preventDefault();jalon=jalar(p);try{c.setPointerCapture(e.pointerId);}catch(z){}};
 c.onpointermove=function(e){if(jalon)jalon=jalar(punto(e));};
 c.onpointerup=function(){if(!jalon)return;var vx=(O.x-jalon.x)*K,vy=(O.y-jalon.y)*K;if(Math.hypot(vx,vy)>3)tiro={x:jalon.x,y:jalon.y,vx:vx,vy:vy};jalon=null;};
 c.onpointercancel=function(){jalon=null;};
 document.getElementById('hd-r').onclick=function(){n=0;ok=0;primero=true;armar();};
 cancelAnimationFrame(raf);t0=0;acum=0;raf=requestAnimationFrame(ciclo);
};
})();
