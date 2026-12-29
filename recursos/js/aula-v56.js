/* Sesión segura (guardar y salir, 10 min sin actividad) y ajustes de orden: Semana 1 Aritmética 4° P1. */
(function(){
const LIM=10*60000,AVISO=60000;let ult=Date.now(),saliendo=false;
document.head.insertAdjacentHTML('beforeend',`<style>
html body .conf-box .conf-name-badge.ok:not(#_){display:flex!important;justify-content:center;gap:10px;background:#fff!important;color:#1e2a5a!important;border:4px solid #2fbf71!important;border-radius:20px!important;padding:12px!important;margin:6px 0!important;font:400 1.7rem 'Fredoka One',Nunito,sans-serif!important;text-transform:capitalize}
html body .conf-box .conf-name-badge.ok:not(#_) *{color:#1e2a5a!important;font-size:inherit!important}
.v-salir{display:block;width:100%;font:400 1.05rem 'Fredoka One',Nunito,sans-serif;color:#fff;background:linear-gradient(#ff6b6b,#d62839);border:3px solid #fff;border-radius:30px;box-shadow:0 4px 0 #8d1220;padding:10px;margin:6px 0 10px;cursor:pointer}
#sidebar>.v-salir{width:calc(100% - 16px);margin:6px 8px;flex:none;font-size:.95rem}
html body .conf-box button.v-nosoy:not(#_):not(#__){background:#d62839!important;color:#fff!important;box-shadow:0 4px 0 #8d1220!important}
body.v-uno #v51 .v-btn{display:none}
#cq-dock{gap:18px!important;margin-right:10px}
#cq-dock .cq-tab{margin:0 5px!important}
#mapa>button:first-child{padding:5px 8px!important;min-height:0!important;font-size:.85rem}
#mapa>button:first-child small{display:none}
#badge-row .bdg:not(.unlocked):not(.on):not(.earned):not(.got){display:none!important}
.v-meta{display:flex;align-items:center;gap:12px;justify-content:center;margin-top:18px}
.v-meta i{width:90px;height:90px;background:url(../../recursos/imagenes/jefe/sakura_idle.webp) 0 0/600% 100%}
.v-meta p{background:#fff;border:3px solid #26367a;border-radius:20px;padding:10px 16px;margin:0;font-weight:800;max-width:460px;text-align:left}
</style>`);
async function salir(guardar){
 if(saliendo)return;saliendo=true;
 if(guardar){try{save()}catch(e){}
  try{await Promise.race([window.AulaSync&&AulaSync.empujar&&AulaSync.empujar(),new Promise(r=>setTimeout(r,6000))])}catch(e){}}
 try{studentName=''}catch(e){}
 ['aula_sesion_v1',...Object.keys(localStorage).filter(k=>/_current_(student|grupo)$/.test(k))].forEach(k=>localStorage.removeItem(k));
 try{sessionStorage.clear()}catch(e){}
 location.replace('../../index.html');
}
const boton=(t,fn,c)=>{const b=document.createElement('button');b.type='button';b.className=c||'v-salir';b.textContent=t;b.onclick=fn;return b};
const admin=()=>{try{return !!st.modoAdmin}catch(e){return false}};
const conSesion=()=>!!(localStorage.getItem('aula_sesion_v1')||Object.keys(localStorage).some(k=>/_current_student$/.test(k)&&localStorage.getItem(k)));
['pointerdown','keydown','wheel','touchstart'].forEach(ev=>addEventListener(ev,()=>{ult=Date.now();document.getElementById('v-idle')?.remove()},{capture:true,passive:true}));
function reloj(){if(admin()||!conSesion()){ult=Date.now();return}const q=Date.now()-ult;
 if(q>=LIM)return salir(true);
 if(q>=LIM-AVISO&&!document.getElementById('v-idle')){const o=document.createElement('div');o.id='v-idle';o.style.cssText='position:fixed;inset:0;z-index:2147483400;background:#0e1330d9;display:flex;align-items:center;justify-content:center';
  o.innerHTML='<div class="conf-box" style="max-width:380px;text-align:center"><h2>¿Sigues ahí?</h2><p>En 1 minuto guardo tu clase y cierro tu sesión.</p></div>';o.firstChild.appendChild(boton('👋 ¡Aquí estoy!',()=>{},'mbtn'));document.body.appendChild(o)}}
setInterval(reloj,5000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)reloj()});
function poner(){
 const sb=document.getElementById('sidebar');if(sb&&!sb.querySelector(':scope>.v-salir'))sb.prepend(boton('💾 Guardar y salir',()=>salir(true)));
 const pm=document.querySelector('.am-panel');if(pm&&!pm.querySelector('.v-salir'))pm.prepend(boton('💾 Guardar y salir',()=>salir(true)));
 const n=document.querySelector('.conf-box .conf-name-badge.ok');if(n&&!n.parentNode.querySelector('.v-nosoy'))(n.parentNode.querySelector(".mbtn")||n).after(boton('🚪 No soy yo: cerrar sesión',()=>salir(false),'mbtn v-nosoy'));
 const uno=typeof st!=='undefined'&&st.slide===0&&!!document.getElementById('v51');document.body.classList.toggle('v-uno',uno);
 const v=document.getElementById('v51');if(uno&&v&&!v.querySelector('.v-meta')){const r=v.querySelector('.v-ruta');if(r)r.previousElementSibling.textContent='Los 5 temas de hoy';
  if(/semana1_mat4_p1/.test(location.pathname))v.insertAdjacentHTML('beforeend','<div class="v-meta"><i></i><p>Hoy lograrás leer, escribir y comparar números tan grandes como 999.999. ¡Pulsa «Siguiente»!</p></div>')}
}
let pend=0;new MutationObserver(()=>{if(!pend)pend=setTimeout(()=>{pend=0;poner()},150)}).observe(document.body,{childList:true,subtree:true});poner();
})();
