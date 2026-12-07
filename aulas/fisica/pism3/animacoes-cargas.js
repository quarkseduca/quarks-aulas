/* Animações de Carga e eletrização e de Lei de Coulomb (Física, PISM III).
   Todas começam por "es-". Só rodam na tela aberta, depois do clique que mostra a figura,
   e ficam paradas no quadro final quando o sistema pede menos movimento (prefers-reduced-motion).
   Cores do curso: carga positiva em vermelho-alaranjado (#E4572E), carga negativa e elétron em roxo (#6551D1),
   nêutron e corpo neutro em cinza. As bolinhas de carga são um desenho do modelo (poucas no lugar de bilhões);
   os números escritos são os dos exemplos da apostila (9.1 e 9.2). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var ROXO = "#6551D1", RT = "#3F2FA0", AM = "#FFD10C", CAR = "#292B2C", CINZA = "#5E5A70", LIN = "#DCD6F3", LILAS = "#F1EEFD";
  var POS = "#E4572E", NEG = "#6551D1", D = "#0F8B8D", DF = "#0B6B6D", METAL = "#B8B4CC", VIDRO = "#CFEFF0", LA = "#F3E3C8";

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
  function fmt(n, casas) { return n.toFixed(casas === undefined ? 0 : casas).replace(".", ","); }
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
  function lerp(a, b, u) { return a + (b - a) * u; }
  function fase(t, a, b) { return suave((t - a) / (b - a)); }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  /* uma carga desenhada: bolinha com o sinal */
  function carga(pai, sinal, r) {
    r = r || 13;
    var g = el("g", {}, pai);
    el("circle", { r: r, fill: sinal > 0 ? POS : sinal < 0 ? NEG : "#A9A5BC", stroke: "#fff", "stroke-width": 2 }, g);
    if (sinal !== 0) {
      el("line", { x1: -r * 0.5, y1: 0, x2: r * 0.5, y2: 0, stroke: "#fff", "stroke-width": 3.5, "stroke-linecap": "round" }, g);
      if (sinal > 0) el("line", { x1: 0, y1: -r * 0.5, x2: 0, y2: r * 0.5, stroke: "#fff", "stroke-width": 3.5, "stroke-linecap": "round" }, g);
    }
    return g;
  }
  function poe(g, x, y, esc) { g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")" + (esc ? " scale(" + esc + ")" : "")); }
  function seta(pai, cor, larg) {
    var g = el("g", {}, pai);
    var l = el("line", { stroke: cor, "stroke-width": larg || 6, "stroke-linecap": "round" }, g);
    var p = el("path", { fill: cor }, g);
    return { g: g, set: function (x1, y1, x2, y2) {
      var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy);
      if (L < 2) { g.setAttribute("opacity", 0); return; }
      g.setAttribute("opacity", 1);
      var ux = dx / L, uy = dy / L, c = Math.min(22, L * 0.6);
      l.setAttribute("x1", x1); l.setAttribute("y1", y1); l.setAttribute("x2", x2 - ux * c * 0.8); l.setAttribute("y2", y2 - uy * c * 0.8);
      var bx = x2 - ux * c, by = y2 - uy * c, px = -uy * c * 0.5, py = ux * c * 0.5;
      p.setAttribute("d", "M" + x2.toFixed(1) + " " + y2.toFixed(1) + " L" + (bx + px).toFixed(1) + " " + (by + py).toFixed(1) + " L" + (bx - px).toFixed(1) + " " + (by - py).toFixed(1) + " Z");
    } };
  }
  /* Laço: desenha(e, u) com u de 0 a DUR; depois fica PAUSA parado no fim e recomeça (ciclo sem piscar: o começo
     de cada volta é um quadro "calmo"). Com uma = true, roda uma vez e fica no quadro final. */
  function anima(monta, desenha, DUR, PAUSA, uma) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, DUR); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var t = (agora - t0) / 1000;
          if (uma) { desenha(e, Math.min(DUR, t)); if (t < DUR) requestAnimationFrame(quadro); return; }
          var c = t % (DUR + PAUSA);
          desenha(e, Math.min(DUR, c));
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 0); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0); }
    };
  }

  /* ---------- es-atomo: o modelo que basta aqui. Núcleo com prótons (+) e nêutrons; elétrons (−) girando devagar
     na eletrosfera. Um elétron da camada de fora sai e volta: é ele que muda de corpo na eletrização. */
  window.QuarksAnimacoes["es-atomo"] = anima(function (box) {
    var svg = svgBase(box, 520, 480), e = {};
    var cx = 260, cy = 230;
    el("circle", { cx: cx, cy: cy, r: 110, fill: "none", stroke: LIN, "stroke-width": 3, "stroke-dasharray": "8 8" }, svg);
    el("circle", { cx: cx, cy: cy, r: 190, fill: "none", stroke: LIN, "stroke-width": 3, "stroke-dasharray": "8 8" }, svg);
    var nuc = [[0, -27, 1], [-24, -10, 0], [24, -10, 1], [-15, 17, 1], [15, 17, 0], [0, 0, 0]];
    e.nucleo = el("g", {}, svg);
    nuc.forEach(function (n) { poe(carga(e.nucleo, n[2], 15), cx + n[0], cy + n[1]); });
    e.int = [0, 1].map(function () { return carga(svg, -1, 13); });
    e.ext = [0, 1, 2].map(function () { return carga(svg, -1, 13); });
    txt(svg, cx, cy + 70, "núcleo", { "font-size": 22, fill: CINZA, "text-anchor": "middle" });
    txt(svg, cx, 470, "eletrosfera", { "font-size": 22, fill: CINZA, "text-anchor": "middle" });
    e.cx = cx; e.cy = cy;
    return e;
  }, function (e, u) {
    /* giro lento contínuo, guiado por um relógio próprio (u só controla a saída do elétron) */
    var t = (performance.now() / 1000) || 0;
    if (reduz()) t = 0;
    e.int.forEach(function (c, i) { var a = t * 0.25 + i * Math.PI; poe(c, e.cx + 110 * Math.cos(a), e.cy + 110 * Math.sin(a)); });
    var sai = Math.sin(Math.PI * Math.min(1, u / 6)); /* sai e volta ao longo de 6 s */
    e.ext.forEach(function (c, i) {
      var a = -t * 0.18 + i * 2.094;
      var r = 190 + (i === 0 ? 45 * sai : 0);
      poe(c, e.cx + r * Math.cos(a), e.cy + r * Math.sin(a));
    });
  }, 6, 0);

  /* ---------- es-condutor: o mesmo excesso de elétrons numa barra de vidro (fica na ponta) e numa de metal
     com cabo isolante (espalha-se pela superfície). */
  window.QuarksAnimacoes["es-condutor"] = anima(function (box) {
    var svg = svgBase(box, 820, 420), e = {};
    function barra(y, cor, rot) {
      el("rect", { x: 60, y: y, width: 560, height: 70, rx: 35, fill: cor, stroke: CAR, "stroke-width": 4 }, svg);
      txt(svg, 60, y - 16, rot, { "font-size": 26, fill: CINZA });
    }
    barra(70, VIDRO, "Vidro (isolante): esfregado só na ponta");
    barra(270, METAL, "Metal com cabo isolante");
    el("rect", { x: 620, y: 285, width: 160, height: 40, rx: 12, fill: "#F3E3C8", stroke: CAR, "stroke-width": 4 }, svg);
    txt(svg, 700, 360, "cabo", { "font-size": 22, fill: CINZA, "text-anchor": "middle" });
    e.v = []; e.m = [];
    for (var i = 0; i < 6; i++) { e.v.push(carga(svg, -1, 12)); e.m.push(carga(svg, -1, 12)); }
    e.leg = txt(svg, 60, 405, "", { "font-size": 26, fill: DF });
    return e;
  }, function (e, u) {
    var s = fase(u, 0.5, 3.5);
    e.v.forEach(function (c, i) { poe(c, 95 + (i % 3) * 24, 92 + Math.floor(i / 3) * 26); });
    e.m.forEach(function (c, i) {
      var x0 = 95 + (i % 3) * 24, y0 = 292 + Math.floor(i / 3) * 26;
      var x1 = 90 + i * 100, y1 = i % 2 ? 340 - 4 : 268 + 4; /* na superfície: em cima e embaixo */
      poe(c, lerp(x0, x1, s), lerp(y0, y1, s));
    });
    e.leg.textContent = s > 0.95 ? "No metal, a carga se espalha pela superfície externa." : "";
  }, 4, 2.5);

  /* ---------- es-aterramento: esfera positiva ligada à Terra; elétrons sobem pelo fio até ela ficar neutra. */
  window.QuarksAnimacoes["es-aterramento"] = anima(function (box) {
    var svg = svgBase(box, 560, 520), e = {};
    el("circle", { cx: 280, cy: 140, r: 110, fill: METAL, stroke: CAR, "stroke-width": 4 }, svg);
    el("line", { x1: 280, y1: 250, x2: 280, y2: 440, stroke: "#B87333", "stroke-width": 8 }, svg);
    for (var k = 0; k < 3; k++) el("line", { x1: 240 + k * 15, y1: 440 + k * 14, x2: 320 - k * 15, y2: 440 + k * 14, stroke: CAR, "stroke-width": 6, "stroke-linecap": "round" }, svg);
    txt(svg, 340, 470, "Terra", { "font-size": 26, fill: CINZA });
    e.pos = []; e.el = [];
    var ang = [0.3, 1.2, 2.1, 3.0, 3.9, 4.8];
    ang.forEach(function (a) { var c = carga(svg, 1, 13); poe(c, 280 + 88 * Math.cos(a), 140 + 88 * Math.sin(a)); e.pos.push({ c: c, a: a }); });
    for (var i = 0; i < 6; i++) e.el.push(carga(svg, -1, 11));
    e.leg = txt(svg, 20, 515, "", { "font-size": 25, fill: DF });
    return e;
  }, function (e, u) {
    e.el.forEach(function (c, i) {
      var s = fase(u, 0.4 + i * 0.45, 1.6 + i * 0.45);
      var p = e.pos[i];
      /* sobe pelo fio e vai até a carga positiva que ele neutraliza */
      var x, y;
      if (s < 0.6) { x = 280; y = lerp(440, 250, s / 0.6); }
      else { var w = (s - 0.6) / 0.4; x = lerp(280, 280 + 88 * Math.cos(p.a), w); y = lerp(250, 140 + 88 * Math.sin(p.a), w); }
      poe(c, x, y);
      c.setAttribute("opacity", s <= 0 ? 0 : s >= 0.999 ? 0.22 : 1);
      p.c.setAttribute("opacity", s >= 0.999 ? 0.22 : 1);
    });
    e.leg.textContent = u > 4.3 ? "Elétrons sobem da Terra: a esfera fica neutra." : "";
  }, 4.6, 2.4);

  /* ---------- es-atrito: bastão de vidro esfregado na lã; elétrons passam do vidro para a lã. Contadores. */
  window.QuarksAnimacoes["es-atrito"] = anima(function (box) {
    var svg = svgBase(box, 820, 460), e = {};
    e.la = el("rect", { x: 120, y: 230, width: 560, height: 90, rx: 26, fill: LA, stroke: CAR, "stroke-width": 4 }, svg);
    txt(svg, 400, 360, "lã", { "font-size": 28, fill: CINZA, "text-anchor": "middle" });
    e.bastao = el("g", {}, svg);
    el("rect", { x: -200, y: -32, width: 400, height: 64, rx: 32, fill: VIDRO, stroke: CAR, "stroke-width": 4 }, e.bastao);
    txt(e.bastao, 0, -46, "vidro", { "font-size": 28, fill: CINZA, "text-anchor": "middle" });
    e.pv = []; e.ev = [];
    for (var i = 0; i < 5; i++) { e.pv.push(carga(e.bastao, 1, 12)); e.ev.push(carga(svg, -1, 12)); }
    e.cv = txt(svg, 40, 430, "", { "font-size": 30, fill: POS });
    e.cl = txt(svg, 470, 430, "", { "font-size": 30, fill: NEG });
    return e;
  }, function (e, u) {
    var vai = u < 4.2 ? 90 * Math.sin(u * 3.0) : 90 * Math.sin(4.2 * 3.0) * (1 - fase(u, 4.2, 5));
    var bx = 400 + vai, by = 196;
    poe(e.bastao, bx, by);
    var n = 0;
    e.ev.forEach(function (c, i) {
      var s = fase(u, 0.4 + i * 0.75, 0.9 + i * 0.75);
      if (s > 0.999) n++;
      var x0 = bx - 140 + i * 70, y0 = by + 14, x1 = 180 + i * 110, y1 = 290;
      poe(c, lerp(x0, x1, s), lerp(y0, y1, s));
      c.setAttribute("opacity", s > 0 ? 1 : 0);
      e.pv[i].setAttribute("opacity", s > 0 ? 1 : 0);
      poe(e.pv[i], -140 + i * 70, 0);
    });
    e.cv.textContent = "vidro: perdeu " + n + " → positivo";
    e.cl.textContent = "lã: ganhou " + n + " → negativa";
  }, 5, 2.5);

  /* ---------- es-contato: esferas iguais A (+6 μC) e B (−2 μC) se tocam e terminam com +2 μC cada (exemplo 9.1).
     Desenho do saldo: A mostra 6 "+"; B mostra 2 "−". No contato, 4 elétrons vão de B para A: os 2 em excesso e mais 2,
     que deixam à mostra 2 "+" em B; cada elétron que chega a A neutraliza um "+". */
  window.QuarksAnimacoes["es-contato"] = anima(function (box) {
    var svg = svgBase(box, 820, 440), e = {};
    function esfera(nome) {
      var g = el("g", {}, svg);
      el("circle", { r: 105, fill: METAL, stroke: CAR, "stroke-width": 4 }, g);
      el("rect", { x: -8, y: 105, width: 16, height: 110, fill: "#F3E3C8", stroke: CAR, "stroke-width": 3 }, g);
      txt(g, 0, -120, nome, { "font-size": 30, "text-anchor": "middle" });
      return g;
    }
    e.A = esfera("A"); e.B = esfera("B");
    e.angA = [-2.1, -1.05, 0, 1.05, 2.1, 3.14];
    e.pa = e.angA.map(function (a) { var c = carga(e.A, 1, 13); poe(c, 60 * Math.cos(a), 60 * Math.sin(a)); return c; });
    e.pbPos = [[-35, 40], [35, 40]];
    e.pb = e.pbPos.map(function (p) { var c = carga(e.B, 1, 13); poe(c, p[0], p[1]); return c; });
    e.ini = [[-35, -35], [35, -35], [-35, 40], [35, 40]];
    e.ev = e.ini.map(function () { return carga(svg, -1, 13); });
    e.qa = txt(svg, 0, 0, "", { "font-size": 30, "text-anchor": "middle" });
    e.qb = txt(svg, 0, 0, "", { "font-size": 30, "text-anchor": "middle" });
    return e;
  }, function (e, u) {
    var enc = fase(u, 0.6, 1.8) - fase(u, 4.6, 5.8);
    var ax = 230, bx = lerp(620, 440, enc), y = 170;
    poe(e.A, ax, y); poe(e.B, bx, y);
    var cheg = 0;
    e.ev.forEach(function (c, i) {
      var s = fase(u, 2.0 + i * 0.3, 3.0 + i * 0.3);
      var a = e.angA[i];
      var x0 = bx + e.ini[i][0], y0 = y + e.ini[i][1];
      var x1 = ax + 60 * Math.cos(a), y1 = y + 60 * Math.sin(a);
      poe(c, lerp(x0, x1, s), lerp(y0, y1, s));
      var fora = i >= 2 && s <= 0; /* os 2 elétrons extras só aparecem quando saem */
      c.setAttribute("opacity", fora ? 0 : s >= 0.999 ? 0 : 1);
      e.pa[i].setAttribute("opacity", s >= 0.999 ? 0 : 1);
      if (i >= 2) e.pb[i - 2].setAttribute("opacity", s > 0 ? 1 : 0);
      if (s >= 0.999) cheg++;
    });
    var depois = cheg === 4;
    e.qa.setAttribute("x", ax); e.qa.setAttribute("y", y + 255);
    e.qb.setAttribute("x", bx); e.qb.setAttribute("y", y + 255);
    e.qa.textContent = depois ? "+2 μC" : "+6 μC"; e.qa.setAttribute("fill", POS);
    e.qb.textContent = depois ? "+2 μC" : "−2 μC"; e.qb.setAttribute("fill", depois ? POS : NEG);
  }, 5.8, 2.2);

  /* ---------- es-inducao: os quatro passos com bastão negativo; a esfera termina positiva. */
  window.QuarksAnimacoes["es-inducao"] = anima(function (box) {
    var svg = svgBase(box, 820, 520), e = {};
    var cx = 470, cy = 200;
    el("circle", { cx: cx, cy: cy, r: 120, fill: METAL, stroke: CAR, "stroke-width": 4 }, svg);
    el("rect", { x: cx - 8, y: cy + 120, width: 16, height: 120, fill: "#F3E3C8", stroke: CAR, "stroke-width": 3 }, svg);
    e.bastao = el("g", {}, svg);
    el("rect", { x: -240, y: -26, width: 240, height: 52, rx: 26, fill: "#3B3A44", stroke: CAR, "stroke-width": 3 }, e.bastao);
    for (var i = 0; i < 4; i++) poe(carga(e.bastao, -1, 11), -200 + i * 50, 0);
    e.fio = el("path", { fill: "none", stroke: "#B87333", "stroke-width": 7, "stroke-linecap": "round" }, svg);
    e.terra = el("g", {}, svg);
    for (var k = 0; k < 3; k++) el("line", { x1: 680 + k * 12, y1: 470 + k * 12, x2: 760 - k * 12, y2: 470 + k * 12, stroke: CAR, "stroke-width": 6, "stroke-linecap": "round" }, e.terra);
    e.pos = []; e.ele = [];
    for (var j = 0; j < 4; j++) { e.pos.push(carga(svg, 1, 12)); e.ele.push(carga(svg, -1, 12)); }
    e.passo = txt(svg, 20, 505, "", { "font-size": 26, fill: DF });
    e.cx = cx; e.cy = cy;
    return e;
  }, function (e, u) {
    var cx = e.cx, cy = e.cy;
    var chega = fase(u, 0.2, 1.4), sai = fase(u, 5.2, 6.2);
    poe(e.bastao, lerp(170, 320, chega) - 150 * sai, cy);
    e.bastao.setAttribute("opacity", Math.min(chega * 1.5, 1) * (1 - sai));
    var sep = chega * (1 - fase(u, 5.6, 6.6));
    var liga = fase(u, 2.0, 2.6) - fase(u, 4.2, 4.8);
    e.fio.setAttribute("d", "M" + (cx + 118) + " " + cy + " L " + (cx + 118 + 90 * Math.max(0, liga)) + " " + cy + " L " + (cx + 118 + 90 * Math.max(0, liga)) + " " + (cy + 270 * Math.max(0, liga)));
    e.fio.setAttribute("opacity", liga > 0.02 ? 1 : 0);
    e.terra.setAttribute("opacity", 0.5 + 0.5 * Math.max(0, liga));
    var esc = fase(u, 2.7, 3.9);
    var ang = [-0.8, -0.27, 0.27, 0.8];
    e.pos.forEach(function (c, i) {
      /* positivas fixas na rede: perto do bastão quando separado; espalhadas no fim */
      var a = ang[i];
      var xs = cx - 90 * Math.cos(a), ys = cy + 90 * Math.sin(a);
      var fim = fase(u, 6.0, 7.0), af = i * Math.PI / 2 + 0.6;
      poe(c, lerp(xs, cx + 90 * Math.cos(af), fim), lerp(ys, cy + 90 * Math.sin(af), fim));
    });
    e.ele.forEach(function (c, i) {
      var a = ang[i];
      var xn = cx - 60 * Math.cos(a), yn = cy + 60 * Math.sin(a);
      var xs = cx + 90 * Math.cos(a), ys = cy + 90 * Math.sin(a);
      var x = lerp(xn, xs, sep), y = lerp(yn, ys, sep);
      /* com o fio ligado, os elétrons repelidos descem para a Terra */
      if (esc > 0) { var xe = cx + 208, ye = cy + 270; x = lerp(x, xe, esc); y = lerp(y, ye, esc); }
      poe(c, x, y);
      c.setAttribute("opacity", esc > 0.98 ? 0 : 1);
    });
    var txts = ["1. Aproxima o bastão: as cargas se separam.", "2. Liga à Terra: elétrons repelidos escoam.", "3. Desliga a Terra com o bastão perto.", "4. Afasta o bastão: a esfera fica positiva."];
    e.passo.textContent = u < 1.9 ? txts[0] : u < 4.1 ? txts[1] : u < 5.1 ? txts[2] : txts[3];
  }, 7, 2);

  /* ---------- es-eletroscopio: bastão negativo se aproxima da esfera; elétrons descem e as folhas se abrem. */
  window.QuarksAnimacoes["es-eletroscopio"] = anima(function (box) {
    var svg = svgBase(box, 560, 560), e = {};
    el("path", { d: "M110 230 h340 v280 a20 20 0 0 1 -20 20 h-300 a20 20 0 0 1 -20 -20 z", fill: "#F4FBFB", stroke: CAR, "stroke-width": 4 }, svg);
    el("circle", { cx: 280, cy: 140, r: 50, fill: METAL, stroke: CAR, "stroke-width": 4 }, svg);
    el("rect", { x: 274, y: 190, width: 12, height: 190, fill: METAL, stroke: CAR, "stroke-width": 3 }, svg);
    e.f1 = el("rect", { x: -5, y: 0, width: 10, height: 120, rx: 4, fill: AM, stroke: CAR, "stroke-width": 2 }, svg);
    e.f2 = el("rect", { x: -5, y: 0, width: 10, height: 120, rx: 4, fill: AM, stroke: CAR, "stroke-width": 2 }, svg);
    e.bastao = el("g", {}, svg);
    el("rect", { x: -26, y: -130, width: 52, height: 130, rx: 26, fill: "#3B3A44", stroke: CAR, "stroke-width": 3 }, e.bastao);
    for (var i = 0; i < 2; i++) poe(carga(e.bastao, -1, 11), 0, -35 - i * 50);
    e.cs = []; e.cf = [];
    for (var j = 0; j < 2; j++) { e.cs.push(carga(svg, 1, 11)); e.cf.push(carga(svg, -1, 10)); }
    return e;
  }, function (e, u) {
    var a = fase(u, 0.3, 2.4) * (1 - fase(u, 4.0, 5.2));
    poe(e.bastao, 280, lerp(-10, 72, a));
    var ang = 4 + 26 * a;
    e.f1.setAttribute("transform", "translate(280 380) rotate(" + ang.toFixed(1) + ")");
    e.f2.setAttribute("transform", "translate(280 380) rotate(" + (-ang).toFixed(1) + ")");
    e.cs.forEach(function (c, i) { poe(c, 258 + i * 44, 128); c.setAttribute("opacity", a); });
    e.cf.forEach(function (c, i) {
      var s = i ? -1 : 1, r = (ang * Math.PI) / 180;
      poe(c, 280 - s * 80 * Math.sin(r), 380 + 80 * Math.cos(r));
      c.setAttribute("opacity", a);
    });
  }, 5.2, 1.8);

  /* ---------- es-pendulo: bolinha neutra atraída (indução), encosta no tubo, recebe carga e é repelida. */
  window.QuarksAnimacoes["es-pendulo"] = anima(function (box) {
    var svg = svgBase(box, 600, 520), e = {};
    el("line", { x1: 120, y1: 40, x2: 420, y2: 40, stroke: CAR, "stroke-width": 6, "stroke-linecap": "round" }, svg);
    e.fio = el("line", { stroke: CINZA, "stroke-width": 3 }, svg);
    e.bola = el("g", {}, svg);
    el("circle", { r: 34, fill: METAL, stroke: CAR, "stroke-width": 3 }, e.bola);
    e.bp = carga(e.bola, 1, 9); e.bn = carga(e.bola, -1, 9); e.bx = carga(e.bola, -1, 9);
    e.tubo = el("g", {}, svg);
    el("rect", { x: -30, y: -10, width: 60, height: 260, rx: 30, fill: "#D9D6E6", stroke: CAR, "stroke-width": 3 }, e.tubo);
    for (var i = 0; i < 4; i++) poe(carga(e.tubo, -1, 11), 0, 20 + i * 55);
    txt(e.tubo, 0, 290, "PVC (−)", { "font-size": 24, fill: CINZA, "text-anchor": "middle" });
    e.leg = txt(svg, 10, 510, "", { "font-size": 25, fill: DF });
    return e;
  }, function (e, u) {
    var ox = 240, oy = 40, L = 300;
    var tx = 470, ty = 220;
    poe(e.tubo, tx, ty);
    var at = fase(u, 0.5, 1.6), rep = fase(u, 2.2, 3.4);
    var ang = 0.28 * at - 0.62 * rep; /* rad, positivo = para a direita */
    var bx = ox + L * Math.sin(ang), by = oy + L * Math.cos(ang);
    e.fio.setAttribute("x1", ox); e.fio.setAttribute("y1", oy); e.fio.setAttribute("x2", bx); e.fio.setAttribute("y2", by);
    poe(e.bola, bx, by);
    var carregada = u > 2.0;
    poe(e.bp, carregada ? -14 : 16 * Math.min(1, at + 0.3), carregada ? -14 : 0);
    poe(e.bn, carregada ? 14 : -16 * Math.min(1, at + 0.3), carregada ? -14 : 0);
    poe(e.bx, 0, 16);
    e.bp.setAttribute("opacity", carregada ? 0 : 1);
    e.bx.setAttribute("opacity", carregada ? 1 : 0);
    e.leg.textContent = u < 2.0 ? "Neutra, mas polarizada por indução: é atraída." : "Tocou e ficou negativa: agora é repelida.";
  }, 4, 2.4);

  /* ---------- es-coulomb: duas cargas se aproximam e se afastam (d de 30 cm a 60 cm); as forças seguem 1/d². */
  window.QuarksAnimacoes["es-coulomb"] = anima(function (box) {
    var svg = svgBase(box, 820, 400), e = {};
    el("line", { x1: 40, y1: 200, x2: 780, y2: 200, stroke: LIN, "stroke-width": 3, "stroke-dasharray": "8 8" }, svg);
    e.q1 = carga(svg, 1, 30); e.q2 = carga(svg, 1, 30);
    e.f1 = seta(svg, D, 8); e.f2 = seta(svg, D, 8);
    e.cota = el("line", { stroke: CINZA, "stroke-width": 3 }, svg);
    e.dt = txt(svg, 0, 300, "", { "font-size": 30, fill: CINZA, "text-anchor": "middle" });
    e.ft = txt(svg, 410, 380, "", { "font-size": 32, fill: DF, "text-anchor": "middle" });
    return e;
  }, function (e, u) {
    var w = 0.5 - 0.5 * Math.cos(2 * Math.PI * u / 6); /* 0 → 1 → 0 */
    var d = lerp(1, 2, w); /* em unidades de 30 cm */
    var meio = 410, px = 150 * d;
    var x1 = meio - px / 2 - 0, x2 = meio + px / 2;
    x1 = meio - 75 * d; x2 = meio + 75 * d;
    poe(e.q1, x1, 200); poe(e.q2, x2, 200);
    var L = 160 / (d * d);
    e.f1.set(x1 - 34, 200, x1 - 34 - L, 200);
    e.f2.set(x2 + 34, 200, x2 + 34 + L, 200);
    e.cota.setAttribute("x1", x1); e.cota.setAttribute("x2", x2); e.cota.setAttribute("y1", 255); e.cota.setAttribute("y2", 255);
    e.dt.setAttribute("x", meio); e.dt.textContent = "d = " + fmt(d, 2) + " · d₀";
    e.ft.textContent = "F = F₀ / " + fmt(d * d, 2);
  }, 6, 0);

  /* ---------- es-grafico: a curva F × d desenha-se uma vez e fica, com os pontos d, 2d e 3d. */
  window.QuarksAnimacoes["es-grafico"] = anima(function (box) {
    var svg = svgBase(box, 640, 460), e = {};
    var x0 = 80, y0 = 400, W = 520, H = 340;
    el("line", { x1: x0, y1: y0, x2: x0 + W, y2: y0, stroke: CAR, "stroke-width": 3 }, svg);
    el("line", { x1: x0, y1: y0, x2: x0, y2: y0 - H, stroke: CAR, "stroke-width": 3 }, svg);
    txt(svg, x0 + W, y0 + 40, "d", { "font-size": 28, fill: CINZA, "text-anchor": "end" });
    txt(svg, x0 - 14, y0 - H + 10, "F", { "font-size": 28, fill: CINZA, "text-anchor": "end" });
    e.sx = function (d) { return x0 + d * 140; };
    e.sy = function (F) { return y0 - F * 300; };
    e.curva = el("path", { fill: "none", stroke: ROXO, "stroke-width": 5 }, svg);
    e.pts = [[1, 1, "F"], [2, 0.25, "F/4"], [3, 1 / 9, "F/9"]].map(function (p) {
      var g = el("g", {}, svg);
      el("line", { x1: e.sx(p[0]), y1: y0, x2: e.sx(p[0]), y2: e.sy(p[1]), stroke: LIN, "stroke-width": 2, "stroke-dasharray": "6 6" }, g);
      el("circle", { cx: e.sx(p[0]), cy: e.sy(p[1]), r: 9, fill: AM, stroke: CAR, "stroke-width": 2.5 }, g);
      txt(g, e.sx(p[0]) + 14, e.sy(p[1]) - 12, p[2], { "font-size": 26, fill: RT });
      txt(g, e.sx(p[0]), y0 + 34, p[0] === 1 ? "d" : p[0] + "d", { "font-size": 24, fill: CINZA, "text-anchor": "middle" });
      g.setAttribute("opacity", 0);
      return { g: g, d: p[0] };
    });
    return e;
  }, function (e, u) {
    var dmax = lerp(0.95, 3.6, fase(u, 0, 3.2));
    var s = "";
    for (var d = 0.95; d <= dmax + 1e-9; d += 0.03) s += (s ? " L" : "M") + e.sx(d).toFixed(1) + " " + e.sy(1 / (d * d)).toFixed(1);
    e.curva.setAttribute("d", s);
    e.pts.forEach(function (p) { p.g.setAttribute("opacity", dmax >= p.d ? 1 : 0); });
  }, 3.2, 0, true);

  /* ---------- es-superposicao: forças perpendiculares sobre q (0,3 N e 0,4 N) e a resultante de 0,5 N, uma vez. */
  window.QuarksAnimacoes["es-superposicao"] = anima(function (box) {
    var svg = svgBase(box, 640, 520), e = {};
    var qx = 330, qy = 380;
    el("line", { x1: 90, y1: qy, x2: qx, y2: qy, stroke: LIN, "stroke-width": 3, "stroke-dasharray": "8 8" }, svg);
    el("line", { x1: qx, y1: qy, x2: qx, y2: 140, stroke: LIN, "stroke-width": 3, "stroke-dasharray": "8 8" }, svg);
    poe(carga(svg, 1, 26), 90, qy); txt(svg, 90, qy + 60, "Q₁ = +3 μC", { "font-size": 24, "text-anchor": "middle" });
    poe(carga(svg, -1, 26), qx, 140); txt(svg, qx - 40, 128, "Q₂ = −4 μC", { "font-size": 24, "text-anchor": "end" });
    poe(carga(svg, 1, 18), qx, qy); txt(svg, qx - 30, qy + 50, "q", { "font-size": 26 });
    e.f1 = seta(svg, D, 7); e.f2 = seta(svg, D, 7); e.fr = seta(svg, POS, 8);
    e.tr1 = el("line", { stroke: CINZA, "stroke-width": 2.5, "stroke-dasharray": "6 6" }, svg);
    e.tr2 = el("line", { stroke: CINZA, "stroke-width": 2.5, "stroke-dasharray": "6 6" }, svg);
    e.l1 = txt(svg, 0, 0, "0,3 N", { "font-size": 26, fill: DF });
    e.l2 = txt(svg, 0, 0, "0,4 N", { "font-size": 26, fill: DF });
    e.lr = txt(svg, 0, 0, "0,5 N", { "font-size": 30, fill: POS });
    e.qx = qx; e.qy = qy;
    return e;
  }, function (e, u) {
    var k = 450; /* px por newton */
    var a = fase(u, 0, 1.2), b = fase(u, 1.2, 2.4), c = fase(u, 2.6, 3.8);
    var qx = e.qx, qy = e.qy;
    e.f1.set(qx, qy, qx + 0.3 * k * a, qy);
    e.f2.set(qx, qy, qx, qy - 0.4 * k * b);
    e.l1.setAttribute("x", qx + 0.3 * k * a / 2 - 30); e.l1.setAttribute("y", qy + 40); e.l1.setAttribute("opacity", a);
    e.l2.setAttribute("x", qx - 82); e.l2.setAttribute("y", qy - 0.4 * k * b / 2); e.l2.setAttribute("opacity", b);
    var X = qx + 0.3 * k, Y = qy - 0.4 * k;
    e.tr1.setAttribute("x1", X); e.tr1.setAttribute("y1", qy); e.tr1.setAttribute("x2", X); e.tr1.setAttribute("y2", lerp(qy, Y, c));
    e.tr2.setAttribute("x1", qx); e.tr2.setAttribute("y1", Y); e.tr2.setAttribute("x2", lerp(qx, X, c)); e.tr2.setAttribute("y2", Y);
    var r = fase(u, 3.8, 5);
    e.fr.set(qx, qy, lerp(qx, X, r), lerp(qy, Y, r));
    e.lr.setAttribute("x", X + 14); e.lr.setAttribute("y", Y + 6); e.lr.setAttribute("opacity", r);
  }, 5, 0, true);

  /* ---------- es-equilibrio: QA = +4 μC e QB = +1 μC a 30 cm; a carga q anda na reta e as duas forças mudam;
     em x = 20 cm de A elas se igualam (exemplo "Onde a força se anula"). */
  window.QuarksAnimacoes["es-equilibrio"] = anima(function (box) {
    var svg = svgBase(box, 820, 360), e = {};
    e.sx = function (x) { return 80 + x * 22; }; /* x em cm, 0 a 30 */
    el("line", { x1: e.sx(0), y1: 180, x2: e.sx(30), y2: 180, stroke: LIN, "stroke-width": 3, "stroke-dasharray": "8 8" }, svg);
    poe(carga(svg, 1, 32), e.sx(0), 180); txt(svg, e.sx(0), 250, "A: +4 μC", { "font-size": 24, "text-anchor": "middle" });
    poe(carga(svg, 1, 20), e.sx(30), 180); txt(svg, e.sx(30), 250, "B: +1 μC", { "font-size": 24, "text-anchor": "middle" });
    el("line", { x1: e.sx(20), y1: 205, x2: e.sx(20), y2: 290, stroke: AM, "stroke-width": 4 }, svg);
    txt(svg, e.sx(20), 320, "20 cm de A", { "font-size": 24, fill: CAR, "text-anchor": "middle" });
    e.q = carga(svg, 1, 16);
    e.fa = seta(svg, D, 6); e.fb = seta(svg, D, 6);
    e.leg = txt(svg, 410, 60, "", { "font-size": 28, fill: DF, "text-anchor": "middle" });
    return e;
  }, function (e, u) {
    var w = 0.5 - 0.5 * Math.cos(2 * Math.PI * u / 7);
    var x = lerp(12, 26, w);
    var X = e.sx(x);
    poe(e.q, X, 180);
    var FA = 4 / (x * x), FB = 1 / ((30 - x) * (30 - x));
    var K = 5200;
    e.fa.set(X + 18, 180, X + 18 + Math.min(260, FA * K), 180);
    e.fb.set(X - 18, 180, X - 18 - Math.min(260, FB * K), 180);
    e.leg.textContent = Math.abs(x - 20) < 0.6 ? "forças iguais: equilíbrio" : (FA > FB ? "a força de A vence" : "a força de B vence");
  }, 7, 0);

  /* ---------- es-pendulo45: a carga fixa se aproxima e a bolinha sai da vertical até 45°; o triângulo P, F, T aparece. */
  window.QuarksAnimacoes["es-pendulo45"] = anima(function (box) {
    var svg = svgBase(box, 640, 520), e = {};
    el("line", { x1: 180, y1: 40, x2: 420, y2: 40, stroke: CAR, "stroke-width": 6, "stroke-linecap": "round" }, svg);
    el("line", { x1: 300, y1: 40, x2: 300, y2: 400, stroke: LIN, "stroke-width": 3, "stroke-dasharray": "8 8" }, svg);
    e.fio = el("line", { stroke: CINZA, "stroke-width": 3 }, svg);
    e.bola = carga(svg, 1, 22);
    e.fixa = carga(svg, 1, 22);
    e.P = seta(svg, CAR, 6); e.F = seta(svg, D, 6); e.T = seta(svg, ROXO, 6);
    e.lp = txt(svg, 0, 0, "P", { "font-size": 26 }); e.lf = txt(svg, 0, 0, "F", { "font-size": 26, fill: DF }); e.lt = txt(svg, 0, 0, "T", { "font-size": 26, fill: ROXO });
    e.ang = txt(svg, 312, 140, "", { "font-size": 26, fill: CINZA });
    return e;
  }, function (e, u) {
    var ox = 300, oy = 40, L = 330;
    var th = (Math.PI / 4) * fase(u, 0.3, 2.6);
    var bx = ox - L * Math.sin(th), by = oy + L * Math.cos(th);
    e.fio.setAttribute("x1", ox); e.fio.setAttribute("y1", oy); e.fio.setAttribute("x2", bx); e.fio.setAttribute("y2", by);
    poe(e.bola, bx, by);
    /* a carga fixa fica na mesma horizontal, a 10 cm (aqui 120 px) da bolinha */
    poe(e.fixa, bx + 120 + 140 * (1 - fase(u, 0.3, 2.6)), by);
    var f = fase(u, 2.8, 3.8), s = 130;
    e.P.set(bx, by, bx, by + s * f);
    e.F.set(bx, by, bx - s * f, by);
    e.T.set(bx, by, bx + s * f, by - s * f);
    e.lp.setAttribute("x", bx + 10); e.lp.setAttribute("y", by + s + 10); e.lp.setAttribute("opacity", f);
    e.lf.setAttribute("x", bx - s - 10); e.lf.setAttribute("y", by - 12); e.lf.setAttribute("opacity", f);
    e.lt.setAttribute("x", bx + s * 0.5 + 18); e.lt.setAttribute("y", by - s * 0.5 + 10); e.lt.setAttribute("opacity", f);
    e.ang.textContent = th > 0.05 ? Math.round(th * 180 / Math.PI) + "°" : "";
  }, 3.8, 0, true);

  /* As animações que não têm passo próprio começam no primeiro quadro. */
  document.addEventListener("DOMContentLoaded", function () {
    Object.keys(window.QuarksAnimacoes).forEach(function (nome) {
      if (nome.indexOf("es-") !== 0) return;
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
