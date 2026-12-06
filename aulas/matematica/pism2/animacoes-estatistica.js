/* Animações de Estatística do PISM II (Matemática): Gráficos e tabelas, Medidas de tendência central e Medidas de dispersão.
   Mesma fábrica "laco" de animacoes-medidas.js; nomes com o prefixo et- para não colidir.
   Regra: só se movem na tela aberta e depois que a figura aparece (data-anima-passo); ao sair da tela, o motor chama zera.
   Cada figura se monta uma vez e fica parada mostrando o conteúdo (nada de apagar e redesenhar em laço); só a do eixo
   que não começa no zero vai e volta devagar, porque o vaivém é o conteúdo.
   Com prefers-reduced-motion, cada figura aparece direto no quadro final.
   - et-amostra: a população de 800 alunos (200 pontos, cada um vale 4) e os 40 sorteados (10 pontos) que vão para a caixa da amostra.
   - et-colunas-notas / et-barras-notas: as notas do simulado (8, 16, 24, 20 e 12) em colunas que sobem e em barras deitadas que crescem.
   - et-setores: os cinco setores das notas se abrem um a um, com ângulo proporcional à frequência (36°, 72°, 108°, 90° e 54°).
   - et-eixo: duas colunas, 15,5 e 18, com o eixo do zero; o eixo passa a começar em 15 e a coluna de 18 parece seis vezes maior.
   - et-linhas: as bicicletas vendidas de janeiro a junho (20, 25, 30, 24, 36, 45): a linha se desenha e o trecho abril-maio acende.
   - et-classes: os 20 consumos de água caem na reta numérica e descem para as suas classes, formando o histograma (3, 5, 4, 6, 2).
   - et-balanca-gols / et-balanca-turmas: a média como ponto de equilíbrio; o apoio corre até a média e a régua fica reta.
   - et-moda: os picolés vendidos em colunas; a mais alta (morango, 16) ganha a marca de moda.
   - et-ordena-par / et-ordena-salarios: os dados deslizam até o rol e o termo central (ou os dois centrais) acende como mediana.
   - et-dispersao: as notas de Ana (todas 7) e de Bruno (4, 8, 6, 10, 7) partem da média 7; as de Bruno se espalham.
   - et-desvios: os desvios de Bruno como setas a partir da média, e o quadrado de cada desvio (9, 1, 1, 9, 0) se desenha. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#2F6BFF", forte: "#1E4FD8", clara: "#E8F0FF", media: "#CFE0FF", roxo: "#6551D1", titulo: "#3F2FA0",
              lilas: "#F1EEFD", linha: "#BFB6E6", amarelo: "#FFD10C", creme: "#FFF4C2", carvao: "#292B2C", cinza: "#5E5A70",
              vermelho: "#C2384F", verde: "#1F9D62", teal: "#0F8B8D", ouro: "#E0A800" };
  var PALETA = [COR.roxo, COR.d, COR.teal, COR.ouro, COR.vermelho];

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
  function virg(v) { return String(v).replace(".", ","); }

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

  /* ---------- 1. População e amostra ---------- */
  laco("et-amostra", function (box) {
    var W = 860, H = 430, svg = tela(box, W, H), pts = [], escolhidos = [7, 23, 38, 51, 66, 92, 118, 137, 160, 184];
    txt(svg, 20, 30, "população: 800 alunos", { "font-size": "24", fill: COR.titulo });
    for (var i = 0; i < 200; i++) {
      var cx = 32 + (i % 20) * 26, cy = 70 + Math.floor(i / 20) * 30;
      pts.push(el("circle", { cx: cx, cy: cy, r: 9, fill: COR.media, stroke: COR.d, "stroke-width": "1.5" }, svg));
    }
    txt(svg, 20, 400, "cada ponto: 4 alunos", { "font-size": "20", fill: COR.cinza, "font-weight": "700" });
    el("rect", { x: 610, y: 120, width: 230, height: 190, rx: 22, fill: COR.creme, stroke: COR.ouro, "stroke-width": "3" }, svg);
    txt(svg, 725, 105, "amostra: 40", { "text-anchor": "middle", "font-size": "24", fill: COR.carvao });
    var voos = escolhidos.map(function (k, j) {
      var c = el("circle", { cx: 0, cy: 0, r: 11, fill: COR.amarelo, stroke: COR.carvao, "stroke-width": "2", opacity: 0 }, svg);
      return { c: c, x0: +pts[k].getAttribute("cx"), y0: +pts[k].getAttribute("cy"), x1: 650 + (j % 5) * 38, y1: 190 + Math.floor(j / 5) * 50, k: k };
    });
    var rot = txt(svg, 725, 345, "variável: meio de transporte", { "text-anchor": "middle", "font-size": "20", fill: COR.titulo, opacity: 0 });
    return { pts: pts, voos: voos, rot: rot };
  }, function (e, t) {
    e.voos.forEach(function (v, j) {
      var p = suave((t - 0.6 - j * 0.45) / 0.9);
      v.c.setAttribute("opacity", p > 0 ? 1 : 0);
      v.c.setAttribute("cx", (v.x0 + (v.x1 - v.x0) * p).toFixed(1));
      v.c.setAttribute("cy", (v.y0 + (v.y1 - v.y0) * p - Math.sin(p * Math.PI) * 40).toFixed(1));
      e.pts[v.k].setAttribute("fill", p > 0 ? COR.amarelo : COR.media);
    });
    e.rot.setAttribute("opacity", suave((t - 6) / 0.8));
  }, 20);

  /* ---------- 2. Colunas e barras (notas do simulado) ---------- */
  var NOTAS = { rot: ["4", "5", "6", "7", "8"], v: [8, 16, 24, 20, 12], max: 28, passo: 4, nomeX: "nota", nomeY: "alunos" };
  function colunas(nome, cfg) {
    laco(nome, function (box) {
      var W = cfg.w || 760, H = cfg.h || 440, svg = tela(box, W, H), n = cfg.v.length, cols = [], rots = [];
      var hz = !!cfg.deitado, x0 = hz ? 110 : 80, y0 = H - 70, larg = W - x0 - 30, alt = y0 - 40;
      var esc = (hz ? larg : alt) / cfg.max;
      for (var k = 0; k <= cfg.max; k += cfg.passo) {
        if (hz) {
          el("line", { x1: x0 + k * esc, y1: 40, x2: x0 + k * esc, y2: y0, stroke: k ? "#E6E3F2" : COR.carvao, "stroke-width": k ? 2 : 3 }, svg);
          txt(svg, x0 + k * esc, y0 + 30, String(k), { "text-anchor": "middle", "font-size": "24", fill: COR.cinza, "font-weight": "700" });
        } else {
          el("line", { x1: x0, y1: y0 - k * esc, x2: x0 + larg, y2: y0 - k * esc, stroke: k ? "#E6E3F2" : COR.carvao, "stroke-width": k ? 2 : 3 }, svg);
          txt(svg, x0 - 12, y0 - k * esc + 8, String(k), { "text-anchor": "end", "font-size": "24", fill: COR.cinza, "font-weight": "700" });
        }
      }
      var faixa = (hz ? alt : larg) / n, gross = faixa * 0.56;
      for (var i = 0; i < n; i++) {
        var c = faixa * i + (faixa - gross) / 2, r;
        if (hz) {
          r = el("rect", { x: x0, y: 40 + c, width: 0, height: gross, rx: 6, fill: cfg.cor || COR.d }, svg);
          txt(svg, x0 - 14, 40 + c + gross / 2 + 8, cfg.rot[i], { "text-anchor": "end", "font-size": "28", fill: COR.carvao });
          rots.push(txt(svg, 0, 40 + c + gross / 2 + 8, String(cfg.v[i]), { "font-size": "27", fill: COR.forte, opacity: 0 }));
        } else {
          r = el("rect", { x: x0 + c, y: y0, width: gross, height: 0, rx: 6, fill: cfg.cor || COR.d }, svg);
          txt(svg, x0 + c + gross / 2, y0 + 32, cfg.rot[i], { "text-anchor": "middle", "font-size": "28", fill: COR.carvao });
          rots.push(txt(svg, x0 + c + gross / 2, 0, String(cfg.v[i]), { "text-anchor": "middle", "font-size": "27", fill: COR.forte, opacity: 0 }));
        }
        cols.push(r);
      }
      if (hz) {
        txt(svg, x0 + larg / 2, H - 4, cfg.nomeY, { "text-anchor": "middle", "font-size": "22", fill: COR.cinza, "font-weight": "700" });
        txt(svg, 6, 26, cfg.nomeX, { "font-size": "20", fill: COR.cinza, "font-weight": "700" });
      } else {
        txt(svg, x0 + larg / 2, H - 4, cfg.nomeX, { "text-anchor": "middle", "font-size": "20", fill: COR.cinza, "font-weight": "700" });
        txt(svg, x0 - 60, 26, cfg.nomeY, { "font-size": "20", fill: COR.cinza, "font-weight": "700" });
      }
      var marca = null;
      if (cfg.destaque !== undefined) marca = txt(svg, 0, 0, "moda", { "text-anchor": "middle", "font-size": "24", fill: COR.vermelho, opacity: 0 });
      return { cols: cols, rots: rots, esc: esc, x0: x0, y0: y0, hz: hz, marca: marca };
    }, function (e, t) {
      e.cols.forEach(function (r, i) {
        var p = suave((t - 0.4 - i * 0.55) / 0.8), v = cfg.v[i] * e.esc * p;
        if (e.hz) {
          r.setAttribute("width", v.toFixed(1));
          e.rots[i].setAttribute("x", (e.x0 + v + 10).toFixed(1));
        } else {
          r.setAttribute("y", (e.y0 - v).toFixed(1)); r.setAttribute("height", v.toFixed(1));
          e.rots[i].setAttribute("y", (e.y0 - v - 10).toFixed(1));
        }
        e.rots[i].setAttribute("opacity", suave((t - 0.9 - i * 0.55) / 0.4));
      });
      if (e.marca) {
        var tm = 0.4 + e.cols.length * 0.55 + 0.6, q = suave((t - tm) / 0.6), r = e.cols[cfg.destaque];
        r.setAttribute("fill", q > 0.5 ? COR.amarelo : (cfg.cor || COR.d));
        r.setAttribute("stroke", q > 0.5 ? COR.carvao : "none"); r.setAttribute("stroke-width", "3");
        e.marca.setAttribute("x", (+r.getAttribute("x") + +r.getAttribute("width") / 2).toFixed(1));
        e.marca.setAttribute("y", (e.y0 - cfg.v[cfg.destaque] * e.esc - 44).toFixed(1));
        e.marca.setAttribute("opacity", q);
      }
    }, 12);
  }
  colunas("et-colunas-notas", NOTAS);
  colunas("et-barras-notas", Object.assign({}, NOTAS, { deitado: true, w: 700, h: 420 }));
  colunas("et-moda", { rot: ["coco", "uva", "limão", "manga", "morango"], v: [12, 14, 11, 12, 16], max: 18, passo: 3, nomeX: "sabor", nomeY: "picolés", destaque: 4, w: 780, h: 440, cor: COR.roxo });

  /* ---------- 3. Setores ---------- */
  laco("et-setores", function (box) {
    var W = 760, H = 460, svg = tela(box, W, H), cx = 230, cy = 230, R = 190, fat = [];
    el("circle", { cx: cx, cy: cy, r: R, fill: "#F6F5FB", stroke: COR.linha, "stroke-width": "2", "stroke-dasharray": "8 8" }, svg);
    var ini = 0;
    NOTAS.v.forEach(function (f, i) {
      var ang = f / 80 * 360;
      var p = el("path", { d: "", fill: PALETA[i], stroke: "#fff", "stroke-width": "3" }, svg);
      var meio = (ini + ang / 2 - 90) * Math.PI / 180;
      var rot = txt(svg, cx + Math.cos(meio) * R * 0.62, cy + Math.sin(meio) * R * 0.62 + 9, Math.round(ang) + "°", { "text-anchor": "middle", "font-size": "26", fill: "#fff", opacity: 0, "paint-order": "stroke", stroke: "rgba(0,0,0,.25)", "stroke-width": "3" });
      var leg = el("g", { opacity: 0 }, svg);
      el("rect", { x: 480, y: 70 + i * 66, width: 30, height: 30, rx: 6, fill: PALETA[i] }, leg);
      txt(leg, 524, 95 + i * 66, "nota " + NOTAS.rot[i] + ": " + Math.round(f / 80 * 100) + "%", { "font-size": "27", fill: COR.carvao });
      fat.push({ p: p, ini: ini, ang: ang, rot: rot, leg: leg });
      ini += ang;
    });
    return { fat: fat, cx: cx, cy: cy, R: R };
  }, function (e, t) {
    e.fat.forEach(function (s, i) {
      var q = suave((t - 0.4 - i * 0.9) / 0.9), a = Math.max(0.01, s.ang * q);
      var a0 = (s.ini - 90) * Math.PI / 180, a1 = (s.ini + a - 90) * Math.PI / 180;
      var x0 = e.cx + e.R * Math.cos(a0), y0 = e.cy + e.R * Math.sin(a0), x1 = e.cx + e.R * Math.cos(a1), y1 = e.cy + e.R * Math.sin(a1);
      s.p.setAttribute("d", q <= 0 ? "" : "M" + e.cx + " " + e.cy + " L" + x0.toFixed(1) + " " + y0.toFixed(1) + " A" + e.R + " " + e.R + " 0 " + (a > 180 ? 1 : 0) + " 1 " + x1.toFixed(1) + " " + y1.toFixed(1) + " Z");
      s.rot.setAttribute("opacity", suave((t - 1.0 - i * 0.9) / 0.4));
      s.leg.setAttribute("opacity", suave((t - 0.6 - i * 0.9) / 0.4));
    });
  }, 12);

  /* ---------- 4. Eixo que não começa no zero ---------- */
  laco("et-eixo", function (box) {
    var W = 640, H = 440, svg = tela(box, W, H), x0 = 90, y0 = 380, alt = 320;
    var grade = el("g", {}, svg), cols = [], rots = [];
    [15.5, 18].forEach(function (v, i) {
      cols.push(el("rect", { x: x0 + 70 + i * 220, y: y0, width: 130, height: 0, rx: 6, fill: i ? COR.vermelho : COR.d }, svg));
      txt(svg, x0 + 135 + i * 220, y0 + 34, i ? "B" : "A", { "text-anchor": "middle", "font-size": "26", fill: COR.carvao });
      rots.push(txt(svg, x0 + 135 + i * 220, 0, virg(v), { "text-anchor": "middle", "font-size": "26", fill: i ? COR.vermelho : COR.forte }));
    });
    var aviso = txt(svg, W - 10, 30, "eixo começa em 15!", { "text-anchor": "end", "font-size": "24", fill: COR.vermelho, opacity: 0 });
    return { grade: grade, cols: cols, rots: rots, x0: x0, y0: y0, alt: alt, aviso: aviso, W: W };
  }, function (e, t) {
    var u = t % 12, q = u < 3 ? 0 : u < 5 ? suave((u - 3) / 2) : u < 9 ? 1 : suave((11 - u) / 2);
    if (t >= 1e5) q = 1;
    var ymin = 15 * q, ymax = 20, esc = e.alt / (ymax - ymin);
    while (e.grade.firstChild) e.grade.removeChild(e.grade.firstChild);
    for (var k = 0; k <= 20; k += (q < 0.5 ? 5 : 1)) {
      if (k < ymin - 1e-9) continue;
      var y = e.y0 - (k - ymin) * esc;
      el("line", { x1: e.x0, y1: y, x2: e.W - 20, y2: y, stroke: Math.abs(k - ymin) < 1e-9 ? COR.carvao : "#E6E3F2", "stroke-width": Math.abs(k - ymin) < 1e-9 ? 3 : 2 }, e.grade);
      txt(e.grade, e.x0 - 12, y + 8, String(k), { "text-anchor": "end", "font-size": "22", fill: COR.cinza, "font-weight": "700" });
    }
    [15.5, 18].forEach(function (v, i) {
      var h = (v - ymin) * esc;
      e.cols[i].setAttribute("y", (e.y0 - h).toFixed(1)); e.cols[i].setAttribute("height", h.toFixed(1));
      e.rots[i].setAttribute("y", (e.y0 - h - 12).toFixed(1));
    });
    el("line", { x1: e.x0, y1: e.y0, x2: e.W - 20, y2: e.y0, stroke: COR.carvao, "stroke-width": 3 }, e.grade);
    e.aviso.setAttribute("opacity", q);
  }, 1e6);

  /* ---------- 5. Gráfico de linhas (bicicletas) ---------- */
  laco("et-linhas", function (box) {
    var W = 780, H = 440, svg = tela(box, W, H), x0 = 80, y0 = 370, larg = 650, alt = 320, max = 50;
    var v = [20, 25, 30, 24, 36, 45], m = ["jan", "fev", "mar", "abr", "mai", "jun"], dx = larg / 5.5;
    for (var k = 0; k <= max; k += 10) {
      el("line", { x1: x0, y1: y0 - k / max * alt, x2: x0 + larg, y2: y0 - k / max * alt, stroke: k ? "#E6E3F2" : COR.carvao, "stroke-width": k ? 2 : 3 }, svg);
      txt(svg, x0 - 12, y0 - k / max * alt + 7, String(k), { "text-anchor": "end", "font-size": "20", fill: COR.cinza, "font-weight": "700" });
    }
    var P = v.map(function (y, i) { return [x0 + 40 + i * dx, y0 - y / max * alt]; });
    m.forEach(function (s, i) { txt(svg, P[i][0], y0 + 32, s, { "text-anchor": "middle", "font-size": "22", fill: COR.carvao }); });
    txt(svg, x0 - 70, 26, "bicicletas", { "font-size": "20", fill: COR.cinza, "font-weight": "700" });
    var d = "M" + P.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" L");
    var linha = el("path", { d: d, fill: "none", stroke: COR.d, "stroke-width": "5", "stroke-linejoin": "round", "stroke-linecap": "round" }, svg);
    var real = el("line", { x1: P[3][0], y1: P[3][1], x2: P[4][0], y2: P[4][1], stroke: COR.amarelo, "stroke-width": "10", "stroke-linecap": "round", opacity: 0 }, svg);
    svg.appendChild(linha);
    var pts = P.map(function (p, i) {
      var g = el("g", { opacity: 0 }, svg);
      el("circle", { cx: p[0], cy: p[1], r: 8, fill: COR.d, stroke: "#fff", "stroke-width": "2" }, g);
      txt(g, p[0], p[1] - 16, String(v[i]), { "text-anchor": "middle", "font-size": "22", fill: COR.forte });
      return g;
    });
    var nota = txt(svg, (P[3][0] + P[4][0]) / 2 + 26, (P[3][1] + P[4][1]) / 2 + 40, "+12: 50%", { "font-size": "24", fill: COR.vermelho, opacity: 0 });
    return { linha: linha, L: linha.getTotalLength(), pts: pts, real: real, nota: nota };
  }, function (e, t) {
    var p = suave((t - 0.4) / 3.2);
    e.linha.setAttribute("stroke-dasharray", e.L); e.linha.setAttribute("stroke-dashoffset", (e.L * (1 - p)).toFixed(1));
    e.pts.forEach(function (g, i) { g.setAttribute("opacity", suave((t - 0.4 - i * 0.62) / 0.4)); });
    var q = suave((t - 4.4) / 0.6);
    e.real.setAttribute("opacity", q * 0.9); e.nota.setAttribute("opacity", q);
  }, 12);

  /* ---------- 6. Distribuição em classes e histograma ---------- */
  laco("et-classes", function (box) {
    var W = 900, H = 450, svg = tela(box, W, H), x0 = 60, larg = 800, eixo = 380, a = 5, b = 45;
    var X = function (v) { return x0 + (v - a) / (b - a) * larg; };
    var dados = [5.4, 8.7, 12.1, 13.0, 15.8, 17.2, 19.5, 20.9, 21.0, 24.3, 26.6, 28.4, 29.0, 30.7, 32.2, 33.5, 35.1, 36.8, 40.2, 44.6];
    var lim = [5, 13, 21, 29, 37, 45], cont = [0, 0, 0, 0, 0], u = 44;
    var barras = [];
    for (var c = 0; c < 5; c++) barras.push(el("rect", { x: X(lim[c]), y: eixo, width: X(lim[c + 1]) - X(lim[c]), height: 0, fill: COR.clara, stroke: COR.d, "stroke-width": "3" }, svg));
    el("line", { x1: x0 - 10, y1: eixo, x2: x0 + larg + 10, y2: eixo, stroke: COR.carvao, "stroke-width": "3" }, svg);
    lim.forEach(function (v) {
      el("line", { x1: X(v), y1: eixo - 8, x2: X(v), y2: eixo + 8, stroke: COR.carvao, "stroke-width": "3" }, svg);
      txt(svg, X(v), eixo + 36, String(v), { "text-anchor": "middle", "font-size": "22", fill: COR.carvao });
    });
    txt(svg, x0 + larg / 2, eixo + 66, "consumo (m³)", { "text-anchor": "middle", "font-size": "20", fill: COR.cinza, "font-weight": "700" });
    var bolas = dados.map(function (v, i) {
      var cl = 4;
      for (var q = 0; q < 5; q++) if (v >= lim[q] && v < lim[q + 1]) { cl = q; break; }
      var k = cont[cl]++;
      return { c: el("circle", { cx: X(v), cy: 40, r: 15, fill: COR.amarelo, stroke: COR.carvao, "stroke-width": "2", opacity: 0 }, svg),
               xa: X(v), ya: 36 + (i % 2) * 36, xb: (X(lim[cl]) + X(lim[cl + 1])) / 2, yb: eixo - u * (k + 0.5), cl: cl };
    });
    var fr = cont.map(function (n, c) { return txt(svg, (X(lim[c]) + X(lim[c + 1])) / 2, eixo - n * u - 12, "f = " + n, { "text-anchor": "middle", "font-size": "24", fill: COR.forte, opacity: 0 }); });
    return { bolas: bolas, barras: barras, cont: cont, u: u, eixo: eixo, fr: fr };
  }, function (e, t) {
    e.bolas.forEach(function (o, i) {
      var ap = suave((t - 0.3 - i * 0.12) / 0.4), q = suave((t - 3.4 - o.cl * 0.35) / 1.0);
      o.c.setAttribute("opacity", ap);
      o.c.setAttribute("cx", (o.xa + (o.xb - o.xa) * q).toFixed(1));
      o.c.setAttribute("cy", (o.ya + (o.yb - o.ya) * q).toFixed(1));
    });
    e.barras.forEach(function (r, c) {
      var p = suave((t - 5.8 - c * 0.3) / 0.8), h = e.cont[c] * e.u * p;
      r.setAttribute("y", (e.eixo - h).toFixed(1)); r.setAttribute("height", h.toFixed(1));
      e.fr[c].setAttribute("opacity", suave((t - 6.4 - c * 0.3) / 0.4));
    });
  }, 14);

  /* ---------- 7. A média como ponto de equilíbrio ---------- */
  function balanca(nome, cfg) {
    laco(nome, function (box) {
      var W = cfg.w || 760, H = cfg.h || 420, svg = tela(box, W, H), x0 = 70, larg = W - 140, cy = 250;
      var X = function (v) { return (v - cfg.min) / (cfg.max - cfg.min) * larg - larg / 2; };
      var regua = el("g", {}, svg);
      var apoio = el("g", {}, svg);
      el("path", { d: "M0 0 L-34 70 L34 70 Z", fill: COR.vermelho, stroke: COR.carvao, "stroke-width": "3", "stroke-linejoin": "round" }, apoio);
      var rotApoio = txt(apoio, 0, 106, "", { "text-anchor": "middle", "font-size": "28", "font-weight": "700", fill: COR.vermelho });
      el("rect", { x: -larg / 2 - 20, y: -8, width: larg + 40, height: 16, rx: 8, fill: COR.titulo }, regua);
      for (var k = cfg.min; k <= cfg.max + 1e-9; k += cfg.passo) {
        el("line", { x1: X(k), y1: 8, x2: X(k), y2: 22, stroke: COR.carvao, "stroke-width": "3" }, regua);
        var med = 0, pp = 0; cfg.pilhas.forEach(function (pl) { med += pl[0] * pl[1]; pp += pl[1]; }); med /= pp;
        if (Math.abs(k - med) >= cfg.passo * 0.5) txt(regua, X(k), 50, virg(+k.toFixed(1)), { "text-anchor": "middle", "font-size": "26", fill: COR.carvao });
      }
      cfg.pilhas.forEach(function (pl) {
        for (var j = 0; j < pl[1]; j++) {
          el("rect", { x: X(pl[0]) - 22, y: -12 - (j + 1) * 34, width: 44, height: 32, rx: 6, fill: cfg.cor || COR.d, stroke: "#fff", "stroke-width": "2" }, regua);
        }
        if (pl[2]) txt(regua, X(pl[0]), -12 - pl[1] * 34 - 10, pl[2], { "text-anchor": "middle", "font-size": "20", fill: COR.forte });
      });
      var soma = 0, peso = 0;
      cfg.pilhas.forEach(function (pl) { soma += pl[0] * pl[1]; peso += pl[1]; });
      return { apoio: apoio, regua: regua, rot: rotApoio, X: X, x0: x0 + larg / 2, cy: cy, media: soma / peso, peso: peso };
    }, function (e, t) {
      var q = suave((t - 0.8) / 4.2), pos = cfg.min + (e.media - cfg.min) * q;
      var tor = 0;
      cfg.pilhas.forEach(function (pl) { tor += pl[1] * (pl[0] - pos); });
      var ang = Math.max(-14, Math.min(14, tor / e.peso / (cfg.max - cfg.min) * 60));
      var px = e.x0 + e.X(pos);
      e.apoio.setAttribute("transform", "translate(" + px.toFixed(1) + "," + (e.cy + 10) + ")");
      e.regua.setAttribute("transform", "translate(" + px.toFixed(1) + "," + e.cy + ") rotate(" + ang.toFixed(2) + ") translate(" + (e.x0 - px).toFixed(1) + ",0)");
      e.rot.textContent = q >= 0.999 ? "média = " + virg(+e.media.toFixed(2)) : "";
    }, 10);
  }
  balanca("et-balanca-gols", { min: 0, max: 4, passo: 1, pilhas: [[0, 1], [1, 1], [2, 2], [3, 1], [4, 1]] });
  balanca("et-balanca-turmas", { min: 5, max: 8, passo: 0.5, cor: COR.roxo, pilhas: [[6, 2, "turma de 20"], [7, 3, "turma de 30"]] });

  /* ---------- 8. Rol e mediana ---------- */
  function ordena(nome, cfg) {
    laco(nome, function (box) {
      var n = cfg.v.length, W = cfg.w || 860, H = cfg.h || 300, svg = tela(box, W, H), passo = Math.min(100, (W - 40) / n), x0 = (W - passo * n) / 2;
      var ord = cfg.v.map(function (v, i) { return [v, i]; }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
      var alvo = []; ord.forEach(function (o, k) { alvo[o[1]] = k; });
      var meio = n % 2 ? [(n - 1) / 2] : [n / 2 - 1, n / 2];
      var cartas = cfg.v.map(function (v, i) {
        var g = el("g", {}, svg), r = el("rect", { x: -38, y: -38, width: 76, height: 76, rx: 16, fill: "#fff", stroke: COR.d, "stroke-width": "3" }, g);
        txt(g, 0, 11, virg(v), { "text-anchor": "middle", "font-size": "32", fill: COR.carvao });
        return { g: g, r: r, xa: x0 + passo * (i + 0.5), xb: x0 + passo * (alvo[i] + 0.5), central: meio.indexOf(alvo[i]) >= 0 };
      });
      var pos = ord.map(function (o, k) { return txt(svg, x0 + passo * (k + 0.5), 170, (k + 1) + "º", { "text-anchor": "middle", "font-size": "20", fill: COR.cinza, opacity: 0 }); });
      var md = txt(svg, W / 2, 230, cfg.md, { "text-anchor": "middle", "font-size": "34", fill: COR.vermelho, opacity: 0 });
      var med = cfg.media ? txt(svg, W / 2, 280, cfg.media, { "text-anchor": "middle", "font-size": "28", fill: COR.forte, opacity: 0 }) : null;
      return { cartas: cartas, pos: pos, md: md, med: med };
    }, function (e, t) {
      var q = suave((t - 1.2) / 2.2);
      e.cartas.forEach(function (c, i) {
        var x = c.xa + (c.xb - c.xa) * q, y = 90 - Math.sin(q * Math.PI) * (i % 2 ? 40 : -24);
        c.g.setAttribute("transform", "translate(" + x.toFixed(1) + "," + y.toFixed(1) + ")");
        var a = suave((t - 4.0) / 0.6);
        c.r.setAttribute("fill", c.central && a > 0.5 ? COR.amarelo : "#fff");
        c.r.setAttribute("stroke", c.central && a > 0.5 ? COR.carvao : COR.d);
      });
      e.pos.forEach(function (p) { p.setAttribute("opacity", suave((t - 3.5) / 0.5)); });
      e.md.setAttribute("opacity", suave((t - 4.4) / 0.6));
      if (e.med) e.med.setAttribute("opacity", suave((t - 5.4) / 0.6));
    }, 10);
  }
  ordena("et-ordena-par", { v: [9, 3, 12, 6, 14, 7, 10, 5], md: "Md = (7 + 9) : 2 = 8" });
  ordena("et-ordena-salarios", { v: [3, 19, 2, 4, 2, 3, 2], md: "Md = 3 (o 4º termo)", media: "média = 35 : 7 = 5, puxada pelo 19", w: 780, h: 300 });

  /* ---------- 9. Mesma média, dispersões diferentes ---------- */
  laco("et-dispersao", function (box) {
    var W = 820, H = 400, svg = tela(box, W, H), x0 = 100, larg = 680, a = 3, b = 11;
    var X = function (v) { return x0 + (v - a) / (b - a) * larg; };
    var linhas = [["Ana", [7, 7, 7, 7, 7], 190, "A = 0"], ["Bruno", [4, 8, 6, 10, 7], 340, "A = 10 − 4 = 6"]];
    var mediaLinha = el("line", { x1: X(7), y1: 20, x2: X(7), y2: 360, stroke: COR.vermelho, "stroke-width": "3", "stroke-dasharray": "10 8" }, svg);
    txt(svg, X(7) + 24, 30, "média 7", { "font-size": "22", fill: COR.vermelho });
    var bolas = [], amps = [];
    linhas.forEach(function (L) {
      el("line", { x1: x0 - 10, y1: L[2], x2: x0 + larg + 10, y2: L[2], stroke: COR.carvao, "stroke-width": "3" }, svg);
      for (var k = a; k <= b; k++) {
        el("line", { x1: X(k), y1: L[2] - 7, x2: X(k), y2: L[2] + 7, stroke: COR.carvao, "stroke-width": "2" }, svg);
        txt(svg, X(k), L[2] + 32, String(k), { "text-anchor": "middle", "font-size": "20", fill: COR.cinza, "font-weight": "700" });
      }
      txt(svg, 4, L[2] - 40, L[0], { "font-size": "26", fill: COR.titulo });
      var vistos = {};
      L[1].forEach(function (v) {
        var k = vistos[v] = (vistos[v] || 0) + 1;
        bolas.push({ c: el("circle", { cx: X(7), cy: L[2] - 20, r: 15, fill: L[0] === "Ana" ? COR.roxo : COR.d, stroke: "#fff", "stroke-width": "2" }, svg),
                     xa: X(7), xb: X(v), y: L[2] - 20 - (k - 1) * 30 });
      });
      amps.push(txt(svg, x0 + larg, L[2] - 50, L[3], { "text-anchor": "end", "font-size": "24", fill: COR.forte, opacity: 0 }));
    });
    return { bolas: bolas, amps: amps };
  }, function (e, t) {
    var q = suave((t - 0.8) / 2.0);
    e.bolas.forEach(function (o, i) {
      o.c.setAttribute("cx", (o.xa + (o.xb - o.xa) * q).toFixed(1));
      o.c.setAttribute("cy", (o.y + (1 - q) * 0).toFixed(1));
    });
    e.amps.forEach(function (a) { a.setAttribute("opacity", suave((t - 3.2) / 0.6)); });
  }, 8);

  /* ---------- 10. Desvios e os seus quadrados ---------- */
  laco("et-desvios", function (box) {
    var W = 860, H = 470, svg = tela(box, W, H), x0 = 40, larg = 480, a = 3, b = 11, u = larg / (b - a);
    var X = function (v) { return x0 + (v - a) * u; };
    var v = [4, 8, 6, 10, 7], m = 7, eixo = 430, linhaH = 76;
    el("line", { x1: x0 - 10, y1: eixo, x2: x0 + larg + 10, y2: eixo, stroke: COR.carvao, "stroke-width": "3" }, svg);
    for (var k = a; k <= b; k++) txt(svg, X(k), eixo + 30, String(k), { "text-anchor": "middle", "font-size": "20", fill: COR.cinza, "font-weight": "700" });
    el("line", { x1: X(m), y1: 10, x2: X(m), y2: eixo, stroke: COR.vermelho, "stroke-width": "3", "stroke-dasharray": "10 8" }, svg);
    txt(svg, X(m) + 10, 26, "média = 7", { "font-size": "22", fill: COR.vermelho });
    var itens = v.map(function (x, i) {
      var y = 66 + i * linhaH, d = x - m;
      var bola = el("circle", { cx: X(x), cy: y, r: 12, fill: COR.d, stroke: "#fff", "stroke-width": "2" }, svg);
      var seta = el("line", { x1: X(m), y1: y, x2: X(m), y2: y, stroke: COR.forte, "stroke-width": "5", "stroke-linecap": "round" }, svg);
      var quad = el("rect", { x: 660, y: y, width: 0, height: 0, fill: COR.amarelo, "fill-opacity": ".7", stroke: COR.ouro, "stroke-width": "2" }, svg);
      svg.appendChild(bola);
      var rot = txt(svg, 600, y + 9, (d > 0 ? "+" : d < 0 ? "−" : "") + Math.abs(d), { "text-anchor": "end", "font-size": "26", fill: COR.forte, opacity: 0 });
      var area = txt(svg, 740, y + 9, String(d * d), { "font-size": "28", fill: COR.carvao, opacity: 0 });
      return { seta: seta, quad: quad, rot: rot, area: area, x: X(x), y: y, d: d };
    });
    txt(svg, 560, 22, "desvio", { "font-size": "20", fill: COR.cinza, "font-weight": "700" });
    txt(svg, 660, 22, "quadrado", { "font-size": "20", fill: COR.cinza, "font-weight": "700" });
    var tot = txt(svg, 860, 452, "σ² = 20 : 5 = 4", { "text-anchor": "end", "font-size": "30", fill: COR.vermelho, opacity: 0 });
    return { itens: itens, tot: tot, u: u, xm: X(m) };
  }, function (e, t) {
    e.itens.forEach(function (o, i) {
      var p = suave((t - 0.5 - i * 0.5) / 0.7);
      o.seta.setAttribute("x2", (e.xm + (o.x - e.xm) * p).toFixed(1));
      var q = suave((t - 3.6 - i * 0.4) / 0.7), lado = Math.abs(o.d) * 20 * q;
      o.quad.setAttribute("width", lado.toFixed(1)); o.quad.setAttribute("height", lado.toFixed(1));
      o.quad.setAttribute("y", (o.y - lado / 2).toFixed(1));
      o.rot.setAttribute("opacity", suave((t - 1.0 - i * 0.5) / 0.4));
      o.area.setAttribute("opacity", suave((t - 4.0 - i * 0.4) / 0.4));
    });
    e.tot.setAttribute("opacity", suave((t - 6.0) / 0.6));
  }, 12);
})();
