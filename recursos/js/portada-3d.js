/* Portada 3D real (Three.js). Usa las tarjetas y el botón originales para entrar. */
(function(){
var D=document,T=window.THREE,box=D.getElementById('ptMundos'),jugar=D.getElementById('ptJugar');
if(!T||!box||!jugar)return;
var ef;try{ef=localStorage.getItem('aula_efectos')}catch(e){}if(ef!=='1'&&matchMedia('(pointer:fine)').matches)return;
var R;try{R=new T.WebGLRenderer({antialias:true,alpha:true})}catch(e){return}
var st=D.createElement('style');st.textContent=
'#p3{position:relative;width:100vw;left:calc(50% - 50vw);height:clamp(360px,calc(100vh - 290px),620px);margin-top:-24px;z-index:2;touch-action:pan-y}#p3 canvas{display:block}'+
'#p3.full{position:fixed;inset:0;height:100%;z-index:100000;background:linear-gradient(#0d3f9e,#63bdfb 65%,#dff5ff)}'+
'.p3l{position:absolute;left:0;top:0;border:3px solid #fff;border-radius:16px;padding:5px 12px;font:800 clamp(12px,1.5vw,18px)/1.15 system-ui,sans-serif;color:#fff;cursor:pointer;white-space:nowrap;box-shadow:0 6px 0 #0004}'+
'.p3b{position:absolute;right:14px;bottom:14px;border:0;border-radius:99px;padding:10px 18px;font-weight:800;background:#fff;color:#17338f;cursor:pointer}'+
'#p3go{left:50%;right:auto;transform:translateX(-50%);background:#ffc21c;color:#5a2a00;font-size:22px;box-shadow:0 6px 0 #b96a00}'+
'#p3t{position:absolute;top:7%;width:100%;text-align:center;font:900 clamp(32px,7vw,80px)/1 "Arial Black",sans-serif;color:#fffbe0;text-shadow:0 6px 0 #17338f;pointer-events:none}'+
'#ptMundos.p3off,.pt-jugar.p3off,.pt-pista.p3off{display:none!important}';
D.head.appendChild(st);
var wrap=D.createElement('div');wrap.id='p3';box.parentNode.insertBefore(wrap,box);
[box,jugar,D.querySelector('.pt-pista')].forEach(function(e){if(e)e.classList.add('p3off')});
R.setPixelRatio(Math.min(devicePixelRatio,1.6));wrap.appendChild(R.domElement);
var S=new T.Scene(),C=new T.PerspectiveCamera(42,1,.1,200);
S.add(new T.HemisphereLight(0xffffff,0x5a6fb0,.85));var sol=new T.DirectionalLight(0xfff0cc,.75);sol.position.set(5,9,7);S.add(sol);
function M(c,glow){return new T.MeshStandardMaterial({color:c,flatShading:true,roughness:.8,emissive:glow?c:0,emissiveIntensity:glow||0})}
function add(p,geo,c,x,y,z,glow){var m=new T.Mesh(geo,M(c,glow));m.position.set(x||0,y||0,z||0);p.add(m);return m}
var B=function(a,b,c){return new T.BoxGeometry(a,b,c)},Cy=function(a,b,h,n){return new T.CylinderGeometry(a,b,h,n||9)},Co=function(r,h,n){return new T.ConeGeometry(r,h,n||8)},Sp=function(r,n){return new T.IcosahedronGeometry(r,n==null?1:n)};
function tree(g,x,z,s){add(g,Cy(.07*s,.1*s,.4*s),0x8a5a2b,x,.35*s,z);add(g,Co(.34*s,.6*s),0x2fa84f,x,.75*s,z);add(g,Co(.26*s,.5*s),0x49c862,x,1.05*s,z)}
function island(i){
  var g=new T.Group(),a=i<2,drops=[],spin=[];
  add(g,Cy(1.35,1.15,.3,11),a?0x5ecb4a:0xbfd3ea,0,0,0);
  var roca=add(g,Co(1.18,1.7,9),a?0x9a6b43:0x54628c,0,-1,0);roca.rotation.x=Math.PI;
  for(var k=0;k<7;k++){var q=k*.9;add(g,Sp(.22+k%3*.07,0),a?0x7d5637:0x445077,Math.cos(q)*.85,-.45-k%3*.3,Math.sin(q)*.85)}
  if(a){
    tree(g,-.8,-.3,1.1);tree(g,-.35,-.8,.85);tree(g,.85,-.5,1);
    add(g,B(.55,.04,.5),0x35b6ff,.55,.17,.75,.3);add(g,B(.4,1.5,.05),0x6fd3ff,.55,-.55,1.18,.35);
    for(k=0;k<22;k++)drops.push(add(g,Sp(.05,0),0xffffff,.4+Math.random()*.3,0,1.23,.6));
    var l=add(g,B(.5,.08,.62),0xfff6dc,-.27,.34,.25);l.rotation.z=.22;var r=add(g,B(.5,.08,.62),0xfff6dc,.22,.34,.25);r.rotation.z=-.22;
    var s=new T.Group();s.position.set(0,1.55,0);var col=i?0xff4f9a:0xff8a1f;
    add(s,B(.7,.2,.2),col,-.45,0,0,.25);add(s,B(.2,.7,.2),col,-.45,0,0,.25);
    add(s,B(.7,.2,.2),0x8a4dff,.45,0,0,.25).rotation.z=.78;add(s,B(.7,.2,.2),0x8a4dff,.45,0,0,.25).rotation.z=-.78;g.add(s);spin.push([s,'y',1])
  }else if(i===2){
    add(g,Cy(.85,.95,.2,16),0x2b4fb8,0,.25,0);
    add(g,new T.TorusGeometry(.82,.14,8,28),0xdfe9ff,0,1.2,0);
    var v=add(g,new T.CircleGeometry(.72,28),0x18c8ff,0,1.2,0,.8);v.material.side=2;
    [0,1,2].forEach(function(j){var t=add(g,new T.TorusGeometry(.58-j*.17,.035,6,24,4.6),0xffffff,0,1.2,.05+j*.02,.9);spin.push([t,'z',2+j])});
    add(g,B(.22,1,.3),0x2b4fb8,-1,.6,0);add(g,B(.22,1,.3),0x2b4fb8,1,.6,0)
  }else{
    add(g,Cy(.7,.8,.75,14),0xe8eefc,0,.52,0);add(g,new T.SphereGeometry(.7,16,8,0,6.3,0,1.58),0x8a4dff,0,.9,0,.25);
    add(g,B(.3,.45,.08),0x7ff3ff,0,.38,.77,.9);add(g,Cy(.03,.03,.7),0xffffff,0,1.85,0);
    var d=add(g,new T.SphereGeometry(.42,14,6,0,6.3,0,.9),0xffffff,0,2.45,0);d.rotation.x=2.4;d.material.side=2;
    var o=new T.Group();o.position.y=1.1;add(o,B(.22,.22,.22),0xffd23f,1.4,0,0,.4);add(o,B(.5,.03,.2),0x2b7bff,1.4,0,0,.4);g.add(o);spin.push([o,'y',1.4])
  }
  var aro=add(g,new T.TorusGeometry(1.65,.06,6,40),0xffe45c,0,-.15,0,1);aro.rotation.x=Math.PI/2;aro.visible=false;
  g.userData={drops:drops,spin:spin,aro:aro,i:i};S.add(g);return g}
var G=[0,1,2,3].map(island);
var nubes=[];for(var n=0;n<14;n++){var c=new T.Group();[[0,0,1],[.9,-.1,.7],[-.9,-.15,.65]].forEach(function(p){add(c,Sp(p[2],1),0xffffff,p[0],p[1],0,.45)});c.position.set(-16+Math.random()*32,-5+Math.random()*11,-7-Math.random()*9);c.scale.y=.65;S.add(c);nubes.push(c)}
var boli=new T.Sprite(new T.SpriteMaterial({map:new T.TextureLoader().load('recursos/imagenes/portada-viva/b_saluda.webp')}));boli.scale.set(1.3,1.3,1);S.add(boli);
var cards=box.querySelectorAll('.pt-card'),nombres=['Aritmética 4°','Aritmética 5°','Tecnología 4°','Tecnología 5°'],col=['#e8740c','#e0307a','#1668d8','#7b2fd0'];
var labs=nombres.map(function(t,i){var b=D.createElement('button');b.type='button';b.className='p3l';b.textContent=t;b.style.background=col[i];b.onclick=function(){elegir(i)};wrap.appendChild(b);return b});
function boton(t,id){var b=D.createElement('button');b.type='button';b.className='p3b';b.id=id;b.textContent=t;b.hidden=true;wrap.appendChild(b);return b}
var go=boton('▶ ¡Entrar!','p3go'),ver=boton('Ver las 4 islas','p3ver'),skip=boton('Saltar ⏭','p3skip'),tit=D.createElement('div');tit.id='p3t';tit.textContent='AULA GAMIFICADA';tit.hidden=true;wrap.appendChild(tit);
var sel=-1,W=1,H=1,movil=false,mx=0,t0=0,intro=false,look=new T.Vector3();
function elegir(i){if(intro)return;if(sel===i)return entrar();sel=i;cards[i].click();go.hidden=ver.hidden=false}
function entrar(){jugar.click()}
go.onclick=entrar;ver.onclick=function(){sel=-1;go.hidden=ver.hidden=true};
function fin(){if(!intro)return;intro=false;wrap.classList.remove('full');tit.hidden=skip.hidden=true;medir()}
skip.onclick=fin;
function medir(){W=wrap.clientWidth;H=wrap.clientHeight;if(!W||!H)return;movil=W<700;R.setSize(W,H);C.aspect=W/H;C.updateProjectionMatrix()}
addEventListener('resize',medir);if(window.ResizeObserver)new ResizeObserver(medir).observe(wrap);
try{if(!sessionStorage.getItem('p3intro2')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){sessionStorage.setItem('p3intro2','1');intro=true;wrap.classList.add('full');tit.hidden=skip.hidden=false}}catch(e){}
var ray=new T.Raycaster(),down=null;
R.domElement.addEventListener('pointerdown',function(e){down=[e.clientX,e.clientY]});
R.domElement.addEventListener('pointerup',function(e){if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>10)return;var r=R.domElement.getBoundingClientRect();ray.setFromCamera({x:(e.clientX-r.left)/W*2-1,y:1-(e.clientY-r.top)/H*2},C);var h=ray.intersectObjects(G,true)[0];if(h){var o=h.object;while(o.userData.i==null)o=o.parent;elegir(o.userData.i)}});
addEventListener('pointermove',function(e){mx=e.clientX/innerWidth-.5},{passive:true});
medir();var v=new T.Vector3();
function cuadro(ms){
  requestAnimationFrame(cuadro);if(!wrap.offsetParent&&!intro)return;if(!t0)t0=ms;var t=(ms-t0)/1000;
  if(intro&&t>4)fin();
  G.forEach(function(g,i){
    var x=movil?(i%2?1.75:-1.75):(i-1.5)*3.55,y=movil?(i<2?1.9:-2.1):(i%2?.25:-.1),sube=intro?Math.pow(1-Math.min(1,Math.max(0,(t-.9-i*.3)/1)),3)*-9:0,u=g.userData;
    g.position.set(x,y+Math.sin(t*1.5+i*1.7)*.14+sube,sel===i?.8:0);
    var s=sel===i?1.18:(movil?.92:1);g.scale.setScalar(s);
    g.rotation.y+=((mx*1.5+Math.sin(t*.5+i)*.3+(sel===i?Math.sin(t)*.5:0))-g.rotation.y)*.08;
    u.aro.visible=sel===i;u.aro.scale.setScalar(1+Math.sin(t*4)*.05);
    u.drops.forEach(function(d,k){d.position.y=.15-((t*.9+k/22)%1)*1.9});
    u.spin.forEach(function(p){p[0].rotation[p[1]]=t*p[2]});
    v.set(x,y+sube-2.2*s,0).project(C);var L=labs[i];L.style.transform='translate('+((v.x+1)/2*W)+'px,'+((1-v.y)/2*H)+'px) translate(-50%,-50%)';L.style.visibility=intro||v.z>1?'hidden':'visible';
  });
  var dist=movil?Math.max(14,7.6/(Math.tan(.366)*C.aspect)):Math.max(10,7.3/(Math.tan(.366)*C.aspect)),px=0,py=.4,pz=dist,lx=0,ly=-.1;
  if(sel>-1){var q=G[sel].position;px=q.x;py=q.y+1.1;pz=9.4;lx=q.x;ly=q.y-.3}
  if(intro){var k=1-Math.pow(1-Math.min(1,t/3.4),3);py=14*(1-k)+py*k;pz=dist*(2.2-1.2*k)}
  v.set(px,py,pz);if(t<.1)C.position.copy(v);else C.position.lerp(v,.07);look.lerp(v.set(lx,ly,0),.1);C.lookAt(look);
  boli.visible=sel>-1;if(sel>-1){var p=G[sel].position;boli.position.set(p.x+1.5,p.y+1.6+Math.sin(t*6)*.08,p.z+.6)}
  nubes.forEach(function(c,i){c.position.x+=.004+i%3*.002;if(c.position.x>18)c.position.x=-18});
  R.render(S,C)}
requestAnimationFrame(cuadro);
})();
