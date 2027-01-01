/* Panel docente de la clase (compacto). Las acciones "en línea" usan el mismo servidor del Panel docente. */
(()=>{
const TK='aula_doc_token',STEM=(location.pathname.match(/([^/]+)\.html$/)||[])[1]||'';
const api=()=>(window.AULA_CONFIG||{}).API_URL||(()=>{try{return JSON.parse(localStorage.getItem('aula_sesion_v1')).api}catch(e){return''}})();
const llamar=(accion,d)=>fetch(api(),{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({accion,token:sessionStorage.getItem(TK)},d||{})),signal:AbortSignal.timeout?.(20000)}).then(r=>r.json()).then(j=>{if(!j.ok){if(j.codigo==='sesion')sessionStorage.removeItem(TK);throw new Error(j.error||'No se pudo.')}return j});
document.head.insertAdjacentHTML('beforeend',`<style>#pc{position:fixed;inset:0;z-index:2147483400;background:#0b1030d9;display:grid;place-items:center;padding:10px;font-family:B,sans-serif}
#pc .m{width:min(430px,100%);max-height:94vh;overflow:auto;background:#1b2358;color:#fff;border:2px solid #ffd45c;border-radius:20px;padding:12px}
#pc h2{font:400 1.2rem T,sans-serif;margin:0;color:#ffd45c}#pc h3{font:400 .95rem T,sans-serif;margin:8px 0 4px;color:#9fd8ff}#pc .f{display:flex;gap:6px;align-items:center}#pc .f>span{flex:1;min-width:0}
#pc button,#pc a.b{border:0;border-radius:11px;padding:9px 11px;font:700 .85rem B,sans-serif;background:#fff;color:#1b2358;cursor:pointer;box-shadow:0 3px 0 #0007;text-decoration:none}
#pc button.on{background:#48d597}#pc button.r{background:#ff8b8b}#pc .g{display:grid;grid-template-columns:1fr 1fr;gap:6px}#pc .g.t{grid-template-columns:1fr 1fr 1fr}#pc .g a.b{text-align:center}#pc select{width:100%;border:0;border-radius:10px;padding:8px}.pc-sub{display:block;font:700 .65rem/1.1 system-ui,sans-serif;color:#ffe37a!important;white-space:nowrap}
#pc .al{background:#ffffff14;border-radius:12px;padding:7px 9px;margin-bottom:6px;font-size:.85rem}#pc small{display:block;opacity:.75}
#pc input{width:100%;box-sizing:border-box;border:0;border-radius:10px;padding:9px;margin-bottom:6px}#pc p{margin:6px 0;font-size:.8rem}</style>`);
let msg='',pedir=false;
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const PK=(STEM.match(/_((?:mat|tec)\d_p\d)$/)||[,'mat4_p1'])[1].replace('_','');
const yo=()=>(localStorage.getItem(PK+'_current_student')||'').trim().toLowerCase();
const sesion=()=>{try{return JSON.parse(localStorage.getItem('aula_sesion_v1'))||{}}catch(e){return{}}};
const enLinea=()=>!!(window.AulaSync&&window.AulaSync.activo&&sesion().id);
const CLAVE='l.'+STEM.replace(/[^A-Za-z0-9_.-]/g,'_').slice(0,44);
const MAXV=()=>typeof MAX_VIDAS==='number'?MAX_VIDAS:8;
const intento=()=>typeof calcIntento==='function'?calcIntento():(crudo||calcTotal)();
const mejor=()=>Math.max(st.mejorNota||0,calcTotal());
function pintarNota(){if(typeof updateScoreUI==='function')updateScoreUI();subNota()}
/* Mejor nota guardada por el panel: sirve en TODAS las clases, tengan o no la capa de «mejor nota» */
const KM=()=>'pc_mejor_'+CLAVE+'_'+(sesion().id||yo()||'equipo');
const piso=()=>{try{return JSON.parse(localStorage.getItem(KM()))||{n:0,a:0}}catch(e){return{n:0,a:0}}};
let crudo=null;
addEventListener('load',()=>{const base=window.calcTotal;if(typeof base!=='function')return;crudo=base;if(typeof window.calcIntento!=='function')window.calcIntento=base;
 window.calcTotal=()=>{const v=base();return st.notaAjustada?v:Math.max(v,piso().n)};
 const r=window.AULA_RESUMEN;if(r)window.AULA_RESUMEN=()=>{const o=r();if(o)o.aciertos=Math.max(o.aciertos||0,piso().a,window.aciertosOficiales?window.aciertosOficiales():0);return o};
 pintarNota()});
/* Marcas de minijuego, cuadernos y jefe de ESTA clase, para que de verdad empiece de cero */
function limpiarJuegos(){const m=STEM.match(/semana(\d+)_(mat|tec)(\d)_p(\d)/);if(!m)return;const k=m[2]+m[3]+'_p'+m[4]+'_s'+m[1];
 const quien=[sesion().nombre||'anon',typeof usuarioKey==='function'?usuarioKey():'anon'];
 quien.forEach(u=>['aula_mj_'+k+'_','aula_cuad_'+k+'_teoria_','aula_cuad_'+k+'_taller_'].forEach(p=>localStorage.removeItem(p+u)));
 Object.keys(sessionStorage).filter(x=>x.startsWith('jf_'+location.pathname)).forEach(x=>sessionStorage.removeItem(x))}
/* borrar=false: empieza la semana de nuevo y CONSERVA la nota más alta · borrar=true: también borra la nota */
function reiniciar(borrar){
 if(!borrar){if(typeof actualizarMejorNota==='function')actualizarMejorNota();
  const p=piso(),a=typeof aciertosReal==='function'?aciertosReal():(st.aciertos||0),n=calcTotal();
  if(n>0)localStorage.setItem(KM(),JSON.stringify({n:Math.max(n,p.n),a:Math.max(a,p.a,st.mejorAciertos||0)}))}
 else localStorage.removeItem(KM());
 const n=borrar?1:(st.intentos||1)+1;
 Object.assign(st,{aciertos:0,seen:new Set(),acts:{},quizActs:{},badges:[],xp:0,slide:0,vidasUsadas:0,intentos:n,reintentoActivo:false,reintentoPendientes:[],focusLog:[],focusAdv:0,monedas:0,dojo:null,v2max:0,v2pag:0,v2seg:{},v2hoy:0});
 if(borrar)Object.assign(st,{mejorNota:0,mejorAciertos:0,mejorIntento:1,historialIntentos:[],notaAjustada:null});
 try{localStorage.removeItem('album_'+PK+'_'+(yo()||'sin_nombre'));limpiarJuegos()}catch(e){}
 save();render();pintarNota()}
/* Envía ya y responde con la verdad: llegó, quedó pendiente o no hay dónde guardar */
let ocupado=false;
/* Recargar deja en cero lo que solo vive en memoria (teoría leída, minijuegos, efectos) */
function recargarClase(){ocupado=true;msg+=' Recargando la clase…';pintar();setTimeout(()=>location.reload(),1200)}
async function confirmarEnvio(ok,recargar){const S=window.AulaSync;
 if(typeof studentName!=='undefined'&&!studentName){msg=ok+' ⚠️ No hay estudiante identificado: no se guarda.';return pintar()}
 if(!enLinea()||!S.ahora){msg=ok+(enLinea()?' Se enviará en unos segundos.':' Sin sesión en línea: quedó solo en este equipo.');pintar();if(recargar&&!enLinea())recargarClase();return}
 ocupado=true;msg=ok+' Actualizando el servidor…';pintar();
 let llego=false;try{llego=await S.ahora();msg=ok+(llego?' ✅ Servidor actualizado.':' ⚠️ Quedó en este equipo; se enviará cuando haya conexión.')}catch(e){msg=ok+' ⚠️ No se pudo confirmar el envío.'}
 ocupado=false;pintar();if(llego&&recargar)recargarClase()}
async function borrarNota(){const S=window.AulaSync;ocupado=true;msg='Borrando en el servidor…';pintar();
 try{await S.pausar?.(true);await llamar('docResetClase',{id:sesion().id,clave:CLAVE});pedir=false;reiniciar(true);await confirmarEnvio('Nota y avance borrados.',true)}
 catch(e){msg='No se borró: '+(e.name==='TimeoutError'||e.name==='TypeError'?'sin conexión con el servidor.':e.message);pedir=!sessionStorage.getItem(TK)}
 finally{S.pausar?.(false);ocupado=false;pintar()}}
function resumen(){const s=sesion();return `${s.nombre||s.apodo||yo()||'Estudiante'} · mejor nota ${mejor().toFixed(1)} · intento actual ${intento().toFixed(1)} · vidas ${MAXV()-(st.vidasUsadas||0)}/${MAXV()} · avance ${Math.min(100,Math.round(st.seen.size/SL.length*100))}%`}
function pintar(){const o=document.getElementById('pc');if(!o)return;
 const ir=SL.map((s,i)=>`<option value="${i}"${i===st.slide?' selected':''}>${i+1}. ${esc(String(s.title||s.type||'Diapositiva').replace(/<[^>]*>/g,''))}</option>`).join('');
 o.innerHTML=`<div class="m"><div class="f"><span><h2>🥷 Panel del Sensei</h2></span><button data-a="x" aria-label="Cerrar">✖</button></div>
 <div class="al">${esc(resumen())}</div>
 <h3>Semana</h3><div class="g"><button data-a="rs">🔁 Reiniciar desde cero<small>Conserva la nota más alta</small></button><button class="r" data-a="bn">🗑️ Borrar la nota<small>Todo queda en cero</small></button></div>
 ${pedir?'<div class="al"><p>Para borrar la nota, escribe la clave docente:</p><input id="pcu" placeholder="Usuario" autocomplete="off"><input id="pcc" type="password" placeholder="Contraseña" autocomplete="off"><button class="r" data-a="login">Confirmar borrado</button></div>':''}
 <h3>Vidas</h3><div class="g t"><button data-a="v" data-n="-1">❤️ +1</button><button data-a="v" data-n="1">💔 −1</button><button data-a="lv">❤️ Llenar</button></div>
 <h3>Ir a una diapositiva</h3><select id="pcir">${ir}</select>
 <h3>Herramientas</h3><button class="${st.modoAdmin?'on':''}" style="width:100%;margin-bottom:6px" data-a="admin">${st.modoAdmin?'⚡ Modo admin ACTIVO · apagar':'🔒 Activar modo admin'}</button>
 <div class="g"><button data-a="copiar">📋 Copiar resumen</button><button data-a="full">⛶ Pantalla completa</button><button data-a="sync">☁️ Guardar ahora</button><a class="b" href="../../docente/" target="_blank">📊 Panel docente</a></div>
 <p role="status">${esc(msg)}</p></div>`}
function clic(e){const b=e.target.closest('button');if(!b)return;const a=b.dataset.a;if(ocupado&&a!=='x')return;msg='';
 if(a==='x')return closePanelDoc();
 if(a==='admin'){st.modoAdmin=!st.modoAdmin;save();if(st.modoAdmin)habilitarBtnNext()}
 if(a==='lv'){st.vidasUsadas=0;st.reintentoActivo=false;st.reintentoPendientes=[];save();render();return confirmarEnvio('Vidas completas.')}
 if(a==='v'){st.vidasUsadas=Math.min(MAXV(),Math.max(0,(st.vidasUsadas||0)+ +b.dataset.n));save();render();return confirmarEnvio('Vidas: '+(MAXV()-st.vidasUsadas)+' de '+MAXV()+'.')}
 if(a==='rs'){if(!confirm('¿Reiniciar la semana desde cero? Se borra el avance y se llenan las vidas. La nota más alta se conserva, aquí y en línea.'))return;reiniciar(false);return confirmarEnvio('Semana reiniciada.',true)}
 if(a==='bn'){if(!confirm('¿Borrar la nota y todo el avance de esta semana? No se puede deshacer.'))return;
  if(!enLinea()){reiniciar(true);return confirmarEnvio('Nota borrada.',true)}
  else if(sessionStorage.getItem(TK))return borrarNota();else pedir=true}
 if(a==='login'){const u=document.getElementById('pcu').value,c=document.getElementById('pcc').value;msg='Verificando…';
  llamar('docLogin',{usuario:u,clave:c}).then(j=>{sessionStorage.setItem(TK,j.token);borrarNota()}).catch(x=>{msg=x.message;pintar()})}
 if(a==='copiar'){(navigator.clipboard?navigator.clipboard.writeText(resumen()):Promise.reject()).then(()=>{msg='Resumen copiado.';pintar()},()=>{msg='No se pudo copiar en este navegador.';pintar()})}
 if(a==='full'){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()}
 if(a==='sync'){save();return confirmarEnvio('Guardado.')}
 pintar()}
window.openPanelDoc=()=>{msg='';pedir=false;if(!document.getElementById('pc')){const o=document.createElement('div');o.id='pc';document.body.append(o);o.addEventListener('click',clic);o.addEventListener('change',e=>{if(e.target.id==='pcir'){st.slide=+e.target.value;save();render();closePanelDoc()}})}pintar()};
window.closePanelDoc=()=>{document.getElementById('pc')?.remove();document.getElementById('pd-modal-ov')?.classList.remove('visible')};
/* Sub nota de la barra lateral (la de la barra superior la pone aula-sync.js) */
function subNota(){if(typeof st==='undefined'||!st.quizActs)return;
 const ver=(st.intentos>1||st.vidasUsadas>0)&&mejor()>intento()+.001;
 ['score-val'].forEach(id=>{const e=document.getElementById(id);if(!e)return;let x=document.getElementById('sub-'+id);
  if(!ver){x?.remove();return}
  if(!x){x=document.createElement('small');x.id='sub-'+id;x.className='pc-sub';e.after(x)}
  const t='intento: '+intento().toFixed(1);if(x.textContent!==t)x.textContent=t})}
setInterval(subNota,1000);
/* Atajo: Shift + los 9 números, en menos de 5 segundos */
let marcas=[];
window.addEventListener('keydown',e=>{const d=/^(?:Digit|Numpad)(\d)$/.exec(e.code);if(!d||e.repeat)return;if(!e.shiftKey&&!(e.code[0]==='N'&&!/\d/.test(e.key)))return;
 const t=Date.now();marcas=marcas.filter(m=>t-m.t<5000).concat({t,d:d[1]}).slice(-9);
 if(marcas.map(m=>m.d).join('')==='581364525'){marcas=[];e.preventDefault();openPanelDoc()}},true);
})();
/* Aviso visible del modo admin: barra de neón, cuenta regresiva y apagado automático al minuto */
(()=>{const DURA=60000;
document.head.insertAdjacentHTML('beforeend',`<style>
body.adm .am-strip{background:linear-gradient(90deg,#00f5a0,#00c2ff,#b04bff,#00f5a0)!important;background-size:300% 100%!important;animation:admLuz 2.5s linear infinite!important;box-shadow:0 0 14px 4px #00f5d4,0 0 30px 6px #00c2ff99!important}
@keyframes admLuz{to{background-position:300% 0}}
#adm{display:none;align-items:center;justify-content:center;gap:8px;flex:none;padding:6px;background:#04121f;color:#00ffd0;font:700 .9rem B,sans-serif;border-bottom:3px solid #00ffd0;text-shadow:0 0 8px #00ffd0}
body.adm #adm{display:flex}#adm button{border:0;border-radius:9px;padding:6px 11px;font:700 .8rem B,sans-serif;cursor:pointer;background:#fff;color:#04121f}#adm button[data-a=off]{background:#ff6b81;color:#fff}
@media(prefers-reduced-motion:reduce){body.adm .am-strip{animation:none!important}}</style>`);
const barra=document.createElement('div');barra.id='adm';barra.innerHTML='<span>⚡ MODO ADMIN <b></b></span><button data-a="mas">+1 min</button><button data-a="off">Apagar</button>';
document.getElementById('stage-inner')?.before(barra);
const apagar=aviso=>{st.modoAdmin=false;delete st.adminHasta;save();document.body.classList.remove('adm');render();if(aviso)showToast(aviso)};
barra.onclick=e=>{const a=e.target.dataset.a;if(a==='off')apagar('🔒 Modo admin apagado');if(a==='mas'){st.adminHasta=Math.max(st.adminHasta||0,Date.now())+DURA;save();tic()}};
function tic(){if(typeof st==='undefined')return;
 if(!st.modoAdmin){delete st.adminHasta;document.body.classList.remove('adm');return}
 if(!st.adminHasta){st.adminHasta=Date.now()+DURA;save()}
 const s=Math.ceil((st.adminHasta-Date.now())/1000);if(s<=0)return apagar('⏱️ El modo admin se apagó solo');
 document.body.classList.add('adm');barra.querySelector('b').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
setInterval(tic,500);tic();})();
