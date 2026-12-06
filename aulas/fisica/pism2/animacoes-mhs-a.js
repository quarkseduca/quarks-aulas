/* Animações das partes 1 a 3 de Movimento harmônico simples (Física, PISM II): oscilador, força restauradora,
   período e massa, período e amplitude, mola vertical, energia e a projeção do MCU.
   Todas as animações deste arquivo começam por "oo-mhs-a-". Só rodam na tela aberta, depois do clique que mostra a figura,
   e mostram a figura parada quando o sistema pede menos movimento (prefers-reduced-motion).
   Os períodos na tela são mais lentos que os reais (de 4 a 7 s por oscilação), para dar tempo de ler. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var D = "#0F8B8D", DF = "#0B6B6D", ROXO = "#6551D1", RT = "#3F2FA0", AM = "#FFD10C", CAR = "#292B2C", CINZA = "#5E5A70", LIN = "#DCD6F3", LILAS = "#F1EEFD";
  var TAU = 2 * Math.PI;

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
  function fmt(n, casas) { return n.toFixed(casas || 0).replace(".", ","); }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  /* Laço contínuo: desenha(estado, t) com t em segundos de tela, sem fim. Parado (direto ou menos movimento): desenha em tParado. */
  function continuo(monta, desenha, tParado) {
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
  /* Mola em zigue-zague de x1 a x2, na altura y (horizontal) */
  function molaH(x1, x2, y, voltas, alt) {
    var reto = 18, L = x2 - x1 - 2 * reto, d = "M" + x1 + " " + y + " L" + (x1 + reto) + " " + y;
    for (var i = 0; i < 2 * voltas; i++) d += " L" + (x1 + reto + (i + 0.5) * L / (2 * voltas)).toFixed(1) + " " + (y + (i % 2 ? alt : -alt));
    return d + " L" + (x2 - reto) + " " + y + " L" + x2 + " " + y;
  }
  /* Mola em zigue-zague de y1 a y2, na coluna x (vertical) */
  function molaV(x, y1, y2, voltas, larg) {
    var reto = 14, L = y2 - y1 - 2 * reto, d = "M" + x + " " + y1 + " L" + x + " " + (y1 + reto);
    for (var i = 0; i < 2 * voltas; i++) d += " L" + (x + (i % 2 ? larg : -larg)) + " " + (y1 + reto + (i + 0.5) * L / (2 * voltas)).toFixed(1);
    return d + " L" + x + " " + (y2 - reto) + " L" + x + " " + y2;
  }
  function parede(pai, x, y1, y2) {
    el("rect", { x: x - 24, y: y1, width: 24, height: y2 - y1, fill: LIN }, pai);
    for (var y = y1 + 6; y < y2; y += 22) el("line", { x1: x - 24, y1: y + 14, x2: x - 6, y2: y, stroke: "#9C93C4", "stroke-width": 3 }, pai);
    el("line", { x1: x, y1: y1, x2: x, y2: y2, stroke: CAR, "stroke-width": 4 }, pai);
  }
  /* Seta horizontal de x0 com comprimento L (sinal = sentido) */
  function seta(g, cor) {
    var linha = el("line", { stroke: cor, "stroke-width": 7, "stroke-linecap": "round" }, g);
    var ponta = el("path", { fill: cor }, g);
    return function (x0, y, L) {
      var vis = Math.abs(L) > 10;
      linha.setAttribute("opacity", vis ? 1 : 0); ponta.setAttribute("opacity", vis ? 1 : 0);
      if (!vis) return;
      var s = L > 0 ? 1 : -1, xf = x0 + L;
      linha.setAttribute("x1", x0); linha.setAttribute("y1", y); linha.setAttribute("x2", xf - s * 14); linha.setAttribute("y2", y);
      ponta.setAttribute("d", "M" + xf + " " + y + " L" + (xf - s * 22) + " " + (y - 13) + " L" + (xf - s * 22) + " " + (y + 13) + " Z");
    };
  }

  /* ---------- oo-mhs-a-oscilador: bloco preso à mola sobre a mesa lisa, entre -A e +A.
     A seta roxa é a força da mola (sempre para O, maior nos extremos); a verde é a velocidade (nula nos extremos, máxima em O). */
  window.QuarksAnimacoes["oo-mhs-a-oscilador"] = (function () {
    var O = 470, A = 180, T = 5, Y = 300, W = 110, H = 86;
    function monta(box) {
      var svg = svgBase(box, 860, 420), e = {};
      parede(svg, 60, 150, Y);
      el("line", { x1: 36, y1: Y, x2: 840, y2: Y, stroke: CAR, "stroke-width": 4 }, svg);
      [-A, 0, A].forEach(function (dx, i) {
        el("line", { x1: O + dx, y1: Y + 8, x2: O + dx, y2: Y + 26, stroke: CAR, "stroke-width": 3 }, svg);
        txt(svg, O + dx, Y + 60, ["−A", "O", "+A"][i], { "text-anchor": "middle", fill: i === 1 ? RT : CAR, "font-size": 30 });
        if (i !== 1) el("rect", { x: O + dx - W / 2, y: Y - H, width: W, height: H, rx: 10, fill: "none", stroke: "#C9C1EC", "stroke-width": 3, "stroke-dasharray": "8 6" }, svg);
      });
      el("line", { x1: O, y1: Y - H - 10, x2: O, y2: Y, stroke: "#C9C1EC", "stroke-width": 2, "stroke-dasharray": "6 6" }, svg);
      e.mola = el("path", { fill: "none", stroke: CINZA, "stroke-width": 5, "stroke-linejoin": "round" }, svg);
      e.bloco = el("rect", { y: Y - H, width: W, height: H, rx: 10, fill: ROXO }, svg);
      e.m = txt(svg, 0, Y - H / 2 + 10, "m", { "text-anchor": "middle", fill: "#fff", "font-size": 32 });
      var g = el("g", {}, svg);
      e.f = seta(g, RT); e.v = seta(g, D);
      e.fl = txt(svg, 0, 0, "F", { fill: RT, "font-size": 30, "font-style": "italic" });
      e.vl = txt(svg, 0, 0, "v", { fill: DF, "font-size": 30, "font-style": "italic" });
      txt(svg, 860, 40, "F: força da mola", { "text-anchor": "end", fill: RT, "font-size": 24 });
      txt(svg, 860, 74, "v: velocidade", { "text-anchor": "end", fill: DF, "font-size": 24 });
      return e;
    }
    function desenha(e, t) {
      var fase = TAU * t / T, c = Math.cos(fase), x = O + A * c, vel = -Math.sin(fase);
      e.bloco.setAttribute("x", x - W / 2);
      e.m.setAttribute("x", x);
      e.mola.setAttribute("d", molaH(60, x - W / 2, Y - H / 2, 9, 18));
      var Lf = -120 * c, Lv = 120 * vel;
      e.f(x, Y - H - 34, Lf); e.v(x, Y - H - 84, Lv);
      e.fl.setAttribute("x", x + Lf + (Lf > 0 ? 8 : -26)); e.fl.setAttribute("y", Y - H - 24); e.fl.setAttribute("opacity", Math.abs(Lf) > 10 ? 1 : 0);
      e.vl.setAttribute("x", x + Lv + (Lv > 0 ? 8 : -22)); e.vl.setAttribute("y", Y - H - 74); e.vl.setAttribute("opacity", Math.abs(Lv) > 10 ? 1 : 0);
    }
    return continuo(monta, desenha, 0.6);
  })();

  /* ---------- oo-mhs-a-forca-x: o bloco anda em cima; embaixo, o ponto percorre a reta F = -kx do gráfico.
     Em +A a força vale -kA, em -A vale +kA, e em O é nula. */
  window.QuarksAnimacoes["oo-mhs-a-forca-x"] = (function () {
    var C = 380, A = 200, T = 6, GY = 290, KA = 130;
    function monta(box) {
      var svg = svgBase(box, 760, 470), e = {};
      el("line", { x1: C - A - 60, y1: 70, x2: C + A + 60, y2: 70, stroke: CAR, "stroke-width": 3 }, svg);
      e.bloco = el("rect", { y: 30, width: 56, height: 40, rx: 7, fill: ROXO }, svg);
      e.f = seta(el("g", {}, svg), RT);
      el("line", { x1: C - A - 40, y1: GY, x2: C + A + 50, y2: GY, stroke: CAR, "stroke-width": 3 }, svg);
      el("path", { d: "M" + (C + A + 60) + " " + GY + " l-16 -8 v16 Z", fill: CAR }, svg);
      el("line", { x1: C, y1: GY + KA + 30, x2: C, y2: GY - KA - 40, stroke: CAR, "stroke-width": 3 }, svg);
      el("path", { d: "M" + C + " " + (GY - KA - 50) + " l-8 16 h16 Z", fill: CAR }, svg);
      txt(svg, C + A + 40, GY + 36, "x", { fill: CAR, "font-size": 28, "font-style": "italic" });
      txt(svg, C + 14, GY - KA - 30, "F", { fill: CAR, "font-size": 28, "font-style": "italic" });
      el("line", { x1: C - A, y1: GY - KA, x2: C + A, y2: GY + KA, stroke: RT, "stroke-width": 6, "stroke-linecap": "round" }, svg);
      var g = { stroke: "#9C93C4", "stroke-width": 2, "stroke-dasharray": "6 5" };
      el("line", Object.assign({ x1: C - A, y1: GY, x2: C - A, y2: GY - KA }, g), svg);
      el("line", Object.assign({ x1: C - A, y1: GY - KA, x2: C, y2: GY - KA }, g), svg);
      el("line", Object.assign({ x1: C + A, y1: GY, x2: C + A, y2: GY + KA }, g), svg);
      el("line", Object.assign({ x1: C + A, y1: GY + KA, x2: C, y2: GY + KA }, g), svg);
      txt(svg, C - A, GY + 36, "−A", { "text-anchor": "middle", fill: CAR, "font-size": 26 });
      txt(svg, C + A, GY - 14, "+A", { "text-anchor": "middle", fill: CAR, "font-size": 26 });
      txt(svg, C - 12, GY - KA + 8, "kA", { "text-anchor": "end", fill: RT, "font-size": 26 });
      txt(svg, C - 12, GY + KA + 8, "−kA", { "text-anchor": "end", fill: RT, "font-size": 26 });
      e.guia = el("line", { y1: 70, y2: GY, stroke: "#C9C1EC", "stroke-width": 2, "stroke-dasharray": "4 6" }, svg);
      e.ponto = el("circle", { r: 13, fill: AM, stroke: CAR, "stroke-width": 3 }, svg);
      return e;
    }
    function desenha(e, t) {
      var c = Math.cos(TAU * t / T), x = C + A * c;
      e.bloco.setAttribute("x", x - 28);
      e.f(x, 14, -90 * c);
      e.guia.setAttribute("x1", x); e.guia.setAttribute("x2", x);
      e.ponto.setAttribute("cx", x); e.ponto.setAttribute("cy", GY + KA * c);
    }
    return continuo(monta, desenha, 0.5);
  })();

  /* ---------- oo-mhs-a-ida-volta: pêndulo que sai de A, chega em B (meio período) e volta a A (um período).
     O relógio de baixo marca as frações do período. */
  window.QuarksAnimacoes["oo-mhs-a-ida-volta"] = (function () {
    var PX = 330, PY = 40, L = 320, TH = 0.6, T = 5;
    function monta(box) {
      var svg = svgBase(box, 660, 470), e = {};
      el("rect", { x: PX - 120, y: PY - 16, width: 240, height: 16, rx: 6, fill: LIN }, svg);
      [-1, 1].forEach(function (s, i) {
        var bx = PX + s * L * Math.sin(TH), by = PY + L * Math.cos(TH);
        el("circle", { cx: bx, cy: by, r: 30, fill: "none", stroke: "#C9C1EC", "stroke-width": 3, "stroke-dasharray": "7 6" }, svg);
        txt(svg, bx, by + 66, i ? "B" : "A", { "text-anchor": "middle", fill: RT, "font-size": 34 });
      });
      el("path", { d: "M" + (PX - L * Math.sin(TH)) + " " + (PY + L * Math.cos(TH)) + " A" + L + " " + L + " 0 0 0 " + (PX + L * Math.sin(TH)) + " " + (PY + L * Math.cos(TH)), fill: "none", stroke: "#C9C1EC", "stroke-width": 2, "stroke-dasharray": "4 7" }, svg);
      e.fio = el("line", { x1: PX, y1: PY, stroke: CINZA, "stroke-width": 3 }, svg);
      e.bola = el("circle", { r: 28, fill: ROXO }, svg);
      e.rel = txt(svg, PX, 462, "", { "text-anchor": "middle", fill: CAR, "font-size": 32 });
      return e;
    }
    function desenha(e, t) {
      var u = (t % T) / T, th = -TH * Math.cos(TAU * u);
      var bx = PX + L * Math.sin(th), by = PY + L * Math.cos(th);
      e.fio.setAttribute("x2", bx); e.fio.setAttribute("y2", by);
      e.bola.setAttribute("cx", bx); e.bola.setAttribute("cy", by);
      e.rel.textContent = u < 0.5 ? "indo de A para B…" : (u < 0.97 ? "chegou em B: meio período (T/2); voltando…" : "de volta em A: um período (T)");
      e.rel.setAttribute("fill", u < 0.5 ? CINZA : (u < 0.97 ? DF : RT));
    }
    return continuo(monta, desenha, 2.5);
  })();

  /* oscilador horizontal pequeno, reaproveitado nas comparações (massas e amplitudes) */
  function linha(svg, y, A, T, W, H, cor, rot) {
    var O = 470, e = { O: O, A: A, T: T, W: W, H: H, Y: y };
    parede(svg, 60, y - H - 40, y);
    el("line", { x1: 36, y1: y, x2: 800, y2: y, stroke: CAR, "stroke-width": 4 }, svg);
    el("line", { x1: O, y1: y - H - 14, x2: O, y2: y + 14, stroke: "#C9C1EC", "stroke-width": 2, "stroke-dasharray": "6 6" }, svg);
    e.mola = el("path", { fill: "none", stroke: CINZA, "stroke-width": 4, "stroke-linejoin": "round" }, svg);
    e.bloco = el("rect", { y: y - H, width: W, height: H, rx: 9, fill: cor }, svg);
    e.rot = txt(svg, 0, y - H / 2 + 9, rot, { "text-anchor": "middle", fill: "#fff", "font-size": 24 });
    e.cont = txt(svg, 820, y - H - 24, "", { "text-anchor": "end", fill: CAR, "font-size": 26, style: "font-variant-numeric:tabular-nums" });
    return e;
  }
  function moveLinha(e, t) {
    var x = e.O + e.A * Math.cos(TAU * t / e.T);
    e.bloco.setAttribute("x", x - e.W / 2); e.rot.setAttribute("x", x);
    e.mola.setAttribute("d", molaH(60, x - e.W / 2, e.Y - e.H / 2, 8, 14));
    e.cont.textContent = Math.floor(t / e.T + 1e-6) + (Math.floor(t / e.T + 1e-6) === 1 ? " oscilação" : " oscilações");
  }

  /* ---------- oo-mhs-a-massas: mesma mola, 1 kg e 4 kg. O de 4 kg leva o dobro do tempo para ir e voltar.
     Na tela, 1 s real vira 3 s (1 kg: 3 s; 4 kg: 6 s). Os contadores mostram 2 oscilações contra 1. */
  window.QuarksAnimacoes["oo-mhs-a-massas"] = (function () {
    function monta(box) {
      var svg = svgBase(box, 840, 480), e = {};
      txt(svg, 40, 40, "mesma mola, k = 40 N/m", { fill: CINZA, "font-size": 24 });
      e.a = linha(svg, 200, 130, 3, 84, 70, ROXO, "1 kg");
      txt(svg, 40, 236, "T = 1 s", { fill: RT, "font-size": 28 });
      e.b = linha(svg, 410, 130, 6, 120, 100, RT, "4 kg");
      txt(svg, 40, 446, "T = 2 s", { fill: RT, "font-size": 28 });
      return e;
    }
    function desenha(e, t) { var u = t % 12.4; moveLinha(e.a, Math.min(u, 12)); moveLinha(e.b, Math.min(u, 12)); }
    return continuo(monta, desenha, 1.2);
  })();

  /* ---------- oo-mhs-a-amplitudes: mesmo bloco, mesma mola, puxado 2 cm e 8 cm. Os dois chegam juntos aos extremos:
     o período é o mesmo (5 s na tela). */
  window.QuarksAnimacoes["oo-mhs-a-amplitudes"] = (function () {
    function monta(box) {
      var svg = svgBase(box, 840, 480), e = {};
      e.a = linha(svg, 200, 45, 5, 96, 76, ROXO, "m");
      txt(svg, 40, 236, "puxado 2 cm", { fill: RT, "font-size": 26 });
      e.b = linha(svg, 410, 180, 5, 96, 76, ROXO, "m");
      txt(svg, 40, 446, "puxado 8 cm", { fill: RT, "font-size": 26 });
      e.msg = txt(svg, 420, 470, "", { "text-anchor": "middle", fill: DF, "font-size": 26 });
      return e;
    }
    function desenha(e, t) {
      var u = t % 20.4, tt = Math.min(u, 20);
      moveLinha(e.a, tt); moveLinha(e.b, tt);
      var f = (tt / 5) % 1;
      e.msg.textContent = (f < 0.06 || f > 0.94) && tt > 1 ? "chegam juntos: mesmo período" : "";
    }
    return continuo(monta, desenha, 0);
  })();

  /* ---------- oo-mhs-a-vertical: a mola do exemplo (30 cm sem carga, 55 cm com 0,5 kg). O corpo oscila entre 50 e 60 cm,
     em torno do novo equilíbrio. Escala: 6 px por centímetro. */
  window.QuarksAnimacoes["oo-mhs-a-vertical"] = (function () {
    var TOP = 40, S = 6, T = 5, XS = [200, 400, 620];
    function yc(cm) { return TOP + cm * S; }
    function monta(box) {
      var svg = svgBase(box, 800, 500), e = {};
      el("rect", { x: 120, y: TOP - 18, width: 600, height: 18, fill: LIN }, svg);
      el("line", { x1: 120, y1: TOP, x2: 720, y2: TOP, stroke: CAR, "stroke-width": 4 }, svg);
      el("line", { x1: 70, y1: TOP, x2: 70, y2: yc(65), stroke: CAR, "stroke-width": 3 }, svg);
      for (var c = 0; c <= 65; c += 5) {
        el("line", { x1: 70, y1: yc(c), x2: c % 10 ? 82 : 90, y2: yc(c), stroke: CAR, "stroke-width": 2 }, svg);
        if (c % 10 === 0 && c > 0) txt(svg, 62, yc(c) + 8, c, { "text-anchor": "end", fill: CINZA, "font-size": 20, "font-weight": 700 });
      }
      txt(svg, 62, yc(68) + 6, "cm", { "text-anchor": "end", fill: CINZA, "font-size": 20, "font-weight": 700 });
      [30, 55].forEach(function (cm) { el("line", { x1: 90, y1: yc(cm), x2: 760, y2: yc(cm), stroke: "#C9C1EC", "stroke-width": 2, "stroke-dasharray": "6 6" }, svg); });
      txt(svg, 770, yc(30) + 8, "30", { fill: CINZA, "font-size": 22 });
      txt(svg, 770, yc(55) + 8, "55", { fill: DF, "font-size": 22 });
      el("path", { d: molaV(XS[0], TOP, yc(30), 7, 16), fill: "none", stroke: CINZA, "stroke-width": 4 }, svg);
      txt(svg, XS[0], yc(30) + 40, "sem carga", { "text-anchor": "middle", fill: CINZA, "font-size": 22 });
      el("path", { d: molaV(XS[1], TOP, yc(55), 7, 16), fill: "none", stroke: CINZA, "stroke-width": 4 }, svg);
      el("rect", { x: XS[1] - 34, y: yc(55), width: 68, height: 56, rx: 8, fill: ROXO }, svg);
      txt(svg, XS[1], yc(55) + 36, "0,5 kg", { "text-anchor": "middle", fill: "#fff", "font-size": 18 });
      txt(svg, XS[1], yc(55) + 90, "equilíbrio", { "text-anchor": "middle", fill: DF, "font-size": 22 });
      var seta = { stroke: DF, "stroke-width": 3 };
      el("line", Object.assign({ x1: XS[1] + 56, y1: yc(30), x2: XS[1] + 56, y2: yc(55) }, seta), svg);
      txt(svg, XS[1] + 66, yc(43) + 8, "d = 25 cm", { fill: DF, "font-size": 22 });
      [50, 60].forEach(function (cm) { el("line", { x1: XS[2] - 60, y1: yc(cm), x2: XS[2] + 60, y2: yc(cm), stroke: AM, "stroke-width": 3 }, svg); });
      e.mola = el("path", { fill: "none", stroke: CINZA, "stroke-width": 4 }, svg);
      e.corpo = el("rect", { x: XS[2] - 34, width: 68, height: 56, rx: 8, fill: ROXO }, svg);
      txt(svg, XS[2], yc(60) + 92, "oscila de 50 a 60 cm", { "text-anchor": "middle", fill: RT, "font-size": 22 });
      return e;
    }
    function desenha(e, t) {
      var cm = 55 + 5 * Math.cos(TAU * t / T);
      e.mola.setAttribute("d", molaV(XS[2], TOP, yc(cm), 7, 16));
      e.corpo.setAttribute("y", yc(cm));
    }
    return continuo(monta, desenha, 0);
  })();

  /* ---------- oo-mhs-a-energia: o bloco oscila em cima; embaixo, as parábolas de Epe (roxo) e Ec (verde) em função de x,
     com a linha da energia mecânica. A barra da direita mostra a divisão: o total não muda. */
  window.QuarksAnimacoes["oo-mhs-a-energia"] = (function () {
    var C = 360, A = 190, T = 6, GY = 420, EH = 220, BX = 760, BW = 56;
    function py(f) { return GY - EH * f; }
    function monta(box) {
      var svg = svgBase(box, 860, 500), e = {};
      el("line", { x1: C - A - 60, y1: 80, x2: C + A + 60, y2: 80, stroke: CAR, "stroke-width": 3 }, svg);
      e.bloco = el("rect", { y: 36, width: 60, height: 44, rx: 7, fill: ROXO }, svg);
      el("line", { x1: C - A - 40, y1: GY, x2: C + A + 40, y2: GY, stroke: CAR, "stroke-width": 3 }, svg);
      el("line", { x1: C, y1: GY + 10, x2: C, y2: py(1) - 30, stroke: CAR, "stroke-width": 2 }, svg);
      var pe = "", pc = "";
      for (var i = 0; i <= 60; i++) {
        var u = -1 + i / 30, X = C + A * u;
        pe += (i ? " L" : "M") + X.toFixed(1) + " " + py(u * u).toFixed(1);
        pc += (i ? " L" : "M") + X.toFixed(1) + " " + py(1 - u * u).toFixed(1);
      }
      el("path", { d: pe, fill: "none", stroke: ROXO, "stroke-width": 5 }, svg);
      el("path", { d: pc, fill: "none", stroke: D, "stroke-width": 5 }, svg);
      el("line", { x1: C - A, y1: py(1), x2: C + A, y2: py(1), stroke: CAR, "stroke-width": 4, "stroke-dasharray": "10 6" }, svg);
      txt(svg, C + A + 10, py(1) + 8, "Em", { fill: CAR, "font-size": 24 });
      txt(svg, C - A - 6, py(1) - 36, "Epe", { fill: ROXO, "font-size": 24, "text-anchor": "middle" });
      txt(svg, C, py(1) - 40, "Ec", { fill: DF, "font-size": 24, "text-anchor": "middle" });
      txt(svg, C - A, GY + 34, "−A", { "text-anchor": "middle", fill: CAR, "font-size": 24 });
      txt(svg, C, GY + 34, "O", { "text-anchor": "middle", fill: RT, "font-size": 24 });
      txt(svg, C + A, GY + 34, "+A", { "text-anchor": "middle", fill: CAR, "font-size": 24 });
      e.guia = el("line", { y1: 80, y2: GY, stroke: "#C9C1EC", "stroke-width": 2, "stroke-dasharray": "4 6" }, svg);
      e.pe = el("circle", { r: 10, fill: ROXO, stroke: "#fff", "stroke-width": 3 }, svg);
      e.pc = el("circle", { r: 10, fill: D, stroke: "#fff", "stroke-width": 3 }, svg);
      el("rect", { x: BX, y: py(1), width: BW, height: EH, fill: "none", stroke: CAR, "stroke-width": 3 }, svg);
      e.bc = el("rect", { x: BX, width: BW, fill: D }, svg);
      e.be = el("rect", { x: BX, width: BW, fill: ROXO }, svg);
      txt(svg, BX + BW / 2, GY + 34, "Em", { "text-anchor": "middle", fill: CAR, "font-size": 24 });
      return e;
    }
    function desenha(e, t) {
      var c = Math.cos(TAU * t / T), x = C + A * c, fe = c * c;
      e.bloco.setAttribute("x", x - 30);
      e.guia.setAttribute("x1", x); e.guia.setAttribute("x2", x);
      e.pe.setAttribute("cx", x); e.pe.setAttribute("cy", py(fe));
      e.pc.setAttribute("cx", x); e.pc.setAttribute("cy", py(1 - fe));
      e.be.setAttribute("y", py(fe)); e.be.setAttribute("height", EH * fe);
      e.bc.setAttribute("y", py(1)); e.bc.setAttribute("height", EH * (1 - fe));
    }
    return continuo(monta, desenha, 0.9);
  })();

  /* ---------- oo-mhs-a-mcu: o ponto P gira em MCU (anti-horário) na circunferência de raio A; a sombra Q no diâmetro
     faz o vai e vem do MHS. O ângulo φ cresce por igual, e x = A cos φ. */
  window.QuarksAnimacoes["oo-mhs-a-mcu"] = (function () {
    var CX = 280, CY = 230, R = 180, T = 7;
    function monta(box) {
      var svg = svgBase(box, 860, 470), e = {};
      el("circle", { cx: CX, cy: CY, r: R, fill: LILAS, stroke: "#9C93C4", "stroke-width": 3 }, svg);
      el("line", { x1: CX - R - 50, y1: CY, x2: CX + R + 60, y2: CY, stroke: CAR, "stroke-width": 3 }, svg);
      el("path", { d: "M" + (CX + R + 70) + " " + CY + " l-16 -8 v16 Z", fill: CAR }, svg);
      txt(svg, CX + R + 56, CY + 36, "x", { fill: CAR, "font-size": 28, "font-style": "italic" });
      txt(svg, CX - R, CY + 36, "−A", { "text-anchor": "middle", fill: CAR, "font-size": 24 });
      txt(svg, CX + R, CY + 36, "+A", { "text-anchor": "middle", fill: CAR, "font-size": 24 });
      txt(svg, CX - 14, CY + 36, "O", { "text-anchor": "middle", fill: RT, "font-size": 24 });
      e.arco = el("path", { fill: "none", stroke: AM, "stroke-width": 5 }, svg);
      e.raio = el("line", { x1: CX, y1: CY, stroke: RT, "stroke-width": 4 }, svg);
      e.proj = el("line", { stroke: CINZA, "stroke-width": 3, "stroke-dasharray": "7 6" }, svg);
      e.p = el("circle", { r: 14, fill: RT }, svg);
      e.pl = txt(svg, 0, 0, "P", { fill: RT, "font-size": 28 });
      e.q = el("rect", { y: CY - 18, width: 36, height: 36, rx: 7, fill: D, stroke: "#fff", "stroke-width": 3 }, svg);
      e.ql = txt(svg, 0, CY - 30, "Q", { fill: DF, "font-size": 28, "text-anchor": "middle" });
      txt(svg, 560, 120, "x = A cos φ", { fill: CAR, "font-size": 36 });
      e.fi = txt(svg, 560, 190, "", { fill: "#8A6A00", "font-size": 30, style: "font-variant-numeric:tabular-nums" });
      e.xv = txt(svg, 560, 240, "", { fill: DF, "font-size": 30, style: "font-variant-numeric:tabular-nums" });
      txt(svg, 560, 330, "uma volta de P =", { fill: CINZA, "font-size": 26 });
      txt(svg, 560, 366, "uma oscilação de Q", { fill: CINZA, "font-size": 26 });
      return e;
    }
    function desenha(e, t) {
      var f = (TAU * t / T) % TAU, px = CX + R * Math.cos(f), pyy = CY - R * Math.sin(f);
      e.raio.setAttribute("x2", px); e.raio.setAttribute("y2", pyy);
      e.p.setAttribute("cx", px); e.p.setAttribute("cy", pyy);
      e.pl.setAttribute("x", px + (Math.cos(f) >= 0 ? 18 : -38)); e.pl.setAttribute("y", pyy + (Math.sin(f) >= 0 ? -14 : 34));
      e.proj.setAttribute("x1", px); e.proj.setAttribute("y1", pyy); e.proj.setAttribute("x2", px); e.proj.setAttribute("y2", CY);
      e.q.setAttribute("x", px - 18); e.ql.setAttribute("x", px); e.ql.setAttribute("opacity", Math.abs(Math.sin(f)) > 0.3 ? 1 : 0);
      var r = 56, ax = CX + r * Math.cos(f), ay = CY - r * Math.sin(f);
      e.arco.setAttribute("d", f < 0.02 ? "" : "M" + (CX + r) + " " + CY + " A" + r + " " + r + " 0 " + (f > Math.PI ? 1 : 0) + " 0 " + ax.toFixed(1) + " " + ay.toFixed(1));
      e.fi.textContent = "φ = " + Math.round(f * 180 / Math.PI) + "°";
      var cf = Math.abs(Math.cos(f)) < 0.005 ? 0 : Math.cos(f);
      e.xv.textContent = "x = " + fmt(cf, 2).replace("-", "−") + " · A";
    }
    return continuo(monta, desenha, 0.7);
  })();

  document.addEventListener("DOMContentLoaded", function () {
    ["oo-mhs-a-oscilador", "oo-mhs-a-forca-x", "oo-mhs-a-ida-volta", "oo-mhs-a-massas", "oo-mhs-a-amplitudes", "oo-mhs-a-vertical", "oo-mhs-a-energia", "oo-mhs-a-mcu"].forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
