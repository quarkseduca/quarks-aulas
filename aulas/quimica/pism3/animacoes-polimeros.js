/* Animações de Polímeros (Química, PISM III). Prefixo pm3-.
   Regra: só se movem na tela aberta e depois que a figura aparece (data-anima-passo); o motor chama roda/zera.
   Com prefers-reduced-motion, cada uma mostra o quadro final, parado. Tocam uma vez e ficam no quadro final,
   menos a pm3-vulcaniza, que estica e solta a borracha num ciclo lento de 6 s.
   - pm3-adicao: quatro monômeros com dupla C=C se alinham, uma das ligações da dupla se abre e os carbonos
     vizinhos se ligam: nasce a cadeia, com a unidade que se repete entre colchetes e o "n".
     data-modo="pe" (eteno) ou "pvc" (cloroeteno, com o Cl verde).
   - pm3-dieno: três moléculas de buta-1,3-dieno; as duas duplas de cada uma se abrem e aparece uma dupla nova
     no meio (C2=C3): a adição 1,4 da borracha.
   - pm3-vulcaniza: três cadeias de borracha; aparecem as pontes de enxofre entre elas; depois a borracha é
     esticada e volta (as pontes seguram as cadeias).
   - pm3-condensacao: monômeros com um grupo em cada ponta se juntam; em cada ligação sai uma molécula de água,
     que sobe. data-modo="pet" (diácido + diol: ligação éster) ou "nailon" (diácido + diamina: ligação amida).
   - pm3-calor: o termômetro sobe; à esquerda, as cadeias lineares de um termoplástico tremem mais e escorregam
     umas sobre as outras (amolece); à direita, a rede de um termofixo, presa por ligações cruzadas, fica no lugar.
   - pm3-separa: pedaços de PET e de PP moídos caem na água; o PP (0,90 g/cm³) sobe e flutua, o PET (1,38 g/cm³)
     vai para o fundo. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var parado = function () { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; };
  function el(nome, at, pai) { var e = document.createElementNS(NS, nome); for (var k in at) e.setAttribute(k, at[k]); if (pai) pai.appendChild(e); return e; }
  function txt(pai, s, at) { var t = el("text", at, pai); t.textContent = s; return t; }
  function sorteio(i) { var x = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return x - Math.floor(x); }
  var suave = function (x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  function fase(t, a, b) { return suave((t - a) / (b - a)); }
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
  var ROXO = "#6551D1", ROXO_T = "#4B39B3", CARVAO = "#292B2C", CINZA = "#5E5A70";
  var CC = "#3A3550", HH = "#FFFFFF", CLR = "#14A863", OX = "#E5533D", NN = "#3B6FD8", SS = "#E8B400", AMARELO = "#FFD10C";
  function svgDe(box) {
    var W = +box.dataset.w || 800, H = +box.dataset.h || 400;
    box.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, width: "100%", height: "100%", "aria-hidden": "true" }, box);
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
  function atom(pai, r, cor, rot, corTxt) {
    var g = el("g", {}, pai);
    el("circle", { r: r, fill: cor, stroke: cor === HH ? "#B9B0E6" : "#fff", "stroke-width": 2 }, g);
    if (rot) txt(g, rot, { y: r * 0.36, "text-anchor": "middle", "font-family": TITULO, "font-weight": 800, "font-size": r * 0.95, fill: corTxt || "#fff" });
    return g;
  }
  function pos(g, x, y) { g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")"); }
  function linha(pai, cor, w) { return el("line", { stroke: cor || CC, "stroke-width": w || 5, "stroke-linecap": "round" }, pai); }
  function seta(l, x1, y1, x2, y2) { l.setAttribute("x1", x1.toFixed(1)); l.setAttribute("y1", y1.toFixed(1)); l.setAttribute("x2", x2.toFixed(1)); l.setAttribute("y2", y2.toFixed(1)); }
  function ligD(l, a, b, off) { // linha entre a e b deslocada "off" na perpendicular
    var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L * off, ny = dx / L * off;
    var k = 0.22; // encurta para não entrar nos átomos
    seta(l, a[0] + dx * k + nx, a[1] + dy * k + ny, b[0] - dx * k + nx, b[1] - dy * k + ny);
  }

  /* ---------------- pm3-adicao ---------------- */
  function montaA(box) {
    var o = svgDe(box), svg = o.svg, W = o.W, H = o.H, pvc = box.dataset.modo === "pvc";
    var N = 4, passo = (W - 120) / N, y0 = H * 0.52;
    var S = { mons: [], cons: [], W: W, H: H, extra: [] };
    var gl = el("g", {}, svg), ga = el("g", {}, svg);
    for (var i = 0; i < N; i++) {
      var m = { i: i };
      m.x0 = 70 + sorteio(i + 3) * (W - 260); m.y0 = 40 + sorteio(i + 9) * (H * 0.28);
      if (i % 2) m.y0 = H - 70 - sorteio(i + 5) * 40;
      m.xf = 60 + i * passo + passo * 0.18; m.yf = y0;
      m.l1 = linha(gl); m.l2 = linha(gl);
      m.hs = [];
      for (var k = 0; k < 4; k++) m.hs.push(atom(ga, 11, HH));
      if (pvc) { m.hs[3].remove(); m.hs[3] = atom(ga, 17, CLR, "Cl"); }
      m.hl = [0, 1, 2, 3].map(function () { return linha(gl, "#8E86B8", 3); });
      m.c1 = atom(ga, 19, CC, "C"); m.c2 = atom(ga, 19, CC, "C");
      S.mons.push(m);
    }
    for (var j = 0; j < N - 1; j++) S.cons.push(linha(gl));
    S.ponta1 = txt(svg, "…", { "font-family": TITULO, "font-weight": 800, "font-size": 40, fill: CARVAO, "text-anchor": "middle" });
    S.ponta2 = txt(svg, "…", { "font-family": TITULO, "font-weight": 800, "font-size": 40, fill: CARVAO, "text-anchor": "middle" });
    S.colch = el("path", { fill: "none", stroke: ROXO, "stroke-width": 4, "stroke-linejoin": "round" }, svg);
    S.n = txt(svg, "n", { "font-family": FONTE, "font-style": "italic", "font-weight": 800, "font-size": 30, fill: ROXO_T });
    S.rot = txt(svg, "unidade que se repete", { "font-family": FONTE, "font-weight": 700, "font-size": 22, fill: ROXO_T, "text-anchor": "middle" });
    S.leg = txt(svg, "a dupla se abre", { x: W / 2, y: 30, "text-anchor": "middle", "font-family": FONTE, "font-weight": 800, "font-size": 24, fill: "#B88A00" });
    S.passo = passo; S.y0 = y0;
    box._S = S;
  }
  function quadroA(S, t) {
    var mv = fase(t, 0.3, 2.6), ab = fase(t, 2.8, 3.8), li = fase(t, 3.8, 4.8), fim = fase(t, 5, 5.8);
    var d = 46; // meia distância C–C
    S.mons.forEach(function (m) {
      var x = m.x0 + (m.xf - m.x0) * mv, y = m.y0 + (m.yf - m.y0) * mv;
      var c1 = [x - d + 46, y], c2 = [x + d + 46, y];
      pos(m.c1, c1[0], c1[1]); pos(m.c2, c2[0], c2[1]);
      ligD(m.l1, c1, c2, 7 * (1 - ab)); ligD(m.l2, c1, c2, -7);
      m.l2.setAttribute("opacity", (1 - ab).toFixed(2));
      var hp = [[c1[0] - 34 * (1 - ab), c1[1] - 46], [c1[0] - 34 * (1 - ab), c1[1] + 46], [c2[0] + 34 * (1 - ab), c2[1] - 46], [c2[0] + 34 * (1 - ab), c2[1] + 46]];
      m.hs.forEach(function (h, k) { pos(h, hp[k][0], hp[k][1]); ligD(m.hl[k], k < 2 ? c1 : c2, hp[k], 0); });
      m._c1 = c1; m._c2 = c2;
    });
    S.cons.forEach(function (l, j) {
      var a = S.mons[j]._c2, b = S.mons[j + 1]._c1;
      ligD(l, a, b, 0); l.setAttribute("opacity", li.toFixed(2));
    });
    var p = S.mons[0]._c1, q = S.mons[S.mons.length - 1]._c2;
    S.ponta1.setAttribute("x", (p[0] - 50).toFixed(1)); S.ponta1.setAttribute("y", (p[1] + 8).toFixed(1));
    S.ponta2.setAttribute("x", (q[0] + 50).toFixed(1)); S.ponta2.setAttribute("y", (q[1] + 8).toFixed(1));
    S.ponta1.setAttribute("opacity", li.toFixed(2)); S.ponta2.setAttribute("opacity", li.toFixed(2));
    var m1 = S.mons[1], xa = m1._c1[0] - 34, xb = m1._c2[0] + 34, ya = S.y0 - 72, yb = S.y0 + 72;
    S.colch.setAttribute("d", "M" + (xa + 12) + " " + ya + " H" + xa + " V" + yb + " H" + (xa + 12) + " M" + (xb - 12) + " " + ya + " H" + xb + " V" + yb + " H" + (xb - 12));
    S.colch.setAttribute("opacity", fim.toFixed(2));
    S.n.setAttribute("x", (xb + 6).toFixed(1)); S.n.setAttribute("y", (yb + 14).toFixed(1)); S.n.setAttribute("opacity", fim.toFixed(2));
    S.rot.setAttribute("x", ((xa + xb) / 2).toFixed(1)); S.rot.setAttribute("y", (yb + 40).toFixed(1)); S.rot.setAttribute("opacity", fim.toFixed(2));
    S.leg.setAttribute("opacity", (fase(t, 2.6, 3) * (1 - fase(t, 4.6, 5.2))).toFixed(2));
  }
  registra("pm3-adicao", montaA, quadroA, 7);

  /* ---------------- pm3-dieno ---------------- */
  function montaD(box) {
    var o = svgDe(box), svg = o.svg, W = o.W, H = o.H;
    var N = 3, passo = (W - 80) / N, y0 = H * 0.5;
    var S = { mons: [], cons: [], y0: y0 };
    var gl = el("g", {}, svg), ga = el("g", {}, svg);
    for (var i = 0; i < N; i++) {
      var m = { cs: [], ls: [], d: [] };
      m.x0 = 40 + i * passo + (i % 2 ? 14 : -14); m.y0 = y0 + (i % 2 ? 70 : -70); m.xf = 40 + i * passo; m.yf = y0;
      for (var k = 0; k < 3; k++) { m.ls.push(linha(gl)); m.d.push(linha(gl)); }
      for (var c = 0; c < 4; c++) m.cs.push(atom(ga, 16, CC, "C"));
      S.mons.push(m);
    }
    for (var j = 0; j < N - 1; j++) S.cons.push(linha(gl));
    S.p1 = txt(svg, "…", { "font-family": TITULO, "font-weight": 800, "font-size": 36, fill: CARVAO, "text-anchor": "middle" });
    S.p2 = txt(svg, "…", { "font-family": TITULO, "font-weight": 800, "font-size": 36, fill: CARVAO, "text-anchor": "middle" });
    S.leg = txt(svg, "nova dupla no meio", { x: W / 2, y: H - 22, "text-anchor": "middle", "font-family": FONTE, "font-weight": 800, "font-size": 24, fill: "#B88A00" });
    S.passo = passo; box._S = S;
  }
  function quadroD(S, t) {
    var mv = fase(t, 0.3, 2.2), ab = fase(t, 2.6, 3.8), li = fase(t, 3.8, 4.8);
    var dx = (S.passo - 40) / 3.4;
    S.mons.forEach(function (m) {
      var x = m.x0 + (m.xf - m.x0) * mv + 20, y = m.y0 + (m.yf - m.y0) * mv;
      var ps = [0, 1, 2, 3].map(function (c) { return [x + c * dx, y + (c % 2 ? -26 : 26)]; });
      m.cs.forEach(function (g, c) { pos(g, ps[c][0], ps[c][1]); });
      for (var k = 0; k < 3; k++) {
        ligD(m.ls[k], ps[k], ps[k + 1], 0);
        var dupla = k === 1 ? ab : 1 - ab; // ligações 1 e 3 deixam de ser duplas; a do meio vira dupla
        ligD(m.ls[k], ps[k], ps[k + 1], -6 * dupla);
        ligD(m.d[k], ps[k], ps[k + 1], 6 * dupla);
        m.d[k].setAttribute("opacity", dupla.toFixed(2));
        m.d[k].setAttribute("stroke", k === 1 ? "#B88A00" : CC);
      }
      m._a = ps[0]; m._b = ps[3];
    });
    S.cons.forEach(function (l, j) { ligD(l, S.mons[j]._b, S.mons[j + 1]._a, 0); l.setAttribute("opacity", li.toFixed(2)); });
    var a = S.mons[0]._a, b = S.mons[S.mons.length - 1]._b;
    S.p1.setAttribute("x", (a[0] - 40).toFixed(1)); S.p1.setAttribute("y", (a[1] + 8).toFixed(1));
    S.p2.setAttribute("x", (b[0] + 40).toFixed(1)); S.p2.setAttribute("y", (b[1] + 8).toFixed(1));
    S.p1.setAttribute("opacity", li.toFixed(2)); S.p2.setAttribute("opacity", li.toFixed(2));
    S.leg.setAttribute("opacity", fase(t, 3.2, 4).toFixed(2));
  }
  registra("pm3-dieno", montaD, quadroD, 6);

  /* ---------------- pm3-vulcaniza ---------------- */
  function montaV(box) {
    var o = svgDe(box), svg = o.svg, W = o.W, H = o.H;
    var S = { cad: [], pontes: [], W: W, H: H };
    var gp = el("g", {}, svg), gc = el("g", {}, svg);
    var ys = [H * 0.22, H * 0.5, H * 0.78];
    ys.forEach(function (y, i) { S.cad.push({ y: y, p: el("path", { fill: "none", stroke: i === 1 ? ROXO : "#8C7BEA", "stroke-width": 7, "stroke-linecap": "round" }, gc), f: i }); });
    var xs = [0.22, 0.5, 0.78, 0.36, 0.64];
    xs.forEach(function (fx, k) {
      var cima = k < 3 ? 0 : 1;
      var g = el("g", {}, gp);
      var l = linha(g, SS, 5);
      var s = atom(g, 15, SS, "S", CARVAO);
      S.pontes.push({ fx: fx, a: cima, g: g, l: l, s: s, t0: 1 + k * 0.45 });
    });
    S.rot = txt(svg, "pontes de enxofre", { x: W / 2, y: H - 6, "text-anchor": "middle", "font-family": FONTE, "font-weight": 800, "font-size": 22, fill: "#8A6A00" });
    box._S = S;
  }
  function quadroV(S, t) {
    var est = t > 4 ? 0.5 - 0.5 * Math.cos((t - 4) * 2 * Math.PI / 6) : 0; // estica e volta
    var esc = 1 + 0.22 * est, cx = S.W / 2;
    function X(fx) { return cx + (fx * S.W - cx) * esc; }
    function Y(c, fx) { return c.y + Math.sin(fx * 20 + c.f * 1.7) * 14 * (1 - 0.6 * est); }
    S.cad.forEach(function (c) {
      var d = "";
      for (var i = 0; i <= 40; i++) { var fx = 0.05 + 0.9 * i / 40; d += (i ? " L" : "M") + X(fx).toFixed(1) + " " + Y(c, fx).toFixed(1); }
      c.p.setAttribute("d", d);
    });
    S.pontes.forEach(function (p) {
      var a = S.cad[p.a], b = S.cad[p.a + 1], x = X(p.fx), ya = Y(a, p.fx), yb = Y(b, p.fx);
      seta(p.l, x, ya, x, yb); pos(p.s, x, (ya + yb) / 2);
      p.g.setAttribute("opacity", fase(t, p.t0, p.t0 + 0.6).toFixed(2));
    });
    S.rot.setAttribute("opacity", fase(t, 2.5, 3.3).toFixed(2));
  }
  registra("pm3-vulcaniza", montaV, quadroV, 3.5);

  /* ---------------- pm3-condensacao ---------------- */
  function montaC(box) {
    var o = svgDe(box), svg = o.svg, W = o.W, H = o.H, nail = box.dataset.modo === "nailon";
    var N = 4, larg = 120, y0 = H * 0.62, junta = 58;
    var tot = N * larg + (N - 1) * junta, x0 = (W - tot) / 2;
    var S = { blocos: [], aguas: [], ligs: [], H: H };
    var gl = el("g", {}, svg);
    for (var i = 0; i < N; i++) {
      var acido = i % 2 === 0;
      var g = el("g", {}, svg);
      el("rect", { x: -larg / 2, y: -26, width: larg, height: 52, rx: 20, fill: acido ? ROXO : (nail ? NN : "#E59A2B") }, g);
      txt(g, acido ? "diácido" : (nail ? "diamina" : "diol"), { y: 8, "text-anchor": "middle", "font-family": FONTE, "font-weight": 800, "font-size": 21, fill: "#fff" });
      var xf = x0 + larg / 2 + i * (larg + junta);
      S.blocos.push({ g: g, xf: xf, x0: xf + (i - 1.5) * 70, acido: acido });
    }
    for (var j = 0; j < N - 1; j++) {
      var xm = x0 + larg + j * (larg + junta) + junta / 2;
      var ga = el("g", {}, svg);
      atom(ga, 15, OX, "O");
      var h1 = atom(ga, 9, HH); pos(h1, -15, -11); var h2 = atom(ga, 9, HH); pos(h2, 15, -11);
      var l = linha(gl, "#B88A00", 8);
      var r = txt(svg, nail ? "amida" : "éster", { x: xm, y: y0 + 58, "text-anchor": "middle", "font-family": FONTE, "font-weight": 800, "font-size": 21, fill: "#8A6A00" });
      S.aguas.push({ g: ga, x: xm, t0: 2.4 + j * 0.5 }); S.ligs.push({ l: l, x: xm, r: r, t0: 2.4 + j * 0.5 });
    }
    S.y0 = y0; S.junta = junta;
    S.leg = txt(svg, "sai água em cada ligação", { x: W / 2, y: 34, "text-anchor": "middle", "font-family": FONTE, "font-weight": 800, "font-size": 24, fill: OX });
    box._S = S;
  }
  function quadroC(S, t) {
    var mv = fase(t, 0.3, 2.2);
    S.blocos.forEach(function (b) { pos(b.g, b.x0 + (b.xf - b.x0) * mv, S.y0); });
    S.aguas.forEach(function (a) {
      var u = fase(t, a.t0, a.t0 + 1.6);
      pos(a.g, a.x + Math.sin(u * 6) * 8, S.y0 - u * (S.y0 - 105));
      a.g.setAttribute("opacity", (fase(t, a.t0 - 0.3, a.t0) * (1 - 0.35 * u)).toFixed(2));
    });
    S.ligs.forEach(function (l) {
      var u = fase(t, l.t0 + 0.2, l.t0 + 0.9);
      seta(l.l, l.x - S.junta / 2 - 4, S.y0, l.x + S.junta / 2 + 4, S.y0);
      l.l.setAttribute("opacity", u.toFixed(2)); l.r.setAttribute("opacity", u.toFixed(2));
    });
    S.leg.setAttribute("opacity", fase(t, 2.4, 3).toFixed(2));
  }
  registra("pm3-condensacao", montaC, quadroC, 6);

  /* ---------------- pm3-calor ---------------- */
  function montaT(box) {
    var o = svgDe(box), svg = o.svg, W = o.W, H = o.H;
    var S = { lin: [], rede: [], cruz: [], W: W, H: H };
    var meio = W / 2;
    // termômetro no centro
    el("rect", { x: meio - 12, y: 40, width: 24, height: H - 120, rx: 12, fill: "#fff", stroke: CINZA, "stroke-width": 3 }, svg);
    el("circle", { cx: meio, cy: H - 70, r: 24, fill: OX }, svg);
    S.merc = el("rect", { x: meio - 6, width: 12, rx: 6, fill: OX }, svg);
    S.tb = H - 92; S.tt = 52;
    var painel = function (x0, w, rot) {
      el("rect", { x: x0, y: 30, width: w, height: H - 100, rx: 22, fill: "#F7F5FF", stroke: "#DCD5FB", "stroke-width": 2 }, svg);
      return txt(svg, rot, { x: x0 + w / 2, y: H - 30, "text-anchor": "middle", "font-family": FONTE, "font-weight": 800, "font-size": 24, fill: ROXO_T });
    };
    var wP = meio - 60;
    S.r1 = painel(10, wP - 10, "termoplástico: amolece");
    S.r2 = painel(meio + 50, wP - 10, "termofixo: não amolece");
    for (var i = 0; i < 5; i++) S.lin.push({ y: 70 + i * ((H - 180) / 4), p: el("path", { fill: "none", stroke: ROXO, "stroke-width": 6, "stroke-linecap": "round" }, svg), f: i });
    for (var k = 0; k < 5; k++) S.rede.push({ y: 70 + k * ((H - 180) / 4), p: el("path", { fill: "none", stroke: "#E59A2B", "stroke-width": 6, "stroke-linecap": "round" }, svg), f: k });
    for (var a = 0; a < 4; a++) for (var c = 0; c < 4; c++) S.cruz.push({ k: a, fx: 0.15 + c * 0.22 + (a % 2) * 0.1, l: linha(svg, "#8A6A00", 4) });
    S.x1 = 30; S.w1 = wP - 50; S.x2 = meio + 70; S.w2 = wP - 50;
    box._S = S;
  }
  function quadroT(S, t) {
    var T = fase(t, 0.4, 5);
    S.merc.setAttribute("y", (S.tb - (S.tb - S.tt) * T).toFixed(1)); S.merc.setAttribute("height", ((S.tb - S.tt) * T + 30).toFixed(1));
    var tt = Math.min(t, 6);
    S.lin.forEach(function (c) {
      var desl = (c.f % 2 ? 1 : -1) * 26 * T, amp = 5 + 10 * T, d = "";
      for (var i = 0; i <= 30; i++) { var fx = i / 30, x = S.x1 + desl + fx * S.w1, y = c.y + Math.sin(fx * 14 + c.f + tt * (1 + 4 * T)) * amp; d += (i ? " L" : "M") + x.toFixed(1) + " " + y.toFixed(1); }
      c.p.setAttribute("d", d);
    });
    function YR(k, fx) { return S.rede[k].y + Math.sin(fx * 14 + k + tt * 2) * (4 + 2 * T); }
    S.rede.forEach(function (c, k) {
      var d = "";
      for (var i = 0; i <= 30; i++) { var fx = i / 30; d += (i ? " L" : "M") + (S.x2 + fx * S.w2).toFixed(1) + " " + YR(k, fx).toFixed(1); }
      c.p.setAttribute("d", d);
    });
    S.cruz.forEach(function (c) { var x = S.x2 + c.fx * S.w2; seta(c.l, x, YR(c.k, c.fx), x, YR(c.k + 1, c.fx)); });
    S.r1.setAttribute("opacity", fase(t, 3, 4).toFixed(2)); S.r2.setAttribute("opacity", fase(t, 3, 4).toFixed(2));
  }
  registra("pm3-calor", montaT, quadroT, 6);

  /* ---------------- pm3-separa ---------------- */
  function montaS(box) {
    var o = svgDe(box), svg = o.svg, W = o.W, H = o.H;
    var S = { pedacos: [], W: W, H: H };
    var x = 60, y = 40, w = W - 120, h = H - 80, nivel = h - 40;
    S.topo = y + h - nivel; S.fundo = y + h - 16;
    el("rect", { x: x, y: S.topo, width: w, height: nivel, rx: 18, fill: "#DCE9FB", opacity: .9 }, svg);
    el("path", { d: "M" + (x - 8) + " " + y + " L" + x + " " + (y + 8) + " L" + x + " " + (y + h - 18) + " Q" + x + " " + (y + h) + " " + (x + 18) + " " + (y + h) + " L" + (x + w - 18) + " " + (y + h) + " Q" + (x + w) + " " + (y + h) + " " + (x + w) + " " + (y + h - 18) + " L" + (x + w) + " " + (y + 8) + " L" + (x + w + 8) + " " + y, fill: "none", stroke: ROXO, "stroke-width": 5, "stroke-linejoin": "round" }, svg);
    for (var i = 0; i < 16; i++) {
      var pet = i % 2 === 0;
      var g = el("g", {}, svg);
      el("rect", { x: -14, y: -7, width: 28, height: 14, rx: 4, fill: pet ? "#4CB7A5" : "#F08A3C", stroke: "#fff", "stroke-width": 2 }, g);
      S.pedacos.push({ g: g, pet: pet, x: x + 40 + sorteio(i + 1) * (w - 80), y0: y + 30 + sorteio(i + 7) * 30, ym: S.topo + 40 + sorteio(i + 11) * (nivel * 0.5), a: sorteio(i + 2) * 180, t0: 0.2 + i * 0.12 });
    }
    S.l1 = txt(svg, "PP 0,90 g/cm³: flutua", { x: W / 2, y: S.topo + 46, "text-anchor": "middle", "font-family": FONTE, "font-weight": 800, "font-size": 24, fill: "#C2611A" });
    S.l2 = txt(svg, "PET 1,38 g/cm³: afunda", { x: W / 2, y: S.fundo - 44, "text-anchor": "middle", "font-family": FONTE, "font-weight": 800, "font-size": 24, fill: "#1F7F70" });
    S.l3 = txt(svg, "água 1,00 g/cm³", { x: x + w - 14, y: S.topo + (S.fundo - S.topo) / 2 + 8, "text-anchor": "end", "font-family": FONTE, "font-weight": 700, "font-size": 20, fill: CINZA });
    box._S = S;
  }
  function quadroS(S, t) {
    S.pedacos.forEach(function (p) {
      var cai = fase(t, p.t0, p.t0 + 1.2), sep = fase(t, 2.2 + p.t0 * 0.3, 4.6 + p.t0 * 0.3);
      var yf = p.pet ? S.fundo - 10 - (p.a % 3) * 9 : S.topo + 8 + (p.a % 2) * 6;
      var y = p.y0 + (p.ym - p.y0) * cai; y = y + (yf - y) * sep;
      pos(p.g, p.x + Math.sin(t * 1.3 + p.a) * 6 * (1 - sep), y);
      p.g.setAttribute("transform", p.g.getAttribute("transform") + " rotate(" + (p.a * (1 - sep) + (p.pet ? 0 : 0)).toFixed(0) + ")");
    });
    var u = fase(t, 4.6, 5.4);
    S.l1.setAttribute("opacity", u.toFixed(2)); S.l2.setAttribute("opacity", u.toFixed(2)); S.l3.setAttribute("opacity", u.toFixed(2));
  }
  registra("pm3-separa", montaS, quadroS, 7);
})();
