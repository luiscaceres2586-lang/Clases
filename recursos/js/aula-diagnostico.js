/* ===========================================================================
   AULA GAMIFICADA · DIAGNÓSTICO INICIAL  (aula-diagnostico.js)
   Lee el JSON de la página (#datos-diag, generado por herramientas/construir_diagnostico.py) y arma
   una aventura corta por estaciones: gustos, recuerdos del año pasado, mini retos y confianza.
   · NO tiene nota. Los retos solo le dicen al docente qué sabe cada estudiante.
   · Guarda un borrador en el equipo (localStorage) y, al terminar, lo envía al servidor (acción diagGuardar).
     Si el servidor aún no está actualizado, queda «pendiente» y se reintenta solo la próxima vez.
   · Vista docente: con la clave del docente (o desde el panel) se puede recorrer todo sin contestar ni guardar.
   =========================================================================== */
(function () {
  'use strict';
  var D; try { D = JSON.parse(document.getElementById('datos-diag').textContent); } catch (e) { document.body.textContent = 'No se pudo cargar el diagnóstico.'; return; }
  var CFG = window.AULA_CONFIG || {}, API = CFG.API_URL || '', IM = '../../recursos/imagenes/';
  var TK_DOC = 'aula_doc_token';
  var GUIAS = {
    sakura: { base: 'guias/sakura-saludo.webp', piensa: 'guias/sakura-pensando.webp', celebra: 'guias/sakura-celebra.webp' },
    antarez: { base: 'guias/antarez-guardia.webp', piensa: 'guias/antarez-piensa.webp', celebra: 'guias/antarez-celebra.webp' },
    fenec: { base: 'guias/zorro-idle.webp', piensa: 'heroes/fenec-piensa.webp', celebra: 'guias/zorro-celebra.webp' },
    sensei: { base: 'guias/sensei.webp', piensa: 'guias/sensei.webp', celebra: 'guias/sensei.webp' },
    tanuki: { base: 'guias/tanuki.webp', piensa: 'guias/tanuki.webp', celebra: 'guias/tanuki.webp' }
  };
  var AVATARES = ['avatares_avatar-01-nina-trenzas.png', 'avatares_avatar-02-nino-gafas.png', 'avatares_avatar-03-nina-coletas.png', 'avatares_avatar-04-nino-audifonos.png', 'avatares_avatar-05-nina-diadema.png', 'avatares_avatar-06-nino-gorra.png', 'avatares_avatar-07-nina-afro.png', 'avatares_avatar-08-nino-pecas.png', 'avatares_avatar-09-nina-rizos.png', 'avatares_avatar-10-nino-astronauta.png'];
  var CARAS = ['😞', '🙁', '😐', '🙂', '🤩'], CARAS_T = ['Nada', 'Poco', 'Más o menos', 'Bastante', '¡Muchísimo!'];
  var SEMAF = [{ v: 'rojo', e: '🔴', t: 'Lo necesito' }, { v: 'amarillo', e: '🟡', t: 'Más o menos' }, { v: 'verde', e: '🟢', t: 'Lo domino' }];

  /* ---------- utilidades ---------- */
  function h(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function btn(cls, html, fn) { var b = h('button', cls); b.type = 'button'; b.innerHTML = html; if (fn) b.onclick = fn; return b; }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function mezcla(a, semilla) { var r = a.slice(), s = semilla || 7, i, j, t; for (i = r.length - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; j = Math.floor(s / 233280 * (i + 1)); t = r[i]; r[i] = r[j]; r[j] = t; } return r; }
  function norm(t) { return String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, ''); }
  function img(src, alt, cls) { var i = h('img', cls); i.src = IM + src; i.alt = alt || ''; i.draggable = false; return i; }
  function sesion() { try { var s = JSON.parse(localStorage.getItem('aula_sesion_v1') || 'null'); if (s && s.token && (s.nombre || s.apodo)) return s; } catch (e) { } return null; }
  function docToken() { try { return sessionStorage.getItem(TK_DOC) || ''; } catch (e) { return ''; } }

  /* ---------- estado ---------- */
  var SES = sesion(), DOC = !!docToken();
  var NOMBRE = SES ? (SES.nombre || SES.apodo) : 'Explorador', GRUPO = SES ? (SES.grupo || '') : '';
  var CLAVE_LS = 'aula_diag_' + D.id + '_' + norm(NOMBRE + '_' + GRUPO), CLAVE_PEND = 'aula_diagpend_' + D.id + '_' + norm(NOMBRE + '_' + GRUPO);
  var PASOS = [], ST = { i: 0, resp: {}, estrellas: 0, hecho: {}, enviado: false, sinGuardar: false };
  var elApp = document.getElementById('app'), RES = {};   // RES[idPaso] = { ... } resultado del paso actual/guardado

  D.estaciones.forEach(function (e, k) { e.k = k; });
  PASOS.push({ tipo: 'intro', id: 'intro' });
  D.estaciones.forEach(function (e) { PASOS.push({ tipo: 'estacion', id: 'est_' + e.id, est: e }); e.pasos.forEach(function (p) { p._est = e; PASOS.push(p); }); });
  PASOS.push({ tipo: 'final', id: 'final' });

  function guardarLocal() { if (DOC) return; try { localStorage.setItem(CLAVE_LS, JSON.stringify({ i: ST.i, resp: ST.resp, estrellas: ST.estrellas, hecho: ST.hecho, enviado: ST.enviado, t: Date.now() })); } catch (e) { } }
  function cargarLocal() { try { var d = JSON.parse(localStorage.getItem(CLAVE_LS) || 'null'); if (d && d.resp) { ST.resp = d.resp; ST.estrellas = d.estrellas || 0; ST.hecho = d.hecho || {}; ST.enviado = !!d.enviado; ST.ir = Math.min(d.i || 0, PASOS.length - 1); ST.i = 0; return true; } } catch (e) { } return false; }
  var HAY_BORRADOR = !DOC && cargarLocal() && ST.ir > 0;

  /* ---------- estructura de la página ---------- */
  elApp.innerHTML = '';
  var elTop = h('header', 'top'), elMapa = h('nav', 'mapa'), elEscena = h('main', 'escena'), elPie = h('footer', 'pie'), elBanda = h('div', 'banda-doc');
  elBanda.hidden = true; elBanda.setAttribute('role', 'status');
  elApp.appendChild(elBanda); elApp.appendChild(elTop); elApp.appendChild(elMapa); elApp.appendChild(elEscena); elApp.appendChild(elPie);
  var elEstrellas, elDocBoton = btn('doc-llave', '👩‍🏫 <span>Docente</span>', pedirDocente); elDocBoton.title = 'Vista docente';
  document.body.appendChild(elDocBoton);

  function pintarTop() {
    elTop.innerHTML = '';
    var l = h('div', 'top-tit'); l.appendChild(h('b', '', '🧭 ' + D.titulo)); l.appendChild(h('small', '', D.materia + ' ' + D.grado + '° · Período ' + D.periodo + ' · ' + D.anio));
    elTop.appendChild(l);
    var r = h('div', 'top-der');
    if (SES && SES.avatar && AVATARES[(+SES.avatar || 1) - 1]) { var a = img('avatares/' + AVATARES[(+SES.avatar) - 1], '', 'avatar'); r.appendChild(a); }
    r.appendChild(h('span', 'nom', DOC ? 'Vista docente' : NOMBRE));
    elEstrellas = h('span', 'estr', '⭐ ' + ST.estrellas); r.appendChild(elEstrellas); elTop.appendChild(r);
  }
  function pintarMapa() {
    elMapa.innerHTML = '';
    var actual = PASOS[ST.i], ek = actual.tipo === 'intro' ? -1 : actual.tipo === 'final' ? D.estaciones.length : (actual.est || actual._est).k;
    D.estaciones.forEach(function (e, k) {
      var n = h('button', 'nodo ' + (k < ek ? 'ok' : k === ek ? 'act' : 'pend')); n.type = 'button';
      n.innerHTML = '<span class="ic">' + (k < ek ? '✅' : e.icono) + '</span><span class="tx">' + esc(e.titulo) + '</span>'; n.style.setProperty('--c', e.color || '#7c3aed');
      n.disabled = !DOC; if (DOC) n.onclick = function () { irA(PASOS.findIndex(function (p) { return p.id === 'est_' + e.id; })); };
      elMapa.appendChild(n); if (k < D.estaciones.length - 1) elMapa.appendChild(h('span', 'ruta ' + (k < ek ? 'ok' : '')));
    });
  }

  /* ---------- navegación ---------- */
  function valido(p) { if (DOC) return true; if (p.tipo === 'intro' || p.tipo === 'estacion' || p.tipo === 'final') return true; if (p.opcional) return true; var r = ST.resp[p.id]; return !!(r && r.listo); }
  function irA(i) { ST.i = Math.max(0, Math.min(PASOS.length - 1, i)); guardarLocal(); pintar(); window.scrollTo(0, 0); }
  function pintarPie() {
    elPie.innerHTML = '';
    var p = PASOS[ST.i], atras = btn('nav atras', '⬅ Atrás', function () { irA(ST.i - 1); }); atras.disabled = ST.i === 0;
    var prog = h('div', 'prog'), tot = PASOS.length - 1; var barra = h('i'); barra.style.width = Math.round(ST.i / tot * 100) + '%'; prog.appendChild(barra);
    var sig = btn('nav sig', 'Siguiente ➡', function () { avanzar(); });
    if (p.tipo === 'final') { sig.style.visibility = 'hidden'; }
    else if (p.tipo === 'intro') { sig.innerHTML = HAY_BORRADOR && !DOC ? '▶ Continuar' : '🚀 ¡Empezar!'; atras.style.visibility = 'hidden'; }
    sig.disabled = !valido(p);
    elPie.appendChild(atras); elPie.appendChild(prog); elPie.appendChild(sig);
    if (p.tipo !== 'intro' && p.tipo !== 'estacion' && p.tipo !== 'final' && !valido(p)) elPie.appendChild(h('div', 'ayuda', p.tipo === 'texto' ? '✍️ Escribe algo para seguir' : '👆 Responde para seguir'));
  }
  function avanzar() {
    var p = PASOS[ST.i];
    if (p.tipo === 'intro' && HAY_BORRADOR && !DOC) { HAY_BORRADOR = false; irA(ST.ir); return; }
    if (!ST.hecho[p.id] && p.tipo !== 'intro' && p.tipo !== 'estacion' && p.tipo !== 'final') { ST.hecho[p.id] = 1; if (!DOC) { ST.estrellas++; } }
    var sig = PASOS[ST.i + 1]; if (sig && sig.tipo === 'estacion' && !DOC && ST.i > 0) ST.estrellas += 2;
    if (sig && sig.tipo === 'final') { irA(ST.i + 1); return; }
    irA(ST.i + 1);
  }
  function celebrar(txt) { var g = $one('.guia img'); if (g && g._cel) g.src = g._cel; var b = $one('.burbuja'); if (txt && b) { b.classList.add('pop'); setTimeout(function () { b.classList.remove('pop'); }, 700); } chispas(); if (elEstrellas) elEstrellas.textContent = '⭐ ' + ST.estrellas; }
  function $one(s) { return document.querySelector(s); }
  function chispas() { if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return; var c = h('div', 'chispas'); for (var k = 0; k < 10; k++) { var s = h('i'); s.style.setProperty('--a', (k * 36) + 'deg'); s.style.setProperty('--d', (60 + Math.random() * 50) + 'px'); s.textContent = ['✨', '⭐', '💫'][k % 3]; c.appendChild(s); } document.body.appendChild(c); setTimeout(function () { c.remove(); }, 900); }

  /* ---------- escena base: guía + burbuja + zona interactiva ---------- */
  function escena(p, sub) {
    elEscena.innerHTML = ''; var e = p._est || p.est || D.estaciones[0], g = GUIAS[e.guia] || GUIAS.sakura;
    elEscena.style.setProperty('--c', e.color || '#7c3aed');
    var fila = h('div', 'fila-esc'), guia = h('div', 'guia'), gi = img(g.base, e.guia, ''); gi._cel = IM + g.celebra; gi._base = IM + g.base; guia.appendChild(gi);
    var bur = h('div', 'burbuja'); bur.appendChild(h('div', 'etq', e.icono + ' ' + e.titulo));
    var q = h('h2', 'preg'); q.textContent = p.pregunta || p.titulo || ''; bur.appendChild(q); if (sub || p.sub) bur.appendChild(h('p', 'sub', sub || p.sub));
    fila.appendChild(guia); fila.appendChild(bur); elEscena.appendChild(fila);
    var zona = h('div', 'zona'); elEscena.appendChild(zona); return zona;
  }
  function marcar(p, listo, datos) { var r = ST.resp[p.id] || (ST.resp[p.id] = {}); Object.keys(datos || {}).forEach(function (k) { r[k] = datos[k]; }); r.listo = !!listo; guardarLocal(); pintarPie(); }

  /* ---------- tipos de paso ---------- */
  var T = {};
  T.intro = function () {
    elEscena.innerHTML = ''; elEscena.style.setProperty('--c', '#7c3aed');
    var hero = h('div', 'hero'); var g = h('div', 'hero-guias'); ['sakura', 'fenec', 'antarez'].forEach(function (k, n) { var i = img(GUIAS[k].base, k, 'hg hg' + n); g.appendChild(i); });
    hero.appendChild(g); hero.appendChild(h('div', 'hero-eti', 'DIAGNÓSTICO INICIAL · ' + D.anio));
    hero.appendChild(h('h1', '', D.titulo)); hero.appendChild(h('p', 'hola', DOC ? '👩‍🏫 Vista docente: recorre todo sin contestar.' : '¡Hola, ' + NOMBRE.split(' ')[0] + '! 👋'));
    var reglas = h('ul', 'reglas'); (D.intro || []).forEach(function (t) { reglas.appendChild(h('li', '', t)); }); hero.appendChild(reglas);
    if (!SES && !DOC) {
      var av = h('div', 'aviso-ses'); av.innerHTML = '🔑 <b>Entra primero con tu perfil</b> para que tus respuestas lleguen a tu profe. ';
      var a = h('a', 'enlace', 'Ir a la portada'); a.href = '../../index.html'; av.appendChild(a);
      av.appendChild(h('span', '', ' · o sigue para probar (no se enviará).')); hero.appendChild(av); ST.sinGuardar = true;
    }
    if (HAY_BORRADOR && !DOC) hero.appendChild(h('div', 'aviso-ok', '📌 Tienes un diagnóstico empezado. ¡Sigue donde lo dejaste!'));
    elEscena.appendChild(hero);
  };
  T.estacion = function (p) {
    elEscena.innerHTML = ''; var e = p.est, g = GUIAS[e.guia] || GUIAS.sakura; elEscena.style.setProperty('--c', e.color || '#7c3aed');
    var c = h('div', 'estacion-carta'); c.appendChild(h('div', 'est-ic', e.icono)); c.appendChild(h('div', 'est-n', 'Estación ' + (e.k + 1) + ' de ' + D.estaciones.length));
    c.appendChild(h('h2', '', e.titulo)); c.appendChild(h('p', '', e.sub || '')); c.appendChild(img(g.base, e.guia, 'est-guia')); elEscena.appendChild(c);
  };
  T.tarjetas = function (p) {
    var z = escena(p, p.max > 1 ? 'Elige hasta ' + p.max : ''), sel = (ST.resp[p.id] || {}).v || (p.max > 1 ? [] : null), multi = p.max > 1;
    var rej = h('div', 'rejilla r' + Math.min(4, p.opciones.length)); z.appendChild(rej);
    function aplicar() { [].forEach.call(rej.children, function (b, k) { var o = p.opciones[k], on = multi ? sel.indexOf(o.v) >= 0 : sel === o.v; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); }
    p.opciones.forEach(function (o) {
      var b = btn('tarjeta', '<span class="em">' + (o.e || '⭐') + '</span><span class="tt">' + esc(o.t) + '</span>', function () {
        if (multi) { var k = sel.indexOf(o.v); if (k >= 0) sel.splice(k, 1); else if (sel.length < p.max) sel.push(o.v); else { b.classList.add('sacude'); setTimeout(function () { b.classList.remove('sacude'); }, 400); return; } }
        else sel = o.v;
        aplicar(); marcar(p, multi ? sel.length > 0 : true, { v: sel, t: multi ? sel.map(function (v) { return txtOpc(p, v); }) : txtOpc(p, sel) }); if (!multi) celebrar();
      }); rej.appendChild(b);
    }); aplicar();
  };
  T.chips = T.tarjetas;
  function txtOpc(p, v) { var o = p.opciones.filter(function (x) { return x.v === v; })[0]; return o ? o.t : v; }
  T.duelo = function (p) {
    var z = escena(p, 'Toca la que más te guste'), picks = (ST.resp[p.id] || {}).v || [], n = picks.length, cont = h('div', 'duelo'); z.appendChild(cont);
    function ronda() {
      cont.innerHTML = ''; if (n >= p.pares.length) { cont.appendChild(h('div', 'duelo-fin', '🏆 ¡Duelos listos!')); return; }
      var par = p.pares[n]; cont.appendChild(h('div', 'duelo-n', 'Duelo ' + (n + 1) + ' de ' + p.pares.length));
      var fila = h('div', 'duelo-fila'); [par.a, par.b].forEach(function (o, k) {
        var b = btn('duelo-op d' + k, '<span class="em">' + o.e + '</span><span class="tt">' + esc(o.t) + '</span>', function () { picks[n] = o.v; n++; marcar(p, n >= p.pares.length, { v: picks, t: picks.map(function (v, i) { var pr = p.pares[i]; return v === pr.a.v ? pr.a.t : pr.b.t; }) }); celebrar(); ronda(); });
        fila.appendChild(b);
        if (k === 0) fila.appendChild(h('span', 'vs', 'VS'));
      }); cont.appendChild(fila);
    }
    ronda();
  };
  T.escala = function (p) {
    var z = escena(p, 'Toca la carita que se parezca a ti'), vals = (ST.resp[p.id] || {}).v || {};
    p.items.forEach(function (it) {
      var fila = h('div', 'esc-fila'); fila.appendChild(h('div', 'esc-t', (it.e ? it.e + ' ' : '') + it.t)); var caras = h('div', 'caras');
      CARAS.forEach(function (c, k) { var b = btn('cara', c, function () { vals[it.id] = k + 1; [].forEach.call(caras.children, function (x, j) { x.classList.toggle('on', j === k); }); marcar(p, p.items.every(function (x) { return vals[x.id]; }), { v: vals }); }); b.title = CARAS_T[k]; b.setAttribute('aria-label', it.t + ': ' + CARAS_T[k]); if (vals[it.id] === k + 1) b.classList.add('on'); caras.appendChild(b); });
      fila.appendChild(caras); z.appendChild(fila);
    });
    z.appendChild(h('div', 'leyenda', CARAS[0] + ' Nada  ·  ' + CARAS[2] + ' Más o menos  ·  ' + CARAS[4] + ' ¡Muchísimo!'));
    marcar(p, p.items.every(function (x) { return vals[x.id]; }), { v: vals });
  };
  T.semaforo = function (p) {
    var z = escena(p, 'Sé sincero: así sé cómo ayudarte 💙'), vals = (ST.resp[p.id] || {}).v || {};
    p.items.forEach(function (it) {
      var fila = h('div', 'esc-fila'); fila.appendChild(h('div', 'esc-t', it.t)); var sf = h('div', 'semaforo');
      SEMAF.forEach(function (s) { var b = btn('luz ' + s.v, '<span>' + s.e + '</span><small>' + s.t + '</small>', function () { vals[it.id] = s.v; [].forEach.call(sf.children, function (x) { x.classList.toggle('on', x === b); }); marcar(p, p.items.every(function (x) { return vals[x.id]; }), { v: vals }); }); if (vals[it.id] === s.v) b.classList.add('on'); sf.appendChild(b); });
      fila.appendChild(sf); z.appendChild(fila);
    });
    marcar(p, p.items.every(function (x) { return vals[x.id]; }), { v: vals });
  };
  T.texto = function (p) {
    var z = escena(p, p.sub || ''), r = ST.resp[p.id] || {}, ta = h('textarea', 'caja-texto'); ta.maxLength = p.max || 240; ta.rows = 4; ta.placeholder = p.pista || 'Escribe aquí…'; ta.value = r.v || '';
    ta.setAttribute('aria-label', p.pregunta);
    var cont = h('div', 'contador'); function act() { cont.textContent = ta.value.length + ' / ' + ta.maxLength; marcar(p, ta.value.trim().length >= (p.min || 3), { v: ta.value.trim() }); }
    ta.oninput = act; z.appendChild(ta);
    if (p.inicios && p.inicios.length) { var ch = h('div', 'inicios'); p.inicios.forEach(function (t) { ch.appendChild(btn('inicio', '✏️ ' + esc(t), function () { if (!ta.value) ta.value = t + ' '; ta.focus(); act(); })); }); z.appendChild(ch); }
    z.appendChild(cont); z.appendChild(h('div', 'privado', '🔒 Cuéntalo con tus palabras. No escribas datos privados (teléfono, dirección, claves).'));
    cont.textContent = ta.value.length + ' / ' + ta.maxLength; p.opcional = !!p.opcional; if (!r.v) pintarPie();
  };
  T.quiz = function (p) {
    var z = escena(p, 'No es examen: solo quiero saber qué recuerdas 😉'), r = ST.resp[p.id] || {}, rej = h('div', 'opciones'); z.appendChild(rej);
    if (p.imagen) { var im = h('div', 'quiz-img', p.imagen); z.insertBefore(im, rej); }
    p.opciones.forEach(function (o, k) {
      var b = btn('opcion', '<span class="let">' + 'ABCD'.charAt(k) + '</span><span class="tt">' + esc(o.t) + '</span>', function () {
        [].forEach.call(rej.children, function (x) { x.classList.remove('on'); }); b.classList.add('on');
        marcar(p, true, { v: k, t: o.t, ok: o.ok ? 1 : 0, items: [o.ok ? 1 : 0] }); celebrar();
      }); if (r.v === k) b.classList.add('on'); if (DOC && ST.pista && o.ok) b.classList.add('pista'); rej.appendChild(b);
    });
  };
  T.unir = function (p) {
    var z = escena(p, 'Toca uno de la izquierda y su pareja de la derecha'), r = ST.resp[p.id] || {}, hechos = r.hechos || [], err = r.err || 0, izq = null;
    var cols = h('div', 'unir'), ci = h('div', 'col'), cd = h('div', 'col'); cols.appendChild(ci); cols.appendChild(cd); z.appendChild(cols);
    var orden = mezcla(p.pares.map(function (_, k) { return k; }), 11 + p.pares.length);
    var bi = {}, bd = {};
    function estado() { var ok = hechos.length >= p.pares.length; marcar(p, ok, { hechos: hechos, err: err, v: hechos.length + '/' + p.pares.length + ' · errores ' + err, ok: ok && err === 0 ? 1 : 0, items: ok ? [p.pares.length - Math.min(err, p.pares.length)] : [] , total: p.pares.length }); }
    p.pares.forEach(function (pr, k) { var b = btn('ficha', esc(pr[0]), function () { if (hechos.indexOf(k) >= 0) return; if (izq != null) bi[izq].classList.remove('sel'); izq = k; b.classList.add('sel'); }); bi[k] = b; ci.appendChild(b); if (hechos.indexOf(k) >= 0) b.classList.add('hecho'); });
    mezcla(p.pares.map(function (_, k) { return k; }), 5 + p.pares.length * 3).forEach(function (k) {
      var b = btn('ficha der', esc(p.pares[k][1]), function () {
        if (hechos.indexOf(k) >= 0 || izq == null) return;
        if (izq === k) { hechos.push(k); bi[k].classList.remove('sel'); bi[k].classList.add('hecho'); b.classList.add('hecho'); izq = null; celebrar(); estado(); }
        else { err++; b.classList.add('sacude'); bi[izq].classList.add('sacude'); var ii = izq; setTimeout(function () { b.classList.remove('sacude'); bi[ii].classList.remove('sacude'); }, 400); estado(); }
      }); bd[k] = b; cd.appendChild(b); if (hechos.indexOf(k) >= 0) b.classList.add('hecho');
    });
    if (DOC && ST.pista) z.appendChild(h('div', 'pista-caja', '✔ Pares: ' + p.pares.map(function (x) { return x[0] + ' = ' + x[1]; }).join(' · ')));
    if (hechos.length >= p.pares.length) estado();
  };
  T.clasificar = function (p) {
    var z = escena(p, 'Toca una tarjeta y luego su casa'), r = ST.resp[p.id] || {}, puestos = r.puestos || {}, err = r.err || 0, sel = null;
    var pool = h('div', 'pool'), zonas = h('div', 'zonas z' + p.zonas.length); z.appendChild(pool); z.appendChild(zonas);
    var chipEl = {}, zonaEl = {};
    function estado() { var ok = Object.keys(puestos).length >= p.items.length; marcar(p, ok, { puestos: puestos, err: err, v: Object.keys(puestos).length + '/' + p.items.length + ' · errores ' + err, ok: ok && err === 0 ? 1 : 0, items: ok ? [p.items.length - Math.min(err, p.items.length)] : [], total: p.items.length }); }
    p.zonas.forEach(function (zn) { var b = btn('zona-d', '<span class="em">' + (zn.e || '📦') + '</span><b>' + esc(zn.t) + '</b><div class="dentro"></div>', function () {
      if (sel == null) return; var it = p.items[sel];
      if (it.z === zn.id) { puestos[sel] = zn.id; var c = chipEl[sel]; c.classList.remove('sel'); c.disabled = true; b.querySelector('.dentro').appendChild(c); sel = null; celebrar(); estado(); }
      else { err++; chipEl[sel].classList.add('sacude'); b.classList.add('sacude'); var s = sel; setTimeout(function () { chipEl[s].classList.remove('sacude'); b.classList.remove('sacude'); }, 400); estado(); }
    }); zonaEl[zn.id] = b; zonas.appendChild(b); });
    mezcla(p.items.map(function (_, k) { return k; }), 3 + p.items.length).forEach(function (k) {
      var it = p.items[k], c = btn('chip-c', esc(it.t), function () { if (puestos[k]) return; if (sel != null) chipEl[sel].classList.remove('sel'); sel = k; c.classList.add('sel'); }); chipEl[k] = c;
      if (puestos[k]) { c.disabled = true; zonaEl[puestos[k]].querySelector('.dentro').appendChild(c); } else pool.appendChild(c);
    });
    if (DOC && ST.pista) z.appendChild(h('div', 'pista-caja', '✔ ' + p.zonas.map(function (zn) { return zn.t + ': ' + p.items.filter(function (i) { return i.z === zn.id; }).map(function (i) { return i.t; }).join(', '); }).join(' · ')));
  };
  T.ordenar = function (p) {
    var z = escena(p, p.sub || 'Toca en orden: primero el que va de primero'), r = ST.resp[p.id] || {}, paso = r.paso || 0, err = r.err || 0;
    var slots = h('div', 'slots'), pool = h('div', 'pool'); z.appendChild(slots); z.appendChild(pool);
    for (var k = 0; k < p.items.length; k++) { var s = h('div', 'slot', String(k + 1)); slots.appendChild(s); if (k < paso) { s.textContent = (k + 1) + '. ' + p.items[k]; s.classList.add('lleno'); } }
    function estado() { var ok = paso >= p.items.length; marcar(p, ok, { paso: paso, err: err, v: ok ? 'orden completo · errores ' + err : 'en curso', ok: ok && err === 0 ? 1 : 0, items: ok ? [p.items.length - Math.min(err, p.items.length)] : [], total: p.items.length }); }
    mezcla(p.items.map(function (_, i) { return i; }), 9 + p.items.length).forEach(function (i) {
      var c = btn('chip-c', esc(p.items[i]), function () {
        if (i === paso) { var s = slots.children[paso]; s.textContent = (paso + 1) + '. ' + p.items[i]; s.classList.add('lleno'); c.disabled = true; c.classList.add('usado'); paso++; celebrar(); estado(); }
        else { err++; c.classList.add('sacude'); setTimeout(function () { c.classList.remove('sacude'); }, 400); estado(); }
      }); if (i < paso) { c.disabled = true; c.classList.add('usado'); } pool.appendChild(c);
    });
    if (DOC && ST.pista) z.appendChild(h('div', 'pista-caja', '✔ Orden: ' + p.items.join(' → ')));
  };
  T.relampago = function (p) {
    var z = escena(p, 'Responde rápido: ¿verdadero o falso?'), r = ST.resp[p.id] || {}, n = 0, ac = 0, seg = p.seg || 10, timer = null, ya = r.listo;
    var caja = h('div', 'rel'); z.appendChild(caja);
    function fin(noMarcar) { clearInterval(timer); caja.innerHTML = ''; caja.appendChild(h('div', 'rel-fin', '⚡ ¡Relámpago terminado!')); if (noMarcar) return; marcar(p, true, { v: ac + '/' + p.items.length + ' correctas', ok: ac === p.items.length ? 1 : 0, items: [ac], total: p.items.length }); }
    function ronda() {
      clearInterval(timer); if (n >= p.items.length) { fin(); return; } var it = p.items[n], t = seg;
      caja.innerHTML = ''; caja.appendChild(h('div', 'rel-n', 'Pregunta ' + (n + 1) + ' de ' + p.items.length)); var barra = h('div', 'rel-barra'), bi = h('i'); barra.appendChild(bi); caja.appendChild(barra);
      caja.appendChild(h('div', 'rel-q', it.t)); var fila = h('div', 'rel-bot');
      function resp(v) { clearInterval(timer); if (v === it.v) ac++; n++; celebrar(); ronda(); }
      fila.appendChild(btn('rel-b v', '✔ Verdadero', function () { resp(true); })); fila.appendChild(btn('rel-b f', '✘ Falso', function () { resp(false); })); caja.appendChild(fila);
      bi.style.width = '100%'; var ini = Date.now(); timer = setInterval(function () { var f = 1 - (Date.now() - ini) / (seg * 1000); bi.style.width = Math.max(0, f * 100) + '%'; if (f <= 0) { clearInterval(timer); resp(null); } }, 100);
      if (DOC && ST.pista) caja.appendChild(h('div', 'pista-caja', '✔ Respuesta: ' + (it.v ? 'Verdadero' : 'Falso')));
    }
    if (ya) fin(true); else ronda();
  };
  T.final = function () {
    elEscena.innerHTML = ''; elEscena.style.setProperty('--c', '#f59e0b');
    var res = resumen(), carta = h('div', 'carta');
    carta.appendChild(h('div', 'carta-eti', '🏅 TU CARTA DE EXPLORADOR'));
    var cab = h('div', 'carta-cab'); if (SES && SES.avatar && AVATARES[(+SES.avatar) - 1]) cab.appendChild(img('avatares/' + AVATARES[(+SES.avatar) - 1], '', 'carta-av')); var nm = h('div'); nm.appendChild(h('h2', '', DOC ? 'Nombre del estudiante' : NOMBRE)); nm.appendChild(h('small', '', D.materia + ' ' + D.grado + '° · ' + (GRUPO ? 'Curso ' + GRUPO + ' · ' : '') + 'Período ' + D.periodo + ' · ' + D.anio)); cab.appendChild(nm); carta.appendChild(cab);
    var dat = h('div', 'carta-datos'); (D.resumenCampos || []).forEach(function (c) { var v = valorPaso(c.paso); if (!v) return; var f = h('div', 'dato'); f.appendChild(h('span', 'dt', c.e + ' ' + c.etiqueta)); f.appendChild(h('b', '', v)); dat.appendChild(f); }); carta.appendChild(dat);
    var st = h('div', 'carta-stats'); st.innerHTML = '<div><b>' + ST.estrellas + '</b><span>⭐ estrellas</span></div><div><b>' + res.aciertos + '/' + res.total + '</b><span>🎯 retos a la primera</span></div><div><b>' + res.estaciones + '</b><span>🧭 estaciones</span></div>'; carta.appendChild(st);
    var ins = h('div', 'insignias'); insignias().forEach(function (i) { var b = h('div', 'ins'); b.innerHTML = '<span class="ie">' + i.e + '</span><b>' + esc(i.t) + '</b><small>' + esc(i.d) + '</small>'; ins.appendChild(b); }); carta.appendChild(ins);
    var estado = h('div', 'envio'); carta.appendChild(estado);
    var acc = h('div', 'carta-acc'); var volver = h('a', 'nav sig', '🏠 Volver al curso'); volver.href = D.volver || '../../index.html'; acc.appendChild(volver); carta.appendChild(acc);
    elEscena.appendChild(carta); celebrar(); chispas(); setTimeout(chispas, 500);
    if (DOC) { estado.className = 'envio doc'; estado.textContent = '👩‍🏫 Vista docente: no se envía ni se guarda nada.'; return; }
    if (ST.enviado) { estado.className = 'envio ok'; estado.innerHTML = '✅ <b>Ya se envió a tu profe.</b> ¡Gracias!'; return; }
    enviar(estado);
  };

  /* ---------- resumen y datos ---------- */
  function valorPaso(id) { var r = ST.resp[id]; if (!r) return ''; return Array.isArray(r.t) ? r.t.join(', ') : (r.t != null ? r.t : (typeof r.v === 'string' ? r.v : '')); }
  function resumen() {
    var a = 0, t = 0, temas = {}, est = 0;
    PASOS.forEach(function (p) { var r = ST.resp[p.id]; if (!r || !r.items) return; var n = r.total || r.items.length, b = r.items.reduce(function (x, y) { return x + y; }, 0); a += b; t += n; var tm = p.tema || 'general'; temas[tm] = temas[tm] || [0, 0]; temas[tm][0] += b; temas[tm][1] += n; });
    D.estaciones.forEach(function (e) { if (e.pasos.every(function (p) { return p.opcional || (ST.resp[p.id] && ST.resp[p.id].listo); })) est++; });
    return { aciertos: a, total: t, temas: temas, estaciones: est };
  }
  function insignias() {
    var res = resumen(), out = [];
    (D.insignias || []).forEach(function (i) {
      var c = i.si || { tipo: 'siempre' }, ok = false;
      if (c.tipo === 'siempre') ok = true;
      else if (c.tipo === 'acierto') ok = res.total > 0 && res.aciertos / res.total >= c.min;
      else if (c.tipo === 'incluye') { var r = ST.resp[c.paso]; ok = !!(r && Array.isArray(r.v) && r.v.indexOf(c.valor) >= 0); }
      else if (c.tipo === 'igual') { var r2 = ST.resp[c.paso]; ok = !!(r2 && r2.v === c.valor); }
      if (ok) out.push(i);
    }); return out;
  }
  function filas() {
    var rows = [];
    PASOS.forEach(function (p) {
      var r = ST.resp[p.id]; if (!r || !r.listo || !p.etiqueta && !p.pregunta && !p.items) return; var sec = p._est ? p._est.titulo : '';
      var q = p.etiqueta || p.pregunta || p.titulo;
      if (p.tipo === 'escala' || p.tipo === 'semaforo') { p.items.forEach(function (it) { var v = r.v[it.id]; rows.push({ s: sec, q: (p.etiqueta ? p.etiqueta + ': ' : '') + it.t, a: p.tipo === 'escala' ? v + ' · ' + CARAS_T[v - 1] : SEMAF.filter(function (x) { return x.v === v; })[0].t, c: '' }); }); }
      else if (p.tipo === 'texto') rows.push({ s: sec, q: q, a: r.v || '', c: '' });
      else if (p.tipo === 'tarjetas' || p.tipo === 'chips') rows.push({ s: sec, q: q, a: Array.isArray(r.t) ? r.t.join(', ') : r.t, c: '' });
      else if (p.tipo === 'duelo') rows.push({ s: sec, q: q, a: (r.t || []).join(' | '), c: '' });
      else rows.push({ s: sec, q: q, a: r.t != null ? r.t : r.v, c: r.ok === 1 ? 1 : 0 });
    }); return rows;
  }
  function textoResumen() { return (D.resumenCampos || []).map(function (c) { var v = valorPaso(c.paso); return v ? c.etiqueta + ': ' + v : ''; }).filter(Boolean).join(' · '); }

  /* ---------- envío al servidor ---------- */
  function post(accion, datos) {
    return fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ accion: accion }, datos)) }).then(function (r) { return r.json(); });
  }
  function armarPayload() { var res = resumen(); return { token: SES && SES.token, id: D.id, materia: D.materia, grado: D.grado, periodo: D.periodo, anio: D.anio, aciertos: res.aciertos, total: res.total, resumen: textoResumen(), respuestas: filas() }; }
  function enviar(estado) {
    function ok() { ST.enviado = true; guardarLocal(); try { localStorage.removeItem(CLAVE_PEND); } catch (e) { } estado.className = 'envio ok'; estado.innerHTML = '✅ <b>¡Enviado a tu profe!</b> Gracias por contarme tantas cosas.'; xp(); }
    function pend(msg) { try { localStorage.setItem(CLAVE_PEND, JSON.stringify(armarPayload())); } catch (e) { } estado.className = 'envio pend'; estado.innerHTML = '💾 Tus respuestas están guardadas en este equipo. ' + msg; var b = btn('mini', '🔄 Reintentar envío', function () { enviar(estado); }); estado.appendChild(b); xp(); }
    if (!SES) { estado.className = 'envio pend'; estado.textContent = '🔑 No entraste con tu perfil, así que esto no se envió. Entra desde la portada y repítelo.'; return; }
    if (!API) { pend('Avísale a tu profe.'); return; }
    estado.className = 'envio'; estado.textContent = '📡 Enviando…';
    post('diagGuardar', armarPayload()).then(function (j) {
      if (j && j.ok) ok();
      else if (j && j.codigo === 'sesion') pend('Tu sesión venció: entra de nuevo desde la portada y vuelve a abrir este diagnóstico.');
      else pend('El servidor todavía no está listo para recibirlo; se enviará solo más tarde.');
    }).catch(function () { pend('Parece que no hay internet; se enviará solo cuando vuelva.'); });
  }
  function xp() { if (!SES || !D.mundo || !API) return; post('actividad', { token: SES.token, mundo: D.mundo, clave: 'diag_p' + D.periodo + '_' + D.anio + '_' + D.area + D.grado, puntos: 10 }).catch(function () { }); }
  function reintentarPendiente() {
    if (DOC || !SES || !API) return; var raw; try { raw = localStorage.getItem(CLAVE_PEND); } catch (e) { return; } if (!raw) return;
    try { var pl = JSON.parse(raw); pl.token = SES.token; post('diagGuardar', pl).then(function (j) { if (j && j.ok) { try { localStorage.removeItem(CLAVE_PEND); } catch (e) { } ST.enviado = true; guardarLocal(); } }).catch(function () { }); } catch (e) { }
  }

  /* ---------- vista docente ---------- */
  function activarDocente() {
    DOC = true; elBanda.hidden = false; elBanda.innerHTML = ''; elBanda.appendChild(h('b', '', '👩‍🏫 VISTA DOCENTE'));
    elBanda.appendChild(h('span', '', ' · no se guarda ni se envía nada · puedes saltar a cualquier paso'));
    var sel = h('select', 'doc-sel'); PASOS.forEach(function (p, k) { var o = h('option', '', (k + 1) + '. ' + (p.tipo === 'estacion' ? '— ' + p.est.titulo + ' —' : p.tipo === 'intro' ? 'Inicio' : p.tipo === 'final' ? 'Carta final' : (p.etiqueta || p.pregunta || p.titulo || p.tipo).slice(0, 60))); o.value = k; sel.appendChild(o); });
    sel.onchange = function () { irA(+sel.value); }; elBanda.appendChild(sel); elBanda._sel = sel;
    var lab = h('label', 'doc-ck'), ck = h('input'); ck.type = 'checkbox'; ck.onchange = function () { ST.pista = ck.checked; pintar(); }; lab.appendChild(ck); lab.appendChild(document.createTextNode(' ver respuestas correctas')); elBanda.appendChild(lab);
    var salir = btn('doc-salir', 'Salir de la vista', function () { try { sessionStorage.removeItem(TK_DOC); } catch (e) { } location.reload(); }); elBanda.appendChild(salir);
    document.body.classList.add('modo-doc'); elDocBoton.hidden = true; ST.resp = {}; pintar();
  }
  function pedirDocente() {
    var m = h('div', 'modal'), c = h('form', 'modal-c'); c.innerHTML = '<h3>👩‍🏫 Vista docente</h3><p>Entra con tu usuario del panel docente para recorrer el diagnóstico sin contestar.</p><input id="du" placeholder="Usuario" autocomplete="username" required><input id="dc" type="password" placeholder="Clave" autocomplete="current-password" required><div class="err"></div><div class="fila-b"><button type="button" class="mini c">Cancelar</button><button type="submit" class="mini">Entrar</button></div>';
    m.appendChild(c); document.body.appendChild(m); var er = c.querySelector('.err');
    c.querySelector('.c').onclick = function () { m.remove(); };
    c.onsubmit = function (ev) { ev.preventDefault(); er.textContent = 'Comprobando…'; post('docLogin', { usuario: c.querySelector('#du').value, clave: c.querySelector('#dc').value }).then(function (j) { if (j && j.ok) { try { sessionStorage.setItem(TK_DOC, j.token); } catch (e) { } m.remove(); activarDocente(); } else er.textContent = (j && j.error) || 'No se pudo entrar.'; }).catch(function () { er.textContent = 'Sin conexión con el servidor.'; }); };
    c.querySelector('#du').focus();
  }

  /* ---------- pintar ---------- */
  function pintar() {
    pintarTop(); pintarMapa(); var p = PASOS[ST.i];
    if (elBanda._sel) elBanda._sel.value = ST.i;
    if (DOC && p.tipo !== 'intro' && p.tipo !== 'estacion' && p.tipo !== 'final' && !ST.resp[p.id]) { /* en vista docente cada paso se muestra «en blanco» */ }
    (T[p.tipo] || function () { elEscena.textContent = 'Paso desconocido: ' + p.tipo; })(p);
    pintarPie(); elEscena.classList.remove('entra'); void elEscena.offsetWidth; elEscena.classList.add('entra');
  }
  if (DOC) activarDocente(); else { pintar(); reintentarPendiente(); }
  window.AULA_DIAG = { PASOS: PASOS, estado: function () { return ST; }, filas: filas, resumen: resumen, irA: irA, docente: function () { return DOC; } };
})();
