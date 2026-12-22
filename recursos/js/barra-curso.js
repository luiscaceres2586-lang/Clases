/* Barra compacta del curso. No reemplaza la lógica: cada botón llama a las funciones que ya usa la página. */
(function(){
var D=document,dash=D.getElementById('screen-dashboard');if(!dash)return;
var R=D.currentScript.src.split('js/')[0]+'imagenes/interfaz/barra/',path=location.pathname,tec=/tecnologia/i.test(path),p=tec?'t_':'m_';
var P=+((path.match(/periodo-(\d)/)||[])[1]||1),G=(path.match(/-([45])\//)||[])[1]||'4';
var ACT=(window.AULA_CONFIG&&AULA_CONFIG.PERIODO_ACTUAL)||1;
function urlP(n){return path.replace(/periodo-\d/,'periodo-'+n).replace(/_p\d\.html/,'_p'+n+'.html')}
var st=D.createElement('style');st.textContent=`
body.bc-on #aula-ctx,body.bc-on #app-header,body.bc-on #btn-inicio-flotante{display:none!important}
#bc{position:fixed;top:0!important;left:0;right:0;margin:0;z-index:900;display:none;flex-wrap:wrap;align-items:center;gap:6px 14px;padding:6px 12px;color:#fff;font-family:"Nunito",system-ui,sans-serif;background:${tec?'linear-gradient(135deg,#0b63c9,#10a7d8 60%,#0b63c9)':'linear-gradient(135deg,#e8590c,#ff9d1c 60%,#e8590c)'};border-bottom:5px solid ${tec?'#7df3ff':'#ffe066'};box-shadow:0 6px 16px #0004}
body.bc-on #bc{display:flex}
.bc-yo{display:flex;align-items:center;gap:8px;min-width:0}
.bc-av{width:46px;height:46px;flex:none;border-radius:50%;overflow:hidden;border:3px solid #fff;background:#fff6;box-shadow:0 0 12px #fff}.bc-av img{width:100%!important;height:100%!important;object-fit:cover}
.bc-yo b{display:block;font-size:1.05rem;line-height:1.1;text-shadow:0 2px 3px #0007;white-space:nowrap;max-width:11em;overflow:hidden;text-overflow:ellipsis}
.bc-nota{display:inline-block;padding:0 9px;border-radius:99px;background:#fff;color:#14235c;font-weight:900;font-size:.82rem}
.bc-cur{font-weight:900;font-size:1.2rem;text-shadow:0 2px 3px #0007;line-height:1.15}.bc-cur small{display:block;font-size:.78rem}
.bc-av-p{display:inline-block;background:#d81b45;border:2px solid #fff;border-radius:99px;padding:0 9px;color:#fff!important;text-decoration:none;text-shadow:none}
.bc-menu{display:flex;gap:4px;margin-left:auto}
.bc-b{position:relative;overflow:hidden;width:66px;display:flex;flex-direction:column;align-items:center;gap:1px;padding:3px 2px;border:2px solid #ffffffaa;border-radius:14px;background:#00000026;color:#fff;font:800 .68rem "Nunito",system-ui;cursor:pointer;transition:translate .15s,scale .15s,background .15s}
.bc-b img{width:34px;height:34px;object-fit:contain;filter:drop-shadow(0 3px 2px #0006)}
.bc-b:hover,.bc-b:focus-visible,.bc-b[aria-expanded=true]{background:#ffffff4d;translate:0 3px;scale:1.08}
.bc-b.go{background:#16a34a;border-color:#fff}
.bc-pop{position:fixed;z-index:901;right:10px;width:min(380px,calc(100vw - 20px));max-height:70vh;overflow:auto;padding:14px;border-radius:20px;border:4px solid ${tec?'#10a7d8':'#ff9d1c'};background:#fff;color:#14235c;box-shadow:0 18px 40px #0006;font-family:"Nunito",system-ui}
.bc-pop h3{margin:0 0 10px;font-size:1.15rem}
.bc-fila{display:flex;align-items:center;gap:8px;width:100%;margin:5px 0;padding:8px 10px;border:2px solid #d6e4ff;border-radius:12px;background:#f3f8ff;color:#14235c;font:800 .95rem "Nunito",system-ui;text-decoration:none;cursor:pointer;box-sizing:border-box}
.bc-fila:hover{background:#dcebff}.bc-fila.on{border-color:#16a34a;background:#e3fbe9}.bc-fila span{margin-left:auto;padding:1px 9px;border-radius:99px;background:#64748b;color:#fff;font-size:.85rem}.bc-fila span.fin{background:#16a34a}.bc-fila span.par{background:#e8590c}
@media(prefers-reduced-motion:no-preference){.bc-b img{animation:bcF 3s ease-in-out infinite}.bc-b:hover img{animation:bcG .5s ease}.bc-b.go::after{content:"";position:absolute;inset:0;background:linear-gradient(105deg,transparent 35%,#fff9 50%,transparent 65%);animation:bcS 2.4s infinite}.bc-pop{animation:bcP .25s ease-out}}
@keyframes bcF{50%{translate:0 -3px}}@keyframes bcG{50%{rotate:14deg;scale:1.25}}@keyframes bcS{from{translate:-100% 0}to{translate:100% 0}}@keyframes bcP{from{opacity:0;translate:0 -12px}}
@media(max-width:760px){.bc-cur{margin-left:auto;font-size:1rem;text-align:right}.bc-menu{width:100%;justify-content:space-between;gap:2px}.bc-b{width:auto;flex:1;min-width:0;font-size:.55rem}.bc-b img{width:26px;height:26px}.bc-av{width:36px;height:36px}}`;
D.head.appendChild(st);
function el(t,c,x){var e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function semanas(){try{return INDEX_SEMANAS_META.map(function(s){var d=null;d=window.AulaProgresoV2?AulaProgresoV2.semana(s.num):null;
  var n=d&&d.nota!=null?parseFloat(d.nota)||0:0,a=d?Math.min(100,parseInt(d.porcentajeAvance)||0):0;return{s:s,nota:n,av:a,ok:!!s.archivo&&s.disponible!==false&&!(window.AulaProgresoV2&&AulaProgresoV2.bloqueada(s.num))}})}catch(e){return[]}}
function entrar(x){abrirSemana(x.s.num,x.s.archivo,x.s.tema)}
var bar=el('div');bar.id='bc';bar.setAttribute('role','navigation');bar.setAttribute('aria-label','Menú del curso');
var yo=el('div','bc-yo'),av=el('div','bc-av'),dt=el('div'),nom=el('b'),nota=el('span','bc-nota');dt.appendChild(nom);dt.appendChild(nota);yo.appendChild(av);yo.appendChild(dt);bar.appendChild(yo);
var cur=el('div','bc-cur',(tec?'💻 Tecnología ':'➗ Aritmética ')+G+'°'),sm=el('small');
if(P!==ACT){var a=el('a','bc-av-p','⚠️ Estás en P'+P+' · ir al P'+ACT+' →');a.href=urlP(ACT);sm.appendChild(a)}else sm.textContent='Período '+P+' · en curso';
cur.appendChild(sm);bar.appendChild(cur);
var menu=el('div','bc-menu');bar.appendChild(menu);var pop=null,quien=null;
function cerrar(){if(pop){pop.remove();pop=null;quien.setAttribute('aria-expanded','false')}}
function abrir(btn,titulo,llenar){var mismo=quien===btn&&pop;cerrar();if(mismo)return;quien=btn;pop=el('div','bc-pop');pop.style.top=(bar.offsetHeight+6)+'px';pop.appendChild(el('h3','',titulo));llenar(pop);D.body.appendChild(pop);btn.setAttribute('aria-expanded','true')}
function boton(ic,txt,fn,cls){var b=el('button','bc-b'+(cls?' '+cls:'')),i=el('img');b.type='button';i.src=R+p+ic+'.webp';i.alt='';b.appendChild(i);b.appendChild(el('span','',txt));b.onclick=function(e){e.stopPropagation();fn(b)};menu.appendChild(b);return b}
boton('materias','Materias',function(){cerrar();irAlInicioAula()});
boton('periodos','Períodos',function(b){abrir(b,'🗓️ Elige el período',function(c){[1,2,3,4].forEach(function(n){var l=el('a','bc-fila'+(n===P?' on':''),'Período '+n);l.href=urlP(n);if(n===ACT){var s=el('span','fin','Vamos aquí');l.appendChild(s)}c.appendChild(l)})})});
boton('continuar','Continuar',function(b){var L=semanas().filter(function(x){return x.ok}),x=L.find(function(x){return x.av<100})||L[L.length-1];cerrar();if(x)entrar(x);else mostrarToast('🚧 Todavía no hay clases disponibles')},'go');
boton('notas','Mis notas',function(b){abrir(b,'🏆 Mis notas del período '+P,function(c){var L=semanas(),cn=L.filter(function(x){return x.nota>0});
  c.appendChild(el('div','bc-fila on','Promedio de '+cn.length+' semana(s): '+(cn.length?(cn.reduce(function(t,x){return t+x.nota},0)/cn.length).toFixed(1):'sin notas')));
  L.forEach(function(x){var f=el('button','bc-fila','Semana '+x.s.num+' · '+x.av+'%');f.type='button';f.appendChild(el('span',x.nota>0?(x.av>=100?'fin':'par'):'',x.nota>0?x.nota.toFixed(1)+(x.av>=100?' final':' parcial'):x.ok?'sin nota':'🔒'));f.disabled=!x.ok;f.onclick=function(){cerrar();entrar(x)};c.appendChild(f)})})});
boton('pantalla','Pantalla',function(){cerrar();var d=D.documentElement;if(D.fullscreenElement)D.exitFullscreen();else if(d.requestFullscreen)d.requestFullscreen();else mostrarToast('Este equipo no permite pantalla completa')});
if(typeof abrirPanelDocente==='function')boton('profe','Profe',function(){cerrar();abrirPanelDocente()});
if(typeof abrirCandadoAdmin==='function')boton('candado','Admin',function(){cerrar();abrirCandadoAdmin()});
boton('salir','Salir',function(){cerrar();cerrarSesion()});
D.body.appendChild(bar);
D.addEventListener('click',function(e){if(pop&&!pop.contains(e.target))cerrar()});D.addEventListener('keydown',function(e){if(e.key==='Escape')cerrar()});
var ult=null;
function sync(){
  var ve=!dash.classList.contains('hidden');D.body.classList.toggle('bc-on',ve);if(!ve){cerrar();return}
  var n=(D.getElementById('h-name')||{}).textContent||'',h=(D.getElementById('h-avatar')||{}).innerHTML||'',nb=D.getElementById('h-nota-badge'),t=nb&&!nb.classList.contains('hidden')?nb.textContent:'';
  if(n+h+t!==ult){ult=n+h+t;nom.textContent=n&&n!=='—'?n:'Invitado';av.innerHTML=h;nota.textContent=t||'⭐ sin nota'}
  dash.style.setProperty('padding-top',Math.max(0,Math.round(bar.offsetHeight+4-(dash.getBoundingClientRect().top+scrollY)))+'px','important');
}
new MutationObserver(sync).observe(dash,{attributes:true,attributeFilter:['class']});addEventListener('resize',sync);setInterval(sync,600);sync();
})();
