/* ===========================================================================
   CONFIGURACIÓN DEL AULA · Profe Luis  (lo único que cambias al avanzar de período)
   PERIODO_ACTUAL   → período en curso (1, 2, 3 o 4) · 2027 empieza en el 1. Se resalta en la portada y avisa
                      en rojo si un estudiante abre una clase de otro período.
   PERIODOS_LISTOS  → períodos que ya tienen clases publicadas (los demás dicen «Pronto»).
   AVATARES         → cuántos avatares se ofrecen (8 o 10). Súbelo a 10 SOLO después de volver a
                      implementar servidor/Code.gs (ya trae AVATARES: 10), si no el servidor los rechaza.
   =========================================================================== */
/* API_URL → dirección del servidor de Google (la usa el panel del docente). Debe ser la misma de index.html */
window.AULA_CONFIG = { PERIODO_ACTUAL: 1, PERIODOS_LISTOS: [1, 4], AVATARES: 8, API_URL: 'https://script.google.com/macros/s/AKfycbyzyANDVQFpH5RKlsCi-6H0ghFV78caxkGYLTmDS5EdkwAgRnpOymJZ0g7vBjcfyJIOUA/exec' };
