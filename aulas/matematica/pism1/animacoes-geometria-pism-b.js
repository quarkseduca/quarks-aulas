/* Animações de Geometria plana do PISM I (Matemática), segunda parte do capítulo: Teorema de Pitágoras, Polígonos e Quadriláteros.
   Regra: só se movem na tela aberta (.slide.ativo) e depois que a figura aparece (data-anima-passo).
   Com prefers-reduced-motion, cada figura fica parada no quadro que mostra o conteúdo.
   - gpb-pitagoras-prova: quatro triângulos dentro do quadrado de lado b + c deslizam; o buraco a² vira os buracos b² e c².
   - gpb-quadradinhos: os 9 + 16 quadradinhos dos catetos vão para o quadrado da hipotenusa (25) (adaptada de pitagoras-pecas, IF).
   - gpb-tipo: o ângulo entre os lados 4 e 3 abre e fecha; a² comparado com b² + c² = 25 diz o tipo (adaptada de tipo-triangulo, IF).
   - gpb-semelhantes: a altura relativa à hipotenusa separa dois triângulos menores, com os mesmos ângulos do grande.
   - gpb-triangulacao: as diagonais de um vértice dividem o polígono de n lados em n − 2 triângulos (n = 3 a 8).
   - gpb-volta: um ponto dá a volta no pentágono; os giros (ângulos externos) se juntam e fecham 360°.
   - gpb-ladrilho: peças regulares em volta de um vértice: 6 triângulos, 4 quadrados e 3 hexágonos fecham; 3 pentágonos deixam 36°.
   - gpb-diagonais: de cada vértice do hexágono saem 3 diagonais; 6 · 3 = 18 traços, cada diagonal contada duas vezes: 9.
   - gpb-paralelogramo: o paralelogramo inclina; ângulos opostos iguais, vizinhos somando 180° e diagonais que se cortam ao meio.
   - gpb-moldura: a moldura de 60 cm por 40 cm entorta; as diagonais só ficam iguais quando os cantos são retos.
   - gpb-base-media: a base menor do trapézio encolhe até virar triângulo; a base média é sempre (B + b)/2. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "Figtree,'Segoe UI',sans-serif";
  var AZUL = "#2F6BFF", AZUL_F = "#1E4FD8", AZUL_C = "#E8F0FF", ROXO = "#6551D1", ROXO_T = "#3F2FA0", LILAS = "#8C7BEA",
      LILAS_C = "#F1EEFD", CINZA = "#5E5A70", LINHA = "#292B2C", AMARELO = "#FFD10C", VERMELHO = "#C2384F";
  var nomes = [];

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-family": FONTE, "font-weight": 800 }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function svg(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "overflow:visible;display:block", "aria-hidden": "true" }, box);
  }
  function reduz() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function ativo(box) { var s = box.closest(".slide"); return !!(s && s.classList.contains("ativo")); }
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
  function rad(g) { return g * Math.PI / 180; }
  function num(v, d) { return v.toFixed(d === undefined ? 0 : d).replace(".", ","); }
  function pts(l) { return l.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" "); }
  /* ponto no ângulo g (graus, sentido anti-horário da Matemática) a partir de (cx, cy), com y para baixo */
  function pol(cx, cy, r, g) { return [cx + r * Math.cos(rad(g)), cy - r * Math.sin(rad(g))]; }
  function arco(cx, cy, r, g1, g2) {
    var a = pol(cx, cy, r, g1), b = pol(cx, cy, r, g2), grande = (((g2 - g1) % 360) + 360) % 360 > 180 ? 1 : 0;
    return "M" + a[0].toFixed(1) + " " + a[1].toFixed(1) + " A" + r + " " + r + " 0 " + grande + " 0 " + b[0].toFixed(1) + " " + b[1].toFixed(1);
  }
  function setor(cx, cy, r, g1, g2) { return "M" + cx.toFixed(1) + " " + cy.toFixed(1) + " L" + arco(cx, cy, r, g1, g2).slice(1) + " Z"; }
  function dir(p, q) { return Math.atan2(-(q[1] - p[1]), q[0] - p[0]) * 180 / Math.PI; } // direção de p para q, em graus
  function mistura(p, q, u) { return [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u]; }
  /* quadros-chave: lista [tempo, valor]; interpolação suave entre eles, em laço */
  function chave(lista, t) {
    var T = lista[lista.length - 1][0];
    t = t % T;
    for (var i = 1; i < lista.length; i++) {
      if (t <= lista[i][0]) {
        var a = lista[i - 1], b = lista[i];
        return a[1] + (b[1] - a[1]) * suave((t - a[0]) / (b[0] - a[0] || 1));
      }
    }
    return lista[lista.length - 1][1];
  }

  /* Registra uma animação: monta(box) cria a figura; desenha(estado, t) põe o quadro do tempo t (s); tParado é o quadro sem movimento. */
  function registra(nome, monta, desenha, t0, tParado) {
    nomes.push(nome);
    window.QuarksAnimacoes[nome] = {
      inicia: function (box) { box._e = monta(box); desenha(box._e, t0); },
      roda: function (box) {
        if (!box._e) box._e = monta(box);
        var id = (box._id || 0) + 1;
        box._id = id;
        if (reduz()) { desenha(box._e, tParado); return; }
        var ini = null;
        function quadro(agora) {
          if (box._id !== id) return;
          if (!ativo(box)) { box._id++; return; }
          if (ini === null) ini = agora;
          desenha(box._e, t0 + (agora - ini) / 1000);
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._id = (box._id || 0) + 1; if (box._e) desenha(box._e, t0); }
    };
  }

  /* ---------- 1. Demonstração por áreas: a² vira b² + c² ---------- */
  registra("gpb-pitagoras-prova", function (box) {
    var u = 62, b = 4 * u, c = 3 * u, S = b + c, X = 60, Y = 50, s = svg(box, S + 120, S + 110);
    function P(x, y) { return [X + x, Y + y]; }
    el("rect", { x: X, y: Y, width: S, height: S, fill: LILAS_C, stroke: "none" }, s);
    /* rótulos dos buracos */
    var la = txt(s, X + S / 2, Y + S / 2 + 20, "a²", { "text-anchor": "middle", "font-size": 64, fill: ROXO_T });
    var lb = txt(s, X + b / 2, Y + b / 2 + 20, "b²", { "text-anchor": "middle", "font-size": 64, fill: ROXO_T });
    var lc = txt(s, X + b + c / 2, Y + b + c / 2 + 18, "c²", { "text-anchor": "middle", "font-size": 56, fill: ROXO_T });
    /* os quatro triângulos (catetos b e c), na posição 1, com o deslocamento que leva cada um à posição 2 */
    var tris = [
      { v: [P(0, 0), P(b, 0), P(0, c)], d: [0, b] },
      { v: [P(S, 0), P(S, b), P(b, 0)], d: [0, 0] },
      { v: [P(S, S), P(S - b, S), P(S, b)], d: [-c, 0] },
      { v: [P(0, S), P(0, c), P(c, S)], d: [b, -c] }
    ];
    tris.forEach(function (tr) {
      tr.g = el("g", {}, s);
      el("polygon", { points: pts(tr.v), fill: "rgba(47,107,255,.32)", stroke: AZUL_F, "stroke-width": 4, "stroke-linejoin": "round" }, tr.g);
    });
    el("rect", { x: X, y: Y, width: S, height: S, fill: "none", stroke: LINHA, "stroke-width": 5 }, s);
    /* medidas do quadrado grande: b + c em cima e à esquerda */
    var g = { "font-size": 34, "font-style": "italic", fill: LINHA };
    txt(s, X + b / 2, Y - 14, "b", Object.assign({ "text-anchor": "middle" }, g));
    txt(s, X + b + c / 2, Y - 14, "c", Object.assign({ "text-anchor": "middle" }, g));
    txt(s, X - 16, Y + c / 2 + 12, "c", Object.assign({ "text-anchor": "end" }, g));
    txt(s, X - 16, Y + c + b / 2 + 12, "b", Object.assign({ "text-anchor": "end" }, g));
    el("path", { d: "M" + (X + b) + " " + (Y - 8) + " v16 M" + X + " " + (Y + c) + " h-14", stroke: LINHA, "stroke-width": 3 }, s);
    var rot = txt(s, X + S / 2, Y + S + 62, "", { "text-anchor": "middle", "font-size": 32, fill: ROXO });
    return { tris: tris, la: la, lb: lb, lc: lc, rot: rot };
  }, function (e, t) {
    var v = chave([[0, 0], [3, 0], [6, 1], [10, 1], [13, 0]], t);
    e.tris.forEach(function (tr) { tr.g.setAttribute("transform", "translate(" + (tr.d[0] * v).toFixed(1) + " " + (tr.d[1] * v).toFixed(1) + ")"); });
    e.la.style.opacity = Math.max(0, 1 - v * 3);
    e.lb.style.opacity = e.lc.style.opacity = Math.max(0, v * 3 - 2);
    e.rot.textContent = v < .02 ? "quatro triângulos + a²" : v > .98 ? "quatro triângulos + b² + c²" : "";
  }, 0, 1.5);

  /* ---------- 2. Quadradinhos: 9 + 16 = 25 ---------- */
  registra("gpb-quadradinhos", function (box) {
    var u = +(box.dataset.u || 42), Cx = 3 * u + 20, Cy = 7 * u + 20, s = svg(box, 10 * u + 40, 11 * u + 40);
    var A = [Cx, Cy - 3 * u], B = [Cx + 4 * u, Cy];
    var e1 = [.8 * u, .6 * u], e2 = [.6 * u, -.8 * u];
    el("polygon", { points: pts([[Cx, Cy], [Cx + 4 * u, Cy], [Cx + 4 * u, Cy + 4 * u], [Cx, Cy + 4 * u]]), fill: "none", stroke: AZUL, "stroke-width": 3, "stroke-dasharray": "8 7" }, s);
    el("polygon", { points: pts([[Cx - 3 * u, Cy - 3 * u], [Cx, Cy - 3 * u], [Cx, Cy], [Cx - 3 * u, Cy]]), fill: "none", stroke: LILAS, "stroke-width": 3, "stroke-dasharray": "8 7" }, s);
    el("polygon", { points: pts([A, B, [B[0] + 3 * u, B[1] - 4 * u], [A[0] + 3 * u, A[1] - 4 * u]]), fill: "none", stroke: ROXO, "stroke-width": 3, "stroke-dasharray": "8 7" }, s);
    var pecas = [], alvos = [], i, j;
    for (i = 0; i < 5; i++) for (j = 0; j < 5; j++) alvos.push([A[0] + (i + .5) * e1[0] + (j + .5) * e2[0], A[1] + (i + .5) * e1[1] + (j + .5) * e2[1]]);
    alvos.sort(function (p, q) { return p[1] - q[1] || p[0] - q[0]; });
    var origem = [];
    for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) origem.push([Cx - 3 * u + (j + .5) * u, Cy - 3 * u + (i + .5) * u, LILAS]);
    for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) origem.push([Cx + (j + .5) * u, Cy + (i + .5) * u, AZUL]);
    origem.forEach(function (o, n) {
      var g = el("g", {}, s);
      el("rect", { x: -u / 2 + 2, y: -u / 2 + 2, width: u - 4, height: u - 4, rx: u / 6, fill: o[2], "fill-opacity": .9 }, g);
      pecas.push({ g: g, de: o, para: alvos[n], atraso: (n % 9) * .09 + (n < 9 ? 0 : .5) });
    });
    el("polygon", { points: pts([A, B, [Cx, Cy]]), fill: "#fff", stroke: LINHA, "stroke-width": 5, "stroke-linejoin": "round" }, s);
    el("path", { d: "M" + (Cx + 20) + " " + Cy + " V" + (Cy - 20) + " H" + Cx, fill: "none", stroke: LINHA, "stroke-width": 3 }, s);
    txt(s, Cx - 1.5 * u, Cy - 3 * u - 16, "3² = 9", { "text-anchor": "middle", "font-size": 30, fill: ROXO });
    txt(s, Cx + 4 * u + 18, Cy + 2.2 * u, "4² = 16", { "text-anchor": "start", "font-size": 30, fill: AZUL_F });
    var n25 = txt(s, A[0] + 2.5 * e1[0] + 5.6 * e2[0], A[1] + 2.5 * e1[1] + 5.6 * e2[1], "5² = 25", { "text-anchor": "middle", "font-size": 34, fill: ROXO_T });
    return { pecas: pecas, n25: n25 };
  }, function (e, t) {
    var u = chave([[0, 0], [2, 0], [6, 1], [10, 1], [13, 0]], t);
    e.pecas.forEach(function (p) {
      var v = suave(u * 2.3 - p.atraso);
      var x = p.de[0] + (p.para[0] - p.de[0]) * v, y = p.de[1] + (p.para[1] - p.de[1]) * v;
      p.g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + (36.87 * v).toFixed(2) + ")");
    });
    e.n25.style.opacity = Math.max(0, (u - .8) / .2);
  }, 0, 8);

  /* ---------- 3. O tipo do triângulo pelo maior lado ---------- */
  registra("gpb-tipo", function (box) {
    var s = svg(box, 760, 470), V = [240, 410], u = 90;
    var lado = el("line", { stroke: VERMELHO, "stroke-width": 7, "stroke-linecap": "round" }, s);
    el("line", { x1: V[0], y1: V[1], x2: V[0] + 4 * u, y2: V[1], stroke: LINHA, "stroke-width": 7, "stroke-linecap": "round" }, s);
    var c = el("line", { x1: V[0], y1: V[1], stroke: LINHA, "stroke-width": 7, "stroke-linecap": "round" }, s);
    var ang = el("path", { fill: "rgba(101,81,209,.16)", stroke: ROXO, "stroke-width": 4 }, s);
    txt(s, V[0] + 2 * u, V[1] + 46, "b = 4", { "text-anchor": "middle", "font-size": 32, fill: LINHA });
    var ct = txt(s, 0, 0, "c = 3", { "text-anchor": "end", "font-size": 32, fill: LINHA });
    var at = txt(s, 0, 0, "a", { "font-size": 38, "font-style": "italic", fill: VERMELHO });
    var gt = txt(s, V[0], V[1] - 70, "", { "text-anchor": "middle", "font-size": 28, fill: ROXO });
    return { V: V, u: u, lado: lado, c: c, ang: ang, ct: ct, at: at, gt: gt, box: box };
  }, function (e, t) {
    var g = chave([[0, 90], [2, 90], [4, 65], [6.5, 65], [8.5, 90], [10.5, 90], [12.5, 120], [15, 120], [17, 90]], t);
    var V = e.V, u = e.u, P = pol(V[0], V[1], 3 * u, g), Q = [V[0] + 4 * u, V[1]];
    e.c.setAttribute("x2", P[0].toFixed(1)); e.c.setAttribute("y2", P[1].toFixed(1));
    e.lado.setAttribute("x1", P[0].toFixed(1)); e.lado.setAttribute("y1", P[1].toFixed(1)); e.lado.setAttribute("x2", Q[0]); e.lado.setAttribute("y2", Q[1]);
    var reto = Math.abs(g - 90) < .6;
    e.ang.setAttribute("d", reto ? "M" + (V[0] + 34) + " " + V[1] + " V" + (V[1] - 34) + " H" + V[0] + " Z" : setor(V[0], V[1], 50, 0, g));
    var m = pol(V[0], V[1], 1.5 * u, g);
    e.ct.setAttribute("x", (m[0] - 18).toFixed(1)); e.ct.setAttribute("y", m[1].toFixed(1));
    e.at.setAttribute("x", ((P[0] + Q[0]) / 2 + 16).toFixed(1)); e.at.setAttribute("y", ((P[1] + Q[1]) / 2 - 10).toFixed(1));
    var p2 = pol(V[0], V[1], 88, g / 2);
    e.gt.setAttribute("x", p2[0].toFixed(1)); e.gt.setAttribute("y", (p2[1] + 10).toFixed(1));
    e.gt.textContent = Math.round(g) + "°";
    var a2 = 25 - 24 * Math.cos(rad(g)), tipo = reto ? "retângulo" : a2 < 25 ? "acutângulo" : "obtusângulo";
    var sl = e.box.closest(".slide"), q;
    if (sl && (q = sl.querySelector("[data-a2]"))) q.textContent = num(reto ? 25 : a2, 1).replace(",0", "");
    if (sl && (q = sl.querySelector("[data-sinal]"))) q.textContent = reto ? "=" : a2 < 25 ? "<" : ">";
    if (sl && (q = sl.querySelector("[data-tipo]"))) q.textContent = tipo;
  }, 0, 0);

  /* ---------- 4. Três triângulos semelhantes ---------- */
  registra("gpb-semelhantes", function (box) {
    var s = svg(box, 820, 500), B = [60, 400], C = [700, 400], A = [260, 103.4], H = [260, 400];
    function cunha(pai, V, g1, g2, r, cor, borda) { el("path", { d: setor(V[0], V[1], r, g1, g2), fill: cor, stroke: borda, "stroke-width": 3 }, pai); }
    function reto(pai, V, g1, q) { var p1 = pol(V[0], V[1], q, g1), p2 = pol(V[0], V[1], q * Math.SQRT2, g1 + 45), p3 = pol(V[0], V[1], q, g1 + 90); el("path", { d: "M" + pts([p1, p2, p3]).replace(/ /g, " L"), fill: "none", stroke: LINHA, "stroke-width": 3 }, pai); }
    var gB = dir(B, A), gC = dir(C, A);
    el("polygon", { points: pts([B, C, A]), fill: "none", stroke: "#BFB6E6", "stroke-width": 3, "stroke-dasharray": "10 8" }, s);
    var esq = el("g", {}, s), dirg = el("g", {}, s);
    el("polygon", { points: pts([B, H, A]), fill: "rgba(140,123,234,.22)", stroke: LINHA, "stroke-width": 5, "stroke-linejoin": "round" }, esq);
    cunha(esq, B, 0, gB, 52, "rgba(47,107,255,.3)", AZUL);
    cunha(esq, A, dir(A, B) + 360, 270, 46, "rgba(255,209,12,.55)", "#C99A00");
    reto(esq, H, 90, 22);
    el("polygon", { points: pts([H, C, A]), fill: "rgba(47,107,255,.14)", stroke: LINHA, "stroke-width": 5, "stroke-linejoin": "round" }, dirg);
    cunha(dirg, C, gC, 180, 60, "rgba(255,209,12,.55)", "#C99A00");
    cunha(dirg, A, 270, dir(A, C) + 360, 46, "rgba(47,107,255,.3)", AZUL);
    reto(dirg, H, 0, 22);
    var gr = el("g", {}, s);
    reto(gr, A, dir(A, B) + 360, 24);
    var f = { "font-size": 30, fill: ROXO_T };
    var lA = txt(s, A[0] - 8, A[1] - 18, "A", f), lB = txt(s, B[0] - 36, B[1] + 10, "B", f), lC = txt(s, C[0] + 14, C[1] + 10, "C", f), lH = txt(s, H[0] - 10, H[1] + 40, "H", f);
    return { esq: esq, dir: dirg, gr: gr, lH: lH };
  }, function (e, t) {
    var v = chave([[0, 0], [2, 0], [4.5, 1], [9, 1], [11.5, 0]], t);
    e.esq.setAttribute("transform", "translate(" + (-60 * v).toFixed(1) + " " + (40 * v).toFixed(1) + ")");
    e.dir.setAttribute("transform", "translate(" + (80 * v).toFixed(1) + " " + (40 * v).toFixed(1) + ")");
    e.gr.style.opacity = 1 - v;
    e.lH.style.opacity = 1 - v;
  }, 0, 6);

  /* ---------- 5. Triangulação: n − 2 triângulos ---------- */
  var NOMES = { 3: "triângulo", 4: "quadrilátero", 5: "pentágono", 6: "hexágono", 7: "heptágono", 8: "octógono" };
  var PASSO_N = 5.2;
  registra("gpb-triangulacao", function (box) {
    return { s: svg(box, 520, 570), n: 0, g: null };
  }, function (e, t) {
    var k = Math.floor(t / PASSO_N) % 6, n = 3 + k, tl = t - Math.floor(t / PASSO_N) * PASSO_N;
    if (e.n !== n) {
      e.n = n;
      if (e.g) e.g.remove();
      var g = e.g = el("g", {}, e.s), cx = 260, cy = 250, R = 200, vs = [], i, j;
      for (i = 0; i < n; i++) vs.push(pol(cx, cy, R, 90 + 360 * i / n));
      e.tris = [];
      for (j = 1; j < n - 1; j++) e.tris.push(el("polygon", { points: pts([vs[0], vs[j], vs[j + 1]]), fill: j % 2 ? AZUL_C : "#FFF4C2", opacity: 0 }, g));
      el("polygon", { points: pts(vs), fill: "none", stroke: AZUL, "stroke-width": 6, "stroke-linejoin": "round" }, g);
      e.diags = [];
      for (j = 2; j < n - 1; j++) {
        var L = Math.hypot(vs[j][0] - vs[0][0], vs[j][1] - vs[0][1]);
        e.diags.push({ l: el("line", { x1: vs[0][0], y1: vs[0][1], x2: vs[j][0], y2: vs[j][1], stroke: ROXO_T, "stroke-width": 4, "stroke-dasharray": L, "stroke-dashoffset": L }, g), L: L });
      }
      el("circle", { cx: vs[0][0], cy: vs[0][1], r: 12, fill: AMARELO, stroke: "#fff", "stroke-width": 4 }, g);
      e.nums = e.tris.map(function (tr, i2) {
        var a = vs[0], b = vs[i2 + 1], c = vs[i2 + 2];
        return txt(g, (a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3 + 10, String(i2 + 1), { "text-anchor": "middle", opacity: 0, "font-size": 30, fill: AZUL_F });
      });
      txt(g, 260, 512, NOMES[n] + " · " + n + " lados", { "text-anchor": "middle", "font-size": 32, fill: ROXO_T });
      e.conta = txt(g, 260, 556, (n - 2) + (n === 3 ? " triângulo" : " triângulos") + " · Sᵢ = " + (n - 2) + " · 180° = " + ((n - 2) * 180) + "°", { "text-anchor": "middle", "font-size": 28, fill: AZUL_F, opacity: 0 });
    }
    e.diags.forEach(function (d, i) { d.l.setAttribute("stroke-dashoffset", d.L * (1 - suave((tl - 0.5 - i * 0.6) / 0.6))); });
    var t2 = 0.6 + e.diags.length * 0.6;
    e.tris.forEach(function (tr, i) { var o = suave((tl - t2 - i * 0.35) / 0.4); tr.setAttribute("opacity", o); e.nums[i].setAttribute("opacity", o); });
    e.conta.setAttribute("opacity", suave((tl - t2 - e.tris.length * 0.35 - 0.2) / 0.4));
  }, 0, 3 * PASSO_N + 4.9);

  /* ---------- 6. A volta no polígono: os ângulos externos fecham 360° ---------- */
  registra("gpb-volta", function (box) {
    var s = svg(box, 860, 520), V = [[120, 430], [400, 430], [480, 250], [280, 100], [90, 240]], n = V.length, O = [700, 260];
    var CORES = [AZUL, AMARELO, ROXO, "#2BB673", "#F08A3C"];
    el("polygon", { points: pts(V), fill: AZUL_C, stroke: AZUL, "stroke-width": 6, "stroke-linejoin": "round" }, s);
    var ext = [], cunhas = [];
    for (var i = 0; i < n; i++) {
      var P = V[i], Q = V[(i + 1) % n], R = V[(i + 2) % n];
      var g1 = dir(P, Q), g2 = dir(Q, R), d = ((g2 - g1) % 360 + 360) % 360;
      var F = pol(Q[0], Q[1], 110, g1);
      ext.push(el("line", { x1: Q[0], y1: Q[1], x2: F[0].toFixed(1), y2: F[1].toFixed(1), stroke: CINZA, "stroke-width": 3, "stroke-dasharray": "9 7", opacity: 0 }, s));
      var w = el("path", { fill: CORES[i], "fill-opacity": .8, stroke: "#fff", "stroke-width": 2, opacity: 0 }, s);
      cunhas.push({ w: w, V: Q, g1: g1, g2: g1 + d });
    }
    el("circle", { cx: O[0], cy: O[1], r: 96, fill: "none", stroke: "#BFB6E6", "stroke-width": 3, "stroke-dasharray": "8 8" }, s);
    var ponto = el("circle", { r: 13, fill: AMARELO, stroke: LINHA, "stroke-width": 3 }, s);
    var seta = el("path", { fill: LINHA }, s);
    var total = txt(s, O[0], O[1] + 150, "", { "text-anchor": "middle", "font-size": 34, fill: ROXO_T });
    return { V: V, n: n, O: O, ext: ext, cunhas: cunhas, ponto: ponto, seta: seta, total: total };
  }, function (e, t) {
    var T = 13, tt = t % T, n = e.n, lado = 1.1, andar = n * lado; // 5,5 s andando, 3 s juntando, o resto parado
    var i, k = Math.min(n - 1, Math.floor(tt / lado)), u = Math.min(1, (tt - k * lado) / lado);
    var P = e.V[k], Q = e.V[(k + 1) % n], p = tt < andar ? mistura(P, Q, suave(u)) : e.V[0];
    e.ponto.setAttribute("cx", p[0].toFixed(1)); e.ponto.setAttribute("cy", p[1].toFixed(1));
    var g = tt < andar ? dir(P, Q) : dir(e.V[0], e.V[1]), a = pol(p[0], p[1], 30, g), b = pol(p[0], p[1], 16, g + 140), c = pol(p[0], p[1], 16, g - 140);
    e.seta.setAttribute("d", "M" + pts([a, b, c]).replace(/ /g, " L") + " Z");
    var junta = suave((tt - andar - .3) / 2.4);
    for (i = 0; i < n; i++) {
      var cu = e.cunhas[i], visto = tt >= (i + 1) * lado - .15 || tt >= andar;
      var op = tt > T - .6 ? (T - tt) / .6 : visto ? 1 : 0;
      e.ext[i].setAttribute("opacity", op * (1 - junta) * .9);
      cu.w.setAttribute("opacity", op);
      var C = mistura(cu.V, e.O, junta), r = 46 + 50 * junta;
      cu.w.setAttribute("d", setor(C[0], C[1], r, cu.g1, cu.g2));
    }
    e.total.textContent = junta > .98 ? "os giros somam 360°" : "";
  }, 0, 11);

  /* ---------- 7. Ladrilhamento em volta de um vértice ---------- */
  var CENAS = [{ n: 3, q: 6, cor: "#9DB8FF" }, { n: 4, q: 4, cor: "#C9C0F0" }, { n: 6, q: 3, cor: "#FFE680" }, { n: 5, q: 3, cor: "#F6B9C4" }];
  registra("gpb-ladrilho", function (box) {
    var s = svg(box, 640, 600), P = [320, 280], lado = 120, cenas = [];
    CENAS.forEach(function (c) {
      var g = el("g", { opacity: 0 }, s), ai = (c.n - 2) * 180 / c.n, pecas = [];
      for (var k = 0; k < c.q; k++) {
        var th = k * ai, vs = [P], d = th;
        for (var j = 1; j < c.n; j++) { var ult = vs[j - 1]; vs.push(pol(ult[0], ult[1], lado, d)); d += 360 / c.n; }
        var pg = el("g", {}, g);
        el("polygon", { points: pts(vs), fill: c.cor, stroke: LINHA, "stroke-width": 4, "stroke-linejoin": "round" }, pg);
        el("path", { d: setor(P[0], P[1], 34, th, th + ai), fill: "rgba(101,81,209,.35)", stroke: ROXO, "stroke-width": 2 }, pg);
        pecas.push({ g: pg, meio: th + ai / 2 });
      }
      var buraco = null;
      if (c.q * ai < 360) {
        buraco = el("path", { d: setor(P[0], P[1], 150, c.q * ai, 360), fill: "rgba(194,56,79,.22)", stroke: VERMELHO, "stroke-width": 4, opacity: 0 }, g);
        var m = pol(P[0], P[1], 190, (c.q * ai + 360) / 2);
        buraco.rot = txt(g, m[0], m[1] + 12, "sobra " + (360 - c.q * ai) + "°", { "text-anchor": "middle", "font-size": 30, fill: VERMELHO, opacity: 0 });
      }
      el("circle", { cx: P[0], cy: P[1], r: 9, fill: LINHA }, g);
      var conta = txt(g, P[0], 585, c.q + " · " + ai + "° = " + c.q * ai + "°" + (c.q * ai === 360 ? ": fecha" : ": não fecha"), { "text-anchor": "middle", "font-size": 34, fill: c.q * ai === 360 ? ROXO_T : VERMELHO, opacity: 0 });
      cenas.push({ g: g, pecas: pecas, buraco: buraco, conta: conta });
    });
    return { cenas: cenas };
  }, function (e, t) {
    var D = 5.5, T = D * e.cenas.length, tt = t % T, k = Math.floor(tt / D), tl = tt - k * D;
    e.cenas.forEach(function (c, i) {
      if (i !== k) { c.g.setAttribute("opacity", 0); return; }
      c.g.setAttribute("opacity", Math.min(1, tl / .3, (D - tl) / .3));
      var dt = 2.6 / c.pecas.length;
      c.pecas.forEach(function (p, j) {
        var v = suave((tl - .3 - j * dt) / .6), o = pol(0, 0, 40 * (1 - v), p.meio);
        p.g.setAttribute("transform", "translate(" + o[0].toFixed(1) + " " + o[1].toFixed(1) + ")");
        p.g.setAttribute("opacity", v);
      });
      var fim = suave((tl - 3.1) / .5);
      c.conta.setAttribute("opacity", fim);
      if (c.buraco) { c.buraco.setAttribute("opacity", fim); c.buraco.rot.setAttribute("opacity", fim); }
    });
  }, 0, 2 * 5.5 + 4.5);

  /* ---------- 8. Diagonais do hexágono: 6 · 3 ÷ 2 = 9 ---------- */
  registra("gpb-diagonais", function (box) {
    var s = svg(box, 600, 600), n = 6, cx = 300, cy = 260, R = 210, vs = [], i, j;
    for (i = 0; i < n; i++) vs.push(pol(cx, cy, R, 90 + 360 * i / n));
    el("polygon", { points: pts(vs), fill: AZUL_C, stroke: AZUL, "stroke-width": 6, "stroke-linejoin": "round" }, s);
    var diags = {}, ordem = [];
    for (i = 0; i < n; i++) {
      var lista = [];
      for (j = 0; j < n; j++) {
        if (j === i || (j - i + n) % n === 1 || (i - j + n) % n === 1) continue;
        var ch = Math.min(i, j) + "-" + Math.max(i, j);
        if (!diags[ch]) {
          var L = Math.hypot(vs[j][0] - vs[i][0], vs[j][1] - vs[i][1]);
          diags[ch] = { l: el("line", { x1: vs[i][0], y1: vs[i][1], x2: vs[j][0], y2: vs[j][1], stroke: ROXO_T, "stroke-width": 5, "stroke-linecap": "round", "stroke-dasharray": L, "stroke-dashoffset": L }, s), L: L, dono: i };
        }
        lista.push(ch);
      }
      ordem.push(lista);
    }
    var bolas = vs.map(function (v) { return el("circle", { cx: v[0], cy: v[1], r: 13, fill: "#fff", stroke: AZUL, "stroke-width": 4 }, s); });
    var placar = txt(s, cx, 540, "", { "text-anchor": "middle", "font-size": 32, fill: ROXO_T });
    var fim = txt(s, cx, 584, "", { "text-anchor": "middle", "font-size": 30, fill: AZUL_F });
    return { diags: diags, ordem: ordem, bolas: bolas, placar: placar, fim: fim, n: n };
  }, function (e, t) {
    var D = 1.3, n = e.n, T = n * D + 5, tt = t % T, k = Math.floor(tt / D), tl = tt - k * D;
    var feitos = {}, tracos = 0;
    for (var i = 0; i < n; i++) {
      e.bolas[i].setAttribute("fill", i === k && tt < n * D ? AMARELO : "#fff");
      e.ordem[i].forEach(function (ch) {
        var d = e.diags[ch];
        if (i < k || tt >= n * D) { tracos++; }
        else if (i === k) { tracos += tl > .4 ? 1 : 0; }
        if (d.dono === i) {
          var v = i < k || tt >= n * D ? 1 : i === k ? suave(tl / .9) : 0;
          d.l.setAttribute("stroke-dashoffset", (d.L * (1 - v)).toFixed(1));
        } else if (i === k && tt < n * D) {
          feitos[ch] = true; // já desenhada: pisca amarelo, foi contada de novo
        }
      });
    }
    for (var ch in e.diags) e.diags[ch].l.setAttribute("stroke", feitos[ch] ? "#E0A800" : ROXO_T);
    e.placar.textContent = tt < n * D ? "vértice " + (k + 1) + ": 3 diagonais · traços contados: " + tracos : "6 vértices · 3 diagonais cada = 18 traços";
    e.fim.textContent = tt >= n * D + .6 ? "cada diagonal contada 2 vezes: 18 ÷ 2 = 9" : "";
  }, 0, 6 * 1.3 + 3);

  /* ---------- 9. O paralelogramo que inclina ---------- */
  registra("gpb-paralelogramo", function (box) {
    var s = svg(box, 760, 470), A = [120, 380], AB = 400, AD = 230;
    var corpo = el("polygon", { fill: AZUL_C, stroke: LINHA, "stroke-width": 5, "stroke-linejoin": "round" }, s);
    var d1 = el("line", { stroke: LILAS, "stroke-width": 4 }, s), d2 = el("line", { stroke: LILAS, "stroke-width": 4 }, s);
    var marcas = el("path", { stroke: ROXO_T, "stroke-width": 4, fill: "none" }, s);
    var M = el("circle", { r: 10, fill: AMARELO, stroke: LINHA, "stroke-width": 3 }, s);
    var arcos = [0, 1, 2, 3].map(function (i) { return el("path", { fill: i % 2 ? "rgba(255,209,12,.55)" : "rgba(47,107,255,.3)", stroke: i % 2 ? "#C99A00" : AZUL, "stroke-width": 3 }, s); });
    var rot = [0, 1, 2, 3].map(function () { return txt(s, 0, 0, "", { "text-anchor": "middle", "font-size": 28, fill: ROXO_T }); });
    var letras = "ABCD".split("").map(function (l) { return txt(s, 0, 0, l, { "text-anchor": "middle", "font-size": 30, fill: LINHA }); });
    var soma = txt(s, 380, 455, "", { "text-anchor": "middle", "font-size": 30, fill: AZUL_F });
    return { A: A, AB: AB, AD: AD, corpo: corpo, d1: d1, d2: d2, marcas: marcas, M: M, arcos: arcos, rot: rot, letras: letras, soma: soma };
  }, function (e, t) {
    var g = chave([[0, 65], [2.5, 65], [5.5, 80], [7.5, 80], [10.5, 55], [13, 55], [15, 65]], t);
    var A = e.A, B = [A[0] + e.AB, A[1]], D = pol(A[0], A[1], e.AD, g), C = [D[0] + e.AB, D[1]], V = [A, B, C, D];
    e.corpo.setAttribute("points", pts(V));
    e.d1.setAttribute("x1", A[0]); e.d1.setAttribute("y1", A[1]); e.d1.setAttribute("x2", C[0]); e.d1.setAttribute("y2", C[1]);
    e.d2.setAttribute("x1", B[0]); e.d2.setAttribute("y1", B[1]); e.d2.setAttribute("x2", D[0]); e.d2.setAttribute("y2", D[1]);
    var M = mistura(A, C, .5);
    e.M.setAttribute("cx", M[0].toFixed(1)); e.M.setAttribute("cy", M[1].toFixed(1));
    function tique(P, Q, k) { // k traços no meio do segmento PQ
      var m = mistura(P, Q, .5), a = dir(P, Q) + 90, s = "";
      for (var j = 0; j < k; j++) { var o = pol(m[0], m[1], (j - (k - 1) / 2) * 9, a - 90), p1 = pol(o[0], o[1], 10, a), p2 = pol(o[0], o[1], -10, a); s += "M" + p1[0].toFixed(1) + " " + p1[1].toFixed(1) + " L" + p2[0].toFixed(1) + " " + p2[1].toFixed(1) + " "; }
      return s;
    }
    e.marcas.setAttribute("d", tique(A, M, 1) + tique(M, C, 1) + tique(B, M, 2) + tique(M, D, 2));
    var ang = [[0, g], [g, 180], [180, 180 + g], [180 + g, 360]], med = [g, 180 - g, g, 180 - g];
    V.forEach(function (P, i) {
      e.arcos[i].setAttribute("d", setor(P[0], P[1], 44, ang[i][0], ang[i][1]));
      var q = pol(P[0], P[1], 82, (ang[i][0] + ang[i][1]) / 2);
      e.rot[i].setAttribute("x", q[0].toFixed(1)); e.rot[i].setAttribute("y", (q[1] + 10).toFixed(1));
      e.rot[i].textContent = Math.round(med[i]) + "°";
      var l = pol(P[0], P[1], 34, (ang[i][0] + ang[i][1]) / 2 + 180);
      e.letras[i].setAttribute("x", l[0].toFixed(1)); e.letras[i].setAttribute("y", (l[1] + 11).toFixed(1));
    });
    e.soma.textContent = Math.round(g) + "° + " + Math.round(180 - g) + "° = 180°";
  }, 0, 1);

  /* ---------- 10. A moldura que entorta: diagonais iguais só com cantos retos ---------- */
  registra("gpb-moldura", function (box) {
    var s = svg(box, 760, 500), A = [130, 380], k = 7; // 7 px por centímetro: 60 cm e 40 cm
    var corpo = el("polygon", { fill: "none", stroke: "#B07A3B", "stroke-width": 16, "stroke-linejoin": "round" }, s);
    var d1 = el("line", { stroke: AZUL, "stroke-width": 5, "stroke-linecap": "round" }, s), d2 = el("line", { stroke: VERMELHO, "stroke-width": 5, "stroke-linecap": "round" }, s);
    var canto = el("path", { fill: "none", stroke: LINHA, "stroke-width": 3 }, s);
    var t1 = txt(s, 140, 460, "", { "font-size": 30, fill: AZUL_F }), t2 = txt(s, 440, 460, "", { "font-size": 30, fill: VERMELHO });
    var tg = txt(s, 130, 345, "", { "font-size": 28, fill: ROXO_T });
    return { A: A, k: k, corpo: corpo, d1: d1, d2: d2, canto: canto, t1: t1, t2: t2, tg: tg };
  }, function (e, t) {
    var g = chave([[0, 90], [2.5, 90], [5, 72], [7, 72], [9.5, 90], [12, 90], [14.5, 108], [16.5, 108], [19, 90]], t);
    var A = e.A, B = [A[0] + 60 * e.k, A[1]], D = pol(A[0], A[1], 40 * e.k, g), C = [D[0] + 60 * e.k, D[1]];
    e.corpo.setAttribute("points", pts([A, B, C, D]));
    e.d1.setAttribute("x1", A[0]); e.d1.setAttribute("y1", A[1]); e.d1.setAttribute("x2", C[0].toFixed(1)); e.d1.setAttribute("y2", C[1].toFixed(1));
    e.d2.setAttribute("x1", B[0]); e.d2.setAttribute("y1", B[1]); e.d2.setAttribute("x2", D[0].toFixed(1)); e.d2.setAttribute("y2", D[1].toFixed(1));
    var reto = Math.abs(g - 90) < .6;
    e.canto.setAttribute("d", reto ? "M" + (A[0] + 30) + " " + A[1] + " V" + (A[1] - 30) + " H" + A[0] : arco(A[0], A[1], 34, 0, g));
    var c1 = Math.sqrt(3600 + 1600 + 2 * 60 * 40 * Math.cos(rad(g))), c2 = Math.sqrt(3600 + 1600 - 2 * 60 * 40 * Math.cos(rad(g)));
    if (reto) c1 = c2 = Math.sqrt(5200);
    e.t1.textContent = "AC ≈ " + num(c1, 1) + " cm";
    e.t2.textContent = "BD ≈ " + num(c2, 1) + " cm";
    e.tg.textContent = Math.round(g) + "°";
    e.tg.setAttribute("x", A[0] + 42); e.tg.setAttribute("y", A[1] - 40);
  }, 0, 1);

  /* ---------- 11. A base média: do trapézio ao triângulo ---------- */
  registra("gpb-base-media", function (box) {
    var s = svg(box, 760, 500), k = 34, Y0 = 400, H = 280, X0 = 100; // B = 16 (544 px)
    var corpo = el("polygon", { fill: AZUL_C, stroke: LINHA, "stroke-width": 5, "stroke-linejoin": "round" }, s);
    var media = el("line", { stroke: "#E0A800", "stroke-width": 8, "stroke-linecap": "round" }, s);
    var m1 = el("circle", { r: 9, fill: AMARELO, stroke: LINHA, "stroke-width": 3 }, s), m2 = el("circle", { r: 9, fill: AMARELO, stroke: LINHA, "stroke-width": 3 }, s);
    txt(s, X0 + 8 * k, Y0 + 44, "B = 16", { "text-anchor": "middle", "font-size": 30, fill: LINHA });
    var tb = txt(s, 0, 0, "", { "text-anchor": "middle", "font-size": 30, fill: LINHA });
    var tm = txt(s, X0 + 8 * k, 0, "", { "text-anchor": "middle", "font-size": 30, fill: "#9A6F00" });
    var conta = txt(s, 380, 488, "", { "text-anchor": "middle", "font-size": 30, fill: ROXO_T });
    return { k: k, Y0: Y0, H: H, X0: X0, corpo: corpo, media: media, m1: m1, m2: m2, tb: tb, tm: tm, conta: conta };
  }, function (e, t) {
    var b = chave([[0, 10], [2.5, 10], [5.5, 4], [7.5, 4], [10.5, 0], [13.5, 0], [16.5, 10]], t);
    b = Math.round(b * 10) / 10;
    var k = e.k, X0 = e.X0, Y0 = e.Y0, Y1 = Y0 - e.H, cx = X0 + 8 * k, A = [X0, Y0], B = [X0 + 16 * k, Y0], C = [cx + 2 * k + b / 2 * k, Y1], D = [cx + 2 * k - b / 2 * k, Y1];
    e.corpo.setAttribute("points", pts(b > 0.05 ? [A, B, C, D] : [A, B, C]));
    var P = mistura(A, D, .5), Q = mistura(B, C, .5);
    e.media.setAttribute("x1", P[0].toFixed(1)); e.media.setAttribute("y1", P[1]); e.media.setAttribute("x2", Q[0].toFixed(1)); e.media.setAttribute("y2", Q[1]);
    e.m1.setAttribute("cx", P[0].toFixed(1)); e.m1.setAttribute("cy", P[1]); e.m2.setAttribute("cx", Q[0].toFixed(1)); e.m2.setAttribute("cy", Q[1]);
    e.tb.setAttribute("x", ((C[0] + D[0]) / 2).toFixed(1)); e.tb.setAttribute("y", Y1 - 18);
    e.tb.textContent = b > 0.05 ? "b = " + num(b, b % 1 ? 1 : 0) : "";
    var m = (16 + b) / 2;
    e.tm.setAttribute("y", P[1] - 16); e.tm.textContent = "m = " + num(m, m % 1 ? 1 : 0);
    e.conta.textContent = b > 0.05 ? "m = (16 + " + num(b, b % 1 ? 1 : 0) + ") ÷ 2 = " + num(m, m % 1 ? 1 : 0) : "triângulo (b = 0): m = 16 ÷ 2 = 8";
  }, 0, 0);

  document.addEventListener("DOMContentLoaded", function () {
    nomes.forEach(function (n) {
      document.querySelectorAll('[data-anima="' + n + '"]').forEach(function (b) { window.QuarksAnimacoes[n].inicia(b); });
    });
  });
})();
