/* Animações das partes 1 a 3 de Acústica (Física, PISM II): o som no tubo, o trovão, o som que entra na água,
   o timbre, a intensidade que se espalha, o sonar, a interferência de dois alto-falantes e o batimento.
   Todas começam por "oo-acus-a-". Só rodam na tela aberta, depois do clique que mostra a figura,
   e ficam paradas quando o sistema pede menos movimento (prefers-reduced-motion). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var ROXO = "#6551D1", RT = "#3F2FA0", AM = "#FFD10C", CAR = "#292B2C", CINZA = "#5E5A70", LIN = "#DCD6F3",
      LILAS = "#F1EEFD", D = "#0F8B8D", DF = "#0B6B6D", AGUA = "#BFE6E6", QUENTE = "#E8590C", QE = "#A8431B";

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": 800, "font-size": 24, fill: CAR }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function reduz() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function fmt(n, c) { return n.toFixed(c || 0).replace(".", ","); }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  /* Laço contínuo: desenha(estado, t) com t em segundos; para quando a tela fecha (zera troca o estado). */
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
  function seta(pai, x1, y1, x2, y2, cor, larg) {
    var g = el("g", {}, pai), ang = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(ang), s = Math.sin(ang);
    el("line", { x1: x1, y1: y1, x2: x2 - 12 * c, y2: y2 - 12 * s, stroke: cor, "stroke-width": larg || 4, "stroke-linecap": "round" }, g);
    el("path", { d: "M" + x2 + " " + y2 + " L" + (x2 - 18 * c + 9 * s) + " " + (y2 - 18 * s - 9 * c) + " L" + (x2 - 18 * c - 9 * s) + " " + (y2 - 18 * s + 9 * c) + " Z", fill: cor }, g);
    return g;
  }
  function cota(pai, x1, x2, y, s, cor) {
    var g = el("g", {}, pai);
    el("line", { x1: x1, y1: y, x2: x2, y2: y, stroke: cor, "stroke-width": 3 }, g);
    el("line", { x1: x1, y1: y - 10, x2: x1, y2: y + 10, stroke: cor, "stroke-width": 3 }, g);
    el("line", { x1: x2, y1: y - 10, x2: x2, y2: y + 10, stroke: cor, "stroke-width": 3 }, g);
    txt(g, (x1 + x2) / 2, y - 12, s, { "text-anchor": "middle", fill: cor, "font-size": 24 });
    return g;
  }

  /* ---------- oo-acus-a-tubo: o cone empurra e puxa o ar de um tubo. As camadas de ar só vão e voltam (uma está marcada
     em amarelo), mas as compressões e as rarefações andam pelo tubo. Embaixo, a pressão ao longo do tubo no mesmo instante:
     pico onde as camadas estão juntas. */
  window.QuarksAnimacoes["oo-acus-a-tubo"] = (function () {
    var X0 = 110, X1 = 820, N = 40, LAM = 230, AMP = 22, T = 2.6, YT = 50, HT = 120, YG = 320, AG = 55;
    function monta(box) {
      var svg = svgBase(box, 840, 420), e = { cam: [] };
      el("rect", { x: X0 - 8, y: YT, width: X1 - X0 + 16, height: HT, rx: 10, fill: LILAS, stroke: CINZA, "stroke-width": 3 }, svg);
      e.cone = el("g", {}, svg);
      el("rect", { x: 30, y: YT + 10, width: 34, height: HT - 20, rx: 6, fill: CAR }, e.cone);
      el("path", { d: "M64 " + (YT + 16) + " L96 " + (YT + 4) + " L96 " + (YT + HT - 4) + " L64 " + (YT + HT - 16) + " Z", fill: CINZA }, e.cone);
      for (var i = 0; i < N; i++) {
        var x0 = X0 + 12 + i * (X1 - X0 - 24) / (N - 1);
        e.cam.push({ x0: x0, l: el("line", { x1: x0, y1: YT + 10, x2: x0, y2: YT + HT - 10, stroke: i === 17 ? AM : ROXO, "stroke-width": i === 17 ? 7 : 4, "stroke-linecap": "round" }, svg) });
      }
      el("line", { x1: X0, y1: YG, x2: X1, y2: YG, stroke: CINZA, "stroke-width": 2, "stroke-dasharray": "8 6" }, svg);
      txt(svg, X1 + 6, YG + 8, "p₀", { fill: CINZA, "font-size": 24 });
      txt(svg, X0 - 12, YG - AG - 8, "pressão", { fill: CAR, "font-size": 22, "text-anchor": "start" });
      e.curva = el("path", { fill: "none", stroke: D, "stroke-width": 5 }, svg);
      e.c1 = txt(svg, 0, YT - 14, "compressão", { "text-anchor": "middle", fill: RT, "font-size": 22 });
      e.r1 = txt(svg, 0, YT + HT + 28, "rarefação", { "text-anchor": "middle", fill: CINZA, "font-size": 22 });
      e.lam = el("g", {}, svg);
      txt(svg, 420, 410, "cada camada só vai e volta; quem anda é a compressão", { "text-anchor": "middle", fill: RT, "font-size": 22 });
      return e;
    }
    function s(x, t) { return AMP * Math.sin(2 * Math.PI * ((x - X0) / LAM - t / T)); }
    function desenha(e, t) {
      var k = 2 * Math.PI / LAM, w = 2 * Math.PI / T;
      e.cone.setAttribute("transform", "translate(" + (AMP * Math.sin(-w * t)).toFixed(2) + " 0)");
      e.cam.forEach(function (c) {
        var x = c.x0 + s(c.x0, t);
        c.l.setAttribute("x1", x.toFixed(1)); c.l.setAttribute("x2", x.toFixed(1));
      });
      /* pressão ∝ −ds/dx */
      var d = "";
      for (var x = X0; x <= X1; x += 6) {
        var p = -Math.cos(k * (x - X0) - w * t);
        d += (x === X0 ? "M" : "L") + x + " " + (YG - AG * p).toFixed(1);
      }
      e.curva.setAttribute("d", d);
      /* posição de um pico de pressão (compressão) e de um vale (rarefação) dentro do tubo */
      var fase = (t / T) % 1, xc = X0 + LAM * (0.5 + fase), xr = xc + LAM / 2;
      if (xr > X1 - 20) xr -= LAM;
      e.c1.setAttribute("x", xc.toFixed(1)); e.r1.setAttribute("x", xr.toFixed(1));
      e.lam.innerHTML = "";
      cota(e.lam, xc, xc + LAM, YG - AG - 22, "λ", RT);
      if (xc + LAM > X1) e.lam.innerHTML = "";
    }
    return laco(monta, desenha, 0.4);
  })();

  /* ---------- oo-acus-a-trovao: o raio cai a 1700 m de Bia. A luz chega na hora; a frente de som anda 340 m a cada
     segundo (a animação corre em tempo real) e chega 5 s depois. */
  window.QuarksAnimacoes["oo-acus-a-trovao"] = (function () {
    var XR = 70, XB = 770, Y = 250, DUR = 5, PAUSA = 2.5;
    function monta(box) {
      var svg = svgBase(box, 840, 360), e = {};
      el("line", { x1: 20, y1: Y, x2: 820, y2: Y, stroke: CAR, "stroke-width": 3 }, svg);
      el("ellipse", { cx: XR + 10, cy: 40, rx: 70, ry: 28, fill: "#B9B4CC" }, svg);
      e.raio = el("path", { d: "M" + (XR + 20) + " 60 L" + (XR - 5) + " 140 L" + (XR + 15) + " 140 L" + (XR - 10) + " " + Y + " L" + (XR + 35) + " 120 L" + (XR + 12) + " 120 L" + (XR + 35) + " 60 Z", fill: AM, stroke: QE, "stroke-width": 2 }, svg);
      /* Bia */
      el("circle", { cx: XB, cy: Y - 70, r: 14, fill: ROXO }, svg);
      el("path", { d: "M" + XB + " " + (Y - 56) + " L" + XB + " " + (Y - 22) + " M" + (XB - 16) + " " + (Y - 44) + " L" + (XB + 16) + " " + (Y - 44) + " M" + XB + " " + (Y - 22) + " L" + (XB - 12) + " " + Y + " M" + XB + " " + (Y - 22) + " L" + (XB + 12) + " " + Y, stroke: ROXO, "stroke-width": 6, "stroke-linecap": "round", fill: "none" }, svg);
      txt(svg, XB, Y - 96, "Bia", { "text-anchor": "middle", fill: RT });
      for (var i = 0; i <= 5; i++) {
        var x = XR + (XB - XR) * i / 5;
        el("line", { x1: x, y1: Y, x2: x, y2: Y + 12, stroke: CAR, "stroke-width": 3 }, svg);
        txt(svg, x, Y + 38, (340 * i) + " m", { "text-anchor": "middle", "font-size": 20, fill: CAR, "font-weight": 700 });
      }
      e.frente = el("path", { fill: "none", stroke: D, "stroke-width": 6, "stroke-linecap": "round" }, svg);
      e.frente2 = el("path", { fill: "none", stroke: D, "stroke-width": 3, "stroke-linecap": "round", opacity: 0.5 }, svg);
      e.relogio = txt(svg, 420, 100, "", { "text-anchor": "middle", fill: RT, "font-size": 34 });
      e.msg = txt(svg, 420, 340, "", { "text-anchor": "middle", fill: DF, "font-size": 24 });
      return e;
    }
    function arco(r) {
      r = Math.max(r, 1);
      var a = Math.min(Math.PI / 2, 150 / r);
      return "M" + (XR + r * Math.cos(-a)).toFixed(1) + " " + (Y + r * Math.sin(-a)).toFixed(1) + " A" + r + " " + r + " 0 0 1 " + (XR + r).toFixed(1) + " " + Y;
    }
    function desenha(e, t) {
      var u = t % (DUR + PAUSA), ts = Math.min(u, DUR), r = (XB - XR) * ts / DUR;
      e.raio.setAttribute("opacity", u < 0.5 ? 1 : 0.15);
      e.frente.setAttribute("d", u < DUR ? arco(r) : "");
      e.frente2.setAttribute("d", u < DUR && r > 30 ? arco(r - 22) : "");
      e.relogio.textContent = "t = " + fmt(ts, 1) + " s";
      e.msg.textContent = u < 0.6 ? "a luz chega na hora: Bia vê o clarão" : (u < DUR ? "o som anda 340 m a cada segundo" : "5 s depois, o trovão: d = 340 · 5 = 1700 m");
    }
    return laco(monta, desenha, DUR + 0.5);
  })();

  /* ---------- oo-acus-a-meios: o mesmo som de 500 Hz passa do ar (340 m/s) para a água (1500 m/s). O ritmo é o mesmo dos
     dois lados (a fonte manda); na água cada onda anda mais por período, então o comprimento de onda estica de 0,68 m para 3 m.
     Escala: 100 px = 1 m; a animação mostra um período a cada 2 s. */
  window.QuarksAnimacoes["oo-acus-a-meios"] = (function () {
    var X0 = 30, XI = 300, X1 = 820, Y = 190, A = 70, LA = 68, LW = 300, T = 2;
    function monta(box) {
      var svg = svgBase(box, 840, 380), e = {};
      el("rect", { x: X0, y: Y - 110, width: XI - X0, height: 220, fill: LILAS }, svg);
      el("rect", { x: XI, y: Y - 110, width: X1 - XI, height: 220, fill: AGUA, opacity: 0.6 }, svg);
      el("line", { x1: XI, y1: Y - 120, x2: XI, y2: Y + 120, stroke: CAR, "stroke-width": 3 }, svg);
      txt(svg, (X0 + XI) / 2, 40, "ar · 340 m/s", { "text-anchor": "middle", fill: RT });
      txt(svg, (XI + X1) / 2, 40, "água · 1500 m/s", { "text-anchor": "middle", fill: DF });
      el("line", { x1: X0, y1: Y, x2: X1, y2: Y, stroke: CINZA, "stroke-width": 2, "stroke-dasharray": "6 6" }, svg);
      e.curva = el("path", { fill: "none", stroke: ROXO, "stroke-width": 5 }, svg);
      e.pa = el("circle", { r: 9, fill: AM, stroke: CAR, "stroke-width": 2 }, svg);
      e.pw = el("circle", { r: 9, fill: AM, stroke: CAR, "stroke-width": 2 }, svg);
      e.cotas = el("g", {}, svg);
      txt(svg, 420, 368, "mesma frequência (500 Hz) nos dois meios; a bolinha sobe e desce no mesmo ritmo", { "text-anchor": "middle", fill: CAR, "font-size": 20 });
      return e;
    }
    /* fase contínua na fronteira: no ar, φ = 2π(x−X0)/LA; na água, φ = 2π(XI−X0)/LA + 2π(x−XI)/LW */
    function fase(x) { return x <= XI ? 2 * Math.PI * (x - X0) / LA : 2 * Math.PI * (XI - X0) / LA + 2 * Math.PI * (x - XI) / LW; }
    function y(x, t) { return Y - A * Math.sin(fase(x) - 2 * Math.PI * t / T); }
    function desenha(e, t) {
      var d = "";
      for (var x = X0; x <= X1; x += 3) d += (x === X0 ? "M" : "L") + x + " " + y(x, t).toFixed(1);
      e.curva.setAttribute("d", d);
      e.pa.setAttribute("cx", 150); e.pa.setAttribute("cy", y(150, t).toFixed(1));
      e.pw.setAttribute("cx", 600); e.pw.setAttribute("cy", y(600, t).toFixed(1));
      /* cotas de λ presas a cristas que andam */
      e.cotas.innerHTML = "";
      var f = (t / T) % 1;
      var xa = X0 + LA * (0.25 + f); while (xa + LA > XI) xa -= LA;
      if (xa < X0) xa += LA;
      cota(e.cotas, xa, xa + LA, Y - A - 22, "0,68 m", RT);
      var xw;
      /* acha uma crista na água: fase(x) − 2πt/T = π/2 (mod 2π) */
      var alvo = Math.PI / 2 + 2 * Math.PI * t / T, base = 2 * Math.PI * (XI - X0) / LA;
      var n = Math.ceil((base - alvo) / (2 * Math.PI));
      xw = XI + (alvo + 2 * Math.PI * n - base) * LW / (2 * Math.PI);
      if (xw + LW > X1) xw -= LW;
      if (xw >= XI) cota(e.cotas, xw, xw + LW, Y - A - 22, "λ = 3 m", DF);
    }
    return laco(monta, desenha, 0.3);
  })();

  /* ---------- oo-acus-a-timbre: o fundamental f₁ e os harmônicos 2f₁ e 3f₁ entram um de cada vez e se somam.
     A soma muda de forma, mas continua se repetindo com o período do fundamental (a altura não muda). */
  window.QuarksAnimacoes["oo-acus-a-timbre"] = (function () {
    var X0 = 210, X1 = 830, PER = 220, ETAPA = 3.5, AMPS = [1, 0.5, 0.3], CORES = [ROXO, D, QUENTE];
    function monta(box) {
      var svg = svgBase(box, 840, 460), e = { c: [], r: [] };
      var nomes = ["f₁ (fundamental)", "2f₁", "3f₁"];
      for (var i = 0; i < 3; i++) {
        var yb = 45 + i * 70;
        el("line", { x1: X0, y1: yb, x2: X1, y2: yb, stroke: LIN, "stroke-width": 2 }, svg);
        e.c.push(el("path", { fill: "none", stroke: CORES[i], "stroke-width": 4 }, svg));
        e.r.push(txt(svg, X0 - 10, yb + 8, nomes[i], { "text-anchor": "end", fill: CORES[i], "font-size": 20 }));
      }
      el("line", { x1: X0, y1: 340, x2: X1, y2: 340, stroke: CINZA, "stroke-width": 2, "stroke-dasharray": "6 6" }, svg);
      e.soma = el("path", { fill: "none", stroke: CAR, "stroke-width": 6 }, svg);
      txt(svg, X0 - 10, 348, "soma", { "text-anchor": "end", fill: CAR, "font-size": 22 });
      cota(svg, X0 + 40, X0 + 40 + PER, 445, "período do fundamental", RT);
      e.msg = txt(svg, X1, 445, "", { "text-anchor": "end", fill: RT, "font-size": 22 });
      return e;
    }
    function desenha(e, t) {
      var etapa = Math.floor(t / ETAPA) % 3, n = etapa + 1, w = 2 * Math.PI / 6;
      for (var i = 0; i < 3; i++) {
        var yb = 45 + i * 70, d = "";
        for (var x = X0; x <= X1; x += 3) d += (x === X0 ? "M" : "L") + x + " " + (yb - 30 * AMPS[i] * Math.sin((i + 1) * (2 * Math.PI * (x - X0) / PER - w * t))).toFixed(1);
        e.c[i].setAttribute("d", d);
        e.c[i].setAttribute("opacity", i < n ? 1 : 0.15);
        e.r[i].setAttribute("opacity", i < n ? 1 : 0.3);
      }
      var s = "";
      for (var x2 = X0; x2 <= X1; x2 += 3) {
        var v = 0;
        for (var j = 0; j < n; j++) v += AMPS[j] * Math.sin((j + 1) * (2 * Math.PI * (x2 - X0) / PER - w * t));
        s += (x2 === X0 ? "M" : "L") + x2 + " " + (340 - 55 * v).toFixed(1);
      }
      e.soma.setAttribute("d", s);
      e.msg.textContent = n === 1 ? "só o fundamental" : (n === 2 ? "+ 2º harmônico" : "+ 3º harmônico");
    }
    return laco(monta, desenha, 2 * ETAPA + 0.5);
  })();

  /* ---------- oo-acus-a-esfera: uma fonte puntiforme manda pacotes de energia igualmente para todos os lados.
     O mesmo feixe que atravessa um trecho da esfera de raio R se espalha por uma área 4 vezes maior em 2R:
     intensidade 4 vezes menor. */
  window.QuarksAnimacoes["oo-acus-a-esfera"] = (function () {
    var CX = 80, CY = 220, R = 170, NDIR = 36, V = 90, ESP = 0.7;
    function monta(box) {
      var svg = svgBase(box, 840, 440), e = { p: [] };
      svg.style.overflow = "hidden";
      el("circle", { cx: CX, cy: CY, r: R, fill: "none", stroke: ROXO, "stroke-width": 3, "stroke-dasharray": "8 6" }, svg);
      el("circle", { cx: CX, cy: CY, r: 2 * R, fill: "none", stroke: D, "stroke-width": 3, "stroke-dasharray": "8 6" }, svg);
      /* feixe destacado: de −15° a +15° */
      var a = 15 * Math.PI / 180;
      el("path", { d: "M" + CX + " " + CY + " L" + (CX + 2 * R * Math.cos(a)) + " " + (CY - 2 * R * Math.sin(a)) + " A" + 2 * R + " " + 2 * R + " 0 0 1 " + (CX + 2 * R * Math.cos(a)) + " " + (CY + 2 * R * Math.sin(a)) + " Z", fill: AM, opacity: 0.22 }, svg);
      el("path", { d: "M" + (CX + R * Math.cos(a)) + " " + (CY - R * Math.sin(a)) + " A" + R + " " + R + " 0 0 1 " + (CX + R * Math.cos(a)) + " " + (CY + R * Math.sin(a)), fill: "none", stroke: ROXO, "stroke-width": 8 }, svg);
      el("path", { d: "M" + (CX + 2 * R * Math.cos(a)) + " " + (CY - 2 * R * Math.sin(a)) + " A" + 2 * R + " " + 2 * R + " 0 0 1 " + (CX + 2 * R * Math.cos(a)) + " " + (CY + 2 * R * Math.sin(a)), fill: "none", stroke: D, "stroke-width": 8 }, svg);
      e.g = el("g", {}, svg);
      el("circle", { cx: CX, cy: CY, r: 14, fill: QUENTE }, svg);
      txt(svg, CX + R - 10, CY - R * 0.62, "R", { fill: ROXO, "font-size": 26 });
      txt(svg, CX + 2 * R + 14, CY - 70, "2R", { fill: D, "font-size": 26 });
      txt(svg, 470, 40, "área 4πR²: intensidade I", { fill: ROXO, "font-size": 24 });
      txt(svg, 470, 410, "área 4 vezes maior: I/4", { fill: DF, "font-size": 24 });
      return e;
    }
    function desenha(e, t) {
      e.g.innerHTML = "";
      var maxR = 2 * R + 30;
      for (var k = 0; k < 8; k++) {
        var r = ((t / ESP + k) % 8) * V * ESP;
        if (r > maxR || r < 18) continue;
        for (var i = 0; i < NDIR; i++) {
          var ang = 2 * Math.PI * i / NDIR + 0.0001;
          var x = CX + r * Math.cos(ang), y = CY + r * Math.sin(ang);
          if (x < 0 || x > 840 || y < 0 || y > 440) continue;
          el("circle", { cx: x.toFixed(1), cy: y.toFixed(1), r: 5, fill: QUENTE, opacity: Math.abs(ang) < 0.27 || Math.abs(ang - 2 * Math.PI) < 0.27 ? 1 : 0.45 }, e.g);
        }
      }
    }
    return laco(monta, desenha, 2.1);
  })();

  /* ---------- oo-acus-a-sonar: o navio emite um pulso, o pulso desce até o fundo, reflete e volta.
     O relógio mostra o tempo real do exemplo (0,4 s), em câmera lenta: 0,1 s a cada segundo. */
  window.QuarksAnimacoes["oo-acus-a-sonar"] = (function () {
    var XN = 260, YS = 90, YF = 380, LENTO = 10, DUR = 0.4, PAUSA = 0.25;
    function monta(box) {
      var svg = svgBase(box, 760, 440), e = {};
      el("rect", { x: 20, y: YS, width: 720, height: YF - YS, fill: AGUA, opacity: 0.6 }, svg);
      el("path", { d: "M20 " + YF + " Q120 " + (YF - 14) + " 220 " + YF + " T420 " + YF + " T620 " + YF + " T740 " + YF + " L740 430 L20 430 Z", fill: "#C9B79C" }, svg);
      el("path", { d: "M" + (XN - 70) + " " + (YS - 30) + " L" + (XN + 70) + " " + (YS - 30) + " L" + (XN + 50) + " " + (YS + 6) + " L" + (XN - 50) + " " + (YS + 6) + " Z", fill: ROXO }, svg);
      el("rect", { x: XN - 20, y: YS - 56, width: 40, height: 26, rx: 4, fill: RT }, svg);
      e.pulso = el("path", { fill: "none", stroke: QUENTE, "stroke-width": 6, "stroke-linecap": "round" }, svg);
      e.seta = el("g", {}, svg);
      e.rel = txt(svg, 560, 150, "", { "text-anchor": "middle", fill: RT, "font-size": 34 });
      e.msg = txt(svg, 560, 200, "", { "text-anchor": "middle", fill: DF, "font-size": 24 });
      el("line", { x1: 450, y1: YS + 8, x2: 450, y2: YF - 8, stroke: CAR, "stroke-width": 3 }, svg);
      txt(svg, 460, (YS + YF) / 2 + 70, "d = 300 m", { fill: CAR, "font-size": 26 });
      return e;
    }
    function desenha(e, t) {
      var ciclo = DUR + PAUSA, u = (t / LENTO) % ciclo, tr = Math.min(u, DUR), h = YF - YS - 12, y, desce;
      if (tr <= DUR / 2) { y = YS + 12 + h * tr / (DUR / 2); desce = true; } else { y = YF - h * (tr - DUR / 2) / (DUR / 2); desce = false; }
      e.pulso.setAttribute("d", u <= DUR ? "M" + (XN - 46) + " " + (y - (desce ? 12 : -12)).toFixed(1) + " Q" + XN + " " + (y + (desce ? 14 : -14)).toFixed(1) + " " + (XN + 46) + " " + (y - (desce ? 12 : -12)).toFixed(1) : "");
      e.seta.innerHTML = "";
      if (u <= DUR) seta(e.seta, XN + 70, y - (desce ? 30 : -30), XN + 70, y + (desce ? 20 : -20), QUENTE, 4);
      e.rel.textContent = "t = " + fmt(tr, 2) + " s";
      e.msg.textContent = u <= DUR / 2 ? "ida: 0,2 s" : (u <= DUR ? "volta: mais 0,2 s" : "eco em 0,4 s: o som andou 2d = 600 m");
    }
    return laco(monta, desenha, DUR);
  })();

  /* ---------- oo-acus-a-interf: dois alto-falantes em fase espalham frentes de onda (compressões em traço cheio,
     rarefações em traço fino). Em Q, no meio, Δd = 0: compressão com compressão, o medidor vai lá em cima.
     Em P, Δd = λ/2: compressão com rarefação, o medidor quase não se mexe. */
  window.QuarksAnimacoes["oo-acus-a-interf"] = (function () {
    var AX = 70, AY = 110, BX = 70, BY = 330, LAM = 80, T = 1.6;
    /* P: escolhido para |PA| − |PB| = λ/2 = 40 px */
    var PX = 500, PY = 0;
    (function () {
      var lo = 220, hi = 420;
      for (var i = 0; i < 60; i++) {
        var m = (lo + hi) / 2, dd = Math.hypot(PX - AX, m - AY) - Math.hypot(PX - BX, m - BY);
        if (dd < LAM / 2) lo = m; else hi = m;
      }
      PY = (lo + hi) / 2;
    })();
    var QX = 500, QY = 220;
    function monta(box) {
      var svg = svgBase(box, 840, 440), e = {};
      var defs = el("defs", {}, svg), cp = el("clipPath", { id: "oo-acus-a-clip" }, defs);
      el("rect", { x: AX + 20, y: 10, width: 520, height: 420 }, cp);
      e.ondas = el("g", { "clip-path": "url(#oo-acus-a-clip)" }, svg);
      [[AX, AY, "A"], [BX, BY, "B"]].forEach(function (f) {
        el("rect", { x: f[0] - 40, y: f[1] - 26, width: 34, height: 52, rx: 6, fill: CAR }, svg);
        el("path", { d: "M" + (f[0] - 6) + " " + (f[1] - 20) + " L" + (f[0] + 16) + " " + (f[1] - 34) + " L" + (f[0] + 16) + " " + (f[1] + 34) + " L" + (f[0] - 6) + " " + (f[1] + 20) + " Z", fill: CINZA }, svg);
        txt(svg, f[0] - 24, f[1] + 60, f[2], { "text-anchor": "middle", fill: CAR });
      });
      [[QX, QY, "Q"], [PX, PY, "P"]].forEach(function (p) {
        el("circle", { cx: p[0], cy: p[1], r: 10, fill: AM, stroke: CAR, "stroke-width": 3 }, svg);
        txt(svg, p[0] + 16, p[1] - 12, p[2], { fill: CAR, "font-size": 26 });
      });
      /* medidores */
      [["Q", 150, "Δd = 0: forte"], ["P", 330, "Δd = λ/2: fraco"]].forEach(function (m, i) {
        el("rect", { x: 630, y: m[1] - 70, width: 40, height: 140, rx: 8, fill: LILAS, stroke: CINZA, "stroke-width": 2 }, svg);
        e["bar" + i] = el("rect", { x: 634, width: 32, rx: 5, fill: i === 0 ? D : ROXO }, svg);
        txt(svg, 650, m[1] - 80, m[0], { "text-anchor": "middle", fill: CAR, "font-size": 24 });
        txt(svg, 684, m[1] + 8, m[2], { fill: i === 0 ? DF : RT, "font-size": 19 });
      });
      return e;
    }
    function soma(x, y, t) {
      var w = 2 * Math.PI / T, k = 2 * Math.PI / LAM;
      return Math.cos(k * Math.hypot(x - AX, y - AY) - w * t) + Math.cos(k * Math.hypot(x - BX, y - BY) - w * t);
    }
    function desenha(e, t) {
      e.ondas.innerHTML = "";
      var off = (t / T) % 1;
      [[AX, AY], [BX, BY]].forEach(function (f) {
        for (var n = 0; n < 9; n++) {
          var rc = (n + off) * LAM, rr = rc + LAM / 2;
          if (rc > 10) el("circle", { cx: f[0], cy: f[1], r: rc.toFixed(1), fill: "none", stroke: ROXO, "stroke-width": 3, opacity: Math.max(0.15, 0.7 - rc / 900) }, e.ondas);
          el("circle", { cx: f[0], cy: f[1], r: rr.toFixed(1), fill: "none", stroke: ROXO, "stroke-width": 1, "stroke-dasharray": "4 6", opacity: Math.max(0.1, 0.5 - rr / 900) }, e.ondas);
        }
      });
      [[QX, QY, 150], [PX, PY, 330]].forEach(function (p, i) {
        var v = soma(p[0], p[1], t) / 2, h = Math.max(4, 66 * Math.abs(v));
        e["bar" + i].setAttribute("y", (p[2] - h).toFixed(1));
        e["bar" + i].setAttribute("height", (2 * h).toFixed(1));
      });
    }
    return laco(monta, desenha, 0.2);
  })();

  /* ---------- oo-acus-a-batimento: duas ondas de frequências próximas e a soma delas. A soma fica forte (em fase)
     e fraca (em oposição) periodicamente. Desenho fora de escala: 20 e 22 oscilações na janela. */
  window.QuarksAnimacoes["oo-acus-a-batimento"] = (function () {
    var X0 = 40, X1 = 820, N1 = 20, N2 = 22, VEL = 0.25;
    function monta(box) {
      var svg = svgBase(box, 840, 400), e = {};
      el("line", { x1: X0, y1: 50, x2: X1, y2: 50, stroke: LIN, "stroke-width": 2 }, svg);
      el("line", { x1: X0, y1: 130, x2: X1, y2: 130, stroke: LIN, "stroke-width": 2 }, svg);
      el("line", { x1: X0, y1: 280, x2: X1, y2: 280, stroke: LIN, "stroke-width": 2 }, svg);
      e.a = el("path", { fill: "none", stroke: ROXO, "stroke-width": 3 }, svg);
      e.b = el("path", { fill: "none", stroke: D, "stroke-width": 3 }, svg);
      e.env = el("path", { fill: "none", stroke: QUENTE, "stroke-width": 3, "stroke-dasharray": "8 6" }, svg);
      e.s = el("path", { fill: "none", stroke: CAR, "stroke-width": 4 }, svg);
      txt(svg, X0, 20, "f₁", { fill: ROXO, "font-size": 22 });
      txt(svg, X0, 100, "f₂ (um pouco maior)", { fill: DF, "font-size": 22 });
      txt(svg, X0, 190, "soma", { fill: CAR, "font-size": 22 });
      e.f = txt(svg, 0, 390, "forte", { "text-anchor": "middle", fill: QE, "font-size": 22 });
      e.fr = txt(svg, 0, 390, "fraco", { "text-anchor": "middle", fill: CINZA, "font-size": 22 });
      return e;
    }
    function desenha(e, t) {
      var L = X1 - X0, sh = t * VEL, a = "", b = "", s = "", env = "";
      for (var x = X0; x <= X1; x += 2) {
        var u = (x - X0) / L - sh;
        var y1 = Math.sin(2 * Math.PI * N1 * u), y2 = Math.sin(2 * Math.PI * N2 * u);
        var c = (x === X0 ? "M" : "L") + x + " ";
        a += c + (50 - 22 * y1).toFixed(1);
        b += c + (130 - 22 * y2).toFixed(1);
        s += c + (280 - 40 * (y1 + y2)).toFixed(1);
        env += c + (280 - 80 * Math.abs(Math.cos(Math.PI * (N2 - N1) * u))).toFixed(1);
      }
      e.a.setAttribute("d", a); e.b.setAttribute("d", b); e.s.setAttribute("d", s); e.env.setAttribute("d", env);
      /* máximo do envelope: cos(π·2·u) = ±1 → u = k/2; mínimo em u = 1/4 + k/2 */
      var xf = X0 + L * (((sh % 0.5) + 0.5) % 0.5), xr = xf + L / 4;
      if (xf < X0 + 30) xf += L / 2;
      if (xr > X1 - 30) xr -= L / 2;
      e.f.setAttribute("x", xf.toFixed(1)); e.fr.setAttribute("x", xr.toFixed(1));
    }
    return laco(monta, desenha, 0.1);
  })();

  document.addEventListener("DOMContentLoaded", function () {
    ["oo-acus-a-tubo", "oo-acus-a-trovao", "oo-acus-a-meios", "oo-acus-a-timbre", "oo-acus-a-esfera", "oo-acus-a-sonar", "oo-acus-a-interf", "oo-acus-a-batimento"].forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
