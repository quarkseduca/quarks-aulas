/* Animações do capítulo Álgebra (Matemática, PISM I): Equações do 2º grau e Inequações.
   alg1-completar: x² + 6x como área (quadrado e dois retângulos 3x); um retângulo gira para baixo e o
                   quadradinho de área 9 fecha o quadrado de lado x + 3;
   alg1-delta:     as raízes de x² − 4x + c = 0 se aproximam, se juntam (Δ = 0) e somem (Δ < 0);
   alg1-terreno:   o terreno de largura x e comprimento x + 3 cresce até a área dar 40 m²;
   alg1-bola:      h(t) = 20t − 5t²; a bola percorre a parábola e marca as passagens por 15 m (t = 1 e t = 3);
   alg1-corrida:   a corrida da Bia: o carro anda, o preço 5 + 2,5x sobe e para em 18 km (R$ 50);
   alg1-espelho:   multiplicar por −1 espelha a reta em torno do zero: 2 < 5 vira −2 > −5;
   alg1-reta:      y = 2x − 4 se desenha; o trecho acima do eixo acende e a sua sombra no eixo x é x > 2;
   alg1-frete:     A(x) = 4x e B(x) = 40 + 2x; um cursor percorre o eixo x e a sombra vai até 20 km;
   alg1-sistema:   as soluções x ≥ −2 e x < 3 se pintam em duas retas e a interseção [−2, 3[ desce para a terceira.
   Regras do Quarks: só a tela aberta se move, devagar, nada na zona da câmera; com prefers-reduced-motion
   (ou ao voltar um clique) a figura aparece pronta. Cada animação: window.QuarksAnimacoes[nome] = {inicia, roda, zera}. */
