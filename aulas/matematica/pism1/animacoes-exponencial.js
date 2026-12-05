/* Animações da Função exponencial (Matemática, PISM I).
   A bactéria que dobra, os pontos da tabela que viram curva, o ponto que se aproxima da assíntota, a corrida entre x² e 2^x,
   o ponto que sobe (a > 1) ou desce (0 < a < 1), as retas y = k que voltam para x, o sentido da desigualdade pela base,
   a meia-vida e a cidade afim × exponencial. O plotador ex-figura é cópia do fn-figura da Matemática do IF.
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
    var id = "exclip" + (++uid);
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
     16. ex-figura: gráfico descrito em data-fig (JSON). Com "anima": true, as curvas se desenham e os pontos
         aparecem um a um quando a figura entra; sem ele, é uma figura parada (ex.: figura de questão).
         "polis": [{"pts": [[x, y], ...]}] pinta um polígono (ex.: a região de uma questão).
     ===================================================================== */
  registra("ex-figura", function (box) {
    var b = novoSvg(box), o = {};
    try { o = JSON.parse(box.getAttribute("data-fig") || "{}"); } catch (err) { o = {}; }
    var P = plano(b.svg, Object.assign({ w: b.W, h: b.H }, o));
    var itens = [];
    (o.polis || []).forEach(function (a) {
      var g = el("polygon", { points: a.pts.map(function (q) { return P.X(q[0]).toFixed(1) + "," + P.Y(q[1]).toFixed(1); }).join(" "), fill: a.cor || COR.lilas, "fill-opacity": a.op || .3 }, P.dentro);
      itens.push({ g: g, tipo: "some", fixo: a.fixo });
    });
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
      ponto(g, P.X(p.x), P.Y(p.y), p.cor || COR.titulo, p.r || 11);
      if (p.t) rotulo(g, P.X(p.x) + (p.dx === undefined ? 16 : p.dx), P.Y(p.y) + (p.dy === undefined ? -16 : p.dy), p.t, { "font-size": p.fs || 26, "text-anchor": p.anc || "start" });
      itens.push({ g: g, tipo: "some", fixo: p.fixo });
    });
    (o.textos || []).forEach(function (t) {
      var g = rotulo(P.fora, P.X(t.x), P.Y(t.y), t.t, { "font-size": t.fs || 26, "text-anchor": t.anc || "middle", fill: t.cor || COR.titulo });
      itens.push({ g: g, tipo: "some", fixo: t.fixo });
    });
    var lista = [].concat(o.polis || [], o.areas || [], o.segs || [], o.circs || [], o.curvas || [], o.pontos || [], o.textos || []);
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
    var F = A["ex-figura"], r = F.roda, z = F.zera;
    function anima(box) { return /"anima"\s*:\s*true/.test(box.getAttribute("data-fig") || ""); }
    F.roda = function (box, v) { if (anima(box)) r(box, v); };
    F.zera = function (box) { if (anima(box)) z(box); };
  })();

  /* =====================================================================
     ex-dobra: uma bactéria que se divide em duas a cada geração (1, 2, 4, 8, 16, 32, 64)
     ===================================================================== */
  registra("ex-dobra", function (box) {
    var b = novoSvg(box), s = b.svg, W = b.W, H = b.H;
    var cont = el("g", { "font-family": FONTE }, s);
    var ger = txt(cont, 0, 44, "", { "font-size": 34, "font-weight": 800, fill: COR.titulo });
    var conta = txt(cont, W, 44, "", { "font-size": 40, "font-weight": 800, fill: COR.forte, "text-anchor": "end" });
    var area = { x: 10, y: 80, w: W - 20, h: H - 90 };
    el("rect", { x: area.x, y: area.y, width: area.w, height: area.h, rx: 28, fill: "#fff", stroke: "#E4DEFB", "stroke-width": 2 }, s);
    var cel = el("g", {}, s);
    return { s: s, W: W, H: H, ger: ger, conta: conta, area: area, cel: cel };
  }, function (e) {
    var G = 6, T = 2.2, a = e.area;
    function desenha(n, u) {
      var tot = Math.pow(2, n), col = Math.ceil(Math.sqrt(tot * a.w / a.h)), lin = Math.ceil(tot / col);
      var passo = Math.min(a.w / col, a.h / lin), r = Math.min(40, passo * .36);
      e.cel.innerHTML = "";
      for (var i = 0; i < tot; i++) {
        var cx = a.x + a.w / 2 + ((i % col) - (col - 1) / 2) * passo, cy = a.y + a.h / 2 + (Math.floor(i / col) - (lin - 1) / 2) * passo;
        var novo = i >= tot / 2 && n > 0;
        el("ellipse", { cx: cx, cy: cy, rx: r * 1.25, ry: r, fill: novo ? COR.d : COR.lilas, "fill-opacity": novo ? Math.min(1, .25 + u * 1.5) : 1, stroke: "#fff", "stroke-width": 3 }, e.cel);
      }
      e.ger.textContent = "geração " + n;
      e.conta.textContent = "2" + ["⁰", "¹", "²", "³", "⁴", "⁵", "⁶"][n] + " = " + tot;
    }
    if (e.direto) { desenha(G, 1); return; }
    var ultimo = -1;
    laco(e, function (t) {
      var ciclo = (G + 2) * T, tt = t % ciclo, n = Math.min(G, Math.floor(tt / T)), u = Math.min(1, (tt - n * T) / T);
      if (n !== ultimo || u < 1) { desenha(n, u); ultimo = n; }
    });
  });

  /* =====================================================================
     ex-tabela: os pontos da tabela de 2^x e de (1/2)^x entram um a um e as curvas se desenham
     ===================================================================== */
  registra("ex-tabela", function (box) {
    var b = novoSvg(box);
    var P = plano(b.svg, { w: b.W, h: b.H, xmin: -3.4, xmax: 3.4, ymin: 0, ymax: 8.6, ly: 2, pl: 40, pr: 40, pt: 36, pb: 46, fs: 20 });
    var xs = [-3, -2, -1, 0, 1, 2, 3];
    function serie(base, cor) {
      var f = function (x) { return Math.pow(base, x); };
      var curva = el("path", { d: caminho(P, f, -3.3, 3.3), fill: "none", stroke: cor, "stroke-width": 7, "stroke-linecap": "round" }, P.dentro);
      var pts = xs.map(function (x) { var g = el("g", {}, P.fora); ponto(g, P.X(x), P.Y(f(x)), cor, 10); return g; });
      return { curva: curva, pts: pts };
    }
    var A = serie(2, COR.d), B = serie(.5, COR.roxo);
    rotulo(P.fora, P.X(2.55), P.Y(7.6), "y = 2ˣ", { "font-size": 28, fill: COR.forte, "text-anchor": "end" });
    rotulo(P.fora, P.X(-2.55), P.Y(7.6), "y = (½)ˣ", { "font-size": 28, fill: COR.roxo });
    var um = rotulo(P.fora, P.X(.18), P.Y(1) - 16, "(0, 1)", { "font-size": 24 });
    return { A: A, B: B, um: um };
  }, function (e) {
    var passos = [];
    [e.A, e.B].forEach(function (S, k) {
      S.curva.style.opacity = 0;
      S.pts.forEach(function (g) {
        g.setAttribute("opacity", 0);
        passos.push([300, function (p) { g.setAttribute("opacity", p); }]);
        passos.push([120, null]);
      });
      passos.push([1, function () { S.curva.style.opacity = 1; }]);
      var d = riscoPronto(S.curva);
      d(0);
      passos.push([1500, function (p) { d(ease(p)); }]);
      passos.push([400, null]);
    });
    e.um.setAttribute("opacity", 0);
    passos.push([500, function (p) { e.um.setAttribute("opacity", p); }]);
    cadeia(e, passos);
  });

  /* =====================================================================
     ex-assintota: um ponto anda para a esquerda sobre y = 2^x; o y encolhe e nunca chega a zero
     ===================================================================== */
  registra("ex-assintota", function (box) {
    var b = novoSvg(box);
    var P = plano(b.svg, { w: b.W, h: b.H, xmin: -6, xmax: 3, ymin: 0, ymax: 8.6, ly: 2, pl: 30, pr: 40, pt: 36, pb: 46, fs: 20 });
    var f = function (x) { return Math.pow(2, x); };
    el("line", { x1: P.X(-6), y1: P.Y(0), x2: P.X(3), y2: P.Y(0), stroke: COR.amarelo, "stroke-width": 10, "stroke-opacity": .55 }, P.dentro);
    el("path", { d: caminho(P, f, -6.2, 3.3), fill: "none", stroke: COR.d, "stroke-width": 7, "stroke-linecap": "round" }, P.dentro);
    rotulo(P.fora, P.X(1.2), P.Y(7.4), "y = 2ˣ", { "font-size": 28, fill: COR.forte, "text-anchor": "end" });
    rotulo(P.fora, P.X(-3), P.Y(0) - 22, "assíntota: y = 0", { "font-size": 22, fill: "#8A6A00", "text-anchor": "middle" });
    var haste = el("line", { stroke: COR.lilas, "stroke-width": 4, "stroke-dasharray": "8 7" }, P.fora);
    var g = el("g", {}, P.fora);
    var bola = ponto(g, 0, 0, COR.amarelo, 12);
    bola.setAttribute("stroke", COR.carvao); bola.setAttribute("stroke-width", 3);
    var leit = rotulo(P.fora, 0, 0, "", { "font-size": 26, "text-anchor": "middle" });
    return { P: P, f: f, haste: haste, bola: bola, leit: leit };
  }, function (e) {
    var P = e.P;
    function em(x) {
      var y = e.f(x);
      e.bola.setAttribute("cx", P.X(x)); e.bola.setAttribute("cy", P.Y(y));
      e.haste.setAttribute("x1", P.X(x)); e.haste.setAttribute("x2", P.X(x)); e.haste.setAttribute("y1", P.Y(y)); e.haste.setAttribute("y2", P.Y(0));
      e.leit.setAttribute("x", P.X(x)); e.leit.setAttribute("y", Math.min(P.Y(y) - 24, P.Y(0) - 60));
      e.leit.textContent = "y ≈ " + (y >= 1 ? fmt(y, 2) : fmt(y, 3));
    }
    if (e.direto) { em(-4); return; }
    laco(e, function (t) {
      var c = 16, u = (t % c) / c, k = u < .5 ? u * 2 : 2 - u * 2; // vai e volta
      em(2 - 7.6 * ease(k));
    });
  });

  /* =====================================================================
     ex-corrida: x² e 2^x desenhados juntos; uma linha vertical lê os dois valores
     ===================================================================== */
  registra("ex-corrida", function (box) {
    var b = novoSvg(box);
    var P = plano(b.svg, { w: b.W, h: b.H, xmin: 0, xmax: 6.4, ymin: 0, ymax: 68, ly: 16, dy: 8, pl: 50, pr: 40, pt: 36, pb: 46, fs: 20 });
    var q = function (x) { return x * x; }, e2 = function (x) { return Math.pow(2, x); };
    var cq = el("path", { d: caminho(P, q, 0, 6.4), fill: "none", stroke: COR.roxo, "stroke-width": 7, "stroke-dasharray": "14 10", "stroke-linecap": "round" }, P.dentro);
    var ce = el("path", { d: caminho(P, e2, 0, 6.4), fill: "none", stroke: COR.d, "stroke-width": 7, "stroke-linecap": "round" }, P.dentro);
    rotulo(P.fora, P.X(6.3), P.Y(34), "y = x²", { "font-size": 26, fill: COR.roxo, "text-anchor": "end" });
    rotulo(P.fora, P.X(5.75), P.Y(62), "y = 2ˣ", { "font-size": 26, fill: COR.forte, "text-anchor": "end" });
    var linha = el("line", { stroke: COR.amarelo, "stroke-width": 5 }, P.fora);
    var pq = ponto(P.fora, 0, 0, COR.roxo, 10), pe = ponto(P.fora, 0, 0, COR.d, 10);
    var lq = rotulo(P.fora, 0, 0, "", { "font-size": 24, fill: COR.roxo }), le = rotulo(P.fora, 0, 0, "", { "font-size": 24, fill: COR.forte });
    return { P: P, q: q, e2: e2, cq: cq, ce: ce, linha: linha, pq: pq, pe: pe, lq: lq, le: le };
  }, function (e) {
    var P = e.P, dq = riscoPronto(e.cq), de = riscoPronto(e.ce);
    function em(x) {
      var a = e.q(x), c = e.e2(x);
      e.linha.setAttribute("x1", P.X(x)); e.linha.setAttribute("x2", P.X(x)); e.linha.setAttribute("y1", P.Y(0)); e.linha.setAttribute("y2", P.Y(68));
      e.pq.setAttribute("cx", P.X(x)); e.pq.setAttribute("cy", P.Y(a));
      e.pe.setAttribute("cx", P.X(x)); e.pe.setAttribute("cy", P.Y(Math.min(c, 68)));
      var acima = c >= a;
      e.lq.setAttribute("x", P.X(x) - 14); e.lq.setAttribute("text-anchor", "end"); e.lq.setAttribute("y", P.Y(a) + (acima ? 30 : -14)); e.lq.textContent = fmt(a, 1);
      e.le.setAttribute("x", P.X(x) + 14); e.le.setAttribute("y", P.Y(Math.min(c, 68)) + (acima ? -14 : 30)); e.le.textContent = fmt(c, 1);
    }
    var vis = [e.linha, e.pq, e.pe, e.lq, e.le];
    vis.forEach(function (n) { n.setAttribute("opacity", 0); });
    if (e.direto) { dq(1); de(1); vis.forEach(function (n) { n.setAttribute("opacity", 1); }); em(6); return; }
    cadeia(e, [
      [2400, function (p) { dq(ease(p)); de(ease(p)); }],
      [300, null],
      [1, function () { vis.forEach(function (n) { n.setAttribute("opacity", 1); }); }],
      [9000, function (p) { em(.2 + 5.8 * p); }]
    ]);
  });

  /* =====================================================================
     ex-monotonia: um ponto anda para a direita; com a > 1 ele sobe, com 0 < a < 1 ele desce
     data-base="2" ou "0.5"
     ===================================================================== */
  registra("ex-monotonia", function (box) {
    var b = novoSvg(box), base = +cfg(box, "base", 2);
    var P = plano(b.svg, { w: b.W, h: b.H, xmin: -3, xmax: 3, ymin: 0, ymax: 8.6, ly: 2, pl: 30, pr: 30, pt: 60, pb: 46, fs: 20 });
    var f = function (x) { return Math.pow(base, x); }, cor = base > 1 ? COR.d : COR.roxo;
    el("path", { d: caminho(P, f, -3.2, 3.2), fill: "none", stroke: cor, "stroke-width": 7, "stroke-linecap": "round" }, P.dentro);
    txt(P.fora, b.W / 2, 32, base > 1 ? "a > 1: sobe" : "0 < a < 1: desce", { "font-size": 30, "font-weight": 800, fill: cor, "text-anchor": "middle" });
    var x1 = base > 1 ? 1 : -1, x2 = base > 1 ? 2 : -2;
    var rx = el("line", { stroke: COR.amarelo, "stroke-width": 9, "stroke-linecap": "round" }, P.fora);
    var ry = el("line", { stroke: COR.amarelo, "stroke-width": 9, "stroke-linecap": "round" }, P.fora);
    var bola = ponto(P.fora, 0, 0, COR.amarelo, 13);
    bola.setAttribute("stroke", COR.carvao); bola.setAttribute("stroke-width", 3);
    var ex = P.Y(0), ey = P.X(0);
    return { P: P, f: f, rx: rx, ry: ry, bola: bola, ex: ex, ey: ey };
  }, function (e) {
    var P = e.P;
    function em(x) {
      var y = e.f(x);
      e.bola.setAttribute("cx", P.X(x)); e.bola.setAttribute("cy", P.Y(y));
      e.rx.setAttribute("x1", P.X(-2.9)); e.rx.setAttribute("x2", P.X(x)); e.rx.setAttribute("y1", e.ex); e.rx.setAttribute("y2", e.ex);
      e.ry.setAttribute("x1", e.ey); e.ry.setAttribute("x2", e.ey); e.ry.setAttribute("y1", P.Y(0)); e.ry.setAttribute("y2", P.Y(y));
    }
    if (e.direto) { em(2.4); return; }
    laco(e, function (t) {
      var c = 9, u = (t % c) / c;
      em(-2.9 + 5.8 * ease(Math.min(1, u / .8)));
    });
  });

  /* =====================================================================
     ex-niveis: y = base^x e retas horizontais y = k; onde cortam, desce até o eixo x (a volta para x).
     Nível negativo ou nulo: a reta não encontra a curva (descartado).
     data-q='{"base":2,"ymax":5,"xmin":-2,"xmax":3,"niveis":[2,4]}'
     ===================================================================== */
  registra("ex-niveis", function (box) {
    var b = novoSvg(box), o = {};
    try { o = JSON.parse(box.getAttribute("data-q") || "{}"); } catch (err) { o = {}; }
    var ymin = Math.min(0, Math.min.apply(null, o.niveis) - .6);
    var P = plano(b.svg, { w: b.W, h: b.H, xmin: o.xmin, xmax: o.xmax, ymin: ymin, ymax: o.ymax, ly: o.ly || 1, pl: 40, pr: 40, pt: 36, pb: 30, fs: 20 });
    var f = function (x) { return Math.pow(o.base, x); };
    var curva = el("path", { d: caminho(P, f, o.xmin - .2, o.xmax + .2), fill: "none", stroke: COR.d, "stroke-width": 7, "stroke-linecap": "round" }, P.dentro);
    rotulo(P.fora, P.X(o.xmax) - 10, P.Y(o.ymax) + 30, "y = " + o.base + "ˣ", { "font-size": 26, fill: COR.forte, "text-anchor": "end" });
    var itens = o.niveis.map(function (k) {
      var g = el("g", {}, P.fora), ok = k > 0;
      var h = el("line", { x1: P.X(o.xmin), y1: P.Y(k), x2: P.X(o.xmax), y2: P.Y(k), stroke: ok ? COR.amarelo : COR.erro, "stroke-width": 5, "stroke-dasharray": ok ? undefined : "12 9" }, g);
      rotulo(g, P.X(o.xmin) + 8, P.Y(k) - 12, "y = " + fmt(k), { "font-size": 24, fill: ok ? COR.titulo : COR.erro });
      var desce = null;
      if (ok) {
        var x = Math.log(k) / Math.log(o.base);
        desce = el("line", { x1: P.X(x), y1: P.Y(k), x2: P.X(x), y2: P.Y(0), stroke: COR.titulo, "stroke-width": 4, "stroke-dasharray": "8 7" }, g);
        ponto(g, P.X(x), P.Y(k), COR.amarelo, 11).setAttribute("stroke", COR.carvao);
        var px = el("g", {}, g);
        ponto(px, P.X(x), P.Y(0), COR.titulo, 10);
        rotulo(px, P.X(x), P.Y(0) + 34, "x = " + fmt(x), { "font-size": 24, "text-anchor": "middle" });
      } else {
        rotulo(g, P.X(o.xmax) - 10, P.Y(k) - 12, "não encontra a curva", { "font-size": 22, fill: COR.erro, "text-anchor": "end" });
      }
      return g;
    });
    return { curva: curva, itens: itens };
  }, function (e) {
    var d = riscoPronto(e.curva), passos = [[1300, function (p) { d(ease(p)); }]];
    e.itens.forEach(function (g) { g.setAttribute("opacity", 0); passos.push([700, function (p) { g.setAttribute("opacity", p); }]); passos.push([700, null]); });
    cadeia(e, passos);
  });

  /* =====================================================================
     ex-sentido: y = a^x e a reta y = a^2; acende no eixo x onde a curva fica acima da reta
     data-base="2" (x > 2: mantém) ou "0.5" (x < 2: inverte)
     ===================================================================== */
  registra("ex-sentido", function (box) {
    var b = novoSvg(box), base = +cfg(box, "base", 2);
    var P = plano(b.svg, { w: b.W, h: b.H, xmin: -3, xmax: 3.6, ymin: 0, ymax: 8.6, ly: 2, pl: 30, pr: 34, pt: 60, pb: 46, fs: 20 });
    var f = function (x) { return Math.pow(base, x); }, cresce = base > 1, cor = cresce ? COR.d : COR.roxo;
    var nivel = f(2), xn = 2;
    el("line", { x1: P.X(-3), y1: P.Y(nivel), x2: P.X(3.6), y2: P.Y(nivel), stroke: COR.cinza, "stroke-width": 4, "stroke-dasharray": "10 8" }, P.dentro);
    var curva = el("path", { d: caminho(P, f, -3.2, 3.8), fill: "none", stroke: cor, "stroke-width": 7, "stroke-linecap": "round" }, P.dentro);
    var acima = el("path", { d: cresce ? caminho(P, f, 2, 3.8) : caminho(P, f, -3.2, 2), fill: "none", stroke: COR.amarelo, "stroke-width": 15, "stroke-opacity": .7, "stroke-linecap": "round" }, P.dentro);
    P.dentro.appendChild(curva);
    var faixa = el("line", { x1: P.X(xn), y1: P.Y(0), x2: cresce ? P.X(3.6) : P.X(-3), y2: P.Y(0), stroke: COR.amarelo, "stroke-width": 14, "stroke-linecap": "round" }, P.fora);
    var bol = el("circle", { cx: P.X(xn), cy: P.Y(0), r: 11, fill: "#fff", stroke: COR.carvao, "stroke-width": 4 }, P.fora);
    txt(P.fora, b.W / 2, 32, cresce ? "a = 2 > 1: mantém" : "a = ½ < 1: inverte", { "font-size": 30, "font-weight": 800, fill: cor, "text-anchor": "middle" });
    rotulo(P.fora, cresce ? P.X(-2.9) : P.X(3.5), P.Y(nivel) - 14, cresce ? "y = 2²" : "y = (½)²", { "font-size": 24, fill: COR.cinza, "text-anchor": cresce ? "start" : "end" });
    var sol = rotulo(P.fora, cresce ? P.X(2.8) : P.X(-1.6), P.Y(0) - 22, cresce ? "x > 2" : "x < 2", { "font-size": 30, "text-anchor": "middle" });
    return { curva: curva, acima: acima, faixa: faixa, bol: bol, sol: sol };
  }, function (e) {
    var d = riscoPronto(e.curva), d2 = riscoPronto(e.acima);
    d2(0);
    [e.faixa, e.bol, e.sol].forEach(function (n) { n.setAttribute("opacity", 0); });
    cadeia(e, [
      [1400, function (p) { d(ease(p)); }],
      [400, null],
      [1200, function (p) { d2(ease(p)); }],
      [700, function (p) { e.faixa.setAttribute("opacity", p); e.bol.setAttribute("opacity", p); e.sol.setAttribute("opacity", p); }]
    ]);
  });

  /* =====================================================================
     ex-meia-vida: 80 mg que caem à metade a cada 6 h (80, 40, 20, 10, 5)
     ===================================================================== */
  registra("ex-meia-vida", function (box) {
    var b = novoSvg(box);
    var P = plano(b.svg, { w: b.W, h: b.H, xmin: 0, xmax: 30, ymin: 0, ymax: 88, dx: 6, lx: 6, dy: 10, ly: 20, pl: 56, pr: 60, pt: 36, pb: 50, fs: 20, rx: "t (h)", ry: "Q (mg)" });
    var f = function (t) { return 80 * Math.pow(.5, t / 6); };
    var curva = el("path", { d: caminho(P, f, 0, 30), fill: "none", stroke: COR.d, "stroke-width": 7, "stroke-linecap": "round" }, P.dentro);
    var marcas = [0, 6, 12, 18, 24].map(function (t, i) {
      var g = el("g", {}, P.fora), y = f(t);
      el("line", { x1: P.X(t), y1: P.Y(y), x2: P.X(t), y2: P.Y(0), stroke: COR.lilas, "stroke-width": 3, "stroke-dasharray": "7 6" }, g);
      ponto(g, P.X(t), P.Y(y), COR.amarelo, 11).setAttribute("stroke", COR.carvao);
      rotulo(g, P.X(t) + 14, P.Y(y) - 14, fmt(y) + " mg", { "font-size": 24 });
      if (i) rotulo(g, P.X(t - 3), P.Y(0) - 14, "÷ 2", { "font-size": 20, fill: COR.forte, "text-anchor": "middle" });
      return g;
    });
    return { curva: curva, marcas: marcas };
  }, function (e) {
    var d = riscoPronto(e.curva), passos = [];
    d(0);
    e.marcas.forEach(function (g, i) {
      g.setAttribute("opacity", 0);
      if (i) passos.push([900, function (p) { d(ease((i - 1 + p) / 5)); }]);
      passos.push([450, function (p) { g.setAttribute("opacity", p); }]);
      passos.push([300, null]);
    });
    passos.push([900, function (p) { d((4 + p) / 5); }]);
    cadeia(e, passos);
  });

  /* =====================================================================
     ex-afim-exp: a cidade ganhando 2 000 por ano (afim) e crescendo 10% ao ano (exponencial)
     ===================================================================== */
  registra("ex-afim-exp", function (box) {
    var b = novoSvg(box);
    var P = plano(b.svg, { w: b.W, h: b.H, xmin: 0, xmax: 15, ymin: 0, ymax: 86, dx: 1, lx: 3, dy: 10, ly: 20, pl: 56, pr: 70, pt: 36, pb: 50, fs: 20, rx: "anos", ry: "mil hab." });
    var af = function (t) { return 20 + 2 * t; }, ex = function (t) { return 20 * Math.pow(1.1, t); };
    var ca = el("path", { d: caminho(P, af, 0, 15), fill: "none", stroke: COR.roxo, "stroke-width": 7, "stroke-dasharray": "14 10", "stroke-linecap": "round" }, P.dentro);
    var ce = el("path", { d: caminho(P, ex, 0, 15), fill: "none", stroke: COR.d, "stroke-width": 7, "stroke-linecap": "round" }, P.dentro);
    var la = rotulo(P.fora, P.X(15) + 8, P.Y(af(15)) + 8, "+2 000/ano", { "font-size": 22, fill: COR.roxo, "text-anchor": "end" });
    la.setAttribute("y", P.Y(af(15)) + 34);
    var le = rotulo(P.fora, P.X(13.4), P.Y(ex(13.4)) - 18, "+10%/ano", { "font-size": 22, fill: COR.forte, "text-anchor": "end" });
    var ganhos = [1, 2, 3].map(function (t) {
      var g = el("g", {}, P.fora), g0 = ex(t - 1), g1 = ex(t);
      el("line", { x1: P.X(t), y1: P.Y(g0), x2: P.X(t), y2: P.Y(g1), stroke: COR.amarelo, "stroke-width": 10, "stroke-linecap": "round" }, g);
      return g;
    });
    var nota = rotulo(P.fora, P.X(4.4), P.Y(30), "+2 000, +2 200, +2 420…", { "font-size": 24, fill: COR.forte });
    return { ca: ca, ce: ce, la: la, le: le, ganhos: ganhos, nota: nota };
  }, function (e) {
    var da = riscoPronto(e.ca), de = riscoPronto(e.ce), passos = [];
    var vis = [e.la, e.le, e.nota].concat(e.ganhos);
    vis.forEach(function (n) { n.setAttribute("opacity", 0); });
    passos.push([3000, function (p) { da(ease(p)); de(ease(p)); }]);
    passos.push([1, function () { e.la.setAttribute("opacity", 1); e.le.setAttribute("opacity", 1); }]);
    e.ganhos.forEach(function (g) { passos.push([500, function (p) { g.setAttribute("opacity", p); }]); passos.push([200, null]); });
    passos.push([600, function (p) { e.nota.setAttribute("opacity", p); }]);
    cadeia(e, passos);
  });

  /* o script vem depois do palco: as figuras já existem e são montadas antes do motor */
  document.querySelectorAll("[data-anima^='ex-']").forEach(function (b) { var a = A[b.dataset.anima]; if (a) a.inicia(b); });
})();
