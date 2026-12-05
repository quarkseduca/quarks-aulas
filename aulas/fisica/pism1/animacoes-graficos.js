/* Animações das partes de Gráficos do movimento (Física, PISM I).
   "graf-mov": um veículo anda numa pista e, ao mesmo tempo, um ponto percorre os gráficos (s × t, v × t, a × t)
   desenhando a curva; quando pedido, a área sob o gráfico vai sendo pintada (acima do eixo e abaixo, com sinal).
   O caso vem de data-caso. Os números são os dos exemplos da apostila (cap. 2, 2.7).
   "graf-secante": no gráfico de s = t², a secante por (3; 9) e por um ponto que se aproxima vira a tangente. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#0F8B8D", dForte: "#0B6B6D", roxo: "#6551D1", roxoT: "#3F2FA0", cinza: "#5E5A70", grade: "#E4DEFB", eixo: "#5E5A70", ouro: "#E0A800", ouroT: "#8A6A00", lilas: "#8C7BEA" };

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function num(x, d) {
    if (Math.abs(x) < 0.5 * Math.pow(10, -d)) x = 0;
    return x.toFixed(d).replace(".", ",").replace("-", "−");
  }
  function reduz() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }

  /* Veículos desenhados com a frente para a direita, com a origem no ponto de contato da frente com a pista. */
  function carro(pai, cor) {
    var g = el("g", {}, pai), c = el("g", {}, g);
    el("rect", { x: -96, y: -52, width: 96, height: 34, rx: 14, fill: cor }, c);
    el("path", { d: "M-78 -52 Q-70 -76 -48 -76 L-34 -76 Q-18 -76 -12 -52 Z", fill: cor }, c);
    el("path", { d: "M-68 -54 Q-63 -70 -50 -70 L-44 -70 L-44 -54 Z M-38 -54 L-38 -70 L-34 -70 Q-24 -70 -20 -54 Z", fill: "#fff", opacity: ".85" }, c);
    [-74, -22].forEach(function (x) { el("circle", { cx: x, cy: -16, r: 12, fill: "#292B2C" }, c); el("circle", { cx: x, cy: -16, r: 4.5, fill: "#fff" }, c); });
    g._corpo = c; g._meio = -48;
    return g;
  }
  function onibus(pai, cor) {
    var g = el("g", {}, pai), c = el("g", {}, g);
    el("rect", { x: -150, y: -74, width: 150, height: 58, rx: 14, fill: cor }, c);
    for (var i = 0; i < 5; i++) el("rect", { x: -138 + i * 26, y: -64, width: 20, height: 20, rx: 5, fill: "#fff", opacity: ".85" }, c);
    el("rect", { x: -14, y: -64, width: 8, height: 30, rx: 3, fill: "#fff", opacity: ".85" }, c);
    [-120, -32].forEach(function (x) { el("circle", { cx: x, cy: -16, r: 13, fill: "#292B2C" }, c); el("circle", { cx: x, cy: -16, r: 5, fill: "#fff" }, c); });
    g._corpo = c; g._meio = -75;
    return g;
  }

  /* ---------- Casos ---------- */
  function deg(lista, t) { /* função por partes: lista de [t_fim, f] */
    for (var i = 0; i < lista.length; i++) if (t <= lista[i][0] + 1e-9) return lista[i][1](t);
    return lista[lista.length - 1][1](t);
  }
  var CASOS = {
    /* MU retrógrado da apostila: a reta vai de (0; 40) a (8; 0). */
    retro: {
      T: 8, seg: 0.8, H: 480,
      s: function (t) { return 40 - 5 * t; }, v: function () { return -5; }, a: function () { return 0; },
      pista: { min: -4, max: 44, marcas: [0, 10, 20, 30, 40], un: "m" },
      graf: [{ q: "s", y: [0, 40], yt: [0, 10, 20, 30, 40], xt: [0, 2, 4, 6, 8], x0: 600, w: 1160 }],
      leit: ["t", "s", "v"]
    },
    /* v = −6 + 2t e s = 9 − 6t + t²: inverte o sentido em t = 3 s. */
    inversao: {
      T: 6, seg: 1.1, H: 480,
      s: function (t) { return 9 - 6 * t + t * t; }, v: function (t) { return -6 + 2 * t; }, a: function () { return 2; },
      pista: { min: -1, max: 11, marcas: [0, 3, 6, 9], un: "m" },
      graf: [{ q: "s", y: [0, 10], yt: [0, 3, 6, 9], xt: [0, 1, 2, 3, 4, 5, 6] }, { q: "v", y: [-7, 7], yt: [-6, -3, 0, 3, 6], xt: [0, 1, 2, 3, 4, 5, 6] }],
      leit: ["t", "s", "v"]
    },
    /* MU a 5 m/s: o retângulo sob o v × t é o deslocamento. */
    "mu-area": {
      T: 8, seg: 0.8, H: 480,
      s: function (t) { return 5 * t; }, v: function () { return 5; }, a: function () { return 0; },
      pista: { min: -3, max: 44, marcas: [0, 10, 20, 30, 40], un: "m" },
      graf: [{ q: "v", y: [0, 6], yt: [0, 5], xt: [0, 2, 4, 6, 8], area: "Δs", x0: 600, w: 1160 }],
      leit: ["t", "s", "v"]
    },
    /* Carro de 10 m/s a 20 m/s em 5 s: trapézio de 75 m. */
    trapezio: {
      T: 5, seg: 1.3, H: 480,
      s: function (t) { return 10 * t + t * t; }, v: function (t) { return 10 + 2 * t; }, a: function () { return 2; },
      pista: { min: -4, max: 80, marcas: [0, 25, 50, 75], un: "m" },
      graf: [{ q: "v", y: [0, 22], yt: [0, 10, 20], xt: [0, 1, 2, 3, 4, 5], area: "Δs" }],
      leit: ["t", "s", "v"]
    },
    /* Carrinho que sobe a rampa e volta: v = 10 − 2t; para em 5 s. */
    volta: {
      T: 8, seg: 0.9, H: 480,
      s: function (t) { return 10 * t - t * t; }, v: function (t) { return 10 - 2 * t; }, a: function () { return -2; },
      pista: { min: -2, max: 30, marcas: [0, 5, 10, 15, 20, 25], un: "m", nome: "rampa acima →" },
      graf: [{ q: "v", y: [-7, 11], yt: [-6, 0, 5, 10], xt: [0, 1, 2, 3, 4, 5, 6, 7, 8], area: "Δs", x0: 0, w: 1100 }],
      leit: ["t", "s", "v"]
    },
    /* a × t da apostila: 2 m/s² por 4 s e −1 m/s² nos 4 s seguintes, com v0 = 3 m/s. */
    at: {
      T: 8, seg: 0.9, H: 480,
      s: function (t) { return deg([[4, function (t) { return 3 * t + t * t; }], [8, function (t) { var u = t - 4; return 28 + 11 * u - u * u / 2; }]], t); },
      v: function (t) { return t <= 4 ? 3 + 2 * t : 11 - (t - 4); },
      a: function (t) { return t < 4 ? 2 : -1; },
      pista: { min: -4, max: 70, marcas: [0, 20, 40, 60], un: "m" },
      graf: [{ q: "a", y: [-2, 3], yt: [-1, 0, 1, 2], xt: [0, 2, 4, 6, 8], area: "Δv" }, { q: "v", y: [0, 12], yt: [0, 3, 7, 11], xt: [0, 2, 4, 6, 8] }],
      leit: ["t", "v", "a"]
    },
    /* O ônibus entre dois pontos: 0 → 10 m/s em 10 s, 10 m/s até 40 s, para em 50 s. */
    onibus: {
      T: 50, seg: 0.17, H: 480, veiculo: "onibus",
      s: function (t) { return deg([[10, function (t) { return t * t / 2; }], [40, function (t) { return 50 + 10 * (t - 10); }], [50, function (t) { var u = t - 40; return 350 + 10 * u - u * u / 2; }]], t); },
      v: function (t) { return t <= 10 ? t : t <= 40 ? 10 : 10 - (t - 40); },
      a: function (t) { return t < 10 ? 1 : t < 40 ? 0 : -1; },
      pista: { min: -20, max: 430, marcas: [0, 100, 200, 300, 400], un: "m" },
      graf: [{ q: "a", y: [-1.5, 1.5], yt: [-1, 0, 1], xt: [0, 10, 40, 50] }, { q: "v", y: [0, 12], yt: [0, 10], xt: [0, 10, 40, 50] }, { q: "s", y: [0, 420], yt: [0, 200, 400], xt: [0, 10, 40, 50] }],
      leit: ["t", "s", "v", "a"]
    },
    /* Do v × t para o s × t: v = 12 − 4t, s = 12t − 2t² (vértice em (3; 18)). */
    construcao: {
      T: 6, seg: 1.1, H: 480,
      s: function (t) { return 12 * t - 2 * t * t; }, v: function (t) { return 12 - 4 * t; }, a: function () { return -4; },
      pista: { min: -2, max: 21, marcas: [0, 6, 12, 18], un: "m" },
      graf: [{ q: "s", y: [0, 20], yt: [0, 6, 12, 18], xt: [0, 1, 2, 3, 4, 5, 6] }, { q: "v", y: [-13, 13], yt: [-12, 0, 12], xt: [0, 3, 6], area: "Δs" }, { q: "a", y: [-5, 2], yt: [-4, 0], xt: [0, 3, 6] }],
      leit: ["t", "s", "v"]
    }
  };
  var NOMES = { s: "s (m)", v: "v (m/s)", a: "a (m/s²)" };
  var UN = { s: "m", v: "m/s", a: "m/s²", t: "s" };

  /* ---------- Montagem ---------- */
  function monta(box) {
    var C = CASOS[box.dataset.caso];
    box.innerHTML = "";
    var W = 1760, H = C.H;
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, width: W, height: H, style: "overflow:visible;font-family:" + FONTE }, box);
    var e = { C: C, svg: svg, gs: [] };

    /* pista */
    var P = C.pista, yP = 126, px0 = 70, px1 = W - 40;
    e.xp = function (s) { return px0 + (s - P.min) / (P.max - P.min) * (px1 - px0); };
    el("line", { x1: px0 - 20, y1: yP, x2: px1 + 10, y2: yP, stroke: "#DCD6F3", "stroke-width": 10, "stroke-linecap": "round" }, svg);
    P.marcas.forEach(function (m) {
      var x = e.xp(m);
      el("line", { x1: x, y1: yP - 10, x2: x, y2: yP + 10, stroke: "#BFB6E6", "stroke-width": 4 }, svg);
      txt(svg, x, yP + 40, String(m).replace(".", ","), { "text-anchor": "middle", "font-size": 24, "font-weight": 700, fill: COR.cinza });
    });
    txt(svg, px1 + 10, yP + 40, P.nome || ("s (" + P.un + ")"), { "text-anchor": "end", "font-size": 24, "font-weight": 800, fill: COR.cinza, dx: P.nome ? 0 : 60 });
    e.veic = (C.veiculo === "onibus" ? onibus : carro)(svg, COR.d);
    e.leit = txt(svg, 0, 28, "", { "font-size": 32, "font-weight": 800, fill: COR.roxoT, style: "font-variant-numeric:tabular-nums" });

    /* gráficos */
    var n = C.graf.length, top = 196, gap = 70, larg = (W - gap * (n - 1)) / n;
    C.graf.forEach(function (G, i) {
      var gx = G.x0 !== undefined ? G.x0 : i * (larg + gap), gw = G.w || larg;
      var ml = 96, mr = 100, mt = 40, mb = 48;
      var X0 = gx + ml, X1 = gx + gw - mr, Y0 = top + mt, Y1 = H - mb;
      var xs = function (t) { return X0 + t / C.T * (X1 - X0); };
      var ys = function (y) { return Y1 - (y - G.y[0]) / (G.y[1] - G.y[0]) * (Y1 - Y0); };
      var g = el("g", {}, svg);
      G.yt.forEach(function (y) {
        if (y === 0 && G.y[0] === 0) return;
        el("line", { x1: X0, y1: ys(y), x2: X1, y2: ys(y), stroke: COR.grade, "stroke-width": 2, "stroke-dasharray": "8 8" }, g);
        txt(g, X0 - 14, ys(y) + 8, num(y, y % 1 ? 1 : 0), { "text-anchor": "end", "font-size": 24, "font-weight": 700, fill: COR.cinza });
      });
      var yEixo = ys(Math.max(G.y[0], Math.min(G.y[1], 0)));
      G.xt.forEach(function (t) {
        if (t > 0) el("line", { x1: xs(t), y1: Y0, x2: xs(t), y2: Y1, stroke: COR.grade, "stroke-width": 2, "stroke-dasharray": "8 8" }, g);
        txt(g, xs(t), Y1 + 34, String(t), { "text-anchor": "middle", "font-size": 24, "font-weight": 700, fill: COR.cinza, dx: t === 0 ? -14 : 0 });
      });
      var area = G.area ? { pos: el("path", { fill: COR.d, "fill-opacity": ".22" }, g), neg: el("path", { fill: COR.ouro, "fill-opacity": ".3" }, g) } : null;
      el("line", { x1: X0, y1: yEixo, x2: X1 + 30, y2: yEixo, stroke: COR.eixo, "stroke-width": 4 }, g);
      el("path", { d: "M" + (X1 + 18) + " " + (yEixo - 9) + " L" + (X1 + 34) + " " + yEixo + " L" + (X1 + 18) + " " + (yEixo + 9), fill: "none", stroke: COR.eixo, "stroke-width": 4, "stroke-linecap": "round" }, g);
      el("line", { x1: X0, y1: Y1 + 6, x2: X0, y2: Y0 - 24, stroke: COR.eixo, "stroke-width": 4 }, g);
      el("path", { d: "M" + (X0 - 9) + " " + (Y0 - 12) + " L" + X0 + " " + (Y0 - 28) + " L" + (X0 + 9) + " " + (Y0 - 12), fill: "none", stroke: COR.eixo, "stroke-width": 4, "stroke-linecap": "round" }, g);
      txt(g, X0 + 18, Y0 - 10, NOMES[G.q], { "font-size": 26, "font-weight": 800, fill: COR.roxoT });
      txt(g, X1 + 44, yEixo + 9, "t (s)", { "font-size": 24, "font-weight": 800, fill: COR.roxoT });
      var curva = el("path", { fill: "none", stroke: COR.d, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
      var guia = el("line", { stroke: COR.lilas, "stroke-width": 2, "stroke-dasharray": "5 6" }, g);
      var ponto = el("circle", { r: 11, fill: "#FFD10C", stroke: "#fff", "stroke-width": 4 }, g);
      var rot = area ? txt(g, X1 + 30, Y0 - 44, "", { "text-anchor": "end", "font-size": 24, "font-weight": 800, fill: COR.dForte, style: "font-variant-numeric:tabular-nums" }) : null;
      e.gs.push({ G: G, xs: xs, ys: ys, yEixo: yEixo, curva: curva, ponto: ponto, guia: guia, area: area, rot: rot, Y1: Y1 });
    });
    desenha(e, 0);
    return e;
  }

  var yP0 = 126;
  function desenha(e, t) {
    var C = e.C, f = { s: C.s, v: C.v, a: C.a };
    var vv = C.v(t), s = C.s(t);
    /* veículo: frente para o lado em que anda */
    var x = e.xp(s), vir = vv < -1e-9 ? -1 : 1;
    if (Math.abs(vv) < 1e-9 && e.virado) vir = e.virado;
    e.virado = vir;
    /* o centro do veículo fica sobre a posição s */
    e.veic.setAttribute("transform", "translate(" + x.toFixed(1) + " " + (yP0 - 4) + ")");
    e.veic._corpo.setAttribute("transform", (vir < 0 ? "scale(-1 1) " : "") + "translate(" + (-e.veic._meio) + " 0)");
    var L = C.leit.map(function (k) {
      if (k === "t") return "t = " + num(t, C.T >= 20 ? 0 : 1) + " s";
      return k + " = " + num(f[k](t), k === "s" && Math.abs(f.s(t)) >= 100 ? 0 : 1) + " " + UN[k];
    });
    e.leit.textContent = L.join("   ·   ");

    var N = 240;
    e.gs.forEach(function (o) {
      var q = f[o.G.q], d = "", ultimo = null;
      for (var i = 0; i <= N; i++) {
        var ti = t * i / N, y = q(ti), X = o.xs(ti), Y = o.ys(y);
        var salto = ultimo !== null && Math.abs(Y - ultimo) > 40;
        d += (i === 0 || salto ? "M" : "L") + X.toFixed(1) + " " + Y.toFixed(1) + " ";
        ultimo = Y;
      }
      o.curva.setAttribute("d", d);
      var yt = q(t);
      o.ponto.setAttribute("cx", o.xs(t)); o.ponto.setAttribute("cy", o.ys(yt));
      o.guia.setAttribute("x1", o.xs(t)); o.guia.setAttribute("x2", o.xs(t)); o.guia.setAttribute("y1", o.ys(yt)); o.guia.setAttribute("y2", o.yEixo);
      if (o.area) {
        var dp = "M" + o.xs(0) + " " + o.yEixo, dn = dp, ac = 0, pos = 0, neg = 0, M = 400;
        for (var j = 0; j <= M; j++) {
          var tj = t * j / M, yj = q(tj);
          dp += " L" + o.xs(tj).toFixed(1) + " " + o.ys(Math.max(0, yj)).toFixed(1);
          dn += " L" + o.xs(tj).toFixed(1) + " " + o.ys(Math.min(0, yj)).toFixed(1);
          if (j > 0) { var ym = q(t * (j - 0.5) / M) * t / M; if (ym > 0) pos += ym; else neg -= ym; }
        }
        dp += " L" + o.xs(t) + " " + o.yEixo + " Z"; dn += " L" + o.xs(t) + " " + o.yEixo + " Z";
        o.area.pos.setAttribute("d", dp); o.area.neg.setAttribute("d", dn);
        var un = o.G.area === "Δv" ? "m/s" : "m";
        o.rot.textContent = neg > 1e-6
          ? "acima " + num(pos, 1) + " · abaixo " + num(neg, 1) + " → " + o.G.area + " = " + num(pos - neg, 1) + " " + un
          : "área = " + o.G.area + " = " + num(pos, 1) + " " + un;
      }
    });
  }

  window.QuarksAnimacoes["graf-mov"] = {
    roda: function (box, direto) {
      var e = box._estado = monta(box);
      if (direto || reduz()) { desenha(e, e.C.T); return; }
      var t0 = null;
      function quadro(agora) {
        if (box._estado !== e) return;
        if (t0 === null) t0 = agora;
        var t = Math.min(e.C.T, (agora - t0) / 1000 / e.C.seg);
        desenha(e, t);
        if (t < e.C.T) requestAnimationFrame(quadro);
      }
      requestAnimationFrame(quadro);
    },
    zera: function (box) { box._estado = monta(box); },
    inicia: function (box) { box._estado = monta(box); }
  };

  /* ---------- Secante que vira tangente (s = t²) ---------- */
  function montaSec(box) {
    box.innerHTML = "";
    var W = 820, H = 560, X0 = 90, X1 = 780, Y0 = 40, Y1 = 500;
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, width: W, height: H, style: "overflow:visible;font-family:" + FONTE }, box);
    var xs = function (t) { return X0 + t / 5 * (X1 - X0); }, ys = function (s) { return Y1 - s / 25 * (Y1 - Y0); };
    [5, 10, 15, 20, 25].forEach(function (s) { el("line", { x1: X0, y1: ys(s), x2: X1, y2: ys(s), stroke: COR.grade, "stroke-width": 2, "stroke-dasharray": "8 8" }, svg); txt(svg, X0 - 14, ys(s) + 8, String(s), { "text-anchor": "end", "font-size": 24, "font-weight": 700, fill: COR.cinza }); });
    [1, 2, 3, 4, 5].forEach(function (t) { el("line", { x1: xs(t), y1: Y0, x2: xs(t), y2: Y1, stroke: COR.grade, "stroke-width": 2, "stroke-dasharray": "8 8" }, svg); txt(svg, xs(t), Y1 + 34, String(t), { "text-anchor": "middle", "font-size": 24, "font-weight": 700, fill: COR.cinza }); });
    el("line", { x1: X0, y1: Y1, x2: X1 + 24, y2: Y1, stroke: COR.eixo, "stroke-width": 4 }, svg);
    el("line", { x1: X0, y1: Y1, x2: X0, y2: Y0 - 20, stroke: COR.eixo, "stroke-width": 4 }, svg);
    txt(svg, X0 + 16, Y0 - 4, "s (m)", { "font-size": 26, "font-weight": 800, fill: COR.roxoT });
    txt(svg, X1 + 30, Y1 - 14, "t (s)", { "text-anchor": "end", "font-size": 24, "font-weight": 800, fill: COR.roxoT });
    var d = ""; for (var i = 0; i <= 100; i++) { var t = 5 * i / 100; if (t * t > 25.5) break; d += (i ? "L" : "M") + xs(t).toFixed(1) + " " + ys(t * t).toFixed(1) + " "; }
    el("path", { d: d, fill: "none", stroke: COR.d, "stroke-width": 6, "stroke-linecap": "round" }, svg);
    var reta = el("line", { stroke: COR.roxo, "stroke-width": 5, "stroke-linecap": "round" }, svg);
    var P = el("circle", { cx: xs(3), cy: ys(9), r: 11, fill: COR.roxo, stroke: "#fff", "stroke-width": 4 }, svg);
    var Q = el("circle", { r: 11, fill: "#FFD10C", stroke: "#fff", "stroke-width": 4 }, svg);
    var rot = txt(svg, X0 + 30, Y0 + 40, "", { "font-size": 32, "font-weight": 800, fill: COR.roxoT, style: "font-variant-numeric:tabular-nums" });
    var nome = txt(svg, X0 + 30, Y0 + 82, "", { "font-size": 28, "font-weight": 800, fill: COR.dForte });
    return { reta: reta, Q: Q, rot: rot, nome: nome, xs: xs, ys: ys, P: P };
  }
  function desenhaSec(e, q) { /* q: instante do segundo ponto (de 5 até 3) */
    var tan = q - 3 < 0.02, m = tan ? 6 : q + 3; /* inclinação da secante por 3 e q: (q² − 9)/(q − 3) = q + 3 */
    var ta = 1.6, tb = 4.9;
    e.reta.setAttribute("x1", e.xs(ta)); e.reta.setAttribute("y1", e.ys(9 + m * (ta - 3)));
    e.reta.setAttribute("x2", e.xs(tb)); e.reta.setAttribute("y2", e.ys(9 + m * (tb - 3)));
    e.Q.setAttribute("cx", e.xs(q)); e.Q.setAttribute("cy", e.ys(q * q));
    e.Q.style.opacity = tan ? 0 : 1;
    e.rot.textContent = "inclinação = " + num(m, 2) + " m/s";
    e.nome.textContent = tan ? "tangente em t = 3 s" : "secante entre 3 s e " + num(q, 2) + " s";
  }
  window.QuarksAnimacoes["graf-secante"] = {
    roda: function (box, direto) {
      var e = box._estado = montaSec(box);
      if (direto || reduz()) { desenhaSec(e, 3); return; }
      var t0 = null, DUR = 6;
      function quadro(agora) {
        if (box._estado !== e) return;
        if (t0 === null) t0 = agora;
        var u = Math.min(1, (agora - t0) / 1000 / DUR), k = 1 - Math.pow(1 - u, 2);
        desenhaSec(e, u >= 1 ? 3 : 5 - 2 * k * 0.995);
        if (u < 1) requestAnimationFrame(quadro);
      }
      requestAnimationFrame(quadro);
    },
    zera: function (box) { var e = box._estado = montaSec(box); desenhaSec(e, 5); },
    inicia: function (box) { var e = box._estado = montaSec(box); desenhaSec(e, 5); }
  };
})();

document.addEventListener("DOMContentLoaded", function () {
  ["graf-mov", "graf-secante"].forEach(function (n) {
    document.querySelectorAll('[data-anima="' + n + '"]').forEach(function (b) { window.QuarksAnimacoes[n].inicia(b); });
  });
});
