/* Animações de Radioatividade, partes 1 e 2 (Química, PISM III). Prefixo ra-.
   Regra: só se movem na tela aberta (.slide.ativo) e depois que a figura aparece (data-anima-passo);
   com prefers-reduced-motion, cada uma mostra o quadro final, parado.
   - ra-chapa     Becquerel: o sal de urânio, no escuro, mancha aos poucos a chapa fotográfica embrulhada em papel preto.
   - ra-faixa     gráfico N × Z: os núcleos estáveis aparecem numa faixa que se afasta da reta N = Z; o iodo-131 fica acima dela.
   - ra-placas    o feixe sai do bloco de chumbo e passa entre placas eletrizadas: alfa desvia pouco para a placa negativa,
                  beta desvia muito para a positiva, gama segue reta.
   - ra-penetra   papel, alumínio e chumbo: a alfa para no papel, a beta no alumínio, e a gama só enfraquece no chumbo.
   - ra-beta      dentro do núcleo, um nêutron vira próton e um elétron (a beta) sai em alta velocidade.
   - ra-alfa      o urânio-238 lança uma alfa (2 prótons e 2 nêutrons) e vira tório-234; as somas de cima e de baixo aparecem.
   - ra-serie     a série do urânio-238 num gráfico A × Z: cada alfa desce 4 e volta 2; cada beta avança 1. Contadores de alfas e betas.
   - ra-nucleos   64 núcleos: a cada meia-vida, metade dos que restam se transforma (64, 32, 16, 8, 4).
   - ra-curva     40 mg de iodo-131 (meia-vida de 8 dias): a curva se desenha e os pontos 40, 20, 10, 5 aparecem a cada 8 dias. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "Figtree,'Segoe UI',sans-serif";
  var ROXO = "#6551D1", ROXO_T = "#3F2FA0", CARVAO = "#292B2C", CINZA = "#8C84B8", LILAS = "#E4DEFB";
  var PROTON = "#E2553D", NEUTRON = "#A9A4BF", ALFA = "#E2553D", BETA = "#2F7FD8", GAMA = "#E8B400";

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-family": FONTE }, at || {}), pai);
    t.innerHTML = s;
    return t;
  }
  function parado() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function lim(u) { return Math.max(0, Math.min(1, u)); }
  function suave(u) { u = lim(u); return u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; }
  function op(e, v) { e.setAttribute("opacity", lim(v).toFixed(2)); }
  function sorteio(i) { var x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 " + w + " " + h, "aria-hidden": "true" }, box);
    svg.style.cssText = "display:block;width:100%;height:100%;overflow:visible";
    return svg;
  }
  function tracoParcial(path, u) {
    var L = path.getTotalLength ? path.getTotalLength() : 1000;
    path.style.strokeDasharray = L + " " + L;
    path.style.strokeDashoffset = (L * (1 - lim(u))).toFixed(1);
  }
  function seta(pai, x0, y0, x1, y1, cor, larg) {
    var g = el("g", {}, pai), a = Math.atan2(y1 - y0, x1 - x0), p = 16;
    el("line", { x1: x0, y1: y0, x2: x1 - Math.cos(a) * 5, y2: y1 - Math.sin(a) * 5, stroke: cor, "stroke-width": larg || 5, "stroke-linecap": "round" }, g);
    el("path", { d: "M" + (x1 - p * Math.cos(a - .45)) + " " + (y1 - p * Math.sin(a - .45)) + " L" + x1 + " " + y1 + " L" + (x1 - p * Math.cos(a + .45)) + " " + (y1 - p * Math.sin(a + .45)), fill: "none", stroke: cor, "stroke-width": larg || 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
    return g;
  }
  /* núcleo desenhado como um cacho de prótons e nêutrons */
  function nucleo(pai, cx, cy, np, nn, raio) {
    var g = el("g", {}, pai), tot = np + nn, bolas = [];
    for (var i = 0; i < tot; i++) {
      var r = raio * Math.sqrt((i + .5) / tot), a = i * 2.39996;
      bolas.push(el("circle", { cx: cx + r * Math.cos(a), cy: cy + r * Math.sin(a), r: 11, fill: (i % 2 === 0 && bolas.filter(function (b) { return b._p; }).length < np) ? PROTON : NEUTRON, stroke: "#fff", "stroke-width": 2 }, g));
      bolas[i]._p = bolas[i].getAttribute("fill") === PROTON;
    }
    g._bolas = bolas;
    return g;
  }

  function cria(nome, monta, desenha) {
    function prepara(box) { var E = box._ra = monta(box); E.vez = 0; desenha(E, 0, false); return E; }
    window.QuarksAnimacoes[nome] = {
      inicia: prepara,
      zera: function (box) { if (box._ra) box._ra.vez = -1; prepara(box); },
      roda: function (box) {
        if (box._ra) box._ra.vez = -1;
        var E = prepara(box), slide = box.closest(".slide");
        if (parado()) { desenha(E, 999, true); return; }
        var t0 = null, ultimo = 0, pausa = 0;
        function quadro(agora) {
          if (box._ra !== E || E.vez !== 0) return;
          if (slide && !slide.classList.contains("ativo")) { t0 = null; requestAnimationFrame(quadro); return; }
          if (t0 === null) t0 = agora - pausa;
          if (agora - ultimo > 33) { ultimo = agora; pausa = agora - t0; desenha(E, pausa / 1000, false); }
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      }
    };
  }

  /* ---------- ra-chapa ---------- */
  cria("ra-chapa", function (box) {
    var W = 760, H = 380, svg = svgBase(box, W, H), E = { svg: svg, raios: [] };
    el("rect", { x: 140, y: 230, width: 480, height: 60, rx: 8, fill: "#3B3550" }, svg);
    E.mancha = el("ellipse", { cx: 380, cy: 260, rx: 120, ry: 22, fill: "#ECE7FF", opacity: 0 }, svg);
    el("rect", { x: 140, y: 214, width: 480, height: 18, rx: 6, fill: "#1D1A26" }, svg);
    el("path", { d: "M330 210 L350 150 L410 150 L430 210 Z", fill: "#E9E36A", stroke: "#B9A81E", "stroke-width": 4, "stroke-linejoin": "round" }, svg);
    for (var i = 0; i < 9; i++) E.raios.push(el("circle", { r: 5, fill: "#A3E635" }, svg));
    txt(svg, 380, 130, "sal de urânio", { "font-size": 24, "font-weight": 800, fill: CARVAO, "text-anchor": "middle" });
    txt(svg, 640, 228, "papel preto", { "font-size": 22, "font-weight": 700, fill: CARVAO });
    txt(svg, 640, 268, "chapa fotográfica", { "font-size": 22, "font-weight": 700, fill: CARVAO });
    E.dias = txt(svg, 140, 340, "", { "font-size": 24, "font-weight": 800, fill: ROXO_T });
    return E;
  }, function (E, t, final) {
    E.raios.forEach(function (r, i) {
      var u = ((t * .7 + sorteio(i)) % 1), x = 345 + 70 * sorteio(i + 9);
      r.setAttribute("cx", x); r.setAttribute("cy", 210 + u * 50); op(r, final ? 0 : 1 - u * .6);
    });
    op(E.mancha, (t - .5) / 5 * .9);
    E.dias.textContent = "no escuro, sem receber luz: dia " + Math.min(5, 1 + Math.floor(t / 1.2));
    if (final) E.dias.textContent = "no escuro, a chapa ficou manchada";
  });

  /* ---------- ra-faixa ---------- */
  cria("ra-faixa", function (box) {
    var W = 760, H = 560, svg = svgBase(box, W, H), E = { svg: svg, pts: [] };
    function X(z) { return 80 + z * 7.2; } function Y(n) { return 500 - n * 3.4; }
    el("path", { d: "M80 500 H720 M80 500 V40", stroke: CARVAO, "stroke-width": 3 }, svg);
    txt(svg, 740, 488, "Z (prótons)", { "font-size": 22, "font-weight": 700, fill: CARVAO, "text-anchor": "end" });
    txt(svg, 92, 46, "N (nêutrons)", { "font-size": 22, "font-weight": 700, fill: CARVAO });
    [20, 40, 60, 80].forEach(function (z) { txt(svg, X(z), 524, z, { "font-size": 18, fill: CARVAO, "text-anchor": "middle" }); });
    [40, 80, 120].forEach(function (n) { txt(svg, 72, Y(n) + 6, n, { "font-size": 18, fill: CARVAO, "text-anchor": "end" }); });
    E.reta = el("path", { d: "M" + X(0) + " " + Y(0) + " L" + X(88) + " " + Y(88), stroke: CINZA, "stroke-width": 3, "stroke-dasharray": "10 8" }, svg);
    E.retaT = txt(svg, X(88) + 4, Y(88) + 34, "N = Z", { "font-size": 22, "font-weight": 700, fill: CINZA, "text-anchor": "end" });
    for (var z = 2; z <= 83; z += 1) {
      if (z === 43 || z === 61) continue;
      var n0 = z + 0.0065 * z * z;
      for (var k = -1; k <= 1; k++) {
        if (sorteio(z * 3 + k) < .35) continue;
        E.pts.push(el("circle", { cx: X(z), cy: Y(n0 + k * (1 + z / 40)), r: 4, fill: ROXO }, svg));
      }
    }
    E.iodo = el("g", {}, svg);
    el("circle", { cx: X(53), cy: Y(78), r: 10, fill: "#E2553D", stroke: "#fff", "stroke-width": 3 }, E.iodo);
    txt(E.iodo, X(53) - 16, Y(78) - 18, "iodo-131: nêutrons demais", { "font-size": 22, "font-weight": 800, fill: "#C2412C", "text-anchor": "end" });
    E.pb = el("g", {}, svg);
    el("circle", { cx: X(82), cy: Y(126), r: 9, fill: ROXO_T, stroke: "#fff", "stroke-width": 3 }, E.pb);
    txt(E.pb, X(82) - 14, Y(126) - 14, "chumbo-208", { "font-size": 20, "font-weight": 800, fill: ROXO_T, "text-anchor": "end" });
    return E;
  }, function (E, t) {
    tracoParcial(E.reta, t / 1); op(E.retaT, (t - .8) / .4);
    var n = E.pts.length;
    E.pts.forEach(function (p, i) { op(p, (t - 1 - 2.2 * i / n) / .3); });
    op(E.pb, (t - 3.4) / .4); op(E.iodo, (t - 4) / .5);
  });

  /* ---------- ra-placas ---------- */
  cria("ra-placas", function (box) {
    var W = 900, H = 420, svg = svgBase(box, W, H), E = { svg: svg, part: [] };
    el("rect", { x: 20, y: 150, width: 120, height: 120, rx: 10, fill: "#7C7892" }, svg);
    el("rect", { x: 70, y: 200, width: 70, height: 20, fill: "#3B3550" }, svg);
    el("circle", { cx: 84, cy: 210, r: 9, fill: "#A3E635" }, svg);
    txt(svg, 80, 300, "bloco de chumbo", { "font-size": 20, "font-weight": 700, fill: CARVAO, "text-anchor": "middle" });
    el("rect", { x: 300, y: 60, width: 340, height: 18, rx: 6, fill: BETA }, svg);
    txt(svg, 470, 48, "placa negativa (−)", { "font-size": 22, "font-weight": 800, fill: BETA, "text-anchor": "middle" });
    el("rect", { x: 300, y: 342, width: 340, height: 18, rx: 6, fill: PROTON }, svg);
    txt(svg, 470, 396, "placa positiva (+)", { "font-size": 22, "font-weight": 800, fill: PROTON, "text-anchor": "middle" });
    el("rect", { x: 860, y: 60, width: 16, height: 300, rx: 5, fill: "#D9D4EA" }, svg);
    var cam = {
      a: function (u) { var x = 140 + 720 * u, d = x > 300 ? Math.pow((x - 300) / 560, 2) * 70 : 0; return [x, 210 - d]; },
      g: function (u) { return [140 + 720 * u, 210]; },
      b: function (u) { var x = 140 + 720 * u, d = x > 300 ? Math.pow((x - 300) / 380, 2) * 125 : 0; return [Math.min(x, 680), 210 + Math.min(d, 125)]; }
    };
    E.cam = cam; E.trilhas = {};
    [["a", ALFA], ["g", GAMA], ["b", BETA]].forEach(function (k) {
      var d = ""; for (var u = 0; u <= 1.001; u += .02) { var p = cam[k[0]](u); d += (u === 0 ? "M" : "L") + p[0].toFixed(1) + " " + p[1].toFixed(1) + " "; }
      E.trilhas[k[0]] = el("path", { d: d, fill: "none", stroke: k[1], "stroke-width": 4, "stroke-dasharray": "8 8", opacity: .55 }, svg);
      for (var i = 0; i < 3; i++) E.part.push({ k: k[0], i: i, c: el("circle", { r: k[0] === "a" ? 11 : (k[0] === "b" ? 6 : 7), fill: k[1] }, svg) });
    });
    E.rot = el("g", {}, svg);
    txt(E.rot, 780, 150, "α", { "font-size": 40, "font-weight": 800, fill: ALFA, "font-style": "italic" });
    txt(E.rot, 780, 200, "γ", { "font-size": 40, "font-weight": 800, fill: "#B08800", "font-style": "italic" });
    txt(E.rot, 700, 330, "β", { "font-size": 40, "font-weight": 800, fill: BETA, "font-style": "italic" });
    return E;
  }, function (E, t, final) {
    E.part.forEach(function (p) {
      var u = ((t / 3 + p.i / 3) % 1), q = E.cam[p.k](u);
      p.c.setAttribute("cx", q[0]); p.c.setAttribute("cy", q[1]); op(p.c, final ? 0 : 1);
    });
    ["a", "g", "b"].forEach(function (k) { tracoParcial(E.trilhas[k], t / 2); });
    op(E.rot, (t - 2) / .6);
  });

  /* ---------- ra-penetra ---------- */
  cria("ra-penetra", function (box) {
    var W = 1000, H = 380, svg = svgBase(box, W, H), E = { svg: svg, faixas: [] };
    var bar = [[360, 8, "#F3EFE2", "#C9C1A0", "papel"], [560, 22, "#C9CED6", "#8F97A3", "alumínio"], [760, 60, "#6E6A80", "#4A4660", "chumbo"]];
    bar.forEach(function (b) {
      el("rect", { x: b[0], y: 40, width: b[1], height: 290, rx: 4, fill: b[2], stroke: b[3], "stroke-width": 3 }, svg);
      txt(svg, b[0] + b[1] / 2, 362, b[4], { "font-size": 24, "font-weight": 800, fill: CARVAO, "text-anchor": "middle" });
    });
    [["α", ALFA, 100, 360], ["β", BETA, 185, 560], ["γ", GAMA, 270, 980]].forEach(function (f, i) {
      txt(svg, 30, f[2] + 12, f[0], { "font-size": 40, "font-weight": 800, fill: f[1] === GAMA ? "#B08800" : f[1], "font-style": "italic" });
      var ps = [];
      for (var k = 0; k < 5; k++) ps.push(el(i === 2 ? "rect" : "circle", i === 2 ? { width: 26, height: 8, rx: 4, fill: GAMA } : { r: i === 0 ? 11 : 6, fill: f[1] }, svg));
      E.faixas.push({ y: f[2], fim: f[3], ps: ps, gama: i === 2 });
    });
  return E;
  }, function (E, t, final) {
    E.faixas.forEach(function (f) {
      f.ps.forEach(function (p, k) {
        var u = ((t / 3.2 + k / 5) % 1), x = 70 + (f.fim - 70) * u;
        if (f.gama) { p.setAttribute("x", x - 13); p.setAttribute("y", f.y - 4); op(p, final ? 0 : (x > 820 ? .35 : 1)); }
        else { p.setAttribute("cx", Math.min(x, f.fim - 12)); p.setAttribute("cy", f.y); op(p, final ? 0 : (x >= f.fim - 14 ? 1 - (x - f.fim + 14) / 40 : 1)); }
      });
    });
  });

  /* ---------- ra-beta ---------- */
  cria("ra-beta", function (box) {
    var W = 760, H = 380, svg = svgBase(box, W, H), E = { svg: svg };
    E.nuc = nucleo(svg, 230, 190, 9, 11, 62);
    var alvo = E.nuc._bolas.filter(function (b) { return !b._p; })[2];
    E.alvo = alvo;
    E.e = el("circle", { r: 10, fill: BETA }, svg);
    E.eT = txt(svg, 0, 0, "β (elétron)", { "font-size": 24, "font-weight": 800, fill: BETA });
    E.nu = el("circle", { r: 5, fill: "#B9B4CF" }, svg);
    E.rot = txt(svg, 230, 330, "", { "font-size": 26, "font-weight": 800, fill: ROXO_T, "text-anchor": "middle" });
    E.leg = el("g", {}, svg);
    el("circle", { cx: 470, cy: 300, r: 11, fill: PROTON }, E.leg); txt(E.leg, 490, 308, "próton", { "font-size": 22, "font-weight": 700, fill: CARVAO });
    el("circle", { cx: 600, cy: 300, r: 11, fill: NEUTRON }, E.leg); txt(E.leg, 620, 308, "nêutron", { "font-size": 22, "font-weight": 700, fill: CARVAO });
    return E;
  }, function (E, t, final) {
    var c = final ? 4 : t % 6.5, x0 = +E.alvo.getAttribute("cx"), y0 = +E.alvo.getAttribute("cy");
    var vira = c > 1.5;
    E.alvo.setAttribute("fill", vira ? PROTON : NEUTRON);
    E.alvo.setAttribute("r", c > 1 && c < 1.6 ? 11 + 4 * Math.sin((c - 1) * 30) : 11);
    var u = lim((c - 1.5) / 2);
    E.e.setAttribute("cx", x0 + (700 - x0) * suave(u)); E.e.setAttribute("cy", y0 + (90 - y0) * suave(u)); op(E.e, c > 1.5 ? 1 : 0);
    E.eT.setAttribute("x", Math.min(560, x0 + (700 - x0) * suave(u) - 60)); E.eT.setAttribute("y", y0 + (90 - y0) * suave(u) - 22); op(E.eT, (c - 2.5) / .5);
    E.nu.setAttribute("cx", x0 + (640 - x0) * suave(u)); E.nu.setAttribute("cy", y0 + (260 - y0) * suave(u)); op(E.nu, c > 1.5 ? .7 : 0);
    E.rot.textContent = c < 1.5 ? "um nêutron do núcleo…" : "…vira próton (Z aumenta 1) e lança a beta";
  });

  /* ---------- ra-alfa ---------- */
  cria("ra-alfa", function (box) {
    var W = 1000, H = 360, svg = svgBase(box, W, H), E = { svg: svg };
    E.nuc = nucleo(svg, 220, 160, 14, 18, 78);
    E.nome = txt(svg, 220, 290, "urânio-238", { "font-size": 28, "font-weight": 800, fill: ROXO_T, "text-anchor": "middle" });
    E.alfa = el("g", {}, svg);
    [[-9, -9, PROTON], [9, 9, PROTON], [9, -9, NEUTRON], [-9, 9, NEUTRON]].forEach(function (b) { el("circle", { cx: b[0], cy: b[1], r: 11, fill: b[2], stroke: "#fff", "stroke-width": 2 }, E.alfa); });
    E.alfaT = txt(svg, 0, 0, "alfa: 2 prótons + 2 nêutrons", { "font-size": 22, "font-weight": 800, fill: ALFA, "text-anchor": "middle" });
    E.conta = el("g", {}, svg);
    txt(E.conta, 640, 230, "em cima: 238 = 234 + 4", { "font-size": 30, "font-weight": 800, fill: CARVAO });
    txt(E.conta, 640, 280, "embaixo: 92 = 90 + 2", { "font-size": 30, "font-weight": 800, fill: CARVAO });
    return E;
  }, function (E, t, final) {
    var c = final ? 5 : t % 8, u = suave((c - 1) / 1.6);
    E.alfa.setAttribute("transform", "translate(" + (270 + 520 * u) + "," + (150 - 40 * u) + ")");
    op(E.alfa, c > .8 ? 1 : 0);
    E.alfaT.setAttribute("x", 270 + 520 * u); E.alfaT.setAttribute("y", 150 - 40 * u - 34); op(E.alfaT, (c - 2.4) / .5);
    E.nome.textContent = c < 1.6 ? "urânio-238 (Z = 92)" : "tório-234 (Z = 90)";
    op(E.conta, (c - 3) / .6);
  });

  /* ---------- ra-serie ---------- */
  var SERIE = [["U", 92, 238], ["Th", 90, 234], ["Pa", 91, 234], ["U", 92, 234], ["Th", 90, 230], ["Ra", 88, 226], ["Rn", 86, 222], ["Po", 84, 218],
    ["Pb", 82, 214], ["Bi", 83, 214], ["Po", 84, 214], ["Pb", 82, 210], ["Bi", 83, 210], ["Po", 84, 210], ["Pb", 82, 206]];
  cria("ra-serie", function (box) {
    var W = 900, H = 560, svg = svgBase(box, W, H), E = { svg: svg, passos: [] };
    function X(z) { return 110 + (z - 81) * 58; } function Y(a) { return 40 + (238 - a) * 14.4; }
    el("path", { d: "M90 520 H860 M90 520 V20", stroke: CARVAO, "stroke-width": 3 }, svg);
    for (var z = 82; z <= 92; z += 2) txt(svg, X(z), 545, z, { "font-size": 18, fill: CARVAO, "text-anchor": "middle" });
    [206, 214, 222, 230, 238].forEach(function (a) { txt(svg, 82, Y(a) + 6, a, { "font-size": 18, fill: CARVAO, "text-anchor": "end" }); });
    txt(svg, 860, 512, "Z", { "font-size": 22, "font-weight": 800, fill: CARVAO, "text-anchor": "end" });
    txt(svg, 100, 22, "A", { "font-size": 22, "font-weight": 800, fill: CARVAO });
    E.contA = txt(svg, 860, 420, "", { "font-size": 26, "font-weight": 800, fill: ALFA, "text-anchor": "end" });
    E.contB = txt(svg, 860, 456, "", { "font-size": 26, "font-weight": 800, fill: BETA, "text-anchor": "end" });
    for (var i = 0; i < SERIE.length; i++) {
      var s = SERIE[i], g = el("g", {}, svg);
      if (i > 0) {
        var p = SERIE[i - 1], alfa = s[2] !== p[2];
        seta(g, X(p[1]) + (alfa ? -10 : 14), Y(p[2]) + (alfa ? 12 : 0), X(s[1]) + (alfa ? 10 : -16), Y(s[2]) - (alfa ? 12 : 0), alfa ? ALFA : BETA, 4);
        g._alfa = alfa;
      }
      el("circle", { cx: X(s[1]), cy: Y(s[2]), r: 7, fill: i === SERIE.length - 1 ? "#2E9E6A" : ROXO_T }, g);
      var prevB = i > 0 && SERIE[i - 1][2] === s[2], nextB = i < SERIE.length - 1 && SERIE[i + 1][2] === s[2];
      if (nextB && !prevB) txt(g, X(s[1]), Y(s[2]) + 28, s[0] + "-" + s[2], { "font-size": 15, "font-weight": 700, fill: CARVAO, "text-anchor": "middle" });
      else if (prevB) txt(g, X(s[1]), Y(s[2]) - 14, s[0] + "-" + s[2], { "font-size": 15, "font-weight": 700, fill: CARVAO, "text-anchor": "middle" });
      else txt(g, X(s[1]) + 13, Y(s[2]) + 6, s[0] + "-" + s[2], { "font-size": 15, "font-weight": 700, fill: CARVAO });
      E.passos.push(g);
    }
    return E;
  }, function (E, t) {
    var na = 0, nb = 0;
    E.passos.forEach(function (g, i) {
      var v = (t - i * .5) / .4; op(g, v);
      if (v >= 1 && i > 0) { if (g._alfa) na++; else nb++; }
    });
    E.contA.textContent = "alfas: " + na; E.contB.textContent = "betas: " + nb;
  });

  /* ---------- ra-nucleos ---------- */
  cria("ra-nucleos", function (box) {
    var W = 760, H = 520, svg = svgBase(box, W, H), E = { svg: svg, bs: [] };
    var ordem = [];
    for (var i = 0; i < 64; i++) ordem.push([sorteio(i + 3), i]);
    ordem.sort(function (a, b) { return a[0] - b[0]; });
    E.morre = []; /* em que meia-vida cada núcleo se transforma (1 a 4); 4 sobram */
    for (var k = 0; k < 64; k++) { var idx = ordem[k][1]; E.morre[idx] = k < 32 ? 1 : (k < 48 ? 2 : (k < 56 ? 3 : (k < 60 ? 4 : 9))); }
    for (var j = 0; j < 64; j++) E.bs.push(el("circle", { cx: 70 + (j % 8) * 56, cy: 50 + Math.floor(j / 8) * 56, r: 20, fill: "#E2553D" }, svg));
    E.cont = txt(svg, 560, 150, "", { "font-size": 34, "font-weight": 800, fill: ROXO_T });
    E.mv = txt(svg, 560, 200, "", { "font-size": 26, "font-weight": 700, fill: CARVAO });
    el("circle", { cx: 578, cy: 300, r: 14, fill: "#E2553D" }, svg); txt(svg, 600, 308, "radioativo", { "font-size": 22, fill: CARVAO });
    el("circle", { cx: 578, cy: 344, r: 14, fill: "#C9C5DA" }, svg); txt(svg, 600, 352, "já transformado", { "font-size": 22, fill: CARVAO });
    return E;
  }, function (E, t) {
    var n = Math.min(4, Math.floor(t / 2)), resta = 64;
    E.bs.forEach(function (b, i) { var foi = E.morre[i] <= n; b.setAttribute("fill", foi ? "#C9C5DA" : "#E2553D"); if (foi) resta--; });
    E.cont.textContent = "restam " + resta;
    E.mv.textContent = n === 0 ? "início" : n + (n === 1 ? " meia-vida" : " meias-vidas");
  });

  /* ---------- ra-curva ---------- */
  cria("ra-curva", function (box) {
    var W = 760, H = 460, svg = svgBase(box, W, H), E = { svg: svg, pts: [] };
    function X(d) { return 90 + d * 19; } function Y(m) { return 400 - m * 8.8; }
    el("path", { d: "M90 400 H730 M90 400 V30", stroke: CARVAO, "stroke-width": 3 }, svg);
    txt(svg, 730, 440, "t (dias)", { "font-size": 22, "font-weight": 700, fill: CARVAO, "text-anchor": "end" });
    txt(svg, 100, 30, "m (mg)", { "font-size": 22, "font-weight": 700, fill: CARVAO });
    [0, 8, 16, 24, 32].forEach(function (d) { txt(svg, X(d), 426, d, { "font-size": 20, fill: CARVAO, "text-anchor": "middle" }); });
    [40, 20, 10, 5].forEach(function (m) { txt(svg, 80, Y(m) + 7, m, { "font-size": 20, fill: CARVAO, "text-anchor": "end" }); });
    var d = "";
    for (var x = 0; x <= 32; x += .25) d += (x === 0 ? "M" : "L") + X(x).toFixed(1) + " " + Y(40 / Math.pow(2, x / 8)).toFixed(1) + " ";
    E.curva = el("path", { d: d, fill: "none", stroke: ROXO, "stroke-width": 6, "stroke-linecap": "round" }, svg);
    [[0, 40], [8, 20], [16, 10], [24, 5], [32, 2.5]].forEach(function (p) {
      var g = el("g", {}, svg);
      el("path", { d: "M" + X(p[0]) + " 400 V" + Y(p[1]) + " H90", fill: "none", stroke: CINZA, "stroke-width": 2, "stroke-dasharray": "6 6" }, g);
      el("circle", { cx: X(p[0]), cy: Y(p[1]), r: 9, fill: "#E2553D", stroke: "#fff", "stroke-width": 3 }, g);
      txt(g, X(p[0]) + 14, Y(p[1]) - 14, (p[1] + " mg").replace(".", ","), { "font-size": 22, "font-weight": 800, fill: ROXO_T });
      E.pts.push(g);
    });
    return E;
  }, function (E, t) {
    tracoParcial(E.curva, t / 5);
    E.pts.forEach(function (g, i) { op(g, (t - i * 1.25) / .4); });
  });
})();
