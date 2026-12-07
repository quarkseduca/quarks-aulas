/* Animações das partes 3 a 6 de Física quântica (Física, PISM III, 11.2): corpo negro, pacotes de energia, fótons de cada cor,
   intensidade × energia do fóton, fotocélula, a bola no buraco (função trabalho), gráfico Ec × f, alarme com célula fotoelétrica,
   o elétron que cairia em espiral, as órbitas de Bohr com o salto, a escada de níveis, as linhas a partir do nível 4,
   o espectroscópio, os três tipos de espectro, elétrons um a um na fenda dupla e a onda que cabe na órbita.
   Todas as animações deste arquivo começam por "qt-". Só rodam na tela aberta, depois do clique que mostra a figura,
   e mostram a figura parada quando o sistema pede menos movimento (prefers-reduced-motion). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var RT = "#3F2FA0", ROXO = "#6551D1", CAR = "#292B2C", CINZA = "#5E5A70", LIN = "#DCD6F3", DF = "#0B6B6D", D = "#0F8B8D";
  var AMAR = "#FFD10C", POS = "#E8592B", NEG = "#6551D1", UV = "#8E44AD";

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
  function lim(u) { return Math.max(0, Math.min(1, u)); }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  /* Laço: desenha(estado, t) com t em segundos desde o início; CICLO > 0 recomeça; parado mostra o quadro em PARADO. */
  function laco(monta, desenha, CICLO, PARADO) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, PARADO, true); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e || !box.isConnected) return;
          if (t0 === null) t0 = agora;
          var t = (agora - t0) / 1000;
          if (CICLO && t > CICLO) { t0 = agora; t = 0; }
          desenha(e, t, false);
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 0, true); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0, true); }
    };
  }
  /* Cor aproximada de um comprimento de onda visível (nm). */
  function corLambda(nm) {
    if (nm < 400) return UV;
    if (nm > 700) return "#9B1B1B";
    var r = 0, g = 0, b = 0;
    if (nm < 440) { r = -(nm - 440) / 60; b = 1; }
    else if (nm < 490) { g = (nm - 440) / 50; b = 1; }
    else if (nm < 510) { g = 1; b = -(nm - 510) / 20; }
    else if (nm < 580) { r = (nm - 510) / 70; g = 1; }
    else if (nm < 645) { r = 1; g = -(nm - 645) / 65; }
    else { r = 1; }
    function c(v) { return Math.round(235 * Math.pow(v, 0.8)); }
    return "rgb(" + c(r) + "," + c(g) + "," + c(b) + ")";
  }
  /* Pacote de onda (fóton) horizontal centrado em (cx, cy), comprimento de onda L px, n ondas. */
  function pacote(cx, cy, L, A, n) {
    var w = L * n, d = "";
    for (var x = -w / 2; x <= w / 2; x += 2) {
      var env = Math.cos(Math.PI * x / w);
      d += (d ? "L" : "M") + (cx + x).toFixed(1) + " " + (cy - A * env * env * Math.sin(2 * Math.PI * x / L)).toFixed(1);
    }
    return d;
  }
  /* Pacote ao longo de uma direção (ang em rad). */
  function pacoteDir(cx, cy, L, A, n, ang) {
    var w = L * n, d = "", c = Math.cos(ang), s = Math.sin(ang);
    for (var x = -w / 2; x <= w / 2; x += 2) {
      var env = Math.cos(Math.PI * x / w), y = -A * env * env * Math.sin(2 * Math.PI * x / L);
      d += (d ? "L" : "M") + (cx + x * c - y * s).toFixed(1) + " " + (cy + x * s + y * c).toFixed(1);
    }
    return d;
  }
  function eletron(pai, x, y, r) {
    var g = el("g", {}, pai);
    el("circle", { cx: 0, cy: 0, r: r || 13, fill: NEG }, g);
    el("line", { x1: -(r || 13) * 0.5, y1: 0, x2: (r || 13) * 0.5, y2: 0, stroke: "#fff", "stroke-width": 3 }, g);
    g.setAttribute("transform", "translate(" + x + " " + y + ")");
    return g;
  }
  function move(g, x, y) { g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")"); }

  /* ---------- Corpo negro: três curvas e o pico que anda ---------- */
  window.QuarksAnimacoes["qt-corpo-negro"] = laco(function (box) {
    var s = svgBase(box, 760, 470), e = { s: s };
    var X0 = 80, Y0 = 400, W = 640, H = 340; /* λ de 0 a 2000 nm */
    e.X = function (nm) { return X0 + W * nm / 2000; };
    el("rect", { x: e.X(400), y: Y0 - H, width: e.X(700) - e.X(400), height: H, fill: "url(#qt-vis)", opacity: 0.35 }, s);
    var df = el("defs", {}, s), lg = el("linearGradient", { id: "qt-vis", x1: 0, x2: 1, y1: 0, y2: 0 }, df);
    [[0, "#8E44AD"], [0.25, "#2F5BEA"], [0.45, "#2EAA4A"], [0.65, "#F2C200"], [0.8, "#F07B1A"], [1, "#E53935"]].forEach(function (p) {
      el("stop", { offset: p[0], "stop-color": p[1] }, lg);
    });
    el("line", { x1: X0, y1: Y0, x2: X0 + W + 10, y2: Y0, stroke: CAR, "stroke-width": 3 }, s);
    el("line", { x1: X0, y1: Y0, x2: X0, y2: Y0 - H - 20, stroke: CAR, "stroke-width": 3 }, s);
    txt(s, X0 + W + 14, Y0 + 8, "λ", { "font-size": 28 });
    txt(s, X0 - 10, Y0 - H - 30, "Intensidade", { "font-size": 22, "text-anchor": "start" });
    txt(s, e.X(550), Y0 + 34, "visível", { "font-size": 20, "text-anchor": "middle", fill: CINZA });
    txt(s, e.X(1300), Y0 + 34, "infravermelho →", { "font-size": 20, "text-anchor": "middle", fill: CINZA });
    e.T = [[4000, "#C0392B", "4000 K"], [5000, "#E67E22", "5000 K"], [6000, "#D4A400", "6000 K"]];
    function planck(nm, T) { var l = nm * 1e-9; return 1 / (Math.pow(l, 5) * (Math.exp(0.0143877 / (l * T)) - 1)); }
    var max6 = planck(483, 6000) * 1.05;
    e.Y = function (v) { return Y0 - H * 0.92 * v / max6; };
    e.planck = planck;
    e.cur = e.T.map(function (t) { return el("path", { d: "", fill: "none", stroke: t[1], "stroke-width": 5, "stroke-linecap": "round" }, s); });
    e.pico = e.T.map(function (t) { return el("circle", { r: 8, fill: t[1], stroke: "#fff", "stroke-width": 2, opacity: 0 }, s); });
    e.rot = e.T.map(function (t) { return txt(s, 0, 0, t[2], { "font-size": 22, fill: t[1], opacity: 0 }); });
    e.cla = el("path", { d: "", fill: "none", stroke: CINZA, "stroke-width": 3, "stroke-dasharray": "8 8" }, s);
    e.claT = txt(s, e.X(1250), Y0 - H + 40, "previsão clássica (6000 K)", { "font-size": 20, fill: CINZA, opacity: 0 });
    return e;
  }, function (e, t) {
    e.T.forEach(function (T, i) {
      var u = lim((t - i * 1.6) / 1.4), d = "";
      for (var nm = 100; nm <= 100 + 1900 * u; nm += 10) {
        var y = Math.max(e.Y(e.planck(nm, T[0])), 40);
        d += (d ? "L" : "M") + e.X(nm).toFixed(1) + " " + y.toFixed(1);
      }
      e.cur[i].setAttribute("d", d);
      var pk = 2.898e6 / T[0];
      e.pico[i].setAttribute("cx", e.X(pk)); e.pico[i].setAttribute("cy", e.Y(e.planck(pk, T[0])));
      e.pico[i].setAttribute("opacity", u >= 1 ? 1 : 0);
      e.rot[i].setAttribute("x", e.X(pk) + 14); e.rot[i].setAttribute("y", e.Y(e.planck(pk, T[0])) - 10);
      e.rot[i].setAttribute("opacity", u >= 1 ? 1 : 0);
    });
    var uc = lim((t - 5.2) / 1.5), dc = "";
    for (var nm = 2000; nm >= 2000 - 1600 * uc; nm -= 10) {
      var y = e.Y(e.planck(2000, 6000) * Math.pow(2000 / nm, 4)); /* Rayleigh-Jeans: a curva clássica, igual à de Planck nos λ longos */
      if (y < 50) break;
      dc += (dc ? "L" : "M") + e.X(nm).toFixed(1) + " " + y.toFixed(1);
    }
    e.cla.setAttribute("d", uc > 0 ? dc : "");
    e.claT.setAttribute("opacity", uc >= 1 ? 1 : 0);
  }, 0, 99);

  /* ---------- Rampa × escada: energia em pacotes hf ---------- */
  window.QuarksAnimacoes["qt-escada"] = laco(function (box) {
    var s = svgBase(box, 760, 420), e = { s: s };
    txt(s, 170, 40, "Como se pensava", { "text-anchor": "middle", "font-size": 24, fill: CINZA });
    txt(s, 560, 40, "Planck: só degraus", { "text-anchor": "middle", "font-size": 24, fill: RT });
    el("path", { d: "M30 360 L330 120 L330 360 Z", fill: "#EEEAFB", stroke: CINZA, "stroke-width": 3 }, s);
    var d = "M420 360";
    for (var k = 0; k < 4; k++) d += " L" + (420 + 75 * k) + " " + (360 - 60 * k) + " L" + (420 + 75 * (k + 1)) + " " + (360 - 60 * k);
    d += " L720 360 Z";
    el("path", { d: d, fill: "#E0F4F4", stroke: D, "stroke-width": 3 }, s);
    ["hf", "2hf", "3hf"].forEach(function (r, k) { txt(s, 740, 360 - 60 * (k + 1) + 8, r, { "font-size": 24, fill: DF }); });
    txt(s, 740, 368, "0", { "font-size": 24, fill: DF });
    e.a = el("circle", { r: 16, fill: AMAR, stroke: CAR, "stroke-width": 2 }, s);
    e.b = el("circle", { r: 16, fill: AMAR, stroke: CAR, "stroke-width": 2 }, s);
    return e;
  }, function (e, t) {
    var u = (t % 6) / 4.5; u = lim(u);
    var xa = 60 + 250 * u; e.a.setAttribute("cx", xa); e.a.setAttribute("cy", 360 - 240 * (xa - 30) / 300 - 18);
    var k = Math.min(3, Math.floor(u * 4)), fr = u * 4 - Math.floor(u * 4);
    var xb = 420 + 75 * k + 37 + (k < 3 && fr > 0.7 ? 75 * suave((fr - 0.7) / 0.3) : 0);
    var yb = 360 - 60 * k - 18 - (k < 3 && fr > 0.7 ? 60 * suave((fr - 0.7) / 0.3) + 30 * Math.sin(Math.PI * lim((fr - 0.7) / 0.3)) : 0);
    e.b.setAttribute("cx", xb); e.b.setAttribute("cy", yb);
  }, 0, 4.4);

  /* ---------- Fótons de cada cor com a sua energia ---------- */
  window.QuarksAnimacoes["qt-fotons"] = laco(function (box) {
    var s = svgBase(box, 820, 420), e = { s: s, p: [] };
    [[700, "vermelho · 700 nm", "1,8 eV"], [400, "violeta · 400 nm", "3,1 eV"], [300, "UV-B · 300 nm", "4,1 eV"]].forEach(function (f, i) {
      var y = 80 + 130 * i;
      txt(s, 0, y - 40, f[1], { "font-size": 24, fill: corLambda(f[0]) });
      txt(s, 820, y - 40, f[2], { "font-size": 30, "text-anchor": "end", fill: RT });
      var bar = el("rect", { x: 820 - 60 * parseFloat(f[2].replace(",", ".")), y: y + 30, width: 60 * parseFloat(f[2].replace(",", ".")), height: 12, rx: 6, fill: corLambda(f[0]), opacity: 0.85 }, s);
      e.p.push({ path: el("path", { fill: "none", stroke: corLambda(f[0]), "stroke-width": 5, "stroke-linecap": "round" }, s), L: f[0] / 7, y: y + 5, bar: bar });
    });
    return e;
  }, function (e, t) {
    e.p.forEach(function (p, i) {
      var x = 120 + ((t * 150 + i * 90) % 520);
      p.path.setAttribute("d", pacote(x, p.y, p.L, 26, 4));
    });
  }, 0, 1.2);

  /* ---------- Intensidade: muitos fótons fracos × poucos fortes ---------- */
  window.QuarksAnimacoes["qt-intensidade"] = laco(function (box) {
    var s = svgBase(box, 820, 440), e = { s: s, v: [], u: [] };
    txt(s, 0, 30, "Vermelho forte: muitos fótons de 1,8 eV", { "font-size": 24, fill: "#C0392B" });
    txt(s, 0, 250, "Violeta fraco: poucos fótons de 3,1 eV", { "font-size": 24, fill: "#6A3FB5" });
    for (var i = 0; i < 9; i++) e.v.push(el("path", { fill: "none", stroke: "#E53935", "stroke-width": 4 }, s));
    for (var j = 0; j < 2; j++) e.u.push(el("path", { fill: "none", stroke: "#7B4FD6", "stroke-width": 5 }, s));
    el("line", { x1: 0, y1: 215, x2: 820, y2: 215, stroke: LIN, "stroke-width": 2 }, s);
    txt(s, 820, 205, "cada fóton: a mesma energia hf de sempre", { "font-size": 20, "text-anchor": "end", fill: CINZA });
    return e;
  }, function (e, t) {
    e.v.forEach(function (p, i) {
      var x = ((t * 170 + i * 92) % 860) - 20, y = 70 + (i % 3) * 45;
      p.setAttribute("d", pacote(x, y, 26, 14, 3));
    });
    e.u.forEach(function (p, i) {
      var x = ((t * 170 + i * 430) % 860) - 20, y = 320 + i * 60;
      p.setAttribute("d", pacote(x, y, 15, 24, 3));
    });
  }, 0, 1.5);

  /* ---------- Fotocélula: luz na placa, elétrons ao coletor, amperímetro ---------- */
  function fotocelula(box, comLuz) {
    var s = svgBase(box, 760, 480), e = { s: s, el: [], f: [] };
    el("rect", { x: 150, y: 120, width: 460, height: 210, rx: 100, fill: "#F4F2FD", stroke: CINZA, "stroke-width": 4 }, s);
    txt(s, 380, 150, "vácuo", { "font-size": 20, "text-anchor": "middle", fill: CINZA });
    el("rect", { x: 200, y: 170, width: 22, height: 120, fill: "#9AA0A6", stroke: CAR, "stroke-width": 2 }, s);
    el("rect", { x: 540, y: 190, width: 14, height: 80, fill: "#9AA0A6", stroke: CAR, "stroke-width": 2 }, s);
    txt(s, 211, 318, "placa", { "font-size": 20, "text-anchor": "middle" });
    txt(s, 547, 298, "coletor", { "font-size": 20, "text-anchor": "middle" });
    el("path", { d: "M211 290 L211 420 L340 420 M420 420 L547 420 L547 270", fill: "none", stroke: CAR, "stroke-width": 4 }, s);
    el("circle", { cx: 380, cy: 420, r: 40, fill: "#fff", stroke: CAR, "stroke-width": 4 }, s);
    txt(s, 380, 400, "A", { "font-size": 22, "text-anchor": "middle" });
    e.ag = el("line", { x1: 380, y1: 436, x2: 380, y2: 396, stroke: POS, "stroke-width": 4, "stroke-linecap": "round" }, s);
    for (var i = 0; i < 4; i++) e.f.push(el("path", { fill: "none", stroke: UV, "stroke-width": 5 }, s));
    for (var j = 0; j < 4; j++) e.el.push(eletron(s, -50, -50, 11));
    txt(s, 40, 40, "luz", { "font-size": 24, fill: UV });
    return e;
  }
  window.QuarksAnimacoes["qt-fotocelula"] = laco(function (box) { return fotocelula(box); }, function (e, t) {
    var ang = Math.atan2(150, 150);
    e.f.forEach(function (p, i) {
      var u = ((t + i * 0.5) % 2) / 1.2;
      if (u > 1) { p.setAttribute("d", ""); return; }
      p.setAttribute("d", pacoteDir(50 + 150 * u, 60 + 150 * u, 16, 12, 3, ang));
    });
    var n = 0;
    e.el.forEach(function (g, i) {
      var u = ((t + i * 0.5) % 2 - 1.2) / 0.8;
      if (u < 0 || u > 1) { move(g, -50, -50); return; }
      n++;
      move(g, 230 + 300 * u, 200 + 30 * ((i % 3) - 1) * (1 - u));
    });
    var ang2 = t < 1.2 ? 0 : Math.min(1, (t - 1.2) / 1) * 40;
    e.ag.setAttribute("transform", "rotate(" + ang2 + " 380 436)");
  }, 0, 3);

  /* ---------- A bola no buraco: função trabalho e sobra de energia ---------- */
  window.QuarksAnimacoes["qt-buraco"] = laco(function (box) {
    var s = svgBase(box, 760, 420), e = { s: s };
    el("path", { d: "M0 140 L200 140 L320 330 L440 330 L560 140 L760 140", fill: "none", stroke: CAR, "stroke-width": 5, "stroke-linejoin": "round" }, s);
    el("path", { d: "M0 140 L200 140 L320 330 L440 330 L560 140 L760 140 L760 420 L0 420 Z", fill: "#EEEAFB" }, s);
    el("line", { x1: 600, y1: 140, x2: 600, y2: 330, stroke: ROXO, "stroke-width": 3, "stroke-dasharray": "8 6" }, s);
    el("line", { x1: 440, y1: 330, x2: 620, y2: 330, stroke: ROXO, "stroke-width": 2, "stroke-dasharray": "4 6" }, s);
    txt(s, 612, 245, "W", { "font-size": 34, fill: RT });
    e.b = el("circle", { r: 20, fill: NEG }, s);
    e.seta = el("path", { d: "", fill: "none", stroke: AMAR, "stroke-width": 8, "stroke-linecap": "round" }, s);
    e.rot = txt(s, 380, 60, "", { "font-size": 26, "text-anchor": "middle", fill: RT });
    return e;
  }, function (e, t) {
    var c = t % 8, forte = c < 4, u = (c % 4);
    var x = 380, y = 310;
    e.seta.setAttribute("d", u < 0.6 ? "M" + (300 - 40) + " 300 l" + (forte ? 60 : 40) + " -" + (forte ? 20 : 10) : "");
    if (u >= 0.6) {
      var k = (u - 0.6) / (forte ? 2.4 : 2.6);
      if (forte) {
        var p = suave(lim(k * 1.4));
        x = 380 + 300 * p + Math.max(0, k * 1.4 - 1) * 300;
        y = x < 560 ? 310 - 190 * lim((x - 440) / 120) : 120;
        if (x > 780) x = 780;
      } else {
        var q = Math.sin(Math.PI * lim(k));
        x = 380 + 140 * q; y = x < 440 ? 310 : 310 - 190 * (x - 440) / 120;
      }
    }
    e.b.setAttribute("cx", x); e.b.setAttribute("cy", y);
    e.rot.textContent = forte ? "chute maior que W: sai, e a sobra vira velocidade" : "chute menor que W: volta para o fundo";
  }, 0, 0.3);

  /* ---------- Gráfico Ec × f para dois metais ---------- */
  window.QuarksAnimacoes["qt-ecf"] = laco(function (box) {
    var s = svgBase(box, 760, 470), e = { s: s };
    var X0 = 90, Y0 = 300, k = 50; /* 1 unidade de f = 10^14 Hz → 50 px; Ec: 1·10^-19 J → 40 px */
    e.X = function (f) { return X0 + k * f; }; e.Y = function (E) { return Y0 - 40 * E; };
    el("line", { x1: X0, y1: Y0, x2: 740, y2: Y0, stroke: CAR, "stroke-width": 3 }, s);
    el("line", { x1: X0, y1: 450, x2: X0, y2: 40, stroke: CAR, "stroke-width": 3 }, s);
    txt(s, 744, Y0 + 8, "f", { "font-size": 28 });
    txt(s, X0 + 10, 44, "Ec", { "font-size": 26 });
    e.a = el("path", { fill: "none", stroke: D, "stroke-width": 6, "stroke-linecap": "round" }, s);
    e.b = el("path", { fill: "none", stroke: ROXO, "stroke-width": 6, "stroke-linecap": "round" }, s);
    e.ad = el("path", { fill: "none", stroke: D, "stroke-width": 3, "stroke-dasharray": "8 8" }, s);
    e.f0a = txt(s, e.X(5), Y0 + 34, "f₀(A)", { "font-size": 22, "text-anchor": "middle", fill: DF, opacity: 0 });
    e.f0b = txt(s, e.X(10), Y0 + 34, "f₀(B)", { "font-size": 22, "text-anchor": "middle", fill: RT, opacity: 0 });
    e.w = txt(s, X0 - 12, e.Y(-3.3) + 8, "−W", { "font-size": 22, "text-anchor": "end", fill: DF, opacity: 0 });
    e.inc = txt(s, 520, 80, "inclinação h (a mesma)", { "font-size": 22, fill: CINZA, opacity: 0 });
    txt(s, e.X(12.2), e.Y(4.6) - 10, "A", { "font-size": 26, fill: DF });
    txt(s, e.X(12.6), e.Y(1.7) - 12, "B", { "font-size": 26, fill: RT });
    return e;
  }, function (e, t) {
    var ua = lim(t / 1.5), ub = lim((t - 1.6) / 1.5), ud = lim((t - 3.3) / 1.2);
    e.a.setAttribute("d", "M" + e.X(5) + " " + e.Y(0) + " L" + e.X(5 + 7.5 * ua) + " " + e.Y(0.66 * 7.5 * ua));
    e.b.setAttribute("d", ub > 0 ? "M" + e.X(10) + " " + e.Y(0) + " L" + e.X(10 + 3 * ub) + " " + e.Y(0.66 * 3 * ub) : "");
    e.ad.setAttribute("d", ud > 0 ? "M" + e.X(5) + " " + e.Y(0) + " L" + e.X(5 - 5 * ud) + " " + e.Y(-3.3 * ud) : "");
    e.f0a.setAttribute("opacity", ua >= 1 ? 1 : 0);
    e.f0b.setAttribute("opacity", ub >= 1 ? 1 : 0);
    e.w.setAttribute("opacity", ud >= 1 ? 1 : 0);
    e.inc.setAttribute("opacity", ub >= 1 ? 1 : 0);
  }, 0, 99);

  /* ---------- Alarme: alguém corta o feixe ---------- */
  window.QuarksAnimacoes["qt-alarme"] = laco(function (box) {
    var s = svgBase(box, 760, 360), e = { s: s };
    el("rect", { x: 20, y: 140, width: 60, height: 60, rx: 10, fill: "#FFF3C4", stroke: CAR, "stroke-width": 3 }, s);
    txt(s, 50, 236, "luz", { "font-size": 20, "text-anchor": "middle" });
    el("rect", { x: 620, y: 130, width: 70, height: 80, rx: 12, fill: "#F4F2FD", stroke: CAR, "stroke-width": 3 }, s);
    txt(s, 655, 236, "célula", { "font-size": 20, "text-anchor": "middle" });
    e.feixe = el("line", { x1: 80, y1: 170, x2: 620, y2: 170, stroke: AMAR, "stroke-width": 8, opacity: 0.9 }, s);
    e.pess = el("g", {}, s);
    el("circle", { cx: 0, cy: 70, r: 22, fill: CINZA }, e.pess);
    el("rect", { x: -22, y: 96, width: 44, height: 110, rx: 18, fill: CINZA }, e.pess);
    e.sino = el("g", {}, s);
    el("path", { d: "M690 40 q30 0 30 34 l0 22 l10 12 l-80 0 l10 -12 l0 -22 q0 -34 30 -34 Z", fill: AMAR, stroke: CAR, "stroke-width": 3, transform: "translate(-10 0)" }, e.sino);
    e.rot = txt(s, 380, 300, "", { "font-size": 24, "text-anchor": "middle", fill: RT });
    return e;
  }, function (e, t) {
    var c = t % 6, x = -60 + 900 * (c / 6);
    e.pess.setAttribute("transform", "translate(" + x + " 0)");
    var corta = x > 80 && x < 620;
    e.feixe.setAttribute("x2", corta ? x - 22 : 620);
    e.sino.setAttribute("transform", corta ? "rotate(" + (8 * Math.sin(t * 30)) + " 700 40)" : "");
    e.rot.textContent = corta ? "feixe cortado: sem corrente, o alarme toca" : "luz na célula: há corrente, o alarme fica quieto";
  }, 0, 0.5);

  /* ---------- Rutherford: o elétron cairia em espiral ---------- */
  window.QuarksAnimacoes["qt-espiral"] = laco(function (box) {
    var s = svgBase(box, 520, 460), e = { s: s };
    el("circle", { cx: 260, cy: 230, r: 18, fill: POS }, s);
    txt(s, 260, 238, "+", { "font-size": 26, "text-anchor": "middle", fill: "#fff" });
    e.rastro = el("path", { fill: "none", stroke: NEG, "stroke-width": 2, opacity: 0.5 }, s);
    e.e = eletron(s, 0, 0, 12);
    e.x = txt(s, 260, 455, "", { "font-size": 24, "text-anchor": "middle", fill: "#C0392B" });
    return e;
  }, function (e, t) {
    var c = t % 7, u = lim(c / 5.5), d = "", th = 0, r = 200;
    for (var k = 0; k <= u; k += 0.004) { th = 30 * k; r = 200 * (1 - k) + 22 * k; d += (d ? "L" : "M") + (260 + r * Math.cos(th)).toFixed(1) + " " + (230 + r * Math.sin(th)).toFixed(1); }
    e.rastro.setAttribute("d", d);
    move(e.e, 260 + r * Math.cos(th), 230 + r * Math.sin(th));
    e.x.textContent = u >= 1 ? "cairia no núcleo" : "irradia e perde energia";
  }, 0, 6.9);

  /* ---------- Órbitas de Bohr e o salto 3 → 2 ---------- */
  window.QuarksAnimacoes["qt-orbitas"] = laco(function (box) {
    var s = svgBase(box, 640, 520), e = { s: s };
    e.R = [0, 50, 120, 210];
    for (var n = 1; n <= 3; n++) {
      el("circle", { cx: 300, cy: 260, r: e.R[n], fill: "none", stroke: LIN, "stroke-width": 3 }, s);
      txt(s, 300 + e.R[n] * 0.72, 260 - e.R[n] * 0.72 - 6, "n = " + n, { "font-size": 20, fill: CINZA });
    }
    el("circle", { cx: 300, cy: 260, r: 14, fill: POS }, s);
    e.e = eletron(s, 0, 0, 12);
    e.f = el("path", { fill: "none", stroke: "#E53935", "stroke-width": 5 }, s);
    e.rot = txt(s, 320, 510, "", { "font-size": 22, "text-anchor": "middle", fill: RT });
    return e;
  }, function (e, t) {
    var c = t % 8, r, th = 1.1 * t;
    if (c < 3) r = e.R[3];
    else if (c < 3.6) r = e.R[3] - (e.R[3] - e.R[2]) * suave((c - 3) / 0.6);
    else r = e.R[2];
    move(e.e, 300 + r * Math.cos(th), 260 + r * Math.sin(th));
    if (c > 3.3 && c < 6) {
      var u = (c - 3.3) / 2.7, ang = Math.PI / 4;
      e.f.setAttribute("d", pacoteDir(300 + (150 + 260 * u) * Math.cos(-ang), 260 + (150 + 260 * u) * Math.sin(-ang), 22, 14, 3, -ang));
    } else e.f.setAttribute("d", "");
    e.rot.textContent = c < 3 ? "no nível 3, o elétron não irradia" : "salto 3 → 2: sai um fóton com E₃ − E₂";
  }, 0, 1);

  /* ---------- Escada de níveis do hidrogênio ---------- */
  function niveis(s, x0, x1, Ytop, Ybot) {
    var E = [null, -13.6, -3.4, -1.51, -0.85, -0.54], y = {};
    /* fora de escala: a ordem e o aperto dos níveis de cima ficam, mas com espaço para os rótulos */
    var F = [0.02, 1, 0.62, 0.38, 0.22, 0.11];
    var Y = function (fr) { return Ytop + (Ybot - Ytop) * fr; };
    for (var n = 1; n <= 5; n++) {
      y[n] = Y(F[n]);
      el("line", { x1: x0, y1: y[n], x2: x1, y2: y[n], stroke: n === 1 ? RT : ROXO, "stroke-width": n === 1 ? 5 : 3 }, s);
      txt(s, x0 - 12, y[n] + 8, "n = " + n, { "font-size": 20, "text-anchor": "end", fill: CAR });
      txt(s, x1 + 12, y[n] + 8, (E[n] + "").replace(".", ",") + " eV", { "font-size": 20, fill: CINZA });
    }
    y[0] = Y(F[0]);
    el("line", { x1: x0, y1: y[0], x2: x1, y2: y[0], stroke: CINZA, "stroke-width": 2, "stroke-dasharray": "8 6" }, s);
    txt(s, x0 - 12, y[0] + 8, "n → ∞", { "font-size": 20, "text-anchor": "end", fill: CINZA });
    txt(s, x1 + 12, y[0] + 8, "0", { "font-size": 20, fill: CINZA });
    return y;
  }
  window.QuarksAnimacoes["qt-niveis"] = laco(function (box) {
    var s = svgBase(box, 640, 520), e = { s: s };
    e.y = niveis(s, 140, 460, 40, 470);
    e.e = eletron(s, 0, 0, 12);
    e.f = el("path", { fill: "none", stroke: UV, "stroke-width": 5 }, s);
    e.rot = txt(s, 300, 515, "", { "font-size": 22, "text-anchor": "middle", fill: RT });
    return e;
  }, function (e, t) {
    var c = t % 10, y, x = 300, txtr = "";
    e.f.setAttribute("d", "");
    if (c < 1.5) { y = e.y[1]; e.f.setAttribute("d", pacote(40 + 180 * (c / 1.5), e.y[1] - 40, 12, 12, 4)); e.f.setAttribute("stroke", UV); txtr = "absorve um fóton de 12,09 eV"; }
    else if (c < 2.2) { y = e.y[1] + (e.y[3] - e.y[1]) * suave((c - 1.5) / 0.7); txtr = "sobe de 1 para 3"; }
    else if (c < 4) { y = e.y[3]; txtr = "estado excitado: instável"; }
    else if (c < 4.6) { y = e.y[3] + (e.y[2] - e.y[3]) * suave((c - 4) / 0.6); txtr = "desce de 3 para 2"; }
    else if (c < 6.4) { y = e.y[2]; var u = (c - 4.6) / 1.8; e.f.setAttribute("stroke", "#E53935"); e.f.setAttribute("d", pacote(330 + 260 * u, e.y[2] - 30, 26, 12, 3)); txtr = "emite 1,89 eV: vermelho"; }
    else if (c < 7) { y = e.y[2] + (e.y[1] - e.y[2]) * suave((c - 6.4) / 0.6); txtr = "desce de 2 para 1"; }
    else { y = e.y[1]; var v = lim((c - 7) / 1.8); e.f.setAttribute("stroke", UV); e.f.setAttribute("d", v < 1 ? pacote(330 + 260 * v, e.y[1] - 30, 10, 12, 4) : ""); txtr = "emite 10,2 eV: ultravioleta"; }
    move(e.e, x, y - 14);
    e.rot.textContent = txtr;
  }, 0, 3);

  /* ---------- As seis linhas a partir do nível 4 ---------- */
  window.QuarksAnimacoes["qt-linhas"] = laco(function (box) {
    var s = svgBase(box, 640, 520), e = { s: s, setas: [] };
    e.y = niveis(s, 140, 470, 40, 470);
    var pares = [[4, 3], [4, 2], [4, 1], [3, 2], [3, 1], [2, 1]];
    pares.forEach(function (p, i) {
      var x = 175 + 52 * i, g = el("g", { opacity: 0 }, s);
      el("line", { x1: x, y1: e.y[p[0]], x2: x, y2: e.y[p[1]] - 12, stroke: p[1] === 2 ? (p[0] === 3 ? "#E53935" : "#2F8FD8") : (p[1] === 1 ? UV : "#9B1B1B"), "stroke-width": 5 }, g);
      el("path", { d: "M" + (x - 9) + " " + (e.y[p[1]] - 16) + " l9 14 l9 -14 Z", fill: p[1] === 2 ? (p[0] === 3 ? "#E53935" : "#2F8FD8") : (p[1] === 1 ? UV : "#9B1B1B") }, g);
      e.setas.push(g);
    });
    e.n = txt(s, 300, 515, "", { "font-size": 24, "text-anchor": "middle", fill: RT });
    return e;
  }, function (e, t) {
    var k = Math.min(6, Math.floor(t / 0.9));
    e.setas.forEach(function (g, i) { g.setAttribute("opacity", i < k ? 1 : 0); });
    e.n.textContent = k ? k + (k > 1 ? " linhas" : " linha") + (k === 6 ? ": n(n − 1)/2 = 4 · 3/2" : "") : "";
  }, 0, 99);

  /* ---------- Espectroscópio ---------- */
  window.QuarksAnimacoes["qt-espectroscopio"] = laco(function (box) {
    var s = svgBase(box, 820, 380), e = { s: s, r: [] };
    e.tubo = el("rect", { x: 10, y: 150, width: 110, height: 60, rx: 30, fill: "#F6C1D6", stroke: CAR, "stroke-width": 3 }, s);
    txt(s, 65, 240, "gás", { "font-size": 20, "text-anchor": "middle" });
    el("rect", { x: 220, y: 120, width: 12, height: 50, fill: CAR }, s);
    el("rect", { x: 220, y: 190, width: 12, height: 50, fill: CAR }, s);
    txt(s, 226, 110, "fenda", { "font-size": 20, "text-anchor": "middle" });
    el("path", { d: "M380 250 L450 110 L520 250 Z", fill: "#E8F6F6", stroke: D, "stroke-width": 3 }, s);
    txt(s, 450, 280, "prisma", { "font-size": 20, "text-anchor": "middle" });
    el("rect", { x: 740, y: 40, width: 14, height: 300, fill: "#ECEAF3", stroke: CAR, "stroke-width": 2 }, s);
    e.feixe = el("path", { d: "M120 180 L226 180 L420 185", fill: "none", stroke: "#F3E6F0", "stroke-width": 10 }, s);
    [[656, 70], [486, 210], [434, 250], [410, 275]].forEach(function (l) {
      var c = corLambda(l[0]);
      e.r.push({ raio: el("line", { x1: 480, y1: 190, x2: 740, y2: l[1] + 40, stroke: c, "stroke-width": 4, opacity: 0 }, s),
                 linha: el("rect", { x: 740, y: l[1] + 34, width: 14, height: 8, fill: c, opacity: 0 }, s),
                 rot: txt(s, 765, l[1] + 46, l[0] + " nm", { "font-size": 18, fill: c, opacity: 0 }) });
    });
    return e;
  }, function (e, t) {
    e.tubo.setAttribute("opacity", 0.75 + 0.25 * Math.sin(t * 3));
    e.r.forEach(function (r, i) {
      var u = lim((t - 0.6 - 0.4 * i) / 0.6);
      r.raio.setAttribute("opacity", u * 0.9); r.linha.setAttribute("opacity", u); r.rot.setAttribute("opacity", u);
    });
  }, 0, 99);

  /* ---------- Contínuo, emissão e absorção ---------- */
  window.QuarksAnimacoes["qt-espectros"] = laco(function (box) {
    var s = svgBase(box, 860, 420), e = { s: s, l: [] };
    var df = el("defs", {}, s), lg = el("linearGradient", { id: "qt-arco", x1: 0, x2: 1 }, df);
    for (var k = 0; k <= 10; k++) el("stop", { offset: k / 10, "stop-color": corLambda(400 + 30 * k) }, lg);
    e.X = function (nm) { return 170 + 660 * (nm - 400) / 300; };
    [["contínuo", 40], ["emissão", 170], ["absorção", 300]].forEach(function (f, i) {
      txt(s, 150, f[1] + 46, f[0], { "font-size": 24, "text-anchor": "end" });
      el("rect", { x: 170, y: f[1], width: 660, height: 70, rx: 8, fill: i === 1 ? "#141018" : "url(#qt-arco)" }, s);
    });
    e.guias = [];
    [656, 486, 434, 410].forEach(function (nm) {
      var x = e.X(nm);
      e.l.push(el("rect", { x: x - 4, y: 170, width: 8, height: 70, fill: corLambda(nm), opacity: 0 }, s));
      e.l.push(el("rect", { x: x - 4, y: 300, width: 8, height: 70, fill: "#141018", opacity: 0 }, s));
      e.guias.push(el("line", { x1: x, y1: 248, x2: x, y2: 292, stroke: CINZA, "stroke-width": 2, "stroke-dasharray": "5 5", opacity: 0 }, s));
    });
    return e;
  }, function (e, t) {
    e.l.forEach(function (r, i) { r.setAttribute("opacity", lim((t - (i % 2 ? 1.6 : 0.4) - 0.2 * Math.floor(i / 2)) / 0.5)); });
    e.guias.forEach(function (g) { g.setAttribute("opacity", lim((t - 3) / 0.6)); });
  }, 0, 99);

  /* ---------- Elétrons um a um na fenda dupla ---------- */
  window.QuarksAnimacoes["qt-fenda"] = laco(function (box) {
    var s = svgBase(box, 820, 440), e = { s: s, pts: [] };
    el("rect", { x: 20, y: 190, width: 70, height: 50, rx: 8, fill: "#ECEAF3", stroke: CAR, "stroke-width": 3 }, s);
    txt(s, 55, 270, "canhão", { "font-size": 18, "text-anchor": "middle" });
    el("rect", { x: 340, y: 20, width: 14, height: 160, fill: CAR }, s);
    el("rect", { x: 340, y: 200, width: 14, height: 30, fill: CAR }, s);
    el("rect", { x: 340, y: 250, width: 14, height: 170, fill: CAR }, s);
    el("rect", { x: 720, y: 20, width: 40, height: 400, fill: "#F4F2FD", stroke: CAR, "stroke-width": 2 }, s);
    e.pontos = el("g", {}, s);
    e.voo = eletron(s, -40, -40, 8);
    e.rot = txt(s, 520, 20, "", { "font-size": 20, "text-anchor": "middle", fill: RT });
    /* sorteio pela figura de interferência: I ∝ cos²(πy/P)·sinc² */
    var semente = 7;
    e.rnd = function () { semente = (semente * 16807) % 2147483647; return semente / 2147483647; };
    e.amostra = function () {
      for (;;) {
        var y = (e.rnd() - 0.5) * 380, a = Math.cos(Math.PI * y / 55), b = y === 0 ? 1 : Math.sin(Math.PI * y / 260) / (Math.PI * y / 260);
        if (e.rnd() < a * a * b * b) return 220 + y;
      }
    };
    e.n = 0;
    return e;
  }, function (e, t, parado) {
    var alvo = parado ? 260 : Math.min(260, Math.floor(t * 9));
    while (e.n < alvo) {
      var y = e.amostra();
      el("circle", { cx: 726 + 28 * e.rnd(), cy: y, r: 3, fill: NEG }, e.pontos);
      e.ultimoY = y;
      e.n++;
    }
    var u = (t * 9) % 1, fenda = (Math.floor(t * 9) % 2) ? 190 : 240, alvo = e.ultimoY || 220;
    if (!parado && e.n < 260) {
      if (u < 0.45) move(e.voo, 90 + 257 * (u / 0.45), 215 + (fenda - 215) * (u / 0.45));
      else move(e.voo, 347 + 373 * ((u - 0.45) / 0.55), fenda + (alvo - fenda) * ((u - 0.45) / 0.55));
    } else move(e.voo, -40, -40);
    e.rot.textContent = e.n < 40 ? "cada elétron chega num ponto" : "com muitos, aparecem franjas: interferência";
  }, 0, 99);

  /* ---------- A onda que cabe na órbita ---------- */
  window.QuarksAnimacoes["qt-onda-orbita"] = laco(function (box) {
    var s = svgBase(box, 520, 520), e = { s: s };
    el("circle", { cx: 260, cy: 250, r: 150, fill: "none", stroke: LIN, "stroke-width": 3, "stroke-dasharray": "6 6" }, s);
    el("circle", { cx: 260, cy: 250, r: 14, fill: POS }, s);
    e.p = el("path", { fill: "none", stroke: NEG, "stroke-width": 5 }, s);
    e.rot = txt(s, 260, 500, "", { "font-size": 24, "text-anchor": "middle", fill: RT });
    return e;
  }, function (e, t) {
    var n = 1 + Math.floor((t % 9) / 3), d = "";
    for (var k = 0; k <= 360; k += 2) {
      var th = k * Math.PI / 180, r = 150 + 22 * Math.sin(n * th) * Math.cos(2.5 * t);
      d += (d ? "L" : "M") + (260 + r * Math.cos(th)).toFixed(1) + " " + (250 + r * Math.sin(th)).toFixed(1);
    }
    e.p.setAttribute("d", d + "Z");
    e.rot.textContent = "n = " + n + ": " + n + (n > 1 ? " ondas inteiras" : " onda inteira") + " na órbita";
  }, 0, 4);
})();
