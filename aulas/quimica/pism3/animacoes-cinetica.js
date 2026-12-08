/* Animações de Cinética química (Química, PISM III): Velocidade das reações e Fatores que alteram a velocidade. Prefixo cq-.
   Regra: só se movem na tela aberta (.slide.ativo) e depois que a figura aparece (data-anima-passo);
   com prefers-reduced-motion, cada uma mostra o quadro final, parado.
   - cq-escalas    quatro transformações e o tempo de cada uma (fósforo, leite, ferrugem, petróleo): as barras enchem em ritmos muito diferentes.
   - cq-curva      gráfico concentração × tempo da decomposição do N2O5 (tabela da apostila) que se desenha uma vez e fica;
                   data-produtos="1" desenha também NO2 e O2; data-trechos="1" marca as inclinações de cada intervalo.
   - cq-proporcao  2 N2O5 → 4 NO2 + O2: as moléculas somem e aparecem, e os contadores mantêm a razão 2 : 4 : 1.
   - cq-colisao    duas colisões entre A2 e B2: de lado e com energia (forma 2 AB) e de ponta (as moléculas voltam sem reagir). Ciclo de 7 s.
   - cq-ativacao   diagrama de entalpia com o complexo ativado: data-r, data-c, data-p (kJ), data-cat (pico com catalisador),
                   data-inv="1" mostra também a Ea da inversa; desenha uma vez e fica.
   - cq-maxwell    distribuição das energias das moléculas em duas temperaturas, com a linha da Ea e as áreas que reagem.
   - cq-luz        mistura de H2 e Cl2: no escuro as moléculas só se chocam; a luz entra, quebra o Cl2 e a reação se espalha. Ciclo de 8 s.
   - cq-caixa      partículas num recipiente: data-n (quantas); os choques acendem; dois recipientes lado a lado comparam concentrações.
   - cq-cubo       o cubo de 2 cm se divide em 8 cubinhos de 1 cm: a área conta 24 → 48 cm².
   - cq-volume     volume de gás × tempo para duas condições (data-modo="concentracao" ou "catalisador"): as curvas sobem com
                   inclinações diferentes e chegam ao mesmo volume final.
   - cq-enzima     modelo chave-fechadura: o substrato certo encaixa no sítio ativo, se parte em dois produtos e sai; o errado não encaixa. Ciclo de 7 s. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "Figtree,'Segoe UI',sans-serif";
  var ROXO = "#6551D1", ROXO_T = "#3F2FA0", CARVAO = "#292B2C", CINZA = "#8C84B8", QUENTE = "#E2553D", FRIO = "#2F8FD8",
      AMARELO = "#FFD10C", VERDE = "#1E9E6A", LILAS = "#F1EEFD", LILAS2 = "#DCD5FA";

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
  function sorteio(i) { var x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 " + w + " " + h, "aria-hidden": "true" }, box);
    svg.style.cssText = "display:block;width:100%;height:100%;overflow:visible";
    return svg;
  }
  function sub(s) { return s.replace(/_(\d+)/g, '<tspan baseline-shift="sub" font-size="70%">$1</tspan>'); }
  function seta(pai, x0, y0, x1, y1, cor, larg) {
    var g = el("g", {}, pai), ang = Math.atan2(y1 - y0, x1 - x0), p = 16;
    el("line", { x1: x0, y1: y0, x2: x1 - Math.cos(ang) * 5, y2: y1 - Math.sin(ang) * 5, stroke: cor, "stroke-width": larg || 5, "stroke-linecap": "round" }, g);
    el("path", { d: "M" + (x1 - p * Math.cos(ang - .45)) + " " + (y1 - p * Math.sin(ang - .45)) + " L" + x1 + " " + y1 + " L" +
                 (x1 - p * Math.cos(ang + .45)) + " " + (y1 - p * Math.sin(ang + .45)), fill: "none", stroke: cor, "stroke-width": larg || 5,
                 "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
    return g;
  }
  function op(e, v) { e.setAttribute("opacity", lim(v).toFixed(2)); }
  function traco(path, u) {
    var L = path.getTotalLength ? path.getTotalLength() : 1000;
    path.style.strokeDasharray = L + " " + L;
    path.style.strokeDashoffset = (L * (1 - lim(u))).toFixed(1);
  }
  function eixos(svg, x0, y0, x1, yT, rx, ry) {
    seta(svg, x0, y0 + 8, x0, yT - 10, CARVAO, 4); seta(svg, x0 - 8, y0, x1 + 12, y0, CARVAO, 4);
    if (ry) txt(svg, x0 + 14, yT + 4, ry, { "font-weight": 800, "font-size": 24, fill: CARVAO });
    if (rx) txt(svg, x1 + 12, y0 + 62, rx, { "text-anchor": "end", "font-weight": 700, "font-size": 22, fill: CARVAO });
  }

  /* Motor comum: monta(box) devolve o estado; desenha(E, t, final) põe o quadro do instante t (s). */
  function cria(nome, monta, desenha) {
    function prepara(box) { var E = box._cq = monta(box); E.vez = 0; desenha(E, 0, false); return E; }
    window.QuarksAnimacoes[nome] = {
      inicia: prepara,
      zera: function (box) { if (box._cq) box._cq.vez = -1; prepara(box); },
      roda: function (box) {
        if (box._cq) box._cq.vez = -1;
        var E = prepara(box), slide = box.closest(".slide");
        if (parado()) { desenha(E, 999, true); return; }
        var t0 = null, ultimo = 0, pausa = 0;
        function quadro(agora) {
          if (box._cq !== E || E.vez !== 0) return;
          if (slide && !slide.classList.contains("ativo")) { t0 = null; requestAnimationFrame(quadro); return; }
          if (t0 === null) t0 = agora - pausa;
          if (agora - ultimo > 33) { ultimo = agora; pausa = agora - t0; desenha(E, pausa / 1000, false); }
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      }
    };
  }

  /* ---------- cq-escalas ---------- */
  cria("cq-escalas", function (box) {
    var svg = svgBase(box, 820, 420);
    var itens = [["Fósforo queimando", "segundos", 1.0, QUENTE], ["Leite azedando", "1 a 2 dias", 3.0, AMARELO],
                 ["Portão enferrujando", "anos", 6.0, "#B5651D"], ["Petróleo se formando", "milhões de anos", 14.0, CARVAO]];
    var barras = [];
    itens.forEach(function (it, i) {
      var y = 30 + i * 98;
      txt(svg, 0, y + 30, it[0], { "font-weight": 800, "font-size": 27, fill: ROXO_T });
      el("rect", { x: 330, y: y + 6, width: 470, height: 36, rx: 18, fill: LILAS, stroke: LILAS2, "stroke-width": 2 }, svg);
      var b = el("rect", { x: 330, y: y + 6, width: 0, height: 36, rx: 18, fill: it[3] }, svg);
      var r = txt(svg, 800, y + 72, it[1], { "text-anchor": "end", "font-weight": 700, "font-size": 22, fill: CARVAO });
      barras.push({ b: b, dur: it[2], r: r });
    });
    return { barras: barras };
  }, function (E, t, final) {
    E.barras.forEach(function (B) {
      var u = final ? (B.dur > 10 ? .12 : 1) : lim(t / B.dur);
      if (B.dur > 10) u = Math.min(u, .12); // o petróleo nem sai do lugar na escala da tela
      B.b.setAttribute("width", (470 * u).toFixed(1));
      op(B.r, final ? 1 : (t - .3) / .5);
    });
  });

  /* ---------- cq-curva ---------- */
  cria("cq-curva", function (box) {
    var d = box.dataset, W = 760, H = 470, x0 = 90, y0 = 400, x1 = 720, yT = 40;
    var svg = svgBase(box, W, H);
    eixos(svg, x0, y0, x1, yT, "t (min)", "mol/L");
    var tmax = 40, cmax = d.produtos === "1" ? 1.4 : .9;
    function X(t) { return x0 + t / tmax * (x1 - 40 - x0); }
    function Y(c) { return y0 - c / cmax * (y0 - yT - 30); }
    var pts = [[0, .80], [10, .50], [20, .30], [30, .20], [40, .15]];
    [0, 10, 20, 30, 40].forEach(function (t) { txt(svg, X(t), y0 + 30, t, { "text-anchor": "middle", "font-weight": 700, "font-size": 20, fill: CARVAO }); });
    var marcas = d.produtos === "1" ? [0, .4, .8, 1.2] : [0, .2, .4, .6, .8];
    marcas.forEach(function (c) {
      txt(svg, x0 - 10, Y(c) + 7, String(c.toFixed(1)).replace(".", ","), { "text-anchor": "end", "font-weight": 700, "font-size": 19, fill: CARVAO });
      el("line", { x1: x0, y1: Y(c), x2: x1 - 30, y2: Y(c), stroke: LILAS2, "stroke-width": 2 }, svg);
    });
    function curva(serie, cor) { // interpolação cúbica monótona (Fritsch-Carlson): passa pelos pontos sem ondular
      var n = serie.length, xs = serie.map(function (q) { return q[0]; }), ys = serie.map(function (q) { return q[1]; }), dl = [], m = [];
      for (var i = 0; i < n - 1; i++) dl.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
      m[0] = dl[0]; m[n - 1] = dl[n - 2];
      for (i = 1; i < n - 1; i++) m[i] = dl[i - 1] * dl[i] <= 0 ? 0 : (dl[i - 1] + dl[i]) / 2;
      for (i = 0; i < n - 1; i++) { if (dl[i] === 0) { m[i] = m[i + 1] = 0; continue; } var a = m[i] / dl[i], b = m[i + 1] / dl[i], h = a * a + b * b; if (h > 9) { var tt = 3 / Math.sqrt(h); m[i] = tt * a * dl[i]; m[i + 1] = tt * b * dl[i]; } }
      var dd = "M" + X(xs[0]) + " " + Y(ys[0]);
      for (i = 0; i < n - 1; i++) {
        var hh = xs[i + 1] - xs[i];
        dd += " C" + X(xs[i] + hh / 3) + " " + Y(ys[i] + m[i] * hh / 3) + " " + X(xs[i + 1] - hh / 3) + " " + Y(ys[i + 1] - m[i + 1] * hh / 3) + " " + X(xs[i + 1]) + " " + Y(ys[i + 1]);
      }
      return el("path", { d: dd, fill: "none", stroke: cor, "stroke-width": 6, "stroke-linecap": "round" }, svg);
    }
    var cs = [], pontos = [], rot = [];
    cs.push(curva(pts, ROXO));
    pts.forEach(function (p) { pontos.push(el("circle", { cx: X(p[0]), cy: Y(p[1]), r: 7, fill: ROXO }, svg)); });
    rot.push(txt(svg, X(40) + 16, Y(.15) + 9, sub("N_2O_5"), { "font-weight": 800, "font-size": 24, fill: ROXO_T }));
    if (d.produtos === "1") {
      var no2 = pts.map(function (p) { return [p[0], 2 * (.80 - p[1])]; }), o2 = pts.map(function (p) { return [p[0], (.80 - p[1]) / 2]; });
      cs.push(curva(no2, QUENTE)); cs.push(curva(o2, FRIO));
      rot.push(txt(svg, X(40) + 8, Y(1.30) + 8, sub("NO_2"), { "font-weight": 800, "font-size": 24, fill: QUENTE }));
      rot.push(txt(svg, X(40) + 8, Y(.325) - 4, sub("O_2"), { "font-weight": 800, "font-size": 24, fill: FRIO }));
    }
    var trechos = [];
    if (d.trechos === "1") {
      ["0,03", "0,02", "0,01", "0,005"].forEach(function (v, i) {
        var a = pts[i], b = pts[i + 1], g = el("g", {}, svg);
        el("line", { x1: X(a[0]), y1: Y(a[1]), x2: X(b[0]), y2: Y(b[1]), stroke: AMARELO, "stroke-width": 9, "stroke-linecap": "round", opacity: .85 }, g);
        txt(g, (X(a[0]) + X(b[0])) / 2 + 10, Math.min(Y(a[1]), Y(b[1])) - 18 - (i === 0 ? 0 : 0), v, { "text-anchor": "middle", "font-weight": 800, "font-size": 21, fill: CARVAO });
        trechos.push(g);
      });
    }
    return { cs: cs, pontos: pontos, rot: rot, trechos: trechos };
  }, function (E, t, final) {
    var c = final ? 99 : t;
    E.cs.forEach(function (p, i) { traco(p, (c - i * .3) / 3); });
    E.pontos.forEach(function (p, i) { op(p, (c - i * .7) / .3); });
    E.rot.forEach(function (r, i) { op(r, (c - 3 - i * .3) / .5); });
    E.trechos.forEach(function (g, i) { op(g, (c - 3.6 - i * .6) / .4); });
  });

  /* ---------- cq-proporcao ---------- */
  function molecula(pai, x, y, cores, raio) {
    var g = el("g", {}, pai), n = cores.length;
    cores.forEach(function (c, i) { el("circle", { cx: x + (i - (n - 1) / 2) * raio * 1.35, cy: y, r: raio, fill: c, stroke: "#fff", "stroke-width": 2 }, g); });
    return g;
  }
  cria("cq-proporcao", function (box) {
    var svg = svgBase(box, 1000, 400);
    var N = "#2F8FD8", O = QUENTE, reag = [], no2 = [], o2 = [];
    el("rect", { x: 0, y: 40, width: 300, height: 250, rx: 26, fill: "#fff", stroke: LILAS2, "stroke-width": 3 }, svg);
    el("rect", { x: 420, y: 40, width: 580, height: 250, rx: 26, fill: "#fff", stroke: LILAS2, "stroke-width": 3 }, svg);
    seta(svg, 322, 165, 398, 165, CARVAO, 6);
    for (var i = 0; i < 4; i++) reag.push(molecula(svg, 80 + (i % 2) * 140, 110 + Math.floor(i / 2) * 110, [N, O, O, N, O], 13));
    for (i = 0; i < 8; i++) no2.push(molecula(svg, 480 + (i % 4) * 92, 100 + Math.floor(i / 4) * 80, [O, N, O], 13));
    for (i = 0; i < 2; i++) o2.push(molecula(svg, 870 + i * 0, 110 + i * 110, [O, O], 13));
    var cont = [txt(svg, 150, 350, "", { "text-anchor": "middle", "font-weight": 800, "font-size": 30, fill: ROXO_T }),
                txt(svg, 620, 350, "", { "text-anchor": "middle", "font-weight": 800, "font-size": 30, fill: QUENTE }),
                txt(svg, 880, 350, "", { "text-anchor": "middle", "font-weight": 800, "font-size": 30, fill: FRIO })];
    return { reag: reag, no2: no2, o2: o2, cont: cont };
  }, function (E, t, final) {
    var k = final ? 2 : Math.min(2, Math.floor(t / 1.6)); // reações feitas (cada uma: 2 N2O5 → 4 NO2 + O2)
    E.reag.forEach(function (m, i) { op(m, i < 4 - 2 * k ? 1 : .12); });
    E.no2.forEach(function (m, i) { op(m, i < 4 * k ? 1 : 0); });
    E.o2.forEach(function (m, i) { op(m, i < k ? 1 : 0); });
    E.cont[0].innerHTML = "N<tspan baseline-shift='sub' font-size='70%'>2</tspan>O<tspan baseline-shift='sub' font-size='70%'>5</tspan> gasto: " + 2 * k;
    E.cont[1].innerHTML = "NO<tspan baseline-shift='sub' font-size='70%'>2</tspan> formado: " + 4 * k;
    E.cont[2].innerHTML = "O<tspan baseline-shift='sub' font-size='70%'>2</tspan>: " + k;
  });

  /* ---------- cq-colisao ---------- */
  cria("cq-colisao", function (box) {
    var svg = svgBase(box, 1000, 420), A = ROXO, B = AMARELO;
    function par(c, l) { var g = el("g", {}, svg); var a1 = el("circle", { r: 26, fill: c, stroke: "#fff", "stroke-width": 3 }, g), a2 = el("circle", { r: 26, fill: c, stroke: "#fff", "stroke-width": 3 }, g); return { g: g, a: [a1, a2], l: l }; }
    el("line", { x1: 500, y1: 30, x2: 500, y2: 380, stroke: LILAS2, "stroke-width": 3, "stroke-dasharray": "10 10" }, svg);
    var t1 = txt(svg, 250, 400, "De lado e com energia: reage", { "text-anchor": "middle", "font-weight": 800, "font-size": 26, fill: VERDE });
    var t2 = txt(svg, 750, 400, "De ponta: volta sem reagir", { "text-anchor": "middle", "font-weight": 800, "font-size": 26, fill: QUENTE });
    var e = { a1: par(A), b1: par(B), a2: par(A), b2: par(B) };
    var brilho = el("circle", { cx: 250, cy: 190, r: 0, fill: AMARELO, opacity: .35 }, svg);
    return { e: e, t1: t1, t2: t2, brilho: brilho };
  }, function (E, t, final) {
    var c = final ? 3.2 : t % 7;
    function poe(P, pts) { P.a.forEach(function (a, i) { a.setAttribute("cx", pts[i][0].toFixed(1)); a.setAttribute("cy", pts[i][1].toFixed(1)); }); }
    /* Lado esquerdo: A2 vertical vem da esquerda, B2 vertical vem da direita; encontram-se no meio e saem como dois AB. */
    var u = suave(c / 2.2), x = 250, gap = 28;
    if (c < 2.2) {
      var xa = 60 + (x - gap - 60) * u, xb = 440 - (440 - x - gap) * u;
      poe(E.e.a1, [[xa, 150], [xa, 230]]); poe(E.e.b1, [[xb, 150], [xb, 230]]);
      E.brilho.setAttribute("r", 0);
    } else {
      var w = suave((c - 2.4) / 2.2), sobe = 150 - 70 * w, desce = 230 + 70 * w;
      poe(E.e.a1, [[x - gap, sobe], [x - gap, desce]]); poe(E.e.b1, [[x + gap, sobe], [x + gap, desce]]);
      E.brilho.setAttribute("r", (c < 3.2 ? 70 * lim((c - 2.2) / .3) * (1 - lim((c - 2.9) / .4)) : 0).toFixed(1));
    }
    /* Lado direito: A2 horizontal bate de ponta num B2 vertical e os dois voltam. */
    var v = c < 2.2 ? suave(c / 2.2) : 1 - suave((c - 2.4) / 2.2);
    var xa2 = 560 + (690 - 560) * v, xb2 = 940 - (940 - 800) * v;
    poe(E.e.a2, [[xa2 - 50, 190], [xa2, 190]]); poe(E.e.b2, [[xb2, 150], [xb2, 230]]);
    op(E.t1, final ? 1 : (c - 2.6) / .5); op(E.t2, final ? 1 : (c - 2.6) / .5);
  });

  /* ---------- cq-ativacao ---------- */
  cria("cq-ativacao", function (box) {
    var d = box.dataset, W = 760, H = 480, x0 = 100, y0 = 430, x1 = 700, yT = 40;
    var r = +d.r, pc = +d.c, p = +d.p, cat = d.cat ? +d.cat : null, max = +(d.max || Math.max(r, p, pc) * 1.12), mn = +(d.min || 0);
    var num = d.num !== "0";
    function Y(v) { return y0 - (v - mn) / (max - mn) * (y0 - yT - 20); }
    var svg = svgBase(box, W, H);
    eixos(svg, x0, y0, x1, yT, "caminho da reação", "H" + (num ? " (kJ)" : ""));
    var yr = Y(r), yp = Y(p), yk = Y(pc), xa = x0 + 120, xb = x0 + 300, xc = x1 - 170;
    function cam(ypico, cor, larg, tr) {
      return el("path", { d: "M" + x0 + " " + yr + " H" + xa + " C" + (xa + 70) + " " + yr + " " + (xb - 80) + " " + ypico + " " + xb + " " + ypico +
                         " C" + (xb + 80) + " " + ypico + " " + (xc - 70) + " " + yp + " " + xc + " " + yp + " H" + (x1 - 20),
                         fill: "none", stroke: cor, "stroke-width": larg, "stroke-linecap": "round", "stroke-dasharray": tr || "" }, svg);
    }
    var guias = el("g", { stroke: "#9A94B8", "stroke-width": 2.5, "stroke-dasharray": "9 8" }, svg), gl = [];
    [[yr, r], [yp, p], [yk, pc]].concat(cat !== null ? [[Y(cat), cat]] : []).forEach(function (q) {
      gl.push(el("line", { x1: x0, y1: q[0], x2: x1 - 20, y2: q[0] }, guias));
      if (num) gl.push(txt(svg, x0 - 10, q[0] + 8, String(q[1]).replace(".", ","), { "text-anchor": "end", "font-weight": 700, "font-size": 22, fill: CARVAO }));
    });
    var c1 = cam(yk, ROXO, 6), c2 = cat !== null ? cam(Y(cat), VERDE, 6, "14 10") : null;
    var lr = txt(svg, x0 + 12, yr + 32, d.lr || "reagentes", { "font-weight": 800, "font-size": 23, fill: ROXO_T });
    var lp = txt(svg, x1 - 20, yp + (p < r ? 34 : -14), d.lp || "produtos", { "text-anchor": "end", "font-weight": 800, "font-size": 23, fill: ROXO_T });
    var lk = txt(svg, xb, yk - 16, "complexo ativado", { "text-anchor": "middle", "font-weight": 800, "font-size": 22, fill: ROXO_T });
    var xe = xa - 40, ea = el("g", {}, svg);
    seta(ea, xe, yr, xe, yk, QUENTE, 5);
    txt(ea, xe - 12, (yr + yk) / 2 + 8, "E<tspan baseline-shift='sub' font-size='70%'>a</tspan>", { "text-anchor": "end", "font-weight": 800, "font-size": 26, fill: QUENTE });
    var ecat = el("g", {}, svg);
    if (cat !== null) { seta(ecat, xb + 26, yr, xb + 26, Y(cat), VERDE, 5); txt(ecat, xb + 40, (yr + Y(cat)) / 2 + 8, "E<tspan baseline-shift='sub' font-size='70%'>a</tspan> com catalisador", { "font-weight": 800, "font-size": 22, fill: VERDE }); }
    var xs = x1 + 6, dh = el("g", {}, svg);
    seta(dh, xs, yr, xs, yp, FRIO, 5);
    el("line", { x1: x1 - 20, y1: yr, x2: xs + 12, y2: yr, stroke: FRIO, "stroke-width": 2.5, "stroke-dasharray": "6 6" }, dh);
    txt(dh, xs - 12, (yr + yp) / 2 + 8, "ΔH", { "text-anchor": "end", "font-weight": 800, "font-size": 26, fill: FRIO });
    var inv = el("g", {}, svg);
    if (d.inv === "1") { seta(inv, xc + 50, yp, xc + 50, yk, "#B5651D", 5); txt(inv, xc + 62, (yp + yk) / 2, "E<tspan baseline-shift='sub' font-size='70%'>a</tspan> da inversa", { "font-weight": 800, "font-size": 22, fill: "#B5651D" }); }
    return { c1: c1, c2: c2, gl: gl, lr: lr, lp: lp, lk: lk, ea: ea, ecat: ecat, dh: dh, inv: inv };
  }, function (E, t, final) {
    var c = final ? 99 : t;
    traco(E.c1, c / 2.6); op(E.lr, c / .5); op(E.lp, (c - 2.3) / .5); op(E.lk, (c - 1.2) / .5);
    E.gl.forEach(function (g) { op(g, (c - 2.6) / .6); });
    op(E.ea, (c - 3.2) / .6); op(E.dh, (c - 3.9) / .6);
    if (E.c2) { E.c2.style.opacity = lim((c - 4.6) / .8); } op(E.ecat, (c - 5.2) / .6);
    op(E.inv, (c - 4.6) / .6);
  });

  /* ---------- cq-maxwell ---------- */
  cria("cq-maxwell", function (box) {
    var W = 760, H = 460, x0 = 80, y0 = 400, x1 = 720, yT = 40, svg = svgBase(box, W, H);
    eixos(svg, x0, y0, x1, yT, "energia", "nº de moléculas");
    function f(e, T) { return e * e * Math.exp(-e / T) / (2 * T * T * T); }
    function X(e) { return x0 + e / 12 * (x1 - 20 - x0); }
    function Y(v) { return y0 - v * 1500; }
    var Ea = 7.2, xea = X(Ea);
    function curva(T, cor) {
      var dd = "";
      for (var e = 0; e <= 12.001; e += .1) dd += (e ? " L" : "M") + X(e).toFixed(1) + " " + Y(f(e, T)).toFixed(1);
      return el("path", { d: dd, fill: "none", stroke: cor, "stroke-width": 6, "stroke-linejoin": "round" }, svg);
    }
    function area(T, cor) {
      var dd = "M" + xea + " " + y0;
      for (var e = Ea; e <= 12.001; e += .1) dd += " L" + X(e).toFixed(1) + " " + Y(f(e, T)).toFixed(1);
      dd += " L" + X(12) + " " + y0 + " Z";
      return el("path", { d: dd, fill: cor, opacity: .35 }, svg);
    }
    var aq = area(2.4, QUENTE), af = area(1.4, FRIO);
    var cf = curva(1.4, FRIO), cq = curva(2.4, QUENTE);
    var lf = txt(svg, X(2.9), Y(f(2.8, 1.4)) - 14, "T menor", { "font-weight": 800, "font-size": 24, fill: FRIO });
    var lq = txt(svg, X(4.8), Y(f(4.8, 2.4)) - 16, "T maior", { "text-anchor": "middle", "font-weight": 800, "font-size": 24, fill: QUENTE });
    var linha = el("g", {}, svg);
    el("line", { x1: xea, y1: y0, x2: xea, y2: yT + 40, stroke: CARVAO, "stroke-width": 4, "stroke-dasharray": "10 8" }, linha);
    txt(linha, xea + 10, yT + 60, "E<tspan baseline-shift='sub' font-size='70%'>a</tspan>", { "font-weight": 800, "font-size": 28, fill: CARVAO });
    txt(linha, xea + 10, yT + 92, "só estas reagem", { "font-weight": 700, "font-size": 21, fill: CARVAO });
    return { cf: cf, cq: cq, af: af, aq: aq, lf: lf, lq: lq, linha: linha };
  }, function (E, t, final) {
    var c = final ? 99 : t;
    traco(E.cf, c / 2.2); op(E.lf, (c - 2) / .5);
    op(E.linha, (c - 2.4) / .5); op(E.af, (c - 3) / .6);
    traco(E.cq, (c - 3.8) / 2.2); op(E.lq, (c - 5.8) / .5); op(E.aq, (c - 6.2) / .6);
    E.af.setAttribute("opacity", (.35 * lim((c - 3) / .6)).toFixed(2));
    E.aq.setAttribute("opacity", (.35 * lim((c - 6.2) / .6)).toFixed(2));
  });

  /* ---------- cq-luz ---------- */
  cria("cq-luz", function (box) {
    var svg = svgBase(box, 760, 440);
    el("rect", { x: 160, y: 60, width: 440, height: 330, rx: 40, fill: "#2B2A3A" }, svg);
    var claro = el("rect", { x: 160, y: 60, width: 440, height: 330, rx: 40, fill: "#FFF7CC" }, svg);
    var mols = [];
    for (var i = 0; i < 12; i++) {
      var cl = i % 2 === 0, g = el("g", {}, svg);
      var a = el("circle", { r: cl ? 17 : 11, fill: cl ? VERDE : "#E8E8F2", stroke: "#fff", "stroke-width": 2 }, g);
      var b = el("circle", { r: cl ? 17 : 11, fill: cl ? VERDE : "#E8E8F2", stroke: "#fff", "stroke-width": 2 }, g);
      mols.push({ g: g, a: a, b: b, cl: cl, x: 210 + sorteio(i) * 340, y: 100 + sorteio(i + 30) * 250, ang: sorteio(i + 60) * 6.28, vx: (sorteio(i + 90) - .5) * 90, vy: (sorteio(i + 120) - .5) * 90 });
    }
    var raios = el("g", {}, svg);
    for (i = 0; i < 4; i++) seta(raios, 20 + i * 8, 40 + i * 60, 150 + i * 6, 120 + i * 60, AMARELO, 6);
    var rot = txt(svg, 380, 430, "", { "text-anchor": "middle", "font-weight": 800, "font-size": 26, fill: ROXO_T });
    return { claro: claro, mols: mols, raios: raios, rot: rot };
  }, function (E, t, final) {
    var c = final ? 7 : t % 8, luz = c > 3, reagiu = lim((c - 3.6) / 1.4);
    op(E.claro, luz ? lim((c - 3) / .3) : 0); op(E.raios, luz ? 1 : 0);
    E.mols.forEach(function (m, i) {
      var x = m.x + Math.sin(c * 1.3 + i) * 18, y = m.y + Math.cos(c * 1.1 + i * 2) * 18, s = m.cl ? 17 : 11;
      var abre = m.cl ? 0 : 0, sep = 1.6 * s;
      if (luz && sorteio(i + 7) < reagiu) sep = 1.6 * s + 22; // a ligação se rompe: os átomos se afastam (Cl· e H·)
      m.a.setAttribute("cx", (x - sep / 2 * Math.cos(m.ang)).toFixed(1)); m.a.setAttribute("cy", (y - sep / 2 * Math.sin(m.ang)).toFixed(1));
      m.b.setAttribute("cx", (x + sep / 2 * Math.cos(m.ang)).toFixed(1)); m.b.setAttribute("cy", (y + sep / 2 * Math.sin(m.ang)).toFixed(1));
      if (luz && sorteio(i + 7) < reagiu) { m.b.setAttribute("fill", m.cl ? "#E8E8F2" : VERDE); m.b.setAttribute("r", m.cl ? 11 : 17); }
      else { m.b.setAttribute("fill", m.cl ? VERDE : "#E8E8F2"); m.b.setAttribute("r", s); }
    });
    E.rot.innerHTML = luz ? "Com luz: a reação dispara (2 HCl)" : "No escuro: choques sem reagir";
  });

  /* ---------- cq-caixa ---------- */
  cria("cq-caixa", function (box) {
    var d = box.dataset, ns = (d.n || "6 18").split(" ").map(Number), rot = (d.rotulos || "diluído|concentrado").split("|");
    var svg = svgBase(box, 820, 420), caixas = [];
    ns.forEach(function (n, k) {
      var x0 = 20 + k * 420, g = el("g", {}, svg);
      el("rect", { x: x0, y: 20, width: 360, height: 300, rx: 30, fill: "#fff", stroke: LILAS2, "stroke-width": 4 }, g);
      var ps = [];
      for (var i = 0; i < n; i++) ps.push({ c: el("circle", { r: 14, fill: i % 2 ? ROXO : AMARELO, stroke: "#fff", "stroke-width": 2 }, g),
        x: x0 + 30 + sorteio(i + k * 50) * 300, y: 50 + sorteio(i + k * 50 + 25) * 240, vx: (sorteio(i + k * 9 + 3) - .5) * 220, vy: (sorteio(i + k * 9 + 5) - .5) * 220 });
      var flashes = el("g", {}, g);
      txt(g, x0 + 180, 360, rot[k] || "", { "text-anchor": "middle", "font-weight": 800, "font-size": 26, fill: ROXO_T });
      var cnt = txt(g, x0 + 180, 400, "", { "text-anchor": "middle", "font-weight": 700, "font-size": 22, fill: CARVAO });
      caixas.push({ x0: x0, ps: ps, flashes: flashes, cnt: cnt, choques: 0 });
    });
    return { caixas: caixas, ult: 0 };
  }, function (E, t, final) {
    var c = final ? 6 : t;
    E.caixas.forEach(function (C) {
      var xmin = C.x0 + 30, xmax = C.x0 + 330, ymin = 50, ymax = 290;
      C.ps.forEach(function (p) {
        var x = p.x + p.vx * c, y = p.y + p.vy * c, Lx = xmax - xmin, Ly = ymax - ymin;
        x = xmin + Lx - Math.abs((((x - xmin) % (2 * Lx)) + 2 * Lx) % (2 * Lx) - Lx); // reflexão nas paredes
        y = ymin + Ly - Math.abs((((y - ymin) % (2 * Ly)) + 2 * Ly) % (2 * Ly) - Ly);
        p.cx = x; p.cy = y; p.c.setAttribute("cx", x.toFixed(1)); p.c.setAttribute("cy", y.toFixed(1));
      });
      C.flashes.innerHTML = ""; var n = 0;
      for (var i = 0; i < C.ps.length; i++) for (var j = i + 1; j < C.ps.length; j++) {
        var a = C.ps[i], b = C.ps[j];
        if (Math.hypot(a.cx - b.cx, a.cy - b.cy) < 30) { n++; el("circle", { cx: (a.cx + b.cx) / 2, cy: (a.cy + b.cy) / 2, r: 24, fill: AMARELO, opacity: .55 }, C.flashes); }
      }
      if (!final) C.choques += n; else C.choques = C.ps.length * C.ps.length / 4;
      C.cnt.textContent = "choques: " + Math.round(C.choques);
    });
  });

  /* ---------- cq-cubo ---------- */
  cria("cq-cubo", function (box) {
    var svg = svgBase(box, 760, 440), cubos = [];
    function cubo(x, y, a) { // cubo isométrico de aresta a (px), canto da frente embaixo em (x, y)
      var g = el("g", {}, svg), dx = a * .5, dy = a * .3;
      el("path", { d: "M" + x + " " + y + " h" + a + " v" + -a + " h" + -a + " Z", fill: "#E8E4FB", stroke: ROXO_T, "stroke-width": 3 }, g);
      el("path", { d: "M" + x + " " + (y - a) + " l" + dx + " " + -dy + " h" + a + " l" + -dx + " " + dy + " Z", fill: "#FFFFFF", stroke: ROXO_T, "stroke-width": 3 }, g);
      el("path", { d: "M" + (x + a) + " " + y + " l" + dx + " " + -dy + " v" + -a + " l" + -dx + " " + dy + " Z", fill: "#C9C0F5", stroke: ROXO_T, "stroke-width": 3 }, g);
      return g;
    }
    var grande = cubo(120, 380, 180);
    var peq = [];
    var ordem = []; // do fundo para a frente, de baixo para cima, da esquerda para a direita: quem vem depois cobre quem está atrás
    [1, 0].forEach(function (z) { [0, 1].forEach(function (yy) { [0, 1].forEach(function (xx) { ordem.push([xx, yy, z]); }); }); });
    ordem.forEach(function (o) { peq.push({ g: cubo(0, 0, 90), o: o }); });
    var t1 = txt(svg, 230, 430, "1 cubo de 2 cm: 24 cm²", { "text-anchor": "middle", "font-weight": 800, "font-size": 26, fill: ROXO_T });
    var t2 = txt(svg, 230, 430, "8 cubinhos de 1 cm: 48 cm²", { "text-anchor": "middle", "font-weight": 800, "font-size": 26, fill: QUENTE });
    return { grande: grande, peq: peq, t1: t1, t2: t2 };
  }, function (E, t, final) {
    var c = final ? 99 : t, u = suave((c - 1.5) / 2);
    op(E.grande, c < 1.5 ? 1 : 0); op(E.t1, 1 - u * 2); op(E.t2, (u - .5) * 2);
    E.peq.forEach(function (P) {
      var o = P.o, ex = 1 + .35 * u;
      var x = 120 + o[0] * 90 * ex + o[2] * 45 * ex, y = 380 - o[1] * 90 * ex - o[2] * 27 * ex;
      P.g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")");
      op(P.g, c < 1.5 ? 0 : 1);
    });
  });

  /* ---------- cq-volume ---------- */
  cria("cq-volume", function (box) {
    var d = box.dataset, modo = d.modo || "concentracao", W = 760, H = 440, x0 = 90, y0 = 370, x1 = 720, yT = 40;
    var svg = svgBase(box, W, H);
    eixos(svg, x0, y0, x1, yT, "tempo", "volume de gás");
    var Vf = y0 - (y0 - yT - 70);
    function curva(k, cor, tr) {
      var dd = "";
      for (var s = 0; s <= 1.0001; s += .02) { var x = x0 + s * (x1 - 30 - x0), v = 1 - Math.exp(-k * s); dd += (s ? " L" : "M") + x.toFixed(1) + " " + (y0 - v * (y0 - Vf)).toFixed(1); }
      return el("path", { d: dd, fill: "none", stroke: cor, "stroke-width": 6, "stroke-linejoin": "round", "stroke-dasharray": tr || "" }, svg);
    }
    var rap = curva(9, QUENTE), len = curva(3.2, FRIO);
    var r1 = modo === "concentracao" ? "ácido 2 mol/L" : "com catalisador", r2 = modo === "concentracao" ? "ácido 1 mol/L" : "sem catalisador";
    var l1 = txt(svg, x0 + 150, Vf - 14, r1, { "font-weight": 800, "font-size": 24, fill: QUENTE });
    var l2 = txt(svg, x0 + 330, y0 - 150, r2, { "font-weight": 800, "font-size": 24, fill: FRIO });
    var fim = el("g", {}, svg);
    el("line", { x1: x0, y1: Vf, x2: x1 - 30, y2: Vf, stroke: CARVAO, "stroke-width": 2.5, "stroke-dasharray": "8 8" }, fim);
    txt(fim, x1 - 30, Vf - 12, "mesmo volume final", { "text-anchor": "end", "font-weight": 800, "font-size": 22, fill: CARVAO });
    return { rap: rap, len: len, l1: l1, l2: l2, fim: fim };
  }, function (E, t, final) {
    var c = final ? 99 : t;
    traco(E.rap, c / 3); traco(E.len, c / 3); op(E.l1, (c - 1.2) / .5); op(E.l2, (c - 2.2) / .5); op(E.fim, (c - 3.2) / .6);
  });

  /* ---------- cq-enzima ---------- */
  cria("cq-enzima", function (box) {
    var svg = svgBase(box, 820, 420);
    var enz = el("path", { d: "M120 360 Q80 210 160 150 L300 150 L300 210 L360 210 L360 150 L500 150 Q580 210 540 360 Z", fill: "#C9C0F5", stroke: ROXO_T, "stroke-width": 4 }, svg);
    txt(svg, 330, 300, "enzima", { "text-anchor": "middle", "font-weight": 800, "font-size": 28, fill: ROXO_T });
    txt(svg, 330, 190, "sítio ativo", { "text-anchor": "middle", "font-weight": 700, "font-size": 19, fill: ROXO_T });
    var sub1 = el("g", {}, svg);
    el("path", { d: "M-60 -30 h120 v30 h-60 v-0 Z", fill: "none" }, sub1);
    var pa = el("path", { d: "M-70 -40 H0 V20 H-30 V60 H-70 Z", fill: AMARELO, stroke: CARVAO, "stroke-width": 3 }, sub1);
    var pb = el("path", { d: "M0 -40 H70 V60 H30 V20 H0 Z", fill: "#FFB86B", stroke: CARVAO, "stroke-width": 3 }, sub1);
    var errado = el("g", {}, svg);
    el("circle", { cx: 0, cy: 0, r: 45, fill: "#9AD4F5", stroke: CARVAO, "stroke-width": 3 }, errado);
    var tE = txt(svg, 690, 60, "forma errada: não encaixa", { "text-anchor": "middle", "font-weight": 800, "font-size": 22, fill: QUENTE });
    var tS = txt(svg, 330, 60, "substrato", { "text-anchor": "middle", "font-weight": 800, "font-size": 24, fill: CARVAO });
    var tP = txt(svg, 330, 60, "produtos saem; a enzima fica igual", { "text-anchor": "middle", "font-weight": 800, "font-size": 24, fill: VERDE });
    return { sub1: sub1, pa: pa, pb: pb, errado: errado, tE: tE, tS: tS, tP: tP };
  }, function (E, t, final) {
    var c = final ? 4.2 : t % 7;
    /* o substrato desce até o sítio (encaixe em y = 170, centro x = 330) */
    var desce = suave(c / 2), y = 40 + (170 - 40 + 20) * desce, x = 330;
    var parte = suave((c - 2.8) / 1.6);
    E.sub1.setAttribute("transform", "translate(" + x + " " + y.toFixed(1) + ")");
    E.pa.setAttribute("transform", "translate(" + (-140 * parte).toFixed(1) + " " + (-170 * parte).toFixed(1) + ")");
    E.pb.setAttribute("transform", "translate(" + (140 * parte).toFixed(1) + " " + (-170 * parte).toFixed(1) + ")");
    op(E.tS, c < 2.4 ? 1 : 0); op(E.tP, (c - 3.4) / .5);
    var b = c < 2 ? suave(c / 2) : c < 3.2 ? 1 : 1 - suave((c - 3.2) / 1.5);
    E.errado.setAttribute("transform", "translate(690 " + (110 + 60 * b).toFixed(1) + ")");
    op(E.tE, (c - 1.6) / .5);
  });
})();
