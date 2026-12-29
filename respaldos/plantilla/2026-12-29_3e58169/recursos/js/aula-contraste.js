/* Corrige letras que casi no se distinguen de su fondo. */
(function(){
function contraste(){const P=c=>{const m=c.match(/rgba?\(([^)]+)\)/);if(!m)return null;const a=m[1].split(/[, /]+/).map(Number);return a.length>3&&a[3]<.5?null:a.slice(0,3)};
const L=c=>{const [r,g,b]=c.map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b};
for(const e of document.querySelectorAll('#slide-content *,#v51 *,#modal-box *,.cq-papel *,#sidebar *')){
 const t=[...e.childNodes].filter(n=>n.nodeType==3).map(n=>n.textContent).join('').trim();if(t.length<4||!e.getClientRects().length)continue;
 const s=getComputedStyle(e),f=P(s.color);if(!f||s.visibility=='hidden')continue;let bg=null,n=e,img=0;
 while(n&&!bg){const c=getComputedStyle(n);if(c.backgroundImage.includes('url(')){img=1;break}bg=c.backgroundImage.includes('gradient')?P(c.backgroundImage):P(c.backgroundColor);n=n.parentElement}
 if(img)continue;bg=bg||[255,255,255];const r=(Math.max(L(f),L(bg))+.05)/(Math.min(L(f),L(bg))+.05);
 if(r<3)e.style.setProperty('color',L(bg)>.35?'#1e2a5a':'#ffffff','important')}}
let t=0;const pedir=()=>{clearTimeout(t);t=setTimeout(contraste,200)};
new MutationObserver(pedir).observe(document.body,{childList:true,subtree:true});
document.addEventListener('toggle',pedir,true);document.addEventListener('click',pedir,true);pedir();
})();
