/* Animações de Probabilidade do PISM III (Matemática): Probabilidade (5.4) e Probabilidade condicional (5.5).
   Mesma fábrica "laco" de animacoes-estatistica.js (PISM II); nomes com o prefixo pb3- para não colidir.
   Regra: só se movem na tela aberta e depois que a figura aparece; ao sair da tela, o motor chama zera.
   Cada figura se monta uma vez e fica parada mostrando o conteúdo (nada de apagar e redesenhar em laço).
   Com prefers-reduced-motion, cada figura aparece direto no quadro final.
   - pb3-dados: os 36 pares (dado azul, dado vermelho) entram linha a linha; depois acendem os favoráveis.
       data-modo="soma7" (padrão): os 6 pares de soma 7, na diagonal; data-modo="nenhum6": os 25 pares sem 6 ficam
       claros e os 11 com pelo menos um 6 acendem (o contrário de "pelo menos um" é "nenhum").
   - pb3-frequencia: a frequência relativa da face 6 em 6000 lançamentos simulados se desenha e se firma perto de 1/6.
   - pb3-complementar: o espaço amostral, o evento A e o complementar pintado fora dele.
   - pb3-uniao: os 800 inscritos do intercâmbio; os círculos de inglês (380) e francês (260) se cruzam nos 140 das
       duas línguas, e a conta 380 + 260 − 140 = 500 aparece.
   - pb3-condicional: as 10 fichas do consórcio; com o aviso "saiu par", as ímpares apagam, os pares viram o novo
       total e acendem 6, 8 e 10 (3 em 5).
   - pb3-arvore: a urna com 3 vermelhas e 2 azuis, duas retiradas; os galhos se desenham com a probabilidade de cada
       momento e os caminhos com cores diferentes (VA e AV) acendem. data-modo="sem" (padrão: sem reposição, 3/5 · 2/4)
       ou "com" (com reposição, 3/5 · 3/5, independentes).
   - pb3-moedas: as 8 sequências de três lançamentos de uma moeda entram uma a uma; CCK, CKC e KCC acendem (3/8). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#2F6BFF", forte: "#1E4FD8", clara: "#E8F0FF", media: "#CFE0FF", roxo: "#6551D1", titulo: "#3F2FA0",
              lilas: "#F1EEFD", linha: "#BFB6E6", amarelo: "#FFD10C", creme: "#FFF4C2", carvao: "#292B2C", cinza: "#5E5A70",
              vermelho: "#C2384F", verde: "#1F9D62", teal: "#0F8B8D", ouro: "#E0A800", branco: "#FFFFFF" };

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": "800", "font-size": "26", fill: COR.titulo }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function reduz() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function suave(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function tela(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE, "aria-hidden": "true" }, box);
  }

  /* Fábrica: monta(box) devolve o estado; desenha(estado, t em segundos); fim = instante mostrado parado. */
  function laco(nome, monta, desenha, fim) {
    window.QuarksAnimacoes[nome] = {
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, fim); },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, fim); },
      roda: function (box) {
        var e = box._estado = monta(box);
        if (reduz()) { desenha(e, fim); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var t = (agora - t0) / 1000;
          desenha(e, Math.min(t, fim));
          if (t < fim) requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      }
    };
  }

  /* ---------- 1. Os 36 pares de dois dados ---------- */
  laco("pb3-dados", function (box) {
    var modo = box.getAttribute("data-modo") || "soma7";
    var W = 640, H = 650, svg = tela(box, W, H), x0 = 92, y0 = 86, L = 84, cel = [];
    txt(svg, x0 + 3 * L, 30, "dado vermelho", { "text-anchor": "middle", "font-size": "24", fill: COR.vermelho });
    txt(svg, 26, y0 + 3 * L, "dado azul", { "text-anchor": "middle", "font-size": "24", fill: COR.forte, transform: "rotate(-90 26 " + (y0 + 3 * L) + ")" });
    for (var k = 0; k < 6; k++) {
      txt(svg, x0 + k * L + L / 2, y0 - 16, String(k + 1), { "text-anchor": "middle", "font-size": "26", fill: COR.vermelho });
      txt(svg, x0 - 18, y0 + k * L + L / 2 + 9, String(k + 1), { "text-anchor": "middle", "font-size": "26", fill: COR.forte });
    }
    for (var a = 1; a <= 6; a++) for (var b = 1; b <= 6; b++) {
      var g = el("g", { opacity: 0 }, svg);
      var r = el("rect", { x: x0 + (b - 1) * L + 3, y: y0 + (a - 1) * L + 3, width: L - 6, height: L - 6, rx: 12, fill: COR.clara, stroke: COR.media, "stroke-width": "2" }, g);
      var t = txt(g, x0 + (b - 1) * L + L / 2, y0 + (a - 1) * L + L / 2 + 8, "(" + a + ", " + b + ")", { "text-anchor": "middle", "font-size": "21", fill: COR.carvao, "font-weight": "700" });
      var fav = modo === "nenhum6" ? (a === 6 || b === 6) : (a + b === 7);
      cel.push({ g: g, r: r, t: t, linha: a - 1, fav: fav });
    }
    var rot = txt(svg, x0 + 3 * L, H - 10, modo === "nenhum6" ? "com pelo menos um 6: 36 − 25 = 11" : "soma 7: 6 dos 36 pares", { "text-anchor": "middle", "font-size": "28", fill: COR.titulo, opacity: 0 });
    return { cel: cel, rot: rot, modo: modo };
  }, function (e, t) {
    e.cel.forEach(function (c, i) {
      c.g.setAttribute("opacity", suave((t - 0.3 - c.linha * 0.45) / 0.5));
      var p = suave((t - 3.6) / 0.8);
      if (c.fav) {
        c.r.setAttribute("fill", p > 0.5 ? COR.amarelo : COR.clara);
        c.r.setAttribute("stroke", p > 0.5 ? COR.ouro : COR.media);
      } else if (e.modo === "nenhum6") {
        c.g.setAttribute("opacity", Math.min(+c.g.getAttribute("opacity"), 1 - 0.55 * p));
      }
    });
    e.rot.setAttribute("opacity", suave((t - 4.4) / 0.6));
  }, 5.2);

  /* ---------- 2. Frequência relativa da face 6 ---------- */
  laco("pb3-frequencia", function (box) {
    var W = 820, H = 430, svg = tela(box, W, H), x0 = 80, y0 = 360, larg = 700, alt = 300, N = 6000;
    var semente = 7, seis = 0, pts = [];
    function aleat() { semente = (semente * 1103515245 + 12345) % 2147483648; return semente / 2147483648; }
    for (var n = 1; n <= N; n++) {
      if (Math.floor(aleat() * 6) === 5) seis++;
      if (n <= 60 || n % 20 === 0) pts.push([n, seis / n]);
    }
    var vmax = 0.5;
    function X(n) { return x0 + larg * Math.log(n) / Math.log(N); }
    function Y(v) { return y0 - alt * v / vmax; }
    [0, 0.1, 0.2, 0.3, 0.4, 0.5].forEach(function (v) {
      el("line", { x1: x0, y1: Y(v), x2: x0 + larg, y2: Y(v), stroke: v ? "#E6E3F2" : COR.carvao, "stroke-width": v ? 2 : 3 }, svg);
      txt(svg, x0 - 12, Y(v) + 8, String(v).replace(".", ","), { "text-anchor": "end", "font-size": "22", fill: COR.cinza, "font-weight": "700" });
    });
    [1, 10, 100, 1000, 6000].forEach(function (n) {
      txt(svg, X(n), y0 + 32, String(n), { "text-anchor": "middle", "font-size": "22", fill: COR.cinza, "font-weight": "700" });
    });
    txt(svg, x0 + larg / 2, H - 4, "lançamentos (escala que estica o começo)", { "text-anchor": "middle", "font-size": "20", fill: COR.cinza, "font-weight": "700" });
    txt(svg, x0 - 70, 24, "frequência relativa da face 6", { "font-size": "20", fill: COR.cinza, "font-weight": "700" });
    var ref = el("line", { x1: x0, y1: Y(1 / 6), x2: x0 + larg, y2: Y(1 / 6), stroke: COR.ouro, "stroke-width": "3", "stroke-dasharray": "12 9", opacity: 0 }, svg);
    var rref = txt(svg, x0 + larg - 4, Y(1 / 6) - 12, "1/6 ≈ 0,167", { "text-anchor": "end", "font-size": "24", fill: COR.ouro, opacity: 0 });
    var d = pts.map(function (p, i) { return (i ? "L" : "M") + X(p[0]).toFixed(1) + " " + Y(p[1]).toFixed(1); }).join(" ");
    var linha = el("path", { d: d, fill: "none", stroke: COR.d, "stroke-width": "4", "stroke-linejoin": "round" }, svg);
    var comp = linha.getTotalLength ? linha.getTotalLength() : 3000;
    linha.setAttribute("stroke-dasharray", comp + " " + comp);
    return { linha: linha, comp: comp, ref: ref, rref: rref };
  }, function (e, t) {
    e.linha.setAttribute("stroke-dashoffset", (e.comp * (1 - suave((t - 0.3) / 5))).toFixed(1));
    var p = suave((t - 5.4) / 0.7);
    e.ref.setAttribute("opacity", p); e.rref.setAttribute("opacity", p);
  }, 6.4);

  /* ---------- 3. Evento complementar ---------- */
  laco("pb3-complementar", function (box) {
    var W = 620, H = 400, svg = tela(box, W, H);
    var fora = el("rect", { x: 20, y: 40, width: 580, height: 330, rx: 26, fill: COR.branco, stroke: COR.titulo, "stroke-width": "4" }, svg);
    txt(svg, 44, 84, "Ω", { "font-size": "40", fill: COR.titulo });
    var circ = el("circle", { cx: 300, cy: 205, r: 0, fill: COR.media, stroke: COR.forte, "stroke-width": "4" }, svg);
    var rA = txt(svg, 300, 218, "A", { "text-anchor": "middle", "font-size": "44", fill: COR.forte, opacity: 0 });
    var rAb = txt(svg, 520, 330, "Ā", { "text-anchor": "middle", "font-size": "44", fill: COR.carvao, opacity: 0 });
    var conta = txt(svg, W / 2, 26, "P(A) + P(Ā) = 1", { "text-anchor": "middle", "font-size": "28", fill: COR.titulo, opacity: 0 });
    return { fora: fora, circ: circ, rA: rA, rAb: rAb, conta: conta };
  }, function (e, t) {
    e.circ.setAttribute("r", (110 * suave((t - 0.3) / 1)).toFixed(1));
    e.rA.setAttribute("opacity", suave((t - 1.2) / 0.5));
    var p = suave((t - 2) / 1);
    e.fora.setAttribute("fill", p > 0.5 ? COR.creme : COR.branco);
    e.rAb.setAttribute("opacity", p);
    e.conta.setAttribute("opacity", suave((t - 3.2) / 0.6));
  }, 4);

  /* ---------- 4. União: inglês ou francês ---------- */
  laco("pb3-uniao", function (box) {
    var W = 700, H = 440, svg = tela(box, W, H);
    el("rect", { x: 10, y: 30, width: 680, height: 330, rx: 26, fill: COR.branco, stroke: COR.titulo, "stroke-width": "4" }, svg);
    txt(svg, 34, 74, "800 inscritos", { "font-size": "24", fill: COR.titulo });
    var cI = el("circle", { cx: 270, cy: 210, r: 120, fill: COR.d, "fill-opacity": "0.18", stroke: COR.forte, "stroke-width": "4", opacity: 0 }, svg);
    var cF = el("circle", { cx: 430, cy: 210, r: 120, fill: COR.vermelho, "fill-opacity": "0.15", stroke: COR.vermelho, "stroke-width": "4", opacity: 0 }, svg);
    var tI = txt(svg, 88, 150, "I: 380", { "text-anchor": "middle", "font-size": "26", fill: COR.forte, opacity: 0 });
    var tF = txt(svg, 615, 120, "Fr: 260", { "text-anchor": "middle", "font-size": "26", fill: COR.vermelho, opacity: 0 });
    var n1 = txt(svg, 215, 222, "240", { "text-anchor": "middle", "font-size": "34", fill: COR.carvao, opacity: 0 });
    var n2 = txt(svg, 350, 222, "140", { "text-anchor": "middle", "font-size": "34", fill: COR.titulo, opacity: 0 });
    var n3 = txt(svg, 485, 222, "120", { "text-anchor": "middle", "font-size": "34", fill: COR.carvao, opacity: 0 });
    var n4 = txt(svg, 620, 340, "300", { "text-anchor": "middle", "font-size": "28", fill: COR.cinza, opacity: 0 });
    var conta = txt(svg, W / 2, 410, "n(I ∪ Fr) = 380 + 260 − 140 = 500", { "text-anchor": "middle", "font-size": "30", fill: COR.titulo, opacity: 0 });
    return { cI: cI, cF: cF, tI: tI, tF: tF, n: [n1, n2, n3, n4], conta: conta };
  }, function (e, t) {
    var a = suave((t - 0.3) / 0.8), b = suave((t - 1.2) / 0.8);
    e.cI.setAttribute("opacity", a); e.tI.setAttribute("opacity", a);
    e.cF.setAttribute("opacity", b); e.tF.setAttribute("opacity", b);
    e.cI.setAttribute("cx", (220 + 50 * a).toFixed(1));
    e.cF.setAttribute("cx", (480 - 50 * b).toFixed(1));
    e.n.forEach(function (n, i) { n.setAttribute("opacity", suave((t - 2.2 - i * 0.5) / 0.5)); });
    e.conta.setAttribute("opacity", suave((t - 4.6) / 0.6));
  }, 5.4);

  /* ---------- 5. Condicional: as 10 fichas ---------- */
  laco("pb3-condicional", function (box) {
    var W = 820, H = 330, svg = tela(box, W, H), fichas = [];
    for (var i = 1; i <= 10; i++) {
      var cx = 60 + ((i - 1) % 5) * 175, cy = 70 + Math.floor((i - 1) / 5) * 120;
      var g = el("g", {}, svg);
      var c = el("circle", { cx: cx, cy: cy, r: 46, fill: COR.clara, stroke: COR.forte, "stroke-width": "3" }, g);
      txt(g, cx, cy + 12, String(i), { "text-anchor": "middle", "font-size": "36", fill: COR.carvao });
      fichas.push({ g: g, c: c, n: i });
    }
    var aviso = txt(svg, W / 2, 300, "saiu par: o novo total são 5 fichas; maiores que 4: 6, 8 e 10", { "text-anchor": "middle", "font-size": "26", fill: COR.titulo, opacity: 0 });
    return { fichas: fichas, aviso: aviso };
  }, function (e, t) {
    var p = suave((t - 1) / 0.9), q = suave((t - 2.6) / 0.8);
    e.fichas.forEach(function (f) {
      if (f.n % 2) f.g.setAttribute("opacity", (1 - 0.8 * p).toFixed(2));
      else {
        f.g.setAttribute("opacity", 1);
        var ganha = f.n > 4 && q > 0.5;
        f.c.setAttribute("fill", ganha ? COR.amarelo : (p > 0.5 ? COR.media : COR.clara));
        f.c.setAttribute("stroke", ganha ? COR.ouro : COR.forte);
      }
    });
    e.aviso.setAttribute("opacity", suave((t - 3.4) / 0.6));
  }, 4.2);

  /* ---------- 6. Árvore da urna (3 vermelhas e 2 azuis) ---------- */
  laco("pb3-arvore", function (box) {
    var com = box.getAttribute("data-modo") === "com";
    var W = 860, H = 480, svg = tela(box, W, H), gal = [], fol = [];
    var raiz = [60, 235], n1 = [[330, 120], [330, 350]], cor1 = ["V", "A"];
    var p1 = ["3/5", "2/5"];
    var p2 = com ? [["3/5", "2/5"], ["3/5", "2/5"]] : [["2/4", "2/4"], ["3/4", "1/4"]];
    var prod = com ? ["9/25", "6/25", "6/25", "4/25"] : ["6/20", "6/20", "6/20", "2/20"];
    var fundo = el("g", {}, svg); /* os galhos ficam atrás das bolas */
    el("circle", { cx: raiz[0], cy: raiz[1], r: 12, fill: COR.titulo }, svg);
    function galho(a, b, rot, cor) {
      var l = el("line", { x1: a[0], y1: a[1], x2: a[0], y2: a[1], stroke: COR.linha, "stroke-width": "5", "stroke-linecap": "round" }, fundo);
      var mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 - 14;
      var r = txt(svg, mx, my, rot, { "text-anchor": "middle", "font-size": "26", fill: COR.carvao, opacity: 0 });
      var bola = el("circle", { cx: b[0], cy: b[1], r: 22, fill: cor === "V" ? COR.vermelho : COR.d, opacity: 0 }, svg);
      var letra = txt(svg, b[0], b[1] + 9, cor, { "text-anchor": "middle", "font-size": "24", fill: COR.branco, opacity: 0 });
      gal.push({ l: l, a: a, b: b, r: r, bola: bola, letra: letra });
    }
    galho(raiz, n1[0], p1[0], "V");
    galho(raiz, n1[1], p1[1], "A");
    var k = 0;
    for (var i = 0; i < 2; i++) for (var j = 0; j < 2; j++) {
      var b = [620, (i ? 290 : 60) + j * 120];
      galho(n1[i], b, p2[i][j], cor1[j]);
      var dif = cor1[i] !== cor1[j];
      var f = txt(svg, 680, b[1] + 9, cor1[i] + cor1[j] + ": " + prod[k], { "font-size": "28", fill: dif ? COR.titulo : COR.cinza, opacity: 0 });
      fol.push({ f: f, dif: dif });
      k++;
    }
    var fim = txt(svg, 20, 462, com ? "com reposição: a 2ª retirada não depende da 1ª" : "sem reposição: cores diferentes = 6/20 + 6/20 = 3/5", { "font-size": "26", fill: COR.titulo, opacity: 0 });
    return { gal: gal, fol: fol, fim: fim };
  }, function (e, t) {
    e.gal.forEach(function (g, i) {
      var p = suave((t - 0.3 - (i < 2 ? 0 : 1.4) - (i % 2) * 0.3) / 0.8);
      g.l.setAttribute("x2", (g.a[0] + (g.b[0] - g.a[0]) * p).toFixed(1));
      g.l.setAttribute("y2", (g.a[1] + (g.b[1] - g.a[1]) * p).toFixed(1));
      var q = p >= 1 ? 1 : 0;
      g.bola.setAttribute("opacity", q); g.letra.setAttribute("opacity", q);
      g.r.setAttribute("opacity", suave((p - 0.5) / 0.5));
    });
    e.fol.forEach(function (f, i) {
      var p = suave((t - 3.4 - i * 0.4) / 0.5);
      f.f.setAttribute("opacity", p);
      if (f.dif) f.f.setAttribute("fill", t > 5.4 ? COR.forte : COR.titulo);
    });
    e.fim.setAttribute("opacity", suave((t - 5.4) / 0.6));
  }, 6.2);

  /* ---------- 7. Três lançamentos de uma moeda ---------- */
  laco("pb3-moedas", function (box) {
    var W = 560, H = 560, svg = tela(box, W, H), linhas = [];
    var seqs = ["CCC", "CCK", "CKC", "CKK", "KCC", "KCK", "KKC", "KKK"];
    seqs.forEach(function (s, i) {
      var g = el("g", { opacity: 0 }, svg), y = 40 + i * 62;
      var fundo = el("rect", { x: 20, y: y - 28, width: 520, height: 54, rx: 14, fill: COR.branco, stroke: COR.linha, "stroke-width": "2" }, g);
      for (var k = 0; k < 3; k++) {
        var cara = s[k] === "C";
        el("circle", { cx: 80 + k * 80, cy: y - 1, r: 22, fill: cara ? COR.ouro : COR.media, stroke: COR.carvao, "stroke-width": "2" }, g);
        txt(g, 80 + k * 80, y + 8, s[k], { "text-anchor": "middle", "font-size": "24", fill: COR.carvao });
      }
      var duas = (s.match(/C/g) || []).length === 2;
      var r = txt(g, 470, y + 9, "1/8", { "text-anchor": "middle", "font-size": "26", fill: COR.cinza });
      linhas.push({ g: g, fundo: fundo, duas: duas });
    });
    return { linhas: linhas };
  }, function (e, t) {
    var p = suave((t - 4) / 0.8);
    e.linhas.forEach(function (l, i) {
      l.g.setAttribute("opacity", suave((t - 0.3 - i * 0.4) / 0.5));
      if (l.duas) { l.fundo.setAttribute("fill", p > 0.5 ? COR.creme : COR.branco); l.fundo.setAttribute("stroke", p > 0.5 ? COR.ouro : COR.linha); }
    });
  }, 5);
})();
