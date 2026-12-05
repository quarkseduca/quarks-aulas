/* Animações da Função quadrática (Matemática, PISM I, partes 1 a 4).
   fq-tabela-x2: os pares de y = x² aparecem juntos, a curva, o eixo de simetria e a parábola que desce 1 (y = x² − 1).
   fq-concavidade: só o a muda em y = ax²; concavidade e abertura.  fq-queda: a pedra cai e d = 5t² se desenha.
   fq-delta: y = x² − 6x + c com c = 5, 9 e 12 (Δ > 0, = 0, < 0).  fq-vertice: a reta y = k desce até tocar a parábola num ponto só.
   fq-canonica: y = x² anda até virar y = (x − 3)² − 4.  fq-sinal: T(t) = t² − 6t + 8, azul acima do eixo e vermelho abaixo.
   fq-papelao: a folha de lado x e a sobra x² − 4 comparada com 45.  fq-horta: 40 m de cerca e a área −x² + 20x.
   fq-figura: o plotador genérico (cópia do fn-figura da Matemática do IF), descrito em data-fig (JSON); ponto com "oco": true = bolinha vazia.
   Ajudantes (plano, caminho, tween, cadeia, laco, registra) copiados de aulas/matematica/if/animacoes-funcoes.js.
   Regras do Quarks: só a tela aberta se move, lento e pequeno, nada na zona da câmera; com prefers-reduced-motion
   (ou ao voltar um clique) a figura já aparece pronta. Cada animação: window.QuarksAnimacoes[nome] = {inicia, roda, zera}. */
