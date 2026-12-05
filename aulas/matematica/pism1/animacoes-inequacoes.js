/* Animações de Inequação-produto e inequação-quociente (Matemática, PISM I).
   iq-retas: as retas y = 2x − 4 e y = 5 − x se desenham e um ponto percorre o eixo x; o sinal de cada fator
             e o do produto trocam de cor quando ele passa por uma raiz.
   iq-quadro: o quadro de sinais, descrito em data-q (JSON). Montado uma vez só, quando a página abre.
             - linhas com "passo": aparecem no clique do motor e os sinais entram da esquerda para a direita (CSS da parte);
             - "anima": true: o quadro se monta sozinho, coluna a coluna, quando a figura entra;
             - "cursor": true: uma faixa percorre as colunas, um intervalo (ou uma raiz) por vez, e acende os sinais daquela coluna.
   iq-paridade: três fatores e a reta; o ponto anda e a conta de fatores negativos (par ou ímpar) decide o sinal do produto.
   Regras do Quarks: só a tela aberta se move, lento e pequeno, nada na zona da câmera; com prefers-reduced-motion
   (ou ao voltar um clique) a figura já aparece pronta. Cada animação: window.QuarksAnimacoes[nome] = {inicia, roda, zera}. */
(function () {
  "use strict";
  var A = window.QuarksAnimacoes = window.QuarksAnimacoes || {};
  var NS = "http://www.w3.org/2000/svg";
  var COR = { d: "var(--d)", forte: "var(--d-forte)", clara: "var(--d-clara)", roxo: "#6551D1", titulo: "#3F2FA0", cinza: "#5E5A70",
    grade: "#ECE8FB", eixo: "#7F7A99", amarelo: "#FFD10C", neg: "#C2384F", carvao: "#292B2C", lilas: "#8C7BEA", faixa: "#E8F0FF" };
  var FONTE = "Figtree,'Segoe UI',sans-serif";

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) if (at[k] !== undefined) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-family": FONTE }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function reduz() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function ativo(box) { var s = box.closest(".slide"); return !s || s.classList.contains("ativo"); }
  function ease(p) { return p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; }
  function fmt(n) { var s = (Math.round(n * 10) / 10).toFixed(1).replace(/\.0$/, ""); if (s === "-0") s = "0"; return s.replace("-", "−").replace(".", ","); }

  /* ---------- tempo: cada estado vale só enquanto for o estado atual da figura ---------- */
  function tween(e, dur, f, fim) {
    if (e.direto || dur <= 0) { f(1); if (fim) fim(); return; }
    var t0 = null;
    function q(agora) {
      if (e.box._estado !== e) return;
      if (t0 === null) t0 = agora;
      var p = Math.min(1, (agora - t0) / dur);
      f(p);
      if (p < 1) requestAnimationFrame(q); else if (fim) fim();
    }
    requestAnimationFrame(q);
  }
  function cadeia(e, passos, fim) {
    var i = 0;
    (function prox() {
      if (e.box._estado !== e) return;
      if (i >= passos.length) { if (fim) fim(); return; }
      var s = passos[i++];
      tween(e, s[0], s[1] || function () {}, prox);
    })();
  }
  function laco(e, f) {
    var t0 = null;
    function q(agora) {
      if (e.box._estado !== e || !ativo(e.box)) return;
      if (t0 === null) t0 = agora;
      f((agora - t0) / 1000);
      requestAnimationFrame(q);
    }
    requestAnimationFrame(q);
  }
  function riscoPronto(path) {
    var L = path.getTotalLength ? path.getTotalLength() : 2000;
    path.style.strokeDasharray = L + " " + L;
    path.style.strokeDashoffset = L;
    return function (p) { path.style.strokeDashoffset = L * (1 - p); };
  }
  function novoSvg(box) {
    box.innerHTML = "";
    var W = box.offsetWidth || 860, H = box.offsetHeight || 560;
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, width: W, height: H, style: "overflow:visible;font-family:" + FONTE }, box);
    return { svg: svg, W: W, H: H };
  }
  function registra(nome, monta, roda) {
    A[nome] = {
      inicia: function (box) { var e = monta(box); e.box = box; box._estado = e; if (e.inicial) e.inicial(); },
      zera: function (box) { var e = monta(box); e.box = box; box._estado = e; if (e.inicial) e.inicial(); },
      roda: function (box, voltando) {
        var e = monta(box); e.box = box; box._estado = e;
        e.direto = !!voltando || reduz();
        if (e.inicial) e.inicial();
        roda(e);
      }
    };
  }

  /* chip de sinal: retângulo arredondado com o nome do fator e o sinal */
  function chip(pai, x, y, w, nome) {
    var g = el("g", { transform: "translate(" + x + " " + y + ")" }, pai);
    var r = el("rect", { x: 0, y: 0, width: w, height: 64, rx: 32, fill: "#fff", stroke: "#C9C0F0", "stroke-width": 3 }, g);
    txt(g, 26, 42, nome, { "font-size": 27, "font-weight": 700, fill: COR.carvao });
    var bola = el("circle", { cx: w - 38, cy: 32, r: 24, fill: COR.d }, g);
    var s = txt(g, w - 38, 43, "+", { "font-size": 34, "font-weight": 800, fill: "#fff", "text-anchor": "middle" });
    return { g: g, r: r, bola: bola, s: s, poe: function (v) {
      var z = Math.abs(v) < 0.06;
      s.textContent = z ? "0" : (v > 0 ? "+" : "−");
      bola.setAttribute("fill", z ? COR.amarelo : (v > 0 ? COR.d : COR.neg));
      s.setAttribute("fill", z ? COR.carvao : "#fff");
    } };
  }

  /* =====================================================================
     1. iq-retas: y = 2x − 4 e y = 5 − x; o ponto percorre o eixo x e os sinais trocam de cor
     ===================================================================== */
  registra("iq-retas", function (box) {
    var b = novoSvg(box);
    var gw = Math.min(560, b.W - 330), H = b.H;
    var o = { xmin: -1.5, xmax: 7.5, ymin: -6.5, ymax: 9.5, pl: 20, pr: 40, pt: 40, pb: 20 };
    var sx = (gw - o.pl - o.pr) / (o.xmax - o.xmin), sy = (H - o.pt - o.pb) / (o.ymax - o.ymin);
    function X(x) { return o.pl + (x - o.xmin) * sx; }
    function Y(y) { return o.pt + (o.ymax - y) * sy; }
    var g = el("g", {}, b.svg);
    var faixa = el("rect", { x: X(2), y: Y(o.ymax), width: X(5) - X(2), height: Y(o.ymin) - Y(o.ymax), fill: COR.faixa, opacity: 0 }, g);
    var ex = Y(0), ey = X(0);
    var eixos = el("g", { stroke: COR.eixo, "stroke-width": 3.5, "stroke-linecap": "round", fill: "none" }, g);
    el("line", { x1: X(o.xmin), y1: ex, x2: X(o.xmax) + 22, y2: ex }, eixos);
    el("path", { d: "M" + (X(o.xmax) + 10) + " " + (ex - 9) + " L" + (X(o.xmax) + 24) + " " + ex + " L" + (X(o.xmax) + 10) + " " + (ex + 9) }, eixos);
    el("line", { x1: ey, y1: Y(o.ymin), x2: ey, y2: Y(o.ymax) - 22 }, eixos);
    el("path", { d: "M" + (ey - 9) + " " + (Y(o.ymax) - 10) + " L" + ey + " " + (Y(o.ymax) - 24) + " L" + (ey + 9) + " " + (Y(o.ymax) - 10) }, eixos);
    var nums = el("g", { "font-size": 24, "font-weight": 700, fill: COR.cinza, "text-anchor": "middle" }, g);
    [2, 5].forEach(function (x) { el("line", { x1: X(x), y1: ex - 8, x2: X(x), y2: ex + 8, stroke: COR.eixo, "stroke-width": 3 }, nums); txt(nums, X(x) + (x === 2 ? 18 : -18), ex + 34, String(x)); });
    txt(g, X(o.xmax) + 22, ex - 16, "x", { "font-size": 30, "font-weight": 700, "font-style": "italic", fill: COR.titulo, "text-anchor": "end" });
    txt(g, ey + 16, Y(o.ymax) - 10, "y", { "font-size": 30, "font-weight": 700, "font-style": "italic", fill: COR.titulo });
    var r1 = el("path", { d: "M" + X(-0.8) + " " + Y(-5.6) + " L" + X(6.7) + " " + Y(9.4), stroke: COR.d, "stroke-width": 7, "stroke-linecap": "round", fill: "none" }, g);
    var r2 = el("path", { d: "M" + X(-1.2) + " " + Y(6.2) + " L" + X(7.4) + " " + Y(-2.4), stroke: COR.roxo, "stroke-width": 7, "stroke-linecap": "round", fill: "none" }, g);
    var n1 = txt(g, X(4.3), Y(8.6), "y = 2x − 4", { "font-size": 26, "font-weight": 800, fill: COR.forte, "text-anchor": "end", opacity: 0 });
    var n2 = txt(g, X(-1.4), Y(2.4), "y = 5 − x", { "font-size": 26, "font-weight": 800, fill: COR.roxo, "text-anchor": "start", opacity: 0, "paint-order": "stroke", stroke: "#fff", "stroke-width": 7 });
    var cur = el("g", { opacity: 0 }, g);
    var guia = el("line", { stroke: COR.cinza, "stroke-width": 3, "stroke-dasharray": "8 8" }, cur);
    var p1 = el("circle", { r: 11, fill: COR.d, stroke: "#fff", "stroke-width": 4 }, cur);
    var p2 = el("circle", { r: 11, fill: COR.roxo, stroke: "#fff", "stroke-width": 4 }, cur);
    var pe = el("circle", { r: 13, fill: COR.amarelo, stroke: COR.carvao, "stroke-width": 3 }, cur);
    var lx = txt(cur, 0, 0, "", { "font-size": 24, "font-weight": 800, fill: COR.titulo, "text-anchor": "middle", "paint-order": "stroke", stroke: "#fff", "stroke-width": 7 });
    var col = el("g", { opacity: 0 }, b.svg), cx = gw + 20, cw = b.W - gw - 20;
    var c1 = chip(col, cx, 40, cw, "2x − 4"), c2 = chip(col, cx, 124, cw, "5 − x");
    el("line", { x1: cx + 10, y1: 210, x2: cx + cw - 10, y2: 210, stroke: COR.carvao, "stroke-width": 3 }, col);
    var c3 = chip(col, cx, 228, cw, "produto");
    c3.r.setAttribute("fill", COR.faixa); c3.r.setAttribute("stroke", COR.d);
    var leg = txt(col, cx + cw / 2, 340, "", { "font-size": 24, "font-weight": 700, fill: COR.cinza, "text-anchor": "middle" });
    function poe(x) {
      var y1 = 2 * x - 4, y2 = 5 - x;
      guia.setAttribute("x1", X(x)); guia.setAttribute("x2", X(x));
      guia.setAttribute("y1", Y(Math.max(y1, y2, 0))); guia.setAttribute("y2", Y(Math.min(y1, y2, 0)));
      p1.setAttribute("cx", X(x)); p1.setAttribute("cy", Y(y1));
      p2.setAttribute("cx", X(x)); p2.setAttribute("cy", Y(y2));
      pe.setAttribute("cx", X(x)); pe.setAttribute("cy", ex);
      lx.setAttribute("x", X(x)); lx.setAttribute("y", ex + (x > 1.4 && x < 5.6 ? 70 : 40)); lx.textContent = "x = " + fmt(x);
      c1.poe(y1); c2.poe(y2); c3.poe(y1 * y2);
      var z = Math.abs(y1 * y2) < 0.06;
      leg.textContent = z ? "um fator é zero" : (y1 * y2 > 0 ? "sinais iguais" : "sinais contrários");
    }
    return { r1: r1, r2: r2, n1: n1, n2: n2, faixa: faixa, cur: cur, col: col, poe: poe,
      inicial: function () { poe(0); r1.setAttribute("opacity", 0); r2.setAttribute("opacity", 0); } };
  }, function (e) {
    var d1 = riscoPronto(e.r1), d2 = riscoPronto(e.r2);
    var fimArmado = function () {
      e.faixa.setAttribute("opacity", 1); e.cur.setAttribute("opacity", 1); e.col.setAttribute("opacity", 1);
      e.n1.setAttribute("opacity", 1); e.n2.setAttribute("opacity", 1);
      if (e.direto) { e.poe(3.5); return; }
      /* vai e volta de −1 a 7 em 10 s, devagar perto das pontas */
      laco(e, function (t) { var u = (1 - Math.cos(2 * Math.PI * t / 10)) / 2; e.poe(-1 + 8 * u); });
    };
    cadeia(e, [
      [1200, function (k) { e.r1.setAttribute("opacity", 1); d1(ease(k)); }],
      [200, function (k) { e.n1.setAttribute("opacity", k); }],
      [1200, function (k) { e.r2.setAttribute("opacity", 1); d2(ease(k)); }],
      [200, function (k) { e.n2.setAttribute("opacity", k); }],
      [700, function (k) { e.faixa.setAttribute("opacity", k); e.col.setAttribute("opacity", k); e.cur.setAttribute("opacity", k); }]
    ], fimArmado);
  });

  /* =====================================================================
     2. iq-quadro: o quadro de sinais (montado uma vez; ver o comentário do topo)
     ===================================================================== */
  function montaQuadro(box) {
    var o = {};
    try { o = JSON.parse(box.getAttribute("data-q") || "{}"); } catch (err) { o = {}; }
    var b = novoSvg(box), W = b.W;
    var n = o.raizes.length, L = o.lab || 250, top = 56, h = o.h || 74;
    var x0 = L + 30, x1 = W - 20, passo = (x1 - x0) / (n + 1);
    function XR(i) { return x0 + passo * (i + 1); }            /* raiz i */
    function XI(j) { return x0 + passo * (j + 0.5); }          /* meio do intervalo j */
    var linhas = (o.linhas || []).concat(o.res ? [Object.assign({ final: true }, o.res)] : []);
    var ySol = top + h * linhas.length + (o.sol ? 50 : 0), hTot = ySol + (o.sol ? 30 : 0);
    var celulas = [], colunas = []; /* colunas[k]: células da coluna k (k par: intervalo k/2; ímpar: raiz) */
    for (var k = 0; k < 2 * n + 1; k++) colunas.push([]);
    var lin = "cab";
    function pega(nodes, k, ordem) { nodes.forEach(function (nd) { nd.setAttribute("class", "iq-c"); nd.style.setProperty("--atraso", (ordem * 0.28).toFixed(2) + "s"); celulas.push({ g: nd, k: k, lin: lin }); colunas[k].push(nd); }); }
    var g = el("g", {}, b.svg);
    var faixas = el("g", {}, g);
    var cab = el("g", { "data-passo": o.raizPasso }, g);
    o.raizes.forEach(function (r, i) {
      var t = txt(cab, XR(i), 36, r, { "font-size": 32, "font-weight": 800, fill: COR.titulo, "text-anchor": "middle" });
      var ln = el("line", { x1: XR(i), y1: top - 4, x2: XR(i), y2: ySol + (o.sol ? 0 : 0), stroke: COR.eixo, "stroke-width": 3, "stroke-dasharray": "9 8" }, cab);
      pega([t, ln], 2 * i + 1, i);
    });
    linhas.forEach(function (li, r) {
      var y = top + h * r, cy = y + h / 2 + 12;
      lin = li.final ? "res" : "fator";
      var gl = el("g", { "data-passo": li.passo }, g);
      if (li.final && o.sol && o.sol.int) {
        var gf = el("g", { "data-passo": o.sol.passo }, faixas);
        o.sol.int.forEach(function (j) {
          var a = j === 0 ? x0 : XR(j - 1), z = j === n ? x1 : XR(j);
          var fx = el("rect", { x: a, y: y + 6, width: z - a, height: h - 12, fill: COR.faixa }, gf);
          lin = "sol"; pega([fx], 2 * j, 0); lin = "res";
        });
      }
      txt(gl, L, cy, li.r, { "font-size": li.final ? 30 : 30, "font-weight": li.final ? 800 : 600, fill: li.final ? COR.titulo : COR.carvao, "text-anchor": "end" });
      el("line", { x1: L + 20, y1: y + h, x2: x1, y2: y + h, stroke: COR.carvao, "stroke-width": 2.5 }, gl);
      var ord = 0;
      for (var j = 0; j <= n; j++) {
        var s = li.s[j], pos = s === "+";
        var t = txt(gl, XI(j), cy + (pos ? 0 : -2), pos ? "+" : "−", { "font-size": li.final ? 46 : 40, "font-weight": 800, fill: pos ? COR.forte : COR.neg, "text-anchor": "middle" });
        pega([t], 2 * j, ord++);
        if (j < n && li.m && li.m[j]) {
          var m = li.m[j], gm = el("g", {}, gl);
          el("rect", { x: XR(j) - 22, y: cy - 34, width: 44, height: 46, rx: 10, fill: m === "∄" ? "#FFE3E8" : "#fff" }, gm);
          txt(gm, XR(j), cy, m, { "font-size": m === "∄" ? 34 : 32, "font-weight": 800, fill: m === "∄" ? COR.neg : COR.carvao, "text-anchor": "middle" });
          pega([gm], 2 * j + 1, ord++);
        }
      }
    });
    if (o.sol) {
      var gs = el("g", { "data-passo": o.sol.passo }, g);
      lin = "sol";
      txt(gs, L, ySol + 11, o.sol.r || "S", { "font-size": 32, "font-weight": 800, fill: COR.titulo, "text-anchor": "end" });
      el("line", { x1: L + 20, y1: ySol, x2: x1 + 4, y2: ySol, stroke: COR.carvao, "stroke-width": 3 }, gs);
      el("path", { d: "M" + (x1 - 6) + " " + (ySol - 10) + " L" + (x1 + 12) + " " + ySol + " L" + (x1 - 6) + " " + (ySol + 10) + "Z", fill: COR.carvao }, gs);
      (o.sol.int || []).forEach(function (j, q) {
        var a = j === 0 ? x0 - 10 : XR(j - 1), z = j === n ? x1 - 8 : XR(j);
        var ln = el("line", { x1: a, y1: ySol, x2: z, y2: ySol, stroke: COR.d, "stroke-width": 11, "stroke-linecap": j === 0 ? "round" : "butt" }, gs);
        pega([ln], 2 * j, q);
      });
      Object.keys(o.sol.pts || {}).forEach(function (i, q) {
        var cheia = !!o.sol.pts[i];
        var c = el("circle", { cx: XR(+i), cy: ySol, r: 13, fill: cheia ? COR.d : "#fff", stroke: cheia ? COR.d : COR.carvao, "stroke-width": 5 }, gs);
        pega([c], 2 * +i + 1, (o.sol.int || []).length + q);
      });
    }
    b.svg.setAttribute("viewBox", "0 0 " + W + " " + Math.max(b.H, hTot));
    var foco = el("rect", { x: 0, y: 4, width: 10, height: (o.sol ? ySol + 24 : top + h * linhas.length) - 4, rx: 16, fill: "none", stroke: COR.amarelo, "stroke-width": 6, opacity: 0 }, g);
    var amostra = txt(g, 0, ySol + 66, "", { "font-size": 24, "font-weight": 700, fill: COR.cinza, "text-anchor": "middle", opacity: 0 });
    return { o: o, celulas: celulas, colunas: colunas, n: n, XR: XR, XI: XI, passo: passo, foco: foco, amostra: amostra, x0: x0, x1: x1 };
  }

  A["iq-quadro"] = {
    inicia: function (box) {
      if (!box._q) box._q = montaQuadro(box);
      var Q = box._q;
      if (Q.o.anima) Q.celulas.forEach(function (c) { c.g.setAttribute("opacity", 0); });
    },
    zera: function (box) {
      var Q = box._q; if (!Q) return;
      box._estado = null;
      if (Q.o.anima) Q.celulas.forEach(function (c) { c.g.setAttribute("opacity", 0); });
      Q.foco.setAttribute("opacity", 0); Q.amostra.setAttribute("opacity", 0);
      Q.colunas.forEach(function (cl) { cl.forEach(function (nd) { nd.classList.remove("iq-acesa"); }); });
    },
    roda: function (box, voltando) {
      var Q = box._q; if (!Q) return;
      var e = { box: box, direto: !!voltando || reduz() };
      box._estado = e;
      function cursor() {
        if (!Q.o.cursor || e.direto) return;
        var testes = Q.o.testes || [];
        var w = Q.passo * 0.86;
        Q.foco.setAttribute("width", w);
        Q.foco.setAttribute("opacity", 1); Q.amostra.setAttribute("opacity", 1);
        var ultimo = -1;
        laco(e, function (t) {
          var k = Math.floor(t / 1.1) % (2 * Q.n + 1);
          if (k === ultimo) return;
          ultimo = k;
          var xc = k % 2 === 0 ? Q.XI(k / 2) : Q.XR((k - 1) / 2);
          Q.foco.setAttribute("x", xc - (k % 2 === 0 ? w : 56) / 2);
          Q.foco.setAttribute("width", k % 2 === 0 ? w : 56);
          Q.amostra.setAttribute("x", xc);
          Q.amostra.textContent = k % 2 === 0 ? (testes[k / 2] || "") : "x = " + Q.o.raizes[(k - 1) / 2];
          Q.colunas.forEach(function (cl, j) { cl.forEach(function (nd) { nd.classList.toggle("iq-acesa", j === k); }); });
        });
      }
      if (!Q.o.anima) { cursor(); return; }
      /* monta coluna a coluna: raízes e tracejados, depois as colunas dos fatores, depois a do resultado e a reta */
      var passos = [];
      function grupo(filtro, dur) {
        var nodes = Q.celulas.filter(filtro);
        if (!nodes.length) return;
        passos.push([dur, function (p) { nodes.forEach(function (c) { c.g.setAttribute("opacity", p); }); }]);
        passos.push([160, null]);
      }
      grupo(function (c) { return c.lin === "cab"; }, 700);
      var k;
      for (k = 0; k < 2 * Q.n + 1; k++) (function (k) { grupo(function (c) { return c.lin === "fator" && c.k === k; }, 480); })(k);
      for (k = 0; k < 2 * Q.n + 1; k++) (function (k) { grupo(function (c) { return c.lin === "res" && c.k === k; }, 520); })(k);
      grupo(function (c) { return c.lin === "sol"; }, 900);
      cadeia(e, passos, cursor);
    }
  };

  /* =====================================================================
     3. iq-paridade: (x + 3)(x − 1)(x − 4): o ponto anda na reta e conta os fatores negativos
     ===================================================================== */
  registra("iq-paridade", function (box) {
    var b = novoSvg(box), W = b.W;
    var xmin = -6, xmax = 7, pl = 40, pr = 60;
    function X(x) { return pl + (x - xmin) * (W - pl - pr) / (xmax - xmin); }
    var yR = 70;
    var g = el("g", {}, b.svg);
    el("line", { x1: X(xmin), y1: yR, x2: X(xmax) + 20, y2: yR, stroke: COR.carvao, "stroke-width": 4 }, g);
    el("path", { d: "M" + (X(xmax) + 12) + " " + (yR - 11) + " L" + (X(xmax) + 30) + " " + yR + " L" + (X(xmax) + 12) + " " + (yR + 11) + "Z", fill: COR.carvao }, g);
    [-3, 1, 4].forEach(function (r) {
      el("line", { x1: X(r), y1: yR - 12, x2: X(r), y2: yR + 12, stroke: COR.carvao, "stroke-width": 4 }, g);
      txt(g, X(r), yR - 24, fmt(r), { "font-size": 28, "font-weight": 800, fill: COR.titulo, "text-anchor": "middle" });
    });
    var pe = el("circle", { cx: X(0), cy: yR, r: 15, fill: COR.amarelo, stroke: COR.carvao, "stroke-width": 3 }, g);
    var cw = (W - 60) / 3;
    var nomes = ["x + 3", "x − 1", "x − 4"], fs = [function (x) { return x + 3; }, function (x) { return x - 1; }, function (x) { return x - 4; }];
    var chips = nomes.map(function (nm, i) { return chip(g, i * (cw + 30), 130, cw, nm); });
    var conta = txt(g, W / 2, 262, "", { "font-size": 30, "font-weight": 800, fill: COR.titulo, "text-anchor": "middle" });
    var prod = chip(g, W / 2 - 170, 292, 340, "produto");
    prod.r.setAttribute("fill", COR.faixa); prod.r.setAttribute("stroke", COR.d);
    function poe(x) {
      pe.setAttribute("cx", X(x));
      var neg = 0, zero = false, p = 1;
      fs.forEach(function (f, i) { var v = f(x); chips[i].poe(v); if (Math.abs(v) < 0.06) zero = true; else if (v < 0) neg++; p *= v; });
      prod.poe(zero ? 0 : p);
      conta.textContent = zero ? "um fator é zero: produto zero" : neg + (neg === 1 ? " fator negativo: " : " fatores negativos: ") + (neg % 2 ? "ímpar" : "par");
    }
    return { poe: poe, inicial: function () { poe(-5); } };
  }, function (e) {
    if (e.direto) { e.poe(2.5); return; }
    /* paradas em cada trecho e nas raízes; ciclo de cerca de 14 s, ida e volta */
    var paradas = [-5, -3, -1, 1, 2.5, 4, 5.5];
    laco(e, function (t) {
      var T = 2, ciclo = (paradas.length - 1) * 2 * T, u = t % ciclo, i = Math.floor(u / T), f = (u - i * T) / T;
      var seq = paradas.concat(paradas.slice(0, -1).reverse());
      var a = seq[i], z = seq[i + 1];
      var m = Math.min(1, f / 0.55); /* anda em 55% do tempo e fica parado no resto */
      e.poe(a + (z - a) * ease(m));
    });
  });

  /* o script vem depois do palco: as figuras já existem e são montadas antes do motor */
  document.querySelectorAll("[data-anima^='iq-']").forEach(function (b) { var a = A[b.dataset.anima]; if (a) a.inicia(b); });
})();
