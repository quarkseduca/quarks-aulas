/* Animações de Logaritmos e Função logarítmica (Matemática, PISM III). Prefixo lg-.
   Plano cartesiano, tempo e "registra" copiados de animacoes-exponencial.js (PISM I), com o prefixo lg-.
   - lg-expoente: a curva y = 2^x se desenha, a reta y = 10 corta a curva e o expoente cai entre 3 e 4 (≈ 3,32).
   - lg-troca: o expoente 4 de 2⁴ = 16 vai para o lugar do resultado em log₂ 16 = 4 (e volta): o logaritmo é o expoente.
   - lg-napier: a tabela de potências de 2; 16 (expoente 4) e 128 (expoente 7) acendem, 4 + 7 = 11 e acende 2048.
   - lg-barras: a barra de log 3 (0,48) medida com barras de log 2 (0,30): cabe 1,6 vez (mudança de base).
   - lg-reta: reta numérica; data-modo="eq": condição x > 2, raízes −2 e 4, a −2 é riscada; data-modo="ineq": [−2, 4] ∩ (x > 2) = ]2, 4].
   - lg-sentido: log₂ e log₁/₂ em x = 4 e x = 8: numa base a altura sobe, na outra desce.
   - lg-bases: pontos da tabela de log₂ x e de log₁/₂ x e as duas curvas, que se cruzam em (1, 0).
   - lg-monotonia: dois pontos andam devagar sobre log₂ x e log₁/₂ x; x₂ > x₁ dá altura maior numa e menor na outra.
   - lg-inversa: os pontos de y = 2^x se refletem na reta y = x e viram os de y = log₂ x.
   - lg-escala: 1, 10, 100, …, 10⁶ espremidos no eixo comum se espalham por igual no eixo dos logaritmos.
   - lg-ph: a régua do pH; o marcador anda e mostra [H⁺] = 10^(−pH): cada unidade é um fator 10.
   - lg-richter: magnitude 5 (1 bloco de energia) × magnitude 7 (1000 blocos que vão aparecendo).
   - lg-dobra: o capital × 1,2 ao ano; a barra passa de 2C entre o 3º e o 4º ano (t ≈ 3,75).
   - lg-meiavida: Q = 100·(1/2)^(t/5): metade a cada 5 anos; a reta dos 10% corta a curva em t ≈ 16,7.
   Regras do Quarks: só a tela aberta se move, lento e pequeno, nada na zona da câmera; gráficos se desenham uma vez e ficam;
   com prefers-reduced-motion (ou ao voltar um clique) a figura já aparece pronta. */
