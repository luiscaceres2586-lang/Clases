/* Aula Gamificada · escena 3D y materiales para las pantallas previas a las clases.
   Ruido, normales, rugosidad, oclusión, sombras PCF, malla densa, barniz, reflejo planar,
   niebla, desenfoque de movimiento, resplandor y ACES. Sin WebGL2 queda el diseño anterior. */
(function(){
'use strict';
var D=document,H=D.documentElement,yo=D.currentScript,SEL='#gMenu .btn,#pLista .pf,.op,.tarj,.sn-dato,.pinb,.mp .box,.nbox,.sn-n,.sn-jugar,.bc-b,.off-card,.off-zip,.bd,.lg2>.card,#liga>.card,#ligaTabs>button,#ligaSub>button,#nGrupos>button,#pGrupos>button,#nNombres>button,.avs>button,.keys button,#aGo,.back,.atras,.btn.mini,#aula-acceso .b';
function ls(k,s){try{return (s?sessionStorage:localStorage).getItem(k)}catch(e){return null}}

var clase=!!yo.dataset.modo,mx=0,my=0;
if(!clase){
/* ---------- materiales de tarjetas ---------- */
var grano="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.8' numOctaves='3'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)' opacity='.11'/%3E%3C/svg%3E\")";
var st=D.createElement('style');
st.textContent='#gMenu .btn,#pLista .pf,.op,.tarj,.sn-dato{filter:drop-shadow(10px 15px 12px rgba(6,24,80,.34))}'+
'#gMenu .btn:hover,#pLista .pf:hover,.op:hover,.tarj:hover{filter:drop-shadow(10px 18px 14px rgba(6,24,80,.34)) drop-shadow(0 0 14px #ffe27a)}'+
'.am-cap{position:absolute!important;display:block!important;inset:0;width:auto!important;height:auto!important;min-width:0!important;min-height:0!important;margin:0!important;padding:0!important;border:0!important;transform:none!important;border-radius:inherit;pointer-events:none;box-shadow:inset 0 3px 2px rgba(255,255,255,.6),inset 0 -10px 16px rgba(0,20,70,.2);'+
'background:radial-gradient(150px 110px at var(--mx,28%) var(--my,0%),rgba(255,255,255,.5),transparent 70%),linear-gradient(168deg,rgba(255,255,255,.34),rgba(255,255,255,.07) 36%,transparent 37%),'+grano+'}'+
'.sn-n:not(.no),.off-card:not(.pronto),.lg2>.card{filter:drop-shadow(8px 12px 10px rgba(6,24,80,.3))}'+
'.sn-n:not(.no):hover,.off-card:not(.pronto):hover,.sn-jugar:hover,.back:hover,.atras:hover{filter:drop-shadow(0 8px 10px rgba(6,24,80,.3)) drop-shadow(0 0 12px #ffe27a)}'+
'#pBuscar,#aApodo{box-shadow:inset 0 4px 8px rgba(8,30,90,.24),0 0 0 3px rgba(255,255,255,.45)!important}'+
'.am3d .offp{background:rgba(232,245,255,.8)!important;backdrop-filter:blur(8px)}'+
'.bc-b>.am-cap,.back>.am-cap,.atras>.am-cap,.mini>.am-cap,#ligaTabs .am-cap,#ligaSub .am-cap,#pGrupos .am-cap,#nGrupos .am-cap,#aGo>.am-cap{background:linear-gradient(rgba(255,255,255,.18),transparent 45%)!important;box-shadow:inset 0 2px 1px rgba(255,255,255,.45),inset 0 -4px 6px rgba(0,20,70,.14)!important}'+
'@media(min-width:701px){#gMenu .btn{-webkit-box-reflect:below 12px linear-gradient(transparent 72%,rgba(255,255,255,.3))}}'+
'.am3d{background:#63b9ff!important}.am3d body{background:transparent!important}.am3d body::before{display:none!important}'+
'.am3d body.mn-claro,.am3d #screen-dashboard{background:transparent!important}.am3d .dash-inner{background:rgba(228,243,255,.48)!important}'+
'.am3d .extra{background:linear-gradient(180deg,rgba(44,118,238,.86),rgba(22,74,196,.82))!important}'+
'.am3d .gate{background:transparent!important}.am3d body:has(#gate.on)>:is(main,header,footer){visibility:hidden}'+
'.am3d .gbox{background:linear-gradient(180deg,rgba(52,132,255,.62),rgba(28,82,215,.58))!important;backdrop-filter:blur(10px) saturate(1.35);-webkit-backdrop-filter:blur(10px) saturate(1.35)}'+
'.am3d #aula-acceso{background:rgba(30,110,230,.3)!important;backdrop-filter:blur(5px)}'+
'.am-intro body>:not(.am-lienzo):not(.am-titulo){opacity:0!important}'+
'.am-titulo{position:fixed;inset:0;z-index:2147483000;display:grid;place-content:center;text-align:center;cursor:pointer;color:#fff;font:900 clamp(2.2rem,9vw,5.6rem)/1 "Arial Black",system-ui,sans-serif;text-shadow:0 6px 0 #17338f,0 0 34px #ffd23f;animation:amT 2.8s ease both}'+
'.am-titulo small{display:block;font-size:.34em;margin-top:.7em}@keyframes amT{0%{opacity:0;scale:1.5;filter:blur(18px)}25%,78%{opacity:1;scale:1;filter:none}100%{opacity:0;scale:.92}}';
D.head.appendChild(st);
function vestir(){[].forEach.call(D.querySelectorAll(SEL),function(c){
  if(c.querySelector(':scope>.am-cap'))return;
  if(getComputedStyle(c).position==='static')c.style.position='relative';
  var s=D.createElement('span');s.className='am-cap';s.setAttribute('aria-hidden','true');c.appendChild(s)})}
var tvest=0;function pedir(){if(!tvest)tvest=setTimeout(function(){tvest=0;vestir()},120)}
new MutationObserver(pedir).observe(D.body,{childList:true,subtree:true});pedir();
var mx=0,my=0,ult=null;
D.addEventListener('pointermove',function(e){
  mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;
  var c=e.target.closest&&e.target.closest(SEL);
  if(ult&&ult!==c)ult.style.transform='';ult=c;
  if(!c)return;var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%');
  if(r.width<420)c.style.transform='perspective(700px) rotateX('+(.5-y)*9+'deg) rotateY('+(x-.5)*11+'deg)';
},{passive:true});

/* ---------- títulos, paneles y transiciones ---------- */
var st2=D.createElement('style'),hijos='';for(var n=2;n<=12;n++)hijos+=':is(#pGrupos,#nGrupos,#nNombres,#pLista,.avs,.sn-lista,.keys,.off-grid)>:nth-child('+n+'){animation-delay:'+(n*.04)+'s}';
st2.textContent='#gTit{font-size:clamp(2rem,6vw,3.4rem)!important;background:linear-gradient(100deg,#fff 22%,#ffe36b 38%,#fff 50%,#ffd23f 72%,#fff);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent!important;text-shadow:none!important;filter:drop-shadow(0 4px 0 #17338f) drop-shadow(0 0 14px rgba(255,214,80,.7));animation:amBrillo 6s linear infinite}@keyframes amBrillo{to{background-position:-250% 0}}'+
'.gbox{isolation:isolate;box-shadow:0 0 0 3px #fff,0 0 0 9px rgba(255,214,80,.55),0 0 44px 12px rgba(110,220,255,.5),0 30px 60px rgba(4,20,80,.45)!important}'+
'.am-rayos{position:absolute!important;left:0;right:0;top:0;height:190px;overflow:hidden;border-radius:inherit;pointer-events:none;z-index:-1}.am-rayos::before{content:"";position:absolute;left:50%;top:40px;width:760px;height:760px;margin:-380px;background:repeating-conic-gradient(rgba(255,255,255,.17) 0 6deg,transparent 6deg 18deg);-webkit-mask:radial-gradient(closest-side,#000,transparent);mask:radial-gradient(closest-side,#000,transparent);animation:amGira 40s linear infinite}@keyframes amGira{to{rotate:360deg}}'+
'.gbox>.gpanel,.gbox>#gMenu{animation:amPanel .45s cubic-bezier(.2,.8,.2,1) backwards}@keyframes amPanel{from{opacity:0;translate:70px 0;filter:blur(10px)}}'+
':is(#pGrupos,#nGrupos,#nNombres,#pLista,.avs,.sn-lista,.keys,.off-grid)>:not(.nota){animation:amSube .42s cubic-bezier(.2,.9,.3,1.3) backwards}@keyframes amSube{from{opacity:0;translate:0 22px;scale:.85}}'+hijos+
'.avs>.on,.avs>.sel,.avs>[aria-pressed="true"]{filter:drop-shadow(0 0 11px #ffe27a)}'+
'.am-carga::before{content:"";display:block;width:58px;height:58px;margin:0 auto 12px;border-radius:50%;background:conic-gradient(transparent 15%,#31e7ff,#c56bff,#ffd23f);-webkit-mask:radial-gradient(closest-side,transparent 62%,#000 66%);mask:radial-gradient(closest-side,transparent 62%,#000 66%);animation:amGira .9s linear infinite}'+
'#bc{box-shadow:0 8px 24px rgba(4,20,80,.35),inset 0 2px 0 rgba(255,255,255,.55)!important}'+
'.am-quieto *,.am-quieto *::before{animation-duration:.01s!important;animation-delay:0s!important;animation-iteration-count:1!important}'+
'@media(prefers-reduced-motion:reduce){#gTit,.am-rayos::before,.am-carga::before{animation:none!important}}';
D.head.appendChild(st2);
if(ls('aula_efectos')==='0')H.classList.add('am-quieto');
function adornar(){var g=D.querySelector('.gbox');if(g&&!g.querySelector(':scope>.am-rayos')){if(getComputedStyle(g).position==='static')g.style.position='relative';var r=D.createElement('span');r.className='am-rayos';r.setAttribute('aria-hidden','true');g.appendChild(r)}
  [].forEach.call(D.querySelectorAll('#pLista>.nota'),function(p){p.classList.toggle('am-carga',/^Cargando/.test(p.textContent))})}
new MutationObserver(adornar).observe(D.body,{childList:true,subtree:true,characterData:true});adornar();

}else{
/* ---------- dentro de una clase: fondo fijo, vidrio suave y transición; sin botones nuevos ---------- */
var cs=D.createElement('style');
cs.textContent='html.am-clase{background:linear-gradient(#4f9fe8,#cfe9ff) fixed!important}.am-clase body,.am-clase #app{background:transparent!important}.am-clase body::before{display:none!important}'+
'.am-clase #sidebar{background:linear-gradient(180deg,rgba(26,48,130,.6),rgba(14,28,92,.52))!important;backdrop-filter:blur(6px)}'+
'.am-clase #nav-bot{background:rgba(18,28,88,.6)!important;backdrop-filter:blur(6px)}'+
'.am-clase #stage-inner{background:linear-gradient(180deg,rgba(255,255,255,.93),rgba(236,245,255,.89))!important;border-radius:18px;margin:8px 14px;box-shadow:0 14px 34px rgba(4,14,60,.38),inset 0 2px 0 #fff}'+
'.am-clase :is(.mc,.v-c,.v-meta>*,.guia-globo,.semaforo-btn){filter:drop-shadow(4px 8px 7px rgba(20,40,110,.18))}'+
'.am-clase :is(.mc,.semaforo-btn):hover{filter:drop-shadow(0 10px 9px rgba(20,40,110,.2)) drop-shadow(0 0 7px rgba(255,200,40,.85))}'+
'@media(max-width:700px){.am-clase #stage-inner{margin:3px 4px;border-radius:12px}}'+
'.am-clase .slide-title{text-shadow:0 2px 0 #fff,0 0 16px rgba(255,205,60,.55)}'+
'@keyframes amPasa{from{opacity:.25;translate:34px 0;filter:blur(7px)}}.am-pasa{animation:amPasa .4s cubic-bezier(.2,.8,.2,1)}'+
'@media(prefers-reduced-motion:reduce){.am-pasa{animation:none}}';
D.head.appendChild(cs);H.classList.add('am-clase');
var ultima='';new MutationObserver(function(){var c=D.getElementById('slide-counter'),e=D.getElementById('stage-inner');if(!e)return;
  for(var q=e.parentElement;q&&q!==D.body;q=q.parentElement)if(q.style.background!=='transparent')q.style.setProperty('background','transparent','important');
  var t=c?c.textContent.trim():'';if(t===ultima)return;ultima=t;e.classList.remove('am-pasa');void e.offsetWidth;e.classList.add('am-pasa');setTimeout(function(){e.classList.remove('am-pasa')},450)
}).observe(D.body,{childList:true,subtree:true,characterData:true});
}

/* ---------- escena 3D ---------- */
var red=clase||matchMedia('(prefers-reduced-motion: reduce)').matches&&ls('aula_efectos')!=='1',quieto=ls('aula_efectos')==='0'||red;
if(!window.WebGL2RenderingContext)return;
/* Sala de informática: sin escena 3D en las clases ni en PC (ahorra red, memoria y gráfica). Se activa con aula_efectos=1. */
if(ls('aula_efectos')!=='1'&&(clase||matchMedia('(pointer:fine)').matches))return;
if(!window.THREE){var sc=D.createElement('script');sc.src=new URL('three.min.js',yo.src).href;sc.onload=montar;D.head.appendChild(sc)}else montar();
function montar(){
var T=window.THREE,R;
try{var cv=D.createElement('canvas'),gl=cv.getContext('webgl2',{antialias:false,powerPreference:'high-performance'});if(!gl)return;R=new T.WebGLRenderer({canvas:cv,context:gl})}catch(e){return}
cv.className='am-lienzo';cv.setAttribute('aria-hidden','true');cv.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none';
D.body.appendChild(cv);H.classList.add('am3d');
var movil=innerWidth<700,escala=Math.min(devicePixelRatio,movil?.85:1.1);
var S=new T.Scene(),C=new T.PerspectiveCamera(50,1,.5,900),sol=new T.Vector3(-.42,.3,-.86).normalize();
var seed=7;function az(){seed=(seed*16807)%2147483647;return seed/2147483647}
function col(h){return new T.Color(h).convertSRGBToLinear()}
function hh(x,y,z){var s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s)}
function ruido(x,y,z){var i=Math.floor(x),j=Math.floor(y),k=Math.floor(z),f=x-i,g=y-j,h=z-k,l=T.MathUtils.lerp;f*=f*(3-2*f);g*=g*(3-2*g);h*=h*(3-2*h);
  function p(c){return l(l(hh(i,j,k+c),hh(i+1,j,k+c),f),l(hh(i,j+1,k+c),hh(i+1,j+1,k+c),f),g)}return l(p(0),p(1),h)}
function fbm(x,y,z){return ruido(x,y,z)*.55+ruido(x*2.1,y*2.1,z*2.1)*.3+ruido(x*4.3,y*4.3,z*4.3)*.15}
/* mapas de normales y rugosidad generados con ruido */
function mapa(normal){var n=256,c=D.createElement('canvas');c.width=c.height=n;var g=c.getContext('2d'),im=g.createImageData(n,n),a=new Float32Array(n*n),x,y;
  for(y=0;y<n;y++)for(x=0;x<n;x++)a[y*n+x]=fbm(x/14,y/14,3);
  for(y=0;y<n;y++)for(x=0;x<n;x++){var i=(y*n+x)*4,v=a[y*n+x];
    if(normal){im.data[i]=128+(v-a[y*n+(x+1)%n])*900;im.data[i+1]=128+(v-a[((y+1)%n)*n+x])*900;im.data[i+2]=255}
    else im.data[i]=im.data[i+1]=im.data[i+2]=130+v*125;im.data[i+3]=255}
  g.putImageData(im,0,0);var t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(5,3);return t}
var roca=new T.MeshStandardMaterial({vertexColors:true,roughness:1,roughnessMap:mapa(false),normalMap:mapa(true),normalScale:new T.Vector2(1.3,1.3)});
function pintar(g,fn){var p=g.attributes.position,c=[],v=new T.Vector3();for(var i=0;i<p.count;i++){v.fromBufferAttribute(p,i);var k=fn(v);p.setXYZ(i,v.x,v.y,v.z);c.push(k.r,k.g,k.b)}g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals();return g}
function malla(g,m){var o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=true;S.add(o);return o}
var pasto=col('#54c93f'),pasto2=col('#a6df45'),tierra=col('#b9783f'),piedra=col('#6d5678'),arena=col('#f1d38a');
var islas=movil?[[-6,-9,3.4],[7,-24,5],[0,-45,7]]:[[-17,-6,6],[18,-14,7],[3,-48,9]];
var copas=[],cristales=[];
islas.forEach(function(q,n){var x=q[0],z=q[1],r=q[2],alto=n===2?5:1.2+n;
  var g=new T.SphereGeometry(1,movil?96:160,movil?64:112);
  pintar(g,function(v){var f=fbm(v.x*3+n*9,v.y*3,v.z*3),arriba=v.y>0,m=1+(f-.5)*.55;
    v.x*=r*m;v.z*=r*m;
    if(arriba){v.y=v.y*r*.16+(f-.5)*r*.18;return pasto.clone().lerp(pasto2,ruido(v.x,v.z,1)).multiplyScalar(.75+f*.45)}
    var d=-v.y;v.x*=1-d*.72;v.z*=1-d*.72;v.y=-d*r*(.75+ruido(v.x*1.7,d*3,v.z*1.7)*.55);
    return (d<.12?arena:tierra).clone().lerp(piedra,Math.min(1,d*1.3)).multiplyScalar((1-d*.45)*(.6+f*.8))}); /* oclusión horneada */
  var o=malla(g,roca);o.position.set(x,alto+r*.55,z);
  for(var i=0;i<r*9;i++){var a=az()*6.283,d=Math.sqrt(az())*r*.82,px=x+Math.cos(a)*d,pz=z+Math.sin(a)*d,py=alto+r*.55+r*.13*(1-d*d/(r*r));
    if(i%11===0)cristales.push([px,py+1.1,pz,.3+az()*.4]);else copas.push([px,py,pz,.45+az()*.75])}});
var M=new T.Object3D();
function instancias(g,m,l,dy,tono){var im=new T.InstancedMesh(g,m,l.length);l.forEach(function(p,i){M.position.set(p[0],p[1]+dy*p[3],p[2]);M.scale.setScalar(p[3]);M.rotation.set(0,az()*6,(az()-.5)*.14);M.updateMatrix();im.setMatrixAt(i,M.matrix);if(tono)im.setColorAt(i,col(tono[Math.floor(az()*tono.length)]))});im.castShadow=im.receiveShadow=true;S.add(im)}
instancias(new T.CylinderGeometry(.1,.17,.8,8),new T.MeshStandardMaterial({color:col('#8a5a32'),roughness:.95}),copas,.3);
var hoja=new T.IcosahedronGeometry(.62,3),hp=hoja.attributes.position,hv=new T.Vector3();
for(var i=0;i<hp.count;i++){hv.fromBufferAttribute(hp,i);hv.multiplyScalar(.75+fbm(hv.x*4,hv.y*4,hv.z*4)*.55);hp.setXYZ(i,hv.x,hv.y*1.15,hv.z)}hoja.computeVertexNormals();
instancias(hoja,new T.MeshStandardMaterial({roughness:.8}),copas,1,['#2f9e44','#48b83c','#7ccf2f','#ff9f43','#e8669a']);
/* cristales: barniz transparente y emisión HDR */
[['#31e7ff',0],['#ffcb2e',1],['#c56bff',2]].forEach(function(k){instancias(new T.OctahedronGeometry(.6),new T.MeshPhysicalMaterial({color:col(k[0]),roughness:.25,clearcoat:1,clearcoatRoughness:.05,emissive:col(k[0]),emissiveIntensity:2.6}),cristales.filter(function(_,i){return i%3===k[1]}),.5)});
/* cordilleras lejanas */
[[-120,30,'#5d79b8'],[-190,52,'#8aa6d8']].forEach(function(q,n){var g=new T.PlaneGeometry(520,q[1]*2,260,60),base=col(q[2]),nieve=col('#f4f8ff');
  pintar(g,function(v){var t=(v.y+q[1])/(q[1]*2),c=fbm(v.x*.028+n*5,.5,n),h=q[1]*Math.pow(c,1.7)*(.45+Math.min(1,Math.abs(v.x)/120)*.9),f=fbm(v.x*.11,t*9,n+2);v.y=t*h*1.5-1;v.z=(1-t)*14+(f-.5)*7;return (t*c>.5+f*.12?nieve:base).clone().multiplyScalar(.65+f*.7)});
  var o=new T.Mesh(g,roca);o.position.z=q[0];S.add(o)});
/* cielo: dispersión, nubes de ruido y sol en HDR */
var GN='float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p*=2.03;a*=.5;}return s;}';
var U={time:{value:0},sol:{value:sol}};
var cielo=new T.Mesh(new T.SphereGeometry(600,32,20),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:U,
  vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform float time;uniform vec3 sol;varying vec3 d;'+GN+'void main(){vec3 r=normalize(d);float y=max(r.y,0.),s=max(dot(r,sol),0.);vec3 c=mix(vec3(.34,.64,.96),vec3(.012,.12,.62),pow(y,.55));c+=vec3(1.,.6,.25)*(pow(s,6.)*.14+pow(s,90.)*.7)+vec3(9.,6.5,3.)*smoothstep(.9992,.9996,s);vec2 p=r.xz/(y+.16)*1.7+vec2(time*.012,0);float k=smoothstep(.48,.78,fb(p)),l=clamp((fb(p)-fb(p+sol.xz*.18))*4.+.6,0.,1.);c=mix(c,mix(vec3(.42,.52,.78),vec3(1.15,1.05,.95),l),k*smoothstep(0.,.14,r.y)*.92);gl_FragColor=vec4(c,1.);}'}));
S.add(cielo);
S.add(new T.HemisphereLight(col('#cfe6ff'),col('#6a5a8a'),.75));
var luz=new T.DirectionalLight(col('#ffe2ae'),2.1);luz.position.set(-30,34,18);luz.castShadow=true;luz.shadow.mapSize.set(movil?1024:2048,movil?1024:2048);
var sh=luz.shadow.camera;sh.left=sh.bottom=-45;sh.right=sh.top=45;sh.far=140;luz.shadow.bias=-.0006;luz.shadow.radius=4;S.add(luz);
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;R.shadowMap.needsUpdate=true;
/* mar: olas, reflejo planar, rugosidad variable y cáusticas junto a las islas */
var rtR=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType}),C2=new T.PerspectiveCamera(),TM=new T.Matrix4();
var mar=new T.Mesh(new T.PlaneGeometry(1400,1400),new T.ShaderMaterial({uniforms:{time:U.time,sol:U.sol,ref:{value:rtR.texture},tm:{value:TM},isl:{value:islas.map(function(q){return new T.Vector3(q[0],q[1],q[2])})}},
  vertexShader:'uniform mat4 tm;varying vec3 w;varying vec4 q;void main(){w=(modelMatrix*vec4(position,1.)).xyz;q=tm*vec4(w,1.);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
  fragmentShader:'uniform float time;uniform vec3 sol,isl[3];uniform sampler2D ref;varying vec3 w;varying vec4 q;'+GN+
  'float ola(vec2 p){return sin(dot(p,vec2(.5,.31))+time*1.2)*.16+sin(dot(p,vec2(-.27,.72))+time*1.7)*.1+fb(p*.55+time*.2)*.55;}void main(){vec2 p=w.xz;float e=.25,a=ola(p),dist=length(cameraPosition-w),f0=1./(1.+dist*.025);vec3 N=normalize(vec3((a-ola(p+vec2(e,0)))/e*f0,1.,(a-ola(p+vec2(0,e)))/e*f0)),V=normalize(cameraPosition-w);float rug=smoothstep(.35,.7,fb(p*.045));float F=.06+.94*pow(1.-max(dot(N,V),0.),4.);vec2 uv=q.xy/q.w+N.xz*(.02+rug*.045);vec3 rf=texture2D(ref,uv).rgb;float cerca=0.,som=0.;for(int i=0;i<3;i++){float d=length(p-isl[i].xy)/isl[i].z;cerca=max(cerca,1.-smoothstep(.6,2.4,d));som=max(som,1.-smoothstep(.2,1.3,d));}vec3 agua=mix(vec3(.005,.09,.26),vec3(.02,.38,.42),cerca);float cau=pow(1.-abs(n(p*1.3+vec2(time*.5,0))-n(p*1.3-vec2(0,time*.4))),9.);agua+=vec3(.25,.55,.45)*cau*cerca;agua*=1.-som*.45;vec3 c=mix(agua,rf,clamp(F+.18-rug*.1,0.,1.));c+=vec3(8.,5.5,2.6)*pow(max(dot(reflect(-V,N),sol),0.),mix(500.,90.,rug))*(1.-som);gl_FragColor=vec4(c,1.);}'}));
mar.rotation.x=-Math.PI/2;S.add(mar);
/* motas de luz */
var pm=[];for(i=0;i<220;i++)pm.push((az()-.5)*60,az()*20+1,(az()-.7)*45);
var pg=new T.BufferGeometry();pg.setAttribute('position',new T.Float32BufferAttribute(pm,3));
var motas=new T.Points(pg,new T.PointsMaterial({color:new T.Color(4,3,1.2),size:.11,transparent:true,opacity:.85,depthWrite:false}));S.add(motas);
/* cascadas: partículas calculadas en la gráfica */
var cp=[],cf=[];islas.forEach(function(q,n){var alto=n===2?5:1.2+n,a=1.57+(n===0?-.5:n===1?.5:0);
  for(var i=0,N=movil?220:650;i<N;i++){var j=(az()-.5)*.9;cp.push(q[0]+Math.cos(a)*q[2]*.93-Math.sin(a)*j,alto+q[2]*.55+.15,q[1]+Math.sin(a)*q[2]*.93+Math.cos(a)*j);cf.push(az(),az()-.5,Math.cos(a),Math.sin(a))}});
var cg=new T.BufferGeometry();cg.setAttribute('position',new T.Float32BufferAttribute(cp,3));cg.setAttribute('f',new T.Float32BufferAttribute(cf,4));
var agua=new T.Points(cg,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{time:U.time,pr:{value:escala}},
  vertexShader:'uniform float time,pr;attribute vec4 f;varying float a;void main(){float t=fract(time*.42+f.x);vec3 p=position;p.xz+=f.zw*t*1.1+vec2(f.y,-f.y)*t*t*1.6;p.y*=1.-t*t;vec4 m=modelViewMatrix*vec4(p,1.);a=.75*(1.-smoothstep(.86,1.,t));gl_PointSize=pr*(110.+t*150.)/-m.z;gl_Position=projectionMatrix*m;}',
  fragmentShader:'varying float a;void main(){float d=1.-length(gl_PointCoord-.5)*2.;if(d<0.)discard;gl_FragColor=vec4(.62,.92,1.15,d*a);}'}));
