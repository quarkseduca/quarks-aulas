/* Animações das Partes 4 e 5 de Movimento harmônico simples (Física, PISM II): velocidade e aceleração como sombras
   do MCU, os três gráficos do MHS lidos na vertical, a força restauradora do pêndulo e dois pêndulos de fios L e 4L.
   Todas começam por "oo-mhs-b-". Só rodam na tela aberta, depois do clique que mostra a figura, e ficam paradas
   quando o sistema pede menos movimento. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var D = "#0F8B8D", DF = "#0B6B6D", DC = "#DDF1F1", ROXO = "#6551D1", RT = "#3F2FA0", LIL = "#F1EEFD",
      AM = "#FFD10C", CAR = "#292B2C", CINZA = "#5E5A70", LIN = "#DCD6F3", QUENTE = "#E8590C";
  var PI = Math.PI;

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
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  /* Seta reaproveitável: devolve um grupo com linha e ponta; muda() redesenha sem criar elementos novos. */
  function setaViva(pai, cor, larg) {
    var g = el("g", {}, pai);
    var l = el("line", { stroke: cor, "stroke-width": larg, "stroke-linecap": "round" }, g);
    var p = el("path", { fill: cor }, g);
    return {
      g: g,
      muda: function (x1, y1, x2, y2) {
        var dx = x2 - x1, dy = y2 - y1, n = Math.sqrt(dx * dx + dy * dy);
        if (n < 6) { g.setAttribute("opacity", 0); return; }
        g.setAttribute("opacity", 1);
        var a = Math.atan2(dy, dx), c = Math.min(larg * 1.6 + 8, n * 0.6);
        l.setAttribute("x1", x1); l.setAttribute("y1", y1);
        l.setAttribute("x2", x2 - c * 0.8 * Math.cos(a)); l.setAttribute("y2", y2 - c * 0.8 * Math.sin(a));
        p.setAttribute("d", "M" + x2 + " " + y2 +
          " L" + (x2 - c * Math.cos(a) + c * 0.6 * Math.sin(a)) + " " + (y2 - c * Math.sin(a) - c * 0.6 * Math.cos(a)) +
          " L" + (x2 - c * Math.cos(a) - c * 0.6 * Math.sin(a)) + " " + (y2 - c * Math.sin(a) + c * 0.6 * Math.cos(a)) + " Z");
      }
    };
  }
  function seta(pai, x1, y1, x2, y2, cor, larg) { var s = setaViva(pai, cor, larg); s.muda(x1, y1, x2, y2); return s.g; }

  /* Laço contínuo: desenha(estado, tt) a cada quadro; com pouco movimento, desenha só o instante PARADO. */
  function laco(monta, desenha, PARADO) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, PARADO); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          desenha(e, (agora - t0) / 1000);
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, PARADO); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, PARADO); }
    };
  }

  /* ---------- oo-mhs-b-mcu: P gira no MCU auxiliar e Q é a sombra dele no eixo x. Acima do eixo, a velocidade de Q
     (v = −ωA sen φ); abaixo, a aceleração de Q (a = −ω²A cos φ). A velocidade é máxima ao passar por O, onde a
     aceleração é nula; nos extremos a velocidade some e a aceleração é máxima, sempre apontando para O. */
  window.QuarksAnimacoes["oo-mhs-b-mcu"] = (function () {
    var CX = 380, CY = 200, R = 150, EIXO = 430, VMAX = 150, AMAX = 150, PER = 7;
    function monta(box) {
      var svg = svgBase(box, 760, 560), e = {};
      el("circle", { cx: CX, cy: CY, r: R, fill: "none", stroke: D, "stroke-opacity": .55, "stroke-width": 4 }, svg);
      el("circle", { cx: CX, cy: CY, r: 5, fill: CINZA }, svg);
      seta(svg, 150, EIXO, 640, EIXO, CAR, 3);
      txt(svg, 650, EIXO + 9, "x", { fill: CAR, "font-size": 26 });
      [[-1, "−A"], [0, "O"], [1, "+A"]].forEach(function (m) {
        var x = CX + m[0] * R;
        el("line", { x1: x, y1: EIXO - 10, x2: x, y2: EIXO + 10, stroke: CAR, "stroke-width": 3 }, svg);
        txt(svg, x, EIXO + 40, m[1], { fill: CAR, "font-size": 24, "text-anchor": "middle" });
      });
      e.raio = el("line", { stroke: CINZA, "stroke-width": 2.5 }, svg);
      e.proj = el("line", { stroke: CINZA, "stroke-width": 2, "stroke-dasharray": "7 6" }, svg);
      e.vp = setaViva(svg, DC, 5);
      e.P = el("circle", { r: 13, fill: DF }, svg);
      e.rotP = txt(svg, 0, 0, "P", { fill: DF, "font-size": 24 });
      e.v = setaViva(svg, ROXO, 7);
      e.a = setaViva(svg, QUENTE, 7);
      e.rv = txt(svg, 0, 0, "v", { fill: ROXO, "font-size": 26, "text-anchor": "middle" });
      e.ra = txt(svg, 0, 0, "a", { fill: QUENTE, "font-size": 26, "text-anchor": "middle" });
      e.Q = el("circle", { cy: EIXO, r: 14, fill: AM, stroke: CAR, "stroke-width": 2.5 }, svg);
      e.aviso = txt(svg, CX, 552, "", { fill: RT, "font-size": 27, "text-anchor": "middle" });
      return e;
    }
    function desenha(e, tt) {
      var f = 2 * PI * tt / PER + PI / 4, c = Math.cos(f), s = Math.sin(f);
      var px = CX + R * c, py = CY - R * s, qx = CX + R * c;
      e.raio.setAttribute("x1", CX); e.raio.setAttribute("y1", CY); e.raio.setAttribute("x2", px); e.raio.setAttribute("y2", py);
      e.proj.setAttribute("x1", px); e.proj.setAttribute("y1", py); e.proj.setAttribute("x2", qx); e.proj.setAttribute("y2", EIXO);
      e.vp.muda(px, py, px - 70 * s, py - 70 * c);
      e.P.setAttribute("cx", px); e.P.setAttribute("cy", py);
      e.rotP.setAttribute("x", px + 34 * c); e.rotP.setAttribute("y", py - 34 * s + 9);
      var vx = -VMAX * s, ax = -AMAX * c;
      e.v.muda(qx, EIXO - 34, qx + vx, EIXO - 34);
      e.a.muda(qx, EIXO + 66, qx + ax, EIXO + 66);
      e.rv.setAttribute("x", qx + vx + (vx > 0 ? 20 : -20)); e.rv.setAttribute("y", EIXO - 25);
      e.rv.setAttribute("opacity", Math.abs(s) > .2 ? 1 : 0);
      e.ra.setAttribute("x", qx + ax + (ax > 0 ? 20 : -20)); e.ra.setAttribute("y", EIXO + 75);
      e.ra.setAttribute("opacity", Math.abs(c) > .2 ? 1 : 0);
      e.Q.setAttribute("cx", qx);
      e.aviso.textContent = Math.abs(c) < .12 ? "Em O: v máxima e a = 0" : Math.abs(s) < .12 ? "No extremo: v = 0 e a máxima" : "";
    }
    return laco(monta, desenha, 0);
  })();

  /* ---------- oo-mhs-b-graficos: x, v e a em função do tempo (fase inicial zero), um embaixo do outro, desenhados
     junto com o bloco que oscila na vertical à direita. O cursor mostra os três valores no mesmo instante. */
  window.QuarksAnimacoes["oo-mhs-b-graficos"] = (function () {
    var X0 = 100, W = 600, H = 58, TOPO = [112, 272, 432], PER = 4, TTOT = 2; // 2 períodos na largura
    var CORES = [D, ROXO, QUENTE], ROT = ["x", "v", "a"], ROTM = [["+A", "−A"], ["+ωA", "−ωA"], ["+ω²A", "−ω²A"]];
    function f(i, u) { // u em períodos
      var g = 2 * PI * u;
      return i === 0 ? Math.cos(g) : i === 1 ? -Math.sin(g) : -Math.cos(g);
    }
    function monta(box) {
      var svg = svgBase(box, 900, 540), e = { curvas: [], pontos: [] };
      for (var i = 0; i < 3; i++) {
        var y0 = TOPO[i];
        el("line", { x1: X0, y1: y0 - H - 10, x2: X0, y2: y0 + H + 10, stroke: CAR, "stroke-width": 2.5 }, svg);
        seta(svg, X0, y0, X0 + W + 30, y0, CAR, 2.5);
        txt(svg, X0 + W + 36, y0 + 8, "t", { fill: CAR, "font-size": 22 });
        txt(svg, X0 - 52, y0 + 10, ROT[i], { fill: CORES[i], "font-size": 32 });
        [1, -1].forEach(function (k, j) { // j = 0: linha de cima (+), j = 1: linha de baixo (−)
          el("line", { x1: X0, y1: y0 - k * H, x2: X0 + W, y2: y0 - k * H, stroke: LIN, "stroke-width": 1.5, "stroke-dasharray": "5 6" }, svg);
          txt(svg, X0 - 10, y0 - k * H + 7, ROTM[i][j], { fill: CINZA, "font-size": 20, "text-anchor": "end" });
        });
        var d = "";
        for (var n = 0; n <= 200; n++) { var u = n / 200 * TTOT; d += (n ? " L" : "M") + (X0 + u / TTOT * W).toFixed(1) + " " + (y0 - H * f(i, u)).toFixed(1); }
        el("path", { d: d, fill: "none", stroke: CORES[i], "stroke-opacity": .18, "stroke-width": 4 }, svg);
        e.curvas.push(el("path", { d: d, fill: "none", stroke: CORES[i], "stroke-width": 5, "stroke-linejoin": "round", pathLength: 1000, "stroke-dasharray": "1000 1000" }, svg));
        e.pontos.push(el("circle", { r: 9, fill: CORES[i], stroke: "#fff", "stroke-width": 2.5 }, svg));
      }
      [["T/4", .25], ["T/2", .5], ["3T/4", .75], ["T", 1]].forEach(function (m) {
        var x = X0 + m[1] / TTOT * W;
        el("line", { x1: x, y1: TOPO[0] - H - 6, x2: x, y2: TOPO[2] + H + 6, stroke: LIN, "stroke-width": 1.5 }, svg);
        txt(svg, x, TOPO[2] + H + 34, m[0], { fill: CINZA, "font-size": 19, "text-anchor": "middle" });
      });
      e.cursor = el("line", { y1: TOPO[0] - H - 14, y2: TOPO[2] + H + 10, stroke: AM, "stroke-width": 4 }, svg);
      // bloco preso à mola, na vertical (x para cima), na altura do gráfico de x
      var BX = 820;
      el("rect", { x: BX - 46, y: 6, width: 92, height: 10, rx: 4, fill: CAR }, svg);
      e.mola = el("path", { fill: "none", stroke: CINZA, "stroke-width": 3, "stroke-linejoin": "round" }, svg);
      el("line", { x1: BX - 50, y1: TOPO[0], x2: BX + 50, y2: TOPO[0], stroke: LIN, "stroke-width": 2, "stroke-dasharray": "5 5" }, svg);
      txt(svg, BX + 54, TOPO[0] + 7, "O", { fill: CINZA, "font-size": 18 });
      e.bloco = el("rect", { x: BX - 26, width: 52, height: 30, rx: 8, fill: D }, svg);
      e.BX = BX;
      e.aviso = txt(svg, X0 + W / 2, 556, "", { fill: RT, "font-size": 24, "text-anchor": "middle" });
      return e;
    }
    function desenha(e, tt) {
      var u = (tt / PER) % (TTOT + 0.35); if (u > TTOT) u = TTOT; // percorre 2 períodos e para um instante
      var x = X0 + u / TTOT * W;
      for (var i = 0; i < 3; i++) {
        e.curvas[i].setAttribute("stroke-dashoffset", 1000 - 1000 * u / TTOT);
        e.pontos[i].setAttribute("cx", x); e.pontos[i].setAttribute("cy", TOPO[i] - H * f(i, u));
      }
      e.cursor.setAttribute("x1", x); e.cursor.setAttribute("x2", x);
      var yb = TOPO[0] - H * f(0, u), topo = 16, fim = yb - 15, d = "M" + e.BX + " " + topo;
      for (var k = 1; k <= 10; k++) d += " L" + (e.BX + (k % 2 ? 14 : -14)) + " " + (topo + (fim - topo) * k / 11);
      d += " L" + e.BX + " " + fim;
      e.mola.setAttribute("d", d);
      e.bloco.setAttribute("y", yb - 15);
      var r = u % 1, perto = function (a) { return Math.abs(r - a) < .03 || Math.abs(r - a - 1) < .03; };
      e.aviso.textContent = perto(0) ? "Em +A: v = 0 e a = −ω²A" : perto(.25) ? "Em O: a = 0 e v = −ωA" :
        perto(.5) ? "Em −A: v = 0 e a = +ω²A" : perto(.75) ? "Em O: a = 0 e v = +ωA" : "";
    }
    return laco(monta, desenha, 0.25 * PER);
  })();

  /* ---------- oo-mhs-b-pendulo: o pêndulo vai e volta; a tração puxa ao longo do fio e o peso se divide em P cos θ
     (na direção do fio) e P sen θ (ao longo do arco, sempre para o ponto mais baixo). P sen θ é a força restauradora: some na vertical e é maior
     nos extremos. O ângulo está aumentado na figura para dar para ver as setas. */
  window.QuarksAnimacoes["oo-mhs-b-pendulo"] = (function () {
    var OX = 330, OY = 30, L = 340, TH0 = 20 * PI / 180, PER = 4, PP = 150;
    function monta(box) {
      var svg = svgBase(box, 700, 600), e = {};
      el("rect", { x: OX - 110, y: OY - 18, width: 220, height: 18, rx: 4, fill: CAR }, svg);
      el("line", { x1: OX, y1: OY, x2: OX, y2: OY + L + 40, stroke: CINZA, "stroke-width": 2, "stroke-dasharray": "7 6" }, svg);
      var a0 = TH0 * 1.25, d = "M" + (OX - L * Math.sin(a0)) + " " + (OY + L * Math.cos(a0)) +
        " A" + L + " " + L + " 0 0 0 " + (OX + L * Math.sin(a0)) + " " + (OY + L * Math.cos(a0));
      el("path", { d: d, fill: "none", stroke: LIN, "stroke-width": 3, "stroke-dasharray": "6 7" }, svg);
      e.fio = el("line", { x1: OX, y1: OY, stroke: CAR, "stroke-width": 3 }, svg);
      e.arcoTh = el("path", { fill: "none", stroke: RT, "stroke-width": 3 }, svg);
      e.th = txt(svg, 0, 0, "θ", { fill: RT, "font-size": 26, "text-anchor": "middle" });
      e.tr = setaViva(svg, DF, 5);
      e.rtr = txt(svg, 0, 0, "tração", { fill: DF, "font-size": 22, "text-anchor": "end" });
      e.pcos = setaViva(svg, CINZA, 5);
      e.p = setaViva(svg, CAR, 6);
      e.psen = setaViva(svg, QUENTE, 7);
      e.guia = el("path", { fill: "none", stroke: CINZA, "stroke-width": 1.5, "stroke-dasharray": "4 5" }, svg);
      e.bola = el("circle", { r: 24, fill: D }, svg);
      e.rp = txt(svg, 0, 0, "P", { fill: CAR, "font-size": 24 });
      e.rpc = txt(svg, 0, 0, "P cos θ", { fill: CINZA, "font-size": 22 });
      e.rps = txt(svg, 0, 0, "P sen θ", { fill: QUENTE, "font-size": 24, "text-anchor": "middle" });
      return e;
    }
    function desenha(e, tt) {
      var th = TH0 * Math.cos(2 * PI * tt / PER), s = Math.sin(th), c = Math.cos(th);
      var bx = OX + L * s, by = OY + L * c;
      e.fio.setAttribute("x2", bx); e.fio.setAttribute("y2", by);
      var ra = 90, dir = th >= 0 ? 0 : 1;
      e.arcoTh.setAttribute("d", "M" + OX + " " + (OY + ra) + " A" + ra + " " + ra + " 0 0 " + dir + " " + (OX + ra * s) + " " + (OY + ra * c));
      e.arcoTh.setAttribute("opacity", Math.abs(th) > .06 ? 1 : 0);
      e.th.setAttribute("x", OX + 118 * Math.sin(th / 2)); e.th.setAttribute("y", OY + 118 * Math.cos(th / 2) + 9);
      e.th.setAttribute("opacity", Math.abs(th) > .1 ? 1 : 0);
      // peso para baixo; componentes: ao longo do fio (para fora) e tangente ao arco (para o ponto mais baixo)
      e.p.muda(bx, by, bx, by + PP);
      e.tr.muda(bx, by, bx - 125 * s, by - 125 * c);
      e.rtr.setAttribute("x", bx - 80 * s - 16); e.rtr.setAttribute("y", by - 80 * c);
      var pc = PP * c, ps = PP * s;
      e.pcos.muda(bx, by, bx + pc * s, by + pc * c);
      e.psen.muda(bx, by, bx - ps * c, by + ps * s);
      e.guia.setAttribute("d", "M" + (bx + pc * s) + " " + (by + pc * c) + " L" + bx + " " + (by + PP) + " L" + (bx - ps * c) + " " + (by + ps * s));
      e.bola.setAttribute("cx", bx); e.bola.setAttribute("cy", by);
      e.rp.setAttribute("x", bx - 8); e.rp.setAttribute("y", by + PP + 30);
      e.rpc.setAttribute("x", bx + pc * s + (s >= 0 ? 14 : -14)); e.rpc.setAttribute("y", by + pc * c + 6);
      e.rpc.setAttribute("text-anchor", s >= 0 ? "start" : "end");
      e.rps.setAttribute("x", bx - ps * c - (s >= 0 ? 12 : -12)); e.rps.setAttribute("y", by + ps * s + 34);
      e.rps.setAttribute("text-anchor", s >= 0 ? "end" : "start");
      e.rps.setAttribute("opacity", Math.abs(s) > .1 ? 1 : 0);
    }
    return laco(monta, desenha, 0);
  })();

  /* ---------- oo-mhs-b-dois: dois pêndulos, fios L e 4L, com a mesma pequena abertura. O de fio 4 vezes maior tem
     período 2 vezes maior: enquanto o curto faz 2 oscilações completas, o comprido faz 1. Os contadores mostram. */
  window.QuarksAnimacoes["oo-mhs-b-dois"] = (function () {
    var OY = 40, LS = [110, 440], XS = [190, 520], PERS = [2.2, 4.4], TH0 = 12 * PI / 180;
    function monta(box) {
      var svg = svgBase(box, 760, 560), e = { fios: [], bolas: [], cont: [] };
      el("rect", { x: 70, y: OY - 16, width: 620, height: 16, rx: 4, fill: CAR }, svg);
      for (var i = 0; i < 2; i++) {
        el("line", { x1: XS[i], y1: OY, x2: XS[i], y2: OY + LS[i] + 30, stroke: LIN, "stroke-width": 2, "stroke-dasharray": "6 6" }, svg);
        e.fios.push(el("line", { x1: XS[i], y1: OY, stroke: CAR, "stroke-width": 3 }, svg));
        e.bolas.push(el("circle", { r: 20, fill: i ? ROXO : D }, svg));
      }
      txt(svg, XS[0] + 26, OY + 64, "L", { fill: D, "font-size": 28, "font-style": "italic" });
      txt(svg, XS[1] + 26, OY + 230, "4L", { fill: ROXO, "font-size": 28, "font-style": "italic" });
      e.cont.push(txt(svg, XS[0], 260, "", { fill: D, "font-size": 26, "text-anchor": "middle" }));
      e.cont.push(txt(svg, XS[1] - 200, 380, "", { fill: ROXO, "font-size": 26, "text-anchor": "middle" }));
      txt(svg, XS[0], 300, "período T", { fill: CINZA, "font-size": 22, "text-anchor": "middle" });
      txt(svg, XS[1] - 200, 420, "período 2T", { fill: CINZA, "font-size": 22, "text-anchor": "middle" });
      return e;
    }
    function desenha(e, tt) {
      tt = tt % (4 * PERS[1]); // recomeça a contagem a cada 4 oscilações do comprido (sem pulo: os dois estão no início)
      for (var i = 0; i < 2; i++) {
        var th = TH0 * Math.cos(2 * PI * tt / PERS[i]);
        var bx = XS[i] + LS[i] * Math.sin(th), by = OY + LS[i] * Math.cos(th);
        e.fios[i].setAttribute("x2", bx); e.fios[i].setAttribute("y2", by);
        e.bolas[i].setAttribute("cx", bx); e.bolas[i].setAttribute("cy", by);
        var n = Math.floor(tt / PERS[i] + 1e-6);
        e.cont[i].textContent = n + (n === 1 ? " oscilação" : " oscilações");
      }
    }
    return laco(monta, desenha, 0);
  })();

  document.addEventListener("DOMContentLoaded", function () {
    Object.keys(window.QuarksAnimacoes).forEach(function (nome) {
      if (nome.indexOf("oo-mhs-b-") !== 0) return;
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
