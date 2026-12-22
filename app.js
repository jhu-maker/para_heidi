/* Página para Heidi: lógica del recorrido por etapas.
   Los textos y fotos se editan en datos.js; los créditos en creditos.js. */
(function () {
  "use strict";
  var D = window.DATOS;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reducido = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(tag, attrs, hijos) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "texto") e.textContent = attrs[k];
      else if (k === "html") e.innerHTML = attrs[k];
      else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), attrs[k]);
      else e.setAttribute(k, attrs[k]);
    });
    (hijos || []).forEach(function (h) { if (h) e.appendChild(h); });
    return e;
  }
  function barajar(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function foto(n) { return "fotos/" + n; }
  function mini(n) { return "fotos/mini/" + n; }
  function textoDeFoto(n) { for (var i = 0; i < D.fotos.length; i++) if (D.fotos[i].archivo === n) return D.fotos[i].texto; return ""; }
  function imgMini(n, alt) {
    var i = el("img", { src: mini(n), alt: alt || "", loading: "lazy", decoding: "async" });
    i.addEventListener("error", function () { if (i.src.indexOf("/mini/") > -1) i.src = foto(n); }, { once: true });
    return i;
  }
  // Pequeño generador pseudoaleatorio con semilla (para ilustraciones estables)
  function semilla(s) { return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }

  /* ================= Ilustraciones detalladas (SVG) ================= */
  var DESTELLO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0C12.7 7.4 16.6 11.3 24 12 16.6 12.7 12.7 16.6 12 24 11.3 16.6 7.4 12.7 0 12 7.4 11.3 11.3 7.4 12 0Z" fill="#fff"/></svg>';

  function frascoSVG() {
    var r = semilla(7), notas = "", cols = [["#fff6f9", "#f6b8cc"], ["#eef8fe", "#9fd0ec"], ["#fffaf0", "#f2cf98"], ["#fde7ef", "#e996b2"], ["#ffffff", "#c4e5f7"]];
    for (var i = 0; i < 17; i++) {
      var fila = Math.floor(i / 5), x = 72 + (i % 5) * 27 + (fila % 2) * 12 + r() * 6, y = 258 - fila * 22 - r() * 8, a = Math.round(r() * 160 - 80), c = cols[i % cols.length];
      if (i % 4 === 3) {
        notas += '<path transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + a + ') scale(1.15)" d="M0 7C-11 -1 -8 -10 0 -5 8 -10 11 -1 0 7Z" fill="' + c[1] + '" stroke="#fff" stroke-width="1.2"/>';
      } else {
        notas += '<g transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + a + ')"><rect x="-16" y="-6" width="32" height="12" rx="6" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.2"/>' +
          '<ellipse cx="-16" cy="0" rx="2.6" ry="6" fill="' + c[1] + '" opacity=".55"/><rect x="-3" y="-6.5" width="5" height="13" rx="1.5" fill="' + c[1] + '" opacity=".85"/></g>';
      }
    }
    return '<svg viewBox="0 0 250 300" aria-hidden="true">' +
      '<defs>' +
      '<linearGradient id="fVidrio" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".16" stop-color="#e6f5fd" stop-opacity=".3"/><stop offset=".5" stop-color="#fff" stop-opacity=".05"/><stop offset=".84" stop-color="#d7eefa" stop-opacity=".28"/><stop offset="1" stop-color="#fff" stop-opacity=".7"/></linearGradient>' +
      '<linearGradient id="fCorcho" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2b07a"/><stop offset="1" stop-color="#a7713d"/></linearGradient>' +
      '<linearGradient id="fCorchoTop" x1="0" x2="1"><stop offset="0" stop-color="#c99158"/><stop offset=".5" stop-color="#ecc391"/><stop offset="1" stop-color="#c99158"/></linearGradient>' +
      '<radialGradient id="fSombra"><stop offset="0" stop-color="#1d2944" stop-opacity=".28"/><stop offset="1" stop-color="#1d2944" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="fLuz" cx=".5" cy=".75" r=".6"><stop offset="0" stop-color="#ffe3ec" stop-opacity=".9"/><stop offset="1" stop-color="#ffe3ec" stop-opacity="0"/></radialGradient>' +
      '<clipPath id="fInterior"><path d="M62 98Q48 108 48 130V252Q48 276 74 276H176Q202 276 202 252V130Q202 108 188 98Z"/></clipPath>' +
      '</defs>' +
      '<ellipse cx="125" cy="284" rx="96" ry="11" fill="url(#fSombra)"/>' +
      '<g clip-path="url(#fInterior)"><rect x="40" y="90" width="170" height="200" fill="url(#fLuz)"/>' + notas + '</g>' +
      '<path d="M62 98Q48 108 48 130V252Q48 276 74 276H176Q202 276 202 252V130Q202 108 188 98Z" fill="url(#fVidrio)" stroke="#9fcde8" stroke-width="2.5"/>' +
      '<path d="M60 128Q58 200 62 250" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".75" fill="none"/>' +
      '<path d="M72 120Q70 140 71 156" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6" fill="none"/>' +
      '<path d="M188 140Q192 190 188 240" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".45" fill="none"/>' +
      '<rect x="66" y="74" width="118" height="28" rx="10" fill="url(#fVidrio)" stroke="#9fcde8" stroke-width="2.5"/>' +
      '<rect x="72" y="36" width="106" height="42" rx="12" fill="url(#fCorcho)"/>' +
      '<ellipse cx="125" cy="38" rx="53" ry="8" fill="url(#fCorchoTop)"/>' +
      '<g fill="#8a5a2c" opacity=".35"><circle cx="90" cy="54" r="1.6"/><circle cx="104" cy="64" r="1.2"/><circle cx="122" cy="52" r="1.8"/><circle cx="140" cy="66" r="1.3"/><circle cx="158" cy="55" r="1.6"/><circle cx="168" cy="68" r="1.1"/><circle cx="84" cy="68" r="1.1"/></g>' +
      '<path d="M64 86Q125 98 186 86" stroke="#d9b58c" stroke-width="3" fill="none"/><path d="M64 91Q125 103 186 91" stroke="#c49a6c" stroke-width="2" fill="none"/>' +
      '<path d="M150 92q-16 -16 -22 -2q10 8 22 2zM150 92q16 -16 22 -2q-10 8 -22 2z" fill="#ec95b3" stroke="#c9527c" stroke-width="1.2"/><circle cx="150" cy="92" r="4" fill="#c9527c"/>' +
      '<path d="M146 96q-6 14 -12 22M154 96q4 14 12 20" stroke="#ec95b3" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<path d="M100 96L92 152" stroke="#c49a6c" stroke-width="1.5"/>' +
      '<g transform="translate(64 150) rotate(-8)"><rect width="68" height="34" rx="5" fill="#fffdf8" stroke="#e9d7c4"/><circle cx="8" cy="17" r="3" fill="none" stroke="#c49a6c" stroke-width="1.5"/>' +
      '<text x="38" y="23" text-anchor="middle" font-family="Cormorant, Georgia, serif" font-style="italic" font-weight="700" font-size="17" fill="#9a2b55">Razones</text></g>' +
      '</svg>';
  }

  function cofreSVG() {
    return '<svg viewBox="0 0 160 140" aria-hidden="true"><defs>' +
      '<linearGradient id="cMadera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9783f"/><stop offset="1" stop-color="#7c4a22"/></linearGradient>' +
      '<linearGradient id="cTapa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cf8c4c"/><stop offset="1" stop-color="#94592a"/></linearGradient>' +
      '<linearGradient id="cOro" x1="0" x2="1"><stop offset="0" stop-color="#e9b54f"/><stop offset=".5" stop-color="#fff0b8"/><stop offset="1" stop-color="#d79a2c"/></linearGradient>' +
      '<radialGradient id="cLuz" cy=".9"><stop offset="0" stop-color="#fff6d6"/><stop offset=".6" stop-color="#ffd9e6" stop-opacity=".6"/><stop offset="1" stop-color="#ffd9e6" stop-opacity="0"/></radialGradient></defs>' +
      '<g class="destello"><ellipse cx="80" cy="62" rx="70" ry="50" fill="url(#cLuz)"/>' +
      '<path d="M80 20c-6 -10 6 -14 8 -5c2 -9 14 -5 8 5l-8 8z" fill="#ec95b3"/><path d="M52 34c-4 -7 4 -10 6 -3c1 -7 10 -4 6 3l-6 6z" fill="#f9cddd"/><path d="M108 32c-4 -7 4 -10 6 -3c1 -7 10 -4 6 3l-6 6z" fill="#c4e5f7"/>' +
      '<g transform="translate(36 10) scale(.6)">' + DESTELLO.replace(/<\/?svg[^>]*>/g, "") + '</g><g transform="translate(118 12) scale(.5)">' + DESTELLO.replace(/<\/?svg[^>]*>/g, "") + '</g></g>' +
      '<rect x="14" y="66" width="132" height="66" rx="8" fill="url(#cMadera)"/>' +
      '<g stroke="#6b3d1b" stroke-width="1" opacity=".45"><path d="M14 88H146M14 110H146"/></g>' +
      '<rect x="14" y="66" width="132" height="8" fill="#5e3514" opacity=".35"/>' +
      '<rect x="26" y="66" width="12" height="66" fill="url(#cOro)"/><rect x="122" y="66" width="12" height="66" fill="url(#cOro)"/>' +
      '<rect x="68" y="78" width="24" height="28" rx="5" fill="url(#cOro)" stroke="#b07a1e"/><path d="M80 86a4 4 0 0 1 2 7.5V100h-4v-6.5A4 4 0 0 1 80 86z" fill="#6b3d1b"/>' +
      '<g class="tapa"><path d="M14 66V50Q14 22 80 22T146 50V66Z" fill="url(#cTapa)"/><path d="M14 66V50Q14 22 80 22T146 50V66Z" fill="none" stroke="#6b3d1b" stroke-opacity=".4"/>' +
      '<path d="M26 64V46Q26 30 32 27M134 64V46Q134 30 128 27" stroke="url(#cOro)" stroke-width="12" fill="none"/>' +
      '<path d="M30 40Q80 26 130 40" stroke="#fff" stroke-opacity=".25" stroke-width="3" fill="none"/></g>' +
      '</svg>';
  }


  /* ================= Estado y navegación ================= */
  var etapas = $$(".etapa");
  var TOTAL = etapas.length;
  var CLAVE = "heidi-recorrido-v1";
  var estado = { alcanzada: 0, hechas: [], cartas: 0 };
  try { var g = JSON.parse(localStorage.getItem(CLAVE)); if (g) estado = Object.assign(estado, g); } catch (e) {}
  if (/[?&]todo\b/.test(location.search)) { estado.alcanzada = TOTAL - 1; for (var k = 0; k < TOTAL; k++) estado.hechas[k] = true; }
  estado.hechas[0] = true;
  function guardar() { try { localStorage.setItem(CLAVE, JSON.stringify(estado)); } catch (e) {} }

  var actual = -1;
  var iniciadas = {};
  function nombreEtapa(i) { return etapas[i].getAttribute("data-nombre"); }

  var PISTAS = {
    1: "Baja hasta el final del álbum",
    3: "Responde todas las preguntas",
    4: "Encuentra todas las parejas",
    5: "Visita todos los planetas",
    6: "Encuentra el tesoro",
    7: "Saca 5 mensajes del frasco",
    8: "Lee todas las cartas",
  };

  function pintarProgreso() {
    $("#progreso-texto").textContent = "Etapa " + (actual + 1) + " de " + TOTAL + " · " + nombreEtapa(actual);
    $("#progreso-relleno").style.width = (estado.alcanzada / (TOTAL - 1) * 100) + "%";
    var puntos = $("#puntos"); puntos.innerHTML = "";
    var lista = $("#menu-lista"); lista.innerHTML = "";
    for (var i = 0; i < TOTAL; i++) (function (i) {
      var bloqueada = i > estado.alcanzada;
      var b = el("button", { "aria-label": (i + 1) + ". " + nombreEtapa(i) + (bloqueada ? " (bloqueada)" : ""), title: nombreEtapa(i) });
      if (estado.hechas[i]) b.classList.add("hecho");
      if (i === actual) { b.classList.add("actual"); b.setAttribute("aria-current", "step"); }
      b.disabled = bloqueada;
      b.addEventListener("click", function () { irA(i); });
      puntos.appendChild(el("li", null, [b]));

      var m = el("button", { texto: (bloqueada ? "🔒 " : estado.hechas[i] ? "✓ " : "• ") + (i + 1) + ". " + nombreEtapa(i) });
      m.disabled = bloqueada;
      if (i === actual) m.classList.add("actual");
      m.addEventListener("click", function () { cerrarMenu(); irA(i); });
      lista.appendChild(el("li", null, [m]));
    })(i);

    var nav = $("#navegacion"), sig = $("#btn-siguiente"), atras = $("#btn-atras"), pista = $("#pista-nav");
    nav.classList.toggle("oculta", actual === 0);
    atras.disabled = actual === 0;
    if (actual === TOTAL - 1) { sig.style.visibility = "hidden"; pista.textContent = "Fin del recorrido ♥"; }
    else {
      sig.style.visibility = "";
      var lista2 = estado.hechas[actual];
      sig.disabled = !lista2;
      pista.textContent = lista2 ? "Siguiente: " + nombreEtapa(actual + 1) : (PISTAS[actual] || "Completa esta etapa para continuar");
    }
  }

  var galaxiaActiva = false;
  function mostrar(i) {
    if (i === actual) return;
    if (i > estado.alcanzada) i = estado.alcanzada;
    if (i !== 5) galaxiaActiva = false;
    etapas.forEach(function (s, j) { s.classList.toggle("activa", j === i); });
    actual = i;
    window.scrollTo(0, 0);
    if (!iniciadas[i] && INICIOS[i]) { iniciadas[i] = true; INICIOS[i](); }
    if (ALENTRAR[i]) ALENTRAR[i]();
    $("#btn-siguiente").classList.remove("brilla");
    pintarProgreso();
    var h = etapas[i].querySelector("h1, h2");
    if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
  }
  function irA(i) {
    if (i < 0 || i >= TOTAL || i > estado.alcanzada) return;
    if (location.hash !== "#etapa-" + (i + 1)) location.hash = "etapa-" + (i + 1);
    else mostrar(i);
  }
  window.addEventListener("hashchange", function () { mostrar(leerHash()); });
  function leerHash() { var m = /etapa-(\d+)/.exec(location.hash); return m ? Math.min(Math.max(parseInt(m[1], 10) - 1, 0), TOTAL - 1) : 0; }

  function completar(i, mensaje) {
    var nueva = !estado.hechas[i];
    estado.hechas[i] = true;
    if (i + 1 < TOTAL && estado.alcanzada < i + 1) estado.alcanzada = i + 1;
    guardar();
    if (i === actual) pintarProgreso();
    if (nueva && i > 0) {
      if (i + 1 < TOTAL) { toast(mensaje || ("¡Se reveló una nueva etapa: " + nombreEtapa(i + 1) + "!")); $("#btn-siguiente").classList.add("brilla"); }
      petalos();
    }
  }

  $("#btn-siguiente").addEventListener("click", function () { irA(actual + 1); });
  $("#btn-atras").addEventListener("click", function () { irA(actual - 1); });

  function abrirMenu() { $("#menu").hidden = false; $("#btn-menu").setAttribute("aria-expanded", "true"); var b = $("#menu-lista button:not(:disabled)"); if (b) b.focus(); }
  function cerrarMenu() { $("#menu").hidden = true; $("#btn-menu").setAttribute("aria-expanded", "false"); }
  $("#btn-menu").addEventListener("click", abrirMenu);
  $("#btn-cerrar-menu").addEventListener("click", function () { cerrarMenu(); $("#btn-menu").focus(); });
  $("#menu").addEventListener("click", function (e) { if (e.target.id === "menu") cerrarMenu(); });

  /* ================= Utilidades visuales ================= */
  var toastT;
  function toast(t) {
    var e = $("#toast"); e.textContent = t; e.classList.add("ver");
    clearTimeout(toastT); toastT = setTimeout(function () { e.classList.remove("ver"); }, 3600);
  }
  function petalos() {
    if (reducido) return;
    var colores = ["#ec95b3", "#f9cddd", "#c4e5f7", "#ffffff", "#7cc3e8"];
    for (var i = 0; i < 22; i++) {
      var p = el("span", { "class": "petalo" });
      p.style.left = Math.random() * 100 + "vw";
      p.style.background = colores[i % colores.length];
      p.style.animationDuration = (3 + Math.random() * 2.5) + "s";
      p.style.animationDelay = Math.random() * .8 + "s";
      document.body.appendChild(p);
      setTimeout(function (p) { p.remove(); }.bind(null, p), 7000);
    }
  }

  var modalAlCerrar = null, focoPrevio = null;
  function abrirModal(titulo, texto, opts) {
    opts = opts || {};
    focoPrevio = document.activeElement;
    $("#modal-titulo").textContent = titulo;
    $("#modal-texto").textContent = texto;
    $("#modal-caja").classList.toggle("es-carta", !!opts.carta);
    var ilu = $("#modal-ilustracion"); ilu.innerHTML = "";
    if (opts.imagen) ilu.appendChild(el("img", { src: opts.imagen, alt: opts.alt || "" }));
    else if (opts.svg) ilu.innerHTML = opts.svg;
    $("#modal-cerrar").textContent = opts.boton || "Guardar en mi corazón";
    modalAlCerrar = opts.alCerrar || null;
    $("#modal").hidden = false;
    $("#modal-caja").scrollTop = 0;
    $("#modal-cerrar").focus({ preventScroll: true });
  }
  function cerrarModal() {
    $("#modal").hidden = true;
    var f = modalAlCerrar; modalAlCerrar = null;
    if (f) f();
    if (focoPrevio && focoPrevio.focus) focoPrevio.focus({ preventScroll: true });
  }
  $("#modal-cerrar").addEventListener("click", cerrarModal);
  $("#modal").addEventListener("click", function (e) { if (e.target.id === "modal") cerrarModal(); });

  /* ================= Visor de fotos ================= */
  var visorLista = [], visorI = 0;
  function abrirVisor(lista, i) {
    visorLista = lista; visorI = i; focoPrevio = document.activeElement;
    $("#visor").hidden = false; pintarVisor(); $("#visor-cerrar").focus();
    document.body.style.overflow = "hidden";
  }
  function pintarVisor() {
    var n = visorLista[visorI], img = $("#visor-img");
    img.src = foto(n); img.alt = textoDeFoto(n) || "Foto de nuestros recuerdos";
    $("#visor-texto").textContent = (textoDeFoto(n) || "") + "  ·  " + (visorI + 1) + "/" + visorLista.length;
    $("#visor-ant").hidden = $("#visor-sig").hidden = visorLista.length < 2;
  }
  function moverVisor(d) { visorI = (visorI + d + visorLista.length) % visorLista.length; pintarVisor(); }
  function cerrarVisor() { $("#visor").hidden = true; document.body.style.overflow = ""; if (focoPrevio && focoPrevio.focus) focoPrevio.focus({ preventScroll: true }); }
  $("#visor-cerrar").addEventListener("click", cerrarVisor);
  $("#visor-ant").addEventListener("click", function () { moverVisor(-1); });
  $("#visor-sig").addEventListener("click", function () { moverVisor(1); });
  $("#visor").addEventListener("click", function (e) { if (e.target.id === "visor") cerrarVisor(); });
  var tx = null;
  $("#visor").addEventListener("touchstart", function (e) { tx = e.touches[0].clientX; }, { passive: true });
  $("#visor").addEventListener("touchend", function (e) {
    if (tx === null) return; var dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 50) moverVisor(dx < 0 ? 1 : -1);
  });
  document.addEventListener("keydown", function (e) {
    if (!$("#visor").hidden) {
      if (e.key === "Escape") cerrarVisor();
      else if (e.key === "ArrowLeft") moverVisor(-1);
      else if (e.key === "ArrowRight") moverVisor(1);
    } else if (!$("#modal").hidden && e.key === "Escape") cerrarModal();
    else if (!$("#menu").hidden && e.key === "Escape") cerrarMenu();
  });

  /* ================= Música ================= */
  var audio = $("#audio"), sonando = false, modoSintetico = false, volumen = 0.5;
  var ctx = null, maestro = null, timerMusica = null, siguienteNota = 0, pasoMelodia = 0, tiempoTotal = 0;
  var MELODIA = [[76,1],[79,1],[84,1],[83,1],[81,1],[79,1],[76,2],[77,1],[81,1],[86,1],[84,1],[83,1],[79,1],[null,2],
                 [76,1],[79,1],[84,1],[83,1],[81,1],[84,1],[88,1],[86,1],[84,1],[83,1],[81,1],[79,1],[84,4]];
  var ACORDES = [[48,55,64],[45,52,60],[50,57,65],[43,50,59],[48,55,64],[45,52,60],[41,48,57],[48,55,64]];
  var BPM = 84;
  function frec(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function nota(m, t, dur, vol) {
    var o = ctx.createOscillator(), o2 = ctx.createOscillator(), gn = ctx.createGain(), g2 = ctx.createGain();
    o.type = "sine"; o2.type = "triangle";
    o.frequency.value = frec(m); o2.frequency.value = frec(m) * 2; g2.gain.value = 0.15;
    o.connect(gn); o2.connect(g2); g2.connect(gn); gn.connect(maestro);
    gn.gain.setValueAtTime(0.0001, t);
    gn.gain.exponentialRampToValueAtTime(vol, t + 0.02);
    gn.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.start(t); o2.start(t); o.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
  }
  function programar() {
    var tb = 60 / BPM;
    while (siguienteNota < ctx.currentTime + 0.6) {
      var n = MELODIA[pasoMelodia];
      if (tiempoTotal % 4 === 0) {
        var ac = ACORDES[(tiempoTotal / 4) % ACORDES.length];
        ac.forEach(function (m, i) { nota(m, siguienteNota + i * tb * 0.5, tb * 3, 0.06); });
      }
      if (n[0] !== null) nota(n[0], siguienteNota, tb * Math.max(n[1], 1.5) * 1.4, 0.12);
      siguienteNota += n[1] * tb; tiempoTotal += n[1];
      pasoMelodia = (pasoMelodia + 1) % MELODIA.length;
      if (pasoMelodia === 0) { tiempoTotal = 0; siguienteNota += tb; }
    }
  }
  function iniciarSintetico() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) { toast("Tu navegador no puede reproducir música aquí."); detener(); return; }
    if (!ctx) { ctx = new AC(); maestro = ctx.createGain(); maestro.connect(ctx.destination); }
    ctx.resume();
    maestro.gain.value = volumen * 0.9;
    modoSintetico = true; pasoMelodia = 0; tiempoTotal = 0; siguienteNota = ctx.currentTime + 0.1;
    programar(); timerMusica = setInterval(programar, 200);
  }
  function detener() {
    sonando = false; audio.pause();
    if (timerMusica) { clearInterval(timerMusica); timerMusica = null; }
    if (ctx) ctx.suspend();
    pintarMusica();
  }
  function pintarMusica() {
    $("#btn-musica").setAttribute("aria-pressed", sonando ? "true" : "false");
    $("#musica-estado").textContent = sonando ? "Pausar música" : "Música";
    $("#btn-musica").setAttribute("aria-label", sonando ? "Pausar música" : "Reproducir música");
  }
  $("#btn-musica").addEventListener("click", function () {
    if (sonando) { detener(); return; }
    sonando = true; pintarMusica();
    if (modoSintetico) { iniciarSintetico(); return; }
    if (!audio.getAttribute("src")) audio.src = D.cancion || "musica/cancion.mp3";
    audio.volume = volumen;
    var p = audio.play();
    if (p && p.catch) p.catch(function () { if (sonando) { toast("Sonando una melodía de cajita musical ♪"); iniciarSintetico(); } });
  });
  audio.addEventListener("error", function () { if (sonando && !modoSintetico) { toast("Sonando una melodía de cajita musical ♪"); iniciarSintetico(); } });
  $("#volumen").addEventListener("input", function () {
    volumen = parseFloat(this.value); audio.volume = volumen;
    if (maestro) maestro.gain.value = volumen * 0.9;
  });

  /* ================= Avisos para el autor ================= */
  (function () {
    if (!D.mostrarAvisos) return;
    var falta = [];
    if (!D.firma) falta.push("Tu firma (firma)");
    if (!D.fechaInicio) falta.push("Opcional: el día en que empezaron (fechaInicio), para el contador de días");
    if (!D.comoNosConocimos) falta.push("Opcional: cómo se conocieron (comoNosConocimos)");
    falta.push("Opcional: tu canción en musica/cancion.mp3 (si no, suena una cajita musical)");
    var a = $("#avisos");
    a.innerHTML = "<strong>Nota solo para ti (Heidi no debe ver esto): completa en datos.js y luego pon mostrarAvisos: false</strong>";
    var ul = el("ul"); falta.forEach(function (f) { ul.appendChild(el("li", { texto: f })); }); a.appendChild(ul);
    a.appendChild(el("button", { texto: "Ocultar por ahora", onclick: function () { a.hidden = true; } }));
    a.hidden = false;
  })();

  /* ================= 0 · Bienvenida ================= */
  function firma() { return D.firma || "Tu novio, que te ama"; }
  function initBienvenida() {
    $("#nombre-titulo").textContent = D.nombre;
    $("#saludo").textContent = D.bienvenida.saludo;
    $("#mensaje-bienvenida").textContent = D.bienvenida.mensaje;
    if (D.fechaInicio) {
      var ini = new Date(D.fechaInicio.length > 10 ? D.fechaInicio : D.fechaInicio + "T00:00:00");
      if (!isNaN(ini)) {
        var dias = Math.floor((Date.now() - ini.getTime()) / 86400000);
        var MESES_N = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
        var desde = "Novios desde el " + ini.getDate() + " de " + MESES_N[ini.getMonth()] + " de " + ini.getFullYear();
        if (dias >= 0) { var c = $("#contador"); c.textContent = desde + " · " + (dias === 1 ? "1 día" : dias + " días") + " a tu lado ♥"; c.hidden = false; }
      }
    }
    var b = $("#btn-empezar");
    if (estado.alcanzada > 1) b.textContent = "Continuar nuestro recorrido";
    b.addEventListener("click", function () {
      if (estado.alcanzada < 1) { estado.alcanzada = 1; guardar(); }
      irA(estado.alcanzada > 1 ? estado.alcanzada : 1);
    });
  }

  /* ================= 1 · Historia ================= */
  function initHistoria() {
    var ol = $("#linea-tiempo");
    var caps = D.capitulos.slice();
    if (D.comoNosConocimos) caps.unshift({ mes: "El comienzo", titulo: "Cómo nos conocimos", texto: D.comoNosConocimos, fotos: [] });
    caps.forEach(function (c) {
      var fotos = el("div", { "class": "hito-fotos" });
      c.fotos.slice(0, 4).forEach(function (f, i) {
        fotos.appendChild(el("button", { "aria-label": "Ver foto: " + (textoDeFoto(f) || c.titulo), onclick: function () { abrirVisor(c.fotos, i); } }, [imgMini(f, textoDeFoto(f))]));
      });
      ol.appendChild(el("li", { "class": "hito" }, [
        el("span", { "class": "mes", texto: c.mes }),
        el("h3", { texto: c.titulo }),
        el("p", { texto: c.texto }),
        c.fotos.length ? fotos : null,
      ]));
    });
    var hitos = $$(".hito", ol);
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("visto"); io.unobserve(e.target); } }); }, { threshold: .12 });
      hitos.forEach(function (h) { io.observe(h); });
      var fin = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { completar(1); fin.disconnect(); } });
      fin.observe($("#fin-historia"));
    } else { hitos.forEach(function (h) { h.classList.add("visto"); }); completar(1); }
  }

  /* ================= 2 · Galería ================= */
  function initGaleria() {
    var MESES = [["todas", "Todas"], ["sep", "Septiembre"], ["oct", "Octubre"], ["nov", "Noviembre"], ["dic", "Diciembre"], ["mas", "Más"]];
    var filtros = $("#filtros"), gal = $("#galeria"), filtro = "todas";
    MESES.forEach(function (m) {
      if (m[0] !== "todas" && !D.fotos.some(function (f) { return f.mes === m[0]; })) return;
      filtros.appendChild(el("button", { "data-f": m[0], "aria-pressed": m[0] === "todas" ? "true" : "false", texto: m[1], onclick: function () {
        filtro = m[0]; $$("button", filtros).forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-f") === filtro ? "true" : "false"); }); pintar();
      } }));
    });
    function pintar() {
      gal.innerHTML = "";
      var lista = D.fotos.filter(function (f) { return filtro === "todas" || f.mes === filtro; });
      var nombres = lista.map(function (f) { return f.archivo; });
      lista.forEach(function (f, i) {
        gal.appendChild(el("button", { "aria-label": "Abrir foto: " + f.texto, onclick: function () { abrirVisor(nombres, i); } }, [
          imgMini(f.archivo, f.texto), el("span", { "class": "pie", texto: f.texto }),
        ]));
      });
    }
    pintar();
    var vids = $("#videos");
    (D.videos || []).forEach(function (v) {
      vids.appendChild(el("figure", null, [
        el("video", { src: "videos/" + v.archivo + "#t=0.5", controls: "", preload: "metadata", playsinline: "", "aria-label": "Video: " + v.texto }),
        el("figcaption", { texto: v.texto }),
      ]));
    });
    if (!D.videos || !D.videos.length) $(".bloque-videos").hidden = true;
    completar(2);
  }

  /* ================= 3 · Quiz ================= */
  function initQuiz() {
    var caja = $("#quiz"), i = 0, puntos = 0, LETRAS = "ABCDEF";
    function pregunta() {
      var q = D.quiz[i];
      caja.innerHTML = "";
      var barra = el("div", { "class": "barra-quiz" }, [el("span")]);
      barra.firstChild.style.width = (i / D.quiz.length * 100) + "%";
      var fb = el("p", { "class": "feedback" });
      var sig = el("button", { "class": "btn", texto: i + 1 < D.quiz.length ? "Siguiente pregunta" : "Ver resultado", onclick: function () { i++; if (i < D.quiz.length) pregunta(); else final(); } });
      sig.hidden = true;
      var ops = el("div", { "class": "opciones" });
      q.o.forEach(function (txt, j) {
        ops.appendChild(el("button", { texto: txt, "data-letra": LETRAS[j], onclick: function () {
          var ok = q.todas || j === q.correcta;
          if (ok) puntos++;
          $$("button", ops).forEach(function (b, k) { b.disabled = true; if (q.todas || k === q.correcta) b.classList.add("bien"); });
          if (!ok) this.classList.add("mal");
          fb.textContent = ok ? q.bien : (q.mal || "Casi.");
          sig.hidden = false; sig.focus({ preventScroll: true });
          sig.scrollIntoView({ block: "nearest", behavior: reducido ? "auto" : "smooth" });
        } }));
      });
      var cuerpo = el("div", { "class": "quiz-cuerpo" }, [
        barra,
        el("p", { "class": "contador-p", texto: "Pregunta " + (i + 1) + " de " + D.quiz.length }),
        el("h3", { texto: q.p }), ops, fb, el("div", { "class": "acciones-quiz" }, [sig]),
      ]);
      var tarjeta = el("div", { "class": "quiz-tarjeta" });
      if (q.img) tarjeta.appendChild(el("figure", { "class": "quiz-foto" }, [el("img", { src: q.img, alt: q.alt || "" })]));
      else tarjeta.style.gridTemplateColumns = "1fr";
      tarjeta.appendChild(cuerpo);
      caja.appendChild(tarjeta);
    }
    function final() {
      caja.innerHTML = "";
      var total = D.quiz.length;
      var msg = puntos === total ? "¡Perfecto! Nos conoces de memoria." : puntos >= total * 0.6 ? "¡Muy bien! Me conoces más de lo que crees." : "No importa el puntaje: lo importante es que lo jugaste conmigo.";
      caja.appendChild(el("div", { "class": "quiz-final" }, [
        el("p", { "class": "pre", texto: "Tu resultado" }),
        el("p", { "class": "grande-num", texto: puntos + "/" + total }),
        el("p", { texto: msg }),
        el("button", { "class": "btn suave", texto: "Jugar otra vez", onclick: function () { i = 0; puntos = 0; pregunta(); } }),
      ]));
      completar(3);
    }
    pregunta();
  }

  /* ================= 4 · Memoria ================= */
  function initMemoria() {
    var tablero = $("#memoria"), estadoTxt = $("#memoria-estado"), msgs = $("#memoria-mensajes");
    var abiertas = [], bloqueo = false, parejas = 0, intentos = 0;
    function iniciar() {
      tablero.innerHTML = ""; msgs.innerHTML = ""; parejas = 0; intentos = 0; abiertas = []; bloqueo = false;
      msgs.appendChild(el("p", { "class": "mensajes-vacio", texto: "Aquí irán apareciendo los mensajes que descubras." }));
      barajar(D.tarjetas.concat(D.tarjetas)).forEach(function (t, idx) {
        var b = el("button", { "class": "carta-m", "aria-label": "Carta " + (idx + 1) + ", boca abajo" }, [
          el("span", { "class": "giro" }, [
            el("span", { "class": "cara dorso" }),
            el("span", { "class": "cara frente" }, [el("img", { src: t.img, alt: "" })]),
          ]),
        ]);
        b.addEventListener("click", function () { voltear(b, t); });
        tablero.appendChild(b);
      });
      actualizar();
    }
    function actualizar() { estadoTxt.textContent = "Parejas: " + parejas + " de " + D.tarjetas.length + " · Intentos: " + intentos; }
    function voltear(b, t) {
      if (bloqueo || b.classList.contains("volteada") || b.classList.contains("pareja")) return;
      b.classList.add("volteada"); b.setAttribute("aria-label", "Carta: " + (t.alt || t.icono));
      abiertas.push({ b: b, t: t });
      if (abiertas.length < 2) return;
      intentos++;
      var a = abiertas[0], c = abiertas[1]; abiertas = [];
      if (a.t.icono === c.t.icono) {
        a.b.classList.add("pareja"); c.b.classList.add("pareja");
        a.b.disabled = c.b.disabled = true;
        parejas++;
        var vacio = $(".mensajes-vacio", msgs); if (vacio) vacio.remove();
        msgs.appendChild(el("p", { "class": "mensaje-m" }, [el("img", { src: t.img, alt: "" }), el("span", { texto: t.mensaje })]));
        if (parejas === D.tarjetas.length) {
          estadoTxt.textContent = "¡Encontraste todas las parejas en " + intentos + " intentos!";
          msgs.appendChild(el("button", { "class": "btn suave", texto: "Jugar otra vez", onclick: iniciar }));
          completar(4);
          return;
        }
      } else {
        bloqueo = true;
        setTimeout(function () {
          [a, c].forEach(function (x) { x.b.classList.remove("volteada"); x.b.setAttribute("aria-label", "Carta boca abajo"); });
          bloqueo = false;
        }, 950);
      }
      actualizar();
    }
    iniciar();
  }

  /* ================= 5 · Galaxia ================= */
  var galaxiaAnim = null, corazonProgreso = -1;
  var ALENTRAR = { 9: function () { petalos(); } };

  // Constelaciones (posiciones aproximadas de sus estrellas principales, en un recuadro 0..1)
  var CONSTELACIONES = {
    geminis: {
      e: [[.30, .06, 1.7], [.57, .10, 2], [.27, .30, 1], [.22, .52, 1], [.13, .80, 1.2], [.33, .62, .9], [.39, .88, 1], [.56, .34, 1], [.62, .58, 1.1], [.75, .86, 1.2], [.71, .64, .9], [.07, .34, .9], [.83, .30, .9]],
      l: [[0, 2], [2, 3], [3, 4], [3, 5], [5, 6], [1, 7], [7, 8], [8, 9], [8, 10], [2, 11], [7, 12], [2, 7]],
    },
    escorpio: {
      e: [[.86, .06, 1], [.93, .17, 1.1], [.88, .29, 1], [.76, .20, 1.2], [.64, .31, 2.1, "#ff8fa8"], [.56, .41, 1], [.50, .53, 1], [.46, .65, 1], [.42, .77, 1], [.34, .87, 1], [.22, .91, 1.1], [.12, .85, 1.2], [.14, .73, 1.4]],
      l: [[0, 3], [1, 3], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12]],
    },
  };
  function constelacionSVG(id) {
    var c = CONSTELACIONES[id], s = '<svg viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="gSv"><stop offset="0" stop-color="#3a1030"/><stop offset="1" stop-color="#0b0512"/></radialGradient></defs><circle cx="50" cy="50" r="50" fill="url(#gSv)"/>';
    c.l.forEach(function (l) { var a = c.e[l[0]], b = c.e[l[1]]; s += '<line x1="' + (10 + a[0] * 80) + '" y1="' + (10 + a[1] * 80) + '" x2="' + (10 + b[0] * 80) + '" y2="' + (10 + b[1] * 80) + '" stroke="#f9b8d0" stroke-opacity=".55" stroke-width=".8"/>'; });
    c.e.forEach(function (e) { s += '<circle cx="' + (10 + e[0] * 80) + '" cy="' + (10 + e[1] * 80) + '" r="' + (1 + e[2]) + '" fill="' + (e[3] || "#fff") + '" style="filter:drop-shadow(0 0 2px #ffc4da)"/>'; });
    return s + "</svg>";
  }

