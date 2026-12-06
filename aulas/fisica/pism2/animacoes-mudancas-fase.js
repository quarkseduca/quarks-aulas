/* Animações das partes de Mudanças de fase (Física, PISM II): estados físicos, calor latente, curva de aquecimento,
   superfusão, evaporação, diagrama de fases, ponto crítico, regelo e o diagrama do gás carbônico.
   Todas as animações deste arquivo começam por "tc-fase-". Só rodam na tela aberta, depois do clique que mostra a figura,
   e mostram a figura parada quando o sistema pede menos movimento (prefers-reduced-motion).
   Os valores numéricos são os da apostila (cap. 6, 6.4); onde a apostila não dá número, a figura não mostra número. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var D = "#0F8B8D", DF = "#0B6B6D", DE = "#052E30", ROXO = "#6551D1", RT = "#3F2FA0", AM = "#FFD10C", AMT = "#8A6A00";
  var CAR = "#292B2C", CINZA = "#5E5A70", LIN = "#DCD6F3", AGUA = "#BFE6E6", GELO = "#F4F2FB", GELOB = "#9C93C4", LILAS = "#F1EEFD";

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": 800, "font-size": 26 }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function reduz() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function lim(u) { return Math.max(0, Math.min(1, u)); }
  function suave(u) { u = lim(u); return u * u * (3 - 2 * u); }
  function milhar(n) { n = Math.round(n); var s = String(Math.abs(n)); if (s.length > 4) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, " "); return (n < 0 ? "−" : "") + s; }
  function grau(n) { return (n < 0 ? "−" : "") + Math.abs(Math.round(n)) + " °C"; }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  /* Gerador pseudoaleatório com semente: a figura é sempre a mesma. */
  function rng(sem) { var s = sem >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  /* Reflete x no intervalo [a, b] (onda triangular): partícula que bate na parede e volta. */
  function reflete(x, a, b) { var L = b - a, u = ((x - a) % (2 * L) + 2 * L) % (2 * L); return a + (u <= L ? u : 2 * L - u); }

  /* Laço com ciclo: desenha(e, t) com t de 0 a DUR, para PAUSA segundos e recomeça (monta de novo). */
  function anima(monta, desenha, DUR, PAUSA) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, DUR); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var t = (agora - t0) / 1000;
          if (t > DUR + PAUSA) { t0 = agora; t = 0; e = box._estado = monta(box); }
          desenha(e, Math.min(DUR, t), t);
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); }
    };
  }
  /* Laço contínuo (sem fim): desenha(e, t) com t crescendo; parado em T_PARADO quando o sistema pede menos movimento. */
  function continuo(monta, desenha, T_PARADO) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (reduz()) { desenha(e, T_PARADO); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          desenha(e, (agora - t0) / 1000);
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 0); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0); }
    };
  }

  /* ---------- tc-fase-estados: sólido, líquido e gás lado a lado.
     No sólido, as partículas só vibram no retículo; no líquido, ficam juntas e deslizam umas sobre as outras;
     no gás, ficam afastadas e correm pelo recipiente todo. */
  window.QuarksAnimacoes["tc-fase-estados"] = (function () {
    var X = [10, 320, 630], W = 260, Y = 70, H = 280;
    function monta(box) {
      var svg = svgBase(box, 900, 440), e = { sol: [], liq: [], gas: [] }, r = rng(7);
      ["sólido", "líquido", "gás"].forEach(function (nome, k) {
        txt(svg, X[k] + W / 2, 44, nome, { "text-anchor": "middle", fill: k === 0 ? RT : k === 1 ? DF : CAR, "font-size": 32 });
        el("rect", { x: X[k], y: Y, width: W, height: H, rx: 14, fill: "#fff", stroke: CAR, "stroke-width": 4 }, svg);
      });
      el("rect", { x: X[1] + 3, y: Y + 96, width: W - 6, height: H - 99, rx: 10, fill: AGUA, opacity: 0.55 }, svg);
      for (var i = 0; i < 5; i++) for (var j = 0; j < 5; j++) {
        var cx = X[0] + 46 + j * 42, cy = Y + 56 + i * 42;
        e.sol.push({ c: el("circle", { cx: cx, cy: cy, r: 15, fill: ROXO }, svg), x: cx, y: cy, f: r() * 6 });
      }
      for (var n = 0; n < 24; n++) {
        var lx = X[1] + 30 + (n % 6) * 40 + (Math.floor(n / 6) % 2) * 18, ly = Y + 118 + Math.floor(n / 6) * 38;
        e.liq.push({ c: el("circle", { cx: lx, cy: ly, r: 15, fill: D }, svg), x: lx, y: ly, f: r() * 6, a: 8 + r() * 8 });
      }
      for (var g = 0; g < 7; g++) {
        e.gas.push({ c: el("circle", { cx: 0, cy: 0, r: 15, fill: CINZA }, svg), x: X[2] + 20 + r() * (W - 40), y: Y + 20 + r() * (H - 40),
          vx: (r() < 0.5 ? -1 : 1) * (45 + r() * 35), vy: (r() < 0.5 ? -1 : 1) * (35 + r() * 35) });
      }
      ["forma e volume definidos", "volume definido", "ocupa todo o volume"].forEach(function (s, k) {
        txt(svg, X[k] + W / 2, Y + H + 40, s, { "text-anchor": "middle", fill: CINZA, "font-size": 22, "font-weight": 700 });
      });
      return e;
    }
    function desenha(e, t) {
      e.sol.forEach(function (p) {
        p.c.setAttribute("transform", "translate(" + (1.8 * Math.sin(5 * t + p.f)).toFixed(2) + " " + (1.8 * Math.cos(6 * t + 1.3 * p.f)).toFixed(2) + ")");
      });
      e.liq.forEach(function (p) {
        var dx = p.a * Math.sin(0.6 * t + p.f), dy = 3 * Math.sin(0.9 * t + 2 * p.f);
        var x = reflete(p.x + dx, X[1] + 18, X[1] + W - 18);
        p.c.setAttribute("cx", x.toFixed(1)); p.c.setAttribute("cy", (p.y + dy).toFixed(1));
      });
      e.gas.forEach(function (p) {
        p.c.setAttribute("cx", reflete(p.x + p.vx * t, X[2] + 17, X[2] + W - 17).toFixed(1));
        p.c.setAttribute("cy", reflete(p.y + p.vy * t, Y + 17, Y + H - 17).toFixed(1));
      });
    }
    return continuo(monta, desenha, 0);
  })();

  /* ---------- tc-fase-fusao: 200 g de gelo a 0 °C no fogo (exemplo da apostila).
     Enquanto há gelo, o termômetro fica parado em 0 °C, e o calor recebido vai subindo: 80 cal por grama, 16 000 cal ao todo.
     Só depois de o gelo derreter a água esquenta (200 cal por grau, com c = 1 cal/(g·°C)). */
  window.QuarksAnimacoes["tc-fase-fusao"] = (function () {
    var BX = 50, BY = 110, BW = 290, BH = 290, QF = 16000, QT = 20000, TMAX = 20;
    function monta(box) {
      var svg = svgBase(box, 820, 480), e = { cubos: [] };
      e.agua = el("rect", { x: BX + 5, y: BY + 140, width: BW - 10, height: BH - 145, fill: AGUA }, svg);
      [[BX + 30, 0], [BX + 112, 10], [BX + 196, 4], [BX + 70, 74], [BX + 160, 80]].forEach(function (c) {
        e.cubos.push({ r: el("rect", { rx: 8, fill: GELO, stroke: GELOB, "stroke-width": 3 }, svg), x: c[0] + 31, y: BY + 150 + c[1] + 31 });
      });
      el("path", { d: "M" + BX + " " + (BY + 10) + " L" + BX + " " + (BY + BH) + " L" + (BX + BW) + " " + (BY + BH) + " L" + (BX + BW) + " " + (BY + 10), fill: "none", stroke: CAR, "stroke-width": 6, "stroke-linejoin": "round" }, svg);
      [0, 1, 2].forEach(function (k) {
        el("path", { d: "M" + (BX + 80 + 65 * k) + " " + (BY + BH + 60) + " q -22 -26 0 -46 q 22 20 0 46 Z", fill: AM, stroke: AMT, "stroke-width": 2 }, svg);
      });
      /* termômetro */
      var TX = 400, T0 = 360, T1 = 140;
      el("rect", { x: TX - 13, y: T1 - 30, width: 26, height: T0 - T1 + 40, rx: 13, fill: "#fff", stroke: CAR, "stroke-width": 4 }, svg);
      el("circle", { cx: TX, cy: T0 + 22, r: 24, fill: "#E5484D", stroke: CAR, "stroke-width": 4 }, svg);
      e.col = el("rect", { x: TX - 6, width: 12, fill: "#E5484D" }, svg);
      e.tPix = function (T) { return T0 - (T0 - T1) * T / TMAX; };
      el("line", { x1: TX + 16, y1: T0, x2: TX + 34, y2: T0, stroke: CAR, "stroke-width": 3 }, svg);
      txt(svg, TX + 40, T0 + 9, "0 °C", { fill: CAR, "font-size": 22 });
      el("line", { x1: TX + 16, y1: T1, x2: TX + 34, y2: T1, stroke: CAR, "stroke-width": 3 }, svg);
      txt(svg, TX + 40, T1 + 9, "20 °C", { fill: CAR, "font-size": 22 });
      var x0 = 520;
      txt(svg, x0, 60, "200 g de gelo a 0 °C", { fill: RT, "font-size": 28 });
      e.q = txt(svg, x0, 150, "", { fill: CAR, "font-size": 34, style: "font-variant-numeric:tabular-nums" });
      e.t = txt(svg, x0, 210, "", { fill: "#C0392B", "font-size": 34, style: "font-variant-numeric:tabular-nums" });
      e.s1 = txt(svg, x0, 290, "", { fill: DF, "font-size": 25 });
      e.s2 = txt(svg, x0, 326, "", { fill: DF, "font-size": 25 });
      return e;
    }
    function desenha(e, t) {
      var Q = QT * lim(t / 9) , f = Math.max(0, 1 - Q / QF), T = Q <= QF ? 0 : (Q - QF) / 200;
      e.cubos.forEach(function (c) {
        var l = 62 * Math.sqrt(f);
        c.r.setAttribute("x", c.x - l / 2); c.r.setAttribute("y", c.y - l / 2); c.r.setAttribute("width", l); c.r.setAttribute("height", l);
        c.r.setAttribute("opacity", f > 0.01 ? 1 : 0);
      });
      var yT = e.tPix(T);
      e.col.setAttribute("y", yT); e.col.setAttribute("height", 382 - yT);
      e.q.textContent = "Q = " + milhar(Math.round(Q / 100) * 100) + " cal";
      e.t.textContent = "T = " + grau(T);
      if (Q < QF) { e.s1.textContent = "o calor entra e o gelo derrete,"; e.s2.textContent = "mas a temperatura fica parada"; }
      else { e.s1.textContent = "16 000 cal: todo o gelo derreteu;"; e.s2.textContent = "agora a água esquenta"; }
    }
    return anima(monta, desenha, 9, 3.5);
  })();

  /* ---------- tc-fase-curva: curva de aquecimento de 100 g de água, de gelo a −20 °C até vapor a 120 °C (figura da apostila).
     O ponto anda com o calor recebido; ao lado, o que há no recipiente em cada trecho. Os patamares são as mudanças de fase. */
  window.QuarksAnimacoes["tc-fase-curva"] = (function () {
    var P = [[0, -20], [1, 0], [9, 0], [19, 100], [73, 100], [74, 120]], NOMES = ["A", "B", "C", "D", "E", "F"];
    var GX0 = 90, GX1 = 640, GY0 = 420, GY1 = 70;
    function px(Q) { return GX0 + (GX1 - GX0) * Q / 74; }
    function py(T) { return GY0 - (GY0 - GY1) * (T + 20) / 140; }
    var TRECHOS = [
      ["AB: o gelo esquenta", "calor sensível"], ["BC: fusão a 0 °C", "gelo e água juntos"], ["CD: a água esquenta", "calor sensível"],
      ["DE: ebulição a 100 °C", "água e vapor juntos"], ["EF: o vapor esquenta", "calor sensível"]];
    function monta(box) {
      var svg = svgBase(box, 900, 500), e = {};
      el("path", { d: "M" + GX0 + " " + (GY1 - 30) + " L" + GX0 + " " + (GY0 + 30) + " M" + (GX0 - 10) + " " + py(-20) + " L" + (GX1 + 40) + " " + py(-20), stroke: CAR, "stroke-width": 3, fill: "none" }, svg);
      var tz = py(0);
      el("line", { x1: GX0, y1: tz, x2: GX1 + 30, y2: tz, stroke: LIN, "stroke-width": 2, "stroke-dasharray": "6 6" }, svg);
      [[-20, "−20"], [0, "0"], [100, "100"], [120, "120"]].forEach(function (k) {
        txt(svg, GX0 - 12, py(k[0]) + 8, k[1], { "text-anchor": "end", fill: CAR, "font-size": 20, "font-weight": 700 });
      });
      [[1, "1"], [9, "9"], [19, "19"], [73, "73"]].forEach(function (k) {
        txt(svg, px(k[0]) + (k[0] === 1 ? -4 : 0), py(-20) + 28, k[1], { "text-anchor": "middle", fill: CAR, "font-size": 20, "font-weight": 700 });
      });
      txt(svg, GX0 + 10, GY1 - 36, "T (°C)", { fill: CAR, "font-size": 22 });
      txt(svg, GX1 + 40, py(-20) + 30, "Q (kcal)", { "text-anchor": "end", fill: CAR, "font-size": 22 });
      e.traco = el("polyline", { fill: "none", stroke: D, "stroke-width": 6, "stroke-linejoin": "round", "stroke-linecap": "round" }, svg);
      e.letras = P.map(function (p, i) {
        return txt(svg, px(p[0]) + (i === 0 ? 10 : i === 1 ? -6 : 6), py(p[1]) - 14, NOMES[i], { "text-anchor": "middle", fill: DE, "font-size": 22, opacity: 0 });
      });
      e.pt = el("circle", { r: 11, fill: AM, stroke: CAR, "stroke-width": 3 }, svg);
      /* recipiente */
      var RX = 700, RY = 150, RW = 170, RH = 200;
      e.vapor = el("g", {}, svg);
      e.bolhas = [];
      var r = rng(3);
      for (var i = 0; i < 9; i++) e.bolhas.push(el("circle", { cx: RX + 20 + r() * (RW - 40), cy: RY + 20 + r() * 80, r: 5 + r() * 3, fill: "none", stroke: CINZA, "stroke-width": 2.5 }, e.vapor));
      e.agua = el("rect", { x: RX + 4, width: RW - 8, fill: AGUA }, svg);
      e.gelos = [];
      [[RX + 22, RY + 120], [RX + 92, RY + 128], [RX + 50, RY + 60], [RX + 112, RY + 66]].forEach(function (c) {
        var g = el("rect", { x: c[0], y: c[1], width: 48, height: 48, rx: 6, fill: GELO, stroke: GELOB, "stroke-width": 3 }, svg);
        g.dataset.cx = c[0] + 24; g.dataset.cy = c[1] + 24; e.gelos.push(g);
      });
      el("path", { d: "M" + RX + " " + RY + " L" + RX + " " + (RY + RH) + " L" + (RX + RW) + " " + (RY + RH) + " L" + (RX + RW) + " " + RY, fill: "none", stroke: CAR, "stroke-width": 5 }, svg);
      e.RY = RY; e.RH = RH;
      e.l1 = txt(svg, 785, 395, "", { "text-anchor": "middle", fill: DE, "font-size": 23 });
      e.l2 = txt(svg, 785, 428, "", { "text-anchor": "middle", fill: CINZA, "font-size": 21, "font-weight": 700 });
      e.leit = txt(svg, 785, 110, "", { "text-anchor": "middle", fill: CAR, "font-size": 24, style: "font-variant-numeric:tabular-nums" });
      return e;
    }
    function desenha(e, t, tt) {
      var Q = 74 * lim(t / 11), pts = [], k = 0;
      for (var i = 0; i < P.length - 1; i++) if (Q >= P[i][0]) k = i;
      for (var j = 0; j <= k; j++) pts.push(px(P[j][0]).toFixed(1) + "," + py(P[j][1]).toFixed(1));
      var a = P[k], b = P[k + 1], u = (Q - a[0]) / (b[0] - a[0]), T = a[1] + (b[1] - a[1]) * u;
      pts.push(px(Q).toFixed(1) + "," + py(T).toFixed(1));
      e.traco.setAttribute("points", pts.join(" "));
      e.pt.setAttribute("cx", px(Q)); e.pt.setAttribute("cy", py(T));
      e.letras.forEach(function (l, i) { l.setAttribute("opacity", Q >= P[i][0] ? 1 : 0); });
      /* o que há no recipiente: fração de gelo (até C), fração de água (até E) */
      var gelo = k === 0 ? 1 : k === 1 ? 1 - u : 0, agua = k <= 1 ? 1 - gelo : k === 2 ? 1 : k === 3 ? 1 - u : 0;
      e.gelos.forEach(function (g) {
        var l = 48 * Math.sqrt(gelo), cx = +g.dataset.cx, cy = +g.dataset.cy;
        g.setAttribute("x", cx - l / 2); g.setAttribute("y", cy - l / 2); g.setAttribute("width", l); g.setAttribute("height", l);
        g.setAttribute("opacity", gelo > 0.02 ? 1 : 0);
      });
      var h = 150 * agua;
      e.agua.setAttribute("y", e.RY + e.RH - 4 - h); e.agua.setAttribute("height", h);
      var vap = k >= 3 ? (k === 3 ? u : 1) : 0;
      e.vapor.setAttribute("opacity", vap.toFixed(2));
      e.bolhas.forEach(function (bo, i) { bo.setAttribute("transform", "translate(0 " + (4 * Math.sin((tt || 0) * 2 + i)).toFixed(1) + ")"); });
      e.l1.textContent = TRECHOS[k][0]; e.l2.textContent = TRECHOS[k][1];
      e.leit.textContent = "Q = " + String(Math.round(Q)) + " kcal · T = " + grau(T);
    }
    return anima(monta, desenha, 11, 3.5);
  })();

  /* ---------- tc-fase-superfusao: água em superfusão (caso da apostila). A água esfria, passa de 0 °C sem congelar e chega a −8 °C;
     agitada, um décimo dela congela de uma vez e o calor liberado leva tudo de volta a 0 °C, com gelo e água juntos. */
  window.QuarksAnimacoes["tc-fase-superfusao"] = (function () {
    var GX0 = 80, GX1 = 520, GY0 = 360, GY1 = 60;
    function py(T) { return GY0 - (GY0 - GY1) * (T + 10) / 20; }
    function px(s) { return GX0 + (GX1 - GX0) * s / 10; }
    /* T em função do tempo de tela s (0 a 10): esfria de 6 °C a −8 °C até s = 5, salta a 0 °C e fica. */
    function temp(s) { return s <= 5 ? 6 - 14 * s / 5 : s <= 5.25 ? -8 + 8 * (s - 5) / 0.25 : 0; }
    function monta(box) {
      var svg = svgBase(box, 860, 440), e = {};
      el("path", { d: "M" + GX0 + " " + (GY1 - 20) + " L" + GX0 + " " + (GY0 + 20) + " M" + GX0 + " " + py(0) + " L" + (GX1 + 30) + " " + py(0), stroke: CAR, "stroke-width": 3, fill: "none" }, svg);
      el("line", { x1: GX0, y1: py(-8), x2: GX1, y2: py(-8), stroke: LIN, "stroke-width": 2, "stroke-dasharray": "6 6" }, svg);
      txt(svg, GX0 - 10, py(0) + 8, "0", { "text-anchor": "end", fill: CAR, "font-size": 22 });
      txt(svg, GX0 - 10, py(-8) + 8, "−8", { "text-anchor": "end", fill: CAR, "font-size": 22 });
      txt(svg, GX0 + 10, GY1 - 26, "T (°C)", { fill: CAR, "font-size": 22 });
      txt(svg, GX1 + 30, py(0) - 12, "t", { "text-anchor": "end", fill: CAR, "font-size": 24, "font-style": "italic" });
      e.traco = el("polyline", { fill: "none", stroke: D, "stroke-width": 6, "stroke-linejoin": "round" }, svg);
      e.pt = el("circle", { r: 10, fill: AM, stroke: CAR, "stroke-width": 3 }, svg);
      e.ag = txt(svg, px(5) + 16, py(-8) + 6, "agitou!", { fill: "#C0392B", "font-size": 24, opacity: 0 });
      /* garrafa */
      var BX = 640, BY = 120;
      el("path", { d: "M" + (BX + 40) + " " + BY + " L" + (BX + 40) + " " + (BY + 40) + " Q" + BX + " " + (BY + 70) + " " + BX + " " + (BY + 110) + " L" + BX + " " + (BY + 260) + " Q" + BX + " " + (BY + 280) + " " + (BX + 20) + " " + (BY + 280) + " L" + (BX + 120) + " " + (BY + 280) + " Q" + (BX + 140) + " " + (BY + 280) + " " + (BX + 140) + " " + (BY + 260) + " L" + (BX + 140) + " " + (BY + 110) + " Q" + (BX + 140) + " " + (BY + 70) + " " + (BX + 100) + " " + (BY + 40) + " L" + (BX + 100) + " " + BY + " Z", fill: AGUA, stroke: CAR, "stroke-width": 5 }, svg);
      e.cris = el("g", { opacity: 0 }, svg);
      var r = rng(11);
      for (var i = 0; i < 14; i++) {
        var cx = BX + 24 + r() * 92, cy = BY + 120 + r() * 140, s = 7 + r() * 5;
        el("path", { d: "M" + (cx - s) + " " + cy + " L" + (cx + s) + " " + cy + " M" + (cx - s / 2) + " " + (cy - s * 0.87) + " L" + (cx + s / 2) + " " + (cy + s * 0.87) + " M" + (cx - s / 2) + " " + (cy + s * 0.87) + " L" + (cx + s / 2) + " " + (cy - s * 0.87), stroke: "#fff", "stroke-width": 3.5, "stroke-linecap": "round" }, e.cris);
      }
      e.g = el("g", {}, svg);
      e.l1 = txt(svg, BX + 70, BY + 320, "", { "text-anchor": "middle", fill: DE, "font-size": 23 });
      e.l2 = txt(svg, BX + 70, BY + 352, "", { "text-anchor": "middle", fill: CINZA, "font-size": 21, "font-weight": 700 });
      e.lt = txt(svg, BX + 70, BY - 24, "", { "text-anchor": "middle", fill: CAR, "font-size": 26, style: "font-variant-numeric:tabular-nums" });
      return e;
    }
    function desenha(e, t) {
      var s = 10 * lim(t / 8), pts = [];
      for (var k = 0; k <= 40; k++) { var q = s * k / 40; pts.push(px(q).toFixed(1) + "," + py(temp(q)).toFixed(1)); }
      e.traco.setAttribute("points", pts.join(" "));
      var T = temp(s);
      e.pt.setAttribute("cx", px(s)); e.pt.setAttribute("cy", py(T));
      e.ag.setAttribute("opacity", s >= 5 ? 1 : 0);
      e.cris.setAttribute("opacity", s >= 5.05 ? 1 : 0);
      e.lt.textContent = "T = " + grau(T);
      if (s < 2.15) { e.l1.textContent = "água esfriando"; e.l2.textContent = ""; }
      else if (s < 5) { e.l1.textContent = "abaixo de 0 °C"; e.l2.textContent = "e ainda líquida"; }
      else { e.l1.textContent = "congela 1/10"; e.l2.textContent = "e tudo volta a 0 °C"; }
    }
    return anima(monta, desenha, 8, 3.5);
  })();

  /* ---------- tc-fase-evaporacao: moléculas de um líquido com velocidades diferentes (as mais rápidas em amarelo).
     Só as rápidas que chegam à superfície escapam; a barra mostra a agitação média das que ficam, que vai caindo: o líquido esfria. */
  window.QuarksAnimacoes["tc-fase-evaporacao"] = (function () {
    var X0 = 70, X1 = 560, YS = 230, Y1 = 400, N = 30, VLIM = 150, DUR = 14;
    function monta(box) {
      var svg = svgBase(box, 820, 440), e = { p: [], fuga: 0 }, r = rng(5);
      el("rect", { x: X0, y: YS, width: X1 - X0, height: Y1 - YS, fill: AGUA, opacity: 0.6 }, svg);
      el("path", { d: "M" + (X0 - 6) + " " + (YS - 40) + " L" + (X0 - 6) + " " + (Y1 + 6) + " L" + (X1 + 6) + " " + (Y1 + 6) + " L" + (X1 + 6) + " " + (YS - 40), fill: "none", stroke: CAR, "stroke-width": 5 }, svg);
      el("line", { x1: X0, y1: YS, x2: X1, y2: YS, stroke: DF, "stroke-width": 3 }, svg);
      for (var i = 0; i < N; i++) {
        var rapida = i % 6 === 0, v = rapida ? 190 + r() * 40 : 50 + r() * 60, ang = r() * 2 * Math.PI;
        e.p.push({ x: X0 + 20 + r() * (X1 - X0 - 40), y: YS + 20 + r() * (Y1 - YS - 40), vx: v * Math.cos(ang), vy: v * Math.sin(ang), v: v, livre: false, op: 1,
          c: el("circle", { r: 11, fill: rapida ? AM : D, stroke: rapida ? AMT : "none", "stroke-width": 2 }, svg) });
      }
      var BX = 640;
      txt(svg, BX + 40, 60, "agitação média", { "text-anchor": "middle", fill: CAR, "font-size": 21, "font-weight": 700 });
      txt(svg, BX + 40, 86, "das que ficam", { "text-anchor": "middle", fill: CAR, "font-size": 21, "font-weight": 700 });
      el("rect", { x: BX + 10, y: 110, width: 60, height: 290, rx: 10, fill: "#fff", stroke: CAR, "stroke-width": 3 }, svg);
      e.barra = el("rect", { x: BX + 16, width: 48, rx: 6, fill: "#E5484D" }, svg);
      e.msg = txt(svg, (X0 + X1) / 2, 60, "", { "text-anchor": "middle", fill: DF, "font-size": 25 });
      e.e0 = null; e.tant = 0;
      return e;
    }
    function media(e) { var s = 0, n = 0; e.p.forEach(function (p) { if (!p.livre) { s += p.v * p.v; n++; } }); return n ? s / n : 0; }
    function passo(e, dt) {
      e.p.forEach(function (p) {
        if (p.livre) { p.y -= 90 * dt; p.x += p.vx * 0.2 * dt; p.op = Math.max(0, p.op - dt / 1.6); return; }
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.x < X0 + 12) { p.x = X0 + 12; p.vx = Math.abs(p.vx); }
        if (p.x > X1 - 12) { p.x = X1 - 12; p.vx = -Math.abs(p.vx); }
        if (p.y > Y1 - 12) { p.y = Y1 - 12; p.vy = -Math.abs(p.vy); }
        if (p.y < YS + 12) {
          if (p.v > VLIM) { p.livre = true; e.fuga++; }
          else { p.y = YS + 12; p.vy = Math.abs(p.vy); }
        }
      });
    }
    function desenha(e, t) {
      if (e.e0 === null) e.e0 = media(e);
      var alvo = Math.min(t, DUR);
      while (e.tant < alvo - 1e-9) { var dt = Math.min(1 / 60, alvo - e.tant); passo(e, dt); e.tant += dt; }
      e.p.forEach(function (p) { p.c.setAttribute("cx", p.x.toFixed(1)); p.c.setAttribute("cy", p.y.toFixed(1)); p.c.setAttribute("opacity", p.op.toFixed(2)); });
      var h = 270 * Math.sqrt(media(e) / e.e0) * 0.9;
      e.barra.setAttribute("y", 394 - h); e.barra.setAttribute("height", h);
      e.msg.textContent = e.fuga ? "escapam as mais rápidas: o líquido esfria" : "as moléculas não têm todas a mesma energia";
    }
    return anima(monta, desenha, DUR, 2.5);
  })();

  /* ---------- tc-fase-diagrama: diagrama de fases esquemático (substância que aumenta de volume ao fundir, como na figura da apostila).
     O ponto anda no caminho 1 (aquecer a pressão constante: horizontal) e depois no caminho 2 (comprimir a temperatura constante: vertical);
     cada vez que cruza uma curva, acontece uma mudança de fase. */
  window.QuarksAnimacoes["tc-fase-diagrama"] = (function () {
    var GX0 = 70, GX1 = 780, GY0 = 450, GY1 = 40;
    function X(u) { return GX0 + (GX1 - GX0) * u; }
    function Y(v) { return GY0 - (GY0 - GY1) * v; }
    function fus(v) { return 0.2 + 0.05 * (v - 0.15) / 0.8; }
    function vap(u) { return 0.15 + 0.6 * Math.pow((u - 0.2) / 0.58, 1.6); }
    function sub(u) { return 0.02 + 0.13 * Math.pow((u - 0.02) / 0.18, 2); }
    var V1 = 0.42, U2 = 0.62;
    function fase(u, v) {
      if (u < 0.2 && v < sub(Math.max(0.02, u))) return "vapor";
      if (v >= 0.15 && u < fus(v)) return "sólido";
      if (u < 0.2) return "sólido";
      if (u <= 0.78 && v > vap(u)) return "líquido";
      return u > 0.78 && v > 0.75 ? "gás" : "vapor";
    }
    function monta(box) {
      var svg = svgBase(box, 860, 520), e = {};
      el("path", { d: "M" + GX0 + " " + (GY1 - 20) + " L" + GX0 + " " + GY0 + " L" + (GX1 + 30) + " " + GY0, stroke: CAR, "stroke-width": 3, fill: "none" }, svg);
      txt(svg, GX0 + 12, GY1 - 10, "p", { fill: CAR, "font-size": 28, "font-style": "italic" });
      txt(svg, GX1 + 30, GY0 - 14, "T", { "text-anchor": "end", fill: CAR, "font-size": 28, "font-style": "italic" });
      var dS = [], dV = [];
      for (var k = 0; k <= 30; k++) { var us = 0.02 + 0.18 * k / 30; dS.push(X(us).toFixed(1) + "," + Y(sub(us)).toFixed(1)); var uv = 0.2 + 0.58 * k / 30; dV.push(X(uv).toFixed(1) + "," + Y(vap(uv)).toFixed(1)); }
      el("polyline", { points: dS.join(" "), fill: "none", stroke: DE, "stroke-width": 5 }, svg);
      el("polyline", { points: dV.join(" "), fill: "none", stroke: D, "stroke-width": 5 }, svg);
      el("line", { x1: X(0.2), y1: Y(0.15), x2: X(fus(0.98)), y2: Y(0.98), stroke: DF, "stroke-width": 5 }, svg);
      el("circle", { cx: X(0.2), cy: Y(0.15), r: 9, fill: DF }, svg);
      el("circle", { cx: X(0.78), cy: Y(0.75), r: 9, fill: DF }, svg);
      txt(svg, X(0.2) + 14, Y(0.15) + 30, "T", { fill: DE, "font-size": 24 });
      txt(svg, X(0.78) + 14, Y(0.75) - 8, "C", { fill: DE, "font-size": 24 });
      txt(svg, X(0.06), Y(0.7), "sólido", { fill: RT, "font-size": 28 });
      txt(svg, X(0.38), Y(0.72), "líquido", { fill: DF, "font-size": 28 });
      txt(svg, X(0.6), Y(0.18), "vapor", { fill: CINZA, "font-size": 28 });
      txt(svg, X(0.86), Y(0.9), "gás", { fill: CINZA, "font-size": 28 });
      el("line", { x1: X(0.78), y1: Y(0.75), x2: X(0.78), y2: GY0, stroke: CINZA, "stroke-width": 2, "stroke-dasharray": "3 6" }, svg);
      el("line", { x1: X(0.05), y1: Y(V1), x2: X(0.92), y2: Y(V1), stroke: AM, "stroke-width": 6, opacity: 0.45, "stroke-linecap": "round" }, svg);
      el("line", { x1: X(U2), y1: Y(0.06), x2: X(U2), y2: Y(0.88), stroke: AM, "stroke-width": 6, opacity: 0.45, "stroke-linecap": "round" }, svg);
      txt(svg, X(0.94), Y(V1) + 9, "1", { fill: CAR, "font-size": 26 });
      txt(svg, X(U2) - 8, Y(0.9) - 6, "2", { fill: CAR, "font-size": 26 });
      e.pt = el("circle", { r: 12, fill: AM, stroke: CAR, "stroke-width": 3 }, svg);
      e.l = txt(svg, 430, 505, "", { "text-anchor": "middle", fill: DE, "font-size": 25 });
      return e;
    }
    function desenha(e, t) {
      var u, v, cam;
      if (t < 7) { cam = 1; u = 0.05 + 0.87 * lim(t / 7); v = V1; }
      else { cam = 2; u = U2; v = 0.06 + 0.82 * lim((t - 7.5) / 5); }
      e.pt.setAttribute("cx", X(u)); e.pt.setAttribute("cy", Y(v));
      var f = fase(u, v), perto = "";
      if (cam === 1 && Math.abs(u - fus(V1)) < 0.03) perto = "cruzou a curva de fusão: funde";
      if (cam === 1 && Math.abs(vap(u) - V1) < 0.02 && u > 0.3) perto = "cruzou a curva de vaporização: ferve";
      if (cam === 2 && Math.abs(v - vap(U2)) < 0.03) perto = "cruzou a curva de vaporização: condensa";
      e.l.textContent = (cam === 1 ? "Caminho 1 (aquece a pressão constante): " : "Caminho 2 (comprime a temperatura constante): ") + (perto ? perto.split(": ")[1] : f);
    }
    return anima(monta, desenha, 12.5, 3);
  })();

  /* ---------- tc-fase-critico: dois cilindros com êmbolo, comprimidos devagar a temperatura constante.
     Abaixo da temperatura crítica, o vapor começa a condensar e a pressão para de subir (vapor saturante);
     acima dela, por mais que se comprima, não aparece líquido. */
  window.QuarksAnimacoes["tc-fase-critico"] = (function () {
    var CX = [60, 470], W = 240, YB = 400, YT = 70, N = 26;
    function monta(box) {
      var svg = svgBase(box, 860, 500), e = { cil: [] }, r = rng(9);
      ["abaixo da temperatura crítica", "acima da temperatura crítica"].forEach(function (nome, k) {
        txt(svg, CX[k] + W / 2, 36, nome, { "text-anchor": "middle", fill: k ? CAR : DF, "font-size": 24 });
        var c = { liq: el("rect", { x: CX[k] + 5, width: W - 10, fill: AGUA }, svg), p: [], gotas: [] };
        el("path", { d: "M" + CX[k] + " " + YT + " L" + CX[k] + " " + YB + " L" + (CX[k] + W) + " " + YB + " L" + (CX[k] + W) + " " + YT, fill: "none", stroke: CAR, "stroke-width": 5 }, svg);
        for (var i = 0; i < N; i++) c.p.push({ fx: r(), fy: r(), vx: (r() - 0.5) * 0.5, vy: (r() - 0.5) * 0.5, c: el("circle", { r: 9, fill: CINZA }, svg) });
        c.emb = el("g", {}, svg);
        el("rect", { x: CX[k] + 6, y: -14, width: W - 12, height: 28, rx: 6, fill: ROXO }, c.emb);
        el("rect", { x: CX[k] + W / 2 - 9, y: -90, width: 18, height: 80, fill: ROXO }, c.emb);
        c.lp = txt(svg, CX[k] + W / 2, YB + 46, "", { "text-anchor": "middle", fill: CAR, "font-size": 23 });
        c.lq = txt(svg, CX[k] + W / 2, YB + 78, "", { "text-anchor": "middle", fill: CINZA, "font-size": 21, "font-weight": 700 });
        e.cil.push(c);
      });
      return e;
    }
    function desenha(e, t) {
      var yp = 110 + 200 * suave(t / 7);
      e.cil.forEach(function (c, k) {
        c.emb.setAttribute("transform", "translate(0 " + yp.toFixed(1) + ")");
        var cond = k === 0 ? lim((yp - 200) / 110) : 0, h = 70 * cond, nl = Math.round(N * 0.7 * cond);
        c.liq.setAttribute("y", YB - 3 - h); c.liq.setAttribute("height", h);
        var top = yp + 24, bot = YB - 12 - h;
        c.p.forEach(function (p, i) {
          var x, y;
          if (i < nl) { x = CX[k] + 18 + (i % 11) * 20.5; y = YB - 14 - Math.floor(i / 11) * 18; }
          else { x = CX[k] + 18 + reflete(p.fx + p.vx * t, 0, 1) * (W - 36); y = top + reflete(p.fy + p.vy * t, 0, 1) * Math.max(4, bot - top); }
          p.c.setAttribute("cx", x.toFixed(1)); p.c.setAttribute("cy", y.toFixed(1));
          p.c.setAttribute("fill", i < nl ? D : CINZA);
        });
        if (k === 0) { c.lp.textContent = cond > 0 ? "líquido + vapor saturante" : "vapor seco: p sobe"; c.lq.textContent = cond > 0 ? "a pressão para de subir" : ""; }
        else { c.lp.textContent = "gás: p sobe"; c.lq.textContent = "não aparece líquido"; }
      });
    }
    return anima(monta, desenha, 7.5, 3);
  })();

  /* ---------- tc-fase-regelo: o fio com pesos atravessa o bloco de gelo. Sob o fio, a pressão grande baixa a temperatura de fusão
     e o gelo derrete; acima dele, sem a pressão, a água congela de novo e o bloco continua inteiro. */
  window.QuarksAnimacoes["tc-fase-regelo"] = (function () {
    var BX = 160, BW = 360, BY = 150, BH = 250;
    function monta(box) {
      var svg = svgBase(box, 700, 500), e = {};
      el("rect", { x: BX, y: BY, width: BW, height: BH, rx: 10, fill: "#E8F6FB", stroke: GELOB, "stroke-width": 4 }, svg);
      el("rect", { x: BX - 30, y: BY + BH, width: BW + 60, height: 18, rx: 6, fill: CINZA }, svg);
      e.cic = el("line", { x1: BX, x2: BX + BW, stroke: "#fff", "stroke-width": 3, "stroke-dasharray": "10 8" }, svg);
      e.film = el("rect", { x: BX, width: BW, height: 7, fill: D, opacity: 0.55 }, svg);
      e.fio = el("path", { fill: "none", stroke: CAR, "stroke-width": 4, "stroke-linejoin": "round" }, svg);
      e.pe = el("rect", { width: 44, height: 56, rx: 6, fill: ROXO }, svg);
      e.pd = el("rect", { width: 44, height: 56, rx: 6, fill: ROXO }, svg);
      e.l1 = txt(svg, BX + BW + 40, 80, "sob o fio: pressão grande,", { "text-anchor": "end", fill: DF, "font-size": 22 });
      e.l2 = txt(svg, BX + BW + 40, 108, "o gelo funde", { "text-anchor": "end", fill: DF, "font-size": 22 });
      txt(svg, BX - 40, 80, "acima do fio:", { fill: RT, "font-size": 22 });
      txt(svg, BX - 40, 108, "congela de novo", { fill: RT, "font-size": 22 });
      return e;
    }
    function desenha(e, t) {
      var d = 170 * lim(t / 12), y = BY + d;
      e.fio.setAttribute("d", "M" + (BX - 52) + " " + (y + 150) + " L" + (BX - 52) + " " + (y + 10) + " Q" + (BX - 52) + " " + y + " " + (BX - 10) + " " + y + " L" + (BX + BW + 10) + " " + y + " Q" + (BX + BW + 52) + " " + y + " " + (BX + BW + 52) + " " + (y + 10) + " L" + (BX + BW + 52) + " " + (y + 150));
      e.pe.setAttribute("x", BX - 74); e.pe.setAttribute("y", y + 150);
      e.pd.setAttribute("x", BX + BW + 30); e.pd.setAttribute("y", y + 150);
      e.film.setAttribute("y", y + 2);
      e.cic.setAttribute("y1", y - 22); e.cic.setAttribute("y2", y - 22);
      e.cic.setAttribute("opacity", d > 30 ? 0.9 : 0);
    }
    return anima(monta, desenha, 12, 3);
  })();

  /* ---------- tc-fase-co2: diagrama de fases do gás carbônico, esquemático (valores da apostila: ponto triplo −56,6 °C e 5,1 atm;
     sublimação a −78 °C sob 1 atm; ponto crítico 31 °C e 73 atm). O gelo-seco a −90 °C é aquecido até 20 °C,
     primeiro sob 1 atm (só sublima) e depois sob 10 atm (funde e depois ferve). */
  window.QuarksAnimacoes["tc-fase-co2"] = (function () {
    var GX0 = 90, GX1 = 800, GY0 = 450, GY1 = 40;
    function X(u) { return GX0 + (GX1 - GX0) * u; }
    function Y(v) { return GY0 - (GY0 - GY1) * v; }
    function sub(u) { return 0.04 + 0.26 * Math.pow((u - 0.05) / 0.35, 2); }
    function fus(v) { return 0.40 + 0.10 * (v - 0.30) / 0.68; }
    function vap(u) { return 0.30 + 0.55 * Math.pow((u - 0.40) / 0.42, 1.6); }
    var V1 = 0.12, V10 = 0.42, UA = 0.12, UB = 0.75, U78 = 0.05 + 0.35 * Math.sqrt((V1 - 0.04) / 0.26);
    var UF = fus(V10), UV = 0.40 + 0.42 * Math.pow((V10 - 0.30) / 0.55, 1 / 1.6);
    function monta(box) {
      var svg = svgBase(box, 880, 520), e = {};
      el("path", { d: "M" + GX0 + " " + (GY1 - 20) + " L" + GX0 + " " + GY0 + " L" + (GX1 + 30) + " " + GY0, stroke: CAR, "stroke-width": 3, fill: "none" }, svg);
      txt(svg, GX0 + 12, GY1 - 8, "p (atm)", { fill: CAR, "font-size": 22 });
      txt(svg, GX1 + 30, GY0 - 14, "T (°C)", { "text-anchor": "end", fill: CAR, "font-size": 22 });
      var dS = [], dV = [];
      for (var k = 0; k <= 30; k++) { var us = 0.05 + 0.35 * k / 30; dS.push(X(us).toFixed(1) + "," + Y(sub(us)).toFixed(1)); var uv = 0.40 + 0.42 * k / 30; dV.push(X(uv).toFixed(1) + "," + Y(vap(uv)).toFixed(1)); }
      el("polyline", { points: dS.join(" "), fill: "none", stroke: DE, "stroke-width": 5 }, svg);
      el("polyline", { points: dV.join(" "), fill: "none", stroke: D, "stroke-width": 5 }, svg);
      el("line", { x1: X(0.40), y1: Y(0.30), x2: X(fus(0.98)), y2: Y(0.98), stroke: DF, "stroke-width": 5 }, svg);
      [[V1, "1"], [0.30, "5,1"], [V10, "10"], [0.85, "73"]].forEach(function (q) {
        el("line", { x1: GX0, y1: Y(q[0]), x2: GX1, y2: Y(q[0]), stroke: LIN, "stroke-width": 2, "stroke-dasharray": "6 6" }, svg);
        txt(svg, GX0 - 10, Y(q[0]) + 8, q[1], { "text-anchor": "end", fill: CAR, "font-size": 20, "font-weight": 700 });
      });
      [[U78, "−78"], [0.40, "−56,6"], [0.82, "31"]].forEach(function (q) {
        el("line", { x1: X(q[0]), y1: GY0, x2: X(q[0]), y2: Y(q[0] === U78 ? V1 : q[0] === 0.40 ? 0.30 : 0.85), stroke: LIN, "stroke-width": 2, "stroke-dasharray": "6 6" }, svg);
        txt(svg, X(q[0]), GY0 + 28, q[1], { "text-anchor": "middle", fill: CAR, "font-size": 20, "font-weight": 700 });
      });
      el("circle", { cx: X(0.40), cy: Y(0.30), r: 9, fill: DF }, svg);
      el("circle", { cx: X(0.82), cy: Y(0.85), r: 9, fill: DF }, svg);
      txt(svg, X(0.15), Y(0.72), "sólido", { fill: RT, "font-size": 28 });
      txt(svg, X(0.52), Y(0.66), "líquido", { fill: DF, "font-size": 28 });
      txt(svg, X(0.72), Y(0.2), "vapor", { fill: CINZA, "font-size": 28 });
      e.ta = el("line", { x1: X(UA), y1: Y(V1), x2: X(UB), y2: Y(V1), stroke: AM, "stroke-width": 6, opacity: 0.5, "stroke-linecap": "round" }, svg);
      e.tb = el("line", { x1: X(UA), y1: Y(V10), x2: X(UB), y2: Y(V10), stroke: AM, "stroke-width": 6, opacity: 0, "stroke-linecap": "round" }, svg);
      e.pt = el("circle", { r: 12, fill: AM, stroke: CAR, "stroke-width": 3 }, svg);
      e.l = txt(svg, 450, 512, "", { "text-anchor": "middle", fill: DE, "font-size": 25 });
      return e;
    }
    function desenha(e, t) {
      var b = t >= 6.5, u = UA + (UB - UA) * lim(b ? (t - 7) / 5.5 : t / 5.5), v = b ? V10 : V1;
      e.tb.setAttribute("opacity", b ? 0.5 : 0);
      e.pt.setAttribute("cx", X(u)); e.pt.setAttribute("cy", Y(v));
      var s;
      if (!b) s = "Sob 1 atm: " + (Math.abs(u - U78) < 0.025 ? "sublima a −78 °C" : u < U78 ? "sólido" : "vapor (nunca foi líquido)");
      else s = "Sob 10 atm: " + (Math.abs(u - UF) < 0.02 ? "funde" : Math.abs(u - UV) < 0.025 ? "ferve" : u < UF ? "sólido" : u < UV ? "líquido" : "vapor");
      e.l.textContent = s;
    }
    return anima(monta, desenha, 12.5, 3);
  })();

  document.addEventListener("DOMContentLoaded", function () {
    ["tc-fase-estados", "tc-fase-fusao", "tc-fase-curva", "tc-fase-superfusao", "tc-fase-evaporacao", "tc-fase-diagrama", "tc-fase-critico", "tc-fase-regelo", "tc-fase-co2"].forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
