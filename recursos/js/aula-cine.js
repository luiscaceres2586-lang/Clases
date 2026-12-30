/* Capa visual "cine" (piloto: semana 1 · Aritmética 4° P1). Solo apariencia: no toca preguntas ni nota.
   Fondo WebGL 2,5D: ruido fBm, mapa de normales, rugosidad, oclusión, sombra direccional suave,
   reflejo en el lago, niebla, resplandor emisivo y tonos ACES. */
(function(){
var FS=`precision mediump float;uniform vec2 R;uniform float T;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*4375.85);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p*=2.03;a*=.5;}return s;}
const float H=.70;
float ridge(float x,float k){return H+.015+(3.-k)*.035+(fbm(vec2(x*(2.2+k)+k*7.,k))-.35)*(.10+(3.-k)*.05);}
vec3 scene(vec2 u,float asp){
 vec2 m=vec2(asp*.80,.88);vec2 p=vec2(u.x*asp,u.y);float d=length(p-m);
 vec3 c=mix(vec3(.30,.16,.42),vec3(.015,.025,.10),smoothstep(H,1.,u.y));
 c+=vec3(1.,.85,.55)*(3.2*smoothstep(.036,.030,d)+.10/(1.+d*d*90.));
 c+=step(.997,h(floor(p*260.)))*(.5+.5*sin(T*2.+p.x*90.))*vec3(.8);
 float ray=pow(n(vec2(atan(p.y-m.y,p.x-m.x)*9.,T*.15)),3.);c+=vec3(.5,.35,.6)*ray*exp(-d*3.5)*.5;
 for(int i=1;i<=3;i++){float k=float(i),x=p.x+k*3.,y=ridge(x,k);
  if(u.y<y){
   vec2 q=vec2(x*14.,u.y*22.);float e=.12,b=fbm(q);
   vec3 N=normalize(vec3((b-fbm(q+vec2(e,0)))*5.,(b-fbm(q+vec2(0,e)))*5.,1.));
   float dif=max(dot(N,normalize(vec3(.6,.55,.55))),0.);
   float sh=1.;for(int j=1;j<=4;j++){float s=float(j)*.025;sh=min(sh,clamp(1.-(ridge(x+s,k)-(u.y+s*.8))*18.,0.,1.));}
   float ao=mix(.45,1.,smoothstep(H-.02,y,u.y));
   vec3 base=mix(vec3(.07,.06,.20),vec3(.025,.04,.10),(k-1.)*.5);
   c=base*(.55+1.5*dif*sh)*ao+vec3(1.,.7,.45)*smoothstep(.006,0.,y-u.y)*.25*sh;}
  float fog=fbm(vec2(p.x*3.+T*.04*k,u.y*14.))*exp(-abs(u.y-H-.03*(3.-k))*24.);
  c=mix(c,vec3(.34,.24,.48),fog*.55);}
 for(int i=0;i<6;i++){float f=float(i);vec2 l=vec2(asp*(.08+.17*f+.05*h(vec2(f,2.))),H+.008+.02*h(vec2(f,5.)));
  float g=length(p-l);c+=vec3(1.,.55,.15)*(2.5*smoothstep(.006,.002,g)+.0012/(g*g+.001)*.06);}
 return c;}
void main(){
 vec2 v=gl_FragCoord.xy/R,u=vec2(v.x,mix(.48,.97,v.y));float asp=R.x/R.y*.49;vec3 c;
 if(u.y>=H)c=scene(u,asp);else{
  float z=H-u.y,rough=smoothstep(.35,.7,fbm(vec2(u.x*5.,z*30.)));
  vec2 w=vec2(n(vec2(u.x*30.,z*160.-T*1.2))-.5,n(vec2(u.x*18.+4.,z*90.+T))-.5)*(.012+z*.05);
  vec2 r=vec2(u.x+w.x,H+z*1.15+w.y);
  vec3 a=scene(r,asp);
  if(rough>.05){a=mix(a,(scene(r+vec2(.008,.012),asp)+scene(r-vec2(.008,.012),asp))*.5,rough);}
  float fr=.35+.65*pow(1.-clamp(z*2.2,0.,1.),3.);
  c=mix(vec3(.012,.02,.07),a,fr*(1.-rough*.35));}
 c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);
 c=pow(c,vec3(.85))*(1.-.35*dot(v-.5,v-.5))+(h(v*R+T)-.5)*.02;
 gl_FragColor=vec4(c,1.);}`;

var css=`
html body #stage-inner canvas#cine[hidden]{display:none!important}
html body #stage-inner canvas#cine{display:block!important;width:100%!important;height:128px!important;min-height:128px!important;flex:0 0 128px!important;order:-1;grid-column:1/-1;margin:0 0 10px!important;border-radius:18px;background:linear-gradient(#10163f,#3a2a63);box-shadow:inset 0 0 0 1px rgba(255,255,255,.25),6px 12px 22px rgba(10,14,50,.35)}
html body #slide-content .slide-title{background:linear-gradient(180deg,#fff,#eef2ff);border-radius:18px;padding:10px 12px;box-shadow:inset 0 1px 0 #fff,inset 0 -6px 12px rgba(40,50,120,.10),6px 12px 24px rgba(10,14,50,.35)}
/* barniz transparente + sombra direccional suave + oclusión en las uniones */
html body #slide-content .mc,html body #slide-content .guia-escena{box-shadow:inset 0 1px 0 rgba(255,255,255,.95),inset 0 -8px 14px rgba(30,40,100,.09),2px 2px 3px rgba(10,14,50,.20),8px 14px 26px rgba(10,14,50,.18)}
html body #slide-content button:not(:disabled){background-blend-mode:soft-light;box-shadow:inset 0 2px 0 rgba(255,255,255,.45),inset 0 -5px 9px rgba(0,0,0,.14),4px 8px 16px rgba(10,14,50,.24)}
html body #slide-content img{filter:drop-shadow(3px 6px 5px rgba(10,14,50,.32))}
/* resplandor emisivo */
html body .am-nota,html body #slide-content .mbtn{filter:drop-shadow(0 0 7px rgba(255,190,60,.55))}
/* desenfoque de movimiento al cambiar de diapositiva */
@keyframes cineMB{from{opacity:.2;filter:blur(7px);transform:translateX(36px) scaleX(1.05)}to{opacity:1;filter:none;transform:none}}
#slide-content.cine-mb{animation:cineMB .32s cubic-bezier(.2,.8,.2,1)}
@media (prefers-reduced-motion:reduce){#slide-content.cine-mb{animation:none}}`;

function iniciar(){
 var st1=document.createElement('style');st1.textContent=css;document.head.appendChild(st1);
 var sc=document.getElementById('slide-content'),ult='',cv=document.createElement('canvas');cv.id='cine';cv.setAttribute('aria-hidden','true');
 if(sc)new MutationObserver(function(){var t=sc.querySelector('.slide-title'),x=t?t.textContent:'';if(x===ult)return;ult=x;sc.classList.remove('cine-mb');void sc.offsetWidth;sc.classList.add('cine-mb');setTimeout(function(){sc.classList.remove('cine-mb')},340)}).observe(sc,{childList:true});
 if(!sc)return;
 var gl=cv.getContext('webgl',{antialias:false,powerPreference:'low-power'});if(!gl)return;
 function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.warn(gl.getShaderInfoLog(o));return o}
 var pr=gl.createProgram();gl.attachShader(pr,sh(35633,'attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}'));gl.attachShader(pr,sh(35632,FS));gl.linkProgram(pr);
 if(!gl.getProgramParameter(pr,35714))return;gl.useProgram(pr);
 gl.bindBuffer(34962,gl.createBuffer());gl.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,5126,false,0,0);
 var uR=gl.getUniformLocation(pr,'R'),uT=gl.getUniformLocation(pr,'T');
 function colocar(){try{cv.hidden=!!SL[st.slide].qKey}catch(e){}var st2=document.getElementById('stage-inner')||sc.parentNode;var x=[].filter.call(st2.children,function(e){return e.offsetHeight>200&&getComputedStyle(e).position!=='fixed'})[0];if(x&&cv.parentNode!==x)x.insertBefore(cv,x.firstChild)}
 colocar();
 var quieto=matchMedia('(prefers-reduced-motion: reduce)').matches,lento=0,ancho=420,t0=performance.now();
 function dibujar(){
  if(!cv.clientWidth)return;var w=Math.min(ancho,cv.clientWidth),he=Math.round(w*cv.clientHeight/cv.clientWidth);if(cv.width!==w||cv.height!==he){cv.width=w;cv.height=he;gl.viewport(0,0,w,he)}
  var a=performance.now();gl.uniform2f(uR,w,he);gl.uniform1f(uT,(a-t0)/1000%600);gl.drawArrays(4,0,3);gl.finish();
  if(performance.now()-a>45){if(++lento>4&&ancho>240){ancho=240;lento=0}else if(lento>8)quieto=true}
 }
 (function bucle(){colocar();if(!document.hidden&&(!quieto||!cv.dataset.ok)){dibujar();if(cv.width>1)cv.dataset.ok=1}setTimeout(function(){requestAnimationFrame(quieto?function(){colocar();setTimeout(bucle,600)}:bucle)},100)})();
 addEventListener('resize',dibujar);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',iniciar);else iniciar();
})();
