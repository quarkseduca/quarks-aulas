/* Animações de Sistemas lineares 2x2 e Sistemas lineares do PISM III (Matemática).
   Mesma fábrica "laco" de animacoes-pg.js; nomes com o prefixo sl3- para não colidir.
   Regra: só se movem na tela aberta e depois que a figura aparece (data-anima-passo); ao sair da tela, o motor chama zera.
   Com prefers-reduced-motion, cada figura fica parada no quadro que mostra o conteúdo.
   - sl3-pares: na reta x + y = 12, o ponto P anda devagar e o par (x, y) muda: toda escolha de x dá um y (infinitas soluções).
   - sl3-lanche: as retas x + y = 12 e 2x + y = 19 se desenham uma depois da outra e se cruzam em (7, 5), a solução.
   - sl3-adicao: x + y = 10 e x − y = 4, uma embaixo da outra; +y e −y acendem, se anulam e sobra 2x = 14.
   - sl3-tres: os três casos lado a lado: concorrentes em (4, 2), coincidentes (uma reta sobre a outra) e paralelas distintas.
   - sl3-param: a reta 4x + ky = 5 gira enquanto k vai de 2 a 6; com k = 6 ela fica paralela a 2x + 3y = 6 (sistema impossível).
   - sl3-escada: o sistema escalonado em escada; os zeros pintam os degraus e a volta sobe de baixo para cima: z = 2, y = 3, x = −1.
   - sl3-livre: no SPI de solução geral (−1 + 3t, 5 − 2t, t), o t passa por −1, 0, 1 e 2 e cada terno confere nas duas equações.
   - sl3-elimina: a cantina escalonada: L2 − L1, L3 − 2L1 e L3 + L2 zeram os coeficientes, um de cada vez, e a escada aparece. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#2F6BFF", forte: "#1E4FD8", clara: "#E8F0FF", media: "#CFE0FF", roxo: "#6551D1", titulo: "#3F2FA0",
              lilas: "#F1EEFD", linha: "#BFB6E6", amarelo: "#FFD10C", ouro: "#D9A900", creme: "#FFF4C2", carvao: "#292B2C",
              cinza: "#5E5A70", vermelho: "#C2384F", verde: "#1F9D62", eixo: "#7F7A99", grade: "#ECE8FB" };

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
  function br(x) { // número com vírgula e sinal de menos tipográfico
    var s = String(Math.round(x * 100) / 100).replace(".", ",");
    return s.replace("-", "−");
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
          desenha(e, (agora - t0) / 1000);
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      }
    };
  }

  /* Plano cartesiano: (x0, y0) é o pixel da origem, u o tamanho de 1 unidade; xs/ys são os limites em unidades. */
  function plano(svg, o) {
    var P = { x0: o.x0, y0: o.y0, u: o.u, px: function (x) { return o.x0 + x * o.u; }, py: function (y) { return o.y0 - y * o.u; } };
    var g = el("g", {}, svg);
    for (var x = o.xs[0]; x <= o.xs[1]; x++) el("line", { x1: P.px(x), y1: P.py(o.ys[0]), x2: P.px(x), y2: P.py(o.ys[1]), stroke: COR.grade, "stroke-width": "2" }, g);
    for (var y = o.ys[0]; y <= o.ys[1]; y++) el("line", { x1: P.px(o.xs[0]), y1: P.py(y), x2: P.px(o.xs[1]), y2: P.py(y), stroke: COR.grade, "stroke-width": "2" }, g);
    el("line", { x1: P.px(o.xs[0]), y1: o.y0, x2: P.px(o.xs[1]) + 18, y2: o.y0, stroke: COR.eixo, "stroke-width": "3" }, g);
    el("line", { x1: o.x0, y1: P.py(o.ys[0]), x2: o.x0, y2: P.py(o.ys[1]) - 18, stroke: COR.eixo, "stroke-width": "3" }, g);
    el("path", { d: "M" + (P.px(o.xs[1]) + 26) + " " + o.y0 + " l-14 -7 v14 z", fill: COR.eixo }, g);
    el("path", { d: "M" + o.x0 + " " + (P.py(o.ys[1]) - 26) + " l-7 14 h14 z", fill: COR.eixo }, g);
    txt(g, P.px(o.xs[1]) + 30, o.y0 + 8, "x", { "font-size": "26", fill: COR.cinza, "font-style": "italic" });
    txt(g, o.x0 - 8, P.py(o.ys[1]) - 32, "y", { "font-size": "26", fill: COR.cinza, "font-style": "italic", "text-anchor": "end" });
    (o.marcas || []).forEach(function (m) {
      if (m[0] === "x") txt(g, P.px(m[1]), o.y0 + 30, String(m[1]), { "font-size": "21", fill: COR.cinza, "text-anchor": "middle", "font-weight": "700" });
      else txt(g, o.x0 - 10, P.py(m[1]) + 7, String(m[1]), { "font-size": "21", fill: COR.cinza, "text-anchor": "end", "font-weight": "700" });
    });
    return P;
  }
  /* Segmento da reta ax + by = c recortado no retângulo [x1,x2] × [y1,y2] (em unidades). */
  function corta(a, b, c, x1, x2, y1, y2) {
    var pts = [];
    function add(x, y) { if (x >= x1 - 1e-9 && x <= x2 + 1e-9 && y >= y1 - 1e-9 && y <= y2 + 1e-9) pts.push([x, y]); }
    if (b !== 0) { add(x1, (c - a * x1) / b); add(x2, (c - a * x2) / b); }
    if (a !== 0) { add((c - b * y1) / a, y1); add((c - b * y2) / a, y2); }
    pts.sort(function (p, q) { return p[0] - q[0] || p[1] - q[1]; });
    return pts.length >= 2 ? [pts[0], pts[pts.length - 1]] : null;
  }
  function reta(g, P, seg, cor, larg, tracej) {
    var L = el("line", { x1: P.px(seg[0][0]), y1: P.py(seg[0][1]), x2: P.px(seg[1][0]), y2: P.py(seg[1][1]), stroke: cor, "stroke-width": larg || 6, "stroke-linecap": "round" }, g);
    if (tracej) L.setAttribute("stroke-dasharray", tracej);
    return L;
  }
  function cresce(L, p) { // desenha a reta do começo até a fração p
    var x1 = +L.getAttribute("x1"), y1 = +L.getAttribute("y1");
    if (L._x2 === undefined) { L._x2 = +L.getAttribute("x2"); L._y2 = +L.getAttribute("y2"); }
    L.setAttribute("x2", x1 + (L._x2 - x1) * p); L.setAttribute("y2", y1 + (L._y2 - y1) * p);
    L.setAttribute("opacity", p > 0.001 ? 1 : 0);
  }

  /* 1. x + y = 12: infinitas soluções; P passeia pela reta. */
  laco("sl3-pares", function (box) {
    var svg = tela(box, 640, 560);
    var P = plano(svg, { x0: 70, y0: 490, u: 33, xs: [0, 15], ys: [-1, 13], marcas: [["x", 4], ["x", 8], ["x", 12], ["y", 4], ["y", 8], ["y", 12]] });
    var e = { P: P };
    e.r = reta(svg, P, corta(1, 1, 12, 0, 15, -1, 13), COR.d, 6);
    txt(svg, P.px(12.4), P.py(1.4), "x + y = 12", { "font-size": "26", fill: COR.forte });
    e.gx = el("line", { stroke: COR.vermelho, "stroke-width": "2.5", "stroke-dasharray": "7 6" }, svg);
    e.gy = el("line", { stroke: COR.vermelho, "stroke-width": "2.5", "stroke-dasharray": "7 6" }, svg);
    e.ponto = el("circle", { r: 11, fill: COR.amarelo, stroke: COR.carvao, "stroke-width": "3" }, svg);
    e.rot = txt(svg, 0, 0, "", { "font-size": "28", fill: COR.carvao });
    return e;
  }, function (e, t) {
    var fase = (Math.sin((t - 0.8) * 2 * Math.PI / 7) + 1) / 2; // ida e volta em 7 s
    var x = t < 0.8 ? 7 : 1 + 10 * fase, y = 12 - x, P = e.P;
    e.ponto.setAttribute("cx", P.px(x)); e.ponto.setAttribute("cy", P.py(y));
    e.gx.setAttribute("x1", P.px(x)); e.gx.setAttribute("y1", P.py(y)); e.gx.setAttribute("x2", P.px(x)); e.gx.setAttribute("y2", P.y0);
    e.gy.setAttribute("x1", P.px(x)); e.gy.setAttribute("y1", P.py(y)); e.gy.setAttribute("x2", P.x0); e.gy.setAttribute("y2", P.py(y));
    e.rot.textContent = "(" + br(Math.round(x * 2) / 2) + "; " + br(12 - Math.round(x * 2) / 2) + ")";
    e.rot.setAttribute("x", P.px(x) + 18); e.rot.setAttribute("y", P.py(y) - 16);
  }, 0.5);

  /* 2. A lanchonete: duas retas e o ponto comum (7, 5). */
  laco("sl3-lanche", function (box) {
    var svg = tela(box, 640, 560);
    var P = plano(svg, { x0: 70, y0: 490, u: 30, xs: [0, 16], ys: [-1, 14], marcas: [["x", 7], ["x", 12], ["y", 5], ["y", 12]] });
    var e = { P: P };
    e.r1 = reta(svg, P, corta(1, 1, 12, 0, 16, -1, 14), COR.d, 6);
    e.r2 = reta(svg, P, corta(2, 1, 19, 0, 16, -1, 14), COR.ouro, 6);
    e.t1 = txt(svg, P.px(1.2), P.py(11.6), "x + y = 12", { "font-size": "24", fill: COR.forte, "text-anchor": "start", transform: "rotate(45 " + P.px(1.2) + " " + P.py(11.6) + ")" });
    e.t2 = txt(svg, P.px(2.3), P.py(14.1), "2x + y = 19", { "font-size": "24", fill: "#8A6A00" });
    e.gx = el("line", { x1: P.px(7), y1: P.py(5), x2: P.px(7), y2: P.y0, stroke: COR.vermelho, "stroke-width": "2.5", "stroke-dasharray": "7 6" }, svg);
    e.gy = el("line", { x1: P.px(7), y1: P.py(5), x2: P.x0, y2: P.py(5), stroke: COR.vermelho, "stroke-width": "2.5", "stroke-dasharray": "7 6" }, svg);
    e.ponto = el("circle", { cx: P.px(7), cy: P.py(5), r: 12, fill: COR.vermelho, stroke: "#fff", "stroke-width": "3" }, svg);
    e.rot = txt(svg, P.px(7) + 20, P.py(5) - 14, "(7, 5)", { "font-size": "30", fill: COR.vermelho });
    return e;
  }, function (e, t) {
    cresce(e.r1, suave((t - 0.3) / 1.6)); e.t1.setAttribute("opacity", suave((t - 1.6) / 0.5));
    cresce(e.r2, suave((t - 2.2) / 1.6)); e.t2.setAttribute("opacity", suave((t - 3.5) / 0.5));
    var p = suave((t - 4.0) / 0.6);
    [e.gx, e.gy, e.rot].forEach(function (x) { x.setAttribute("opacity", p); });
    e.ponto.setAttribute("opacity", p);
    e.ponto.setAttribute("r", 12 * p);
  }, 6);

  /* 3. Método da adição: +y e −y se anulam. */
  laco("sl3-adicao", function (box) {
    var svg = tela(box, 620, 330);
    var e = {};
    var X = [150, 260, 330, 440]; // colunas: x, sinal, y, = c
    function linha(y, a, s, b, c, cor) {
      return [txt(svg, X[0], y, a, { "font-size": "46", fill: cor, "text-anchor": "end" }),
              txt(svg, X[1] - 30, y, s, { "font-size": "46", fill: cor, "text-anchor": "middle" }),
              txt(svg, X[2], y, b, { "font-size": "46", fill: cor, "text-anchor": "end" }),
              txt(svg, X[3], y, c, { "font-size": "46", fill: cor })];
    }
    e.l1 = linha(70, "x", "+", "y", "= 10", COR.carvao);
    e.l2 = linha(150, "x", "−", "y", "= 4", COR.carvao);
    e.mais = txt(svg, 30, 112, "+", { "font-size": "52", fill: COR.d });
    e.barra = el("line", { x1: 60, y1: 182, x2: 560, y2: 182, stroke: COR.carvao, "stroke-width": "4" }, svg);
    e.anel1 = el("ellipse", { cx: X[2] - 50, cy: 56, rx: 88, ry: 34, fill: "none", stroke: COR.vermelho, "stroke-width": "4" }, svg);
    e.anel2 = el("ellipse", { cx: X[2] - 50, cy: 136, rx: 88, ry: 34, fill: "none", stroke: COR.vermelho, "stroke-width": "4" }, svg);
    e.zero = txt(svg, X[2] - 40, 255, "0", { "font-size": "46", fill: COR.vermelho, "text-anchor": "middle" });
    e.soma = txt(svg, X[0], 255, "2x", { "font-size": "46", fill: COR.forte, "text-anchor": "end" });
    e.res = txt(svg, X[3], 255, "= 14", { "font-size": "46", fill: COR.forte });
    e.fim = txt(svg, 310, 318, "x = 7  e  y = 3", { "font-size": "38", fill: COR.verde, "text-anchor": "middle" });
    return e;
  }, function (e, t) {
    var a = suave((t - 0.8) / 0.6), b = suave((t - 2.2) / 0.8), c = suave((t - 3.3) / 0.6), d = suave((t - 4.4) / 0.6);
    e.mais.setAttribute("opacity", suave((t - 0.2) / 0.5));
    e.barra.setAttribute("opacity", suave((t - 0.2) / 0.5));
    e.anel1.setAttribute("opacity", a * (1 - 0.6 * b)); e.anel2.setAttribute("opacity", a * (1 - 0.6 * b));
    [e.l1[2], e.l2[2], e.l2[1], e.l1[1]].forEach(function (x) { x.setAttribute("fill", a > 0.5 ? COR.vermelho : COR.carvao); x.setAttribute("opacity", 1 - 0.65 * b); });
    e.zero.setAttribute("opacity", b);
    e.soma.setAttribute("opacity", c); e.res.setAttribute("opacity", c);
    e.fim.setAttribute("opacity", d);
  }, 6);

  /* 4. Os três casos: concorrentes, coincidentes, paralelas distintas. */
  laco("sl3-tres", function (box) {
    var svg = tela(box, 1260, 420);
    var e = { casos: [] };
    var dados = [
      { nome: "(I) concorrentes", r: [[1, 1, 6], [0, 1, 2]], cor: [COR.d, COR.ouro], rot: "SPD: um ponto" },
      { nome: "(II) coincidentes", r: [[3, 1, 4], [6, 2, 8]], cor: [COR.d, COR.ouro], rot: "SPI: infinitos" },
      { nome: "(III) paralelas", r: [[1, 1, 6], [1, 1, 3]], cor: [COR.d, COR.ouro], rot: "SI: nenhum" }
    ];
    dados.forEach(function (d, i) {
      var g = el("g", { transform: "translate(" + (i * 420) + ",0)" }, svg);
      var P = plano(g, { x0: 60, y0: 330, u: 40, xs: [0, 7], ys: [-1, 7], marcas: [] });
      txt(g, 200, 26, d.nome, { "font-size": "28", "text-anchor": "middle", fill: COR.titulo });
      var c = { L: [], g: g, P: P, rot: txt(g, 200, 400, d.rot, { "font-size": "28", "text-anchor": "middle", fill: COR.vermelho }) };
      d.r.forEach(function (q, j) {
        c.L.push(reta(g, P, corta(q[0], q[1], q[2], 0, 7, -1, 7), d.cor[j], j === 1 && i === 1 ? 5 : 6, j === 1 && i === 1 ? "14 10" : null));
      });
      if (i === 0) {
        c.ponto = el("circle", { cx: P.px(4), cy: P.py(2), r: 10, fill: COR.vermelho, stroke: "#fff", "stroke-width": "3" }, g);
        c.pt = txt(g, P.px(4) + 14, P.py(2) - 14, "(4, 2)", { "font-size": "24", fill: COR.vermelho });
      }
      e.casos.push(c);
    });
    return e;
  }, function (e, t) {
    e.casos.forEach(function (c, i) {
      var t0 = 0.3 + i * 1.6;
      cresce(c.L[0], suave((t - t0) / 0.8));
      cresce(c.L[1], suave((t - t0 - 0.7) / 0.8));
      var p = suave((t - t0 - 1.4) / 0.5);
      c.rot.setAttribute("opacity", p);
      if (c.ponto) { c.ponto.setAttribute("opacity", p); c.pt.setAttribute("opacity", p); }
    });
  }, 6);

  /* 5. Parâmetro: 4x + ky = 5 gira até ficar paralela a 2x + 3y = 6 (k = 6). */
  laco("sl3-param", function (box) {
    var svg = tela(box, 680, 560);
    var P = plano(svg, { x0: 250, y0: 290, u: 40, xs: [-5, 9], ys: [-6, 6], marcas: [["x", 3], ["y", 2]] });
    var e = { P: P };
    e.r = reta(svg, P, corta(2, 3, 6, -5, 9, -6, 6), COR.d, 6);
    txt(svg, P.px(4.2), P.py(1.2), "2x + 3y = 6", { "font-size": "24", fill: COR.forte });
    e.s = el("line", { stroke: COR.ouro, "stroke-width": "6", "stroke-linecap": "round" }, svg);
    e.ponto = el("circle", { r: 10, fill: COR.vermelho, stroke: "#fff", "stroke-width": "3" }, svg);
    e.k = txt(svg, 30, 548, "", { "font-size": "34", fill: "#8A6A00" });
    e.fim = txt(svg, 660, 548, "paralelas: SI", { "font-size": "32", fill: COR.vermelho, "text-anchor": "end" });
    return e;
  }, function (e, t) {
    var k = 2 + 4 * suave((t - 0.8) / 5), P = e.P;
    var seg = corta(4, k, 5, -5, 9, -6, 6);
    if (seg) { e.s.setAttribute("x1", P.px(seg[0][0])); e.s.setAttribute("y1", P.py(seg[0][1])); e.s.setAttribute("x2", P.px(seg[1][0])); e.s.setAttribute("y2", P.py(seg[1][1])); }
    var det = 2 * k - 3 * 4, vis = false;
    if (Math.abs(det) > 1e-6) {
      var x = (6 * k - 3 * 5) / det, y = (2 * 5 - 4 * 6) / det;
      if (x > -5 && x < 9 && y > -6 && y < 6) { vis = true; e.ponto.setAttribute("cx", P.px(x)); e.ponto.setAttribute("cy", P.py(y)); }
    }
    e.ponto.setAttribute("opacity", vis ? 1 : 0);
    e.k.textContent = "4x + " + br(Math.round(k * 10) / 10) + "y = 5";
    e.fim.setAttribute("opacity", suave((t - 5.9) / 0.5));
  }, 7);

  /* 6. Sistema escalonado: os degraus e a volta de baixo para cima. */
  laco("sl3-escada", function (box) {
    var svg = tela(box, 700, 470);
    var e = { zeros: [], val: [] };
    var cel = [["x", "+ 2y", "− z", "= 3"], ["0x", "+ 3y", "+ 2z", "= 13"], ["0x", "+ 0y", "4z", "= 8"]];
    var X = [40, 160, 290, 420], Y = [70, 170, 270], W = 120, H = 80;
    // degraus pintados (os zeros antes do primeiro coeficiente)
    e.deg = [el("rect", { x: X[0] - 10, y: Y[1] - 52, width: W, height: H, rx: 14, fill: COR.media }, svg),
             el("rect", { x: X[0] - 10, y: Y[2] - 52, width: 2 * W + 10, height: H, rx: 14, fill: COR.media }, svg)];
    cel.forEach(function (lin, i) {
      lin.forEach(function (s, j) {
        var zero = /^0/.test(s);
        var t = txt(svg, X[j], Y[i], s, { "font-size": "44", fill: zero ? COR.cinza : COR.carvao });
        if (zero) e.zeros.push(t);
      });
    });
    var res = [["z = 2", 2], ["y = 3", 1], ["x = −1", 0]];
    res.forEach(function (r, i) {
      e.val.push(txt(svg, 540, Y[r[1]], r[0], { "font-size": "40", fill: COR.verde }));
    });
    e.seta = el("path", { d: "M684 290 C 716 220, 716 140, 684 80", fill: "none", stroke: COR.verde, "stroke-width": "4", "stroke-dasharray": "10 8" }, svg);
    e.ponta = el("path", { d: "M684 80 l 6 22 l -22 -4 z", fill: COR.verde }, svg);
    e.S = txt(svg, 350, 440, "S = {(−1, 3, 2)}", { "font-size": "40", fill: COR.forte, "text-anchor": "middle" });
    return e;
  }, function (e, t) {
    e.deg.forEach(function (d, i) { d.setAttribute("opacity", suave((t - 0.4 - i * 0.8) / 0.6)); });
    e.zeros.forEach(function (z) { z.setAttribute("opacity", 0.35 + 0.65 * suave((t - 0.4) / 0.6)); });
    e.val.forEach(function (v, i) { v.setAttribute("opacity", suave((t - 2.4 - i * 1.1) / 0.5)); });
    var s = suave((t - 2.2) / 3.3);
    e.seta.setAttribute("opacity", s); e.ponta.setAttribute("opacity", s > 0.95 ? 1 : 0);
    e.S.setAttribute("opacity", suave((t - 5.8) / 0.5));
  }, 7);

  /* 7. Variável livre: t passa por −1, 0, 1, 2 e o terno confere nas duas equações. */
  laco("sl3-livre", function (box) {
    var svg = tela(box, 700, 420);
    var e = {};
    txt(svg, 350, 50, "(−1 + 3t,  5 − 2t,  t)", { "font-size": "40", fill: COR.forte, "text-anchor": "middle" });
    e.trilho = el("line", { x1: 90, y1: 130, x2: 610, y2: 130, stroke: COR.linha, "stroke-width": "6", "stroke-linecap": "round" }, svg);
    [-1, 0, 1, 2].forEach(function (v, i) {
      el("line", { x1: 90 + i * (520 / 3), y1: 116, x2: 90 + i * (520 / 3), y2: 144, stroke: COR.eixo, "stroke-width": "3" }, svg);
      txt(svg, 90 + i * (520 / 3), 178, (v < 0 ? "−" : "") + Math.abs(v), { "font-size": "28", fill: COR.cinza, "text-anchor": "middle" });
    });
    txt(svg, 40, 140, "t", { "font-size": "34", fill: COR.cinza, "font-style": "italic" });
    e.cursor = el("circle", { cy: 130, r: 16, fill: COR.amarelo, stroke: COR.carvao, "stroke-width": "3" }, svg);
    e.terno = txt(svg, 350, 250, "", { "font-size": "48", fill: COR.carvao, "text-anchor": "middle" });
    e.c1 = txt(svg, 350, 320, "", { "font-size": "30", fill: COR.verde, "text-anchor": "middle" });
    e.c2 = txt(svg, 350, 370, "", { "font-size": "30", fill: COR.verde, "text-anchor": "middle" });
    return e;
  }, function (e, t) {
    var ciclo = 8, k = Math.floor(((t % ciclo) + ciclo) % ciclo / 2), tt = [-1, 0, 1, 2][k];
    var x = -1 + 3 * tt, y = 5 - 2 * tt, z = tt;
    e.cursor.setAttribute("cx", 90 + k * (520 / 3));
    function s(v) { return (v < 0 ? "−" : "") + Math.abs(v); }
    e.terno.textContent = "(" + s(x) + ", " + s(y) + ", " + s(z) + ")";
    e.c1.textContent = s(x) + " + " + (y < 0 ? "(" + s(y) + ")" : s(y)) + " − " + (z < 0 ? "(" + s(z) + ")" : s(z)) + " = 4  ✓";
    e.c2.textContent = s(y) + " + 2·" + (z < 0 ? "(" + s(z) + ")" : s(z)) + " = 5  ✓";
  }, 2.5);

  /* 8. A cantina escalonada: os coeficientes viram zero, um passo de cada vez. */
  laco("sl3-elimina", function (box) {
    var svg = tela(box, 820, 470);
    var e = { cel: [] };
    var X = [170, 300, 430, 600], Y = [80, 200, 320];
    ["x", "y", "z", "="].forEach(function (s, j) { txt(svg, X[j], 26, s === "=" ? "" : s, { "font-size": "30", fill: COR.cinza, "text-anchor": "middle", "font-style": "italic" }); });
    e.nomes = [];
    ["L1", "L2", "L3"].forEach(function (s, i) { e.nomes.push(txt(svg, 40, Y[i] + 14, s, { "font-size": "30", fill: COR.cinza })); });
    el("line", { x1: 520, y1: 40, x2: 520, y2: 360, stroke: COR.linha, "stroke-width": "3" }, svg);
    e.fundo = [];
    for (var i = 0; i < 3; i++) {
      e.cel.push([]);
      e.fundo.push(el("rect", { x: 90, y: Y[i] - 44, width: 590, height: 80, rx: 16, fill: COR.creme, opacity: 0 }, svg));
      for (var j = 0; j < 4; j++) e.cel[i].push(txt(svg, X[j], Y[i] + 16, "", { "font-size": "48", fill: COR.carvao, "text-anchor": "middle" }));
    }
    svg.appendChild(e.cel[0][0]); // garante o texto por cima dos fundos
    e.cel.forEach(function (lin) { lin.forEach(function (c) { svg.appendChild(c); }); });
    e.op = txt(svg, 410, 420, "", { "font-size": "34", fill: COR.vermelho, "text-anchor": "middle" });
    e.estados = [
      [[1, 1, 1, 12], [1, 2, 3, 22], [2, 1, 1, 17]],
      [[1, 1, 1, 12], [0, 1, 2, 10], [2, 1, 1, 17]],
      [[1, 1, 1, 12], [0, 1, 2, 10], [0, -1, -1, -7]],
      [[1, 1, 1, 12], [0, 1, 2, 10], [0, 0, 1, 3]]
    ];
    e.ops = ["", "L2 − L1", "L3 − 2L1", "L3 + L2"];
    e.linhaOp = [null, 1, 2, 2];
    return e;
  }, function (e, t) {
    var k = Math.min(3, Math.max(0, Math.floor((t - 0.8) / 2) + (t >= 0.8 ? 1 : 0)));
    var M = e.estados[k], ant = e.estados[Math.max(0, k - 1)];
    function s(v) { return v < 0 ? "−" + Math.abs(v) : String(v); }
    for (var i = 0; i < 3; i++) for (var j = 0; j < 4; j++) {
      var c = e.cel[i][j];
      c.textContent = s(M[i][j]);
      var zero = j < 3 && M[i][j] === 0;
      var mudou = k > 0 && M[i][j] !== ant[i][j];
      c.setAttribute("fill", zero ? COR.cinza : (mudou ? COR.forte : COR.carvao));
      c.setAttribute("opacity", zero ? 0.55 : 1);
    }
    e.fundo.forEach(function (f, i) { f.setAttribute("opacity", k > 0 && e.linhaOp[k] === i ? 0.9 : 0); });
    e.op.textContent = k > 0 ? e.ops[k] : "";
    if (k === 3) e.op.textContent = "L3 + L2  →  z = 3";
  }, 8);
})();
