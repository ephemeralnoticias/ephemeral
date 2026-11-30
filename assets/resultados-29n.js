/* ephemeral. — Especial resultados 29N. Datos provisionales del Ministerio del Interior (99,8% escrutado). */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reducido = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function sobre(hex) {
    var lum = function (h) {
      var c = [1, 3, 5].map(function (i) { return parseInt(h.slice(i, i + 2), 16) / 255; }).map(function (v) { return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
      return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
    };
    var L = lum(hex);
    return 1.05 / (L + 0.05) >= (L + 0.05) / (lum("#23252B") + 0.05) ? "#FFFFFF" : "#23252B";
  }
  function chp(p) { return '<span class="chp" style="background:' + p.c + ';color:' + sobre(p.c) + '">' + esc(p.s) + "</span>"; }
  function num(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "."); }

  // ---------- Datos ----------
  var P26 = [
    { id: "pp", s: "PP", n: "Partido Popular", c: "#1D84CE", e: 132, a: 137, v: "9,18 millones de votos (32,53%)", t: "Primera fuerza. Pierde cinco escaños respecto a 2023, pero con Vox suma mayoría absoluta." },
    { id: "psoe", s: "PSOE", n: "PSOE", c: "#E30613", e: 116, a: 121, v: "Unos 8 millones de votos", t: "Segunda fuerza, cinco escaños menos. Sánchez ha reconocido la derrota y anuncia que el PSOE irá a la oposición." },
    { id: "vox", s: "VOX", n: "Vox", c: "#63BE21", e: 52, a: 33, v: "Unos 4,4 millones de votos", t: "El partido que más crece: 19 escaños más. Es su mejor resultado en unas generales." },
    { id: "fa", s: "FA", n: "Frente Amplio", c: "#E34A2B", e: 13, a: 31, v: "Unos 1,4 millones de votos", t: "Incluye las listas asociadas (Compromís, Comuns, CHA y otras). La comparación es con Sumar en 2023, que tuvo 31." },
    { id: "erc", s: "ERC", n: "ERC", c: "#FFB232", e: 11, a: 7, v: "", t: "Gana cuatro escaños y supera a Junts en Cataluña." },
    { id: "bildu", s: "BILDU", n: "EH Bildu", c: "#0B8F7E", e: 7, a: 6, v: "", t: "Gana un escaño y amplía su ventaja sobre el PNV en Euskadi." },
    { id: "junts", s: "JUNTS", n: "Junts", c: "#00C3B2", e: 5, a: 7, v: "", t: "Pierde dos escaños, aunque según Nogueras obtiene más votos que en 2023." },
    { id: "aa", s: "AA", n: "Adelante Andalucía", c: "#2FA84F", e: 4, a: 0, v: "", t: "Entra por primera vez en el Congreso, con cuatro diputados." },
    { id: "bng", s: "BNG", n: "BNG", c: "#76B6E0", e: 3, a: 1, v: "", t: "Pasa de uno a tres escaños." },
    { id: "pnv", s: "PNV", n: "PNV", c: "#2E6B3A", e: 3, a: 5, v: "", t: "Pierde dos escaños." },
    { id: "cc", s: "CC", n: "Coalición Canaria", c: "#F2C200", e: 2, a: 1, v: "", t: "Gana un escaño en Canarias." },
    { id: "upn", s: "UPN", n: "UPN", c: "#2C3E8F", e: 2, a: 1, v: "", t: "Se presentó con el PP en Navarra (UPN-PP)." }
  ];
  var P23 = [
    { id: "pp", s: "PP", c: "#1D84CE", e: 137 }, { id: "psoe", s: "PSOE", c: "#E30613", e: 121 }, { id: "vox", s: "VOX", c: "#63BE21", e: 33 },
    { id: "sumar", s: "SUMAR", c: "#E5195B", e: 31 }, { id: "erc", s: "ERC", c: "#FFB232", e: 7 }, { id: "junts", s: "JUNTS", c: "#00C3B2", e: 7 },
    { id: "bildu", s: "BILDU", c: "#0B8F7E", e: 6 }, { id: "pnv", s: "PNV", c: "#2E6B3A", e: 5 }, { id: "bng", s: "BNG", c: "#76B6E0", e: 1 },
    { id: "cc", s: "CC", c: "#F2C200", e: 1 }, { id: "upn", s: "UPN", c: "#2C3E8F", e: 1 }
  ];

  // ---------- Cifras animadas ----------
  function contar(el) {
    var fin = parseFloat(el.dataset.fin), dec = parseInt(el.dataset.dec || "0", 10), suf = el.dataset.suf || "";
    if (reducido) { el.textContent = fin.toFixed(dec).replace(".", ",") + suf; return; }
    var t0 = null, dur = 1400;
    function paso(t) {
      if (!t0) t0 = t;
      var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = (fin * e).toFixed(dec).replace(".", ",") + suf;
      if (k < 1) requestAnimationFrame(paso);
    }
    requestAnimationFrame(paso);
  }

  // ---------- Hemiciclo ----------
  var asientos = [];
  function construirHemiciclo() {
    var svg = $("#hemiciclo"), filas = 9, total = 350, r0 = 120, r1 = 290, cx = 310, cy = 305;
    var radios = [], suma = 0, i, f;
    for (f = 0; f < filas; f++) { radios.push(r0 + (r1 - r0) * f / (filas - 1)); suma += radios[f]; }
    var porFila = radios.map(function (r) { return Math.round(total * r / suma); });
    var dif = total - porFila.reduce(function (a, b) { return a + b; }, 0);
    porFila[filas - 1] += dif;
    var pts = [];
    for (f = 0; f < filas; f++) {
      var n = porFila[f];
      for (i = 0; i < n; i++) {
        var ang = Math.PI - Math.PI * i / (n - 1);
        pts.push({ x: cx + radios[f] * Math.cos(ang), y: cy - radios[f] * Math.sin(ang), a: ang });
      }
    }
    pts.sort(function (p, q) { return q.a - p.a; });
    var html = "";
    pts.forEach(function (p) { html += '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="7.2" fill="#D9D6CA"></circle>'; });
    html += '<text class="hemi-centro" x="' + cx + '" y="' + (cy - 30) + '" text-anchor="middle" font-size="64" id="hemi-num">350</text>';
    html += '<text x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle" font-size="15" font-family="Schibsted Grotesk, sans-serif" fill="#5E636E" id="hemi-txt">escaños · mayoría: 176</text>';
    svg.innerHTML = html;
    asientos = $$("circle", svg);
  }
  var modo = "2026";
  function pintar(lista) {
    var k = 0;
    lista.forEach(function (p) {
      for (var j = 0; j < p.e; j++) { var c = asientos[k++]; c.setAttribute("fill", p.c); c.dataset.p = p.id; }
    });
  }
  function enfocar(id) {
    var svg = $("#hemiciclo");
    var lista = modo === "2026" ? P26 : P23;
    var p = lista.filter(function (x) { return x.id === id; })[0];
    $$(".leyenda button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.id === id)); });
    if (!p) {
      svg.classList.remove("foco");
      asientos.forEach(function (c) { c.classList.remove("on"); });
      $("#hemi-num").textContent = "350";
      $("#hemi-txt").textContent = "escaños · mayoría: 176";
      return;
    }
    svg.classList.add("foco");
    asientos.forEach(function (c) { c.classList.toggle("on", c.dataset.p === id); });
    $("#hemi-num").textContent = p.e;
    $("#hemi-txt").textContent = (p.s + " · " + (modo === "2026" ? "29N" : "23J de 2023"));
    if (modo === "2026") {
      var d = p.e - p.a, cls = d > 0 ? "mas" : (d < 0 ? "menos" : "");
      $("#ficha").innerHTML = "<h3>" + chp(p) + " " + esc(p.n) + "</h3>" +
        "<p><b>" + p.e + " escaños</b> <span class=\"dif " + cls + "\">" + (d > 0 ? "+" : "") + d + "</span> respecto a 2023 (" + p.a + ")." + (p.v ? " " + esc(p.v) + "." : "") + "</p>" +
        "<p>" + esc(p.t) + "</p>";
    }
  }
  function leyenda() {
    var lista = modo === "2026" ? P26 : P23;
    $("#leyenda").innerHTML = lista.map(function (p) {
      var d = modo === "2026" ? p.e - p.a : null;
      var cls = d > 0 ? "mas" : (d < 0 ? "menos" : "");
      return '<li><button type="button" data-id="' + p.id + '" aria-pressed="false">' + chp(p) + '<span class="nom">' + esc(p.n || p.s) + '</span><span class="esc">' + p.e + "</span>" +
        (d === null ? '<span class="dif">2023</span>' : '<span class="dif ' + cls + '">' + (d > 0 ? "+" : "") + d + "</span>") + "</button></li>";
    }).join("");
    $$(".leyenda button").forEach(function (b) {
      b.addEventListener("click", function () { enfocar(b.getAttribute("aria-pressed") === "true" ? null : b.dataset.id); });
      b.addEventListener("mouseenter", function () { enfocar(b.dataset.id); });
      b.addEventListener("focus", function () { enfocar(b.dataset.id); });
    });
  }
  function cambiarModo(m) {
    modo = m;
    $$(".conmutador button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.modo === m)); });
    pintar(m === "2026" ? P26 : P23);
    leyenda();
    enfocar(null);
    $("#ficha").innerHTML = m === "2026"
      ? "<p><b>Toca un partido</b> para ver sus escaños, cuánto cambia respecto a 2023 y qué ha pasado.</p>"
      : "<p><b>Así era el Congreso que salió del 23J de 2023.</b> Vuelve a 2026 para comparar.</p>";
  }

  // ---------- Pactómetro ----------
  var elegidos = {};
  function pactometro() {
    $("#pacto-chips").innerHTML = P26.map(function (p) {
      return '<button type="button" data-id="' + p.id + '" aria-pressed="false">' + chp(p) + " " + p.e + "</button>";
    }).join("");
    $$("#pacto-chips button").forEach(function (b) {
      b.addEventListener("click", function () {
        elegidos[b.dataset.id] = !elegidos[b.dataset.id];
        b.setAttribute("aria-pressed", String(!!elegidos[b.dataset.id]));
        actualizarPacto();
      });
    });
    $("#pacto-reset").addEventListener("click", function () {
      elegidos = {};
      $$("#pacto-chips button").forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
      actualizarPacto();
    });
    actualizarPacto();
  }
  function actualizarPacto() {
    var sel = P26.filter(function (p) { return elegidos[p.id]; });
    var total = sel.reduce(function (a, p) { return a + p.e; }, 0);
    $("#pista176").innerHTML = sel.map(function (p) { return '<i style="width:' + (p.e / 350 * 100) + "%;background:" + p.c + '" title="' + esc(p.s) + '"></i>'; }).join("") + '<span class="marca176" aria-hidden="true"></span>';
    $("#pacto-num").textContent = total;
    var est = $("#pacto-estado");
    if (!sel.length) { est.textContent = "Elige partidos para sumar"; est.className = "estado-pacto"; }
    else if (total >= 176) { est.textContent = "Mayoría absoluta (" + (total - 176) + " por encima)"; est.className = "estado-pacto ok"; }
    else { est.textContent = "Faltan " + (176 - total) + " para 176"; est.className = "estado-pacto"; }
  }

  // ---------- Participación ----------
  function participacion() {
    var arco = $("#arco"), largo = 2 * Math.PI * 80;
    arco.style.strokeDasharray = largo;
    arco.style.strokeDashoffset = largo;
    var obs = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (!en.isIntersecting) return;
        arco.style.strokeDashoffset = largo * (1 - 0.7952);
        contar($("#partic-num"));
        $$(".barras-p .pista span").forEach(function (s) { s.style.width = s.dataset.w + "%"; });
        obs.disconnect();
      });
    }, { threshold: 0.3 });
    obs.observe($("#participacion"));
  }

  // ---------- Noche (aparición al hacer scroll) ----------
  function noche() {
    var lis = $$(".noche li");
    if (reducido || !("IntersectionObserver" in window)) { lis.forEach(function (l) { l.classList.add("visto"); }); return; }
    var obs = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("visto"); obs.unobserve(en.target); } });
    }, { threshold: 0.2 });
    lis.forEach(function (l) { obs.observe(l); });
  }

  // ---------- Cartas ----------
  function cartas() {
    $$(".carta button").forEach(function (b) {
      b.addEventListener("click", function () { b.setAttribute("aria-pressed", String(b.getAttribute("aria-pressed") !== "true")); });
    });
  }

  // ---------- Cuenta atrás de lo que pasará ----------
  function faltan() {
    var hoy = new Date(); hoy.setHours(0, 0, 0, 0);
    $$(".pasara [data-fecha]").forEach(function (el) {
      var f = new Date(el.dataset.fecha + "T00:00:00");
      var d = Math.round((f - hoy) / 86400000);
      el.textContent = d > 1 ? "Faltan " + d + " días" : (d === 1 ? "Mañana" : (d === 0 ? "Hoy" : "Ya ha pasado"));
    });
  }

  // ---------- Quiz ----------
  var PREG = [
    { q: "¿Cuántos escaños ha sacado el PP?", o: ["116", "132", "137", "176"], b: 1, x: "132, según el escrutinio provisional. En 2023 tuvo 137." },
    { q: "¿Cuál ha sido la participación?", o: ["66,6%", "70,4%", "79,5%", "85,1%"], b: 2, x: "Un 79,52%: la más alta de este siglo, a solo unas décimas del récord de 1982 (79,97%)." },
    { q: "¿Qué partido entra por primera vez en el Congreso?", o: ["Podemos", "Adelante Andalucía", "SALF", "Teruel Existe"], b: 1, x: "Adelante Andalucía consigue cuatro diputados. Podemos se queda sin escaño." },
    { q: "¿Quién cuenta los votos en España?", o: ["Indra", "El Ministerio del Interior", "Las mesas electorales, a mano", "Correos"], b: 2, x: "Los cuentan las mesas, en público. La empresa contratada solo transmite los datos provisionales." },
    { q: "¿Cuándo se constituyen las nuevas Cortes?", o: ["El 4 de diciembre", "El 23 de diciembre", "El 6 de enero", "El 1 de febrero"], b: 1, x: "El 23 de diciembre. Antes, del 4 al 7, se hace el escrutinio general con el voto exterior." }
  ];
  var qi = 0, aciertos = 0;
  function pintarPregunta() {
    var p = PREG[qi];
    $("#quiz-preg").textContent = p.q;
    $("#quiz-exp").textContent = "";
    $("#quiz-cont").textContent = "Pregunta " + (qi + 1) + " de " + PREG.length + " · " + aciertos + " aciertos";
    $("#quiz-sig").hidden = true;
    $("#quiz-op").innerHTML = p.o.map(function (o, i) { return '<button type="button" data-i="' + i + '">' + esc(o) + "</button>"; }).join("");
    $$("#quiz-op button").forEach(function (b) {
      b.addEventListener("click", function () {
        var i = +b.dataset.i;
        if (i === p.b) aciertos++;
        $$("#quiz-op button").forEach(function (x) { x.disabled = true; if (+x.dataset.i === p.b) x.classList.add("bien"); else if (x === b) x.classList.add("mal"); });
        $("#quiz-exp").textContent = (i === p.b ? "¡Bien! " : "Casi. ") + p.x;
        $("#quiz-cont").textContent = "Pregunta " + (qi + 1) + " de " + PREG.length + " · " + aciertos + " aciertos";
        var sig = $("#quiz-sig");
        sig.hidden = false;
        sig.textContent = qi < PREG.length - 1 ? "Siguiente →" : "Ver resultado";
        sig.focus();
      });
    });
  }
  var terminado = false;
  function quiz() {
    $("#quiz-sig").addEventListener("click", function () {
      if (terminado) { terminado = false; qi = 0; aciertos = 0; pintarPregunta(); return; }
      if (qi < PREG.length - 1) { qi++; pintarPregunta(); return; }
      terminado = true;
      $("#quiz-preg").textContent = aciertos + " de " + PREG.length + (aciertos === PREG.length ? ". Te has enterado de todo." : aciertos >= 3 ? ". Nada mal." : ". Repasa la edición y vuelve a intentarlo.");
      $("#quiz-op").innerHTML = "";
      $("#quiz-exp").textContent = "";
      $("#quiz-cont").textContent = "";
      $("#quiz-sig").textContent = "Volver a empezar";
    });
    pintarPregunta();
  }

  // ---------- Arranque ----------
  function iniciar() {
    $$(".cifra-caja b[data-fin]").forEach(contar);
    construirHemiciclo();
    $$(".conmutador button").forEach(function (b) { b.addEventListener("click", function () { cambiarModo(b.dataset.modo); }); });
    $("#hemiciclo").addEventListener("mouseleave", function () { enfocar(null); });
    cambiarModo("2026");
    pactometro();
    participacion();
    noche();
    cartas();
    faltan();
    quiz();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();