agua.frustumCulled=false;S.add(agua);
/* posproceso: oclusión en pantalla, niebla, rayos, resplandor, desenfoque y ACES */
var rt=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,minFilter:T.LinearMipmapLinearFilter,generateMipmaps:true});rt.depthTexture=new T.DepthTexture(4,4);
var P={t:{value:rt.texture},z:{value:rt.depthTexture},px:{value:new T.Vector2()},sp:{value:new T.Vector2()},vis:{value:1},blur:{value:0},tinte:{value:new T.Vector3().fromArray(/tecnologia/.test(location.pathname)?[.8,.92,1.22]:/aritmetica/.test(location.pathname)?[1.16,1,.84]:[1,1,1])},time:U.time,near:{value:C.near},far:{value:C.far}};
var pantalla=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:P,depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:'uniform sampler2D t,z;uniform vec2 px,sp;uniform float vis,blur,time,near,far;uniform vec3 tinte;varying vec2 v;'+GN+'float Z(vec2 u){return near*far/(far-texture2D(z,u).x*(far-near));}void main(){vec3 c=vec3(0);for(int i=0;i<8;i++)c+=texture2D(t,mix(v,vec2(.5,.48),blur*float(i)*.022)).rgb;c/=8.;float d=Z(v);if(d<180.){float o=0.;for(int i=0;i<12;i++){float a=float(i)*2.4,r=(4.+float(i)*2.)/(1.+d*.035);float k=d-Z(v+vec2(cos(a),sin(a))*r*px);o+=step(.25,k)*(1.-smoothstep(1.,4.,k));}c*=1.-o/12.*.55;}'+
  'if(d<500.){float nb=fb(v*vec2(5,9)+vec2(time*.04,0));float f=(1.-exp(-max(d-35.,0.)*.0026))*(.7+nb*.6)*(1.-smoothstep(.55,.85,v.y)*.45);c=mix(c,mix(vec3(.38,.62,.95),vec3(1.,.74,.45),exp(-length(v-sp)*2.6)*vis),clamp(f,0.,.82));}'+
  'vec2 u=v,paso=(sp-v)/28.;float g=0.,w=1.;for(int i=0;i<28;i++){u+=paso;g+=max(dot(textureLod(t,u,2.).rgb,vec3(.33))-2.0,0.)*w;w*=.94;}c+=vec3(1.,.78,.45)*min(g*.035,.4)*vis;'+
  'vec3 b=vec3(0);for(int k=2;k<7;k++){float l=float(k);vec2 o=px*exp2(l)*.6;b+=max((textureLod(t,v+o,l).rgb+textureLod(t,v-o,l).rgb+textureLod(t,v+vec2(o.x,-o.y),l).rgb+textureLod(t,v+vec2(-o.x,o.y),l).rgb)*.25-1.25,0.);}c+=b*.12;'+
  'c*=.7*tinte;c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);float lu=dot(c,vec3(.3,.6,.1));c=mix(vec3(lu),c,1.12)*mix(vec3(.96,.99,1.05),vec3(1.04,1.,.95),lu);c*=1.-.32*pow(length(v-.5)*1.25,3.);c=pow(c,vec3(1./2.2))+(h(v*911.+fract(time))-.5)*.018;gl_FragColor=vec4(c,1.);}'}));
