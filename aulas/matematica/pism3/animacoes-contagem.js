/* Animações de Contagem do PISM III (Matemática): Princípio fundamental, Permutações, Arranjos e combinações.
   Mesma fábrica "laco" de animacoes-pg.js (PISM II); nomes com o prefixo ct3- para não colidir.
   Regra: só se movem na tela aberta e depois que a figura aparece (data-anima-passo); ao sair da tela, o motor chama zera.
   Cada animação toca uma vez e fica parada no quadro final (nada pisca). Com prefers-reduced-motion, fica direto no quadro final.
   - ct3-arvore: árvore dos lanches de Bia: 3 sanduíches, cada um abre os mesmos 2 sucos; as 6 pontas aparecem e o 3 · 2 = 6.
   - ct3-casas: senha de 4 dígitos: as 4 casas se enchem, primeiro com 10, 10, 10, 10 e depois com 10, 9, 8, 7.
   - ct3-venn: pesquisa dos aplicativos: a intersecção 40 aparece primeiro, depois só A (42) e só B (24); total 106.
   - ct3-fila: as 6 filas de A, B e C: as fichas trocam de lugar e cada ordem nova vai para a lista.
   - ct3-blocos: os livros de exatas (5) e de humanas (3) em dois blocos; os blocos trocam de lugar (2!) e os livros mexem por dentro.
   - ct3-bala: BA1LA2 e BA2LA1: apagar os números junta as duas filas numa só palavra, BALA (divide por 2!).
   - ct3-malha: caminho mínimo de A até B na malha 3 por 2, desenhado passo a passo (D, C, D, D, C), e a palavra DCDDC.
   - ct3-troca: o teste da troca: 246 vira 426 (outro número: arranjo); vermelho + azul vira azul + vermelho (mesma cor: combinação).
   - ct3-octogono: no octógono, os 8 lados e depois as 20 diagonais se desenham; de cada vértice saem 5.
   - ct3-paralelas: 4 pontos em r e 3 em s; triângulos aparecem um a um, e um trio alinhado em r fica riscado. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#2F6BFF", forte: "#1E4FD8", clara: "#E8F0FF", media: "#CFE0FF", roxo: "#6551D1", titulo: "#3F2FA0",
              lilas: "#F1EEFD", linha: "#BFB6E6", amarelo: "#FFD10C", creme: "#FFF4C2", carvao: "#292B2C", cinza: "#5E5A70",
              vermelho: "#C2384F", verde: "#1F9D62", eixo: "#7F7A99", grade: "#ECE8FB", branco: "#FFFFFF" };

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": "800", "font-size": "30", fill: COR.titulo }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function reduz() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function suave(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function tela(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE, "aria-hidden": "true" }, box);
  }
  function lerp(a, b, p) { return a + (b - a) * p; }

  /* Fábrica: monta(box) devolve o estado; desenha(estado, t em segundos); fim = instante mostrado parado (toca uma vez). */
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

  /* 1. Árvore dos lanches: 3 sanduíches × 2 sucos = 6 pontas. */
  laco("ct3-arvore", function (box) {
    var svg = tela(box, 820, 520), e = { g1: [], g2: [], fol: [] };
    var raiz = { x: 70, y: 260 };
    el("circle", { cx: raiz.x, cy: raiz.y, r: 12, fill: COR.d }, svg);
    var sand = ["frango", "queijo", "atum"], suco = ["laranja", "uva"];
    for (var i = 0; i < 3; i++) {
      var y1 = 90 + i * 170, x1 = 300;
      var l1 = el("line", { x1: raiz.x, y1: raiz.y, x2: raiz.x, y2: raiz.y, stroke: COR.forte, "stroke-width": "4", "stroke-linecap": "round" }, svg);
      var pos = [[x1 - 14, y1 - 14, "end"], [x1, y1 - 22, "middle"], [x1 - 14, y1 + 40, "end"]][i];
      var t1 = txt(svg, pos[0], pos[1], sand[i], { "text-anchor": pos[2], "font-size": "30", fill: COR.carvao, opacity: 0 });
      var c1 = el("circle", { cx: x1, cy: y1, r: 7, fill: COR.forte, opacity: 0 }, svg);
      e.g1.push({ l: l1, t: t1, c: c1, x: x1, y: y1 });
      for (var j = 0; j < 2; j++) {
        var y2 = y1 - 42 + j * 84, x2 = 560;
        var l2 = el("line", { x1: x1, y1: y1, x2: x1, y2: y1, stroke: COR.d, "stroke-width": "3", "stroke-linecap": "round" }, svg);
        var t2 = txt(svg, x2 + 12, y2 + 9, suco[j], { "font-size": "26", fill: COR.cinza, opacity: 0 });
        e.g2.push({ l: l2, t: t2, x0: x1, y0: y1, x: x2, y: y2 });
      }
    }
    e.tot = txt(svg, 40, 505, "3 · 2 = 6 lanches", { "font-size": "34", fill: COR.vermelho, opacity: 0 });
    return e;
  }, function (e, t) {
    e.g1.forEach(function (g, i) {
      var p = suave((t - 0.3 - i * 0.5) / 0.7);
      g.l.setAttribute("x2", lerp(70, g.x, p)); g.l.setAttribute("y2", lerp(260, g.y, p));
      g.t.setAttribute("opacity", p > 0.95 ? 1 : 0); g.c.setAttribute("opacity", p > 0.95 ? 1 : 0);
    });
    e.g2.forEach(function (g, k) {
      var p = suave((t - 2.0 - k * 0.45) / 0.6);
      g.l.setAttribute("x2", lerp(g.x0, g.x, p)); g.l.setAttribute("y2", lerp(g.y0, g.y, p));
      g.t.setAttribute("opacity", p > 0.95 ? 1 : 0);
    });
    e.tot.setAttribute("opacity", suave((t - 5.0) / 0.6));
  }, 6);

  /* 2. Casas da senha: com repetição 10·10·10·10; distintos 10·9·8·7. */
  laco("ct3-casas", function (box) {
    var svg = tela(box, 860, 430), e = { a: [], b: [] };
    function linha(y, rot, vals, arr, cor) {
      txt(svg, 0, y + 62, rot, { "font-size": "26", fill: COR.cinza });
      for (var i = 0; i < 4; i++) {
        var x = 190 + i * 130;
        el("rect", { x: x, y: y, width: 96, height: 96, rx: 16, fill: COR.branco, stroke: cor, "stroke-width": "4" }, svg);
        if (i < 3) txt(svg, x + 113, y + 60, "·", { "text-anchor": "middle", "font-size": "40", fill: COR.carvao });
        arr.push(txt(svg, x + 48, y + 64, String(vals[i]), { "text-anchor": "middle", "font-size": "44", fill: cor, opacity: 0 }));
      }
    }
    linha(30, "com repetição", [10, 10, 10, 10], e.a, COR.d);
    linha(230, "distintos", [10, 9, 8, 7], e.b, COR.vermelho);
    e.ra = txt(svg, 705, 92, "= 10 000", { "font-size": "34", fill: COR.d, opacity: 0 });
    e.rb = txt(svg, 705, 292, "= 5040", { "font-size": "34", fill: COR.vermelho, opacity: 0 });
    return e;
  }, function (e, t) {
    e.a.forEach(function (x, i) { x.setAttribute("opacity", suave((t - 0.3 - i * 0.5) / 0.4)); });
    e.ra.setAttribute("opacity", suave((t - 2.4) / 0.4));
    e.b.forEach(function (x, i) { x.setAttribute("opacity", suave((t - 3.2 - i * 0.6) / 0.4)); });
    e.rb.setAttribute("opacity", suave((t - 5.8) / 0.4));
  }, 6.4);

  /* 3. Diagrama de Venn: 42 | 40 | 24; total 106. */
  laco("ct3-venn", function (box) {
    var svg = tela(box, 760, 440), e = {};
    el("circle", { cx: 280, cy: 210, r: 170, fill: COR.clara, "fill-opacity": ".75", stroke: COR.d, "stroke-width": "4" }, svg);
    el("circle", { cx: 480, cy: 210, r: 170, fill: COR.creme, "fill-opacity": ".7", stroke: COR.roxo, "stroke-width": "4" }, svg);
    txt(svg, 170, 52, "A (82)", { "text-anchor": "middle", "font-size": "30", fill: COR.forte });
    txt(svg, 590, 52, "B (64)", { "text-anchor": "middle", "font-size": "30", fill: COR.roxo });
    e.m = txt(svg, 380, 225, "40", { "text-anchor": "middle", "font-size": "48", fill: COR.vermelho, opacity: 0 });
    e.a = txt(svg, 200, 225, "42", { "text-anchor": "middle", "font-size": "48", fill: COR.carvao, opacity: 0 });
    e.b = txt(svg, 565, 225, "24", { "text-anchor": "middle", "font-size": "48", fill: COR.carvao, opacity: 0 });
    e.ca = txt(svg, 200, 270, "82 − 40", { "text-anchor": "middle", "font-size": "24", fill: COR.cinza, opacity: 0 });
    e.cb = txt(svg, 565, 270, "64 − 40", { "text-anchor": "middle", "font-size": "24", fill: COR.cinza, opacity: 0 });
    e.tot = txt(svg, 380, 425, "42 + 40 + 24 = 106", { "text-anchor": "middle", "font-size": "34", fill: COR.vermelho, opacity: 0 });
    return e;
  }, function (e, t) {
    e.m.setAttribute("opacity", suave((t - 0.4) / 0.5));
    e.a.setAttribute("opacity", suave((t - 1.5) / 0.5)); e.ca.setAttribute("opacity", suave((t - 1.5) / 0.5));
    e.b.setAttribute("opacity", suave((t - 2.4) / 0.5)); e.cb.setAttribute("opacity", suave((t - 2.4) / 0.5));
    e.tot.setAttribute("opacity", suave((t - 3.4) / 0.5));
  }, 4.2);

  /* 4. As 6 filas de A, B e C. */
  laco("ct3-fila", function (box) {
    var svg = tela(box, 820, 470), e = { f: {}, lista: [] };
    var ordens = ["ABC", "ACB", "BAC", "BCA", "CAB", "CBA"];
    ["A", "B", "C"].forEach(function (l, i) {
      var g = el("g", {}, svg);
      el("rect", { x: -40, y: -40, width: 80, height: 80, rx: 18, fill: [COR.d, COR.roxo, COR.amarelo][i], stroke: COR.carvao, "stroke-width": "2" }, g);
      txt(g, 0, 14, l, { "text-anchor": "middle", "font-size": "42", fill: i === 2 ? COR.carvao : COR.branco });
      e.f[l] = g;
    });
    ["1º", "2º", "3º"].forEach(function (s, i) { txt(svg, 160 + i * 130, 175, s, { "text-anchor": "middle", "font-size": "24", fill: COR.cinza }); });
    ordens.forEach(function (o, k) {
      e.lista.push(txt(svg, 560 + (k % 2) * 130, 70 + Math.floor(k / 2) * 70, o, { "font-size": "40", fill: COR.forte, opacity: 0, "letter-spacing": "4" }));
    });
    e.ordens = ordens;
    e.tot = txt(svg, 410, 440, "3 · 2 · 1 = 3! = 6 filas", { "text-anchor": "middle", "font-size": "34", fill: COR.vermelho, opacity: 0 });
    return e;
  }, function (e, t) {
    var passo = 1.1, k = Math.min(5, Math.floor(t / passo)), p = suave((t - k * passo) / 0.6);
    var de = e.ordens[Math.max(0, k - 1)], para = e.ordens[k];
    ["A", "B", "C"].forEach(function (l) {
      var x = lerp(160 + de.indexOf(l) * 130, 160 + para.indexOf(l) * 130, k === 0 ? 1 : p);
      var y = 100 - (k === 0 ? 0 : Math.sin(Math.PI * p) * 30 * (de.indexOf(l) !== para.indexOf(l) ? 1 : 0));
      e.f[l].setAttribute("transform", "translate(" + x + "," + y + ")");
    });
    e.lista.forEach(function (s, i) { s.setAttribute("opacity", i < k || (i === k && p > 0.95) ? 1 : 0); });
    e.tot.setAttribute("opacity", suave((t - 6.8) / 0.5));
  }, 7.4);

  /* 5. Blocos de livros: exatas (5) e humanas (3); os blocos trocam de lugar. */
  laco("ct3-blocos", function (box) {
    var svg = tela(box, 860, 380), e = { ex: [], hu: [] };
    for (var i = 0; i < 5; i++) e.ex.push(el("rect", { width: 56, height: 170, rx: 8, fill: COR.d, stroke: COR.forte, "stroke-width": "3" }, svg));
    for (var j = 0; j < 3; j++) e.hu.push(el("rect", { width: 56, height: 150, rx: 8, fill: COR.amarelo, stroke: "#B8920A", "stroke-width": "3" }, svg));
    el("line", { x1: 20, y1: 250, x2: 840, y2: 250, stroke: COR.eixo, "stroke-width": "4" }, svg);
    e.r1 = txt(svg, 0, 320, "exatas: 5!", { "font-size": "28", fill: COR.forte });
    e.r2 = txt(svg, 0, 320, "humanas: 3!", { "font-size": "28", fill: "#8A6D00" });
    e.tot = txt(svg, 430, 370, "2! · 5! · 3! = 1440", { "text-anchor": "middle", "font-size": "34", fill: COR.vermelho, opacity: 0 });
    return e;
  }, function (e, t) {
    var p = suave((t - 2.0) / 1.4); // bloco de exatas vai para a direita
    var xEx = lerp(60, 60 + 3 * 66 + 40, p), xHu = lerp(60 + 5 * 66 + 40, 60, p);
    var mexe = suave((t - 0.6) / 0.8) * (1 - suave((t - 1.6) / 0.4)); // pulinho dentro do bloco
    e.ex.forEach(function (r, i) { r.setAttribute("x", xEx + i * 66); r.setAttribute("y", 80 - (i === 1 || i === 3 ? 26 * mexe : 0) - Math.sin(Math.PI * p) * 30); });
    e.hu.forEach(function (r, i) { r.setAttribute("x", xHu + i * 66); r.setAttribute("y", 100 + Math.sin(Math.PI * p) * 0 - (i === 0 ? 24 * mexe : 0)); });
    e.r1.setAttribute("x", xEx); e.r2.setAttribute("x", xHu);
    e.tot.setAttribute("opacity", suave((t - 3.8) / 0.5));
  }, 4.4);

  /* 6. BALA: duas filas com A numerados viram uma palavra só. */
  laco("ct3-bala", function (box) {
    var svg = tela(box, 820, 380), e = { sub: [] };
    function palavra(y, letras) {
      var g = el("g", {}, svg), subs = [];
      letras.forEach(function (l, i) {
        var x = 120 + i * 110;
        el("rect", { x: x - 44, y: y - 56, width: 88, height: 88, rx: 16, fill: l[0] === "A" ? COR.creme : COR.clara, stroke: COR.forte, "stroke-width": "3" }, g);
        txt(g, x - (l.length > 1 ? 8 : 0), y + 6, l[0], { "text-anchor": "middle", "font-size": "48", fill: COR.carvao });
        if (l.length > 1) subs.push(txt(g, x + 22, y + 24, l[1], { "text-anchor": "middle", "font-size": "26", fill: COR.vermelho }));
      });
      return { g: g, subs: subs };
    }
    e.p1 = palavra(90, ["B", "A1", "L", "A2"]);
    e.p2 = palavra(230, ["B", "A2", "L", "A1"]);
    e.seta = txt(svg, 640, 175, "→ BALA", { "font-size": "46", fill: COR.vermelho, opacity: 0 });
    e.nota = txt(svg, 640, 225, "conta 2 vezes", { "font-size": "26", fill: COR.cinza, opacity: 0 });
    return e;
  }, function (e, t) {
    var apaga = suave((t - 1.2) / 0.8), junta = suave((t - 2.4) / 1.0);
    e.p1.subs.concat(e.p2.subs).forEach(function (s) { s.setAttribute("opacity", 1 - apaga); });
    e.p1.g.setAttribute("transform", "translate(0," + (70 * junta) + ")");
    e.p2.g.setAttribute("transform", "translate(0," + (-70 * junta) + ")");
    e.p2.g.setAttribute("opacity", 1 - 0.85 * junta);
    e.seta.setAttribute("opacity", suave((t - 3.5) / 0.5)); e.nota.setAttribute("opacity", suave((t - 3.5) / 0.5));
  }, 4.2);

  /* 7. Caminho na malha 3 × 2: D, C, D, D, C. */
  laco("ct3-malha", function (box) {
    var svg = tela(box, 640, 440), e = {}, x0 = 80, y0 = 340, q = 120;
    for (var i = 0; i <= 3; i++) el("line", { x1: x0 + i * q, y1: y0, x2: x0 + i * q, y2: y0 - 2 * q, stroke: COR.linha, "stroke-width": "3" }, svg);
    for (var j = 0; j <= 2; j++) el("line", { x1: x0, y1: y0 - j * q, x2: x0 + 3 * q, y2: y0 - j * q, stroke: COR.linha, "stroke-width": "3" }, svg);
    el("circle", { cx: x0, cy: y0, r: 12, fill: COR.d }, svg); txt(svg, x0 - 40, y0 + 40, "A", { "font-size": "34", fill: COR.forte });
    el("circle", { cx: x0 + 3 * q, cy: y0 - 2 * q, r: 12, fill: COR.vermelho }, svg); txt(svg, x0 + 3 * q + 20, y0 - 2 * q - 18, "B", { "font-size": "34", fill: COR.vermelho });
    e.cam = el("polyline", { points: "", fill: "none", stroke: COR.vermelho, "stroke-width": "8", "stroke-linecap": "round", "stroke-linejoin": "round" }, svg);
    e.pal = txt(svg, 320, 420, "", { "text-anchor": "middle", "font-size": "38", fill: COR.vermelho, "letter-spacing": "6" });
    e.mov = ["D", "C", "D", "D", "C"]; e.x0 = x0; e.y0 = y0; e.q = q;
    return e;
  }, function (e, t) {
    var x = e.x0, y = e.y0, pts = [x + "," + y], pal = "";
    for (var k = 0; k < 5; k++) {
      var p = suave((t - 0.4 - k * 0.8) / 0.6);
      if (p <= 0) break;
      var nx = e.mov[k] === "D" ? x + e.q : x, ny = e.mov[k] === "C" ? y - e.q : y;
      pts.push(lerp(x, nx, p) + "," + lerp(y, ny, p));
      if (p > 0.95) pal += e.mov[k];
      x = nx; y = ny;
    }
    e.cam.setAttribute("points", pts.join(" "));
    e.pal.textContent = pal;
  }, 4.6);

  /* 8. Teste da troca. */
  laco("ct3-troca", function (box) {
    var svg = tela(box, 860, 420), e = { dig: [], cor: [] };
    txt(svg, 0, 40, "números", { "font-size": "26", fill: COR.cinza });
    ["2", "4", "6"].forEach(function (d, i) {
      var g = el("g", {}, svg);
      el("rect", { x: -40, y: -46, width: 80, height: 92, rx: 14, fill: COR.clara, stroke: COR.forte, "stroke-width": "3" }, g);
      txt(g, 0, 16, d, { "text-anchor": "middle", "font-size": "48", fill: COR.carvao });
      e.dig.push(g);
    });
    e.r1 = txt(svg, 470, 125, "outro número: arranjo", { "font-size": "30", fill: COR.vermelho, opacity: 0 });
    txt(svg, 0, 250, "cores", { "font-size": "26", fill: COR.cinza });
    [["#D62839", "vermelho"], ["#2F6BFF", "azul"]].forEach(function (c, i) {
      var g = el("g", {}, svg);
      el("circle", { cx: 0, cy: 0, r: 46, fill: c[0], "fill-opacity": ".85" }, g);
      e.cor.push(g);
    });
    e.mist = el("circle", { cx: 400, cy: 330, r: 46, fill: "#6551D1", opacity: 0 }, svg);
    e.r2 = txt(svg, 470, 342, "mesma cor: combinação", { "font-size": "30", fill: COR.verde, opacity: 0 });
    return e;
  }, function (e, t) {
    var p = suave((t - 0.8) / 0.9);
    var pos = [[60, 110], [180, 110], [300, 110]];
    e.dig[0].setAttribute("transform", "translate(" + lerp(60, 180, p) + "," + (110 - Math.sin(Math.PI * p) * 34) + ")");
    e.dig[1].setAttribute("transform", "translate(" + lerp(180, 60, p) + "," + (110 + Math.sin(Math.PI * p) * 34) + ")");
    e.dig[2].setAttribute("transform", "translate(" + pos[2][0] + "," + pos[2][1] + ")");
    e.r1.setAttribute("opacity", suave((t - 1.9) / 0.5));
    var q = suave((t - 2.8) / 0.9);
    e.cor[0].setAttribute("transform", "translate(" + lerp(80, 200, q) + "," + (330 - Math.sin(Math.PI * q) * 30) + ")");
    e.cor[1].setAttribute("transform", "translate(" + lerp(200, 80, q) + "," + (330 + Math.sin(Math.PI * q) * 30) + ")");
    e.mist.setAttribute("opacity", suave((t - 3.8) / 0.5));
    e.r2.setAttribute("opacity", suave((t - 3.8) / 0.5));
  }, 4.5);

  /* 9. Octógono: lados e as 20 diagonais. */
  laco("ct3-octogono", function (box) {
    var svg = tela(box, 520, 530), e = { lados: [], diag: [] }, c = 250, r = 210, P = [];
    for (var i = 0; i < 8; i++) { var a = -Math.PI / 2 + i * Math.PI / 4 + Math.PI / 8; P.push([260 + r * Math.cos(a), c + r * Math.sin(a)]); }
    for (var i2 = 0; i2 < 8; i2++) {
      var A = P[i2], B = P[(i2 + 1) % 8];
      e.lados.push(el("line", { x1: A[0], y1: A[1], x2: A[0], y2: A[1], stroke: COR.forte, "stroke-width": "5", "stroke-linecap": "round" }, svg));
      e.lados[i2]._a = A; e.lados[i2]._b = B;
    }
    for (var u = 0; u < 8; u++) for (var v = u + 2; v < 8; v++) {
      if (u === 0 && v === 7) continue;
      var L = el("line", { x1: P[u][0], y1: P[u][1], x2: P[u][0], y2: P[u][1], stroke: u === 0 ? COR.vermelho : COR.d, "stroke-width": u === 0 ? "4" : "2.5", "stroke-opacity": u === 0 ? "1" : ".7" }, svg);
      L._a = P[u]; L._b = P[v]; e.diag.push(L);
    }
    P.forEach(function (p) { el("circle", { cx: p[0], cy: p[1], r: 9, fill: COR.carvao }, svg); });
    e.cont = txt(svg, 260, 518, "", { "text-anchor": "middle", "font-size": "34", fill: COR.vermelho });
    return e;
  }, function (e, t) {
    function desenha(L, p) { L.setAttribute("x2", lerp(L._a[0], L._b[0], p)); L.setAttribute("y2", lerp(L._a[1], L._b[1], p)); }
    e.lados.forEach(function (L, i) { desenha(L, suave((t - 0.2 - i * 0.12) / 0.3)); });
    var n = 0;
    e.diag.forEach(function (L, i) { var p = suave((t - 1.6 - i * 0.18) / 0.3); desenha(L, p); if (p > 0.95) n++; });
    e.cont.textContent = n ? n + (n === 1 ? " diagonal" : " diagonais") : "";
  }, 6);

  /* 10. Pontos em duas paralelas: triângulos e um trio alinhado riscado. */
  laco("ct3-paralelas", function (box) {
    var svg = tela(box, 820, 440), e = { tri: [] };
    var R = [[120, 110], [300, 110], [480, 110], [660, 110]], S = [[210, 330], [420, 330], [630, 330]];
    el("line", { x1: 40, y1: 110, x2: 780, y2: 110, stroke: COR.eixo, "stroke-width": "3" }, svg); txt(svg, 790, 118, "r", { "font-size": "30", fill: COR.cinza });
    el("line", { x1: 40, y1: 330, x2: 780, y2: 330, stroke: COR.eixo, "stroke-width": "3" }, svg); txt(svg, 790, 338, "s", { "font-size": "30", fill: COR.cinza });
    var trios = [[R[0], R[2], S[1]], [R[1], S[0], S[2]], [R[3], R[2], S[2]]];
    var cores = [COR.d, COR.roxo, COR.verde];
    trios.forEach(function (T, i) {
      e.tri.push(el("polygon", { points: T.map(function (p) { return p.join(","); }).join(" "), fill: cores[i], "fill-opacity": ".18", stroke: cores[i], "stroke-width": "4", opacity: 0 }, svg));
    });
    e.ali = el("path", { d: "M120,110 L480,110", stroke: COR.vermelho, "stroke-width": "10", "stroke-linecap": "round", opacity: 0 }, svg);
    e.x = txt(svg, 300, 80, "3 alinhados: não é triângulo", { "text-anchor": "middle", "font-size": "26", fill: COR.vermelho, opacity: 0 });
    R.concat(S).forEach(function (p) { el("circle", { cx: p[0], cy: p[1], r: 11, fill: COR.carvao }, svg); });
    e.tot = txt(svg, 410, 420, "C(7, 3) − C(4, 3) − C(3, 3) = 35 − 4 − 1 = 30", { "text-anchor": "middle", "font-size": "30", fill: COR.vermelho, opacity: 0 });
    return e;
  }, function (e, t) {
    e.tri.forEach(function (T, i) { T.setAttribute("opacity", suave((t - 0.4 - i * 0.9) / 0.5)); });
    e.ali.setAttribute("opacity", suave((t - 3.2) / 0.5) * 0.85);
    e.x.setAttribute("opacity", suave((t - 3.2) / 0.5));
    e.tot.setAttribute("opacity", suave((t - 4.4) / 0.5));
  }, 5);
})();
