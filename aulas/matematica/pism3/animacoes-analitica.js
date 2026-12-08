/* Animações de Geometria analítica · ponto e reta (Matemática, PISM III). Prefixo ga3-.
   Base (plano cartesiano, tempo, risco que se desenha) copiada de aulas/matematica/pism1/animacoes-afim.js.
   Regras do Quarks: só a tela aberta se move, lento e pequeno, nada na zona da câmera; com prefers-reduced-motion
   (ou ao voltar um clique) a figura já aparece pronta, no quadro que mostra o conteúdo. Gráficos se desenham uma vez e ficam.
   - ga3-coord: P(3, 4) e as perpendiculares aos eixos; abscissa e ordenada; depois Q(4, 3), outro ponto.
   - ga3-quadrantes: os quatro quadrantes com os sinais e um ponto em cada um.
   - ga3-notaveis: pontos dos eixos, bissetrizes b_i (x, x) e b_p (x, −x), R(−4, −4) e Q(−2, 2), o quadrado em b_i.
   - ga3-distancia: A(1, 2) e B(4, 6): os catetos Δx = 3 e Δy = 4 e a hipotenusa 5.
   - ga3-equidistante: P(x, 0) anda no eixo x; PA e PB só ficam iguais em x = 2 (√10).
   - ga3-medio: A(2, −3) e B(6, 5): as projeções nos eixos e o meio de cada uma dão M(4, 1).
   - ga3-simetrico: de P(2, −1) até T(3, 2) e o mesmo passo de novo até P'(4, 5).
   - ga3-paralelogramo: A(1, 1), B(5, 2), C(6, 5); as diagonais se cortam no meio; D(2, 4).
   - ga3-inclina: a reta gira em torno de P; o ângulo α e o sinal de m = tg α.
   - ga3-degrau: o degrau Δx, Δy escorrega e muda de tamanho sobre a reta: a razão é sempre 4/3.
   - ga3-caixa: volume da caixa d'água: (0; 200) e (30; 800), a reta e a leitura aos 12 min (440 L).
   - ga3-retas-notaveis: y = x, y = −x, y = 4 e x = 2.
   - ga3-reduzida: y = 3x + 6: corta o eixo y em 6; o triângulo com os eixos dá tg α = 6/2 = 3.
   - ga3-cortes: 3x + 2y − 6 = 0: os cortes (0, 3) e (2, 0), a reta e o ponto (4, −3) sobre ela.
   - ga3-posicoes: concorrentes, paralelas distintas e coincidentes, uma de cada vez.
   - ga3-perp: o degrau de r (avança 1, sobe 2) gira 90° em torno de A e vira o degrau de s (sobe 1, avança −2).
   - ga3-mediatriz: A(1, 1), B(5, 3), M(3, 2) e a mediatriz y = −2x + 8; um ponto dela fica sempre à mesma distância de A e B. */