var S2=new T.Scene(),C3=new T.Camera();pantalla.frustumCulled=false;S2.add(pantalla);
var W=0,Ht=0;function medir(){var w=innerWidth,h=innerHeight;if(w===W&&h===Ht)return false;W=w;Ht=h;R.setPixelRatio(escala);R.setSize(w,h,false);var a=Math.round(w*escala),b=Math.round(h*escala);rt.setSize(a,b);rtR.setSize(a>>1,b>>1);P.px.value.set(1/a,1/b);C.aspect=w/h;C.updateProjectionMatrix();return true}
var intro=0,esPortada=!/periodo-\d/.test(location.pathname);
function fin(){if(!intro)return;intro=0;H.classList.remove('am-intro');var t=D.querySelector('.am-titulo');if(t)t.remove()}
if(esPortada&&!quieto&&!ls('aula_intro',true)){try{sessionStorage.setItem('aula_intro','1')}catch(e){}
  intro=performance.now();H.classList.add('am-intro');var ti=D.createElement('div');ti.className='am-titulo';ti.innerHTML='<div>Aula Gamificada<small>con el Profe Luis</small></div>';ti.onclick=fin;D.body.appendChild(ti);setTimeout(fin,3000)}
var pulso=-999;D.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.pt-card,.op,.sn-n,.sn-jugar,.bc-b,#ligaTabs>button,#gMenu .btn,#ptJugar,#pLista .pf,.atras,.back'))pulso=performance.now()},true);
var VISTAS={inicio:[0,0,0],gPerfiles:[-9,-.6,-4],gNuevo:[9,0,-4],gAct:[0,4,-8],pin:[0,-2.6,-10],mundos:[0,1.5,2],periodo:[7,3,-6]},vista='inicio',meta=new T.Vector3(),desvio=new T.Vector3(),antes=0;
function visible(id){var e=D.getElementById(id);return !!e&&e.getClientRects().length>0}
if(esPortada)setInterval(function(){if(D.hidden)return;var g=D.getElementById('gate'),p=D.getElementById('pinw'),v='inicio';
  if(p&&p.classList.contains('on'))v='pin';else if(g&&g.classList.contains('on'))v=['gPerfiles','gNuevo','gAct'].filter(visible)[0]||'inicio';else v=visible('ptMundos')?'mundos':'periodo';
  if(v!==vista){vista=v;meta.fromArray(VISTAS[v]).multiplyScalar(movil?.5:1);pulso=performance.now()}},250);
