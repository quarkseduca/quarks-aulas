/* Animações de Juros simples e Juros compostos do PISM II (Matemática).
   Mesma fábrica "laco" de animacoes-medidas.js; nomes com o prefixo jr- para não colidir.
   Regra: só se movem na tela aberta e depois que a figura aparece (data-anima-passo); ao sair da tela, o motor chama zera.
   Com prefers-reduced-motion, cada figura fica parada no quadro que mostra o conteúdo.
   - jr-simples: o capital de 1800 reais ganha, mês a mês, o mesmo bloco de 90 reais de juros (10 meses, 2700 reais).
   - jr-reta: os montantes de 1000 reais a 5% ao mês (1000, 1050, 1100, …) aparecem como pontos e a reta M(t) = 1000 + 50t se desenha por eles.
   - jr-taxas: a barra de 36% ao ano se divide em 12 pedaços iguais de 3% ao mês (juros simples: taxas proporcionais).
   - jr-compostos: 1000 reais a 10% ao mês; cada barra é a anterior mais 10% dela (100, 110, 121): a fatia de juros cresce.
   - jr-moto: a moto de 30 000 reais perde 10% ao ano (27 000, 24 300, 21 870): a perda em reais diminui a cada ano.
   - jr-compara: 1000 reais a 10% ao mês nos dois regimes: os pontos simples sobre a reta e os compostos sobre a curva, que se afasta.
   - jr-equiv: 100 reais a 20% ao semestre: × 1,2 e × 1,2 de novo dá 144 (44% ao ano), e não 140. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#2F6BFF", forte: "#1E4FD8", clara: "#E8F0FF", media: "#CFE0FF", roxo: "#6551D1", titulo: "#3F2FA0",
              lilas: "#F1EEFD", linha: "#BFB6E6", amarelo: "#FFD10C", creme: "#FFF4C2", carvao: "#292B2C", cinza: "#5E5A70",
              vermelho: "#C2384F", verde: "#1F9D62", verdeClaro: "#BFE8C8" };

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
  function milhar(v) { return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, " "); }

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

  /* Barras empilhadas: base (capital) e fatias de juros. Usada em jr-simples, jr-compostos e jr-moto. */
  function eixoBase(svg, x0, y0, x1) { el("line", { x1: x0, y1: y0, x2: x1, y2: y0, stroke: COR.carvao, "stroke-width": "4", "stroke-linecap": "round" }, svg); }

  /* 1. Juros simples: o mesmo bloco de juros a cada mês. */
  laco("jr-simples", function (box) {
    var W = 820, H = 470, svg = tela(box, W, H), n = 10, x0 = 60, y0 = 400, bw = 50, gap = 16, esc = 0.12;
    eixoBase(svg, x0 - 20, y0, x0 + (n + 1) * (bw + gap));
    var cols = [];
    for (var k = 0; k <= n; k++) {
      var x = x0 + k * (bw + gap), g = el("g", {}, svg);
      var cap = el("rect", { x: x, y: y0 - 1800 * esc, width: bw, height: 1800 * esc, rx: 6, fill: COR.media, stroke: COR.d, "stroke-width": "2" }, g);
      var fatias = [];
      for (var j = 0; j < k; j++) fatias.push(el("rect", { x: x, y: y0 - (1800 + 90 * (j + 1)) * esc, width: bw, height: 90 * esc - 1.5, rx: 3, fill: COR.amarelo, stroke: COR.carvao, "stroke-width": "1.5" }, g));
      txt(g, x + bw / 2, y0 + 32, String(k), { "text-anchor": "middle", "font-size": "22", fill: COR.cinza });
      var rot = txt(g, x + bw / 2, y0 - (1800 + 90 * k) * esc - 10, milhar(1800 + 90 * k), { "text-anchor": "middle", "font-size": "17", fill: COR.titulo });
      cols.push({ g: g, fatias: fatias, rot: rot });
    }
    txt(svg, x0 + (n + 1) * (bw + gap) / 2 - 20, y0 + 64, "mês", { "text-anchor": "middle", "font-size": "22", fill: COR.cinza });
    var leg1 = el("rect", { x: 60, y: 22, width: 26, height: 26, rx: 4, fill: COR.media, stroke: COR.d, "stroke-width": "2" }, svg);
    txt(svg, 96, 44, "capital: 1 800", { "font-size": "22", fill: COR.forte });
    el("rect", { x: 330, y: 22, width: 26, height: 26, rx: 4, fill: COR.amarelo, stroke: COR.carvao, "stroke-width": "1.5" }, svg);
    txt(svg, 366, 44, "juros do mês: 5% de 1 800 = 90", { "font-size": "22", fill: COR.carvao });
    return { cols: cols };
  }, function (e, t) {
    var ciclo = 13, u = t % ciclo, mostrar = Math.min(10, Math.floor(u / 1.0));
    if (t >= 1e6) mostrar = 10;
    e.cols.forEach(function (c, k) {
      var vis = k <= mostrar;
      c.g.setAttribute("opacity", vis ? 1 : 0.12);
      c.rot.setAttribute("opacity", vis ? 1 : 0);
    });
  }, 1e7);

  /* 2. Juros simples sobre a reta: pontos (t, 1000 + 50t) e a reta. */
  laco("jr-reta", function (box) {
    var W = 760, H = 560, svg = tela(box, W, H), X0 = 110, Y0 = 470, sx = 52, sy = 0.36; // M = 1000 → Y0 - 0; M de 900 a 2000
    function px(t) { return X0 + t * sx; }
    function py(m) { return Y0 - (m - 900) * sy; }
    for (var m = 1000; m <= 2000; m += 250) {
      el("line", { x1: X0, y1: py(m), x2: px(12), y2: py(m), stroke: COR.linha, "stroke-width": "1.5", "stroke-dasharray": "5 6" }, svg);
      txt(svg, X0 - 14, py(m) + 8, milhar(m), { "text-anchor": "end", "font-size": "20", fill: COR.cinza });
    }
    for (var t = 0; t <= 12; t += 2) txt(svg, px(t), Y0 + 32, String(t), { "text-anchor": "middle", "font-size": "20", fill: COR.cinza });
    el("line", { x1: X0, y1: Y0, x2: px(12.6), y2: Y0, stroke: COR.carvao, "stroke-width": "3" }, svg);
    el("line", { x1: X0, y1: Y0, x2: X0, y2: py(2120), stroke: COR.carvao, "stroke-width": "3" }, svg);
    txt(svg, px(12.6), Y0 - 14, "t (meses)", { "text-anchor": "end", "font-size": "20", fill: COR.titulo });
    txt(svg, X0 + 10, py(2120) + 4, "M (reais)", { "font-size": "20", fill: COR.titulo });
    var reta = el("line", { x1: px(0), y1: py(1000), x2: px(0), y2: py(1000), stroke: COR.d, "stroke-width": "4", "stroke-linecap": "round" }, svg);
    var pts = [];
    for (var k = 0; k <= 12; k++) pts.push(el("circle", { cx: px(k), cy: py(1000 + 50 * k), r: 8, fill: COR.amarelo, stroke: COR.carvao, "stroke-width": "2.5", opacity: 0 }, svg));
    var deg = el("path", { d: "", fill: "none", stroke: COR.vermelho, "stroke-width": "3" }, svg);
    var rotDeg = txt(svg, 0, 0, "+50", { "font-size": "22", fill: COR.vermelho, opacity: 0 });
    var eq = txt(svg, px(1.2), py(1960), "M(t) = 1 000 + 50t", { "font-size": "28", fill: COR.forte, opacity: 0 });
    return { pts: pts, reta: reta, deg: deg, rotDeg: rotDeg, eq: eq, px: px, py: py };
  }, function (e, t) {
    var u = t >= 1e6 ? 99 : t % 14;
    e.pts.forEach(function (p, k) { p.setAttribute("opacity", u > k * 0.45 ? 1 : 0); });
    var f = suave((u - 6) / 2.5);
    e.reta.setAttribute("x2", e.px(12 * f)); e.reta.setAttribute("y2", e.py(1000 + 50 * 12 * f));
    e.reta.setAttribute("opacity", f > 0 ? 1 : 0);
    var ok = u > 9;
    var k = 4;
    e.deg.setAttribute("d", ok ? "M" + e.px(k) + " " + e.py(1000 + 50 * k) + " H" + e.px(k + 1) + " V" + e.py(1000 + 50 * (k + 1)) : "");
    e.rotDeg.setAttribute("x", e.px(k + 1) + 8); e.rotDeg.setAttribute("y", e.py(1000 + 50 * k + 25) + 8);
    e.rotDeg.setAttribute("opacity", ok ? 1 : 0);
    e.eq.setAttribute("opacity", u > 8.5 ? 1 : 0);
  }, 1e7);

  /* 3. Taxas proporcionais: 36% ao ano em 12 pedaços de 3% ao mês. */
  laco("jr-taxas", function (box) {
    var W = 1000, H = 300, svg = tela(box, W, H), x0 = 40, w = 900, y = 70, h = 70;
    var barra = el("rect", { x: x0, y: y, width: w, height: h, rx: 14, fill: COR.media, stroke: COR.d, "stroke-width": "3" }, svg);
    var rot = txt(svg, x0 + w / 2, y + 46, "36% ao ano", { "text-anchor": "middle", "font-size": "32", fill: COR.forte });
    var peds = [];
    for (var k = 0; k < 12; k++) {
      var g = el("g", { opacity: 0 }, svg), px = x0 + k * (w / 12);
      el("rect", { x: px + 3, y: y + 120, width: w / 12 - 6, height: 60, rx: 10, fill: COR.amarelo, stroke: COR.carvao, "stroke-width": "2" }, g);
      txt(g, px + w / 24, y + 160, "3%", { "text-anchor": "middle", "font-size": "24", fill: COR.carvao });
      txt(g, px + w / 24, y + 214, String(k + 1), { "text-anchor": "middle", "font-size": "18", fill: COR.cinza });
      peds.push(g);
    }
    var cortes = [];
    for (var j = 1; j < 12; j++) cortes.push(el("line", { x1: x0 + j * w / 12, y1: y + 6, x2: x0 + j * w / 12, y2: y + h - 6, stroke: COR.d, "stroke-width": "2", "stroke-dasharray": "6 5", opacity: 0 }, svg));
    var fim = txt(svg, x0 + w / 2, y + 262, "mês", { "text-anchor": "middle", "font-size": "20", fill: COR.cinza });
    return { peds: peds, cortes: cortes, rot: rot };
  }, function (e, t) {
    var u = t >= 1e6 ? 99 : t % 11;
    e.cortes.forEach(function (c) { c.setAttribute("opacity", u > 1 ? 1 : 0); });
    e.peds.forEach(function (p, k) { p.setAttribute("opacity", u > 2 + k * 0.4 ? 1 : 0); });
  }, 1e7);

  /* 4. Juros compostos: cada barra é a anterior mais 10% dela. */
  laco("jr-compostos", function (box) {
    var W = 640, H = 470, svg = tela(box, W, H), x0 = 70, y0 = 400, bw = 100, gap = 50, esc = 0.24;
    eixoBase(svg, x0 - 20, y0, x0 + 4 * (bw + gap) - 20);
    var v = [1000, 1100, 1210, 1331], cols = [];
    for (var k = 0; k < 4; k++) {
      var x = x0 + k * (bw + gap), g = el("g", { opacity: 0 }, svg);
      var ant = k === 0 ? 1000 : v[k - 1];
      el("rect", { x: x, y: y0 - ant * esc, width: bw, height: ant * esc, rx: 8, fill: COR.media, stroke: COR.d, "stroke-width": "2.5" }, g);
      var fat = null, rj = null;
      if (k > 0) {
        fat = el("rect", { x: x, y: y0 - v[k] * esc, width: bw, height: (v[k] - ant) * esc, rx: 4, fill: COR.amarelo, stroke: COR.carvao, "stroke-width": "2" }, g);
        rj = txt(g, x + bw / 2, y0 - (ant + (v[k] - ant) / 2) * esc + 7, "+" + (v[k] - ant), { "text-anchor": "middle", "font-size": "19", fill: COR.carvao });
      }
      txt(g, x + bw / 2, y0 - v[k] * esc - 12, milhar(v[k]), { "text-anchor": "middle", "font-size": "24", fill: COR.titulo });
      txt(g, x + bw / 2, y0 + 32, k === 0 ? "início" : k + "º mês", { "text-anchor": "middle", "font-size": "21", fill: COR.cinza });
      cols.push({ g: g, fat: fat });
    }
    txt(svg, 40, 36, "a fatia amarela é 10% da barra anterior", { "font-size": "22", fill: COR.carvao });
    return { cols: cols };
  }, function (e, t) {
    var u = t >= 1e6 ? 99 : t % 9;
    e.cols.forEach(function (c, k) {
      c.g.setAttribute("opacity", u > k * 1.6 ? 1 : 0);
      if (c.fat) c.fat.setAttribute("opacity", u > k * 1.6 + 0.7 ? 1 : 0);
    });
  }, 1e7);

  /* 5. Desvalorização: perde 10% do valor daquele ano. */
  laco("jr-moto", function (box) {
    var W = 640, H = 470, svg = tela(box, W, H), x0 = 70, y0 = 400, bw = 100, gap = 50, esc = 0.0105;
    eixoBase(svg, x0 - 20, y0, x0 + 4 * (bw + gap) - 20);
    var v = [30000, 27000, 24300, 21870], cols = [];
    for (var k = 0; k < 4; k++) {
      var x = x0 + k * (bw + gap), g = el("g", { opacity: 0 }, svg);
      var ant = k === 0 ? v[0] : v[k - 1];
      el("rect", { x: x, y: y0 - v[k] * esc, width: bw, height: v[k] * esc, rx: 8, fill: COR.media, stroke: COR.d, "stroke-width": "2.5" }, g);
      var perda = null;
      if (k > 0) {
        perda = el("rect", { x: x, y: y0 - ant * esc, width: bw, height: (ant - v[k]) * esc, rx: 4, fill: "none", stroke: COR.vermelho, "stroke-width": "2.5", "stroke-dasharray": "7 5" }, g);
        txt(g, x + bw / 2, y0 - ant * esc - 12, "−" + milhar(ant - v[k]), { "text-anchor": "middle", "font-size": "22", fill: COR.vermelho });
      }
      txt(g, x + bw / 2, y0 - v[k] * esc + 34, milhar(v[k]), { "text-anchor": "middle", "font-size": "21", fill: COR.titulo });
      txt(g, x + bw / 2, y0 + 32, k === 0 ? "nova" : k + "º ano", { "text-anchor": "middle", "font-size": "21", fill: COR.cinza });
      cols.push({ g: g });
    }
    txt(svg, 40, 36, "cada ano: × 0,9 (perde 10% do valor daquele ano)", { "font-size": "21", fill: COR.carvao });
    return { cols: cols };
  }, function (e, t) {
    var u = t >= 1e6 ? 99 : t % 9;
    e.cols.forEach(function (c, k) { c.g.setAttribute("opacity", u > k * 1.6 ? 1 : 0); });
  }, 1e7);

  /* 6. Simples × compostos: reta e curva a partir de 1000 a 10% ao mês. */
  laco("jr-compara", function (box) {
    var W = 760, H = 560, svg = tela(box, W, H), X0 = 110, Y0 = 470, sx = 72, sy = 0.27;
    function px(t) { return X0 + t * sx; }
    function py(m) { return Y0 - (m - 800) * sy; }
    for (var m = 1000; m <= 2200; m += 400) {
      el("line", { x1: X0, y1: py(m), x2: px(8.4), y2: py(m), stroke: COR.linha, "stroke-width": "1.5", "stroke-dasharray": "5 6" }, svg);
      txt(svg, X0 - 14, py(m) + 8, milhar(m), { "text-anchor": "end", "font-size": "20", fill: COR.cinza });
    }
    for (var t = 0; t <= 8; t++) txt(svg, px(t), Y0 + 32, String(t), { "text-anchor": "middle", "font-size": "20", fill: COR.cinza });
    el("line", { x1: X0, y1: Y0, x2: px(8.6), y2: Y0, stroke: COR.carvao, "stroke-width": "3" }, svg);
    el("line", { x1: X0, y1: Y0, x2: X0, y2: py(2350), stroke: COR.carvao, "stroke-width": "3" }, svg);
    txt(svg, px(8.6), Y0 - 14, "t (meses)", { "text-anchor": "end", "font-size": "20", fill: COR.titulo });
    var ds = "", dc = "";
    for (var i = 0; i <= 80; i++) { var tt = i / 10; dc += (i ? " L" : "M") + px(tt).toFixed(1) + " " + py(1000 * Math.pow(1.1, tt)).toFixed(1); }
    var curva = el("path", { d: dc, fill: "none", stroke: COR.verde, "stroke-width": "4", "stroke-dasharray": "2000", "stroke-dashoffset": "2000" }, svg);
    var reta = el("path", { d: "M" + px(0) + " " + py(1000) + " L" + px(8) + " " + py(1800), fill: "none", stroke: COR.d, "stroke-width": "4", "stroke-dasharray": "2000", "stroke-dashoffset": "2000" }, svg);
    var ps = [], pc = [];
    for (var k = 0; k <= 8; k++) {
      ps.push(el("circle", { cx: px(k), cy: py(1000 + 100 * k), r: 7, fill: COR.d, opacity: 0 }, svg));
      pc.push(el("circle", { cx: px(k), cy: py(1000 * Math.pow(1.1, k)), r: 7, fill: COR.verde, opacity: 0 }, svg));
    }
    var gap = el("line", { x1: px(8), y1: py(1800), x2: px(8), y2: py(1000 * Math.pow(1.1, 8)), stroke: COR.vermelho, "stroke-width": "3", "stroke-dasharray": "6 5", opacity: 0 }, svg);
    var lg = el("g", {}, svg);
    txt(lg, px(0.3), py(2330), "compostos: 1 000 · 1,1ᵗ", { "font-size": "24", fill: COR.verde });
    txt(lg, px(0.3), py(2330) + 34, "simples: 1 000 + 100t", { "font-size": "24", fill: COR.d });
    return { curva: curva, reta: reta, ps: ps, pc: pc, gap: gap };
  }, function (e, t) {
    var u = t >= 1e6 ? 99 : t % 12;
    var f = suave(u / 5);
    e.reta.setAttribute("stroke-dashoffset", 2000 * (1 - f));
    e.curva.setAttribute("stroke-dashoffset", 2000 * (1 - f));
    e.ps.forEach(function (p, k) { p.setAttribute("opacity", u > 0.6 * k ? 1 : 0); });
    e.pc.forEach(function (p, k) { p.setAttribute("opacity", u > 0.6 * k ? 1 : 0); });
    e.gap.setAttribute("opacity", u > 6 ? 1 : 0);
  }, 1e7);

  /* 7. Taxas equivalentes a juros compostos: × 1,2 duas vezes = × 1,44. */
  laco("jr-equiv", function (box) {
    var W = 760, H = 440, svg = tela(box, W, H), y0 = 380, esc = 1.9, bw = 130;
    eixoBase(svg, 30, y0, 730);
    var xs = [60, 300, 540], v = [100, 120, 144], cols = [];
    for (var k = 0; k < 3; k++) {
      var g = el("g", { opacity: 0 }, svg), ant = k ? v[k - 1] : 100;
      el("rect", { x: xs[k], y: y0 - ant * esc, width: bw, height: ant * esc, rx: 8, fill: COR.media, stroke: COR.d, "stroke-width": "2.5" }, g);
      if (k) el("rect", { x: xs[k], y: y0 - v[k] * esc, width: bw, height: (v[k] - ant) * esc, rx: 4, fill: COR.amarelo, stroke: COR.carvao, "stroke-width": "2" }, g);
      txt(g, xs[k] + bw / 2, y0 - v[k] * esc - 12, String(v[k]), { "text-anchor": "middle", "font-size": "28", fill: COR.titulo });
      txt(g, xs[k] + bw / 2, y0 + 34, ["início", "1º semestre", "2º semestre"][k], { "text-anchor": "middle", "font-size": "21", fill: COR.cinza });
      if (k) txt(g, xs[k] - 55, y0 - 150, "× 1,2", { "text-anchor": "middle", "font-size": "26", fill: COR.vermelho });
      cols.push(g);
    }
    var marca = el("line", { x1: 520, y1: y0 - 140 * esc, x2: 690, y2: y0 - 140 * esc, stroke: COR.vermelho, "stroke-width": "3", "stroke-dasharray": "8 6", opacity: 0 }, svg);
    var rm = txt(svg, 700, y0 - 140 * esc + 8, "140?", { "font-size": "22", fill: COR.vermelho, opacity: 0 });
    return { cols: cols, marca: marca, rm: rm };
  }, function (e, t) {
    var u = t >= 1e6 ? 99 : t % 9;
    e.cols.forEach(function (g, k) { g.setAttribute("opacity", u > k * 1.6 ? 1 : 0); });
    e.marca.setAttribute("opacity", u > 5 ? 1 : 0);
    e.rm.setAttribute("opacity", u > 5 ? 1 : 0);
  }, 1e7);
})();
