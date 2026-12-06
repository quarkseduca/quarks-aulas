/* Animações de Densidade e pressão · Parte 2 (Física, PISM II): pressão, pressão atmosférica e canudinho.
   Nomes começam por "flu-". Só rodam na tela aberta, depois do clique que mostra a figura,
   e mostram a figura parada quando o sistema pede menos movimento (prefers-reduced-motion). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var DF = "#0B6B6D", RT = "#3F2FA0", CAR = "#292B2C", CINZA = "#5E5A70", LIN = "#DCD6F3", ROXO = "#6551D1", AM = "#FFD10C";
  var AGUA = "#BFE6E6", SUCO = "#FFC94D";

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": 800, "font-size": 28 }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function reduz() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
  function lerp(a, b, u) { return a + (b - a) * u; }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  /* Sorteio fixo (mesma figura a cada vez que a tela abre). */
  function sorteio(semente) {
    var s = semente;
    return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  }
  /* Laço padrão (igual ao de animacoes-fluidos.js): desenha(estado, t, tt), t de 0 a DUR; com idaVolta, vai, espera PAUSA e volta. */
  function anima(monta, desenha, DUR, PAUSA, idaVolta) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, DUR, 0); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var t = (agora - t0) / 1000, ciclo = idaVolta ? 2 * (DUR + PAUSA) : DUR + PAUSA;
          if (PAUSA && t > ciclo) { t0 = agora; t = 0; }
          var u = t;
          if (idaVolta) u = t < DUR + PAUSA ? Math.min(DUR, t) : Math.max(0, DUR - (t - DUR - PAUSA));
          desenha(e, Math.min(DUR, u), t);
          if (PAUSA || t < DUR) requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); }
    };
  }

  /* ---------- flu-pressao-area: o bloco de 3 kg (20 cm × 10 cm × 5 cm) do exemplo da apostila, sobre uma espuma.
     Deitado na face maior (200 cm²) ele afunda pouco; em pé na face menor (50 cm²), o mesmo peso de 30 N
     se concentra numa área 4 vezes menor e ele afunda mais. As setinhas de pressão são sempre 5 (mesma força),
     mais juntas quando a área é menor. */
  window.QuarksAnimacoes["flu-pressao-area"] = (function () {
    var W = 240, H = 60, CX = 240, TOPO = 330;
    function monta(box) {
      var svg = svgBase(box, 800, 470), e = {};
      el("rect", { x: 20, y: TOPO, width: 440, height: 110, rx: 14, fill: "#F1EEFD", stroke: "#9C93C4", "stroke-width": 3 }, svg);
      e.superficie = el("path", { d: "", fill: "none", stroke: "#9C93C4", "stroke-width": 4 }, svg);
      txt(svg, 240, 430, "espuma", { "text-anchor": "middle", fill: "#7D73B0", "font-size": 24 });
      e.setas = el("g", {}, svg);
      e.listaSetas = [];
      for (var i = 0; i < 5; i++) {
        var g = el("g", {}, e.setas);
        el("line", { x1: 0, y1: 0, x2: 0, y2: 26, stroke: RT, "stroke-width": 4 }, g);
        el("path", { d: "M-7 22 L0 34 L7 22 Z", fill: RT }, g);
        e.listaSetas.push(g);
      }
      e.bloco = el("g", {}, svg);
      el("rect", { x: -W / 2, y: -H / 2, width: W, height: H, rx: 6, fill: "#B9B4CC", stroke: CAR, "stroke-width": 4 }, e.bloco);
      e.peso = el("g", {}, svg);
      el("line", { x1: 0, y1: 0, x2: 0, y2: 50, stroke: CAR, "stroke-width": 5 }, e.peso);
      el("path", { d: "M-10 44 L0 60 L10 44 Z", fill: CAR }, e.peso);
      txt(e.peso, 18, 34, "P = 30 N", { fill: CAR, "font-size": 26 });
      var x0 = 490;
      e.area = txt(svg, x0, 150, "", { fill: CAR, "font-size": 27, style: "font-variant-numeric:tabular-nums" });
      e.p = txt(svg, x0, 212, "", { fill: DF, "font-size": 38, style: "font-variant-numeric:tabular-nums" });
      e.nota = txt(svg, x0, 270, "", { fill: CINZA, "font-size": 24, "font-weight": 700 });
      return e;
    }
    function desenha(e, t) {
      var u = suave((t - 1.2) / 1.8), a = u * Math.PI / 2;
      var base = W * Math.abs(Math.cos(a)) + H * Math.abs(Math.sin(a));
      var meia = (H * Math.abs(Math.cos(a)) + W * Math.abs(Math.sin(a))) / 2;
      var afunda = lerp(6, 24, u), sobe = 46 * Math.sin(2 * a);
      var cy = TOPO + afunda - meia - sobe;
      e.bloco.setAttribute("transform", "translate(" + CX + " " + cy.toFixed(1) + ") rotate(" + (u * 90).toFixed(1) + ")");
      e.peso.setAttribute("transform", "translate(" + CX + " " + (cy - meia - 70).toFixed(1) + ")");
      var x1 = CX - base / 2, x2 = CX + base / 2, d = afunda * (1 - Math.sin(2 * a));
      e.superficie.setAttribute("d", "M20 " + TOPO + " L" + (x1 - 30).toFixed(1) + " " + TOPO + " Q" + (x1 - 6).toFixed(1) + " " + TOPO + " " + x1.toFixed(1) + " " + (TOPO + d).toFixed(1) +
        " L" + x2.toFixed(1) + " " + (TOPO + d).toFixed(1) + " Q" + (x2 + 6).toFixed(1) + " " + TOPO + " " + (x2 + 30).toFixed(1) + " " + TOPO + " L460 " + TOPO);
      var apoiado = Math.sin(2 * a) < 0.15;
      e.listaSetas.forEach(function (g, i) {
        var x = x1 + base * (i + 0.5) / 5;
        g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + (TOPO + d + 8).toFixed(1) + ")");
        g.setAttribute("opacity", apoiado ? 1 : 0);
      });
      if (u < 0.5) {
        e.area.textContent = "A = 200 cm² = 0,02 m²";
        e.p.textContent = "p = 1500 Pa";
        e.nota.textContent = "deitado: afunda pouco";
      } else {
        e.area.textContent = "A = 50 cm² = 0,005 m²";
        e.p.textContent = "p = 6000 Pa";
        e.nota.textContent = "em pé: 4 vezes a pressão";
      }
      var vis = apoiado ? 1 : 0.25;
      e.area.setAttribute("opacity", vis); e.p.setAttribute("opacity", vis); e.nota.setAttribute("opacity", vis);
    }
    return anima(monta, desenha, 3.2, 2.6, true);
  })();

  /* ---------- flu-oceano-de-ar: as moléculas do ar, mais juntas perto do chão e cada vez mais espaçadas para cima,
     se agitam sem parar. Um ponto ("você") sobe e desce; a barra mostra a pressão no lugar onde ele está:
     quanto mais alto, menos ar acima dele e menor a pressão. Só o valor ao nível do mar é dado (apostila). */
  window.QuarksAnimacoes["flu-oceano-de-ar"] = (function () {
    var CHAO = 440, TOPO = 30, ESC = 120, N = 150;
    function monta(box) {
      var svg = svgBase(box, 800, 500), e = { pts: [] }, r = sorteio(7);
      el("rect", { x: 20, y: TOPO, width: 520, height: CHAO - TOPO, fill: "#fff", stroke: LIN, "stroke-width": 2, rx: 10 }, svg);
      for (var i = 0; i < N; i++) {
        var h = -ESC * Math.log(1 - 0.97 * r());
        if (h > CHAO - TOPO - 24) h = (CHAO - TOPO - 24) * r();
        var p = { x: 36 + 488 * r(), y: CHAO - 8 - h, f: r() * 6.28 };
        p.c = el("circle", { cx: p.x, cy: p.y, r: 5, fill: "#9C93C4" }, svg);
        e.pts.push(p);
      }
      el("rect", { x: 20, y: CHAO, width: 520, height: 26, fill: "#C9C1EC" }, svg);
      txt(svg, 280, CHAO + 54, "nível do mar", { "text-anchor": "middle", fill: CINZA, "font-size": 24 });
      e.linha = el("line", { x1: 120, y1: CHAO, x2: 120, y2: CHAO, stroke: AM, "stroke-width": 5, "stroke-dasharray": "2 10", "stroke-linecap": "round" }, svg);
      e.voce = el("g", {}, svg);
      el("circle", { cx: 0, cy: 0, r: 14, fill: ROXO, stroke: "#fff", "stroke-width": 3 }, e.voce);
      txt(e.voce, 24, 9, "você", { fill: RT, "font-size": 24 });
      /* barra de pressão */
      el("rect", { x: 590, y: 80, width: 70, height: 340, rx: 10, fill: "#F1EEFD", stroke: "#9C93C4", "stroke-width": 3 }, svg);
      e.barra = el("rect", { x: 596, y: 86, width: 58, height: 0, rx: 6, fill: DF }, svg);
      txt(svg, 625, 60, "pressão", { "text-anchor": "middle", fill: CAR, "font-size": 26 });
      e.rot = txt(svg, 674, 0, "", { fill: DF, "font-size": 23 });
      return e;
    }
    function desenha(e, t, tt) {
      e.pts.forEach(function (p) {
        var f = (tt || 0) * 2.4 + p.f;
        p.c.setAttribute("transform", "translate(" + (1.8 * Math.sin(f)).toFixed(2) + " " + (1.8 * Math.cos(1.3 * f)).toFixed(2) + ")");
      });
      var u = suave((t - 0.8) / 3.7), h = u * 330, y = CHAO - 8 - h;
      e.voce.setAttribute("transform", "translate(120 " + y.toFixed(1) + ")");
      e.linha.setAttribute("y2", y.toFixed(1));
      var rel = Math.exp(-h / 200), alt = 328 * rel;
      e.barra.setAttribute("y", (414 - alt).toFixed(1)); e.barra.setAttribute("height", alt.toFixed(1));
      e.rot.setAttribute("y", (Math.max(120, 414 - alt) + 8).toFixed(1));
      e.rot.textContent = h < 15 ? "≈ 1,0 · 10⁵ Pa" : "menor";
    }
    return anima(monta, desenha, 4.5, 2.5, true);
  })();

  /* ---------- flu-canudinho: um copo de suco com um canudo. Ao "puxar o ar", as moléculas de dentro do canudo diminuem:
     a pressão lá dentro cai. A atmosfera, que continua empurrando a superfície do suco no copo, faz o suco subir. */
  window.QuarksAnimacoes["flu-canudinho"] = (function () {
    var CX = 250, SUP = 300, FUNDO = 470, X1 = 232, X2 = 268, TOPOC = 60;
    function monta(box) {
      var svg = svgBase(box, 560, 520), e = { dentro: [], fora: [] }, r = sorteio(11);
      el("path", { d: "M70 150 L95 " + FUNDO + " L405 " + FUNDO + " L430 150", fill: "none", stroke: CAR, "stroke-width": 6, "stroke-linejoin": "round" }, svg);
      el("path", { d: "M" + (70 + 25 * (SUP - 150) / (FUNDO - 150)) + " " + SUP + " L95 " + (FUNDO - 3) + " L405 " + (FUNDO - 3) + " L" + (430 - 25 * (SUP - 150) / (FUNDO - 150)) + " " + SUP + " Z", fill: SUCO }, svg);
      e.colSuco = el("rect", { x: X1 + 3, y: SUP, width: X2 - X1 - 6, height: 0, fill: SUCO }, svg);
      el("rect", { x: X1, y: TOPOC, width: X2 - X1, height: FUNDO - 30 - TOPOC, fill: "none", stroke: ROXO, "stroke-width": 5, rx: 3 }, svg);
      for (var i = 0; i < 9; i++) {
        var p = { x: X1 + 10 + 16 * r(), y: TOPOC + 12 + (SUP - TOPOC - 24) * i / 8, f: r() * 6.28, lim: r() };
        p.c = el("circle", { cx: p.x, cy: p.y, r: 5, fill: "#9C93C4" }, svg);
        e.dentro.push(p);
      }
      for (var k = 0; k < 16; k++) {
        var lado = k % 2 ? 1 : -1, q = { x: CX + lado * (60 + 130 * r()), y: 30 + 150 * r(), f: r() * 6.28 };
        if (q.x < 40) q.x = 40;
        q.c = el("circle", { cx: q.x, cy: q.y, r: 5, fill: "#9C93C4" }, svg);
        e.fora.push(q);
      }
      e.setas = el("g", {}, svg);
      [130, 180, 320, 370].forEach(function (x) {
        var g = el("g", { transform: "translate(" + x + " " + (SUP - 58) + ")" }, e.setas);
        el("line", { x1: 0, y1: 0, x2: 0, y2: 40, stroke: DF, "stroke-width": 5 }, g);
        el("path", { d: "M-9 34 L0 50 L9 34 Z", fill: DF }, g);
      });
      e.rotFora = el("g", {}, svg);
      txt(e.rotFora, 155, 206, "atmosfera", { fill: DF, "font-size": 24, "text-anchor": "middle" });
      txt(e.rotFora, 155, 232, "empurra", { fill: DF, "font-size": 24, "text-anchor": "middle" });
      txt(e.rotFora, 345, 206, "atmosfera", { fill: DF, "font-size": 24, "text-anchor": "middle" });
      txt(e.rotFora, 345, 232, "empurra", { fill: DF, "font-size": 24, "text-anchor": "middle" });
      e.rotDentro = txt(svg, X2 + 14, TOPOC + 24, "", { fill: RT, "font-size": 24 });
      txt(svg, CX, FUNDO + 40, "suco", { "text-anchor": "middle", fill: "#8A6A00", "font-size": 24 });
      return e;
    }
    function desenha(e, t, tt) {
      var u = suave((t - 0.8) / 3);
      e.dentro.forEach(function (p) {
        var f = (tt || 0) * 2.6 + p.f;
        p.c.setAttribute("transform", "translate(" + (1.6 * Math.sin(f)).toFixed(2) + " " + (1.6 * Math.cos(1.3 * f)).toFixed(2) + ")");
        p.c.setAttribute("opacity", p.lim < 1 - 0.75 * u ? 1 : 0);
      });
      e.fora.forEach(function (q) {
        var f = (tt || 0) * 2.6 + q.f;
        q.c.setAttribute("transform", "translate(" + (1.6 * Math.sin(f)).toFixed(2) + " " + (1.6 * Math.cos(1.3 * f)).toFixed(2) + ")");
      });
      var nivel = lerp(SUP, TOPOC + 40, u);
      e.colSuco.setAttribute("y", nivel.toFixed(1)); e.colSuco.setAttribute("height", (FUNDO - 33 - nivel).toFixed(1));
      e.dentro.forEach(function (p) { if (p.y > nivel - 6) p.c.setAttribute("opacity", 0); });
      e.setas.setAttribute("opacity", u > 0.05 ? 1 : 0.35);
      e.rotDentro.textContent = u > 0.05 ? "p menor" : "";
    }
    return anima(monta, desenha, 4, 2.5, true);
  })();

  document.addEventListener("DOMContentLoaded", function () {
    ["flu-pressao-area", "flu-oceano-de-ar", "flu-canudinho"].forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