(function () {
  "use strict";
  var A = window.QuarksAnimacoes = window.QuarksAnimacoes || {};
  var NS = "http://www.w3.org/2000/svg";
  var COR = { d: "var(--d)", forte: "var(--d-forte)", roxo: "#6551D1", titulo: "#3F2FA0", cinza: "#5E5A70", grade: "#ECE8FB",
    eixo: "#7F7A99", amarelo: "#FFD10C", erro: "#C2384F", certo: "#1F9D62", lilas: "#8C7BEA", carvao: "#292B2C", clara: "#E8F0FF" };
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

  /* ---------- Plano cartesiano (cópia do de animacoes-exponencial.js) ---------- */
  function plano(svg, o) {
    var W = o.w, H = o.h, pl = o.pl === undefined ? 60 : o.pl, pr = o.pr === undefined ? 40 : o.pr,
      pt = o.pt === undefined ? 30 : o.pt, pb = o.pb === undefined ? 50 : o.pb;
    var ox = o.x || 0, oy = o.y || 0;
    var sx = (W - pl - pr) / (o.xmax - o.xmin), sy = (H - pt - pb) / (o.ymax - o.ymin);
    function X(x) { return ox + pl + (x - o.xmin) * sx; }
    function Y(y) { return oy + pt + (o.ymax - y) * sy; }
    var g = el("g", {}, svg);
    var id = "lgclip" + (++uid);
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
  function caminho(P, f, x0, x1, n) {
    n = n || 200;
    var d = "";
    for (var i = 0; i <= n; i++) {
      var x = x0 + (x1 - x0) * i / n, y = f(x);
      var Yy = Math.max(-4000, Math.min(4000, P.Y(y)));
      d += (i ? " L" : "M") + P.X(x).toFixed(1) + " " + Yy.toFixed(1);
    }
    return d;
  }
  function ponto(pai, x, y, cor, r) {
    return el("circle", { cx: x, cy: y, r: r || 10, fill: cor || COR.d, stroke: "#fff", "stroke-width": 4 }, pai);
  }
  function rotulo(pai, x, y, s, at) {
    return txt(pai, x, y, s, Object.assign({ "font-size": 26, "font-weight": 800, fill: COR.titulo, "paint-order": "stroke", stroke: "#fff", "stroke-width": 8, "stroke-linejoin": "round" }, at || {}));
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
  function riscoPronto(path) {
    var L = path.getTotalLength ? path.getTotalLength() : 2000;
    if (!L) L = 2000;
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
  /* tudo pronto (estado final), para inicia/zera e para o modo sem movimento */
  function pronto(lista) { lista.forEach(function (f) { f(1); }); }

  /* =====================================================================
     1. lg-expoente: 2^t = 10 tem solução entre 3 e 4.
     ===================================================================== */
  registra("lg-expoente", function (box) {
    var S = novoSvg(box), P = plano(S.svg, { w: S.W, h: S.H, xmin: 0, xmax: 5.2, ymin: 0, ymax: 34, dx: 1, dy: 4, ly: 8, pl: 70, pb: 56, rx: "t" });
    var faixa = el("rect", { x: P.X(3), y: P.Y(34), width: P.X(4) - P.X(3), height: P.Y(0) - P.Y(34), fill: COR.amarelo, opacity: 0 }, P.dentro);
    var curva = el("path", { d: caminho(P, function (x) { return Math.pow(2, x); }, 0, 5.05), fill: "none", stroke: COR.d, "stroke-width": 6, "stroke-linecap": "round" }, P.dentro);
    var pts = [], rots = [];
    [1, 2, 3, 4, 5].forEach(function (k) {
      pts.push(ponto(P.fora, P.X(k), P.Y(Math.pow(2, k)), COR.d, 9));
      rots.push(rotulo(P.fora, P.X(k) - 16, P.Y(Math.pow(2, k)) - 14, String(Math.pow(2, k)), { "text-anchor": "end", "font-size": 24 }));
    });
    var r10 = el("line", { x1: P.X(0), y1: P.Y(10), x2: P.X(5.2), y2: P.Y(10), stroke: COR.erro, "stroke-width": 4, "stroke-dasharray": "12 9" }, P.fora);
    var t10 = rotulo(P.fora, P.X(0) + 12, P.Y(10) - 12, "10", { fill: COR.erro });
    var xs = Math.log(10) / Math.log(2);
    var queda = el("line", { x1: P.X(xs), y1: P.Y(10), x2: P.X(xs), y2: P.Y(0), stroke: COR.titulo, "stroke-width": 3.5, "stroke-dasharray": "8 7" }, P.fora);
    var px = ponto(P.fora, P.X(xs), P.Y(10), COR.amarelo, 12);
    var tx = rotulo(P.fora, P.X(xs) + 14, P.Y(0) - 18, "t ≈ 3,32", { "font-size": 28 });
    var fCurva = riscoPronto(curva);
    var fPts = function (p) { pts.forEach(function (c, i) { c.setAttribute("opacity", p * 5 > i ? 1 : 0); rots[i].setAttribute("opacity", p * 5 > i ? 1 : 0); }); };
    var fReta = function (p) { r10.setAttribute("opacity", p); t10.setAttribute("opacity", p); };
    var fCai = function (p) { px.setAttribute("opacity", p > 0 ? 1 : 0); queda.setAttribute("y2", P.Y(10) + (P.Y(0) - P.Y(10)) * p); queda.setAttribute("opacity", p > 0 ? 1 : 0); faixa.setAttribute("opacity", .22 * p); tx.setAttribute("opacity", p); };
    var lista = [fCurva, fPts, fReta, fCai];
    return { lista: lista, inicial: function () { pronto(lista); } };
  }, function (e) {
    var l = e.lista; l[0](0); l[1](0); l[2](0); l[3](0);
    cadeia(e, [[2200, function (p) { l[0](ease(p)); }], [1600, l[1]], [400], [900, l[2]], [500], [1500, function (p) { l[3](ease(p)); }]]);
  });

  /* =====================================================================
     2. lg-troca: 2⁴ = 16  ⇄  log₂ 16 = 4.
     ===================================================================== */
  registra("lg-troca", function (box) {
    var S = novoSvg(box), svg = S.svg, W = S.W, H = S.H, cy = H / 2 + 10, k = Math.min(1, W / 860);
    function T(x, y, s, fs, cor, pai) { return txt(pai || svg, x * k, y, s, { "font-size": fs * k, "font-weight": 800, fill: cor }); }
    T(10, cy, "2", 70, COR.roxo);
    T(110, cy, "= 16", 64, COR.carvao);
    el("path", { d: "M" + 285 * k + " " + (cy - 20) + " H" + 365 * k + " M" + (365 * k - 14) + " " + (cy - 33) + " L" + 365 * k + " " + (cy - 20) + " L" + (365 * k - 14) + " " + (cy - 7), fill: "none", stroke: COR.cinza, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, svg);
    T(395, cy, "log", 64, COR.carvao);
    T(508, cy + 22, "2", 40, COR.roxo);
    T(540, cy, "16 =", 64, COR.carvao);
    var x0 = 58 * k, y0 = cy - 44, x1 = 708 * k, y1 = cy;
    var halo = el("circle", { cx: x0, cy: y0, r: 30, fill: COR.amarelo, opacity: .35 }, svg);
    var quatro = txt(svg, x0, y0, "4", { "font-size": 44 * k, "font-weight": 800, fill: COR.d });
    var leg = txt(svg, W / 2, H - 24, "o logaritmo é o expoente", { "font-size": 30, "font-weight": 700, fill: COR.titulo, "text-anchor": "middle" });
    function pos(p) {
      var q = ease(p), x = x0 + (x1 - x0) * q, y = y0 + (y1 - y0) * q - Math.sin(Math.PI * q) * 80, fs = (44 + 20 * q) * k;
      quatro.setAttribute("x", x); quatro.setAttribute("y", y); quatro.setAttribute("font-size", fs);
      halo.setAttribute("cx", x + fs * .3); halo.setAttribute("cy", y - fs * .36); halo.setAttribute("r", (26 + 10 * q) * k);
    }
    return { pos: pos, leg: leg, inicial: function () { pos(1); } };
  }, function (e) {
    if (e.direto) { e.pos(1); return; }
    e.pos(0);
    /* vai, espera, volta, espera: ciclo de 7 s */
    laco(e, function (t) {
      var u = t % 7, p;
      if (u < 2) p = u / 2; else if (u < 4) p = 1; else if (u < 5.5) p = 1 - (u - 4) / 1.5; else p = 0;
      e.pos(p);
    });
  });

  /* =====================================================================
     3. lg-napier: 16 · 128 = 2^(4+7) = 2048.
     ===================================================================== */
  registra("lg-napier", function (box) {
    var S = novoSvg(box), svg = S.svg, W = S.W;
    var cols = 2, linhas = 6, cw = (W - 20) / cols, ch = 58, y0 = 52;
    txt(svg, 20 + cw * 0 + 30, 34, "n", { "font-size": 24, "font-weight": 800, fill: COR.cinza });
    txt(svg, 20 + cw * 0 + 130, 34, "2ⁿ", { "font-size": 24, "font-weight": 800, fill: COR.cinza });
    txt(svg, 20 + cw * 1 + 30, 34, "n", { "font-size": 24, "font-weight": 800, fill: COR.cinza });
    txt(svg, 20 + cw * 1 + 130, 34, "2ⁿ", { "font-size": 24, "font-weight": 800, fill: COR.cinza });
    var cel = {};
    for (var n = 0; n <= 11; n++) {
      var c = Math.floor(n / linhas), l = n % linhas, x = 20 + c * cw, y = y0 + l * ch;
      var fundo = el("rect", { x: x, y: y, width: cw - 24, height: ch - 8, rx: 12, fill: "#fff", stroke: COR.grade, "stroke-width": 2 }, svg);
      txt(svg, x + 30, y + 36, String(n), { "font-size": 28, "font-weight": 800, fill: COR.titulo });
      txt(svg, x + 130, y + 36, String(Math.pow(2, n)).replace(/\B(?=(\d{3})+(?!\d))/g, " "), { "font-size": 28, "font-weight": 700, fill: COR.carvao });
      cel[n] = fundo;
    }
    var conta = txt(svg, W / 2, y0 + linhas * ch + 44, "4 + 7 = 11   →   16 · 128 = 2 048", { "font-size": 32, "font-weight": 800, fill: COR.forte, "text-anchor": "middle", opacity: 0 });
    function f1(p) { [4, 7].forEach(function (k) { cel[k].setAttribute("fill", p > 0 ? "#FFF4C2" : "#fff"); cel[k].setAttribute("stroke", p > 0 ? COR.amarelo : COR.grade); cel[k].setAttribute("stroke-width", p > 0 ? 4 : 2); }); }
    function f2(p) { conta.setAttribute("opacity", p); }
    function f3(p) { cel[11].setAttribute("fill", p > 0 ? "#DDF3E6" : "#fff"); cel[11].setAttribute("stroke", p > 0 ? COR.certo : COR.grade); cel[11].setAttribute("stroke-width", p > 0 ? 4 : 2); }
    var lista = [f1, f2, f3];
    return { lista: lista, inicial: function () { pronto(lista); } };
  }, function (e) {
    var l = e.lista; l[0](0); l[1](0); l[2](0);
    cadeia(e, [[700], [300, l[0]], [900], [1000, l[1]], [600], [300, l[2]]]);
  });

  /* =====================================================================
     4. lg-barras: log 3 ÷ log 2 ≈ 0,48 ÷ 0,30 = 1,6.
     ===================================================================== */
  registra("lg-barras", function (box) {
    var S = novoSvg(box), svg = S.svg, W = S.W;
    var x0 = 30, esc = (W - 120) / 0.6, h = 64;
    txt(svg, x0, 40, "log 3 ≈ 0,48", { "font-size": 28, "font-weight": 800, fill: COR.titulo });
    el("rect", { x: x0, y: 56, width: 0.48 * esc, height: h, rx: 12, fill: COR.clara, stroke: COR.d, "stroke-width": 4 }, svg);
    txt(svg, x0, 190, "log 2 ≈ 0,30", { "font-size": 28, "font-weight": 800, fill: COR.titulo });
    el("rect", { x: x0, y: 206, width: 0.30 * esc, height: h, rx: 12, fill: "none", stroke: COR.cinza, "stroke-width": 3, "stroke-dasharray": "8 6" }, svg);
    var b1 = el("rect", { x: x0, y: 206, width: 0.30 * esc, height: h, rx: 12, fill: COR.amarelo, stroke: COR.carvao, "stroke-width": 3 }, svg);
    var b2 = el("rect", { x: x0 + 0.30 * esc, y: 206, width: 0.18 * esc, height: h, rx: 12, fill: COR.amarelo, stroke: COR.carvao, "stroke-width": 3, "stroke-dasharray": "10 7" }, svg);
    var c1 = txt(svg, x0 + 0.15 * esc, 250, "1", { "font-size": 30, "font-weight": 800, fill: COR.carvao, "text-anchor": "middle" });
    var c2 = txt(svg, x0 + 0.39 * esc, 250, "0,6", { "font-size": 28, "font-weight": 800, fill: COR.carvao, "text-anchor": "middle" });
    var res = txt(svg, x0, 340, "cabe 1,6 vez:  log₂ 3 ≈ 1,6", { "font-size": 32, "font-weight": 800, fill: COR.forte });
    function f1(p) { b1.setAttribute("y", 206 - 150 * ease(p)); b1.setAttribute("opacity", p > 0 ? 1 : 0); c1.setAttribute("y", 250 - 150 * ease(p)); c1.setAttribute("opacity", p > 0 ? 1 : 0); }
    function f2(p) { b2.setAttribute("y", 206 - 150 * ease(p)); b2.setAttribute("opacity", p > 0 ? 1 : 0); c2.setAttribute("y", 250 - 150 * ease(p)); c2.setAttribute("opacity", p > 0 ? 1 : 0); }
    function f3(p) { res.setAttribute("opacity", p); }
    var lista = [f1, f2, f3];
    return { lista: lista, inicial: function () { pronto(lista); } };
  }, function (e) {
    var l = e.lista; l[0](0); l[1](0); l[2](0);
    cadeia(e, [[600], [1300, l[0]], [500], [1300, l[1]], [400], [800, l[2]]]);
  });

  /* =====================================================================
     5. lg-reta: condição × raízes (eq) ou interseção de intervalos (ineq).
     ===================================================================== */
  registra("lg-reta", function (box) {
    var S = novoSvg(box), svg = S.svg, W = S.W, modo = cfg(box, "modo", "eq");
    var a = -4, b = 7, x0 = 40, x1 = W - 40;
    function X(v) { return x0 + (v - a) / (b - a) * (x1 - x0); }
    function reta(y, rot) {
      el("line", { x1: x0 - 10, y1: y, x2: x1 + 10, y2: y, stroke: COR.eixo, "stroke-width": 3.5 }, svg);
      for (var v = a; v <= b; v++) { el("line", { x1: X(v), y1: y - 8, x2: X(v), y2: y + 8, stroke: COR.eixo, "stroke-width": 3 }, svg); }
      [-2, 0, 2, 4].forEach(function (v) { txt(svg, X(v), y + 38, fmt(v), { "font-size": 24, "font-weight": 700, fill: COR.cinza, "text-anchor": "middle" }); });
      txt(svg, x0 - 10, y - 40, rot, { "font-size": 24, "font-weight": 800, fill: COR.titulo });
    }
    var lista = [];
    if (modo === "eq") {
      reta(110, "condição: x > 2");
      var cond = el("line", { x1: X(2), y1: 110, x2: X(7), y2: 110, stroke: COR.d, "stroke-width": 10, "stroke-linecap": "round" }, svg);
      var aberto = el("circle", { cx: X(2), cy: 110, r: 11, fill: "#fff", stroke: COR.d, "stroke-width": 5 }, svg);
      reta(280, "raízes da equação do 2º grau");
      var rm = ponto(svg, X(-2), 280, COR.erro, 12), r4 = ponto(svg, X(4), 280, COR.certo, 12);
      var xis = el("path", { d: "M" + (X(-2) - 18) + " 262 L" + (X(-2) + 18) + " 298 M" + (X(-2) + 18) + " 262 L" + (X(-2) - 18) + " 298", stroke: COR.erro, "stroke-width": 7, "stroke-linecap": "round" }, svg);
      var ok = txt(svg, X(4) + 60, 240, "S = {4}", { "font-size": 30, "font-weight": 800, fill: COR.certo, "text-anchor": "middle" });
      lista = [function (p) { cond.setAttribute("opacity", p); aberto.setAttribute("opacity", p); },
        function (p) { rm.setAttribute("opacity", p); r4.setAttribute("opacity", p); },
        function (p) { xis.setAttribute("opacity", p); ok.setAttribute("opacity", p); }];
    } else {
      reta(70, "condição: x > 2");
      var c1 = el("line", { x1: X(2), y1: 70, x2: X(7), y2: 70, stroke: COR.d, "stroke-width": 10, "stroke-linecap": "round" }, svg);
      var o1 = el("circle", { cx: X(2), cy: 70, r: 11, fill: "#fff", stroke: COR.d, "stroke-width": 5 }, svg);
      reta(220, "desigualdade: −2 ≤ x ≤ 4");
      var c2 = el("line", { x1: X(-2), y1: 220, x2: X(4), y2: 220, stroke: COR.lilas, "stroke-width": 10, "stroke-linecap": "round" }, svg);
      var f2a = el("circle", { cx: X(-2), cy: 220, r: 11, fill: COR.lilas, stroke: COR.lilas, "stroke-width": 5 }, svg);
      var f2b = el("circle", { cx: X(4), cy: 220, r: 11, fill: COR.lilas, stroke: COR.lilas, "stroke-width": 5 }, svg);
      reta(360, "interseção");
      var c3 = el("line", { x1: X(2), y1: 360, x2: X(4), y2: 360, stroke: COR.certo, "stroke-width": 12, "stroke-linecap": "round" }, svg);
      var a3 = el("circle", { cx: X(2), cy: 360, r: 11, fill: "#fff", stroke: COR.certo, "stroke-width": 5 }, svg);
      var b3 = el("circle", { cx: X(4), cy: 360, r: 11, fill: COR.certo, stroke: COR.certo, "stroke-width": 5 }, svg);
      var tr = txt(svg, X(4) + 70, 342, "]2, 4]", { "font-size": 30, "font-weight": 800, fill: COR.certo, "text-anchor": "middle" });
      lista = [function (p) { [c1, o1].forEach(function (n) { n.setAttribute("opacity", p); }); },
        function (p) { [c2, f2a, f2b].forEach(function (n) { n.setAttribute("opacity", p); }); },
        function (p) { [c3, a3, b3, tr].forEach(function (n) { n.setAttribute("opacity", p); }); }];
    }
    return { lista: lista, inicial: function () { pronto(lista); } };
  }, function (e) {
    var l = e.lista; l.forEach(function (f) { f(0); });
    cadeia(e, [[400], [800, l[0]], [800], [800, l[1]], [900], [800, l[2]]]);
  });

  /* =====================================================================
     6. lg-sentido: em x = 4 e x = 8, log₂ sobe (2 → 3) e log₁/₂ desce (−2 → −3).
     ===================================================================== */
  registra("lg-sentido", function (box) {
    var S = novoSvg(box), P = plano(S.svg, { w: S.W, h: S.H, xmin: 0, xmax: 9, ymin: -3.6, ymax: 3.6, dx: 1, dy: 1, lx: 2, pl: 60, pb: 40, pt: 30 });
    var f2 = function (x) { return Math.log(x) / Math.log(2); }, fm = function (x) { return -f2(x); };
    var c1 = el("path", { d: caminho(P, f2, 0.08, 9), fill: "none", stroke: COR.d, "stroke-width": 5 }, P.dentro);
    var c2 = el("path", { d: caminho(P, fm, 0.08, 9), fill: "none", stroke: COR.lilas, "stroke-width": 5 }, P.dentro);
    rotulo(P.fora, P.X(8.6), P.Y(f2(8.6)) - 16, "log₂ x", { "text-anchor": "end", fill: COR.forte });
    rotulo(P.fora, P.X(8.6), P.Y(fm(8.6)) + 36, "log₁/₂ x", { "text-anchor": "end", fill: COR.roxo });
    var g = el("g", {}, P.fora), itens = [];
    [4, 8].forEach(function (x, i) {
      var cor = i ? COR.erro : COR.certo, gg = el("g", {}, g);
      el("line", { x1: P.X(x), y1: P.Y(f2(x)), x2: P.X(x), y2: P.Y(fm(x)), stroke: cor, "stroke-width": 3, "stroke-dasharray": "8 7" }, gg);
      ponto(gg, P.X(x), P.Y(f2(x)), COR.d, 10); ponto(gg, P.X(x), P.Y(fm(x)), COR.lilas, 10);
      rotulo(gg, P.X(x) + 14, P.Y(f2(x)) + 32, fmt(f2(x)), { "font-size": 24 });
      rotulo(gg, P.X(x) + 14, P.Y(fm(x)) - 12, fmt(fm(x)), { "font-size": 24 });
      itens.push(gg);
    });
    var lista = [riscoPronto(c1), riscoPronto(c2), function (p) { itens[0].setAttribute("opacity", p); }, function (p) { itens[1].setAttribute("opacity", p); }];
    return { lista: lista, inicial: function () { pronto(lista); } };
  }, function (e) {
    var l = e.lista; l.forEach(function (f) { f(0); });
    cadeia(e, [[1600, function (p) { l[0](ease(p)); l[1](ease(p)); }], [400], [600, l[2]], [700], [600, l[3]]]);
  });

  /* =====================================================================
     7. lg-bases: pontos da tabela e as curvas log₂ x e log₁/₂ x.
     ===================================================================== */
  registra("lg-bases", function (box) {
    var S = novoSvg(box), P = plano(S.svg, { w: S.W, h: S.H, xmin: 0, xmax: 8.6, ymin: -3.4, ymax: 3.4, dx: 1, dy: 1, lx: 1, pl: 56, pb: 40, pt: 30, fs: 20 });
    var f2 = function (x) { return Math.log(x) / Math.log(2); }, fm = function (x) { return -f2(x); };
    var xs = [0.25, 0.5, 1, 2, 4, 8];
    var p2 = xs.map(function (x) { return ponto(P.fora, P.X(x), P.Y(f2(x)), COR.d, 9); });
    var pm = xs.map(function (x) { return ponto(P.fora, P.X(x), P.Y(fm(x)), COR.lilas, 9); });
    var c1 = el("path", { d: caminho(P, f2, 0.09, 8.6), fill: "none", stroke: COR.d, "stroke-width": 5 }, P.dentro);
    var c2 = el("path", { d: caminho(P, fm, 0.09, 8.6), fill: "none", stroke: COR.lilas, "stroke-width": 5 }, P.dentro);
    var r1 = rotulo(P.fora, P.X(8.5), P.Y(3) - 22, "log₂ x", { "text-anchor": "end", fill: COR.forte });
    var r2 = rotulo(P.fora, P.X(8.5), P.Y(-3) + 30, "log₁/₂ x", { "text-anchor": "end", fill: COR.roxo });
    var um = el("circle", { cx: P.X(1), cy: P.Y(0), r: 20, fill: "none", stroke: COR.amarelo, "stroke-width": 6 }, P.fora);
    var tum = rotulo(P.fora, P.X(1) + 22, P.Y(0) + 40, "(1, 0)", { "font-size": 24 });
    var lista = [function (p) { p2.forEach(function (c, i) { c.setAttribute("opacity", p * 6 > i ? 1 : 0); }); },
      riscoPronto(c1), function (p) { r1.setAttribute("opacity", p); },
      function (p) { pm.forEach(function (c, i) { c.setAttribute("opacity", p * 6 > i ? 1 : 0); }); },
      riscoPronto(c2), function (p) { r2.setAttribute("opacity", p); },
      function (p) { um.setAttribute("opacity", p); tum.setAttribute("opacity", p); }];
    return { lista: lista, inicial: function () { pronto(lista); } };
  }, function (e) {
    var l = e.lista; l.forEach(function (f) { f(0); });
    cadeia(e, [[1500, l[0]], [1500, function (p) { l[1](ease(p)); }], [300, l[2]], [500], [1500, l[3]], [1500, function (p) { l[4](ease(p)); }], [300, l[5]], [400], [700, l[6]]]);
  });

  /* =====================================================================
     8. lg-monotonia: x₂ anda; com base 2 a altura acompanha, com base 1/2 vai ao contrário.
     ===================================================================== */
  registra("lg-monotonia", function (box) {
    var S = novoSvg(box), P = plano(S.svg, { w: S.W, h: S.H, xmin: 0, xmax: 8.6, ymin: -3.4, ymax: 3.4, dx: 1, dy: 1, lx: 2, pl: 56, pb: 40, pt: 30, fs: 20 });
    var f2 = function (x) { return Math.log(x) / Math.log(2); }, fm = function (x) { return -f2(x); };
    el("path", { d: caminho(P, f2, 0.09, 8.6), fill: "none", stroke: COR.d, "stroke-width": 5 }, P.dentro);
    el("path", { d: caminho(P, fm, 0.09, 8.6), fill: "none", stroke: COR.lilas, "stroke-width": 5 }, P.dentro);
    rotulo(P.fora, P.X(8.5), P.Y(3) - 6, "b = 2", { "text-anchor": "end", fill: COR.forte });
    rotulo(P.fora, P.X(8.5), P.Y(-3) + 30, "b = 1/2", { "text-anchor": "end", fill: COR.roxo });
    var x1 = 2;
    var g1 = el("g", {}, P.fora);
    el("line", { x1: P.X(x1), y1: P.Y(f2(x1)), x2: P.X(x1), y2: P.Y(fm(x1)), stroke: COR.cinza, "stroke-width": 2.5, "stroke-dasharray": "6 6" }, g1);
    ponto(g1, P.X(x1), P.Y(f2(x1)), COR.d, 9); ponto(g1, P.X(x1), P.Y(fm(x1)), COR.lilas, 9);
    txt(g1, P.X(x1), P.Y(0) + 36, "x₁", { "font-size": 26, "font-weight": 800, fill: COR.titulo, "text-anchor": "middle", "font-style": "italic" });
    var lin = el("line", { stroke: COR.cinza, "stroke-width": 2.5, "stroke-dasharray": "6 6" }, P.fora);
    var a = ponto(P.fora, 0, 0, COR.amarelo, 11), b = ponto(P.fora, 0, 0, COR.amarelo, 11);
    var tx = txt(P.fora, 0, P.Y(0) + 36, "x₂", { "font-size": 26, "font-weight": 800, fill: COR.erro, "text-anchor": "middle", "font-style": "italic" });
    function pos(x) {
      lin.setAttribute("x1", P.X(x)); lin.setAttribute("x2", P.X(x)); lin.setAttribute("y1", P.Y(f2(x))); lin.setAttribute("y2", P.Y(fm(x)));
      a.setAttribute("cx", P.X(x)); a.setAttribute("cy", P.Y(f2(x))); b.setAttribute("cx", P.X(x)); b.setAttribute("cy", P.Y(fm(x)));
      tx.setAttribute("x", P.X(x));
    }
    return { pos: pos, inicial: function () { pos(6); } };
  }, function (e) {
    if (e.direto) { e.pos(6); return; }
    /* x₂ vai de 3 a 7,5 e volta, ciclo de 7 s */
    laco(e, function (t) { var u = (1 - Math.cos(2 * Math.PI * t / 7)) / 2; e.pos(3 + 4.5 * u); });
  });

  /* =====================================================================
     9. lg-inversa: reflexo na reta y = x.
     ===================================================================== */
  registra("lg-inversa", function (box) {
    var S = novoSvg(box), P = plano(S.svg, { w: S.W, h: S.H, xmin: -1.5, xmax: 6, ymin: -1.5, ymax: 6, dx: 1, dy: 1, lx: 2, ly: 2, pl: 50, pb: 40, pt: 30, fs: 20 });
    var reta = el("line", { x1: P.X(-1.5), y1: P.Y(-1.5), x2: P.X(6), y2: P.Y(6), stroke: COR.cinza, "stroke-width": 3, "stroke-dasharray": "10 8" }, P.dentro);
    rotulo(P.fora, P.X(5.8), P.Y(5.8) + 34, "y = x", { "text-anchor": "end", fill: COR.cinza, "font-size": 24 });
    var exp = el("path", { d: caminho(P, function (x) { return Math.pow(2, x); }, -1.5, 2.6), fill: "none", stroke: COR.lilas, "stroke-width": 5 }, P.dentro);
    var lg = el("path", { d: caminho(P, function (x) { return Math.log(x) / Math.log(2); }, 0.33, 6), fill: "none", stroke: COR.d, "stroke-width": 5 }, P.dentro);
    var re = rotulo(P.fora, P.X(2.5) - 12, P.Y(5.6), "y = 2ˣ", { "text-anchor": "end", fill: COR.roxo });
    var rl = rotulo(P.fora, P.X(6), P.Y(2.6) - 18, "y = log₂ x", { "text-anchor": "end", fill: COR.forte });
    var pares = [[-1, 0.5], [0, 1], [1, 2], [2, 4]];
    var pts = pares.map(function (q) { return ponto(P.fora, P.X(q[0]), P.Y(q[1]), COR.amarelo, 10); });
    var fExp = riscoPronto(exp), fLg = riscoPronto(lg);
    function fRef(p) {
      var q = ease(p);
      pts.forEach(function (c, i) {
        var a = pares[i][0], b = pares[i][1];
        c.setAttribute("cx", P.X(a + (b - a) * q)); c.setAttribute("cy", P.Y(b + (a - b) * q));
      });
    }
    var lista = [function (p) { fExp(p); re.setAttribute("opacity", p); pts.forEach(function (c) { c.setAttribute("opacity", p > .9 ? 1 : 0); }); }, fRef,
      function (p) { fLg(p); rl.setAttribute("opacity", p); }];
    return { lista: lista, inicial: function () { pronto(lista); } };
  }, function (e) {
    var l = e.lista; l.forEach(function (f) { f(0); });
    cadeia(e, [[1600, function (p) { l[0](ease(p)); }], [500], [2400, l[1]], [300], [1500, function (p) { l[2](ease(p)); }]]);
  });

  /* =====================================================================
     10. lg-escala: do eixo comum (tudo espremido) para o eixo dos logaritmos (espaçado por igual).
     ===================================================================== */
  registra("lg-escala", function (box) {
    var S = novoSvg(box), svg = S.svg, W = S.W, x0 = 40, x1 = W - 60, y = 150;
    el("line", { x1: x0, y1: y, x2: x1 + 20, y2: y, stroke: COR.eixo, "stroke-width": 4 }, svg);
    var titulo = txt(svg, x0, 50, "eixo comum: de 0 a 1 000 000", { "font-size": 28, "font-weight": 800, fill: COR.titulo });
    var vals = [1, 10, 100, 1000, 10000, 100000, 1000000], nomes = ["1", "10", "10²", "10³", "10⁴", "10⁵", "10⁶"];
    var itens = vals.map(function (v, i) {
      var g = el("g", {}, svg);
      el("line", { x1: 0, y1: -14, x2: 0, y2: 14, stroke: COR.d, "stroke-width": 5 }, g);
      ponto(g, 0, 0, COR.d, 8);
      var t = txt(g, 0, -28, nomes[i], { "font-size": 26, "font-weight": 800, fill: COR.titulo, "text-anchor": "middle" });
      var lgt = txt(g, 0, 52, String(i), { "font-size": 26, "font-weight": 800, fill: COR.certo, "text-anchor": "middle" });
      return { g: g, t: t, lgt: lgt, lin: x0 + v / 1e6 * (x1 - x0), log: x0 + i / 6 * (x1 - x0) };
    });
    var leg = txt(svg, x0, 260, "no eixo dos logaritmos, cada passo é um fator 10", { "font-size": 28, "font-weight": 800, fill: COR.certo });
    function f(p) {
      var q = ease(p);
      itens.forEach(function (it, i) {
        var x = it.lin + (it.log - it.lin) * q;
        it.g.setAttribute("transform", "translate(" + x + " " + y + ")");
        it.t.setAttribute("opacity", i >= 5 || q > .5 ? 1 : 0.25 + q);
        it.lgt.setAttribute("opacity", q);
      });
      leg.setAttribute("opacity", q);
      titulo.textContent = q > .5 ? "eixo dos logaritmos: log 1 = 0, log 10 = 1, …" : "eixo comum: de 0 a 1 000 000";
    }
    return { f: f, inicial: function () { f(1); } };
  }, function (e) {
    e.f(0);
    cadeia(e, [[1800], [2600, e.f]]);
  });

  /* =====================================================================
     11. lg-ph: régua do pH; o marcador anda e mostra [H⁺] = 10^(−pH).
     ===================================================================== */
  registra("lg-ph", function (box) {
    var S = novoSvg(box), svg = S.svg, W = S.W, x0 = 30, x1 = W - 30, y = 90, h = 50;
    var id = "lgph" + (++uid), defs = el("defs", {}, svg), gr = el("linearGradient", { id: id }, defs);
    [["0", "#E0484F"], [".35", "#F2B03A"], [".5", "#3CB371"], [".75", "#4E79D8"], ["1", "#6A3FB5"]].forEach(function (s) { el("stop", { offset: s[0], "stop-color": s[1] }, gr); });
    el("rect", { x: x0, y: y, width: x1 - x0, height: h, rx: 16, fill: "url(#" + id + ")" }, svg);
    function X(ph) { return x0 + ph / 14 * (x1 - x0); }
    for (var k = 0; k <= 14; k += 1) {
      el("line", { x1: X(k), y1: y + h, x2: X(k), y2: y + h + 10, stroke: COR.eixo, "stroke-width": 2.5 }, svg);
      if (k % 2 === 0) txt(svg, X(k), y + h + 36, String(k), { "font-size": 22, "font-weight": 700, fill: COR.cinza, "text-anchor": "middle" });
    }
    txt(svg, x0, y - 22, "mais ácido", { "font-size": 22, "font-weight": 800, fill: "#C2384F" });
    txt(svg, x1, y - 22, "mais básico", { "font-size": 22, "font-weight": 800, fill: "#6A3FB5", "text-anchor": "end" });
    var m = el("path", { d: "", fill: COR.carvao }, svg);
    var tp = txt(svg, 0, y + h + 84, "", { "font-size": 30, "font-weight": 800, fill: COR.titulo, "text-anchor": "middle" });
    var th = txt(svg, 0, y + h + 124, "", { "font-size": 28, "font-weight": 700, fill: COR.carvao, "text-anchor": "middle" });
    function pos(ph) {
      var x = X(ph);
      m.setAttribute("d", "M" + (x - 14) + " " + (y - 4) + " L" + (x + 14) + " " + (y - 4) + " L" + x + " " + (y + 18) + " Z");
      var cx = Math.max(x0 + 150, Math.min(x1 - 150, x));
      tp.setAttribute("x", cx); th.setAttribute("x", cx);
      var n = Math.round(ph);
      tp.textContent = "pH " + n;
      th.textContent = "[H⁺] = 10" + ("⁻" + String(n).split("").map(function (c) { return "⁰¹²³⁴⁵⁶⁷⁸⁹"[+c]; }).join("")) + " mol/L";
    }
    return { pos: pos, inicial: function () { pos(3); } };
  }, function (e) {
    if (e.direto) { e.pos(3); return; }
    /* anda de pH 2 a pH 6 em degraus de uma unidade, devagar, e volta: ciclo de 7 s */
    laco(e, function (t) { var u = t % 7, k = u < 3.5 ? Math.floor(2 + u / 0.875) : Math.floor(6 - (u - 3.5) / 0.875); e.pos(Math.max(2, Math.min(6, k))); });
  });

  /* =====================================================================
     12. lg-richter: magnitude 5 (1 bloco) × magnitude 7 (1000 blocos).
     ===================================================================== */
  registra("lg-richter", function (box) {
    var S = novoSvg(box), svg = S.svg, W = S.W, H = S.H;
    txt(svg, 20, 40, "magnitude 5", { "font-size": 28, "font-weight": 800, fill: COR.titulo });
    el("rect", { x: 20, y: 62, width: 12, height: 12, fill: COR.d }, svg);
    txt(svg, 44, 74, "1 unidade de energia", { "font-size": 22, fill: COR.cinza, "font-weight": 700 });
    txt(svg, 20, 128, "magnitude 7", { "font-size": 28, "font-weight": 800, fill: COR.titulo });
    var cols = 50, lado = Math.min(12, (W - 40) / cols - 2), passo = lado + 2.4, y0 = 146, blocos = [];
    var g = el("g", {}, svg);
    for (var i = 0; i < 1000; i++) {
      var c = i % cols, l = Math.floor(i / cols);
      blocos.push(el("rect", { x: 20 + c * passo, y: y0 + l * passo, width: lado, height: lado, fill: COR.erro, opacity: 0 }, g));
    }
    var cont = txt(svg, 200, 128, "", { "font-size": 26, "font-weight": 800, fill: COR.erro });
    function f(p) {
      var n = Math.round(1000 * p);
      for (var i = 0; i < 1000; i++) blocos[i].setAttribute("opacity", i < n ? 1 : 0);
      cont.textContent = n + (n === 1000 ? " unidades: 10³ vezes mais" : " unidades");
    }
    return { f: f, inicial: function () { f(1); } };
  }, function (e) {
    e.f(0);
    cadeia(e, [[600], [4200, e.f]]);
  });

  /* =====================================================================
     13. lg-dobra: C · 1,2^t passa de 2C entre o 3º e o 4º ano.
     ===================================================================== */
  registra("lg-dobra", function (box) {
    var S = novoSvg(box), P = plano(S.svg, { w: S.W, h: S.H, xmin: 0, xmax: 6.3, ymin: 0, ymax: 2.8, dx: 1, dy: 0.5, pl: 70, pb: 50, pt: 30, rx: "t", ry: "M", numeros: false });
    var o = 0.6; /* o ano k fica em x = k + o, para a barra do ano 0 não cobrir o eixo */
    txt(P.nums, P.X(0) - 14, P.Y(1) + 8, "C", { "text-anchor": "end", "font-size": 24, fill: COR.cinza, "font-weight": 700 });
    txt(P.nums, P.X(0) - 14, P.Y(2) + 8, "2C", { "text-anchor": "end", "font-size": 24, fill: COR.erro, "font-weight": 700 });
    var barras = [];
    for (var k = 0; k <= 5; k++) {
      var v = Math.pow(1.2, k), w = (P.X(1) - P.X(0)) * 0.5, cx = P.X(k + o);
      txt(P.nums, cx, P.Y(0) + 34, String(k), { "text-anchor": "middle", "font-size": 22, fill: COR.cinza, "font-weight": 700 });
      var r = el("rect", { x: cx - w / 2, y: P.Y(v), width: w, height: P.Y(0) - P.Y(v), rx: 8, fill: v >= 2 ? COR.amarelo : COR.clara, stroke: COR.d, "stroke-width": 3 }, P.fora);
      var t = rotulo(P.fora, cx, P.Y(v) - 10, fmt(v, 2), { "text-anchor": "middle", "font-size": 20 });
      barras.push([r, t]);
    }
    txt(P.nums, P.X(6.3) - 4, P.Y(0) + 34, "anos", { "text-anchor": "end", "font-size": 20, fill: COR.cinza, "font-weight": 700 });
    var linha = el("line", { x1: P.X(0), y1: P.Y(2), x2: P.X(6.3), y2: P.Y(2), stroke: COR.erro, "stroke-width": 4, "stroke-dasharray": "12 9" }, P.fora);
    var xm = P.X(3.75 + o);
    var marca = el("line", { x1: xm, y1: P.Y(2), x2: xm, y2: P.Y(0), stroke: COR.titulo, "stroke-width": 3.5, "stroke-dasharray": "7 7" }, P.fora);
    var tm = rotulo(P.fora, xm - 10, P.Y(2) - 14, "t ≈ 3,75", { "text-anchor": "end", "font-size": 26 });
    var lista = [function (p) { barras.forEach(function (b, i) { var op = p * 6 > i ? 1 : 0; b[0].setAttribute("opacity", op); b[1].setAttribute("opacity", op); }); },
      function (p) { linha.setAttribute("opacity", p); }, function (p) { marca.setAttribute("opacity", p); tm.setAttribute("opacity", p); }];
    return { lista: lista, inicial: function () { pronto(lista); } };
  }, function (e) {
    var l = e.lista; l.forEach(function (f) { f(0); });
    cadeia(e, [[3000, l[0]], [400], [700, l[1]], [600], [800, l[2]]]);
  });

  /* =====================================================================
     14. lg-meiavida: Q = 100 · (1/2)^(t/5); 10% em t ≈ 16,7.
     ===================================================================== */
  registra("lg-meiavida", function (box) {
    var S = novoSvg(box), P = plano(S.svg, { w: S.W, h: S.H, xmin: 0, xmax: 26, ymin: 0, ymax: 105, dx: 5, dy: 25, pl: 70, pb: 50, pt: 30, rx: "t", ry: "Q (%)" });
    var f = function (t) { return 100 * Math.pow(0.5, t / 5); };
    var c = el("path", { d: caminho(P, f, 0, 26), fill: "none", stroke: COR.d, "stroke-width": 5 }, P.dentro);
    var pts = [0, 5, 10, 15, 20].map(function (t) { return [ponto(P.fora, P.X(t), P.Y(f(t)), COR.d, 9), rotulo(P.fora, P.X(t) + 12, P.Y(f(t)) - 12, t ? fmt(f(t), 2) : "", { "font-size": 20 })]; });
    var dez = el("line", { x1: P.X(0), y1: P.Y(10), x2: P.X(26), y2: P.Y(10), stroke: COR.erro, "stroke-width": 4, "stroke-dasharray": "12 9" }, P.fora);
    var t10 = rotulo(P.fora, P.X(0) + 10, P.Y(10) - 10, "10%", { fill: COR.erro, "font-size": 22 });
    var tt = 5 / 0.30;
    var cai = el("line", { x1: P.X(tt), y1: P.Y(10), x2: P.X(tt), y2: P.Y(0), stroke: COR.titulo, "stroke-width": 3.5, "stroke-dasharray": "7 7" }, P.fora);
    var pc = ponto(P.fora, P.X(tt), P.Y(10), COR.amarelo, 11);
    var tc = rotulo(P.fora, P.X(tt), P.Y(0) + 64, "t ≈ 16,7 anos", { "font-size": 26, "text-anchor": "middle" });
    var fc = riscoPronto(c);
    var lista = [function (p) { fc(p); pts.forEach(function (q, i) { var o = p * 5 > i ? 1 : 0; q[0].setAttribute("opacity", o); q[1].setAttribute("opacity", o); }); },
      function (p) { dez.setAttribute("opacity", p); t10.setAttribute("opacity", p); },
      function (p) { cai.setAttribute("opacity", p); pc.setAttribute("opacity", p); tc.setAttribute("opacity", p); }];
    return { lista: lista, inicial: function () { pronto(lista); } };
  }, function (e) {
    var l = e.lista; l.forEach(function (f) { f(0); });
    cadeia(e, [[3000, l[0]], [400], [700, l[1]], [600], [900, l[2]]]);
  });
})();
