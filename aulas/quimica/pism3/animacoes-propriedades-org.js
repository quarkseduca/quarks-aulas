/* Animações de Propriedades dos compostos orgânicos (Química, PISM III). Prefixo po3-.
   Só se movem na tela aberta e depois que a figura aparece (data-anima-passo). Com prefers-reduced-motion,
   mostram o quadro final, parado. Tocam uma vez e ficam no quadro final (os gráficos se desenham e ficam).
   - po3-alcanos: gráfico do ponto de ebulição (1 atm) dos alcanos de cadeia normal, de 1 a 10 carbonos; a linha dos
     25 °C separa os gases dos líquidos. Valores de tabela: −162, −89, −42, −0,5, 36, 69, 98, 126, 151, 174 °C.
   - po3-ramifica: os três isômeros C5H12 (pentano, metilbutano, dimetilpropano), cada um com uma vizinha igual;
     as vizinhas se encostam e as linhas amarelas mostram os pontos de contato: menos contato, PE menor (36, 28 e 10 °C).
   - po3-interacoes: barras do PE de compostos de massa molar 44 a 46 g/mol, uma por vez, com o tipo de interação:
     propano −42, metoximetano −24, etanal 20, etanol 78, ácido metanoico 101 °C.
   - po3-solub: solubilidade em água dos álcoois de cadeia normal (g/100 g): metanol, etanol e propan-1-ol miscíveis;
     butan-1-ol 7,9; pentan-1-ol 2,2; hexan-1-ol 0,6. A cadeia apolar (cinza) cresce a cada barra.
   - po3-proveta: 50 mL de gasolina sobre 50 mL de água salgada; agitada, o etanol (pontos brancos) passa para a água
     e a camada de baixo sobe até 65 mL: 15 mL de etanol, 30% da gasolina.
   - po3-camadas: gotas de óleo (0,92), água (1,00) e tetraclorometano (1,59 g/mL) misturadas num tubo se arrumam em
     três camadas: óleo em cima, água no meio, CCl4 embaixo. */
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
  var ROXO = "#6551D1", ROXO_T = "#4B39B3", CARVAO = "#292B2C", CINZA = "#5E5A70", OX = "#E5533D", CC = "#3A3550";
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
  function pos(g, x, y) { g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")"); }
  function T(pai, s, x, y, at) { var a = { x: x, y: y, "font-family": FONTE, "font-weight": 700, "font-size": 20, fill: CARVAO }; for (var k in at) a[k] = at[k]; return txt(pai, s, a); }
  function br(v) { return String(v).replace(".", ",").replace("-", "−"); }

  /* ---------------- po3-alcanos ---------------- */
  var PE = [-162, -89, -42, -0.5, 36, 69, 98, 126, 151, 174];
  function montaAl(box) {
    var o = svgDe(box), svg = o.svg, W = o.W, H = o.H;
    var S = {}, x0 = 90, x1 = W - 30, y0 = H - 60, y1 = 30, tmin = -180, tmax = 200;
    var X = function (n) { return x0 + (n - 1) * (x1 - x0) / 9; }, Y = function (t) { return y0 - (t - tmin) * (y0 - y1) / (tmax - tmin); };
    for (var t = -150; t <= 200; t += 50) {
      el("line", { x1: x0, x2: x1, y1: Y(t), y2: Y(t), stroke: "#E4E0F5", "stroke-width": 1.5 }, svg);
      T(svg, br(t), x0 - 12, Y(t) + 7, { "text-anchor": "end", fill: CINZA, "font-size": 18 });
    }
    el("line", { x1: x0, x2: x0, y1: y1, y2: y0, stroke: CARVAO, "stroke-width": 2.5 }, svg);
    el("line", { x1: x0, x2: x1, y1: y0, y2: y0, stroke: CARVAO, "stroke-width": 2.5 }, svg);
    for (var n = 1; n <= 10; n++) T(svg, n, X(n), y0 + 26, { "text-anchor": "middle", "font-size": 19 });
    T(svg, "número de carbonos", (x0 + x1) / 2, y0 + 54, { "text-anchor": "middle", fill: CINZA, "font-size": 19 });
    T(svg, "PE (°C)", x0 - 12, y1 - 10, { "text-anchor": "end", fill: CINZA, "font-size": 19 });
    S.l25 = el("line", { x1: x0, x2: x1, y1: Y(25), y2: Y(25), stroke: OX, "stroke-width": 3, "stroke-dasharray": "10 7" }, svg);
    S.t25 = T(svg, "25 °C", x1, Y(25) - 10, { "text-anchor": "end", fill: OX, "font-weight": 800 });
    S.gas = T(svg, "gases", X(2.5), Y(25) + 34, { "text-anchor": "middle", fill: OX, "font-weight": 800 });
    S.liq = T(svg, "líquidos", X(7.6), Y(25) + 34, { "text-anchor": "middle", fill: ROXO_T, "font-weight": 800 });
    var d = PE.map(function (v, i) { return (i ? "L" : "M") + X(i + 1).toFixed(1) + " " + Y(v).toFixed(1); }).join(" ");
    S.linha = el("path", { d: d, fill: "none", stroke: ROXO, "stroke-width": 5, "stroke-linejoin": "round" }, svg);
    S.comp = S.linha.getTotalLength ? S.linha.getTotalLength() : 1000;
    S.pts = PE.map(function (v, i) { return el("circle", { cx: X(i + 1), cy: Y(v), r: 7, fill: ROXO, stroke: "#fff", "stroke-width": 2 }, svg); });
    box._S = S;
  }
  function quadroAl(S, t) {
    var u = fase(t, 0.3, 4.3);
    S.linha.setAttribute("stroke-dasharray", S.comp + " " + S.comp);
    S.linha.setAttribute("stroke-dashoffset", (S.comp * (1 - u)).toFixed(1));
    S.pts.forEach(function (p, i) { p.setAttribute("opacity", (u >= i / 9 - 0.001 ? 1 : 0)); });
    var v = fase(t, 4.4, 5.2);
    [S.l25, S.t25, S.gas, S.liq].forEach(function (e) { e.setAttribute("opacity", v.toFixed(2)); });
  }
  registra("po3-alcanos", montaAl, quadroAl, 6);

  /* ---------------- po3-ramifica ---------------- */
  function molec(pai, tipo, esc) { // desenho em esqueleto de C (bolinhas)
    var g = el("g", {}, pai), pts;
    if (tipo === 0) pts = [[0, 0], [34, 20], [68, 0], [102, 20], [136, 0]];
    else if (tipo === 1) pts = [[0, 10], [34, 30], [68, 10], [102, 30], [34, 66]];
    else pts = [[40, 40], [0, 40], [80, 40], [40, 0], [40, 80]];
    var lig = tipo === 2 ? [[0, 1], [0, 2], [0, 3], [0, 4]] : (tipo === 1 ? [[0, 1], [1, 2], [2, 3], [1, 4]] : [[0, 1], [1, 2], [2, 3], [3, 4]]);
    lig.forEach(function (l) { el("line", { x1: pts[l[0]][0], y1: pts[l[0]][1], x2: pts[l[1]][0], y2: pts[l[1]][1], stroke: CC, "stroke-width": 5, "stroke-linecap": "round" }, g); });
    pts.forEach(function (p) { el("circle", { cx: p[0], cy: p[1], r: 14, fill: "#8C7BEA", stroke: "#fff", "stroke-width": 2 }, g); });
    return { g: g, pts: pts };
  }
  function montaR(box) {
    var o = svgDe(box), svg = o.svg, W = o.W, H = o.H;
    var S = { linhas: [], W: W }, nomes = ["pentano", "metilbutano", "dimetilpropano"], pe = ["36 °C", "28 °C", "10 °C"];
    var col = W / 3;
    S.pares = [0, 1, 2].map(function (k) {
      var cx = k * col + 40;
      var a = molec(svg, k), b = molec(svg, k);
      pos(a.g, cx, 30);
      var gl = el("g", {}, svg);
      var nl = k === 0 ? 5 : (k === 1 ? 3 : 1);
      var ls = [];
      for (var i = 0; i < nl; i++) ls.push(el("line", { stroke: "#FFD10C", "stroke-width": 5, "stroke-dasharray": "5 5", "stroke-linecap": "round" }, gl));
      T(svg, nomes[k], cx + 70, H - 56, { "text-anchor": "middle", "font-weight": 800, "font-size": 21, fill: ROXO_T });
      var tp = T(svg, "PE " + pe[k], cx + 70, H - 24, { "text-anchor": "middle", "font-weight": 800, "font-size": 23, fill: OX });
      return { a: a, b: b, cx: cx, ls: ls, tp: tp, k: k };
    });
    box._S = S;
  }
  function quadroR(S, t) {
    var u = fase(t, 0.4, 2.2), v = fase(t, 2.4, 3.2), w = fase(t, 3.4, 4.2);
    S.pares.forEach(function (p) {
      var dist = p.k === 2 ? 122 : 66, y = 30 + dist + (1 - u) * 90;
      pos(p.b.g, p.cx, y);
      p.ls.forEach(function (l, i) {
        var idx = p.k === 0 ? i : (p.k === 1 ? [0, 2, 3][i] : 4);
        var pa = p.a.pts[idx], pb = p.b.pts[p.k === 2 ? 3 : idx];
        l.setAttribute("x1", p.cx + pa[0]); l.setAttribute("y1", 30 + pa[1] + 14);
        l.setAttribute("x2", p.cx + pb[0]); l.setAttribute("y2", y + pb[1] - 14);
        l.setAttribute("opacity", v.toFixed(2));
      });
      p.tp.setAttribute("opacity", w.toFixed(2));
    });
  }
  registra("po3-ramifica", montaR, quadroR, 5);

  /* ---------------- po3-interacoes ---------------- */
  var INT = [["propano", -42, "dipolo induzido", "#8C7BEA"], ["metoximetano", -24, "dipolo permanente", "#3B6FD8"], ["etanal", 20, "dipolo permanente", "#3B6FD8"], ["etanol", 78, "ligação de H", "#E5533D"], ["ácido metanoico", 101, "lig. de H em dímero", "#B0291A"]];
  function montaI(box) {
    var o = svgDe(box), svg = o.svg, W = o.W, H = o.H;
    var S = { bar: [] }, x0 = 70, y0 = H - 92, y1 = 40, tmin = -60, tmax = 120;
    var Y = function (t) { return y0 - (t - tmin) * (y0 - y1) / (tmax - tmin); };
    [-60, -30, 0, 30, 60, 90, 120].forEach(function (t) {
      el("line", { x1: x0, x2: W - 10, y1: Y(t), y2: Y(t), stroke: t === 0 ? CINZA : "#E4E0F5", "stroke-width": t === 0 ? 2.5 : 1.5 }, svg);
      T(svg, br(t), x0 - 10, Y(t) + 7, { "text-anchor": "end", fill: CINZA, "font-size": 18 });
    });
    T(svg, "PE (°C)", x0 - 10, y1 - 14, { "text-anchor": "end", fill: CINZA, "font-size": 18 });
    var larg = (W - x0 - 20) / INT.length;
    INT.forEach(function (d, i) {
      var cx = x0 + 10 + larg * i + larg / 2;
      var r = el("rect", { x: cx - larg * 0.32, width: larg * 0.64, rx: 8, fill: d[3] }, svg);
      var v = T(svg, br(d[1]) + " °C", cx, 0, { "text-anchor": "middle", "font-weight": 800, "font-size": 21 });
      var n = T(svg, d[0], cx, y0 + 30, { "text-anchor": "middle", "font-weight": 800, "font-size": 19, fill: ROXO_T });
      var it = T(svg, d[2], cx, y0 + 56, { "text-anchor": "middle", "font-size": 16, fill: d[3] });
      S.bar.push({ r: r, v: v, n: n, it: it, val: d[1], t0: 0.4 + i * 0.9 });
    });
    S.Y = Y; box._S = S;
  }
  function quadroI(S, t) {
    S.bar.forEach(function (b) {
      var u = fase(t, b.t0, b.t0 + 0.8), val = b.val * u, ya = S.Y(0), yb = S.Y(val);
      b.r.setAttribute("y", Math.min(ya, yb).toFixed(1)); b.r.setAttribute("height", Math.abs(ya - yb).toFixed(1));
      b.v.setAttribute("y", (b.val >= 0 ? yb - 10 : yb + 26).toFixed(1));
      [b.r, b.v, b.n, b.it].forEach(function (e) { e.setAttribute("opacity", fase(t, b.t0 - 0.2, b.t0 + 0.1).toFixed(2)); });
      b.v.setAttribute("opacity", fase(t, b.t0 + 0.6, b.t0 + 0.9).toFixed(2));
    });
  }
  registra("po3-interacoes", montaI, quadroI, 6);

  /* ---------------- po3-solub ---------------- */
  var SOL = [["metanol", 1, null], ["etanol", 2, null], ["propan-1-ol", 3, null], ["butan-1-ol", 4, 7.9], ["pentan-1-ol", 5, 2.2], ["hexan-1-ol", 6, 0.6]];
  function montaSo(box) {
    var o = svgDe(box), svg = o.svg, W = o.W, H = o.H;
    var S = { bar: [] }, x0 = 20, y0 = H - 100, y1 = 30, vmax = 10;
    var larg = (W - 40) / SOL.length;
    el("line", { x1: x0, x2: W - 10, y1: y0, y2: y0, stroke: CARVAO, "stroke-width": 2.5 }, svg);
    SOL.forEach(function (d, i) {
      var cx = x0 + larg * i + larg / 2, h = d[2] === null ? (y0 - y1) : (y0 - y1) * d[2] / vmax;
      var r = el("rect", { x: cx - larg * 0.3, width: larg * 0.6, rx: 8, fill: d[2] === null ? "#3B6FD8" : "#8EB2EE" }, svg);
      var v = T(svg, d[2] === null ? "miscível" : br(d[2]), cx, 0, { "text-anchor": "middle", "font-weight": 800, "font-size": d[2] === null ? 17 : 22 });
      var g = el("g", {}, svg); // cadeia (cinza) + OH (vermelho)
      for (var c = 0; c < d[1]; c++) el("circle", { cx: cx - (d[1] - 1) * 6 + c * 12 - 8, cy: y0 + 30, r: 6, fill: "#9A95AE" }, g);
      el("circle", { cx: cx + (d[1] - 1) * 6 + 8, cy: y0 + 30, r: 8, fill: OX }, g);
      var n = T(svg, d[0], cx, y0 + 66, { "text-anchor": "middle", "font-weight": 800, "font-size": 17, fill: ROXO_T });
      S.bar.push({ r: r, v: v, g: g, n: n, h: h, y0: y0, t0: 0.3 + i * 0.7 });
    });
    box._S = S;
  }
  function quadroSo(S, t) {
    S.bar.forEach(function (b) {
      var u = fase(t, b.t0, b.t0 + 0.7), h = b.h * u;
      b.r.setAttribute("y", (b.y0 - h).toFixed(1)); b.r.setAttribute("height", h.toFixed(1));
      b.v.setAttribute("y", (b.y0 - b.h - 10).toFixed(1)); b.v.setAttribute("opacity", fase(t, b.t0 + 0.5, b.t0 + 0.8).toFixed(2));
      var a = fase(t, b.t0 - 0.2, b.t0 + 0.1);
      b.g.setAttribute("opacity", a.toFixed(2)); b.n.setAttribute("opacity", a.toFixed(2)); b.r.setAttribute("opacity", a.toFixed(2));
    });
  }
  registra("po3-solub", montaSo, quadroSo, 6);

  /* ---------------- po3-proveta ---------------- */
  function montaP(box) {
    var o = svgDe(box), svg = o.svg, W = o.W, H = o.H;
    var S = { pts: [] }, x = W / 2 - 70, w = 140, yb = H - 30, yt = 40, mlpx = (yb - yt - 20) / 100;
    S.yb = yb; S.mlpx = mlpx; S.x = x; S.w = w;
    S.agua = el("rect", { x: x, width: w, fill: "#BFD7F6" }, svg);
    S.gaso = el("rect", { x: x, width: w, fill: "#F6D98B" }, svg);
    el("path", { d: "M" + x + " " + (yt - 10) + " V" + yb + " H" + (x + w) + " V" + (yt - 10), fill: "none", stroke: ROXO, "stroke-width": 5, "stroke-linejoin": "round" }, svg);
    for (var ml = 10; ml <= 100; ml += 10) {
      var y = yb - ml * mlpx;
      el("line", { x1: x + w, x2: x + w + (ml % 50 ? 12 : 22), y1: y, y2: y, stroke: CINZA, "stroke-width": 2 }, svg);
      if (ml % 50 === 0) T(svg, ml + " mL", x + w + 30, y + 7, { fill: CINZA, "font-size": 18 });
    }
    S.m65 = T(svg, "65 mL", x - 14, yb - 65 * mlpx + 7, { "text-anchor": "end", fill: "#2A5FB8", "font-weight": 800, "font-size": 22 });
    S.lag = T(svg, "água + etanol", x + w / 2, yb - 20, { "text-anchor": "middle", fill: "#2A5FB8", "font-weight": 800, "font-size": 18 });
    S.lgs = T(svg, "gasolina", x + w / 2, 0, { "text-anchor": "middle", fill: "#8A6A00", "font-weight": 800, "font-size": 18 });
    for (var i = 0; i < 14; i++) S.pts.push({ c: el("circle", { r: 6, fill: "#fff", stroke: "#B88A00", "stroke-width": 1.5 }, svg), fx: 0.12 + sorteio(i + 1) * 0.76, fy: sorteio(i + 5), t0: 1.2 + sorteio(i + 9) * 1.5 });
    box._S = S;
  }
  function quadroP(S, t) {
    var u = fase(t, 1.2, 3.6), nivel = 50 + 15 * u, yi = S.yb - nivel * S.mlpx, ytop = S.yb - 100 * S.mlpx;
    S.agua.setAttribute("y", yi.toFixed(1)); S.agua.setAttribute("height", (S.yb - yi).toFixed(1));
    S.gaso.setAttribute("y", ytop.toFixed(1)); S.gaso.setAttribute("height", (yi - ytop).toFixed(1));
    var ag = Math.sin(t * 9) * 6 * fase(t, 0.3, 0.6) * (1 - fase(t, 1.2, 1.6)); // agita
    S.pts.forEach(function (p) {
      var v = fase(t, p.t0, p.t0 + 1.3);
      var ya = ytop + 10 + p.fy * (S.yb - 50 * S.mlpx - ytop - 20), yz = yi + 12 + p.fy * (S.yb - yi - 80);
      p.c.setAttribute("cx", (S.x + p.fx * S.w + ag).toFixed(1)); p.c.setAttribute("cy", (ya + (yz - ya) * v).toFixed(1));
    });
    S.lgs.setAttribute("y", ((ytop + yi) / 2 + 6).toFixed(1));
    S.m65.setAttribute("opacity", fase(t, 3.4, 4).toFixed(2));
  }
  registra("po3-proveta", montaP, quadroP, 5);

  /* ---------------- po3-camadas ---------------- */
  function montaCa(box) {
    var o = svgDe(box), svg = o.svg, W = o.W, H = o.H;
    var S = { gotas: [] }, x = W / 2 - 60, w = 120, yt = 30, yb = H - 30;
    S.x = x; S.w = w; S.yt = yt; S.yb = yb;
    var alt = (yb - yt - 20) / 3, cores = ["#F2C14E", "#BFD7F6", "#C9A7E8"], nomes = ["óleo 0,92 g/mL", "água 1,00 g/mL", "CCl₄ 1,59 g/mL"];
    var cid = "po3cl" + Math.floor(sorteio(alt) * 1e6);
    var cp = el("clipPath", { id: cid }, el("defs", {}, svg));
    el("path", { d: "M" + x + " " + yt + " V" + (yb - 30) + " Q" + x + " " + yb + " " + (x + w / 2) + " " + yb + " Q" + (x + w) + " " + yb + " " + (x + w) + " " + (yb - 30) + " V" + yt + " Z" }, cp);
    var gcam = el("g", { "clip-path": "url(#" + cid + ")" }, svg);
    S.cam = [0, 1, 2].map(function (k) { return el("rect", { x: x, y: yt + 20 + k * alt, width: w, height: alt + (k === 2 ? 20 : 0), fill: cores[k] }, gcam); });
    S.rot = [0, 1, 2].map(function (k) { return T(svg, nomes[k], x + w + 20, yt + 20 + k * alt + alt / 2 + 7, { fill: k === 1 ? "#2A5FB8" : (k ? "#6A3FA0" : "#8A6A00"), "font-weight": 800, "font-size": 20 }); });
    el("path", { d: "M" + x + " " + yt + " V" + (yb - 30) + " Q" + x + " " + yb + " " + (x + w / 2) + " " + yb + " Q" + (x + w) + " " + yb + " " + (x + w) + " " + (yb - 30) + " V" + yt, fill: "none", stroke: ROXO, "stroke-width": 5 }, svg);
    for (var i = 0; i < 30; i++) {
      var k = i % 3;
      S.gotas.push({ c: el("circle", { r: 9, fill: cores[k], stroke: "#fff", "stroke-width": 1.5 }, svg), k: k, fx: 0.15 + sorteio(i + 2) * 0.7, fy: sorteio(i + 13), alt: alt });
    }
    box._S = S;
  }
  function quadroCa(S, t) {
    var u = fase(t, 0.5, 3.5), cam = fase(t, 3, 4);
    S.cam.forEach(function (c) { c.setAttribute("opacity", cam.toFixed(2)); });
    S.rot.forEach(function (c) { c.setAttribute("opacity", fase(t, 3.8, 4.5).toFixed(2)); });
    S.gotas.forEach(function (g) {
      var y0 = S.yt + 30 + g.fy * (S.yb - S.yt - 70), yf = S.yt + 30 + g.k * g.alt + g.fy * (g.alt - 30);
      g.c.setAttribute("cx", (S.x + g.fx * S.w).toFixed(1)); g.c.setAttribute("cy", (y0 + (yf - y0) * u).toFixed(1));
      g.c.setAttribute("opacity", (1 - cam).toFixed(2));
    });
  }
  registra("po3-camadas", montaCa, quadroCa, 5);
})();
