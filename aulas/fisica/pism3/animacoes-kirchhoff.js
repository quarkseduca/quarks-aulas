/* Animações das partes de Leis de Kirchhoff (Física, PISM III). Todas começam por "kh-".
   Só rodam na tela aberta, depois do clique que mostra a figura, e ficam paradas quando o sistema
   pede menos movimento (prefers-reduced-motion).
   kh-fluxo    cargas (sentido convencional) andando pelos fios do circuito desenhado na tela; a
               velocidade de cada trecho é proporcional à corrente dele (data-i). Com data-decai="τ"
               (segundos), a corrente cai até zero, como na carga de um capacitor, e as cargas das
               armaduras (.kh-carga) aparecem; depois de uma pausa, recomeça.
   kh-destaca  acende, um de cada vez, os destaques .kh-real[data-k] (ramos e malhas) e a legenda
               .kh-leg[data-k] correspondente, 4 s cada.
   kh-perfil   o "morro" do potencial: o gráfico V × percurso se desenha uma vez, elemento por elemento
               (resistor: rampa; gerador: degrau), e fica. Dados em data-perfil (JSON). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var CAR = "#292B2C", CINZA = "#5E5A70", AM = "#FFD10C", D = "#0F8B8D", DF = "#0B6B6D", LIN = "#DCD6F3", QUENTE = "#E4572E";

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": 700, "font-size": 24, fill: CAR, "text-anchor": "middle" }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function reduz() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function fmt(n) { var s = (Math.round(n * 10) / 10).toString().replace(".", ","); return (n > 0 ? "+" : n < 0 ? "−" : "") + s.replace("-", ""); }

  /* ---------- kh-fluxo ---------- */
  window.QuarksAnimacoes["kh-fluxo"] = (function () {
    var BASE = 34; /* px por segundo para cada ampère (relativo) */
    function monta(box) {
      var svg = box.querySelector("svg");
      var velho = svg.querySelector(".kh-pontos");
      if (velho) velho.remove();
      var g = el("g", { "class": "kh-pontos" }, svg);
      var trilhos = [].slice.call(svg.querySelectorAll(".kh-trilho")).map(function (p) {
        var L = p.getTotalLength(), n = Math.max(2, Math.round(L / 62)), pts = [];
        for (var k = 0; k < n; k++) pts.push(el("circle", { r: 6.5, fill: AM, stroke: CAR, "stroke-width": 1.6 }, g));
        return { p: p, L: L, i: +(p.getAttribute("data-i") || 1), pts: pts, passo: L / n };
      });
      var tau = +(box.getAttribute("data-decai") || 0);
      var cargas = [].slice.call(svg.querySelectorAll(".kh-carga"));
      return { trilhos: trilhos, tau: tau, cargas: cargas };
    }
    function desenha(e, t) {
      var dist = e.tau ? BASE * e.tau * (1 - Math.exp(-t / e.tau)) : BASE * t;
      e.trilhos.forEach(function (tr) {
        tr.pts.forEach(function (c, k) {
          var s = (k * tr.passo + dist * tr.i) % tr.L, q = tr.p.getPointAtLength(s);
          c.setAttribute("cx", q.x); c.setAttribute("cy", q.y);
        });
      });
      if (e.tau) {
        var u = 1 - Math.exp(-t / e.tau);
        e.cargas.forEach(function (c) { c.setAttribute("opacity", u.toFixed(3)); });
      }
    }
    return {
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0); if (box._estado.tau) box._estado.cargas.forEach(function (c) { c.setAttribute("opacity", 0); }); },
      zera: function (box) { this.inicia(box); },
      roda: function (box) {
        var e = box._estado = monta(box);
        if (reduz()) { desenha(e, e.tau ? 30 * e.tau : 0); return; }
        var t0 = null, CICLO = e.tau ? 5 * e.tau + 3 : 0;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var t = (agora - t0) / 1000;
          if (CICLO) t = Math.min(t % CICLO, 5 * e.tau);
          desenha(e, t);
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      }
    };
  })();

  /* ---------- kh-destaca ---------- */
  window.QuarksAnimacoes["kh-destaca"] = (function () {
    var PASSO = 4;
    function pega(box) {
      return { hl: [].slice.call(box.querySelectorAll(".kh-real")), leg: [].slice.call(box.querySelectorAll(".kh-leg")) };
    }
    function mostra(e, k) {
      e.hl.forEach(function (h) { h.setAttribute("opacity", +h.getAttribute("data-k") === k ? .75 : 0); });
      e.leg.forEach(function (l) { l.style.opacity = +l.getAttribute("data-k") === k ? 1 : 0; });
    }
    return {
      inicia: function (box) { var e = box._estado = pega(box); mostra(e, -1); },
      zera: function (box) { this.inicia(box); },
      roda: function (box) {
        var e = box._estado = pega(box), n = e.hl.length;
        if (reduz()) { mostra(e, 0); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          mostra(e, Math.floor((agora - t0) / 1000 / PASSO) % n);
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      }
    };
  })();

  /* ---------- kh-perfil ---------- */
  window.QuarksAnimacoes["kh-perfil"] = (function () {
    var DUR = 7;
    function monta(box) {
      var cfg = JSON.parse(box.getAttribute("data-perfil"));
      var W = cfg.w || 820, H = cfg.h || 420;
      box.innerHTML = "";
      var svg = el("svg", { viewBox: "0 0 " + W + " " + H, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
      var X0 = 90, X1 = W - 30, Y0 = 40, Y1 = H - 90;
      var n = cfg.passos.length, slot = (X1 - X0) / n;
      var vmin = cfg.ymin, vmax = cfg.ymax;
      function Y(v) { return Y1 - (v - vmin) / (vmax - vmin) * (Y1 - Y0); }
      /* eixos e grade */
      el("line", { x1: X0, y1: Y0 - 10, x2: X0, y2: Y1 + 10, stroke: CAR, "stroke-width": 3 }, svg);
      for (var v = vmin; v <= vmax; v += cfg.grade) {
        el("line", { x1: X0, y1: Y(v), x2: X1, y2: Y(v), stroke: v === 0 ? "#9C93C4" : LIN, "stroke-width": v === 0 ? 2.5 : 1.5, "stroke-dasharray": v === 0 ? "" : "6 6" }, svg);
        txt(svg, X0 - 12, Y(v) + 8, (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v), { "font-size": 20, "text-anchor": "end", fill: CINZA });
      }
      txt(svg, X0 - 6, Y0 - 18, cfg.rotuloV || "V (V)", { "font-size": 20, fill: CINZA, "text-anchor": "start" });
      /* a curva */
      var pts = [[X0, Y(cfg.v0)]], v = cfg.v0, nos = [[X0, cfg.v0]];
      cfg.passos.forEach(function (p, k) {
        var xa = X0 + k * slot, xb = xa + slot, xm = xa + slot / 2;
        if (p[2] === "b") { pts.push([xm, Y(v)]); v += p[1]; pts.push([xm, Y(v)]); pts.push([xb, Y(v)]); }
        else { v += p[1]; pts.push([xb, Y(v)]); }
        nos.push([xb, v]);
        txt(svg, xm, Y1 + 40, p[0], { "font-size": 22, fill: p[2] === "b" ? "#052E30" : DF });
        txt(svg, xm, Y1 + 68, (p[2] === "b" ? "" : "") + fmt(p[1]) + " V", { "font-size": 19, fill: CINZA, "font-weight": 600 });
        if (k < n - 1) el("line", { x1: xb, y1: Y1 + 18, x2: xb, y2: Y1 + 74, stroke: LIN, "stroke-width": 2 }, svg);
      });
      var d = "M" + pts.map(function (q) { return q[0].toFixed(1) + " " + q[1].toFixed(1); }).join(" L");
      var curva = el("path", { d: d, fill: "none", stroke: D, "stroke-width": 5, "stroke-linejoin": "round" }, svg);
      var L = curva.getTotalLength();
      curva.setAttribute("stroke-dasharray", L); curva.setAttribute("stroke-dashoffset", L);
      var rot = (cfg.nos || []).map(function (nome, k) {
        if (!nome) return null;
        var q = nos[k], g = el("g", { opacity: 0 }, svg);
        el("circle", { cx: q[0], cy: Y(q[1]), r: 7, fill: CAR }, g);
        var ult = k === nos.length - 1;
        txt(g, q[0] + (ult ? -10 : 10), Y(q[1]) - 14, nome + " (" + fmt(q[1]).replace("+", "") + " V)", { "font-size": 21, "text-anchor": ult ? "end" : "start" });
        return { g: g, x: q[0] };
      });
      var marca = el("circle", { r: 9, fill: AM, stroke: CAR, "stroke-width": 2, cx: X0, cy: Y(cfg.v0) }, svg);
      var fim = cfg.fim ? txt(svg, X1, Y0 - 12, cfg.fim, { "font-size": 24, "text-anchor": "end", fill: DF, opacity: 0 }) : null;
      return { curva: curva, L: L, rot: rot, marca: marca, fim: fim };
    }
    function desenha(e, u) {
      var s = e.L * u, q = e.curva.getPointAtLength(s);
      e.curva.setAttribute("stroke-dashoffset", (e.L - s).toFixed(1));
      e.marca.setAttribute("cx", q.x); e.marca.setAttribute("cy", q.y);
      e.rot.forEach(function (r) { if (r) r.g.setAttribute("opacity", q.x >= r.x - 1 ? 1 : 0); });
      if (e.fim) e.fim.setAttribute("opacity", u >= 1 ? 1 : 0);
    }
    return {
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0); },
      zera: function (box) { this.inicia(box); },
      roda: function (box) {
        var e = box._estado = monta(box);
        if (reduz()) { desenha(e, 1); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var u = Math.min(1, (agora - t0) / 1000 / DUR);
          desenha(e, u);
          if (u < 1) requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      }
    };
  })();
})();
