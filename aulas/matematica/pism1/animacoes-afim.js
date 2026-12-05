/* Animações de Função afim (Matemática, PISM I). Base (plano, tempo, af-figura) copiada de aulas/matematica/if/animacoes-funcoes.js.
   af-figura: gráfico descrito em data-fig (JSON); parado (figura de questão) ou, com "anima": true, se desenhando.
   af-forno: os pontos da tabela do forno se alinham, a reta passa por eles e os degraus mostram a mesma proporção.
   af-reta-a: a reta gira conforme a muda; af-reta-b: a reta sobe e desce com b, sem mudar a inclinação (paralelas).
   af-taxa: o degrau Δx, Δy escorrega pela reta y = 2x − 4 e a razão dá sempre 2.
   af-sinal: o ponto anda sobre a reta e o eixo x pintado mostra onde a função é negativa, nula e positiva.
   af-tanque: o tanque esvazia enquanto a reta desce até o zero.
   af-percorre: um ponto vai e volta sobre um gráfico (conta de luz, imposto, mergulho, planos) com a leitura dos valores.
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
  /* uma função que só roda uma vez (o passo de 1 ms da cadeia pode chamar duas) */
  function uma(f) { var foi = false; return function () { if (!foi) { foi = true; f(); } }; }

  /* =====================================================================
     af-figura: gráfico descrito em data-fig (JSON), como o fn-figura do IF. Com "anima": true, as curvas se desenham
     e os pontos aparecem um a um quando a figura entra; sem ele, é uma figura parada (figura de questão).
     Pontos com "vazio": true são bolinhas vazias (o ponto não pertence ao gráfico).
     ===================================================================== */
  registra("af-figura", function (box) {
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
      itens.push({ g: g, tipo: s.tr ? "some" : "risco", fixo: s.fixo });
    });
    (o.curvas || []).forEach(function (c) {
      var f = new Function("x", "return " + c.f);
      var g = el("path", { d: caminho(P, f, c.de === undefined ? P.o.xmin - .2 : c.de, c.ate === undefined ? P.o.xmax + .2 : c.ate, c.n || 120), fill: "none", stroke: c.cor || COR.d, "stroke-width": c.w || 7, "stroke-linecap": "round", "stroke-dasharray": c.tr ? "12 9" : undefined }, P.dentro);
      itens.push({ g: g, tipo: c.tr ? "some" : "risco", fixo: c.fixo });
    });
    (o.pontos || []).forEach(function (p) {
      var g = el("g", {}, P.fora);
      if (p.vazio) el("circle", { cx: P.X(p.x), cy: P.Y(p.y), r: p.r || 11, fill: "#fff", stroke: p.cor || COR.carvao, "stroke-width": 4 }, g);
      else ponto(g, P.X(p.x), P.Y(p.y), p.cor || COR.titulo, p.r || 11);
      if (p.t) rotulo(g, P.X(p.x) + (p.dx === undefined ? 16 : p.dx), P.Y(p.y) + (p.dy === undefined ? -16 : p.dy), p.t, { "font-size": p.fs || 26, "text-anchor": p.anc || "start" });
      itens.push({ g: g, tipo: "some", fixo: p.fixo });
    });
    (o.textos || []).forEach(function (t) {
      var g = rotulo(P.fora, P.X(t.x), P.Y(t.y), t.t, { "font-size": t.fs || 26, "text-anchor": t.anc || "middle", fill: t.cor || COR.titulo, "font-style": t.it ? "italic" : undefined });
      itens.push({ g: g, tipo: "some", fixo: t.fixo });
    });
    /* figura parada: itens com "passo" aparecem no clique do motor */
    var lista = [].concat(o.areas || [], o.segs || [], o.curvas || [], o.pontos || [], o.textos || []);
    if (!o.anima) itens.forEach(function (it, i) { if (lista[i] && lista[i].passo) it.g.setAttribute("data-passo", lista[i].passo); });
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
  (function () {
    var F = A["af-figura"], r = F.roda, z = F.zera;
    function anima(box) { return /"anima"\s*:\s*true/.test(box.getAttribute("data-fig") || ""); }
    F.roda = function (box, v) { if (anima(box)) r(box, v); };
    F.zera = function (box) { if (anima(box)) z(box); };
  })();

  /* =====================================================================
     af-forno: os pontos da tabela do forno (y = 20 + 16x) aparecem, a reta passa por eles e os degraus
     "1 para 16" e "5 para 80" mostram a mesma proporção; depois um ponto percorre o segmento com a leitura.
     ===================================================================== */
  registra("af-forno", function (box) {
    var b = novoSvg(box);
    var P = plano(b.svg, { w: b.W, h: b.H - 60, y: 60, xmin: 0, xmax: 10.5, ymin: 0, ymax: 200, dx: 1, lx: 1, dy: 20, ly: 40, pl: 80, pr: 60, pt: 30, pb: 54, rx: "x (min)", ry: "y (°C)", fs: 22 });
    var f = function (x) { return 20 + 16 * x; };
    var seg = el("path", { d: caminho(P, f, 0, 10, 2), fill: "none", stroke: COR.d, "stroke-width": 7, "stroke-linecap": "round" }, P.dentro);
    var pts = [0, 1, 2, 5, 10].map(function (x) {
      var g = el("g", { opacity: 0 }, P.fora);
      ponto(g, P.X(x), P.Y(f(x)), COR.titulo, 11);
      rotulo(g, P.X(x) - 16, P.Y(f(x)) - 14, "(" + fmt(x) + ", " + fmt(f(x)) + ")", { "font-size": 24, "text-anchor": "end" });
      return g;
    });
    function degrau(x1, x2, ladoY) {
      var g = el("g", { opacity: 0 }, P.fora);
      el("path", { d: "M" + P.X(x1) + " " + P.Y(f(x1)) + " H" + P.X(x2) + " V" + P.Y(f(x2)), fill: "none", stroke: COR.amarelo, "stroke-width": 6, "stroke-linejoin": "round", "stroke-dasharray": "12 8" }, g);
      rotulo(g, (P.X(x1) + P.X(x2)) / 2, P.Y(f(x1)) + 34, "+" + fmt(x2 - x1), { "font-size": 26, "text-anchor": "middle" });
      rotulo(g, P.X(x2) + 14, (P.Y(f(x1)) + P.Y(f(x2))) / 2 + 9, "+" + fmt(f(x2) - f(x1)), { "font-size": 26 });
      return g;
    }
    var d1 = degrau(0, 1), d2 = degrau(5, 10);
    var anda = ponto(P.fora, P.X(0), P.Y(20), COR.amarelo, 13); anda.setAttribute("opacity", 0);
    var leit = txt(b.svg, b.W, 36, "", { "text-anchor": "end", "font-size": 30, "font-weight": 800, fill: COR.titulo });
    return { P: P, f: f, seg: seg, pts: pts, d1: d1, d2: d2, anda: anda, leit: leit };
  }, function (e) {
    var desenha = riscoPronto(e.seg), P = e.P, passos = [];
    e.pts.forEach(function (g) { passos.push([380, function (k) { g.setAttribute("opacity", k); }]); passos.push([120, null]); });
    passos.push([1600, function (k) { desenha(ease(k)); }], [300, null],
      [600, function (k) { e.d1.setAttribute("opacity", k); }], [500, null], [600, function (k) { e.d2.setAttribute("opacity", k); }], [500, null],
      [1, uma(function () {
        e.anda.setAttribute("opacity", 1);
        laco(e, function (t) {
          var u = (t % 10) / 10, tri = u < .5 ? u * 2 : 2 - u * 2, x = 10 * ease(tri);
          if (e.direto) x = 5;
          e.anda.setAttribute("cx", P.X(x)); e.anda.setAttribute("cy", P.Y(e.f(x)));
          e.leit.textContent = fmt(x, 1) + " min  →  " + fmt(e.f(x), 0) + " °C";
        });
      })]);
    cadeia(e, passos);
  });

  /* =====================================================================
     af-reta-a: a reta y = ax + b gira conforme a muda (data-b, data-lista); o degrau amarelo mostra a taxa
     ===================================================================== */
  registra("af-reta-a", function (box) {
    var b = novoSvg(box), bb = +cfg(box, "b", 1);
    var P = plano(b.svg, { w: b.W, h: b.H - 80, y: 80, xmin: -4, xmax: 4, ymin: -4, ymax: 5, pl: 44, pr: 40, pt: 36, pb: 10, ly: 2, lx: 2 });
    var lei = txt(b.svg, 0, 46, "", { "font-size": 42, "font-weight": 800, fill: COR.titulo, "font-style": "italic" });
    var diz = txt(b.svg, b.W, 46, "", { "text-anchor": "end", "font-size": 30, "font-weight": 800, fill: COR.forte });
    var tri = el("path", { fill: "none", stroke: COR.amarelo, "stroke-width": 5, "stroke-linejoin": "round" }, P.dentro);
    var reta = el("line", { stroke: COR.d, "stroke-width": 7, "stroke-linecap": "round" }, P.dentro);
    var r1 = rotulo(P.fora, 0, 0, "1", { "font-size": 26, "text-anchor": "middle" });
    var ra = rotulo(P.fora, 0, 0, "a", { "font-size": 26, "font-style": "italic" });
    ponto(P.fora, P.X(0), P.Y(bb), COR.amarelo, 11);
    var lista = cfg(box, "lista", "2,1,0,-1,-2").split(",").map(Number);
    return { P: P, b: bb, lei: lei, diz: diz, tri: tri, reta: reta, r1: r1, ra: ra, lista: lista };
  }, function (e) {
    var P = e.P, bb = e.b;
    function desenha(a) {
      e.reta.setAttribute("x1", P.X(-4.5)); e.reta.setAttribute("y1", P.Y(a * -4.5 + bb));
      e.reta.setAttribute("x2", P.X(4.5)); e.reta.setAttribute("y2", P.Y(a * 4.5 + bb));
      e.tri.setAttribute("d", "M" + P.X(0) + " " + P.Y(bb) + " H" + P.X(1) + " V" + P.Y(bb + a));
      e.r1.setAttribute("x", P.X(.5)); e.r1.setAttribute("y", P.Y(bb) + (a >= 0 ? 34 : -14));
      e.ra.setAttribute("x", P.X(1) + 12); e.ra.setAttribute("y", P.Y(bb + a / 2) + 9);
      e.ra.setAttribute("opacity", Math.abs(a) > .15 ? 1 : 0);
      var sa = fmt(a), sb = bb === 0 ? "" : (bb > 0 ? " + " + fmt(bb) : " − " + fmt(-bb));
      var termo = Math.abs(a) < .005 ? "" : (sa === "1" ? "x" : sa === "−1" ? "−x" : sa + "x");
      e.lei.textContent = "y = " + (termo || (bb === 0 ? "0" : fmt(bb))) + (termo ? sb : "") + "   (a = " + sa + ")";
      e.diz.textContent = Math.abs(a) < .05 ? "horizontal: constante" : a > 0 ? "sobe: crescente" : "desce: decrescente";
      e.diz.setAttribute("fill", a > .05 ? COR.forte : a < -.05 ? COR.erro : COR.cinza);
    }
    var L = e.lista, T = 3.2;
    laco(e, function (t) {
      var n = Math.floor(t / T), u = (t % T) / T, i = n % L.length, j = (i + 1) % L.length;
      var a = u < .55 ? L[i] : L[i] + (L[j] - L[i]) * ease((u - .55) / .45);
      if (e.direto) a = L[0];
      desenha(Math.round(a * 100) / 100);
    });
  });

  /* =====================================================================
     af-reta-b: a reta y = ax + b sobe e desce sem mudar a inclinação (data-a; tracejadas em data-bs)
     ===================================================================== */
  registra("af-reta-b", function (box) {
    var b = novoSvg(box), aa = +cfg(box, "a", 3);
    var P = plano(b.svg, { w: b.W, h: b.H - 80, y: 80, xmin: -3, xmax: 3, ymin: -5, ymax: 6, pl: 44, pr: 40, pt: 36, pb: 10, ly: 2, lx: 1 });
    cfg(box, "bs", "2,0,-2").split(",").map(Number).forEach(function (k) {
      el("line", { x1: P.X(-4), y1: P.Y(-4 * aa + k), x2: P.X(4), y2: P.Y(4 * aa + k), stroke: COR.lilas, "stroke-width": 3, "stroke-dasharray": "10 10", opacity: .6 }, P.dentro);
    });
    var reta = el("line", { stroke: COR.d, "stroke-width": 7, "stroke-linecap": "round" }, P.dentro);
    var pb = ponto(P.fora, P.X(0), P.Y(0), COR.amarelo, 12);
    var lei = txt(b.svg, 0, 46, "", { "font-size": 42, "font-weight": 800, fill: COR.titulo, "font-style": "italic" });
    txt(b.svg, b.W, 46, "a = " + fmt(aa) + " o tempo todo", { "text-anchor": "end", "font-size": 30, "font-weight": 800, fill: COR.forte });
    return { P: P, reta: reta, pb: pb, lei: lei, a: aa };
  }, function (e) {
    var P = e.P, aa = e.a, sa = aa === 1 ? "" : fmt(aa);
    laco(e, function (t) {
      var bb = e.direto ? 2 : 2.2 * Math.sin(t * 2 * Math.PI / 9);
      bb = Math.round(bb * 10) / 10;
      e.reta.setAttribute("x1", P.X(-4)); e.reta.setAttribute("y1", P.Y(-4 * aa + bb));
      e.reta.setAttribute("x2", P.X(4)); e.reta.setAttribute("y2", P.Y(4 * aa + bb));
      e.pb.setAttribute("cy", P.Y(bb));
      e.lei.textContent = "y = " + sa + "x " + (bb < 0 ? "− " + fmt(-bb) : "+ " + fmt(bb)) + "   (b = " + fmt(bb) + ")";
    });
  });

  /* =====================================================================
     af-taxa: na reta y = 2x − 4, um degrau amarelo escorrega por trechos diferentes; Δy/Δx dá sempre 2
     ===================================================================== */
  registra("af-taxa", function (box) {
    var b = novoSvg(box);
    var P = plano(b.svg, { w: b.W, h: b.H - 70, y: 70, xmin: -1, xmax: 7, ymin: -6, ymax: 10, dx: 1, lx: 1, dy: 1, ly: 2, pl: 50, pr: 40, pt: 30, pb: 16, rx: "x (h)", ry: "y (°C)" });
    var f = function (x) { return 2 * x - 4; };
    var reta = el("path", { d: caminho(P, f, 0, 6, 2), fill: "none", stroke: COR.d, "stroke-width": 7, "stroke-linecap": "round" }, P.dentro);
    var g = el("g", { opacity: 0 }, P.fora);
    var deg = el("path", { fill: "#FFD10C", "fill-opacity": .22, stroke: COR.amarelo, "stroke-width": 6, "stroke-linejoin": "round" }, g);
    var p1 = ponto(g, 0, 0, COR.titulo, 11), p2 = ponto(g, 0, 0, COR.titulo, 11);
    var tdx = rotulo(g, 0, 0, "", { "font-size": 26, "text-anchor": "middle" });
    var tdy = rotulo(g, 0, 0, "", { "font-size": 26 });
    var leit = txt(b.svg, 0, 40, "", { "font-size": 34, "font-weight": 800, fill: COR.titulo });
    return { P: P, f: f, reta: reta, g: g, deg: deg, p1: p1, p2: p2, tdx: tdx, tdy: tdy, leit: leit };
  }, function (e) {
    var P = e.P, f = e.f, T = [[1, 3], [3, 6], [0, 1], [2, 5]], D = 3.4;
    function mostra(x1, x2) {
      e.deg.setAttribute("d", "M" + P.X(x1) + " " + P.Y(f(x1)) + " H" + P.X(x2) + " V" + P.Y(f(x2)) + " Z");
      e.p1.setAttribute("cx", P.X(x1)); e.p1.setAttribute("cy", P.Y(f(x1)));
      e.p2.setAttribute("cx", P.X(x2)); e.p2.setAttribute("cy", P.Y(f(x2)));
      e.tdx.setAttribute("x", (P.X(x1) + P.X(x2)) / 2); e.tdx.setAttribute("y", P.Y(f(x1)) + 34); e.tdx.textContent = "Δx = " + fmt(x2 - x1, 1);
      e.tdy.setAttribute("x", P.X(x2) + 14); e.tdy.setAttribute("y", (P.Y(f(x1)) + P.Y(f(x2))) / 2 + 9); e.tdy.textContent = "Δy = " + fmt(f(x2) - f(x1), 1);
      e.leit.textContent = "Δy/Δx = " + fmt(f(x2) - f(x1), 1) + " / " + fmt(x2 - x1, 1) + " = 2";
    }
    var desenha = riscoPronto(e.reta);
    cadeia(e, [[1400, function (k) { desenha(ease(k)); }], [500, function (k) { e.g.setAttribute("opacity", k); mostra(1, 3); }], [1, uma(function () {
      laco(e, function (t) {
        var n = Math.floor(t / D), u = (t % D) / D, i = n % T.length, j = (i + 1) % T.length, k = u < .6 ? 0 : ease((u - .6) / .4);
        if (e.direto) { i = 0; k = 0; }
        mostra(T[i][0] + (T[j][0] - T[i][0]) * k, T[i][1] + (T[j][1] - T[i][1]) * k);
      });
    })]]);
  });

  /* =====================================================================
     af-sinal: a reta de f(x) = ax + b (data-a, data-b, data-fn) e um ponto que anda sobre ela; o eixo x fica
     pintado de vermelho onde f < 0 e de azul onde f > 0, e a etiqueta diz o sinal de f no ponto.
     ===================================================================== */
  registra("af-sinal", function (box) {
    var b = novoSvg(box), a = +cfg(box, "a", 2), bb = +cfg(box, "b", -6), nome = cfg(box, "fn", "f");
    var z = -bb / a;
    var P = plano(b.svg, { w: b.W, h: b.H - 70, y: 70, xmin: z - 4, xmax: z + 4, ymin: -8, ymax: 8, dx: 1, lx: 1, dy: 2, ly: 4, pl: 40, pr: 40, pt: 24, pb: 12, fs: 20 });
    var f = function (x) { return a * x + bb; };
    var ex = P.Y(0);
    var neg = el("line", { x1: P.X(a > 0 ? z - 4 : z), x2: P.X(a > 0 ? z : z + 4), y1: ex, y2: ex, stroke: COR.erro, "stroke-width": 12, opacity: 0 }, P.fora);
    var pos = el("line", { x1: P.X(a > 0 ? z : z - 4), x2: P.X(a > 0 ? z + 4 : z), y1: ex, y2: ex, stroke: COR.d, "stroke-width": 12, opacity: 0 }, P.fora);
    var reta = el("path", { d: caminho(P, f, z - 4.3, z + 4.3, 2), fill: "none", stroke: COR.d, "stroke-width": 7, "stroke-linecap": "round" }, P.dentro);
    var zero = el("g", { opacity: 0 }, P.fora);
    ponto(zero, P.X(z), ex, COR.amarelo, 13);
    rotulo(zero, P.X(z) + (a > 0 ? 16 : -16), ex + 36, "zero: " + fmt(z), { "font-size": 26, "text-anchor": a > 0 ? "start" : "end" });
    var guia = el("line", { stroke: COR.lilas, "stroke-width": 4, "stroke-dasharray": "8 7", opacity: 0 }, P.fora);
    var bola = ponto(P.fora, 0, 0, COR.titulo, 12); bola.setAttribute("opacity", 0);
    var leit = txt(b.svg, 0, 42, "", { "font-size": 34, "font-weight": 800 });
    return { P: P, f: f, z: z, a: a, b: bb, nome: nome, neg: neg, pos: pos, reta: reta, zero: zero, guia: guia, bola: bola, leit: leit, ex: ex };
  }, function (e) {
    var P = e.P, desenha = riscoPronto(e.reta);
    cadeia(e, [[1300, function (k) { desenha(ease(k)); }], [500, function (k) { e.zero.setAttribute("opacity", k); }],
      [700, function (k) { e.neg.setAttribute("opacity", k * .8); e.pos.setAttribute("opacity", k * .8); }], [1, uma(function () {
        e.bola.setAttribute("opacity", 1); e.guia.setAttribute("opacity", 1);
        laco(e, function (t) {
          var u = (t % 9) / 9, tri = u < .5 ? u * 2 : 2 - u * 2, x = e.z - 3.5 + 7 * ease(tri);
          if (e.direto) x = e.z + 2;
          var y = e.f(x);
          e.bola.setAttribute("cx", P.X(x)); e.bola.setAttribute("cy", P.Y(y));
          e.guia.setAttribute("x1", P.X(x)); e.guia.setAttribute("x2", P.X(x)); e.guia.setAttribute("y1", P.Y(y)); e.guia.setAttribute("y2", e.ex);
          var s = Math.abs(y) < .15 ? "= 0" : y > 0 ? "> 0" : "< 0";
          e.leit.textContent = "x = " + fmt(x, 1) + "  →  " + e.nome + "(x) " + s;
          e.leit.setAttribute("fill", Math.abs(y) < .15 ? COR.titulo : y > 0 ? COR.forte : COR.erro);
        });
      })]]);
  });

  /* =====================================================================
     af-tanque: V(t) = b + a·t (data-a, data-b, data-un); o tanque esvazia e a reta desce até o zero
     ===================================================================== */
  registra("af-tanque", function (box) {
    var b = novoSvg(box), tw = 170, aa = +cfg(box, "a", -3), bb = +cfg(box, "b", 12), un = cfg(box, "un", "mil L");
    var z = -bb / aa;
    var P = plano(b.svg, { w: b.W - tw - 30, h: b.H, xmin: 0, xmax: z + 1, ymin: 0, ymax: bb * 1.15, dy: bb / 6, ly: bb / 3, lx: 1, pl: 70, pr: 40, pt: 50, pb: 54, rx: "t (h)", ry: "V" });
    var f = function (t) { return bb + aa * t; };
    var reta = el("path", { d: caminho(P, f, 0, z, 2), fill: "none", stroke: COR.d, "stroke-width": 7, "stroke-linecap": "round" }, P.dentro);
    var bola = ponto(P.fora, P.X(0), P.Y(bb), COR.d, 12);
    var zero = el("g", { opacity: 0 }, P.fora);
    ponto(zero, P.X(z), P.Y(0), COR.amarelo, 14);
    rotulo(zero, P.X(z) - 18, P.Y(0) - 24, "(" + fmt(z) + ", 0)", { "font-size": 30, "text-anchor": "end" });
    var tx = b.W - tw, ty = 70, th = b.H - 200;
    el("rect", { x: tx, y: ty, width: tw - 20, height: th, rx: 26, fill: "#fff", stroke: COR.eixo, "stroke-width": 4 }, b.svg);
    var nivel = el("rect", { x: tx + 8, width: tw - 36, rx: 18, fill: "#FFD10C", "fill-opacity": .8 }, b.svg);
    var leit = txt(b.svg, tx + (tw - 20) / 2, ty + th + 50, "", { "text-anchor": "middle", "font-size": 28, "font-weight": 800, fill: COR.titulo });
    var leit2 = txt(b.svg, tx + (tw - 20) / 2, ty + th + 88, "", { "text-anchor": "middle", "font-size": 28, "font-weight": 700, fill: COR.cinza });
    return { P: P, f: f, z: z, bb: bb, un: un, reta: reta, bola: bola, zero: zero, nivel: nivel, ty: ty, th: th, leit: leit, leit2: leit2 };
  }, function (e) {
    var desenha = riscoPronto(e.reta), P = e.P;
    function em(t) {
      var V = e.f(t), h = (e.th - 16) * V / e.bb;
      e.nivel.setAttribute("y", e.ty + e.th - 8 - h); e.nivel.setAttribute("height", Math.max(0, h));
      e.bola.setAttribute("cx", P.X(t)); e.bola.setAttribute("cy", P.Y(V));
      e.leit.textContent = fmt(V, 1) + " " + e.un; e.leit2.textContent = "t = " + fmt(t, 1) + " h";
    }
    em(0);
    cadeia(e, [[500, null], [5600, function (k) { desenha(k); em(e.z * k); }], [600, function (k) { e.zero.setAttribute("opacity", k); }]]);
  });

  /* =====================================================================
     af-percorre: gráfico de data-fig (como o af-figura, sempre com as curvas se desenhando) e, depois, um ponto
     que vai e volta sobre a função "anda": {"f", "de", "ate", "fixo", "t": "texto com {x}, {y} e {z}", "z": expressão em x e y}.
     Linhas tracejadas levam o ponto aos eixos; a leitura fica acima do gráfico.
     ===================================================================== */
  registra("af-percorre", function (box) {
    var b = novoSvg(box), o = {};
    try { o = JSON.parse(box.getAttribute("data-fig") || "{}"); } catch (err) { o = {}; }
    var P = plano(b.svg, Object.assign({ w: b.W, h: b.H - 60, y: 60 }, o));
    var curvas = (o.curvas || []).map(function (c) {
      var f = new Function("x", "return " + c.f);
      return el("path", { d: caminho(P, f, c.de === undefined ? P.o.xmin : c.de, c.ate === undefined ? P.o.xmax : c.ate, c.n || 120), fill: "none", stroke: c.cor || COR.d, "stroke-width": c.w || 7, "stroke-linecap": "round" }, P.dentro);
    });
    var marcas = el("g", { opacity: 0 }, P.fora);
    (o.pontos || []).forEach(function (p) {
      if (p.vazio) el("circle", { cx: P.X(p.x), cy: P.Y(p.y), r: 11, fill: "#fff", stroke: COR.carvao, "stroke-width": 4 }, marcas);
      else ponto(marcas, P.X(p.x), P.Y(p.y), p.cor || COR.titulo, p.r || 11);
      if (p.t) rotulo(marcas, P.X(p.x) + (p.dx === undefined ? 16 : p.dx), P.Y(p.y) + (p.dy === undefined ? -16 : p.dy), p.t, { "font-size": p.fs || 24, "text-anchor": p.anc || "start" });
    });
    (o.textos || []).forEach(function (t) { rotulo(marcas, P.X(t.x), P.Y(t.y), t.t, { "font-size": t.fs || 24, "text-anchor": t.anc || "middle", fill: t.cor || COR.titulo }); });
    var an = o.anda || {}, fa = new Function("x", "return " + (an.f || "x")), fz = an.z ? new Function("x", "y", "return " + an.z) : null;
    var gx = el("line", { stroke: COR.lilas, "stroke-width": 4, "stroke-dasharray": "8 7", opacity: 0 }, P.fora);
    var gy = el("line", { stroke: COR.lilas, "stroke-width": 4, "stroke-dasharray": "8 7", opacity: 0 }, P.fora);
    var bola = ponto(P.fora, 0, 0, COR.amarelo, 14); bola.setAttribute("opacity", 0);
    var leit = txt(b.svg, an.esq ? 0 : b.W, 40, "", { "text-anchor": an.esq ? "start" : "end", "font-size": an.fs || 30, "font-weight": 800, fill: COR.titulo });
    return { P: P, curvas: curvas, marcas: marcas, an: an, fa: fa, fz: fz, gx: gx, gy: gy, bola: bola, leit: leit };
  }, function (e) {
    var P = e.P, an = e.an, passos = [];
    e.curvas.forEach(function (c) { var d = riscoPronto(c); passos.push([1500, function (k) { d(ease(k)); }], [150, null]); });
    passos.push([500, function (k) { e.marcas.setAttribute("opacity", k); }], [1, uma(function () {
      [e.bola, e.gx, e.gy].forEach(function (n) { n.setAttribute("opacity", 1); });
      var de = an.de || 0, ate = an.ate === undefined ? 1 : an.ate, per = an.per || 10, cx = an.casas === undefined ? 0 : an.casas, cy = an.casasy === undefined ? 1 : an.casasy;
      var ex = P.Y(Math.max(0, P.o.ymin)), ey = P.X(Math.max(0, P.o.xmin));
      laco(e, function (t) {
        var u = (t % per) / per, tri = u < .5 ? u * 2 : 2 - u * 2, x = de + (ate - de) * ease(tri);
        if (e.direto) x = an.fixo === undefined ? (de + ate) / 2 : an.fixo;
        var y = e.fa(x);
        e.bola.setAttribute("cx", P.X(x)); e.bola.setAttribute("cy", P.Y(y));
        e.gx.setAttribute("x1", P.X(x)); e.gx.setAttribute("x2", P.X(x)); e.gx.setAttribute("y1", P.Y(y)); e.gx.setAttribute("y2", ex);
        e.gy.setAttribute("x1", P.X(x)); e.gy.setAttribute("x2", ey); e.gy.setAttribute("y1", P.Y(y)); e.gy.setAttribute("y2", P.Y(y));
        var s = (an.t || "x = {x}  →  y = {y}").replace("{x}", fmt(x, cx)).replace("{y}", fmt(y, cy));
        if (e.fz) s = s.replace("{z}", fmt(e.fz(x, y), 1));
        e.leit.textContent = s;
      });
    })]);
    cadeia(e, passos);
  });

  /* o script vem depois do palco: as figuras já existem e são montadas antes do motor */
  document.querySelectorAll("[data-anima^='af-']").forEach(function (b) { var a = A[b.dataset.anima]; if (a) a.inicia(b); });
})();
