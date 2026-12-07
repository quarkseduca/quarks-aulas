/* Animações das partes de Gases (Química, PISM II): modelo de partículas, barômetro, transformações,
   equação geral, misturas gasosas, densidade e lei de Graham.
   Todos os nomes começam por "gs-". Só rodam na tela aberta, depois do clique que mostra a figura,
   e ficam paradas no estado final quando o sistema pede menos movimento (prefers-reduced-motion).
   As partículas são um desenho do modelo (poucas bolinhas no lugar de bilhões de moléculas); os números
   escritos são os dos exemplos da apostila (5.5 Gases): tabela de Boyle 12 L → 3 L; lata de spray 3 atm,
   300 K → 400 K; balão 10 L, 1 atm, 300 K → 16 L, 0,5 atm, 240 K; válvula 2,0 L de O2 a 6,0 atm + 3,0 L de N2
   a 1,0 atm → 2,4 + 0,6 = 3,0 atm; 2 mol de O2 + 6 mol de He a 4 atm → 1 + 3 atm; tubo de 100 cm com NH3 e HCl; H2 × O2 com razão 4 das velocidades.
   Funções de apoio adaptadas de aulas/fisica/pism2/animacoes-gases.js (gt-gas-), sem mudar aquele arquivo. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var ROXO = "#6551D1", RT = "#3F2FA0", AM = "#FFD10C", CAR = "#292B2C", CINZA = "#5E5A70", LIN = "#DCD6F3", LILAS = "#F1EEFD";
  var VERDE = "#14864E", QUENTE = "#E4572E", GAS = "#7FB8E6", GASB = "#2F6FA6", METAL = "#8F8AA6", HG = "#A9A6B8";
  var OXI = "#E4572E", NIT = "#7FB8E6";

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
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  /* posição de uma bolinha que vai e volta entre 0 e w (choque elástico com as paredes) */
  function tri(s, w) { var m = ((s % (2 * w)) + 2 * w) % (2 * w); return m < w ? m : 2 * w - m; }
  function sorteio(sem) { var x = sem; return function () { x = (x * 16807) % 2147483647; return (x % 10000) / 10000; }; }
  function particulas(n, sem) {
    var r = sorteio(sem), l = [];
    for (var i = 0; i < n; i++) {
      var a = r() * 6.283;
      l.push({ x: r(), y: r(), vx: Math.cos(a), vy: Math.sin(a), v: 0.75 + 0.5 * r() });
    }
    return l;
  }
  /* Laço com ida e volta: desenha(estado, u, t) com u de 0 a DUR (parado PAUSA no fim e no começo) e t contínuo. */
  function anima(monta, desenha, DUR, PAUSA) {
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
  /* Laço contínuo (sem ida e volta): desenha(estado, t). */
  function continuo(monta, desenha, tFinal) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, tFinal || 0); return; }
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
  function eixos(g, x0, y0, w, h, rx, ry) {
    el("line", { x1: x0, y1: y0, x2: x0 + w, y2: y0, stroke: CAR, "stroke-width": 3 }, g);
    el("line", { x1: x0, y1: y0, x2: x0, y2: y0 - h, stroke: CAR, "stroke-width": 3 }, g);
    el("path", { d: "M" + (x0 + w + 12) + " " + y0 + " l-14 -7 v14 z", fill: CAR }, g);
    el("path", { d: "M" + x0 + " " + (y0 - h - 12) + " l-7 14 h14 z", fill: CAR }, g);
    txt(g, x0 + w, y0 - 14, rx, { "font-size": 26, "text-anchor": "end", fill: CINZA });
    txt(g, x0 + 16, y0 - h + 6, ry, { "font-size": 26, "text-anchor": "start", fill: CINZA });
  }
  function bolinhas(svg, n, r, cor, borda) {
    var l = [];
    for (var i = 0; i < n; i++) l.push(el("circle", { r: r, fill: cor, stroke: borda, "stroke-width": 2 }, svg));
    return l;
  }
  function move(lista, bolas, x, y, w, h, r, vel, t) {
    lista.forEach(function (q, i) {
      var px = x + r + tri(q.x * 500 + q.vx * q.v * vel * t, Math.max(2, w - 2 * r));
      var py = y + r + tri(q.y * 400 + q.vy * q.v * vel * t, Math.max(2, h - 2 * r));
      bolas[i].setAttribute("cx", px.toFixed(1)); bolas[i].setAttribute("cy", py.toFixed(1));
    });
  }

  /* ---------- gs-modelo: gás num recipiente fechado. As partículas andam em linha reta e batem nas paredes;
     cada choque acende um risco amarelo na parede (a pressão é o efeito desses choques). */
  window.QuarksAnimacoes["gs-modelo"] = (function () {
    var P = particulas(12, 5), X = 30, Y = 30, W = 560, H = 380, R = 11, VEL = 130;
    function monta(box) {
      var svg = svgBase(box, 620, 440), e = {};
      el("rect", { x: X, y: Y, width: W, height: H, rx: 18, fill: LILAS, stroke: CAR, "stroke-width": 5 }, svg);
      e.risco = [];
      for (var k = 0; k < 4; k++) e.risco.push(el("rect", { fill: AM, opacity: 0, rx: 4 }, svg));
      e.bolas = bolinhas(svg, P.length, R, GAS, GASB);
      return e;
    }
    function desenha(e, t) {
      move(P, e.bolas, X, Y, W, H, R, VEL, t);
      /* acende a parede onde há bolinha encostando */
      var lados = [0, 0, 0, 0];
      e.bolas.forEach(function (b) {
        var cx = +b.getAttribute("cx"), cy = +b.getAttribute("cy");
        if (cx - X < R + 4) lados[0] = cy; if (X + W - cx < R + 4) lados[1] = cy;
        if (cy - Y < R + 4) lados[2] = cx; if (Y + H - cy < R + 4) lados[3] = cx;
      });
      var at = [[X - 6, lados[0] - 26, 10, 52], [X + W - 4, lados[1] - 26, 10, 52], [lados[2] - 26, Y - 6, 52, 10], [lados[3] - 26, Y + H - 4, 52, 10]];
      e.risco.forEach(function (r, i) {
        r.setAttribute("x", at[i][0]); r.setAttribute("y", at[i][1]); r.setAttribute("width", at[i][2]); r.setAttribute("height", at[i][3]);
        r.setAttribute("opacity", lados[i] ? 1 : 0);
      });
    }
    return continuo(monta, desenha, 2.3);
  })();

  /* ---------- gs-barometro: o tubo cheio de mercúrio é virado na cuba; a coluna desce e para a 760 mm. */
  window.QuarksAnimacoes["gs-barometro"] = (function () {
    var TX = 190, TW = 50, TOPO = 40, BASE = 420, ESC = 0.36; /* 760 mm → 274 px; tubo de ~1000 mm (360 px) */
    function monta(box) {
      var svg = svgBase(box, 560, 520), e = {};
      /* cuba */
      el("path", { d: "M60 380 V470 H500 V380", fill: "none", stroke: CAR, "stroke-width": 5 }, svg);
      el("rect", { x: 63, y: 410, width: 434, height: 57, fill: HG }, svg);
      /* tubo */
      e.hg = el("rect", { x: TX + 3, width: TW - 6, fill: HG }, svg);
      el("path", { d: "M" + TX + " " + BASE + " V" + (TOPO + 20) + " a" + TW / 2 + " " + TW / 2 + " 0 0 1 " + TW + " 0 V" + BASE, fill: "none", stroke: CAR, "stroke-width": 5 }, svg);
      e.vacuo = txt(svg, TX + TW + 16, TOPO + 50, "vácuo", { "font-size": 24, fill: CINZA, opacity: 0 });
      /* setas do ar */
      e.ar = el("g", { opacity: 0 }, svg);
      [330, 420].forEach(function (x) {
        el("path", { d: "M" + x + " 300 V395", stroke: ROXO, "stroke-width": 6, "stroke-linecap": "round" }, e.ar);
        el("path", { d: "M" + (x - 12) + " 385 L" + x + " 405 L" + (x + 12) + " 385 z", fill: ROXO }, e.ar);
      });
      txt(e.ar, 375, 285, "pressão do ar", { "font-size": 24, fill: ROXO, "text-anchor": "middle" });
      /* régua */
      e.regua = el("g", { opacity: 0 }, svg);
      var yTopo = 410 - 760 * ESC;
      el("line", { x1: TX - 30, y1: 410, x2: TX - 30, y2: yTopo, stroke: VERDE, "stroke-width": 4 }, e.regua);
      el("line", { x1: TX - 42, y1: yTopo, x2: TX - 18, y2: yTopo, stroke: VERDE, "stroke-width": 4 }, e.regua);
      el("line", { x1: TX - 42, y1: 410, x2: TX - 18, y2: 410, stroke: VERDE, "stroke-width": 4 }, e.regua);
      txt(e.regua, TX - 46, (410 + yTopo) / 2 + 10, "760 mm", { "font-size": 26, fill: VERDE, "text-anchor": "end" });
      return e;
    }
    function desenha(e, u) {
      var f = suave((u - 0.6) / 3), alto = 410 - (BASE - TOPO + 40) * (1 - f) - 760 * ESC * f;
      alto = Math.max(TOPO - 5, alto);
      e.hg.setAttribute("y", alto); e.hg.setAttribute("height", 467 - alto);
      e.vacuo.setAttribute("opacity", f > 0.8 ? 1 : 0);
      e.ar.setAttribute("opacity", f > 0.5 ? 1 : 0);
      e.regua.setAttribute("opacity", f > 0.95 ? 1 : 0);
    }
    var a = anima(monta, desenha, 4, 3);
    return a;
  })();

  /* ---------- gs-boyle: a seringa tampada com a amostra da tabela da apostila (1 atm, 12 L) é comprimida até 3 L.
     A pressão vai a 4 atm, o produto P·V fica 12 e o ponto anda sobre a isoterma. */
  window.QuarksAnimacoes["gs-boyle"] = (function () {
    var X0 = 30, Y0 = 70, H = 150, LMAX = 288; /* 12 L = 288 px */
    var PTS = particulas(12, 7);
    function monta(box) {
      var svg = svgBase(box, 900, 520), e = {};
      el("rect", { x: X0, y: Y0, width: LMAX + 50, height: H, rx: 10, fill: "#fff", stroke: CAR, "stroke-width": 5 }, svg);
      el("rect", { x: X0 - 22, y: Y0 + H / 2 - 18, width: 26, height: 36, rx: 6, fill: CAR }, svg);
      txt(svg, X0 - 10, Y0 - 16, "saída tampada", { "font-size": 22, fill: CINZA });
      e.gas = el("rect", { x: X0 + 3, y: Y0 + 3, width: LMAX, height: H - 6, fill: LILAS }, svg);
      e.bolas = bolinhas(svg, PTS.length, 9, GAS, GASB);
      e.embolo = el("g", {}, svg);
      el("rect", { x: 0, y: Y0 + 4, width: 16, height: H - 8, fill: METAL, stroke: CAR, "stroke-width": 3 }, e.embolo);
      el("rect", { x: 16, y: Y0 + H / 2 - 9, width: 200, height: 18, fill: METAL, stroke: CAR, "stroke-width": 3 }, e.embolo);
      el("rect", { x: 210, y: Y0 + 10, width: 18, height: H - 20, rx: 5, fill: METAL, stroke: CAR, "stroke-width": 3 }, e.embolo);
      e.v = txt(svg, X0, Y0 + H + 56, "", { "font-size": 34, style: "font-variant-numeric:tabular-nums" });
      e.p = txt(svg, X0 + 210, Y0 + H + 56, "", { "font-size": 34, fill: RT, style: "font-variant-numeric:tabular-nums" });
      e.pv = txt(svg, X0, Y0 + H + 104, "", { "font-size": 30, fill: VERDE, style: "font-variant-numeric:tabular-nums" });
      txt(svg, X0, Y0 + H + 146, "T constante", { "font-size": 26, fill: CINZA });
      var g = el("g", {}, svg), gx = 600, gy = 470, gw = 270, gh = 380;
      eixos(g, gx, gy, gw, gh, "V (L)", "P (atm)");
      var sx = function (V) { return gx + V * 19; }, sy = function (p) { return gy - p * 80; };
      var d = "";
      for (var V = 2.7; V <= 13.5; V += 0.1) d += (d ? " L" : "M") + sx(V).toFixed(1) + " " + sy(12 / V).toFixed(1);
      el("path", { d: d, fill: "none", stroke: ROXO, "stroke-width": 4 }, g);
      [[12, 1], [6, 2], [4, 3], [3, 4]].forEach(function (q) {
        el("circle", { cx: sx(q[0]), cy: sy(q[1]), r: 5, fill: ROXO }, g);
        if (q[0] !== 4) txt(g, sx(q[0]), gy + 30, String(q[0]), { "font-size": 22, "text-anchor": "middle", fill: CINZA });
        txt(g, gx - 10, sy(q[1]) + 8, String(q[1]), { "font-size": 22, "text-anchor": "end", fill: CINZA });
      });
      txt(g, sx(10), sy(12 / 10) - 30, "isoterma", { "font-size": 24, fill: ROXO, "text-anchor": "middle" });
      e.ponto = el("circle", { r: 11, fill: AM, stroke: CAR, "stroke-width": 3 }, g);
      e.sx = sx; e.sy = sy;
      return e;
    }
    function desenha(e, u, t) {
      var V = 12 - 9 * suave((u - 0.5) / 4.5), p = 12 / V, L = LMAX * V / 12;
      e.gas.setAttribute("width", L);
      e.embolo.setAttribute("transform", "translate(" + (X0 + 3 + L) + " 0)");
      move(PTS, e.bolas, X0 + 4, Y0 + 4, L - 2, H - 8, 9, 140, t);
      e.v.textContent = "V = " + fmt(V, 1) + " L";
      e.p.textContent = "P = " + fmt(p, 2) + " atm";
      e.pv.textContent = "P · V = " + fmt(p * V, 0) + " atm·L";
      e.ponto.setAttribute("cx", e.sx(V)); e.ponto.setAttribute("cy", e.sy(p));
    }
    return anima(monta, desenha, 5, 2.5);
  })();

  /* ---------- gs-isobarica-isocorica: o mesmo aquecimento de 300 K (27 °C) a 400 K (127 °C).
     À esquerda, êmbolo livre (isobárica): 3 L viram 4 L. À direita, lata rígida (isocórica, o exemplo da apostila):
     3 atm viram 4 atm. As bolinhas andam mais depressa quando a temperatura sobe. */
  window.QuarksAnimacoes["gs-isobarica-isocorica"] = (function () {
    var PA = particulas(10, 11), PB = particulas(10, 23);
    var W = 200, HB = 180, YF = 390;
    function monta(box) {
      var svg = svgBase(box, 820, 560), e = {};
      /* esquerda: cilindro com êmbolo livre */
      var xa = 60;
      el("path", { d: "M" + xa + " 70 V" + YF + " H" + (xa + W) + " V70", fill: "none", stroke: CAR, "stroke-width": 5 }, svg);
      e.gasA = el("rect", { x: xa + 3, width: W - 6, fill: LILAS }, svg);
      e.bA = bolinhas(svg, PA.length, 8, GAS, GASB);
      e.emb = el("g", {}, svg);
      el("rect", { x: xa + 4, y: -14, width: W - 8, height: 18, fill: METAL, stroke: CAR, "stroke-width": 3 }, e.emb);
      el("rect", { x: xa + W / 2 - 8, y: -60, width: 16, height: 50, fill: METAL, stroke: CAR, "stroke-width": 3 }, e.emb);
      txt(svg, xa + W / 2, 34, "êmbolo livre", { "text-anchor": "middle", "font-size": 28, fill: RT });
      e.lA1 = txt(svg, xa + W / 2, YF + 100, "", { "text-anchor": "middle", "font-size": 30, style: "font-variant-numeric:tabular-nums" });
      e.lA2 = txt(svg, xa + W / 2, YF + 138, "P fixa", { "text-anchor": "middle", "font-size": 28, fill: VERDE });
      /* direita: lata rígida */
      var xb = 520;
      el("rect", { x: xb, y: YF - HB - 10, width: W, height: HB + 10, rx: 22, fill: LILAS, stroke: CAR, "stroke-width": 6 }, svg);
      el("rect", { x: xb + W / 2 - 22, y: YF - HB - 38, width: 44, height: 30, rx: 6, fill: METAL, stroke: CAR, "stroke-width": 3 }, svg);
      e.bB = bolinhas(svg, PB.length, 8, GAS, GASB);
      txt(svg, xb + W / 2, 34, "lata rígida", { "text-anchor": "middle", "font-size": 28, fill: RT });
      e.lB1 = txt(svg, xb + W / 2, YF + 100, "", { "text-anchor": "middle", "font-size": 30, style: "font-variant-numeric:tabular-nums" });
      e.lB2 = txt(svg, xb + W / 2, YF + 138, "V fixo", { "text-anchor": "middle", "font-size": 28, fill: VERDE });
      e.chamas = [xa, xb].map(function (x) {
        var g = el("g", {}, svg);
        for (var k = 0; k < 3; k++) el("path", { d: "M" + (x + 50 + k * 50) + " " + (YF + 56) + " q-14 -20 0 -40 q14 20 0 40 z", fill: QUENTE }, g);
        return g;
      });
      e.t = txt(svg, 410, 250, "", { "text-anchor": "middle", "font-size": 34, fill: QUENTE, style: "font-variant-numeric:tabular-nums" });
      e.tc = txt(svg, 410, 292, "", { "text-anchor": "middle", "font-size": 26, fill: CINZA, style: "font-variant-numeric:tabular-nums" });
      e.xa = xa; e.xb = xb;
      return e;
    }
    function desenha(e, u, t) {
      var f = suave((u - 0.5) / 4), T = 300 + 100 * f, vel = 120 * Math.sqrt(T / 300);
      var hA = 135 * T / 300; /* 3 L = 135 px; 4 L = 180 px */
      e.gasA.setAttribute("y", YF - hA); e.gasA.setAttribute("height", hA - 3);
      e.emb.setAttribute("transform", "translate(0 " + (YF - hA) + ")");
      move(PA, e.bA, e.xa + 4, YF - hA + 4, W - 8, hA - 8, 8, vel, t);
      move(PB, e.bB, e.xb + 6, YF - HB - 4, W - 12, HB - 2, 8, vel, t);
      e.chamas.forEach(function (c) { c.setAttribute("opacity", f > 0.02 ? 0.65 + 0.35 * Math.abs(Math.sin(t * 5)) : 0); });
      e.lA1.textContent = "V = " + fmt(3 * T / 300, 2) + " L";
      e.lB1.textContent = "P = " + fmt(3 * T / 300, 2) + " atm";
      e.t.textContent = "T = " + fmt(T, 0) + " K";
      e.tc.textContent = "(" + fmt(T - 273, 0) + " °C)";
    }
    return anima(monta, desenha, 5, 2.5);
  })();

  /* ---------- gs-balao: o balão meteorológico da apostila sobe. Sai com 10 L a 1 atm e 300 K;
     lá em cima, 0,5 atm e 240 K: 16 L. O balão cresce, o céu escurece e os números acompanham. */
  window.QuarksAnimacoes["gs-balao"] = (function () {
    function monta(box) {
      var svg = svgBase(box, 820, 560), e = {};
      e.ceu = el("rect", { x: 0, y: 0, width: 470, height: 560, rx: 26, fill: "#E8F1FB" }, svg);
      e.chao = el("rect", { x: 0, y: 520, width: 470, height: 40, fill: "#BFE3C8" }, svg);
      e.g = el("g", {}, svg);
      e.corpo = el("circle", { cx: 0, cy: 0, fill: "#fff", stroke: ROXO, "stroke-width": 5 }, e.g);
      e.fio = el("path", { d: "", stroke: CAR, "stroke-width": 3, fill: "none" }, e.g);
      e.caixa = el("rect", { x: -18, width: 36, height: 26, rx: 4, fill: METAL, stroke: CAR, "stroke-width": 3 }, e.g);
      var x0 = 510;
      e.P = txt(svg, x0, 140, "", { "font-size": 34, fill: RT, style: "font-variant-numeric:tabular-nums" });
      e.T = txt(svg, x0, 200, "", { "font-size": 34, fill: QUENTE, style: "font-variant-numeric:tabular-nums" });
      e.V = txt(svg, x0, 260, "", { "font-size": 34, style: "font-variant-numeric:tabular-nums" });
      e.c = txt(svg, x0, 330, "", { "font-size": 30, fill: VERDE, style: "font-variant-numeric:tabular-nums" });
      txt(svg, x0, 380, "a mesma massa de gás", { "font-size": 24, fill: CINZA });
      return e;
    }
    function desenha(e, u) {
      var f = suave((u - 0.5) / 4.5);
      var P = 1 - 0.5 * f, T = 300 - 60 * f, V = P > 0 ? (1 * 10 / 300) * T / P : 0;
      var r = 70 * Math.pow(V / 10, 1 / 3), y = 430 - 300 * f;
      e.g.setAttribute("transform", "translate(235 " + y.toFixed(1) + ")");
      e.corpo.setAttribute("r", r.toFixed(1));
      e.fio.setAttribute("d", "M0 " + r.toFixed(1) + " V" + (r + 40).toFixed(1));
      e.caixa.setAttribute("y", (r + 40).toFixed(1));
      var cor = Math.round(232 - 70 * f), cor2 = Math.round(241 - 50 * f);
      e.ceu.setAttribute("fill", "rgb(" + Math.round(cor - 10 * f) + "," + cor2 + "," + 251 + ")");
      e.chao.setAttribute("y", 520 + 60 * f);
      e.P.textContent = "P = " + fmt(P, 2) + " atm";
      e.T.textContent = "T = " + fmt(T, 0) + " K";
      e.V.textContent = "V = " + fmt(V, 1) + " L";
      e.c.textContent = "P·V/T = " + fmt(P * V / T, 4);
    }
    return anima(monta, desenha, 5, 2.5);
  })();

  /* ---------- gs-clapeyron: com P e T fixos, o volume acompanha o número de mols.
     O êmbolo livre sobe a cada mol que entra: 1, 2 e 3 mol (24,6 L por mol a 300 K e 1 atm). */
  window.QuarksAnimacoes["gs-clapeyron"] = (function () {
    var P = particulas(15, 17), X = 120, W = 260, YF = 470, HMOL = 110;
    function monta(box) {
      var svg = svgBase(box, 820, 520), e = {};
      el("path", { d: "M" + X + " 60 V" + YF + " H" + (X + W) + " V60", fill: "none", stroke: CAR, "stroke-width": 5 }, svg);
      e.gas = el("rect", { x: X + 3, width: W - 6, fill: LILAS }, svg);
      e.bolas = bolinhas(svg, P.length, 9, GAS, GASB);
      e.emb = el("g", {}, svg);
      el("rect", { x: X + 4, y: -14, width: W - 8, height: 18, fill: METAL, stroke: CAR, "stroke-width": 3 }, e.emb);
      var x0 = 450;
      e.n = txt(svg, x0, 200, "", { "font-size": 36, fill: RT, style: "font-variant-numeric:tabular-nums" });
      e.v = txt(svg, x0, 260, "", { "font-size": 36, style: "font-variant-numeric:tabular-nums" });
      txt(svg, x0, 320, "P = 1 atm e T = 300 K", { "font-size": 26, fill: VERDE });
      txt(svg, x0, 360, "cada 5 bolinhas: 1 mol", { "font-size": 22, fill: CINZA, "font-weight": 700 });
      return e;
    }
    function desenha(e, u, t) {
      var n = 1 + 2 * suave((u - 0.5) / 4.5), h = HMOL * n, vis = Math.round(5 * n);
      e.gas.setAttribute("y", YF - h); e.gas.setAttribute("height", h - 3);
      e.emb.setAttribute("transform", "translate(0 " + (YF - h) + ")");
      move(P, e.bolas, X + 4, YF - h + 4, W - 8, h - 8, 9, 130, t);
      e.bolas.forEach(function (b, i) { b.setAttribute("opacity", i < vis ? 1 : 0); });
      e.n.textContent = "n = " + fmt(n, 1) + " mol";
      e.v.textContent = "V = " + fmt(24.6 * n, 1) + " L";
    }
    return anima(monta, desenha, 5, 2.5);
  })();

  /* ---------- gs-mistura: o exemplo "Abrindo a válvula". Frasco A com 2,0 L de O2 a 6,0 atm (12 bolinhas) e
     frasco B com 3,0 L de N2 a 1,0 atm (3 bolinhas), na mesma temperatura. A válvula abre e cada gás ocupa os 5,0 L:
     p(O2) = 2,4 atm, p(N2) = 0,6 atm e P = 3,0 atm. */
  window.QuarksAnimacoes["gs-mistura"] = (function () {
    var PO = particulas(12, 31), PN = particulas(3, 43);
    var Y = 90, H = 220, XA = 30, WA = 240, XB = 330, WB = 360, R = 10;
    function monta(box) {
      var svg = svgBase(box, 720, 520), e = {};
      el("rect", { x: XA, y: Y, width: WA, height: H, rx: 16, fill: LILAS, stroke: CAR, "stroke-width": 5 }, svg);
      el("rect", { x: XB, y: Y, width: WB, height: H, rx: 16, fill: LILAS, stroke: CAR, "stroke-width": 5 }, svg);
      el("rect", { x: XA + WA - 2, y: Y + H / 2 - 14, width: XB - XA - WA + 4, height: 28, fill: LILAS, stroke: CAR, "stroke-width": 4 }, svg);
      e.valv = el("rect", { x: (XA + WA + XB) / 2 - 8, y: Y + H / 2 - 30, width: 16, height: 60, rx: 4, fill: CAR }, svg);
      txt(svg, XA + WA / 2, Y - 22, "A: O₂, 2,0 L", { "text-anchor": "middle", "font-size": 26, fill: OXI });
      txt(svg, XB + WB / 2, Y - 22, "B: N₂, 3,0 L", { "text-anchor": "middle", "font-size": 26, fill: GASB });
      e.bO = bolinhas(svg, PO.length, R, OXI, "#9C2F14");
      e.bN = bolinhas(svg, PN.length, R, NIT, GASB);
      e.l1 = txt(svg, XA, Y + H + 60, "", { "font-size": 28, fill: OXI, style: "font-variant-numeric:tabular-nums" });
      e.l2 = txt(svg, XA + 360, Y + H + 60, "", { "font-size": 28, fill: GASB, style: "font-variant-numeric:tabular-nums" });
      e.l3 = txt(svg, XA, Y + H + 110, "", { "font-size": 30, fill: RT, style: "font-variant-numeric:tabular-nums" });
      return e;
    }
    function desenha(e, u, t) {
      var f = suave((u - 0.6) / 3.5), aberta = f > 0.01;
      e.valv.setAttribute("transform", aberta ? "rotate(" + (90 * Math.min(1, f * 4)) + " " + ((XA + WA + XB) / 2) + " " + (Y + H / 2) + ")" : "");
      /* antes: cada gás no seu frasco; depois: os dois espalhados nos dois frascos (posição interpolada) */
      function pos(lista, bolas, x0, w0, sem) {
        lista.forEach(function (q, i) {
          var ax = x0 + R + tri(q.x * 500 + q.vx * q.v * 120 * t, w0 - 2 * R);
          var bx = XA + R + tri(q.x * 700 + q.vx * q.v * 120 * t + sem, XB + WB - XA - 2 * R);
          var y = Y + R + tri(q.y * 400 + q.vy * q.v * 120 * t, H - 2 * R);
          var x = ax + (bx - ax) * f;
          /* no corredor entre os frascos, as bolinhas passam pelo meio */
          if (x > XA + WA - R && x < XB + R) y = Y + H / 2 + (y - Y - H / 2) * 0.05;
          bolas[i].setAttribute("cx", x.toFixed(1)); bolas[i].setAttribute("cy", y.toFixed(1));
        });
      }
      pos(PO, e.bO, XA, WA, 0); pos(PN, e.bN, XB, WB, 137);
      var pO = 6 - 3.6 * f, pN = 1 - 0.4 * f;
      e.l1.textContent = (f < 0.99 ? "O₂: " : "p(O₂) = ") + fmt(pO, 1) + " atm";
      e.l2.textContent = (f < 0.99 ? "N₂: " : "p(N₂) = ") + fmt(pN, 1) + " atm";
      e.l3.textContent = f > 0.99 ? "P = 2,4 + 0,6 = 3,0 atm" : "";
    }
    return anima(monta, desenha, 4.5, 3);
  })();

  /* ---------- gs-dalton: o exemplo da apostila com 2 mol de O2 e 6 mol de He a 4 atm (1 bolinha = 0,5 mol).
     Primeiro só o O2 no recipiente: a barra mostra 1 atm. Depois entra o He, que ocupa o mesmo recipiente
     inteiro: a barra ganha 3 atm em cima e a pressão total chega a 4 atm (P = p(O2) + p(He)). */
  window.QuarksAnimacoes["gs-dalton"] = (function () {
    var PO = particulas(4, 71), PH = particulas(12, 83);
    var X = 20, Y = 30, W = 420, H = 380, R = 11, BX = 540, BW = 90, BY = 410, ESC = 85;
    function monta(box) {
      var svg = svgBase(box, 760, 520), e = {};
      el("rect", { x: X, y: Y, width: W, height: H, rx: 18, fill: LILAS, stroke: CAR, "stroke-width": 5 }, svg);
      e.bO = bolinhas(svg, PO.length, R, OXI, "#9C2F14");
      e.bH = bolinhas(svg, PH.length, R, "#FFF6C2", "#B89400");
      el("line", { x1: BX - 20, y1: BY, x2: BX + BW + 20, y2: BY, stroke: CAR, "stroke-width": 3 }, svg);
      e.barO = el("rect", { x: BX, width: BW, fill: OXI, rx: 6 }, svg);
      e.barH = el("rect", { x: BX, width: BW, fill: "#FFE36E", stroke: "#B89400", "stroke-width": 2, rx: 6 }, svg);
      e.tO = txt(svg, BX + BW + 16, 0, "", { "font-size": 24, fill: OXI });
      e.tH = txt(svg, BX + BW + 16, 0, "", { "font-size": 24, fill: "#8A6E00" });
      txt(svg, X, 460, "O₂: 2 mol", { "font-size": 26, fill: OXI });
      e.leg = txt(svg, X + 170, 460, "He: 6 mol", { "font-size": 26, fill: "#8A6E00" });
      e.tot = txt(svg, X, 505, "", { "font-size": 28, fill: RT, style: "font-variant-numeric:tabular-nums" });
      return e;
    }
    function desenha(e, u, t) {
      var f = suave((u - 1) / 2.5);
      move(PO, e.bO, X + 4, Y + 4, W - 8, H - 8, R, 110, t);
      move(PH, e.bH, X + 4, Y + 4, W - 8, H - 8, R, 110, t + 3);
      e.bH.forEach(function (b, i) { b.setAttribute("opacity", f > (i + 0.5) / PH.length ? 1 : 0); });
      var pH = 3 * f, hO = 1 * ESC, hH = pH * ESC;
      e.barO.setAttribute("y", BY - hO); e.barO.setAttribute("height", hO);
      e.barH.setAttribute("y", BY - hO - hH); e.barH.setAttribute("height", Math.max(0, hH));
      e.barH.setAttribute("opacity", f > 0.01 ? 1 : 0);
      e.tO.setAttribute("y", BY - hO / 2 + 8); e.tO.textContent = "p(O₂) = 1 atm";
      e.tH.setAttribute("y", BY - hO - hH / 2 + 8); e.tH.textContent = f > 0.01 ? "p(He) = " + fmt(pH, 1) + " atm" : "";
      e.leg.setAttribute("opacity", f > 0.01 ? 1 : 0.25);
      e.tot.textContent = "P = " + fmt(1 + pH, 1) + " atm" + (f > 0.99 ? " = 1 + 3" : "");
    }
    return anima(monta, desenha, 4, 3);
  })();

  /* ---------- gs-baloes: hélio (4 g/mol) sobe e gás carbônico (44 g/mol) desce no ar (29 g/mol). */
  window.QuarksAnimacoes["gs-baloes"] = (function () {
    function balao(svg, x, cor, nome, m) {
      var g = el("g", {}, svg);
      el("ellipse", { cx: 0, cy: 0, rx: 62, ry: 74, fill: cor, stroke: CAR, "stroke-width": 4 }, g);
      el("path", { d: "M-10 74 L10 74 L0 86 z", fill: cor, stroke: CAR, "stroke-width": 3 }, g);
      el("path", { d: "M0 86 q10 20 0 40 q-10 20 0 40", fill: "none", stroke: CAR, "stroke-width": 3 }, g);
      txt(g, 0, 8, nome, { "text-anchor": "middle", "font-size": 30 });
      txt(svg, x, 540, m, { "text-anchor": "middle", "font-size": 26, fill: CINZA });
      return g;
    }
    function monta(box) {
      var svg = svgBase(box, 640, 560), e = {};
      el("rect", { x: 0, y: 0, width: 640, height: 500, rx: 26, fill: LILAS }, svg);
      el("rect", { x: 0, y: 486, width: 640, height: 14, fill: METAL }, svg);
      txt(svg, 470, 50, "ar: M ≈ 29 g/mol", { "text-anchor": "middle", "font-size": 26, fill: RT });
      e.he = balao(svg, 170, "#FFF6C2", "He", "M = 4 g/mol");
      e.co = balao(svg, 470, "#CFC7F2", "CO₂", "M = 44 g/mol");
      return e;
    }
    function desenha(e, u, t) {
      var f = suave((u - 0.5) / 4);
      e.he.setAttribute("transform", "translate(170 " + (220 - 115 * f + 3 * Math.sin(t * 1.3)).toFixed(1) + ")");
      e.co.setAttribute("transform", "translate(470 " + (220 + 100 * f).toFixed(1) + ")");
    }
    return anima(monta, desenha, 5, 3);
  })();

  /* ---------- gs-graham: tubo de 100 cm; NH3 entra pela esquerda e HCl pela direita. A amônia, mais leve, anda
     √(36,5/17) ≈ 1,47 vez mais depressa: o anel branco de NH4Cl aparece a cerca de 59 cm do lado da amônia. */
  window.QuarksAnimacoes["gs-graham"] = (function () {
    var X = 60, W = 700, Y = 150, H = 70, K = Math.sqrt(36.5 / 17), XA = X + W * K / (1 + K);
    var NA = particulas(14, 51), NH = particulas(14, 63);
    function monta(box) {
      var svg = svgBase(box, 820, 400), e = {};
      el("rect", { x: X, y: Y, width: W, height: H, rx: 34, fill: "#fff", stroke: CAR, "stroke-width": 5 }, svg);
      el("rect", { x: X - 34, y: Y - 6, width: 40, height: H + 12, rx: 10, fill: "#F4F2FB", stroke: CAR, "stroke-width": 3 }, svg);
      el("rect", { x: X + W - 6, y: Y - 6, width: 40, height: H + 12, rx: 10, fill: "#F4F2FB", stroke: CAR, "stroke-width": 3 }, svg);
      txt(svg, X, Y - 26, "NH₃ (17 g/mol)", { "font-size": 26, fill: ROXO });
      txt(svg, X + W, Y - 26, "HCl (36,5 g/mol)", { "font-size": 26, fill: VERDE, "text-anchor": "end" });
      e.bA = bolinhas(svg, NA.length, 7, ROXO, RT);
      e.bH = bolinhas(svg, NH.length, 7, "#4CC38A", VERDE);
      e.anel = el("rect", { x: XA - 12, y: Y + 3, width: 24, height: H - 6, rx: 8, fill: "#fff", stroke: CINZA, "stroke-width": 3, opacity: 0 }, svg);
      e.rot = el("g", { opacity: 0 }, svg);
      txt(e.rot, XA, Y + H + 50, "anel de NH₄Cl", { "font-size": 26, "text-anchor": "middle" });
      el("line", { x1: X, y1: Y + H + 90, x2: XA, y2: Y + H + 90, stroke: ROXO, "stroke-width": 4 }, e.rot);
      el("line", { x1: XA, y1: Y + H + 90, x2: X + W, y2: Y + H + 90, stroke: VERDE, "stroke-width": 4 }, e.rot);
      txt(e.rot, (X + XA) / 2, Y + H + 128, "≈ 59 cm", { "font-size": 26, fill: ROXO, "text-anchor": "middle" });
      txt(e.rot, (XA + X + W) / 2, Y + H + 128, "≈ 41 cm", { "font-size": 26, fill: VERDE, "text-anchor": "middle" });
      return e;
    }
    function desenha(e, u, t) {
      var f = suave((u - 0.3) / 4.2);
      var frenteA = X + (XA - X) * f, frenteH = X + W - (X + W - XA) * f;
      NA.forEach(function (q, i) {
        var x = X + 8 + tri(q.x * 300 + q.vx * 90 * t, Math.max(4, frenteA - X - 14)), y = Y + 10 + tri(q.y * 200 + q.vy * 90 * t, H - 20);
        e.bA[i].setAttribute("cx", x.toFixed(1)); e.bA[i].setAttribute("cy", y.toFixed(1));
      });
      NH.forEach(function (q, i) {
        var x = X + W - 8 - tri(q.x * 300 + q.vx * 90 * t, Math.max(4, X + W - frenteH - 14)), y = Y + 10 + tri(q.y * 200 + q.vy * 90 * t, H - 20);
        e.bH[i].setAttribute("cx", x.toFixed(1)); e.bH[i].setAttribute("cy", y.toFixed(1));
      });
      e.anel.setAttribute("opacity", f > 0.97 ? 1 : 0);
      e.rot.setAttribute("opacity", f > 0.97 ? 1 : 0);
    }
    return anima(monta, desenha, 4.8, 3);
  })();

  /* ---------- gs-velocidades: hidrogênio (2 g/mol) e oxigênio (32 g/mol) à mesma temperatura.
     A molécula de H2, 16 vezes mais leve, anda 4 vezes mais depressa. */
  window.QuarksAnimacoes["gs-velocidades"] = (function () {
    var PH = particulas(9, 61), PO = particulas(9, 71), H = 250, Y = 70, W = 340, V0 = 40;
    function monta(box) {
      var svg = svgBase(box, 820, 440), e = {};
      [[40, "H₂ (M = 2 g/mol)"], [440, "O₂ (M = 32 g/mol)"]].forEach(function (c) {
        el("rect", { x: c[0], y: Y, width: W, height: H, fill: LILAS, stroke: CAR, "stroke-width": 5 }, svg);
        txt(svg, c[0] + W / 2, Y - 20, c[1], { "text-anchor": "middle", "font-size": 28, fill: RT });
      });
      e.bH = bolinhas(svg, PH.length, 8, "#fff", CAR);
      e.bO = bolinhas(svg, PO.length, 15, OXI, CAR);
      txt(svg, 40 + W / 2, Y + H + 46, "v = 4 · v₀", { "text-anchor": "middle", "font-size": 30, fill: VERDE });
      txt(svg, 440 + W / 2, Y + H + 46, "v = v₀", { "text-anchor": "middle", "font-size": 30, fill: VERDE });
      return e;
    }
    function desenha(e, t) {
      move(PH, e.bH, 40, Y, W, H, 8, 4 * V0, t);
      move(PO, e.bO, 440, Y, W, H, 15, V0, t);
    }
    return continuo(monta, desenha, 0);
  })();

  document.addEventListener("DOMContentLoaded", function () {
    ["gs-modelo", "gs-barometro", "gs-boyle", "gs-isobarica-isocorica", "gs-balao", "gs-clapeyron", "gs-dalton", "gs-mistura", "gs-baloes", "gs-graham", "gs-velocidades"].forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
