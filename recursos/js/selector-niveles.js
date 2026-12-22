/* Selector de semanas estilo "elige tu mundo". Lee INDEX_SEMANAS_META y el progreso guardado; entra con abrirSemana(). */
(function(){
var D=document,grid=D.getElementById('semanas-grid');if(!grid)return;
var R=D.currentScript.src.split('js/')[0]+'imagenes/',tec=/tecnologia/i.test(location.pathname),elegida=null;
var ARTE=(tec?['portada-viva/i_t4','portada-viva/i_t5','portada-viva/dron','portada-viva/satelite','interfaz/cohete','portada-viva/dirigible','portada-viva/i_t4','portada-viva/i_t5','interfaz/cofre_abierto']
 :['portada-viva/i_a4','portada-viva/i_a5','portada-viva/isla','portada-viva/globo','portada-viva/signos','interfaz/cohete','portada-viva/roca','portada-viva/i_a4','interfaz/cofre_abierto']).map(function(a){return R+a+'.webp'});
var COL=[['#7ee0ff','#2b9df4'],['#ffd66b','#ff9422'],['#9af0a6','#22b86a'],['#ffb3d4','#f25799'],['#d3bcff','#9164f0'],['#8ff0e4','#13b5ad'],['#ffc29a','#ff7043'],['#b9d2ff','#5b7cf2'],['#fff08a','#f4b400']];
var st=D.createElement('style');st.textContent=`
#semanas-grid{display:none!important}
.dash-inner{background:#cdeeff;box-shadow:0 0 0 100vmax #cdeeff;clip-path:inset(0 -100vmax);padding-top:12px;padding-bottom:20px}
.camino-card.mn{background:linear-gradient(180deg,#38a8f5,#6fd0ff)!important;box-shadow:0 8px 0 #1577c4!important;border-color:#fff!important}
.mn .camino-leyenda,.mn .camino-leyenda span{color:#08285c!important;font-weight:800}
.mn .sec-title{color:#fff!important}
.sn{display:grid;grid-template-columns:1.25fr 1fr;gap:20px;align-items:start}
.sn-t{grid-column:1/-1;margin:0;font:900 clamp(1.5rem,3.5vw,2.2rem) "Arial Black",system-ui;color:#0b3d91;text-shadow:0 3px 0 #fff}
.sn-lista{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.sn-n{position:relative;aspect-ratio:4/3;border:4px solid #fff;border-radius:20px;overflow:hidden;cursor:pointer;padding:0;background:linear-gradient(180deg,var(--a),var(--b));box-shadow:0 6px 0 #0b3d9144;transition:scale .15s,translate .15s;font-family:inherit}
.sn-n:hover{translate:0 -5px}.sn-n.on{border-color:#ffc400;box-shadow:0 0 0 4px #ffc400,0 10px 18px #0b3d9155;scale:1.04;z-index:2}
.sn-n img{position:absolute;left:12%;top:8%;width:76%;height:68%;object-fit:contain;filter:drop-shadow(0 6px 4px #0004)}
.sn-num{position:absolute;left:0;right:0;bottom:8px;padding:3px;background:#ffffffe6;color:#0b2a6b;font-weight:900;font-size:clamp(.8rem,1.5vw,1.05rem)}
.sn-nota{position:absolute;right:6px;top:6px;min-width:34px;padding:3px 7px;border-radius:99px;border:2px solid #fff;background:#16a34a;color:#fff;font-weight:900;font-size:1rem}
.sn-nota.p{background:#e8590c}
.sn-av{position:absolute;left:0;right:0;bottom:0;height:8px;background:#0b2a6b55}.sn-av i{display:block;height:100%;background:#22c55e}
.sn-n.no img{filter:grayscale(1) opacity(.55)}
.sn-v{position:sticky;top:12px;border:5px solid #fff;border-radius:28px;overflow:hidden;background:#fff;box-shadow:0 10px 0 #0b3d9133,0 16px 30px #0b3d9144;text-align:center;color:#0b2a6b}
.sn-esc{position:relative;height:clamp(150px,22vw,260px);background:linear-gradient(180deg,var(--a),var(--b))}
.sn-esc img{position:absolute;inset:6% 10%;width:80%;height:88%;object-fit:contain;filter:drop-shadow(0 12px 8px #0004)}
.sn-v h3{margin:12px 0 4px;font:900 clamp(1.8rem,4vw,2.6rem) "Arial Black",system-ui;color:#0b2a6b}
.sn-datos{display:flex;gap:12px;justify-content:center;padding:4px 16px 0}
.sn-dato{flex:1;border-radius:18px;padding:10px 6px;background:#eaf6ff;border:3px solid #bfe3ff}
.sn-dato small{display:block;font-weight:800;font-size:.9rem}.sn-dato b{display:block;font-size:2.3rem;font-weight:900;line-height:1.15}
.sn-barra{height:20px;margin:12px 18px 0;border-radius:99px;background:#dbe7f5;overflow:hidden}.sn-barra i{display:block;height:100%;background:linear-gradient(90deg,#22c55e,#a3e635);transition:width .6s}
.sn-jugar{width:calc(100% - 36px);margin:14px 18px 18px;padding:15px;border:0;border-radius:18px;cursor:pointer;background:linear-gradient(180deg,#ffd84a,#ff9d00);box-shadow:0 7px 0 #b86a00;color:#3a2200;font:900 1.4rem "Arial Black",system-ui}
.sn-jugar:active{translate:0 5px;box-shadow:0 2px 0 #b86a00}.sn-jugar:disabled{filter:grayscale(1);cursor:not-allowed}
@media(prefers-reduced-motion:no-preference){.sn-n.on img,.sn-esc img{animation:snF 2.6s ease-in-out infinite}.sn-jugar:not(:disabled){animation:snL 1.5s ease-in-out infinite}}
@keyframes snF{50%{translate:0 -8px}}@keyframes snL{50%{scale:1.03}}
@media(max-width:800px){.sn{grid-template-columns:1fr}.sn-v{order:-1;position:static}.sn-t{order:-2}.sn-lista{grid-template-columns:repeat(3,1fr);gap:8px}.sn-nota{font-size:.8rem;min-width:26px;padding:2px 5px}}`;
D.head.appendChild(st);
var box=D.createElement('div');box.className='sn';grid.after(box);
var titulo=grid.previousElementSibling;if(titulo&&titulo.classList.contains('sec-title'))titulo.style.display='none';
function info(s){
  var d=null;d=window.AulaProgresoV2?AulaProgresoV2.semana(s.num):null;
  var nota=d&&d.nota!=null?parseFloat(d.nota)||0:0,av=d?parseInt(d.porcentajeAvance)||0:0;
  av=Math.max(0,Math.min(100,av));
  return {s:s,nota:nota,av:av,final:av>=100,pausada:!!(window.AulaProgresoV2&&AulaProgresoV2.bloqueada(s.num)),abierta:!!s.archivo&&s.disponible!==false&&!(window.AulaProgresoV2&&AulaProgresoV2.bloqueada(s.num)),empezada:!!d};
}
function el(t,c,x){var e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function img(i){var m=el('img');m.src=ARTE[i%9];m.alt='';return m}
function color(e,i){e.style.setProperty('--a',COL[i%9][0]);e.style.setProperty('--b',COL[i%9][1])}
function entrar(x){if(x.abierta)abrirSemana(x.s.num,x.s.archivo,x.s.tema)}
function pintar(){
  if(!grid.children.length)return;
  var L=INDEX_SEMANAS_META.map(info);
  if(!L.some(function(x){return x.s.num===elegida})){var sig=L.find(function(x){return x.abierta&&!x.final})||L[0];elegida=sig.s.num}
  box.textContent='';box.appendChild(el('h2','sn-t','🎮 Elige tu semana'));
  var lista=el('div','sn-lista'),v=el('div','sn-v');box.appendChild(lista);box.appendChild(v);
  function vista(x,i){
    v.textContent='';var e=el('div','sn-esc');color(e,i);e.appendChild(img(i));v.appendChild(e);
    v.appendChild(el('h3','','Semana '+x.s.num));
    var ds=el('div','sn-datos');
    [[x.nota>0?(x.final?'Nota final':'Nota parcial'):'Nota',x.nota>0?x.nota.toFixed(1):'—'],['Has avanzado',x.av+'%']].forEach(function(p){var c=el('div','sn-dato');c.appendChild(el('small','',p[0]));c.appendChild(el('b','',p[1]));ds.appendChild(c)});
    v.appendChild(ds);var b=el('div','sn-barra'),r=el('i');r.style.width=x.av+'%';b.appendChild(r);v.appendChild(b);
    var j=el('button','sn-jugar',!x.abierta?(x.pausada?'⏸️ En pausa por tu profe':'🔒 Próximamente'):x.final?'🔁 REPASAR':x.empezada?'▶ CONTINUAR':'▶ JUGAR');j.type='button';j.disabled=!x.abierta;j.onclick=function(){entrar(x)};v.appendChild(j);
  }
  L.forEach(function(x,i){
    var t=el('button','sn-n'+(x.abierta?'':' no')+(x.s.num===elegida?' on':''));t.type='button';color(t,i);
    t.setAttribute('aria-label','Semana '+x.s.num+(x.nota>0?', nota '+(x.final?'final ':'parcial ')+x.nota.toFixed(1):', sin nota')+', avance '+x.av+' por ciento');
    t.appendChild(img(i));
    if(x.nota>0)t.appendChild(el('span','sn-nota'+(x.final?'':' p'),x.nota.toFixed(1)));
    t.appendChild(el('span','sn-num',(x.abierta?'':'🔒 ')+'Semana '+x.s.num));
    var a=el('span','sn-av'),f=el('i');f.style.width=x.av+'%';a.appendChild(f);t.appendChild(a);
    t.onclick=function(){elegida=x.s.num;[].forEach.call(lista.children,function(n){n.classList.toggle('on',n===t)});vista(x,i);
      if(innerWidth<=800)v.scrollIntoView({behavior:'smooth',block:'start'})};
    t.ondblclick=function(){entrar(x)};
    lista.appendChild(t);if(x.s.num===elegida)vista(x,i);
  });
}
new MutationObserver(pintar).observe(grid,{childList:true});addEventListener('aula-config',pintar);pintar();
})();
