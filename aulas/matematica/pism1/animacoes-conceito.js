/* Animações de Conceito de função (Matemática, PISM I).
   O ponto que anda até o seu endereço no plano, o ônibus a 80 km/h que desenha d = 80t, as flechas de A para B,
   a máquina f(x), a reta vertical que varre o plano, as "sombras" do gráfico nos eixos (domínio e imagem),
   o ponto que percorre o gráfico mostrando o sinal ou o crescimento, e o plotador cf-figura (cópia adaptada do fn-figura do IF).
   Regras do Quarks: só a tela aberta se move, lento e pequeno, nada na zona da câmera; com prefers-reduced-motion
   (ou ao voltar um clique) a figura já aparece pronta. Cada animação: window.QuarksAnimacoes[nome] = {inicia, roda, zera}. */
(function () {
  "use strict";
  var A = window.QuarksAnimacoes = window.QuarksAnimacoes || {};
  var NS = "http://www.w3.org/2000/svg";
  var COR = { d: "var(--d)", forte: "var(--d-forte)", roxo: "#6551D1", titulo: "#3F2FA0", cinza: "#5E5A70", grade: "#ECE8FB",
    eixo: "#7F7A99", amarelo: "#FFD10C", erro: "#C2384F", certo: "#1F9D62", lilas: "#8C7BEA", carvao: "#292B2C",
    azulClaro: "#DCE7FF", amareloClaro: "#FFF1B8" };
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
  function json(box, nome) { try { return JSON.parse(box.getAttribute(nome) || "{}"); } catch (err) { return {}; } }

  /* ---------- Plano cartesiano ---------- */
  function plano(svg, o) {
    var W = o.w, H = o.h, pl = o.pl === undefined ? 60 : o.pl, pr = o.pr === undefined ? 40 : o.pr,
      pt = o.pt === undefined ? 30 : o.pt, pb = o.pb === undefined ? 50 : o.pb;
    var ox = o.x || 0, oy = o.y || 0;
    var sx = (W - pl - pr) / (o.xmax - o.xmin), sy = (H - pt - pb) / (o.ymax - o.ymin);
    function X(x) { return ox + pl + (x - o.xmin) * sx; }
    function Y(y) { return oy + pt + (o.ymax - y) * sy; }
    var g = el("g", {}, svg);
    var id = "cfclip" + (++uid);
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
    return { g: g, X: X, Y: Y, sx: sx, sy: sy, o: o, dentro: dentro, fora: fora, nums: nums, defs: defs };
  }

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
  function poli(P, pts) { return pts.map(function (p, i) { return (i ? "L" : "M") + P.X(p[0]).toFixed(1) + " " + P.Y(p[1]).toFixed(1); }).join(" "); }
  function trechos(pts) {
    return function (x) {
      for (var i = 0; i < pts.length - 1; i++) {
        var a = pts[i], b = pts[i + 1];
        if (x >= a[0] - 1e-9 && x <= b[0] + 1e-9) return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]);
      }
      return x < pts[0][0] ? pts[0][1] : pts[pts.length - 1][1];
    };
  }
  function ponto(pai, x, y, cor, r, vazia) {
    return el("circle", vazia ? { cx: x, cy: y, r: (r || 11) - 1, fill: "#fff", stroke: cor || COR.d, "stroke-width": 5 }
      : { cx: x, cy: y, r: r || 11, fill: cor || COR.d, stroke: "#fff", "stroke-width": 4 }, pai);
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
    path.style.strokeDasharray = L + " " + L;
    path.style.strokeDashoffset = L;
    return function (p) { path.style.strokeDashoffset = L * (1 - p); };
  }
  function op(node, v) { node.setAttribute("opacity", v); }

  function novoSvg(box) {
    box.innerHTML = "";
    var W = box.offsetWidth || +(box.getAttribute("data-w") || 860), H = box.offsetHeight || +(box.getAttribute("data-h") || 600);
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, width: W, height: H, style: "overflow:visible;font-family:" + FONTE }, box);
    return { svg: svg, W: W, H: H };
  }

  /* monta(box) desenha a figura pronta; e.inicial() põe o estado de antes da animação; roda(e) anima. */
  function registra(nome, monta, roda) {
    A[nome] = {
      inicia: function (box) { var e = monta(box); e.box = box; box._estado = e; if (e.inicial) e.inicial(); },
      zera: function (box) { var e = monta(box); e.box = box; box._estado = e; if (e.inicial) e.inicial(); },
      roda: function (box, voltando) {
        var e = monta(box); e.box = box; box._estado = e;
        e.direto = !!voltando || reduz();
        if (e.inicial && !e.direto) e.inicial();
        roda(e);
      }
    };
  }

  /* =====================================================================
     1. cf-plano: cada ponto anda da origem até o seu endereço (x primeiro, y depois). data-pontos "P:5:4;A:-3:2"
     ===================================================================== */
  registra("cf-plano", function (box) {
    var b = novoSvg(box), o = json(box, "data-q");
    var P = plano(b.svg, Object.assign({ w: b.W, h: b.H, xmin: -6, xmax: 6, ymin: -5, ymax: 5, pl: 30, pr: 40, pt: 40, pb: 20 }, o));
    var quad = el("g", { "font-size": 28, "font-weight": 800, fill: COR.lilas, "font-family": FONTE, "text-anchor": "middle" }, P.g);
    if (box.getAttribute("data-quadrantes") !== "nao") {
      var qx = (o.xmax || 6) * .6, qy = (o.ymax || 5) * .82;
      txt(quad, P.X(qx), P.Y(qy), "1º quadrante"); txt(quad, P.X(-qx), P.Y(qy), "2º quadrante");
      txt(quad, P.X(-qx), P.Y(-qy), "3º quadrante"); txt(quad, P.X(qx), P.Y(-qy), "4º quadrante");
    }
    var lista = (box.getAttribute("data-pontos") || "P:5:4").split(";").map(function (s) { var p = s.split(":"); return { n: p[0], x: +p[1], y: +p[2] }; });
    ponto(P.g, P.X(0), P.Y(0), COR.amarelo, 9);
    rotulo(P.g, P.X(0) - 14, P.Y(0) + 32, "O", { "text-anchor": "end", "font-size": 26 });
    var camada = el("g", {}, P.g), itens = [];
    lista.forEach(function (p) {
      var trilha = el("path", { d: "M" + P.X(0) + " " + P.Y(0) + " L" + P.X(p.x) + " " + P.Y(0) + " L" + P.X(p.x) + " " + P.Y(p.y),
        fill: "none", stroke: COR.lilas, "stroke-width": 4, "stroke-dasharray": "10 9", "stroke-linecap": "round" }, camada);
      var bola = el("circle", { cx: P.X(p.x), cy: P.Y(p.y), r: 10, fill: COR.d, opacity: 0 }, camada);
      var g = el("g", {}, camada);
      ponto(g, P.X(p.x), P.Y(p.y), COR.d, 12);
      var dir = p.x < 0 || (p.x === 0 && p.n === "") ? -1 : 1;
      rotulo(g, P.X(p.x) + 18 * dir, P.Y(p.y) - 16, p.n + "(" + fmt(p.x) + ", " + fmt(p.y) + ")", { "font-size": 28, "text-anchor": dir < 0 ? "end" : "start" });
      itens.push({ p: p, trilha: trilha, bola: bola, g: g });
    });
    return { P: P, quad: quad, itens: itens, inicial: function () { op(quad, 0); itens.forEach(function (it) { op(it.trilha, 0); op(it.g, 0); }); } };
  }, function (e) {
    var P = e.P, passos = [];
    e.itens.forEach(function (it) {
      var p = it.p;
      passos.push([1, function () { op(it.trilha, .9); op(it.bola, 1); it.bola.setAttribute("cx", P.X(0)); it.bola.setAttribute("cy", P.Y(0)); }]);
      passos.push([p.x === 0 ? 1 : 900, function (k) { it.bola.setAttribute("cx", P.X(p.x * ease(k))); }]);
      passos.push([p.y === 0 ? 1 : 900, function (k) { it.bola.setAttribute("cy", P.Y(p.y * ease(k))); }]);
      passos.push([400, function (k) { op(it.g, k); op(it.bola, 1 - k); }]);
      passos.push([300, null]);
    });
    passos.push([900, function (k) { op(e.quad, k); }]);
    cadeia(e, passos);
  });

  /* =====================================================================
     2. cf-onibus: o ônibus a 80 km/h anda pela estrada e o ponto (t, d) desenha a reta d = 80t
     ===================================================================== */
  registra("cf-onibus", function (box) {
    var b = novoSvg(box), s = b.svg, W = b.W;
    var estr = 120, x0 = 70, x1 = W - 60;
    el("rect", { x: x0 - 30, y: estr - 6, width: x1 - x0 + 60, height: 40, rx: 20, fill: "#E9E6F5" }, s);
    el("line", { x1: x0 - 20, y1: estr + 14, x2: x1 + 20, y2: estr + 14, stroke: "#fff", "stroke-width": 4, "stroke-dasharray": "22 18" }, s);
    var marcas = el("g", { "font-size": 22, "font-weight": 700, fill: COR.cinza, "text-anchor": "middle" }, s);
    for (var k = 0; k <= 4; k++) {
      var mx = x0 + (x1 - x0) * k / 4;
      el("line", { x1: mx, y1: estr + 38, x2: mx, y2: estr + 50, stroke: COR.eixo, "stroke-width": 3 }, marcas);
      txt(marcas, mx, estr + 76, (80 * k) + " km", {});
    }
    var onibus = el("g", {}, s);
    el("rect", { x: -64, y: -46, width: 128, height: 52, rx: 14, fill: COR.roxo }, onibus);
    [-50, -22, 6, 34].forEach(function (wx) { el("rect", { x: wx, y: -38, width: 20, height: 18, rx: 4, fill: "#fff", "fill-opacity": .85 }, onibus); });
    el("circle", { cx: -36, cy: 8, r: 11, fill: COR.carvao }, onibus); el("circle", { cx: 36, cy: 8, r: 11, fill: COR.carvao }, onibus);
    var leit = txt(s, W - 10, 40, "", { "text-anchor": "end", "font-size": 32, "font-weight": 800, fill: COR.titulo });
    var P = plano(s, { y: 200, w: W, h: b.H - 200, xmin: 0, xmax: 4.5, ymin: 0, ymax: 360, dx: .5, lx: 1, dy: 40, ly: 80, pl: 80, pr: 70, pt: 30, pb: 50, rx: "t (h)", ry: "d (km)" });
    var reta = el("path", { d: caminho(P, function (t) { return 80 * t; }, 0, 4, 2), fill: "none", stroke: COR.d, "stroke-width": 6, "stroke-linecap": "round" }, P.dentro);
    var marcos = [1, 2, 3, 4].map(function (t) { return ponto(P.fora, P.X(t), P.Y(80 * t), COR.titulo, 10); });
    var pt = ponto(P.fora, P.X(0), P.Y(0), COR.amarelo, 13);
    return { P: P, onibus: onibus, x0: x0, x1: x1, estr: estr, leit: leit, reta: reta, marcos: marcos, pt: pt };
  }, function (e) {
    var d = riscoPronto(e.reta), P = e.P;
    function em(t) {
      e.onibus.setAttribute("transform", "translate(" + (e.x0 + (e.x1 - e.x0) * t / 4) + " " + (e.estr - 2) + ")");
      e.pt.setAttribute("cx", P.X(t)); e.pt.setAttribute("cy", P.Y(80 * t));
      d(t / 4);
      e.marcos.forEach(function (m, i) { op(m, t >= i + 1 - 1e-6 ? 1 : 0); });
      var tr = Math.round(t * 10) / 10;
      e.leit.textContent = "t = " + fmt(tr, 1) + " h  ·  d = " + fmt(80 * tr, 0) + " km";
    }
    laco(e, function (s) {
      var u = s % 12, t = e.direto ? 2.5 : Math.min(4, u / 2.4);
      if (e.direto) { d(1); e.marcos.forEach(function (m) { op(m, 1); }); }
      em(t);
      if (e.direto) { d(1); e.marcos.forEach(function (m) { op(m, 1); }); }
    });
  });

  /* =====================================================================
     3. cf-flechas: diagrama de flechas de A em B. data-q {"A":[…],"B":[…],"pares":[[a,b],…],"nA":"A","nB":"B",
        "titulo":"g: é função","im":true,"parado":true}. As flechas se desenham uma a uma; quem fica sem flecha ou solta duas
        fica vermelho; com "im", os elementos de B que recebem flecha se acendem.
     ===================================================================== */
  registra("cf-flechas", function (box) {
    var b = novoSvg(box), s = b.svg, W = b.W, H = b.H, o = json(box, "data-q");
    var fs = o.fs || 30, topo = o.titulo ? fs + 26 : 0, cab = fs + 18;
    var xa = W * .2, xb = W * .8, rw = Math.min(70, W * .12);
    var hA = H - topo - cab - 10, nA = o.A.length, nB = o.B.length;
    var y0 = topo + cab;
    function posA(i) { return y0 + hA * (i + .5) / nA; }
    function posB(i) { return y0 + hA * (i + .5) / nB; }
    var tit = null, veredito = null;
    if (o.titulo) {
      tit = txt(s, W / 2, fs + 4, o.titulo, { "text-anchor": "middle", "font-size": fs + 2, "font-weight": 800, fill: o.ok === false ? COR.erro : COR.titulo });
      veredito = tit;
    }
    [[xa, o.nA || "A"], [xb, o.nB || "B"]].forEach(function (c) {
      el("rect", { x: c[0] - rw, y: y0, width: 2 * rw, height: hA, rx: rw, fill: "#E8F0FF", stroke: COR.forte, "stroke-width": 3 }, s);
      txt(s, c[0], y0 - 12, c[1], { "text-anchor": "middle", "font-size": fs, "font-weight": 800, fill: COR.titulo });
    });
    var anelA = {}, anelB = {}, rotB = {};
    o.A.forEach(function (a, i) {
      anelA[a] = el("circle", { cx: xa, cy: posA(i), r: fs * .85, fill: "none", stroke: COR.erro, "stroke-width": 4, opacity: 0 }, s);
      txt(s, xa, posA(i) + fs * .36, fmt(a, 2), { "text-anchor": "middle", "font-size": fs, "font-weight": 700, fill: COR.carvao });
    });
    o.B.forEach(function (v, i) {
      anelB[v] = el("circle", { cx: xb, cy: posB(i), r: fs * .85, fill: COR.d, opacity: 0 }, s);
      rotB[v] = txt(s, xb, posB(i) + fs * .36, fmt(v, 2), { "text-anchor": "middle", "font-size": fs, "font-weight": 700, fill: COR.carvao });
    });
    var flechas = (o.pares || []).map(function (p) {
      var ia = o.A.indexOf(p[0]), ib = o.B.indexOf(p[1]);
      var x1 = xa + fs * .95, y1 = posA(ia), x2 = xb - fs * 1.05, y2 = posB(ib);
      var g = el("g", {}, s);
      var linha = el("path", { d: "M" + x1 + " " + y1 + " L" + x2 + " " + y2, stroke: COR.d, "stroke-width": 4, fill: "none", "stroke-linecap": "round" }, g);
      var ang = Math.atan2(y2 - y1, x2 - x1), L = 16;
      var ponta = el("path", { d: "M" + x2 + " " + y2 + " L" + (x2 - L * Math.cos(ang - .45)) + " " + (y2 - L * Math.sin(ang - .45)) + " L" + (x2 - L * Math.cos(ang + .45)) + " " + (y2 - L * Math.sin(ang + .45)) + " Z", fill: COR.d }, g);
      return { linha: linha, ponta: ponta };
    });
    /* quem falha: sem flecha ou com duas */
    var conta = {};
    (o.pares || []).forEach(function (p) { conta[p[0]] = (conta[p[0]] || 0) + 1; });
    var falha = o.A.filter(function (a) { return (conta[a] || 0) !== 1; });
    var recebe = {};
    (o.pares || []).forEach(function (p) { recebe[p[1]] = 1; });
    function pronto() {
      if (o.marca !== false) falha.forEach(function (a) { op(anelA[a], 1); });
      if (o.im) o.B.forEach(function (v) { op(anelB[v], recebe[v] ? 1 : 0); rotB[v].setAttribute("fill", recebe[v] ? "#fff" : "#A6A2B8"); });
    }
    pronto();
    return { o: o, flechas: flechas, falha: falha, anelA: anelA, anelB: anelB, rotB: rotB, recebe: recebe, veredito: veredito, pronto: pronto,
      inicial: function () {
        if (o.parado) return;
        flechas.forEach(function (f) { var L = f.linha.getTotalLength ? f.linha.getTotalLength() : 400; f.linha.style.strokeDasharray = L + " " + L; f.linha.style.strokeDashoffset = L; op(f.ponta, 0); });
        falha.forEach(function (a) { op(anelA[a], 0); });
        o.B.forEach(function (v) { op(anelB[v], 0); rotB[v].setAttribute("fill", COR.carvao); });
        if (veredito) op(veredito, 0);
      } };
  }, function (e) {
    if (e.o.parado) return;
    var passos = [[300, null]];
    e.flechas.forEach(function (f) {
      var d = riscoPronto(f.linha);
      passos.push([700, function (k) { d(ease(k)); if (k >= 1) op(f.ponta, 1); }]);
      passos.push([220, null]);
    });
    passos.push([300, null]);
    if (e.o.marca !== false) e.falha.forEach(function (a) { passos.push([500, function (k) { op(e.anelA[a], k); }]); });
    if (e.o.im) passos.push([800, function (k) {
      e.o.B.forEach(function (v) { if (e.recebe[v]) op(e.anelB[v], k); else e.rotB[v].setAttribute("fill", k > .5 ? "#A6A2B8" : COR.carvao); });
      e.o.B.forEach(function (v) { if (e.recebe[v] && k > .5) e.rotB[v].setAttribute("fill", "#fff"); });
    }]);
    if (e.veredito) passos.push([600, function (k) { op(e.veredito, k); }]);
    cadeia(e, passos);
  });

  /* =====================================================================
     4. cf-maquina: a máquina f(x) = ax + b recebe x e devolve f(x). data-a, data-b, data-vals "4,-1"
     ===================================================================== */
  registra("cf-maquina", function (box) {
    var b = novoSvg(box), W = b.W, s = b.svg;
    var a = +(box.getAttribute("data-a") || 2), bb = +(box.getAttribute("data-b") || 3);
    var vals = (box.getAttribute("data-vals") || "4,-1").split(",").map(Number);
    var mx = W / 2, my = 140;
    el("rect", { x: 30, y: my - 8, width: W - 60, height: 16, rx: 8, fill: "#E4DEFB" }, s);
    var corpo = el("g", {}, s);
    el("rect", { x: mx - 170, y: my - 90, width: 340, height: 180, rx: 40, fill: COR.d }, corpo);
    var lei = "f(x) = " + (a === 1 ? "" : fmt(a)) + "x" + (bb ? (bb > 0 ? " + " + fmt(bb) : " − " + fmt(-bb)) : "");
    txt(corpo, mx, my + 8, lei, { "text-anchor": "middle", "font-size": 44, "font-weight": 800, fill: "#fff", "font-style": "italic" });
    txt(corpo, mx, my + 60, "a lei", { "text-anchor": "middle", "font-size": 22, "font-weight": 700, fill: "#fff", "fill-opacity": .85 });
    var luz = el("circle", { cx: mx + 135, cy: my - 62, r: 9, fill: COR.amarelo, opacity: .35 }, corpo);
    txt(s, 80, my - 66, "entra x", { "text-anchor": "middle", "font-size": 26, "font-weight": 800, fill: COR.cinza });
    txt(s, W - 80, my - 66, "sai f(x)", { "text-anchor": "middle", "font-size": 26, "font-weight": 800, fill: COR.cinza });
    function ficha(cor) {
      var g = el("g", { opacity: 0 }, s);
      el("rect", { x: -60, y: -34, width: 120, height: 68, rx: 34, fill: "#fff", stroke: cor, "stroke-width": 5 }, g);
      var t = txt(g, 0, 13, "", { "text-anchor": "middle", "font-size": 38, "font-weight": 800, fill: COR.titulo });
      return { g: g, t: t };
    }
    var ent = ficha(COR.lilas), sai = ficha(COR.d);
    s.appendChild(corpo);
    var cel = vals.map(function (v, i) {
      var x = W / 2 + (i - (vals.length - 1) / 2) * Math.min(260, (W - 60) / vals.length), g = el("g", {}, s);
      el("rect", { x: x - 115, y: 270, width: 230, height: 66, rx: 22, fill: "#fff", stroke: "#E4DEFB", "stroke-width": 2 }, g);
      txt(g, x, 315, "f(" + fmt(v) + ") = " + fmt(a * v + bb), { "text-anchor": "middle", "font-size": 32, "font-weight": 800, fill: COR.titulo });
      return g;
    });
    return { a: a, b: bb, mx: mx, my: my, W: W, ent: ent, sai: sai, vals: vals, cel: cel, luz: luz,
      inicial: function () { cel.forEach(function (g) { op(g, 0); }); } };
  }, function (e) {
    var T = 3.6, mx = e.mx, my = e.my, n0 = e.vals.length;
    if (e.direto) { e.cel.forEach(function (g) { op(g, 1); }); return; }
    laco(e, function (t) {
      var n = Math.floor(t / T), k = n % n0, u = (t % T) / T, v = e.vals[k];
      e.ent.t.textContent = fmt(v); e.sai.t.textContent = fmt(e.a * v + e.b);
      var a = Math.min(1, u / .32);
      e.ent.g.setAttribute("transform", "translate(" + (90 + (mx - 130 - 90) * ease(a)) + " " + my + ")");
      op(e.ent.g, u < .32 ? Math.min(1, u / .06) : Math.max(0, 1 - (u - .32) / .06));
      op(e.luz, u > .32 && u < .52 ? 1 : .35);
      var c = Math.max(0, Math.min(1, (u - .5) / .3));
      e.sai.g.setAttribute("transform", "translate(" + (mx + 130 + (e.W - 90 - mx - 130) * ease(c)) + " " + my + ")");
      op(e.sai.g, u < .5 ? 0 : Math.min(1, (u - .5) / .06));
      e.cel.forEach(function (g, i) { op(g, (n >= n0 || i < k || (i === k && u > .82)) ? 1 : 0); });
    });
  });

  /* =====================================================================
     5. cf-vertical: a reta vertical varre o plano; a parábola y = x² − 1 é cortada uma vez, a curva x = y², duas
     ===================================================================== */
  registra("cf-vertical", function (box) {
    var b = novoSvg(box), w = (b.W - 60) / 2, H = b.H;
    var paineis = [
      { x: 0, nome: "y = x² − 1: é função", f: function (x) { return x * x - 1; } },
      { x: w + 60, nome: "x = y²: não é função", deitada: true }
    ];
    paineis.forEach(function (p) {
      txt(b.svg, p.x + w / 2, 32, p.nome, { "text-anchor": "middle", "font-size": 30, "font-weight": 800, fill: COR.titulo });
      var P = p.P = plano(b.svg, { x: p.x, y: 50, w: w, h: H - 130, xmin: -2.5, xmax: 4.5, ymin: -2.5, ymax: 3.8, pl: 20, pr: 34, pt: 34, pb: 14, numeros: false });
      if (p.f) el("path", { d: caminho(P, p.f, -2.3, 2.3), fill: "none", stroke: COR.d, "stroke-width": 6, "stroke-linecap": "round" }, P.dentro);
      else { var dd = ""; for (var i = 0; i <= 120; i++) { var yy = -2.2 + 4.4 * i / 120; dd += (i ? " L" : "M") + P.X(yy * yy).toFixed(1) + " " + P.Y(yy).toFixed(1); } el("path", { d: dd, fill: "none", stroke: COR.lilas, "stroke-width": 6, "stroke-linecap": "round" }, P.dentro); }
      p.linha = el("line", { y1: P.Y(3.9), y2: P.Y(-2.6), stroke: COR.amarelo, "stroke-width": 5, "stroke-dasharray": "14 10" }, P.fora);
      p.b1 = ponto(P.fora, 0, 0, COR.certo, 12); p.b2 = ponto(P.fora, 0, 0, COR.erro, 12);
      var tag = el("g", {}, b.svg);
      el("rect", { x: p.x + w / 2 - 160, y: H - 66, width: 320, height: 56, rx: 28, fill: "#fff", stroke: "#E4DEFB", "stroke-width": 2 }, tag);
      p.tagT = txt(tag, p.x + w / 2, H - 27, "", { "text-anchor": "middle", "font-size": 28, "font-weight": 800 });
    });
    return { paineis: paineis };
  }, function (e) {
    laco(e, function (t) {
      var u = (t % 10) / 10, tri = u < .5 ? u * 2 : 2 - u * 2, x = -2.2 + 6.2 * ease(tri);
      if (e.direto) x = 1;
      e.paineis.forEach(function (p) {
        var P = p.P, X = P.X(x);
        p.linha.setAttribute("x1", X); p.linha.setAttribute("x2", X);
        if (p.f) {
          var y = p.f(x), dentro = y < 3.8;
          p.b1.setAttribute("cx", X); p.b1.setAttribute("cy", P.Y(Math.min(y, 3.8))); op(p.b1, dentro ? 1 : 0); op(p.b2, 0);
          p.tagT.textContent = "corta 1 vez ✓"; p.tagT.setAttribute("fill", COR.certo);
        } else if (x > .02) {
          var yy = Math.sqrt(x);
          p.b1.setAttribute("cx", X); p.b1.setAttribute("cy", P.Y(yy)); p.b2.setAttribute("cx", X); p.b2.setAttribute("cy", P.Y(-yy));
          p.b1.setAttribute("fill", COR.erro); op(p.b1, 1); op(p.b2, 1);
          p.tagT.textContent = "corta 2 vezes ✗"; p.tagT.setAttribute("fill", COR.erro);
        } else if (x > -.02) {
          p.b1.setAttribute("cx", X); p.b1.setAttribute("cy", P.Y(0)); p.b1.setAttribute("fill", COR.titulo); op(p.b1, 1); op(p.b2, 0);
          p.tagT.textContent = "toca 1 vez"; p.tagT.setAttribute("fill", COR.titulo);
        } else {
          op(p.b1, 0); op(p.b2, 0);
          p.tagT.textContent = "não corta"; p.tagT.setAttribute("fill", COR.cinza);
        }
      });
    });
  });

  /* gráfico de trechos retos com bolinhas nas pontas (usado pela sombra e pelo percorre) */
  function grafTrechos(P, o, pai) {
    var cor = o.cor || COR.d;
    var linha = el("path", { d: poli(P, o.pts), fill: "none", stroke: cor, "stroke-width": 7, "stroke-linecap": "round", "stroke-linejoin": "round" }, pai || P.dentro);
    if (o.cheia) ponto(P.fora, P.X(o.cheia[0]), P.Y(o.cheia[1]), cor, 11);
    if (o.vazia) ponto(P.fora, P.X(o.vazia[0]), P.Y(o.vazia[1]), cor, 12, true);
    return linha;
  }

  /* =====================================================================
     6. cf-sombra: o gráfico projeta "sombras" nos eixos: a do eixo x é o domínio, a do eixo y é a imagem
     ===================================================================== */
  registra("cf-sombra", function (box) {
    var b = novoSvg(box), o = json(box, "data-q");
    var P = plano(b.svg, Object.assign({ w: b.W, h: b.H }, o));
    var linha = grafTrechos(P, o);
    var D = o.dom, I = o.im, ex = P.Y(0), ey = P.X(0);
    var gD = el("g", {}, P.fora);
    el("line", { x1: P.X(D[0]), y1: P.Y(o.pts[0][1]), x2: P.X(D[0]), y2: ex, stroke: COR.lilas, "stroke-width": 3, "stroke-dasharray": "8 8" }, gD);
    el("line", { x1: P.X(D[1]), y1: P.Y(o.pts[o.pts.length - 1][1]), x2: P.X(D[1]), y2: ex, stroke: COR.lilas, "stroke-width": 3, "stroke-dasharray": "8 8" }, gD);
    var faixaD = el("line", { x1: P.X(D[0]), y1: ex, x2: P.X(D[1]), y2: ex, stroke: COR.amarelo, "stroke-width": 14, "stroke-linecap": "butt", opacity: .9 }, gD);
    ponto(gD, P.X(D[0]), ex, COR.carvao, 10, !D[2]); ponto(gD, P.X(D[1]), ex, COR.carvao, 10, !D[3]);
    rotulo(gD, P.X((D[0] + D[1]) / 2), ex + 62, o.tD || "domínio", { "text-anchor": "middle", "font-size": 28, fill: COR.titulo });
    var gI = el("g", {}, P.fora);
    (o.guiasI || []).forEach(function (g) { el("line", { x1: P.X(g[0]), y1: P.Y(g[1]), x2: ey, y2: P.Y(g[1]), stroke: COR.lilas, "stroke-width": 3, "stroke-dasharray": "8 8" }, gI); });
    var faixaI = el("line", { x1: ey, y1: P.Y(I[0]), x2: ey, y2: P.Y(I[1]), stroke: COR.d, "stroke-width": 14, opacity: .75 }, gI);
    ponto(gI, ey, P.Y(I[0]), COR.carvao, 10); ponto(gI, ey, P.Y(I[1]), COR.carvao, 10);
    rotulo(gI, ey + 22, P.Y(I[1]) - 22, o.tI || "imagem", { "font-size": 28, fill: COR.forte });
    return { linha: linha, gD: gD, gI: gI, faixaD: faixaD, faixaI: faixaI, P: P, D: D, I: I, ex: ex, ey: ey,
      inicial: function () { op(gD, 0); op(gI, 0); } };
  }, function (e) {
    var P = e.P, d = riscoPronto(e.linha);
    cadeia(e, [[200, null], [1800, function (k) { d(ease(k)); }], [400, null],
      [1, function () { op(e.gD, 1); }], [1500, function (k) { e.faixaD.setAttribute("x2", P.X(e.D[0] + (e.D[1] - e.D[0]) * ease(k))); }], [500, null],
      [1, function () { op(e.gI, 1); }], [1500, function (k) { e.faixaI.setAttribute("y2", P.Y(e.I[0] + (e.I[1] - e.I[0]) * ease(k))); }]]);
  });

  /* =====================================================================
     7. cf-percorre: um ponto percorre o gráfico de trechos retos.
        modo "sinal": pinta de azul onde a curva está acima do eixo x e de amarelo onde está abaixo;
        modo "variacao": pinta cada trecho conforme sobe (crescente), desce (decrescente) ou fica plano (constante).
     ===================================================================== */
  registra("cf-percorre", function (box) {
    var b = novoSvg(box), o = json(box, "data-q");
    var topo = 64;
    var P = plano(b.svg, Object.assign({ y: topo, w: b.W, h: b.H - topo }, o));
    var f = trechos(o.pts), x0 = o.pts[0][0], x1 = o.pts[o.pts.length - 1][0];
    var cid = "cfrev" + (++uid);
    var cp = el("clipPath", { id: cid }, P.defs);
    var rev = el("rect", { x: P.X(x0) - 20, y: P.Y(o.ymax) - 40, width: 0, height: P.Y(o.ymin) - P.Y(o.ymax) + 80 }, cp);
    var pinta = el("g", { "clip-path": "url(#" + cid + ")" }, P.dentro);
    if (o.modo === "sinal") {
      var n = 400, cima = "M" + P.X(x0) + " " + P.Y(0), baixo = cima;
      for (var i = 0; i <= n; i++) { var x = x0 + (x1 - x0) * i / n, y = f(x); cima += " L" + P.X(x).toFixed(1) + " " + P.Y(Math.max(0, y)).toFixed(1); baixo += " L" + P.X(x).toFixed(1) + " " + P.Y(Math.min(0, y)).toFixed(1); }
      cima += " L" + P.X(x1) + " " + P.Y(0) + " Z"; baixo += " L" + P.X(x1) + " " + P.Y(0) + " Z";
      el("path", { d: cima, fill: COR.azulClaro }, pinta);
      el("path", { d: baixo, fill: COR.amareloClaro }, pinta);
    }
    var linha = grafTrechos(P, o);
    if (o.modo === "variacao") {
      P.dentro.appendChild(pinta); /* as cores ficam por cima da linha do gráfico */
      for (var j = 0; j < o.pts.length - 1; j++) {
        var a = o.pts[j], c = o.pts[j + 1], cor = c[1] > a[1] ? COR.d : c[1] < a[1] ? COR.erro : COR.cinza;
        el("path", { d: poli(P, [a, c]), stroke: cor, "stroke-width": 11, "stroke-linecap": "round", fill: "none" }, pinta);
      }
    }
    (o.zeros || []).forEach(function (z) { ponto(P.fora, P.X(z), P.Y(0), COR.titulo, 10); });
    var guia = el("line", { stroke: COR.lilas, "stroke-width": 3, "stroke-dasharray": "8 8" }, P.fora);
    var pt = ponto(P.fora, 0, 0, COR.amarelo, 14);
    var tag = txt(b.svg, b.W / 2, 40, "", { "text-anchor": "middle", "font-size": 32, "font-weight": 800 });
    return { o: o, P: P, f: f, x0: x0, x1: x1, rev: rev, pt: pt, guia: guia, tag: tag, linha: linha };
  }, function (e) {
    var P = e.P, o = e.o, T = o.T || 10, fim = o.ate === undefined ? e.x1 : o.ate;
    function info(x) {
      if (o.modo === "sinal") {
        var y = e.f(x);
        if (Math.abs(y) < .05) return ["f(x) = 0: zero", COR.titulo];
        return y > 0 ? ["f(x) > 0: acima do eixo x", COR.forte] : ["f(x) < 0: abaixo do eixo x", "#8A6A00"];
      }
      for (var j = 0; j < o.pts.length - 1; j++) {
        var a = o.pts[j], c = o.pts[j + 1];
        if (x >= a[0] - 1e-9 && x <= c[0] + 1e-9) {
          var nome = o.nome || "f";
          return c[1] > a[1] ? [nome + " sobe: crescente", COR.forte] : c[1] < a[1] ? [nome + " desce: decrescente", COR.erro] : [nome + " plana: constante", COR.cinza];
        }
      }
      return ["", COR.cinza];
    }
    laco(e, function (s) {
      var u = s % (T + 2), k = e.direto ? 1 : Math.min(1, u / T), x = e.x0 + (fim - e.x0) * k;
      var y = e.f(x);
      e.rev.setAttribute("width", P.X(x) - P.X(e.x0) + 20 + (e.direto ? 40 : 0));
      e.pt.setAttribute("cx", P.X(x)); e.pt.setAttribute("cy", P.Y(y));
      e.guia.setAttribute("x1", P.X(x)); e.guia.setAttribute("x2", P.X(x)); e.guia.setAttribute("y1", P.Y(0)); e.guia.setAttribute("y2", P.Y(y));
      var t = info(e.direto ? e.x1 - 1e-6 : Math.min(x, e.x1 - 1e-6));
      e.tag.textContent = (o.rx ? o.rx.split(" ")[0] : "x") + " = " + fmt(x, 1) + "   ·   " + t[0]; e.tag.setAttribute("fill", t[1]);
    }, 1);
  });

  /* =====================================================================
     8. cf-figura: gráfico descrito em data-fig (JSON), cópia do fn-figura do IF com três acréscimos:
        "linhas" (trechos retos por pontos), pontos com "vazia": true (bolinha vazia) e "ord" (ordem da animação).
        Com "anima": true, os itens se desenham um a um quando a figura entra; sem ele, é figura parada.
     ===================================================================== */
  registra("cf-figura", function (box) {
    var b = novoSvg(box), o = {};
    try { o = JSON.parse(box.getAttribute("data-fig") || "{}"); } catch (err) { o = {}; }
    var P = plano(b.svg, Object.assign({ w: b.W, h: b.H }, o));
    var itens = [], fontes = [];
    function guarda(g, tipo, src) { itens.push({ g: g, tipo: tipo, fixo: src.fixo, ord: src.ord === undefined ? itens.length / 1000 : src.ord }); fontes.push(src); }
    (o.areas || []).forEach(function (a) {
      guarda(el("rect", { x: P.X(a.x1), y: P.Y(a.y2), width: P.X(a.x2) - P.X(a.x1), height: P.Y(a.y1) - P.Y(a.y2), fill: a.cor || COR.amarelo, "fill-opacity": a.op || .25 }, P.dentro), "some", a);
    });
    (o.segs || []).forEach(function (s) {
      guarda(el("line", { x1: P.X(s.x1), y1: P.Y(s.y1), x2: P.X(s.x2), y2: P.Y(s.y2), stroke: s.cor || COR.amarelo, "stroke-width": s.w || 5, "stroke-dasharray": s.tr ? "12 9" : undefined, "stroke-linecap": "round" }, s.fora ? P.fora : P.dentro), s.tr ? "some" : "risco", s);
    });
    (o.curvas || []).forEach(function (c) {
      var f = new Function("x", "return " + c.f), dd;
      if (c.inv) { dd = ""; for (var i = 0; i <= 120; i++) { var yy = c.de + (c.ate - c.de) * i / 120; dd += (i ? " L" : "M") + P.X(f(yy)).toFixed(1) + " " + P.Y(yy).toFixed(1); } }
      guarda(el("path", { d: dd || caminho(P, f, c.de === undefined ? P.o.xmin - .2 : c.de, c.ate === undefined ? P.o.xmax + .2 : c.ate, c.n || 200), fill: "none", stroke: c.cor || COR.d, "stroke-width": c.w || 7, "stroke-linecap": "round", "stroke-dasharray": c.tr ? "12 9" : undefined }, P.dentro), c.tr ? "some" : "risco", c);
    });
    (o.linhas || []).forEach(function (l) {
      guarda(el("path", { d: poli(P, l.pts), fill: "none", stroke: l.cor || COR.d, "stroke-width": l.w || 7, "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-dasharray": l.tr ? "12 9" : undefined }, l.fora ? P.fora : P.dentro), l.tr ? "some" : "risco", l);
    });
    (o.pontos || []).forEach(function (p) {
      var g = el("g", {}, P.fora);
      ponto(g, P.X(p.x), P.Y(p.y), p.cor || COR.titulo, p.r || 11, p.vazia);
      if (p.t) rotulo(g, P.X(p.x) + (p.dx === undefined ? 16 : p.dx), P.Y(p.y) + (p.dy === undefined ? -16 : p.dy), p.t, { "font-size": p.fs || 26, "text-anchor": p.anc || "start" });
      guarda(g, "some", p);
    });
    (o.textos || []).forEach(function (t) {
      guarda(rotulo(P.fora, P.X(t.x), P.Y(t.y), t.t, { "font-size": t.fs || 26, "text-anchor": t.anc || "middle", fill: t.cor || COR.titulo }), "some", t);
    });
    itens.forEach(function (it, i) { if (fontes[i].passo) it.g.setAttribute("data-passo", fontes[i].passo); });
    return { itens: itens, anima: !!o.anima };
  }, function (e) {
    if (!e.anima) return;
    var passos = [], lista = e.itens.slice().sort(function (a, b) { return a.ord - b.ord; });
    lista.forEach(function (it) {
      if (it.fixo) return;
      if (it.tipo === "risco") { var d = riscoPronto(it.g); passos.push([1300, function (k) { d(ease(k)); }]); }
      else { op(it.g, 0); passos.push([380, function (k) { op(it.g, k); }]); }
      passos.push([140, null]);
    });
    cadeia(e, passos);
  });
  (function () {
    var F = A["cf-figura"], r = F.roda, z = F.zera;
    function anima(box) { return /"anima"\s*:\s*true/.test(box.getAttribute("data-fig") || ""); }
    F.roda = function (box, v) { if (anima(box)) r(box, v); };
    F.zera = function (box) { if (anima(box)) z(box); };
  })();
  /* cf-flechas parado também não se remonta */
  (function () {
    var F = A["cf-flechas"], r = F.roda, z = F.zera;
    function parado(box) { return /"parado"\s*:\s*true/.test(box.getAttribute("data-q") || ""); }
    F.roda = function (box, v) { if (!parado(box)) r(box, v); };
    F.zera = function (box) { if (!parado(box)) z(box); };
  })();

  /* o script vem depois do palco: as figuras já existem e são montadas antes do motor */
  document.querySelectorAll("[data-anima^='cf-']").forEach(function (b) { var a = A[b.dataset.anima]; if (a) a.inicia(b); });
})();
