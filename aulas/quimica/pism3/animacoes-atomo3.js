/* Animações de Modelos atômicos (Química, PISM III). Prefixo at3-.
   Regra: só se movem na tela aberta (.slide.ativo) e depois que a figura aparece (data-anima-passo);
   com prefers-reduced-motion, cada uma mostra o quadro final, parado.
   - at3-onda        onda que avança: λ marcado entre duas cristas e um contador das ondas que passam pelo ponto de observação.
   - at3-prisma      luz branca entra no prisma e sai num leque de cores (espectro contínuo); desenha uma vez e fica.
   - at3-espectro    o espectro eletromagnético em ordem de frequência crescente, com a onda encurtando da esquerda para a direita.
   - at3-tubo        data-modo="emissao": tubo de hidrogênio, prisma e as quatro linhas coloridas no fundo escuro;
                     data-modo="absorcao": luz branca, gás frio e o arco-íris com linhas escuras nas mesmas posições.
   - at3-espiral     à esquerda, o elétron de Rutherford perdendo energia em espiral; à direita, o de Bohr, parado numa órbita.
   - at3-bohr        o fóton chega, o elétron sobe de K para M (absorve); depois volta e sai um fóton (emite). Ciclo de 7 s.
   - at3-sodio       sódio-23 pelo modelo de Bohr: 11 prótons e 12 nêutrons; 2, 8 e 1 elétrons girando devagar (K, L, M).
   - at3-niveis      níveis do hidrogênio (−13,6; −3,4; −1,5; −0,85 eV…): a absorção de 1 para 2 e os saltos 3, 4, 5 e 6 para 2,
                     cada um acendendo a sua linha no espectro ao lado.
   - at3-chama       teste de chama: a chama azul do bico de Bunsen ganha a cor do metal (sódio, potássio, cobre, estrôncio). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "Figtree,'Segoe UI',sans-serif";
  var ROXO = "#6551D1", ROXO_T = "#3F2FA0", CARVAO = "#292B2C", CINZA = "#8C84B8", AMARELO = "#FFD10C", LILAS = "#E4DEFB";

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
  /* cor de um comprimento de onda visível (nm) */
  function corNm(nm) {
    var r = 0, g = 0, b = 0;
    if (nm < 440) { r = (440 - nm) / 40; b = 1; }
    else if (nm < 490) { g = (nm - 440) / 50; b = 1; }
    else if (nm < 510) { g = 1; b = (510 - nm) / 20; }
    else if (nm < 580) { r = (nm - 510) / 70; g = 1; }
    else if (nm < 645) { r = 1; g = (645 - nm) / 65; }
    else { r = 1; }
    function c(v) { return Math.round(255 * Math.pow(Math.max(0, Math.min(1, v)), .8)); }
    return "rgb(" + c(r) + "," + c(g) + "," + c(b) + ")";
  }
  /* onda senoidal entre x0 e x1, com amplitude a e comprimento lam, fase f */
  function caminhoOnda(x0, x1, y, a, lam, f) {
    var d = "";
    for (var x = x0; x <= x1; x += 4) d += (x === x0 ? "M" : "L") + x.toFixed(1) + " " + (y - a * Math.sin(2 * Math.PI * (x - x0) / lam - f)).toFixed(1) + " ";
    return d;
  }
  /* fóton: pequena onda com seta, de (x0,y0) até (x1,y1) */
  function foton(pai, cor) {
    var g = el("g", {}, pai);
    g._p = el("path", { fill: "none", stroke: cor, "stroke-width": 5, "stroke-linecap": "round" }, g);
    g._h = el("path", { fill: "none", stroke: cor, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
    return g;
  }
  function posFoton(g, x0, y0, x1, y1) {
    var dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, d = "";
    for (var s = 0; s <= L; s += 3) {
      var w = 9 * Math.sin(s / 7);
      d += (s === 0 ? "M" : "L") + (x0 + ux * s - uy * w).toFixed(1) + " " + (y0 + uy * s + ux * w).toFixed(1) + " ";
    }
    g._p.setAttribute("d", d);
    var p = 16, a = Math.atan2(dy, dx);
    g._h.setAttribute("d", "M" + (x1 - p * Math.cos(a - .5)) + " " + (y1 - p * Math.sin(a - .5)) + " L" + x1 + " " + y1 + " L" + (x1 - p * Math.cos(a + .5)) + " " + (y1 - p * Math.sin(a + .5)));
  }

  /* Motor comum: monta(box) devolve o estado; desenha(E, t, final) põe o quadro do instante t (s). */
  function cria(nome, monta, desenha) {
    function prepara(box) { var E = box._at3 = monta(box); E.vez = 0; desenha(E, 0, false); return E; }
    window.QuarksAnimacoes[nome] = {
      inicia: prepara,
      zera: function (box) { if (box._at3) box._at3.vez = -1; prepara(box); },
      roda: function (box) {
        if (box._at3) box._at3.vez = -1;
        var E = prepara(box), slide = box.closest(".slide");
        if (parado()) { desenha(E, 999, true); return; }
        var t0 = null, ultimo = 0, pausa = 0;
        function quadro(agora) {
          if (box._at3 !== E || E.vez !== 0) return;
          if (slide && !slide.classList.contains("ativo")) { t0 = null; requestAnimationFrame(quadro); return; }
          if (t0 === null) t0 = agora - pausa;
          if (agora - ultimo > 33) { ultimo = agora; pausa = agora - t0; desenha(E, pausa / 1000, false); }
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      }
    };
  }

  /* ---------- at3-onda ---------- */
  cria("at3-onda", function (box) {
    var W = 900, H = 340, svg = svgBase(box, W, H), E = { svg: svg };
    el("line", { x1: 30, y1: 170, x2: 870, y2: 170, stroke: LILAS, "stroke-width": 3 }, svg);
    E.onda = el("path", { fill: "none", stroke: ROXO, "stroke-width": 7, "stroke-linecap": "round" }, svg);
    E.obs = el("line", { x1: 690, y1: 58, x2: 690, y2: 290, stroke: CARVAO, "stroke-width": 3, "stroke-dasharray": "10 8" }, svg);
    txt(svg, 690, 330, "ponto de observação", { "font-size": 24, "font-weight": 700, fill: CARVAO, "text-anchor": "middle" });
    E.cont = txt(svg, 870, 34, "", { "font-size": 26, "font-weight": 800, fill: ROXO_T, "text-anchor": "end" });
    E.lam = el("g", {}, svg);
    E.lamL = el("path", { fill: "none", stroke: "#C2412C", "stroke-width": 4 }, E.lam);
    E.lamT = txt(E.lam, 0, 0, "λ", { "font-size": 40, "font-weight": 800, fill: "#C2412C", "text-anchor": "middle", "font-style": "italic" });
    return E;
  }, function (E, t) {
    var lam = 240, a = 80, v = 60, x0 = 30, f = 2 * Math.PI * (v * t) / lam;
    E.onda.setAttribute("d", caminhoOnda(x0, 870, 170, a, lam, f));
    /* cristas: x tal que (x - x0)/lam - v t/lam = 1/4 + k */
    var c0 = x0 + lam * (0.25 + (v * t) / lam);
    while (c0 - lam > x0 + 20) c0 -= lam;
    var ca = c0, cb = c0 + lam;
    if (cb > 620) { ca = c0 - lam; cb = c0; }
    if (ca < x0 + 10) { ca += lam; cb += lam; }
    E.lamL.setAttribute("d", "M" + ca + " 74 V60 H" + cb + " V74");
    E.lamT.setAttribute("x", (ca + cb) / 2); E.lamT.setAttribute("y", 50);
    E.lamL.setAttribute("opacity", cb < 680 ? 1 : 0); E.lamT.setAttribute("opacity", cb < 680 ? 1 : 0);
    var n = Math.floor((v * t + 690 - x0 - lam * 0.25) / lam) - Math.floor((690 - x0 - lam * 0.25) / lam);
    E.cont.textContent = "ondas que passaram: " + Math.max(0, n);
  });

  /* ---------- at3-prisma ---------- */
  cria("at3-prisma", function (box) {
    var W = 860, H = 380, svg = svgBase(box, W, H), E = { svg: svg, raios: [] };
    E.feixe = el("path", { d: "M20 230 L356 200", stroke: "#B9B4CF", "stroke-width": 14, "stroke-linecap": "round" }, svg);
    el("path", { d: "M300 300 L420 80 L540 300 Z", fill: "#EFEBFF", stroke: ROXO, "stroke-width": 4, "stroke-linejoin": "round", opacity: .95 }, svg);
    var cores = [700, 620, 580, 540, 490, 450, 410];
    for (var i = 0; i < cores.length; i++) {
      var y = 110 + i * 30;
      E.raios.push(el("path", { d: "M470 " + (205 + i * 3) + " L790 " + y, stroke: corNm(cores[i]), "stroke-width": 10, "stroke-linecap": "round" }, svg));
    }
    E.tela = el("rect", { x: 800, y: 92, width: 24, height: 216, rx: 8, fill: "url(#at3arco)" }, svg);
    var defs = el("defs", {}, svg), lg = el("linearGradient", { id: "at3arco", x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
    for (var k = 0; k <= 10; k++) el("stop", { offset: (k / 10).toFixed(2), "stop-color": corNm(700 - 30 * k) }, lg);
    txt(svg, 40, 290, "luz branca", { "font-size": 26, "font-weight": 700, fill: CARVAO });
    txt(svg, 420, 340, "prisma", { "font-size": 26, "font-weight": 700, fill: ROXO_T, "text-anchor": "middle" });
    E.rot = txt(svg, 812, 350, "espectro contínuo", { "font-size": 24, "font-weight": 800, fill: ROXO_T, "text-anchor": "middle" });
    return E;
  }, function (E, t) {
    tracoParcial(E.feixe, t / 1.2);
    E.raios.forEach(function (r) { tracoParcial(r, (t - 1.2) / 1.6); });
    op(E.tela, (t - 2.6) / .6); op(E.rot, (t - 2.8) / .6);
  });

  /* ---------- at3-espectro ---------- */
  cria("at3-espectro", function (box) {
    var W = 1560, H = 330, svg = svgBase(box, W, H), E = { svg: svg, faixas: [] };
    var nomes = [["rádio e TV", "#C9C2EE"], ["micro-ondas", "#B6ADEA"], ["infravermelho", "#E9A08F"], ["visível", "arco"], ["ultravioleta", "#9C8CE0"], ["raios X", "#7E6BD6"], ["raios gama", "#5A45C4"]];
    var larg = [300, 220, 220, 150, 220, 210, 220], x = 10;
    var defs = el("defs", {}, svg), lg = el("linearGradient", { id: "at3vis" }, defs);
    for (var k = 0; k <= 10; k++) el("stop", { offset: (k / 10).toFixed(2), "stop-color": corNm(700 - 30 * k) }, lg);
    for (var i = 0; i < nomes.length; i++) {
      var g = el("g", {}, svg);
      el("rect", { x: x, y: 150, width: larg[i] - 6, height: 64, rx: 14, fill: nomes[i][1] === "arco" ? "url(#at3vis)" : nomes[i][1] }, g);
      txt(g, x + (larg[i] - 6) / 2, 250, nomes[i][0], { "font-size": 25, "font-weight": 800, fill: CARVAO, "text-anchor": "middle" });
      E.faixas.push(g); x += larg[i];
    }
    E.onda = el("path", { fill: "none", stroke: ROXO, "stroke-width": 5, "stroke-linecap": "round" }, svg);
    var d = "", fase = 0, xa = 10;
    for (var xx = 10; xx <= 1540; xx += 2) {
      var lam = 170 * Math.pow(16 / 170, (xx - 10) / 1530);
      fase += 2 * Math.PI * 2 / lam;
      d += (xx === 10 ? "M" : "L") + xx + " " + (80 - 46 * Math.sin(fase)).toFixed(1) + " ";
    }
    E.onda.setAttribute("d", d);
    E.seta = el("g", {}, svg);
    el("path", { d: "M20 300 H1520", stroke: ROXO_T, "stroke-width": 5, "stroke-linecap": "round" }, E.seta);
    el("path", { d: "M1502 288 L1524 300 L1502 312", fill: "none", stroke: ROXO_T, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, E.seta);
    txt(E.seta, 760, 282, "frequência e energia maiores; comprimento de onda menor", { "font-size": 24, "font-weight": 700, fill: ROXO_T, "text-anchor": "middle" });
    return E;
  }, function (E, t) {
    tracoParcial(E.onda, t / 4);
    E.faixas.forEach(function (g, i) { op(g, (t - .4 - i * .5) / .5); });
    op(E.seta, (t - 4) / .6);
  });

  /* ---------- at3-tubo ---------- */
  var LINHAS_H = [656, 486, 434, 410];
  cria("at3-tubo", function (box) {
    var W = 980, H = 330, svg = svgBase(box, W, H), E = { svg: svg, modo: box.dataset.modo || "emissao", linhas: [] };
    var abs = E.modo === "absorcao";
    if (abs) {
      el("circle", { cx: 70, cy: 150, r: 46, fill: "#FFF6C9", stroke: "#E8C547", "stroke-width": 4 }, svg);
      txt(svg, 70, 230, "luz branca", { "font-size": 22, "font-weight": 700, fill: CARVAO, "text-anchor": "middle" });
      el("rect", { x: 160, y: 112, width: 150, height: 76, rx: 30, fill: "#EEF3FF", stroke: "#8DA4D8", "stroke-width": 4 }, svg);
      txt(svg, 235, 230, "gás H₂ frio", { "font-size": 22, "font-weight": 700, fill: CARVAO, "text-anchor": "middle" });
      E.feixe = el("path", { d: "M116 150 H160 M310 150 H420", stroke: "#C9C5DA", "stroke-width": 10, "stroke-linecap": "round" }, svg);
    } else {
      E.brilho = el("rect", { x: 40, y: 112, width: 250, height: 76, rx: 36, fill: "#F7B6E0", stroke: "#C05AA3", "stroke-width": 4 }, svg);
      el("rect", { x: 22, y: 136, width: 22, height: 28, rx: 4, fill: CARVAO }, svg);
      el("rect", { x: 286, y: 136, width: 22, height: 28, rx: 4, fill: CARVAO }, svg);
      txt(svg, 165, 230, "tubo com gás H₂ (descarga elétrica)", { "font-size": 22, "font-weight": 700, fill: CARVAO, "text-anchor": "middle" });
      E.feixe = el("path", { d: "M308 150 H420", stroke: "#E79AD0", "stroke-width": 10, "stroke-linecap": "round" }, svg);
    }
    el("path", { d: "M410 220 L470 80 L530 220 Z", fill: "#EFEBFF", stroke: ROXO, "stroke-width": 4, "stroke-linejoin": "round" }, svg);
    E.leque = el("path", { d: "M500 150 L640 70 L640 230 Z", fill: abs ? "#EEE" : "#F2D7EC", opacity: .55 }, svg);
    var X0 = 650, X1 = 960;
    function xNm(nm) { return X0 + (700 - nm) / 300 * (X1 - X0); }
    var defs = el("defs", {}, svg), lg = el("linearGradient", { id: "at3arcoT" + E.modo }, defs);
    for (var k = 0; k <= 10; k++) el("stop", { offset: (k / 10).toFixed(2), "stop-color": corNm(700 - 30 * k) }, lg);
    E.tela = el("rect", { x: X0, y: 70, width: X1 - X0, height: 160, rx: 10, fill: abs ? "url(#at3arcoT" + E.modo + ")" : "#1F1A33" }, svg);
    LINHAS_H.forEach(function (nm) {
      E.linhas.push(el("rect", { x: xNm(nm) - 4, y: 70, width: 8, height: 160, fill: abs ? "#151020" : corNm(nm) }, svg));
    });
    txt(svg, (X0 + X1) / 2, 266, abs ? "espectro de absorção" : "espectro de emissão (linhas)", { "font-size": 24, "font-weight": 800, fill: ROXO_T, "text-anchor": "middle" });
    txt(svg, X0, 296, "vermelho", { "font-size": 20, fill: CARVAO });
    txt(svg, X1, 296, "violeta", { "font-size": 20, fill: CARVAO, "text-anchor": "end" });
    return E;
  }, function (E, t) {
    if (E.brilho) op(E.brilho, .55 + .45 * lim(t / .8));
    tracoParcial(E.feixe, t / 1);
    op(E.leque, (t - 1) / .6);
    op(E.tela, E.modo === "absorcao" ? (t - 1.2) / .6 : 1);
    E.linhas.forEach(function (r, i) { op(r, (t - 1.8 - i * .6) / .4); });
  });

  /* ---------- at3-espiral ---------- */
  cria("at3-espiral", function (box) {
    var W = 900, H = 420, svg = svgBase(box, W, H), E = { svg: svg };
    [[220, "Rutherford"], [680, "Bohr"]].forEach(function (p) {
      el("circle", { cx: p[0], cy: 200, r: 22, fill: "#E2553D" }, svg);
      txt(svg, p[0], 208, "+", { "font-size": 30, "font-weight": 800, fill: "#fff", "text-anchor": "middle" });
      txt(svg, p[0], 405, p[1], { "font-size": 28, "font-weight": 800, fill: ROXO_T, "text-anchor": "middle" });
    });
    E.rastro = el("path", { fill: "none", stroke: CINZA, "stroke-width": 3, "stroke-dasharray": "6 6" }, svg);
    E.eR = el("circle", { r: 13, fill: ROXO }, svg);
    [80, 130, 170].forEach(function (r, i) {
      el("circle", { cx: 680, cy: 200, r: r, fill: "none", stroke: i === 1 ? ROXO : LILAS, "stroke-width": i === 1 ? 4 : 3, "stroke-dasharray": i === 1 ? "" : "8 8" }, svg);
    });
    E.eB = el("circle", { r: 13, fill: ROXO }, svg);
    E.queda = txt(svg, 220, 36, "perde energia e cai", { "font-size": 24, "font-weight": 700, fill: "#C2412C", "text-anchor": "middle" });
    txt(svg, 680, 36, "num nível: energia fixa", { "font-size": 24, "font-weight": 700, fill: ROXO_T, "text-anchor": "middle" });
    return E;
  }, function (E, t, final) {
    var c = final ? 4.6 : t % 6.5, u = lim(c / 4.4), d = "";
    for (var s = 0; s <= u; s += .01) {
      var rr = 160 * (1 - s) + 22 * s, a = s * 9 * Math.PI;
      d += (s === 0 ? "M" : "L") + (220 + rr * Math.cos(a)).toFixed(1) + " " + (200 + rr * Math.sin(a)).toFixed(1) + " ";
    }
    E.rastro.setAttribute("d", d);
    var r = 160 * (1 - u) + 22 * u, a = u * 9 * Math.PI;
    E.eR.setAttribute("cx", 220 + r * Math.cos(a)); E.eR.setAttribute("cy", 200 + r * Math.sin(a));
    op(E.eR, u >= 1 ? 0 : 1); op(E.queda, (c - 1) / .6);
    var b = t * 2 * Math.PI / 6;
    E.eB.setAttribute("cx", 680 + 130 * Math.cos(b)); E.eB.setAttribute("cy", 200 + 130 * Math.sin(b));
  });

  /* ---------- at3-bohr ---------- */
  cria("at3-bohr", function (box) {
    var W = 700, H = 520, svg = svgBase(box, W, H), E = { svg: svg, cx: 300, cy: 270, R: [70, 125, 180, 235] };
    ["K", "L", "M", "N"].forEach(function (n, i) {
      el("circle", { cx: E.cx, cy: E.cy, r: E.R[i], fill: "none", stroke: LILAS, "stroke-width": 3 }, svg);
      txt(svg, E.cx + E.R[i] * .71 + 6, E.cy - E.R[i] * .71 - 6, n, { "font-size": 24, "font-weight": 800, fill: CINZA });
    });
    el("circle", { cx: E.cx, cy: E.cy, r: 26, fill: "#E2553D" }, svg);
    txt(svg, E.cx, E.cy + 9, "+", { "font-size": 30, "font-weight": 800, fill: "#fff", "text-anchor": "middle" });
    E.fIn = foton(svg, "#E79A2D"); E.fOut = foton(svg, "#2F8FD8");
    E.e = el("circle", { r: 15, fill: ROXO, stroke: "#fff", "stroke-width": 3 }, svg);
    E.rot = txt(svg, 690, 40, "", { "font-size": 30, "font-weight": 800, fill: ROXO_T, "text-anchor": "end" });
    return E;
  }, function (E, t, final) {
    var c = final ? 3.2 : t % 7, ang = -Math.PI / 4, r, x, y;
    /* 0–1,4: fóton chega; 1,4–2,2: sobe de K (R0) para M (R2); 2,2–4: fica; 4–4,8: desce; 4,8–6,2: fóton sai */
    if (c < 1.4) r = E.R[0];
    else if (c < 2.2) r = E.R[0] + (E.R[2] - E.R[0]) * suave((c - 1.4) / .8);
    else if (c < 4) r = E.R[2];
    else if (c < 4.8) r = E.R[2] + (E.R[0] - E.R[2]) * suave((c - 4) / .8);
    else r = E.R[0];
    x = E.cx + r * Math.cos(ang); y = E.cy + r * Math.sin(ang);
    E.e.setAttribute("cx", x); E.e.setAttribute("cy", y);
    var u = lim(c / 1.4);
    posFoton(E.fIn, 640, 470, 640 + (E.cx + E.R[0] * Math.cos(ang) - 640) * u, 470 + (E.cy + E.R[0] * Math.sin(ang) - 470) * u);
    op(E.fIn, c > .12 && c < 1.5 ? 1 : 0);
    var v = lim((c - 4.8) / 1.4), x0 = E.cx + E.R[0] * Math.cos(ang), y0 = E.cy + E.R[0] * Math.sin(ang);
    posFoton(E.fOut, x0, y0, x0 + (40 - x0) * v + 1, y0 + (40 - y0) * v + 1);
    op(E.fOut, c > 4.8 && c < 6.6 ? 1 : 0);
    E.rot.textContent = c < 2.2 ? "absorve energia e sobe" : (c < 4 ? "estado excitado" : (c < 6.6 ? "volta e emite luz" : "estado fundamental"));
    if (final) { E.rot.textContent = "absorve ao subir, emite ao descer"; op(E.fIn, 0); op(E.fOut, 0); }
  });

  /* ---------- at3-sodio ---------- */
  cria("at3-sodio", function (box) {
    var W = 480, H = 480, svg = svgBase(box, W, H), E = { svg: svg, cam: [] };
    var cx = 240, cy = 240, R = [80, 145, 210], n = [2, 8, 1];
    ["K", "L", "M"].forEach(function (nome, i) {
      el("circle", { cx: cx, cy: cy, r: R[i], fill: "none", stroke: LILAS, "stroke-width": 3 }, svg);
      txt(svg, cx + R[i] * .71 + 8, cy + R[i] * .71 + 26, nome, { "font-size": 24, "font-weight": 800, fill: CINZA });
      var g = el("g", {}, svg), es = [];
      for (var k = 0; k < n[i]; k++) es.push(el("circle", { r: 12, fill: ROXO, stroke: "#fff", "stroke-width": 3 }, g));
      E.cam.push({ g: g, es: es, R: R[i], per: [18, 24, 30][i] });
    });
    el("circle", { cx: cx, cy: cy, r: 46, fill: "#E2553D" }, svg);
    txt(svg, cx, cy - 4, "11 p", { "font-size": 24, "font-weight": 800, fill: "#fff", "text-anchor": "middle" });
    txt(svg, cx, cy + 24, "12 n", { "font-size": 24, "font-weight": 800, fill: "#fff", "text-anchor": "middle" });
    return E;
  }, function (E, t) {
    E.cam.forEach(function (c) {
      c.es.forEach(function (e, k) {
        var a = 2 * Math.PI * (k / c.es.length + t / c.per) - Math.PI / 2;
        e.setAttribute("cx", 240 + c.R * Math.cos(a)); e.setAttribute("cy", 240 + c.R * Math.sin(a));
      });
    });
  });

  /* ---------- at3-niveis ---------- */
  cria("at3-niveis", function (box) {
    var W = 1000, H = 560, svg = svgBase(box, W, H), E = { svg: svg, setas: [], luzes: [] };
    var niv = [[1, -13.6], [2, -3.4], [3, -1.5], [4, -0.85], [5, -0.54], [6, -0.38]];
    function y(e) { return 40 + (-e) / 13.6 * 470; }
    E.y = y;
    el("path", { d: "M70 20 V530", stroke: CARVAO, "stroke-width": 3 }, svg);
    txt(svg, 80, 24, "E (eV)", { "font-size": 22, "font-weight": 700, fill: CARVAO });
    el("line", { x1: 70, y1: y(0), x2: 560, y2: y(0), stroke: CINZA, "stroke-width": 2, "stroke-dasharray": "6 6" }, svg);
    txt(svg, 330, y(0) - 8, "0 (elétron livre)", { "font-size": 20, fill: CINZA });
    niv.forEach(function (n) {
      el("line", { x1: 110, y1: y(n[1]), x2: 560, y2: y(n[1]), stroke: ROXO_T, "stroke-width": n[0] <= 4 ? 4 : 2 }, svg);
      if (n[0] <= 4) txt(svg, 60, y(n[1]) + 8, ("−" + (-n[1])).replace(".", ","), { "font-size": 20, "font-weight": 700, fill: CARVAO, "text-anchor": "end" });
      if (n[0] <= 4) txt(svg, 570, y(n[1]) + (n[0] === 4 ? 2 : 8), "n = " + n[0], { "font-size": 20, "font-weight": 700, fill: ROXO_T });
      if (n[0] === 6) txt(svg, 570, y(n[1]) - 4, "n = 5, 6…", { "font-size": 18, "font-weight": 700, fill: ROXO_T });
    });
    /* absorção 1 -> 2 */
    E.abs = el("g", {}, svg);
    el("path", { d: "M150 " + (y(-13.6) - 4) + " V" + (y(-3.4) + 22), stroke: CINZA, "stroke-width": 6, "stroke-linecap": "round" }, E.abs);
    el("path", { d: "M136 " + (y(-3.4) + 34) + " L150 " + (y(-3.4) + 10) + " L164 " + (y(-3.4) + 34), fill: "none", stroke: CINZA, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, E.abs);
    txt(E.abs, 168, y(-8), "absorve 10,2 eV", { "font-size": 22, "font-weight": 700, fill: CARVAO });
    var saltos = [[3, -1.5, 656], [4, -0.85, 486], [5, -0.54, 434], [6, -0.38, 410]];
    var X0 = 760, X1 = 980;
    el("rect", { x: X0, y: 150, width: X1 - X0, height: 120, rx: 10, fill: "#1F1A33" }, svg);
    txt(svg, (X0 + X1) / 2, 300, "linhas visíveis", { "font-size": 22, "font-weight": 800, fill: ROXO_T, "text-anchor": "middle" });
    saltos.forEach(function (s, i) {
      var x = 330 + i * 60, cor = corNm(s[2]), g = el("g", {}, svg);
      el("path", { d: "M" + x + " " + y(s[1]) + " V" + (y(-3.4) - 16), stroke: cor, "stroke-width": 6, "stroke-linecap": "round" }, g);
      el("path", { d: "M" + (x - 13) + " " + (y(-3.4) - 26) + " L" + x + " " + (y(-3.4) - 4) + " L" + (x + 13) + " " + (y(-3.4) - 26), fill: "none", stroke: cor, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
      E.setas.push(g);
      var xl = X0 + (700 - s[2]) / 300 * (X1 - X0), l = el("g", {}, svg);
      el("rect", { x: xl - 4, y: 150, width: 8, height: 120, fill: cor }, l);
      txt(l, xl, i === 3 ? 116 : 140, s[2], { "font-size": 17, "font-weight": 700, fill: CARVAO, "text-anchor": "middle" });
      E.luzes.push(l);
    });
    return E;
  }, function (E, t) {
    op(E.abs, t / .6);
    E.setas.forEach(function (g, i) { op(g, (t - 1.2 - i * 1) / .5); });
    E.luzes.forEach(function (g, i) { op(g, (t - 1.5 - i * 1) / .5); });
  });

  /* ---------- at3-chama ---------- */
  cria("at3-chama", function (box) {
    var lista = [["Na", "sódio", "#FFC21A"], ["K", "potássio", "#B77CE8"], ["Cu", "cobre", "#1FB89A"], ["Sr", "estrôncio", "#E2312C"]];
    var W = 1000, H = 420, svg = svgBase(box, W, H), E = { svg: svg, ch: [] };
    lista.forEach(function (m, i) {
      var x = 125 + i * 250, g = el("g", {}, svg);
      el("rect", { x: x - 26, y: 300, width: 52, height: 70, rx: 6, fill: "#9C98AE" }, g);
      el("rect", { x: x - 50, y: 362, width: 100, height: 16, rx: 6, fill: "#77738A" }, g);
      var azul = el("path", { fill: "#6FA8FF", opacity: .85 }, g);
      var cor = el("path", { fill: m[2], opacity: 0 }, g);
      txt(g, x, 412, m[1] + " (" + m[0] + ")", { "font-size": 24, "font-weight": 800, fill: CARVAO, "text-anchor": "middle" });
      E.ch.push({ x: x, azul: azul, cor: cor });
    });
    return E;
  }, function (E, t) {
    E.ch.forEach(function (c, i) {
      var f = 2 * Math.sin(t * 5 + i), h = 190 + f, x = c.x;
      var d = "M" + (x - 30) + " 300 C" + (x - 46) + " 240 " + (x - 14) + " " + (300 - h * .7) + " " + (x + f) + " " + (300 - h) + " C" + (x + 14) + " " + (300 - h * .7) + " " + (x + 46) + " 240 " + (x + 30) + " 300 Z";
      c.azul.setAttribute("d", d); c.cor.setAttribute("d", d);
      op(c.cor, (t - 1 - i * .7) / .8);
    });
  });
})();
