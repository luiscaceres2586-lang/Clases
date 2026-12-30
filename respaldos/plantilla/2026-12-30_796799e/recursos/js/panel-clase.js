/* Panel docente de la clase (compacto). Las acciones "en línea" usan el mismo servidor del Panel docente. */
(()=>{
const TK='aula_doc_token',STEM=(location.pathname.match(/([^/]+)\.html$/)||[])[1]||'';
const api=()=>(window.AULA_CONFIG||{}).API_URL||(()=>{try{return JSON.parse(localStorage.getItem('aula_sesion_v1')).api}catch(e){return''}})();
const llamar=(accion,d)=>fetch(api(),{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({accion,token:sessionStorage.getItem(TK)},d||{}))}).then(r=>r.json()).then(j=>{if(!j.ok){if(j.codigo==='sesion')sessionStorage.removeItem(TK);throw new Error(j.error||'No se pudo.')}return j});
document.head.insertAdjacentHTML('beforeend',`<style>#pc{position:fixed;inset:0;z-index:2147483400;background:#0b1030d9;display:grid;place-items:center;padding:10px;font-family:B,sans-serif}
#pc .m{width:min(430px,100%);max-height:94vh;overflow:auto;background:#1b2358;color:#fff;border:2px solid #ffd45c;border-radius:20px;padding:12px}
#pc h2{font:400 1.2rem T,sans-serif;margin:0;color:#ffd45c}#pc h3{font:400 .95rem T,sans-serif;margin:12px 0 6px;color:#9fd8ff}#pc .f{display:flex;gap:6px;align-items:center}#pc .f>span{flex:1;min-width:0}
#pc button,#pc a.b{border:0;border-radius:11px;padding:9px 11px;font:700 .85rem B,sans-serif;background:#fff;color:#1b2358;cursor:pointer;box-shadow:0 3px 0 #0007;text-decoration:none}
#pc button.on{background:#48d597}#pc button.r{background:#ff8b8b}#pc .al{background:#ffffff14;border-radius:12px;padding:7px 9px;margin-bottom:6px;font-size:.85rem}#pc small{display:block;opacity:.75}
#pc input{width:100%;box-sizing:border-box;border:0;border-radius:10px;padding:9px;margin-bottom:6px}#pc p{margin:6px 0;font-size:.8rem}</style>`);
let msg='',lista=null,cargando=false;
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const PK=(STEM.match(/_((?:mat|tec)\d_p\d)$/)||[,'mat4_p1'])[1].replace('_','');
const yo=()=>(localStorage.getItem(PK+'_current_student')||'').trim().toLowerCase();
/* Solo el estudiante con sesión iniciada en este equipo */
const norm=s=>String(s||'').trim().toLowerCase();
const sesion=()=>{try{return JSON.parse(localStorage.getItem('aula_sesion_v1'))||{}}catch(e){return{}}};
const esEste=n=>{const s=sesion();if(s.apodo)return norm(n.apodo)===norm(s.apodo);const y=yo();return !!y&&(norm(n.nombre)===y||norm(n.apodo)===y)};
function localVidas(){st.vidasUsadas=0;st.reintentoActivo=false;st.reintentoPendientes=[];save();render()}
function localReset(){Object.assign(st,{aciertos:0,seen:new Set(),acts:{},quizActs:{},badges:[],xp:0,slide:0,vidasUsadas:0,intentos:1,notaAjustada:null,monedas:0,dojo:null,v2max:0,v2pag:0,v2seg:{},v2hoy:0});
 try{localStorage.removeItem('album_mat4p1_'+(yo()||'sin_nombre'))}catch(e){}save();render();updateScoreUI()}
function cargar(){if(cargando||!sessionStorage.getItem(TK))return;cargando=true;
 llamar('docDatos').then(j=>{lista=j.notas.filter(n=>n.clave.endsWith(STEM)&&esEste(n)).map(n=>Object.assign(n,{viva:(j.jugadores.find(p=>p.id===n.id)||{}).enLinea}));}).catch(e=>{msg=e.message;lista=[]}).finally(()=>{cargando=false;pintar()})}
function pintar(){let o=document.getElementById('pc');if(!o){o=document.createElement('div');o.id='pc';document.body.append(o);o.addEventListener('click',clic)}
 const linea=!sessionStorage.getItem(TK)?`<p>Entra con tu usuario del Panel docente.</p><input id="pcu" placeholder="Usuario" autocomplete="username"><input id="pcc" type="password" placeholder="Contraseña" autocomplete="current-password"><button data-a="login">Conectar</button>`
  :lista===null?'<p>Cargando estudiantes…</p>':lista.map((n,i)=>`<div class="al f"><span><b>${n.viva?'🟢 ':''}${esc(n.nombre||n.apodo)}</b><small>${esc(n.grupo)} · nota ${n.final} · avance ${n.avance}%</small></span><button data-a="v" data-i="${i}" data-n="1">❤️+1</button><button data-a="v" data-i="${i}" data-n="3">❤️+3</button><button class="r" data-a="r" data-i="${i}" aria-label="Reiniciar clase">↺</button></div>`).join('')||'<p>No hay un estudiante con sesión iniciada en este equipo que tenga avance en esta clase.</p>';
 o.innerHTML=`<div class="m"><div class="f"><span><h2>🥷 Panel del Sensei</h2></span><button data-a="x">✖</button></div>
 <h3>Modo de clase</h3><button style="width:100%" class="${st.modoAdmin?'on':''}" data-a="admin">${st.modoAdmin?'⚡ Modo admin ACTIVO · tocar para apagar':'🔒 Activar modo admin'}</button>
 <h3>Este equipo</h3><div class="f"><button data-a="lv">❤️ Llenar vidas</button><button class="r" data-a="lr">♻️ Reiniciar clase aquí</button></div>
 <h3>Estudiante de esta sesión (cambia su nota real)</h3>${linea}<p role="status">${esc(msg)}</p><div class="f">${sessionStorage.getItem(TK)?'<button data-a="act">↻ Actualizar</button>':''}<a class="b" href="../../docente/" target="_blank">Abrir Panel docente</a></div></div>`}
function clic(e){const b=e.target.closest('button');if(!b)return;const a=b.dataset.a,n=lista&&lista[b.dataset.i];msg='';
 if(a==='x')return closePanelDoc();
 if(a==='admin'){st.modoAdmin=!st.modoAdmin;save();if(st.modoAdmin)habilitarBtnNext()}
 if(a==='lv'){localVidas();msg='Vidas completas en este equipo.'}
 if(a==='lr'){if(!confirm('¿Reiniciar la clase en este equipo? La nota en línea no cambia: para eso usa ↺.'))return;localReset();msg='Clase reiniciada en este equipo.'}
 if(a==='login'){const u=document.getElementById('pcu').value,c=document.getElementById('pcc').value;msg='Conectando…';
  llamar('docLogin',{usuario:u,clave:c}).then(j=>{sessionStorage.setItem(TK,j.token);msg='';lista=null;cargar();pintar()}).catch(x=>{msg=x.message;pintar()})}
 if(a==='act'){lista=null;cargar()}
 if(a==='v'){if(!esEste(n))return;st.vidasUsadas=Math.max(0,(st.vidasUsadas||0)- +b.dataset.n);save();render();msg='Enviando…';llamar('docVidas',{id:n.id,clave:STEM,cantidad:+b.dataset.n}).then(j=>msg=j.mensaje).catch(x=>msg=x.message).finally(pintar)}
 if(a==='r'){if(!esEste(n))return;if(!confirm('¿Borrar la nota y el avance en línea de '+(n.nombre||n.apodo)+' en esta clase? No se puede deshacer.'))return;msg='Reiniciando…';
  llamar('docResetClase',{id:n.id,clave:n.clave}).then(j=>{msg=j.mensaje;if(esEste(n))localReset();lista=null;cargar()}).catch(x=>msg=x.message).finally(pintar)}
 pintar()}
window.openPanelDoc=()=>{msg='';lista=null;pintar();cargar()};
window.closePanelDoc=()=>{document.getElementById('pc')?.remove();document.getElementById('pd-modal-ov')?.classList.remove('visible')};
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
