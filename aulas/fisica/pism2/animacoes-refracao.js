/* Animações das partes de Refração (Física, PISM II): índice de refração, lei de Snell, reflexão total, fibra óptica,
   dioptro plano, lâmina de faces paralelas, prismas e refração na atmosfera.
   Todas as animações deste arquivo começam por "oo-refr-". Só rodam na tela aberta, depois do clique que mostra a figura,
   e mostram a figura parada quando o sistema pede menos movimento (prefers-reduced-motion).
   Os valores (índices, ângulos e espessuras) são os da apostila do PISM II, cap. 7, 7.4. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var DF = "#0B6B6D", ROXO = "#6551D1", RT = "#3F2FA0", CAR = "#292B2C", CINZA = "#5E5A70", LIN = "#DCD6F3";
  var LASER = "#E8590C", AGUA = "#BFE6E6", VIDRO = "#E3E0F5", VIDRO_B = "#9C93C4", NORMAL = "#8F8AA6";
  var RAD = Math.PI / 180;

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
  function f1(n) { return Math.round(n * 10) / 10; }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  /* Laço com começo e fim: desenha(estado, u, t), u vai de 0 a DUR; com PAUSA > 0 recomeça; com idaVolta, volta. */
  function anima(monta, desenha, DUR, PAUSA, idaVolta) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, DUR, DUR); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var t = (agora - t0) / 1000, ciclo = idaVolta ? 2 * (DUR + PAUSA) : DUR + PAUSA;
          if (PAUSA && t > ciclo) { t0 = agora; t = 0; }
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
  /* Laço sem fim (luz que corre sem parar). Com menos movimento, mostra o quadro do instante PARADO. */
  function laco(monta, desenha, PARADO) {
    return {
      roda: function (box) {
        var e = box._estado = monta(box);
        if (reduz()) { desenha(e, PARADO); return; }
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
  /* Raio de luz: linha com a ponta de seta no meio. */
  function raio(pai, cor, w, tracejado) {
    var g = el("g", {}, pai);
    var l = el("line", { stroke: cor, "stroke-width": w || 5, "stroke-linecap": "round" }, g);
    if (tracejado) l.setAttribute("stroke-dasharray", "10 9");
    var p = tracejado ? null : el("polygon", { fill: cor }, g);
    return {
      g: g,
      set: function (x1, y1, x2, y2, op) {
        l.setAttribute("x1", x1.toFixed(1)); l.setAttribute("y1", y1.toFixed(1));
        l.setAttribute("x2", x2.toFixed(1)); l.setAttribute("y2", y2.toFixed(1));
        g.setAttribute("opacity", op == null ? 1 : op);
        if (!p) return;
        var dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy);
        if (L < 30) { p.setAttribute("points", ""); return; }
        var ux = dx / L, uy = dy / L, mx = x1 + dx * 0.55, my = y1 + dy * 0.55, s = (w || 5) * 2.6;
        p.setAttribute("points", [mx + ux * s, my + uy * s, mx - ux * s * 0.6 - uy * s * 0.8, my - uy * s * 0.6 + ux * s * 0.8,
          mx - ux * s * 0.6 + uy * s * 0.8, my - uy * s * 0.6 - ux * s * 0.8].map(function (v) { return v.toFixed(1); }).join(" "));
      }
    };
  }
  /* Arco de ângulo de a1 até a2 (radianos, eixo y para baixo). */
  function arco(cx, cy, r, a1, a2) {
    var x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1), x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
    return "M" + x1.toFixed(1) + " " + y1.toFixed(1) + " A" + r + " " + r + " 0 0 " + (a2 > a1 ? 1 : 0) + " " + x2.toFixed(1) + " " + y2.toFixed(1);
  }
  /* Lei de Snell em vetores: d é a direção do raio (unitária), nr a normal unitária voltada para o lado de onde a luz vem.
     Devolve a direção refratada, ou null quando há reflexão total. */
  function refrata(d, nr, n1, n2) {
    var ci = -(d[0] * nr[0] + d[1] * nr[1]), eta = n1 / n2, k = 1 - eta * eta * (1 - ci * ci);
    if (k < 0) return null;
    var f = eta * ci - Math.sqrt(k);
    return [eta * d[0] + f * nr[0], eta * d[1] + f * nr[1]];
  }
  function angulo(a, b) { return Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1]))) / RAD; }
  function cruza(p, d, q, e) { /* ponto em que a reta p + s·d encontra a reta q + u·e */
    var den = d[0] * e[1] - d[1] * e[0];
    var s = ((q[0] - p[0]) * e[1] - (q[1] - p[1]) * e[0]) / den;
    return [p[0] + s * d[0], p[1] + s * d[1]];
  }
  function bez(p0, p1, p2, t) { var a = (1 - t) * (1 - t), b = 2 * t * (1 - t), c = t * t; return [a * p0[0] + b * p1[0] + c * p2[0], a * p0[1] + b * p1[1] + c * p2[1]]; }
  function pulso(pai) {
    var g = el("g", {}, pai);
    el("circle", { r: 18, fill: LASER, opacity: 0.22 }, g);
    el("circle", { r: 9, fill: LASER }, g);
    return { g: g, em: function (x, y, op) { g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")"); g.setAttribute("opacity", op == null ? 1 : op); } };
  }

  /* ---------- oo-refr-corrida: quatro pulsos de luz percorrem a mesma distância no vácuo, na água, no vidro e no diamante.
     Cada um anda c/n: quanto maior o índice, mais o pulso demora. Na chegada aparece a velocidade (tabela da apostila). */
  window.QuarksAnimacoes["oo-refr-corrida"] = (function () {
    var PISTAS = [
      { nome: "vácuo", n: 1, rot: "n = 1", cor: "#fff", v: "3,0" },
      { nome: "água", n: 4 / 3, rot: "n ≈ 1,33", cor: AGUA, v: "2,25" },
      { nome: "vidro", n: 1.5, rot: "n = 1,5", cor: VIDRO, v: "2,0" },
      { nome: "diamante", n: 2.4, rot: "n = 2,4", cor: "#D9EEF4", v: "1,25" }
    ], X0 = 230, X1 = 800, T0 = 1.5;
    function monta(box) {
      var svg = svgBase(box, 860, 480), e = { p: [] };
      PISTAS.forEach(function (p, i) {
        var y = 20 + i * 108;
        el("rect", { x: 210, y: y, width: 620, height: 76, rx: 14, fill: p.cor, stroke: LIN, "stroke-width": 3 }, svg);
        txt(svg, 0, y + 34, p.nome, { "font-size": 30 });
        txt(svg, 0, y + 68, p.rot, { "font-size": 24, fill: RT });
        var v = txt(svg, 500, y + 48, "v = " + p.v + " · 10⁸ m/s", { "text-anchor": "middle", "font-size": 26, fill: DF, opacity: 0 });
        e.p.push({ d: p, y: y + 38, pu: pulso(svg), v: v });
      });
      el("line", { x1: X1 + 10, y1: 12, x2: X1 + 10, y2: 444, stroke: CAR, "stroke-width": 3, "stroke-dasharray": "8 7" }, svg);
      txt(svg, 520, 474, "mesma distância: quanto maior o n, mais devagar", { "text-anchor": "middle", "font-size": 24, fill: CINZA });
      return e;
    }
    function desenha(e, t) {
      e.p.forEach(function (o) {
        var f = Math.min(1, t / (T0 * o.d.n));
        o.pu.em(X0 + (X1 - X0) * f, o.y, t > 0 ? 1 : 0.35);
        o.v.setAttribute("opacity", f >= 1 ? 1 : 0);
      });
    }
    return anima(monta, desenha, 4.2, 3);
  })();

  /* ---------- oo-refr-frentes: frentes de onda de luz chegam inclinadas do ar ao vidro (n = √3). O lado da frente que entra
     primeiro fica mais lento, as frentes se aproximam umas das outras e giram: o raio passa de 60° para 30° com a normal. */
  window.QuarksAnimacoes["oo-refr-frentes"] = (function () {
    var W = 820, H = 470, OX = 380, OY = 220, T1 = 60 * RAD, T2 = 30 * RAD, N = Math.sqrt(3), LAMB = 62, VEL = 40;
    function monta(box) {
      var svg = svgBase(box, W, H), e = { f: [] };
      var id = "oo-refr-cf" + Math.floor(Math.random() * 1e6);
      var cp = el("clipPath", { id: id }, el("defs", {}, svg));
      var A = 95 / Math.cos(T1), L = 700, f = function (p) { return p.map(function (q) { return q[0].toFixed(1) + "," + q[1].toFixed(1); }).join(" "); };
      var cima = [[OX - A, OY], [OX - A - L * Math.sin(T1), OY - L * Math.cos(T1)], [OX + A - L * Math.sin(T1), OY - L * Math.cos(T1)], [OX + A, OY]];
      var baixo = [[OX - A, OY], [OX + A, OY], [OX + A + L * Math.sin(T2), OY + L * Math.cos(T2)], [OX - A + L * Math.sin(T2), OY + L * Math.cos(T2)]];
      el("polygon", { points: f(cima) }, cp); el("polygon", { points: f(baixo) }, cp);
      el("rect", { x: 0, y: 0, width: W, height: OY, rx: 16, fill: "#fff", stroke: LIN, "stroke-width": 3 }, svg);
      el("rect", { x: 0, y: OY, width: W, height: H - OY, rx: 16, fill: VIDRO, stroke: VIDRO_B, "stroke-width": 3 }, svg);
      var cq = el("clipPath", { id: id + "q" }, cp.parentNode);
      el("rect", { x: 0, y: 0, width: W, height: H, rx: 16 }, cq);
      var fx = el("g", { "clip-path": "url(#" + id + ")" }, el("g", { "clip-path": "url(#" + id + "q)" }, svg));
      el("rect", { x: 0, y: 0, width: W, height: H, fill: LASER, opacity: 0.1 }, fx);
      for (var m = 0; m < 34; m++) e.f.push(el("polyline", { fill: "none", stroke: ROXO, "stroke-width": 4, opacity: 0.75 }, fx));
      el("line", { x1: OX, y1: 10, x2: OX, y2: H - 10, stroke: NORMAL, "stroke-width": 3, "stroke-dasharray": "10 8" }, svg);
      var r1 = raio(svg, LASER, 4), r2 = raio(svg, LASER, 4);
      r1.set(OX - 210 * Math.sin(T1), OY - 210 * Math.cos(T1), OX, OY);
      r2.set(OX, OY, OX + 230 * Math.sin(T2), OY + 230 * Math.cos(T2));
      el("path", { d: arco(OX, OY, 70, -Math.PI / 2 - T1, -Math.PI / 2), fill: "none", stroke: CAR, "stroke-width": 3 }, svg);
      el("path", { d: arco(OX, OY, 80, Math.PI / 2 - T2, Math.PI / 2), fill: "none", stroke: CAR, "stroke-width": 3 }, svg);
      txt(svg, OX - 60, OY - 82, "60°", { "font-size": 26 });
      txt(svg, OX + 18, OY + 116, "30°", { "font-size": 26 });
      txt(svg, W - 16, 42, "ar", { "text-anchor": "end", "font-size": 28 });
      txt(svg, W - 16, H - 22, "vidro (n = √3)", { "text-anchor": "end", "font-size": 28, fill: RT });
      return e;
    }
    function desenha(e, t) {
      var base = (VEL * t) % LAMB;
      e.f.forEach(function (pl, i) {
        var D = base + (i - 17) * LAMB, x0 = OX + D / Math.sin(T1);
        var a = [x0 + 900 * Math.cos(T1), OY - 900 * Math.sin(T1)], b = [x0 - 900 * Math.cos(T2), OY + 900 * Math.sin(T2)];
        pl.setAttribute("points", a[0].toFixed(1) + "," + a[1].toFixed(1) + " " + x0.toFixed(1) + "," + OY + " " + b[0].toFixed(1) + "," + b[1].toFixed(1));
      });
    }
    return laco(monta, desenha, 0.6);
  })();

  /* ---------- oo-refr-snell: o ângulo de incidência vai de 0° a 80° (ar → vidro de índice √3). O raio refratado fica sempre
     mais perto da normal, e o produto n · sen θ é o mesmo nos dois meios (contas ao vivo, ângulos arredondados). */
  window.QuarksAnimacoes["oo-refr-snell"] = (function () {
    var W = 820, H = 480, OX = 470, OY = 220, N2 = Math.sqrt(3), DUR = 6;
    function monta(box) {
      var svg = svgBase(box, W, H), e = {};
      el("rect", { x: 0, y: 0, width: W, height: OY, rx: 16, fill: "#fff", stroke: LIN, "stroke-width": 3 }, svg);
      el("rect", { x: 0, y: OY, width: W, height: H - OY, rx: 16, fill: VIDRO, stroke: VIDRO_B, "stroke-width": 3 }, svg);
      el("line", { x1: OX, y1: 10, x2: OX, y2: H - 10, stroke: NORMAL, "stroke-width": 3, "stroke-dasharray": "10 8" }, svg);
      txt(svg, OX + 8, 34, "normal", { "font-size": 22, fill: CINZA });
      e.refl = raio(svg, LASER, 4); e.inc = raio(svg, LASER, 6); e.ref = raio(svg, LASER, 6);
      e.a1 = el("path", { fill: "none", stroke: CAR, "stroke-width": 3 }, svg);
      e.a2 = el("path", { fill: "none", stroke: CAR, "stroke-width": 3 }, svg);
      txt(svg, W - 16, OY - 16, "ar (n = 1)", { "text-anchor": "end", "font-size": 26 });
      txt(svg, W - 16, OY + 36, "vidro (n = √3)", { "text-anchor": "end", "font-size": 26, fill: RT });
      e.t1 = txt(svg, 20, OY + 70, "", { "font-size": 30, style: "font-variant-numeric:tabular-nums" });
      e.t2 = txt(svg, 20, OY + 112, "", { "font-size": 30, fill: RT, style: "font-variant-numeric:tabular-nums" });
      e.p1 = txt(svg, 20, OY + 180, "", { "font-size": 26, style: "font-variant-numeric:tabular-nums" });
      e.p2 = txt(svg, 20, OY + 220, "", { "font-size": 26, fill: RT, style: "font-variant-numeric:tabular-nums" });
      return e;
    }
    function desenha(e, u) {
      var th1 = 80 * suave(u / DUR) * RAD, s2 = Math.sin(th1) / N2, th2 = Math.asin(s2), L = 230;
      e.inc.set(OX - L * Math.sin(th1), OY - L * Math.cos(th1), OX, OY);
      e.ref.set(OX, OY, OX + L * Math.sin(th2), OY + L * Math.cos(th2));
      e.refl.set(OX, OY, OX + 170 * Math.sin(th1), OY - 170 * Math.cos(th1), th1 > 0.02 ? 0.3 : 0);
      e.a1.setAttribute("d", th1 > 0.05 ? arco(OX, OY, 64, -Math.PI / 2 - th1, -Math.PI / 2) : "");
      e.a2.setAttribute("d", th2 > 0.05 ? arco(OX, OY, 76, Math.PI / 2 - th2, Math.PI / 2) : "");
      var g1 = Math.round(th1 / RAD), g2 = Math.round(th2 / RAD);
      e.t1.textContent = "θ₁ = " + g1 + "°";
      e.t2.textContent = "θ₂ = " + g2 + "°";
      e.p1.textContent = "1 · sen θ₁ = " + fmt(Math.sin(th1), 2);
      e.p2.textContent = "√3 · sen θ₂ = " + fmt(N2 * s2, 2);
    }
    return anima(monta, desenha, DUR, 1.5, true);
  })();

  /* ---------- oo-refr-limite: dentro de um vidro de índice √2 (L = 45°), o ângulo de incidência na superfície com o ar cresce.
     Abaixo de 45° a luz refrata (e um pouco reflete); em 45° sai rasante; acima, não há raio refratado: reflexão total. */
  window.QuarksAnimacoes["oo-refr-limite"] = (function () {
    var W = 820, H = 500, OX = 430, OY = 240, N = Math.sqrt(2), DUR = 8;
    function monta(box) {
      var svg = svgBase(box, W, H), e = {};
      el("rect", { x: 0, y: 0, width: W, height: OY, rx: 16, fill: "#fff", stroke: LIN, "stroke-width": 3 }, svg);
      el("rect", { x: 0, y: OY, width: W, height: H - OY, rx: 16, fill: VIDRO, stroke: VIDRO_B, "stroke-width": 3 }, svg);
      el("line", { x1: OX, y1: 60, x2: OX, y2: H - 10, stroke: NORMAL, "stroke-width": 3, "stroke-dasharray": "10 8" }, svg);
      e.refl = raio(svg, LASER, 5); e.ref = raio(svg, LASER, 5); e.inc = raio(svg, LASER, 6);
      e.a = el("path", { fill: "none", stroke: CAR, "stroke-width": 3 }, svg);
      txt(svg, W - 16, OY - 16, "ar (n = 1)", { "text-anchor": "end", "font-size": 26 });
      txt(svg, W - 16, H - 20, "vidro (n = √2)", { "text-anchor": "end", "font-size": 26, fill: RT });
      e.th = txt(svg, 20, 46, "", { "font-size": 32, style: "font-variant-numeric:tabular-nums" });
      txt(svg, 20, 88, "L = 45°", { "font-size": 30, fill: RT });
      e.est = txt(svg, 20, 140, "", { "font-size": 30 });
      return e;
    }
    function desenha(e, u) {
      var w = u / DUR, f = w < 0.45 ? 0.6 * w / 0.45 : w < 0.62 ? 0.6 : 0.6 + 0.4 * (w - 0.62) / 0.38;
      var g = 15 + 50 * f, th = g * RAD, L = 250;
      e.inc.set(OX - L * Math.sin(th), OY + L * Math.cos(th), OX, OY);
      var s = N * Math.sin(th), k = Math.min(1, Math.pow(g / 45, 4));
      if (s < 0.9995) {
        var tr = Math.asin(s);
        e.ref.set(OX, OY, OX + 230 * Math.sin(tr), OY - 230 * Math.cos(tr), 1 - 0.65 * k);
        e.refl.set(OX, OY, OX + 210 * Math.sin(th), OY + 210 * Math.cos(th), 0.25 + 0.5 * k);
      } else {
        var rasante = Math.abs(g - 45) < 0.6;
        e.ref.set(OX, OY, OX + 230, OY - 2, rasante ? 0.45 : 0);
        e.refl.set(OX, OY, OX + 210 * Math.sin(th), OY + 210 * Math.cos(th), 1);
      }
      e.a.setAttribute("d", arco(OX, OY, 66, Math.PI / 2, Math.PI / 2 + th));
      e.th.textContent = "θ = " + Math.round(g) + "°";
      if (Math.round(g) < 45) { e.est.textContent = "θ < L: refrata para o ar"; e.est.setAttribute("fill", DF); }
      else if (Math.round(g) === 45) { e.est.textContent = "θ = L: sai rasante"; e.est.setAttribute("fill", CINZA); }
      else { e.est.textContent = "θ > L: reflexão total"; e.est.setAttribute("fill", LASER); }
    }
    return anima(monta, desenha, DUR, 1.5, true);
  })();

  /* ---------- oo-refr-fibra: um pulso de luz corre pelo núcleo de uma fibra, batendo nas paredes sempre acima do ângulo limite:
     a cada batida, reflexão total, e a luz não escapa para a casca. */
  window.QuarksAnimacoes["oo-refr-fibra"] = (function () {
    var W = 860, H = 300, Y1 = 98, Y2 = 202, X0 = 20, X1 = 840, ANG = 65 * RAD, VEL = 260;
    var pts = (function () {
      var p = [[X0, (Y1 + Y2) / 2]], x = X0, y = (Y1 + Y2) / 2, sobe = true, passo = (Y2 - Y1) * Math.tan(ANG);
      x += (y - Y1) * Math.tan(ANG); y = Y1; p.push([x, y]);
      while (x < X1) { sobe = !sobe; x += passo; y = sobe ? Y1 : Y2; p.push([x, y]); }
      return p;
    })();
    var segs = [], tot = 0;
    for (var i = 1; i < pts.length; i++) { var L = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); segs.push(L); tot += L; }
    function noCaminho(s) {
      for (var i = 0; i < segs.length; i++) {
        if (s <= segs[i]) { var f = s / segs[i]; return [pts[i][0] + f * (pts[i + 1][0] - pts[i][0]), pts[i][1] + f * (pts[i + 1][1] - pts[i][1])]; }
        s -= segs[i];
      }
      return pts[pts.length - 1];
    }
    function monta(box) {
      var svg = svgBase(box, W, H), e = { bat: [] };
      var id = "oo-refr-cfi" + Math.floor(Math.random() * 1e6);
      var cp = el("clipPath", { id: id }, el("defs", {}, svg));
      el("rect", { x: X0, y: 40, width: X1 - X0, height: 220 }, cp);
      el("rect", { x: X0, y: 40, width: X1 - X0, height: 220, rx: 18, fill: VIDRO, stroke: VIDRO_B, "stroke-width": 3 }, svg);
      el("rect", { x: X0, y: Y1, width: X1 - X0, height: Y2 - Y1, fill: "#C9C1EC" }, svg);
      txt(svg, 430, 78, "casca (n menor)", { "text-anchor": "middle", "font-size": 24, fill: RT });
      txt(svg, 430, 240, "casca (n menor)", { "text-anchor": "middle", "font-size": 24, fill: RT });
      var g = el("g", { "clip-path": "url(#" + id + ")" }, svg);
      el("polyline", { points: pts.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" "), fill: "none", stroke: LASER, "stroke-width": 3, opacity: 0.3 }, g);
      pts.slice(1, -1).forEach(function (p) { e.bat.push({ p: p, c: el("circle", { cx: p[0], cy: p[1], r: 14, fill: "#FFD10C", opacity: 0 }, g) }); });
      e.pu = pulso(g);
      return e;
    }
    function desenha(e, t) {
      var s = (VEL * t) % tot, p = noCaminho(s), acum = 0;
      e.pu.em(p[0], p[1]);
      e.bat.forEach(function (b, i) {
        acum += segs[i];
        var d = s - acum;
        b.c.setAttribute("opacity", d >= 0 && d < 90 ? (0.9 * (1 - d / 90)).toFixed(2) : 0);
      });
    }
    return laco(monta, desenha, 1.9);
  })();

  /* ---------- oo-refr-dioptro: um tanque vai sendo cheio de água (n = 4/3). Dois raios saem da moeda no fundo, refratam na
     superfície e se afastam da normal; os prolongamentos (tracejados) se cruzam na imagem, mais perto da superfície. */
  window.QuarksAnimacoes["oo-refr-dioptro"] = (function () {
    var W = 760, H = 500, XL = 140, XR = 560, FUNDO = 440, TOPO = 120, XM = 300, N = 4 / 3, DUR = 4.5;
    var ANG = [9 * RAD, 15 * RAD];
    function monta(box) {
      var svg = svgBase(box, W, H), e = { r: [], p: [] };
      e.agua = el("rect", { x: XL, y: FUNDO, width: XR - XL, height: 0, fill: AGUA }, svg);
      el("path", { d: "M" + XL + " " + (TOPO - 20) + " L" + XL + " " + FUNDO + " L" + XR + " " + FUNDO + " L" + XR + " " + (TOPO - 20), fill: "none", stroke: CAR, "stroke-width": 6 }, svg);
      e.sup = el("line", { x1: XL, x2: XR, stroke: DF, "stroke-width": 3 }, svg);
      el("ellipse", { cx: XM, cy: FUNDO - 8, rx: 30, ry: 8, fill: "#C9A227", stroke: "#8A6A00", "stroke-width": 2 }, svg);
      e.img = el("ellipse", { cx: XM, rx: 30, ry: 8, fill: "#FFE27A", "fill-opacity": 0.55, stroke: "#8A6A00", "stroke-width": 2, "stroke-dasharray": "6 4" }, svg);
      ANG.forEach(function () { e.p.push(raio(svg, LASER, 3, true)); e.r.push([raio(svg, LASER, 5), raio(svg, LASER, 5)]); });
      el("line", { x1: XM, y1: TOPO - 30, x2: XM, y2: FUNDO, stroke: NORMAL, "stroke-width": 2, "stroke-dasharray": "8 7" }, svg);
      var olho = el("g", { transform: "translate(470 40)" }, svg);
      el("path", { d: "M-34 0 Q0 -24 34 0 Q0 24 -34 0 Z", fill: "#fff", stroke: CAR, "stroke-width": 3 }, olho);
      el("circle", { r: 9, fill: CAR }, olho);
      txt(svg, XL - 14, FUNDO, "moeda", { "text-anchor": "end", "font-size": 24, fill: "#8A6A00" });
      e.ti = txt(svg, XL - 14, 0, "imagem", { "text-anchor": "end", "font-size": 24, fill: LASER });
      e.real = txt(svg, XR + 14, 300, "", { "font-size": 24 });
      e.ap = txt(svg, XR + 14, 342, "", { "font-size": 24, fill: LASER });
      return e;
    }
    function desenha(e, u) {
      var h = (FUNDO - TOPO) * suave(u / DUR), ys = FUNDO - h, cruz = [];
      e.agua.setAttribute("y", ys.toFixed(1)); e.agua.setAttribute("height", h.toFixed(1));
      e.sup.setAttribute("y1", ys.toFixed(1)); e.sup.setAttribute("y2", ys.toFixed(1)); e.sup.setAttribute("opacity", h > 2 ? 1 : 0);
      var c = [XM, FUNDO - 8], linhas = [];
      ANG.forEach(function (w, i) {
        var p = [c[0] + (c[1] - ys) * Math.tan(w), ys];
        var a = h > 2 ? Math.asin(N * Math.sin(w)) : w, fim = [p[0] + (ys - 50) * Math.tan(a), 50];
        e.r[i][0].set(c[0], c[1], p[0], p[1], h > 2 ? 1 : 0);
        e.r[i][1].set(h > 2 ? p[0] : c[0], h > 2 ? p[1] : c[1], fim[0], fim[1]);
        linhas.push([p, [Math.sin(a), -Math.cos(a)]]);
      });
      var im = h > 6 ? cruza(linhas[0][0], linhas[0][1], linhas[1][0], linhas[1][1]) : c;
      ANG.forEach(function (w, i) { e.p[i].set(linhas[i][0][0], linhas[i][0][1], im[0], im[1], h > 6 ? 0.9 : 0); });
      e.img.setAttribute("cy", im[1].toFixed(1)); e.img.setAttribute("opacity", h > 6 ? 1 : 0);
      e.ti.setAttribute("y", (im[1] + 8).toFixed(1)); e.ti.setAttribute("opacity", h > 30 ? 1 : 0);
      var real = Math.round(20 * h / (FUNDO - TOPO)) / 10;
      e.real.textContent = "água: " + fmt(real, 1) + " m";
      e.ap.textContent = "parece: " + fmt(Math.round(real * 75) / 100, 2).replace(/0$/, "").replace(/,$/, "") + " m";
      e.real.setAttribute("opacity", h > 2 ? 1 : 0); e.ap.setAttribute("opacity", h > 30 ? 1 : 0);
    }
    return anima(monta, desenha, DUR, 3);
  })();

  /* ---------- oo-refr-lamina: um raio incide a 60° num bloco de vidro de faces paralelas (n = √3, r = 30°). A espessura cresce
     de 1 cm a 6 cm: o raio sempre sai paralelo ao que entrou, e o desvio lateral d = e · sen 30° / cos 30° cresce junto. */
  window.QuarksAnimacoes["oo-refr-lamina"] = (function () {
    var W = 820, H = 500, Y0 = 150, PX = 250, ESC = 40, I = 60 * RAD, R = 30 * RAD, DUR = 5;
    function monta(box) {
      var svg = svgBase(box, W, H), e = {};
      e.bloco = el("rect", { x: 20, y: Y0, width: W - 40, height: 40, rx: 6, fill: VIDRO, stroke: VIDRO_B, "stroke-width": 3 }, svg);
      e.n1 = el("line", { x1: PX, y1: Y0 - 90, x2: PX, y2: Y0 + 40, stroke: NORMAL, "stroke-width": 2, "stroke-dasharray": "8 7" }, svg);
      e.n2 = el("line", { stroke: NORMAL, "stroke-width": 2, "stroke-dasharray": "8 7" }, svg);
      e.sem = raio(svg, CINZA, 3, true);
      e.inc = raio(svg, LASER, 6); e.den = raio(svg, LASER, 6); e.sai = raio(svg, LASER, 6);
      e.d = el("line", { stroke: CAR, "stroke-width": 3 }, svg);
      e.dt = txt(svg, 0, 0, "d", { "font-size": 30, "font-style": "italic" });
      e.inc.set(PX - 230 * Math.sin(I), Y0 - 230 * Math.cos(I), PX, Y0);
      txt(svg, PX - 100, Y0 - 100, "60°", { "font-size": 26 });
      e.te = txt(svg, W - 20, 50, "", { "text-anchor": "end", "font-size": 30, style: "font-variant-numeric:tabular-nums" });
      e.td = txt(svg, W - 20, 92, "", { "text-anchor": "end", "font-size": 30, fill: LASER, style: "font-variant-numeric:tabular-nums" });
      txt(svg, 40, Y0 + 30, "vidro (n = √3)", { "font-size": 24, fill: RT });
      return e;
    }
    function desenha(e, u) {
      var esp = 1 + 5 * suave(u / DUR), hpx = esp * ESC;
      e.bloco.setAttribute("height", hpx.toFixed(1));
      var q = [PX + hpx * Math.tan(R), Y0 + hpx], dir = [Math.sin(I), Math.cos(I)], L = 170;
      e.den.set(PX, Y0, q[0], q[1]);
      e.sai.set(q[0], q[1], q[0] + L * dir[0], q[1] + L * dir[1]);
      var lsem = (q[1] + L * dir[1] - Y0) / dir[1];
      e.sem.set(PX, Y0, PX + lsem * dir[0], Y0 + lsem * dir[1]);
      e.n2.setAttribute("x1", q[0].toFixed(1)); e.n2.setAttribute("x2", q[0].toFixed(1));
      e.n2.setAttribute("y1", (q[1] - 30).toFixed(1)); e.n2.setAttribute("y2", (q[1] + 70).toFixed(1));
      var s = (q[0] - PX) * dir[0] + (q[1] - Y0) * dir[1], f = [PX + s * dir[0], Y0 + s * dir[1]];
      e.d.setAttribute("x1", q[0].toFixed(1)); e.d.setAttribute("y1", q[1].toFixed(1));
      e.d.setAttribute("x2", f[0].toFixed(1)); e.d.setAttribute("y2", f[1].toFixed(1));
      e.dt.setAttribute("x", ((q[0] + f[0]) / 2 + 10).toFixed(1)); e.dt.setAttribute("y", ((q[1] + f[1]) / 2 - 8).toFixed(1));
      e.te.textContent = "e = " + fmt(esp, 1) + " cm";
      e.td.textContent = "d = " + fmt(esp / Math.sqrt(3), 1) + " cm";
    }
    return anima(monta, desenha, DUR, 2, true);
  })();

  /* ---------- oo-refr-prisma: prisma de vidro de índice √2 e ângulo A = 60°, no ar. O ângulo de incidência varia de 30° a 70°:
     o raio sai sempre desviado para a base, e o desvio passa pelo mínimo (30°) quando i₁ = 45° (passagem simétrica). */
  window.QuarksAnimacoes["oo-refr-prisma"] = (function () {
    var W = 820, H = 500, AP = [430, 50], BE = [430 - 390 * Math.tan(30 * RAD), 440], BD = [430 + 390 * Math.tan(30 * RAD), 440];
    var N = Math.sqrt(2), DUR = 6;
    var P = [AP[0] + 0.55 * (BE[0] - AP[0]), AP[1] + 0.55 * (BE[1] - AP[1])];
    var NE = [Math.cos(30 * RAD), Math.sin(30 * RAD)];      /* normal da face esquerda, para dentro */
    var ND = [-Math.cos(30 * RAD), Math.sin(30 * RAD)];     /* normal da face direita, para dentro */
    var FD = [BD[0] - AP[0], BD[1] - AP[1]];
    function monta(box) {
      var svg = svgBase(box, W, H), e = {};
      el("polygon", { points: [AP, BE, BD].map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" "), fill: VIDRO, stroke: VIDRO_B, "stroke-width": 4, "stroke-linejoin": "round" }, svg);
      txt(svg, 430, 424, "base", { "text-anchor": "middle", "font-size": 24, fill: RT });
      txt(svg, 430, 140, "60°", { "text-anchor": "middle", "font-size": 24 });
      e.sem = raio(svg, CINZA, 3, true);
      e.inc = raio(svg, LASER, 6); e.den = raio(svg, LASER, 6); e.sai = raio(svg, LASER, 6);
      e.ti = txt(svg, 10, 44, "", { "font-size": 30, style: "font-variant-numeric:tabular-nums" });
      e.td = txt(svg, 10, 86, "", { "font-size": 30, fill: LASER, style: "font-variant-numeric:tabular-nums" });
      e.tm = txt(svg, 10, 128, "desvio mínimo", { "font-size": 28, fill: RT, opacity: 0 });
      txt(svg, W - 10, 44, "n = √2", { "text-anchor": "end", "font-size": 28, fill: RT });
      return e;
    }
    function desenha(e, u) {
      var i1 = 30 + 40 * suave(u / DUR), a = (30 - i1) * RAD, d = [Math.cos(a), Math.sin(a)];
      var r = refrata(d, [-NE[0], -NE[1]], 1, N), q = cruza(P, r, AP, FD), s = refrata(r, ND, N, 1);
      e.inc.set(P[0] - 320 * d[0], P[1] - 320 * d[1], P[0], P[1]);
      e.den.set(P[0], P[1], q[0], q[1]);
      if (s) e.sai.set(q[0], q[1], q[0] + 300 * s[0], q[1] + 300 * s[1]);
      e.sem.set(P[0], P[1], P[0] + 520 * d[0], P[1] + 520 * d[1], 0.7);
      var dv = s ? angulo(d, s) : 0;
      e.ti.textContent = "i₁ = " + Math.round(i1) + "°";
      e.td.textContent = "δ = " + Math.round(dv) + "°";
      e.tm.setAttribute("opacity", Math.abs(i1 - 45) < 2 ? 1 : 0);
    }
    return anima(monta, desenha, DUR, 1.5, true);
  })();

  /* ---------- oo-refr-prisma-total: dois prismas de vidro de 45°, 45° e 90°. A luz entra perpendicular a uma face, sem desviar,
     e chega à face inclinada a 45°, acima do ângulo limite (vidro de índice 1,5: L ≈ 42°). À esquerda, uma reflexão total
     (desvio de 90°); à direita, duas (desvio de 180°, o raio volta paralelo). */
  window.QuarksAnimacoes["oo-refr-prisma-total"] = (function () {
    var W = 820, H = 470, VEL = 230;
    var CAM = [
      [[260, 460], [260, 240], [30, 240]],
      [[540, 460], [540, 280], [700, 280], [700, 460]]
    ];
    function comp(c) { var s = 0; for (var i = 1; i < c.length; i++) s += Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1]); return s; }
    function ponto(c, s) {
      for (var i = 1; i < c.length; i++) {
        var L = Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1]);
        if (s <= L) { var f = s / L; return [c[i - 1][0] + f * (c[i][0] - c[i - 1][0]), c[i - 1][1] + f * (c[i][1] - c[i - 1][1])]; }
        s -= L;
      }
      return c[c.length - 1];
    }
    function monta(box) {
      var svg = svgBase(box, W, H), e = { pu: [], bat: [] };
      el("polygon", { points: "120,100 120,360 380,360", fill: VIDRO, stroke: VIDRO_B, "stroke-width": 4, "stroke-linejoin": "round" }, svg);
      el("polygon", { points: "460,360 780,360 620,200", fill: VIDRO, stroke: VIDRO_B, "stroke-width": 4, "stroke-linejoin": "round" }, svg);
      CAM.forEach(function (c) {
        el("polyline", { points: c.map(function (p) { return p.join(","); }).join(" "), fill: "none", stroke: LASER, "stroke-width": 4, opacity: 0.35 }, svg);
      });
      [[260, 240], [540, 280], [700, 280]].forEach(function (p) { e.bat.push(el("circle", { cx: p[0], cy: p[1], r: 15, fill: "#FFD10C", opacity: 0 }, svg)); });
      CAM.forEach(function () { e.pu.push(pulso(svg)); });
      txt(svg, 210, 50, "desvio de 90°", { "text-anchor": "middle", "font-size": 28, fill: RT });
      txt(svg, 620, 50, "desvio de 180°", { "text-anchor": "middle", "font-size": 28, fill: RT });
      txt(svg, 318, 352, "45°", { "font-size": 22, fill: CAR });
      return e;
    }
    function desenha(e, t) {
      CAM.forEach(function (c, i) {
        var L = comp(c), s = (VEL * t) % (L + 120);
        var p = ponto(c, Math.min(s, L));
        e.pu[i].em(p[0], p[1], s <= L ? 1 : 0);
      });
      var s0 = (VEL * t) % (comp(CAM[0]) + 120), s1 = (VEL * t) % (comp(CAM[1]) + 120);
      [[s0, 220], [s1, 180], [s1, 340]].forEach(function (x, i) {
        var d = x[0] - x[1];
        e.bat[i].setAttribute("opacity", d >= 0 && d < 80 ? (0.9 * (1 - d / 80)).toFixed(2) : 0);
      });
    }
    return laco(monta, desenha, 0.75);
  })();

  /* ---------- oo-refr-atmosfera: o Sol desce até ficar abaixo do horizonte. A luz dele se curva na atmosfera (o índice do ar
     cai com a altitude), e o olho, que prolonga em linha reta o raio que recebe, vê o Sol mais alto (esquema fora de escala). */
  window.QuarksAnimacoes["oo-refr-atmosfera"] = (function () {
    var W = 820, H = 470, O = [110, 380], XS = 740, DUR = 6;
    function monta(box) {
      var svg = svgBase(box, W, H), e = {};
      for (var i = 0; i < 6; i++) el("rect", { x: 0, y: 380 - (i + 1) * 50, width: W, height: 50, fill: "#C9C1EC", opacity: (0.42 - i * 0.065).toFixed(3) }, svg);
      e.sol = el("circle", { cx: XS, r: 34, fill: "#FFD10C", stroke: "#E0A800", "stroke-width": 3 }, svg);
      e.vis = el("circle", { cx: XS, r: 34, fill: "#FFE27A", "fill-opacity": 0.45, stroke: LASER, "stroke-width": 3, "stroke-dasharray": "7 6" }, svg);
      el("rect", { x: 0, y: 380, width: W, height: 90, fill: "#8C7B6B" }, svg);
      el("line", { x1: 0, y1: 380, x2: W, y2: 380, stroke: CAR, "stroke-width": 3 }, svg);
      e.curva = el("path", { fill: "none", stroke: LASER, "stroke-width": 5 }, svg);
      e.prol = raio(svg, LASER, 3, true);
      e.pu = pulso(svg);
      var p = el("g", { transform: "translate(" + O[0] + " " + O[1] + ")" }, svg);
      el("circle", { cx: -6, cy: -62, r: 12, fill: CAR }, p);
      el("path", { d: "M-6 -50 L-6 -16 M-6 -16 L-18 0 M-6 -16 L6 0 M-20 -38 L8 -38", stroke: CAR, "stroke-width": 5, "stroke-linecap": "round" }, p);
      txt(svg, 20, 430, "horizonte", { "font-size": 24, fill: "#fff" });
      e.tr = txt(svg, XS - 50, 0, "real", { "text-anchor": "end", "font-size": 24, fill: "#8A6A00" });
      e.tv = txt(svg, XS - 50, 0, "visto", { "text-anchor": "end", "font-size": 24, fill: LASER });
      txt(svg, 20, 40, "ar mais rarefeito no alto: índice menor", { "font-size": 24, fill: RT });
      return e;
    }
    function desenha(e, u, t) {
      var ys = 280 + 150 * suave(u / DUR), S = [XS - 4, ys], C = [(S[0] + O[0]) / 2, (ys + O[1] - 60) / 2 - 40];
      var Ol = [O[0], O[1] - 60], yv = Ol[1] + (C[1] - Ol[1]) * (XS - Ol[0]) / (C[0] - Ol[0]);
      e.sol.setAttribute("cy", ys.toFixed(1)); e.vis.setAttribute("cy", yv.toFixed(1));
      e.curva.setAttribute("d", "M" + S[0].toFixed(1) + " " + S[1].toFixed(1) + " Q" + C[0].toFixed(1) + " " + C[1].toFixed(1) + " " + Ol[0] + " " + Ol[1]);
      e.prol.set(Ol[0], Ol[1], XS - 36, yv + (Ol[1] - yv) * 36 / (XS - Ol[0]), 0.9);
      var f = ((t || 0) % 2.2) / 2.2, p = bez(S, C, Ol, f);
      e.pu.em(p[0], p[1], ys < 372 || f > 0.05 ? 1 : 0);
      e.tr.setAttribute("y", (ys + 8).toFixed(1)); e.tr.setAttribute("opacity", ys < 370 ? 1 : 0);
      e.tv.setAttribute("y", (yv - 40).toFixed(1));
    }
    return anima(monta, desenha, DUR, 2.5, true);
  })();

  /* ---------- oo-refr-miragem: a luz do céu desce em direção ao asfalto quente. O ar colado à pista é mais quente e tem índice
     menor; a luz se afasta da normal camada após camada, sofre reflexão total e sobe para o olho. O olho prolonga o raio
     em linha reta e vê o céu "no chão", como uma poça (esquema fora de escala). */
  window.QuarksAnimacoes["oo-refr-miragem"] = (function () {
    var W = 820, H = 440, A = [60, 120], C = [420, 440], E = [760, 280], DUR = 3.2;
    function monta(box) {
      var svg = svgBase(box, W, H), e = {};
      el("rect", { x: 0, y: 0, width: W, height: 345, rx: 16, fill: "#EEF7FB" }, svg);
      for (var i = 0; i < 4; i++) el("rect", { x: 0, y: 300 + i * 11.25, width: W, height: 11.25, fill: "#FFB37A", opacity: (0.12 + i * 0.12).toFixed(2) }, svg);
      el("rect", { x: 0, y: 345, width: W, height: 95, fill: "#5E5A70" }, svg);
      el("line", { x1: 40, y1: 392, x2: 140, y2: 392, stroke: "#fff", "stroke-width": 5 }, svg);
      el("line", { x1: 220, y1: 392, x2: 320, y2: 392, stroke: "#fff", "stroke-width": 5 }, svg);
      e.poca = el("ellipse", { cx: 520, cy: 372, rx: 90, ry: 14, fill: "#A9D8EE", opacity: 0 }, svg);
      e.curva = el("path", { fill: "none", stroke: LASER, "stroke-width": 5, "stroke-dasharray": "2000", "stroke-dashoffset": "2000" }, svg);
      e.prol = raio(svg, LASER, 3, true);
      e.pu = pulso(svg);
      var olho = el("g", { transform: "translate(" + (E[0] + 30) + " " + E[1] + ")" }, svg);
      el("path", { d: "M-28 0 Q0 -20 28 0 Q0 20 -28 0 Z", fill: "#fff", stroke: CAR, "stroke-width": 3 }, olho);
      el("circle", { cx: -8, r: 8, fill: CAR }, olho);
      txt(svg, A[0], A[1] - 24, "luz do céu", { "font-size": 26, fill: DF });
      txt(svg, 20, 324, "ar mais quente: índice menor", { "font-size": 22, fill: "#9A3A00" });
      e.tp = txt(svg, 520, 430, "o olho vê o céu no chão", { "text-anchor": "middle", "font-size": 24, fill: "#fff", opacity: 0 });
      e.L = 0;
      return e;
    }
    function desenha(e, u) {
      var f = suave(u / DUR);
      e.curva.setAttribute("d", "M" + A.join(" ") + " Q" + C.join(" ") + " " + E.join(" "));
      if (!e.L) { try { e.L = e.curva.getTotalLength(); } catch (x) { e.L = 900; } if (!e.L) e.L = 900; e.curva.setAttribute("stroke-dasharray", e.L.toFixed(0)); }
      e.curva.setAttribute("stroke-dashoffset", (e.L * (1 - f)).toFixed(1));
      var p = bez(A, C, E, f);
      e.pu.em(p[0], p[1], f < 0.995 ? 1 : 0);
      var dir = [C[0] - E[0], C[1] - E[1]], k = (378 - E[1]) / dir[1], fim = [E[0] + k * dir[0], 378];
      var g = Math.max(0, (u - DUR) / 0.6);
      e.prol.set(E[0], E[1], fim[0], fim[1], Math.min(1, g));
      e.poca.setAttribute("opacity", Math.min(0.9, g).toFixed(2));
      e.tp.setAttribute("opacity", Math.min(1, g).toFixed(2));
    }
    return anima(monta, desenha, DUR + 0.6, 2.5);
  })();

  document.addEventListener("DOMContentLoaded", function () {
    Object.keys(window.QuarksAnimacoes).forEach(function (nome) {
      if (nome.indexOf("oo-refr-") !== 0) return;
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
