/* Ventanas con heroína, nombre sin caja y buzón fuera del paso: Semana 1 Aritmética 4° P1. */
(function(){
document.head.insertAdjacentHTML('beforeend',`<style>
html body :is(.conf-box,#modal-box:has(>div>h2+p+button.mbtn)){background:linear-gradient(#232b6e,#3b2a7a)!important;border:4px solid #ffcf5c!important;border-radius:28px!important;box-shadow:0 0 0 4px #7c3aed,0 24px 60px #000a!important;color:#fff!important;max-height:calc(100vh - 64px);margin-top:48px!important;overflow:auto;padding:10px 20px!important}
html body :is(.conf-box,#modal-box:has(>div>h2+p+button.mbtn))::before{content:'';display:block;width:78px;height:78px;margin:0 auto;background:url(../../recursos/imagenes/jefe/sakura_idle.webp) 0 0/600% 100% no-repeat;animation:v5h .9s steps(6,jump-none) infinite}
@keyframes v5h{to{background-position-x:100%}}
html body .conf-box>div:first-child:not([class]){display:none}
html body :is(.conf-box,#modal-box:has(>div>h2+p+button.mbtn)) :is(h2,h3,.ttag){font-family:'Fredoka One',Nunito,sans-serif;color:#ffcf5c!important;background:none!important;border:0!important}
html body :is(.conf-box>p,#modal-box:has(>div>h2+p+button.mbtn)>div>p){position:relative;background:#fff!important;color:#1e2a5a!important;border-radius:18px;padding:12px 16px;margin:12px 0 8px!important;font-weight:800}
html body :is(.conf-box>p,#modal-box:has(>div>h2+p+button.mbtn)>div>p) *{color:#1e2a5a!important}
html body :is(.conf-box>p,#modal-box:has(>div>h2+p+button.mbtn)>div>p)::before{content:'';position:absolute;top:-11px;left:calc(50% - 11px);border:11px solid transparent;border-top:0;border-bottom-color:#fff}
html body :is(.conf-box,#modal-box:has(>div>h2+p+button.mbtn)) button{font-family:'Fredoka One',Nunito,sans-serif!important;font-size:1.05rem!important;background:linear-gradient(#ffe27a,#ffb627)!important;color:#3b2500!important;border:2px solid #fff3c4!important;border-radius:40px!important;box-shadow:0 5px 0 #a96a00!important;padding:12px 20px!important;margin-bottom:10px!important;opacity:1!important;width:100%;cursor:pointer}
html body :is(.conf-box,#modal-box:has(>div>h2+p+button.mbtn)) button:active{transform:translateY(4px);box-shadow:0 1px 0 #a96a00!important}
html body :is(.conf-box,#modal-box:has(>div>h2+p+button.mbtn)) button.gy{background:#ffffff1f!important;color:#fff!important;box-shadow:none!important;font-size:.85rem!important}
html body .am-quien{background:none!important;border:0!important;box-shadow:none!important;animation:none!important;padding:0 4px!important;min-height:0!important}
html body .am-quien :is(i,small),html body .am-quien::before,html body .am-quien::after{display:none!important}
html body .am-quien b{font:400 .95rem 'Fredoka One',Nunito,sans-serif!important;text-transform:capitalize;background:linear-gradient(90deg,#ffe27a,#ff8fc7,#8fe3ff,#ffe27a)!important;background-size:300% 100%!important;-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important;text-shadow:none!important;filter:drop-shadow(0 0 5px #ffd76a99);animation:v5n 5s linear infinite}
@keyframes v5n{to{background-position:300% 0}}
html body #ab-btn{top:auto!important;left:auto!important;bottom:12px!important;right:190px!important;width:42px!important;height:42px!important;font-size:1.2rem!important}
@media(max-width:760px){html body #ab-btn{bottom:74px!important;right:8px!important}}
.sb-progreso{color:#fff!important}
@media(prefers-reduced-motion:reduce){html body :is(.conf-box,#modal-box:has(>div>h2+p+button.mbtn))::before,html body .am-quien b{animation:none}}
html body :is(.conf-box,#modal-box:has(>div>h2+p+button.mbtn)) .conf-name-badge{display:none!important}
html body :is(.conf-box,#modal-box:has(>div>h2+p+button.mbtn)) button{padding:9px 16px!important;margin-bottom:7px!important}
</style>`);
})();
