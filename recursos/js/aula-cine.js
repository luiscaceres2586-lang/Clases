/* Semana 1 · Aritmética 4° P1: lectura compacta, sin paneles ni animaciones decorativas. */
(function(){
var s=document.createElement('style');
s.textContent=`
html body #stage-inner .slide-title{margin:0 0 6px!important;padding-top:2px!important;padding-bottom:4px!important;line-height:1.15!important}
html body #stage-inner .slide-sub{margin:2px 0 6px!important}
html body #stage-inner :is(p,li,.mc,.guia-escena){line-height:1.35!important;letter-spacing:normal!important}
html body #stage-inner p{margin-top:4px!important;margin-bottom:4px!important}
html body #stage-inner :is(.mc,.guia-escena){margin-top:4px!important;margin-bottom:6px!important}
html body #slide-content{padding-top:6px!important;gap:6px!important}
html body #stage-inner{padding-top:6px!important;padding-bottom:6px!important}
html body #v51{padding-top:0!important;padding-bottom:70px!important}
html body #v51 h2{margin:0 0 4px!important;padding:2px 0 6px!important;line-height:1.15!important}
html body #v51 .v-g{margin-bottom:6px!important;gap:8px!important}
html body #v51 .v-g p{padding:8px 10px!important;margin:0!important}
html body #v51 .v-r{margin:2px 0!important;padding:4px 8px!important}
html body #v51 .v-c{margin-top:6px!important;padding-top:4px!important;padding-bottom:4px!important}
html body #v51 .v-an button span{padding:2px!important}
html body #v51 .v-an{gap:5px!important}`;
document.head.appendChild(s);
})();
