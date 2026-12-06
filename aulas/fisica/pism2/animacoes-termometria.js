/* Animações das partes de Termometria (Física, PISM II): agitação térmica, equilíbrio, estados de agregação,
   termômetro de líquido, escalas, zero absoluto e função termométrica. Todas começam por "tc-term-".
   Só rodam na tela aberta, depois do clique que mostra a figura, e mostram um quadro parado que já conta a ideia
   quando o sistema pede menos movimento (prefers-reduced-motion). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var D = "#0F8B8D", DF = "#0B6B6D", ROXO = "#6551D1", RT = "#3F2FA0", AM = "#FFD10C", CAR = "#292B2C", CINZA = "#5E5A70", LIN = "#DCD6F3", LILAS = "#F1EEFD";
  var LIQ = "#C2384F"; // líquido do termômetro (álcool colorido)

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": 800, "font-size": 26, fill: CAR }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function reduz() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function fmt(n, casas) { return n.toFixed(casas || 0).replace(".", ",").replace("-", "−"); }
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  /* cor da temperatura: 0 = frio (azul), 1 = quente (vermelho), passando pelo lilás */
  var PARADAS = [[0, [76, 155, 232]], [0.45, [140, 123, 234]], [0.75, [240, 165, 0]], [1, [214, 58, 31]]];
  function cor(t) {
    t = Math.max(0, Math.min(1, t));
    for (var i = 1; i < PARADAS.length; i++) if (t <= PARADAS[i][0]) {
      var a = PARADAS[i - 1], b = PARADAS[i], k = (t - a[0]) / (b[0] - a[0]);
      return "rgb(" + [0, 1, 2].map(function (j) { return Math.round(a[1][j] + (b[1][j] - a[1][j]) * k); }).join(",") + ")";
    }
    return "rgb(214,58,31)";
  }
  function sorte(s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }

  /* Laço com tempo (desenha(estado, u, t)): u vai de 0 a DUR (com idaVolta, vai e volta); t é o tempo corrido do ciclo.
     PAUSA = Infinity faz um laço contínuo (as partículas usam t). */
  function anima(monta, desenha, DUR, PAUSA, idaVolta, tParado) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, DUR, tParado || 0); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var t = (agora - t0) / 1000, ciclo = idaVolta ? 2 * (DUR + PAUSA) : DUR + PAUSA;
          if (PAUSA && isFinite(PAUSA) && t > ciclo) { t0 = agora; t = 0; }
          var u = t;
          if (idaVolta) u = t < DUR + PAUSA ? Math.min(DUR, t) : Math.max(0, DUR - (t - DUR - PAUSA));
          desenha(e, Math.min(DUR, u), t);
          if (PAUSA || t < DUR) requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); }
    };
  }

  /* ---------- tc-term-agitacao: as mesmas partículas em duas temperaturas. À esquerda, vibram pouco e devagar;
     à direita, muito e depressa. A temperatura mede essa agitação média. */
  window.QuarksAnimacoes["tc-term-agitacao"] = (function () {
    var CAIXAS = [{ x: 20, nivel: 0.12, amp: 3, vel: 2.2, nome: "menor temperatura" }, { x: 440, nivel: 0.92, amp: 13, vel: 7.5, nome: "maior temperatura" }];
    function monta(box) {
      var svg = svgBase(box, 820, 440), e = { grupos: [] }, r = sorte(11);
      CAIXAS.forEach(function (c) {
        el("rect", { x: c.x, y: 20, width: 360, height: 330, rx: 22, fill: "#fff", stroke: LIN, "stroke-width": 4 }, svg);
        var g = { c: c, pts: [] };
        for (var i = 0; i < 4; i++) for (var j = 0; j < 4; j++) {
          var cx = c.x + 60 + j * 80, cy = 70 + i * 76;
          g.pts.push({ cx: cx, cy: cy, f1: r() * 6.28, f2: r() * 6.28, k: 0.7 + r() * 0.6,
            e: el("circle", { cx: cx, cy: cy, r: 17, fill: cor(c.nivel), stroke: "#fff", "stroke-width": 3 }, svg) });
        }
        txt(svg, c.x + 180, 400, c.nome, { "text-anchor": "middle", fill: c.nivel > 0.5 ? "#B5401F" : "#2F6FB0", "font-size": 28 });
        e.grupos.push(g);
      });
      return e;
    }
    function desenha(e, u, t) {
      e.grupos.forEach(function (g) {
        g.pts.forEach(function (p) {
          var a = g.c.amp, w = g.c.vel * p.k;
          var dx = a * Math.sin(w * t + p.f1), dy = a * Math.cos(1.31 * w * t + p.f2);
          p.e.setAttribute("cx", (p.cx + dx).toFixed(1)); p.e.setAttribute("cy", (p.cy + dy).toFixed(1));
        });
      });
    }
    return anima(monta, desenha, 1, Infinity, false, 0.37);
  })();

  /* ---------- tc-term-equilibrio: dois blocos encostados e isolados. O calor (pontinhos amarelos) passa do mais quente
     para o mais frio; as duas temperaturas se aproximam e a troca para quando ficam iguais: equilíbrio térmico. */
  window.QuarksAnimacoes["tc-term-equilibrio"] = (function () {
    var DUR = 8, X = 80, Y = 150, W = 300, H = 200;
    function monta(box) {
      var svg = svgBase(box, 820, 470), e = { pts: [], pac: [] }, r = sorte(5);
      el("rect", { x: X - 22, y: Y - 22, width: 2 * W + 44, height: H + 44, rx: 26, fill: "none", stroke: CINZA, "stroke-width": 3, "stroke-dasharray": "10 8" }, svg);
      txt(svg, X + W, Y + H + 58, "isolados do ambiente", { "text-anchor": "middle", fill: CINZA, "font-size": 22, "font-weight": 700 });
      e.blocoA = el("rect", { x: X, y: Y, width: W, height: H, rx: 10, stroke: CAR, "stroke-width": 4 }, svg);
      e.blocoB = el("rect", { x: X + W, y: Y, width: W, height: H, rx: 10, stroke: CAR, "stroke-width": 4 }, svg);
      for (var b = 0; b < 2; b++) for (var i = 0; i < 3; i++) for (var j = 0; j < 4; j++) {
        var cx = X + b * W + 45 + j * 70, cy = Y + 40 + i * 60;
        e.pts.push({ b: b, cx: cx, cy: cy, f: r() * 6.28, el: el("circle", { cx: cx, cy: cy, r: 11, fill: "#fff", "fill-opacity": 0.85 }, svg) });
      }
      for (var k = 0; k < 5; k++) e.pac.push({ fase: k / 5, y: Y + 30 + k * 34, el: el("circle", { r: 9, fill: AM, stroke: "#C99700", "stroke-width": 2, opacity: 0 }, svg) });
      txt(svg, X + W / 2, 52, "A", { "text-anchor": "middle", "font-size": 34 });
      txt(svg, X + 1.5 * W, 52, "B", { "text-anchor": "middle", "font-size": 34 });
      e.tA = txt(svg, X + W / 2, 100, "", { "text-anchor": "middle", "font-size": 26 });
      e.tB = txt(svg, X + 1.5 * W, 100, "", { "text-anchor": "middle", "font-size": 26 });
      e.fim = txt(svg, X + W, 450, "", { "text-anchor": "middle", fill: DF, "font-size": 30 });
      return e;
    }
    function desenha(e, u, t) {
      var s = suave(u / (DUR - 1.5)), dif = 1 - s;
      var nA = 0.5 + 0.42 * dif, nB = 0.5 - 0.42 * dif;
      e.blocoA.setAttribute("fill", cor(nA)); e.blocoB.setAttribute("fill", cor(nB));
      e.pts.forEach(function (p) {
        var n = p.b ? nB : nA, a = 1.5 + 9 * n, w = 2 + 7 * n;
        p.el.setAttribute("cx", (p.cx + a * Math.sin(w * t + p.f)).toFixed(1));
        p.el.setAttribute("cy", (p.cy + a * Math.cos(1.3 * w * t + p.f)).toFixed(1));
      });
      e.pac.forEach(function (q) {
        var f = (t * 0.6 + q.fase) % 1, x = X + W - 90 + 180 * f;
        q.el.setAttribute("cx", x.toFixed(1)); q.el.setAttribute("cy", q.y);
        q.el.setAttribute("opacity", (dif > 0.04 ? Math.sin(Math.PI * f) * Math.min(1, dif * 3) : 0).toFixed(2));
      });
      if (dif > 0.04) { e.tA.textContent = "maior temperatura"; e.tB.textContent = "menor temperatura"; e.fim.textContent = "calor: de A para B"; }
      else { e.tA.textContent = "mesma temperatura"; e.tB.textContent = "mesma temperatura"; e.fim.textContent = "equilíbrio térmico: a troca para"; }
    }
    return anima(monta, desenha, DUR, 3.5, false, 0.4);
  })();

  /* ---------- tc-term-estados: o arranjo das partículas nos três estados. Sólido: vibram em volta de posições fixas;
     líquido: juntas, mas deslizam umas sobre as outras; gás: afastadas, voam e batem nas paredes. */
  window.QuarksAnimacoes["tc-term-estados"] = (function () {
    var LW = 250, LH = 300, Y0 = 30, XS = [10, 285, 560];
    function monta(box) {
      var svg = svgBase(box, 820, 400), e = { s: [], l: [], g: [] }, r = sorte(21);
      ["sólido", "líquido", "gasoso"].forEach(function (nome, k) {
        el("rect", { x: XS[k], y: Y0, width: LW, height: LH, rx: 18, fill: "#fff", stroke: CAR, "stroke-width": 4 }, svg);
        txt(svg, XS[k] + LW / 2, Y0 + LH + 46, nome, { "text-anchor": "middle", fill: RT, "font-size": 30 });
      });
      for (var i = 0; i < 4; i++) for (var j = 0; j < 4; j++) {
        var cx = XS[0] + 50 + j * 50, cy = Y0 + 120 + i * 46;
        e.s.push({ cx: cx, cy: cy, f: r() * 6.28, el: el("circle", { cx: cx, cy: cy, r: 18, fill: ROXO }, svg) });
      }
      for (var m = 0; m < 15; m++) {
        var lx = XS[1] + 40 + (m % 5) * 42 + (Math.floor(m / 5) % 2) * 20, ly = Y0 + 170 + Math.floor(m / 5) * 40;
        e.l.push({ cx: lx, cy: ly, f1: r() * 6.28, f2: r() * 6.28, k: 0.6 + r() * 0.8, el: el("circle", { cx: lx, cy: ly, r: 18, fill: D }, svg) });
      }
      for (var n = 0; n < 7; n++) e.g.push({ x0: r(), y0: r(), vx: (0.25 + r() * 0.3) * (r() < 0.5 ? -1 : 1), vy: (0.2 + r() * 0.3) * (r() < 0.5 ? -1 : 1),
        el: el("circle", { r: 16, fill: "#C99700" }, svg) });
      return e;
    }
    function tri(x) { x = x - Math.floor(x / 2) * 2; return x < 1 ? x : 2 - x; } // vai e volta entre 0 e 1 (bate na parede)
    function desenha(e, u, t) {
      e.s.forEach(function (p) {
        p.el.setAttribute("cx", (p.cx + 2.2 * Math.sin(9 * t + p.f)).toFixed(1));
        p.el.setAttribute("cy", (p.cy + 2.2 * Math.cos(11 * t + p.f)).toFixed(1));
      });
      e.l.forEach(function (p) {
        var dx = 16 * Math.sin(0.9 * p.k * t + p.f1) + 4 * Math.sin(3.1 * t + p.f2), dy = 7 * Math.sin(0.7 * p.k * t + p.f2) + 3 * Math.cos(2.7 * t + p.f1);
        p.el.setAttribute("cx", (p.cx + dx).toFixed(1)); p.el.setAttribute("cy", (p.cy + dy).toFixed(1));
      });
      e.g.forEach(function (p) {
        var x = XS[2] + 22 + (LW - 44) * tri(p.x0 + p.vx * t), y = Y0 + 22 + (LH - 44) * tri(p.y0 + p.vy * t);
        p.el.setAttribute("cx", x.toFixed(1)); p.el.setAttribute("cy", y.toFixed(1));
      });
    }
    return anima(monta, desenha, 1, Infinity, false, 0.9);
  })();

  /* ---------- tc-term-coluna: termômetro de líquido com o bulbo na água. A água esquenta, o líquido do bulbo dilata um pouco
     e, como o capilar é fino, a coluna sobe bastante. Depois a água esfria e a coluna desce. */
  window.QuarksAnimacoes["tc-term-coluna"] = (function () {
    var DUR = 5, TX = 300, TOPO = 40, BASE = 380, BULBO = 420;
    function monta(box) {
      var svg = svgBase(box, 640, 520), e = {};
      e.agua = el("path", { d: "M170 330 L190 500 L410 500 L430 330 Z", opacity: 0.55 }, svg);
      el("path", { d: "M160 280 L185 505 L415 505 L440 280", fill: "none", stroke: CAR, "stroke-width": 5 }, svg);
      el("rect", { x: TX - 16, y: TOPO - 10, width: 32, height: BASE - TOPO + 30, rx: 16, fill: "#fff", stroke: CAR, "stroke-width": 4 }, svg);
      el("circle", { cx: TX, cy: BULBO, r: 40, fill: LIQ, stroke: CAR, "stroke-width": 4 }, svg);
      el("rect", { x: TX - 12, y: BASE, width: 24, height: 10, fill: LIQ }, svg);
      e.col = el("rect", { x: TX - 6, y: BASE, width: 12, height: 0, fill: LIQ }, svg);
      for (var i = 0; i <= 10; i++) el("line", { x1: TX + 18, y1: BASE - i * 32, x2: TX + (i % 5 ? 30 : 40), y2: BASE - i * 32, stroke: CAR, "stroke-width": 2 }, svg);
      txt(svg, TX + 54, 70, "capilar", { fill: RT, "font-size": 24 });
      txt(svg, TX + 54, 98, "(tubo fino)", { fill: CINZA, "font-size": 20, "font-weight": 700 });
      txt(svg, 40, BULBO + 8, "bulbo", { fill: RT, "font-size": 24 });
      el("line", { x1: 112, y1: BULBO, x2: TX - 46, y2: BULBO, stroke: RT, "stroke-width": 2 }, svg);
      e.rot = txt(svg, 470, 230, "", { fill: DF, "font-size": 24 });
      e.rot2 = txt(svg, 470, 260, "", { fill: DF, "font-size": 24 });
      return e;
    }
    function desenha(e, u) {
      var s = suave(u / DUR), h = 40 + 260 * s;
      e.col.setAttribute("y", BASE - h); e.col.setAttribute("height", h);
      e.agua.setAttribute("fill", cor(0.1 + 0.85 * s));
      e.rot.textContent = s > 0.05 ? "o líquido dilata" : "";
      e.rot2.textContent = s > 0.05 ? "e a coluna sobe" : "";
    }
    return anima(monta, desenha, DUR, 1.5, true);
  })();

  /* ---------- tc-term-escalas: três termômetros iguais lado a lado, graduados em °C, °F e K. O líquido sobe e desce junto
     nos três; as leituras mudam juntas, pela mesma fração do caminho entre o ponto do gelo e o do vapor. */
  window.QuarksAnimacoes["tc-term-escalas"] = (function () {
    var DUR = 6, XS = [110, 340, 570], GELO = 330, VAPOR = 90, BASE = 390;
    var ESC = [{ n: "Celsius", g: 0, v: 100, u: "°C" }, { n: "Fahrenheit", g: 32, v: 212, u: "°F" }, { n: "Kelvin", g: 273, v: 373, u: "K" }];
    function monta(box) {
      var svg = svgBase(box, 760, 560), e = { cols: [], leit: [] };
      el("line", { x1: 30, y1: GELO, x2: 730, y2: GELO, stroke: D, "stroke-width": 2, "stroke-dasharray": "8 7" }, svg);
      el("line", { x1: 30, y1: VAPOR, x2: 730, y2: VAPOR, stroke: "#B5401F", "stroke-width": 2, "stroke-dasharray": "8 7" }, svg);
      txt(svg, 20, GELO - 10, "gelo", { fill: DF, "font-size": 20 });
      txt(svg, 20, VAPOR - 10, "vapor", { fill: "#B5401F", "font-size": 20 });
      ESC.forEach(function (s, k) {
        var x = XS[k];
        el("rect", { x: x - 16, y: 40, width: 32, height: BASE - 30, rx: 16, fill: "#fff", stroke: CAR, "stroke-width": 4 }, svg);
        el("circle", { cx: x, cy: BASE + 30, r: 32, fill: LIQ, stroke: CAR, "stroke-width": 4 }, svg);
        el("rect", { x: x - 6, y: BASE - 2, width: 12, height: 8, fill: LIQ }, svg);
        e.cols.push(el("rect", { x: x - 6, width: 12, fill: LIQ }, svg));
        txt(svg, x + 26, GELO + 8, String(s.g), { "font-size": 22 });
        txt(svg, x + 26, VAPOR + 8, String(s.v), { "font-size": 22 });
        txt(svg, x, 30, s.n, { "text-anchor": "middle", fill: RT, "font-size": 22 });
        e.leit.push(txt(svg, x, BASE + 108, "", { "text-anchor": "middle", "font-size": 28, style: "font-variant-numeric:tabular-nums" }));
      });
      return e;
    }
    function desenha(e, u) {
      var f = suave(u / DUR) * 1.0, y = GELO - (GELO - VAPOR) * f;
      e.cols.forEach(function (c) { c.setAttribute("y", y); c.setAttribute("height", BASE - y); });
      var C = 5 * Math.round(20 * f), val = [C, 1.8 * C + 32, C + 273]; // de 5 em 5 °C: as três leituras saem inteiras
      ESC.forEach(function (s, k) { e.leit[k].textContent = fmt(val[k], 0) + " " + s.u; });
    }
    return anima(monta, desenha, DUR, 1.5, true);
  })();

  /* ---------- tc-term-zero: pressão de um gás com o volume fixo. Os pontos medidos caem em linha reta conforme o gás esfria;
     prolongada, a reta chega a pressão zero em −273 °C: o zero absoluto. As partículas do gás vão ficando mais lentas. */
  window.QuarksAnimacoes["tc-term-zero"] = (function () {
    var DUR = 8, X0 = 90, X1 = 560, Y0 = 400, TMIN = -300, TMAX = 100, PMAX = 1.5;
    function px(T) { return X0 + (X1 - X0) * (T - TMIN) / (TMAX - TMIN); }
    function py(T) { return Y0 - 300 * ((T + 273) / 373) / PMAX * 1.2; }
    function monta(box) {
      var svg = svgBase(box, 820, 480), e = { pts: [], gas: [] }, r = sorte(9);
      el("path", { d: "M" + X0 + " " + (Y0 - 330) + " L" + X0 + " " + Y0 + " L" + (X1 + 20) + " " + Y0, fill: "none", stroke: CAR, "stroke-width": 3 }, svg);
      el("line", { x1: px(0), y1: Y0, x2: px(0), y2: Y0 - 320, stroke: LIN, "stroke-width": 2 }, svg);
      txt(svg, X0 + 10, Y0 - 330, "p", { "font-size": 26 });
      txt(svg, X1 + 20, Y0 - 14, "T (°C)", { "text-anchor": "end", "font-size": 22 });
      txt(svg, px(0), Y0 + 32, "0", { "text-anchor": "middle", "font-size": 22 });
      txt(svg, px(100), Y0 + 32, "100", { "text-anchor": "middle", "font-size": 22 });
      e.reta = el("line", { x1: px(100), y1: py(100), x2: px(0), y2: py(0), stroke: D, "stroke-width": 5 }, svg);
      e.prol = el("line", { x1: px(0), y1: py(0), x2: px(0), y2: py(0), stroke: D, "stroke-width": 4, "stroke-dasharray": "10 8" }, svg);
      [100, 75, 50, 25, 0].forEach(function (T) { e.pts.push({ T: T, el: el("circle", { cx: px(T), cy: py(T), r: 9, fill: DF, opacity: 0 }, svg) }); });
      e.zero = el("circle", { cx: px(-273), cy: Y0, r: 11, fill: AM, stroke: CAR, "stroke-width": 3, opacity: 0 }, svg);
      e.rz = txt(svg, px(-273), Y0 + 36, "−273 °C", { "text-anchor": "middle", fill: RT, "font-size": 26, opacity: 0 });
      e.rz2 = txt(svg, px(-273) + 52, Y0 - 10, "p = 0", { fill: RT, "font-size": 22, opacity: 0 });
      // recipiente de volume fixo
      el("rect", { x: 620, y: 80, width: 180, height: 180, rx: 14, fill: "#fff", stroke: CAR, "stroke-width": 4 }, svg);
      txt(svg, 710, 296, "volume fixo", { "text-anchor": "middle", fill: CINZA, "font-size": 22, "font-weight": 700 });
      for (var i = 0; i < 8; i++) e.gas.push({ x0: r(), y0: r(), vx: 0.3 + r() * 0.4, vy: 0.25 + r() * 0.4, pos: [r(), r()], el: el("circle", { r: 10, fill: ROXO }, svg) });
      e.tl = txt(svg, 710, 340, "", { "text-anchor": "middle", fill: DF, "font-size": 24 });
      return e;
    }
    function desenha(e, u, t) {
      var fase = u / DUR, n = Math.min(5, Math.floor(fase * 10)); // pontos de 100 °C a 0 °C, um a um
      e.pts.forEach(function (p, i) { p.el.setAttribute("opacity", i < n ? 1 : 0); });
      var Tcur = n > 0 ? 100 - 25 * (n - 1) : 100;
      var s = suave((fase - 0.5) / 0.35); // prolongamento
      var Tp = -273 * s;
      e.prol.setAttribute("x2", px(Tp)); e.prol.setAttribute("y2", py(Tp));
      if (s > 0) Tcur = Tp;
      var fim = s >= 1 ? 1 : 0;
      e.zero.setAttribute("opacity", fim); e.rz.setAttribute("opacity", fim); e.rz2.setAttribute("opacity", fim);
      e.tl.textContent = s > 0 ? "prolongando a reta" : "esfriando o gás";
      var v = (Tcur + 273) / 373; // agitação proporcional à temperatura absoluta (só a ideia)
      e.gas.forEach(function (g) {
        g.pos[0] += g.vx * v * 0.016; g.pos[1] += g.vy * v * 0.016;
        var tri = function (x) { x = x - Math.floor(x / 2) * 2; return x < 1 ? x : 2 - x; };
        g.el.setAttribute("cx", (632 + 156 * tri(g.x0 + g.pos[0])).toFixed(1));
        g.el.setAttribute("cy", (92 + 156 * tri(g.y0 + g.pos[1])).toFixed(1));
      });
    }
    return anima(monta, desenha, DUR, 3, false, 0);
  })();

  /* ---------- tc-term-funcao: o termômetro sem marcas do exemplo da apostila. A coluna mede 2 cm no gelo e 22 cm no vapor;
     enquanto ela sobe, a leitura sai da função termométrica T = 5h − 10 e o ponto anda na reta do gráfico h × T. */
  window.QuarksAnimacoes["tc-term-funcao"] = (function () {
    var DUR = 6, TX = 90, BASE = 430, ESC = 17; // 17 px por cm
    var GX0 = 300, GX1 = 760, GY0 = 430, GY1 = 60; // gráfico: T de 0 a 100 (x), h de 0 a 24 (y)
    function gx(T) { return GX0 + (GX1 - GX0) * T / 100; }
    function gy(h) { return GY0 - (GY0 - GY1) * h / 24; }
    function monta(box) {
      var svg = svgBase(box, 800, 520), e = {};
      el("rect", { x: TX - 16, y: BASE - 24 * ESC - 10, width: 32, height: 24 * ESC + 20, rx: 16, fill: "#fff", stroke: CAR, "stroke-width": 4 }, svg);
      el("circle", { cx: TX, cy: BASE + 34, r: 34, fill: LIQ, stroke: CAR, "stroke-width": 4 }, svg);
      el("rect", { x: TX - 6, y: BASE - 2, width: 12, height: 8, fill: LIQ }, svg);
      e.col = el("rect", { x: TX - 6, width: 12, fill: LIQ }, svg);
      // régua
      for (var c = 0; c <= 24; c += 2) {
        el("line", { x1: TX - 44, y1: BASE - c * ESC, x2: TX - (c % 4 ? 30 : 24), y2: BASE - c * ESC, stroke: CINZA, "stroke-width": 2 }, svg);
      }
      [2, 22].forEach(function (c) { txt(svg, TX - 52, BASE - c * ESC + 8, c + " cm", { "text-anchor": "end", fill: CINZA, "font-size": 18 }); });
      // gráfico
      el("path", { d: "M" + GX0 + " " + (GY1 - 20) + " L" + GX0 + " " + GY0 + " L" + (GX1 + 20) + " " + GY0, fill: "none", stroke: CAR, "stroke-width": 3 }, svg);
      [0, 50, 100].forEach(function (T) { txt(svg, gx(T), GY0 + 30, String(T), { "text-anchor": "middle", "font-size": 20 }); });
      [2, 12, 22].forEach(function (h) {
        txt(svg, GX0 - 10, gy(h) + 7, String(h), { "text-anchor": "end", "font-size": 20 });
        el("line", { x1: GX0, y1: gy(h), x2: GX1, y2: gy(h), stroke: LIN, "stroke-width": 2 }, svg);
      });
      txt(svg, GX0 + 10, GY1 - 24, "h (cm)", { "font-size": 22 });
      txt(svg, GX1 - 30, GY0 - 14, "T (°C)", { "font-size": 22 });
      el("line", { x1: gx(0), y1: gy(2), x2: gx(100), y2: gy(22), stroke: D, "stroke-width": 5 }, svg);
      e.gv = el("line", { stroke: CINZA, "stroke-width": 2, "stroke-dasharray": "6 5" }, svg);
      e.gh = el("line", { stroke: CINZA, "stroke-width": 2, "stroke-dasharray": "6 5" }, svg);
      e.pt = el("circle", { r: 10, fill: AM, stroke: CAR, "stroke-width": 3 }, svg);
      e.lh = txt(svg, 470, 500, "", { "text-anchor": "middle", "font-size": 28, style: "font-variant-numeric:tabular-nums" });
      return e;
    }
    function desenha(e, u) {
      var h = 2 + 20 * suave(u / DUR), hr = Math.round(h * 10) / 10, T = 5 * hr - 10, y = BASE - h * ESC;
      e.col.setAttribute("y", y); e.col.setAttribute("height", BASE - y);
      var X = gx(5 * h - 10), Y = gy(h);
      e.pt.setAttribute("cx", X); e.pt.setAttribute("cy", Y);
      e.gv.setAttribute("x1", X); e.gv.setAttribute("x2", X); e.gv.setAttribute("y1", Y); e.gv.setAttribute("y2", GY0);
      e.gh.setAttribute("x1", GX0); e.gh.setAttribute("x2", X); e.gh.setAttribute("y1", Y); e.gh.setAttribute("y2", Y);
      e.lh.textContent = "h = " + fmt(hr, 1) + " cm  →  T = 5h − 10 = " + fmt(T, T % 1 ? 1 : 0) + " °C";
    }
    return anima(monta, desenha, DUR, 1.5, true);
  })();

  document.addEventListener("DOMContentLoaded", function () {
    ["tc-term-agitacao", "tc-term-equilibrio", "tc-term-estados", "tc-term-coluna", "tc-term-escalas", "tc-term-zero", "tc-term-funcao"].forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
