/* Animações das partes de Potência e energia elétrica (Física, PISM III).
   Todas começam por "pt-". Só rodam na tela aberta, depois do clique que mostra a figura,
   e ficam paradas no estado final quando o sistema pede menos movimento (prefers-reduced-motion).
   Os números escritos são os dos exemplos da apostila (cap. 9.6): 60 W e 220 V ligado em 110 V (15 W);
   chuveiro de 22 Ω e 11 Ω em 220 V (2200 W e 4400 W, 10 A e 20 A); consumo de 132 kWh, 12 kWh e 7,5 kWh;
   leitura do medidor de 4520 kWh para 4720 kWh. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var ROXO = "#6551D1", AM = "#FFD10C", CAR = "#292B2C", CINZA = "#5E5A70", LIN = "#DCD6F3", LILAS = "#F1EEFD";
  var D = "#0F8B8D", DF = "#0B6B6D", QUENTE = "#E4572E", FRIO = "#7FB8E6";

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": 800, "font-size": 28, fill: CAR }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function reduz() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function fmt(n, casas) { return n.toFixed(casas || 0).replace(".", ","); }
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
  function mistura(c1, c2, u) {
    var a = parseInt(c1.slice(1), 16), b = parseInt(c2.slice(1), 16), r = [];
    for (var k = 16; k >= 0; k -= 8) r.push(Math.round(((a >> k) & 255) * (1 - u) + ((b >> k) & 255) * u));
    return "rgb(" + r.join(",") + ")";
  }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  /* resistor em zigue-zague na horizontal, de x até x + L */
  function resH(g, x, y, L, cor) {
    var n = 6, p = "M" + x + " " + y, d = L / (2 * n);
    for (var i = 0; i < 2 * n; i++) p += " L" + (x + d * (i + 0.5)) + " " + (y + (i % 2 ? 14 : -14));
    p += " L" + (x + L) + " " + y;
    return el("path", { d: p, fill: "none", stroke: cor || DF, "stroke-width": 5, "stroke-linejoin": "round" }, g);
  }
  function fio(g, pts, at) {
    return el("polyline", Object.assign({ points: pts.map(function (q) { return q.join(","); }).join(" "), fill: "none", stroke: CAR, "stroke-width": 5, "stroke-linejoin": "round", "stroke-linecap": "round" }, at || {}), g);
  }
  /* Laço com ida e volta: desenha(estado, u, t) com u de 0 a DUR (parado PAUSA no fim e no começo) e t contínuo. */
  function vaiVolta(monta, desenha, DUR, PAUSA) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, DUR, 0); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var t = (agora - t0) / 1000, ciclo = 2 * (DUR + PAUSA), c = t % ciclo;
          var u = c < DUR + PAUSA ? Math.min(DUR, c) : Math.max(0, DUR - (c - DUR - PAUSA));
          desenha(e, u, t);
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); }
    };
  }
  /* Uma vez só: desenha(estado, u) com u de 0 a 1 em DUR segundos, e fica no fim. extra(estado, t) segue rodando. */
  function umaVez(monta, desenha, DUR, extra) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, 1); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var t = (agora - t0) / 1000;
          desenha(e, Math.min(1, t / DUR));
          if (extra) extra(e, t);
          if (t < DUR || extra) requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 0); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0); }
    };
  }

  /* ---------- pt-curva: com R constante, Pot = U²/R. A parábola Pot × U se desenha uma vez (resistor de 60 W e 220 V)
     e ficam marcados os pontos de 110 V (15 W) e 220 V (60 W): metade da tensão, um quarto da potência. */
  window.QuarksAnimacoes["pt-curva"] = (function () {
    var X0 = 110, Y0 = 400, W = 600, H = 330; /* U de 0 a 240 V; Pot de 0 a 66 W */
    function px(U) { return X0 + U / 240 * W; }
    function py(P) { return Y0 - P / 66 * H; }
    function monta(box) {
      var svg = svgBase(box, 820, 470), e = {};
      el("line", { x1: X0, y1: Y0, x2: X0 + W + 20, y2: Y0, stroke: CAR, "stroke-width": 4 }, svg);
      el("line", { x1: X0, y1: Y0, x2: X0, y2: Y0 - H - 20, stroke: CAR, "stroke-width": 4 }, svg);
      el("path", { d: "M" + (X0 + W + 32) + " " + Y0 + " l-16 -8 v16 z", fill: CAR }, svg);
      el("path", { d: "M" + X0 + " " + (Y0 - H - 32) + " l-8 16 h16 z", fill: CAR }, svg);
      txt(svg, X0 + W + 34, Y0 - 16, "U (V)", { "font-size": 26, "text-anchor": "end", fill: CINZA });
      txt(svg, X0 + 14, Y0 - H - 24, "Pot (W)", { "font-size": 26, fill: CINZA });
      [110, 220].forEach(function (U) { txt(svg, px(U), Y0 + 40, String(U), { "font-size": 26, "text-anchor": "middle", fill: CINZA }); });
      [15, 60].forEach(function (P) { txt(svg, X0 - 14, py(P) + 9, String(P), { "font-size": 26, "text-anchor": "end", fill: CINZA }); });
      txt(svg, X0 - 14, Y0 + 9, "0", { "font-size": 26, "text-anchor": "end", fill: CINZA });
      e.curva = el("path", { d: "", fill: "none", stroke: D, "stroke-width": 6, "stroke-linecap": "round" }, svg);
      e.marcas = [];
      [[110, 15], [220, 60]].forEach(function (q) {
        var g = el("g", { opacity: 0 }, svg);
        el("line", { x1: px(q[0]), y1: Y0, x2: px(q[0]), y2: py(q[1]), stroke: CINZA, "stroke-width": 2.5, "stroke-dasharray": "8 7" }, g);
        el("line", { x1: X0, y1: py(q[1]), x2: px(q[0]), y2: py(q[1]), stroke: CINZA, "stroke-width": 2.5, "stroke-dasharray": "8 7" }, g);
        el("circle", { cx: px(q[0]), cy: py(q[1]), r: 11, fill: AM, stroke: CAR, "stroke-width": 3 }, g);
        e.marcas.push(g);
      });
      e.nota = txt(svg, px(110) + 26, py(15) + 60, "metade da tensão, ¼ da potência", { "font-size": 25, fill: ROXO, opacity: 0 });
      return e;
    }
    function desenha(e, u) {
      var Umax = 240 * suave(u), d = "";
      for (var U = 0; U <= Umax + 0.01; U += 4) d += (U ? " L" : "M") + px(U).toFixed(1) + " " + py(60 * (U / 220) * (U / 220)).toFixed(1);
      e.curva.setAttribute("d", d);
      e.marcas[0].setAttribute("opacity", Umax >= 110 ? 1 : 0);
      e.marcas[1].setAttribute("opacity", Umax >= 220 ? 1 : 0);
      e.nota.setAttribute("opacity", u >= 1 ? 1 : 0);
    }
    return umaVez(monta, desenha, 3.5);
  })();

  /* ---------- pt-joule: um trecho do fio visto de perto. Os elétrons (lilás) andam e batem nos átomos da rede (roxos),
     que vibram. A corrente sobe e desce devagar: com mais corrente, mais choques, átomos mais agitados (até 2 px)
     e o fio esquenta (cor e termômetro). O aquecimento cresce com i² (efeito Joule). */
  window.QuarksAnimacoes["pt-joule"] = (function () {
    var X0 = 40, Y0 = 90, L = 620, A = 220;
    function monta(box) {
      var svg = svgBase(box, 820, 440), e = { at: [], el: [] };
      e.fundo = el("rect", { x: X0, y: Y0, width: L, height: A, rx: 30, fill: LILAS, stroke: CAR, "stroke-width": 4 }, svg);
      for (var c = 0; c < 9; c++) for (var l = 0; l < 3; l++) {
        var x = X0 + 45 + c * 66, y = Y0 + 45 + l * 65;
        e.at.push({ x: x, y: y, f: c * 1.7 + l * 2.3, c: el("circle", { cx: x, cy: y, r: 17, fill: ROXO }, svg) });
      }
      for (var k = 0; k < 14; k++) e.el.push({ f: k / 14, y: Y0 + 22 + ((k * 37) % 4) * 58 + 10, c: el("circle", { r: 8, fill: "#B9AEF0", stroke: "#3F2FA0", "stroke-width": 2 }, svg) });
      /* termômetro */
      el("rect", { x: 720, y: 70, width: 34, height: 250, rx: 17, fill: "#fff", stroke: CAR, "stroke-width": 4 }, svg);
      el("circle", { cx: 737, cy: 340, r: 30, fill: QUENTE, stroke: CAR, "stroke-width": 4 }, svg);
      e.coluna = el("rect", { x: 728, y: 300, width: 18, height: 30, fill: QUENTE }, svg);
      txt(svg, X0, Y0 + A + 70, "corrente", { "font-size": 26, fill: CINZA });
      e.barra = el("rect", { x: X0 + 130, y: Y0 + A + 48, width: 10, height: 26, rx: 6, fill: D }, svg);
      e.rot = txt(svg, X0 + 130, Y0 + A + 118, "", { "font-size": 26, fill: DF });
      return e;
    }
    function desenha(e, u, t) {
      var i = 0.35 + 0.65 * suave(u / 4), calor = i * i; /* de 0,35 a 1 (em unidades da corrente maior) */
      e.fundo.setAttribute("fill", mistura("#F1EEFD", "#FFD9C9", calor));
      var amp = 0.6 + 1.4 * calor;
      e.at.forEach(function (a) {
        a.c.setAttribute("cx", (a.x + amp * Math.sin(7 * t + a.f)).toFixed(2));
        a.c.setAttribute("cy", (a.y + amp * Math.cos(9 * t + 1.3 * a.f)).toFixed(2));
        a.c.setAttribute("fill", mistura("#6551D1", "#C2452A", calor * 0.7));
      });
      e.el.forEach(function (p) {
        var s = ((p.f + 0.05 * i * t) % 1 + 1) % 1, x = X0 + 15 + s * (L - 30);
        p.c.setAttribute("cx", x.toFixed(1));
        p.c.setAttribute("cy", (p.y + 6 * Math.sin(x / 23)).toFixed(1));
      });
      var h = 30 + 190 * calor;
      e.coluna.setAttribute("y", 330 - h); e.coluna.setAttribute("height", h);
      e.barra.setAttribute("width", 40 + 360 * i);
      e.rot.textContent = "calor ∝ i²";
    }
    return vaiVolta(monta, desenha, 4, 2.5);
  })();

  /* ---------- pt-chuveiro: o resistor do chuveiro (A, B, C, 11 Ω em cada trecho) ligado em 220 V.
     Verão: a corrente passa pelos 22 Ω (10 A, 2200 W). Inverno: a chapa põe AB em curto (11 Ω, 20 A, 4400 W).
     A troca é lenta; as gotas da água esquentam na posição inverno. */
  window.QuarksAnimacoes["pt-chuveiro"] = (function () {
    var Y = 170, XA = 90, XB = 370, XC = 650;
    function monta(box) {
      var svg = svgBase(box, 820, 470), e = { pts: [] };
      fio(svg, [[20, Y], [XA, Y]]); fio(svg, [[XC, Y], [760, Y]]);
      fio(svg, [[XA, Y], [XA + 40, Y]]); resH(svg, XA + 40, Y, 200); fio(svg, [[XA + 240, Y], [XB + 40, Y]]);
      resH(svg, XB + 40, Y, 200); fio(svg, [[XB + 240, Y], [XC, Y]]);
      [[XA, "A"], [XB, "B"], [XC, "C"]].forEach(function (q) {
        el("circle", { cx: q[0], cy: Y, r: 10, fill: CAR }, svg);
        txt(svg, q[0], Y + 52, q[1], { "text-anchor": "middle", "font-size": 30 });
      });
      txt(svg, XA + 140, Y - 34, "11 Ω", { "text-anchor": "middle", "font-size": 28 });
      txt(svg, XB + 140, Y - 34, "11 Ω", { "text-anchor": "middle", "font-size": 28 });
      e.chapa = el("polyline", { points: XA + "," + Y + " " + XA + ",60 " + XB + ",60 " + XB + "," + Y, fill: "none", stroke: D, "stroke-width": 8, "stroke-linejoin": "round", opacity: 0 }, svg);
      e.chapaT = txt(svg, (XA + XB) / 2, 48, "chapa metálica", { "text-anchor": "middle", "font-size": 24, fill: DF, opacity: 0 });
      for (var k = 0; k < 10; k++) e.pts.push({ f: k / 10, c: el("circle", { r: 8, fill: AM, stroke: CAR, "stroke-width": 2 }, svg) });
      e.pos = txt(svg, 20, 300, "", { "font-size": 34, fill: ROXO });
      e.dados = txt(svg, 20, 348, "", { "font-size": 30, fill: CAR });
      e.gotas = [];
      for (var g = 0; g < 7; g++) e.gotas.push({ x: 560 + (g % 4) * 50 + (g > 3 ? 25 : 0), f: g / 7, c: el("path", { d: "", fill: FRIO }, svg) });
      e.agua = txt(svg, 650, 300, "água", { "text-anchor": "middle", "font-size": 24, fill: CINZA });
      return e;
    }
    function desenha(e, u, t) {
      var w = suave(u / 1.2); /* 0 = verão, 1 = inverno */
      e.chapa.setAttribute("opacity", w); e.chapaT.setAttribute("opacity", w);
      var inv = w > 0.5;
      e.pos.textContent = inv ? "Inverno: só o trecho BC" : "Verão: o resistor inteiro, de A até C";
      e.dados.textContent = inv ? "R = 11 Ω · i = 20 A · Pot = 4400 W" : "R = 22 Ω · i = 10 A · Pot = 2200 W";
      var v = inv ? 0.10 : 0.05;
      e.pts.forEach(function (p) {
        var s = ((p.f + v * t) % 1 + 1) % 1, x = 20 + s * 740, y = Y;
        if (inv && x > XA && x < XB) { /* passa pela chapa */
          var q = (x - XA) / (XB - XA);
          if (q < 0.15) { x = XA; y = Y - (Y - 60) * q / 0.15; }
          else if (q > 0.85) { x = XB; y = 60 + (Y - 60) * (q - 0.85) / 0.15; }
          else { x = XA + (XB - XA) * (q - 0.15) / 0.7; y = 60; }
        }
        p.c.setAttribute("cx", x.toFixed(1)); p.c.setAttribute("cy", y.toFixed(1));
      });
      var cor = mistura("#7FB8E6", "#E4572E", w);
      e.gotas.forEach(function (g) {
        var s = ((g.f + 0.35 * t) % 1 + 1) % 1, y = 320 + s * 120;
        g.c.setAttribute("d", "M" + g.x + " " + (y - 14) + " q9 14 0 22 q-9 -8 0 -22 z");
        g.c.setAttribute("fill", cor);
        g.c.setAttribute("opacity", s > 0.85 ? (1 - s) / 0.15 : 1);
      });
    }
    return vaiVolta(monta, desenha, 1.2, 3.5);
  })();

  /* ---------- pt-barras: consumo mensal da casa do exemplo da apostila. As barras crescem uma vez e ficam:
     chuveiro 132 kWh, TV 12 kWh, cinco lâmpadas LED 7,5 kWh. */
  window.QuarksAnimacoes["pt-barras"] = (function () {
    var DADOS = [["Chuveiro", 132], ["TV", 12], ["Lâmpadas", 7.5]];
    function monta(box) {
      var svg = svgBase(box, 820, 400), e = { b: [] };
      el("line", { x1: 200, y1: 40, x2: 200, y2: 330, stroke: CAR, "stroke-width": 4 }, svg);
      DADOS.forEach(function (d, k) {
        var y = 70 + k * 95;
        txt(svg, 186, y + 38, d[0], { "text-anchor": "end", "font-size": 28 });
        var r = el("rect", { x: 202, y: y, width: 0, height: 56, rx: 8, fill: k ? D : ROXO }, svg);
        var t = txt(svg, 214, y + 38, "", { "font-size": 28, fill: CAR });
        e.b.push({ r: r, t: t, v: d[1], y: y });
      });
      txt(svg, 200, 380, "consumo no mês (kWh)", { "font-size": 24, fill: CINZA });
      return e;
    }
    function desenha(e, u) {
      e.b.forEach(function (b) {
        var w = 540 * b.v / 132 * suave(u);
        b.r.setAttribute("width", w.toFixed(1));
        b.t.setAttribute("x", (214 + w).toFixed(1));
        b.t.textContent = u > 0 ? fmt(b.v * suave(u), b.v % 1 ? 1 : 0) + " kWh" : "";
      });
    }
    return umaVez(monta, desenha, 3);
  })();

  /* ---------- pt-medidor: o "relógio de luz". O disco gira devagar o tempo todo (passa energia);
     o mostrador conta uma vez de 4520 kWh até 4720 kWh e para: o consumo do mês é a diferença, 200 kWh. */
  window.QuarksAnimacoes["pt-medidor"] = (function () {
    function monta(box) {
      var svg = svgBase(box, 820, 470), e = {};
      el("rect", { x: 170, y: 20, width: 480, height: 420, rx: 40, fill: "#fff", stroke: CAR, "stroke-width": 5 }, svg);
      txt(svg, 410, 80, "kWh", { "text-anchor": "middle", "font-size": 30, fill: CINZA });
      el("rect", { x: 230, y: 100, width: 360, height: 90, rx: 14, fill: CAR }, svg);
      e.num = txt(svg, 410, 165, "4520", { "text-anchor": "middle", "font-size": 64, fill: "#fff", "letter-spacing": 8 });
      el("rect", { x: 230, y: 250, width: 360, height: 70, rx: 12, fill: LILAS, stroke: CINZA, "stroke-width": 3 }, svg);
      e.disco = el("g", {}, svg);
      el("ellipse", { cx: 410, cy: 285, rx: 160, ry: 18, fill: "#C9C3E3", stroke: CAR, "stroke-width": 3 }, e.disco);
      e.marca = el("rect", { x: 400, y: 268, width: 20, height: 34, fill: QUENTE }, e.disco);
      e.dif = txt(svg, 410, 400, "", { "text-anchor": "middle", "font-size": 32, fill: ROXO });
      return e;
    }
    function desenha(e, u) {
      var v = Math.round(4520 + 200 * suave(u));
      e.num.textContent = String(v);
      e.dif.textContent = u >= 1 ? "4720 − 4520 = 200 kWh" : "";
    }
    function extra(e, t) {
      var ang = (t / 4) % 1, x = 410 + 150 * Math.sin(2 * Math.PI * ang);
      e.marca.setAttribute("x", (x - 10).toFixed(1));
      e.marca.setAttribute("opacity", Math.cos(2 * Math.PI * ang) > 0 ? 1 : 0.25);
    }
    return umaVez(monta, desenha, 4, extra);
  })();

  document.addEventListener("DOMContentLoaded", function () {
    ["pt-curva", "pt-joule", "pt-chuveiro", "pt-barras", "pt-medidor"].forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