/* ---------- Texturas de la galaxia: se pintan una sola vez, en un momento libre ---------- */
  function brillo(r, color) {
    var cv = document.createElement("canvas"); cv.width = cv.height = r * 2;
    var g = cv.getContext("2d"), gr = g.createRadialGradient(r, r, 0, r, r, r);
    gr.addColorStop(0, "rgba(" + color + ",1)"); gr.addColorStop(.18, "rgba(" + color + ",.55)"); gr.addColorStop(.5, "rgba(" + color + ",.12)"); gr.addColorStop(1, "rgba(" + color + ",0)");
    g.fillStyle = gr; g.fillRect(0, 0, r * 2, r * 2);
    return cv;
  }
  var TEX = { blanco: brillo(32, "255,244,250"), rosa: brillo(32, "255,120,180"), gal: null, cielo: null, movil: null, neb: null, lista: false };
  var SPR_BLANCO = TEX.blanco, SPR_ROSA = TEX.rosa;

  function crearGalaxia(S) {
    var cv = document.createElement("canvas"); cv.width = cv.height = S;
    var g = cv.getContext("2d"), c = S / 2, R = S * .48, rnd = semilla(301053), k = S / 1600;
    function gauss() { return (rnd() + rnd() + rnd() + rnd() - 2) * 1.73; }
    var B = .27, R0 = R * .055;
    function brazo(r, n) { return n * Math.PI + Math.log(Math.max(r, R0) / R0) / B; }
    g.globalCompositeOperation = "lighter";
    var gr = g.createRadialGradient(c, c, 0, c, c, R);
    gr.addColorStop(0, "rgba(255,220,236,.55)"); gr.addColorStop(.1, "rgba(255,150,196,.3)"); gr.addColorStop(.32, "rgba(214,84,152,.13)"); gr.addColorStop(.7, "rgba(130,42,112,.05)"); gr.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = gr; g.fillRect(0, 0, S, S);
    var N = Math.round(S * S / 55), i, r, th, t, q, col, a, sz;
    var COLORES = ["255,234,218", "255,214,228", "205,222,255", "255,162,206", "242,112,178", "255,228,238"], grupos = COLORES.map(function () { return []; });
    for (i = 0; i < N; i++) {
      var enBrazo = rnd() < .74;
      r = R * Math.min(1, -Math.log(1 - rnd() * .995) / 3.1);
      t = r / R;
      th = enBrazo ? brazo(r, i % 2) + gauss() * (.2 + .32 * (1 - t)) : rnd() * Math.PI * 2;
      q = rnd();
      col = t < .11 ? (q < .5 ? 0 : 1) : q < .1 ? 2 : q < .52 ? 3 : q < .8 ? 4 : 5;
      a = (enBrazo ? .55 : .28) * (.3 + rnd() * .7) * (1 - t * .5);
      sz = (rnd() < .05 ? 2.4 : 1.15) * k;
      grupos[col].push(c + Math.cos(th) * r, c + Math.sin(th) * r, sz, a);
    }
    grupos.forEach(function (gp, n) {
      g.fillStyle = "rgb(" + COLORES[n] + ")";
      for (var j = 0; j < gp.length; j += 4) { g.globalAlpha = gp[j + 3]; g.fillRect(gp[j], gp[j + 1], gp[j + 2], gp[j + 2]); }
    });
    g.globalAlpha = 1;
    // nubes de gas rosado donde nacen estrellas
    for (i = 0; i < 220; i++) {
      r = R * (.16 + rnd() * .8); th = brazo(r, i % 2) + gauss() * .1;
      sz = (5 + rnd() * 14) * k;
      g.globalAlpha = .25 + rnd() * .4;
      g.drawImage(rnd() < .8 ? SPR_ROSA : SPR_BLANCO, c + Math.cos(th) * r - sz, c + Math.sin(th) * r - sz, sz * 2, sz * 2);
    }
    g.globalAlpha = 1;
    // polvo oscuro siguiendo el borde interno de los brazos
    var polvo = document.createElement("canvas"); polvo.width = polvo.height = S;
    var pg = polvo.getContext("2d"); pg.fillStyle = "rgb(28,6,22)";
    for (i = 0; i < N / 5; i++) {
      r = R * (.07 + Math.pow(rnd(), .85) * .78); th = brazo(r, i % 2) - .34 + gauss() * .08;
      sz = (2 + rnd() * 5) * k;
      pg.globalAlpha = .05 + rnd() * .08;
      pg.fillRect(c + Math.cos(th) * r, c + Math.sin(th) * r, sz, sz);
    }
    g.globalCompositeOperation = "source-over";
    if ("filter" in g) g.filter = "blur(" + (1.6 * k).toFixed(1) + "px)";
    g.drawImage(polvo, 0, 0);
    if ("filter" in g) g.filter = "none";
    // núcleo
    g.globalCompositeOperation = "lighter";
    gr = g.createRadialGradient(c, c, 0, c, c, R * .17);
    gr.addColorStop(0, "rgba(255,255,255,.95)"); gr.addColorStop(.22, "rgba(255,238,244,.72)"); gr.addColorStop(.6, "rgba(255,170,206,.24)"); gr.addColorStop(1, "rgba(255,120,180,0)");
    g.fillStyle = gr; g.fillRect(0, 0, S, S);
    return cv;
  }

  function crearCielo(Q, neb) {
    var cv = document.createElement("canvas"); cv.width = cv.height = Q;
    var g = cv.getContext("2d"), c = Q / 2, rnd = semilla(2105), k = Q / 2400, i, x, y, r;
    var gr = g.createRadialGradient(c, c, 0, c, c, c);
    gr.addColorStop(0, "#1e0b26"); gr.addColorStop(.45, "#12071a"); gr.addColorStop(1, "#05020a");
    g.fillStyle = gr; g.fillRect(0, 0, Q, Q);
    g.globalCompositeOperation = "lighter";
    var NUBES = ["255,92,160", "255,92,160", "214,96,220", "255,150,190", "120,140,255"];
    for (i = 0; i < 30; i++) {
      x = rnd() * Q; y = rnd() * Q; r = Q * (.05 + rnd() * .16);
      gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, "rgba(" + NUBES[i % NUBES.length] + "," + (.03 + rnd() * .05).toFixed(3) + ")"); gr.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2);
    }
    if (neb && neb.naturalWidth) {
      g.save();
      if ("filter" in g) g.filter = "hue-rotate(-38deg) saturate(1.15)";
      [[.2, .22, .34, .5], [.78, .7, .26, -.9], [.7, .18, .18, 2.2]].forEach(function (p) {
        var w = Math.round(Q * p[2]), h = Math.round(w * neb.naturalHeight / neb.naturalWidth);
        // la foto se desvanece en los bordes para que no se note el recuadro
        var tmp = document.createElement("canvas"); tmp.width = w; tmp.height = h;
        var t = tmp.getContext("2d"); t.drawImage(neb, 0, 0, w, h);
        t.globalCompositeOperation = "destination-in";
        t.translate(w / 2, h / 2); t.scale(1, h / w);
        var m = t.createRadialGradient(0, 0, 0, 0, 0, w / 2);
        m.addColorStop(0, "rgba(0,0,0,1)"); m.addColorStop(.55, "rgba(0,0,0,.6)"); m.addColorStop(1, "rgba(0,0,0,0)");
        t.fillStyle = m; t.fillRect(-w / 2, -w / 2, w, w);
        g.save(); g.translate(Q * p[0], Q * p[1]); g.rotate(p[3]); g.globalAlpha = .2;
        g.drawImage(tmp, -w / 2, -h / 2, w, h); g.restore();
      });
      g.restore();
    }
    var N = Math.round(Q * Q / 650);
    var COL = ["255,200,222", "200,215,255", "255,250,252"], gr2 = [[], [], []];
    for (i = 0; i < N; i++) {
      var m = Math.pow(rnd(), 3.2);
      var col = rnd() < .2 ? 0 : rnd() < .15 ? 1 : 2;
      var s = (.6 + m * 1.6) * k * 1.4;
      gr2[col].push(rnd() * Q, rnd() * Q, s, .18 + m * .82);
    }
    gr2.forEach(function (gp, n) {
      g.fillStyle = "rgb(" + COL[n] + ")";
      for (var j = 0; j < gp.length; j += 4) { g.globalAlpha = gp[j + 3]; g.fillRect(gp[j], gp[j + 1], gp[j + 2], gp[j + 2]); }
    });
    g.globalAlpha = 1;
    for (i = 0; i < 46; i++) {
      x = rnd() * Q; y = rnd() * Q; r = (6 + rnd() * 10) * k * 1.4;
      g.globalAlpha = .7; g.drawImage(rnd() < .45 ? SPR_ROSA : SPR_BLANCO, x - r, y - r, r * 2, r * 2);
      g.globalAlpha = .35; g.strokeStyle = "rgba(255,236,246,1)"; g.lineWidth = .7 * k * 1.4;
      g.beginPath(); g.moveTo(x - r * 1.6, y); g.lineTo(x + r * 1.6, y); g.moveTo(x, y - r * 1.6); g.lineTo(x, y + r * 1.6); g.stroke();
    }
    g.globalAlpha = 1;
    return cv;
  }

  // Prepara las texturas antes de llegar a la galaxia, cuando el navegador está libre
  function prepararTexturas(listo) {
    var movil = (document.documentElement.clientWidth || window.innerWidth) < 700;
    if (TEX.lista && TEX.movil === movil) { if (listo) listo(); return; }
    function pintar() {
      if (TEX.lista && TEX.movil === movil) { if (listo) listo(); return; }
      if (!TEX.gal || TEX.movil !== movil) TEX.gal = crearGalaxia(movil ? 1200 : 1800);
      TEX.cielo = crearCielo(movil ? 1700 : 2400, TEX.neb);
      TEX.movil = movil; TEX.lista = true;
      if (listo) listo();
    }
    if (TEX.neb !== null) { pintar(); return; }
    (TEX.esperan = TEX.esperan || []).push(pintar);
    if (TEX.esperan.length > 1) return;
    var neb = new Image();
    function seguir(ok) { TEX.neb = ok ? neb : false; var l = TEX.esperan; TEX.esperan = null; l.forEach(function (f) { f(); }); }
    neb.onload = function () { seguir(true); };
    neb.onerror = function () { seguir(false); };
    neb.src = "imagenes/nebulosa-laguna.jpg";
  }
  function prepararEnReposo() {
    if (TEX.lista) return;
    var ric = window.requestIdleCallback || function (f) { return setTimeout(f, 200); };
    ric(function () { prepararTexturas(); }, { timeout: 2500 });
  }

  function initGalaxia() {
    var etapa = $(".etapa-galaxia"), cont = $("#galaxia"), canvas = $("#cielo"), c2 = canvas.getContext("2d");
    var capa = $("#planetas"), capaE = $("#estrellas-msg"), capaC = $("#constelaciones"), burbuja = $("#burbuja");
    var visitados = {}, signosVistos = {};
    try { visitados = JSON.parse(localStorage.getItem(CLAVE + "-planetas")) || {}; } catch (e) {}

    var SPR_BLANCO = TEX.blanco, SPR_ROSA = TEX.rosa;

    /* ---------- Cuerpos que giran alrededor del centro ---------- */
    var cuerpos = [], sol = null;
    var ORBITA = { mar: .36, peonia: .5, patitas: .64, aguaje: .79, tacacho: .93 };
    var TAM = { sol: 124, mar: 76, peonia: 70, patitas: 66, aguaje: 58, tacacho: 52 };
    var BRILLO = { sol: "rgba(255,160,190,.9)", mar: "rgba(140,200,255,.55)", peonia: "rgba(255,170,205,.75)", patitas: "rgba(255,220,200,.5)", aguaje: "rgba(255,140,120,.5)", tacacho: "rgba(255,200,160,.5)" };
    var CORTOS = { sol: "Sol", mar: "Mar Celeste", peonia: "Peonía", patitas: "Patitas", aguaje: "Aguaje", tacacho: "Tacacho" };
    function periodo(f) { return 34 * Math.pow(f / .36, 1.5); }

    D.galaxia.planetas.forEach(function (p, i) {
      var b = el("button", { "class": "planeta" + (visitados[p.id] ? " visitado" : "") + (p.id === "sol" ? " es-sol" : ""), "aria-label": p.nombre + (p.alt ? ". " + p.alt : "") });
      if (p.id === "peonia") b.appendChild(el("span", { "class": "anillo atras" }));
      var esfera = el("span", { "class": "esfera" }, [el("img", { src: p.img, alt: "" })]);
      if (p.id !== "sol") esfera.appendChild(el("span", { "class": "luz" }));
      b.appendChild(esfera);
      if (p.id === "peonia") b.appendChild(el("span", { "class": "anillo frente" }));
      b.appendChild(el("span", { "class": "etiqueta", texto: CORTOS[p.id] || p.nombre }));
      b.style.setProperty("--brillo", BRILLO[p.id] || "rgba(255,190,220,.6)");
      b.addEventListener("click", function () {
        visitados[p.id] = true; b.classList.add("visitado");
        try { localStorage.setItem(CLAVE + "-planetas", JSON.stringify(visitados)); } catch (e) {}
        abrirModal(p.nombre, p.mensaje, { imagen: p.img, alt: p.alt, alCerrar: revisar });
      });
      capa.appendChild(b);
      var o = { el: b, luz: esfera.querySelector(".luz"), tam: TAM[p.id] || 60 };
      if (p.id === "sol") sol = o;
      else { var f = ORBITA[p.id] || (.4 + i * .1); o.f = f; o.w = Math.PI * 2 / periodo(f); o.th = i * 1.37 + .5; cuerpos.push(o); }
    });

    var ORB_E = [.29, .43, .57, .71, .86, 1.0, 1.05, .97];
    D.galaxia.estrellas.forEach(function (txt, i) {
      var s = el("button", { "class": "estrella-msg", "aria-label": "Estrella brillante " + (i + 1), html: DESTELLO });
      s.style.setProperty("--ret", (i * .41) + "s");
      var f = ORB_E[i % ORB_E.length];
      var o = { el: s, f: f, w: Math.PI * 2 / periodo(f) * .9, th: i * 2.4 + 1.1, tam: 34, estrella: true };
      s.addEventListener("click", function (e) {
        e.stopPropagation(); s.classList.add("vista");
        burbuja.textContent = txt; burbuja.hidden = false; o.burbuja = true;
        cuerpos.forEach(function (x) { x.burbuja = false; }); o.burbuja = true;
        colocarBurbuja();
        clearTimeout(burbuja._t); burbuja._t = setTimeout(function () { burbuja.hidden = true; o.burbuja = false; }, 4500);
      });
      capaE.appendChild(s);
      cuerpos.push(o);
    });
    function colocarBurbuja() {
      var o = cuerpos.filter(function (x) { return x.burbuja; })[0]; if (!o) return;
      var abajo = o.y < 120;
      burbuja.style.left = Math.min(Math.max(o.x, 130), cw - 130) + "px";
      burbuja.style.top = (abajo ? o.y + 28 : o.y - 6) + "px";
      burbuja.style.transform = abajo ? "translate(-50%, 0)" : "";
    }
    cont.addEventListener("click", function (e) { if (e.target === cont) burbuja.hidden = true; });

    // Constelaciones de nuestros signos
    var signos = (D.galaxia.signos || []).map(function (sg) {
      var b = el("button", { "class": "constelacion", "aria-label": "Constelación de " + sg.nombre + ", el signo de " + sg.quien }, [
        el("span", { "class": "etiqueta", texto: sg.nombre + " · " + sg.quien }),
      ]);
      b.addEventListener("click", function () {
        signosVistos[sg.id] = true; b.classList.add("visitado");
        abrirModal(sg.nombre + ", signo de " + sg.elemento, sg.mensaje, { svg: constelacionSVG(sg.id), alCerrar: function () {
          if (signos.every(function (x) { return signosVistos[x.sg.id]; }) && !signos.juntos) {
            signos.juntos = performance.now();
            if (D.galaxia.signosJuntos) toast(D.galaxia.signosJuntos);
          }
        } });
      });
      capaC.appendChild(b);
      return { sg: sg, el: b, x: 0, y: 0, t: 0 };
    });

    /* ---------- Medidas ---------- */
    var EW = 0, EH = 0, cw = 0, ch = 0, gx = 0, gy = 0, A = 300, TILT = .42, PA = -.1, RG = 600, DC = 900, dpr = 1, movil = false;
    var titilan = [];

    function medir() {
      EW = etapa.clientWidth; EH = etapa.offsetHeight;
      movil = EW < 700;
      dpr = Math.min(window.devicePixelRatio || 1, movil ? 1.5 : 2);
      canvas.width = Math.round(EW * dpr); canvas.height = Math.round(EH * dpr);
      var er = etapa.getBoundingClientRect(), gr = cont.getBoundingClientRect();
      cw = cont.clientWidth; ch = cont.clientHeight;
      gx = gr.left - er.left + cw / 2; gy = gr.top - er.top + ch / 2;
      TILT = movil ? .82 : .42;
      PA = movil ? 0 : -.1;
      A = Math.min(cw * (movil ? .46 : .4), ch * .4 / TILT);
      RG = Math.max(cw, ch) * (movil ? .66 : .52);
      DC = Math.hypot(Math.max(gx, EW - gx), Math.max(gy, EH - gy)) + 10;
      var esc = Math.max(.62, Math.min(1.05, cw / 900));
      sol.el.style.setProperty("--t", Math.round(sol.tam * esc) + "px");
      cuerpos.forEach(function (o) { o.el.style.setProperty("--t", Math.round(o.tam * (o.estrella ? Math.max(.85, esc) : esc)) + "px"); });
      var rnd = semilla(77); titilan = [];
      for (var i = 0; i < (movil ? 90 : 160); i++) titilan.push({ r: Math.sqrt(rnd()) * DC, a: rnd() * Math.PI * 2, f: rnd() * 6.3, v: .5 + rnd() * 1.4, s: .8 + rnd() * 1.4, rosa: rnd() < .35 });
      // constelaciones: arriba, a los lados
      var CS = movil ? Math.min(cw * .34, 140) : Math.min(cw * .15, 170);
      signos.forEach(function (s, i) {
        s.cs = CS;
        s.x = movil ? cw * (i ? .76 : .24) : cw * (i ? .9 : .1);
        s.y = movil ? CS * .5 + 4 : CS * .5 + 8;
        s.el.style.width = s.el.style.height = CS + "px";
        s.el.style.left = s.x + "px"; s.el.style.top = s.y + "px";
      });
    }

    /* ---------- Animación ---------- */
    var angGal = 0, angCielo = 0, vel = 1, ultimo = 0, pausa = false, foco = false, fugaz = null;
    [capa, capaE, capaC].forEach(function (c) {
      c.addEventListener("pointerover", function (e) { if (e.target.closest("button")) pausa = true; });
      c.addEventListener("pointerout", function () { pausa = false; });
    });
    cont.addEventListener("focusin", function () { foco = true; });
    cont.addEventListener("focusout", function () { foco = false; });

    function puntosCorazon() {
      var pts = [], k = Math.min(A / 30, ch / 36);
      for (var i = 0; i < 30; i++) {
        var t = i / 30 * Math.PI * 2;
        pts.push([gx + 16 * Math.pow(Math.sin(t), 3) * k, gy + 1.5 * k - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * k]);
      }
      return pts;
    }

    function dibujarConstelacion(s, ahora) {
      var c = CONSTELACIONES[s.sg.id], ox = gx - cw / 2 + s.x - s.cs / 2, oy = gy - ch / 2 + s.y - s.cs / 2, vista = signosVistos[s.sg.id];
      var g = c2;
      g.strokeStyle = vista ? "rgba(255,190,220,.75)" : "rgba(255,190,220,.38)"; g.lineWidth = vista ? 1.4 : 1;
      g.beginPath();
      c.l.forEach(function (l) { var a = c.e[l[0]], b = c.e[l[1]]; g.moveTo(ox + a[0] * s.cs, oy + a[1] * s.cs); g.lineTo(ox + b[0] * s.cs, oy + b[1] * s.cs); });
      g.stroke();
      c.e.forEach(function (e, i) {
        var tw = reducido ? 1 : .75 + .25 * Math.sin(ahora / 700 + i * 1.7);
        var r = (3 + e[2] * 3.2) * tw;
        g.globalAlpha = .9; g.drawImage(e[3] ? SPR_ROSA : SPR_BLANCO, ox + e[0] * s.cs - r * 2, oy + e[1] * s.cs - r * 2, r * 4, r * 4);
        g.globalAlpha = 1; g.fillStyle = e[3] || "#fff";
        g.beginPath(); g.arc(ox + e[0] * s.cs, oy + e[1] * s.cs, .8 + e[2] * .7, 0, Math.PI * 2); g.fill();
      });
    }

    function cuadro(ahora) {
      if (!galaxiaActiva) { galaxiaAnim = null; return; }
      var dt = Math.min(.05, (ahora - (ultimo || ahora)) / 1000); ultimo = ahora;
      var objetivo = (reducido || pausa || foco || !burbuja.hidden || !$("#modal").hidden) ? 0 : 1;
      vel += (objetivo - vel) * Math.min(1, dt * 5);
      angGal += dt * vel * Math.PI * 2 / 260;
      angCielo += dt * vel * Math.PI * 2 / 900;

      var g = c2;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
      g.fillStyle = "#06030b"; g.fillRect(0, 0, EW, EH);
      // cielo lejano que gira lento
      g.save(); g.translate(gx, gy); g.rotate(angCielo); g.drawImage(TEX.cielo, -DC, -DC, DC * 2, DC * 2); g.restore();
      // la galaxia espiral, inclinada
      g.save(); g.globalCompositeOperation = "lighter";
      g.translate(gx, gy); g.rotate(PA); g.scale(1, TILT); g.rotate(angGal);
      g.drawImage(TEX.gal, -RG, -RG, RG * 2, RG * 2);
      g.restore();
      // resplandor del centro
      g.save(); g.globalCompositeOperation = "lighter";
      var gr = g.createRadialGradient(gx, gy, 0, gx, gy, A * .55);
      gr.addColorStop(0, "rgba(255,190,215,.32)"); gr.addColorStop(1, "rgba(255,120,180,0)");
      g.fillStyle = gr; g.fillRect(gx - A, gy - A, A * 2, A * 2);
      g.restore();
      // órbitas
      g.save(); g.translate(gx, gy); g.rotate(PA); g.scale(1, TILT);
      g.strokeStyle = "rgba(255,180,214,.13)"; g.lineWidth = 1.2;
      Object.keys(ORBITA).forEach(function (k) { g.beginPath(); g.arc(0, 0, ORBITA[k] * A, 0, Math.PI * 2); g.stroke(); });
      g.restore();
      // estrellas cercanas que titilan (giran con el cielo)
      g.save(); g.globalCompositeOperation = "lighter";
      for (var i = 0; i < titilan.length; i++) {
        var s = titilan[i], an = s.a + angCielo, x = gx + Math.cos(an) * s.r, y = gy + Math.sin(an) * s.r;
        if (x < -10 || y < -10 || x > EW + 10 || y > EH + 10) continue;
        var al = reducido ? .7 : .25 + .75 * Math.abs(Math.sin(ahora / 1300 * s.v + s.f));
        g.globalAlpha = al; var r = s.s * 3.2;
        g.drawImage(s.rosa ? SPR_ROSA : SPR_BLANCO, x - r, y - r, r * 2, r * 2);
      }
      g.restore();
      // estrella fugaz
      if (!reducido) {
        if (!fugaz && Math.random() < dt * .25) fugaz = { x: Math.random() * EW * .7, y: Math.random() * EH * .35, vx: 320 + Math.random() * 200, vy: 120 + Math.random() * 90, vida: 1 };
        if (fugaz) {
          var tx = fugaz.x - fugaz.vx * .25, ty = fugaz.y - fugaz.vy * .25;
          var lg = g.createLinearGradient(fugaz.x, fugaz.y, tx, ty);
          lg.addColorStop(0, "rgba(255,255,255," + fugaz.vida + ")"); lg.addColorStop(1, "rgba(255,150,200,0)");
          g.strokeStyle = lg; g.lineWidth = 1.6; g.beginPath(); g.moveTo(fugaz.x, fugaz.y); g.lineTo(tx, ty); g.stroke();
          fugaz.x += fugaz.vx * dt; fugaz.y += fugaz.vy * dt; fugaz.vida -= dt * .9;
          if (fugaz.vida <= 0) fugaz = null;
        }
      }
      // constelaciones de los signos
      g.save(); g.globalCompositeOperation = "lighter";
      signos.forEach(function (s) { dibujarConstelacion(s, ahora); });
      if (signos.juntos && signos.length === 2) {
        var p = Math.min(1, (ahora - signos.juntos) / 1600), a0 = signos[0], a1 = signos[1];
        var x0 = gx - cw / 2 + a0.x, y0 = gy - ch / 2 + a0.y, x1 = gx - cw / 2 + a1.x, y1 = gy - ch / 2 + a1.y;
        g.strokeStyle = "rgba(255,170,210,.55)"; g.lineWidth = 1.2; g.setLineDash([3, 6]);
        g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2, Math.min(y0, y1) - 50, x0 + (x1 - x0) * p, y0 + (y1 - y0) * p - Math.sin(p * Math.PI) * 25); g.stroke(); g.setLineDash([]);
      }
      g.restore();
      // corazón de estrellas al visitar todos los planetas
      if (corazonProgreso >= 0) {
        var pts = puntosCorazon();
        corazonProgreso = Math.min(pts.length, corazonProgreso + (reducido ? pts.length : dt * 9));
        var hasta = Math.floor(corazonProgreso);
        g.save(); g.globalCompositeOperation = "lighter";
        g.strokeStyle = "rgba(255,180,212,.6)"; g.lineWidth = 1.2; g.setLineDash([4, 5]); g.beginPath();
        for (var j = 0; j <= hasta && j < pts.length; j++) { if (j === 0) g.moveTo(pts[0][0], pts[0][1]); else g.lineTo(pts[j][0], pts[j][1]); }
        if (hasta >= pts.length) g.closePath();
        g.stroke(); g.setLineDash([]);
        for (j = 0; j < Math.min(hasta + 1, pts.length); j++) g.drawImage(SPR_ROSA, pts[j][0] - 9, pts[j][1] - 9, 18, 18);
        g.restore();
      }

      // planetas y estrellas-mensaje en órbita
      var cpa = Math.cos(PA), spa = Math.sin(PA);
      sol.el.style.transform = "translate(" + (cw / 2) + "px," + (ch / 2) + "px) translate(-50%,-50%)";
      for (i = 0; i < cuerpos.length; i++) {
        var o = cuerpos[i];
        o.th += o.w * dt * vel;
        var ex = Math.cos(o.th) * o.f * A, ey = Math.sin(o.th) * o.f * A * TILT;
        var X = ex * cpa - ey * spa, Y = ex * spa + ey * cpa, prof = Math.sin(o.th);
        o.x = cw / 2 + X; o.y = ch / 2 + Y;
        var sc = (o.estrella ? .85 : .8) + .26 * (prof + 1) / 2;
        o.el.style.transform = "translate(" + o.x.toFixed(1) + "px," + o.y.toFixed(1) + "px) translate(-50%,-50%) scale(" + sc.toFixed(3) + ")";
        var z = prof > 0 ? 7 : 3; if (o.z !== z) { o.z = z; o.el.style.zIndex = z; }
        if (o.luz) o.luz.style.transform = "rotate(" + (Math.atan2(-Y, -X) * 180 / Math.PI).toFixed(1) + "deg)";
      }
      if (!burbuja.hidden) colocarBurbuja();
      galaxiaAnim = requestAnimationFrame(cuadro);
    }

    function estadoTxt() {
      var n = D.galaxia.planetas.filter(function (p) { return visitados[p.id]; }).length;
      $("#galaxia-estado").textContent = n < D.galaxia.planetas.length ? "Planetas descubiertos: " + n + " de " + D.galaxia.planetas.length : "Descubriste toda nuestra galaxia ♥";
      return n;
    }
    function revisar() {
      var n = estadoTxt();
      if (n >= D.galaxia.planetas.length) {
        if (corazonProgreso < 0) corazonProgreso = 0;
        if (!$(".final-galaxia", cont)) cont.appendChild(el("p", { "class": "final-galaxia", texto: D.galaxia.final }));
        completar(5, "¡Completaste la galaxia! Se reveló: " + nombreEtapa(6));
      }
    }

    window.addEventListener("resize", function () { if (galaxiaActiva) prepararTexturas(medir); });
    ALENTRAR[5] = function () {
      galaxiaActiva = true; ultimo = 0;
      prepararTexturas(function () {
        requestAnimationFrame(function () { if (!galaxiaActiva) return; medir(); if (!galaxiaAnim) galaxiaAnim = requestAnimationFrame(cuadro); });
      });
    };
    revisar();
  }

  /* ================= 6 · Tesoro ================= */
  function initTesoro() {
    var playa = $("#playa"), marco = $("#playa-marco"), pistaCaja = $("#pista"), est = $("#tesoro-estado"), paso = 0, fallos = 0;
    // Zonas en % de la escena (imagenes/escena-tesoro.jpg). Todo está dentro de la misma foto.
    var ZONAS = [
      { z: "mar", etiqueta: "El mar", x: 0, y: 44.5, w: 72, h: 19 },
      { z: "sol", etiqueta: "El sol", x: 9.5, y: 7.9, w: 11, h: 16.5, redondo: true },
      { z: "perro", etiqueta: "Un perrito en el agua", x: 21.3, y: 42.8, w: 7.2, h: 16 },
      { z: "peonia", etiqueta: "Una flor en la arena", x: 78.6, y: 66.6, w: 9.2, h: 10 },
      { z: "castillo", etiqueta: "Un castillo de arena", x: 11, y: 74.5, w: 20, h: 14.5 },
      { z: "concha", etiqueta: "Unas conchitas", x: 75, y: 87.8, w: 16, h: 12.2 },
      { z: "x", etiqueta: "Una marca en la arena", x: 32.6, y: 86.4, w: 9.4, h: 8.4 },
    ];
    var centro = {};
    ZONAS.forEach(function (d) {
      var b = el("button", { "class": "zona" + (d.redondo ? " redondo" : ""), "aria-label": d.etiqueta, "data-z": d.z });
      b.style.left = d.x + "%"; b.style.top = d.y + "%"; b.style.width = d.w + "%"; b.style.height = d.h + "%";
      centro[d.z] = [d.x + d.w / 2, d.y + d.h / 2];
      b.addEventListener("click", function (e) { e.stopPropagation(); tocar(d.z, b, e); });
      playa.appendChild(b);
    });
    var cofre = el("button", { "class": "cofre", "aria-label": "El cofre del tesoro", html: cofreSVG() });
    cofre.style.left = centro.x[0] + "%"; cofre.style.top = centro.x[1] + "%";
    playa.appendChild(cofre);
    cofre.addEventListener("click", function (e) { e.stopPropagation(); abrirModal("¡Un tesoro para ti!", D.tesoro.premio, { svg: cofreSVG(), boton: "¡Lo acepto!" }); });
    playa.addEventListener("click", function (e) { tocar(null, null, e); });

    function mostrarPista() {
      pistaCaja.textContent = D.tesoro.pistas[paso].texto;
      est.textContent = "Pista " + (paso + 1) + " de " + D.tesoro.pistas.length;
    }
    function abrirCofre() { cofre.classList.add("visible"); }
    function tocar(z, b, e) {
      if (paso >= D.tesoro.pistas.length) return;
      var obj = D.tesoro.pistas[paso].objetivo;
      if (z === obj) {
        b.classList.remove("encontrada"); void b.offsetWidth; b.classList.add("encontrada");
        paso++; fallos = 0;
        if (paso < D.tesoro.pistas.length) { toast("¡Bien! Encontraste la pista " + paso); mostrarPista(); }
        else {
          abrirCofre();
          pistaCaja.textContent = "¡Lo encontraste! Toca el cofre cuando quieras volver a leerlo.";
          est.textContent = "Tesoro encontrado ♥";
          setTimeout(function () {
            abrirModal("¡Un tesoro para ti!", D.tesoro.premio, { svg: cofreSVG(), boton: "¡Lo acepto!", alCerrar: function () { completar(6); } });
          }, reducido ? 50 : 1500);
        }
        return;
      }
      // ¿qué tan cerca estuvo?
      var dist = 99;
      if (e && e.clientX && centro[obj]) {
        var r = playa.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width * 100, py = (e.clientY - r.top) / r.height * 100;
        dist = Math.hypot(px - centro[obj][0], (py - centro[obj][1]) * .66);
      }
      if (dist < 9) est.textContent = "¡Caliente, caliente! Está muy cerca.";
      else if (dist < 18) est.textContent = "Tibio... vas por buen camino.";
      else { var frases = D.tesoro.pistasCalor; est.textContent = frases[fallos % frases.length]; fallos++; }
    }
    if (estado.hechas[6]) {
      paso = D.tesoro.pistas.length; abrirCofre();
      pistaCaja.textContent = "Ya encontraste el tesoro. Toca el cofre para leerlo otra vez.";
      est.textContent = "Tesoro encontrado ♥";
    } else mostrarPista();
    ALENTRAR[6] = function () { requestAnimationFrame(function () { marco.scrollLeft = (marco.scrollWidth - marco.clientWidth) / 2; }); };
  }

  /* ================= 7 · Razones ================= */
  function initRazones() {
    var frasco = $("#frasco"), caja = $("#momentos"), vistas = 0, sel = 0;
    var grupos = [{ titulo: "Razones por las que te amo", corto: "Porque te amo", mensajes: D.razones }].concat(D.momentos || []);
    var ordenes = grupos.map(function (g) { return barajar(g.mensajes.map(function (_, i) { return i; })); }), pos = grupos.map(function () { return 0; });
    frasco.innerHTML = frascoSVG();
    grupos.forEach(function (g, i) {
      caja.appendChild(el("button", { "class": "momento", "aria-pressed": i === 0 ? "true" : "false", texto: g.corto, title: g.titulo, onclick: function () {
        sel = i;
        $$(".momento", caja).forEach(function (b, k) { b.setAttribute("aria-pressed", k === i ? "true" : "false"); });
        $("#razon-num").textContent = g.titulo;
        var t = $("#razon-texto"); t.textContent = "Toca el frasco para sacar un mensaje."; t.classList.remove("nueva"); void t.offsetWidth; t.classList.add("nueva");
      } }));
    });
    $("#razon-num").textContent = grupos[0].titulo;
    frasco.addEventListener("click", function () {
      var g = grupos[sel], n = g.mensajes.length, idx = ordenes[sel][pos[sel] % n]; pos[sel]++;
      vistas++;
      $("#razon-num").textContent = g.titulo + " · " + (idx + 1) + " de " + n;
      var t = $("#razon-texto"); t.textContent = g.mensajes[idx]; t.classList.remove("nueva"); void t.offsetWidth; t.classList.add("nueva");
      frasco.classList.remove("agitar"); void frasco.offsetWidth; frasco.classList.add("agitar");
      if (vistas >= 5) completar(7);
      else { var faltan = 5 - vistas; $("#pista-nav").textContent = "Saca " + faltan + (faltan === 1 ? " mensaje más" : " mensajes más"); }
    });
    var lista = $("#lista-razones");
    grupos.forEach(function (g) {
      var ol = el("ol"); g.mensajes.forEach(function (m) { ol.appendChild(el("li", { texto: m })); });
      lista.appendChild(el("section", { "class": "grupo-razones" }, [el("h3", { texto: g.titulo + " (" + g.mensajes.length + ")" }), ol]));
    });
  }

  /* ================= 8 · Cartas ================= */
  function initCartas() {
    var caja = $("#sobres");
    function pintar() {
      caja.innerHTML = "";
      D.cartas.forEach(function (c, i) {
        var bloqueada = i > estado.cartas, leida = i < estado.cartas;
        var b = el("button", { "class": "sobre" + (leida ? " leida" : ""), "aria-label": "Carta " + (i + 1) + ": " + c.sobre + (bloqueada ? " (aún bloqueada)" : leida ? " (leída)" : "") }, [
          el("span", { "class": "solapa" }),
          el("span", { "class": "sello", texto: bloqueada ? "🔒" : "H" }),
          el("span", { "class": "rotulo", texto: c.sobre }),
        ]);
        b.disabled = bloqueada;
        b.addEventListener("click", function () {
          abrirModal(c.sobre, c.texto + "\n\n— " + firma(), { carta: true, boton: "Cerrar carta", alCerrar: function () {
            if (estado.cartas < i + 1) { estado.cartas = i + 1; guardar(); }
            pintar();
            if (estado.cartas >= D.cartas.length) completar(8, "Leíste todas las cartas. Falta la última sorpresa…");
            else toast("Se abrió la carta " + (estado.cartas + 1));
          } });
        });
        caja.appendChild(b);
      });
    }
    pintar();
  }

  /* ================= 9 · Cierre ================= */
  function initCierre() {
    $("#cierre-titulo").textContent = D.cierre.titulo;
    $("#cierre-mensaje").textContent = D.cierre.mensaje;
    $("#cierre-firma").textContent = "— " + firma();
    var col = $("#collage"), giros = [-4, 3, -2, 4];
    D.cierre.fotos.forEach(function (f, i) {
      var fig = el("figure", null, [imgMini(f, textoDeFoto(f))]);
      fig.style.setProperty("--rot", giros[i % giros.length] + "deg");
      col.appendChild(fig);
    });
    var ul = $("#lista-creditos");
    (window.CREDITOS || []).forEach(function (c) {
      var li = el("li");
      li.appendChild(el("strong", { texto: c.titulo }));
      li.appendChild(document.createTextNode(" — " + c.autor + " · "));
      if (c.licenciaUrl) li.appendChild(el("a", { href: c.licenciaUrl, target: "_blank", rel: "noopener", texto: c.licencia }));
      else li.appendChild(document.createTextNode(c.licencia));
      li.appendChild(document.createTextNode(" · "));
      li.appendChild(el("a", { href: c.fuente, target: "_blank", rel: "noopener", texto: "Fuente" }));
      li.appendChild(document.createTextNode(" (uso: " + c.uso + ")"));
      ul.appendChild(li);
    });
    $("#btn-inicio").addEventListener("click", function () { irA(0); });
    $("#btn-reiniciar").addEventListener("click", function () {
      if (!confirm("¿Volver a empezar el recorrido desde cero? Se bloquearán de nuevo las etapas.")) return;
      try { localStorage.removeItem(CLAVE); localStorage.removeItem(CLAVE + "-planetas"); } catch (e) {}
      location.href = location.pathname;
    });
  }

  ALENTRAR[4] = prepararEnReposo;
  if (estado.alcanzada >= 4) window.addEventListener("load", prepararEnReposo);
  var INICIOS = { 0: initBienvenida, 1: initHistoria, 2: initGaleria, 3: initQuiz, 4: initMemoria, 5: initGalaxia, 6: initTesoro, 7: initRazones, 8: initCartas, 9: initCierre };
  mostrar(leerHash());
})();
