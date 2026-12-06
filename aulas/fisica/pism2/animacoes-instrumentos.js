/* Animações das partes de Instrumentos ópticos (Física, PISM II): associação de lentes, câmera, lupa, microscópio e luneta.
   Todas as animações deste arquivo começam por "oo-instr-". Só rodam na tela aberta, depois do clique que mostra a figura,
   e mostram a figura parada no fim quando o sistema pede menos movimento (prefers-reduced-motion).
   As figuras seguem a óptica de verdade: cada raio é calculado pela equação de Gauss (1/f = 1/p + 1/p'). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var D = "#0F8B8D", DF = "#0B6B6D", ROXO = "#6551D1", RT = "#3F2FA0", CAR = "#292B2C", CINZA = "#5E5A70", LIN = "#DCD6F3";
  var VIOLETA = "#7B2FBE", VERMELHO = "#D62839", LENTE = "#E0F4F4";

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
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
  function fmt(n, casas) { return n.toFixed(casas || 0).replace(".", ","); }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  /* Laço padrão (o mesmo das outras partes): desenha(estado, t) com t de 0 a DUR; com PAUSA > 0 recomeça;
     com idaVolta, vai de 0 a DUR, espera PAUSA, volta e espera de novo. */
  function anima(monta, desenha, DUR, PAUSA, idaVolta) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, DUR, DUR); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var t = (agora - t0) / 1000, ciclo = idaVolta ? 2 * (DUR + PAUSA) : DUR + PAUSA;
          if (PAUSA && t > ciclo) { t0 = agora; t = 0; }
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

  /* ---------- peças de desenho ---------- */
  function lenteConv(pai, x, y, H, cor) {
    var w = Math.max(10, H * 0.09);
    return el("path", { d: "M" + x + " " + (y - H) + " Q" + (x + 2 * w) + " " + y + " " + x + " " + (y + H) + " Q" + (x - 2 * w) + " " + y + " " + x + " " + (y - H) + " Z",
      fill: LENTE, stroke: cor || DF, "stroke-width": 3 }, pai);
  }
  function lenteDiv(pai, x, y, H, cor) {
    var w = Math.max(9, H * 0.08), b = w * 1.1;
    return el("path", { d: "M" + (x - b) + " " + (y - H) + " L" + (x + b) + " " + (y - H) + " Q" + (x + b - 2 * w) + " " + y + " " + (x + b) + " " + (y + H) +
      " L" + (x - b) + " " + (y + H) + " Q" + (x - b + 2 * w) + " " + y + " " + (x - b) + " " + (y - H) + " Z", fill: LENTE, stroke: cor || DF, "stroke-width": 3 }, pai);
  }
  /* seta vertical do pé (x, y0) até a ponta (x, y1); tracejada para imagem virtual */
  function seta(pai, x, y0, y1, cor, virtual) {
    var g = el("g", {}, pai), s = y1 < y0 ? 1 : -1;
    el("line", { x1: x, y1: y0, x2: x, y2: y1 + s * 10, stroke: cor, "stroke-width": 5, "stroke-dasharray": virtual ? "9 7" : "none", "stroke-linecap": "round" }, g);
    el("path", { d: "M" + (x - 11) + " " + (y1 + s * 16) + " L" + x + " " + y1 + " L" + (x + 11) + " " + (y1 + s * 16) + " Z", fill: cor }, g);
    return g;
  }
  function mudaSeta(g, x, y0, y1) {
    var s = y1 < y0 ? 1 : -1, l = g.firstChild, p = g.lastChild;
    l.setAttribute("x1", x); l.setAttribute("x2", x); l.setAttribute("y1", y0); l.setAttribute("y2", y1 + s * 10);
    p.setAttribute("d", "M" + (x - 11) + " " + (y1 + s * 16) + " L" + x + " " + y1 + " L" + (x + 11) + " " + (y1 + s * 16) + " Z");
  }
  /* raio que se desenha aos poucos: pontos [[x,y],...]; parte(u) mostra a fração u do comprimento */
  function raio(pai, pts, at) {
    var p = el("polyline", Object.assign({ fill: "none", stroke: ROXO, "stroke-width": 3.5, "stroke-linejoin": "round", "stroke-linecap": "round", points: "" }, at || {}), pai);
    var L = [0];
    for (var i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    p._pts = pts; p._L = L;
    p.parte = function (u) {
      var alvo = Math.max(0, Math.min(1, u)) * L[L.length - 1], out = [pts[0]];
      if (alvo <= 0) { p.setAttribute("points", ""); return; }
      for (var i = 1; i < pts.length; i++) {
        if (L[i] <= alvo) out.push(pts[i]);
        else { var f = (alvo - L[i - 1]) / (L[i] - L[i - 1]); out.push([pts[i - 1][0] + f * (pts[i][0] - pts[i - 1][0]), pts[i - 1][1] + f * (pts[i][1] - pts[i - 1][1])]); break; }
      }
      p.setAttribute("points", out.map(function (q) { return q[0].toFixed(1) + "," + q[1].toFixed(1); }).join(" "));
    };
    return p;
  }
  /* ponto onde a reta por a e b cruza a vertical x */
  function naVertical(a, b, x) { return [x, a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0])]; }
  function gauss(f, p) { return 1 / (1 / f - 1 / p); }

  /* ---------- oo-instr-acromatica: luz branca numa lente só. O violeta converge mais perto que o vermelho.
     Depois, uma divergente de outro vidro se cola à convergente, e os dois focos se juntam (sistema acromático). */
  window.QuarksAnimacoes["oo-instr-acromatica"] = (function () {
    var LX = 300, Y0 = 220, HS = [-120, -60, 60, 120], FV0 = 540, FR0 = 700, FJ = 760;
    function monta(box) {
      var svg = svgBase(box, 900, 440), e = { r: [] };
      el("line", { x1: 20, y1: Y0, x2: 890, y2: Y0, stroke: CAR, "stroke-width": 2 }, svg);
      HS.forEach(function (h) { el("line", { x1: 30, y1: Y0 + h, x2: LX, y2: Y0 + h, stroke: "#A7A3B8", "stroke-width": 4 }, svg); });
      txt(svg, 40, Y0 - 140, "luz branca", { fill: CINZA, "font-size": 24 });
      lenteConv(svg, LX, Y0, 165);
      e.div = el("g", { opacity: 0 }, svg);
      lenteDiv(e.div, LX + 30, Y0, 165, RT);
      HS.forEach(function () {
        var r = el("line", { stroke: VERMELHO, "stroke-width": 3.5 }, svg);
        e.r.push({ r: r, v: el("line", { stroke: VIOLETA, "stroke-width": 3.5 }, svg) });
      });
      e.pv = el("circle", { r: 8, cy: Y0, fill: VIOLETA }, svg);
      e.pr = el("circle", { r: 8, cy: Y0, fill: VERMELHO }, svg);
      e.lv = txt(svg, 0, Y0 + 112, "F violeta", { fill: VIOLETA, "font-size": 24, "text-anchor": "middle" });
      e.lr = txt(svg, 0, Y0 - 96, "F vermelho", { fill: VERMELHO, "font-size": 24, "text-anchor": "middle" });
      e.tit = txt(svg, 450, 420, "", { "text-anchor": "middle", fill: RT, "font-size": 28 });
      return e;
    }
    function desenha(e, t) {
      var u = suave((t - 1.2) / 2.4);
      var fv = FV0 + (FJ - FV0) * u, fr = FR0 + (FJ - FR0) * u, xs = LX + 30 * u;
      e.div.setAttribute("opacity", u.toFixed(2));
      HS.forEach(function (h, i) {
        [["v", fv], ["r", fr]].forEach(function (c) {
          var a = [xs, Y0 + h], b = [c[1], Y0], fim = naVertical(a, b, 880);
          var ln = e.r[i][c[0]];
          ln.setAttribute("x1", xs); ln.setAttribute("y1", Y0 + h); ln.setAttribute("x2", fim[0]); ln.setAttribute("y2", fim[1]);
        });
      });
      e.pv.setAttribute("cx", fv); e.pr.setAttribute("cx", fr);
      e.r.forEach(function (q) { q.v.setAttribute("stroke-dasharray", u > 0.5 ? "12 12" : "none"); });
      e.lv.setAttribute("x", fv); e.lr.setAttribute("x", fr);
      e.lv.setAttribute("opacity", u > 0.85 ? 0 : 1);
      e.lr.textContent = u > 0.85 ? "um foco só" : "F vermelho";
      e.lr.setAttribute("fill", u > 0.85 ? RT : VERMELHO);
      e.tit.textContent = u > 0.85 ? "convergente + divergente de outro vidro: sistema acromático" : "uma lente só: cada cor tem o seu foco";
    }
    return anima(monta, desenha, 3.6, 3, true);
  })();

  /* ---------- traçado de duas lentes separadas: a imagem da primeira é o objeto da segunda.
     Os raios saem do topo do objeto, passam pela imagem real i1 e, depois da segunda lente, parecem vir de i2 (tracejado). */
  function duasLentes(cfg) {
    function monta(box) {
      var svg = svgBase(box, cfg.W, cfg.H), e = { raios: [], volta: [] };
      var s = cfg.s, x0 = cfg.x0, y0 = cfg.y0, o = cfg.o;
      function X(cm) { return x0 + cm * s; }
      var p1 = cfg.p1, q1 = gauss(cfg.f1, p1), A1 = -q1 / p1, p2 = cfg.d - q1, q2 = gauss(cfg.f2, p2), A2 = -q2 / p2;
      var obj = [X(-p1), y0 - o], i1 = [X(q1), y0 - A1 * o], i2 = [X(cfg.d + q2), y0 - A1 * A2 * o];
      el("line", { x1: 10, y1: y0, x2: cfg.W - 10, y2: y0, stroke: CAR, "stroke-width": 2 }, svg);
      lenteConv(svg, X(0), y0, cfg.h1);
      lenteConv(svg, X(cfg.d), y0, cfg.h2);
      [[cfg.f1, 0], [-cfg.f1, 0], [cfg.d + cfg.f2, 1], [cfg.d - cfg.f2, 1]].forEach(function (f) {
        el("circle", { cx: X(f[0]), cy: y0, r: 5, fill: f[1] ? RT : DF }, svg);
      });
      txt(svg, X(0), y0 - cfg.h1 - 14, cfg.n1, { "text-anchor": "middle", fill: DF, "font-size": 24 });
      txt(svg, X(cfg.d), y0 - cfg.h2 - 14, cfg.n2, { "text-anchor": "middle", fill: DF, "font-size": 24 });
      seta(svg, obj[0], y0, obj[1], CAR);
      txt(svg, obj[0], y0 + 34, "objeto", { "text-anchor": "middle", fill: CAR, "font-size": 22 });
      e.i1 = el("g", { opacity: 0 }, svg); seta(e.i1, i1[0], y0, i1[1], ROXO);
      txt(e.i1, i1[0] - 14, i1[1] + 30, "i₁ real", { fill: ROXO, "font-size": 24, "text-anchor": "end" });
      e.i2 = el("g", { opacity: 0 }, svg); seta(e.i2, i2[0], y0, i2[1], RT, true);
      txt(e.i2, i2[0] - 12, i2[1] + 30, "i₂ virtual", { fill: RT, "font-size": 24, "text-anchor": "end" });
      /* dois raios: um paralelo ao eixo e um pelo centro de L1 */
      [y0 - o, y0].forEach(function (yl1, k) {
        var a = [X(0), yl1], b = naVertical(obj, a, X(0));
        var c = naVertical(a, i1, X(cfg.d));
        var dir = [c[0] - i2[0], c[1] - i2[1]], fimx = cfg.W - 20, f = (fimx - c[0]) / dir[0];
        var fim = [fimx, c[1] + dir[1] * f];
        e.raios.push(raio(svg, [obj, b, c, fim], { stroke: k ? D : ROXO }));
        e.volta.push(raio(svg, [c, i2], { stroke: k ? D : ROXO, "stroke-width": 2.5, "stroke-dasharray": "8 7", opacity: 0.8 }));
      });
      if (cfg.rotulo) txt(svg, cfg.W / 2, cfg.H - 10, cfg.rotulo, { "text-anchor": "middle", fill: CINZA, "font-size": 22, "font-weight": 700 });
      return e;
    }
    function desenha(e, t) {
      var u = suave(t / 3.2), v = suave((t - 3.4) / 1.4);
      e.raios.forEach(function (r) { r.parte(u); });
      e.volta.forEach(function (r) { r.parte(v); });
      e.i1.setAttribute("opacity", u > 0.55 ? 1 : 0);
      e.i2.setAttribute("opacity", v > 0.9 ? 1 : 0);
    }
    return anima(monta, desenha, 5, 3.5);
  }
  /* o exemplo "Duas lentes separadas" da apostila, em escala: f1 = 10 cm, f2 = 15 cm, lentes a 40 cm, objeto a 15 cm de L1 */
  window.QuarksAnimacoes["oo-instr-separadas"] = duasLentes({ W: 900, H: 470, s: 12, x0: 228, y0: 140, o: 34, p1: 15, f1: 10, f2: 15, d: 40,
    h1: 80, h2: 135, n1: "L₁", n2: "L₂", rotulo: "em escala: f₁ = 10 cm, f₂ = 15 cm, lentes a 40 cm" });
  /* microscópio em esquema (fora de escala): objetiva de foco curto, objeto logo além do foco; ocular como lupa sobre i1 */
  window.QuarksAnimacoes["oo-instr-microscopio"] = duasLentes({ W: 900, H: 470, s: 5.4, x0: 170, y0: 150, o: 14, p1: 26, f1: 20, f2: 40, d: 116.67,
    h1: 55, h2: 110, n1: "objetiva", n2: "ocular", rotulo: "esquema, fora de escala" });

  /* ---------- oo-instr-foco: câmera com o sensor parado. O objeto se aproxima, a imagem se afasta da lente
     (Gauss com f fixo), e a objetiva anda para longe do sensor até a imagem cair nele de novo. */
  window.QuarksAnimacoes["oo-instr-foco"] = (function () {
    var F = 80, SX = 830, Y0 = 210, O = 70, P0 = 7 * F, P1 = 2.2 * F;
    function monta(box) {
      var svg = svgBase(box, 900, 440), e = {};
      el("line", { x1: 10, y1: Y0, x2: 890, y2: Y0, stroke: CAR, "stroke-width": 2 }, svg);
      el("rect", { x: SX, y: Y0 - 120, width: 14, height: 240, rx: 4, fill: CINZA }, svg);
      txt(svg, SX + 7, Y0 + 152, "sensor", { "text-anchor": "middle", fill: CINZA, "font-size": 22 });
      e.lente = el("g", {}, svg); lenteConv(e.lente, 0, Y0, 105);
      e.fa = el("circle", { cy: Y0, r: 5, fill: DF }, svg);
      e.fb = el("circle", { cy: Y0, r: 5, fill: DF }, svg);
      e.obj = seta(svg, 0, Y0, Y0 - O, CAR);
      e.img = seta(svg, SX - 4, Y0, Y0 + 20, ROXO);
      e.r1 = el("polyline", { fill: "none", stroke: ROXO, "stroke-width": 3 }, svg);
      e.r2 = el("polyline", { fill: "none", stroke: D, "stroke-width": 3 }, svg);
      e.cota = el("line", { y1: Y0 + 128, y2: Y0 + 128, stroke: RT, "stroke-width": 3 }, svg);
      e.tq = txt(svg, 0, Y0 + 120, "p'", { "text-anchor": "middle", fill: RT, "font-size": 26 });
      e.to = txt(svg, 0, Y0 + 40, "objeto", { "text-anchor": "middle", fill: CAR, "font-size": 22 });
      e.leg = txt(svg, 450, 30, "", { "text-anchor": "middle", fill: RT, "font-size": 26 });
      return e;
    }
    function desenha(e, t) {
      var u = suave((t - 0.6) / 3.4), p = P0 + (P1 - P0) * u, q = gauss(F, p), lx = SX - q, ox = lx - p, i = -q / p * O;
      e.lente.setAttribute("transform", "translate(" + lx.toFixed(1) + " 0)");
      e.fa.setAttribute("cx", lx - F); e.fb.setAttribute("cx", lx + F);
      mudaSeta(e.obj, ox, Y0, Y0 - O);
      mudaSeta(e.img, SX - 4, Y0, Y0 - i);
      e.to.setAttribute("x", ox);
      var top = [ox, Y0 - O], im = [SX, Y0 - i];
      e.r1.setAttribute("points", [top, [lx, Y0 - O], im].map(function (a) { return a.join(","); }).join(" "));
      e.r2.setAttribute("points", [top, im].map(function (a) { return a.join(","); }).join(" "));
      e.cota.setAttribute("x1", lx); e.cota.setAttribute("x2", SX);
      e.tq.setAttribute("x", (lx + SX) / 2);
      e.leg.textContent = u < 0.05 ? "objeto longe: p' ≈ f" : u > 0.95 ? "objeto perto: a objetiva se afastou do sensor" : "o objeto se aproxima, a imagem se afasta";
    }
    return anima(monta, desenha, 4.4, 2.5, true);
  })();

  /* ---------- oo-instr-lupa: objeto entre o foco e a lente. Os raios saem abrindo; o olho os prolonga para trás
     e vê a imagem virtual, direita e maior. Quanto mais perto do foco o objeto, maior e mais longe a imagem. */
  window.QuarksAnimacoes["oo-instr-lupa"] = (function () {
    var F = 200, LX = 680, Y0 = 300, O = 50;
    function monta(box) {
      var svg = svgBase(box, 900, 440), e = {};
      el("line", { x1: 10, y1: Y0, x2: 890, y2: Y0, stroke: CAR, "stroke-width": 2 }, svg);
      lenteConv(svg, LX, Y0, 150);
      el("circle", { cx: LX - F, cy: Y0, r: 6, fill: DF }, svg); txt(svg, LX - F, Y0 + 34, "F", { "text-anchor": "middle", fill: DF, "font-size": 24 });
      el("circle", { cx: LX + F, cy: Y0, r: 6, fill: DF }, svg); txt(svg, LX + F, Y0 + 34, "F'", { "text-anchor": "middle", fill: DF, "font-size": 24 });
      /* olho */
      var olho = el("g", {}, svg);
      el("path", { d: "M" + (LX + 120) + " " + (Y0 - 34) + " Q" + (LX + 170) + " " + Y0 + " " + (LX + 120) + " " + (Y0 + 34), fill: "none", stroke: CAR, "stroke-width": 4 }, olho);
      el("circle", { cx: LX + 132, cy: Y0, r: 9, fill: CAR }, olho);
      e.img = el("g", {}, svg); e.imgS = seta(e.img, 0, Y0, Y0 - 100, RT, true);
      e.ti = txt(e.img, 0, 0, "imagem virtual", { "text-anchor": "middle", fill: RT, "font-size": 22 });
      e.obj = seta(svg, 0, Y0, Y0 - O, CAR);
      e.r1 = el("polyline", { fill: "none", stroke: ROXO, "stroke-width": 3.5 }, svg);
      e.r2 = el("polyline", { fill: "none", stroke: D, "stroke-width": 3.5 }, svg);
      e.v1 = el("line", { stroke: ROXO, "stroke-width": 2.5, "stroke-dasharray": "8 7" }, svg);
      e.v2 = el("line", { stroke: D, "stroke-width": 2.5, "stroke-dasharray": "8 7" }, svg);
      e.ta = txt(svg, 20, 420, "", { "text-anchor": "start", fill: RT, "font-size": 26, style: "font-variant-numeric:tabular-nums" });
      return e;
    }
    function desenha(e, t) {
      var u = suave((t - 0.5) / 3.5), p = F * (0.5 + 0.25 * u), q = gauss(F, p), A = -q / p, ix = LX + q, iy = Y0 - A * O, ox = LX - p;
      mudaSeta(e.obj, ox, Y0, Y0 - O);
      mudaSeta(e.imgS, ix, Y0, iy);
      e.ti.setAttribute("x", ix); e.ti.setAttribute("y", iy - 14);
      var top = [ox, Y0 - O], c1 = [LX, Y0 - O], f1 = naVertical(c1, [LX + F, Y0], 880), f2 = naVertical(top, [LX, Y0], 880);
      e.r1.setAttribute("points", [top, c1, f1].map(function (a) { return a.join(","); }).join(" "));
      e.r2.setAttribute("points", [top, f2].map(function (a) { return a.join(","); }).join(" "));
      e.v1.setAttribute("x1", LX); e.v1.setAttribute("y1", Y0 - O); e.v1.setAttribute("x2", ix); e.v1.setAttribute("y2", iy);
      e.v2.setAttribute("x1", ox); e.v2.setAttribute("y1", Y0 - O); e.v2.setAttribute("x2", ix); e.v2.setAttribute("y2", iy);
      e.ta.textContent = "aumento A = " + fmt(A, 1);
    }
    return anima(monta, desenha, 4, 2.5, true);
  })();

  /* ---------- oo-instr-luneta: luneta astronômica na observação usual. A luz do astro chega paralela, sob o ângulo θ;
     a objetiva forma i1 no plano focal; a ocular (foco coincidente) devolve os raios paralelos, sob θ', maior. */
  window.QuarksAnimacoes["oo-instr-luneta"] = (function () {
    var F1 = 480, F2 = 120, X1 = 140, Y0 = 220, TG = 0.075, HS = [70, 0, -70];
    function monta(box) {
      var svg = svgBase(box, 900, 440), e = { r: [] }, X2 = X1 + F1 + F2;
      el("line", { x1: 10, y1: Y0, x2: 890, y2: Y0, stroke: CAR, "stroke-width": 2 }, svg);
      lenteConv(svg, X1, Y0, 120); lenteConv(svg, X2, Y0, 85);
      txt(svg, X1, Y0 - 136, "objetiva", { "text-anchor": "middle", fill: DF, "font-size": 24 });
      txt(svg, X2, Y0 - 100, "ocular", { "text-anchor": "middle", fill: DF, "font-size": 24 });
      el("line", { x1: X1 + F1, y1: Y0 - 70, x2: X1 + F1, y2: Y0 + 80, stroke: "#A7A3B8", "stroke-width": 2, "stroke-dasharray": "5 6" }, svg);
      el("circle", { cx: X1 + F1, cy: Y0, r: 6, fill: DF }, svg);
      txt(svg, X1 + F1 - 40, Y0 + 106, "focos coincidentes", { "text-anchor": "middle", fill: CINZA, "font-size": 20, "font-weight": 700 });
      var i1 = [X1 + F1, Y0 + F1 * TG], tg2 = F1 * TG / F2;
      HS.forEach(function (h, k) {
        var a = [X1, Y0 - h], ini = [10, Y0 - h - (X1 - 10) * TG], b = naVertical(a, i1, X2);
        var fim = [880, b[1] - (880 - X2) * tg2];
        e.r.push(raio(svg, [ini, a, b, fim], { stroke: k === 1 ? D : ROXO }));
      });
      e.i1 = el("g", { opacity: 0 }, svg); seta(e.i1, i1[0], Y0, i1[1], ROXO);
      txt(e.i1, i1[0] + 12, i1[1] + 30, "i₁", { fill: ROXO, "font-size": 26 });
      e.th = el("g", { opacity: 0 }, svg);
      el("path", { d: "M" + (X1 - 90) + " " + Y0 + " A90 90 0 0 0 " + (X1 - 90 * Math.cos(Math.atan(TG))) + " " + (Y0 - 90 * Math.sin(Math.atan(TG))), fill: "none", stroke: RT, "stroke-width": 3 }, e.th);
      txt(e.th, X1 - 50, Y0 - 16, "θ", { fill: RT, "font-size": 28 });
      e.th2 = el("g", { opacity: 0 }, svg);
      var a2 = Math.atan(tg2);
      el("path", { d: "M" + (X2 + 110) + " " + Y0 + " A110 110 0 0 0 " + (X2 + 110 * Math.cos(a2)) + " " + (Y0 - 110 * Math.sin(a2)), fill: "none", stroke: RT, "stroke-width": 3 }, e.th2);
      txt(e.th2, X2 + 118, Y0 - 30, "θ'", { fill: RT, "font-size": 28 });
      e.leg = txt(svg, 450, 425, "", { "text-anchor": "middle", fill: RT, "font-size": 26 });
      return e;
    }
    function desenha(e, t) {
      var u = suave(t / 4);
      e.r.forEach(function (r) { r.parte(u); });
      e.th.setAttribute("opacity", u > 0.1 ? 1 : 0);
      e.i1.setAttribute("opacity", u > 0.62 ? 1 : 0);
      e.th2.setAttribute("opacity", u > 0.95 ? 1 : 0);
      e.leg.textContent = u > 0.95 ? "θ' > θ: o astro é visto sob um ângulo maior" : "";
    }
    return anima(monta, desenha, 4.6, 3.5);
  })();

  document.addEventListener("DOMContentLoaded", function () {
    ["oo-instr-acromatica", "oo-instr-separadas", "oo-instr-microscopio", "oo-instr-foco", "oo-instr-lupa", "oo-instr-luneta"].forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