(function () {
  "use strict";
  var A = window.QuarksAnimacoes = window.QuarksAnimacoes || {};
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "Figtree,'Segoe UI',sans-serif";
  var COR = { d: "var(--d)", forte: "var(--d-forte)", clara: "var(--d-clara)", titulo: "#3F2FA0", cinza: "#5E5A70",
    grade: "#ECE8FB", eixo: "#7F7A99", amarelo: "#FFD10C", neg: "#C2384F", carvao: "#292B2C", lilas: "#8C7BEA",
    verde: "#1F9D62", verdeClaro: "#E3F6EC" };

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
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
  function num(n, casas) {
    var s = n.toFixed(casas === undefined ? 0 : casas);
    return s.replace("-", "−").replace(".", ",");
  }
  function svgNovo(box, W, H) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + W + " " + H, width: box.dataset.w || W, height: box.dataset.h || H,
      style: "overflow:visible;font-family:" + FONTE }, box);
  }
  /* Laço de quadros: para sozinho quando a figura é refeita (zera) ou quando a tela sai. */
  function laco(box, e, f) {
    var t0 = null;
    function q(agora) {
      if (box._estado !== e || !ativo(box)) return;
      if (t0 === null) t0 = agora;
      if (f((agora - t0) / 1000) !== false) requestAnimationFrame(q);
    }
    requestAnimationFrame(q);
  }
  /* duracao: tempo até a figura ficar pronta; continua: o laço segue depois (movimento lento e repetido). */
  function registra(nome, monta, desenha, duracao, continua) {
    A[nome] = {
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0, false); },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 0, false); },
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, duracao, true); return; }
        laco(box, e, function (t) {
          desenha(e, continua ? t : Math.min(t, duracao), false);
          return continua || t < duracao;
        });
      }
    };
  }
  /* plano cartesiano simples: devolve as funções de escala e o grupo */
  function plano(svg, o) {
    var sx = (o.W - o.pl - o.pr) / (o.xmax - o.xmin), sy = (o.H - o.pt - o.pb) / (o.ymax - o.ymin);
    function X(x) { return o.pl + (x - o.xmin) * sx; }
    function Y(y) { return o.pt + (o.ymax - y) * sy; }
    var g = el("g", {}, svg);
    var gr = el("g", { stroke: COR.grade, "stroke-width": 2 }, g);
    (o.gx || []).forEach(function (x) { el("line", { x1: X(x), y1: Y(o.ymin), x2: X(x), y2: Y(o.ymax) }, gr); });
    (o.gy || []).forEach(function (y) { el("line", { x1: X(o.xmin), y1: Y(y), x2: X(o.xmax), y2: Y(y) }, gr); });
    var ex = el("g", { stroke: COR.eixo, "stroke-width": 3.5, "stroke-linecap": "round", fill: "none" }, g);
    el("line", { x1: X(o.xmin), y1: Y(0), x2: X(o.xmax), y2: Y(0) }, ex);
    el("path", { d: "M" + (X(o.xmax) - 14) + " " + (Y(0) - 9) + " L" + X(o.xmax) + " " + Y(0) + " L" + (X(o.xmax) - 14) + " " + (Y(0) + 9) }, ex);
    el("line", { x1: X(0), y1: Y(o.ymin), x2: X(0), y2: Y(o.ymax) }, ex);
    el("path", { d: "M" + (X(0) - 9) + " " + (Y(o.ymax) + 14) + " L" + X(0) + " " + Y(o.ymax) + " L" + (X(0) + 9) + " " + (Y(o.ymax) + 14) }, ex);
    txt(g, X(o.xmax) - 4, Y(0) + 36, o.nx || "x", { "font-size": 26, "font-weight": 800, fill: COR.cinza, "text-anchor": "end", "font-style": "italic" });
    txt(g, X(0) + 14, Y(o.ymax) + 20, o.ny || "y", { "font-size": 26, "font-weight": 800, fill: COR.cinza, "font-style": "italic" });
    return { X: X, Y: Y, g: g };
  }
  function riscoPronto(path) {
    var L = path.getTotalLength ? path.getTotalLength() : 2000;
    if (!L) L = 2000;
    path.style.strokeDasharray = L + " " + L;
    return function (p) { path.style.strokeDashoffset = L * (1 - p); };
  }

  /* =====================================================================
     1. alg1-completar: x² + 6x + 9 = (x + 3)²
     ===================================================================== */
  (function () {
    var OX = 70, OY = 110, X = 250, T = 105; // x vale 250 px; 3 vale 105 px
    function monta(box) {
      var svg = svgNovo(box, 780, 560);
      var topo = txt(svg, 390, 46, "x² + 6x", { "font-size": 44, "font-weight": 800, fill: COR.titulo, "text-anchor": "middle" });
      var contorno = el("rect", { x: OX, y: OY, width: X + T, height: X + T, rx: 6, fill: "none", stroke: COR.amarelo, "stroke-width": 5, "stroke-dasharray": "14 10", opacity: 0 }, svg);
      el("rect", { x: OX, y: OY, width: X, height: X, rx: 6, fill: COR.clara, stroke: COR.d, "stroke-width": 4 }, svg);
      txt(svg, OX + X / 2, OY + X / 2 + 16, "x²", { "font-size": 48, "font-weight": 800, fill: COR.forte, "text-anchor": "middle" });
      txt(svg, OX + X / 2, OY - 14, "x", { "font-size": 30, "font-weight": 800, fill: COR.forte, "text-anchor": "middle", "font-style": "italic" });
      txt(svg, OX - 16, OY + X / 2 + 10, "x", { "font-size": 30, "font-weight": 800, fill: COR.forte, "text-anchor": "end", "font-style": "italic" });
      function ret(cx, cy) {
        var g = el("g", {}, svg);
        el("rect", { x: -T / 2, y: -X / 2, width: T, height: X, rx: 6, fill: "#EFEBFF", stroke: COR.lilas, "stroke-width": 4 }, g);
        var gt = el("g", {}, g);
        txt(gt, 0, 14, "3x", { "font-size": 38, "font-weight": 800, fill: COR.titulo, "text-anchor": "middle" });
        g.setAttribute("transform", "translate(" + cx + " " + cy + ")");
        return { g: g, gt: gt };
      }
      var r1 = ret(OX + X + T / 2, OY + X / 2);
      var r2 = ret(OX + X + T + T / 2 + 14, OY + X / 2);
      var tres1 = txt(svg, OX + X + T / 2, OY - 14, "3", { "font-size": 30, "font-weight": 800, fill: COR.titulo, "text-anchor": "middle" });
      var tres2 = txt(svg, OX + X + 1.5 * T + 14, OY - 14, "3", { "font-size": 30, "font-weight": 800, fill: COR.titulo, "text-anchor": "middle" });
      var quad = el("g", {}, svg);
      el("rect", { x: 0, y: 0, width: T, height: T, rx: 6, fill: COR.amarelo, stroke: "#C9A400", "stroke-width": 4 }, quad);
      txt(quad, T / 2, T / 2 + 15, "9", { "font-size": 42, "font-weight": 800, fill: COR.carvao, "text-anchor": "middle" });
      var lados = el("g", { opacity: 0 }, svg);
      txt(lados, OX + (X + T) / 2, OY + X + T + 44, "x + 3", { "font-size": 32, "font-weight": 800, fill: "#8A6A00", "text-anchor": "middle" });
      txt(lados, OX + X + T + 18, OY + (X + T) / 2 + 10, "x + 3", { "font-size": 32, "font-weight": 800, fill: "#8A6A00" });
      return { topo: topo, contorno: contorno, r2: r2, tres2: tres2, tres1: tres1, quad: quad, lados: lados };
    }
    function desenha(e, t) {
      // 1,5 s a 4 s: o segundo retângulo gira 90° e desce para baixo do quadrado
      var u = suave((t - 1.5) / 2.5);
      var c0x = OX + X + 1.5 * T + 14, c0y = OY + X / 2, c1x = OX + X / 2, c1y = OY + X + T / 2;
      var cx = c0x + (c1x - c0x) * u, cy = c0y + (c1y - c0y) * u - 60 * Math.sin(Math.PI * u);
      e.r2.g.setAttribute("transform", "translate(" + cx.toFixed(1) + " " + cy.toFixed(1) + ") rotate(" + (90 * u).toFixed(2) + ")");
      e.r2.gt.setAttribute("transform", "rotate(" + (-90 * u).toFixed(2) + ")");
      e.tres2.setAttribute("opacity", (1 - u).toFixed(2));
      // 4,5 s a 6 s: o quadradinho de área 9 cai no canto que falta
      var v = suave((t - 4.5) / 1.5);
      e.quad.setAttribute("transform", "translate(" + (OX + X) + " " + (OY + X - 260 * (1 - v)).toFixed(1) + ")");
      e.quad.setAttribute("opacity", v > 0 ? Math.min(1, v * 3).toFixed(2) : 0);
      // 6,5 s: o quadrado de lado x + 3
      var w = suave((t - 6.5) / 1);
      e.contorno.setAttribute("opacity", w.toFixed(2));
      e.lados.setAttribute("opacity", w.toFixed(2));
      e.topo.textContent = t < 4.5 ? "x² + 6x" : (t < 6.5 ? "x² + 6x + 9" : "x² + 6x + 9 = (x + 3)²");
    }
    registra("alg1-completar", monta, desenha, 7.6, false);
  })();

  /* =====================================================================
     2. alg1-delta: x² − 4x + c = 0, com c = 0, 3, 4, 5
     ===================================================================== */
  (function () {
    var X0 = 120, U = 150, CS = [0, 3, 4, 5], PASSO = 2.8;
    function px(x) { return X0 + x * U; }
    function monta(box) {
      var svg = svgNovo(box, 1000, 380);
      var eq = txt(svg, 500, 50, "", { "text-anchor": "middle", "font-size": 46, "font-weight": 800, fill: COR.titulo });
      var dl = txt(svg, 500, 110, "", { "text-anchor": "middle", "font-size": 36, "font-weight": 800, fill: COR.forte, style: "font-variant-numeric:tabular-nums" });
      el("line", { x1: 40, y1: 240, x2: 940, y2: 240, stroke: "#BFB6E6", "stroke-width": 5, "stroke-linecap": "round" }, svg);
      el("path", { d: "M928 228 L950 240 L928 252", fill: "none", stroke: "#BFB6E6", "stroke-width": 5, "stroke-linecap": "round" }, svg);
      for (var k = 0; k <= 5; k++) {
        el("line", { x1: px(k), y1: 228, x2: px(k), y2: 252, stroke: "#BFB6E6", "stroke-width": 4 }, svg);
        txt(svg, px(k), 290, String(k), { "text-anchor": "middle", "font-size": 28, "font-weight": 700, fill: COR.cinza });
      }
      var r1 = el("circle", { cx: px(0), cy: 240, r: 20, fill: COR.d, stroke: "#fff", "stroke-width": 5 }, svg);
      var r2 = el("circle", { cx: px(4), cy: 240, r: 20, fill: COR.amarelo, stroke: "#fff", "stroke-width": 5 }, svg);
      var aviso = txt(svg, 500, 350, "", { "text-anchor": "middle", "font-size": 32, "font-weight": 800, fill: COR.titulo });
      return { eq: eq, dl: dl, r1: r1, r2: r2, aviso: aviso };
    }
    function raizes(c) { var D = 16 - 4 * c; return D >= 0 ? [2 - Math.sqrt(D) / 2, 2 + Math.sqrt(D) / 2] : null; }
    function desenha(e, t, fim) {
      var n = CS.length, ciclo = n * PASSO;
      var tt = fim ? (2 * PASSO + .1) : (t % ciclo);
      var i = Math.floor(tt / PASSO), u = suave((tt - i * PASSO) / 1.2);
      var c0 = CS[i], D = 16 - 4 * c0;
      e.eq.textContent = "x² − 4x + " + c0 + " = 0";
      e.dl.textContent = "Δ = 16 − 4 · " + c0 + " = " + num(D);
      var a = raizes(CS[(i - 1 + n) % n]), b = raizes(c0);
      var w = (t < .01 || fim) ? 1 : u, x1, x2, op;
      if (a && b) { x1 = a[0] + (b[0] - a[0]) * w; x2 = a[1] + (b[1] - a[1]) * w; op = 1; }
      else if (a && !b) { x1 = 2; x2 = 2; op = 1 - w; }
      else if (!a && b) { x1 = b[0]; x2 = b[1]; op = w; }
      else { x1 = 2; x2 = 2; op = 0; }
      e.r1.setAttribute("cx", px(x1)); e.r2.setAttribute("cx", px(x2));
      e.r1.setAttribute("opacity", op); e.r2.setAttribute("opacity", op);
      e.aviso.textContent = D > 0 ? "Δ > 0: duas raízes reais diferentes" : (D === 0 ? "Δ = 0: duas raízes iguais, x = 2" : "Δ < 0: nenhuma raiz real");
      e.aviso.setAttribute("fill", D < 0 ? COR.neg : COR.titulo);
    }
    registra("alg1-delta", monta, desenha, 0, true);
  })();

  /* =====================================================================
     3. alg1-terreno: x(x + 3) = 40
     ===================================================================== */
  (function () {
    var U = 52, OX = 60, OY = 400;
    function monta(box) {
      var svg = svgNovo(box, 800, 470);
      el("rect", { x: OX, y: OY - 5 * U, width: 8 * U, height: 5 * U, rx: 6, fill: "none", stroke: "#C9C0F0", "stroke-width": 3, "stroke-dasharray": "10 8" }, svg);
      var ret = el("rect", { x: OX, y: OY - U, width: 4 * U, height: U, rx: 6, fill: COR.clara, stroke: COR.d, "stroke-width": 4 }, svg);
      var lx = txt(svg, OX - 16, OY - U / 2 + 10, "x", { "text-anchor": "end", "font-size": 30, "font-weight": 800, fill: COR.forte });
      var lc = txt(svg, OX + 2 * U, OY + 40, "x + 3", { "text-anchor": "middle", "font-size": 30, "font-weight": 800, fill: COR.forte });
      var area = txt(svg, 540, 120, "", { "font-size": 34, "font-weight": 800, fill: COR.titulo, style: "font-variant-numeric:tabular-nums" });
      var conta = txt(svg, 540, 170, "", { "font-size": 30, "font-weight": 700, fill: COR.cinza, style: "font-variant-numeric:tabular-nums" });
      return { ret: ret, lx: lx, lc: lc, area: area, conta: conta };
    }
    function desenha(e, t, fim) {
      var x = fim ? 5 : Math.min(5, 1 + Math.floor(t / 1.4));
      var u = fim ? 1 : suave((t - (x - 1) * 1.4) / .8);
      var xa = x === 1 ? 1 : (x - 1) + u;
      var w = (xa + 3) * U, h = xa * U;
      e.ret.setAttribute("y", OY - h); e.ret.setAttribute("width", w); e.ret.setAttribute("height", h);
      e.lx.setAttribute("y", OY - h / 2 + 10); e.lx.textContent = "x = " + x;
      e.lc.setAttribute("x", OX + w / 2); e.lc.textContent = (x + 3) + " m";
      e.area.textContent = "área: " + x * (x + 3) + " m²";
      e.conta.textContent = x + " · " + (x + 3) + " = " + x * (x + 3);
      var ok = x === 5;
      e.ret.setAttribute("fill", ok ? COR.verdeClaro : COR.clara);
      e.ret.setAttribute("stroke", ok ? COR.verde : COR.d);
      e.area.setAttribute("fill", ok ? COR.verde : COR.titulo);
    }
    registra("alg1-terreno", monta, desenha, 6.6, false);
  })();

  /* =====================================================================
     4. alg1-bola: h(t) = 20t − 5t², passagens por 15 m
     ===================================================================== */
  (function () {
    var o = { W: 760, H: 520, xmin: -0.3, xmax: 4.5, ymin: -2, ymax: 23, pl: 70, pr: 30, pt: 30, pb: 60, gx: [1, 2, 3, 4], gy: [5, 10, 15, 20], nx: "t (s)", ny: "h (m)" };
    function h(t) { return 20 * t - 5 * t * t; }
    function monta(box) {
      var svg = svgNovo(box, o.W, o.H);
      var p = plano(svg, o), X = p.X, Y = p.Y;
      [1, 2, 3, 4].forEach(function (k) { txt(svg, X(k), Y(0) + 34, String(k), { "font-size": 24, "font-weight": 700, fill: COR.cinza, "text-anchor": "middle" }); });
      [5, 10, 20].forEach(function (k) { txt(svg, X(0) - 12, Y(k) + 8, String(k), { "font-size": 24, "font-weight": 700, fill: COR.cinza, "text-anchor": "end" }); });
      el("line", { x1: X(0), y1: Y(15), x2: X(4.3), y2: Y(15), stroke: COR.neg, "stroke-width": 3.5, "stroke-dasharray": "12 9" }, svg);
      txt(svg, X(0) - 12, Y(15) + 8, "15", { "font-size": 26, "font-weight": 800, fill: COR.neg, "text-anchor": "end" });
      var d = "";
      for (var i = 0; i <= 80; i++) { var tt = 4 * i / 80; d += (i ? " L" : "M") + X(tt).toFixed(1) + " " + Y(h(tt)).toFixed(1); }
      var curva = el("path", { d: d, fill: "none", stroke: COR.d, "stroke-width": 6, "stroke-linecap": "round", opacity: .35 }, svg);
      var marcas = [1, 3].map(function (tt) {
        var g = el("g", { opacity: 0 }, svg);
        el("line", { x1: X(tt), y1: Y(15), x2: X(tt), y2: Y(0), stroke: COR.titulo, "stroke-width": 3, "stroke-dasharray": "6 6" }, g);
        el("circle", { cx: X(tt), cy: Y(15), r: 12, fill: COR.amarelo, stroke: COR.carvao, "stroke-width": 3 }, g);
        txt(g, X(tt) + (tt === 1 ? -14 : 14), Y(15) - 22, "t = " + tt + " s", { "font-size": 26, "font-weight": 800, fill: COR.titulo, "text-anchor": tt === 1 ? "end" : "start" });
        return g;
      });
      var bola = el("circle", { cx: X(0), cy: Y(0), r: 16, fill: "#F2994A", stroke: COR.carvao, "stroke-width": 3 }, svg);
      var leitura = txt(svg, X(4.4), Y(21.5), "", { "font-size": 28, "font-weight": 800, fill: COR.titulo, "text-anchor": "end", style: "font-variant-numeric:tabular-nums" });
      return { X: X, Y: Y, curva: curva, marcas: marcas, bola: bola, leitura: leitura };
    }
    function desenha(e, t, fim) {
      // ciclo de 7 s: 5 s de voo (t de 0 a 4) e 2 s parada no chão
      var tt = fim ? 3 : Math.min(4, (t % 7) * 4 / 5);
      e.bola.setAttribute("cx", e.X(tt).toFixed(1)); e.bola.setAttribute("cy", e.Y(h(tt)).toFixed(1));
      e.leitura.textContent = "t = " + num(tt, 1) + " s · h = " + num(h(tt), 1) + " m";
      var visto = fim || t >= 7;
      e.marcas[0].setAttribute("opacity", visto || tt >= 1 ? 1 : 0);
      e.marcas[1].setAttribute("opacity", visto || tt >= 3 ? 1 : 0);
    }
    registra("alg1-bola", monta, desenha, 5, true);
  })();

  /* =====================================================================
     5. alg1-corrida: 5 + 2,5x ≤ 50
     ===================================================================== */
  (function () {
    var X0 = 60, U = 44; // 1 km = 44 px; a estrada vai até 22 km
    function px(k) { return X0 + k * U; }
    function monta(box) {
      var svg = svgNovo(box, 1100, 300);
      el("rect", { x: X0 - 20, y: 150, width: 22 * U + 40, height: 46, rx: 23, fill: "#E9E6F5" }, svg);
      el("line", { x1: X0, y1: 173, x2: px(22), y2: 173, stroke: "#fff", "stroke-width": 4, "stroke-dasharray": "18 14" }, svg);
      var pinta = el("rect", { x: X0, y: 150, width: 0, height: 46, rx: 0, fill: COR.d, opacity: .28 }, svg);
      for (var k = 0; k <= 22; k += 2) {
        el("line", { x1: px(k), y1: 204, x2: px(k), y2: 216, stroke: COR.eixo, "stroke-width": 3 }, svg);
        txt(svg, px(k), 244, String(k), { "font-size": 22, "font-weight": 700, fill: COR.cinza, "text-anchor": "middle" });
      }
      txt(svg, px(22) + 22, 244, "km", { "font-size": 22, "font-weight": 700, fill: COR.cinza });
      var limite = el("g", { opacity: 0 }, svg);
      el("line", { x1: px(18), y1: 120, x2: px(18), y2: 222, stroke: COR.neg, "stroke-width": 4 }, limite);
      el("circle", { cx: px(18), cy: 173, r: 13, fill: COR.d, stroke: "#fff", "stroke-width": 4 }, limite);
      txt(limite, px(18) + 14, 280, "18 km: R$ 50,00", { "font-size": 26, "font-weight": 800, fill: COR.neg });
      var carro = el("g", {}, svg);
      el("rect", { x: -40, y: -34, width: 80, height: 30, rx: 12, fill: COR.amarelo, stroke: COR.carvao, "stroke-width": 3 }, carro);
      el("path", { d: "M-24 -34 L-14 -52 L16 -52 L26 -34 Z", fill: "#FFF3B0", stroke: COR.carvao, "stroke-width": 3, "stroke-linejoin": "round" }, carro);
      el("circle", { cx: -22, cy: -2, r: 9, fill: COR.carvao }, carro);
      el("circle", { cx: 22, cy: -2, r: 9, fill: COR.carvao }, carro);
      var preco = txt(svg, X0, 60, "", { "font-size": 36, "font-weight": 800, fill: COR.titulo, style: "font-variant-numeric:tabular-nums" });
      var conta = txt(svg, X0, 104, "", { "font-size": 28, "font-weight": 700, fill: COR.cinza, style: "font-variant-numeric:tabular-nums" });
      return { pinta: pinta, limite: limite, carro: carro, preco: preco, conta: conta };
    }
    function desenha(e, t, fim) {
      var k = fim ? 18 : 18 * suave(t / 7);
      e.carro.setAttribute("transform", "translate(" + px(k).toFixed(1) + " 168)");
      e.pinta.setAttribute("width", (k * U).toFixed(1));
      var p = 5 + 2.5 * k;
      e.preco.textContent = "preço: R$ " + num(p, 2);
      e.conta.textContent = "5 + 2,5 · " + num(k, 1) + " = " + num(p, 2);
      var pronto = fim || t >= 7;
      e.limite.setAttribute("opacity", pronto ? 1 : 0);
      e.preco.setAttribute("fill", pronto ? COR.neg : COR.titulo);
    }
    registra("alg1-corrida", monta, desenha, 7.2, false);
  })();

  /* =====================================================================
     6. alg1-espelho: 2 < 5  →  −2 > −5
     ===================================================================== */
  (function () {
    var X0 = 470, U = 66; // zero no meio
    function px(x) { return X0 + x * U; }
    function monta(box) {
      var svg = svgNovo(box, 940, 360);
      el("line", { x1: px(-6.6), y1: 220, x2: px(6.6), y2: 220, stroke: COR.carvao, "stroke-width": 4 }, svg);
      el("path", { d: "M" + (px(6.6) - 4) + " 210 L" + (px(6.6) + 14) + " 220 L" + (px(6.6) - 4) + " 230 Z", fill: COR.carvao }, svg);
      for (var k = -6; k <= 6; k++) {
        el("line", { x1: px(k), y1: 210, x2: px(k), y2: 230, stroke: COR.carvao, "stroke-width": k === 0 ? 4 : 2.5 }, svg);
        txt(svg, px(k), 266, num(k), { "font-size": 24, "font-weight": k === 0 ? 800 : 600, fill: COR.cinza, "text-anchor": "middle" });
      }
      el("line", { x1: px(0), y1: 120, x2: px(0), y2: 300, stroke: COR.lilas, "stroke-width": 3, "stroke-dasharray": "8 8" }, svg);
      var a = el("circle", { cx: px(2), cy: 220, r: 18, fill: COR.d, stroke: "#fff", "stroke-width": 4 }, svg);
      var b = el("circle", { cx: px(5), cy: 220, r: 18, fill: COR.amarelo, stroke: COR.carvao, "stroke-width": 3 }, svg);
      var la = txt(svg, px(2), 180, "2", { "font-size": 30, "font-weight": 800, fill: COR.forte, "text-anchor": "middle" });
      var lb = txt(svg, px(5), 180, "5", { "font-size": 30, "font-weight": 800, fill: "#8A6A00", "text-anchor": "middle" });
      var frase = txt(svg, 470, 60, "", { "font-size": 44, "font-weight": 800, fill: COR.titulo, "text-anchor": "middle" });
      var sub = txt(svg, 470, 104, "", { "font-size": 28, "font-weight": 700, fill: COR.cinza, "text-anchor": "middle" });
      return { a: a, b: b, la: la, lb: lb, frase: frase, sub: sub };
    }
    function desenha(e, t, fim) {
      // ciclo de 9 s: 2,5 s nos positivos, 2 s de salto, 2,5 s nos negativos, 2 s de volta
      var c = fim ? 4.6 : t % 9, u;
      if (c < 2.5) u = 0; else if (c < 4.5) u = suave((c - 2.5) / 2); else if (c < 7) u = 1; else u = 1 - suave((c - 7) / 2);
      function pos(v) { return v * Math.cos(Math.PI * u); } // o ponto gira em torno do zero (meia volta)
      [[e.a, e.la, 2], [e.b, e.lb, 5]].forEach(function (q) {
        var x = pos(q[2]), y = 220 - Math.sin(Math.PI * u) * q[2] * 20;
        q[0].setAttribute("cx", px(x).toFixed(1)); q[0].setAttribute("cy", y.toFixed(1));
        q[1].setAttribute("x", px(x).toFixed(1)); q[1].setAttribute("y", (y - 40).toFixed(1));
        q[1].textContent = u > .5 ? "−" + q[2] : String(q[2]);
      });
      e.frase.textContent = u > .5 ? "−2 > −5" : "2 < 5";
      e.sub.textContent = u > .5 ? "o −2 ficou à direita do −5" : "o 2 está à esquerda do 5";
    }
    registra("alg1-espelho", monta, desenha, 4.6, true);
  })();

  /* =====================================================================
     7. alg1-reta: y = 2x − 4; acima do eixo para x > 2
     ===================================================================== */
  (function () {
    var o = { W: 760, H: 560, xmin: -1.5, xmax: 5.5, ymin: -5.5, ymax: 6.5, pl: 20, pr: 30, pt: 30, pb: 20, gx: [-1, 1, 2, 3, 4, 5], gy: [-4, -2, 2, 4, 6] };
    function monta(box) {
      var svg = svgNovo(box, o.W, o.H);
      var p = plano(svg, o), X = p.X, Y = p.Y;
      [1, 2, 3, 4, 5].forEach(function (k) { txt(svg, X(k), Y(0) + 32, String(k), { "font-size": 22, "font-weight": 700, fill: COR.cinza, "text-anchor": "middle" }); });
      txt(svg, X(0) - 10, Y(-4) + 8, "−4", { "font-size": 22, "font-weight": 700, fill: COR.cinza, "text-anchor": "end" });
      var sombra = el("line", { x1: X(2), y1: Y(0), x2: X(5.2), y2: Y(0), stroke: COR.amarelo, "stroke-width": 14, "stroke-linecap": "round", opacity: 0 }, svg);
      var reta = el("path", { d: "M" + X(-0.75) + " " + Y(-5.5) + " L" + X(5.25) + " " + Y(6.5), fill: "none", stroke: COR.d, "stroke-width": 6, "stroke-linecap": "round" }, svg);
      var risca = riscoPronto(reta);
      var acima = el("path", { d: "M" + X(2) + " " + Y(0) + " L" + X(5.25) + " " + Y(6.5), fill: "none", stroke: COR.verde, "stroke-width": 10, "stroke-linecap": "round", opacity: 0 }, svg);
      var abaixo = el("path", { d: "M" + X(-0.75) + " " + Y(-5.5) + " L" + X(2) + " " + Y(0), fill: "none", stroke: COR.neg, "stroke-width": 10, "stroke-linecap": "round", opacity: 0 }, svg);
      var pts = [[0, -4, "(0, −4)", 18, 0], [2, 0, "(2, 0)", 18, 40]].map(function (q) {
        var g = el("g", { opacity: 0 }, svg);
        el("circle", { cx: X(q[0]), cy: Y(q[1]), r: 11, fill: "#fff", stroke: COR.carvao, "stroke-width": 4 }, g);
        txt(g, X(q[0]) + q[3], Y(q[1]) + q[4] + 8, q[2], { "font-size": 26, "font-weight": 800, fill: COR.titulo });
        return g;
      });
      var bola = el("circle", { cx: X(2), cy: Y(0), r: 12, fill: "#fff", stroke: COR.carvao, "stroke-width": 4, opacity: 0 }, svg);
      var nome = txt(svg, X(4.2), Y(6), "y = 2x − 4", { "font-size": 32, "font-weight": 800, fill: COR.forte, "text-anchor": "end", opacity: 0 });
      var rotulo = txt(svg, X(3.6), Y(0) + 70, "x > 2", { "font-size": 34, "font-weight": 800, fill: "#8A6A00", "text-anchor": "middle", opacity: 0 });
      return { X: X, risca: risca, pts: pts, acima: acima, abaixo: abaixo, sombra: sombra, bola: bola, nome: nome, rotulo: rotulo };
    }
    function desenha(e, t) {
      e.risca(suave(t / 1.6));
      e.nome.setAttribute("opacity", suave((t - 1.2) / .6));
      e.pts[0].setAttribute("opacity", suave((t - 1.8) / .5));
      e.pts[1].setAttribute("opacity", suave((t - 2.3) / .5));
      var a = suave((t - 3.2) / .8);
      e.acima.setAttribute("opacity", (.85 * a).toFixed(2));
      e.abaixo.setAttribute("opacity", (.55 * a).toFixed(2));
      var b = suave((t - 4.4) / 1);
      e.sombra.setAttribute("x2", e.X(2 + 3.2 * b).toFixed(1));
      e.sombra.setAttribute("opacity", b > 0 ? .9 : 0);
      e.bola.setAttribute("opacity", b > 0 ? 1 : 0);
      e.rotulo.setAttribute("opacity", suave((t - 5.2) / .6));
    }
    registra("alg1-reta", monta, desenha, 6, false);
  })();

  /* =====================================================================
     8. alg1-frete: A(x) = 4x e B(x) = 40 + 2x
     ===================================================================== */
  (function () {
    var o = { W: 800, H: 560, xmin: -2, xmax: 36, ymin: -12, ymax: 135, pl: 60, pr: 30, pt: 30, pb: 50, gx: [10, 20, 30], gy: [40, 80, 120], nx: "x (km)", ny: "R$" };
    function monta(box) {
      var svg = svgNovo(box, o.W, o.H);
      var p = plano(svg, o), X = p.X, Y = p.Y;
      [10, 20, 30].forEach(function (k) { txt(svg, X(k), Y(0) + 32, String(k), { "font-size": 22, "font-weight": 700, fill: COR.cinza, "text-anchor": "middle" }); });
      [40, 80, 120].forEach(function (k) { txt(svg, X(0) - 10, Y(k) + 8, String(k), { "font-size": 22, "font-weight": 700, fill: COR.cinza, "text-anchor": "end" }); });
      var sombra = el("line", { x1: X(0), y1: Y(0), x2: X(0), y2: Y(0), stroke: COR.amarelo, "stroke-width": 14, "stroke-linecap": "round", opacity: 0 }, svg);
      var ra = el("path", { d: "M" + X(0) + " " + Y(0) + " L" + X(32) + " " + Y(128), fill: "none", stroke: COR.d, "stroke-width": 6, "stroke-linecap": "round" }, svg);
      var rb = el("path", { d: "M" + X(0) + " " + Y(40) + " L" + X(32) + " " + Y(104), fill: "none", stroke: COR.lilas, "stroke-width": 6, "stroke-linecap": "round", "stroke-dasharray": "16 10" }, svg);
      var la = txt(svg, X(21), Y(106), "A(x) = 4x", { "font-size": 28, "font-weight": 800, fill: COR.forte, "text-anchor": "end", opacity: 0 });
      var lb = txt(svg, X(33.5), Y(70), "B(x) = 40 + 2x", { "font-size": 28, "font-weight": 800, fill: "#5B49C9", "text-anchor": "end", opacity: 0 });
      var risA = riscoPronto(ra);
      var cruz = el("g", { opacity: 0 }, svg);
      el("line", { x1: X(20), y1: Y(80), x2: X(20), y2: Y(0), stroke: COR.titulo, "stroke-width": 3, "stroke-dasharray": "6 6" }, cruz);
      el("circle", { cx: X(20), cy: Y(80), r: 12, fill: COR.amarelo, stroke: COR.carvao, "stroke-width": 3 }, cruz);
      txt(cruz, X(20) - 16, Y(80) - 18, "(20, 80)", { "font-size": 26, "font-weight": 800, fill: COR.titulo, "text-anchor": "end" });
      var cursor = el("line", { x1: X(0), y1: Y(-8), x2: X(0), y2: Y(130), stroke: COR.cinza, "stroke-width": 2.5, opacity: 0 }, svg);
      var pa = el("circle", { cx: X(0), cy: Y(0), r: 10, fill: COR.d, opacity: 0 }, svg);
      var pb = el("circle", { cx: X(0), cy: Y(40), r: 10, fill: COR.lilas, opacity: 0 }, svg);
      var leitura = txt(svg, X(4.5), Y(128), "", { "font-size": 26, "font-weight": 800, fill: COR.titulo, style: "font-variant-numeric:tabular-nums" });
      var bola = el("circle", { cx: X(20), cy: Y(0), r: 12, fill: COR.d, stroke: "#fff", "stroke-width": 4, opacity: 0 }, svg);
      return { X: X, Y: Y, risA: risA, rb: rb, la: la, lb: lb, cruz: cruz, cursor: cursor, pa: pa, pb: pb, leitura: leitura, sombra: sombra, bola: bola };
    }
    function desenha(e, t, fim) {
      var X = e.X, Y = e.Y;
      e.risA(suave(t / 1.4));
      e.rb.setAttribute("opacity", suave((t - .6) / .8));
      e.la.setAttribute("opacity", suave((t - 1.2) / .5));
      e.lb.setAttribute("opacity", suave((t - 1.6) / .5));
      e.cruz.setAttribute("opacity", suave((t - 2.2) / .6));
      // de 3 s em diante: o cursor vai e volta devagar entre 0 e 30 km (ciclo de 10 s)
      var ligado = !fim && t >= 3, x;
      if (fim) x = 10; else { var c = ((t - 3) % 10) / 10; x = 30 * (c < .5 ? suave(c * 2) : 1 - suave((c - .5) * 2)); }
      [e.cursor, e.pa, e.pb].forEach(function (q) { q.setAttribute("opacity", ligado || fim ? 1 : 0); });
      e.cursor.setAttribute("x1", X(x)); e.cursor.setAttribute("x2", X(x));
      e.pa.setAttribute("cx", X(x)); e.pa.setAttribute("cy", Y(4 * x));
      e.pb.setAttribute("cx", X(x)); e.pb.setAttribute("cy", Y(40 + 2 * x));
      e.leitura.textContent = (ligado || fim) ? num(x, 0) + " km · A: R$ " + num(4 * x, 0) + " · B: R$ " + num(40 + 2 * x, 0) : "";
      e.leitura.setAttribute("fill", 4 * x <= 40 + 2 * x ? COR.forte : COR.neg);
      var s = fim ? 1 : suave((t - 3.5) / 1.5);
      e.sombra.setAttribute("x2", X(20 * s)); e.sombra.setAttribute("opacity", s > 0 ? .9 : 0);
      e.bola.setAttribute("opacity", s >= 1 ? 1 : 0);
    }
    registra("alg1-frete", monta, desenha, 5, true);
  })();

  /* =====================================================================
     9. alg1-sistema: x ≥ −2 e x < 3  →  [−2, 3[
     ===================================================================== */
  (function () {
    var X0 = 420, U = 80;
    function px(x) { return X0 + x * U; }
    function monta(box) {
      var svg = svgNovo(box, 1000, 470);
      var linhas = [[90, "x ≥ −2"], [230, "x < 3"], [390, "S = [−2, 3["]].map(function (q, i) {
        var y = q[0];
        el("line", { x1: px(-4.6), y1: y, x2: px(6.4), y2: y, stroke: COR.carvao, "stroke-width": 3.5 }, svg);
        el("path", { d: "M" + px(6.4) + " " + (y - 9) + " L" + (px(6.4) + 16) + " " + y + " L" + px(6.4) + " " + (y + 9) + " Z", fill: COR.carvao }, svg);
        [-2, 3].forEach(function (k) {
          el("line", { x1: px(k), y1: y - 10, x2: px(k), y2: y + 10, stroke: COR.carvao, "stroke-width": 2.5 }, svg);
          txt(svg, px(k), y + 42, num(k), { "font-size": 26, "font-weight": 800, fill: COR.titulo, "text-anchor": "middle" });
        });
        txt(svg, px(-4.6), y - 26, q[1], { "font-size": 30, "font-weight": 800, fill: i === 2 ? "#8A6A00" : COR.forte });
        return y;
      });
      var f1 = el("line", { x1: px(-2), y1: linhas[0], x2: px(-2), y2: linhas[0], stroke: COR.d, "stroke-width": 12, "stroke-linecap": "butt" }, svg);
      var b1 = el("circle", { cx: px(-2), cy: linhas[0], r: 13, fill: COR.d, stroke: COR.d, "stroke-width": 4, opacity: 0 }, svg);
      var f2 = el("line", { x1: px(3), y1: linhas[1], x2: px(3), y2: linhas[1], stroke: COR.lilas, "stroke-width": 12, "stroke-linecap": "butt" }, svg);
      var b2 = el("circle", { cx: px(3), cy: linhas[1], r: 13, fill: "#fff", stroke: COR.carvao, "stroke-width": 4, opacity: 0 }, svg);
      var faixa = el("rect", { x: px(-2), y: linhas[0] - 30, width: px(3) - px(-2), height: linhas[1] - linhas[0] + 60, rx: 18, fill: COR.amarelo, opacity: 0 }, svg);
      svg.insertBefore(faixa, svg.firstChild);
      var f3 = el("line", { x1: px(-2), y1: linhas[2], x2: px(3), y2: linhas[2], stroke: COR.amarelo, "stroke-width": 14, opacity: 0 }, svg);
      var desce = el("g", { opacity: 0 }, svg);
      el("line", { x1: px(-2), y1: 0, x2: px(3), y2: 0, stroke: COR.amarelo, "stroke-width": 14 }, desce);
      var c3a = el("circle", { cx: px(-2), cy: linhas[2], r: 13, fill: "#C9A400", stroke: "#C9A400", "stroke-width": 4, opacity: 0 }, svg);
      var c3b = el("circle", { cx: px(3), cy: linhas[2], r: 13, fill: "#fff", stroke: COR.carvao, "stroke-width": 4, opacity: 0 }, svg);
      var ints = [-2, -1, 0, 1, 2].map(function (k) {
        return el("circle", { cx: px(k), cy: linhas[2] - 34, r: 9, fill: COR.titulo, opacity: 0 }, svg);
      });
      var conta = txt(svg, px(6.4), linhas[2] - 26, "", { "font-size": 30, "font-weight": 800, fill: COR.titulo, "text-anchor": "end" });
      return { L: linhas, f1: f1, b1: b1, f2: f2, b2: b2, faixa: faixa, f3: f3, desce: desce, c3a: c3a, c3b: c3b, ints: ints, conta: conta };
    }
    function desenha(e, t) {
      var a = suave(t / 1.4);
      e.b1.setAttribute("opacity", a > 0 ? 1 : 0);
      e.f1.setAttribute("x2", (px(-2) + (px(6.2) - px(-2)) * a).toFixed(1));
      var b = suave((t - 1.6) / 1.4);
      e.b2.setAttribute("opacity", b > 0 ? 1 : 0);
      e.f2.setAttribute("x2", (px(3) + (px(-4.4) - px(3)) * b).toFixed(1));
      var c = suave((t - 3.3) / .8);
      e.faixa.setAttribute("opacity", (.3 * c).toFixed(2));
      var d = suave((t - 4.3) / 1.2);
      e.desce.setAttribute("opacity", d > 0 && d < 1 ? 1 : 0);
      e.desce.setAttribute("transform", "translate(0 " + (e.L[0] + (e.L[2] - e.L[0]) * d).toFixed(1) + ")");
      var fim = d >= 1;
      [e.f3, e.c3a, e.c3b].forEach(function (q) { q.setAttribute("opacity", fim ? 1 : 0); });
      e.ints.forEach(function (q, i) { q.setAttribute("opacity", suave((t - 5.7 - .3 * i) / .3)); });
      e.conta.textContent = t >= 7.2 ? "5 inteiros" : "";
    }
    registra("alg1-sistema", monta, desenha, 7.4, false);
  })();

  /* o script vem depois do palco: as figuras já existem e são montadas antes do motor */
  document.querySelectorAll("[data-anima^='alg1-']").forEach(function (b) { var a = A[b.dataset.anima]; if (a) a.inicia(b); });
})();