(function () {
  "use strict";
  var A = window.QuarksAnimacoes = window.QuarksAnimacoes || {};
  var NS = "http://www.w3.org/2000/svg";
  var COR = { d: "var(--d)", forte: "var(--d-forte)", roxo: "#6551D1", titulo: "#3F2FA0", cinza: "#5E5A70", grade: "#ECE8FB",
    eixo: "#7F7A99", amarelo: "#FFD10C", erro: "#C2384F", certo: "#1F9D62", lilas: "#8C7BEA", carvao: "#292B2C", creme: "#FFF4C2" };
  var FONTE = "Figtree,'Segoe UI',sans-serif";
  var uid = 0;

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
  function fmt(n, casas) {
    casas = casas === undefined ? 1 : casas;
    var s = (Math.round(n * Math.pow(10, casas)) / Math.pow(10, casas)).toFixed(casas);
    if (casas > 0) s = s.replace(/\.?0+$/, "");
    if (s === "-0") s = "0";
    return s.replace("-", "−").replace(".", ",");
  }

  /* ---------- Plano cartesiano ---------- */
  function plano(svg, o) {
    var W = o.w, H = o.h, pl = o.pl === undefined ? 60 : o.pl, pr = o.pr === undefined ? 40 : o.pr,
      pt = o.pt === undefined ? 30 : o.pt, pb = o.pb === undefined ? 50 : o.pb;
    var ox = o.x || 0, oy = o.y || 0;
    var sx = (W - pl - pr) / (o.xmax - o.xmin), sy = (H - pt - pb) / (o.ymax - o.ymin);
    if (o.igual) { var s = Math.min(sx, sy); sx = sy = s; }
    function X(x) { return ox + pl + (x - o.xmin) * sx; }
    function Y(y) { return oy + pt + (o.ymax - y) * sy; }
    var g = el("g", {}, svg);
    var id = "ga3clip" + (++uid);
    var defs = el("defs", {}, g);
    var cp = el("clipPath", { id: id }, defs);
    el("rect", { x: X(o.xmin), y: Y(o.ymax), width: (o.xmax - o.xmin) * sx, height: (o.ymax - o.ymin) * sy }, cp);
    var dx = o.dx || 1, dy = o.dy || 1, lx = o.lx || dx, ly = o.ly || dy;
    var grade = el("g", { stroke: COR.grade, "stroke-width": 2 }, g);
    if (o.grade !== false) {
      for (var x = Math.ceil(o.xmin / dx) * dx; x <= o.xmax + 1e-9; x += dx) el("line", { x1: X(x), y1: Y(o.ymin), x2: X(x), y2: Y(o.ymax) }, grade);
      for (var y = Math.ceil(o.ymin / dy) * dy; y <= o.ymax + 1e-9; y += dy) el("line", { x1: X(o.xmin), y1: Y(y), x2: X(o.xmax), y2: Y(y) }, grade);
    }
    var fundo = el("g", {}, g);
    var ex = Y(Math.min(Math.max(0, o.ymin), o.ymax)), ey = X(Math.min(Math.max(0, o.xmin), o.xmax));
    var eixos = el("g", { stroke: COR.eixo, "stroke-width": 3.5, "stroke-linecap": "round", fill: "none" }, g);
    el("line", { x1: X(o.xmin) - 6, y1: ex, x2: X(o.xmax) + 22, y2: ex }, eixos);
    el("path", { d: "M" + (X(o.xmax) + 10) + " " + (ex - 9) + " L" + (X(o.xmax) + 24) + " " + ex + " L" + (X(o.xmax) + 10) + " " + (ex + 9) }, eixos);
    el("line", { x1: ey, y1: Y(o.ymin) + 6, x2: ey, y2: Y(o.ymax) - 22 }, eixos);
    el("path", { d: "M" + (ey - 9) + " " + (Y(o.ymax) - 10) + " L" + ey + " " + (Y(o.ymax) - 24) + " L" + (ey + 9) + " " + (Y(o.ymax) - 10) }, eixos);
    var fs = o.fs || 22;
    var nums = el("g", { "font-size": fs, "font-weight": 700, fill: COR.cinza, "font-family": FONTE }, g);
    if (o.numeros !== false) {
      for (x = Math.ceil(o.xmin / lx) * lx; x <= o.xmax + 1e-9; x += lx) {
        if (Math.abs(x) < 1e-9 || (o.pulaX || []).indexOf(x) >= 0) continue;
        el("line", { x1: X(x), y1: ex - 7, x2: X(x), y2: ex + 7, stroke: COR.eixo, "stroke-width": 3 }, nums);
        txt(nums, X(x), ex + fs + 12, fmt(x, 2), { "text-anchor": "middle" });
      }
      for (y = Math.ceil(o.ymin / ly) * ly; y <= o.ymax + 1e-9; y += ly) {
        if (Math.abs(y) < 1e-9 || (o.pulaY || []).indexOf(y) >= 0) continue;
        el("line", { x1: ey - 7, y1: Y(y), x2: ey + 7, y2: Y(y), stroke: COR.eixo, "stroke-width": 3 }, nums);
        txt(nums, ey - 14, Y(y) + fs * .35, fmt(y, 2), { "text-anchor": "end" });
      }
      if (o.xmin <= 0 && o.ymin <= 0 && o.zero !== false) txt(nums, ey - 12, ex + fs + 10, "0", { "text-anchor": "end" });
    }
    var rot = el("g", { "font-size": fs + 8, "font-weight": 700, fill: COR.titulo, "font-style": "italic", "font-family": FONTE }, g);
    txt(rot, X(o.xmax) + 24, ex - 16, o.rx || "x", { "text-anchor": "end" });
    txt(rot, ey + 16, Y(o.ymax) - 12, o.ry || "y", {});
    var dentro = el("g", { "clip-path": "url(#" + id + ")" }, g);
    var fora = el("g", {}, g);
    return { g: g, X: X, Y: Y, sx: sx, sy: sy, o: o, dentro: dentro, fora: fora, fundo: fundo };
  }
  function linha(P, x1, y1, x2, y2, at, pai) {
    return el("line", Object.assign({ x1: P.X(x1), y1: P.Y(y1), x2: P.X(x2), y2: P.Y(y2), stroke: COR.d, "stroke-width": 6, "stroke-linecap": "round" }, at || {}), pai || P.dentro);
  }
  function tracejada(P, x1, y1, x2, y2, cor, pai) {
    return linha(P, x1, y1, x2, y2, { stroke: cor || COR.cinza, "stroke-width": 3.5, "stroke-dasharray": "10 8" }, pai);
  }
  /* reta y = m x + n (ou vertical x = k) atravessando o plano */
  function reta(P, m, n, at, k) { /* recortada no retângulo do plano (nada desenhado fora dele) */
    var o = P.o;
    if (k !== undefined) return linha(P, k, o.ymin, k, o.ymax, at);
    var x1 = o.xmin, x2 = o.xmax;
    if (Math.abs(m) > 1e-12) {
      var xa = (o.ymin - n) / m, xb = (o.ymax - n) / m;
      x1 = Math.max(x1, Math.min(xa, xb)); x2 = Math.min(x2, Math.max(xa, xb));
    }
    return linha(P, x1, m * x1 + n, x2, m * x2 + n, at);
  }
  function ponto(P, x, y, cor, r, pai) {
    return el("circle", { cx: P.X(x), cy: P.Y(y), r: r || 11, fill: cor || COR.titulo, stroke: "#fff", "stroke-width": 4 }, pai || P.fora);
  }
  function rotulo(pai, x, y, s, at) {
    return txt(pai, x, y, s, Object.assign({ "font-size": 26, "font-weight": 800, fill: COR.titulo, "paint-order": "stroke", stroke: "#fff", "stroke-width": 8, "stroke-linejoin": "round" }, at || {}));
  }
  /* ponto com nome, num grupo (para aparecer junto) */
  function marca(P, x, y, nome, dx, dy, cor, anc) {
    var g = el("g", {}, P.fora);
    ponto(P, x, y, cor, 11, g);
    if (nome) rotulo(g, P.X(x) + (dx === undefined ? 16 : dx), P.Y(y) + (dy === undefined ? -16 : dy), nome, { "text-anchor": anc || "start", fill: cor || COR.titulo });
    return g;
  }

  /* ---------- Tempo ---------- */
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
  function cadeia(e, passos) {
    var i = 0;
    (function prox() {
      if (i >= passos.length || e.box._estado !== e) return;
      var s = passos[i++];
      tween(e, s[0], s[1] || function () {}, prox);
    })();
  }
  /* laço contínuo (ida e volta); com e.direto mostra o quadro tFixo */
  function laco(e, f, tFixo) {
    if (e.direto) { f(tFixo || 0); return; }
    var t0 = null;
    function q(agora) {
      if (e.box._estado !== e || !ativo(e.box)) return;
      if (t0 === null) t0 = agora;
      f((agora - t0) / 1000);
      requestAnimationFrame(q);
    }
    requestAnimationFrame(q);
  }
  function riscoPronto(node) {
    var L = node.getTotalLength ? node.getTotalLength() : 2000;
    if (!L) L = 2000;
    node.style.strokeDasharray = L + " " + L;
    node.style.strokeDashoffset = L;
    return function (p) { node.style.strokeDashoffset = L * (1 - p); if (p >= 1) { node.style.strokeDasharray = ""; } };
  }
  function some(node) { node.setAttribute("opacity", 0); return function (p) { node.setAttribute("opacity", p); }; }
  /* passos prontos: aparecer e desenhar */
  function ap(node, d) { var f = some(node); return [d || 450, function (k) { f(k); }]; }
  function risco(node, d) { var f = riscoPronto(node); return [d || 1100, function (k) { f(ease(k)); }]; }
  function pausa(d) { return [d, null]; }

  function novoSvg(box) {
    box.innerHTML = "";
    var W = box.offsetWidth || 800, H = box.offsetHeight || 560;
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
  /* cena simples: monta devolve {itens: [[tipo, node, dur], ...]}; tipo "a" aparece, "r" se desenha, "p" pausa */
  function cena(nome, monta) {
    registra(nome, function (box) {
      var e = monta(novoSvg(box));
      e.inicial = function () { e.itens.forEach(function (it) { if (it[0] === "a") it[1].setAttribute("opacity", 0); if (it[0] === "r") it[1].setAttribute("opacity", 0); }); };
      return e;
    }, function (e) {
      var passos = [];
      e.itens.forEach(function (it) {
        if (it[0] === "p") { passos.push(pausa(it[1])); return; }
        if (it[0] === "a") passos.push(ap(it[1], it[2]));
        else { (function (nd, d) { var f = null; passos.push([d || 1100, function (k) { if (!f) { nd.setAttribute("opacity", 1); f = riscoPronto(nd); } f(ease(k)); }]); })(it[1], it[2]); }
        passos.push(pausa(it[3] || 180));
      });
      if (e.depois) passos.push([10, function (k) { if (k >= 1) e.depois(); }]);
      cadeia(e, passos);
    });
  }

  /* ===================== ponto-e-distancia-1 ===================== */
  cena("ga3-coord", function (b) {
    var P = plano(b.svg, { w: b.W, h: b.H, xmin: -1, xmax: 5.5, ymin: -1, ymax: 5.5, igual: true, pl: 50, pr: 40, pt: 30, pb: 50 });
    var v1 = tracejada(P, 3, 4, 3, 0, COR.d), v2 = tracejada(P, 3, 4, 0, 4, COR.d);
    var pP = marca(P, 3, 4, "P(3, 4)", 16, -18);
    var a1 = rotulo(P.fora, P.X(3) + 12, P.Y(0) - 18, "abscissa 3", { fill: COR.forte, "font-size": 24 });
    var a2 = rotulo(P.fora, P.X(0) + 14, P.Y(4) - 16, "ordenada 4", { fill: COR.forte, "font-size": 24 });
    var pQ = marca(P, 4, 3, "Q(4, 3)", 16, 34, COR.erro);
    return { itens: [["a", pP, 450], ["r", v1, 900], ["a", a1, 350], ["r", v2, 900], ["a", a2, 350], ["p", 900], ["a", pQ, 500]] };
  });

  cena("ga3-quadrantes", function (b) {
    var P = plano(b.svg, { w: b.W, h: b.H, xmin: -5, xmax: 5, ymin: -4, ymax: 4, igual: true, pl: 40, pr: 40, pt: 30, pb: 46, lx: 2, ly: 2 });
    var nomes = [["1º (+, +)", 2.6, 3.2], ["2º (−, +)", -2.6, 3.2], ["3º (−, −)", -2.6, -3.3], ["4º (+, −)", 2.6, -3.3]];
    var it = [];
    var pts = [[3, 2], [-3, 2], [-2, -2], [3, -2]];
    nomes.forEach(function (n, i) {
      var g = el("g", {}, P.fora);
      rotulo(g, P.X(n[1]), P.Y(n[2]), n[0], { "text-anchor": "middle", "font-size": 26, fill: COR.titulo });
      ponto(P, pts[i][0], pts[i][1], COR.d, 10, g);
      rotulo(g, P.X(pts[i][0]) + (pts[i][0] > 0 ? 14 : -14), P.Y(pts[i][1]) + 30, "(" + fmt(pts[i][0]) + ", " + fmt(pts[i][1]) + ")", { "text-anchor": pts[i][0] > 0 ? "start" : "end", "font-size": 22, fill: COR.forte });
      it.push(["a", g, 500, 350]);
    });
    return { itens: it };
  });

  cena("ga3-notaveis", function (b) {
    var P = plano(b.svg, { w: b.W, h: b.H, xmin: -5, xmax: 5, ymin: -5, ymax: 5, igual: true, pl: 40, pr: 50, pt: 30, pb: 46, lx: 2, ly: 2 });
    var bi = linha(P, -5.5, -5.5, 5.5, 5.5, { stroke: COR.d, "stroke-width": 5 });
    var bp = linha(P, -5.5, 5.5, 5.5, -5.5, { stroke: COR.lilas, "stroke-width": 5 });
    var tbi = rotulo(P.fora, P.X(4.6), P.Y(3.6), "b\u1D62", { "font-size": 30, "font-style": "italic", fill: COR.forte });
    var tbp = rotulo(P.fora, P.X(4.6), P.Y(-3.6), "b\u209A", { "font-size": 30, "font-style": "italic", fill: COR.lilas });
    var e1 = marca(P, 4, 0, "(4, 0)", -8, -18, COR.titulo, "end");
    var e2 = marca(P, 0, -3, "(0, −3)", 16, 8, COR.titulo);
    var R = marca(P, -4, -4, "R(−4, −4)", 16, 8, COR.forte);
    var Q = marca(P, -2, 2, "Q(−2, 2)", -16, -14, COR.lilas, "end");
    var q = el("rect", { x: P.X(0), y: P.Y(3), width: P.X(3) - P.X(0), height: P.Y(0) - P.Y(3), fill: COR.amarelo, "fill-opacity": .28, stroke: COR.amarelo, "stroke-width": 3 }, P.fundo);
    var pq = marca(P, 3, 3, "(3, 3)", -16, -16, COR.forte, "end");
    return { itens: [["a", e1], ["a", e2, 450, 500], ["r", bi, 1000], ["a", tbi, 300], ["a", R, 400, 400], ["r", bp, 1000], ["a", tbp, 300], ["a", Q, 400, 600], ["a", q, 600], ["a", pq, 400]] };
  });

  cena("ga3-distancia", function (b) {
    var P = plano(b.svg, { w: b.W, h: b.H, xmin: -0.5, xmax: 5.5, ymin: -0.5, ymax: 7, igual: true, pl: 50, pr: 30, pt: 30, pb: 46 });
    var cx = linha(P, 1, 2, 4, 2, { stroke: COR.amarelo, "stroke-width": 7 });
    var cy = linha(P, 4, 2, 4, 6, { stroke: COR.amarelo, "stroke-width": 7 });
    var hip = linha(P, 1, 2, 4, 6, { stroke: COR.d, "stroke-width": 7 });
    var ang = el("path", { d: "M" + (P.X(4) - 26) + " " + P.Y(2) + " L" + (P.X(4) - 26) + " " + (P.Y(2) - 26) + " L" + P.X(4) + " " + (P.Y(2) - 26), fill: "none", stroke: COR.carvao, "stroke-width": 3 }, P.fora);
    var tA = marca(P, 1, 2, "A(1, 2)", -16, 8, COR.titulo, "end");
    var tB = marca(P, 4, 6, "B(4, 6)", -16, -14, COR.titulo, "end");
    var lx = rotulo(P.fora, P.X(2.5), P.Y(2) + 34, "Δx = 3", { "text-anchor": "middle", fill: COR.carvao });
    var ly = rotulo(P.fora, P.X(4) + 16, P.Y(4) + 8, "Δy = 4", { fill: COR.carvao });
    var lh = rotulo(P.fora, P.X(2.2), P.Y(4.4), "5", { "text-anchor": "end", "font-size": 34, fill: COR.forte });
    return { itens: [["a", tA], ["a", tB, 450, 400], ["r", cx, 800], ["a", lx, 300], ["r", cy, 800], ["a", ly, 300], ["a", ang, 300, 400], ["r", hip, 1000], ["a", lh, 400]] };
  });

  registra("ga3-equidistante", function (box) {
    var b = novoSvg(box);
    var P = plano(b.svg, { w: b.W, h: b.H - 70, y: 70, xmin: -1, xmax: 6, ymin: -0.8, ymax: 4, igual: true, pl: 50, pr: 30, pt: 24, pb: 46 });
    marca(P, 1, 3, "A(1, 3)", -14, -16, COR.titulo, "end");
    marca(P, 5, 1, "B(5, 1)", 14, -16, COR.titulo);
    var sa = linha(P, 0, 0, 1, 3, { stroke: COR.d, "stroke-width": 5 }, P.fora);
    var sb = linha(P, 0, 0, 5, 1, { stroke: COR.lilas, "stroke-width": 5 }, P.fora);
    var pp = ponto(P, 0, 0, COR.amarelo, 13);
    var tp = rotulo(P.fora, 0, 0, "", { "text-anchor": "middle", "font-size": 24, fill: COR.carvao });
    var info = rotulo(b.svg, 20, 34, "", { "font-size": 28, fill: COR.titulo });
    function quadro(x) {
      var X = P.X(x), Y0 = P.Y(0);
      [sa, sb].forEach(function (s) { s.setAttribute("x1", X); s.setAttribute("y1", Y0); });
      pp.setAttribute("cx", X); pp.setAttribute("cy", Y0);
      tp.setAttribute("x", X); tp.setAttribute("y", Y0 + 40);
      tp.textContent = "P(" + fmt(x) + (Math.abs(x - Math.round(x)) > 1e-9 ? "; " : ", ") + "0)";
      var da = Math.hypot(x - 1, 3), db = Math.hypot(x - 5, 1);
      var igual = Math.abs(da - db) < 0.06;
      info.textContent = igual ? "PA = PB = \u221A10 \u2248 3,2" : "PA \u2248 " + fmt(da) + "  \u00B7  PB \u2248 " + fmt(db);
      info.setAttribute("fill", igual ? COR.certo : COR.titulo);
      pp.setAttribute("fill", igual ? COR.certo : COR.amarelo);
    }
    return { quadro: quadro, inicial: function () { quadro(2); } };
  }, function (e) {
    laco(e, function (t) {
      var c = 9, u = t % c, x;                 /* vai de 2 até 4,5 e volta, para em 2; vai até −0,5 e volta, para em 2 */
      if (u < 3) x = 2 + 2.5 * Math.sin(Math.PI * u / 3);
      else if (u < 4.5) x = 2;
      else if (u < 7.5) x = 2 - 2.5 * Math.sin(Math.PI * (u - 4.5) / 3);
      else x = 2;
      e.quadro(Math.round(x * 10) / 10);
    }, 0);
  });

  /* ===================== ponto-e-distancia-2 ===================== */
  cena("ga3-medio", function (b) {
    var P = plano(b.svg, { w: b.W, h: b.H, xmin: -1, xmax: 7.5, ymin: -4, ymax: 6, igual: true, pl: 46, pr: 30, pt: 26, pb: 44, ly: 2 });
    var seg = linha(P, 2, -3, 6, 5, { stroke: COR.d, "stroke-width": 6 });
    var pA = marca(P, 2, -3, "A(2, −3)", 16, 10);
    var pB = marca(P, 6, 5, "B(6, 5)", -16, -10, COR.titulo, "end");
    var px = linha(P, 2, 0, 6, 0, { stroke: COR.amarelo, "stroke-width": 9 }, P.fora);
    var py = linha(P, 0, -3, 0, 5, { stroke: COR.amarelo, "stroke-width": 9 }, P.fora);
    var mx = el("g", {}, P.fora); ponto(P, 4, 0, COR.erro, 9, mx); rotulo(mx, P.X(4), P.Y(0) - 16, "4", { "text-anchor": "middle", fill: COR.erro });
    var my = el("g", {}, P.fora); ponto(P, 0, 1, COR.erro, 9, my); rotulo(my, P.X(0) - 16, P.Y(1) - 12, "1", { "text-anchor": "end", fill: COR.erro });
    var g1 = tracejada(P, 4, 0, 4, 1, COR.erro), g2 = tracejada(P, 0, 1, 4, 1, COR.erro);
    var pM = marca(P, 4, 1, "M(4, 1)", 16, 26, COR.erro);
    return { itens: [["a", pA], ["a", pB, 400], ["r", seg, 900, 400], ["r", px, 700], ["a", mx, 400, 400], ["r", py, 700], ["a", my, 400, 400], ["r", g1, 500], ["r", g2, 500], ["a", pM, 500]] };
  });

  cena("ga3-simetrico", function (b) {
    var P = plano(b.svg, { w: b.W, h: b.H, xmin: -0.5, xmax: 5.5, ymin: -2, ymax: 6, igual: true, pl: 46, pr: 30, pt: 26, pb: 44 });
    var s1 = linha(P, 2, -1, 3, 2, { stroke: COR.d, "stroke-width": 6 });
    var s2 = linha(P, 3, 2, 4, 5, { stroke: COR.d, "stroke-width": 6, "stroke-dasharray": "14 9" });
    var pP = marca(P, 2, -1, "P(2, −1)", 16, 10);
    var pT = marca(P, 3, 2, "T(3, 2)", 16, 10, COR.erro);
    var pQ = marca(P, 4, 5, "P'(4, 5)", -16, -10, COR.forte, "end");
    var d1 = rotulo(P.fora, P.X(2.45), P.Y(0.5), "+1, +3", { "text-anchor": "end", "font-size": 22, fill: COR.cinza });
    var d2 = rotulo(P.fora, P.X(3.45), P.Y(3.5), "+1, +3", { "text-anchor": "end", "font-size": 22, fill: COR.cinza });
    return { itens: [["a", pP], ["a", pT, 400, 400], ["r", s1, 800], ["a", d1, 300, 500], ["r", s2, 800], ["a", d2, 300], ["a", pQ, 500]] };
  });

  cena("ga3-paralelogramo", function (b) {
    var P = plano(b.svg, { w: b.W, h: b.H, xmin: -0.5, xmax: 7, ymin: -0.5, ymax: 6, igual: true, pl: 46, pr: 30, pt: 26, pb: 44 });
    var ab = linha(P, 1, 1, 5, 2, { stroke: COR.d, "stroke-width": 6 });
    var bc = linha(P, 5, 2, 6, 5, { stroke: COR.d, "stroke-width": 6 });
    var ac = linha(P, 1, 1, 6, 5, { stroke: COR.lilas, "stroke-width": 4, "stroke-dasharray": "12 8" });
    var bd = linha(P, 5, 2, 2, 4, { stroke: COR.lilas, "stroke-width": 4, "stroke-dasharray": "12 8" });
    var cd = linha(P, 6, 5, 2, 4, { stroke: COR.d, "stroke-width": 6 });
    var da = linha(P, 2, 4, 1, 1, { stroke: COR.d, "stroke-width": 6 });
    var pA = marca(P, 1, 1, "A(1, 1)", 14, 32), pB = marca(P, 5, 2, "B(5, 2)", 16, 24), pC = marca(P, 6, 5, "C(6, 5)", -16, -16, COR.titulo, "end");
    var pM = marca(P, 3.5, 3, "M(3,5; 3)", 18, 30, COR.erro);
    var pD = marca(P, 2, 4, "D(2, 4)", -16, -14, COR.forte, "end");
    return { itens: [["a", pA], ["a", pB], ["a", pC, 400, 300], ["r", ab, 700], ["r", bc, 700, 400], ["r", ac, 900], ["a", pM, 400, 500], ["r", bd, 1000], ["a", pD, 500, 300], ["r", cd, 600], ["r", da, 600]] };
  });

  /* ===================== reta-1 ===================== */
  registra("ga3-inclina", function (box) {
    var b = novoSvg(box);
    var P = plano(b.svg, { w: b.W, h: b.H - 70, y: 70, xmin: -1, xmax: 6, ymin: -1, ymax: 5, igual: true, pl: 46, pr: 30, pt: 20, pb: 44, pulaX: [2] });
    var x0 = 2, y0 = 0;
    var r = linha(P, 0, 0, 1, 1, { stroke: COR.d, "stroke-width": 7 });
    var arco = el("path", { fill: COR.amarelo, "fill-opacity": .35, stroke: COR.amarelo, "stroke-width": 4 }, P.fora);
    ponto(P, x0, y0, COR.titulo, 11);
    rotulo(P.fora, P.X(x0) - 18, P.Y(y0) + 36, "P", { "text-anchor": "end" });
    var ta = rotulo(P.fora, 0, 0, "α", { "font-size": 30, fill: COR.carvao, "font-style": "italic" });
    var info = rotulo(b.svg, 20, 36, "", { "font-size": 28 });
    function quadro(a) {
      var rad = a * Math.PI / 180, c = Math.cos(rad), s = Math.sin(rad), o = P.o;
      /* recorte da reta x0 + t·c, y0 + t·s no retângulo do plano */
      var t1 = -1e9, t2 = 1e9;
      [[c, o.xmin - x0, o.xmax - x0], [s, o.ymin - y0, o.ymax - y0]].forEach(function (q) {
        if (Math.abs(q[0]) < 1e-9) return;
        var ta = q[1] / q[0], tb = q[2] / q[0];
        t1 = Math.max(t1, Math.min(ta, tb)); t2 = Math.min(t2, Math.max(ta, tb));
      });
      r.setAttribute("x1", P.X(x0 + t1 * c)); r.setAttribute("y1", P.Y(y0 + t1 * s));
      r.setAttribute("x2", P.X(x0 + t2 * c)); r.setAttribute("y2", P.Y(y0 + t2 * s));
      var R = 70, X0 = P.X(x0), Y0 = P.Y(y0);
      arco.setAttribute("d", "M" + X0 + " " + Y0 + " L" + (X0 + R) + " " + Y0 + " A" + R + " " + R + " 0 0 0 " + (X0 + R * c) + " " + (Y0 - R * s) + " Z");
      ta.setAttribute("x", X0 + (R + 22) * Math.cos(rad / 2) - 8); ta.setAttribute("y", Y0 - (R + 22) * Math.sin(rad / 2) + 10);
      var t = Math.tan(rad), msg;
      if (Math.abs(a - 90) < 1.5) { msg = "α = 90°: reta vertical, sem m"; info.setAttribute("fill", COR.erro); }
      else { msg = "α = " + Math.round(a) + "° \u00B7 m = tg α \u2248 " + fmt(t, 2) + (t > 0 ? " \u00B7 sobe" : " \u00B7 desce"); info.setAttribute("fill", t > 0 ? COR.forte : COR.titulo); }
      info.textContent = msg;
    }
    return { quadro: quadro, inicial: function () { quadro(45); } };
  }, function (e) {
    laco(e, function (t) {
      var c = 8, u = (t % c) / c;
      e.quadro(90 - 60 * Math.cos(u * 2 * Math.PI)); /* 30° → 150° → 30° */
    }, 0);
  });

  registra("ga3-degrau", function (box) {
    var b = novoSvg(box);
    var P = plano(b.svg, { w: b.W, h: b.H - 60, y: 60, xmin: -0.5, xmax: 7, ymin: -0.5, ymax: 8, igual: true, pl: 46, pr: 30, pt: 20, pb: 44 });
    var m = 4 / 3, n = 2 - 4 / 3; /* reta por (1, 2) e (4, 6) */
    reta(P, m, n, { stroke: COR.d, "stroke-width": 6 });
    var h = linha(P, 0, 0, 1, 0, { stroke: COR.amarelo, "stroke-width": 7 }, P.fora);
    var v = linha(P, 0, 0, 0, 1, { stroke: COR.amarelo, "stroke-width": 7 }, P.fora);
    var th = rotulo(P.fora, 0, 0, "", { "text-anchor": "middle", "font-size": 24, fill: COR.carvao });
    var tv = rotulo(P.fora, 0, 0, "", { "font-size": 24, fill: COR.carvao });
    var info = rotulo(b.svg, 20, 34, "Δy ÷ Δx = 4/3 em qualquer degrau", { "font-size": 28, fill: COR.forte });
    function quadro(x1, dx) {
      var y1 = m * x1 + n, x2 = x1 + dx, y2 = m * x2 + n;
      h.setAttribute("x1", P.X(x1)); h.setAttribute("y1", P.Y(y1)); h.setAttribute("x2", P.X(x2)); h.setAttribute("y2", P.Y(y1));
      v.setAttribute("x1", P.X(x2)); v.setAttribute("y1", P.Y(y1)); v.setAttribute("x2", P.X(x2)); v.setAttribute("y2", P.Y(y2));
      th.setAttribute("x", P.X((x1 + x2) / 2)); th.setAttribute("y", P.Y(y1) + 32); th.textContent = "Δx = " + fmt(dx);
      tv.setAttribute("x", P.X(x2) + 12); tv.setAttribute("y", P.Y((y1 + y2) / 2) + 8); tv.textContent = "Δy = " + fmt(m * dx);
    }
    return { quadro: quadro, inicial: function () { quadro(1, 3); } };
  }, function (e) {
    laco(e, function (t) {
      var c = 7, u = (t % c) / c, s = 0.5 - 0.5 * Math.cos(u * 2 * Math.PI);
      var dx = Math.round((3 - 1.5 * s) / 0.3) * 0.3;  /* Δx múltiplo de 0,3: Δy = 4/3 · Δx sai exato com uma casa */
      e.quadro(1 + (3 - dx), dx); /* o degrau de 3 por 4 vira 1,5 por 2 e volta */
    }, 0);
  });

  cena("ga3-caixa", function (b) {
    var P = plano(b.svg, { w: b.W, h: b.H, xmin: 0, xmax: 33, ymin: 0, ymax: 900, dx: 3, lx: 6, dy: 100, ly: 200, pl: 80, pr: 40, pt: 30, pb: 52, rx: "t (min)", ry: "V (L)", fs: 22 });
    var p0 = marca(P, 0, 200, "(0; 200)", 14, -14);
    var p1 = marca(P, 30, 800, "(30; 800)", -14, -16, COR.titulo, "end");
    var r = linha(P, 0, 200, 30, 800, { stroke: COR.d, "stroke-width": 7 });
    var dh = linha(P, 0, 200, 30, 200, { stroke: COR.amarelo, "stroke-width": 5, "stroke-dasharray": "10 7" });
    var dv = linha(P, 30, 200, 30, 800, { stroke: COR.amarelo, "stroke-width": 5, "stroke-dasharray": "10 7" });
    var t1 = rotulo(P.fora, P.X(15), P.Y(200) + 32, "Δt = 30", { "text-anchor": "middle", "font-size": 24, fill: COR.carvao });
    var t2 = rotulo(P.fora, P.X(30) - 12, P.Y(500), "ΔV = 600", { "text-anchor": "end", "font-size": 24, fill: COR.carvao });
    var g12 = tracejada(P, 12, 0, 12, 440, COR.erro), h12 = tracejada(P, 12, 440, 0, 440, COR.erro);
    var p12 = marca(P, 12, 440, "(12; 440)", 14, 34, COR.erro);
    return { itens: [["a", p0], ["a", p1, 400, 300], ["r", r, 1100, 400], ["r", dh, 600], ["a", t1, 300], ["r", dv, 600], ["a", t2, 300, 700], ["r", g12, 600], ["a", p12, 400], ["r", h12, 600]] };
  });

  cena("ga3-retas-notaveis", function (b) {
    var P = plano(b.svg, { w: b.W, h: b.H, xmin: -5, xmax: 5, ymin: -5, ymax: 5, igual: true, pl: 40, pr: 50, pt: 30, pb: 46, lx: 2, ly: 2 });
    var r1 = reta(P, 1, 0, { stroke: COR.d, "stroke-width": 5 }), r2 = reta(P, -1, 0, { stroke: COR.lilas, "stroke-width": 5 });
    var r3 = reta(P, 0, 4, { stroke: COR.erro, "stroke-width": 5 }), r4 = reta(P, 0, 0, { stroke: COR.certo, "stroke-width": 5 }, 2);
    var t1 = rotulo(P.fora, P.X(4.4), P.Y(3.3), "y = x", { "text-anchor": "end", "font-size": 24, fill: COR.forte });
    var t2 = rotulo(P.fora, P.X(-4.4), P.Y(3.3), "y = −x", { "font-size": 24, fill: COR.lilas });
    var t3 = rotulo(P.fora, P.X(-4.6), P.Y(4) - 12, "y = 4", { "font-size": 24, fill: COR.erro });
    var t4 = rotulo(P.fora, P.X(2) + 12, P.Y(-4), "x = 2", { "font-size": 24, fill: COR.certo });
    return { itens: [["r", r1, 900], ["a", t1, 300, 300], ["r", r2, 900], ["a", t2, 300, 300], ["r", r3, 900], ["a", t3, 300, 300], ["r", r4, 900], ["a", t4, 300]] };
  });

  /* ===================== reta-2 ===================== */
  cena("ga3-reduzida", function (b) {
    var P = plano(b.svg, { w: b.W, h: b.H - 60, y: 60, xmin: -3.5, xmax: 2.5, ymin: -1, ymax: 9, igual: true, pl: 46, pr: 30, pt: 26, pb: 44, ly: 2, pulaX: [-2, -1] });
    var r = reta(P, 3, 6, { stroke: COR.d, "stroke-width": 7 });
    var tri = el("path", { d: "M" + P.X(-2) + " " + P.Y(0) + " L" + P.X(0) + " " + P.Y(0) + " L" + P.X(0) + " " + P.Y(6) + " Z", fill: COR.amarelo, "fill-opacity": .3, stroke: COR.amarelo, "stroke-width": 4 }, P.fundo);
    var c1 = marca(P, 0, 6, "(0, 6): n = 6", 16, 6, COR.erro);
    var c2 = marca(P, -2, 0, "(−2, 0)", -14, -14, COR.titulo, "end");
    var l1 = rotulo(P.fora, P.X(-0.75), P.Y(0) - 12, "2", { "text-anchor": "middle", fill: COR.carvao });
    var l2 = rotulo(P.fora, P.X(0) + 14, P.Y(3), "6", { fill: COR.carvao });
    var tg = rotulo(b.svg, 20, 34, "tg α = 6/2 = 3 = m", { "font-size": 28, fill: COR.forte });
    return { itens: [["r", r, 1100, 400], ["a", c1, 450, 500], ["a", c2, 450, 400], ["a", tri, 600], ["a", l1, 300], ["a", l2, 300, 300], ["a", tg, 500]] };
  });

  cena("ga3-cortes", function (b) {
    var P = plano(b.svg, { w: b.W, h: b.H, xmin: -1.5, xmax: 5, ymin: -4, ymax: 4.5, igual: true, pl: 46, pr: 30, pt: 26, pb: 44 });
    var c1 = marca(P, 0, 3, "(0, 3)", 16, -12, COR.erro);
    var c2 = marca(P, 2, 0, "(2, 0)", 14, -16, COR.erro);
    var r = reta(P, -1.5, 3, { stroke: COR.d, "stroke-width": 7 });
    var pq = marca(P, 4, -3, "(4, −3)", 16, 8, COR.certo);
    return { itens: [["a", c1, 450, 300], ["a", c2, 450, 400], ["r", r, 1100, 500], ["a", pq, 500]] };
  });

  cena("ga3-posicoes", function (b) {
    var w = (b.W - 40) / 3, it = [];
    var casos = [
      { t: "concorrentes", r: [[2, -1], [-1, 5]], p: [2, 3], cor: COR.d },
      { t: "paralelas distintas", r: [[2, 3], [2, 0.5]], cor: COR.lilas },
      { t: "coincidentes", r: [[2, 3], [2, 3]], cor: COR.certo }
    ];
    casos.forEach(function (c, i) {
      var P = plano(b.svg, { w: w, h: b.H - 50, x: i * (w + 20), y: 50, xmin: -2.5, xmax: 3.5, ymin: -2, ymax: 6, igual: true, pl: 20, pr: 26, pt: 16, pb: 26, numeros: false, fs: 18 });
      var titulo = rotulo(b.svg, i * (w + 20) + w / 2, 30, c.t, { "text-anchor": "middle", "font-size": 26, fill: c.cor });
      var a = reta(P, c.r[0][0], c.r[0][1], { stroke: COR.d, "stroke-width": 6 });
      var bb = reta(P, c.r[1][0], c.r[1][1], i === 2 ? { stroke: COR.amarelo, "stroke-width": 5, "stroke-dasharray": "14 10" } : { stroke: COR.erro, "stroke-width": 6 });
      it.push(["a", titulo, 300], ["r", a, 800], ["r", bb, 800, 200]);
      if (c.p) { var g = el("g", {}, P.fora); ponto(P, c.p[0], c.p[1], COR.carvao, 10, g); rotulo(g, P.X(c.p[0]) + 14, P.Y(c.p[1]) + 6, "(2, 3)", { "font-size": 22, fill: COR.carvao }); it.push(["a", g, 400]); }
      it.push(["p", 500]);
    });
    return { itens: it };
  });

  registra("ga3-perp", function (box) {
    var b = novoSvg(box);
    var P = plano(b.svg, { w: b.W, h: b.H - 60, y: 60, xmin: -2.5, xmax: 3.5, ymin: -1.5, ymax: 4.5, igual: true, pl: 46, pr: 30, pt: 26, pb: 44 });
    var Ax = 1, Ay = 1;
    reta(P, 2, -1, { stroke: COR.d, "stroke-width": 6 });
    rotulo(P.fora, P.X(2.6), P.Y(4.1), "r", { "font-size": 30, "font-style": "italic", fill: COR.forte });
    var s = reta(P, -0.5, 1.5, { stroke: COR.erro, "stroke-width": 6 });
    var ts = rotulo(P.fora, P.X(-2.2), P.Y(2.9), "s", { "font-size": 30, "font-style": "italic", fill: COR.erro });
    var deg = el("path", { fill: COR.amarelo, "fill-opacity": .3, stroke: COR.amarelo, "stroke-width": 5 }, P.fora);
    var reto = el("path", { fill: "none", stroke: COR.carvao, "stroke-width": 3 }, P.fora);
    ponto(P, Ax, Ay, COR.titulo, 11);
    rotulo(P.fora, P.X(Ax) + 16, P.Y(Ay) + 32, "A", {});
    var info = rotulo(b.svg, 20, 34, "", { "font-size": 26, fill: COR.titulo });
    function quadro(g) { /* g: ângulo do giro, 0 → 90 */
      var rad = g * Math.PI / 180, c = Math.cos(rad), si = Math.sin(rad);
      function rot(dx, dy) { return [P.X(Ax + dx * c - dy * si), P.Y(Ay + dx * si + dy * c)]; }
      var p1 = rot(0, 0), p2 = rot(1, 0), p3 = rot(1, 2);
      deg.setAttribute("d", "M" + p1 + " L" + p2 + " L" + p3 + " Z");
      var feito = g >= 89.5;
      s.setAttribute("opacity", feito ? 1 : 0); ts.setAttribute("opacity", feito ? 1 : 0);
      var u = 0.32, q1 = [P.X(Ax + u / Math.sqrt(5)), P.Y(Ay + 2 * u / Math.sqrt(5))], q3 = [P.X(Ax - 2 * u / Math.sqrt(5)), P.Y(Ay + u / Math.sqrt(5))];
      var q2 = [q1[0] + q3[0] - P.X(Ax), q1[1] + q3[1] - P.Y(Ay)];
      reto.setAttribute("d", feito ? "M" + q1 + " L" + q2 + " L" + q3 : "");
      info.textContent = g < 1 ? "r: avança 1, sobe 2   (m = 2)" : (feito ? "s: sobe 1, avança −2   (m = −1/2)" : "girando 90° em torno de A…");
      info.setAttribute("fill", feito ? COR.erro : COR.titulo);
    }
    return { quadro: quadro, inicial: function () { quadro(90); } };
  }, function (e) {
    var passos = [[10, function () { e.quadro(0); }], pausa(1300), [2200, function (k) { e.quadro(90 * ease(k)); }]];
    cadeia(e, passos);
  });

  registra("ga3-mediatriz", function (box) {
    var b = novoSvg(box);
    var P = plano(b.svg, { w: b.W, h: b.H - 60, y: 60, xmin: -0.5, xmax: 6.5, ymin: -0.5, ymax: 8.5, igual: true, pl: 46, pr: 30, pt: 20, pb: 44 });
    linha(P, 1, 1, 5, 3, { stroke: COR.d, "stroke-width": 6 });
    reta(P, -2, 8, { stroke: COR.erro, "stroke-width": 5 });
    marca(P, 1, 1, "A(1, 1)", 14, 34);
    marca(P, 5, 3, "B(5, 3)", 14, 32);
    marca(P, 3, 2, "M(3, 2)", 16, 8, COR.erro);
    var qa = linha(P, 0, 0, 1, 1, { stroke: COR.amarelo, "stroke-width": 4, "stroke-dasharray": "10 7" }, P.fora);
    var qb = linha(P, 0, 0, 5, 3, { stroke: COR.amarelo, "stroke-width": 4, "stroke-dasharray": "10 7" }, P.fora);
    var q = ponto(P, 0, 8, COR.carvao, 10);
    var info = rotulo(b.svg, 20, 34, "", { "font-size": 26, fill: COR.titulo });
    function quadro(x) {
      var y = -2 * x + 8, X = P.X(x), Y = P.Y(y);
      q.setAttribute("cx", X); q.setAttribute("cy", Y);
      [qa, qb].forEach(function (s) { s.setAttribute("x1", X); s.setAttribute("y1", Y); });
      var d = Math.hypot(x - 1, y - 1);
      var sep = (Math.abs(x - Math.round(x)) > 1e-9 || Math.abs(y - Math.round(y)) > 1e-9) ? "; " : ", ";
      info.textContent = "(" + fmt(x) + sep + fmt(y) + "): distância a A = distância a B \u2248 " + fmt(d);
    }
    return { quadro: quadro, inicial: function () { quadro(0); } };
  }, function (e) {
    laco(e, function (t) {
      var c = 7, u = (t % c) / c;
      e.quadro(Math.round((2.3 - 1.9 * Math.cos(u * 2 * Math.PI)) * 10) / 10); /* x de 0,4 a 4,2 e volta */
    }, 0);
  });
})();
