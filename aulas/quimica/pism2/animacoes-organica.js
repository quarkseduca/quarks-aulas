/* Animações de Introdução à química orgânica, Nomenclatura orgânica e Cadeias carbônicas (Química, PISM II).
   Regra: só se movem na tela aberta e depois que a figura aparece (data-anima-passo); o motor chama roda/zera.
   Com prefers-reduced-motion, cada uma mostra o quadro final, parado.
   - og-geo: um carbono e os seus vizinhos em 3D, girando devagar (uma volta em 24 s).
     data-tipo="sp3" (quatro simples, tetraedro), "sp2" (uma dupla e duas simples, trigonal plana) ou "sp" (tripla e
     simples, linear). data-sub="H,H,H,Cl" troca os vizinhos (no sp3). data-w data-h.
   - og-cadeia: seis carbonos que mudam devagar de arranjo: cadeia normal, ramificada e fechada (anel), com o nome
     embaixo; cada arranjo fica parado uns segundos e passa para o outro sem piscar.
   - og-classifica: a cadeia do data-mol; cada carbono, um por vez, acende as ligações com outros carbonos e ganha a
     cor e a letra da classe (P, S, T, Q); a contagem aparece ao lado. data-mol="isoctano|isobutano|atalho".
   - og-linhas: a fórmula estrutural plana do data-mol, com todos os C e H; os H e as ligações C–H somem e os C viram
     vértices e pontas: sobra a fórmula de linhas. data-mol="isopentano|isoctano|exemplo".
   - og-numera: a cadeia principal do data-mol é numerada pela esquerda (cinza) e depois pela direita (roxo); a
     numeração que perde some e fica o nome. data-mol="buteno|metilheptano|metilpenteno". */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var parado = function () { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; };
  function el(nome, at, pai) { var e = document.createElementNS(NS, nome); for (var k in at) e.setAttribute(k, at[k]); if (pai) pai.appendChild(e); return e; }
  function txt(pai, s, at) { var t = el("text", at, pai); t.textContent = s; return t; }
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
  var ROXO = "#6551D1", TITROXO = "#4B39B3", LIL = "#F1EEFD", LIL2 = "#D6CFF3", CARV = "#292B2C", CINZA = "#9A95AE";
  var COR_C = "#3A3D4A", COR_H = "#FFFFFF", COR_CL = "#14A863", COR_O = "#E5533D";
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
  function svgDe(box, W, H) {
    box.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, width: W, height: H, "aria-hidden": "true" }, box);
    svg.style.display = "block"; svg.style.overflow = "visible";
    return svg;
  }

  /* ---------------- og-geo ---------------- */
  var GEO = {
    sp3: { d: [[0, 1, 0], [0.943, -0.333, 0], [-0.471, -0.333, 0.816], [-0.471, -0.333, -0.816]], o: [1, 1, 1, 1], s: "H,H,H,H" },
    sp2: { d: [[-1, 0, 0], [0.5, 0.866, 0], [0.5, -0.866, 0]], o: [2, 1, 1], s: "C,H,H" },
    sp: { d: [[-1, 0, 0], [1, 0, 0]], o: [3, 1], s: "C,H" }
  };
  function corAt(s) { return s === "Cl" ? COR_CL : s === "O" ? COR_O : s === "C" ? COR_C : COR_H; }
  function montaGeo(box) {
    var W = +box.dataset.w || 520, H = +box.dataset.h || 420;
    var tipo = box.dataset.tipo || "sp3", g = GEO[tipo];
    var subs = (box.dataset.sub || g.s).split(",");
    var svg = svgDe(box, W, H);
    var camada = el("g", {}, svg);
    box._S = { W: W, H: H, g: g, subs: subs, camada: camada, tipo: tipo };
  }
  function quadroGeo(S, t) {
    var W = S.W, H = S.H, cx = W / 2, cy = H / 2, L = Math.min(W, H) * 0.36;
    var a = t * 2 * Math.PI / 24 + 0.5, inc = S.tipo === "sp3" ? 0.32 : 0.55;
    var ca = Math.cos(a), sa = Math.sin(a), ci = Math.cos(inc), si = Math.sin(inc);
    function proj(v) {
      var x = v[0] * ca + v[2] * sa, z = -v[0] * sa + v[2] * ca, y = v[1];
      var y2 = y * ci - z * si, z2 = y * si + z * ci;
      return [cx + x * L, cy - y2 * L, z2];
    }
    var c = S.camada; while (c.firstChild) c.removeChild(c.firstChild);
    var itens = S.g.d.map(function (v, i) { var p = proj(v); return { p: p, i: i }; });
    itens.sort(function (u, v) { return u.p[2] - v.p[2]; });
    function lig(p, ordem) {
      var dx = p[0] - cx, dy = p[1] - cy, n = Math.sqrt(dx * dx + dy * dy) || 1, ox = -dy / n * 9, oy = dx / n * 9;
      var offs = ordem === 1 ? [0] : ordem === 2 ? [-0.6, 0.6] : [-1, 0, 1];
      offs.forEach(function (k) { el("line", { x1: cx + ox * k, y1: cy + oy * k, x2: p[0] + ox * k, y2: p[1] + oy * k, stroke: "#8C84A8", "stroke-width": 6, "stroke-linecap": "round" }, c); });
    }
    function bola(p, s, r) {
      var esc = 1 + p[2] * 0.12;
      el("circle", { cx: p[0], cy: p[1], r: r * esc, fill: corAt(s), stroke: s === "H" ? "#B9B0E6" : "#fff", "stroke-width": 3 }, c);
      txt(c, s, { x: p[0], y: p[1] + 10 * esc, "text-anchor": "middle", "font-family": TITULO, "font-weight": 800, "font-size": 28 * esc, fill: s === "H" ? TITROXO : "#fff" });
    }
    var atras = itens.filter(function (u) { return u.p[2] < 0; }), frente = itens.filter(function (u) { return u.p[2] >= 0; });
    atras.forEach(function (u) { lig(u.p, S.g.o[u.i]); bola(u.p, S.subs[u.i], S.subs[u.i] === "H" ? 26 : 34); });
    frente.forEach(function (u) { lig(u.p, S.g.o[u.i]); });
    bola([cx, cy, 0], "C", 40);
    frente.forEach(function (u) { bola(u.p, S.subs[u.i], S.subs[u.i] === "H" ? 26 : 34); });
  }
  registra("og-geo", montaGeo, quadroGeo, 1.2);

  /* ---------------- og-cadeia ---------------- */
  var ARRANJOS = [
    { nome: "normal", p: [[0, .5], [.87, 0], [1.73, .5], [2.6, 0], [3.46, .5], [4.33, 0]], l: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]] },
    { nome: "ramificada", p: [[.43, .5], [1.3, 0], [2.17, .5], [3.03, 0], [3.9, .5], [1.3, -1]], l: [[0, 1], [1, 2], [2, 3], [3, 4], [1, 5]] },
    { nome: "fechada", p: [[1.4, -.75], [2.27, -.25], [2.27, .75], [1.4, 1.25], [.53, .75], [.53, -.25]], l: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]] }
  ];
  function montaCad(box) {
    var W = +box.dataset.w || 700, H = +box.dataset.h || 380;
    var svg = svgDe(box, W, H);
    var gl = el("g", {}, svg), ga = el("g", {}, svg);
    var lig = []; for (var i = 0; i < 6; i++) lig.push(el("line", { stroke: "#8C84A8", "stroke-width": 8, "stroke-linecap": "round" }, gl));
    var at = []; for (i = 0; i < 6; i++) {
      var g = el("g", {}, ga);
      el("circle", { r: 30, fill: COR_C, stroke: "#fff", "stroke-width": 3 }, g);
      txt(g, "C", { y: 10, "text-anchor": "middle", "font-family": TITULO, "font-weight": 800, "font-size": 28, fill: "#fff" });
      at.push(g);
    }
    var nome = txt(svg, "", { x: W / 2, y: H - 14, "text-anchor": "middle", "font-family": TITULO, "font-weight": 800, "font-size": 34, fill: TITROXO });
    box._S = { W: W, H: H, lig: lig, at: at, nome: nome };
  }
  function quadroCad(S, t) {
    var per = 6, k = Math.floor(t / per), f = (t % per) / per;
    var a = ARRANJOS[k % 3], b = ARRANJOS[(k + 1) % 3];
    var m = suave((f - 0.62) / 0.38); // parado 62% do tempo, depois muda devagar
    var esc = 120, ox = (S.W - 4.33 * esc) / 2, oy = 150;
    var P = a.p.map(function (p, i) { var q = b.p[i]; return [ox + (p[0] + (q[0] - p[0]) * m) * esc, oy + (p[1] + (q[1] - p[1]) * m) * esc]; });
    var L = m < 0.5 ? a.l : b.l;
    S.lig.forEach(function (ln, i) {
      var e = L[i];
      if (!e) { ln.setAttribute("opacity", 0); return; }
      var op = (m < 0.5 && !b.l.some(function (x) { return x[0] === e[0] && x[1] === e[1]; })) ? 1 - m * 2 :
               (m >= 0.5 && !a.l.some(function (x) { return x[0] === e[0] && x[1] === e[1]; })) ? (m - .5) * 2 : 1;
      ln.setAttribute("x1", P[e[0]][0]); ln.setAttribute("y1", P[e[0]][1]); ln.setAttribute("x2", P[e[1]][0]); ln.setAttribute("y2", P[e[1]][1]);
      ln.setAttribute("opacity", op);
    });
    S.at.forEach(function (g, i) {
      var dx = Math.sin(t * 2.1 + i * 1.7) * 1.5, dy = Math.cos(t * 1.8 + i * 2.3) * 1.5;
      g.setAttribute("transform", "translate(" + (P[i][0] + dx) + " " + (P[i][1] + dy) + ")");
    });
    S.nome.textContent = "cadeia " + (m < 0.5 ? a.nome : b.nome);
    S.nome.setAttribute("opacity", Math.abs(m - 0.5) * 2 * 0.999 + 0.001);
  }
  registra("og-cadeia", montaCad, quadroCad, 0);

  /* ---------------- moléculas (esqueleto em zigue-zague) ---------------- */
  var Z = function (i, base) { return [i * 0.87, (i + (base || 0)) % 2 ? 0 : 0.5]; };
  var MOL = {
    isoctano: { a: [Z(0), Z(1), Z(2), Z(3), Z(4), [0.87, -1], [0.87, 1.05], [2.61, -1]], l: [[0, 1], [1, 2], [2, 3], [3, 4], [1, 5], [1, 6], [3, 7]],
                cadeia: [0, 1, 2, 3, 4], ram: [[1, "metil"], [1, "metil"], [3, "metil"]] },
    isobutano: { a: [[0, 0], [-0.87, 0.5], [0.87, 0.5], [0, -1]], l: [[0, 1], [0, 2], [0, 3]] },
    atalho: { a: [[0, 0.5], [0.87, 0], [0.87, -1], [1.73, 0.5], [2.6, 0]], s: ["C", "C", "C", "C", "O"], l: [[0, 1, 2], [1, 2], [1, 3], [3, 4]] },
    isopentano: { a: [Z(0), Z(1), Z(2), Z(3), [0.87, -1]], l: [[0, 1], [1, 2], [2, 3], [1, 4]] },
    exemplo: { a: [Z(0), Z(1), Z(2), Z(3), Z(4), [1.74, 1.5]], l: [[0, 1, 2], [1, 2], [2, 3], [3, 4], [2, 5]] },
    metilheptano: { a: [Z(0), Z(1), Z(2), Z(3), Z(4), Z(5), Z(6), [3.48, 1.5]], l: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [4, 7]],
                    cadeia: [0, 1, 2, 3, 4, 5, 6], esq: "metil no 5", dir: "metil no 3", vence: "dir", nome: "3-metil-heptano" },
    metilpenteno: { a: [Z(0), Z(1), Z(2), Z(3), Z(4), [2.61, -1]], l: [[0, 1], [1, 2, 2], [2, 3], [3, 4], [3, 5]],
                    cadeia: [0, 1, 2, 3, 4], esq: "dupla no 2 · metil no 4", dir: "dupla no 3 · metil no 2", vence: "esq", nome: "4-metilpent-2-eno" },
    buteno: { a: [Z(0), Z(1), Z(2), Z(3)], l: [[0, 1, 2], [1, 2], [2, 3]],
              cadeia: [0, 1, 2, 3], esq: "dupla no 1", dir: "dupla no 3", vence: "esq", nome: "but-1-eno" },
    isoctanoN: { a: [Z(0), Z(1), Z(2), Z(3), Z(4), [0.87, -1], [0.87, 1.05], [2.61, -1]], l: [[0, 1], [1, 2], [2, 3], [3, 4], [1, 5], [1, 6], [3, 7]],
                 cadeia: [0, 1, 2, 3, 4], esq: "metil em 2, 2 e 4", dir: "metil em 2, 4 e 4", vence: "esq", nome: "2,2,4-trimetilpentano" }
  };
  function geom(mol, W, H, esc) {
    var xs = mol.a.map(function (p) { return p[0]; }), ys = mol.a.map(function (p) { return p[1]; });
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
    var e = esc || Math.min((W - 160) / Math.max(x1 - x0, 1), (H - 160) / Math.max(y1 - y0, 1), 150);
    var ox = (W - (x1 - x0) * e) / 2 - x0 * e, oy = (H - (y1 - y0) * e) / 2 - y0 * e;
    return mol.a.map(function (p) { return [ox + p[0] * e, oy + p[1] * e]; });
  }
  function ligacao(pai, A, B, ordem, cor, larg, r) {
    var dx = B[0] - A[0], dy = B[1] - A[1], n = Math.sqrt(dx * dx + dy * dy), ux = dx / n, uy = dy / n, ox = -uy * 9, oy = ux * 9;
    var g = el("g", {}, pai), offs = ordem === 1 ? [0] : ordem === 2 ? [-0.6, 0.6] : [-1, 0, 1];
    offs.forEach(function (k) {
      el("line", { x1: A[0] + ux * (r || 0) + ox * k, y1: A[1] + uy * (r || 0) + oy * k, x2: B[0] - ux * (r || 0) + ox * k, y2: B[1] - uy * (r || 0) + oy * k,
                   stroke: cor, "stroke-width": larg, "stroke-linecap": "round" }, g);
    });
    return g;
  }

  /* ---------------- og-classifica ---------------- */
  var CLASSE = [null, ["P", "#8C7BEA", "primário"], ["S", "#14A863", "secundário"], ["T", "#E08A00", "terciário"], ["Q", "#E5533D", "quaternário"]];
  function montaCla(box) {
    var W = +box.dataset.w || 900, H = +box.dataset.h || 460, mol = MOL[box.dataset.mol || "isoctano"];
    var svg = svgDe(box, W, H), Wm = W - 280;
    var P = geom(mol, Wm, H);
    var sim = mol.s || mol.a.map(function () { return "C"; });
    var viz = mol.a.map(function () { return []; });
    var gl = el("g", {}, svg), ligs = [];
    mol.l.forEach(function (e) {
      var g = ligacao(gl, P[e[0]], P[e[1]], e[2] || 1, "#8C84A8", 7);
      ligs.push({ g: g, e: e });
      if (sim[e[0]] === "C" && sim[e[1]] === "C") { viz[e[0]].push(ligs.length - 1); viz[e[1]].push(ligs.length - 1); }
    });
    var ats = P.map(function (p, i) {
      var g = el("g", { transform: "translate(" + p[0] + " " + p[1] + ")" }, svg);
      var c = el("circle", { r: 30, fill: sim[i] === "O" ? COR_O : "#fff", stroke: sim[i] === "O" ? "#fff" : "#8C84A8", "stroke-width": 4 }, g);
      var tx = txt(g, sim[i] === "O" ? "OH" : "C", { y: 10, "text-anchor": "middle", "font-family": TITULO, "font-weight": 800, "font-size": sim[i] === "O" ? 24 : 28, fill: sim[i] === "O" ? "#fff" : CARV });
      return { g: g, c: c, t: tx, p: p };
    });
    var ordem = []; sim.forEach(function (s, i) { if (s === "C") ordem.push(i); });
    var gc = el("g", { transform: "translate(" + (W - 250) + " " + (H / 2 - 110) + ")" }, svg), linhas = [];
    for (var k = 1; k <= 4; k++) {
      var y = (k - 1) * 58;
      el("circle", { cx: 20, cy: y, r: 20, fill: CLASSE[k][1] }, gc);
      txt(gc, CLASSE[k][0], { x: 20, y: y + 8, "text-anchor": "middle", "font-family": TITULO, "font-weight": 800, "font-size": 22, fill: "#fff" });
      linhas.push(txt(gc, "", { x: 52, y: y + 9, "font-family": FONTE, "font-weight": 700, "font-size": 26, fill: CARV }));
    }
    box._S = { ligs: ligs, ats: ats, viz: viz, ordem: ordem, linhas: linhas };
  }
  function quadroCla(S, t) {
    var passo = 1.3, ini = 0.6, cont = [0, 0, 0, 0, 0];
    S.ligs.forEach(function (l) { l.g.querySelectorAll("line").forEach(function (x) { x.setAttribute("stroke", "#8C84A8"); }); });
    S.ordem.forEach(function (i, j) {
      var a = S.ats[i], t0 = ini + j * passo, n = S.viz[i].length;
      var vib = Math.sin(t * 2 + i) * 1.2;
      a.g.setAttribute("transform", "translate(" + (a.p[0] + vib) + " " + (a.p[1] - vib) + ")");
      if (t >= t0 && t < t0 + passo) S.viz[i].forEach(function (k) { S.ligs[k].g.querySelectorAll("line").forEach(function (x) { x.setAttribute("stroke", "#FFD10C"); }); });
      if (t >= t0 + passo * 0.6 && n >= 1) {
        a.c.setAttribute("fill", CLASSE[n][1]); a.c.setAttribute("stroke", "#fff");
        a.t.textContent = CLASSE[n][0]; a.t.setAttribute("fill", "#fff");
        cont[n]++;
      } else { a.c.setAttribute("fill", "#fff"); a.c.setAttribute("stroke", "#8C84A8"); a.t.textContent = "C"; a.t.setAttribute("fill", CARV); }
    });
    for (var k = 1; k <= 4; k++) S.linhas[k - 1].textContent = cont[k] + " " + CLASSE[k][2] + (cont[k] === 1 ? "" : "s");
  }
  registra("og-classifica", montaCla, quadroCla, 60);

  /* ---------------- og-linhas ---------------- */
  function dirsH(P, i, mol) {
    var usados = [], soma = 0;
    mol.l.forEach(function (e) {
      if (e[0] === i || e[1] === i) {
        var j = e[0] === i ? e[1] : e[0];
        usados.push(Math.atan2(P[j][1] - P[i][1], P[j][0] - P[i][0])); soma += e[2] || 1;
      }
    });
    var falta = 4 - soma, out = [];
    for (var k = 0; k < falta; k++) {
      var melhor = 0, mv = -1;
      for (var a = 0; a < 360; a += 15) {
        var r = a * Math.PI / 180, d = 9;
        usados.concat(out).forEach(function (u) { var x = Math.abs(((r - u) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI); d = Math.min(d, x); });
        if (d > mv + 1e-6) { mv = d; melhor = r; }
      }
      out.push(melhor);
    }
    return out;
  }
  function montaLin(box) {
    var W = +box.dataset.w || 900, H = +box.dataset.h || 460, mol = MOL[box.dataset.mol || "isopentano"];
    var svg = svgDe(box, W, H), P = geom(mol, W, H, +box.dataset.esc || 0);
    var gH = el("g", {}, svg), gl = el("g", {}, svg), gC = el("g", {}, svg), hs = [];
    P.forEach(function (p, i) {
      dirsH(P, i, mol).forEach(function (r) {
        var q = [p[0] + Math.cos(r) * 62, p[1] + Math.sin(r) * 62];
        var g = el("g", {}, gH);
        el("line", { x1: p[0] + Math.cos(r) * 22, y1: p[1] + Math.sin(r) * 22, x2: q[0] - Math.cos(r) * 14, y2: q[1] - Math.sin(r) * 14, stroke: "#B9B0E6", "stroke-width": 4, "stroke-linecap": "round" }, g);
        txt(g, "H", { x: q[0], y: q[1] + 9, "text-anchor": "middle", "font-family": TITULO, "font-weight": 800, "font-size": 26, fill: TITROXO });
        hs.push(g);
      });
    });
    mol.l.forEach(function (e) { ligacao(gl, P[e[0]], P[e[1]], e[2] || 1, CARV, 6); });
    var cs = P.map(function (p) {
      var g = el("g", { transform: "translate(" + p[0] + " " + p[1] + ")" }, gC);
      el("circle", { r: 22, fill: "#fff" }, g);
      txt(g, "C", { y: 10, "text-anchor": "middle", "font-family": TITULO, "font-weight": 800, "font-size": 30, fill: CARV });
      return g;
    });
    var leg = txt(svg, "", { x: W / 2, y: H - 10, "text-anchor": "middle", "font-family": TITULO, "font-weight": 800, "font-size": 30, fill: TITROXO });
    box._S = { hs: hs, cs: cs, leg: leg, inv: box.dataset.inverte === "1" };
  }
  function quadroLin(S, t) {
    if (S.inv) t = Math.max(0, 9 - t);
    var a = suave((t - 2.5) / 2), b = suave((t - 5.5) / 2);
    S.hs.forEach(function (g) { g.setAttribute("opacity", 1 - a); });
    S.cs.forEach(function (g, i) {
      var tr = g.getAttribute("transform").split(" scale")[0];
      g.setAttribute("transform", tr + " scale(" + (1 - b * 0.999) + ")");
    });
    S.leg.textContent = S.inv ? (t > 6.5 ? "fórmula de linhas" : t > 4 ? "cada vértice e cada ponta é um C…" : "…e os H completam 4 ligações") :
      (t < 4 ? "fórmula estrutural plana" : t < 6.5 ? "sem os H…" : "fórmula de linhas");
  }
  registra("og-linhas", montaLin, quadroLin, 9);

  /* ---------------- og-numera ---------------- */
  function montaNum(box) {
    var W = +box.dataset.w || 900, H = +box.dataset.h || 460, mol = MOL[box.dataset.mol || "metilheptano"];
    var svg = svgDe(box, W, H), P = geom(mol, W, H - 90);
    var gl = el("g", {}, svg);
    mol.l.forEach(function (e) {
      var naCad = mol.cadeia.indexOf(e[0]) >= 0 && mol.cadeia.indexOf(e[1]) >= 0;
      ligacao(gl, P[e[0]], P[e[1]], e[2] || 1, naCad ? CARV : "#8C84A8", naCad ? 8 : 6);
    });
    var n = mol.cadeia.length, esq = [], dir = [];
    mol.cadeia.forEach(function (i, k) {
      var p = P[i], baixo = mol.a[i][1] > 0.25;
      mol.l.forEach(function (e) { // ramificação do mesmo lado: o número vai para o outro
        var j = e[0] === i ? e[1] : e[1] === i ? e[0] : -1;
        if (j >= 0 && mol.cadeia.indexOf(j) < 0 && ((mol.a[j][1] > mol.a[i][1]) === baixo)) baixo = !baixo;
      });
      var y1 = p[1] + (baixo ? 46 : -26), y2 = p[1] + (baixo ? 80 : -60);
      esq.push(txt(svg, String(k + 1), { x: p[0], y: y1, "text-anchor": "middle", "font-family": TITULO, "font-weight": 800, "font-size": 30, fill: CINZA, opacity: 0 }));
      dir.push(txt(svg, String(n - k), { x: p[0], y: y2, "text-anchor": "middle", "font-family": TITULO, "font-weight": 800, "font-size": 30, fill: ROXO, opacity: 0 }));
    });
    mol.a.forEach(function (p, i) { el("circle", { cx: P[i][0], cy: P[i][1], r: 7, fill: mol.cadeia.indexOf(i) >= 0 ? CARV : "#8C84A8" }, svg); });
    var lE = txt(svg, "pela esquerda: " + mol.esq, { x: 20, y: H - 50, "font-family": FONTE, "font-weight": 700, "font-size": 28, fill: "#6E6A80", opacity: 0 });
    var lD = txt(svg, "pela direita: " + mol.dir, { x: 20, y: H - 12, "font-family": FONTE, "font-weight": 700, "font-size": 28, fill: ROXO, opacity: 0 });
    var nome = txt(svg, mol.nome, { x: W - 10, y: H - 12, "text-anchor": "end", "font-family": TITULO, "font-weight": 800, "font-size": 36, fill: TITROXO, opacity: 0 });
    box._S = { esq: esq, dir: dir, lE: lE, lD: lD, nome: nome, vence: mol.vence, n: n };
  }
  function quadroNum(S, t) {
    var n = S.n, d = 0.45, t2 = 1 + n * d + 1;
    S.esq.forEach(function (e, k) { e.setAttribute("opacity", suave((t - 0.8 - k * d) / 0.3)); });
    S.dir.forEach(function (e, k) { e.setAttribute("opacity", suave((t - t2 - (n - 1 - k) * d) / 0.3)); });
    S.lE.setAttribute("opacity", suave((t - (1 + n * d)) / 0.4));
    S.lD.setAttribute("opacity", suave((t - (t2 + n * d)) / 0.4));
    var fim = suave((t - (t2 + n * d + 1.2)) / 1);
    var perde = S.vence === "dir" ? [S.esq, S.lE] : [S.dir, S.lD];
    perde[0].forEach(function (e) { e.setAttribute("opacity", Math.min(+e.getAttribute("opacity"), 1 - fim * 0.85)); });
    perde[1].setAttribute("opacity", Math.min(+perde[1].getAttribute("opacity"), 1 - fim * 0.7));
    S.nome.setAttribute("opacity", fim);
  }
  registra("og-numera", montaNum, quadroNum, 30);
})();
