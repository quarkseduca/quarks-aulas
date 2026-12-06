/* Animações das Partes 4 a 6 de Acústica (Física, PISM II): harmônicos da corda, o dedo no traste, tubos aberto e
   fechado, o diapasão sobre a coluna de ar, o balanço, a curva de ressonância e as frentes de onda do efeito Doppler.
   Todas começam por "oo-acus-b-". Só rodam na tela aberta, depois do clique que mostra a figura, e mostram a figura
   parada quando o sistema pede menos movimento. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var D = "#0F8B8D", DF = "#0B6B6D", DC = "#E0F4F4", ROXO = "#6551D1", RT = "#3F2FA0", LIL = "#F1EEFD",
      AM = "#FFD10C", CAR = "#292B2C", CINZA = "#5E5A70", LIN = "#DCD6F3", QUENTE = "#E8590C", FRIO = "#2F7FD8", AGUA = "#BFE0F7";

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
  /* texto com subscrito: partes [["f", ""], ["1", "sub"]] */
  function txtSub(pai, x, y, partes, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": 800, "font-size": 26 }, at || {}), pai);
    partes.forEach(function (p) {
      var s = el("tspan", p[1] === "sub" ? { "baseline-shift": "sub", "font-size": "70%" } : {}, t);
      s.textContent = p[0];
    });
    return t;
  }
  function reduz() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  function seta(pai, x1, y1, x2, y2, cor, larg) {
    var g = el("g", {}, pai), a = Math.atan2(y2 - y1, x2 - x1), c = larg * 1.6 + 8;
    el("line", { x1: x1, y1: y1, x2: x2 - c * Math.cos(a) * 0.8, y2: y2 - c * Math.sin(a) * 0.8, stroke: cor, "stroke-width": larg, "stroke-linecap": "round" }, g);
    el("path", { d: "M" + x2 + " " + y2 + " L" + (x2 - c * Math.cos(a) + c * 0.6 * Math.sin(a)) + " " + (y2 - c * Math.sin(a) - c * 0.6 * Math.cos(a)) +
      " L" + (x2 - c * Math.cos(a) - c * 0.6 * Math.sin(a)) + " " + (y2 - c * Math.sin(a) + c * 0.6 * Math.cos(a)) + " Z", fill: cor }, g);
    return g;
  }
  /* Laço padrão: desenha(estado, t, tt); t para no fim (DUR), tt continua. Com PAUSA > 0 recomeça depois de DUR + PAUSA.
     PARADO é o instante mostrado quando o sistema pede menos movimento. */
  function anima(monta, desenha, DUR, PAUSA, PARADO) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { var p = PARADO === undefined ? DUR : PARADO; desenha(e, Math.min(DUR, p), p); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var t = (agora - t0) / 1000;
          if (PAUSA && t > DUR + PAUSA) { t0 = agora; t = 0; }
          desenha(e, Math.min(DUR, t), t);
          if (PAUSA || t < DUR) requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); }
    };
  }
  var SEMPRE = 1e6; // pausa enorme: o movimento (tt) continua sem recomeçar

  /* caminho de uma corda: y = yc + A·forma(x) */
  function caminho(x0, x1, yc, f, N) {
    var d = "";
    for (var i = 0; i <= N; i++) {
      var u = i / N, x = x0 + (x1 - x0) * u;
      d += (i ? " L" : "M") + x.toFixed(1) + " " + (yc + f(u)).toFixed(1);
    }
    return d;
  }

  /* ---------- oo-acus-b-corda: os três primeiros modos de uma corda presa nas duas pontas (n = 1, 2, 3), cada um
     vibrando com frequência n vezes a do fundamental, com o envelope tracejado e os nós marcados. */
  window.QuarksAnimacoes["oo-acus-b-corda"] = (function () {
    var X0 = 70, X1 = 560, YS = [85, 235, 385], AS = [52, 44, 38];
    function monta(box) {
      var svg = svgBase(box, 760, 470), e = { linhas: [] };
      [1, 2, 3].forEach(function (n, i) {
        var y = YS[i], A = AS[i];
        el("path", { d: caminho(X0, X1, y, function (u) { return A * Math.sin(n * Math.PI * u); }, 80), fill: "none", stroke: LIN, "stroke-width": 2.5, "stroke-dasharray": "8 7" }, svg);
        el("path", { d: caminho(X0, X1, y, function (u) { return -A * Math.sin(n * Math.PI * u); }, 80), fill: "none", stroke: LIN, "stroke-width": 2.5, "stroke-dasharray": "8 7" }, svg);
        el("rect", { x: X0 - 14, y: y - 34, width: 12, height: 68, rx: 4, fill: CINZA }, svg);
        el("rect", { x: X1 + 2, y: y - 34, width: 12, height: 68, rx: 4, fill: CINZA }, svg);
        e.linhas.push({ n: n, A: A, y: y, p: el("path", { fill: "none", stroke: D, "stroke-width": 5, "stroke-linecap": "round" }, svg) });
        for (var k = 0; k <= n; k++) el("circle", { cx: X0 + (X1 - X0) * k / n, cy: y, r: 7, fill: ROXO }, svg);
        var rot = el("g", {}, svg);
        txt(rot, 600, y - 4, "n = " + n, { fill: RT, "font-size": 26 });
        txtSub(rot, 600, y + 28, n === 1 ? [["f", ""], ["1", "sub"]] : [[n + "f", ""], ["1", "sub"]], { fill: DF, "font-size": 26 });
        txt(rot, 662, y + 28, ["fundamental", "2º harm.", "3º harm."][i], { fill: CINZA, "font-size": 17, "font-weight": 700 });
      });
      txt(svg, (X0 + X1) / 2, 470, "nós (pontos roxos): as pontas presas e os pontos que não se movem", { fill: CINZA, "font-size": 18, "font-weight": 700, "text-anchor": "middle" });
      return e;
    }
    function desenha(e, t, tt) {
      e.linhas.forEach(function (l) {
        var c = Math.cos(2 * Math.PI * 0.45 * l.n * tt);
        l.p.setAttribute("d", caminho(X0, X1, l.y, function (u) { return l.A * c * Math.sin(l.n * Math.PI * u); }, 80));
      });
    }
    return anima(monta, desenha, 0.5, SEMPRE, 0);
  })();

  /* ---------- oo-acus-b-traste: a corda de 0,60 m solta (330 Hz) e apertada a 15 cm de uma ponta, vibrando em 0,45 m (440 Hz). */
  window.QuarksAnimacoes["oo-acus-b-traste"] = (function () {
    var X0 = 60, X1 = 660, Y = 190, ESC = 1000; // 1000 px por metro
    function monta(box) {
      var svg = svgBase(box, 760, 400), e = {};
      el("rect", { x: X0 - 18, y: Y - 40, width: 14, height: 80, rx: 4, fill: CINZA }, svg);
      el("rect", { x: X1 + 4, y: Y - 40, width: 14, height: 80, rx: 4, fill: CINZA }, svg);
      e.morta = el("line", { x1: X0, y1: Y, x2: X0 + 150, y2: Y, stroke: CINZA, "stroke-width": 4 }, svg);
      e.corda = el("path", { fill: "none", stroke: D, "stroke-width": 5, "stroke-linecap": "round" }, svg);
      e.dedo = el("g", {}, svg);
      el("ellipse", { cx: X0 + 150, cy: Y - 34, rx: 22, ry: 32, fill: "#F2C9A7", stroke: "#A8431B", "stroke-width": 3 }, e.dedo);
      txt(e.dedo, X0 + 120, Y - 50, "dedo", { fill: "#A8431B", "font-size": 20, "text-anchor": "end" });
      var r = el("g", {}, svg);
      e.cota = r;
      seta(r, X0 + 75, Y + 80, X0, Y + 80, CINZA, 2.5); seta(r, X0 + 75, Y + 80, X0 + 150, Y + 80, CINZA, 2.5);
      txt(r, X0 + 75, Y + 112, "15 cm", { fill: CINZA, "font-size": 22, "text-anchor": "middle" });
      e.cotaL = el("g", {}, svg);
      e.cotaTxt = txt(svg, 0, Y + 112, "", { fill: DF, "font-size": 22, "text-anchor": "middle" });
      e.freq = txt(svg, (X0 + X1) / 2, 60, "", { fill: RT, "font-size": 40, "text-anchor": "middle" });
      e.sub = txt(svg, (X0 + X1) / 2, 92, "", { fill: CINZA, "font-size": 20, "font-weight": 700, "text-anchor": "middle" });
      e.fase = -1;
      return e;
    }
    function fase(e, f) {
      if (e.fase === f) return;
      e.fase = f;
      var a = f ? X0 + 150 : X0;
      e.dedo.setAttribute("opacity", f ? 1 : 0);
      e.cota.setAttribute("opacity", f ? 1 : 0);
      e.morta.setAttribute("opacity", f ? 1 : 0);
      e.cotaL.innerHTML = "";
      var m = (a + X1) / 2;
      seta(e.cotaL, m, Y + 80, a + 2, Y + 80, DF, 2.5); seta(e.cotaL, m, Y + 80, X1, Y + 80, DF, 2.5);
      e.cotaTxt.setAttribute("x", m);
      e.cotaTxt.textContent = f ? "vibra: 45 cm" : "vibra: 60 cm";
      e.freq.textContent = f ? "440 Hz" : "330 Hz";
      e.sub.textContent = f ? "corda mais curta: nota mais aguda" : "corda solta";
    }
    function desenha(e, t, tt) {
      var ciclo = tt % 7, f = ciclo >= 3.5 ? 1 : 0;
      fase(e, f);
      var a = f ? X0 + 150 : X0, fr = f ? 4 / 3 : 1, c = Math.cos(2 * Math.PI * 0.6 * fr * tt);
      e.corda.setAttribute("d", caminho(a, X1, Y, function (u) { return 40 * c * Math.sin(Math.PI * u); }, 70));
    }
    return anima(monta, desenha, 0.5, SEMPRE, 5);
  })();

  /* ---------- oo-acus-b-tubos: fundamental do tubo aberto (ventre nas duas pontas, L = λ/2) e do tubo fechado
     (ventre na boca e nó no fundo, L = λ/4). As bolinhas são camadas de ar indo e vindo ao longo do tubo; as linhas
     mostram quanto o ar se desloca em cada ponto. */
  window.QuarksAnimacoes["oo-acus-b-tubos"] = (function () {
    var X0 = 110, X1 = 590, H = 100, YS = [120, 340];
    function monta(box) {
      var svg = svgBase(box, 760, 470), e = { tubos: [] };
      [0, 1].forEach(function (fech, i) {
        var y = YS[i], g = el("g", {}, svg);
        el("rect", { x: X0, y: y - H / 2, width: X1 - X0, height: H, fill: LIL }, g);
        el("line", { x1: X0, y1: y - H / 2, x2: X1, y2: y - H / 2, stroke: CAR, "stroke-width": 5 }, g);
        el("line", { x1: X0, y1: y + H / 2, x2: X1, y2: y + H / 2, stroke: CAR, "stroke-width": 5 }, g);
        if (fech) el("rect", { x: X1 - 4, y: y - H / 2 - 2.5, width: 14, height: H + 5, fill: CAR }, g);
        var k = fech ? Math.PI / 2 : Math.PI;
        el("path", { d: caminho(X0, X1, y, function (u) { return 40 * Math.cos(k * u); }, 60), fill: "none", stroke: D, "stroke-width": 2.5, "stroke-dasharray": "7 6", opacity: 0.7 }, g);
        el("path", { d: caminho(X0, X1, y, function (u) { return -40 * Math.cos(k * u); }, 60), fill: "none", stroke: D, "stroke-width": 2.5, "stroke-dasharray": "7 6", opacity: 0.7 }, g);
        var pts = [];
        for (var c = 0; c <= 24; c++) for (var r = 0; r < 3; r++)
          pts.push({ u: c / 24, yy: y - 28 + r * 28, p: el("circle", { r: 5, fill: ROXO }, g) });
        txt(g, X0, y - H / 2 - 14, "V", { fill: DF, "font-size": 26, "text-anchor": "middle" });
        txt(g, X1, y - H / 2 - 14, fech ? "N" : "V", { fill: fech ? QUENTE : DF, "font-size": 26, "text-anchor": "middle" });
        if (!fech) txt(g, (X0 + X1) / 2, y - H / 2 - 14, "N", { fill: QUENTE, "font-size": 26, "text-anchor": "middle" });
        txt(g, 620, y - 6, fech ? "fechado" : "aberto", { fill: RT, "font-size": 26 });
        txt(g, 620, y + 26, fech ? "L = λ/4" : "L = λ/2", { fill: DF, "font-size": 24 });
        e.tubos.push({ k: k, pts: pts });
      });
      txt(svg, (X0 + X1) / 2, 450, "V: ventre (o ar vai e vem muito)   ·   N: nó (o ar não se move)", { fill: CINZA, "font-size": 19, "font-weight": 700, "text-anchor": "middle" });
      return e;
    }
    function desenha(e, t, tt) {
      var c = Math.cos(2 * Math.PI * 0.5 * tt);
      e.tubos.forEach(function (tb) {
        tb.pts.forEach(function (p) {
          var x = X0 + (X1 - X0) * p.u + 9 * c * Math.cos(tb.k * p.u);
          p.p.setAttribute("cx", Math.max(X0 + 4, Math.min(X1 - 6, x)).toFixed(1));
          p.p.setAttribute("cy", p.yy);
        });
      });
    }
    return anima(monta, desenha, 0.5, SEMPRE, 0);
  })();

  /* ---------- oo-acus-b-coluna: diapasão de 500 Hz sobre um tubo; a água desce e a coluna de ar cresce de 5 cm a 60 cm.
     O som reforça com 17 cm (λ/4) e com 51 cm (3λ/4); ao lado, o gráfico da intensidade do som em função da coluna. */
  window.QuarksAnimacoes["oo-acus-b-coluna"] = (function () {
    var TX = 150, TW = 80, TOP = 95, PXM = 520, LMIN = 0.05, LMAX = 0.62, DUR = 10;
    var GX = 400, GY = 400, GW = 330, GH = 230;
    function R(L) { var s = 0.012; return 1 / (1 + Math.pow((L - 0.17) / s, 2)) + 1 / (1 + Math.pow((L - 0.51) / s, 2)); }
    function monta(box) {
      var svg = svgBase(box, 760, 470), e = {};
      // diapasão
      var dg = el("g", {}, svg);
      el("path", { d: "M" + (TX + 14) + " 20 L" + (TX + 14) + " 62 Q" + (TX + 40) + " 84 " + (TX + 66) + " 62 L" + (TX + 66) + " 20", fill: "none", stroke: CINZA, "stroke-width": 9, "stroke-linecap": "round" }, dg);
      el("line", { x1: TX + 40, y1: 78, x2: TX + 40, y2: 90, stroke: CINZA, "stroke-width": 7 }, dg);
      txt(svg, TX - 16, 46, "500 Hz", { fill: CINZA, "font-size": 20, "text-anchor": "end" });
      e.ondas = el("g", { fill: "none", stroke: D, "stroke-width": 4, "stroke-linecap": "round" }, svg);
      for (var i = 0; i < 3; i++) el("path", { d: "M" + (TX + 100 + i * 18) + " " + (20 - i * 6) + " Q" + (TX + 116 + i * 22) + " 50 " + (TX + 100 + i * 18) + " " + (80 + i * 6) }, e.ondas);
      // tubo
      e.agua = el("rect", { x: TX, width: TW, fill: AGUA }, svg);
      el("line", { x1: TX, y1: TOP, x2: TX, y2: TOP + PXM * 0.66, stroke: CAR, "stroke-width": 5 }, svg);
      el("line", { x1: TX + TW, y1: TOP, x2: TX + TW, y2: TOP + PXM * 0.66, stroke: CAR, "stroke-width": 5 }, svg);
      el("line", { x1: TX - 2, y1: TOP + PXM * 0.66, x2: TX + TW + 2, y2: TOP + PXM * 0.66, stroke: CAR, "stroke-width": 5 }, svg);
      e.nivel = el("line", { x1: TX, x2: TX + TW, stroke: FRIO, "stroke-width": 4 }, svg);
      e.env = el("path", { fill: "none", stroke: ROXO, "stroke-width": 3 }, svg);
      e.cota = el("g", {}, svg);
      e.cotaTxt = txt(svg, TX - 20, 0, "", { fill: DF, "font-size": 22, "text-anchor": "end" });
      e.reforco = txt(svg, TX + TW + 14, TOP + 40, "", { fill: QUENTE, "font-size": 22 });
      // gráfico
      seta(svg, GX, GY, GX + GW + 20, GY, CAR, 2.5);
      seta(svg, GX, GY, GX, GY - GH - 20, CAR, 2.5);
      txt(svg, GX + GW + 10, GY + 54, "coluna de ar", { fill: CAR, "font-size": 18, "text-anchor": "end" });
      txt(svg, GX + 8, GY - GH - 10, "som", { fill: CAR, "font-size": 18 });
      [0.17, 0.51].forEach(function (L) {
        var x = GX + (L - LMIN) / (LMAX - LMIN) * GW;
        el("line", { x1: x, y1: GY, x2: x, y2: GY - GH, stroke: LIN, "stroke-width": 2, "stroke-dasharray": "6 6" }, svg);
        txt(svg, x, GY + 26, Math.round(L * 100) + " cm", { fill: CINZA, "font-size": 18, "text-anchor": "middle" });
      });
      e.curva = el("path", { fill: "none", stroke: D, "stroke-width": 4, "stroke-linejoin": "round" }, svg);
      e.ponto = el("circle", { r: 7, fill: QUENTE }, svg);
      return e;
    }
    function desenha(e, t, tt) {
      var L = LMIN + (LMAX - LMIN) * Math.min(1, t / DUR), yw = TOP + L * PXM, fundo = TOP + PXM * 0.66;
      e.agua.setAttribute("y", yw); e.agua.setAttribute("height", Math.max(0, fundo - yw));
      e.nivel.setAttribute("y1", yw); e.nivel.setAttribute("y2", yw);
      var r = R(L), cx = TX + TW / 2;
      e.ondas.setAttribute("opacity", 0.12 + 0.88 * Math.min(1, r));
      e.ondas.setAttribute("stroke-width", 3 + 4 * Math.min(1, r));
      // envelope do deslocamento (ventre na boca, nó na água) só perto dos reforços
      var n = Math.abs(L - 0.17) < 0.05 ? 1 : Math.abs(L - 0.51) < 0.05 ? 3 : 0;
      if (n && Math.min(1, r) > 0.25) {
        var d1 = "", d2 = "", A = 28 * Math.min(1, r) * Math.cos(2 * Math.PI * 0.7 * tt);
        for (var i = 0; i <= 40; i++) {
          var u = i / 40, y = TOP + (yw - TOP) * u, a = A * Math.cos(n * Math.PI / 2 * u);
          d1 += (i ? " L" : "M") + (cx + a).toFixed(1) + " " + y.toFixed(1);
          d2 += (i ? " L" : "M") + (cx - a).toFixed(1) + " " + y.toFixed(1);
        }
        e.env.setAttribute("d", d1 + " " + d2);
      } else e.env.setAttribute("d", "");
      e.cota.innerHTML = "";
      seta(e.cota, TX - 12, (TOP + yw) / 2, TX - 12, TOP, DF, 2); seta(e.cota, TX - 12, (TOP + yw) / 2, TX - 12, yw, DF, 2);
      e.cotaTxt.setAttribute("y", (TOP + yw) / 2 + 8);
      e.cotaTxt.textContent = Math.round(L * 100) + " cm";
      e.reforco.textContent = r > 0.55 ? (n === 1 ? "reforço: λ/4" : "reforço: 3λ/4") : "";
      // gráfico até a coluna atual
      var d = "";
      for (var j = 0; j <= 160; j++) {
        var Lj = LMIN + (LMAX - LMIN) * j / 160;
        if (Lj > L) break;
        d += (j ? " L" : "M") + (GX + (Lj - LMIN) / (LMAX - LMIN) * GW).toFixed(1) + " " + (GY - 8 - (GH - 20) * Math.min(1, R(Lj))).toFixed(1);
      }
      e.curva.setAttribute("d", d);
      e.ponto.setAttribute("cx", GX + (L - LMIN) / (LMAX - LMIN) * GW);
      e.ponto.setAttribute("cy", GY - 8 - (GH - 20) * Math.min(1, r));
    }
    return anima(monta, desenha, DUR, 2.5, 8.07);
  })();

  /* ---------- oo-acus-b-balanco: um balanço empurrado sempre no mesmo ponto do vaivém; a amplitude cresce a cada empurrão. */
  window.QuarksAnimacoes["oo-acus-b-balanco"] = (function () {
    var PX = 380, PY = 40, LEN = 300, T = 2.2, DUR = 6 * T;
    function monta(box) {
      var svg = svgBase(box, 760, 470), e = {};
      el("line", { x1: PX - 200, y1: PY, x2: PX + 200, y2: PY, stroke: CAR, "stroke-width": 8, "stroke-linecap": "round" }, svg);
      el("path", { d: "M" + (PX - 250) + " " + (PY + LEN + 70) + " L" + (PX + 250) + " " + (PY + LEN + 70), stroke: LIN, "stroke-width": 4 }, svg);
      e.arco = el("path", { fill: "none", stroke: LIN, "stroke-width": 3, "stroke-dasharray": "8 7" }, svg);
      e.g = el("g", {}, svg);
      el("line", { x1: PX - 30, y1: PY, x2: PX - 30, y2: PY + LEN, stroke: CINZA, "stroke-width": 4 }, e.g);
      el("line", { x1: PX + 30, y1: PY, x2: PX + 30, y2: PY + LEN, stroke: CINZA, "stroke-width": 4 }, e.g);
      el("rect", { x: PX - 44, y: PY + LEN - 4, width: 88, height: 14, rx: 6, fill: "#8A5A2B" }, e.g);
      el("circle", { cx: PX, cy: PY + LEN - 64, r: 22, fill: ROXO }, e.g);
      el("path", { d: "M" + (PX - 20) + " " + (PY + LEN - 40) + " Q" + PX + " " + (PY + LEN - 50) + " " + (PX + 20) + " " + (PY + LEN - 40) + " L" + (PX + 16) + " " + (PY + LEN - 4) + " L" + (PX - 16) + " " + (PY + LEN - 4) + " Z", fill: ROXO }, e.g);
      e.empurra = el("g", { opacity: 0 }, svg);
      e.seta = el("g", {}, e.empurra);
      e.rot = txt(e.empurra, 0, 0, "empurrão", { fill: QUENTE, "font-size": 24, "text-anchor": "middle" });
      e.amp = txt(svg, PX, PY + LEN + 110, "", { fill: RT, "font-size": 24, "text-anchor": "middle" });
      return e;
    }
    function desenha(e, t, tt) {
      // amplitude cresce a cada período (um empurrão por ida), de 6° até 34°
      var k = Math.min(5, Math.floor(t / T)), amp0 = 6 + 5.6 * k, amp1 = 6 + 5.6 * Math.min(5, k + 1);
      var fr = (t % T) / T, amp = amp0 + (amp1 - amp0) * suave(fr / 0.25);
      if (t >= DUR) amp = 6 + 5.6 * 5;
      var th = -amp * Math.cos(2 * Math.PI * tt / T);   // começa no extremo de trás (esquerda)
      e.g.setAttribute("transform", "rotate(" + th.toFixed(2) + " " + PX + " " + PY + ")");
      var a = amp * Math.PI / 180, R = LEN;
      e.arco.setAttribute("d", "M" + (PX - R * Math.sin(a)) + " " + (PY + R * Math.cos(a)) + " A" + R + " " + R + " 0 0 0 " + (PX + R * Math.sin(a)) + " " + (PY + R * Math.cos(a)));
      // o empurrão aparece logo depois do extremo de trás, enquanto a amplitude cresce
      var fase = (tt % T) / T, mostra = t < DUR && (fase < 0.22);
      e.empurra.setAttribute("opacity", mostra ? 1 : 0);
      if (mostra) {
        var ang = th * Math.PI / 180, bx = PX - (LEN - 40) * Math.sin(ang), by = PY + (LEN - 40) * Math.cos(ang);
        e.seta.innerHTML = "";
        seta(e.seta, bx + 140, by, bx + 52, by, QUENTE, 6);
        e.rot.setAttribute("x", bx + 96); e.rot.setAttribute("y", by - 22);
      }
      e.amp.textContent = t < DUR ? "empurrões no ritmo do balanço: a amplitude cresce" : "pequenos empurrões no tempo certo, amplitude enorme";
    }
    return anima(monta, desenha, DUR, 2.5, DUR);
  })();

  /* ---------- oo-acus-b-ressonancia: um vibrador vai aumentando a frequência; a amplitude da vibração forçada só dispara
     quando a frequência de excitação passa pela frequência natural f₀. */
  window.QuarksAnimacoes["oo-acus-b-ressonancia"] = (function () {
    var GX = 70, GY = 400, GW = 470, GH = 300, DUR = 9;
    function A(r) { var g = 0.16; return 1 / Math.sqrt(Math.pow(1 - r * r, 2) + Math.pow(g * r, 2)); }
    var AMAX = A(Math.sqrt(1 - 0.16 * 0.16 / 2));
    function monta(box) {
      var svg = svgBase(box, 760, 470), e = {};
      seta(svg, GX, GY, GX + GW + 24, GY, CAR, 2.5);
      seta(svg, GX, GY, GX, GY - GH - 30, CAR, 2.5);
      txt(svg, GX + GW + 20, GY + 32, "frequência da excitação", { fill: CAR, "font-size": 18, "text-anchor": "end" });
      txt(svg, GX + 10, GY - GH - 20, "amplitude", { fill: CAR, "font-size": 18 });
      var x0 = GX + GW / 2;
      el("line", { x1: x0, y1: GY, x2: x0, y2: GY - GH, stroke: LIN, "stroke-width": 2, "stroke-dasharray": "6 6" }, svg);
      txtSub(svg, x0, GY + 30, [["f", ""], ["0", "sub"]], { fill: DF, "font-size": 24, "text-anchor": "middle" });
      e.curva = el("path", { fill: "none", stroke: D, "stroke-width": 4, "stroke-linejoin": "round" }, svg);
      e.ponto = el("circle", { r: 8, fill: QUENTE }, svg);
      e.rot = txt(svg, x0 + 16, GY - GH + 6, "", { fill: QUENTE, "font-size": 22 });
      // oscilador: bloco numa mola presa num suporte que vibra
      var OX = 660;
      e.sup = el("rect", { x: OX - 40, y: 30, width: 80, height: 14, rx: 5, fill: CINZA }, svg);
      e.mola = el("path", { fill: "none", stroke: CINZA, "stroke-width": 3 }, svg);
      e.bloco = el("rect", { x: OX - 28, width: 56, height: 46, rx: 10, fill: ROXO }, svg);
      txt(svg, OX, 466, "sistema forçado", { fill: CINZA, "font-size": 17, "font-weight": 700, "text-anchor": "middle" });
      e.OX = OX;
      return e;
    }
    function desenha(e, t, tt) {
      var u = t / DUR, rr = 2 * u, d = "";
      for (var j = 0; j <= 200; j++) {
        var r = 2 * j / 200;
        if (r > rr) break;
        d += (j ? " L" : "M") + (GX + r / 2 * GW).toFixed(1) + " " + (GY - GH * A(r) / AMAX).toFixed(1);
      }
      e.curva.setAttribute("d", d);
      var a = A(rr) / AMAX;
      e.ponto.setAttribute("cx", GX + rr / 2 * GW); e.ponto.setAttribute("cy", GY - GH * a);
      e.rot.textContent = Math.abs(rr - 1) < 0.08 ? "ressonância" : "";
      // fase acumulada: a frequência visual acompanha a da excitação (até 2,4 Hz)
      e.fase = (e.fase || 0);
      var agora = tt, dt = Math.min(0.05, Math.max(0, agora - (e.ult || 0))); e.ult = agora;
      e.fase += 2 * Math.PI * 1.2 * Math.max(rr, 0.15) * dt;
      var s = Math.sin(e.fase), yb = 230 + 120 * a * s * 0.85, ys = 37 + 6 * s;
      e.sup.setAttribute("y", ys - 7);
      var m = "M" + e.OX + " " + (ys + 7);
      for (var k = 1; k <= 12; k++) m += " L" + (e.OX + (k % 2 ? -16 : 16)) + " " + (ys + 7 + (yb - ys - 7) * k / 12);
      m += " L" + e.OX + " " + yb;
      e.mola.setAttribute("d", m);
      e.bloco.setAttribute("y", yb);
    }
    return anima(monta, desenha, DUR, 2.5, DUR / 2);
  })();

  /* ---------- oo-acus-b-doppler: a fonte anda para a direita e emite uma frente de onda a cada período. À frente dela as
     frentes ficam juntas (λ menor: mais agudo); atrás, afastadas (λ maior: mais grave). A velocidade da fonte foi
     exagerada (metade da do som) para o efeito aparecer no desenho. */
  window.QuarksAnimacoes["oo-acus-b-doppler"] = (function () {
    var V = 110, VF = 55, TP = 0.55, XI = 170, Y = 230, DUR = 6.5;
    function monta(box) {
      var svg = svgBase(box, 760, 470), e = {};
      var defs = el("defs", {}, svg), cp = el("clipPath", { id: "oo-acus-b-clip-" + Math.random().toString(36).slice(2) }, defs);
      el("rect", { x: 0, y: 20, width: 760, height: 420, rx: 24 }, cp);
      el("rect", { x: 0, y: 20, width: 760, height: 420, rx: 24, fill: "#fff", stroke: LIN, "stroke-width": 2 }, svg);
      e.frentes = el("g", { "clip-path": "url(#" + cp.id + ")", fill: "none", stroke: D, "stroke-width": 3 }, svg);
      e.fonte = el("g", {}, svg);
      el("circle", { r: 16, fill: QUENTE }, e.fonte);
      seta(e.fonte, 20, 0, 66, 0, QUENTE, 4);
      // ouvintes
      var A = el("g", {}, svg);
      el("circle", { cx: 50, cy: Y, r: 14, fill: FRIO }, A);
      txt(A, 50, Y + 46, "A", { fill: FRIO, "font-size": 24, "text-anchor": "middle" });
      txt(A, 50, Y + 72, "mais grave", { fill: FRIO, "font-size": 18, "text-anchor": "middle" });
      var B = el("g", {}, svg);
      el("circle", { cx: 710, cy: Y, r: 14, fill: ROXO }, B);
      txt(B, 710, Y + 46, "B", { fill: ROXO, "font-size": 24, "text-anchor": "middle" });
      txt(B, 710, Y + 72, "mais agudo", { fill: ROXO, "font-size": 18, "text-anchor": "middle" });
      e.circ = [];
      for (var i = 0; i < 14; i++) e.circ.push(el("circle", { cx: 0, cy: Y, r: 0 }, e.frentes));
      return e;
    }
    function desenha(e, t, tt) {
      var xs = XI + VF * t;
      e.fonte.setAttribute("transform", "translate(" + xs.toFixed(1) + " " + Y + ")");
      e.circ.forEach(function (c, i) {
        var te = i * TP;
        if (te > t) { c.setAttribute("r", 0); c.setAttribute("opacity", 0); return; }
        var r = V * (t - te);
        c.setAttribute("cx", (XI + VF * te).toFixed(1));
        c.setAttribute("r", r.toFixed(1));
        c.setAttribute("opacity", Math.max(0, 1 - r / 620).toFixed(2));
      });
    }
    return anima(monta, desenha, DUR, 1.5, 4.6);
  })();

  document.addEventListener("DOMContentLoaded", function () {
    Object.keys(window.QuarksAnimacoes).forEach(function (nome) {
      if (nome.indexOf("oo-acus-b-") !== 0) return;
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
