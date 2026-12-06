/* Animações do Ciclo trigonométrico do PISM II (Matemática).
   Mesma fábrica "laco" de animacoes-medidas.js; nomes com o prefixo ci- para não colidir.
   Ajudante comum: ciclo(svg, cx, cy, R) desenha eixos, circunferência e os pontos A, B, A', B' e devolve pt(a) e arco(a0, a1, r, espiral).
   Regra: só se movem na tela aberta e depois que a figura aparece (data-anima-passo); ao sair da tela, o motor chama zera.
   Com prefers-reduced-motion, cada figura fica parada no quadro que mostra o conteúdo.
   - ci-radiano: o raio se curva sobre a circunferência e vira o arco de 1 rad; depois, 6 raios e um pedaço (2π ≈ 6,28) dão a volta.
   - ci-arco: o mesmo ângulo α em raios r e 2r: o arco dobra junto com o raio (ℓ = α·r).
   - ci-relogio: o ponteiro de 12 cm anda 20 minutos; a ponta desenha o arco de 2π/3 rad, cerca de 24 cm.
   - ci-ciclo: P sai de A no sentido anti-horário (arco positivo) e depois no horário (negativo); os quadrantes acendem.
   - ci-congruos: 30°, 390° (uma volta a mais) e −330° (sentido horário) param no mesmo ponto M.
   - ci-simetrias: M (30°) e os simétricos N (150°), P (210°) e Q (330°) formando o retângulo.
   - ci-senocos: P gira devagar; as sombras nos eixos são o cosseno (horizontal) e o seno (vertical).
   - ci-sinais: os quadrantes acendem com os sinais do seno e depois do cosseno.
   - ci-reducao: 150°, 210° e 330° voltam ao arco de 30° do 1º quadrante, com o sinal trocado onde precisa.
   - ci-tangente: a reta OP corta o eixo das tangentes no ponto T; perto de 90° e 270°, T foge e a tangente não existe. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#2F6BFF", forte: "#1E4FD8", clara: "#E8F0FF", media: "#CFE0FF", roxo: "#6551D1", titulo: "#3F2FA0",
              lilas: "#F1EEFD", linha: "#BFB6E6", amarelo: "#FFD10C", creme: "#FFF4C2", carvao: "#292B2C", cinza: "#5E5A70",
              vermelho: "#C2384F", verde: "#1F9D62", eixo: "#7F7A99", grade: "#ECE8FB", laranja: "#E07B00" };
  var COS = COR.forte, SEN = COR.vermelho, TG = COR.verde;
  var nMarca = 0;

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": "800", "font-size": "28", fill: COR.titulo }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function reduz() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function suave(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function tela(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE, "aria-hidden": "true" }, box);
  }
  function br(x, casas) {
    var s = x.toFixed(casas === undefined ? 2 : casas).replace(".", ",");
    if (/^-0(,0+)?$/.test(s)) s = s.slice(1);
    return s.replace("-", "−");
  }
  function rad(g) { return g * Math.PI / 180; }
  function mostra(e, v) { e.setAttribute("opacity", v); }

  /* Ajudante do ciclo: eixos com seta, circunferência, centro O e os pontos A, B, A', B'. */
  function ciclo(svg, cx, cy, R, op) {
    op = op || {};
    var id = "ci-seta-" + (++nMarca), g = el("g", {}, svg);
    var defs = el("defs", {}, svg);
    var m = el("marker", { id: id, viewBox: "0 0 10 10", refX: "8", refY: "5", markerWidth: "9", markerHeight: "9", orient: "auto-start-reverse" }, defs);
    el("path", { d: "M0 0 L10 5 L0 10 Z", fill: COR.eixo }, m);
    var ext = op.ext || 60;
    el("line", { x1: cx - R - ext, y1: cy, x2: cx + R + ext, y2: cy, stroke: COR.eixo, "stroke-width": "3", "marker-end": "url(#" + id + ")" }, g);
    el("line", { x1: cx, y1: cy + R + ext, x2: cx, y2: cy - R - ext, stroke: COR.eixo, "stroke-width": "3", "marker-end": "url(#" + id + ")" }, g);
    el("circle", { cx: cx, cy: cy, r: R, fill: op.fundo || "#fff", "fill-opacity": op.fundo ? 1 : 0.6, stroke: COR.carvao, "stroke-width": "4" }, g);
    el("circle", { cx: cx, cy: cy, r: 5, fill: COR.carvao }, g);
    if (op.rotulos !== false) {
      var fs = { "font-size": "26", fill: COR.cinza };
      txt(g, cx - 30, cy + 30, "O", fs);
      txt(g, cx + R + 8, cy + 30, "A", fs);
      txt(g, cx + 10, cy - R - 10, "B", fs);
      txt(g, cx - R - 34, cy + 30, "A'", fs);
      txt(g, cx + 10, cy + R + 30, "B'", fs);
    }
    if (op.eixos) {
      txt(g, cx + R + ext - 6, cy - 14, op.eixos[0], { "font-size": "24", fill: COR.cinza, "text-anchor": "end" });
      txt(g, cx + 14, cy - R - ext + 18, op.eixos[1], { "font-size": "24", fill: COR.cinza });
    }
    function pt(a, r) { r = r === undefined ? R : r; return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; }
    function arco(a0, a1, r, espiral) {
      r = r === undefined ? R : r; espiral = espiral || 0;
      var n = Math.max(2, Math.ceil(Math.abs(a1 - a0) / 0.03)), d = "";
      for (var i = 0; i <= n; i++) {
        var a = a0 + (a1 - a0) * i / n, rr = r + espiral * Math.abs(a - a0) / (2 * Math.PI), p = pt(a, rr);
        d += (i ? " L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1);
      }
      return d;
    }
    return { g: g, cx: cx, cy: cy, R: R, pt: pt, arco: arco, seta: id };
  }
  function ponto(pai, cor, r) { return el("circle", { cx: 0, cy: 0, r: r || 11, fill: cor || COR.amarelo, stroke: COR.carvao, "stroke-width": "3" }, pai); }
  function poe(c, p) { c.setAttribute("cx", p[0].toFixed(1)); c.setAttribute("cy", p[1].toFixed(1)); }
  function linha(l, p, q) { l.setAttribute("x1", p[0].toFixed(1)); l.setAttribute("y1", p[1].toFixed(1)); l.setAttribute("x2", q[0].toFixed(1)); l.setAttribute("y2", q[1].toFixed(1)); }
  function marcaSeta(cor) { // seta colorida para o fim dos arcos
    var id = "ci-sc-" + (++nMarca);
    return { id: id, cria: function (svg) {
      var defs = el("defs", {}, svg), m = el("marker", { id: id, viewBox: "0 0 10 10", refX: "6", refY: "5", markerWidth: "6", markerHeight: "6", orient: "auto" }, defs);
      el("path", { d: "M0 0 L10 5 L0 10 Z", fill: cor }, m);
    } };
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

  /* 1. O radiano: o raio se enrola sobre a circunferência. */
  laco("ci-radiano", function (box) {
    var svg = tela(box, 640, 560), c = ciclo(svg, 300, 290, 170, { rotulos: false, ext: 40 });
    var cores = [COR.amarelo, COR.d, COR.amarelo, COR.d, COR.amarelo, COR.d];
    var e = { c: c, pedacos: [], cores: cores };
    e.raio = el("line", { x1: c.cx, y1: c.cy, x2: c.cx + c.R, y2: c.cy, stroke: COR.vermelho, "stroke-width": "7", "stroke-linecap": "round" }, svg);
    e.rr = txt(svg, c.cx + c.R / 2, c.cy + 34, "r", { "text-anchor": "middle", fill: COR.vermelho, "font-size": "30" });
    for (var i = 0; i < 7; i++) e.pedacos.push(el("path", { d: "", fill: "none", stroke: i === 6 ? COR.cinza : cores[i], "stroke-width": "12", "stroke-linecap": i === 6 ? "butt" : "round", "stroke-dasharray": i === 6 ? "6 6" : "none", opacity: i === 0 ? 1 : 0 }, svg));
    e.lado = el("line", { x1: c.cx, y1: c.cy, x2: c.cx, y2: c.cy, stroke: COR.carvao, "stroke-width": "3", "stroke-dasharray": "8 6", opacity: 0 }, svg);
    e.ang = el("path", { d: c.arco(0, 1, 46), fill: "none", stroke: COR.roxo, "stroke-width": "4", opacity: 0 }, svg);
    e.r1 = txt(svg, c.cx + 58, c.cy - 22, "1 rad", { fill: COR.roxo, "font-size": "26", opacity: 0 });
    e.rArco = txt(svg, 0, 0, "r", { "text-anchor": "middle", fill: COR.carvao, "font-size": "30", opacity: 0 });
    e.cont = txt(svg, 320, 545, "", { "text-anchor": "middle", "font-size": "30", fill: COR.titulo });
    return e;
  }, function (e, t) {
    var c = e.c, R = c.R; t = t % 13;
    function enrola(path, a0, p) { // arco de a0 a a0 + p, mais o resto do raio esticado na tangente
      var d = c.arco(a0, a0 + p), fim = c.pt(a0 + p), L = R * (1 - p), a = a0 + p;
      if (L > 0.5) d += " L" + (fim[0] - L * Math.sin(a)).toFixed(1) + " " + (fim[1] - L * Math.cos(a)).toFixed(1);
      path.setAttribute("d", d);
    }
    // fase 1: o raio vermelho se copia em A e se enrola (0,4 a 3 s)
    var p1 = suave((t - 0.6) / 2.4);
    enrola(e.pedacos[0], 0, p1);
    e.pedacos[0].setAttribute("stroke", t < 6 ? COR.vermelho : e.cores[0]);
    var mostra1 = t > 3.1 && t < 6 ? 1 : 0;
    var q = c.pt(1); linha(e.lado, [c.cx, c.cy], q);
    mostra(e.lado, mostra1); mostra(e.ang, mostra1); mostra(e.r1, mostra1);
    var m = c.pt(0.5, R + 30); e.rArco.setAttribute("x", m[0]); e.rArco.setAttribute("y", m[1]); mostra(e.rArco, mostra1);
    // fase 2: mais cinco raios e o pedaço de 0,28 (6 a 11 s)
    var k = 1;
    for (var i = 1; i < 6; i++) {
      var p = suave((t - 6 - (i - 1) * 0.8) / 0.7);
      mostra(e.pedacos[i], p > 0 ? 1 : 0);
      if (p > 0) { enrola(e.pedacos[i], i, p); if (p >= 1) k = i + 1; }
    }
    var pr = suave((t - 10.2) / 0.6);
    mostra(e.pedacos[6], pr > 0 ? 1 : 0);
    if (pr > 0) e.pedacos[6].setAttribute("d", c.arco(6, 6 + (2 * Math.PI - 6) * pr));
    if (t < 6) e.cont.textContent = p1 >= 1 ? "arco do tamanho do raio: 1 rad" : "";
    else e.cont.textContent = pr >= 1 ? "6 raios e um pedaço: 2π ≈ 6,28 raios" : k + (k === 1 ? " raio" : " raios");
  }, 11.5);

  /* 2. ℓ = α·r: o mesmo ângulo em raios r e 2r. */
  laco("ci-arco", function (box) {
    var svg = tela(box, 640, 540), cx = 130, cy = 440, r = 150;
    var e = { cx: cx, cy: cy, r: r };
    el("circle", { cx: cx, cy: cy, r: r, fill: "none", stroke: COR.linha, "stroke-width": "3", "stroke-dasharray": "6 6" }, svg);
    el("circle", { cx: cx, cy: cy, r: 2 * r, fill: "none", stroke: COR.linha, "stroke-width": "3", "stroke-dasharray": "6 6" }, svg);
    el("line", { x1: cx, y1: cy, x2: cx + 2 * r + 30, y2: cy, stroke: COR.carvao, "stroke-width": "4" }, svg);
    e.lado = el("line", { x1: cx, y1: cy, x2: cx, y2: cy, stroke: COR.carvao, "stroke-width": "4" }, svg);
    e.ang = el("path", { d: "", fill: "none", stroke: COR.roxo, "stroke-width": "4" }, svg);
    e.a1 = el("path", { d: "", fill: "none", stroke: COR.d, "stroke-width": "10", "stroke-linecap": "round" }, svg);
    e.a2 = el("path", { d: "", fill: "none", stroke: COR.amarelo, "stroke-width": "10", "stroke-linecap": "round" }, svg);
    el("circle", { cx: cx, cy: cy, r: 6, fill: COR.carvao }, svg);
    txt(svg, cx + r / 2, cy + 36, "r", { "text-anchor": "middle", "font-size": "28", fill: COR.d });
    txt(svg, cx + 1.5 * r, cy + 36, "r", { "text-anchor": "middle", "font-size": "28", fill: COR.amarelo, stroke: COR.carvao, "stroke-width": "0.6" });
    e.tA = txt(svg, cx + 54, cy - 14, "α", { "font-size": "28", fill: COR.roxo });
    e.l1 = txt(svg, 330, 60, "", { "font-size": "30", fill: COR.forte });
    e.l2 = txt(svg, 330, 104, "", { "font-size": "30", fill: COR.carvao });
    e.l0 = txt(svg, 330, 16, "", { "font-size": "28", fill: COR.roxo });
    return e;
  }, function (e, t) {
    t = t % 9;
    var a = 0.15 + 1.25 * suave((t - 0.5) / 4.5);
    if (t > 7) a = 0.15 + 1.25 * (1 - suave((t - 7) / 1.8));
    function P(ang, r) { return [e.cx + r * Math.cos(ang), e.cy - r * Math.sin(ang)]; }
    function arc(r) { var d = "", n = 40; for (var i = 0; i <= n; i++) { var p = P(a * i / n, r); d += (i ? " L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1); } return d; }
    var q = P(a, 2 * e.r + 30); linha(e.lado, [e.cx, e.cy], q);
    e.ang.setAttribute("d", arc(44)); e.a1.setAttribute("d", arc(e.r)); e.a2.setAttribute("d", arc(2 * e.r));
    e.l0.textContent = "α = " + br(a) + " rad";
    e.l1.textContent = "raio r:  ℓ = " + br(a) + " · r";
    e.l2.textContent = "raio 2r:  ℓ = " + br(2 * a) + " · r";
  }, 5.2);

  /* 3. O ponteiro dos minutos (12 cm) anda 20 minutos. */
  laco("ci-relogio", function (box) {
    var svg = tela(box, 520, 560), cx = 260, cy = 270, R = 200;
    var e = { cx: cx, cy: cy, R: R };
    el("circle", { cx: cx, cy: cy, r: R + 16, fill: "#fff", stroke: COR.carvao, "stroke-width": "5" }, svg);
    for (var i = 0; i < 12; i++) {
      var a = Math.PI / 2 - i * Math.PI / 6, p = [cx + (R - 4) * Math.cos(a), cy - (R - 4) * Math.sin(a)], q = [cx + (R - 26) * Math.cos(a), cy - (R - 26) * Math.sin(a)];
      el("line", { x1: p[0], y1: p[1], x2: q[0], y2: q[1], stroke: COR.carvao, "stroke-width": i % 3 ? 3 : 6 }, svg);
      var n = [cx + (R - 52) * Math.cos(a), cy - (R - 52) * Math.sin(a) + 10];
      txt(svg, n[0], n[1], String(i === 0 ? 12 : i), { "text-anchor": "middle", "font-size": "28", fill: COR.cinza });
    }
    e.setor = el("path", { d: "", fill: COR.creme, stroke: "none" }, svg);
    e.rastro = el("path", { d: "", fill: "none", stroke: COR.amarelo, "stroke-width": "12", "stroke-linecap": "round" }, svg);
    e.mao = el("line", { x1: cx, y1: cy, x2: cx, y2: cy - R, stroke: COR.forte, "stroke-width": "8", "stroke-linecap": "round" }, svg);
    el("circle", { cx: cx, cy: cy, r: 10, fill: COR.carvao }, svg);
    e.min = txt(svg, cx, 540, "", { "text-anchor": "middle", "font-size": "30" });
    return e;
  }, function (e, t) {
    t = t % 9;
    var p = suave((t - 0.6) / 4), a = (2 * Math.PI / 3) * p;
    if (t > 7.4) { p = 1 - suave((t - 7.4) / 1.4); a = (2 * Math.PI / 3) * p; }
    function P(ang, r) { return [e.cx + r * Math.sin(ang), e.cy - r * Math.cos(ang)]; }
    var d = "", s = "M" + e.cx + " " + e.cy, n = 40;
    for (var i = 0; i <= n; i++) { var q = P(a * i / n, e.R); d += (i ? " L" : "M") + q[0].toFixed(1) + " " + q[1].toFixed(1); s += " L" + q[0].toFixed(1) + " " + q[1].toFixed(1); }
    e.rastro.setAttribute("d", a > 0.01 ? d : ""); e.setor.setAttribute("d", a > 0.01 ? s + " Z" : "");
    var ponta = P(a, e.R); linha(e.mao, [e.cx, e.cy], ponta);
    var m = Math.round(20 * p);
    e.min.textContent = m >= 20 ? "20 min: ℓ = 2π/3 · 12 = 8π ≈ 24 cm" : m + " min";
  }, 5.5);

  /* 4. A circunferência trigonométrica: sentido positivo e negativo. */
  laco("ci-ciclo", function (box) {
    var svg = tela(box, 640, 560), c = ciclo(svg, 300, 280, 180, { ext: 50 }), sc = marcaSeta(COR.d), sn = marcaSeta(COR.vermelho);
    sc.cria(svg); sn.cria(svg);
    var e = { c: c, q: [] };
    var pos = [[1, 1], [-1, 1], [-1, -1], [1, -1]], nomes = ["1º Q", "2º Q", "3º Q", "4º Q"];
    for (var i = 0; i < 4; i++) e.q.push(txt(svg, c.cx + pos[i][0] * 92, c.cy - pos[i][1] * 82 + 10, nomes[i], { "text-anchor": "middle", "font-size": "28", fill: COR.roxo, opacity: 0 }));
    e.arc = el("path", { d: "", fill: "none", stroke: COR.d, "stroke-width": "8", "marker-end": "url(#" + sc.id + ")" }, svg);
    e.arcN = el("path", { d: "", fill: "none", stroke: COR.vermelho, "stroke-width": "8", "marker-end": "url(#" + sn.id + ")" }, svg);
    e.A = el("circle", { cx: c.cx + c.R, cy: c.cy, r: 12, fill: COR.verde, stroke: COR.carvao, "stroke-width": "3" }, svg);
    e.P = ponto(svg);
    e.leg = txt(svg, 300, 545, "", { "text-anchor": "middle", "font-size": "28" });
    return e;
  }, function (e, t) {
    var c = e.c; t = t % 12;
    for (var i = 0; i < 4; i++) mostra(e.q[i], suave((t - 0.3 - i * 0.4) / 0.5));
    var a = 0;
    if (t < 2) { e.arc.setAttribute("d", ""); e.arcN.setAttribute("d", ""); e.leg.textContent = "origem dos arcos: A = (1, 0)"; }
    else if (t < 6.5) { a = rad(120) * suave((t - 2.2) / 2.6); e.arc.setAttribute("d", a > 0.05 ? c.arco(0, a, c.R + 18) : ""); e.arcN.setAttribute("d", ""); e.leg.textContent = "anti-horário: arco positivo (+120°)"; e.leg.setAttribute("fill", COR.forte); }
    else { a = -rad(90) * suave((t - 6.8) / 2.4); e.arc.setAttribute("d", ""); e.arcN.setAttribute("d", a < -0.05 ? c.arco(0, a, c.R + 18) : ""); e.leg.textContent = "horário: arco negativo (−90°)"; e.leg.setAttribute("fill", COR.vermelho); }
    if (t < 2) e.leg.setAttribute("fill", COR.verde);
    poe(e.P, c.pt(a));
  }, 5.5);

  /* 5. Arcos côngruos: 30°, 390° e −330°. */
  laco("ci-congruos", function (box) {
    var svg = tela(box, 640, 620), c = ciclo(svg, 300, 270, 160, { ext: 50 });
    var s1 = marcaSeta(COR.d), s2 = marcaSeta(COR.laranja), s3 = marcaSeta(COR.vermelho); s1.cria(svg); s2.cria(svg); s3.cria(svg);
    var e = { c: c };
    e.a1 = el("path", { d: "", fill: "none", stroke: COR.d, "stroke-width": "7", "marker-end": "url(#" + s1.id + ")" }, svg);
    e.a2 = el("path", { d: "", fill: "none", stroke: COR.laranja, "stroke-width": "7", "marker-end": "url(#" + s2.id + ")" }, svg);
    e.a3 = el("path", { d: "", fill: "none", stroke: COR.vermelho, "stroke-width": "7", "marker-end": "url(#" + s3.id + ")" }, svg);
    e.M = ponto(svg); poe(e.M, c.pt(rad(30)));
    var mM = c.pt(rad(30), c.R + 70); e.tM = txt(svg, mM[0], mM[1], "M", { "font-size": "30", fill: COR.carvao });
    e.t1 = txt(svg, 20, 545, "30°", { "font-size": "30", fill: COR.d, opacity: 0 });
    e.t2 = txt(svg, 20, 580, "390° = 30° + 360°", { "font-size": "30", fill: COR.laranja, opacity: 0 });
    e.t3 = txt(svg, 20, 615, "−330° = 30° − 360°", { "font-size": "30", fill: COR.vermelho, opacity: 0 });
    e.P = ponto(svg, "#fff", 9);
    return e;
  }, function (e, t) {
    var c = e.c, a = rad(30); t = t % 12;
    var p1 = suave((t - 0.4) / 1.2), p2 = suave((t - 2.2) / 3), p3 = suave((t - 6) / 2.6);
    e.a1.setAttribute("d", p1 > 0.02 ? c.arco(0, a * p1, c.R + 14) : "");
    e.a2.setAttribute("d", p2 > 0.02 ? c.arco(0, rad(390) * p2, c.R + 28, 22) : "");
    e.a3.setAttribute("d", p3 > 0.02 ? c.arco(0, -rad(330) * p3, c.R - 18) : "");
    mostra(e.t1, p1 > 0 ? 1 : 0); mostra(e.t2, p2 > 0 ? 1 : 0); mostra(e.t3, p3 > 0 ? 1 : 0);
    var ang = t < 2.2 ? a * p1 : t < 6 ? rad(390) * p2 : -rad(330) * p3;
    var r = t < 2.2 ? c.R : t < 6 ? c.R : c.R;
    poe(e.P, c.pt(ang, r));
    mostra(e.P, t > 9 ? 0 : 1);
  }, 9.5);

  /* 6. Simetrias: M em 30° e os simétricos N, P e Q. */
  laco("ci-simetrias", function (box) {
    var svg = tela(box, 640, 560), c = ciclo(svg, 300, 280, 180, { ext: 50, rotulos: false });
    var e = { c: c, pts: [], rot: [], lin: [] };
    var ang = [30, 150, 210, 330], nomes = ["M · 30°", "N · 150°", "P · 210°", "Q · 330°"], cores = [COR.amarelo, COR.d, COR.verde, COR.vermelho];
    e.ret = el("path", { d: "", fill: COR.clara, "fill-opacity": "0.55", stroke: "none" }, svg);
    for (var i = 0; i < 3; i++) e.lin.push(el("line", { x1: 0, y1: 0, x2: 0, y2: 0, stroke: COR.carvao, "stroke-width": "3", "stroke-dasharray": "9 7", opacity: 0 }, svg));
    for (i = 0; i < 4; i++) {
      var p = c.pt(rad(ang[i]));
      el("line", { x1: c.cx, y1: c.cy, x2: p[0], y2: p[1], stroke: cores[i] === COR.amarelo ? COR.carvao : cores[i], "stroke-width": "3", opacity: 0, "data-r": i }, svg);
      e.pts.push(ponto(svg, cores[i])); poe(e.pts[i], p);
      var lp = c.pt(rad(ang[i]), c.R + 52);
      e.rot.push(txt(svg, lp[0], lp[1] + 10, nomes[i], { "text-anchor": "middle", "font-size": "26", fill: COR.carvao }));
    }
    e.raios = svg.querySelectorAll("line[data-r]");
    e.alfa = txt(svg, 20, 540, "", { "font-size": "28", fill: COR.titulo });
    e.ang = ang;
    return e;
  }, function (e, t) {
    var c = e.c; t = t % 12;
    var P = e.ang.map(function (g) { return c.pt(rad(g)); });
    var ordem = [[0, 1], [0, 2], [0, 3]], qual = [1, 2, 3];
    var vis = [1, 0, 0, 0];
    for (var i = 0; i < 3; i++) {
      var p = suave((t - 1 - i * 2) / 1.2);
      var a = P[ordem[i][0]], b = P[ordem[i][1]];
      linha(e.lin[i], a, [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p]);
      mostra(e.lin[i], p > 0 ? 1 : 0);
      vis[qual[i]] = p >= 1 ? 1 : 0;
    }
    var pr = suave((t - 7.2) / 1);
    e.ret.setAttribute("d", "M" + P.map(function (q) { return q[0].toFixed(1) + " " + q[1].toFixed(1); }).join(" L") + " Z");
    e.ret.setAttribute("opacity", pr);
    for (i = 0; i < 4; i++) { mostra(e.pts[i], vis[i]); mostra(e.rot[i], vis[i]); mostra(e.raios[i], i === 0 ? 1 : pr); }
    e.alfa.textContent = pr > 0.5 ? "todos fazem 30° com o eixo horizontal" : "";
  }, 9.5);

  /* 7. Seno e cosseno: as sombras de P nos eixos. */
  laco("ci-senocos", function (box) {
    var svg = tela(box, 680, 580), c = ciclo(svg, 300, 290, 190, { ext: 50, rotulos: false, eixos: ["cos", "sen"] });
    var e = { c: c };
    e.raio = el("line", { x1: c.cx, y1: c.cy, x2: c.cx, y2: c.cy, stroke: COR.carvao, "stroke-width": "3" }, svg);
    e.hv = el("line", { x1: 0, y1: 0, x2: 0, y2: 0, stroke: COR.cinza, "stroke-width": "2.5", "stroke-dasharray": "7 6" }, svg);
    e.hh = el("line", { x1: 0, y1: 0, x2: 0, y2: 0, stroke: COR.cinza, "stroke-width": "2.5", "stroke-dasharray": "7 6" }, svg);
    e.cos = el("line", { x1: 0, y1: 0, x2: 0, y2: 0, stroke: COS, "stroke-width": "10", "stroke-linecap": "round" }, svg);
    e.sen = el("line", { x1: 0, y1: 0, x2: 0, y2: 0, stroke: SEN, "stroke-width": "10", "stroke-linecap": "round" }, svg);
    e.ang = el("path", { d: "", fill: "none", stroke: COR.roxo, "stroke-width": "4" }, svg);
    e.P = ponto(svg);
    e.tA = txt(svg, 520, 400, "", { "font-size": "28", fill: COR.roxo });
    e.tC = txt(svg, 520, 445, "", { "font-size": "28", fill: COS });
    e.tS = txt(svg, 520, 490, "", { "font-size": "28", fill: SEN });
    return e;
  }, function (e, t) {
    var c = e.c, a = rad(40) + (t / 26) * 2 * Math.PI, g = ((a * 180 / Math.PI) % 360 + 360) % 360;
    var p = c.pt(a), x = Math.cos(a), y = Math.sin(a);
    linha(e.raio, [c.cx, c.cy], p); poe(e.P, p);
    linha(e.hv, p, [p[0], c.cy]); linha(e.hh, p, [c.cx, p[1]]);
    linha(e.cos, [c.cx, c.cy], [p[0], c.cy]); linha(e.sen, [c.cx, c.cy], [c.cx, p[1]]);
    e.ang.setAttribute("d", c.arco(0, rad(g), 40));
    e.tA.textContent = "α = " + Math.round(g) + "°";
    e.tC.textContent = "cos α = " + br(x);
    e.tS.textContent = "sen α = " + br(y);
  }, 0);

  /* 8. Sinais do seno e do cosseno por quadrante. */
  laco("ci-sinais", function (box) {
    var svg = tela(box, 640, 560), cx = 300, cy = 290, R = 180;
    var e = { q: [], s: [] };
    var cantos = [[0, -1], [-1, -1], [-1, 1], [0, 1]];
    for (var i = 0; i < 4; i++) {
      var a0 = i * Math.PI / 2, a1 = a0 + Math.PI / 2, d = "M" + cx + " " + cy;
      for (var k = 0; k <= 20; k++) { var a = a0 + (a1 - a0) * k / 20; d += " L" + (cx + R * Math.cos(a)).toFixed(1) + " " + (cy - R * Math.sin(a)).toFixed(1); }
      e.q.push(el("path", { d: d + " Z", fill: "#fff", stroke: "none" }, svg));
    }
    ciclo(svg, cx, cy, R, { ext: 50, rotulos: false, fundo: "none" });
    svg.querySelector("circle").setAttribute("fill-opacity", "0");
    var pos = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
    for (i = 0; i < 4; i++) e.s.push(txt(svg, cx + pos[i][0] * 88, cy - pos[i][1] * 80 + 26, "", { "text-anchor": "middle", "font-size": "80" }));
    e.tit = txt(svg, 300, 40, "", { "text-anchor": "middle", "font-size": "32" });
    return e;
  }, function (e, t) {
    t = t % 10;
    var fase = t < 5 ? 0 : 1, sin = ["+", "+", "−", "−"], cos = ["+", "−", "−", "+"], s = fase ? cos : sin;
    var tt = fase ? t - 5 : t;
    e.tit.textContent = fase ? "cosseno: abscissa (direita +, esquerda −)" : "seno: ordenada (em cima +, embaixo −)";
    e.tit.setAttribute("fill", fase ? COS : SEN);
    for (var i = 0; i < 4; i++) {
      var p = suave((tt - 0.4 - i * 0.5) / 0.5);
      e.s[i].textContent = s[i]; e.s[i].setAttribute("opacity", p);
      e.s[i].setAttribute("fill", s[i] === "+" ? COR.verde : COR.vermelho);
      e.q[i].setAttribute("fill", p > 0 ? (s[i] === "+" ? "#DDF3E6" : "#F8DDE2") : "#fff");
    }
  }, 3.5);

  /* 9. Redução ao 1º quadrante: 150°, 210° e 330° voltam a 30°. */
  laco("ci-reducao", function (box) {
    var svg = tela(box, 680, 580), c = ciclo(svg, 300, 290, 180, { ext: 50, rotulos: false, eixos: ["cos", "sen"] });
    var e = { c: c };
    e.ref = ponto(svg, COR.amarelo); poe(e.ref, c.pt(rad(30)));
    e.lRef = el("line", { x1: c.cx, y1: c.cy, x2: c.pt(rad(30))[0], y2: c.pt(rad(30))[1], stroke: COR.carvao, "stroke-width": "3" }, svg);
    e.cos0 = el("line", { x1: 0, y1: 0, x2: 0, y2: 0, stroke: COS, "stroke-width": "9", "stroke-linecap": "round" }, svg);
    e.sen0 = el("line", { x1: 0, y1: 0, x2: 0, y2: 0, stroke: SEN, "stroke-width": "9", "stroke-linecap": "round" }, svg);
    e.cos1 = el("line", { x1: 0, y1: 0, x2: 0, y2: 0, stroke: COS, "stroke-width": "9", "stroke-linecap": "round", opacity: 0.55 }, svg);
    e.sen1 = el("line", { x1: 0, y1: 0, x2: 0, y2: 0, stroke: SEN, "stroke-width": "9", "stroke-linecap": "round", opacity: 0.55 }, svg);
    e.liga = el("line", { x1: 0, y1: 0, x2: 0, y2: 0, stroke: COR.cinza, "stroke-width": "3", "stroke-dasharray": "8 7" }, svg);
    e.lM = el("line", { x1: c.cx, y1: c.cy, x2: c.cx, y2: c.cy, stroke: COR.carvao, "stroke-width": "3" }, svg);
    e.M = ponto(svg, COR.d);
    e.t1 = txt(svg, 20, 40, "", { "font-size": "30", fill: SEN });
    e.t2 = txt(svg, 20, 84, "", { "font-size": "30", fill: COS });
    var p30 = c.pt(rad(30), c.R + 40); txt(svg, p30[0], p30[1], "30°", { "font-size": "26", fill: COR.carvao });
    return e;
  }, function (e, t) {
    var c = e.c; t = t % 15;
    var caso = Math.min(2, Math.floor(t / 5)), arcos = [150, 210, 330], g = arcos[caso], tt = t - caso * 5;
    var sS = [1, -1, -1][caso], sC = [-1, -1, 1][caso];
    var p0 = c.pt(rad(30)), p = c.pt(rad(g));
    poe(e.M, p); linha(e.lM, [c.cx, c.cy], p);
    linha(e.cos0, [c.cx, c.cy], [p0[0], c.cy]); linha(e.sen0, [c.cx, c.cy], [c.cx, p0[1]]);
    var q = suave((tt - 0.6) / 1.2);
    linha(e.cos1, [c.cx, c.cy], [c.cx + (p[0] - c.cx) * q, c.cy]); linha(e.sen1, [c.cx, c.cy], [c.cx, c.cy + (p[1] - c.cy) * q]);
    var r = suave((tt - 1.8) / 1);
    linha(e.liga, p, [p[0] + (p0[0] - p[0]) * r, p[1] + (p0[1] - p[1]) * r]);
    var sg = function (s) { return s > 0 ? "" : "−"; };
    e.t1.textContent = tt > 2.6 ? "sen " + g + "° = " + sg(sS) + "sen 30° = " + sg(sS) + "1/2" : "";
    e.t2.textContent = tt > 3.2 ? "cos " + g + "° = " + sg(sC) + "cos 30° = " + sg(sC) + "√3/2" : "";
  }, 4.5);

  /* 10. Tangente: a reta OP corta o eixo das tangentes em T. */
  laco("ci-tangente", function (box) {
    var svg = tela(box, 640, 600), cx = 260, cy = 300, R = 130, c = ciclo(svg, cx, cy, R, { ext: 40, rotulos: false });
    var e = { c: c, R: R };
    el("line", { x1: cx + R, y1: 20, x2: cx + R, y2: 580, stroke: TG, "stroke-width": "3" }, svg);
    txt(svg, cx + R + 12, 44, "eixo das tangentes", { "font-size": "24", fill: TG });
    txt(svg, cx + R + 10, cy + 30, "A", { "font-size": "26", fill: COR.cinza });
    e.reta = el("line", { x1: 0, y1: 0, x2: 0, y2: 0, stroke: COR.carvao, "stroke-width": "3", "stroke-dasharray": "9 6" }, svg);
    e.raio = el("line", { x1: cx, y1: cy, x2: cx, y2: cy, stroke: COR.carvao, "stroke-width": "4" }, svg);
    e.AT = el("line", { x1: cx + R, y1: cy, x2: cx + R, y2: cy, stroke: TG, "stroke-width": "11", "stroke-linecap": "round" }, svg);
    e.T = ponto(svg, COR.verde, 10);
    e.tT = txt(svg, 0, 0, "T", { "font-size": "28", fill: TG });
    e.P = ponto(svg);
    e.ang = el("path", { d: "", fill: "none", stroke: COR.roxo, "stroke-width": "4" }, svg);
    e.tA = txt(svg, 30, 520, "", { "font-size": "28", fill: COR.roxo, stroke: "#F7F5FE", "stroke-width": "8", "paint-order": "stroke", "stroke-linejoin": "round" });
    e.tV = txt(svg, 30, 562, "", { "font-size": "28", fill: TG, stroke: "#F7F5FE", "stroke-width": "8", "paint-order": "stroke", "stroke-linejoin": "round" });
    return e;
  }, function (e, t) {
    var c = e.c, R = e.R, a = rad(15) + (t / 28) * 2 * Math.PI, g = ((a * 180 / Math.PI) % 360 + 360) % 360, ar = rad(g);
    var p = c.pt(ar); poe(e.P, p); linha(e.raio, [c.cx, c.cy], p);
    e.ang.setAttribute("d", c.arco(0, ar, 34));
    e.tA.textContent = "α = " + Math.round(g) + "°";
    var cs = Math.cos(ar), tg = Math.tan(ar), yT = c.cy - R * tg;
    var longe = Math.abs(cs) < 0.12 || yT < 20 || yT > 580;
    // reta pelo centro e por P, nos dois sentidos
    var dx = Math.cos(ar), dy = -Math.sin(ar), t0 = -1e9, t1 = 1e9; // reta recortada no retângulo 20..620 × 20..580
    [[dx, c.cx, 20, 620], [dy, c.cy, 20, 580]].forEach(function (q) {
      if (Math.abs(q[0]) < 1e-9) return;
      var u = (q[2] - q[1]) / q[0], v = (q[3] - q[1]) / q[0];
      t0 = Math.max(t0, Math.min(u, v)); t1 = Math.min(t1, Math.max(u, v));
    });
    linha(e.reta, [c.cx + t0 * dx, c.cy + t0 * dy], [c.cx + t1 * dx, c.cy + t1 * dy]);
    if (longe) {
      mostra(e.T, 0); mostra(e.tT, 0); mostra(e.AT, 0);
      e.tV.textContent = Math.abs(cs) < 0.12 ? "perto de " + (g < 180 ? "90°" : "270°") + ": T foge; tg não existe" : "T fora da figura";
      e.tV.setAttribute("fill", COR.vermelho);
    } else {
      var T = [c.cx + R, yT]; poe(e.T, T); mostra(e.T, 1); mostra(e.tT, 1); mostra(e.AT, 1);
      e.tT.setAttribute("x", T[0] + 16); e.tT.setAttribute("y", T[1] + 10);
      linha(e.AT, [c.cx + R, c.cy], T);
      e.AT.setAttribute("stroke", tg >= 0 ? TG : COR.vermelho);
      e.tV.textContent = "tg α = AT = " + br(tg);
      e.tV.setAttribute("fill", tg >= 0 ? TG : COR.vermelho);
    }
  }, 2);
})();
