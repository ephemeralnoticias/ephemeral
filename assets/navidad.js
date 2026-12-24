/* Decoración de Navidad de ephemeral.
   Solo se activa del 24 de diciembre al 6 de enero (hora de Madrid) y se retira sola.
   Guirnalda de luces bajo la cabecera, acebo junto al logo, franja de felicitación y nieve suave.
   Sin nieve ni parpadeo si el usuario prefiere menos movimiento. */
(function () {
  "use strict";
  var INICIO = Date.parse("2026-12-24T00:00:00+01:00");
  var FIN = Date.parse("2027-01-07T00:00:00+01:00");
  var ahora = Date.now();
  if (!(ahora >= INICIO && ahora < FIN)) return;

  function diaMadrid() {
    try {
      var p = new Intl.DateTimeFormat("es-ES", { timeZone: "Europe/Madrid", day: "numeric", month: "numeric" }).formatToParts(new Date());
      var d = 0, m = 0;
      p.forEach(function (x) { if (x.type === "day") d = +x.value; if (x.type === "month") m = +x.value; });
      return { d: d, m: m };
    } catch (_) { var f = new Date(); return { d: f.getDate(), m: f.getMonth() + 1 }; }
  }
  function saludo() {
    var f = diaMadrid();
    if (f.m === 12 && f.d === 24) return ["Edición especial de Nochebuena", "¡Feliz Nochebuena!"];
    if (f.m === 12 && f.d === 25) return ["Edición de Navidad", "¡Feliz Navidad!"];
    if (f.m === 12 && f.d === 28) return ["Felices fiestas", "Y ojo con las inocentadas: aquí, solo noticias verificadas."];
    if (f.m === 12 && f.d === 31) return ["Última edición del año", "¡Feliz Nochevieja!"];
    if (f.m === 1 && f.d === 1) return ["Primera edición de 2027", "¡Feliz año nuevo!"];
    if (f.m === 1 && (f.d === 5 || f.d === 6)) return ["Edición de Reyes", "¡Feliz día de Reyes!"];
    return ["Felices fiestas", "Gracias por leernos este año."];
  }

  var menosMovimiento = false;
  try { menosMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (_) {}

  var css =
    ".navidad-guirnalda{position:relative;height:34px;margin-top:-1px;margin-bottom:-6px;pointer-events:none;overflow:hidden}" +
    ".navidad-guirnalda svg{display:block;width:100%;height:34px}" +
    ".navidad-guirnalda .bombilla path{animation:nv-brillo 2.4s ease-in-out infinite}" +
    ".navidad-guirnalda .bombilla:nth-of-type(3n) path{animation-delay:.8s}" +
    ".navidad-guirnalda .bombilla:nth-of-type(3n+1) path{animation-delay:1.6s}" +
    "@keyframes nv-brillo{0%,100%{opacity:1}50%{opacity:.45}}" +
    ".navidad-franja{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px 12px;margin:6px 0 18px;padding:10px 18px;border-radius:var(--radio,0 22px 22px 22px);" +
    "background:linear-gradient(90deg,#8E2B2B,#A8383A 45%,#2F6B47);color:#FFF8EC;font-family:var(--sans,sans-serif);font-size:15px;text-align:center;box-shadow:0 1px 0 rgba(0,0,0,.05)}" +
    ".navidad-franja b{font-family:var(--serif,Georgia,serif);font-style:italic;font-weight:400;font-size:22px;letter-spacing:-.01em}" +
    ".navidad-franja .nv-estrella{color:#F2C766;font-size:18px;line-height:1}" +
    ".cabecera .logo svg.navidad-acebo{display:inline-block;width:30px;height:25px;margin-left:4px;align-self:center;transform:translateY(-6px) rotate(-8deg)}" +
    ".navidad-nieve{position:fixed;inset:0;pointer-events:none;z-index:40}" +
    "@media (prefers-reduced-motion: reduce){.navidad-guirnalda .bombilla path{animation:none}}" +
    "@media (max-width:640px){.navidad-franja{flex-direction:column;gap:2px;padding:12px 16px}.navidad-franja .nv-estrella,.navidad-franja .nv-punto{display:none}.navidad-franja b{font-size:21px}}" +
    "@media print{.navidad-guirnalda,.navidad-nieve,.navidad-franja{display:none}}";
  var estilo = document.createElement("style");
  estilo.id = "navidad-estilos";
  estilo.textContent = css;
  document.head.appendChild(estilo);

  var NS = "http://www.w3.org/2000/svg";
  var COLORES = ["#D64545", "#F2C766", "#3F9A62", "#4F8FD6", "#E98A3A"];

  function dibujarGuirnalda(cont) {
    var ancho = Math.max(320, cont.clientWidth || window.innerWidth);
    var paso = ancho < 640 ? 70 : 96, vanos = Math.ceil(ancho / paso), comba = 16;
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 " + (vanos * paso) + " 34");
    svg.setAttribute("preserveAspectRatio", "xMinYMin slice");
    var d = "M0 2";
    for (var i = 0; i < vanos; i++) d += " Q" + (i * paso + paso / 2) + " " + (2 + 2 * comba) + " " + ((i + 1) * paso) + " 2";
    var cable = document.createElementNS(NS, "path");
    cable.setAttribute("d", d); cable.setAttribute("fill", "none");
    cable.setAttribute("stroke", "#3B4A3E"); cable.setAttribute("stroke-width", "1.6");
    svg.appendChild(cable);
    var n = 0;
    for (var j = 0; j < vanos; j++) {
      for (var k = 1; k <= 3; k++) {
        var t = k / 4, x = j * paso + t * paso;
        var y = 2 + 2 * (1 - t) * t * (2 * comba);
        var g = document.createElementNS(NS, "g");
        g.setAttribute("class", "bombilla");
        g.setAttribute("transform", "rotate(" + ((t - 0.5) * -40).toFixed(0) + " " + x.toFixed(1) + " " + y.toFixed(1) + ")");
        var casq = document.createElementNS(NS, "rect");
        casq.setAttribute("x", (x - 2.6).toFixed(1)); casq.setAttribute("y", (y - 1).toFixed(1));
        casq.setAttribute("width", "5.2"); casq.setAttribute("height", "4.5"); casq.setAttribute("rx", "1"); casq.setAttribute("fill", "#5C6157");
        var luz = document.createElementNS(NS, "path");
        luz.setAttribute("d", "M" + x.toFixed(1) + " " + (y + 3).toFixed(1) + " c-5 3 -5.5 10 0 13 c5.5 -3 5 -10 0 -13z");
        luz.setAttribute("fill", COLORES[n % COLORES.length]);
        var brillo = document.createElementNS(NS, "ellipse");
        brillo.setAttribute("cx", (x - 1.4).toFixed(1)); brillo.setAttribute("cy", (y + 8).toFixed(1));
        brillo.setAttribute("rx", "1"); brillo.setAttribute("ry", "2.2"); brillo.setAttribute("fill", "#FFFFFF"); brillo.setAttribute("opacity", ".55");
        g.appendChild(casq); g.appendChild(luz); g.appendChild(brillo); svg.appendChild(g);
        n++;
      }
    }
    cont.innerHTML = "";
    cont.appendChild(svg);
  }

  function guirnalda() {
    var cab = document.querySelector(".cabecera");
    if (!cab || document.querySelector(".navidad-guirnalda")) return;
    var cont = document.createElement("div");
    cont.className = "navidad-guirnalda";
    cont.setAttribute("aria-hidden", "true");
    cab.parentNode.insertBefore(cont, cab.nextSibling);
    dibujarGuirnalda(cont);
    var ultimoAncho = cont.clientWidth, espera;
    window.addEventListener("resize", function () {
      clearTimeout(espera);
      espera = setTimeout(function () {
        if (Math.abs(cont.clientWidth - ultimoAncho) > 40) { ultimoAncho = cont.clientWidth; dibujarGuirnalda(cont); }
      }, 200);
    });
  }

  function acebo() {
    var logo = document.querySelector(".cabecera .logo");
    if (!logo || logo.querySelector(".navidad-acebo")) return;
    var s = document.createElementNS(NS, "svg");
    s.setAttribute("class", "navidad-acebo");
    s.setAttribute("viewBox", "0 0 26 22");
    s.setAttribute("aria-hidden", "true");
    s.setAttribute("focusable", "false");
    s.innerHTML =
      '<path d="M12 12 C8 6 3 7 1 4 C3 9 1 11 3 14 C6 13 9 15 12 12Z" fill="#2F7A4C"/>' +
      '<path d="M13 12 C17 6 22 7 25 4 C23 9 25 11 23 14 C20 13 17 15 13 12Z" fill="#3B8F59"/>' +
      '<circle cx="11" cy="14.5" r="3" fill="#C8363A"/><circle cx="15.5" cy="15" r="3" fill="#D64545"/><circle cx="13" cy="18.5" r="3" fill="#B52D31"/>' +
      '<circle cx="10.2" cy="13.6" r=".9" fill="#FFFFFF" opacity=".6"/>';
    logo.appendChild(s);
  }

  function franja() {
    var main = document.querySelector("main .contenedor");
    if (!main || document.querySelector(".navidad-franja")) return;
    var txt = saludo();
    var p = document.createElement("p");
    p.className = "navidad-franja";
    p.setAttribute("role", "note");
    p.innerHTML = '<span class="nv-estrella" aria-hidden="true">✦</span><b></b><span class="nv-punto" aria-hidden="true">·</span><span class="nv-texto"></span><span class="nv-estrella" aria-hidden="true">✦</span>';
    p.querySelector("b").textContent = txt[0];
    p.querySelector(".nv-texto").textContent = txt[1];
    main.insertBefore(p, main.firstChild);
  }

  function nieve() {
    if (menosMovimiento) return;
    var c = document.createElement("canvas");
    c.className = "navidad-nieve";
    c.setAttribute("aria-hidden", "true");
    document.body.appendChild(c);
    var ctx = c.getContext("2d");
    if (!ctx) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2), W = 0, H = 0, copos = [];
    function medir() {
      W = window.innerWidth; H = window.innerHeight;
      c.width = W * dpr; c.height = H * dpr;
      c.style.width = W + "px"; c.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var cuantos = W < 640 ? 28 : 55;
      while (copos.length < cuantos) copos.push(nuevo(true));
      copos.length = cuantos;
    }
    function nuevo(alAzar) {
      return { x: Math.random() * W, y: alAzar ? Math.random() * H : -10, r: 1.2 + Math.random() * 2.6,
        v: 0.25 + Math.random() * 0.55, f: Math.random() * Math.PI * 2, a: 0.35 + Math.random() * 0.4 };
    }
    var ultimo = 0, activo = true;
    function cuadro(t) {
      if (!activo) return;
      var dt = ultimo ? Math.min((t - ultimo) / 16.7, 3) : 1;
      ultimo = t;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < copos.length; i++) {
        var p = copos[i];
        p.f += 0.012 * dt;
        p.y += p.v * dt;
        p.x += Math.sin(p.f) * 0.3 * dt;
        if (p.y > H + 8) { copos[i] = nuevo(false); continue; }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(150,172,200," + p.a.toFixed(2) + ")";
        ctx.fill();
      }
      requestAnimationFrame(cuadro);
    }
    medir();
    window.addEventListener("resize", medir);
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) { activo = false; }
      else if (!activo) { activo = true; ultimo = 0; requestAnimationFrame(cuadro); }
    });
    requestAnimationFrame(cuadro);
  }

  function iniciar() {
    try { guirnalda(); } catch (_) {}
    try { acebo(); } catch (_) {}
    try { franja(); } catch (_) {}
    try { nieve(); } catch (_) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
