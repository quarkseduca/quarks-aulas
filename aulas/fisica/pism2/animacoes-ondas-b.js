/* Animações das Partes 4 e 5 de Ondas (Física, PISM II): superposição de pulsos, onda estacionária, interferência
   de duas fontes, experimento de Young e espectro eletromagnético. Todas começam por "oo-onda-b-". Só rodam na tela
   aberta, depois do clique que mostra a figura, e mostram a figura parada quando o sistema pede menos movimento. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var D = "#0F8B8D", DF = "#0B6B6D", ROXO = "#6551D1", RT = "#3F2FA0", LIL = "#F1EEFD",
      AM = "#FFD10C", CAR = "#292B2C", CINZA = "#5E5A70", LIN = "#DCD6F3";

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
    var g = el("g", {}, pai), a = Math.atan2(y2 - y1, x2 - x1), c = larg * 1.6 + 8;
    el("line", { x1: x1, y1: y1, x2: x2 - c * Math.cos(a) * 0.8, y2: y2 - c * Math.sin(a) * 0.8, stroke: cor, "stroke-width": larg, "stroke-linecap": "round" }, g);
    el("path", { d: "M" + x2 + " " + y2 + " L" + (x2 - c * Math.cos(a) + c * 0.6 * Math.sin(a)) + " " + (y2 - c * Math.sin(a) - c * 0.6 * Math.cos(a)) +
      " L" + (x2 - c * Math.cos(a) - c * 0.6 * Math.sin(a)) + " " + (y2 - c * Math.sin(a) + c * 0.6 * Math.cos(a)) + " Z", fill: cor }, g);
    return g;
  }
  /* Laço padrão: desenha(estado, t, tt); com PAUSA > 0 recomeça depois de parar no fim. */
  function anima(monta, desenha, DUR, PAUSA) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, DUR, DUR); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var t = (agora - t0) / 1000;
          if (PAUSA && t > DUR + PAUSA) { t0 = agora; t = 0; }
          desenha(e, Math.min(DUR, t), t);
          if (PAUSA || t < DUR) requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); }
    };
  }
  var SEMPRE = 1e6; // pausa enorme: a figura fica no fim, e o movimento (tt) continua

  /* 1. Superposição: dois pulsos se cruzam numa corda; em cima, do mesmo lado (3 cm e 2 cm); embaixo, em lados opostos. */
  window.QuarksAnimacoes["oo-onda-b-superposicao"] = (function () {
    var W = 760, H = 470, ESC = 26, MEIA = 80, V = 100;
    function bump(u) { return Math.abs(u) < MEIA ? Math.cos(Math.PI * u / (2 * MEIA)) : 0; }
    function monta(box) {
      var svg = svgBase(box, W, H), linhas = [];
      [[150, 2, "Mesmo lado"], [370, -2, "Lados opostos"]].forEach(function (c) {
        var y0 = c[0];
        txt(svg, 20, y0 - 104, c[2], { fill: CINZA, "font-size": 24 });
        el("line", { x1: 20, y1: y0, x2: 740, y2: y0, stroke: LIN, "stroke-width": 3 }, svg);
        linhas.push({
          y0: y0, h2: c[1],
          a: el("path", { fill: "none", stroke: ROXO, "stroke-width": 3, "stroke-dasharray": "8 7" }, svg),
          b: el("path", { fill: "none", stroke: D, "stroke-width": 3, "stroke-dasharray": "8 7" }, svg),
          r: el("path", { fill: "none", stroke: CAR, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, svg),
          rot: txt(svg, 380, y0 - 100, "", { "text-anchor": "middle", fill: RT, "font-size": 30 })
        });
      });
      return { linhas: linhas };
    }
    function desenha(e, t) {
      var xa = 80 + V * t, xb = 680 - V * t;
      e.linhas.forEach(function (L) {
        var pa = "", pb = "", pr = "";
        for (var x = 20; x <= 740; x += 4) {
          var ya = 3 * ESC * bump(x - xa), yb = L.h2 * ESC * bump(x - xb);
          var c = (x === 20 ? "M" : "L");
          pa += c + x + " " + (L.y0 - ya).toFixed(1) + " ";
          pb += c + x + " " + (L.y0 - yb).toFixed(1) + " ";
          pr += c + x + " " + (L.y0 - ya - yb).toFixed(1) + " ";
        }
        L.a.setAttribute("d", pa); L.b.setAttribute("d", pb); L.r.setAttribute("d", pr);
        var junto = Math.abs(xa - xb) < 14;
        L.rot.textContent = junto ? (L.h2 > 0 ? "3 + 2 = 5 cm" : "3 + (−2) = 1 cm") : "";
      });
    }
    return anima(monta, desenha, 6, 1.5);
  })();

  /* 2. Onda estacionária numa corda presa nas pontas: quatro fusos, nós parados e ventres com amplitude 2a. */
  window.QuarksAnimacoes["oo-onda-b-estacionaria"] = (function () {
    var W = 760, H = 470, X0 = 60, X1 = 700, Y0 = 230, AMP = 95, FUSO = 160, T = 1.6;
    function monta(box) {
      var svg = svgBase(box, W, H);
      el("rect", { x: X0 - 22, y: Y0 - 140, width: 22, height: 280, rx: 4, fill: CAR }, svg);
      el("rect", { x: X1, y: Y0 - 140, width: 22, height: 280, rx: 4, fill: CAR }, svg);
      var env = "";
      [1, -1].forEach(function (s) {
        for (var x = X0; x <= X1; x += 4) env += (x === X0 ? "M" : "L") + x + " " + (Y0 - s * AMP * Math.sin(Math.PI * (x - X0) / FUSO)).toFixed(1) + " ";
      });
      el("path", { d: env, fill: "none", stroke: LIN, "stroke-width": 3, "stroke-dasharray": "9 8" }, svg);
      el("line", { x1: X0, y1: Y0, x2: X1, y2: Y0, stroke: LIN, "stroke-width": 2 }, svg);
      var corda = el("path", { fill: "none", stroke: D, "stroke-width": 6, "stroke-linecap": "round" }, svg);
      for (var k = 0; k <= 4; k++) {
        var xn = X0 + k * FUSO;
        el("circle", { cx: xn, cy: Y0, r: 9, fill: ROXO }, svg);
        txt(svg, xn, Y0 + 150, "N", { "text-anchor": "middle", fill: ROXO, "font-size": 28 });
        if (k < 4) {
          txt(svg, xn + FUSO / 2, Y0 - 118, "V", { "text-anchor": "middle", fill: DF, "font-size": 28 });
        }
      }
      return { corda: corda };
    }
    function desenha(e, t, tt) {
      var c = Math.cos(2 * Math.PI * tt / T), p = "";
      for (var x = X0; x <= X1; x += 4) p += (x === X0 ? "M" : "L") + x + " " + (Y0 - AMP * c * Math.sin(Math.PI * (x - X0) / FUSO)).toFixed(1) + " ";
      e.corda.setAttribute("d", p);
    }
    return anima(monta, desenha, 0.01, SEMPRE);
  })();

  /* 3. Duas fontes em fase numa cuba: cristas (cheias) e vales (tracejados) se espalham; linhas ventrais e nodais. */
  window.QuarksAnimacoes["oo-onda-b-duas-fontes"] = (function () {
    var W = 760, H = 470, CX = 380, CY = 235, C = 80, LAM = 64, VEL = 40, RMAX = 520;
    function hiperbole(g, dd, cor, tracejado) {
      var a = dd / 2, b2 = C * C - a * a, p1 = "", p2 = "";
      for (var y = -CY; y <= CY; y += 6) {
        var x = a === 0 ? 0 : a * Math.sqrt(1 + y * y / b2);
        p1 += (y === -CY ? "M" : "L") + (CX + x).toFixed(1) + " " + (CY + y) + " ";
        p2 += (y === -CY ? "M" : "L") + (CX - x).toFixed(1) + " " + (CY + y) + " ";
      }
      var at = { fill: "none", stroke: cor, "stroke-width": 4, "stroke-linecap": "round" };
      if (tracejado) at["stroke-dasharray"] = "4 10";
      el("path", Object.assign({ d: p1 }, at), g);
      if (a) el("path", Object.assign({ d: p2 }, at), g);
    }
    function monta(box) {
      var svg = svgBase(box, W, H);
      var cl = el("clipPath", { id: "oo-onda-b-cuba" }, el("defs", {}, svg));
      el("rect", { x: 0, y: 0, width: W, height: H, rx: 26 }, cl);
      el("rect", { x: 0, y: 0, width: W, height: H, rx: 26, fill: LIL }, svg);
      var ondas = el("g", { "clip-path": "url(#oo-onda-b-cuba)" }, svg);
      var circs = [];
      for (var n = 0; n < 2 * Math.ceil(RMAX / LAM); n++) {
        [CX - C, CX + C].forEach(function (fx) {
          var crista = n % 2 === 0;
          circs.push({ n: n, c: el("circle", { cx: fx, cy: CY, r: 1, fill: "none", stroke: crista ? D : CINZA, "stroke-width": crista ? 2.5 : 1.6, "stroke-dasharray": crista ? "" : "5 6" }, ondas) });
        });
      }
      var linhas = el("g", { "clip-path": "url(#oo-onda-b-cuba)" }, svg);
      hiperbole(linhas, 0, ROXO, false);
      hiperbole(linhas, LAM, ROXO, false);
      hiperbole(linhas, LAM / 2, CAR, true);
      hiperbole(linhas, 3 * LAM / 2, CAR, true);
      [[CX - C, "F₁"], [CX + C, "F₂"]].forEach(function (f) {
        el("circle", { cx: f[0], cy: CY, r: 12, fill: AM, stroke: CAR, "stroke-width": 2.5 }, svg);
        txt(svg, f[0], CY + 44, f[1], { "text-anchor": "middle", fill: CAR, "font-size": 24 });
      });
      txt(svg, CX, 30, "V₀", { "text-anchor": "middle", fill: ROXO, "font-size": 24 });
      return { circs: circs };
    }
    function desenha(e, t, tt) {
      var off = (VEL * tt) % (2 * LAM);
      e.circs.forEach(function (o) {
        var r = (off + o.n * LAM / 2) % (2 * Math.ceil(RMAX / LAM) * LAM / 2);
        o.c.setAttribute("r", Math.max(0.1, r).toFixed(1));
        o.c.setAttribute("opacity", r < 2 ? 0 : Math.max(0.15, 1 - r / RMAX).toFixed(2));
      });
    }
    return anima(monta, desenha, 0.01, SEMPRE);
  })();

  /* 4. Experimento de Young: a luz passa por duas fendas, as ondas se superpõem e as franjas aparecem na tela.
     O brilho da tela sai da própria diferença de caminhos (cos² de π·Δd/λ), com as mesmas medidas do desenho. */
  window.QuarksAnimacoes["oo-onda-b-young"] = (function () {
    var W = 760, H = 470, XB = 190, XT = 560, YA = 175, YB = 295, CY = 235, LAM = 30, VEL = 36;
    function dd(y) { return Math.abs(Math.hypot(XT - XB, y - YA) - Math.hypot(XT - XB, y - YB)); }
    function monta(box) {
      var svg = svgBase(box, W, H);
      var cl = el("clipPath", { id: "oo-onda-b-yclip" }, el("defs", {}, svg));
      el("rect", { x: XB, y: 10, width: XT - XB, height: H - 20 }, cl);
      for (var i = 0; i < 4; i++) seta(svg, 20, CY - 45 + 30 * i, 150, CY - 45 + 30 * i, AM, 5);
      txt(svg, 20, CY - 70, "luz de uma cor", { fill: CINZA, "font-size": 20 });
      el("rect", { x: XB - 6, y: 20, width: 12, height: YA - 8 - 20, fill: CAR }, svg);
      el("rect", { x: XB - 6, y: YA + 8, width: 12, height: YB - YA - 16, fill: CAR }, svg);
      el("rect", { x: XB - 6, y: YB + 8, width: 12, height: H - 20 - YB - 8, fill: CAR }, svg);
      txt(svg, XB - 18, YA + 8, "A", { "text-anchor": "end", fill: CAR, "font-size": 22 });
      txt(svg, XB - 18, YB + 8, "B", { "text-anchor": "end", fill: CAR, "font-size": 22 });
      var g = el("g", { "clip-path": "url(#oo-onda-b-yclip)" }, svg), arcos = [];
      for (var n = 0; n < 16; n++) [YA, YB].forEach(function (yf) { arcos.push({ n: n, c: el("circle", { cx: XB, cy: yf, r: 1, fill: "none", stroke: D, "stroke-width": 2 }, g) }); });
      el("rect", { x: XT, y: 20, width: 10, height: H - 40, fill: CAR }, svg);
      var franjas = el("g", {}, svg);
      for (var y = 20; y < H - 20; y += 3) {
        var u = Math.cos(Math.PI * dd(y + 1.5) / LAM);
        el("rect", { x: XT + 14, y: y, width: 48, height: 3, fill: AM, opacity: (u * u).toFixed(2) }, franjas);
      }
      el("rect", { x: XT + 14, y: 20, width: 48, height: H - 40, fill: "none", stroke: CAR, "stroke-width": 2 }, svg);
      var rot = el("g", {}, svg);
      for (var p = 0; p <= 3; p++) {
        var alvo = p * LAM / 2, yy = CY;
        while (yy < H - 30 && dd(yy) < alvo) yy += 0.5;
        if (yy >= H - 30) continue;
        [yy, 2 * CY - yy].forEach(function (yq, k) {
          if (p === 0 && k) return;
          txt(rot, XT + 72, yq + 7, p % 2 ? "escura" : "clara", { fill: p % 2 ? CINZA : CAR, "font-size": 19 });
        });
      }
      txt(svg, XT + 38, H, "tela", { "text-anchor": "middle", fill: CINZA, "font-size": 20 });
      return { arcos: arcos, franjas: franjas, rot: rot };
    }
    function desenha(e, t, tt) {
      var off = (VEL * tt) % LAM, alcance = VEL * tt;
      e.arcos.forEach(function (o) {
        var r = off + o.n * LAM;
        o.c.setAttribute("r", r.toFixed(1));
        o.c.setAttribute("opacity", r > alcance + 1 ? 0 : Math.max(0.2, 1 - r / 480).toFixed(2));
      });
      e.franjas.setAttribute("opacity", suave((t - 2) / 2).toFixed(2));
      e.rot.setAttribute("opacity", suave((t - 3.5) / 1).toFixed(2));
    }
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, 5, 14); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var t = (agora - t0) / 1000;
          desenha(e, Math.min(5, t), t);
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); }
    };
  })();

  /* 5. Espectro eletromagnético: uma onda cujo comprimento de onda encolhe da faixa de rádio até os raios gama. */
  window.QuarksAnimacoes["oo-onda-b-espectro"] = (function () {
    var W = 1720, H = 300, X0 = 20, X1 = 1700, Y0 = 110, AMP = 60;
    var FAIXAS = [["Rádio", 330], ["Micro-ondas", 290], ["Infravermelho", 300], ["Visível", 110], ["Ultravioleta", 260], ["Raios X", 210], ["Gama", 180]];
    function monta(box) {
      var svg = svgBase(box, W, H), x = X0;
      var defs = el("defs", {}, svg);
      var gr = el("linearGradient", { id: "oo-onda-b-arco", x1: 0, x2: 1, y1: 0, y2: 0 }, defs);
      ["#C0392B", "#E67E22", "#F1C40F", "#27AE60", "#2E86DE", "#6C3CC9"].forEach(function (c, i) { el("stop", { offset: (i / 5).toFixed(2), "stop-color": c }, gr); });
      FAIXAS.forEach(function (f, i) {
        var vis = f[0] === "Visível";
        el("rect", { x: x, y: 196, width: f[1] - 4, height: 40, rx: 10, fill: vis ? "url(#oo-onda-b-arco)" : (i % 2 ? LIL : "#E6E1FA") }, svg);
        txt(svg, x + (f[1] - 4) / 2, 268, f[0], { "text-anchor": "middle", fill: vis ? RT : CAR, "font-size": vis ? 22 : 24 });
        x += f[1];
      });
      el("line", { x1: X0, y1: Y0, x2: X1, y2: Y0, stroke: LIN, "stroke-width": 2 }, svg);
      var pts = [], fase = 0, xx;
      for (xx = X0; xx <= X1; xx += 2) {
        var u = (xx - X0) / (X1 - X0), lam = 420 * Math.pow(9 / 420, u);
        fase += 2 * Math.PI * 2 / lam;
        pts.push([xx, Y0 - AMP * Math.sin(fase)]);
      }
      var p = "";
      pts.forEach(function (q, i) { p += (i ? "L" : "M") + q[0] + " " + q[1].toFixed(1) + " "; });
      var cl = el("clipPath", { id: "oo-onda-b-revela" }, defs);
      var jan = el("rect", { x: X0 - 10, y: 0, width: 0, height: 190 }, cl);
      el("path", { d: p, fill: "none", stroke: ROXO, "stroke-width": 4, "stroke-linejoin": "round", "clip-path": "url(#oo-onda-b-revela)" }, svg);
      return { jan: jan };
    }
    function desenha(e, t) { e.jan.setAttribute("width", (suave(t / 4) * (X1 - X0 + 20)).toFixed(1)); }
    return anima(monta, desenha, 4, 0);
  })();

  document.addEventListener("DOMContentLoaded", function () {
    Object.keys(window.QuarksAnimacoes).forEach(function (nome) {
      if (nome.indexOf("oo-onda-b-") !== 0) return;
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
