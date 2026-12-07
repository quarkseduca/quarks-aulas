/* Animações de Física quântica, partes 1 e 2 (Física, PISM III): a onda eletromagnética (campos E e B),
   a antena que irradia, o espectro eletromagnético, a modulação AM e FM, o radar e a ampola de raios X.
   Todas as animações deste arquivo começam por "ep-". Só rodam na tela aberta, depois do clique que mostra a figura,
   e mostram um quadro parado quando o sistema pede menos movimento (prefers-reduced-motion). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var D = "#0F8B8D", DF = "#0B6B6D", DC = "#E0F4F4", ROXO = "#6551D1", RT = "#3F2FA0", AM = "#FFD10C",
      CAR = "#292B2C", CINZA = "#5E5A70", LIN = "#DCD6F3";
  var TAU = Math.PI * 2;

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": 800, "font-size": 24, fill: CAR }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function reduz() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  function seta(pai, x1, y1, x2, y2, cor, larg) {
    var g = el("g", {}, pai), a = Math.atan2(y2 - y1, x2 - x1), s = 14;
    el("line", { x1: x1, y1: y1, x2: x2 - Math.cos(a) * 6, y2: y2 - Math.sin(a) * 6, stroke: cor, "stroke-width": larg || 4, "stroke-linecap": "round" }, g);
    el("path", { d: "M" + x2 + " " + y2 + " L" + (x2 - s * Math.cos(a - 0.45)) + " " + (y2 - s * Math.sin(a - 0.45)) + " L" + (x2 - s * Math.cos(a + 0.45)) + " " + (y2 - s * Math.sin(a + 0.45)) + " Z", fill: cor }, g);
    return g;
  }
  function caminho(fn, x0, x1, passo) {
    var d = "";
    for (var x = x0; x <= x1 + 0.01; x += passo) d += (d ? " L" : "M") + x.toFixed(1) + " " + fn(x).toFixed(1);
    return d;
  }
  function laco(monta, desenha, tFixo) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, tFixo); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          desenha(e, (agora - t0) / 1000);
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = null; box.innerHTML = ""; },
      inicia: function (box) { box.innerHTML = ""; }
    };
  }

  /* ---------- ep-onda: onda eletromagnética andando para a direita. O campo elétrico E oscila na vertical e o
     magnético B na direção que sai do plano (desenhado em perspectiva), em fase e perpendiculares à propagação. */
  window.QuarksAnimacoes["ep-onda"] = laco(function (box) {
    var svg = svgBase(box, 920, 440), e = { vE: [], vB: [] };
    el("line", { x1: 40, y1: 220, x2: 880, y2: 220, stroke: CAR, "stroke-width": 3 }, svg);
    seta(svg, 820, 220, 900, 220, CAR, 4);
    txt(svg, 880, 255, "v = c", { "text-anchor": "end", "font-size": 22 });
    for (var i = 0; i < 26; i++) {
      e.vE.push(el("line", { stroke: D, "stroke-width": 3, "stroke-opacity": 0.55 }, svg));
      e.vB.push(el("line", { stroke: ROXO, "stroke-width": 3, "stroke-opacity": 0.45 }, svg));
    }
    e.cE = el("path", { fill: "none", stroke: D, "stroke-width": 5 }, svg);
    e.cB = el("path", { fill: "none", stroke: ROXO, "stroke-width": 5 }, svg);
    txt(svg, 60, 70, "campo elétrico E", { fill: DF, "font-size": 24 });
    txt(svg, 60, 410, "campo magnético B", { fill: RT, "font-size": 24 });
    return e;
  }, function (e, t) {
    if (t === undefined) t = 0.6;
    var L = 300, T = 2.8, A = 120, k = function (x) { return Math.sin(TAU * (x / L - t / T)); };
    /* B: oscila "para fora do plano", desenhado na diagonal (dx = 0,55 a, dy = 0,45 a) */
    e.cE.setAttribute("d", caminho(function (x) { return 220 - A * k(x); }, 40, 840, 6));
    var dB = "";
    for (var x = 40; x <= 840; x += 6) { var a = 0.8 * A * k(x); dB += (dB ? " L" : "M") + (x - 0.45 * a).toFixed(1) + " " + (220 + 0.55 * a).toFixed(1); }
    e.cB.setAttribute("d", dB);
    e.vE.forEach(function (l, i) {
      var xx = 52 + i * 31, a = A * k(xx);
      l.setAttribute("x1", xx); l.setAttribute("y1", 220); l.setAttribute("x2", xx); l.setAttribute("y2", (220 - a).toFixed(1));
      var b = 0.8 * A * k(xx);
      e.vB[i].setAttribute("x1", xx); e.vB[i].setAttribute("y1", 220);
      e.vB[i].setAttribute("x2", (xx - 0.45 * b).toFixed(1)); e.vB[i].setAttribute("y2", (220 + 0.55 * b).toFixed(1));
    });
  }, 0.6);

  /* ---------- ep-antena: a carga sobe e desce na antena (carga acelerada) e lança frentes de onda que se afastam. */
  window.QuarksAnimacoes["ep-antena"] = laco(function (box) {
    var svg = svgBase(box, 640, 440), e = { arcos: [] };
    el("line", { x1: 120, y1: 80, x2: 120, y2: 380, stroke: CINZA, "stroke-width": 8, "stroke-linecap": "round" }, svg);
    for (var i = 0; i < 5; i++) e.arcos.push(el("path", { fill: "none", stroke: D, "stroke-width": 4 }, svg));
    e.q = el("circle", { cx: 120, r: 16, fill: "#E04F5F", stroke: CAR, "stroke-width": 2 }, svg);
    e.mais = txt(svg, 120, 0, "+", { "text-anchor": "middle", fill: "#fff", "font-size": 24 });
    txt(svg, 120, 420, "antena", { "text-anchor": "middle", fill: CINZA, "font-size": 22 });
    return e;
  }, function (e, t) {
    if (t === undefined) t = 1;
    var T = 1.6, y = 230 - 90 * Math.sin(TAU * t / T);
    e.q.setAttribute("cy", y.toFixed(1)); e.mais.setAttribute("y", (y + 8).toFixed(1));
    e.arcos.forEach(function (a, i) {
      var r = 40 + ((t / T + i) % 5) * 100, op = Math.max(0, 1 - r / 540);
      a.setAttribute("d", "M" + (120 + r * Math.cos(-0.9)).toFixed(1) + " " + (230 + r * Math.sin(-0.9)).toFixed(1) + " A" + r + " " + r + " 0 0 1 " + (120 + r * Math.cos(0.9)).toFixed(1) + " " + (230 + r * Math.sin(0.9)).toFixed(1));
      a.setAttribute("stroke-opacity", op.toFixed(2));
    });
  }, 1);

  /* ---------- ep-espectro: a faixa do espectro, da rádio aos raios gama. Uma onda com comprimento cada vez menor
     se desenha da esquerda para a direita; a faixa visível aparece com as cores. Toca uma vez e para. */
  window.QuarksAnimacoes["ep-espectro"] = laco(function (box) {
    var svg = svgBase(box, 1180, 330), e = {};
    var faixas = [["rádio", 0, 250], ["micro-ondas", 250, 430], ["infravermelho", 430, 600], ["", 600, 660], ["ultravioleta", 660, 820], ["raios X", 820, 990], ["raios gama", 990, 1160]];
    var defs = el("defs", {}, svg), gr = el("linearGradient", { id: "ep-arco", x1: 0, x2: 1, y1: 0, y2: 0 }, defs);
    ["#D7263D", "#F46036", "#FFD10C", "#2BB673", "#2F6BFF", "#4B39B3", "#7B2CBF"].forEach(function (c, i) { el("stop", { offset: (i / 6).toFixed(3), "stop-color": c }, gr); });
    faixas.forEach(function (f, i) {
      el("rect", { x: 10 + f[1], y: 170, width: f[2] - f[1], height: 60, fill: i === 3 ? "url(#ep-arco)" : (i % 2 ? "#CFEDED" : DC), stroke: "#fff", "stroke-width": 2 }, svg);
      if (f[0]) txt(svg, 10 + (f[1] + f[2]) / 2, 210, f[0], { "text-anchor": "middle", fill: DF, "font-size": f[0].length > 10 ? 18 : 20 });
    });
    txt(svg, 640, 158, "visível", { "text-anchor": "middle", fill: RT, "font-size": 20 });
    seta(svg, 10, 275, 1170, 275, CAR, 3);
    txt(svg, 10, 305, "frequência aumenta →", { fill: CAR, "font-size": 22 });
    txt(svg, 1170, 305, "← comprimento de onda diminui", { "text-anchor": "end", fill: CINZA, "font-size": 22 });
    e.onda = el("path", { fill: "none", stroke: ROXO, "stroke-width": 4 }, svg);
    return e;
  }, function (e, t) {
    if (t === undefined) t = 99;
    var u = Math.min(t, 4) / 4, xmax = 10 + 1160 * u;
    /* fase com frequência crescendo exponencialmente ao longo de x */
    var fase = function (x) { var s = (x - 10) / 1160; return TAU * 1.2 * (Math.pow(30, s) - 1) / Math.log(30) * 6; };
    e.onda.setAttribute("d", caminho(function (x) { return 80 - 45 * Math.sin(fase(x)); }, 10, Math.max(xmax, 11), 1.5));
  }, undefined);

  /* ---------- ep-modula: o sinal do som, a portadora em AM (amplitude acompanha o som) e em FM (frequência acompanha
     o som). As três linhas se desenham uma vez e ficam. */
  window.QuarksAnimacoes["ep-modula"] = laco(function (box) {
    var svg = svgBase(box, 980, 560), e = {};
    txt(svg, 0, 40, "som", { fill: CINZA, "font-size": 24 });
    txt(svg, 0, 225, "AM", { fill: DF, "font-size": 28 });
    txt(svg, 0, 415, "FM", { fill: RT, "font-size": 28 });
    [80, 260, 450].forEach(function (y) { el("line", { x1: 80, y1: y, x2: 960, y2: y, stroke: LIN, "stroke-width": 2 }, svg); });
    e.som = el("path", { fill: "none", stroke: CINZA, "stroke-width": 4 }, svg);
    e.am = el("path", { fill: "none", stroke: D, "stroke-width": 3 }, svg);
    e.env = el("path", { fill: "none", stroke: D, "stroke-width": 2, "stroke-dasharray": "6 6", "stroke-opacity": 0.6 }, svg);
    e.fm = el("path", { fill: "none", stroke: ROXO, "stroke-width": 3 }, svg);
    return e;
  }, function (e, t) {
    if (t === undefined) t = 99;
    var u = Math.min(t, 4) / 4, xm = 80 + 880 * u;
    if (xm < 81) xm = 81;
    var s = function (x) { return Math.sin(TAU * (x - 80) / 440); };
    e.som.setAttribute("d", caminho(function (x) { return 80 - 40 * s(x); }, 80, xm, 3));
    e.am.setAttribute("d", caminho(function (x) { return 260 - (55 + 35 * s(x)) * Math.sin(TAU * (x - 80) / 22); }, 80, xm, 1.5));
    e.env.setAttribute("d", caminho(function (x) { return 260 - (55 + 35 * s(x)); }, 80, xm, 3));
    /* FM: fase = integral da frequência; f = f0 (1 + 0,45 s) */
    var d = "", fase = 0, dx = 1.5;
    for (var x = 80; x <= xm; x += dx) {
      fase += TAU * dx / 26 * (1 + 0.45 * s(x));
      d += (d ? " L" : "M") + x.toFixed(1) + " " + (450 - 60 * Math.sin(fase)).toFixed(1);
    }
    e.fm.setAttribute("d", d);
  }, undefined);

  /* ---------- ep-radar: o radar emite um pulso de micro-ondas, que vai até o avião e volta como eco.
     O caminho total é 2d. Ciclo de 5 s. */
  window.QuarksAnimacoes["ep-radar"] = laco(function (box) {
    var svg = svgBase(box, 940, 400), e = {};
    el("line", { x1: 0, y1: 360, x2: 940, y2: 360, stroke: CAR, "stroke-width": 3 }, svg);
    el("path", { d: "M60 360 L90 300 L120 360 Z", fill: CINZA }, svg);
    el("path", { d: "M50 300 Q90 250 140 280", fill: "none", stroke: CAR, "stroke-width": 8, "stroke-linecap": "round" }, svg);
    txt(svg, 90, 392, "radar", { "text-anchor": "middle", fill: CINZA, "font-size": 20 });
    var av = el("g", { transform: "translate(800 110)" }, svg);
    el("path", { d: "M-60 0 L60 0 L75 -8 L60 8 L-60 8 Z", fill: DF }, av);
    el("path", { d: "M-10 4 L-30 40 L0 40 L20 4 Z", fill: DF }, av);
    el("path", { d: "M-55 0 L-70 -28 L-48 -28 L-35 0 Z", fill: DF }, av);
    el("line", { x1: 110, y1: 290, x2: 760, y2: 120, stroke: LIN, "stroke-width": 2, "stroke-dasharray": "6 8" }, svg);
    e.p = el("path", { fill: "none", stroke: AM, "stroke-width": 6, "stroke-linecap": "round" }, svg);
    e.rot = txt(svg, 470, 300, "", { "text-anchor": "middle", fill: RT, "font-size": 24 });
    return e;
  }, function (e, t) {
    if (t === undefined) t = 2.2;
    var u = (t % 5) / 5, x0 = 110, y0 = 290, x1 = 760, y1 = 120, k = u < 0.5 ? u * 2 : 2 - u * 2;
    var x = x0 + (x1 - x0) * k, y = y0 + (y1 - y0) * k, a = Math.atan2(y1 - y0, x1 - x0), L = 40;
    e.p.setAttribute("d", "M" + (x - L * Math.cos(a) / 2).toFixed(1) + " " + (y - L * Math.sin(a) / 2).toFixed(1) + " L" + (x + L * Math.cos(a) / 2).toFixed(1) + " " + (y + L * Math.sin(a) / 2).toFixed(1));
    e.p.setAttribute("stroke", u < 0.5 ? AM : "#F2A900");
    e.rot.textContent = u < 0.5 ? "o pulso vai…" : "…e o eco volta: caminho total 2d";
  }, 2.2);

  /* ---------- ep-raiox: na ampola com vácuo, o filamento aquecido solta elétrons, a alta ddp os acelera até o alvo
     de tungstênio, e os elétrons freados emitem raios X (ondinhas que saem para baixo). */
  window.QuarksAnimacoes["ep-raiox"] = laco(function (box) {
    var svg = svgBase(box, 900, 460), e = { el: [], rx: [] };
    el("rect", { x: 60, y: 90, width: 780, height: 200, rx: 100, fill: "#F7F6FC", stroke: CINZA, "stroke-width": 4 }, svg);
    txt(svg, 450, 80, "vácuo", { "text-anchor": "middle", fill: CINZA, "font-size": 20 });
    el("path", { d: "M140 170 l10 -12 l10 24 l10 -24 l10 24 l10 -24 l10 12", fill: "none", stroke: "#E04F5F", "stroke-width": 5 }, svg);
    txt(svg, 170, 240, "filamento", { "text-anchor": "middle", fill: CAR, "font-size": 20 });
    txt(svg, 170, 266, "(−)", { "text-anchor": "middle", fill: CAR, "font-size": 20 });
    el("path", { d: "M700 110 L760 110 L760 250 L650 250 Z", fill: CINZA }, svg);
    el("line", { x1: 650, y1: 250, x2: 700, y2: 110, stroke: AM, "stroke-width": 6 }, svg);
    txt(svg, 740, 285, "alvo (+)", { "text-anchor": "middle", fill: CAR, "font-size": 20 });
    for (var i = 0; i < 6; i++) e.el.push(el("circle", { r: 7, fill: D }, svg));
    for (var j = 0; j < 3; j++) e.rx.push(el("path", { fill: "none", stroke: ROXO, "stroke-width": 4 }, svg));
    txt(svg, 520, 440, "raios X", { "text-anchor": "middle", fill: RT, "font-size": 24 });
    seta(svg, 260, 330, 560, 330, D, 3);
    txt(svg, 410, 360, "elétrons acelerados", { "text-anchor": "middle", fill: DF, "font-size": 20 });
    return e;
  }, function (e, t) {
    if (t === undefined) t = 0.9;
    e.el.forEach(function (c, i) {
      var k = ((t / 1.8) + i / 6) % 1, x = 200 + 470 * k * k;
      c.setAttribute("cx", x.toFixed(1)); c.setAttribute("cy", (175 + 4 * Math.sin(i * 2.1)).toFixed(1));
    });
    e.rx.forEach(function (p, i) {
      var k = ((t / 2.4) + i / 3) % 1, x0 = 660 - 110 * k, y0 = 230 + 150 * k;
      p.setAttribute("d", caminho(function (x) { return y0 + (660 - x) * 1.1 - (660 - x0) * 1.1 + 7 * Math.sin((x - x0) / 5); }, x0 - 40, x0, 2));
      p.setAttribute("stroke-opacity", (1 - k * 0.8).toFixed(2));
    });
  }, 0.9);
})();
