/* Lee el avance y la nota que guardan las clases del motor nuevo (clave aula_progreso_v2).
   Así el mapa, el selector y la barra muestran las notas de Tecnología igual que las de Aritmética. */
(function(){
var m=location.pathname.match(/periodo-(\d)\/(aritmetica|tecnologia)-(\d)\//);
/* Clases pausadas por el docente (consulta pública al servidor; se guarda 60 s) */
var cfg=null;
try{var c0=JSON.parse(sessionStorage.getItem('aula_cfg')||'null');if(c0&&Date.now()-c0.t<60000)cfg=c0.d}catch(e){}
(function(){
  if(cfg)return;
  var api=null;try{var ss=JSON.parse(localStorage.getItem('aula_sesion_v1')||'null');api=ss&&ss.api}catch(e){}
  api=api||(window.AULA_CONFIG||{}).API_URL;if(!api)return;
  fetch(api,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({accion:'config'})}).then(function(r){return r.json()}).then(function(j){
    if(j&&j.ok){cfg=j;try{sessionStorage.setItem('aula_cfg',JSON.stringify({t:Date.now(),d:j}))}catch(e){}window.dispatchEvent(new Event('aula-config'))}}).catch(function(){});
})();
window.AulaProgresoV2={
  bloqueada:function(n){var id=this.claseId(n);return !!(cfg&&id&&(cfg.bloqueadas||[]).indexOf(id)>=0)},
  /* Avance y nota de una semana, sirva el índice que sirva (grande: obtenerDataSemana(pk); sencillo: obtenerDataSemana(null,n)) */
  semana:function(n){
    try{
      if(typeof CONFIG_CURSO!=='undefined'&&CONFIG_CURSO.prefijo)return obtenerDataSemana(CONFIG_CURSO.prefijo+'_s'+n);
      return obtenerDataSemana(null,n);
    }catch(e){return null}
  },
  claseId:function(n){return m?('semana'+n+'_'+(m[2]==='aritmetica'?'mat':'tec')+m[3]+'_p'+m[1]):null},
  leer:function(n,grupo,usuario){
    try{
      var id=this.claseId(n);if(!id||!usuario)return null;
      var mapa=JSON.parse(localStorage.getItem('aula_progreso_v2')||'{}'),e=mapa[id+'|'+grupo+'|'+usuario];
      if(!e){for(var k in mapa){if(k.indexOf(id+'|')===0&&k.slice(-usuario.length-1)==='|'+usuario){e=mapa[k];break}}}   /* mismo estudiante aunque el grupo se escriba distinto */
      if(!e)return null;
      var nota=parseFloat(e.nota)||0,pct=Math.max(0,Math.min(100,parseInt(e.porcentajeAvance,10)||0));
      return{nota:nota>0?nota:null,porcentajeAvance:e.completada?100:pct,completada:!!e.completada,_formato:'V2',_sincronizado:true};
    }catch(x){return null}
  }
};
})();
