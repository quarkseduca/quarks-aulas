/* Animações das partes de Cor (Física, PISM II, Óptica 7.5): espectro, cor dos corpos, soma das luzes, filtros,
   dispersão no prisma, caminho da luz na gota e posição do arco-íris.
   Todas as animações deste arquivo começam por "oo-cor-". Só rodam na tela aberta, depois do clique que mostra a figura,
   e mostram a figura parada quando o sistema pede menos movimento (prefers-reduced-motion). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var RT = "#3F2FA0", CAR = "#292B2C", CINZA = "#5E5A70", LIN = "#DCD6F3", DF = "#0B6B6D";
  var COR = { R: "#E53935", G: "#2EAA4A", B: "#2F5BEA" };
  var PURA = { R: "#FF0000", G: "#00FF00", B: "#0000FF" };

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
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  /* Laço padrão: desenha(estado, u, t), com u limitado a DUR e t o tempo total de tela.
     PAUSA > 0 recomeça depois de parar; com idaVolta, u vai de 0 a DUR, espera PAUSA e volta.
     PAUSA = Infinity: u para em DUR, mas o laço continua (para o fluxo de luz seguir andando). */
  function anima(monta, desenha, DUR, PAUSA, idaVolta) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, DUR, 0, true); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e || !box.isConnected) return;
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

  /* Cor aproximada de cada comprimento de onda visível (em nm), para pintar as ondas. */
  function corLambda(nm) {
    var r = 0, g = 0, b = 0;
    if (nm < 440) { r = -(nm - 440) / 60; b = 1; }
    else if (nm < 490) { g = (nm - 440) / 50; b = 1; }
    else if (nm < 510) { g = 1; b = -(nm - 510) / 20; }
    else if (nm < 580) { r = (nm - 510) / 70; g = 1; }
    else if (nm < 645) { r = 1; g = -(nm - 645) / 65; }
    else { r = 1; }
    var k = nm < 420 ? 0.45 + 0.55 * (nm - 400) / 20 : (nm > 680 ? 0.45 + 0.55 * (700 - nm) / 20 : 1);
    k = Math.max(0.45, Math.min(1, k));
    function c(v) { return Math.round(255 * Math.pow(v * k, 0.8)); }
    return "rgb(" + c(r) + "," + c(g) + "," + c(b) + ")";
  }
  /* Frequência em unidades de 10^14 Hz, com c = 3·10^8 m/s. */
  function freq14(nm) { return 3e8 / (nm * 1e-9) / 1e14; }
  /* Caminho de uma senoide de x0 a x1, eixo em y, comprimento de onda L (px), amplitude A, fase em px. */
  function senoide(x0, x1, y, L, A, fase) {
    var d = "";
    for (var x = x0; x <= x1; x += 3) {
      d += (x === x0 ? "M" : "L") + x.toFixed(1) + " " + (y - A * Math.sin(2 * Math.PI * (x - fase) / L)).toFixed(1);
    }
    return d;
  }
  function gradEspectro(defs, id, horizontal) {
    var g = el("linearGradient", horizontal === false ? { id: id, x1: 0, y1: 0, x2: 0, y2: 1 } : { id: id, x1: 0, y1: 0, x2: 1, y2: 0 }, defs);
    for (var nm = 400; nm <= 700; nm += 20) el("stop", { offset: ((nm - 400) / 300 * 100).toFixed(1) + "%", "stop-color": corLambda(nm) }, g);
    return g;
  }

  /* ---------- oo-cor-espectro: uma onda de luz cujo comprimento de onda vai de 700 nm (vermelho) a 400 nm (violeta) e volta.
     A cor da onda acompanha o λ, o marcador anda na faixa do espectro e o painel mostra λ e f = c/λ: λ menor, f maior. */
  window.QuarksAnimacoes["oo-cor-espectro"] = (function () {
    var X0 = 40, X1 = 760, ESC = 0.32; /* 1 nm de λ vira 0,32 px de onda desenhada: 700 nm = 224 px, 400 nm = 128 px */
    function monta(box) {
      var svg = svgBase(box, 800, 480), e = {};
      var defs = el("defs", {}, svg);
      gradEspectro(defs, "oo-cor-esp-g");
      el("rect", { x: X0, y: 20, width: X1 - X0, height: 200, rx: 18, fill: "#1E1F2B" }, svg);
      e.onda = el("path", { d: "", fill: "none", "stroke-width": 7, "stroke-linecap": "round" }, svg);
      e.cota = el("g", {}, svg);
      e.cotaL = el("path", { d: "", fill: "none", stroke: "#fff", "stroke-width": 3 }, e.cota);
      e.cotaT = txt(e.cota, 0, 58, "λ", { fill: "#fff", "font-size": 30, "text-anchor": "middle" });
      el("rect", { x: X0, y: 290, width: X1 - X0, height: 54, rx: 10, fill: "url(#oo-cor-esp-g)" }, svg);
      txt(svg, X0, 376, "400 nm", { fill: CAR, "font-size": 24 });
      txt(svg, X1, 376, "700 nm", { fill: CAR, "font-size": 24, "text-anchor": "end" });
      txt(svg, X0 + 100, 376, "← ultravioleta", { fill: CINZA, "font-size": 22 });
      txt(svg, X1 - 100, 376, "infravermelho →", { fill: CINZA, "font-size": 22, "text-anchor": "end" });
      e.marca = el("path", { d: "", fill: CAR }, svg);
      e.lam = txt(svg, 200, 440, "", { fill: CAR, "font-size": 34, "text-anchor": "middle", style: "font-variant-numeric:tabular-nums" });
      e.f = txt(svg, 560, 440, "", { fill: RT, "font-size": 34, "text-anchor": "middle", style: "font-variant-numeric:tabular-nums" });
      return e;
    }
    function desenha(e, u, t, parado) {
      var nm = parado ? 530 : 700 - 300 * suave(u / 7);
      var L = nm * ESC, fase = (t || 0) * 120, cor = corLambda(nm);
      e.onda.setAttribute("d", senoide(X0 + 20, X1 - 20, 120, L, 60, fase));
      e.onda.setAttribute("stroke", cor);
      /* cota de um comprimento de onda entre duas cristas */
      var x = fase + L / 4;
      while (x > X0 + 20 + L) x -= L;
      while (x < X0 + 20) x += L;
      e.cotaL.setAttribute("d", "M" + x + " 66 L" + (x + L) + " 66 M" + x + " 56 L" + x + " 76 M" + (x + L) + " 56 L" + (x + L) + " 76");
      e.cotaT.setAttribute("x", x + L / 2);
      var xm = X0 + (nm - 400) / 300 * (X1 - X0);
      e.marca.setAttribute("d", "M" + (xm - 14) + " 272 L" + (xm + 14) + " 272 L" + xm + " 292 Z");
      e.lam.textContent = "λ = " + Math.round(nm) + " nm";
      e.f.textContent = "f = " + fmt(freq14(nm), 1) + " · 10¹⁴ Hz";
    }
    return anima(monta, desenha, 7, 1.5, true);
  })();

  /* ---------- oo-cor-agua: a luz laranja (600 nm no ar) entra na água. A onda fica mais curta (450 nm), mas a frequência
     e a cor continuam as mesmas: as cristas que chegam à fronteira por segundo são as que saem dela. */
  window.QuarksAnimacoes["oo-cor-agua"] = (function () {
    var X0 = 30, XF = 400, X1 = 770, L1 = 180, L2 = 135, COR_L = corLambda(600);
    function monta(box) {
      var svg = svgBase(box, 800, 440), e = {};
      el("rect", { x: X0, y: 20, width: XF - X0, height: 240, fill: "#F6F4FE" }, svg);
      el("rect", { x: XF, y: 20, width: X1 - XF, height: 240, fill: "#CFEFF0" }, svg);
      el("line", { x1: XF, y1: 20, x2: XF, y2: 260, stroke: DF, "stroke-width": 3, "stroke-dasharray": "8 6" }, svg);
      txt(svg, (X0 + XF) / 2, 54, "ar", { fill: RT, "font-size": 30, "text-anchor": "middle" });
      txt(svg, (XF + X1) / 2, 54, "água", { fill: DF, "font-size": 30, "text-anchor": "middle" });
      e.onda = el("path", { d: "", fill: "none", stroke: COR_L, "stroke-width": 7, "stroke-linecap": "round" }, svg);
      txt(svg, (X0 + XF) / 2, 310, "λ = 600 nm", { fill: CAR, "font-size": 30, "text-anchor": "middle" });
      txt(svg, (XF + X1) / 2, 310, "λ = 450 nm", { fill: CAR, "font-size": 30, "text-anchor": "middle" });
      txt(svg, (X0 + XF) / 2, 350, "v = 3,00 · 10⁸ m/s", { fill: CINZA, "font-size": 24, "text-anchor": "middle" });
      txt(svg, (XF + X1) / 2, 350, "v = 2,25 · 10⁸ m/s", { fill: CINZA, "font-size": 24, "text-anchor": "middle" });
      e.f = txt(svg, 400, 414, "f = 5 · 10¹⁴ Hz nos dois meios: a cor não muda", { fill: RT, "font-size": 28, "text-anchor": "middle" });
      return e;
    }
    function desenha(e, u, t) {
      /* a fase anda com o tempo; do lado da água a onda continua da mesma fase na fronteira */
      var fase = (t || 0) * 0.9, d = "";
      for (var x = X0; x <= X1; x += 3) {
        var ph = x <= XF ? (x - X0) / L1 : (XF - X0) / L1 + (x - XF) / L2;
        d += (x === X0 ? "M" : "L") + x + " " + (150 - 56 * Math.sin(2 * Math.PI * (ph - fase))).toFixed(1);
      }
      e.onda.setAttribute("d", d);
      e.f.setAttribute("opacity", suave(u / 1.2));
    }
    return anima(monta, desenha, 1.2, Infinity, false);
  })();

  /* ---------- oo-cor-corpos: um corpo branco, um azul e um preto sob uma lâmpada que troca de cor (branca, azul, vermelha).
     A luz que chega desce em feixes; cada corpo devolve só o que chega E o que ele reflete. O branco fica da cor da luz,
     o azul fica preto sob luz vermelha e o preto absorve tudo. Modelo das cores puras, com as primárias R, G e B. */
  window.QuarksAnimacoes["oo-cor-corpos"] = (function () {
    var LUZES = [
      { nome: "luz branca", s: "RGB" },
      { nome: "luz azul", s: "B" },
      { nome: "luz vermelha", s: "R" }
    ];
    var CORPOS = [
      { nome: "branco", s: "RGB", x: 150 },
      { nome: "azul", s: "B", x: 400 },
      { nome: "preto", s: "", x: 650 }
    ];
    var NOME = { "": "preto", "R": "vermelho", "B": "azul", "RGB": "branco" };
    var PINTA = { "": "#1B1B22", "R": "#E53935", "B": "#2F5BEA", "RGB": "#FFFFFF" };
    var FASE = 3.6;
    function inter(a, b) { return "RGB".split("").filter(function (c) { return a.indexOf(c) >= 0 && b.indexOf(c) >= 0; }).join(""); }
    function monta(box) {
      var svg = svgBase(box, 800, 500), e = { corpos: [] };
      e.lamp = el("circle", { cx: 400, cy: 40, r: 26, fill: "#fff", stroke: CAR, "stroke-width": 4 }, svg);
      el("rect", { x: 380, y: 0, width: 40, height: 16, rx: 4, fill: CINZA }, svg);
      e.nomeLuz = txt(svg, 450, 50, "", { fill: CAR, "font-size": 28 });
      el("rect", { x: 20, y: 380, width: 760, height: 10, rx: 5, fill: LIN }, svg);
      CORPOS.forEach(function (c) {
        var g = { c: c, entra: [], sai: [] };
        ["R", "G", "B"].forEach(function (k, i) {
          var dx = (i - 1) * 7;
          g.entra.push(el("line", { x1: 400 + dx, y1: 70, x2: c.x + dx, y2: 268, stroke: COR[k], "stroke-width": 4, "stroke-dasharray": "14 10", opacity: 0 }, svg));
          g.sai.push(el("line", { x1: c.x + dx - 40, y1: 268, x2: c.x + dx - 96, y2: 190, stroke: COR[k], "stroke-width": 4, "stroke-dasharray": "14 10", opacity: 0 }, svg));
        });
        g.corpo = el("rect", { x: c.x - 60, y: 270, width: 120, height: 110, rx: 14, fill: "#fff", stroke: CAR, "stroke-width": 4 }, svg);
        txt(svg, c.x, 424, "corpo " + c.nome, { fill: CINZA, "font-size": 24, "text-anchor": "middle" });
        g.parece = txt(svg, c.x, 466, "", { fill: CAR, "font-size": 28, "text-anchor": "middle" });
        e.corpos.push(g);
      });
      return e;
    }
    function desenha(e, u, t, parado) {
      var tt = parado ? 0 : (t || 0), i = Math.floor(tt / FASE) % LUZES.length, luz = LUZES[i];
      var dentro = tt - Math.floor(tt / FASE) * FASE, fluxo = -(tt * 40) % 24;
      var aparece = parado ? 1 : suave(dentro / 0.6);
      e.lamp.setAttribute("fill", luz.s === "RGB" ? "#fff" : PINTA[luz.s]);
      e.nomeLuz.textContent = luz.nome;
      e.corpos.forEach(function (g) {
        var volta = inter(luz.s, g.c.s);
        ["R", "G", "B"].forEach(function (k, j) {
          var chega = luz.s.indexOf(k) >= 0, sai = volta.indexOf(k) >= 0;
          g.entra[j].setAttribute("opacity", chega ? 0.9 * aparece : 0);
          g.sai[j].setAttribute("opacity", sai ? 0.9 * aparece : 0);
          g.entra[j].setAttribute("stroke-dashoffset", fluxo);
          g.sai[j].setAttribute("stroke-dashoffset", fluxo);
        });
        g.corpo.setAttribute("fill", PINTA[volta]);
        g.parece.textContent = "parece " + NOME[volta];
      });
    }
    return anima(monta, desenha, 1, Infinity, false);
  })();

  /* ---------- oo-cor-rgb: três luzes (vermelha, verde e azul) se aproximam numa parede escura e se somam:
     onde duas se cruzam aparecem o amarelo, o magenta e o ciano; no meio, as três dão branco. Vai e volta devagar. */
  window.QuarksAnimacoes["oo-cor-rgb"] = (function () {
    var CX = 400, CY = 250, RAIO = 112, LONGE = 128, PERTO = 64;
    var ANG = { R: -90, G: 150, B: 30 };
    function monta(box) {
      var svg = svgBase(box, 800, 480), e = { luz: {} };
      el("rect", { x: 20, y: 0, width: 760, height: 480, rx: 22, fill: "#17171F" }, svg);
      var g = el("g", { style: "isolation:isolate" }, svg);
      ["R", "G", "B"].forEach(function (k) {
        e.luz[k] = el("circle", { cx: CX, cy: CY, r: RAIO, fill: PURA[k], style: "mix-blend-mode:screen" }, g);
      });
      e.rot = el("g", { opacity: 0 }, svg);
      var at = { "font-size": 20, "text-anchor": "middle", fill: "#17171F" };
      txt(e.rot, CX, CY + 10, "branco", at);
      e.rotY = txt(e.rot, 0, 0, "amarelo", at);
      e.rotM = txt(e.rot, 0, 0, "magenta", Object.assign({}, at, { fill: "#fff" }));
      e.rotC = txt(e.rot, 0, 0, "ciano", at);
      return e;
    }
    function pos(k, d) {
      var a = ANG[k] * Math.PI / 180;
      return [CX + d * Math.cos(a), CY + d * Math.sin(a)];
    }
    function desenha(e, u) {
      var d = LONGE - (LONGE - PERTO) * suave(u / 4);
      ["R", "G", "B"].forEach(function (k) {
        var p = pos(k, d);
        e.luz[k].setAttribute("cx", p[0].toFixed(1));
        e.luz[k].setAttribute("cy", p[1].toFixed(1));
      });
      /* rótulos no meio de cada par, um pouco para fora do centro */
      function meio(a, b, el2) {
        var p = pos(a, PERTO), q = pos(b, PERTO), mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
        el2.setAttribute("x", (CX + (mx - CX) * 2.75).toFixed(1));
        el2.setAttribute("y", (CY + (my - CY) * 2.75 + 7).toFixed(1));
      }
      meio("R", "G", e.rotY); meio("R", "B", e.rotM); meio("G", "B", e.rotC);
      e.rot.setAttribute("opacity", suave((u - 3.4) / 0.6));
    }
    return anima(monta, desenha, 4, 3, true);
  })();

  /* ---------- oo-cor-filtros: a luz branca de uma lanterna (vermelho, verde e azul juntos) atravessa um filtro vermelho:
     só o vermelho passa, mais fraco. O segundo filtro troca de cor: vermelho (o vermelho passa) e verde (nada passa). */
  window.QuarksAnimacoes["oo-cor-filtros"] = (function () {
    var Y = 200, FASE = 4;
    function monta(box) {
      var svg = svgBase(box, 800, 400), e = {};
      el("path", { d: "M20 170 L80 170 L110 150 L110 250 L80 230 L20 230 Z", fill: CINZA }, svg);
      e.feixe1 = []; e.feixe2 = [];
      ["R", "G", "B"].forEach(function (k, i) {
        e.feixe1.push(el("line", { x1: 112, y1: Y + (i - 1) * 12, x2: 290, y2: Y + (i - 1) * 12, stroke: COR[k], "stroke-width": 6, "stroke-dasharray": "18 10" }, svg));
      });
      el("rect", { x: 290, y: 110, width: 34, height: 180, rx: 6, fill: "#E53935", "fill-opacity": 0.75, stroke: "#9E1F1C", "stroke-width": 3 }, svg);
      txt(svg, 307, 92, "filtro vermelho", { fill: "#9E1F1C", "font-size": 22, "text-anchor": "middle" });
      e.vermelho = el("line", { x1: 326, y1: Y, x2: 520, y2: Y, stroke: COR.R, "stroke-width": 6, "stroke-opacity": 0.75, "stroke-dasharray": "18 10" }, svg);
      e.f2 = el("rect", { x: 520, y: 110, width: 34, height: 180, rx: 6, "fill-opacity": 0.75, "stroke-width": 3 }, svg);
      e.f2t = txt(svg, 537, 92, "", { "font-size": 22, "text-anchor": "middle" });
      e.depois = el("line", { x1: 556, y1: Y, x2: 760, y2: Y, stroke: COR.R, "stroke-width": 6, "stroke-opacity": 0.6, "stroke-dasharray": "18 10" }, svg);
      e.nada = txt(svg, 660, Y + 10, "nada passa", { fill: CAR, "font-size": 28, "text-anchor": "middle" });
      txt(svg, 200, 330, "branca", { fill: CINZA, "font-size": 24, "text-anchor": "middle" });
      txt(svg, 422, 330, "só vermelho", { fill: "#9E1F1C", "font-size": 24, "text-anchor": "middle" });
      return e;
    }
    function desenha(e, u, t, parado) {
      var tt = parado ? 0 : (t || 0), verde = Math.floor(tt / FASE) % 2 === 1, fluxo = -(tt * 50) % 28;
      e.feixe1.forEach(function (l) { l.setAttribute("stroke-dashoffset", fluxo); });
      e.vermelho.setAttribute("stroke-dashoffset", fluxo);
      e.depois.setAttribute("stroke-dashoffset", fluxo);
      e.f2.setAttribute("fill", verde ? "#2EAA4A" : "#E53935");
      e.f2.setAttribute("stroke", verde ? "#1B6E30" : "#9E1F1C");
      e.f2t.setAttribute("fill", verde ? "#1B6E30" : "#9E1F1C");
      e.f2t.textContent = verde ? "filtro verde" : "filtro vermelho";
      e.depois.setAttribute("opacity", verde ? 0 : 1);
      e.nada.setAttribute("opacity", verde ? 1 : 0);
    }
    return anima(monta, desenha, 1, Infinity, false);
  })();

  /* ---------- oo-cor-prisma: um feixe de luz branca entra num prisma de vidro e sai aberto em leque, do vermelho (menos desviado)
     ao violeta (mais desviado). Primeiro o feixe se desenha até a tela; depois a luz segue correndo. Separação exagerada. */
  window.QuarksAnimacoes["oo-cor-prisma"] = (function () {
    var CORES = [["vermelho", 700], ["alaranjado", 610], ["amarelo", 580], ["verde", 530], ["azul", 470], ["anil", 440], ["violeta", 405]];
    /* prisma com vértice em cima: A(330,60), B(200,330), C(460,330) */
    var P1 = [262, 200], TELA = 760;
    function monta(box) {
      var svg = svgBase(box, 800, 420), e = { raios: [] };
      el("path", { d: "M330 60 L200 330 L460 330 Z", fill: "#E3F2F7", stroke: "#7FB7C9", "stroke-width": 4, "stroke-linejoin": "round" }, svg);
      txt(svg, 330, 380, "prisma de vidro", { fill: CINZA, "font-size": 22, "text-anchor": "middle" });
      el("rect", { x: TELA, y: 120, width: 14, height: 280, fill: LIN }, svg);
      e.branco = el("line", { x1: 20, y1: 254, x2: P1[0], y2: P1[1], stroke: "#fff", "stroke-width": 9, "stroke-linecap": "round" }, svg);
      e.brancoBorda = el("line", { x1: 20, y1: 254, x2: P1[0], y2: P1[1], stroke: "#9C93C4", "stroke-width": 13, "stroke-linecap": "round" }, svg);
      svg.insertBefore(e.brancoBorda, e.branco);
      txt(svg, 30, 296, "luz branca", { fill: CINZA, "font-size": 22 });
      CORES.forEach(function (c, i) {
        /* dentro do prisma: do ponto de entrada a um ponto na face da direita; fora: até a tela */
        var yi = 214 + i * 5, xi = 330 + (yi - 60) * (130 / 270);
        var yt = 220 + i * 24;
        var dentro = el("line", { x1: P1[0], y1: P1[1], x2: xi, y2: yi, stroke: corLambda(c[1]), "stroke-width": 4 }, svg);
        var fora = el("line", { x1: xi, y1: yi, x2: TELA, y2: yt, stroke: corLambda(c[1]), "stroke-width": 5, "stroke-dasharray": "16 9" }, svg);
        var r = txt(svg, TELA - 10, i === 6 ? yt + 26 : yt - 12, c[0], { fill: CAR, "font-size": 18, "text-anchor": "end", opacity: 0 });
        e.raios.push({ dentro: dentro, fora: fora, rot: r, xi: xi, yi: yi, yt: yt });
      });
      e.raios[0].rot.textContent = "vermelho: desvia menos";
      e.raios[6].rot.textContent = "violeta: desvia mais";
      e.raios.forEach(function (r, i) { if (i > 0 && i < 6) r.rot.textContent = ""; });
      return e;
    }
    function desenha(e, u, t) {
      var a = suave(u / 1), b = suave((u - 1) / 0.7), c = suave((u - 1.7) / 1.3);
      var xb = 20 + (P1[0] - 20) * a, yb = 254 + (P1[1] - 254) * a;
      e.branco.setAttribute("x2", xb); e.branco.setAttribute("y2", yb);
      e.brancoBorda.setAttribute("x2", xb); e.brancoBorda.setAttribute("y2", yb);
      var fluxo = u >= 3 ? -((t || 0) * 45) % 25 : 0;
      e.raios.forEach(function (r) {
        r.dentro.setAttribute("x2", P1[0] + (r.xi - P1[0]) * b);
        r.dentro.setAttribute("y2", P1[1] + (r.yi - P1[1]) * b);
        r.dentro.setAttribute("opacity", b > 0 ? 1 : 0);
        r.fora.setAttribute("x2", r.xi + (TELA - r.xi) * c);
        r.fora.setAttribute("y2", r.yi + (r.yt - r.yi) * c);
        r.fora.setAttribute("opacity", c > 0 ? 1 : 0);
        r.fora.setAttribute("stroke-dashoffset", fluxo);
        r.rot.setAttribute("opacity", suave((u - 2.6) / 0.4));
      });
    }
    return anima(monta, desenha, 3, Infinity, false);
  })();

  /* ---------- oo-cor-gota: o caminho da luz numa gota de chuva, traçado aos poucos: refração na entrada (as cores começam a se
     separar), reflexão no fundo e nova refração na saída. Os raios são calculados com a lei de Snell e a lei da reflexão;
     o índice do violeta foi exagerado (1,38 em vez de 1,34) para a separação aparecer. O vermelho sai a cerca de 42°. */
  window.QuarksAnimacoes["oo-cor-gota"] = (function () {
    var C = [430, 230], R = 170, B = 0.86;
    var LUZES = [{ n: 1.331, cor: corLambda(690), nome: "vermelho" }, { n: 1.38, cor: corLambda(410), nome: "violeta" }];
    function refr(d, nrm, n1, n2) {
      var c = -(d[0] * nrm[0] + d[1] * nrm[1]), r = n1 / n2, k = 1 - r * r * (1 - c * c), s = r * c - Math.sqrt(k);
      return [r * d[0] + s * nrm[0], r * d[1] + s * nrm[1]];
    }
    function sai(p, d) {
      var ox = p[0] - C[0], oy = p[1] - C[1], b = ox * d[0] + oy * d[1], c = ox * ox + oy * oy - R * R, t = -b + Math.sqrt(b * b - c);
      return [p[0] + t * d[0], p[1] + t * d[1]];
    }
    function caminho(n) {
      var A = [C[0] - R * Math.sqrt(1 - B * B), C[1] - R * B];
      var nA = [(A[0] - C[0]) / R, (A[1] - C[1]) / R];
      var d1 = refr([1, 0], nA, 1, n), P2 = sai(A, d1);
      var nB = [(P2[0] - C[0]) / R, (P2[1] - C[1]) / R], dot = d1[0] * nB[0] + d1[1] * nB[1];
      var d2 = [d1[0] - 2 * dot * nB[0], d1[1] - 2 * dot * nB[1]], P3 = sai(P2, d2);
      var nD = [-(P3[0] - C[0]) / R, -(P3[1] - C[1]) / R], d3 = refr(d2, nD, n, 1);
      var P4 = [P3[0] + 150 * d3[0], P3[1] + 150 * d3[1]];
      return [A, P2, P3, P4];
    }
    function monta(box) {
      var svg = svgBase(box, 800, 520), e = { raios: [] };
      el("circle", { cx: C[0], cy: C[1], r: R, fill: "#E3F2F7", stroke: "#7FB7C9", "stroke-width": 4 }, svg);
      var A = [C[0] - R * Math.sqrt(1 - B * B), C[1] - R * B];
      e.sol = el("line", { x1: 0, y1: A[1], x2: A[0], y2: A[1], stroke: "#E0B400", "stroke-width": 8, "stroke-linecap": "round" }, svg);
      txt(svg, 10, A[1] - 16, "luz do Sol", { fill: "#8A6A00", "font-size": 22 });
      LUZES.forEach(function (l) {
        var p = caminho(l.n), segs = [];
        for (var i = 0; i < 3; i++) segs.push(el("line", { x1: p[i][0], y1: p[i][1], x2: p[i][0], y2: p[i][1], stroke: l.cor, "stroke-width": 5, "stroke-linecap": "round" }, svg));
        e.raios.push({ p: p, segs: segs, l: l });
      });
      var v = e.raios[0].p, w = e.raios[1].p;
      e.r1 = txt(svg, v[0][0] - 4, v[0][1] - 26, "1. refração", { fill: RT, "font-size": 22, "text-anchor": "middle", opacity: 0 });
      e.r2 = txt(svg, v[1][0] + 14, v[1][1] + 8, "2. reflexão", { fill: RT, "font-size": 22, opacity: 0 });
      e.r3 = txt(svg, v[2][0] + 16, v[2][1] + 30, "3. refração", { fill: RT, "font-size": 22, opacity: 0 });
      e.rv = txt(svg, v[3][0] + 10, v[3][1] + 10, "vermelho", { fill: "#B71C1C", "font-size": 22, opacity: 0 });
      e.rw = txt(svg, w[3][0] - 10, w[3][1] + 4, "violeta", { fill: "#5B2A9E", "font-size": 22, "text-anchor": "end", opacity: 0 });
      return e;
    }
    function desenha(e, u) {
      var etapas = [suave((u - 0.8) / 1.2), suave((u - 2.2) / 1.2), suave((u - 3.6) / 1.4)];
      e.raios.forEach(function (r) {
        for (var i = 0; i < 3; i++) {
          var a = r.p[i], b = r.p[i + 1], k = etapas[i];
          r.segs[i].setAttribute("x2", (a[0] + (b[0] - a[0]) * k).toFixed(1));
          r.segs[i].setAttribute("y2", (a[1] + (b[1] - a[1]) * k).toFixed(1));
          r.segs[i].setAttribute("opacity", k > 0 ? 1 : 0);
        }
      });
      e.sol.setAttribute("x2", e.raios[0].p[0][0] * suave(u / 0.8));
      e.r1.setAttribute("opacity", etapas[0]);
      e.r2.setAttribute("opacity", etapas[1]);
      e.r3.setAttribute("opacity", etapas[2]);
      e.rv.setAttribute("opacity", suave((u - 4.6) / 0.4));
      e.rw.setAttribute("opacity", suave((u - 4.6) / 0.4));
    }
    return anima(monta, desenha, 5, 3, false);
  })();

  /* ---------- oo-cor-arco: o que a pessoa vê, de costas para o Sol. O arco é um círculo de 40° a 42° em volta da direção
     oposta ao Sol, que fica abaixo do horizonte tanto quanto o Sol está acima dele. O Sol sobe de 5° a 50° e volta:
     o arco desce e, com o Sol acima de 42°, fica todo abaixo do horizonte. Escala: 1° = 7 px. */
  window.QuarksAnimacoes["oo-cor-arco"] = (function () {
    var CX = 400, HOR = 350, K = 7;
    var BANDAS = [[42, 700], [41.67, 610], [41.33, 580], [41, 530], [40.67, 470], [40.33, 440], [40, 405]];
    function monta(box) {
      var svg = svgBase(box, 800, 480), e = { bandas: [] };
      var defs = el("defs", {}, svg);
      var clip = el("clipPath", { id: "oo-cor-arco-ceu" }, defs);
      el("rect", { x: 20, y: 0, width: 760, height: HOR }, clip);
      el("rect", { x: 20, y: 0, width: 760, height: HOR, rx: 18, fill: "#DCE6F4" }, svg);
      el("rect", { x: 20, y: HOR, width: 760, height: 130, fill: "#CFE3C8" }, svg);
      el("line", { x1: 20, y1: HOR, x2: 780, y2: HOR, stroke: CINZA, "stroke-width": 3 }, svg);
      txt(svg, 770, HOR - 12, "horizonte", { fill: CINZA, "font-size": 20, "text-anchor": "end" });
      var g = el("g", { "clip-path": "url(#oo-cor-arco-ceu)" }, svg);
      /* largura das faixas exagerada (4 px cada) para as cores aparecerem; o vermelho fica a 42° */
      BANDAS.forEach(function (b, i) {
        e.bandas.push({ c: el("circle", { cx: CX, cy: HOR, r: 42 * K - 4 * i, fill: "none", stroke: corLambda(b[1]), "stroke-width": 5 }, g), a: b[0] });
      });
      e.ponto = el("circle", { cx: CX, cy: HOR, r: 7, fill: CAR }, svg);
      e.pontoT = txt(svg, CX + 14, HOR, "direção oposta ao Sol", { fill: CAR, "font-size": 20 });
      e.sol = txt(svg, 40, 44, "", { fill: "#8A6A00", "font-size": 28, style: "font-variant-numeric:tabular-nums" });
      e.topo = txt(svg, 760, 44, "", { fill: RT, "font-size": 28, "text-anchor": "end", style: "font-variant-numeric:tabular-nums" });
      return e;
    }
    function desenha(e, u, t, parado) {
      var h = parado ? 15 : 5 + 45 * suave(u / 6), cy = HOR + h * K;
      e.bandas.forEach(function (b) { b.c.setAttribute("cy", cy.toFixed(1)); });
      e.ponto.setAttribute("cy", Math.min(cy, 470).toFixed(1));
      e.pontoT.setAttribute("y", (Math.min(cy, 470) + 7).toFixed(1));
      e.ponto.setAttribute("opacity", cy < 474 ? 1 : 0);
      e.pontoT.setAttribute("opacity", cy < 474 ? 1 : 0);
      e.sol.textContent = "Sol a " + Math.round(h) + "° de altura, atrás";
      var topo = 42 - h;
      e.topo.textContent = topo > 0 ? "topo do arco a " + Math.round(topo) + "°" : "arco abaixo do horizonte";
    }
    return anima(monta, desenha, 6, 2, true);
  })();
})();
