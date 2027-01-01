/* Sopa de letras 2.0 + Globos del valor. Reemplaza rWS/initWS de la clase. No cambia notas. */
(function(){
'use strict';
var P={CIFRA:'Cada símbolo con que se escribe un número',MILES:'Lo que va antes del punto en 345.678',CENTENA:'Grupo de 100 unidades',DECENA:'Grupo de 10 unidades',UNIDAD:'Primera posición de la derecha'};
var W=Object.keys(P),N=9,META=3,PISTAS=2,DIRS=[[0,1],[1,0],[1,1]];
var COL=['#e5484d','#f08c00','#2b9a66','#0b7fd0','#8e4ec6'];
var sel=null,arr=false,movio=false,modoPista=false,globo=null;

function css(){
 if(document.getElementById('sp-css'))return;
 var e=document.createElement('style');e.id='sp-css';
 e.textContent='.sp{max-width:min(470px,100%);margin:0 auto;container-type:inline-size;text-align:center;font-family:var(--font-ui,sans-serif)}'+
 '.sp *{box-sizing:border-box}.sp-fila{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:8px 0}'+
 '.sp-chip{border:2px solid #24408e;border-radius:99px;padding:6px 12px;background:#fff;color:#24408e;font-weight:900;font-size:14px;cursor:pointer;font-family:inherit}'+
 '.sp-chip.ok{color:#fff;border-color:transparent}.sp-chip.pide{background:#ffe37a}'+
 '.sp-grid{display:grid;grid-template-columns:repeat(9,minmax(0,1fr));gap:3px;padding:8px;border-radius:18px;background:linear-gradient(135deg,#24408e,#6b3fa0);touch-action:none;user-select:none;-webkit-user-select:none;width:100%}'+
 '.sp-c{aspect-ratio:1;display:flex;align-items:center;justify-content:center;border-radius:8px;background:#fffdf4;color:#1c2b5a;font-weight:900;font-size:20px;font-size:6cqw;line-height:1;cursor:pointer;min-width:0}'+
 '.sp-c.sel{background:#5ff0f5}.sp-c.ok{color:#fff;animation:sp-pop .45s}.sp-c.pista{background:#ffe37a!important;color:#3b2200;animation:sp-lat .7s infinite}'+
 '@keyframes sp-pop{50%{transform:scale(1.25) rotate(6deg)}}@keyframes sp-lat{50%{transform:scale(1.15);box-shadow:0 0 0 3px #f08c00}}'+
 '.sp-est{font-size:28px;letter-spacing:4px;color:#f5a800}.sp-msg{min-height:44px;margin:6px 0;font-weight:800;color:#24408e;font-size:14px}'+
 '.sp-btn{border:0;border-radius:14px;padding:10px 16px;font-weight:900;color:#fff;background:#0b7fd0;box-shadow:0 3px 0 #075a94;cursor:pointer;font-family:inherit}.sp-btn:disabled{opacity:.45}'+
 '.sp-cielo{position:relative;height:240px;border-radius:18px;background:linear-gradient(#7fd4ff,#e8f8ff);overflow:hidden;margin-top:8px}'+
 '.sp-num{font-size:34px;font-weight:900;color:#1c2b5a;padding-top:10px}.sp-num u{color:#e5484d;text-decoration-thickness:4px}'+
 '.sp-globos{position:absolute;left:4px;right:4px;bottom:22px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px}'+
 '.sp-globo{height:92px;border:0;border-radius:50%;color:#fff;font-weight:900;font-size:13px;font-size:clamp(11px,3.6cqw,16px);cursor:pointer;animation:sp-flota 2s ease-in-out infinite;padding:0;font-family:inherit}'+
 '@keyframes sp-flota{50%{transform:translateY(-16px)}}@media(prefers-reduced-motion:reduce){.sp *{animation:none!important}}';
 document.head.appendChild(e);
}
function azar(n){return Math.floor(Math.random()*n);}
function crear(){
 for(;;){
  var g=[],pos={},todo=true,r,c;
  for(r=0;r<N;r++)g.push(Array(N).fill(''));
  W.slice().sort(function(a,b){return b.length-a.length;}).forEach(function(w){
   for(var t=0;t<300;t++){
    var d=DIRS[azar(3)],r0=azar(N-d[0]*(w.length-1)),c0=azar(N-d[1]*(w.length-1)),cel=[],i;
    for(i=0;i<w.length;i++){var y=r0+d[0]*i,x=c0+d[1]*i;if(g[y][x]&&g[y][x]!==w[i])break;cel.push([y,x]);}
    if(cel.length===w.length){cel.forEach(function(p,i){g[p[0]][p[1]]=w[i];});pos[w]=cel;return;}
   }
   todo=false;
  });
  if(!todo)continue;
  for(r=0;r<N;r++)for(c=0;c<N;c++)if(!g[r][c])g[r][c]='ABCDEFGHIJLMNOPRSTUV'[azar(20)];
  return {g:g,pos:pos};
 }
}
function datos(id){
 var j=st.acts['sp_layout_'+id];
 if(!j){j=JSON.stringify(crear());st.acts['sp_layout_'+id]=j;save();}
 return JSON.parse(j);
}
function halladas(id){return (st.acts['ws_found_'+id]||[]).filter(function(w){return P[w];});}
function $(i){return document.getElementById(i);}
function celda(r,c){return $('sp-'+r+'-'+c);}
function decir(t){var m=$('sp-msg');if(m)m.textContent=t;}

window.rWS=function(s){
 css();sel=null;arr=false;modoPista=false;globo=null;
 var d=datos(s.id);
 return '<div class="slide-title">'+s.title+'</div><div class="sp" id="sp" data-id="'+s.id+'">'+
 '<div>Desliza el dedo sobre la palabra, o toca su primera y última letra.</div>'+
 '<div class="sp-est" id="sp-est"></div><div class="sp-fila">'+W.map(function(w){return '<button type="button" class="sp-chip" data-w="'+w+'">'+w+'</button>';}).join('')+'</div>'+
 '<div class="sp-grid" id="sp-grid">'+d.g.map(function(f,r){return f.map(function(l,c){return '<div class="sp-c" id="sp-'+r+'-'+c+'" data-r="'+r+'" data-c="'+c+'">'+l+'</div>';}).join('');}).join('')+'</div>'+
 '<div class="sp-msg" id="sp-msg" aria-live="polite">Encuentra 3 palabras para avanzar. ¡Gana 5 estrellas!</div>'+
 '<div class="sp-fila"><button type="button" class="sp-btn" id="sp-pista"></button><button type="button" class="sp-btn" id="sp-jugar" style="background:#8e4ec6;box-shadow:0 3px 0 #5d2f86">🎈 Jugar a los globos</button></div><div id="sp-juego"></div></div>';
};
function pintar(id){
 var d=datos(id),h=halladas(id);
 h.forEach(function(w){
  var col=COL[W.indexOf(w)];
  d.pos[w].forEach(function(p){var e=celda(p[0],p[1]);if(e){e.classList.add('ok');e.style.background=col;}});
  var ch=document.querySelector('.sp-chip[data-w="'+w+'"]');if(ch){ch.classList.add('ok');ch.style.background=col;}
 });
 $('sp-est').textContent='★'.repeat(h.length)+'☆'.repeat(W.length-h.length);
 var q=PISTAS-(st.acts['ws_pistas_'+id]||0);q=Math.max(0,q);
 $('sp-pista').textContent='💡 Pista ('+q+')';$('sp-pista').disabled=!q||h.length===W.length;
 if(h.length>=META){if(!st.acts['ws_min_'+id]){st.acts['ws_min_'+id]=true;save();}if(typeof habilitarBtnNext==='function')habilitarBtnNext();}
}
function linea(a,b){
 var dr=b[0]-a[0],dc=b[1]-a[1],n=Math.max(Math.abs(dr),Math.abs(dc));
 if(dr&&dc&&Math.abs(dr)!==Math.abs(dc))return null;
 var out=[];for(var i=0;i<=n;i++)out.push([a[0]+Math.sign(dr)*i,a[1]+Math.sign(dc)*i]);return out;
}
function marcar(cel){
 document.querySelectorAll('.sp-c.sel').forEach(function(e){e.classList.remove('sel');});
 (cel||[]).forEach(function(p){celda(p[0],p[1]).classList.add('sel');});
}
function probar(id,a,b){
 var cel=linea(a,b);sel=null;marcar();
 if(!cel){decir('Marca en línea recta: →, ↓ o ↘');return;}
 var d=datos(id),t=cel.map(function(p){return d.g[p[0]][p[1]];}).join(''),r=t.split('').reverse().join('');
 var w=W.find(function(x){return x===t||x===r;}),h=halladas(id);
 if(!w){decir('Ahí no hay una palabra. ¡Inténtalo otra vez!');return;}
 if(h.indexOf(w)>=0){decir('Esa ya la encontraste.');return;}
 /* se guarda la posición marcada para colorear justo esas casillas */
 d.pos[w]=cel;st.acts['sp_layout_'+id]=JSON.stringify(d);
 h.push(w);st.acts['ws_found_'+id]=h;save();pintar(id);
 decir('✅ '+w+': '+P[w]+'.');
 if(typeof dispararConfeti==='function')dispararConfeti({particleCount:h.length===W.length?120:35,spread:70,colors:COL,origin:{y:.6}});
 if(typeof intentarCartaSorpresa==='function')intentarCartaSorpresa();
}
function pista(id,w){
 var usadas=st.acts['ws_pistas_'+id]||0;
 if(usadas>=PISTAS||halladas(id).indexOf(w)>=0)return;
 modoPista=false;document.querySelectorAll('.sp-chip').forEach(function(c){c.classList.remove('pide');});
 st.acts['ws_pistas_'+id]=usadas+1;save();
 var cel=datos(id).pos[w].slice(0,2).map(function(p){return celda(p[0],p[1]);});
 cel.forEach(function(e){e.classList.add('pista');});
 setTimeout(function(){cel.forEach(function(e){e.classList.remove('pista');});},4500);
 decir('Mira las dos casillas que brillan.');pintar(id);
}
function ronda(){
 var j=$('sp-juego');if(!j||!globo)return;
 if(globo.i===8){j.innerHTML='<div class="sp-msg">🎈 Reventaste los globos: '+globo.ok+' de 8 al primer intento.</div>';globo=null;return;}
 var num=String(100000+azar(900000)),k;do{k=azar(6);}while(num[k]==='0');
 var f=function(v){return v.toLocaleString('de-DE');},bien=+num[k]*Math.pow(10,5-k),ops=[bien];
 while(ops.length<4){var v=+num[k]*Math.pow(10,azar(6));if(ops.indexOf(v)<0)ops.push(v);}
 ops.sort(function(){return Math.random()-.5;});globo.bien=bien;globo.fallo=false;
 j.innerHTML='<div class="sp-cielo"><div>Globo '+(globo.i+1)+' de 8: ¿cuánto vale la cifra roja?</div><div class="sp-num">'+
 num.split('').map(function(c,i){return (i===3?'.':'')+(i===k?'<u>'+c+'</u>':c);}).join('')+'</div><div class="sp-globos">'+
 ops.map(function(v,i){return '<button type="button" class="sp-globo" data-v="'+v+'" style="background:'+COL[i]+';animation-delay:-'+(i*.4)+'s">'+f(v)+'</button>';}).join('')+'</div></div>';
}
window.initWS=function(s){
 var raiz=$('sp');if(!raiz||raiz.dataset.listo)return;raiz.dataset.listo=1;
 var id=s.id,g=$('sp-grid'),pos=function(e){return [+e.dataset.r,+e.dataset.c];};
 var bajo=function(ev){var e=document.elementFromPoint(ev.clientX,ev.clientY);return e&&e.classList.contains('sp-c')?e:null;};
 g.addEventListener('pointerdown',function(ev){
  var e=ev.target.closest('.sp-c');if(!e)return;ev.preventDefault();
  if(sel){probar(id,sel,pos(e));return;}
  sel=pos(e);arr=true;movio=false;marcar([sel]);
  try{g.setPointerCapture(ev.pointerId);}catch(x){}
 });
 g.addEventListener('pointermove',function(ev){
  if(!arr||!sel)return;var e=bajo(ev);if(!e)return;
  var c=linea(sel,pos(e));if(c){if(c.length>1)movio=true;marcar(c);}
 });
 g.addEventListener('pointerup',function(ev){
  if(!arr)return;arr=false;var e=bajo(ev);
  if(movio&&e&&sel)probar(id,sel,pos(e));else if(movio){sel=null;marcar();}
 });
 g.addEventListener('pointercancel',function(){arr=false;sel=null;marcar();});
 raiz.addEventListener('click',function(ev){
  var b=ev.target.closest('button');if(!b)return;
  if(b.id==='sp-pista'){modoPista=true;decir('Toca arriba la palabra que quieres buscar.');document.querySelectorAll('.sp-chip:not(.ok)').forEach(function(c){c.classList.add('pide');});}
  else if(b.dataset.w){if(modoPista)pista(id,b.dataset.w);else decir(b.dataset.w+': '+P[b.dataset.w]+'.');}
  else if(b.id==='sp-jugar'){globo={i:0,ok:0};ronda();}
  else if(b.dataset.v&&globo&&!b.disabled){
   if(+b.dataset.v===globo.bien){if(!globo.fallo)globo.ok++;globo.i++;b.textContent='💥';raiz.querySelectorAll('.sp-globo').forEach(function(x){x.disabled=true;});setTimeout(ronda,600);}
   else{globo.fallo=true;b.disabled=true;b.style.opacity='.3';}
  }
 });
 pintar(id);
};
})();
