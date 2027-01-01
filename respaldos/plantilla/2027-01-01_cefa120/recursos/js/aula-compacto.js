/* FORMA: diapositivas condensadas (menos espacio entre título, cuadros e imágenes). */
(function () {
  var c = 'html body #slide-content';
  document.head.insertAdjacentHTML('beforeend', '<style id="aula-compacto">' +
    c + '{line-height:1.5}' +
    c + ' .slide-title{margin:0 0 6px!important;padding:5px 12px!important;line-height:1.2;font-size:clamp(1.2rem,2.4vw,1.6rem)!important}' +
    c + ' .slide-title::after{height:16px!important;margin-top:0!important}' +
    c + ' .slide-sub{margin:4px 0!important}' +
    c + ' p{margin-block:4px}' +
    c + ' :is(.mc,.quiz-ctx,details,.final-box){margin-block:6px!important;padding-block:8px!important}' +
    c + ' div:has(>.semaforo-btn){margin:8px 0!important}' +
    c + ' .semaforo-btn{padding-block:8px!important}' +
    c + ' div:has(>.semaforo-btn)~p{margin-block:2px}' +
    c + ' div:has(+.slide-sub)>img{max-height:24vh;width:auto!important}' +
    c + ' .aviso-mejor-nota{margin-block:6px}' +
    c + ' .guia-escena{margin:4px 0!important;border-width:14px 18px!important;padding:2px 4px!important}' +
    c + ' .guia-escena img{max-height:56px}' +
    c + ' .banner-sin-guardar{margin:0 0 4px!important;border-width:16px 18px 12px!important;padding:2px 10px!important;font-size:.78rem;line-height:1.3}' +
    c + ' div[style*="#fff8dc,#ffecb3"]{margin-bottom:6px!important;padding:6px 12px!important}' +
    c + ' div[style*="#fff8dc,#ffecb3"] p{margin:0}' +
    c + ' .guia-escena+div{margin-bottom:4px!important}' +
    '</style>');
})();
