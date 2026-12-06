/* Animações das partes de Hidrodinâmica (Física, PISM II): vazão, equação da continuidade e efeito Bernoulli.
   Todas começam por "flu-hidro-". Só rodam na tela aberta, depois do clique que mostra a figura,
   e ficam paradas quando o sistema pede menos movimento (prefers-reduced-motion). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var DF = "#0B6B6D", AGUA = "#BFE6E6", AGUA2 = "#9ED5D5", ROXO = "#6551D1", RT = "#3F2FA0", CAR = "#292B2C", CINZA = "#5E5A70";

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": 800, "font-size": 28 }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function reduz() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  /* Laço contínuo: desenha(estado, t) com t em segundos desde o início; para quando a tela fecha (zera troca o estado). */
  function laco(monta, desenha, tParado) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, tParado); return; }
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
  function seta(pai, x1, y, x2, cor, larg) {
    el("line", { x1: x1, y1: y, x2: x2 - 14, y2: y, stroke: cor, "stroke-width": larg || 5, "stroke-linecap": "round" }, pai);
    el("path", { d: "M" + (x2 - 18) + " " + (y - 11) + " L" + x2 + " " + y + " L" + (x2 - 18) + " " + (y + 11) + " Z", fill: cor }, pai);
  }

  /* ---------- flu-hidro-cilindro: num cano de seção A, a água anda com velocidade v. Num intervalo Δt, a água que passa
     pela seção marcada avança Δs = v·Δt e forma um cilindro de volume A·Δs. Daí Q = V/Δt = A·v. */
  window.QuarksAnimacoes["flu-hidro-cilindro"] = (function () {
    var X0 = 30, X1 = 800, YC = 210, R = 80, XS = 230, DS = 360, DUR = 4, PAUSA = 2.5;
    function monta(box) {
      var svg = svgBase(box, 840, 440), e = { gotas: [] };
      el("rect", { x: X0, y: YC - R, width: X1 - X0, height: 2 * R, fill: AGUA }, svg);
      e.cil = el("rect", { x: XS, y: YC - R, width: 0, height: 2 * R, fill: "#C9C1EC", opacity: 0.85 }, svg);
      e.tampa = el("ellipse", { cx: XS, cy: YC, rx: 26, ry: R, fill: "#B3A8E6", stroke: ROXO, "stroke-width": 3 }, svg);
      var g = el("g", {}, svg);
      for (var i = 0; i < 14; i++) for (var j = 0; j < 3; j++) {
        e.gotas.push({ x0: X0 + i * 56 + (j % 2) * 28, y: YC - 50 + j * 50, c: el("circle", { r: 6, fill: DF, opacity: 0.55 }, g) });
      }
      el("line", { x1: X0, y1: YC - R, x2: X1, y2: YC - R, stroke: CAR, "stroke-width": 6 }, svg);
      el("line", { x1: X0, y1: YC + R, x2: X1, y2: YC + R, stroke: CAR, "stroke-width": 6 }, svg);
      el("ellipse", { cx: XS, cy: YC, rx: 26, ry: R, fill: "none", stroke: ROXO, "stroke-width": 4, "stroke-dasharray": "8 6" }, svg);
      txt(svg, XS, YC - R - 22, "seção de área A", { "text-anchor": "middle", fill: RT, "font-size": 26 });
      e.cota = el("g", {}, svg);
      el("line", { x1: XS, y1: YC + R + 34, x2: XS, y2: YC + R + 56, stroke: CAR, "stroke-width": 3 }, e.cota);
      e.cotaL = el("line", { x1: XS, y1: YC + R + 45, x2: XS, y2: YC + R + 45, stroke: CAR, "stroke-width": 3 }, e.cota);
      e.cotaF = el("line", { x1: XS, y1: YC + R + 34, x2: XS, y2: YC + R + 56, stroke: CAR, "stroke-width": 3 }, e.cota);
      e.ds = txt(svg, XS + DS / 2, YC + R + 90, "Δs = v · Δt", { "text-anchor": "middle", fill: CAR, "font-size": 28, opacity: 0 });
      e.vol = txt(svg, XS + DS / 2, YC + 10, "V = A · Δs", { "text-anchor": "middle", fill: RT, "font-size": 32, opacity: 0, stroke: "#fff", "stroke-width": 7, "paint-order": "stroke", "stroke-linejoin": "round" });
      e.rel = txt(svg, 600, 52, "", { "text-anchor": "middle", fill: CAR, "font-size": 28, style: "font-variant-numeric:tabular-nums" });
      seta(svg, 40, 40, 170, DF, 5);
      txt(svg, 105, 26, "v", { "text-anchor": "middle", fill: DF, "font-size": 28, "font-style": "italic" });
      return e;
    }
    function desenha(e, t) {
      var ciclo = DUR + PAUSA, tc = t % ciclo, u = Math.min(1, tc / DUR);
      var w = DS * u;
      e.cil.setAttribute("width", w);
      e.tampa.setAttribute("cx", XS + w);
      e.cotaL.setAttribute("x2", XS + w);
      e.cotaF.setAttribute("x1", XS + w); e.cotaF.setAttribute("x2", XS + w);
      var fim = u >= 1;
      e.ds.setAttribute("opacity", fim ? 1 : 0);
      e.vol.setAttribute("opacity", fim ? 1 : 0);
      e.rel.textContent = "Δt = " + (fim ? DUR : tc).toFixed(1).replace(".", ",") + " s";
      var desl = (t * DS / DUR) % 56;
      e.gotas.forEach(function (g) {
        var x = g.x0 + desl;
        if (x > X1 - 8) x -= 14 * 56;
        g.c.setAttribute("cx", x); g.c.setAttribute("cy", g.y);
        g.c.setAttribute("opacity", x < X0 + 6 ? 0 : 0.55);
      });
    }
    return laco(monta, desenha, DUR);
  })();

  /* Tubo que estreita: altura h(x) da seção; a água anda com u = Q/h (2D), então cada gota avança no "volume acumulado" s(x) = ∫h dx
     com taxa constante. Isso faz um bloco de gotas ficar curto e largo no trecho largo e comprido e fino no trecho estreito, com a mesma área. */
  function tubo(X0, X1, xa, xb, H1, H2) {
    function h(x) { return x <= xa ? H1 : x >= xb ? H2 : H1 + (H2 - H1) * (x - xa) / (xb - xa); }
    var N = 600, xs = [], ss = [], s = 0;
    for (var i = 0; i <= N; i++) { var x = X0 + (X1 - X0) * i / N; if (i) s += h(x) * (X1 - X0) / N; xs.push(x); ss.push(s); }
    function xDeS(sv) {
      var lo = 0, hi = N;
      while (hi - lo > 1) { var m = (lo + hi) >> 1; if (ss[m] < sv) lo = m; else hi = m; }
      var f = (sv - ss[lo]) / ((ss[hi] - ss[lo]) || 1);
      return xs[lo] + f * (xs[hi] - xs[lo]);
    }
    function sDeX(x) { var i = Math.round((x - X0) / (X1 - X0) * N); return ss[Math.max(0, Math.min(N, i))]; }
    return { h: h, xDeS: xDeS, sDeX: sDeX, total: s };
  }
  function contorno(svg, X0, X1, xa, xb, H1, H2, YC) {
    var top = "M" + X0 + " " + (YC - H1 / 2) + " L" + xa + " " + (YC - H1 / 2) + " L" + xb + " " + (YC - H2 / 2) + " L" + X1 + " " + (YC - H2 / 2);
    var bot = "M" + X0 + " " + (YC + H1 / 2) + " L" + xa + " " + (YC + H1 / 2) + " L" + xb + " " + (YC + H2 / 2) + " L" + X1 + " " + (YC + H2 / 2);
    el("path", { d: top + " L" + X1 + " " + (YC + H2 / 2) + " L" + xb + " " + (YC + H2 / 2) + " L" + xa + " " + (YC + H1 / 2) + " L" + X0 + " " + (YC + H1 / 2) + " Z", fill: AGUA }, svg);
    return function () {
      el("path", { d: top, fill: "none", stroke: CAR, "stroke-width": 6, "stroke-linejoin": "round" }, svg);
      el("path", { d: bot, fill: "none", stroke: CAR, "stroke-width": 6, "stroke-linejoin": "round" }, svg);
    };
  }
  function gotas(svg, tb, YC, linhas, por, marcaIni, marcaFim) {
    var lista = [], g = el("g", {}, svg);
    for (var j = 0; j < linhas; j++) for (var i = 0; i < por; i++) {
      var s0 = tb.total * (i + (j % 2) * 0.5) / por, f = -0.8 + 1.6 * j / (linhas - 1);
      var marca = s0 >= marcaIni && s0 < marcaFim;
      lista.push({ s0: s0, f: f, c: el("circle", { r: 5.5, fill: marca ? ROXO : DF, opacity: marca ? 0.95 : 0.5 }, g) });
    }
    return lista;
  }
  function moveGotas(lista, tb, YC, sAnda) {
    lista.forEach(function (p) {
      var s = (p.s0 + sAnda) % tb.total, x = tb.xDeS(s), h = tb.h(x);
      p.c.setAttribute("cx", x.toFixed(1)); p.c.setAttribute("cy", (YC + p.f * h / 2).toFixed(1));
    });
  }

  /* ---------- flu-hidro-continuidade: as gotas correm devagar no trecho largo e depressa no estreito. O bloco roxo de água
     (o volume que passa num certo intervalo) fica curto e largo antes e comprido e fino depois: mesmo volume, mesma vazão. */
  window.QuarksAnimacoes["flu-hidro-continuidade"] = (function () {
    var X0 = 20, X1 = 820, XA = 330, XB = 450, H1 = 220, H2 = 88, YC = 210, VEL = 14000;
    function monta(box) {
      var svg = svgBase(box, 840, 470), e = {};
      var tb = e.tb = tubo(X0, X1, XA, XB, H1, H2);
      var borda = contorno(svg, X0, X1, XA, XB, H1, H2, YC);
      var ini = tb.sDeX(60), fim = tb.sDeX(150);
      e.lista = gotas(svg, tb, YC, 7, 34, ini, fim);
      borda();
      txt(svg, 175, YC + H1 / 2 + 50, "largo: devagar", { "text-anchor": "middle", fill: DF, "font-size": 28 });
      txt(svg, 640, YC + H2 / 2 + 50, "estreito: depressa", { "text-anchor": "middle", fill: DF, "font-size": 28 });
      seta(svg, 130, 52, 220, DF, 5); txt(svg, 175, 38, "v₁", { "text-anchor": "middle", fill: DF, "font-size": 28 });
      seta(svg, 540, 110, 760, DF, 5); txt(svg, 650, 96, "v₂", { "text-anchor": "middle", fill: DF, "font-size": 28 });
      txt(svg, 420, 440, "o volume roxo é sempre o mesmo: A₁ v₁ = A₂ v₂", { "text-anchor": "middle", fill: RT, "font-size": 27 });
      return e;
    }
    function desenha(e, t) { moveGotas(e.lista, e.tb, YC, t * VEL); }
    return laco(monta, desenha, 2.2);
  })();

  /* ---------- flu-hidro-bernoulli: cano horizontal que estreita, com dois tubinhos verticais abertos. Com a água parada,
     os dois níveis ficam iguais (Stevin). Quando a água começa a correr, ela acelera no trecho estreito e o nível
     do tubinho de lá desce: onde a velocidade é maior, a pressão é menor. Depois a água para e os níveis voltam. */
  window.QuarksAnimacoes["flu-hidro-bernoulli"] = (function () {
    var X0 = 20, X1 = 820, XA = 330, XB = 450, H1 = 170, H2 = 70, YC = 330, VEL = 8000;
    var TX1 = 175, TX2 = 640, TW = 34, TOPO = 40, NIV0 = 120, QUEDA2 = 120, QUEDA1 = 25;
    var CICLO = 12;
    function fluxo(t) { // 0 parado, 1 correndo
      var c = t % CICLO;
      if (c < 1.5) return 0;
      if (c < 3.5) return suave((c - 1.5) / 2);
      if (c < 9) return 1;
      if (c < 11) return 1 - suave((c - 9) / 2);
      return 0;
    }
    function monta(box) {
      var svg = svgBase(box, 840, 470), e = { sAnda: 0, tAnt: 0 };
      var tb = e.tb = tubo(X0, X1, XA, XB, H1, H2);
      [[TX1, H1], [TX2, H2]].forEach(function (p) {
        el("rect", { x: p[0] - TW / 2, y: TOPO, width: TW, height: YC - p[1] / 2 - TOPO + 4, fill: "#fff" }, svg);
      });
      e.col1 = el("rect", { x: TX1 - TW / 2, width: TW, fill: AGUA2 }, svg);
      e.col2 = el("rect", { x: TX2 - TW / 2, width: TW, fill: AGUA2 }, svg);
      var borda = contorno(svg, X0, X1, XA, XB, H1, H2, YC);
      e.lista = gotas(svg, tb, YC, 5, 30, -1, -1);
      borda();
      [[TX1, H1], [TX2, H2]].forEach(function (p) {
        var yb = YC - p[1] / 2;
        el("path", { d: "M" + (p[0] - TW / 2) + " " + TOPO + " L" + (p[0] - TW / 2) + " " + yb + " M" + (p[0] + TW / 2) + " " + TOPO + " L" + (p[0] + TW / 2) + " " + yb, stroke: CAR, "stroke-width": 5, fill: "none" }, svg);
        el("rect", { x: p[0] - TW / 2 + 3, y: yb - 4, width: TW - 6, height: 10, fill: AGUA }, svg);
      });
      e.ref = el("line", { x1: TX1 - 60, x2: TX2 + 60, y1: NIV0, y2: NIV0, stroke: CINZA, "stroke-width": 2, "stroke-dasharray": "8 7" }, svg);
      e.estado = txt(svg, 420, 26, "", { "text-anchor": "middle", fill: CAR, "font-size": 28 });
      e.r1 = txt(svg, TX1 + 34, 0, "pressão maior", { fill: RT, "font-size": 25 });
      e.r2 = txt(svg, TX2 + 34, 0, "pressão menor", { fill: RT, "font-size": 25 });
      txt(svg, 175, YC + H1 / 2 + 44, "largo: lento", { "text-anchor": "middle", fill: DF, "font-size": 27 });
      txt(svg, 640, YC + H2 / 2 + 44, "estreito: rápido", { "text-anchor": "middle", fill: DF, "font-size": 27 });
      return e;
    }
    function desenha(e, t) {
      var f = fluxo(t), dt = Math.max(0, Math.min(0.1, t - e.tAnt));
      e.tAnt = t;
      e.sAnda += f * VEL * dt;
      moveGotas(e.lista, e.tb, YC, e.sAnda);
      var n1 = NIV0 + QUEDA1 * f, n2 = NIV0 + QUEDA2 * f;
      e.col1.setAttribute("y", n1); e.col1.setAttribute("height", YC - H1 / 2 - n1 + 2);
      e.col2.setAttribute("y", n2); e.col2.setAttribute("height", YC - H2 / 2 - n2 + 2);
      e.r1.setAttribute("y", n1 + 8); e.r2.setAttribute("y", n2 + 8);
      e.r1.setAttribute("opacity", f > 0.6 ? 1 : 0); e.r2.setAttribute("opacity", f > 0.6 ? 1 : 0);
      e.estado.textContent = f === 0 ? "água parada: níveis iguais" : f > 0.6 ? "água correndo" : "";
    }
    return laco(monta, desenha, 6);
  })();

  document.addEventListener("DOMContentLoaded", function () {
    ["flu-hidro-cilindro", "flu-hidro-continuidade", "flu-hidro-bernoulli"].forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
