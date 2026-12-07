/* Animações de Solubilidade (Química, PISM II). Prefixo sb-.
   Regra: só se movem na tela aberta e depois que a figura aparece (data-anima-passo); o motor chama roda/zera.
   Com prefers-reduced-motion, cada uma mostra o quadro final, parado. Sorteios fixos (iguais em toda gravação).
   - sb-dissolve: cristal de NaCl na água. Moléculas de água (O vermelho, H brancos) passeiam; os íons da borda
     saem um a um, cada um cercado por moléculas de água viradas do jeito certo (O para o Na⁺, H para o Cl⁻).
   - sb-satura: béquer com 100 g de água; caem porções de sal. As primeiras somem no líquido; passado o CS,
     o sal se acumula no fundo (corpo de fundo) e fica o equilíbrio (partículas trocando de lugar).
     data-cs (g dissolvidos no máximo) data-porcao (g por porção) data-n (porções) data-num="0" esconde os números.
   - sb-cristal: o teste do cristal em três béqueres: na insaturada ele some; na saturada fica igual no fundo;
     na supersaturada o excesso cristaliza em volta dele.
   - sb-curva: a curva de solubilidade se desenhando. data-modo="regioes" (KNO₃ e os pontos X, Y e Z a 20 °C),
     "tres" (KNO₃, NaCl e Na₂SO₄) ou "resfria" (a solução saturada a 60 °C desce pela curva até 20 °C e os
     cristais se depositam: 110 − 31,6 = 78,4 g).
   - sb-gas: data-modo="temp": água aquecida de 0 °C a 40 °C perde oxigênio dissolvido (bolhas saem; 14,6 → 9,1 → 6,4 mg/L).
     data-modo="pressao": o êmbolo desce, a pressão do gás vai de 1 para 3 atm e entra três vezes mais gás no líquido. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var parado = function () { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; };
  function el(nome, at, pai) { var e = document.createElementNS(NS, nome); for (var k in at) e.setAttribute(k, at[k]); if (pai) pai.appendChild(e); return e; }
  function txt(pai, s, at) { var t = el("text", at, pai); t.textContent = s; return t; }
  function sorteio(i) { var x = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return x - Math.floor(x); }
  var suave = function (x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  function laco(box, f) {
    var vez = box._vez, t0 = null, ultimo = 0;
    function q(agora) {
      if (box._vez !== vez) return;
      if (t0 === null) t0 = agora;
      if (agora - ultimo > 33) { ultimo = agora; f((agora - t0) / 1000); }
      requestAnimationFrame(q);
    }
    requestAnimationFrame(q);
  }
  var FONTE = "Figtree, 'Segoe UI', sans-serif", TITULO = "'Bricolage Grotesque', Figtree, sans-serif";
  var ROXO = "#6551D1", ROXO_T = "#4B39B3", CARVAO = "#292B2C", CINZA = "#5E5A70", LILAS = "#F1EEFD";
  var NA = "#8C7BEA", CL = "#14A863", OX = "#E5533D";
  function svgDe(box) {
    var W = +box.dataset.w || 800, H = +box.dataset.h || 460;
    box.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, width: W, height: H, "aria-hidden": "true" }, box);
    svg.style.display = "block"; svg.style.overflow = "visible";
    return { svg: svg, W: W, H: H };
  }
  function registra(nome, monta, quadro, fimParado) {
    window.QuarksAnimacoes[nome] = {
      inicia: function (box) { monta(box); quadro(box._S, 0); },
      zera: function (box) { box._vez = (box._vez || 0) + 1; monta(box); quadro(box._S, 0); },
      roda: function (box) {
        box._vez = (box._vez || 0) + 1;
        if (!box._S) monta(box);
        if (parado()) { quadro(box._S, fimParado); return; }
        laco(box, function (t) { quadro(box._S, t); });
      }
    };
  }
  function pos(g, x, y, a) { g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")" + (a !== undefined ? " rotate(" + a.toFixed(1) + ")" : "")); }
  // molécula de água apontando o O para o ângulo 0 (os H ficam do lado oposto, a ±52°)
  function agua(pai, esc) {
    esc = esc || 1;
    var g = el("g", {}, pai);
    [[-13, -9], [-13, 9]].forEach(function (p) { el("circle", { cx: p[0] * esc, cy: p[1] * esc, r: 6 * esc, fill: "#fff", stroke: "#B9B0E6", "stroke-width": 1.5 }, g); });
    el("circle", { cx: 0, cy: 0, r: 10 * esc, fill: OX, stroke: "#fff", "stroke-width": 1.5 }, g);
    return g;
  }
  function ion(pai, s, r) {
    var g = el("g", {}, pai), cat = s === "+";
    el("circle", { r: r, fill: cat ? NA : CL, stroke: "#fff", "stroke-width": 2 }, g);
    txt(g, cat ? "Na⁺" : "Cl⁻", { y: r * 0.32, "text-anchor": "middle", "font-family": TITULO, "font-weight": 800, "font-size": r * 0.78, fill: "#fff" });
    return g;
  }
  function bequer(pai, x, y, w, h, nivel) { // x,y = canto superior esquerdo; nivel = altura do líquido
    var g = el("g", {}, pai);
    el("rect", { x: x, y: y + h - nivel, width: w, height: nivel, rx: 18, fill: "#DCD5FB", opacity: .75 }, g);
    el("path", { d: "M" + (x - 8) + " " + y + " L" + x + " " + (y + 8) + " L" + x + " " + (y + h - 18) + " Q" + x + " " + (y + h) + " " + (x + 18) + " " + (y + h) + " L" + (x + w - 18) + " " + (y + h) + " Q" + (x + w) + " " + (y + h) + " " + (x + w) + " " + (y + h - 18) + " L" + (x + w) + " " + (y + 8) + " L" + (x + w + 8) + " " + y, fill: "none", stroke: ROXO, "stroke-width": 5, "stroke-linejoin": "round", "stroke-linecap": "round" }, g);
    return g;
  }

  /* ---------------- sb-dissolve ---------------- */
  function montaD(box) {
    var S = svgDe(box), svg = S.svg, W = S.W, H = S.H;
    el("rect", { x: 0, y: 0, width: W, height: H, rx: 28, fill: "#E9E4FD" }, svg);
    var L = 46, n = 4, x0 = 70, y0 = H / 2 - (n - 1) * L / 2, ions = [];
    for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) {
      var s = (i + j) % 2 ? "-" : "+", g = ion(svg, s, s === "+" ? 17 : 21);
      ions.push({ g: g, s: s, x: x0 + j * L, y: y0 + i * L, i: i, j: j });
    }
    // os que saem: a coluna da direita e a de cima, de fora para dentro
    var saem = [3, 7, 11, 15, 2, 6, 10, 14].map(function (k) { return ions[k]; });
    saem.forEach(function (o, k) {
      o.t0 = 1.5 + k * 2.4;
      var alvo = [[.48, .22], [.64, .70], [.80, .24], [.92, .66], [.50, .78], [.70, .44], [.93, .17], [.82, .86]][k];
      o.dx = alvo[0] * W; o.dy = alvo[1] * H;
      o.cas = [];
      for (var m = 0; m < 4; m++) { var a = agua(svg, .9); a.setAttribute("opacity", 0); o.cas.push(a); }
    });
    var livres = [];
    for (var q = 0; q < 16; q++) livres.push({ g: agua(svg, .9), x: 300 + sorteio(q) * (W - 340), y: 40 + sorteio(q + 50) * (H - 80), f: .2 + sorteio(q + 9) * .3, a: sorteio(q + 3) * 360 });
    saem.forEach(function (o) { svg.appendChild(o.g); });
    box._S = { ions: ions, saem: saem, livres: livres };
  }
  function quadroD(S, t) {
    S.ions.forEach(function (o, k) {
      if (o.t0 === undefined) pos(o.g, o.x + Math.sin(t * 2 + k) * 1.2, o.y + Math.cos(t * 2.3 + k) * 1.2);
    });
    S.saem.forEach(function (o, k) {
      var p = suave((t - o.t0) / 3.2), x = o.x + (o.dx - o.x) * p, y = o.y + (o.dy - o.y) * p;
      if (p >= 1) { x += Math.sin(t * .6 + k) * 6; y += Math.cos(t * .5 + k) * 5; }
      else { x += Math.sin(t * 2 + k) * 1.2; }
      pos(o.g, x, y);
      var r = o.s === "+" ? 38 : 44, c = Math.min(1, Math.max(0, (t - o.t0 + .6) / 1.2));
      o.cas.forEach(function (a, m) {
        var ang = m * 90 + 45 + Math.sin(t * .8 + m) * 6, rad = ang * Math.PI / 180;
        var R = r + (1 - c) * 50;
        // O voltado para o Na⁺ (a molécula aponta para o íon); H voltados para o Cl⁻ (aponta para fora)
        var vira = o.s === "+" ? ang + 180 : ang;
        pos(a, x + Math.cos(rad) * R, y + Math.sin(rad) * R, vira);
        a.setAttribute("opacity", c);
      });
    });
    S.livres.forEach(function (w, k) {
      pos(w.g, w.x + Math.sin(t * w.f + k) * 18, w.y + Math.cos(t * w.f * 1.3 + k * 2) * 14, w.a + t * 12);
    });
  }
  registra("sb-dissolve", montaD, quadroD, 40);

  /* ---------------- sb-satura ---------------- */
  function montaS(box) {
    var S = svgDe(box), svg = S.svg, W = S.W, H = S.H;
    var cs = +(box.dataset.cs || 36), porc = +(box.dataset.porcao || 10), n = +(box.dataset.n || 5), num = box.dataset.num !== "0";
    var bx = 70, bw = W - 140, by = 120, bh = H - 150, nivel = bh - 40;
    bequer(svg, bx, by, bw, bh, nivel);
    var topo = by + bh - nivel, fundo = by + bh - 10;
    // colher que despeja
    var colher = el("g", { opacity: 0 }, svg);
    el("path", { d: "M-70 -6 L0 -6 Q24 -6 24 6 Q24 18 0 18 L-70 6 Z", fill: "#C9C4DC", stroke: CINZA, "stroke-width": 2 }, colher);
    var graos = [], dis = [], fund = [];
    var totalDis = Math.min(cs, n * porc), totalFundo = Math.max(0, n * porc - cs);
    var porGrao = 2; // cada partícula desenhada vale 2 g
    for (var k = 0; k < n; k++) {
      var cair = [];
      for (var m = 0; m < porc / porGrao; m++) {
        var gr = el("rect", { width: 9, height: 9, rx: 2, fill: "#fff", stroke: ROXO, "stroke-width": 1.5, opacity: 0 }, svg);
        cair.push({ g: gr, ox: W / 2 - 30 + sorteio(k * 13 + m) * 60, oy: 70 });
      }
      graos.push(cair);
    }
    var nd = totalDis / porGrao, nf = totalFundo / porGrao;
    for (var d = 0; d < nd; d++) dis.push({ g: el("circle", { r: 4.5, fill: ROXO, opacity: 0 }, svg), x: bx + 30 + sorteio(d + 200) * (bw - 60), y: topo + 60 + sorteio(d + 300) * (nivel - 110), f: .4 + sorteio(d + 7) * .4 });
    var colunas = 9;
    for (var f = 0; f < nf; f++) {
      var c = f % colunas, l = Math.floor(f / colunas);
      fund.push({ g: el("rect", { width: 15, height: 15, rx: 3, fill: "#fff", stroke: ROXO, "stroke-width": 1.5, opacity: 0 }, svg), x: W / 2 - colunas * 9 + c * 18 + (l % 2) * 8, y: fundo - 16 - l * 16 });
    }
    var rot = {};
    if (num) {
      var cx = W / 2;
      rot.ad = txt(svg, "", { x: bx, y: 30, "font-family": FONTE, "font-weight": 700, "font-size": 24, fill: CARVAO });
      rot.di = txt(svg, "", { x: bx, y: 62, "font-family": FONTE, "font-weight": 700, "font-size": 24, fill: ROXO_T });
      rot.fu = txt(svg, "", { x: bx + bw, y: 62, "text-anchor": "end", "font-family": FONTE, "font-weight": 700, "font-size": 24, fill: "#B5632A" });
      rot.ag = txt(svg, "100 g de água", { x: bx + bw - 14, y: topo + 34, "text-anchor": "end", "font-family": FONTE, "font-size": 21, fill: CINZA });
    }
    var sat = txt(svg, "saturada", { x: bx + 20, y: topo + 34, "font-family": TITULO, "font-weight": 800, "font-size": 26, fill: ROXO_T, opacity: 0 });
    box._S = { graos: graos, dis: dis, fund: fund, colher: colher, rot: rot, porc: porc, cs: cs, n: n, porGrao: porGrao, topo: topo, fundo: fundo, W: W, sat: sat, num: num };
  }
  function quadroS(S, t) {
    var T = 2.2; // cada porção: 2,2 s
    var adic = 0;
    S.graos.forEach(function (cair, k) {
      var tk = t - (0.6 + k * T);
      cair.forEach(function (o, m) {
        var p = tk - m * .06;
        if (p < 0) { o.g.setAttribute("opacity", 0); return; }
        var y = o.oy + p * p * 520, idx = k * cair.length + m, dissolve = idx < S.dis.length;
        var alvo = dissolve ? S.topo + 25 : S.fundo - 20;
        if (y < alvo) { pos(o.g, o.ox, y); o.g.setAttribute("opacity", 1); }
        else o.g.setAttribute("opacity", 0);
      });
      if (tk > .2) adic = (k + 1) * S.porc;
    });
    var tc = t - 0.3;
    var ativa = tc > 0 && tc < S.n * T + .2;
    S.colher.setAttribute("opacity", ativa ? 1 : 0);
    pos(S.colher, S.W / 2 + 40, 62, ativa ? -18 + Math.sin(tc / T * Math.PI * 2) * 8 : 0);
    var cheg = function (idx) { var k = Math.floor(idx / (S.porc / S.porGrao)), m = idx % (S.porc / S.porGrao); return 0.6 + k * T + m * .06 + .55; };
    S.dis.forEach(function (o, k) {
      var tk = t - cheg(k);
      if (tk < 0) { o.g.setAttribute("opacity", 0); return; }
      o.g.setAttribute("opacity", Math.min(.85, tk * 1.5));
      o.g.setAttribute("cx", (o.x + Math.sin(t * o.f + k) * 10).toFixed(1));
      o.g.setAttribute("cy", (o.y + Math.cos(t * o.f * 1.2 + k) * 8).toFixed(1));
    });
    var tsat = cheg(S.dis.length - 1);
    S.fund.forEach(function (o, k) {
      var tk = t - cheg(S.dis.length + k);
      o.g.setAttribute("opacity", tk < 0 ? 0 : 1);
      // equilíbrio: depois de tudo, um grão do fundo "pisca" de lugar trocando com o líquido (sem sumir)
      var j = tk > 0 && t > tsat + 6 ? Math.sin(t * 1.3 + k * 1.7) * 1.2 : 0;
      pos(o.g, o.x + j, o.y);
    });
    var cheio = t > tsat;
    S.sat.setAttribute("opacity", cheio ? 1 : 0);
    if (S.num) {
      var nd = S.dis.filter(function (o, k) { return t > cheg(k); }).length * S.porGrao;
      var nf = S.fund.filter(function (o, k) { return t > cheg(S.dis.length + k); }).length * S.porGrao;
      S.rot.ad.textContent = "sal adicionado: " + adic + " g";
      S.rot.di.textContent = "dissolvido: " + nd + " g";
      S.rot.fu.textContent = nf ? "no fundo: " + nf + " g" : "";
    }
  }
  registra("sb-satura", montaS, quadroS, 30);

  /* ---------------- sb-cristal ---------------- */
  function montaC(box) {
    var S = svgDe(box), svg = S.svg, W = S.W, H = S.H;
    var nomes = ["Insaturada", "Saturada", "Supersaturada"], bw = 300, gap = (W - 3 * bw) / 3, cops = [];
    nomes.forEach(function (nm, k) {
      var bx = gap / 2 + k * (bw + gap), by = 90, bh = H - 110, nivel = bh - 34;
      bequer(svg, bx, by, bw, bh, nivel);
      txt(svg, nm, { x: bx + bw / 2, y: 40, "text-anchor": "middle", "font-family": TITULO, "font-weight": 800, "font-size": 32, fill: ROXO_T });
      var dots = [];
      var nd = [10, 16, 26][k];
      for (var d = 0; d < nd; d++) dots.push({ g: el("circle", { r: 4.5, fill: ROXO, opacity: .8 }, svg), x: bx + 24 + sorteio(k * 40 + d) * (bw - 48), y: by + bh - nivel + 22 + sorteio(k * 40 + d + 17) * (nivel - 80), f: .4 + sorteio(d + k) * .4 });
      var fundo = by + bh - 16;
      var cr = el("rect", { width: 18, height: 18, rx: 3, fill: "#fff", stroke: ROXO_T, "stroke-width": 2.5 }, svg);
      var extras = [];
      if (k === 2) for (var e = 0; e < 16; e++) {
        var a = -Math.PI * (e / 15), rr = 18 + (e % 3) * 14;
        extras.push({ g: el("rect", { width: 13, height: 13, rx: 2, fill: "#fff", stroke: ROXO, "stroke-width": 2, opacity: 0 }, svg), x: bx + bw / 2 + Math.cos(a) * rr * 1.6 - 6, y: fundo - 10 + Math.sin(a) * rr - 6, t: e * .12 });
      }
      cops.push({ k: k, bx: bx, bw: bw, by: by, topo: by + bh - nivel, fundo: fundo, dots: dots, cr: cr, extras: extras, sumir: Math.round(nd * .55) });
    });
    box._S = { cops: cops };
  }
  function quadroC(S, t) {
    S.cops.forEach(function (c) {
      var td = t - 1, cx = c.bx + c.bw / 2 - 9, y;
      if (td < 0) y = c.by - 30; else y = Math.min(c.fundo - 18, c.by - 30 + td * td * 600);
      var chegou = td > 0 && y >= c.fundo - 18, tc = chegou ? td - Math.sqrt((c.fundo + 12 - c.by) / 600) : 0;
      var esc = 1;
      if (c.k === 0 && chegou) esc = Math.max(0, 1 - tc / 3);
      pos(c.cr, cx + 9 - 9 * esc, y + 9 - 9 * esc);
      c.cr.setAttribute("width", 18 * esc); c.cr.setAttribute("height", 18 * esc);
      c.cr.setAttribute("opacity", td < 0 ? 0 : (esc > 0.02 ? 1 : 0));
      c.dots.forEach(function (o, k) {
        var op = .8;
        if (c.k === 0 && chegou && k === c.dots.length - 1) op = Math.min(.8, tc / 3);
        if (c.k === 2 && chegou && k < c.sumir) op = Math.max(0, .8 - (tc - k * .12) * 1.2);
        o.g.setAttribute("opacity", op.toFixed(2));
        o.g.setAttribute("cx", (o.x + Math.sin(t * o.f + k) * 8).toFixed(1));
        o.g.setAttribute("cy", (o.y + Math.cos(t * o.f + k * 1.3) * 7).toFixed(1));
      });
      c.extras.forEach(function (e) {
        var p = chegou ? Math.min(1, Math.max(0, (tc - e.t) / .6)) : 0;
        e.g.setAttribute("opacity", p);
        pos(e.g, e.x, e.y + (1 - p) * -40);
      });
    });
  }
  registra("sb-cristal", montaC, quadroC, 12);

  /* ---------------- sb-curva ---------------- */
  var KNO3 = [[0, 13.3], [20, 31.6], [40, 63.9], [60, 110], [80, 169], [100, 246]];
  var NACL = [[0, 35.7], [20, 36], [40, 36.6], [60, 37.3], [80, 38.4], [100, 39.8]];
  var NA2SO4 = [[0, 4.9], [10, 9.1], [20, 19.5], [30, 40.8], [32.4, 49.7], [40, 48.8], [60, 45.3], [80, 43.7], [100, 42.5]];
  function catmull(P, passos) { // amostra a curva passando pelos pontos
    var out = [];
    for (var i = 0; i < P.length - 1; i++) {
      var p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)];
      for (var s = 0; s < passos; s++) {
        var u = s / passos, u2 = u * u, u3 = u2 * u;
        out.push([0, 1].map(function (d) { return .5 * ((2 * p1[d]) + (-p0[d] + p2[d]) * u + (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * u2 + (-p0[d] + 3 * p1[d] - 3 * p2[d] + p3[d]) * u3); }));
      }
    }
    out.push(P[P.length - 1]);
    return out;
  }
  function montaK(box) {
    var S = svgDe(box), svg = S.svg, W = S.W, H = S.H, modo = box.dataset.modo || "regioes";
    var ml = 96, mr = 140, mt = 30, mb = 74, gw = W - ml - mr, gh = H - mt - mb, ymax = modo === "tres" ? 60 : 250;
    var X = function (T) { return ml + T / 100 * gw; }, Y = function (c) { return mt + gh - c / ymax * gh; };
    var passoY = modo === "tres" ? 10 : 50;
    for (var c = 0; c <= ymax; c += passoY) {
      el("line", { x1: ml, y1: Y(c), x2: ml + gw, y2: Y(c), stroke: "#DCD5F5", "stroke-width": 1.5 }, svg);
      txt(svg, String(c), { x: ml - 12, y: Y(c) + 8, "text-anchor": "end", "font-family": FONTE, "font-size": 22, fill: CINZA });
    }
    for (var T = 0; T <= 100; T += 20) {
      el("line", { x1: X(T), y1: mt, x2: X(T), y2: mt + gh, stroke: "#DCD5F5", "stroke-width": 1.5 }, svg);
      txt(svg, String(T), { x: X(T), y: mt + gh + 30, "text-anchor": "middle", "font-family": FONTE, "font-size": 22, fill: CINZA });
    }
    el("path", { d: "M" + ml + " " + mt + " V" + (mt + gh) + " H" + (ml + gw), fill: "none", stroke: CARVAO, "stroke-width": 2.5 }, svg);
    txt(svg, "temperatura (°C)", { x: ml + gw / 2, y: H - 8, "text-anchor": "middle", "font-family": FONTE, "font-weight": 700, "font-size": 22, fill: CARVAO });
    txt(svg, "CS (g em 100 g de água)", { x: 22, y: mt + gh / 2, "text-anchor": "middle", "font-family": FONTE, "font-weight": 700, "font-size": 22, fill: CARVAO, transform: "rotate(-90 22 " + (mt + gh / 2) + ")" });
    var series = modo === "tres" ? [[KNO3, ROXO, "KNO₃"], [NACL, CL, "NaCl"], [NA2SO4, "#B5632A", "Na₂SO₄"]] : [[KNO3, ROXO, "KNO₃"]];
    var regioes = null;
    if (modo === "regioes") {
      var pts = catmull(KNO3, 12).filter(function (p) { return p[1] <= ymax; });
      var d = pts.map(function (p, i) { return (i ? "L" : "M") + X(p[0]).toFixed(1) + " " + Y(p[1]).toFixed(1); }).join(" ");
      var fim = pts[pts.length - 1];
      regioes = el("g", { opacity: 0 }, svg);
      el("path", { d: d + " L" + X(fim[0]) + " " + Y(0) + " L" + X(0) + " " + Y(0) + " Z", fill: "#E7F6EE" }, regioes);
      el("path", { d: d + " L" + X(fim[0]) + " " + Y(ymax) + " L" + X(0) + " " + Y(ymax) + " Z", fill: "#FDEBE7" }, regioes);
      txt(regioes, "insaturada", { x: X(68), y: Y(40), "text-anchor": "middle", "font-family": TITULO, "font-weight": 800, "font-size": 28, fill: "#14864E" }, regioes);
      txt(regioes, "supersaturada", { x: X(30), y: Y(190), "text-anchor": "middle", "font-family": TITULO, "font-weight": 800, "font-size": 28, fill: "#C63C28" }, regioes);
      svg.insertBefore(regioes, svg.firstChild);
    }
    var curvas = series.map(function (s) {
      var pts = catmull(s[0], 12).filter(function (p) { return p[1] <= ymax + 0.01; });
      var d = pts.map(function (p, i) { return (i ? "L" : "M") + X(p[0]).toFixed(1) + " " + Y(p[1]).toFixed(1); }).join(" ");
      var p = el("path", { d: d, fill: "none", stroke: s[1], "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, svg);
      var ult = pts[pts.length - 1];
      var lab = txt(svg, s[2], { x: X(ult[0]) + 12, y: Y(ult[1]) + 9, "font-family": TITULO, "font-weight": 800, "font-size": 28, fill: s[1], opacity: 0 });
      if (modo === "tres" && s[2] === "Na₂SO₄") { lab.setAttribute("y", Y(ult[1]) + 32); }
      return { p: p, lab: lab, L: 0 };
    });
    var extra = {};
    if (modo === "regioes") {
      extra.pts = [["X", 8], ["Y", 31.6], ["Z", 62]].map(function (q, i) {
        var g = el("g", { opacity: 0 }, svg);
        el("circle", { cx: X(20), cy: Y(q[1]), r: 10, fill: CARVAO, stroke: "#fff", "stroke-width": 3 }, g);
        txt(g, q[0], { x: i === 1 ? X(20) + 18 : X(20) - 18, y: Y(q[1]) + (i === 1 ? 26 : 9), "text-anchor": i === 1 ? "start" : "end", "font-family": TITULO, "font-weight": 800, "font-size": 28, fill: CARVAO });
        return g;
      });
    }
    if (modo === "tres") {
      extra.bico = el("g", { opacity: 0 }, svg);
      el("circle", { cx: X(32.4), cy: Y(49.7), r: 9, fill: "none", stroke: "#B5632A", "stroke-width": 3.5 }, extra.bico);
      txt(extra.bico, "32,4 °C", { x: X(32.4), y: Y(49.7) - 18, "text-anchor": "middle", "font-family": FONTE, "font-weight": 700, "font-size": 22, fill: "#B5632A" });
    }
    if (modo === "resfria") {
      extra.pto = el("circle", { r: 12, fill: CARVAO, stroke: "#fff", "stroke-width": 3, opacity: 0 }, svg);
      extra.guia = el("g", { opacity: 0 }, svg);
      el("line", { x1: X(20), y1: Y(110), x2: X(60), y2: Y(110), stroke: CINZA, "stroke-width": 2, "stroke-dasharray": "7 7" }, extra.guia);
      txt(extra.guia, "110 g a 60 °C", { x: X(60) + 16, y: Y(110) + 8, "font-family": FONTE, "font-weight": 700, "font-size": 22, fill: CARVAO });
      extra.barra = el("rect", { x: X(20) - 16, width: 32, rx: 6, fill: "#FFD10C", stroke: "#B88A00", "stroke-width": 2, opacity: 0 }, svg);
      extra.rot = txt(svg, "78,4 g cristalizam", { x: X(20) + 24, y: Y(128), "font-family": TITULO, "font-weight": 800, "font-size": 26, fill: "#8A6400", opacity: 0 });
      extra.r20 = txt(svg, "31,6 g a 20 °C", { x: X(20) + 30, y: Y(31.6) + 34, "font-family": FONTE, "font-weight": 700, "font-size": 22, fill: CARVAO, opacity: 0 });
      extra.X = X; extra.Y = Y;
      extra.amostra = catmull(KNO3, 40).filter(function (p) { return p[0] >= 20 && p[0] <= 60; });
    }
    box._S = { curvas: curvas, regioes: regioes, extra: extra, modo: modo, iniciado: false };
  }
  function quadroK(S, t) {
    if (!S.iniciado) { S.curvas.forEach(function (c) { c.L = c.p.getTotalLength ? c.p.getTotalLength() : 2000; c.p.setAttribute("stroke-dasharray", c.L + " " + c.L); }); S.iniciado = true; }
    S.curvas.forEach(function (c, k) {
      var p = suave((t - k * 1.2) / 3);
      c.p.setAttribute("stroke-dashoffset", (c.L * (1 - p)).toFixed(1));
      c.lab.setAttribute("opacity", p >= 1 ? 1 : 0);
    });
    var tf = t - 3 - (S.curvas.length - 1) * 1.2;
    if (S.regioes) S.regioes.setAttribute("opacity", Math.max(0, Math.min(1, tf / 1.5)));
    var e = S.extra;
    if (e.pts) e.pts.forEach(function (g, i) { g.setAttribute("opacity", tf > 1.5 + i * 1.2 ? 1 : 0); });
    if (e.bico) e.bico.setAttribute("opacity", tf > .5 ? 1 : 0);
    if (S.modo === "resfria") {
      var p = suave((tf - 1.5) / 4), a = e.amostra, idx = Math.round((1 - p) * (a.length - 1)), q = a[idx];
      e.pto.setAttribute("opacity", tf > .5 ? 1 : 0);
      e.pto.setAttribute("cx", e.X(q[0]).toFixed(1)); e.pto.setAttribute("cy", e.Y(q[1]).toFixed(1));
      e.guia.setAttribute("opacity", tf > .5 ? 1 : 0);
      var topo = 110, base = q[1];
      e.barra.setAttribute("opacity", p > 0.02 ? 1 : 0);
      e.barra.setAttribute("y", e.Y(topo).toFixed(1));
      e.barra.setAttribute("height", Math.max(0, e.Y(base) - e.Y(topo)).toFixed(1));
      e.barra.setAttribute("x", (e.X(q[0]) - 16).toFixed(1));
      e.rot.setAttribute("opacity", p >= 1 ? 1 : 0);
      e.r20.setAttribute("opacity", p >= 1 ? 1 : 0);
    }
  }
  registra("sb-curva", montaK, quadroK, 30);

  /* ---------------- sb-gas ---------------- */
  function montaG(box) {
    var S = svgDe(box), svg = S.svg, W = S.W, H = S.H, modo = box.dataset.modo || "temp";
    var st = { modo: modo, W: W, H: H };
    if (modo === "temp") {
      var bx = 60, bw = W - 260, by = 70, bh = H - 100, nivel = bh - 40, topo = by + bh - nivel;
      st.liq = el("rect", { x: bx, y: topo, width: bw, height: nivel, rx: 18, fill: "#DCD5FB", opacity: .8 }, svg);
      bequer(svg, bx, by, bw, bh, 0);
      st.dots = [];
      for (var d = 0; d < 29; d++) st.dots.push({ g: el("circle", { r: 7, fill: "#3F7FE0", stroke: "#fff", "stroke-width": 1.5 }, svg), x: bx + 30 + sorteio(d + 11) * (bw - 60), y: topo + 30 + sorteio(d + 71) * (nivel - 70), f: .3 + sorteio(d + 5) * .4 });
      // termômetro
      var tx = W - 120, ty = 70, th = H - 140;
      el("rect", { x: tx - 14, y: ty, width: 28, height: th, rx: 14, fill: "#fff", stroke: CINZA, "stroke-width": 3 }, svg);
      el("circle", { cx: tx, cy: ty + th + 14, r: 26, fill: "#E5533D", stroke: CINZA, "stroke-width": 3 }, svg);
      st.merc = el("rect", { x: tx - 7, width: 14, rx: 7, fill: "#E5533D" }, svg);
      st.tT = txt(svg, "", { x: tx + 30, y: ty + 30, "font-family": TITULO, "font-weight": 800, "font-size": 30, fill: CARVAO });
      st.tO = txt(svg, "", { x: bx + bw / 2, y: 40, "text-anchor": "middle", "font-family": FONTE, "font-weight": 700, "font-size": 26, fill: "#2A5FB0" });
      st.tx = tx; st.ty = ty; st.th = th; st.topo = topo; st.bx = bx; st.bw = bw;
    } else {
      var cx = 120, cw = W - 360, cy0 = 40, ch = H - 70, nv = 170, base = cy0 + ch, top = base - nv;
      el("rect", { x: cx, y: top, width: cw, height: nv, fill: "#DCD5FB", opacity: .8 }, svg);
      el("path", { d: "M" + cx + " " + cy0 + " V" + base + " H" + (cx + cw) + " V" + cy0, fill: "none", stroke: ROXO, "stroke-width": 5 }, svg);
      st.emb = el("g", {}, svg);
      el("rect", { x: cx + 4, y: -16, width: cw - 8, height: 16, rx: 4, fill: "#8A93A6" }, st.emb);
      el("rect", { x: cx + cw / 2 - 8, y: -120, width: 16, height: 104, fill: "#8A93A6" }, st.emb);
      st.gas = []; st.dis = [];
      for (var gq = 0; gq < 22; gq++) st.gas.push({ g: el("circle", { r: 7, fill: "#3F7FE0", stroke: "#fff", "stroke-width": 1.5 }, svg), u: sorteio(gq + 3), v: sorteio(gq + 33), f: .5 + sorteio(gq) * .5 });
      for (var dq = 0; dq < 15; dq++) st.dis.push({ g: el("circle", { r: 7, fill: "#3F7FE0", stroke: "#fff", "stroke-width": 1.5 }, svg), x: cx + 26 + sorteio(dq + 90) * (cw - 52), y: top + 24 + sorteio(dq + 120) * (nv - 48), f: .3 + sorteio(dq + 2) * .3 });
      st.tP = txt(svg, "", { x: cx + cw + 30, y: cy0 + 80, "font-family": TITULO, "font-weight": 800, "font-size": 34, fill: CARVAO });
      st.tS = txt(svg, "", { x: cx + cw + 30, y: top + nv / 2 + 10, "font-family": FONTE, "font-weight": 700, "font-size": 26, fill: "#2A5FB0" });
      st.cx = cx; st.cw = cw; st.cy0 = cy0; st.top = top; st.nv = nv;
    }
    box._S = st;
  }
  function quadroG(S, t) {
    if (S.modo === "temp") {
      var p = suave((t - 1) / 9), T = 40 * p;
      var O = T <= 20 ? 14.6 + (9.1 - 14.6) * T / 20 : 9.1 + (6.4 - 9.1) * (T - 20) / 20;
      var n = Math.round(O * 2);
      S.merc.setAttribute("y", (S.ty + S.th - 30 - (S.th - 50) * (T / 50)).toFixed(1));
      S.merc.setAttribute("height", (30 + (S.th - 50) * (T / 50) + 14).toFixed(1));
      S.tT.textContent = Math.round(T) + " °C";
      S.tO.textContent = "O₂ dissolvido: " + O.toFixed(1).replace(".", ",") + " mg/L";
      var r = Math.round(220 - 0 * p), g = Math.round(213 - 40 * p), b = Math.round(251 - 70 * p);
      S.liq.setAttribute("fill", "rgb(" + r + "," + g + "," + b + ")");
      S.dots.forEach(function (o, k) {
        if (k < n) {
          o.g.setAttribute("opacity", 1);
          o.g.setAttribute("cx", (o.x + Math.sin(t * o.f + k) * 9).toFixed(1));
          o.g.setAttribute("cy", (o.y + Math.cos(t * o.f + k) * 7).toFixed(1));
        } else { // sobe como bolha e sai
          var saiu = (O * 2 - k) < 0 ? Math.min(1.6, (k - O * 2) * .25) : 0;
          var y = o.y - saiu * (o.y - S.topo + 60);
          o.g.setAttribute("cx", o.x.toFixed(1)); o.g.setAttribute("cy", y.toFixed(1));
          o.g.setAttribute("opacity", Math.max(0, 1 - saiu * .8).toFixed(2));
        }
      });
    } else {
      var q = suave((t - 1) / 5), P = 1 + 2 * q;
      var embY = S.cy0 + 10 + (S.top - S.cy0 - 10) * (1 - 1 / P) * .98;
      pos(S.emb, 0, embY);
      S.tP.textContent = "P = " + P.toFixed(1).replace(".", ",") + " atm";
      var nd = Math.round(5 * P);
      S.tS.textContent = "S = " + Math.round(44 * P) + " mg/L";
      var espaco = S.top - embY;
      S.gas.forEach(function (o, k) {
        var dentro = k >= 22 - (nd - 5) && t > 1;
        if (dentro) { o.g.setAttribute("opacity", 0); return; }
        o.g.setAttribute("opacity", 1);
        o.g.setAttribute("cx", (S.cx + 20 + o.u * (S.cw - 40) + Math.sin(t * o.f * 2 + k) * 10).toFixed(1));
        o.g.setAttribute("cy", (embY + 14 + o.v * (espaco - 28) + Math.cos(t * o.f * 2 + k) * 6).toFixed(1));
      });
      S.dis.forEach(function (o, k) {
        o.g.setAttribute("opacity", k < nd ? 1 : 0);
        o.g.setAttribute("cx", (o.x + Math.sin(t * o.f + k) * 8).toFixed(1));
        o.g.setAttribute("cy", (o.y + Math.cos(t * o.f + k) * 6).toFixed(1));
      });
    }
  }
  registra("sb-gas", montaG, quadroG, 20);
})();
