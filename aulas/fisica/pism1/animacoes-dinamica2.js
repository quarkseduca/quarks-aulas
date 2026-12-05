/* Animações da Dinâmica, parte 2 (Física, PISM I): plano inclinado, força centrípeta e gravitação.
   Regra: só se movem na tela aberta e depois que a figura aparece (data-anima-passo); lentas;
   com prefers-reduced-motion, mostram a figura parada num instante que explica o conteúdo.
   - din2-plano: bloco descendo a rampa. data-ang (graus), data-comp="1" (Px e Py com o paralelogramo),
       data-n="1" (normal), data-atrito="1" (atrito rampa acima), data-parado="1" (bloco parado: as forças
       aparecem uma a uma), data-polia="1" (bloco A na rampa ligado por fio a B pendurado: B desce, A sobe).
   - din2-curva: carro numa rotatória vista de cima; velocidade tangente e atrito apontando para o centro.
   - din2-pedra: pedra girando presa a um barbante; o barbante arrebenta e ela sai pela tangente.
   - din2-looping: carrinho no looping; peso sempre para baixo e normal sempre para o centro (tamanho real
       calculado pela energia e pela resultante centrípeta).
   - din2-lombada: carro passando por uma lombada e por uma depressão; a normal encolhe e cresce.
   - din2-pendulo: pêndulo; tração ao longo do fio (maior embaixo) e peso; data-comp="1" decompõe o peso.
   - din2-kepler: planeta na elipse com o Sol num foco, mais rápido no periélio; data-areas="1" mostra as
       áreas varridas em tempos iguais; data-focos="1" mostra os dois focos e as distâncias até eles.
   - din2-satelite: satélite em órbita circular com a atração da Terra para o centro; data-modo="canhao"
       (o canhão de Newton: tiros cada vez mais rápidos) ou data-modo="dois" (órbita alta é mais lenta).
   - din2-forca: duas esferas que se afastam e se aproximam; as forças, iguais e opostas, caem com 1/d².
   - din2-gdist: sonda se afastando da Terra; a seta de g encolhe e o ponto percorre o gráfico g × d. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var TEAL = "#0F8B8D", TEAL_F = "#0B6B6D", OURO = "#E0A800", OURO_T = "#8A6A00", ROXO = "#6551D1", ROXO_T = "#3F2FA0",
    LILAS = "#8C7BEA", CINZA = "#5E5A70", CARVAO = "#292B2C", VERM = "#D0465A";
  function parado() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function el(nome, at, pai) {
    var e = document.createElementNS(NS, nome);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) { var t = el("text", Object.assign({ x: x, y: y }, at || {}), pai); t.textContent = s; return t; }
  /* rótulo de vetor com índice: base em itálico e índice pequeno */
  function rotulo(pai, base, ind, cor, tam) {
    tam = tam || 30;
    var t = el("text", { "font-size": tam, "font-weight": 800, fill: cor, "text-anchor": "middle" }, pai);
    el("tspan", { "font-style": "italic" }, t).textContent = base;
    if (ind) el("tspan", { "font-size": Math.round(tam * .62), dy: Math.round(tam * .25) }, t).textContent = ind;
    return t;
  }
  function poe(t, x, y) { t.setAttribute("x", x); t.setAttribute("y", y); }
  function novaSeta(pai, cor, larg) {
    var g = el("g", {}, pai);
    return { g: g, linha: el("path", { stroke: cor, "stroke-width": larg || 6, "stroke-linecap": "round", fill: "none" }, g), ponta: el("polygon", { fill: cor }, g) };
  }
  function poeSeta(s, x1, y1, x2, y2) {
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy);
    s.g.setAttribute("opacity", L < 6 ? 0 : 1);
    if (L < 6) return;
    var ux = dx / L, uy = dy / L, a = Math.min(22, L * .6), b = a * .48;
    s.linha.setAttribute("d", "M" + x1 + " " + y1 + " L" + (x2 - ux * a * .8) + " " + (y2 - uy * a * .8));
    s.ponta.setAttribute("points", x2 + "," + y2 + " " + (x2 - ux * a - uy * b) + "," + (y2 - uy * a + ux * b) + " " + (x2 - ux * a + uy * b) + "," + (y2 - uy * a - ux * b));
  }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: w, height: h, style: "display:block;overflow:visible;font-family:Figtree,'Segoe UI',sans-serif", "aria-hidden": "true" }, box);
  }
  function laco(box, quadro) {
    var id = box._id = (box._id || 0) + 1, t0 = null;
    function f(agora) {
      if (box._id !== id) return;
      if (t0 === null) t0 = agora;
      quadro((agora - t0) / 1000);
      requestAnimationFrame(f);
    }
    requestAnimationFrame(f);
  }
  function para(box) { box._id = (box._id || 0) + 1; }
  function registra(nome, monta, tParado) {
    window.QuarksAnimacoes[nome] = {
      inicia: function (box) { para(box); monta(box)(tParado(box)); },
      zera: function (box) { para(box); monta(box)(tParado(box)); },
      roda: function (box) {
        para(box);
        var desenha = monta(box);
        if (parado()) { desenha(tParado(box)); return; }
        laco(box, desenha);
      }
    };
  }
  function num(box, nome, padrao) { var v = box.getAttribute("data-" + nome); return v === null || v === "" ? padrao : +v; }
  function liga(box, nome) { return box.getAttribute("data-" + nome) === "1"; }
  function cresce(t, ini, dur) { return Math.max(0, Math.min(1, (t - ini) / dur)); }

  /* ---------- Plano inclinado ---------- */
  registra("din2-plano", function (box) {
    var w = num(box, "w", 900), h = num(box, "h", 480), ang = num(box, "ang", 30), th = ang * Math.PI / 180;
    var s = Math.sin(th), c = Math.cos(th), polia = liga(box, "polia"), comp = liga(box, "comp"), temN = liga(box, "n") || comp,
      atr = liga(box, "atrito"), fixo = liga(box, "parado"), mu = num(box, "mu", 0.5), ciclo = num(box, "ciclo", 6);
    var LP = num(box, "lp", 150), bw = 120, bh = 76;
    var svg = svgBase(box, w, h);
    var yb = h - 30, x0 = 20, Lb = num(box, "base", polia ? w - 260 : w - 60);
    var topo = [x0 + Lb, yb - Lb * Math.tan(th)];
    if (topo[1] < 30) { Lb = (yb - 30) / Math.tan(th); topo = [x0 + Lb, 30]; }
    var Ls = Lb / c, e = [c, -s], n = [-s, -c];
    el("path", { d: "M" + x0 + " " + yb + " L" + topo[0] + " " + topo[1] + " L" + topo[0] + " " + yb + " Z", fill: "#EFEBFF", stroke: "#B9AEEA", "stroke-width": 4, "stroke-linejoin": "round" }, svg);
    el("line", { x1: 0, y1: yb, x2: w, y2: yb, stroke: "#C9C0F0", "stroke-width": 5, "stroke-linecap": "round" }, svg);
    var ra = 90;
    el("path", { d: "M" + (x0 + ra) + " " + yb + " A" + ra + " " + ra + " 0 0 0 " + (x0 + ra * c) + " " + (yb - ra * s), fill: "none", stroke: CINZA, "stroke-width": 3 }, svg);
    txt(svg, x0 + ra + 14, yb - 14, ang + "°", { "font-size": 28, "font-weight": 800, fill: CINZA });
    var fio = null, rp = 26, pc = null, gB = null, hB = 90;
    if (polia) {
      pc = [topo[0] + n[0] * (bh / 2 - rp) + e[0] * 50, topo[1] + n[1] * (bh / 2 - rp) + e[1] * 50];
      el("line", { x1: pc[0], y1: pc[1], x2: topo[0], y2: topo[1] + 40, stroke: CINZA, "stroke-width": 6, "stroke-linecap": "round" }, svg);
      fio = el("path", { fill: "none", stroke: CARVAO, "stroke-width": 4 }, svg);
      el("circle", { cx: pc[0], cy: pc[1], r: rp, fill: "#fff", stroke: CARVAO, "stroke-width": 5 }, svg);
      el("circle", { cx: pc[0], cy: pc[1], r: 5, fill: CARVAO }, svg);
      gB = el("g", {}, svg);
      el("rect", { x: -32, y: 0, width: 64, height: hB, rx: 14, fill: LILAS }, gB);
      txt(gB, 0, hB / 2 + 11, "B", { "font-size": 32, "font-weight": 800, fill: "#fff", "text-anchor": "middle" });
    }
    var linhas = comp ? [el("line", { stroke: CINZA, "stroke-width": 2.5, "stroke-dasharray": "7 6" }, svg), el("line", { stroke: CINZA, "stroke-width": 2.5, "stroke-dasharray": "7 6" }, svg)] : [];
    var gBloco = el("g", {}, svg);
    el("rect", { x: -bw / 2, y: -bh / 2, width: bw, height: bh, rx: 14, fill: TEAL }, gBloco);
    if (polia) txt(gBloco, 0, 11, "A", { "font-size": 32, "font-weight": 800, fill: "#fff", "text-anchor": "middle" });
    var sP = novaSeta(svg, CARVAO, 6), sPx = comp || polia ? novaSeta(svg, ROXO, 6) : null, sPy = comp ? novaSeta(svg, ROXO, 6) : null,
      sN = temN ? novaSeta(svg, TEAL_F, 6) : null, sF = atr ? novaSeta(svg, VERM, 6) : null, sT = polia ? novaSeta(svg, OURO, 6) : null,
      sPB = polia ? novaSeta(svg, CARVAO, 6) : null, sTB = polia ? novaSeta(svg, OURO, 6) : null;
    var rP = rotulo(svg, "P", polia ? "A" : "", CARVAO), rPx = sPx ? rotulo(svg, "P", "x", ROXO_T) : null, rPy = sPy ? rotulo(svg, "P", "y", ROXO_T) : null,
      rN = sN ? rotulo(svg, "N", "", TEAL_F) : null, rF = sF ? rotulo(svg, "F", "at", VERM) : null, rT = sT ? rotulo(svg, "T", "", OURO_T) : null,
      rPB = sPB ? rotulo(svg, "P", "B", CARVAO) : null, rTB = sTB ? rotulo(svg, "T", "", OURO_T) : null;
    if (polia) { sP.g.setAttribute("opacity", 0); rP.setAttribute("opacity", 0); }
    var uAlto = polia ? Ls * 0.45 : Ls - bw * 0.75, uBaixo = polia ? Ls * 0.2 : bw * 0.7;
    var Fat = atr ? (fixo ? s : mu * c) : 0; // em unidades de P
    return function (t) {
      var tau = t % ciclo, desc = ciclo * 0.7, f = Math.min(1, tau / desc), u;
      if (fixo) u = (uAlto + uBaixo) / 2;
      else if (polia) u = uBaixo + (uAlto - uBaixo) * f * f;
      else u = uAlto - (uAlto - uBaixo) * f * f;
      var cx = x0 + e[0] * u + n[0] * bh / 2, cy = yb + e[1] * u + n[1] * bh / 2;
      gBloco.setAttribute("transform", "translate(" + cx + " " + cy + ") rotate(" + (-ang) + ")");
      var k = fixo ? cresce(t, 0, 1) : 1, k2 = fixo ? cresce(t, 1.2, 1) : 1, k3 = fixo ? cresce(t, 2.4, 1) : 1;
      if (!polia) { poeSeta(sP, cx, cy, cx, cy + LP * k); poe(rP, cx + 26, cy + LP * k + 6); }
      if (sPx) {
        var Lx = polia ? LP * 0.5 * s * 2 : LP * s;
        poeSeta(sPx, cx, cy, cx - e[0] * Lx * k2, cy - e[1] * Lx * k2); poe(rPx, cx - e[0] * (Lx * k2 + 34), cy - e[1] * (Lx * k2 + 34) + 30);
      }
      if (sPy) { poeSeta(sPy, cx, cy, cx - n[0] * LP * c * k2, cy - n[1] * LP * c * k2); poe(rPy, cx - n[0] * LP * c * k2 + 40, cy - n[1] * LP * c * k2 + 4); }
      if (linhas.length) {
        var px = [cx - e[0] * LP * s * k2, cy - e[1] * LP * s * k2], py = [cx - n[0] * LP * c * k2, cy - n[1] * LP * c * k2], pp = [cx, cy + LP * k];
        [[linhas[0], px], [linhas[1], py]].forEach(function (q) { q[0].setAttribute("x1", q[1][0]); q[0].setAttribute("y1", q[1][1]); q[0].setAttribute("x2", pp[0]); q[0].setAttribute("y2", pp[1]); q[0].setAttribute("opacity", k2); });
      }
      if (sN) { var LN = LP * c * k3; poeSeta(sN, cx, cy, cx + n[0] * LN, cy + n[1] * LN); poe(rN, cx + n[0] * (LN + 30), cy + n[1] * (LN + 30) + 10); rN.setAttribute("opacity", k3 > .2 ? 1 : 0); }
      if (sF) { var LF = LP * Fat * k3; poeSeta(sF, cx + e[0] * bw / 2, cy + e[1] * bw / 2, cx + e[0] * (bw / 2 + LF), cy + e[1] * (bw / 2 + LF)); poe(rF, cx + e[0] * (bw / 2 + LF + 16) + 10, cy + e[1] * (bw / 2 + LF + 16) - 22); rF.setAttribute("opacity", k3 > .2 ? 1 : 0); }
      if (polia) {
        var fx = cx + e[0] * bw / 2, fy = cy + e[1] * bw / 2;
        var a1 = [pc[0] + rp * n[0], pc[1] + rp * n[1]]; // o fio, paralelo à rampa, toca a polia por cima
        var yB = topo[1] + 120 + (u - uBaixo);
        var bx = pc[0] + rp;
        fio.setAttribute("d", "M" + fx + " " + fy + " L" + a1[0] + " " + a1[1] + " A" + rp + " " + rp + " 0 0 1 " + bx + " " + pc[1] + " L" + bx + " " + yB);
        gB.setAttribute("transform", "translate(" + bx + " " + yB + ")");
        var LT = LP * 0.6;
        poeSeta(sT, cx, cy, cx + e[0] * LT, cy + e[1] * LT); poe(rT, cx + e[0] * (LT + 26), cy + e[1] * (LT + 26) - 18);
        var by = yB + hB / 2;
        poeSeta(sPB, bx + 66, by, bx + 66, by + LP * 0.667); poe(rPB, bx + 100, by + LP * 0.667);
        poeSeta(sTB, bx + 66, by, bx + 66, by - LT); poe(rTB, bx + 92, by - LT + 20);
      }
    };
  }, function (box) { return liga(box, "parado") ? 4 : num(box, "ciclo", 6) * 0.45; });

  /* ---------- Carro na rotatória (vista de cima) ---------- */
  registra("din2-curva", function (box) {
    var w = num(box, "w", 600), h = num(box, "h", 560), R = num(box, "r", 200), volta = num(box, "volta", 9);
    var cx = w / 2, cy = h / 2;
    var svg = svgBase(box, w, h);
    el("circle", { cx: cx, cy: cy, r: R + 42, fill: "#E9E6F5" }, svg);
    el("circle", { cx: cx, cy: cy, r: R - 42, fill: "#fff", stroke: "#C9C0F0", "stroke-width": 4 }, svg);
    el("circle", { cx: cx, cy: cy, r: R, fill: "none", stroke: "#fff", "stroke-width": 4, "stroke-dasharray": "18 16" }, svg);
    el("circle", { cx: cx, cy: cy, r: 7, fill: CARVAO }, svg);
    txt(svg, cx, cy + 36, "centro", { "font-size": 24, "font-weight": 700, fill: CINZA, "text-anchor": "middle" });
    var carro = el("g", {}, svg);
    el("rect", { x: -34, y: -20, width: 68, height: 40, rx: 12, fill: ROXO }, carro);
    el("rect", { x: 4, y: -15, width: 18, height: 30, rx: 5, fill: "#fff", opacity: .85 }, carro);
    var sV = novaSeta(svg, TEAL, 7), sF = novaSeta(svg, OURO, 7);
    var rV = rotulo(svg, "v", "", TEAL_F, 34), rF = rotulo(svg, "F", "at", OURO_T, 30);
    return function (t) {
      var a = 2 * Math.PI * t / volta, co = Math.cos(a), si = Math.sin(a);
      var x = cx + R * co, y = cy - R * si, ux = -si, uy = -co;
      carro.setAttribute("transform", "translate(" + x + " " + y + ") rotate(" + (Math.atan2(uy, ux) * 180 / Math.PI) + ")");
      poeSeta(sV, x + ux * 40, y + uy * 40, x + ux * 150, y + uy * 150); poe(rV, x + ux * 178, y + uy * 178 + 12);
      poeSeta(sF, x - co * 26, y + si * 26, x - co * 120, y + si * 120); poe(rF, x - co * 120 + ux * 34, y + si * 120 + uy * 34 + 10);
    };
  }, function () { return 1.3; });

  /* ---------- Pedra no barbante: arrebenta e sai pela tangente ---------- */
  registra("din2-pedra", function (box) {
    var w = num(box, "w", 700), h = num(box, "h", 520), R = num(box, "r", 170), volta = 3.2, ciclo = 10;
    var cx = w * 0.36, cy = h / 2;
    var svg = svgBase(box, w, h);
    el("circle", { cx: cx, cy: cy, r: R, fill: "none", stroke: "#C9C0F0", "stroke-width": 4, "stroke-dasharray": "10 10" }, svg);
    var tang = el("line", { stroke: OURO, "stroke-width": 4, "stroke-dasharray": "10 8", opacity: 0 }, svg);
    var fio = el("line", { stroke: CARVAO, "stroke-width": 4 }, svg);
    el("circle", { cx: cx, cy: cy, r: 10, fill: CARVAO }, svg);
    var sT = novaSeta(svg, OURO, 6), sV = novaSeta(svg, TEAL, 6);
    var pedra = el("circle", { r: 20, fill: LILAS, stroke: "#fff", "stroke-width": 4 }, svg);
    var rT = rotulo(svg, "T", "", OURO_T, 30), rV = rotulo(svg, "v", "", TEAL_F, 32);
    var aviso = txt(svg, w - 10, 40, "o fio arrebentou", { "font-size": 28, "font-weight": 800, fill: VERM, "text-anchor": "end", opacity: 0 });
    var tq = volta * 2.25; // instante em que o fio arrebenta (o ponto mais à direita, subindo)
    return function (t) {
      var tau = t % ciclo, a, x, y, ux, uy;
      if (tau < tq) {
        a = 2 * Math.PI * tau / volta; x = cx + R * Math.cos(a); y = cy - R * Math.sin(a); ux = -Math.sin(a); uy = -Math.cos(a);
        fio.setAttribute("opacity", 1); fio.setAttribute("x1", cx); fio.setAttribute("y1", cy); fio.setAttribute("x2", x); fio.setAttribute("y2", y);
        poeSeta(sT, x, y, x + (cx - x) * 0.5, y + (cy - y) * 0.5); poe(rT, x + (cx - x) * 0.5 + 26 * ux, y + (cy - y) * 0.5 + 26 * uy + 10); rT.setAttribute("opacity", 1);
        tang.setAttribute("opacity", 0); aviso.setAttribute("opacity", 0);
      } else {
        a = 2 * Math.PI * tq / volta; var x0 = cx + R * Math.cos(a), y0 = cy - R * Math.sin(a); ux = -Math.sin(a); uy = -Math.cos(a);
        var d = Math.min(2 * Math.PI * R / volta * (tau - tq), 2000); x = x0 + ux * d; y = y0 + uy * d;
        fio.setAttribute("opacity", 0); sT.g.setAttribute("opacity", 0); rT.setAttribute("opacity", 0);
        tang.setAttribute("opacity", .8); tang.setAttribute("x1", x0); tang.setAttribute("y1", y0); tang.setAttribute("x2", x0 + ux * 900); tang.setAttribute("y2", y0 + uy * 900);
        aviso.setAttribute("opacity", 1);
        if (y < -40) { x = -100; }
      }
      pedra.setAttribute("cx", x); pedra.setAttribute("cy", y);
      poeSeta(sV, x + ux * 26, y + uy * 26, x + ux * 120, y + uy * 120); poe(rV, x + ux * 146, y + uy * 146 + 12);
    };
  }, function () { return 3.2 * 1.9; });

  /* ---------- Looping ---------- */
  registra("din2-looping", function (box) {
    var w = num(box, "w", 620), h = num(box, "h", 620), R = num(box, "r", 230), kTop = num(box, "vtopo", 2); // v² no topo = kTop·gR
    var cx = w / 2, cy = h / 2 + 10, LP = num(box, "lp", 32);
    var svg = svgBase(box, w, h);
    el("circle", { cx: cx, cy: cy, r: R + 14, fill: "none", stroke: "#C9C0F0", "stroke-width": 22 }, svg);
    el("circle", { cx: cx, cy: cy, r: 7, fill: CARVAO }, svg);
    txt(svg, cx, cy + 34, "centro", { "font-size": 22, "font-weight": 700, fill: CINZA, "text-anchor": "middle" });
    var sN = novaSeta(svg, TEAL_F, 6), sP = novaSeta(svg, CARVAO, 6);
    var cart = el("g", {}, svg);
    el("rect", { x: -26, y: -18, width: 52, height: 30, rx: 10, fill: ROXO }, cart);
    el("circle", { cx: -14, cy: 14, r: 7, fill: CARVAO }, cart); el("circle", { cx: 14, cy: 14, r: 7, fill: CARVAO }, cart);
    var rN = rotulo(svg, "N", "", TEAL_F, 30), rP = rotulo(svg, "P", "", CARVAO, 30);
    var lado = txt(svg, w - 4, 36, "", { "font-size": 26, "font-weight": 800, fill: ROXO_T, "text-anchor": "end" });
    var fi = 0, tAnt = null;
    function v2(f) { return kTop + 2 * (1 + Math.cos(f)); } // f medido a partir do ponto mais baixo; em unidades de gR
    function desenha(f) {
      var x = cx + R * Math.sin(f), y = cy + R * Math.cos(f);
      var rx = (cx - x) / R, ry = (cy - y) / R; // para o centro
      // f a partir do ponto mais baixo: N − P cos f = m v²/R, então N/P = v²/(gR) + cos f
      var N = v2(f) + Math.cos(f);
      var bx = x + rx * 16, by = y + ry * 16; // o carrinho anda por dentro da pista
      cart.setAttribute("transform", "translate(" + bx + " " + by + ") rotate(" + (-f * 180 / Math.PI) + ")");
      var LN = LP * N;
      poeSeta(sN, bx + rx * 20, by + ry * 20, bx + rx * (20 + LN), by + ry * (20 + LN)); poe(rN, bx + rx * (LN + 46) + 22, by + ry * (LN + 46) + 10);
      poeSeta(sP, bx, by, bx, by + LP); poe(rP, bx + 22, by + LP + 8);
      var fm = ((f % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
      lado.textContent = Math.abs(fm - Math.PI) < 0.35 ? "topo: N + P para o centro" : (fm < 0.35 || fm > 2 * Math.PI - 0.35 ? "fundo: N − P para o centro" : "");
    }
    return function (t) {
      if (t === "fixo") { desenha(Math.PI); return; }
      if (tAnt === null || t < tAnt) { tAnt = t; fi = 0; }
      var dt = Math.min(0.05, t - tAnt); tAnt = t;
      fi += Math.sqrt(v2(fi)) * dt * 0.55; // velocidade angular proporcional a v
      desenha(fi);
    };
  }, function () { return "fixo"; });

  /* ---------- Lombada e depressão ---------- */
  registra("din2-lombada", function (box) {
    var w = num(box, "w", 1200), h = num(box, "h", 380), A = num(box, "amp", 70), LP = num(box, "lp", 90), dur = num(box, "dur", 8);
    var yc = h / 2 + 10, lam = w * 0.9, k = 2 * Math.PI / lam, x0 = w * 0.05;
    var svg = svgBase(box, w, h);
    function Y(x) { return yc - A * Math.sin(k * (x - x0)); }
    var d = "";
    for (var x = 0; x <= w; x += 8) d += (x ? " L" : "M") + x + " " + Y(x).toFixed(1);
    el("path", { d: d + " L" + w + " " + h + " L0 " + h + " Z", fill: "#EFEBFF" }, svg);
    el("path", { d: d, fill: "none", stroke: "#B9AEEA", "stroke-width": 6 }, svg);
    txt(svg, x0 + lam / 4, Y(x0 + lam / 4) + 60, "lombada", { "font-size": 26, "font-weight": 800, fill: CINZA, "text-anchor": "middle" });
    txt(svg, x0 + 3 * lam / 4, Y(x0 + 3 * lam / 4) + 50, "depressão", { "font-size": 26, "font-weight": 800, fill: CINZA, "text-anchor": "middle" });
    var sN = novaSeta(svg, TEAL_F, 6), sP = novaSeta(svg, CARVAO, 6);
    var carro = el("g", {}, svg);
    el("rect", { x: -40, y: -42, width: 80, height: 30, rx: 12, fill: ROXO }, carro);
    el("path", { d: "M-26 -42 Q-20 -60 -2 -60 L8 -60 Q22 -60 26 -42 Z", fill: ROXO }, carro);
    el("circle", { cx: -24, cy: -10, r: 10, fill: CARVAO }, carro); el("circle", { cx: 24, cy: -10, r: 10, fill: CARVAO }, carro);
    var rN = rotulo(svg, "N", "", TEAL_F, 30), rP = rotulo(svg, "P", "", CARVAO, 30);
    var vk = 0.4 / (A * k * k); // v²·|κ| = 0,4 g na crista: N = 0,6 P na lombada e 1,4 P na depressão
    return function (t) {
      var xx = x0 + 40 + (lam - 80) * ((t % dur) / dur);
      var y = Y(xx), yp = -A * k * Math.cos(k * (xx - x0)), ypp = A * k * k * Math.sin(k * (xx - x0));
      var al = Math.atan(yp), ca = Math.cos(al), kap = -ypp / Math.pow(1 + yp * yp, 1.5); // κ > 0 com a pista côncava para cima (y da tela para baixo)
      var N = ca + vk * kap;
      var nx = Math.sin(al), ny = -Math.cos(al); // normal para fora da pista (para cima)
      carro.setAttribute("transform", "translate(" + xx + " " + y + ") rotate(" + (al * 180 / Math.PI) + ")");
      var bx = xx + nx * 30, by = y + ny * 30;
      poeSeta(sN, bx, by, bx + nx * LP * N, by + ny * LP * N); poe(rN, bx + nx * (LP * N + 26) + 24, by + ny * (LP * N + 26) + 10);
      poeSeta(sP, bx + 8, by, bx + 8, by + LP); poe(rP, bx + 34, by + LP);
    };
  }, function (box) { return num(box, "dur", 8) * 0.235; });

  /* ---------- Pêndulo ---------- */
  registra("din2-pendulo", function (box) {
    var w = num(box, "w", 620), h = num(box, "h", 560), L = num(box, "l", 360), th0 = num(box, "ang", 60) * Math.PI / 180, per = num(box, "per", 5);
    var comp = liga(box, "comp"), LP = num(box, "lp", 90);
    var px = w / 2, py = 40;
    var svg = svgBase(box, w, h);
    el("line", { x1: px - 90, y1: py, x2: px + 90, y2: py, stroke: CARVAO, "stroke-width": 8, "stroke-linecap": "round" }, svg);
    el("line", { x1: px, y1: py, x2: px, y2: py + L + 40, stroke: "#C9C0F0", "stroke-width": 3, "stroke-dasharray": "8 8" }, svg);
    el("path", { d: "M" + (px - L * Math.sin(th0)) + " " + (py + L * Math.cos(th0)) + " A" + L + " " + L + " 0 0 0 " + (px + L * Math.sin(th0)) + " " + (py + L * Math.cos(th0)), fill: "none", stroke: "#DCD6F3", "stroke-width": 4, "stroke-dasharray": "6 10" }, svg);
    var fio = el("line", { stroke: CARVAO, "stroke-width": 4 }, svg);
    var lin = comp ? [el("line", { stroke: CINZA, "stroke-width": 2.5, "stroke-dasharray": "7 6" }, svg), el("line", { stroke: CINZA, "stroke-width": 2.5, "stroke-dasharray": "7 6" }, svg)] : [];
    var sT = novaSeta(svg, OURO, 6), sP = novaSeta(svg, CARVAO, 6), sPc = comp ? novaSeta(svg, ROXO, 5) : null, sPs = comp ? novaSeta(svg, ROXO, 5) : null;
    var bola = el("circle", { r: 24, fill: TEAL, stroke: "#fff", "stroke-width": 4 }, svg);
    var rT = rotulo(svg, "T", "", OURO_T, 30), rP = rotulo(svg, "P", "", CARVAO, 30);
    var rPc = comp ? txt(svg, 0, 0, "P cos θ", { "font-size": 24, "font-weight": 800, fill: ROXO_T, "text-anchor": "middle" }) : null;
    var rPs = comp ? txt(svg, 0, 0, "P sen θ", { "font-size": 24, "font-weight": 800, fill: ROXO_T, "text-anchor": "middle" }) : null;
    return function (t) {
      var th = th0 * Math.cos(2 * Math.PI * t / per), si = Math.sin(th), co = Math.cos(th);
      var bx = px + L * si, by = py + L * co, ux = (px - bx) / L, uy = (py - by) / L; // para o ponto de suspensão
      fio.setAttribute("x1", px); fio.setAttribute("y1", py); fio.setAttribute("x2", bx); fio.setAttribute("y2", by);
      bola.setAttribute("cx", bx); bola.setAttribute("cy", by);
      var T = 3 * co - 2 * Math.cos(th0); // em unidades de P
      poeSeta(sT, bx + ux * 26, by + uy * 26, bx + ux * (26 + LP * T), by + uy * (26 + LP * T)); poe(rT, bx + ux * (26 + LP * T) - 30, by + uy * (26 + LP * T) + 18);
      poeSeta(sP, bx, by + 26, bx, by + 26 + LP); poe(rP, bx - 26, by + 26 + LP + 6);
      if (comp) {
        var o = [bx, by + 26], pc = [o[0] - ux * LP * co, o[1] - uy * LP * co], tx = -uy, ty = ux; // tangente
        if (tx * si > 0) { tx = -tx; ty = -ty; } // a componente tangente aponta para o ponto mais baixo
        var ps = [o[0] + tx * LP * Math.abs(si), o[1] + ty * LP * Math.abs(si)];
        poeSeta(sPc, o[0], o[1], pc[0], pc[1]); poeSeta(sPs, o[0], o[1], ps[0], ps[1]);
        poe(rPc, pc[0] + 64 * (si >= 0 ? 1 : -1), pc[1] + 10); poe(rPs, ps[0] + 50 * (si >= 0 ? -1 : 1), ps[1] - 10);
        rPs.setAttribute("opacity", Math.abs(si) > 0.2 ? 1 : 0);
        lin[0].setAttribute("x1", pc[0]); lin[0].setAttribute("y1", pc[1]); lin[0].setAttribute("x2", o[0]); lin[0].setAttribute("y2", o[1] + LP);
        lin[1].setAttribute("x1", ps[0]); lin[1].setAttribute("y1", ps[1]); lin[1].setAttribute("x2", o[0]); lin[1].setAttribute("y2", o[1] + LP);
      }
    };
  }, function (box) { return liga(box, "comp") ? 0 : num(box, "per", 5) * 0.25; });

  /* ---------- Kepler ---------- */
  function kepE(M, e) { var E = M; for (var i = 0; i < 12; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); return E; }
  registra("din2-kepler", function (box) {
    var w = num(box, "w", 900), h = num(box, "h", 500), a = num(box, "a", 360), ex = num(box, "e", 0.6), per = num(box, "per", 12);
    var b = a * Math.sqrt(1 - ex * ex), cx = w / 2, cy = h / 2, fx = cx + a * ex; // Sol no foco da direita
    var areas = liga(box, "areas"), focos = liga(box, "focos");
    var svg = svgBase(box, w, h);
    function pos(M) { var E = kepE(M, ex); return [cx + a * Math.cos(E), cy - b * Math.sin(E)]; }
    function setor(M1, M2) {
      var d = "M" + fx + " " + cy;
      for (var i = 0; i <= 24; i++) { var p = pos(M1 + (M2 - M1) * i / 24); d += " L" + p[0].toFixed(1) + " " + p[1].toFixed(1); }
      return d + " Z";
    }
    el("ellipse", { cx: cx, cy: cy, rx: a, ry: b, fill: "none", stroke: "#B9AEEA", "stroke-width": 4 }, svg);
    var dM = 0.55;
    if (areas) {
      el("path", { d: setor(-dM / 2, dM / 2), fill: "rgba(15,139,141,.22)", stroke: TEAL, "stroke-width": 2 }, svg);
      el("path", { d: setor(Math.PI - dM / 2, Math.PI + dM / 2), fill: "rgba(15,139,141,.22)", stroke: TEAL, "stroke-width": 2 }, svg);
      txt(svg, fx + 40, cy - 70, "A₁", { "font-size": 30, "font-weight": 800, fill: TEAL_F });
      txt(svg, cx - a + 70, cy + 10, "A₂", { "font-size": 30, "font-weight": 800, fill: TEAL_F });
    }
    var varre = areas ? el("path", { fill: "rgba(255,209,12,.35)", stroke: OURO, "stroke-width": 2 }, svg) : null;
    var f2 = cx - a * ex;
    var l1 = focos ? el("line", { stroke: ROXO, "stroke-width": 3 }, svg) : null, l2 = focos ? el("line", { stroke: ROXO, "stroke-width": 3 }, svg) : null;
    if (focos) {
      el("circle", { cx: f2, cy: cy, r: 7, fill: CARVAO }, svg);
      txt(svg, f2, cy + 34, "foco", { "font-size": 22, "font-weight": 700, fill: CINZA, "text-anchor": "middle" });
    }
    var raio = el("line", { stroke: CARVAO, "stroke-width": 2.5, "stroke-dasharray": "6 6" }, svg);
    el("circle", { cx: fx, cy: cy, r: 30, fill: "#FFD10C", stroke: "#F5B800", "stroke-width": 4 }, svg);
    txt(svg, fx, cy + 62, "Sol", { "font-size": 24, "font-weight": 800, fill: OURO_T, "text-anchor": "middle" });
    if (liga(box, "rotulos")) {
      txt(svg, cx + a + 12, cy - 22, "periélio", { "font-size": 24, "font-weight": 800, fill: ROXO_T, "text-anchor": "start" });
      txt(svg, cx - a - 12, cy - 22, "afélio", { "font-size": 24, "font-weight": 800, fill: ROXO_T, "text-anchor": "end" });
    }
    var pl = el("circle", { r: 15, fill: TEAL, stroke: "#fff", "stroke-width": 4 }, svg);
    return function (t) {
      var M = 2 * Math.PI * t / per, p = pos(M);
      pl.setAttribute("cx", p[0]); pl.setAttribute("cy", p[1]);
      raio.setAttribute("x1", fx); raio.setAttribute("y1", cy); raio.setAttribute("x2", p[0]); raio.setAttribute("y2", p[1]);
      if (varre) varre.setAttribute("d", setor(M - dM, M));
      if (focos) {
        l1.setAttribute("x1", fx); l1.setAttribute("y1", cy); l1.setAttribute("x2", p[0]); l1.setAttribute("y2", p[1]);
        l2.setAttribute("x1", f2); l2.setAttribute("y1", cy); l2.setAttribute("x2", p[0]); l2.setAttribute("y2", p[1]);
      }
    };
  }, function (box) { return num(box, "per", 12) * 0.2; });

  /* ---------- Satélites ---------- */
  registra("din2-satelite", function (box) {
    var w = num(box, "w", 640), h = num(box, "h", 560), RT = num(box, "rt", 120), modo = box.getAttribute("data-modo") || "um";
    var cx = w / 2, cy = h / 2;
    var svg = svgBase(box, w, h);
    function terra() {
      el("circle", { cx: cx, cy: cy, r: RT, fill: "#DCEFEF", stroke: TEAL, "stroke-width": 5 }, svg);
      el("path", { d: "M" + (cx - RT * .5) + " " + (cy - RT * .3) + " q" + RT * .3 + " " + -RT * .3 + " " + RT * .6 + " " + -RT * .05 + " t" + RT * .3 + " " + RT * .4, fill: "none", stroke: TEAL, "stroke-width": 4, opacity: .5 }, svg);
      txt(svg, cx, cy + 10, "Terra", { "font-size": 26, "font-weight": 800, fill: TEAL_F, "text-anchor": "middle" });
    }
    if (modo === "canhao") {
      terra();
      var top = [cx, cy - RT - 26];
      el("path", { d: "M" + (cx - 50) + " " + (cy - RT + 8) + " L" + cx + " " + top[1] + " L" + (cx + 50) + " " + (cy - RT + 8) + " Z", fill: LILAS }, svg);
      el("rect", { x: cx - 6, y: top[1] - 14, width: 40, height: 14, rx: 7, fill: CARVAO }, svg);
      var r0 = RT + 26, GM = 1, v0 = Math.sqrt(GM / r0), fat = [0.55, 0.75, 0.9, 1.0];
      var trajs = fat.map(function (f) {
        var x = 0, y = r0, vx = v0 * f, vy = 0, pts = [[x, y]], dt = 0.02 * r0 / v0 / 20, n = 0;
        while (n++ < 40000) {
          var r = Math.sqrt(x * x + y * y), ax = -GM * x / (r * r * r), ay = -GM * y / (r * r * r);
          vx += ax * dt; vy += ay * dt; x += vx * dt; y += vy * dt;
          if (n % 10 === 0) pts.push([x, y]);
          if (Math.sqrt(x * x + y * y) < RT) break;
          if (f === 1 && n > 100 && Math.atan2(x, y) < 0 && Math.atan2(x, y) > -0.05) break;
        }
        return pts.map(function (p) { return [cx + p[0], cy - p[1]]; });
      });
      var caminhos = trajs.map(function (p, i) { return el("path", { fill: "none", stroke: i === 3 ? OURO : ROXO, "stroke-width": i === 3 ? 5 : 4, "stroke-dasharray": i === 3 ? "none" : "10 8", opacity: 0 }, svg); });
      var bala = el("circle", { r: 10, fill: OURO, stroke: "#fff", "stroke-width": 3 }, svg);
      var durs = [1.6, 2.4, 3.6, 7], ini = [0], i;
      for (i = 1; i < 4; i++) ini.push(ini[i - 1] + durs[i - 1] + 0.6);
      var ciclo = ini[3] + durs[3] + 1.5;
      return function (t) {
        var tau = t % ciclo;
        trajs.forEach(function (p, j) {
          var f = Math.max(0, Math.min(1, (tau - ini[j]) / durs[j])), n = Math.max(2, Math.round(f * (p.length - 1)) + 1);
          caminhos[j].setAttribute("opacity", tau < ini[j] ? 0 : (f < 1 ? 1 : .55));
          caminhos[j].setAttribute("d", "M" + p.slice(0, n).map(function (q) { return q[0].toFixed(1) + " " + q[1].toFixed(1); }).join(" L"));
          if (f > 0 && f < 1) { bala.setAttribute("cx", p[n - 1][0]); bala.setAttribute("cy", p[n - 1][1]); }
        });
      };
    }
    terra();
    var orbs = modo === "dois" ? [RT * 1.55, RT * 2.3] : [num(box, "r", RT * 2)];
    var sats = orbs.map(function (r, i) {
      el("circle", { cx: cx, cy: cy, r: r, fill: "none", stroke: "#C9C0F0", "stroke-width": 3, "stroke-dasharray": "9 9" }, svg);
      var o = { r: r, F: novaSeta(svg, OURO, 6), v: novaSeta(svg, TEAL, 6), g: el("g", {}, svg) };
      el("rect", { x: -10, y: -10, width: 20, height: 20, rx: 4, fill: ROXO }, o.g);
      el("rect", { x: -34, y: -6, width: 20, height: 12, fill: LILAS }, o.g); el("rect", { x: 14, y: -6, width: 20, height: 12, fill: LILAS }, o.g);
      o.rv = rotulo(svg, "v", "", TEAL_F, 28); o.rF = rotulo(svg, "F", "", OURO_T, 28);
      return o;
    });
    var Tbase = num(box, "volta", 9);
    return function (t) {
      sats.forEach(function (o, i) {
        var Ti = Tbase * Math.pow(o.r / orbs[0], 1.5), a = 2 * Math.PI * t / Ti + i * 2.2, co = Math.cos(a), si = Math.sin(a);
        var x = cx + o.r * co, y = cy - o.r * si, ux = -si, uy = -co, vlen = 110 * Math.sqrt(orbs[0] / o.r), flen = 80 * Math.pow(orbs[0] / o.r, 2);
        o.g.setAttribute("transform", "translate(" + x + " " + y + ") rotate(" + (-a * 180 / Math.PI) + ")");
        poeSeta(o.v, x + ux * 16, y + uy * 16, x + ux * (16 + vlen), y + uy * (16 + vlen)); poe(o.rv, x + ux * (40 + vlen), y + uy * (40 + vlen) + 10);
        poeSeta(o.F, x - co * 16, y + si * 16, x - co * (16 + flen), y + si * (16 + flen)); poe(o.rF, x - co * (16 + flen) + ux * 26, y + si * (16 + flen) + uy * 26 + 10);
      });
    };
  }, function (box) { return (box.getAttribute("data-modo") === "canhao") ? 30 : 1.2; });

  /* ---------- Força gravitacional e distância ---------- */
  registra("din2-forca", function (box) {
    var w = num(box, "w", 900), h = num(box, "h", 260), d0 = num(box, "d0", 240), F0 = num(box, "f0", 150), per = num(box, "per", 7);
    var cy = h / 2 + 10, cx = w / 2;
    var svg = svgBase(box, w, h);
    var gA = el("g", {}, svg), gB = el("g", {}, svg);
    el("circle", { r: 46, fill: ROXO }, gA); txt(gA, 0, 11, "M", { "font-size": 32, "font-weight": 800, fill: "#fff", "text-anchor": "middle", "font-style": "italic" });
    el("circle", { r: 30, fill: TEAL }, gB); txt(gB, 0, 10, "m", { "font-size": 28, "font-weight": 800, fill: "#fff", "text-anchor": "middle", "font-style": "italic" });
    var linha = el("line", { stroke: CINZA, "stroke-width": 2.5, "stroke-dasharray": "7 6" }, svg);
    var sA = novaSeta(svg, OURO, 7), sB = novaSeta(svg, OURO, 7);
    var rd = txt(svg, cx, cy + 92, "", { "font-size": 28, "font-weight": 800, fill: CINZA, "text-anchor": "middle" });
    var rf = txt(svg, cx, 30, "", { "font-size": 30, "font-weight": 800, fill: OURO_T, "text-anchor": "middle" });
    function fr(x) { return x.toFixed(2).replace(".", ","); }
    return function (t) {
      var q = 1.5 - 0.5 * Math.cos(2 * Math.PI * t / per), d = d0 * q, L = F0 / (q * q); // d vai de d0 a 2·d0
      var xa = cx - d / 2, xb = cx + d / 2;
      gA.setAttribute("transform", "translate(" + xa + " " + cy + ")"); gB.setAttribute("transform", "translate(" + xb + " " + cy + ")");
      linha.setAttribute("x1", xa); linha.setAttribute("y1", cy + 66); linha.setAttribute("x2", xb); linha.setAttribute("y2", cy + 66);
      poeSeta(sA, xa + 46, cy, xa + 46 + L * .5, cy); poeSeta(sB, xb - 30, cy, xb - 30 - L * .5, cy);
      rd.textContent = "distância = " + fr(q) + " d";
      rf.textContent = "força = " + fr(1 / (q * q)) + " F";
    };
  }, function (box) { return num(box, "per", 7) * 0.5; });

  /* ---------- g e distância ---------- */
  registra("din2-gdist", function (box) {
    var w = num(box, "w", 1000), h = num(box, "h", 420), per = num(box, "per", 8), RT = 70;
    var svg = svgBase(box, w, h);
    var ex = 40 + RT, ey = 150, esc = 70; // 1 R = esc px a partir do centro
    el("circle", { cx: ex, cy: ey, r: RT, fill: "#DCEFEF", stroke: TEAL, "stroke-width": 5 }, svg);
    txt(svg, ex, ey + 9, "Terra", { "font-size": 24, "font-weight": 800, fill: TEAL_F, "text-anchor": "middle" });
    el("line", { x1: ex, y1: ey, x2: ex + 4.2 * esc, y2: ey, stroke: "#DCD6F3", "stroke-width": 3, "stroke-dasharray": "6 8" }, svg);
    var sonda = el("rect", { width: 26, height: 26, rx: 6, fill: ROXO }, svg), sg = novaSeta(svg, OURO, 6);
    var rg = rotulo(svg, "g", "", OURO_T, 30);
    // gráfico
    var gx = 470, gy = 380, gw = 480, gh = 320, dMax = 4.2;
    function X(d) { return gx + (d / dMax) * gw; } function Yg(g) { return gy - (g / 10) * gh * 0.92; }
    el("line", { x1: gx, y1: gy, x2: gx + gw + 20, y2: gy, stroke: CARVAO, "stroke-width": 3 }, svg);
    el("line", { x1: gx, y1: gy, x2: gx, y2: gy - gh - 10, stroke: CARVAO, "stroke-width": 3 }, svg);
    txt(svg, gx + gw + 20, gy + 34, "d", { "font-size": 26, "font-weight": 800, fill: CARVAO, "text-anchor": "end", "font-style": "italic" });
    txt(svg, gx + 12, gy - gh - 4, "g (m/s²)", { "font-size": 24, "font-weight": 800, fill: CARVAO });
    [1, 2, 3, 4].forEach(function (k) { txt(svg, X(k), gy + 30, k + "R", { "font-size": 22, "font-weight": 700, fill: CINZA, "text-anchor": "middle" }); el("line", { x1: X(k), y1: gy - 6, x2: X(k), y2: gy + 6, stroke: CARVAO, "stroke-width": 2 }, svg); });
    [[10, "10"], [2.5, "2,5"]].forEach(function (p) { txt(svg, gx - 10, Yg(p[0]) + 8, p[1], { "font-size": 22, "font-weight": 700, fill: CINZA, "text-anchor": "end" }); el("line", { x1: gx - 6, y1: Yg(p[0]), x2: gx + 6, y2: Yg(p[0]), stroke: CARVAO, "stroke-width": 2 }, svg); });
    var cur = "";
    for (var d = 1; d <= dMax + 1e-9; d += 0.05) cur += (cur ? " L" : "M") + X(d).toFixed(1) + " " + Yg(10 / (d * d)).toFixed(1);
    el("path", { d: cur, fill: "none", stroke: TEAL, "stroke-width": 5 }, svg);
    el("line", { x1: X(2), y1: Yg(2.5), x2: X(2), y2: gy, stroke: CINZA, "stroke-width": 2, "stroke-dasharray": "6 6" }, svg);
    el("line", { x1: gx, y1: Yg(2.5), x2: X(2), y2: Yg(2.5), stroke: CINZA, "stroke-width": 2, "stroke-dasharray": "6 6" }, svg);
    var ponto = el("circle", { r: 11, fill: OURO, stroke: "#fff", "stroke-width": 3 }, svg);
    return function (t) {
      var f = (t % per) / per, d = 1 + 3 * (f < 0.8 ? f / 0.8 : 1), g = 10 / (d * d);
      var x = ex + d * esc;
      sonda.setAttribute("x", x - 13); sonda.setAttribute("y", ey - 13);
      poeSeta(sg, x, ey + 18, x, ey + 18 + 14 * g); poe(rg, x + 24, ey + 30 + 7 * g);
      ponto.setAttribute("cx", X(d)); ponto.setAttribute("cy", Yg(g));
    };
  }, function (box) { return num(box, "per", 8) * 0.27; });

  document.addEventListener("DOMContentLoaded", function () {
    ["din2-plano", "din2-curva", "din2-pedra", "din2-looping", "din2-lombada", "din2-pendulo", "din2-kepler", "din2-satelite", "din2-forca", "din2-gdist"].forEach(function (n) {
      document.querySelectorAll('[data-anima="' + n + '"]').forEach(function (b) { window.QuarksAnimacoes[n].inicia(b); });
    });
  });
})();
