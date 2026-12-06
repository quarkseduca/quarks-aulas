/* Animações das partes 1 a 3 de Ondas (Física, PISM II): conceito e classificação, pulsos, ondas periódicas,
   frentes de onda, reflexão, refração, difração e polarização.
   Todas as animações deste arquivo começam por "oo-onda-a-". Só rodam na tela aberta, depois do clique que mostra a figura,
   e mostram a figura parada quando o sistema pede menos movimento (prefers-reduced-motion). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var D = "#0F8B8D", DF = "#0B6B6D", ROXO = "#6551D1", RT = "#3F2FA0", AM = "#FFD10C", CAR = "#292B2C", CINZA = "#5E5A70", LIN = "#DCD6F3";
  var AGUA = "#BFE6E6", AGUA2 = "#DFF3F3";
  var TAU = Math.PI * 2;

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
  function fmt(n, casas) { return n.toFixed(casas || 0).replace(".", ","); }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  function seta(pai, x1, y1, x2, y2, cor, larg) {
    var g = el("g", {}, pai), a = Math.atan2(y2 - y1, x2 - x1), s = 14;
    el("line", { x1: x1, y1: y1, x2: x2 - Math.cos(a) * 6, y2: y2 - Math.sin(a) * 6, stroke: cor, "stroke-width": larg || 4, "stroke-linecap": "round" }, g);
    el("path", { d: "M" + x2 + " " + y2 + " L" + (x2 - s * Math.cos(a - 0.45)) + " " + (y2 - s * Math.sin(a - 0.45)) + " L" + (x2 - s * Math.cos(a + 0.45)) + " " + (y2 - s * Math.sin(a + 0.45)) + " Z", fill: cor }, g);
    return g;
  }
  function setaDupla(pai, x1, y1, x2, y2, cor) {
    var g = el("g", {}, pai);
    seta(g, (x1 + x2) / 2, (y1 + y2) / 2, x2, y2, cor, 3);
    seta(g, (x1 + x2) / 2, (y1 + y2) / 2, x1, y1, cor, 3);
    return g;
  }
  function caminho(fn, x0, x1, passo) {
    var d = "";
    for (var x = x0; x <= x1 + 0.01; x += passo) d += (d ? " L" : "M") + x.toFixed(1) + " " + fn(x).toFixed(1);
    return d;
  }
  function gauss(u) { return Math.exp(-u * u); }
  /* Laço contínuo: desenha(estado, t) com t em segundos; parado em tFixo quando pedem menos movimento. */
  function laco(monta, desenha, tFixo) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, tFixo || 0); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          desenha(e, (agora - t0) / 1000);
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, tFixo || 0); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, tFixo || 0); }
    };
  }

  /* ---------- oo-onda-a-rolha: ondas na superfície da água passam por uma rolha. A onda anda para a direita;
     a rolha só sobe, desce e vai um pouco para a frente e para trás (onda mista), e fica no lugar. */
  window.QuarksAnimacoes["oo-onda-a-rolha"] = laco(function (box) {
    var svg = svgBase(box, 820, 400), e = {};
    e.agua = el("path", { fill: AGUA, stroke: DF, "stroke-width": 4 }, svg);
    el("ellipse", { cx: 410, cy: 200, rx: 9, ry: 30, fill: "none", stroke: ROXO, "stroke-width": 2.5, "stroke-dasharray": "5 6" }, svg);
    e.rolha = el("g", {}, svg);
    el("rect", { x: -22, y: -40, width: 44, height: 46, rx: 12, fill: "#C98A4B", stroke: CAR, "stroke-width": 3 }, e.rolha);
    el("line", { x1: 410, y1: 290, x2: 410, y2: 384, stroke: ROXO, "stroke-width": 3, "stroke-dasharray": "6 6" }, svg);
    txt(svg, 422, 380, "a rolha fica no lugar", { fill: RT, "font-size": 24 });
    seta(svg, 470, 40, 680, 40, D, 5);
    txt(svg, 690, 50, "a onda anda", { fill: DF, "font-size": 24 });
    return e;
  }, function (e, t) {
    var L = 300, A = 32, T = 2.6;
    function y(x) { return 200 + A * Math.sin(TAU * (x / L - t / T)); }
    e.agua.setAttribute("d", caminho(y, 0, 820, 10) + " L820 300 L0 300 Z");
    var fase = TAU * (410 / L - t / T);
    var dy = A * Math.sin(fase), dx = 9 * Math.cos(fase);
    e.rolha.setAttribute("transform", "translate(" + (410 - dx).toFixed(1) + " " + (200 + dy).toFixed(1) + ")");
  }, 0.3);

  /* ---------- oo-onda-a-tipos: em cima, onda transversal numa corda (cada ponto sobe e desce);
     embaixo, onda longitudinal numa mola (cada espira vai e volta na direção da propagação: compressões e rarefações). */
  window.QuarksAnimacoes["oo-onda-a-tipos"] = laco(function (box) {
    var svg = svgBase(box, 860, 470), e = { pts: [], esp: [] };
    txt(svg, 20, 34, "transversal", { fill: RT, "font-size": 28 });
    seta(svg, 600, 26, 800, 26, D, 4);
    txt(svg, 600, 62, "propagação", { fill: DF, "font-size": 22 });
    for (var i = 0; i < 27; i++) e.pts.push(el("circle", { cx: 40 + i * 30, cy: 140, r: i === 9 ? 11 : 8, fill: i === 9 ? ROXO : D }, svg));
    e.vert = setaDupla(svg, 0, -54, 0, 54, ROXO);
    txt(svg, 20, 284, "longitudinal", { fill: RT, "font-size": 28 });
    for (var j = 0; j < 40; j++) e.esp.push(el("line", { x1: 0, y1: 330, x2: 0, y2: 420, stroke: j === 14 ? ROXO : CINZA, "stroke-width": j === 14 ? 6 : 3.5, "stroke-linecap": "round" }, svg));
    e.hor = setaDupla(svg, -22, 0, 22, 0, ROXO);
    e.rot = txt(svg, 0, 456, "", { "text-anchor": "middle", fill: DF, "font-size": 22 });
    return e;
  }, function (e, t) {
    var L = 300, T = 2.4, A = 50;
    e.pts.forEach(function (c, i) {
      var x = 40 + i * 30;
      c.setAttribute("cy", (140 - A * Math.sin(TAU * (x / L - t / T))).toFixed(1));
    });
    e.vert.setAttribute("transform", "translate(310 140)");
    var xs = [];
    e.esp.forEach(function (l, j) {
      var x0 = 40 + j * 20, x = x0 + 13 * Math.sin(TAU * (x0 / L - t / T));
      xs.push(x);
      l.setAttribute("x1", x.toFixed(1)); l.setAttribute("x2", x.toFixed(1));
    });
    e.hor.setAttribute("transform", "translate(" + (40 + 14 * 20) + " 312)");
    /* rótulo da compressão: onde as espiras estão mais juntas, entre x = 120 e 760 */
    var melhor = 0, dmin = 1e9;
    for (var k = 4; k < xs.length - 4; k++) { var d = xs[k + 1] - xs[k]; if (d < dmin) { dmin = d; melhor = k; } }
    e.rot.setAttribute("x", ((xs[melhor] + xs[melhor + 1]) / 2).toFixed(1));
    e.rot.textContent = "compressão";
  }, 0.4);

  /* ---------- oo-onda-a-pulso: um pulso corre pela corda. O ponto roxo só sobe e desce:
     sobe quando a frente do pulso chega, desce quando a traseira passa. */
  window.QuarksAnimacoes["oo-onda-a-pulso"] = laco(function (box) {
    var svg = svgBase(box, 860, 400), e = {};
    el("rect", { x: 0, y: 160, width: 26, height: 160, rx: 6, fill: CINZA }, svg);
    e.corda = el("path", { fill: "none", stroke: D, "stroke-width": 6, "stroke-linecap": "round" }, svg);
    el("line", { x1: 470, y1: 90, x2: 470, y2: 300, stroke: LIN, "stroke-width": 3, "stroke-dasharray": "6 6" }, svg);
    e.ponto = el("circle", { cx: 470, cy: 260, r: 12, fill: ROXO, stroke: "#fff", "stroke-width": 3 }, svg);
    e.setaP = el("g", {}, svg);
    e.rot = txt(svg, 500, 360, "", { fill: RT, "font-size": 26 });
    e.v = el("g", {}, svg);
    seta(e.v, -60, 0, 60, 0, CAR, 4);
    txt(e.v, 0, -14, "v", { "text-anchor": "middle", "font-style": "italic", "font-size": 28 });
    return e;
  }, function (e, t) {
    var V = 170, ciclo = 6.4, u = t % ciclo, c = -80 + V * u, A = 120, W = 60;
    function y(x) { return 260 - A * gauss((x - c) / W); }
    e.corda.setAttribute("d", caminho(y, 26, 840, 6));
    var yp = y(470);
    /* à frente da crista (c < 470) o ponto sobe; atrás dela, desce */
    var subir = (470 - c) > 0;
    var mov = Math.abs(470 - c) < 6 ? "no alto: parado" : (gauss((470 - c) / W) < 0.02 ? "parado" : (subir ? "sobe" : "desce"));
    e.ponto.setAttribute("cy", yp.toFixed(1));
    e.setaP.innerHTML = "";
    if (mov === "sobe") seta(e.setaP, 446, yp - 10, 446, yp - 66, ROXO, 4);
    if (mov === "desce") seta(e.setaP, 446, yp + 10, 446, yp + 66, ROXO, 4);
    e.rot.textContent = "o ponto " + mov;
    e.v.setAttribute("transform", "translate(" + Math.max(100, Math.min(760, c)).toFixed(1) + " 70)");
  }, 2.7);

  /* ---------- oo-onda-a-reflexao: o mesmo pulso chega a uma ponta fixa (em cima) e a uma ponta livre (embaixo).
     Na fixa, volta invertido; na livre, o anel sobe junto e o pulso volta do mesmo lado. Mesma velocidade na ida e na volta. */
  window.QuarksAnimacoes["oo-onda-a-reflexao"] = laco(function (box) {
    var svg = svgBase(box, 860, 500), e = {};
    txt(svg, 20, 34, "ponta fixa", { fill: RT, "font-size": 28 });
    el("rect", { x: 790, y: 50, width: 30, height: 190, rx: 6, fill: CINZA }, svg);
    e.c1 = el("path", { fill: "none", stroke: D, "stroke-width": 6, "stroke-linecap": "round" }, svg);
    e.r1 = txt(svg, 400, 34, "", { fill: DF, "font-size": 24 });
    txt(svg, 20, 284, "ponta livre", { fill: RT, "font-size": 28 });
    el("line", { x1: 790, y1: 290, x2: 790, y2: 490, stroke: CINZA, "stroke-width": 8, "stroke-linecap": "round" }, svg);
    e.c2 = el("path", { fill: "none", stroke: D, "stroke-width": 6, "stroke-linecap": "round" }, svg);
    e.anel = el("ellipse", { cx: 790, cy: 410, rx: 14, ry: 9, fill: "none", stroke: ROXO, "stroke-width": 5 }, svg);
    e.r2 = txt(svg, 400, 284, "", { fill: DF, "font-size": 24 });
    return e;
  }, function (e, t) {
    var L = 790, V = 230, ini = -80, fim = 2 * L + 80, ciclo = (fim - ini) / V + 0.8;
    var c = ini + V * Math.min(t % ciclo, (fim - ini) / V), A = 80, W = 48;
    function g(x) { return A * gauss((x - c) / W); }
    function g2(x) { return A * gauss((2 * L - x - c) / W); }
    e.c1.setAttribute("d", caminho(function (x) { return 150 - g(x) + g2(x); }, 20, L, 6));
    e.c2.setAttribute("d", caminho(function (x) { return 410 - g(x) - g2(x); }, 20, L, 6));
    e.anel.setAttribute("cy", (410 - g(L) - g2(L)).toFixed(1));
    var voltou = c > L + 40;
    e.r1.textContent = voltou ? "volta invertido" : (c > L - 120 ? "chegando à parede…" : "pulso para cima");
    e.r2.textContent = voltou ? "volta do mesmo lado" : (c > L - 120 ? "o anel sobe junto…" : "pulso para cima");
  }, 4.4);

  /* ---------- oo-onda-a-juncao: um pulso chega à junção J de duas cordas. Em cima, da leve (fina) para a pesada (grossa):
     o refletido volta invertido e o refratado segue mais devagar. Embaixo, da pesada para a leve: o refletido volta sem
     inverter e o refratado segue mais depressa. O refratado nunca inverte. Amplitudes pelas fórmulas das cordas. */
  window.QuarksAnimacoes["oo-onda-a-juncao"] = laco(function (box) {
    var svg = svgBase(box, 860, 500), e = { lin: [] };
    var J = 430;
    [[150, "leve", "pesada"], [400, "pesada", "leve"]].forEach(function (r, i) {
      var g = el("g", {}, svg);
      txt(g, 20, r[0] - 104, "da " + r[1] + " para a " + r[2], { fill: RT, "font-size": 26 });
      var esq = el("path", { fill: "none", stroke: D, "stroke-width": r[1] === "leve" ? 4 : 11, "stroke-linecap": "round" }, g);
      var dir = el("path", { fill: "none", stroke: DF, "stroke-width": r[2] === "leve" ? 4 : 11, "stroke-linecap": "round" }, g);
      el("circle", { cx: J, cy: r[0], r: 8, fill: ROXO }, g);
      var jt = txt(g, J, r[0] + 46, "J", { "text-anchor": "middle", fill: ROXO, "font-size": 24 });
      e.lin.push({ y0: r[0], esq: esq, dir: dir, v1: r[1] === "leve" ? 230 : 120, v2: r[2] === "leve" ? 230 : 120, jt: jt,
        rot: txt(g, 860, r[0] - 104, "", { "text-anchor": "end", fill: DF, "font-size": 22 }) });
    });
    e.J = J;
    return e;
  }, function (e, t) {
    var J = e.J, A = 70, W = 44, ini = -80;
    e.lin.forEach(function (l) {
      var v1 = l.v1, v2 = l.v2, r = (v2 - v1) / (v1 + v2), tau = 2 * v2 / (v1 + v2);
      var dur = Math.max((J - ini + 480) / v1, (J - ini) / v1 + 420 / v2), ciclo = 7.2;
      var u = Math.min(t % ciclo, dur), c = ini + v1 * u;
      function inc(x) { return A * gauss((x - c) / W); }
      l.esq.setAttribute("d", caminho(function (x) { return l.y0 - inc(x) - r * inc(2 * J - x); }, 20, J, 5));
      l.dir.setAttribute("d", caminho(function (x) { return l.y0 - tau * inc(J + (x - J) * v1 / v2); }, J, 840, 5));
      l.rot.textContent = c > J + 60 ? (r < 0 ? "refletido invertido · refratado mais lento" : "refletido sem inverter · refratado mais rápido") : "";
    });
  }, 4.9);

  /* ---------- oo-onda-a-periodica: onda periódica numa corda. Uma crista (amarela) é seguida durante um período:
     nesse tempo ela anda exatamente um comprimento de onda. O ponto roxo, parado em x, faz um MHS. */
  window.QuarksAnimacoes["oo-onda-a-periodica"] = laco(function (box) {
    var svg = svgBase(box, 860, 460), e = {};
    var X0 = 220, LB = 240;
    el("line", { x1: 20, y1: 250, x2: 840, y2: 250, stroke: LIN, "stroke-width": 3 }, svg);
    el("line", { x1: X0, y1: 110, x2: X0, y2: 380, stroke: CINZA, "stroke-width": 2.5, "stroke-dasharray": "7 6" }, svg);
    el("line", { x1: X0 + LB, y1: 110, x2: X0 + LB, y2: 380, stroke: CINZA, "stroke-width": 2.5, "stroke-dasharray": "7 6" }, svg);
    setaDupla(svg, X0 + 4, 104, X0 + LB - 4, 104, RT);
    txt(svg, X0 + LB / 2, 90, "λ", { "text-anchor": "middle", fill: RT, "font-size": 34, "font-style": "italic" });
    e.corda = el("path", { fill: "none", stroke: D, "stroke-width": 6, "stroke-linecap": "round" }, svg);
    e.crista = el("circle", { r: 13, fill: AM, stroke: CAR, "stroke-width": 3 }, svg);
    e.ponto = el("circle", { cx: 640, r: 11, fill: ROXO, stroke: "#fff", "stroke-width": 3 }, svg);
    setaDupla(svg, 606, 170, 606, 330, ROXO);
    txt(svg, 640, 150, "MHS", { "text-anchor": "middle", fill: RT, "font-size": 22 });
    e.relogio = txt(svg, 20, 440, "", { fill: CAR, "font-size": 28, style: "font-variant-numeric:tabular-nums" });
    e.msg = txt(svg, 330, 440, "", { fill: DF, "font-size": 26 });
    e.X0 = X0; e.LB = LB;
    return e;
  }, function (e, t) {
    var T = 2.5, A = 70, L = e.LB, ciclo = T + 1.2, u = t % ciclo, tt = Math.min(u, T);
    /* a crista seguida está em X0 no início do período; o resto da onda anda junto, sem parar no fim */
    var desloc = L * tt / T;
    function y(x) { return 250 - A * Math.cos(TAU * (x - e.X0 - desloc) / L); }
    e.corda.setAttribute("d", caminho(y, 20, 840, 6));
    e.crista.setAttribute("cx", (e.X0 + desloc).toFixed(1));
    e.crista.setAttribute("cy", 250 - A);
    e.ponto.setAttribute("cy", y(640).toFixed(1));
    e.relogio.textContent = "t = " + fmt(tt / T, 2) + " T";
    e.msg.textContent = u >= T ? "em 1 período, a onda anda 1 λ" : "";
  }, 1.25);

  /* ---------- oo-onda-a-frentes: à esquerda, frentes circulares saindo de um ponto (a pedra no lago);
     à direita, frentes retas (a régua). Os raios de onda são perpendiculares às frentes. */
  window.QuarksAnimacoes["oo-onda-a-frentes"] = laco(function (box) {
    var svg = svgBase(box, 860, 440), e = { circ: [], ret: [] };
    var cp = el("clipPath", { id: "oo-onda-a-cp-frentes" }, el("defs", {}, svg));
    el("rect", { x: 0, y: 40, width: 400, height: 360, rx: 18 }, cp);
    el("rect", { x: 0, y: 40, width: 400, height: 360, rx: 18, fill: AGUA2 }, svg);
    el("rect", { x: 450, y: 40, width: 400, height: 360, rx: 18, fill: AGUA2 }, svg);
    var gc = el("g", { "clip-path": "url(#oo-onda-a-cp-frentes)" }, svg);
    for (var i = 0; i < 6; i++) e.circ.push(el("circle", { cx: 200, cy: 220, fill: "none", stroke: D, "stroke-width": 4 }, gc));
    el("circle", { cx: 200, cy: 220, r: 9, fill: CAR }, svg);
    [0, 1, 2, 3].forEach(function (k) {
      var a = k * Math.PI / 2 + Math.PI / 4;
      seta(svg, 200 + 30 * Math.cos(a), 220 + 30 * Math.sin(a), 200 + 150 * Math.cos(a), 220 + 150 * Math.sin(a), ROXO, 3);
    });
    for (var j = 0; j < 7; j++) e.ret.push(el("line", { y1: 60, y2: 380, stroke: D, "stroke-width": 4 }, svg));
    el("rect", { x: 462, y: 60, width: 12, height: 320, rx: 5, fill: CINZA }, svg);
    [140, 220, 300].forEach(function (yy) { seta(svg, 500, yy, 820, yy, ROXO, 3); });
    txt(svg, 200, 26, "frentes circulares", { "text-anchor": "middle", fill: RT, "font-size": 24 });
    txt(svg, 650, 26, "frentes retas", { "text-anchor": "middle", fill: RT, "font-size": 24 });
    txt(svg, 430, 432, "raios de onda (setas) perpendiculares às frentes", { "text-anchor": "middle", fill: ROXO, "font-size": 22 });
    return e;
  }, function (e, t) {
    var V = 40, LB = 50, R = 300;
    e.circ.forEach(function (c, i) {
      var r = (V * t + i * LB) % R;
      c.setAttribute("r", Math.max(0.1, r).toFixed(1));
      c.setAttribute("opacity", Math.max(0, 1 - r / R).toFixed(2));
    });
    e.ret.forEach(function (l, j) {
      var x = 480 + (V * t + j * LB) % 350;
      l.setAttribute("x1", x.toFixed(1)); l.setAttribute("x2", x.toFixed(1));
      l.setAttribute("opacity", Math.max(0, 1 - (x - 480) / 360).toFixed(2));
    });
  }, 0.6);

  /* ---------- oo-onda-a-huygens: cada ponto de uma frente reta vira fonte de ondas secundárias, que crescem até o raio v·t.
     A nova frente é a linha que tangencia todas elas. */
  window.QuarksAnimacoes["oo-onda-a-huygens"] = laco(function (box) {
    var svg = svgBase(box, 760, 440), e = { sec: [] };
    var X = 150;
    el("line", { x1: X, y1: 50, x2: X, y2: 390, stroke: D, "stroke-width": 5 }, svg);
    txt(svg, X, 420, "frente no instante 0", { "text-anchor": "middle", fill: DF, "font-size": 22 });
    for (var i = 0; i < 7; i++) {
      var y = 70 + i * 50;
      e.sec.push({ y: y, p: el("path", { fill: "none", stroke: ROXO, "stroke-width": 2.5, "stroke-dasharray": "6 5" }, svg) });
      el("circle", { cx: X, cy: y, r: 7, fill: ROXO }, svg);
    }
    e.nova = el("line", { y1: 50, y2: 390, stroke: AM, "stroke-width": 7, "stroke-linecap": "round" }, svg);
    e.rot = txt(svg, 0, 36, "", { "text-anchor": "middle", fill: "#8A6A00", "font-size": 22 });
    e.raio = el("g", {}, svg);
    e.X = X;
    return e;
  }, function (e, t) {
    var V = 80, ciclo = 5.2, u = Math.min(t % ciclo, 4), r = V * u;
    e.sec.forEach(function (c) {
      var rr = Math.max(0.1, r);
      /* só a metade da frente: as ondas secundárias que interessam são as que andam para a frente */
      c.p.setAttribute("d", "M" + e.X + " " + (c.y - rr).toFixed(1) + " A" + rr.toFixed(1) + " " + rr.toFixed(1) + " 0 0 1 " + e.X + " " + (c.y + rr).toFixed(1));
    });
    var xn = e.X + r;
    e.nova.setAttribute("x1", xn.toFixed(1)); e.nova.setAttribute("x2", xn.toFixed(1));
    e.nova.setAttribute("opacity", r > 20 ? 1 : 0);
    e.rot.setAttribute("x", Math.min(640, Math.max(e.X + 150, xn)).toFixed(1));
    e.rot.textContent = r > 120 ? "nova frente (tangente)" : "";
    e.raio.innerHTML = "";
    if (r > 40) {
      seta(e.raio, e.X + 8, 220, xn - 8, 220, CAR, 3);
      txt(e.raio, (e.X + xn) / 2, 210, "v·t", { "text-anchor": "middle", "font-size": 22, "font-style": "italic" });
    }
  }, 3.2);

  /* ---------- oo-onda-a-refracao: vista de cima de um tanque. Frentes retas passam da parte funda (mais rápida)
     para a rasa (mais lenta): a frequência é a mesma, as frentes ficam mais juntas (λ menor) e o raio se aproxima da normal.
     Ângulos coerentes com a lei de Snell: sen θ2 = sen θ1 · v2/v1. */
  window.QuarksAnimacoes["oo-onda-a-refracao"] = laco(function (box) {
    var svg = svgBase(box, 860, 480), e = { f1: [], f2: [] };
    var defs = el("defs", {}, svg), JX = 430, H = 480;
    var c1 = el("clipPath", { id: "oo-onda-a-cp-r1" }, defs), c2 = el("clipPath", { id: "oo-onda-a-cp-r2" }, defs);
    el("rect", { x: 0, y: 0, width: JX, height: H }, c1);
    el("rect", { x: JX, y: 0, width: 860 - JX, height: H }, c2);
    el("rect", { x: 0, y: 0, width: JX, height: H, fill: AGUA }, svg);
    el("rect", { x: JX, y: 0, width: 860 - JX, height: H, fill: AGUA2 }, svg);
    var g1 = el("g", { "clip-path": "url(#oo-onda-a-cp-r1)" }, svg), g2 = el("g", { "clip-path": "url(#oo-onda-a-cp-r2)" }, svg);
    for (var i = 0; i < 14; i++) { e.f1.push(el("line", { stroke: DF, "stroke-width": 4 }, g1)); e.f2.push(el("line", { stroke: DF, "stroke-width": 4 }, g2)); }
    el("line", { x1: JX, y1: 0, x2: JX, y2: H, stroke: CAR, "stroke-width": 3, "stroke-dasharray": "10 7" }, svg);
    /* raio e normal no ponto (JX, 250) */
    var th1 = 50 * Math.PI / 180, razao = 0.6, th2 = Math.asin(Math.sin(th1) * razao);
    el("line", { x1: JX - 150, y1: 250, x2: JX + 150, y2: 250, stroke: CINZA, "stroke-width": 2.5, "stroke-dasharray": "5 5" }, svg);
    seta(svg, JX - 200 * Math.cos(th1), 250 - 200 * Math.sin(th1), JX, 250, ROXO, 4);
    seta(svg, JX, 250, JX + 200 * Math.cos(th2), 250 + 200 * Math.sin(th2), ROXO, 4);
    txt(svg, JX - 112, 228, "θ₁", { fill: ROXO, "font-size": 24 });
    txt(svg, JX + 72, 300, "θ₂", { fill: ROXO, "font-size": 24 });
    el("rect", { x: 10, y: 444, width: 230, height: 34, rx: 8, fill: "#fff", opacity: 0.9 }, svg);
    el("rect", { x: JX + 8, y: 444, width: 310, height: 34, rx: 8, fill: "#fff", opacity: 0.9 }, svg);
    txt(svg, 20, 470, "funda: mais rápida", { fill: DF, "font-size": 24 });
    txt(svg, JX + 16, 470, "rasa: mais lenta, λ menor", { fill: DF, "font-size": 24 });
    e.th1 = th1; e.th2 = th2; e.razao = razao; e.JX = JX;
    return e;
  }, function (e, t) {
    var L1 = 70, V1 = 45, L2 = L1 * e.razao, JX = e.JX;
    var c1 = Math.cos(e.th1), s1 = Math.sin(e.th1), c2 = Math.cos(e.th2), s2 = Math.sin(e.th2);
    var base = (V1 * t) % L1;
    e.f1.forEach(function (l, i) {
      var s = base + (i - 7) * L1 + 330;
      /* reta x·cosθ1 + y·senθ1 = s */
      l.setAttribute("x1", ((s - (-40) * s1) / c1).toFixed(1)); l.setAttribute("y1", -40);
      l.setAttribute("x2", ((s - 520 * s1) / c1).toFixed(1)); l.setAttribute("y2", 520);
      var sb = (s - JX * c1) * L2 / L1;
      var f2 = e.f2[i];
      /* reta (x − JX)·cosθ2 + y·senθ2 = sb */
      f2.setAttribute("x1", (JX + (sb - (-40) * s2) / c2).toFixed(1)); f2.setAttribute("y1", -40);
      f2.setAttribute("x2", (JX + (sb - 520 * s2) / c2).toFixed(1)); f2.setAttribute("y2", 520);
    });
  }, 0.5);

  /* ---------- oo-onda-a-difracao: ondas retas chegam a uma fenda larga (muito maior que λ: passam quase retas)
     e a uma fenda estreita (menor que λ: se abrem em círculos). */
  window.QuarksAnimacoes["oo-onda-a-difracao"] = laco(function (box) {
    var svg = svgBase(box, 860, 440), e = { pain: [] };
    var defs = el("defs", {}, svg);
    [[0, 150, "fenda larga"], [450, 22, "fenda estreita"]].forEach(function (p, k) {
      var x0 = p[0], W = 400, bx = x0 + 150, cy = 230, ab = p[1];
      var cp = el("clipPath", { id: "oo-onda-a-cp-d" + k }, defs);
      el("rect", { x: x0, y: 50, width: W, height: 360, rx: 16 }, cp);
      el("rect", { x: x0, y: 50, width: W, height: 360, rx: 16, fill: AGUA2 }, svg);
      var g = el("g", { "clip-path": "url(#oo-onda-a-cp-d" + k + ")" }, svg), fr = [];
      for (var i = 0; i < 8; i++) fr.push({ antes: el("line", { y1: 60, y2: 400, stroke: D, "stroke-width": 4 }, g), depois: el("path", { fill: "none", stroke: D, "stroke-width": 4 }, g) });
      el("rect", { x: bx - 6, y: 50, width: 12, height: cy - ab / 2 - 50, fill: CAR }, svg);
      el("rect", { x: bx - 6, y: cy + ab / 2, width: 12, height: 410 - cy - ab / 2, fill: CAR }, svg);
      txt(svg, x0 + W / 2, 34, p[2], { "text-anchor": "middle", fill: RT, "font-size": 24 });
      e.pain.push({ x0: x0, bx: bx, cy: cy, ab: ab, fr: fr });
    });
    txt(svg, 430, 436, "mesmo λ nas duas: só muda o tamanho da abertura", { "text-anchor": "middle", fill: CINZA, "font-size": 21 });
    return e;
  }, function (e, t) {
    var V = 36, LB = 40;
    e.pain.forEach(function (p) {
      p.fr.forEach(function (f, i) {
        var x = p.x0 + 10 + (V * t + i * LB) % (LB * 8);
        if (x < p.bx) {
          f.antes.setAttribute("x1", x.toFixed(1)); f.antes.setAttribute("x2", x.toFixed(1)); f.antes.setAttribute("opacity", 1);
          f.depois.setAttribute("d", "");
        } else {
          f.antes.setAttribute("opacity", 0);
          var d = x - p.bx, op = Math.max(0, 1 - d / 260);
          if (d < 1) { f.depois.setAttribute("d", ""); return; }
          var ya = p.cy - p.ab / 2, yb = p.cy + p.ab / 2, s;
          if (p.ab > 60) {
            /* fenda larga: segmento reto com as pontas curvando de leve (arcos pequenos nas bordas) */
            var a = 0.55;
            s = "M" + (p.bx + d * Math.cos(a)).toFixed(1) + " " + (ya - d * Math.sin(a)).toFixed(1) +
              " A" + d.toFixed(1) + " " + d.toFixed(1) + " 0 0 1 " + (p.bx + d).toFixed(1) + " " + ya +
              " L" + (p.bx + d).toFixed(1) + " " + yb +
              " A" + d.toFixed(1) + " " + d.toFixed(1) + " 0 0 1 " + (p.bx + d * Math.cos(a)).toFixed(1) + " " + (yb + d * Math.sin(a)).toFixed(1);
          } else {
            s = "M" + p.bx + " " + (p.cy - d).toFixed(1) + " A" + d.toFixed(1) + " " + d.toFixed(1) + " 0 0 1 " + p.bx + " " + (p.cy + d).toFixed(1);
          }
          f.depois.setAttribute("d", s);
          f.depois.setAttribute("opacity", op.toFixed(2));
        }
      });
    });
  }, 4.2);

  /* ---------- oo-onda-a-polarizacao: uma corda vibra em várias direções (não polarizada), passa por uma fenda vertical
     (sai só a vibração vertical: polarizada) e chega a uma fenda horizontal, que barra tudo: depois dela a corda fica reta.
     A vibração fora do plano da tela aparece inclinada (perspectiva). */
  window.QuarksAnimacoes["oo-onda-a-polarizacao"] = laco(function (box) {
    var svg = svgBase(box, 860, 420), e = {};
    var Y = 230;
    e.s1 = el("path", { fill: "none", stroke: D, "stroke-width": 5, "stroke-linecap": "round" }, svg);
    e.s2 = el("path", { fill: "none", stroke: D, "stroke-width": 5, "stroke-linecap": "round" }, svg);
    el("line", { x1: 620, y1: Y, x2: 840, y2: Y, stroke: D, "stroke-width": 5, "stroke-linecap": "round" }, svg);
    /* fenda vertical */
    el("path", { d: "M300 110 L330 90 L330 350 L300 370 Z", fill: "#B9B4CC", stroke: CAR, "stroke-width": 3 }, svg);
    el("path", { d: "M311 140 L319 134 L319 326 L311 332 Z", fill: "#fff", stroke: CAR, "stroke-width": 2 }, svg);
    /* fenda horizontal */
    el("path", { d: "M580 110 L610 90 L610 350 L580 370 Z", fill: "#B9B4CC", stroke: CAR, "stroke-width": 3 }, svg);
    el("path", { d: "M582 236 L608 218 L608 226 L582 244 Z", fill: "#fff", stroke: CAR, "stroke-width": 2 }, svg);
    /* estrela de direções e seta vertical */
    var est = el("g", { transform: "translate(150 60)" }, svg);
    [0, 45, 90, 135].forEach(function (a) { var r = a * Math.PI / 180; setaDupla(est, -30 * Math.cos(r), -30 * Math.sin(r), 30 * Math.cos(r), 30 * Math.sin(r), ROXO); });
    setaDupla(svg, 455, 30, 455, 90, ROXO);
    txt(svg, 150, 410, "não polarizada", { "text-anchor": "middle", fill: RT, "font-size": 23 });
    txt(svg, 455, 410, "polarizada (vertical)", { "text-anchor": "middle", fill: RT, "font-size": 23 });
    txt(svg, 730, 410, "barrada", { "text-anchor": "middle", fill: RT, "font-size": 23 });
    txt(svg, 315, 80, "fenda vertical", { "text-anchor": "middle", fill: CAR, "font-size": 20 });
    txt(svg, 600, 80, "fenda horizontal", { "text-anchor": "middle", fill: CAR, "font-size": 20 });
    e.Y = Y;
    return e;
  }, function (e, t) {
    var L = 120, T = 1.6, A = 80, Y = e.Y;
    /* trecho 1: a direção de vibração muda a cada meio comprimento de onda */
    var ang = [0, 60, 120, 20, 150, 90, 40];
    var d = "";
    for (var x = 20; x <= 316; x += 4) {
      var fase = TAU * (x / L - t / T), ondaN = Math.floor((x / L - t / T) * 2), a = ang[((ondaN % ang.length) + ang.length) % ang.length] * Math.PI / 180;
      var m = A * Math.sin(fase), vy = -m * Math.cos(a) - 0.35 * m * Math.sin(a), vx = 0.5 * m * Math.sin(a);
      d += (d ? " L" : "M") + (x + vx).toFixed(1) + " " + (Y + vy).toFixed(1);
    }
    e.s1.setAttribute("d", d);
    e.s2.setAttribute("d", caminho(function (x) {
      var env = Math.min(1, (x - 316) / 30) * Math.min(1, (596 - x) / 30);
      return Y - A * env * Math.sin(TAU * (x / L - t / T));
    }, 316, 596, 4));
  }, 0.3);

  document.addEventListener("DOMContentLoaded", function () {
    ["oo-onda-a-rolha", "oo-onda-a-tipos", "oo-onda-a-pulso", "oo-onda-a-reflexao", "oo-onda-a-juncao", "oo-onda-a-periodica",
      "oo-onda-a-frentes", "oo-onda-a-huygens", "oo-onda-a-refracao", "oo-onda-a-difracao", "oo-onda-a-polarizacao"].forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
