const fs=require('fs'),vm=require('vm');
function get(h,name){const i=h.search(new RegExp('const '+name+'\\s*=\\s*[\\[{]'));const rest=h.slice(i);
 let k=0;const re=/[\]}];/g;let m;while((m=re.exec(rest))){try{return vm.runInNewContext(rest.slice(0,m.index+1).replace('const '+name,'X')+';X',ctx)}catch(e){}}}
let ctx;
module.exports=f=>{const h=fs.readFileSync(f,'utf8');
 const P=new Proxy({},{get:()=>''});ctx=vm.createContext({IMG:P,studentName:'',studentAvatar:'',st:{}});
 const o={};for(const n of ['SL','SLOT_PREGUNTAS','DRAG_FRACCIONES','FILL_EJS','MATCH_PARES','WS_PALABRAS','EXP_ITEMS','GLOSARIO','CLASE_META','CUADERNO2_EJS'])o[n]=get(h,n);
 const strip=t=>String(t).replace(/<(svg|style|script)[\s\S]*?<\/\1>/g,' ').replace(/<\/(p|div|li|h\d|tr)>|<br\s*\/?>/g,'\n').replace(/<[^>]+>/g,' ').replace(/[ \t]+/g,' ').replace(/\n\s*/g,' | ').trim();
 for(const s of o.SL){let b=s.body;try{if(typeof b==='function')b=b()}catch(e){b='ERR '+e.message}s.txt=b?strip(b):''}
 return o}