var cam=new T.Vector3(0,7,24),mira=new T.Vector3(),previo=0,suma=0,muestras=0,cuadros=0,nivel=0,listo=false;
function dibujar(now){
  var e=intro?Math.min(1,(now-intro)/2700):1,k=1-Math.pow(1-e,3),t=now/1000;U.time.value=red?20:t;
  desvio.lerp(meta,1-Math.exp(-Math.min(200,now-antes)/380));antes=now;C.position.set(cam.x+desvio.x+mx*1.6,cam.y+desvio.y+(1-k)*14-my*.8,cam.z+desvio.z+(1-k)*42+(movil?6:0));mira.set(desvio.x*.45,7.2,-12);C.lookAt(mira);C.updateMatrixWorld();
  var pu=Math.max(0,1-(now-pulso)/450);P.blur.value=Math.min(1,(1-e)*1.2+pu*.7);
  motas.position.y=Math.sin(t*.5)*.6;motas.rotation.y=Math.sin(t*.07)*.05;
  var s=sol.clone().multiplyScalar(500).add(C.position).project(C);P.sp.value.set(s.x*.5+.5,s.y*.5+.5);P.vis.value=s.z<1?1:0;
  if(!listo||nivel<1||cuadros%3===0){
    C2.fov=C.fov;C2.aspect=C.aspect;C2.near=C.near;C2.far=C.far;C2.updateProjectionMatrix();C2.position.set(C.position.x,-C.position.y,C.position.z);C2.lookAt(mira.x,-mira.y,mira.z);C2.updateMatrixWorld();
    TM.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(C2.projectionMatrix).multiply(C2.matrixWorldInverse);
    mar.visible=false;R.clippingPlanes=[new T.Plane(new T.Vector3(0,1,0),0)];R.setRenderTarget(rtR);R.render(S,C2);R.clippingPlanes=[];mar.visible=true}
  R.setRenderTarget(rt);R.render(S,C);R.setRenderTarget(null);R.render(S2,C3);listo=true}
function bucle(now){
  if(nivel<2&&!(red&&listo))requestAnimationFrame(bucle);
  if(D.hidden||now-previo<(esPortada?31:64))return;
  var salto=now-previo;previo=now;var cambio=medir();
  if(!cambio&&listo&&ls('aula_efectos')==='0')return;
  dibujar(now);cuadros++;
  /* calidad adaptable: si el equipo no da, baja resolución y, al final, deja la imagen fija */
  if(!intro&&cuadros>3){suma+=Math.min(salto,1000);if(++muestras===12){var m=suma/12;suma=muestras=0;if(m>(esPortada?60:100)&&nivel===0){nivel=1;escala*=.65;W=0}else if(m>(esPortada?130:200)&&nivel===1){nivel=2}}}}
addEventListener('resize',function(){if(quieto||nivel>1){medir()&&dibujar(performance.now())}});
cv.addEventListener('webglcontextlost',function(){H.classList.remove('am3d');cv.remove();nivel=2;fin()});
requestAnimationFrame(bucle);
}
})();
