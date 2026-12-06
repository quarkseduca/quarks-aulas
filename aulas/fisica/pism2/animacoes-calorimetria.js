/* Animações das partes de Calorimetria (Física, PISM II). Todas começam por "tc-cal-".
   Só rodam na tela aberta, depois do clique que mostra a figura, e mostram um quadro parado
   que já conta a ideia quando o sistema pede menos movimento (prefers-reduced-motion).
   - tc-cal-sensivel-latente: água esquentando de 20 °C a 60 °C (calor sensível) e gelo derretendo com o termômetro parado em 0 °C (calor latente);
   - tc-cal-tres-fatores: 1 kg de água, 2 kg de água e 1 kg de ferro aquecidos de 0 a 20 °C; o calor cresce com ΔT, com a massa e depende do material;
   - tc-cal-mesmo-calor: 100 g de água e 100 g de ferro recebem as mesmas 1100 cal; a água sobe 11 °C, o ferro 100 °C;
   - tc-cal-grafico: o ponto anda na reta T × t do corpo de 400 g com a fonte de 200 cal/min; o calor é a potência vezes o tempo;
   - tc-cal-joule: na experiência de Joule, os pesos descem, as pás giram e a água esquenta um pouco;
   - tc-cal-mistura: 200 g de água a 80 °C e 300 g a 20 °C trocam calor até 44 °C; o calor cedido é igual ao recebido (7200 cal). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var D = "#0F8B8D", DF = "#0B6B6D", ROXO = "#6551D1", RT = "#3F2FA0", AM = "#FFD10C", CAR = "#292B2C", CINZA = "#5E5A70", LIN = "#DCD6F3", LILAS = "#F1EEFD";
  var FERRO = "#5E5A70", AGUA = "#BFE6E6";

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
  function fmt(n, casas) {
    var s = n.toFixed(casas || 0).replace(".", ",");
    var p = s.split(","), i = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    return p.length > 1 ? i + "," + p[1] : i;
  }
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  /* cor da temperatura (0 = frio, 1 = quente), a mesma escala das animações de Termologia do IF */
  var PARADAS = [[0, [74, 144, 226]], [0.4, [140, 110, 214]], [0.72, [240, 140, 46]], [1, [214, 58, 31]]];
  function cor(t) {
    t = Math.max(0, Math.min(1, t));
    for (var i = 1; i < PARADAS.length; i++) if (t <= PARADAS[i][0]) {
      var a = PARADAS[i - 1], b = PARADAS[i], k = (t - a[0]) / (b[0] - a[0]);
      return "rgb(" + [0, 1, 2].map(function (j) { return Math.round(a[1][j] + (b[1][j] - a[1][j]) * k); }).join(",") + ")";
    }
    return "rgb(214,58,31)";
  }
  /* mistura de duas cores #rrggbb (k de 0 a 1) */
  function mistura(c1, c2, k) {
    k = Math.max(0, Math.min(1, k));
    var a = [1, 3, 5].map(function (i) { return parseInt(c1.substr(i, 2), 16); }), b = [1, 3, 5].map(function (i) { return parseInt(c2.substr(i, 2), 16); });
    return "rgb(" + a.map(function (v, i) { return Math.round(v + (b[i] - v) * k); }).join(",") + ")";
  }
  /* termômetro vertical: bulbo em (x, y), tubo de altura h; devolve põe(T) que sobe a coluna (escala de tmin a tmax) */
  function termometro(pai, x, y, h, tmin, tmax, corFixa) {
    var g = el("g", {}, pai);
    el("rect", { x: x - 11, y: y - h, width: 22, height: h + 6, rx: 11, fill: "#fff", stroke: CAR, "stroke-width": 3 }, g);
    var col = el("rect", { x: x - 5, y: y, width: 10, height: 0, rx: 5, fill: corFixa || "#D63A1F" }, g);
    var bulbo = el("circle", { cx: x, cy: y + 14, r: 19, fill: corFixa || "#D63A1F", stroke: CAR, "stroke-width": 3 }, g);
    return function (T) {
      var u = Math.max(0, Math.min(1, (T - tmin) / (tmax - tmin)));
      var alt = 10 + u * (h - 22);
      col.setAttribute("y", y - alt); col.setAttribute("height", alt + 8);
      if (!corFixa) { var c = cor(u); col.setAttribute("fill", c); bulbo.setAttribute("fill", c); }
    };
  }
  /* chama de fogão que tremula (só enfeite de leitura: mostra que o fogo está aceso) */
  function chama(pai, x, y, w) {
    var g = el("g", {}, pai), ls = [];
    for (var i = 0; i < 4; i++) {
      var cx = x - w / 2 + (i + 0.5) * w / 4;
      ls.push({ p: el("path", { d: "", fill: i % 2 ? AM : "#F08C2E" }, g), cx: cx, f: i * 1.7 });
    }
    el("rect", { x: x - w / 2 - 10, y: y, width: w + 20, height: 12, rx: 6, fill: CINZA }, g);
    return function (tt) {
      ls.forEach(function (l) {
        var a = 26 + 5 * Math.sin((tt || 0) * 5 + l.f);
        l.p.setAttribute("d", "M" + (l.cx - 10) + " " + y + " Q" + (l.cx - 9) + " " + (y - a * 0.55) + " " + l.cx + " " + (y - a) + " Q" + (l.cx + 9) + " " + (y - a * 0.55) + " " + (l.cx + 10) + " " + y + " Z");
      });
    };
  }
  /* laço padrão: desenha(estado, t, tt) com t de 0 a DUR (para no fim) e tt o relógio da tela; com PAUSA, recomeça */
  function anima(monta, desenha, DUR, PAUSA) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, DUR, 0); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var t = (agora - t0) / 1000;
          if (PAUSA && t > DUR + PAUSA) { t0 = agora; t = 0; }
          desenha(e, Math.min(DUR, t), t);
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); }
    };
  }

  /* ---------- tc-cal-sensivel-latente: duas panelas no mesmo fogo. À esquerda, água de 20 °C a 60 °C: o termômetro sobe.
     À direita, gelo picado a 0 °C: o gelo vai sumindo e o termômetro fica parado em 0 °C até o último pedaço derreter. */
  window.QuarksAnimacoes["tc-cal-sensivel-latente"] = (function () {
    var TMIN = -10, TMAX = 70;
    function panela(svg, x0) {
      el("path", { d: "M" + (x0) + " 150 L" + (x0 + 16) + " 330 L" + (x0 + 244) + " 330 L" + (x0 + 260) + " 150", fill: "none", stroke: CAR, "stroke-width": 6, "stroke-linejoin": "round" }, svg);
      el("line", { x1: x0 - 30, y1: 160, x2: x0, y2: 160, stroke: CAR, "stroke-width": 8, "stroke-linecap": "round" }, svg);
      return chama(svg, x0 + 130, 352, 170);
    }
    function monta(box) {
      var svg = svgBase(box, 820, 500), e = {};
      e.fogo1 = panela(svg, 40);
      e.agua = el("rect", { x: 49, y: 200, width: 222, height: 128, fill: AGUA }, svg);
      e.t1 = termometro(svg, 335, 300, 230, TMIN, TMAX);
      e.l1 = txt(svg, 335, 46, "", { "text-anchor": "middle", "font-size": 30, style: "font-variant-numeric:tabular-nums" });
      e.fogo2 = panela(svg, 440);
      e.agua2 = el("rect", { x: 450, y: 328, width: 220, height: 0, fill: AGUA }, svg);
      e.gelo = [];
      var pos = [[470, 262], [520, 250], [575, 258], [625, 248], [495, 292], [550, 288], [605, 290], [650, 284]];
      pos.forEach(function (p, i) { e.gelo.push({ r: el("rect", { x: p[0], y: p[1], width: 40, height: 34, rx: 6, fill: "#fff", stroke: "#8FC9D9", "stroke-width": 3 }, svg), x: p[0], y: p[1], ordem: i }); });
      e.t2 = termometro(svg, 750, 300, 230, TMIN, TMAX);
      e.l2 = txt(svg, 750, 46, "0 °C", { "text-anchor": "middle", "font-size": 30 });
      e.f1 = txt(svg, 170, 412, "calor sensível", { "text-anchor": "middle", fill: DF, "font-size": 30 });
      txt(svg, 170, 448, "a temperatura muda", { "text-anchor": "middle", fill: CINZA, "font-size": 24, "font-weight": 700 });
      e.f2 = txt(svg, 570, 412, "calor latente", { "text-anchor": "middle", fill: RT, "font-size": 30 });
      txt(svg, 570, 448, "o estado muda; T parada", { "text-anchor": "middle", fill: CINZA, "font-size": 24, "font-weight": 700 });
      e.fim = txt(svg, 570, 488, "", { "text-anchor": "middle", fill: RT, "font-size": 22, "font-weight": 700 });
      return e;
    }
    function desenha(e, t, tt) {
      e.fogo1(tt); e.fogo2(tt);
      var u = suave(t / 6), T1 = 20 + 40 * u;
      e.t1(T1); e.l1.textContent = fmt(T1) + " °C";
      e.agua.setAttribute("fill", mistura(AGUA, "#F7C99A", (T1 - 20) / 40));
      e.t2(0);
      var derr = Math.min(1, t / 6);
      e.gelo.forEach(function (g) {
        var k = Math.max(0, Math.min(1, derr * 1.35 - g.ordem * 0.045)), s = 1 - k;
        g.r.setAttribute("width", 40 * s); g.r.setAttribute("height", 34 * s);
        g.r.setAttribute("x", g.x + 20 * k); g.r.setAttribute("y", g.y + 34 * k);
        g.r.setAttribute("opacity", s > 0.02 ? 1 : 0);
      });
      var nivel = 70 * derr;
      e.agua2.setAttribute("y", 328 - nivel); e.agua2.setAttribute("height", nivel);
      e.fim.textContent = derr >= 1 ? "o último pedaço sumiu: ainda 0 °C" : "";
    }
    return anima(monta, desenha, 6.5, 3);
  })();

  /* ---------- tc-cal-tres-fatores: três amostras aquecidas juntas de 0 a 20 °C (parando em 10 °C).
     A barra de calor de cada uma cresce: água de 1 kg dá 10 kcal em 10 °C e 20 kcal em 20 °C; 2 kg dão o dobro; 1 kg de ferro (c = 0,11) dá 1,1 kcal em 10 °C. */
  window.QuarksAnimacoes["tc-cal-tres-fatores"] = (function () {
    var LIN3 = [
      { nome: "1 kg de água", m: 1000, c: 1, cor: D },
      { nome: "2 kg de água", m: 2000, c: 1, cor: DF },
      { nome: "1 kg de ferro", m: 1000, c: 0.11, cor: FERRO }
    ];
    var X0 = 230, ESC = 12.5; // 12,5 px por kcal (40 kcal = 500 px)
    function monta(box) {
      var svg = svgBase(box, 820, 520), e = { linhas: [] };
      e.dT = txt(svg, 20, 44, "", { "font-size": 34, fill: RT, style: "font-variant-numeric:tabular-nums" });
      LIN3.forEach(function (l, i) {
        var y = 120 + i * 130;
        txt(svg, 20, y + 10, l.nome, { "font-size": 28, fill: l.cor === FERRO ? CAR : DF });
        el("rect", { x: X0, y: y - 26, width: 500, height: 44, rx: 10, fill: LILAS, stroke: LIN, "stroke-width": 2 }, svg);
        var b = el("rect", { x: X0, y: y - 26, width: 0, height: 44, rx: 10, fill: l.cor === FERRO ? "#9C93C4" : AM }, svg);
        var q = txt(svg, X0, y + 62, "", { "font-size": 28, style: "font-variant-numeric:tabular-nums" });
        e.linhas.push({ l: l, b: b, q: q });
      });
      txt(svg, 20, 505, "barra = calor recebido", { fill: CINZA, "font-size": 24, "font-weight": 700 });
      return e;
    }
    function desenha(e, t) {
      // 0 a 3 s: de 0 a 10 °C; 3 a 4,5 s: parado em 10 °C; 4,5 a 7,5 s: de 10 a 20 °C
      var dT = t < 3 ? 10 * suave(t / 3) : t < 4.5 ? 10 : 10 + 10 * suave((t - 4.5) / 3);
      e.dT.textContent = "ΔT = " + fmt(dT, 1) + " °C";
      e.linhas.forEach(function (r) {
        var Q = r.l.m * r.l.c * dT / 1000; // kcal
        r.b.setAttribute("width", Math.max(0, Q * ESC));
        r.q.textContent = "Q = " + fmt(Q, 1) + " kcal";
      });
    }
    return anima(monta, desenha, 7.5, 3.5);
  })();

  /* ---------- tc-cal-mesmo-calor: 100 g de água e 100 g de ferro no mesmo tipo de chama recebem o mesmo calor, até 1100 cal.
     A régua de ΔT da água para em 11 °C; a do ferro vai a 100 °C. */
  window.QuarksAnimacoes["tc-cal-mesmo-calor"] = (function () {
    var QMAX = 1100;
    function monta(box) {
      var svg = svgBase(box, 820, 500), e = {};
      // água (copo)
      el("path", { d: "M70 170 L84 330 L236 330 L250 170", fill: "none", stroke: CAR, "stroke-width": 6, "stroke-linejoin": "round" }, svg);
      e.agua = el("rect", { x: 79, y: 220, width: 162, height: 108, fill: AGUA }, svg);
      txt(svg, 160, 150, "100 g de água", { "text-anchor": "middle", fill: DF, "font-size": 28 });
      e.f1 = chama(svg, 160, 360, 140);
      e.t1 = termometro(svg, 320, 320, 240, 0, 110);
      // ferro (bloco)
      e.ferro = el("rect", { x: 470, y: 250, width: 150, height: 80, rx: 8, fill: FERRO, stroke: CAR, "stroke-width": 4 }, svg);
      txt(svg, 545, 150, "100 g de ferro", { "text-anchor": "middle", fill: CAR, "font-size": 28 });
      e.f2 = chama(svg, 545, 360, 140);
      e.t2 = termometro(svg, 700, 320, 240, 0, 110);
      e.d1 = txt(svg, 320, 50, "", { "text-anchor": "middle", "font-size": 28, fill: DF, style: "font-variant-numeric:tabular-nums" });
      e.d2 = txt(svg, 700, 50, "", { "text-anchor": "middle", "font-size": 28, fill: CAR, style: "font-variant-numeric:tabular-nums" });
      e.q = txt(svg, 410, 440, "", { "text-anchor": "middle", "font-size": 32, fill: RT, style: "font-variant-numeric:tabular-nums" });
      txt(svg, 410, 482, "o mesmo calor nos dois", { "text-anchor": "middle", fill: CINZA, "font-size": 24, "font-weight": 700 });
      return e;
    }
    function desenha(e, t, tt) {
      e.f1(tt); e.f2(tt);
      var Q = QMAX * suave(t / 6);
      var d1 = Q / (100 * 1), d2 = Q / (100 * 0.11);
      e.t1(d1); e.t2(d2);
      e.d1.textContent = "ΔT = " + fmt(d1) + " °C";
      e.d2.textContent = "ΔT = " + fmt(d2) + " °C";
      e.q.textContent = "Q = " + fmt(Q) + " cal";
      e.ferro.setAttribute("fill", d2 > 5 ? cor(0.25 + 0.6 * d2 / 100) : FERRO);
    }
    return anima(monta, desenha, 6, 3.5);
  })();

  /* ---------- tc-cal-grafico: reta T × t do corpo de 400 g aquecido por uma fonte de 200 cal/min (exemplo da apostila).
     O ponto anda de (0; 20 °C) a (10 min; 40 °C) e o contador soma Q = 200 · t. A reta tracejada, mais inclinada,
     mostra um corpo de capacidade térmica menor na mesma fonte. */
  window.QuarksAnimacoes["tc-cal-grafico"] = (function () {
    var OX = 90, OY = 400, SX = 50, SY = 6.4; // 50 px por minuto, 6,4 px por °C
    function px(t) { return OX + t * SX; }
    function py(T) { return OY - T * SY; }
    function monta(box) {
      var svg = svgBase(box, 760, 500), e = {};
      for (var k = 0; k <= 12; k += 2) el("line", { x1: px(k), y1: py(0), x2: px(k), y2: py(55), stroke: "#E4E0F2", "stroke-width": 2 }, svg);
      for (var T = 10; T <= 50; T += 10) el("line", { x1: OX, y1: py(T), x2: px(12.4), y2: py(T), stroke: "#E4E0F2", "stroke-width": 2 }, svg);
      el("path", { d: "M" + OX + " " + OY + " L" + px(12.6) + " " + OY + " M" + OX + " " + OY + " L" + OX + " " + py(57), stroke: CAR, "stroke-width": 3, fill: "none" }, svg);
      for (k = 0; k <= 12; k += 2) txt(svg, px(k), OY + 30, String(k), { "text-anchor": "middle", "font-size": 22, "font-weight": 700 });
      for (T = 0; T <= 50; T += 10) txt(svg, OX - 12, py(T) + 7, String(T), { "text-anchor": "end", "font-size": 22, "font-weight": 700 });
      txt(svg, OX + 10, py(57) + 6, "T (°C)", { "font-size": 22 });
      txt(svg, px(12.6), OY - 14, "t (min)", { "text-anchor": "end", "font-size": 22 });
      e.ghost = el("line", { x1: px(0), y1: py(20), x2: px(0), y2: py(20), stroke: "#9C93C4", "stroke-width": 4, "stroke-dasharray": "10 8" }, svg);
      e.ghostTxt = txt(svg, px(4.6), py(52), "", { fill: "#7A70B0", "font-size": 22, "font-weight": 700 });
      e.reta = el("line", { x1: px(0), y1: py(20), x2: px(0), y2: py(20), stroke: D, "stroke-width": 6, "stroke-linecap": "round" }, svg);
      e.gx = el("line", { stroke: "#8F8AA6", "stroke-width": 2, "stroke-dasharray": "6 5" }, svg);
      e.gy = el("line", { stroke: "#8F8AA6", "stroke-width": 2, "stroke-dasharray": "6 5" }, svg);
      e.pt = el("circle", { r: 10, fill: DF, stroke: "#fff", "stroke-width": 3 }, svg);
      e.q = txt(svg, 400, 492, "", { "text-anchor": "middle", "font-size": 28, fill: RT, style: "font-variant-numeric:tabular-nums" });
      return e;
    }
    function desenha(e, t) {
      var u = suave(t / 6), tm = 10 * u, T = 20 + 2 * tm;
      e.reta.setAttribute("x2", px(tm)); e.reta.setAttribute("y2", py(T));
      e.pt.setAttribute("cx", px(tm)); e.pt.setAttribute("cy", py(T));
      e.gx.setAttribute("x1", px(tm)); e.gx.setAttribute("y1", py(T)); e.gx.setAttribute("x2", px(tm)); e.gx.setAttribute("y2", py(0));
      e.gy.setAttribute("x1", OX); e.gy.setAttribute("y1", py(T)); e.gy.setAttribute("x2", px(tm)); e.gy.setAttribute("y2", py(T));
      e.q.textContent = "t = " + fmt(tm, 1) + " min   Q = 200 · t = " + fmt(200 * tm) + " cal   T = " + fmt(T, 1) + " °C";
      var v = suave((t - 6.3) / 1.5), tg = 6 * v; // corpo de capacidade menor: a reta sobe mais depressa
      e.ghost.setAttribute("x2", px(tg)); e.ghost.setAttribute("y2", py(20 + 5 * tg));
      e.ghostTxt.textContent = v > 0.95 ? "C menor: reta mais inclinada" : "";
    }
    return anima(monta, desenha, 8, 3.5);
  })();

  /* ---------- tc-cal-joule: aparelho de Joule. Dois pesos descem devagar, as cordas giram o eixo, as pás agitam a água
     (recipiente isolado) e o termômetro sobe um pouco. A energia potencial dos pesos vira calor na água. */
  window.QuarksAnimacoes["tc-cal-joule"] = (function () {
    var DESCE = 150;
    function monta(box) {
      var svg = svgBase(box, 820, 500), e = {};
      // recipiente isolado com água
      el("rect", { x: 250, y: 200, width: 320, height: 250, rx: 16, fill: "#E8E3F7", stroke: CAR, "stroke-width": 5 }, svg);
      el("rect", { x: 268, y: 236, width: 284, height: 198, rx: 8, fill: AGUA }, svg);
      txt(svg, 410, 476, "recipiente isolado com água", { "text-anchor": "middle", fill: CINZA, "font-size": 22, "font-weight": 700 });
      // eixo e pás
      el("line", { x1: 410, y1: 70, x2: 410, y2: 420, stroke: CAR, "stroke-width": 7 }, svg);
      e.pas = [];
      for (var i = 0; i < 3; i++) e.pas.push(el("rect", { x: 330, y: 270 + i * 50, width: 160, height: 18, rx: 4, fill: ROXO }, svg));
      // tambor e cordas até as polias
      el("rect", { x: 380, y: 90, width: 60, height: 40, rx: 8, fill: "#9C93C4", stroke: CAR, "stroke-width": 3 }, svg);
      e.marca = el("line", { x1: 380, y1: 110, x2: 440, y2: 110, stroke: CAR, "stroke-width": 3 }, svg);
      el("line", { x1: 380, y1: 100, x2: 110, y2: 100, stroke: CAR, "stroke-width": 3 }, svg);
      el("line", { x1: 440, y1: 100, x2: 710, y2: 100, stroke: CAR, "stroke-width": 3 }, svg);
      e.rodas = [];
      [[100, 116], [720, 116]].forEach(function (p) {
        el("circle", { cx: p[0], cy: p[1], r: 18, fill: "#fff", stroke: CAR, "stroke-width": 4 }, svg);
        e.rodas.push(el("line", { x1: p[0] - 14, y1: p[1], x2: p[0] + 14, y2: p[1], stroke: CAR, "stroke-width": 3 }, svg));
      });
      e.cordas = [el("line", { x1: 82, y1: 116, x2: 82, y2: 200, stroke: CAR, "stroke-width": 3 }, svg), el("line", { x1: 738, y1: 116, x2: 738, y2: 200, stroke: CAR, "stroke-width": 3 }, svg)];
      e.pesos = [el("rect", { x: 52, y: 200, width: 60, height: 70, rx: 8, fill: FERRO }, svg), el("rect", { x: 708, y: 200, width: 60, height: 70, rx: 8, fill: FERRO }, svg)];
      e.setas = [el("path", { d: "", fill: DF }, svg), el("path", { d: "", fill: DF }, svg)];
      e.tm = termometro(svg, 610, 400, 220, 0, 10);
      e.leg = txt(svg, 410, 40, "", { "text-anchor": "middle", fill: RT, "font-size": 26 });
      return e;
    }
    function desenha(e, t) {
      var u = Math.min(1, t / 7), y = 200 + DESCE * u, ang = u * 6 * Math.PI * 2;
      e.pesos.forEach(function (p) { p.setAttribute("y", y); });
      e.cordas.forEach(function (c) { c.setAttribute("y2", y); });
      e.setas.forEach(function (s, i) {
        var x = i ? 738 : 82, yy = y + 90;
        s.setAttribute("d", u < 1 ? "M" + (x - 12) + " " + yy + " L" + (x + 12) + " " + yy + " L" + x + " " + (yy + 18) + " Z" : "");
      });
      e.rodas.forEach(function (r, i) { r.setAttribute("transform", "rotate(" + (ang * 57.3 * (i ? 1 : -1)) + " " + (i ? 720 : 100) + " 116)"); });
      e.pas.forEach(function (p, i) {
        var s = Math.cos(ang + i * 1.1); // a pá gira: vista de lado, a largura aparente muda
        var w = 160 * Math.abs(s) + 8;
        p.setAttribute("x", 410 - w / 2); p.setAttribute("width", w);
        p.setAttribute("fill", s > 0 ? ROXO : RT);
      });
      e.marca.setAttribute("y1", 110 + 14 * Math.sin(ang)); e.marca.setAttribute("y2", 110 - 14 * Math.sin(ang));
      e.tm(1.5 + 5 * u);
      e.leg.textContent = u < 1 ? "os pesos descem: as pás agitam a água" : "a água esquentou um pouco";
    }
    return anima(monta, desenha, 7, 3);
  })();

  /* ---------- tc-cal-mistura: na bacia isolada, 200 g de água a 80 °C e 300 g a 20 °C. As bolinhas de calor passam
     da água quente para a fria; as temperaturas se aproximam até 44 °C e os contadores mostram 7200 cal cedidas e recebidas. */
  window.QuarksAnimacoes["tc-cal-mistura"] = (function () {
    var NB = 9;
    function monta(box) {
      var svg = svgBase(box, 820, 500), e = { bol: [] };
      el("path", { d: "M60 150 L90 400 L730 400 L760 150", fill: "#F7F5FD", stroke: CAR, "stroke-width": 6, "stroke-linejoin": "round" }, svg);
      e.q = el("path", { d: "M68 200 L93 396 L330 396 L330 200 Z", fill: cor(1) }, svg);
      e.f = el("path", { d: "M330 200 L330 396 L727 396 L752 200 Z", fill: cor(0) }, svg);
      e.div = el("line", { x1: 330, y1: 200, x2: 330, y2: 396, stroke: "#fff", "stroke-width": 3, "stroke-dasharray": "8 8" }, svg);
      txt(svg, 200, 252, "200 g", { "text-anchor": "middle", fill: "#fff", "font-size": 30 });
      txt(svg, 540, 252, "300 g", { "text-anchor": "middle", fill: "#fff", "font-size": 30 });
      e.tq = txt(svg, 200, 300, "", { "text-anchor": "middle", fill: "#fff", "font-size": 34, style: "font-variant-numeric:tabular-nums" });
      e.tf = txt(svg, 540, 300, "", { "text-anchor": "middle", fill: "#fff", "font-size": 34, style: "font-variant-numeric:tabular-nums" });
      for (var i = 0; i < NB; i++) e.bol.push(el("circle", { r: 9, fill: AM, stroke: "#fff", "stroke-width": 2, opacity: 0 }, svg));
      e.cq = txt(svg, 200, 456, "", { "text-anchor": "middle", fill: "#B5301C", "font-size": 28, style: "font-variant-numeric:tabular-nums" });
      e.cf = txt(svg, 560, 456, "", { "text-anchor": "middle", fill: "#2F6FB8", "font-size": 28, style: "font-variant-numeric:tabular-nums" });
      e.eq = txt(svg, 410, 110, "", { "text-anchor": "middle", fill: RT, "font-size": 30 });
      return e;
    }
    function desenha(e, t, tt) {
      var u = suave(t / 6.5);
      var Tq = 80 - 36 * u, Tf = 20 + 24 * u, Q = 7200 * u;
      e.q.setAttribute("fill", cor((Tq - 10) / 75));
      e.f.setAttribute("fill", cor((Tf - 10) / 75));
      e.tq.textContent = fmt(Tq, 1) + " °C"; e.tf.textContent = fmt(Tf, 1) + " °C";
      e.cq.textContent = "cedeu " + fmt(Q) + " cal";
      e.cf.textContent = "recebeu " + fmt(Q) + " cal";
      e.div.setAttribute("opacity", 1 - u);
      e.bol.forEach(function (b, i) {
        var f = (((tt || 0) * 0.45 + i / NB) % 1), ativo = u < 0.97;
        b.setAttribute("cx", 230 + f * 260); b.setAttribute("cy", 345 + 18 * Math.sin(f * Math.PI * 2 + i));
        b.setAttribute("opacity", ativo ? Math.sin(f * Math.PI) : 0);
      });
      e.eq.textContent = u >= 0.999 ? "equilíbrio: as duas a 44 °C" : "a quente cede, a fria recebe";
    }
    return anima(monta, desenha, 6.5, 3.5);
  })();

  document.addEventListener("DOMContentLoaded", function () {
    ["tc-cal-sensivel-latente", "tc-cal-tres-fatores", "tc-cal-mesmo-calor", "tc-cal-grafico", "tc-cal-joule", "tc-cal-mistura"].forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
