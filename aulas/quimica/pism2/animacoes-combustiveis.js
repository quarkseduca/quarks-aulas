/* Animações de Termoquímica (Química, PISM II): Energia de ligação e Combustíveis.
   Regra: só se movem na tela aberta (.slide.ativo) e depois que a figura aparece (data-anima-passo);
   com prefers-reduced-motion, cada uma mostra o quadro final, parado.
   - cb-quebra   dois átomos de H: a energia entra e a ligação se quebra (absorve 436 kJ); os átomos voltam e a ligação
                 se forma, devolvendo a mesma energia (libera 436 kJ).
   - cb-escada   diagrama de energia de H2 + Cl2 -> 2 HCl: sobe 679 kJ (quebra), desce 864 kJ (formação), saldo -185 kJ.
                 Desenha uma vez e fica.
   - cb-reacao   data-reacao="agua" (2 H2 + O2 -> 2 H2O) ou "metano" (CH4 + 2 O2 -> CO2 + 2 H2O): as ligações dos reagentes
                 somem, os átomos ficam soltos e se juntam nas ligações dos produtos.
   - cb-barras   poder calorífico (kJ/g) de hidrogênio, metano, gasolina, etanol e glicose: barras que crescem e ficam.
   - cb-litro    1 L de etanol (800 g) e 1 L de gasolina (750 g): a energia de cada litro cresce até 24 000 e 35 250 kJ.
   - cb-ciclo    ciclo do carbono: no renovável o CO2 vai do carro para a cana e volta (o ar não muda); no fóssil,
                 o carbono sai do subsolo e se acumula no ar.
   - cb-chama    queima completa (chama azul, CO2 e água) e incompleta (chama amarela, CO e fuligem, panela preta). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "Figtree,'Segoe UI',sans-serif";
  var COR = { H: ["#FFFFFF", "#D9D4EE", "#8C84B8"], O: ["#FF9A8A", "#D9402B", "#8E2115"], C: ["#8A8A96", "#2E2E36", "#1E1E24"],
              N: ["#A99BF5", "#6551D1", "#3F2FA0"], Cl: ["#B8F0A8", "#4FAE52", "#2B6E2E"] };
  var ROXO = "#3F2FA0", MARCA = "#6551D1", AMARELO = "#FFD10C", CARVAO = "#292B2C";

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-family": FONTE }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function parado() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; }
  function lim(u) { return Math.max(0, Math.min(1, u)); }
  function sorteio(i) { var x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); }
  function gradientes() {
    if (document.getElementById("cb-defs")) return;
    var svg = el("svg", { id: "cb-defs", width: 0, height: 0, "aria-hidden": "true" });
    svg.style.position = "absolute";
    var defs = el("defs", {}, svg);
    Object.keys(COR).forEach(function (k) {
      var g = el("radialGradient", { id: "cb-" + k, cx: ".35", cy: ".3", r: ".8" }, defs);
      el("stop", { offset: "0", "stop-color": COR[k][0] }, g);
      el("stop", { offset: "1", "stop-color": COR[k][1] }, g);
    });
    document.body.appendChild(svg);
  }
  function atomo(pai, elem, r, rotulo) {
    var g = el("g", {}, pai);
    el("circle", { r: r, fill: "url(#cb-" + elem + ")", stroke: COR[elem][2], "stroke-width": 2 }, g);
    if (rotulo) txt(g, 0, r > 20 ? 9 : 7, elem, { "text-anchor": "middle", "font-weight": 800, "font-size": r > 20 ? 24 : 18,
                                                fill: elem === "H" ? ROXO : "#fff" });
    return g;
  }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 " + w + " " + h, "aria-hidden": "true" }, box);
    svg.style.cssText = "display:block;width:100%;height:100%;overflow:visible";
    return svg;
  }
  function pos(g, x, y) { g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")"); }

  /* Motor comum: monta(box) devolve o estado; desenha(E, t, final) põe o quadro do instante t (s). */
  function cria(nome, monta, desenha) {
    function prepara(box) { gradientes(); var E = box._cb = monta(box); E.vez = 0; desenha(E, 0, false); return E; }
    window.QuarksAnimacoes[nome] = {
      inicia: prepara,
      zera: function (box) { if (box._cb) box._cb.vez = -1; prepara(box); },
      roda: function (box) {
        if (box._cb) box._cb.vez = -1;
        var E = prepara(box), slide = box.closest(".slide");
        if (parado()) { desenha(E, 0, true); return; }
        var t0 = null, ultimo = 0, pausa = 0;
        function quadro(agora) {
          if (box._cb !== E || E.vez !== 0) return;
          if (slide && !slide.classList.contains("ativo")) { t0 = null; requestAnimationFrame(quadro); return; }
          if (t0 === null) t0 = agora - pausa;
          if (agora - ultimo > 33) { ultimo = agora; pausa = agora - t0; desenha(E, pausa / 1000, false); }
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      }
    };
  }

  /* ---------- cb-quebra ---------- */
  cria("cb-quebra", function (box) {
    var svg = svgBase(box, 720, 340);
    var lig = el("line", { x1: 0, y1: 190, x2: 0, y2: 190, stroke: MARCA, "stroke-width": 10, "stroke-linecap": "round" }, svg);
    var a = atomo(svg, "H", 40, true), b = atomo(svg, "H", 40, true);
    var raios = el("g", {}, svg), lr = [];
    for (var i = 0; i < 3; i++) lr.push(el("path", { d: "M0 0 q10 -14 0 -28 q-10 -14 0 -28 q10 -14 0 -28", fill: "none", stroke: AMARELO,
      "stroke-width": 7, "stroke-linecap": "round" }, raios));
    var r1 = txt(svg, 360, 312, "quebra: absorve 436 kJ/mol", { "text-anchor": "middle", "font-weight": 800, "font-size": 30, fill: "#B88A00" });
    var r2 = txt(svg, 360, 312, "formação: libera 436 kJ/mol", { "text-anchor": "middle", "font-weight": 800, "font-size": 30, fill: ROXO });
    return { lig: lig, a: a, b: b, lr: lr, r1: r1, r2: r2 };
  }, function (E, t, final) {
    var T = 9, c = final ? 2.5 : t % T;
    // 0–1: ligados; 1–3: energia entra e separa; 3–4.5: soltos; 4.5–6.5: juntam e a energia sai; 6.5–9: ligados
    var sep = c < 1 ? 0 : c < 3 ? suave((c - 1) / 2) : c < 4.5 ? 1 : c < 6.5 ? 1 - suave((c - 4.5) / 2) : 0;
    var d = 46 + 170 * sep, cx = 360, y = 190;
    var vib = final ? 0 : 1.5 * Math.sin(t * 6);
    pos(E.a, cx - d + vib, y); pos(E.b, cx + d - vib, y);
    E.lig.setAttribute("x1", cx - d); E.lig.setAttribute("x2", cx + d);
    E.lig.setAttribute("opacity", (1 - lim(sep * 1.6)).toFixed(2));
    var entra = c >= .8 && c < 3.2, sai = c >= 5.6 && c < 8;
    E.lr.forEach(function (r, i) {
      var x = cx - 60 + i * 60, op = 0, yy = 0;
      if (entra) { var u = lim((c - .8 - i * .15) / 1.8); yy = 20 + 70 * u; op = u < .85 ? .95 : .95 * (1 - (u - .85) / .15); }
      else if (sai) { var v = lim((c - 5.6 - i * .15) / 1.8); yy = 90 - 80 * v; op = v < .85 ? .95 : .95 * (1 - (v - .85) / .15); }
      if (final) { yy = 70; op = .95; }
      r.setAttribute("transform", "translate(" + x + " " + yy.toFixed(1) + ")");
      r.setAttribute("opacity", op.toFixed(2));
      r.setAttribute("stroke", sai ? "#8C7BEA" : AMARELO);
    });
    var f1 = final ? 1 : (c > .8 && c < 4.5 ? lim((c - .8) / .5) * lim((4.5 - c) / .4) : 0);
    var f2 = final ? 0 : (c > 5 && c < 8.8 ? lim((c - 5) / .5) * lim((8.8 - c) / .4) : 0);
    E.r1.setAttribute("opacity", f1.toFixed(2)); E.r2.setAttribute("opacity", f2.toFixed(2));
  });

  /* ---------- cb-escada ---------- */
  cria("cb-escada", function (box) {
    var svg = svgBase(box, 760, 480);
    var k = 0.32, yR = 300, yA = yR - 679 * k, yP = yR + 185 * k;
    el("line", { x1: 40, y1: 20, x2: 40, y2: 440, stroke: "#C9C0F0", "stroke-width": 4 }, svg);
    txt(svg, 20, 240, "energia", { "font-size": 22, fill: "#8C84B8", "font-weight": 700, transform: "rotate(-90 20 240)", "text-anchor": "middle" });
    function nivel(y, x0, x1, rot) {
      var g = el("g", { opacity: 0 }, svg);
      el("line", { x1: x0, y1: y, x2: x1, y2: y, stroke: CARVAO, "stroke-width": 5, "stroke-linecap": "round" }, g);
      txt(g, (x0 + x1) / 2, y - 14, rot, { "text-anchor": "middle", "font-size": 26, "font-weight": 800, fill: CARVAO });
      return g;
    }
    var nR = nivel(yR, 70, 280, "H₂ + Cl₂"), nA = nivel(yA, 250, 520, "2 H + 2 Cl (átomos soltos)"), nP = nivel(yP, 490, 720, "2 HCl");
    var sobe = el("line", { x1: 265, y1: yR, x2: 265, y2: yR, stroke: "#B88A00", "stroke-width": 8, "stroke-linecap": "round" }, svg);
    var desce = el("line", { x1: 505, y1: yA, x2: 505, y2: yA, stroke: MARCA, "stroke-width": 8, "stroke-linecap": "round" }, svg);
    var ps = el("path", { d: "M253 " + (yA + 22) + " L265 " + (yA + 4) + " L277 " + (yA + 22), fill: "none", stroke: "#B88A00", "stroke-width": 8,
      "stroke-linecap": "round", "stroke-linejoin": "round", opacity: 0 }, svg);
    var pd = el("path", { d: "M493 " + (yP - 22) + " L505 " + (yP - 4) + " L517 " + (yP - 22), fill: "none", stroke: MARCA, "stroke-width": 8,
      "stroke-linecap": "round", "stroke-linejoin": "round", opacity: 0 }, svg);
    var ts = el("g", { opacity: 0 }, svg);
    txt(ts, 250, (yR + yA) / 2 - 4, "+679 kJ", { "text-anchor": "end", "font-size": 26, "font-weight": 800, fill: "#8A6A00" });
    txt(ts, 250, (yR + yA) / 2 + 28, "(quebra)", { "text-anchor": "end", "font-size": 24, "font-weight": 700, fill: "#8A6A00" });
    var td = txt(svg, 519, (yA + yP) / 2 + 8, "−864 kJ", { "font-size": 26, "font-weight": 800, fill: ROXO, opacity: 0 });
    var td2 = txt(svg, 519, (yA + yP) / 2 + 40, "(formação)", { "font-size": 24, "font-weight": 700, fill: ROXO, opacity: 0 });
    var dh = el("g", { opacity: 0 }, svg);
    el("line", { x1: 280, y1: yR, x2: 755, y2: yR, stroke: "#8C84B8", "stroke-width": 3, "stroke-dasharray": "8 8" }, dh);
    el("line", { x1: 745, y1: yR + 4, x2: 745, y2: yP - 4, stroke: "#D9402B", "stroke-width": 6 }, dh);
    el("rect", { x: 475, y: yP + 22, width: 260, height: 50, rx: 25, fill: "#FCE9E6", stroke: "#D9402B", "stroke-width": 3 }, dh);
    txt(dh, 605, yP + 56, "ΔH = −185 kJ", { "text-anchor": "middle", "font-size": 28, "font-weight": 800, fill: "#B0301E" });
    return { yR: yR, yA: yA, yP: yP, nR: nR, nA: nA, nP: nP, sobe: sobe, desce: desce, ps: ps, pd: pd, ts: ts, td: td, td2: td2, dh: dh };
  }, function (E, t, final) {
    var c = final ? 99 : t;
    E.nR.setAttribute("opacity", lim(c / .6).toFixed(2));
    var u1 = suave((c - .8) / 1.8);
    E.sobe.setAttribute("y2", (E.yR + (E.yA + 6 - E.yR) * u1).toFixed(1));
    E.ps.setAttribute("opacity", (u1 > .97 ? 1 : 0));
    E.ts.setAttribute("opacity", lim((c - 1.6) / .6).toFixed(2));
    E.nA.setAttribute("opacity", lim((c - 2.4) / .5).toFixed(2));
    var u2 = suave((c - 3.2) / 2);
    E.desce.setAttribute("y2", (E.yA + (E.yP - 6 - E.yA) * u2).toFixed(1));
    E.pd.setAttribute("opacity", (u2 > .97 ? 1 : 0));
    E.td.setAttribute("opacity", lim((c - 4) / .6).toFixed(2));
    E.td2.setAttribute("opacity", lim((c - 4) / .6).toFixed(2));
    E.nP.setAttribute("opacity", lim((c - 5) / .5).toFixed(2));
    E.dh.setAttribute("opacity", lim((c - 5.8) / .7).toFixed(2));
  });

  /* ---------- cb-reacao ---------- */
  var REACOES = {
    agua: {
      w: 760, h: 340, at: ["H", "H", "H", "H", "O", "O"],
      R: [[70, 110], [116, 110], [70, 240], [116, 240], [200, 150], [200, 210]],
      S: [[300, 80], [400, 290], [470, 70], [330, 260], [380, 170], [470, 200]],
      P: [[588, 128], [652, 128], [588, 268], [652, 268], [620, 100], [620, 240]],
      lR: [[0, 1, 1], [2, 3, 1], [4, 5, 2]],
      lP: [[4, 0, 1], [4, 1, 1], [5, 2, 1], [5, 3, 1]],
      txtR: "quebram: 2 H–H e 1 O=O", txtP: "formam: 4 O–H"
    },
    metano: {
      w: 760, h: 340, at: ["C", "H", "H", "H", "H", "O", "O", "O", "O"],
      R: [[110, 170], [110, 118], [110, 222], [58, 170], [162, 170], [230, 90], [230, 146], [230, 200], [230, 256]],
      S: [[400, 170], [320, 80], [460, 280], [300, 250], [470, 60], [360, 280], [460, 110], [320, 170], [480, 200]],
      P: [[630, 90], [552, 252], [596, 252], [664, 252], [708, 252], [576, 90], [684, 90], [574, 222], [686, 222]],
      lR: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1], [5, 6, 2], [7, 8, 2]],
      lP: [[0, 5, 2], [0, 6, 2], [7, 1, 1], [7, 2, 1], [8, 3, 1], [8, 4, 1]],
      txtR: "quebram: 4 C–H e 2 O=O", txtP: "formam: 2 C=O e 4 O–H"
    }
  };
  cria("cb-reacao", function (box) {
    var D = REACOES[box.dataset.reacao] || REACOES.agua;
    var svg = svgBase(box, D.w, D.h);
    var gR = el("g", {}, svg), gP = el("g", {}, svg), gA = el("g", {}, svg);
    function ligacoes(pai, lista) {
      return lista.map(function (l) {
        var g = el("g", {}, pai), linhas = [];
        for (var k = 0; k < l[2]; k++) linhas.push(el("line", { stroke: MARCA, "stroke-width": 7, "stroke-linecap": "round" }, g));
        return { g: g, i: l[0], j: l[1], n: l[2], linhas: linhas };
      });
    }
    var LR = ligacoes(gR, D.lR), LP = ligacoes(gP, D.lP);
    var A = D.at.map(function (e) { return atomo(gA, e, e === "H" ? 17 : 24, true); });
    var tR = txt(svg, 150, 330, D.txtR, { "text-anchor": "middle", "font-size": 24, "font-weight": 800, fill: "#8A6A00" });
    var tP = txt(svg, 630, 330, D.txtP, { "text-anchor": "middle", "font-size": 24, "font-weight": 800, fill: ROXO });
    return { D: D, LR: LR, LP: LP, A: A, tR: tR, tP: tP, xy: [] };
  }, function (E, t, final) {
    var D = E.D, T = 10, c = final ? 8 : t % T;
    var u1 = suave((c - 2.4) / 1.6), u2 = suave((c - 4.2) / 1.6);
    var opR = c < 1 ? 1 : 1 - lim((c - 1) / 1.2);
    var opP = lim((c - 5.9) / 1.2);
    if (!final && c > 9.4) { opP *= 1 - lim((c - 9.4) / .5); }
    var opA = (!final && c > 9.4) ? 1 - lim((c - 9.4) / .5) : (!final && c < .4 && t > T ? lim(c / .4) : 1);
    if (!final && c < .4 && t > T) opR = lim(c / .4);
    E.A.forEach(function (g, i) {
      var r = D.R[i], s = D.S[i], p = D.P[i], x, y;
      if (c < 4.2) { x = r[0] + (s[0] - r[0]) * u1; y = r[1] + (s[1] - r[1]) * u1; }
      else { x = s[0] + (p[0] - s[0]) * u2; y = s[1] + (p[1] - s[1]) * u2; }
      if (!final && (u1 === 0 || u2 === 1 || (u1 === 1 && u2 === 0))) { x += 1.3 * Math.sin(t * 5 + i * 1.7); y += 1.3 * Math.cos(t * 4.3 + i); }
      E.xy[i] = [x, y];
      pos(g, x, y);
      g.setAttribute("opacity", opA.toFixed(2));
    });
    function poe(L, op) {
      L.forEach(function (l) {
        var a = E.xy[l.i], b = E.xy[l.j], dx = b[0] - a[0], dy = b[1] - a[1], m = Math.hypot(dx, dy) || 1;
        var nx = -dy / m * 5, ny = dx / m * 5;
        l.linhas.forEach(function (ln, k) {
          var off = l.n === 1 ? 0 : (k ? 1 : -1);
          ln.setAttribute("x1", (a[0] + nx * off).toFixed(1)); ln.setAttribute("y1", (a[1] + ny * off).toFixed(1));
          ln.setAttribute("x2", (b[0] + nx * off).toFixed(1)); ln.setAttribute("y2", (b[1] + ny * off).toFixed(1));
        });
        l.g.setAttribute("opacity", op.toFixed(2));
      });
    }
    poe(E.LR, opR); poe(E.LP, opP);
    E.tR.setAttribute("opacity", final ? 1 : (c > .6 && c < 4.2 ? lim((c - .6) / .5) * lim((4.2 - c) / .5) : 0).toFixed(2));
    E.tP.setAttribute("opacity", final ? 1 : (c > 5.9 ? lim((c - 5.9) / .5) * (c > 9.4 ? 1 - lim((c - 9.4) / .5) : 1) : 0).toFixed(2));
  });

  /* ---------- cb-barras ---------- */
  cria("cb-barras", function (box) {
    var svg = svgBase(box, 760, 420);
    var dados = [["hidrogênio", 143, "#6551D1"], ["metano", 55.6, "#8576DE"], ["gasolina", 47, "#8576DE"], ["etanol", 30, "#8576DE"], ["glicose", 15.6, "#C7BEF3"]];
    var k = 3.2, x0 = 170, barras = [];
    el("line", { x1: x0, y1: 20, x2: x0, y2: 380, stroke: CARVAO, "stroke-width": 3 }, svg);
    dados.forEach(function (d, i) {
      var y = 34 + i * 70;
      txt(svg, x0 - 14, y + 34, d[0], { "text-anchor": "end", "font-size": 26, "font-weight": 700, fill: CARVAO });
      var r = el("rect", { x: x0, y: y, width: 0, height: 46, rx: 10, fill: d[2] }, svg);
      var v = txt(svg, x0, y + 34, String(d[1]).replace(".", ","), { "font-size": 26, "font-weight": 800, fill: ROXO, opacity: 0 });
      barras.push({ r: r, v: v, w: d[1] * k });
    });
    txt(svg, 760, 410, "kJ/g (aproximado)", { "text-anchor": "end", "font-size": 22, fill: "#5E5A70", "font-weight": 600 });
    return { barras: barras, x0: x0 };
  }, function (E, t, final) {
    E.barras.forEach(function (b, i) {
      var u = final ? 1 : suave((t - .3 - i * .5) / 1.4);
      b.r.setAttribute("width", (b.w * u).toFixed(1));
      b.v.setAttribute("x", (E.x0 + b.w * u + 12).toFixed(1));
      b.v.setAttribute("opacity", lim((u - .7) / .3).toFixed(2));
    });
  });

  /* ---------- cb-litro ---------- */
  cria("cb-litro", function (box) {
    var svg = svgBase(box, 760, 430);
    var lados = [["etanol", "800 g", 24000, 130], ["gasolina", "750 g", 35250, 470]].map(function (d) {
      var x = d[3];
      txt(svg, x + 80, 30, "1 L de " + d[0], { "text-anchor": "middle", "font-size": 28, "font-weight": 800, fill: ROXO });
      el("rect", { x: x + 20, y: 50, width: 120, height: 170, rx: 22, fill: "#F6F4FF", stroke: "#8C7BEA", "stroke-width": 5 }, svg);
      el("rect", { x: x + 26, y: 92, width: 108, height: 122, rx: 16, fill: d[0] === "etanol" ? "#DCEBFA" : "#FFE9A8" }, svg);
      txt(svg, x + 80, 168, d[1], { "text-anchor": "middle", "font-size": 26, "font-weight": 800, fill: CARVAO });
      el("rect", { x: x, y: 250, width: 160, height: 140, rx: 14, fill: "#F1EEFD" }, svg);
      var barra = el("rect", { x: x, y: 390, width: 160, height: 0, rx: 14, fill: d[0] === "etanol" ? "#8576DE" : MARCA }, svg);
      var v = txt(svg, x + 80, 420, "", { "text-anchor": "middle", "font-size": 26, "font-weight": 800, fill: ROXO });
      return { barra: barra, v: v, E: d[2] };
    });
    var raz = el("g", { opacity: 0 }, svg);
    el("rect", { x: 300, y: 120, width: 160, height: 64, rx: 32, fill: AMARELO }, raz);
    txt(raz, 380, 162, "≈ 0,68", { "text-anchor": "middle", "font-size": 30, "font-weight": 800, fill: CARVAO });
    return { lados: lados, raz: raz };
  }, function (E, t, final) {
    E.lados.forEach(function (L, i) {
      var u = final ? 1 : suave((t - .4 - i * .3) / 2.2);
      var h = 140 * L.E / 35250 * u;
      L.barra.setAttribute("y", (390 - h).toFixed(1)); L.barra.setAttribute("height", h.toFixed(1));
      L.v.textContent = Math.round(L.E * u / 50) * 50 >= 1000 ? (Math.round(L.E * u / 50) * 50).toLocaleString("pt-BR") + " kJ" : "";
    });
    E.raz.setAttribute("opacity", final ? 1 : lim((t - 3.2) / .6).toFixed(2));
  });

  /* ---------- cb-ciclo ---------- */
  function carro(pai, x, y) {
    var g = el("g", { transform: "translate(" + x + " " + y + ")" }, pai);
    el("path", { d: "M0 30 Q4 6 30 4 L70 2 Q92 2 104 22 L120 26 Q130 28 130 38 V46 H0 Z", fill: MARCA }, g);
    el("rect", { x: 30, y: 10, width: 50, height: 16, rx: 6, fill: "#DCEBFA" }, g);
    el("circle", { cx: 28, cy: 48, r: 12, fill: CARVAO }, g);
    el("circle", { cx: 102, cy: 48, r: 12, fill: CARVAO }, g);
    return g;
  }
  function cana(pai, x, y) {
    var g = el("g", { transform: "translate(" + x + " " + y + ")" }, pai);
    for (var i = 0; i < 5; i++) {
      var cx = i * 22;
      el("line", { x1: cx, y1: 0, x2: cx, y2: -90 - (i % 2) * 14, stroke: "#5FAE72", "stroke-width": 7, "stroke-linecap": "round" }, g);
      el("path", { d: "M" + cx + " " + (-60 - i % 2 * 10) + " q20 -10 30 4", fill: "none", stroke: "#3B7A4C", "stroke-width": 5, "stroke-linecap": "round" }, g);
    }
    return g;
  }
  cria("cb-ciclo", function (box) {
    var svg = svgBase(box, 1100, 460);
    // painel renovável
    txt(svg, 270, 30, "renovável (etanol de cana)", { "text-anchor": "middle", "font-size": 28, "font-weight": 800, fill: "#3B7A4C" });
    el("rect", { x: 20, y: 50, width: 500, height: 150, rx: 24, fill: "#EEF6FB" }, svg);
    txt(svg, 40, 84, "ar", { "font-size": 24, "font-weight": 700, fill: "#5E7A99" });
    el("rect", { x: 20, y: 380, width: 500, height: 20, fill: "#D9C7A8" }, svg);
    carro(svg, 60, 330); cana(svg, 380, 380);
    // painel fóssil
    txt(svg, 830, 30, "fóssil (gasolina)", { "text-anchor": "middle", "font-size": 28, "font-weight": 800, fill: "#8A4B1E" });
    el("rect", { x: 580, y: 50, width: 500, height: 150, rx: 24, fill: "#EEF6FB" }, svg);
    txt(svg, 600, 84, "ar", { "font-size": 24, "font-weight": 700, fill: "#5E7A99" });
    el("rect", { x: 580, y: 380, width: 500, height: 70, fill: "#D9C7A8" }, svg);
    el("ellipse", { cx: 960, cy: 428, rx: 90, ry: 18, fill: "#2E2E36" }, svg);
    txt(svg, 960, 434, "petróleo", { "text-anchor": "middle", "font-size": 18, "font-weight": 700, fill: "#fff" });
    carro(svg, 640, 330);
    var gr = el("g", {}, svg), gf = el("g", {}, svg), R = [], F = [];
    for (var i = 0; i < 6; i++) R.push(el("circle", { r: 9, fill: "#5E5A70", opacity: 0 }, gr));
    for (var j = 0; j < 12; j++) F.push(el("circle", { r: 9, fill: "#5E5A70", opacity: 0 }, gf));
    var cr = txt(svg, 500, 84, "", { "text-anchor": "end", "font-size": 22, "font-weight": 800, fill: "#3B7A4C" });
    var cf = txt(svg, 1060, 84, "", { "text-anchor": "end", "font-size": 22, "font-weight": 800, fill: "#8A4B1E" });
    txt(svg, 270, 440, "o CO₂ volta para a cana", { "text-anchor": "middle", "font-size": 22, "font-weight": 700, fill: "#3B7A4C" });
    return { R: R, F: F, cr: cr, cf: cf };
  }, function (E, t, final) {
    // renovável: cada CO2 percorre escapamento -> ar -> cana -> (combustível) -> escapamento, em 6 s, defasados
    var T = 6, noAr = 0;
    E.R.forEach(function (b, i) {
      var s = final ? i / 6 : ((t / T + i / 6) % 1), x, y;
      if (s < .3) { var u = s / .3; x = 70 + 40 * u; y = 360 - 230 * u; }               // sobe do escapamento
      else if (s < .55) { var v = (s - .3) / .25; x = 110 + 310 * v; y = 130 + 10 * Math.sin(v * 6); noAr++; } // anda no ar
      else if (s < .75) { var w = (s - .55) / .2; x = 420 + 10 * w; y = 140 + 160 * w; }     // entra na cana
      else { var z = (s - .75) / .25; x = 430 - 360 * z; y = 300 + 60 * z; }                // vira etanol e volta ao carro
      b.setAttribute("cx", x.toFixed(1)); b.setAttribute("cy", y.toFixed(1));
      b.setAttribute("opacity", s >= .75 ? .25 : .9);
      b.setAttribute("fill", s >= .75 ? "#5FAE72" : "#5E5A70");
    });
    E.cr.textContent = "CO₂ no ar: o mesmo";
    // fóssil: a cada 1 s sai um carbono do subsolo, passa pelo carro e fica no ar; recomeça a cada 14 s
    var Tf = 14, c = final ? 13 : t % Tf;
    var nf = 0;
    E.F.forEach(function (b, i) {
      var ini = .5 + i * .9, u = (c - ini) / 1.6, x, y, op = 0;
      if (u > 0) {
        op = .9;
        var px = 620 + (i % 6) * 70 + 20, py = 115 + Math.floor(i / 6) * 40;
        if (u < .5) { var a = u / .5; x = 960 - 300 * a; y = 420 - 60 * a; b.setAttribute("fill", "#2E2E36"); }
        else if (u < 1) { var bb = (u - .5) / .5; x = 650 + (px - 650) * bb; y = 360 - (360 - py) * bb; b.setAttribute("fill", "#5E5A70"); }
        else { x = px + 2 * Math.sin(t * 2 + i); y = py + 2 * Math.cos(t * 2.3 + i); nf++; b.setAttribute("fill", "#5E5A70"); }
      }
      if (!final && c > 13.4) op *= 1 - lim((c - 13.4) / .5);
      b.setAttribute("opacity", op.toFixed(2));
      if (op > 0) { b.setAttribute("cx", x.toFixed(1)); b.setAttribute("cy", y.toFixed(1)); }
    });
    E.cf.textContent = "CO₂ no ar: +" + nf;
  });

  /* ---------- cb-chama ---------- */
  cria("cb-chama", function (box) {
    var svg = svgBase(box, 900, 440), lados = [];
    [["completa", 225, "#4F7DE0", "#A9C4F5"], ["incompleta", 675, "#F2A21B", "#FFD10C"]].forEach(function (d) {
      var x = d[1];
      txt(svg, x, 32, "queima " + d[0], { "text-anchor": "middle", "font-size": 28, "font-weight": 800, fill: ROXO });
      var panela = el("rect", { x: x - 120, y: 120, width: 240, height: 70, rx: 12, fill: "#C9C9D6", stroke: "#8C84B8", "stroke-width": 3 }, svg);
      var fundo = el("rect", { x: x - 120, y: 178, width: 240, height: 12, rx: 4, fill: "#2E2E36", opacity: 0 }, svg);
      var ext = el("path", { d: "", fill: d[2], opacity: .85 }, svg);
      var inn = el("path", { d: "", fill: d[3], opacity: .95 }, svg);
      el("rect", { x: x - 70, y: 330, width: 140, height: 18, rx: 6, fill: "#5E5A70" }, svg);
      var gas = el("g", {}, svg), pts = [];
      for (var i = 0; i < 10; i++) pts.push(el("circle", { r: 7, fill: "#fff", opacity: 0 }, gas));
      lados.push({ x: x, ext: ext, inn: inn, pts: pts, fundo: fundo, tipo: d[0] });
    });
    txt(svg, 225, 410, "CO₂ e água", { "text-anchor": "middle", "font-size": 24, "font-weight": 700, fill: "#5E5A70" });
    txt(svg, 675, 410, "CO e fuligem", { "text-anchor": "middle", "font-size": 24, "font-weight": 700, fill: "#B0301E" });
    return { lados: lados };
  }, function (E, t, final) {
    E.lados.forEach(function (L, li) {
      var x = L.x, f = final ? 0 : Math.sin(t * 7 + li) * 5, g = final ? 0 : Math.sin(t * 5.3 + li * 2) * 4;
      var alt = L.tipo === "completa" ? 120 : 140;
      L.ext.setAttribute("d", "M" + (x - 55) + " 330 Q" + (x - 50 + g) + " " + (330 - alt * .6) + " " + (x + f) + " " + (330 - alt) +
        " Q" + (x + 50 + g) + " " + (330 - alt * .6) + " " + (x + 55) + " 330 Z");
      L.inn.setAttribute("d", "M" + (x - 28) + " 330 Q" + (x - 24) + " " + (330 - alt * .4) + " " + (x + f * .6) + " " + (330 - alt * .6) +
        " Q" + (x + 24) + " " + (330 - alt * .4) + " " + (x + 28) + " 330 Z");
      L.pts.forEach(function (p, i) {
        var s = final ? i / 10 : ((t / 3.5 + i / 10) % 1);
        var lado = i % 2 ? 1 : -1;
        var px = x + lado * (130 + 50 * s), py = 230 - 170 * s + 6 * Math.sin(s * 8 + i);
        p.setAttribute("cx", px.toFixed(1)); p.setAttribute("cy", py.toFixed(1));
        var op = s < .1 ? s / .1 : s > .85 ? (1 - s) / .15 : 1;
        p.setAttribute("opacity", (.9 * op).toFixed(2));
        if (L.tipo === "completa") { p.setAttribute("fill", i % 3 === 0 ? "#5E5A70" : "#DCEBFA"); p.setAttribute("stroke", "#8DB4E6"); }
        else { p.setAttribute("fill", i % 3 === 0 ? "#D9402B" : "#2E2E36"); p.setAttribute("stroke", "none"); }
      });
      if (L.tipo === "incompleta") L.fundo.setAttribute("opacity", final ? .9 : (.9 * lim(t / 8)).toFixed(2));
    });
  });
})();