(function () {
  "use strict";
  var A = window.QuarksAnimacoes = window.QuarksAnimacoes || {};
  var NS = "http://www.w3.org/2000/svg";
  var COR = { d: "var(--d)", forte: "var(--d-forte)", roxo: "#6551D1", titulo: "#3F2FA0", cinza: "#5E5A70", grade: "#ECE8FB",
    eixo: "#7F7A99", amarelo: "#FFD10C", erro: "#C2384F", certo: "#1F9D62", lilas: "#8C7BEA", carvao: "#292B2C" };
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
  /* número com vírgula e sinal de menos de verdade */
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
    function X(x) { return ox + pl + (x - o.xmin) * sx; }
    function Y(y) { return oy + pt + (o.ymax - y) * sy; }
    var g = el("g", {}, svg);
    var id = "fnclip" + (++uid);
    var defs = el("defs", {}, g);
    var cp = el("clipPath", { id: id }, defs);
    el("rect", { x: X(o.xmin), y: Y(o.ymax), width: (o.xmax - o.xmin) * sx, height: (o.ymax - o.ymin) * sy }, cp);
    var dx = o.dx || 1, dy = o.dy || 1, lx = o.lx || dx, ly = o.ly || dy;
    var grade = el("g", { stroke: COR.grade, "stroke-width": 2 }, g);
    if (o.grade !== false) {
      for (var x = Math.ceil(o.xmin / dx) * dx; x <= o.xmax + 1e-9; x += dx) el("line", { x1: X(x), y1: Y(o.ymin), x2: X(x), y2: Y(o.ymax) }, grade);
      for (var y = Math.ceil(o.ymin / dy) * dy; y <= o.ymax + 1e-9; y += dy) el("line", { x1: X(o.xmin), y1: Y(y), x2: X(o.xmax), y2: Y(y) }, grade);
    }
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
    return { g: g, X: X, Y: Y, sx: sx, sy: sy, o: o, dentro: dentro, fora: fora, nums: nums };
  }

  /* caminho de uma função entre x0 e x1 */
  function caminho(P, f, x0, x1, n) {
    n = n || 160;
    var d = "";
    for (var i = 0; i <= n; i++) {
      var x = x0 + (x1 - x0) * i / n, y = f(x);
      var Yy = Math.max(-4000, Math.min(4000, P.Y(y)));
      d += (i ? " L" : "M") + P.X(x).toFixed(1) + " " + Yy.toFixed(1);
    }
    return d;
  }
  function ponto(pai, x, y, cor, r) {
    return el("circle", { cx: x, cy: y, r: r || 11, fill: cor || COR.d, stroke: "#fff", "stroke-width": 4 }, pai);
  }
  function rotulo(pai, x, y, s, at) {
    var g = el("g", {}, pai);
    var t = txt(g, x, y, s, Object.assign({ "font-size": 26, "font-weight": 800, fill: COR.titulo, "paint-order": "stroke", stroke: "#fff", "stroke-width": 8, "stroke-linejoin": "round" }, at || {}));
    return t;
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
  /* risco que se desenha */
  function riscoPronto(path) {
    var L = path.getTotalLength ? path.getTotalLength() : 2000;
    path.style.strokeDasharray = L + " " + L;
    path.style.strokeDashoffset = L;
    return function (p) { path.style.strokeDashoffset = L * (1 - p); };
  }
  function aparece(node) { node.setAttribute("opacity", 0); return function (p) { node.setAttribute("opacity", p); }; }
  function cfg(box, nome, padrao) { var v = box.getAttribute("data-" + nome); return v === null ? padrao : v; }

  function novoSvg(box) {
    box.innerHTML = "";
    var W = box.offsetWidth || +cfg(box, "w", 860), H = box.offsetHeight || +cfg(box, "h", 600);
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

  /* =====================================================================
     fq-tabela-x2: os pares (−x, x) de y = x² aparecem juntos, a curva se desenha, o eixo de simetria
     e o vértice aparecem; por fim, a parábola desce 1 unidade (y = x² − 1)
     ===================================================================== */
  registra("fq-tabela-x2", function (box) {
    var b = novoSvg(box);
    var P = plano(b.svg, { w: b.W, h: b.H, xmin: -3.6, xmax: 3.6, ymin: -2, ymax: 10, dy: 1, ly: 2, pl: 40, pr: 40, pt: 36, pb: 14 });
    var f = function (x) { return x * x; };
    var curva = el("path", { d: caminho(P, f, -3.2, 3.2), fill: "none", stroke: COR.d, "stroke-width": 7, "stroke-linecap": "round" }, P.dentro);
    var pares = [0, 1, 2, 3].map(function (k) {
      var g = el("g", { opacity: 0 }, P.fora);
      if (k) el("line", { x1: P.X(-k) + 14, y1: P.Y(k * k), x2: P.X(k) - 14, y2: P.Y(k * k), stroke: COR.lilas, "stroke-width": 3, "stroke-dasharray": "6 8" }, g);
      ponto(g, P.X(-k), P.Y(k * k), COR.titulo, 11);
      if (k) ponto(g, P.X(k), P.Y(k * k), COR.titulo, 11);
      if (k) rotulo(g, P.X(k) + 18, P.Y(k * k) + 8, "(±" + k + ", " + k * k + ")", { "font-size": 24 });
      return g;
    });
    var eixo = el("g", { opacity: 0 }, P.fora);
    el("line", { x1: P.X(0), y1: P.Y(9.6), x2: P.X(0), y2: P.Y(-1.8), stroke: COR.amarelo, "stroke-width": 5, "stroke-dasharray": "14 10" }, eixo);
    rotulo(eixo, P.X(0) - 16, P.Y(7.5), "eixo de simetria", { "font-size": 24, "text-anchor": "end" });
    rotulo(eixo, P.X(0) + 18, P.Y(0) - 16, "V(0, 0)", { "font-size": 26 });
    var desce = el("g", { opacity: 0 }, P.fora);
    el("path", { d: caminho(P, function (x) { return x * x - 1; }, -3.2, 3.2), fill: "none", stroke: COR.roxo, "stroke-width": 5, "stroke-dasharray": "12 9" }, P.dentro).setAttribute("data-desce", "1");
    ponto(desce, P.X(0), P.Y(-1), COR.amarelo, 12);
    rotulo(desce, P.X(0) + 20, P.Y(-1) + 30, "y = x² − 1: V(0, −1)", { "font-size": 26 });
    var tracejada = P.dentro.querySelector("[data-desce]");
    return { curva: curva, pares: pares, eixo: eixo, desce: desce, tr: tracejada };
  }, function (e) {
    var d = riscoPronto(e.curva), passos = [];
    e.tr.setAttribute("opacity", 0);
    e.pares.forEach(function (g) { passos.push([600, function (k) { g.setAttribute("opacity", k); }], [250, null]); });
    passos.push([1700, function (k) { d(ease(k)); }], [400, null], [800, function (k) { e.eixo.setAttribute("opacity", k); }], [1400, null],
      [900, function (k) { e.desce.setAttribute("opacity", k); e.tr.setAttribute("opacity", k); }]);
    cadeia(e, passos);
  });

  /* =====================================================================
     fq-concavidade: só o a muda em y = ax² (1; 2; 0,5; −1; −2; −0,5); a referência y = x² fica clara
     ===================================================================== */
  registra("fq-concavidade", function (box) {
    var b = novoSvg(box);
    var P = plano(b.svg, { w: b.W, h: b.H - 120, y: 70, xmin: -4, xmax: 4, ymin: -8, ymax: 8, dy: 2, ly: 2, pl: 40, pr: 40, pt: 20, pb: 10 });
    el("path", { d: caminho(P, function (x) { return x * x; }, -3, 3), fill: "none", stroke: "#C9C0F0", "stroke-width": 5, "stroke-dasharray": "10 8" }, P.dentro);
    var curva = el("path", { fill: "none", stroke: COR.d, "stroke-width": 7, "stroke-linecap": "round" }, P.dentro);
    var lei = txt(b.svg, 0, 46, "", { "font-size": 44, "font-weight": 800, fill: COR.titulo, "font-style": "italic" });
    var diz = txt(b.svg, b.W, 46, "", { "text-anchor": "end", "font-size": 32, "font-weight": 800 });
    var diz2 = txt(b.svg, b.W / 2, b.H - 12, "", { "text-anchor": "middle", "font-size": 30, "font-weight": 700, fill: COR.carvao });
    return { P: P, curva: curva, lei: lei, diz: diz, diz2: diz2 };
  }, function (e) {
    var P = e.P, K = [1, 2, 0.5, -1, -2, -0.5], T = 3.4;
    laco(e, function (t) {
      var n = Math.floor(t / T), u = (t % T) / T, i = n % K.length, j = (i + 1) % K.length;
      var a = u < .6 ? K[i] : K[i] + (K[j] - K[i]) * ease((u - .6) / .4);
      if (e.direto) a = 2;
      e.curva.setAttribute("d", caminho(P, function (x) { return a * x * x; }, -4.2, 4.2, 200));
      var s = Math.abs(a - 1) < .02 ? "" : Math.abs(a + 1) < .02 ? "−" : fmt(a, 1);
      e.lei.textContent = "y = " + s + "x²";
      if (a > .02) { e.diz.textContent = "a > 0: concavidade para cima"; e.diz.setAttribute("fill", COR.forte); }
      else if (a < -.02) { e.diz.textContent = "a < 0: concavidade para baixo"; e.diz.setAttribute("fill", COR.erro); }
      else { e.diz.textContent = "a = 0: vira reta, não é parábola"; e.diz.setAttribute("fill", COR.carvao); }
      var m = Math.abs(a);
      e.diz2.textContent = m > 1.05 ? "|a| maior que 1: mais fechada que y = x²" : m < .95 && m > .02 ? "|a| menor que 1: mais aberta que y = x²" : m > .02 ? "|a| = 1: a mesma abertura de y = x²" : "";
    });
  });

  /* =====================================================================
     fq-queda: a pedra cai do alto do prédio e o gráfico d = 5t² vai sendo traçado; em 1, 2 e 3 s, 5, 20 e 45 m
     ===================================================================== */
  registra("fq-queda", function (box) {
    var b = novoSvg(box), col = 170;
    var P = plano(b.svg, { x: col, w: b.W - col, h: b.H, xmin: 0, xmax: 3.4, ymin: 0, ymax: 50, dx: .5, lx: 1, dy: 5, ly: 10, pl: 64, pr: 50, pt: 40, pb: 54, rx: "t (s)", ry: "d (m)" });
    var topo = P.Y(50), pe = P.Y(0), esc = (pe - topo) / 50;
    el("rect", { x: 20, y: topo - 10, width: 70, height: pe - topo + 10, rx: 6, fill: "#E8E4FA", stroke: COR.eixo, "stroke-width": 3 }, b.svg);
    for (var r = 0; r < 9; r++) for (var c2 = 0; c2 < 2; c2++) el("rect", { x: 32 + c2 * 28, y: topo + 6 + r * ((pe - topo) / 9), width: 18, height: 22, rx: 3, fill: "#fff", stroke: "#C9C0F0", "stroke-width": 2 }, b.svg);
    var marcas = el("g", {}, b.svg);
    [5, 20, 45].forEach(function (d) {
      el("line", { x1: 96, y1: topo + d * esc, x2: col - 6, y2: topo + d * esc, stroke: COR.lilas, "stroke-width": 3, "stroke-dasharray": "6 6" }, marcas);
      txt(marcas, col - 8, topo + d * esc - 8, d + " m", { "text-anchor": "end", "font-size": 22, "font-weight": 800, fill: COR.titulo });
    });
    var pedra = el("circle", { cx: 120, cy: topo, r: 14, fill: COR.carvao }, b.svg);
    var curva = el("path", { d: caminho(P, function (t) { return 5 * t * t; }, 0, 3.16), fill: "none", stroke: COR.d, "stroke-width": 7, "stroke-linecap": "round" }, P.dentro);
    var pts = [1, 2, 3].map(function (t) {
      var g = el("g", { opacity: 0 }, P.fora);
      ponto(g, P.X(t), P.Y(5 * t * t), COR.amarelo, 12);
      rotulo(g, P.X(t) - 16, P.Y(5 * t * t) - 4, t + " s: " + 5 * t * t + " m", { "font-size": 24, "text-anchor": "end" });
      return g;
    });
    var pt = ponto(P.fora, 0, 0, COR.d, 10);
    var rel = txt(b.svg, b.W, 26, "", { "text-anchor": "end", "font-size": 30, "font-weight": 800, fill: COR.titulo });
    return { P: P, curva: curva, pedra: pedra, pts: pts, pt: pt, rel: rel, topo: topo, esc: esc };
  }, function (e) {
    var d = riscoPronto(e.curva), P = e.P;
    laco(e, function (s) {
      var u = s % 9, t = Math.min(3, u / 1.6);
      if (e.direto) t = 3;
      var h = 5 * t * t;
      d(e.direto ? 1 : t / 3.16);
      e.pedra.setAttribute("cy", e.topo + h * e.esc);
      e.pt.setAttribute("cx", P.X(t)); e.pt.setAttribute("cy", P.Y(h));
      e.pts.forEach(function (g, k) { g.setAttribute("opacity", t >= k + 1 - 1e-6 ? 1 : 0); });
      e.rel.textContent = "t = " + fmt(t, 1) + " s  ·  d = " + fmt(h, 1) + " m";
    }, 3);
  });

  /* =====================================================================
     fq-delta: y = x² − 6x + c, com c = 5, 9 e 12; o Δ diz quantos pontos a parábola tem no eixo x
     ===================================================================== */
  registra("fq-delta", function (box) {
    var b = novoSvg(box);
    var P = plano(b.svg, { w: b.W, h: b.H - 80, y: 80, xmin: -1, xmax: 7, ymin: -5, ymax: 9, pl: 44, pr: 40, pt: 30, pb: 10 });
    var curva = el("path", { fill: "none", stroke: COR.d, "stroke-width": 7, "stroke-linecap": "round" }, P.dentro);
    var z1 = ponto(P.fora, 0, P.Y(0), COR.amarelo, 13), z2 = ponto(P.fora, 0, P.Y(0), COR.amarelo, 13);
    var lei = txt(b.svg, 0, 48, "", { "font-size": 38, "font-weight": 800, fill: COR.titulo, "font-style": "italic" });
    var diz = txt(b.svg, b.W, 48, "", { "text-anchor": "end", "font-size": 32, "font-weight": 800 });
    return { P: P, curva: curva, z1: z1, z2: z2, lei: lei, diz: diz };
  }, function (e) {
    var P = e.P, K = [5, 9, 12], T = 3.8;
    laco(e, function (t) {
      var n = Math.floor(t / T), u = (t % T) / T, i = n % K.length, j = (i + 1) % K.length;
      var c = u < .6 ? K[i] : K[i] + (K[j] - K[i]) * ease((u - .6) / .4);
      if (e.direto) c = 5;
      c = Math.round(c * 20) / 20;
      e.curva.setAttribute("d", caminho(P, function (x) { return x * x - 6 * x + c; }, -1.2, 7.2));
      var D = 36 - 4 * c;
      e.lei.textContent = "y = x² − 6x + " + fmt(c) + "  ·  Δ = " + fmt(D);
      if (D > .01) {
        var r = Math.sqrt(D) / 2;
        e.z1.setAttribute("cx", P.X(3 - r)); e.z2.setAttribute("cx", P.X(3 + r));
        e.z1.setAttribute("opacity", 1); e.z2.setAttribute("opacity", 1);
        e.diz.textContent = "Δ > 0: dois pontos"; e.diz.setAttribute("fill", COR.forte);
      } else if (D > -.01) {
        e.z1.setAttribute("cx", P.X(3)); e.z1.setAttribute("opacity", 1); e.z2.setAttribute("opacity", 0);
        e.diz.textContent = "Δ = 0: toca num ponto"; e.diz.setAttribute("fill", COR.titulo);
      } else {
        e.z1.setAttribute("opacity", 0); e.z2.setAttribute("opacity", 0);
        e.diz.textContent = "Δ < 0: nenhum ponto"; e.diz.setAttribute("fill", COR.erro);
      }
    });
  });

  /* =====================================================================
     fq-vertice: a reta y = k desce sobre y = x² − 6x + 5; os dois pontos de encontro se aproximam e viram um só no vértice
     ===================================================================== */
  registra("fq-vertice", function (box) {
    var b = novoSvg(box);
    var P = plano(b.svg, { w: b.W, h: b.H - 70, y: 70, xmin: -1, xmax: 7, ymin: -5, ymax: 7, pl: 44, pr: 40, pt: 30, pb: 10 });
    el("path", { d: caminho(P, function (x) { return x * x - 6 * x + 5; }, -1.2, 7.2), fill: "none", stroke: COR.d, "stroke-width": 7, "stroke-linecap": "round" }, P.dentro);
    var reta = el("line", { x1: P.X(-1), x2: P.X(7), stroke: COR.amarelo, "stroke-width": 6, "stroke-linecap": "round" }, P.dentro);
    var z1 = ponto(P.fora, 0, 0, COR.titulo, 12), z2 = ponto(P.fora, 0, 0, COR.titulo, 12);
    var v = el("g", { opacity: 0 }, P.fora);
    el("line", { x1: P.X(3), y1: P.Y(6.6), x2: P.X(3), y2: P.Y(-4.6), stroke: COR.lilas, "stroke-width": 4, "stroke-dasharray": "12 10" }, v);
    ponto(v, P.X(3), P.Y(-4), COR.amarelo, 14);
    rotulo(v, P.X(3) + 20, P.Y(-4) + 8, "V(3, −4)", { "font-size": 28 });
    var diz = txt(b.svg, 0, 44, "", { "font-size": 32, "font-weight": 800, fill: COR.titulo });
    return { P: P, reta: reta, z1: z1, z2: z2, v: v, diz: diz };
  }, function (e) {
    var P = e.P;
    laco(e, function (s) {
      var u = s % 8, k = u < 5 ? 6 - 10 * ease(Math.min(1, u / 5)) : -4;
      if (e.direto) k = -4;
      e.reta.setAttribute("y1", P.Y(k)); e.reta.setAttribute("y2", P.Y(k));
      var D = 16 + 4 * k;
      if (D > .05) {
        var r = Math.sqrt(D) / 2;
        e.z1.setAttribute("cx", P.X(3 - r)); e.z2.setAttribute("cx", P.X(3 + r));
        e.z1.setAttribute("cy", P.Y(k)); e.z2.setAttribute("cy", P.Y(k));
        e.z1.setAttribute("opacity", 1); e.z2.setAttribute("opacity", 1);
        e.v.setAttribute("opacity", 0);
        e.diz.textContent = "y = " + fmt(k, 1) + ": dois pontos de encontro";
      } else {
        e.z1.setAttribute("opacity", 0); e.z2.setAttribute("opacity", 0);
        e.v.setAttribute("opacity", 1);
        e.diz.textContent = "y = −4: um ponto só (Δ = 0), o vértice";
      }
    });
  });

  /* =====================================================================
     fq-canonica: y = x² anda 3 para a direita e desce 4: vira y = (x − 3)² − 4, e o vértice vai junto
     ===================================================================== */
  registra("fq-canonica", function (box) {
    var b = novoSvg(box);
    var P = plano(b.svg, { w: b.W, h: b.H - 70, y: 70, xmin: -2, xmax: 7, ymin: -5, ymax: 8, pl: 44, pr: 40, pt: 30, pb: 10 });
    el("path", { d: caminho(P, function (x) { return x * x; }, -3, 3), fill: "none", stroke: "#C9C0F0", "stroke-width": 5, "stroke-dasharray": "10 8" }, P.dentro);
    var curva = el("path", { fill: "none", stroke: COR.d, "stroke-width": 7, "stroke-linecap": "round" }, P.dentro);
    var guia = el("path", { fill: "none", stroke: COR.amarelo, "stroke-width": 4, "stroke-dasharray": "10 8" }, P.fora);
    var pv = ponto(P.fora, 0, 0, COR.amarelo, 13);
    var rv = rotulo(P.fora, 0, 0, "", { "font-size": 28 });
    var lei = txt(b.svg, 0, 46, "", { "font-size": 42, "font-weight": 800, fill: COR.titulo, "font-style": "italic" });
    return { P: P, curva: curva, guia: guia, pv: pv, rv: rv, lei: lei };
  }, function (e) {
    var P = e.P;
    laco(e, function (s) {
      var u = s % 10, h, k;
      if (u < 1.2) { h = 0; k = 0; }
      else if (u < 3.6) { h = 3 * ease((u - 1.2) / 2.4); k = 0; }
      else if (u < 6) { h = 3; k = -4 * ease((u - 3.6) / 2.4); }
      else { h = 3; k = -4; }
      if (e.direto) { h = 3; k = -4; }
      e.curva.setAttribute("d", caminho(P, function (x) { return (x - h) * (x - h) + k; }, h - 3.2, h + 3.2));
      e.pv.setAttribute("cx", P.X(h)); e.pv.setAttribute("cy", P.Y(k));
      e.guia.setAttribute("d", "M" + P.X(0) + " " + P.Y(0) + " H" + P.X(h) + " V" + P.Y(k));
      e.rv.setAttribute("x", P.X(h) + 20); e.rv.setAttribute("y", P.Y(k) + 34);
      e.rv.textContent = "V(" + fmt(h, 1) + ", " + fmt(k, 1) + ")";
      var hs = h < .05 ? "x" : "(x − " + fmt(h, 1) + ")", ks = k > -.05 ? "" : " − " + fmt(-k, 1);
      e.lei.textContent = "y = " + hs + "²" + ks;
    });
  });

  /* =====================================================================
     fq-sinal: T(t) = t² − 6t + 8, de 0 a 6 h; acima do eixo em azul, abaixo em vermelho; um ponto percorre a curva
     ===================================================================== */
  registra("fq-sinal", function (box) {
    var b = novoSvg(box);
    var P = plano(b.svg, { w: b.W, h: b.H - 70, y: 70, xmin: 0, xmax: 6.4, ymin: -2, ymax: 9, dy: 1, ly: 2, pl: 54, pr: 50, pt: 30, pb: 50, rx: "t (h)", ry: "T (°C)" });
    var T = function (t) { return t * t - 6 * t + 8; };
    var faixa = el("line", { x1: P.X(2), y1: P.Y(0), x2: P.X(4), y2: P.Y(0), stroke: COR.erro, "stroke-width": 14, "stroke-linecap": "round", opacity: .35 }, P.dentro);
    var tr = [[0, 2, COR.d], [2, 4, COR.erro], [4, 6, COR.d]].map(function (q) {
      return el("path", { d: caminho(P, T, q[0], q[1], 80), fill: "none", stroke: q[2], "stroke-width": 7, "stroke-linecap": "round" }, P.dentro);
    });
    var zs = el("g", {}, P.fora);
    [2, 4].forEach(function (z) { ponto(zs, P.X(z), P.Y(0), COR.amarelo, 12); rotulo(zs, P.X(z), P.Y(0) + 40, z + " h", { "font-size": 24, "text-anchor": "middle" }); });
    var pt = ponto(P.fora, 0, 0, COR.titulo, 12);
    var guia = el("line", { stroke: COR.titulo, "stroke-width": 3, "stroke-dasharray": "6 6" }, P.fora);
    var diz = txt(b.svg, 0, 44, "", { "font-size": 32, "font-weight": 800 });
    return { P: P, T: T, tr: tr, pt: pt, guia: guia, diz: diz, faixa: faixa };
  }, function (e) {
    var P = e.P, ds = e.tr.map(riscoPronto);
    laco(e, function (s) {
      var u = s % 10, t = Math.min(6, u / 1.3);
      if (e.direto) t = 3;
      ds.forEach(function (d, i) { d(e.direto ? 1 : Math.max(0, Math.min(1, (t - 2 * i) / 2))); });
      var y = e.T(t);
      e.pt.setAttribute("cx", P.X(t)); e.pt.setAttribute("cy", P.Y(y));
      e.guia.setAttribute("x1", P.X(t)); e.guia.setAttribute("x2", P.X(t)); e.guia.setAttribute("y1", P.Y(0)); e.guia.setAttribute("y2", P.Y(y));
      var sinal = Math.abs(y) < .06 ? "zero" : y > 0 ? "positiva" : "negativa";
      e.diz.textContent = "t = " + fmt(t, 1) + " h  ·  T = " + fmt(y, 1) + " °C  ·  " + sinal;
      e.diz.setAttribute("fill", sinal === "negativa" ? COR.erro : sinal === "zero" ? COR.titulo : COR.forte);
    });
  });

  /* =====================================================================
     fq-papelao: a folha de lado x perde 4 quadradinhos de 1 dm; a sobra x² − 4 anda na curva e é comparada com 45 dm²
     ===================================================================== */
  registra("fq-papelao", function (box) {
    var b = novoSvg(box), esq = 380, K = 38;
    var folha = el("path", { fill: "#E8F0FF", stroke: COR.d, "stroke-width": 5, "stroke-linejoin": "round" }, b.svg);
    var tx = txt(b.svg, 0, 0, "", { "text-anchor": "middle", "font-size": 28, "font-weight": 800, fill: COR.forte });
    var um = txt(b.svg, 0, 0, "1", { "text-anchor": "middle", "font-size": 22, "font-weight": 800, fill: COR.cinza });
    var P = plano(b.svg, { x: esq, w: b.W - esq, h: b.H, xmin: 0, xmax: 9, ymin: 0, ymax: 80, dx: 1, lx: 1, dy: 10, ly: 20, pl: 60, pr: 40, pt: 40, pb: 54, rx: "x (dm)", ry: "A (dm²)" });
    el("path", { d: caminho(P, function (x) { return x * x - 4; }, 2, 9), fill: "none", stroke: COR.lilas, "stroke-width": 5 }, P.dentro);
    el("line", { x1: P.X(0), y1: P.Y(45), x2: P.X(9), y2: P.Y(45), stroke: COR.amarelo, "stroke-width": 5, "stroke-dasharray": "12 9" }, P.dentro);
    rotulo(P.fora, P.X(.3), P.Y(45) - 14, "45 dm²", { "font-size": 24 });
    var sete = el("g", {}, P.fora);
    el("line", { x1: P.X(7), y1: P.Y(0), x2: P.X(7), y2: P.Y(45), stroke: COR.titulo, "stroke-width": 3, "stroke-dasharray": "6 6" }, sete);
    var faixa = el("line", { x1: P.X(2), y1: P.Y(0), x2: P.X(7), y2: P.Y(0), stroke: COR.d, "stroke-width": 12, "stroke-linecap": "round", opacity: .45 }, P.fora);
    var pt = ponto(P.fora, 0, 0, COR.d, 13);
    var diz = txt(b.svg, 0, b.H - 10, "", { "font-size": 30, "font-weight": 800 });
    return { folha: folha, tx: tx, um: um, P: P, pt: pt, diz: diz, K: K };
  }, function (e) {
    var P = e.P, K = e.K;
    laco(e, function (s) {
      var x = e.direto ? 6 : 5.5 - 2.5 * Math.cos(s * 2 * Math.PI / 12), A2 = x * x - 4;
      var L = x * K, x0 = 30, y0 = 40, q = K;
      e.folha.setAttribute("d", "M" + (x0 + q) + " " + y0 + " H" + (x0 + L - q) + " V" + (y0 + q) + " H" + (x0 + L) + " V" + (y0 + L - q) + " H" + (x0 + L - q) + " V" + (y0 + L) +
        " H" + (x0 + q) + " V" + (y0 + L - q) + " H" + x0 + " V" + (y0 + q) + " H" + (x0 + q) + " Z");
      e.tx.setAttribute("x", x0 + L / 2); e.tx.setAttribute("y", y0 + L / 2 + 10); e.tx.textContent = "x = " + fmt(x, 1);
      e.um.setAttribute("x", x0 + q / 2); e.um.setAttribute("y", y0 - 8);
      e.pt.setAttribute("cx", P.X(x)); e.pt.setAttribute("cy", P.Y(A2));
      var menos = A2 < 45;
      e.diz.textContent = "sobra: " + fmt(A2, 1) + " dm² " + (menos ? "< 45" : "≥ 45");
      e.diz.setAttribute("fill", menos ? COR.forte : COR.erro);
      e.pt.setAttribute("fill", menos ? COR.d : COR.erro);
    });
  });

  /* =====================================================================
     fq-horta: 40 m de cerca; o retângulo x por 20 − x muda e a área anda na parábola A = −x² + 20x (máximo 100 m² em x = 10)
     ===================================================================== */
  registra("fq-horta", function (box) {
    var b = novoSvg(box), esq = Math.min(400, b.W * .45), K = 15;
    var ret = el("rect", { x: 20, y: 50, fill: "#E8F0FF", stroke: COR.d, "stroke-width": 6, rx: 6 }, b.svg);
    var tx = txt(b.svg, 0, 0, "", { "text-anchor": "middle", "font-size": 28, "font-weight": 800, fill: COR.forte });
    var ty = txt(b.svg, 0, 0, "", { "font-size": 28, "font-weight": 800, fill: COR.forte });
    var ta = txt(b.svg, 0, 0, "", { "text-anchor": "middle", "font-size": 32, "font-weight": 800, fill: COR.titulo });
    var P = plano(b.svg, { x: esq, w: b.W - esq, h: b.H, xmin: 0, xmax: 20, ymin: 0, ymax: 110, dx: 2, lx: 4, dy: 10, ly: 20, pl: 64, pr: 40, pt: 40, pb: 54, rx: "x (m)", ry: "A (m²)" });
    el("path", { d: caminho(P, function (x) { return -x * x + 20 * x; }, 0, 20), fill: "none", stroke: COR.lilas, "stroke-width": 5 }, P.dentro);
    var max = el("g", { opacity: 0 }, P.fora);
    el("path", { d: "M" + P.X(10) + " " + P.Y(0) + " V" + P.Y(100) + " H" + P.X(0), fill: "none", stroke: COR.amarelo, "stroke-width": 4, "stroke-dasharray": "10 8" }, max);
    rotulo(max, P.X(10) + 18, P.Y(100) - 16, "V(10, 100)", { "font-size": 26 });
    var pt = ponto(P.fora, 0, 0, COR.d, 13);
    return { ret: ret, tx: tx, ty: ty, ta: ta, P: P, pt: pt, K: K, max: max };
  }, function (e) {
    var P = e.P, K = e.K;
    laco(e, function (s) {
      var x = e.direto ? 10 : 10 - 7 * Math.cos(s * 2 * Math.PI / 14), y = 20 - x, A2 = x * y;
      var w = x * K, h = y * K, x0 = 20, y0 = 50;
      e.ret.setAttribute("width", w); e.ret.setAttribute("height", h);
      e.tx.setAttribute("x", x0 + w / 2); e.tx.setAttribute("y", y0 - 12); e.tx.textContent = fmt(x, 1) + " m";
      e.ty.setAttribute("x", x0 + w + 10); e.ty.setAttribute("y", y0 + h / 2 + 10); e.ty.textContent = fmt(y, 1) + " m";
      e.ta.setAttribute("x", x0 + w / 2); e.ta.setAttribute("y", y0 + h + 42); e.ta.textContent = fmt(A2, 0) + " m²";
      e.pt.setAttribute("cx", P.X(x)); e.pt.setAttribute("cy", P.Y(A2));
      e.max.setAttribute("opacity", Math.abs(x - 10) < .6 ? 1 : .35);
    });
  });

  /* =====================================================================
     fq-figura: gráfico descrito em data-fig (JSON). Com "anima": true, as curvas se desenham e os pontos
         aparecem um a um quando a figura entra; sem ele, é uma figura parada (ex.: figura de questão).
     ===================================================================== */
  registra("fq-figura", function (box) {
    var b = novoSvg(box), o = {};
    try { o = JSON.parse(box.getAttribute("data-fig") || "{}"); } catch (err) { o = {}; }
    var P = plano(b.svg, Object.assign({ w: b.W, h: b.H }, o));
    var itens = [];
    (o.areas || []).forEach(function (a) {
      var g = el("rect", { x: P.X(a.x1), y: P.Y(a.y2), width: P.X(a.x2) - P.X(a.x1), height: P.Y(a.y1) - P.Y(a.y2), fill: a.cor || COR.amarelo, "fill-opacity": a.op || .25 }, P.dentro);
      itens.push({ g: g, tipo: "some", fixo: a.fixo });
    });
    (o.segs || []).forEach(function (s) {
      var g = el("line", { x1: P.X(s.x1), y1: P.Y(s.y1), x2: P.X(s.x2), y2: P.Y(s.y2), stroke: s.cor || COR.amarelo, "stroke-width": s.w || 5, "stroke-dasharray": s.tr ? "12 9" : undefined, "stroke-linecap": "round" }, s.fora ? P.fora : P.dentro);
      itens.push({ g: g, tipo: "risco", fixo: s.fixo });
    });
    (o.circs || []).forEach(function (c) {
      var g = el("ellipse", { cx: P.X(c.x), cy: P.Y(c.y), rx: c.r * P.sx, ry: c.r * P.sy, fill: "none", stroke: c.cor || COR.d, "stroke-width": c.w || 6 }, P.dentro);
      itens.push({ g: g, tipo: "risco", fixo: c.fixo });
    });
    (o.curvas || []).forEach(function (c) {
      var f = new Function("x", "return " + c.f);
      var dd;
      if (c.inv) { dd = ""; for (var i = 0; i <= 120; i++) { var yy = c.de + (c.ate - c.de) * i / 120; dd += (i ? " L" : "M") + P.X(f(yy)).toFixed(1) + " " + P.Y(yy).toFixed(1); } }
      var g = el("path", { d: dd || caminho(P, f, c.de === undefined ? P.o.xmin - .2 : c.de, c.ate === undefined ? P.o.xmax + .2 : c.ate, c.n || 200), fill: "none", stroke: c.cor || COR.d, "stroke-width": c.w || 7, "stroke-linecap": "round", "stroke-dasharray": c.tr ? "12 9" : undefined }, P.dentro);
      itens.push({ g: g, tipo: c.tr ? "some" : "risco", fixo: c.fixo });
    });
    (o.pontos || []).forEach(function (p) {
      var g = el("g", {}, P.fora);
      if (p.oco) el("circle", { cx: P.X(p.x), cy: P.Y(p.y), r: p.r || 11, fill: "#fff", stroke: COR.carvao, "stroke-width": 4 }, g);
      else ponto(g, P.X(p.x), P.Y(p.y), p.cor || COR.titulo, p.r || 11);
      if (p.t) rotulo(g, P.X(p.x) + (p.dx === undefined ? 16 : p.dx), P.Y(p.y) + (p.dy === undefined ? -16 : p.dy), p.t, { "font-size": p.fs || 26, "text-anchor": p.anc || "start" });
      itens.push({ g: g, tipo: "some", fixo: p.fixo });
    });
    (o.textos || []).forEach(function (t) {
      var g = rotulo(P.fora, P.X(t.x), P.Y(t.y), t.t, { "font-size": t.fs || 26, "text-anchor": t.anc || "middle", fill: t.cor || COR.titulo });
      itens.push({ g: g, tipo: "some", fixo: t.fixo });
    });
    var lista = [].concat(o.areas || [], o.segs || [], o.circs || [], o.curvas || [], o.pontos || [], o.textos || []);
    itens.forEach(function (it, i) { if (lista[i] && lista[i].passo) it.g.setAttribute("data-passo", lista[i].passo); });
    return { itens: itens, anima: !!o.anima };
  }, function (e) {
    if (!e.anima) return;
    var passos = [];
    e.itens.forEach(function (it) {
      if (it.fixo) return;
      if (it.tipo === "risco") { var d = riscoPronto(it.g); passos.push([1300, function (k) { d(ease(k)); }]); }
      else { it.g.setAttribute("opacity", 0); passos.push([420, function (k) { it.g.setAttribute("opacity", k); }]); }
      passos.push([150, null]);
    });
    cadeia(e, passos);
  });

  /* figura parada: não se remonta ao entrar no slide (os itens com "passo" usam o data-passo do motor) */
  (function () {
    var F = A["fq-figura"], r = F.roda, z = F.zera;
    function anima(box) { return /"anima"\s*:\s*true/.test(box.getAttribute("data-fig") || ""); }
    F.roda = function (box, v) { if (anima(box)) r(box, v); };
    F.zera = function (box) { if (anima(box)) z(box); };
  })();


  /* o script vem depois do palco: as figuras já existem e são montadas antes do motor */
  document.querySelectorAll("[data-anima^='fq-']").forEach(function (b) { var a = A[b.dataset.anima]; if (a) a.inicia(b); });
})();
