/* Animações da parte Princípio de Pascal (Física, PISM II, Fluidos).
   Todas começam por "flu-pascal-". Só rodam na tela aberta, depois do clique que mostra a figura,
   e mostram a figura parada quando o sistema pede menos movimento (prefers-reduced-motion). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var DF = "#0B6B6D", RT = "#3F2FA0", AM = "#FFD10C", CAR = "#292B2C", CINZA = "#5E5A70", LIN = "#DCD6F3";
  var AGUA = "#BFE6E6", OLEO = "#F3DA8C", EMB = "#B9B4CC";

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": 800, "font-size": 26 }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function reduz() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  function seta(pai, x1, y1, x2, y2, cor, larg) {
    var g = el("g", {}, pai), a = Math.atan2(y2 - y1, x2 - x1), c = 16 + larg;
    g._linha = el("line", { x1: x1, y1: y1, x2: x2 - c * 0.7 * Math.cos(a), y2: y2 - c * 0.7 * Math.sin(a), stroke: cor, "stroke-width": larg, "stroke-linecap": "round" }, g);
    el("path", { d: "M" + x2 + " " + y2 + " L" + (x2 - c * Math.cos(a - 0.45)) + " " + (y2 - c * Math.sin(a - 0.45)) + " L" + (x2 - c * Math.cos(a + 0.45)) + " " + (y2 - c * Math.sin(a + 0.45)) + " Z", fill: cor }, g);
    return g;
  }
  /* Laço contínuo: desenha(estado, t) com t em segundos desde que a figura apareceu; parado em T_PARADO quando pede menos movimento. */
  function continua(monta, desenha, T_PARADO) {
    return {
      roda: function (box) {
        var e = box._estado = monta(box);
        if (reduz()) { desenha(e, T_PARADO); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          desenha(e, (agora - t0) / 1000);
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 0); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0); }
    };
  }

  /* ---------- flu-pascal-garrafa: garrafa cheia de água, com furos dos dois lados. Quando a mão aperta, a água espirra
     por TODOS os furos, e não só pelo que fica perto da mão. Ciclo: aperta, segura, solta. */
  window.QuarksAnimacoes["flu-pascal-garrafa"] = (function () {
    var CX = 300, FUROS = [{ x: 212, y: 210, s: -1 }, { x: 212, y: 360, s: -1 }, { x: 388, y: 270, s: 1 }, { x: 388, y: 420, s: 1 }];
    var CICLO = 6.5;
    function monta(box) {
      var svg = svgBase(box, 600, 520), e = { gotas: [] };
      el("path", { d: "M266 40 L334 40 L334 80 Q390 100 390 150 L390 470 Q390 500 360 500 L240 500 Q210 500 210 470 L210 150 Q210 100 266 80 Z", fill: AGUA }, svg);
      e.corpo = el("path", { d: "M266 40 L334 40 L334 80 Q390 100 390 150 L390 470 Q390 500 360 500 L240 500 Q210 500 210 470 L210 150 Q210 100 266 80 Z", fill: "none", stroke: CAR, "stroke-width": 5 }, svg);
      el("rect", { x: 258, y: 18, width: 84, height: 28, rx: 6, fill: "#6551D1" }, svg);
      FUROS.forEach(function (f) {
        el("circle", { cx: f.x, cy: f.y, r: 6, fill: "#fff", stroke: CAR, "stroke-width": 3 }, svg);
        var lista = [];
        for (var k = 0; k < 7; k++) lista.push(el("circle", { cx: f.x, cy: f.y, r: 6, fill: "#3FA7A9", opacity: 0 }, svg));
        e.gotas.push({ f: f, lista: lista });
      });
      e.maoE = el("g", {}, svg); e.maoD = el("g", {}, svg);
      el("rect", { x: 120, y: 250, width: 70, height: 110, rx: 30, fill: "#F6C9A8", stroke: "#C98F6B", "stroke-width": 3 }, e.maoE);
      seta(e.maoE, 60, 305, 112, 305, RT, 7);
      el("rect", { x: 410, y: 310, width: 70, height: 110, rx: 30, fill: "#F6C9A8", stroke: "#C98F6B", "stroke-width": 3 }, e.maoD);
      seta(e.maoD, 540, 365, 488, 365, RT, 7);
      e.legenda = txt(svg, CX, 300, "", { "text-anchor": "middle", fill: DF, "font-size": 24 });
      return e;
    }
    function desenha(e, t) {
      var c = t % CICLO, aperto = suave((c - 0.8) / 0.6) * (1 - suave((c - 4.6) / 0.6));
      e.maoE.setAttribute("transform", "translate(" + (14 * aperto).toFixed(1) + " 0)");
      e.maoD.setAttribute("transform", "translate(" + (-14 * aperto).toFixed(1) + " 0)");
      e.legenda.textContent = aperto > 0.5 ? "sai por todos" : "";
      e.gotas.forEach(function (g) {
        g.lista.forEach(function (p, k) {
          var s = ((t * 1.1 + k / 7) % 1); // posição ao longo do jato (0 a 1)
          var x = g.f.x + g.f.s * 150 * s, y = g.f.y + 120 * s * s;
          p.setAttribute("cx", x.toFixed(1)); p.setAttribute("cy", y.toFixed(1));
          p.setAttribute("opacity", (aperto * (s < 0.9 ? 1 : (1 - s) * 10)).toFixed(2));
        });
      });
    }
    return continua(monta, desenha, 3);
  })();

  /* ---------- flu-pascal-transmissao: recipiente fechado por um êmbolo, com quatro pontos A, B, C e D.
     As barras mostram a pressão em cada ponto: cresce com a profundidade (Stevin). Quando o êmbolo empurra,
     TODAS as barras ganham o mesmo pedaço amarelo, o acréscimo Δp. */
  window.QuarksAnimacoes["flu-pascal-transmissao"] = (function () {
    var PONTOS = [{ n: "A", x: 120, y: 190, base: 40 }, { n: "B", x: 250, y: 300, base: 85 }, { n: "C", x: 160, y: 400, base: 125 }, { n: "D", x: 330, y: 400, base: 125 }];
    var CICLO = 7, DP = 70, YB = 440;
    function monta(box) {
      var svg = svgBase(box, 800, 500), e = { barras: [] };
      el("rect", { x: 60, y: 140, width: 330, height: 300, fill: AGUA }, svg);
      e.emb = el("rect", { x: 160, y: 60, width: 130, height: 18, rx: 4, fill: EMB, stroke: CAR, "stroke-width": 3 }, svg);
      e.agTopo = el("rect", { x: 162, y: 78, width: 126, height: 62, fill: AGUA }, svg);
      el("path", { d: "M160 20 L160 140 L60 140 L60 440 L390 440 L390 140 L290 140 L290 20", fill: "none", stroke: CAR, "stroke-width": 5 }, svg);
      e.seta = seta(svg, 225, 0, 225, 54, RT, 8);
      e.F = txt(svg, 250, 30, "F", { fill: RT, "font-size": 30, "font-style": "italic" });
      PONTOS.forEach(function (p, i) {
        el("circle", { cx: p.x, cy: p.y, r: 9, fill: CAR }, svg);
        txt(svg, p.x + 14, p.y - 10, p.n, { fill: CAR, "font-size": 26 });
        var bx = 470 + i * 80;
        el("line", { x1: bx - 10, y1: YB, x2: bx + 50, y2: YB, stroke: CAR, "stroke-width": 3 }, svg);
        el("rect", { x: bx, y: YB - p.base, width: 40, height: p.base, fill: "#3FA7A9" }, svg);
        var ex = el("rect", { x: bx, y: YB - p.base, width: 40, height: 0, fill: AM, stroke: "#C9A400", "stroke-width": 2 }, svg);
        txt(svg, bx + 20, YB + 32, p.n, { "text-anchor": "middle", fill: CAR, "font-size": 26 });
        e.barras.push({ ex: ex, base: p.base });
      });
      txt(svg, 610, 120, "pressão em cada ponto", { "text-anchor": "middle", fill: CINZA, "font-size": 22, "font-weight": 700 });
      e.dp = txt(svg, 610, 160, "", { "text-anchor": "middle", fill: "#8A6A00", "font-size": 28 });
      return e;
    }
    function desenha(e, t) {
      var c = t % CICLO, u = suave((c - 1) / 1.2) * (1 - suave((c - 5.2) / 0.8));
      var desce = 8 * u;
      e.emb.setAttribute("y", 60 + desce); e.agTopo.setAttribute("y", 78 + desce); e.agTopo.setAttribute("height", 62 - desce);
      e.seta.setAttribute("opacity", u.toFixed(2)); e.F.setAttribute("opacity", u.toFixed(2));
      e.barras.forEach(function (b) {
        var h = DP * u;
        b.ex.setAttribute("y", (YB - b.base - h).toFixed(1)); b.ex.setAttribute("height", h.toFixed(1));
      });
      e.dp.textContent = u > 0.6 ? "+Δp em todos" : "";
    }
    return continua(monta, desenha, 3);
  })();

  /* ---------- flu-pascal-prensa: prensa hidráulica com o êmbolo largo 4 vezes mais largo que o estreito
     (área 16 vezes maior). O estreito desce muito e o largo sobe 16 vezes menos; a força no largo é 16 vezes maior.
     As bolinhas no tubo mostram o óleo passando de um cilindro para o outro. */
  window.QuarksAnimacoes["flu-pascal-prensa"] = (function () {
    var X1 = 90, W1 = 60, X2 = 430, W2 = 240, TOPO1 = 140, TOPO2 = 300, FUNDO = 460, H1 = 192, CICLO = 8;
    function monta(box) {
      var svg = svgBase(box, 820, 520), e = { bolas: [] };
      el("path", { d: "M" + X1 + " 60 L" + X1 + " " + FUNDO + " L" + (X2 + W2) + " " + FUNDO + " L" + (X2 + W2) + " 180 M" + X2 + " 180 L" + X2 + " " + (FUNDO - 60) + " L" + (X1 + W1) + " " + (FUNDO - 60) + " L" + (X1 + W1) + " 60", fill: "none" }, svg);
      e.ol1 = el("rect", { x: X1, y: TOPO1, width: W1, height: FUNDO - TOPO1, fill: OLEO }, svg);
      el("rect", { x: X1 + W1, y: FUNDO - 60, width: X2 - X1 - W1, height: 60, fill: OLEO }, svg);
      e.ol2 = el("rect", { x: X2, y: TOPO2, width: W2, height: FUNDO - TOPO2, fill: OLEO }, svg);
      for (var k = 0; k < 6; k++) e.bolas.push(el("circle", { cx: 0, cy: FUNDO - 30, r: 6, fill: "#C9A400", opacity: 0 }, svg));
      el("path", { d: "M" + X1 + " 60 L" + X1 + " " + FUNDO + " L" + (X2 + W2) + " " + FUNDO + " L" + (X2 + W2) + " 180 M" + X2 + " 180 L" + X2 + " " + (FUNDO - 60) + " L" + (X1 + W1) + " " + (FUNDO - 60) + " L" + (X1 + W1) + " 60", fill: "none", stroke: CAR, "stroke-width": 5, "stroke-linejoin": "round" }, svg);
      e.emb1 = el("rect", { x: X1 + 2, y: TOPO1 - 14, width: W1 - 4, height: 14, fill: EMB, stroke: CAR, "stroke-width": 2 }, svg);
      e.g2 = el("g", {}, svg);
      el("rect", { x: X2 + 2, y: TOPO2 - 16, width: W2 - 4, height: 16, fill: EMB, stroke: CAR, "stroke-width": 2 }, e.g2);
      el("rect", { x: X2 + 40, y: TOPO2 - 96, width: W2 - 80, height: 80, rx: 10, fill: "#F1EEFD", stroke: "#9C93C4", "stroke-width": 3 }, e.g2);
      txt(e.g2, X2 + W2 / 2, TOPO2 - 48, "carga", { "text-anchor": "middle", fill: RT, "font-size": 26 });
      e.s1 = el("g", {}, svg);
      seta(e.s1, X1 + W1 / 2, TOPO1 - 90, X1 + W1 / 2, TOPO1 - 20, RT, 5);
      txt(e.s1, X1 + W1 / 2 + 20, TOPO1 - 70, "F₁", { fill: RT, "font-size": 28 });
      e.s2 = el("g", {}, svg);
      seta(e.s2, X2 + W2 + 40, TOPO2 + 10, X2 + W2 + 40, TOPO2 - 150, DF, 14);
      txt(e.s2, X2 + W2 + 64, TOPO2 - 70, "F₂ = 16 F₁", { fill: DF, "font-size": 26 });
      e.h1 = txt(svg, X1 + W1 + 14, 385, "", { fill: CAR, "font-size": 24 });
      e.h2 = txt(svg, X2 + W2 / 2, FUNDO + 40, "", { "text-anchor": "middle", fill: CAR, "font-size": 24 });
      txt(svg, X1 + W1 / 2, FUNDO + 40, "A₁", { "text-anchor": "middle", fill: CAR, "font-size": 26 });
      txt(svg, X2 - 30, FUNDO + 40, "A₂ = 16 A₁", { "text-anchor": "end", fill: CAR, "font-size": 26 });
      return e;
    }
    function desenha(e, t) {
      var c = t % CICLO, u = suave((c - 1) / 4), anda = c > 1 && c < 5;
      var d1 = H1 * u, d2 = d1 / 16;
      e.emb1.setAttribute("y", TOPO1 - 14 + d1); e.ol1.setAttribute("y", TOPO1 + d1); e.ol1.setAttribute("height", FUNDO - TOPO1 - d1);
      e.ol2.setAttribute("y", TOPO2 - d2); e.ol2.setAttribute("height", FUNDO - TOPO2 + d2);
      e.g2.setAttribute("transform", "translate(0 " + (-d2).toFixed(2) + ")");
      e.s1.setAttribute("transform", "translate(0 " + d1.toFixed(1) + ")");
      e.s2.setAttribute("transform", "translate(0 " + (-d2).toFixed(2) + ")");
      e.s1.setAttribute("opacity", c < 6.5 ? 1 : 0); e.s2.setAttribute("opacity", c < 6.5 ? 1 : 0);
      e.h1.textContent = u > 0.05 && c < 6.5 ? "desce muito" : "";
      e.h2.textContent = u > 0.05 && c < 6.5 ? "sobe 16 vezes menos" : "";
      e.bolas.forEach(function (b, k) {
        var s = (t * 0.6 + k / 6) % 1;
        b.setAttribute("cx", (X1 + W1 / 2 + s * (X2 + 60 - X1 - W1 / 2)).toFixed(1));
        b.setAttribute("opacity", anda ? 1 : 0);
      });
      if (c >= 6.5) { // volta para o começo devagar, sem setas
        var v = 1 - suave((c - 6.5) / 1.4), r1 = H1 * v, r2 = r1 / 16;
        e.emb1.setAttribute("y", TOPO1 - 14 + r1); e.ol1.setAttribute("y", TOPO1 + r1); e.ol1.setAttribute("height", FUNDO - TOPO1 - r1);
        e.ol2.setAttribute("y", TOPO2 - r2); e.ol2.setAttribute("height", FUNDO - TOPO2 + r2);
        e.g2.setAttribute("transform", "translate(0 " + (-r2).toFixed(2) + ")");
      }
    }
    return continua(monta, desenha, 5.5);
  })();

  /* ---------- flu-pascal-bomba: o elevador de verdade. O êmbolo pequeno funciona como bomba: desce empurrando óleo
     para o cilindro grande (válvula 2 abre) e sobe puxando óleo do reservatório (válvula 1 abre). A plataforma sobe
     aos poucos, bombada a bombada. No fim, a torneira se abre e o óleo volta ao reservatório. */
  window.QuarksAnimacoes["flu-pascal-bomba"] = (function () {
    var N = 6, T = 1.3, DESCE = 2.6, CICLO = N * T + DESCE + 0.8, PASSO = 14;
    function monta(box) {
      var svg = svgBase(box, 820, 520), e = {};
      // reservatório
      el("rect", { x: 30, y: 300, width: 120, height: 150, fill: OLEO }, svg);
      el("path", { d: "M30 260 L30 450 L150 450 L150 260", fill: "none", stroke: CAR, "stroke-width": 4 }, svg);
      txt(svg, 90, 245, "reservatório", { "text-anchor": "middle", fill: CINZA, "font-size": 22, "font-weight": 700 });
      // bomba (cilindro pequeno)
      el("rect", { x: 240, y: 300, width: 50, height: 150, fill: OLEO }, svg);
      e.emb = el("rect", { x: 242, y: 230, width: 46, height: 14, fill: EMB, stroke: CAR, "stroke-width": 2 }, svg);
      e.haste = el("line", { x1: 265, y1: 150, x2: 265, y2: 230, stroke: CAR, "stroke-width": 5 }, svg);
      e.vazio = el("rect", { x: 242, y: 244, width: 46, height: 56, fill: "#fff" }, svg);
      el("path", { d: "M240 200 L240 450 L290 450 L290 200", fill: "none", stroke: CAR, "stroke-width": 4 }, svg);
      txt(svg, 265, 135, "bomba", { "text-anchor": "middle", fill: CINZA, "font-size": 22, "font-weight": 700 });
      // tubos
      el("rect", { x: 150, y: 420, width: 90, height: 22, fill: OLEO, stroke: CAR, "stroke-width": 3 }, svg);
      el("rect", { x: 290, y: 420, width: 140, height: 22, fill: OLEO, stroke: CAR, "stroke-width": 3 }, svg);
      e.v1 = el("path", { d: "M184 414 L204 431 L184 448 Z", fill: "#fff", stroke: CAR, "stroke-width": 3 }, svg);
      e.v2 = el("path", { d: "M350 414 L370 431 L350 448 Z", fill: "#fff", stroke: CAR, "stroke-width": 3 }, svg);
      txt(svg, 194, 404, "1", { "text-anchor": "middle", fill: CAR, "font-size": 20 });
      txt(svg, 360, 404, "2", { "text-anchor": "middle", fill: CAR, "font-size": 20 });
      // torneira de volta (por cima)
      el("path", { d: "M540 450 L540 478 L90 478 L90 450", fill: "none", stroke: CAR, "stroke-width": 12, "stroke-linejoin": "round" }, svg);
      e.tubo = el("path", { d: "M540 450 L540 478 L90 478 L90 450", fill: "none", stroke: "#fff", "stroke-width": 6, "stroke-linejoin": "round" }, svg);
      e.torneira = el("circle", { cx: 330, cy: 478, r: 13, fill: "#fff", stroke: CAR, "stroke-width": 3 }, svg);
      txt(svg, 330, 512, "torneira", { "text-anchor": "middle", fill: CINZA, "font-size": 20, "font-weight": 700 });
      // cilindro grande e plataforma
      e.ol2 = el("rect", { x: 430, y: 340, width: 220, height: 110, fill: OLEO }, svg);
      el("path", { d: "M430 120 L430 450 L650 450 L650 120", fill: "none", stroke: CAR, "stroke-width": 5 }, svg);
      e.plat = el("g", {}, svg);
      el("rect", { x: 432, y: 324, width: 216, height: 16, fill: EMB, stroke: CAR, "stroke-width": 2 }, e.plat);
      el("path", { d: "M470 324 L470 290 Q480 262 520 260 L580 260 Q615 262 625 290 L625 324 Z", fill: "#6551D1" }, e.plat);
      txt(e.plat, 548, 300, "carro", { "text-anchor": "middle", fill: "#fff", "font-size": 22 });
      e.cont = txt(svg, 430, 56, "", { fill: CAR, "font-size": 26 });
      e.cont2 = txt(svg, 430, 92, "", { fill: DF, "font-size": 24 });
      return e;
    }
    function desenha(e, t) {
      var c = t % CICLO, n, fase, sobe;
      var corV = function (v, on) { v.setAttribute("fill", on ? AM : "#fff"); };
      if (c < N * T) {
        n = Math.floor(c / T); fase = (c % T) / T;
        var desc = fase < 0.5 ? suave(fase / 0.5) : 1 - suave((fase - 0.5) / 0.5);
        sobe = (n + (fase < 0.5 ? suave(fase / 0.5) : 1)) * PASSO;
        var y = 230 + 50 * desc;
        e.emb.setAttribute("y", y); e.haste.setAttribute("y2", y); e.vazio.setAttribute("y", y + 14); e.vazio.setAttribute("height", Math.max(0, 56 - 50 * desc));
        corV(e.v2, fase < 0.5); corV(e.v1, fase >= 0.5);
        e.cont.textContent = "bombadas: " + (n + (fase >= 0.5 ? 1 : 0));
        e.cont2.textContent = fase < 0.5 ? "empurra óleo" : "puxa do reservatório";
        e.tubo.setAttribute("stroke", "#fff"); e.torneira.setAttribute("fill", "#fff");
      } else {
        var u = suave((c - N * T - 0.4) / DESCE);
        sobe = N * PASSO * (1 - u);
        corV(e.v1, false); corV(e.v2, false);
        e.tubo.setAttribute("stroke", c - N * T < DESCE + 0.4 ? OLEO : "#fff");
        e.torneira.setAttribute("fill", c - N * T < DESCE + 0.4 ? AM : "#fff");
        e.cont.textContent = "torneira aberta:";
        e.cont2.textContent = "o carro desce";
      }
      e.plat.setAttribute("transform", "translate(0 " + (-sobe).toFixed(1) + ")");
      e.ol2.setAttribute("y", 340 - sobe); e.ol2.setAttribute("height", 110 + sobe);
    }
    return continua(monta, desenha, 3 * T + 0.3);
  })();

  document.addEventListener("DOMContentLoaded", function () {
    ["flu-pascal-garrafa", "flu-pascal-transmissao", "flu-pascal-prensa", "flu-pascal-bomba"].forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
