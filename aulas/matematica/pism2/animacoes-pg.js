/* Animações de Progressão geométrica do PISM II (Matemática).
   Mesma fábrica "laco" de animacoes-medidas.js; nomes com o prefixo pg- para não colidir.
   Regra: só se movem na tela aberta e depois que a figura aparece (data-anima-passo); ao sair da tela, o motor chama zera.
   Com prefers-reduced-motion, cada figura fica parada no quadro que mostra o conteúdo.
   - pg-escada: a notícia repassada a 3 pessoas: as barras 3, 9, 27, 81, 243 sobem uma a uma, cada uma o triplo da anterior.
   - pg-produto: na PG (2, 4, 8, 16, 32, 64, 128), os arcos ligam os termos equidistantes e cada produto dá 256; no meio, 16² = 256.
   - pg-interpola: os 3 meios entre 2 e 162 aparecem com q = 3 e, na segunda linha, com q = −3.
   - pg-soma: S e 3S, uma embaixo da outra e deslocadas; as parcelas repetidas se cancelam e sobra 729 − 3.
   - pg-metades: o quadrado de área 1 vai sendo pintado pela metade do que falta; a soma se aproxima de 1.
   - pg-bola: a bola solta de 8 m sobe metade da altura a cada quique; o contador da distância se aproxima de 24 m.
   - pg-exp: os valores do carro (50; 40; 32; 25,6; … mil reais) aparecem como pontos e a curva y = 50 · 0,8ˣ passa por eles. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#2F6BFF", forte: "#1E4FD8", clara: "#E8F0FF", media: "#CFE0FF", roxo: "#6551D1", titulo: "#3F2FA0",
              lilas: "#F1EEFD", linha: "#BFB6E6", amarelo: "#FFD10C", creme: "#FFF4C2", carvao: "#292B2C", cinza: "#5E5A70",
              vermelho: "#C2384F", verde: "#1F9D62", eixo: "#7F7A99", grade: "#ECE8FB" };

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
  function br(x, casas) { // número com vírgula
    var s = (casas === undefined ? String(x) : x.toFixed(casas)).replace(".", ",");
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

  /* 1. A notícia: barras 3, 9, 27, 81, 243, cada uma o triplo da anterior. */
  laco("pg-escada", function (box) {
    var svg = tela(box, 760, 470), v = [3, 9, 27, 81, 243], base = 400, alt = 330, w = 96, x0 = 70, gap = 46;
    el("line", { x1: 40, y1: base, x2: 740, y2: base, stroke: COR.eixo, "stroke-width": "3" }, svg);
    var e = { barras: [], rot: [], setas: [], v: v, base: base, alt: alt };
    for (var i = 0; i < 5; i++) {
      var x = x0 + i * (w + gap);
      e.barras.push(el("rect", { x: x, y: base, width: w, height: 0, rx: 8, fill: i === 4 ? COR.amarelo : COR.d, stroke: COR.forte, "stroke-width": "3" }, svg));
      e.rot.push(txt(svg, x + w / 2, base - 10, String(v[i]), { "text-anchor": "middle", "font-size": "32", fill: COR.carvao, opacity: 0 }));
      txt(svg, x + w / 2, base + 40, (i + 1) + "ª", { "text-anchor": "middle", "font-size": "26", fill: COR.cinza });
      if (i > 0) e.setas.push(txt(svg, x - gap / 2, base - 18, "×3", { "text-anchor": "middle", "font-size": "26", fill: COR.vermelho, opacity: 0 }));
    }
    txt(svg, 390, base + 70, "rodada", { "text-anchor": "middle", "font-size": "24", fill: COR.cinza });
    return e;
  }, function (e, t) {
    t = t % 10;
    for (var i = 0; i < 5; i++) {
      var p = suave((t - 0.4 - i * 1.3) / 0.9), h = Math.max(4, e.alt * e.v[i] / 243) * p;
      e.barras[i].setAttribute("y", e.base - h);
      e.barras[i].setAttribute("height", h);
      e.rot[i].setAttribute("y", e.base - h - 12);
      e.rot[i].setAttribute("opacity", p);
      if (i > 0) e.setas[i - 1].setAttribute("opacity", p);
    }
  }, 9);

  /* 2. Termos equidistantes: produtos iguais a 256. */
  laco("pg-produto", function (box) {
    var svg = tela(box, 1100, 300), v = [2, 4, 8, 16, 32, 64, 128], x0 = 90, dx = 150, y = 220;
    var e = { arcos: [], rots: [], meio: null };
    var cores = [COR.vermelho, COR.verde, COR.roxo], picos = [50, 98, 146];
    for (var k = 0; k < 3; k++) {
      // arcos com o pico abaixo do próprio rótulo, para o traço não cortar o texto
      var xa = x0 + k * dx, xb = x0 + (6 - k) * dx, r = (xb - xa) / 2, ini = y - 38, ctrl = 2 * picos[k] - ini;
      var d = "M" + xa + " " + ini + " Q" + (xa + r) + " " + ctrl + " " + xb + " " + ini;
      e.arcos.push(el("path", { d: d, fill: "none", stroke: cores[k], "stroke-width": "5", "stroke-linecap": "round" }, svg));
      e.rots.push(txt(svg, xa + r, picos[k] - 12, v[k] + " · " + v[6 - k] + " = 256", { "text-anchor": "middle", "font-size": "26", fill: cores[k], opacity: 0 }));
    }
    for (var i = 0; i < 7; i++) {
      el("rect", { x: x0 + i * dx - 52, y: y - 36, width: 104, height: 64, rx: 18, fill: i === 3 ? COR.amarelo : COR.clara, stroke: COR.d, "stroke-width": "3" }, svg);
      txt(svg, x0 + i * dx, y + 8, String(v[i]), { "text-anchor": "middle", "font-size": "34", fill: COR.carvao });
    }
    e.meio = txt(svg, x0 + 3 * dx, y + 68, "16² = 256", { "text-anchor": "middle", "font-size": "30", fill: COR.forte, opacity: 0 });
    return e;
  }, function (e, t) {
    t = t % 11;
    for (var k = 0; k < 3; k++) {
      var p = suave((t - 0.5 - k * 1.8) / 1.0);
      var L = e.arcos[k].getTotalLength();
      e.arcos[k].setAttribute("stroke-dasharray", L);
      e.arcos[k].setAttribute("stroke-dashoffset", L * (1 - p));
      e.rots[k].setAttribute("opacity", p);
    }
    e.meio.setAttribute("opacity", suave((t - 6.2) / 0.8));
  }, 10);

  /* 3. Três meios entre 2 e 162: q = 3 e q = −3. */
  laco("pg-interpola", function (box) {
    var svg = tela(box, 1000, 330), x0 = 100, dx = 200;
    var e = { linhas: [] };
    var dados = [[2, 6, 18, 54, 162, "q = 3"], [2, -6, 18, -54, 162, "q = −3"]];
    for (var l = 0; l < 2; l++) {
      var y = 90 + l * 160, lin = { vals: [], setas: [], nome: null };
      for (var i = 0; i < 5; i++) {
        var meio = i > 0 && i < 4;
        el("rect", { x: x0 + i * dx - 62, y: y - 40, width: 124, height: 70, rx: 18, fill: meio ? "#fff" : COR.clara, stroke: meio ? COR.linha : COR.d, "stroke-width": "3", "stroke-dasharray": meio ? "8 6" : "none" }, svg);
        var tv = txt(svg, x0 + i * dx, y + 8, br(dados[l][i]), { "text-anchor": "middle", "font-size": "36", fill: meio ? (dados[l][i] < 0 ? COR.vermelho : COR.forte) : COR.carvao });
        if (meio) tv.setAttribute("opacity", 0);
        lin.vals.push(tv);
        if (i > 0) lin.setas.push(txt(svg, x0 + i * dx - dx / 2, y - 52, l === 0 ? "×3" : "×(−3)", { "text-anchor": "middle", "font-size": "24", fill: COR.vermelho, opacity: 0 }));
      }
      lin.nome = txt(svg, 30, y + 70, dados[l][5], { "font-size": "26", fill: COR.titulo, opacity: 0 });
      e.linhas.push(lin);
    }
    return e;
  }, function (e, t) {
    t = t % 12;
    for (var l = 0; l < 2; l++) {
      var t0 = 0.5 + l * 4.5, lin = e.linhas[l];
      lin.nome.setAttribute("opacity", suave((t - t0) / 0.6));
      for (var i = 1; i < 5; i++) {
        var p = suave((t - t0 - 0.4 - (i - 1) * 0.9) / 0.6);
        lin.setas[i - 1].setAttribute("opacity", p);
        if (i < 4) lin.vals[i].setAttribute("opacity", p);
      }
    }
  }, 11);

  /* 4. S e 3S: as parcelas repetidas se cancelam. */
  laco("pg-soma", function (box) {
    var svg = tela(box, 1100, 360), x0 = 190, dx = 150;
    var e = { cima: [], baixo: [], risco: [], fim: null };
    txt(svg, 20, 98, "S =", { "font-size": "36", fill: COR.titulo });
    txt(svg, 20, 208, "3S =", { "font-size": "36", fill: COR.titulo });
    var c = [3, 9, 27, 81, 243], b = [9, 27, 81, 243, 729];
    for (var i = 0; i < 5; i++) {
      e.cima.push(txt(svg, x0 + i * dx, 98, String(c[i]), { "font-size": "36", fill: COR.carvao }));
      e.baixo.push(txt(svg, x0 + (i + 1) * dx, 208, String(b[i]), { "font-size": "36", fill: COR.carvao }));
      if (i < 4) {
        txt(svg, x0 + i * dx + 106, 98, "+", { "font-size": "36", fill: COR.carvao });
        txt(svg, x0 + (i + 1) * dx + 106, 208, "+", { "font-size": "36", fill: COR.carvao });
      }
    }
    for (var k = 0; k < 4; k++) {
      var x = x0 + (k + 1) * dx - 6;
      e.risco.push(el("rect", { x: x - 6, y: 56, width: 90, height: 168, rx: 14, fill: COR.vermelho, "fill-opacity": "0.12", stroke: COR.vermelho, "stroke-width": "3", opacity: 0 }, svg));
    }
    e.fim = txt(svg, 20, 320, "3S − S = 729 − 3  →  2S = 726  →  S = 363", { "font-size": "34", fill: COR.forte, opacity: 0 });
    return e;
  }, function (e, t) {
    t = t % 12;
    for (var k = 0; k < 4; k++) {
      var p = suave((t - 1.2 - k * 0.9) / 0.6);
      e.risco[k].setAttribute("opacity", p);
      var f = 1 - 0.75 * suave((t - 5.2) / 0.8);
      e.cima[k + 1].setAttribute("opacity", f);
      e.baixo[k].setAttribute("opacity", f);
    }
    e.fim.setAttribute("opacity", suave((t - 6.4) / 0.8));
  }, 11);

  /* 5. Metades do quadrado: a soma se aproxima de 1. */
  laco("pg-metades", function (box) {
    var svg = tela(box, 520, 520), L = 400, x0 = 40, y0 = 30;
    var e = { pecas: [], cont: null };
    var cores = [COR.d, "#5A8BFF", "#86A8FF", "#A9C1FF", "#C7D7FF", "#DCE6FF", "#E8EFFF", "#F1F5FF"];
    var x = x0, y = y0, w = L, h = L;
    for (var i = 0; i < 8; i++) {
      var r;
      if (i % 2 === 0) { r = [x, y, w / 2, h]; x += w / 2; w /= 2; }
      else { r = [x, y, w, h / 2]; y += h / 2; h /= 2; }
      e.pecas.push(el("rect", { x: r[0], y: r[1], width: r[2], height: r[3], fill: cores[i], stroke: "#fff", "stroke-width": "2", opacity: 0 }, svg));
    }
    el("rect", { x: x0, y: y0, width: L, height: L, fill: "none", stroke: COR.carvao, "stroke-width": "5" }, svg);
    e.cont = txt(svg, x0 + L / 2, y0 + L + 56, "", { "text-anchor": "middle", "font-size": "32", fill: COR.forte });
    return e;
  }, function (e, t) {
    t = t % 12;
    var soma = 0, n = 0;
    for (var i = 0; i < 8; i++) {
      var p = suave((t - 0.4 - i * 1.0) / 0.6);
      e.pecas[i].setAttribute("opacity", p);
      if (p > 0.5) { soma += Math.pow(0.5, i + 1); n = i + 1; }
    }
    var fr = n ? (Math.pow(2, n) - 1) + "/" + Math.pow(2, n) : "0";
    e.cont.textContent = n ? "pintado: " + fr + " = " + br(soma, n < 4 ? n : 4).replace(/0+$/, "") + (n >= 8 ? "… → 1" : "") : "área total: 1";
  }, 9.5);

  /* 6. A bola que quica: descidas 8, 4, 2…, subidas 4, 2, 1…; total → 24 m. */
  laco("pg-bola", function (box) {
    var svg = tela(box, 760, 470), chao = 400, esc = 40, x0 = 70;
    el("line", { x1: 30, y1: chao, x2: 740, y2: chao, stroke: COR.carvao, "stroke-width": "5" }, svg);
    el("line", { x1: 40, y1: chao, x2: 40, y2: chao - 8 * esc, stroke: COR.eixo, "stroke-width": "3" }, svg);
    [8, 4, 2].forEach(function (hh) {
      el("line", { x1: 34, y1: chao - hh * esc, x2: 740, y2: chao - hh * esc, stroke: COR.grade, "stroke-width": "2", "stroke-dasharray": "6 6" }, svg);
      txt(svg, 30, chao - hh * esc + 8, hh + " m", { "text-anchor": "end", "font-size": "22", fill: COR.cinza });
    });
    var e = { chao: chao, esc: esc, x0: x0, rastro: el("path", { d: "", fill: "none", stroke: COR.linha, "stroke-width": "3" }, svg),
              bola: el("circle", { r: 16, fill: COR.amarelo, stroke: COR.carvao, "stroke-width": "3" }, svg),
              cont: txt(svg, 740, 40, "", { "text-anchor": "end", "font-size": "30", fill: COR.forte }) };
    // trechos: descida de 8, depois sobe/desce h = 4, 2, 1, 0,5, 0,25
    var tr = [], h = 8, x = x0, dur = 1.1;
    tr.push({ x1: x, x2: x + 60, h1: 8, h2: 0, d: 8, dur: dur }); x += 60;
    for (var k = 0; k < 6; k++) { h /= 2; var largura = 40 + 160 * h / 4; tr.push({ x1: x, x2: x + largura, pico: h, d: 2 * h, dur: Math.max(0.35, dur * Math.sqrt(h / 4) * 1.2) }); x += largura; }
    e.tr = tr;
    return e;
  }, function (e, t) {
    t = t % 11;
    var tt = t - 0.3, dist = 0, pts = [], X = e.x0, H = 8, i;
    pts.push([e.x0, 8]);
    for (i = 0; i < e.tr.length; i++) {
      var s = e.tr[i], p = Math.max(0, Math.min(1, tt / s.dur));
      if (tt <= 0) break;
      var passos = 12, j;
      for (j = 1; j <= passos; j++) {
        var q = j / passos * p;
        var xq = s.x1 + (s.x2 - s.x1) * q, hq;
        if (s.pico === undefined) hq = 8 * (1 - q * q);
        else hq = s.pico * 4 * q * (1 - q);
        pts.push([xq, hq]);
      }
      X = pts[pts.length - 1][0]; H = pts[pts.length - 1][1];
      dist += s.d * p;
      tt -= s.dur;
      if (p < 1) break;
    }
    if (t > 7.4) dist = 24; // limite mostrado ao fim
    var d = pts.map(function (pp, k) { return (k ? "L" : "M") + pp[0].toFixed(1) + " " + (e.chao - pp[1] * e.esc).toFixed(1); }).join(" ");
    e.rastro.setAttribute("d", d);
    e.bola.setAttribute("cx", X);
    e.bola.setAttribute("cy", e.chao - H * e.esc - 16);
    e.cont.textContent = "percorrido: " + (t > 7.4 ? "→ 24 m" : br(Math.round(dist * 100) / 100) + " m");
  }, 10);

  /* 7. PG e exponencial: valores do carro sobre y = 50 · 0,8ˣ (mil reais). */
  laco("pg-exp", function (box) {
    var svg = tela(box, 800, 520), ox = 90, oy = 450, sx = 100, sy = 7.6;
    for (var g = 10; g <= 50; g += 10) {
      el("line", { x1: ox, y1: oy - g * sy, x2: ox + 6.6 * sx, y2: oy - g * sy, stroke: COR.grade, "stroke-width": "2" }, svg);
      txt(svg, ox - 12, oy - g * sy + 8, String(g), { "text-anchor": "end", "font-size": "22", fill: COR.cinza, "font-weight": "700" });
    }
    el("line", { x1: ox, y1: oy, x2: ox + 6.8 * sx, y2: oy, stroke: COR.eixo, "stroke-width": "3" }, svg);
    el("line", { x1: ox, y1: oy, x2: ox, y2: oy - 56 * sy, stroke: COR.eixo, "stroke-width": "3" }, svg);
    for (var k = 0; k <= 6; k++) txt(svg, ox + k * sx, oy + 32, String(k), { "text-anchor": "middle", "font-size": "22", fill: COR.cinza, "font-weight": "700" });
    txt(svg, ox + 6.8 * sx, oy + 64, "t (anos)", { "text-anchor": "end", "font-size": "22", fill: COR.cinza });
    txt(svg, ox + 10, oy - 58 * sy, "mil reais", { "font-size": "22", fill: COR.cinza });
    var d = "", n = 60;
    for (var i = 0; i <= n; i++) { var x = 6.4 * i / n; d += (i ? "L" : "M") + (ox + x * sx).toFixed(1) + " " + (oy - 50 * Math.pow(0.8, x) * sy).toFixed(1) + " "; }
    var e = { curva: el("path", { d: d, fill: "none", stroke: COR.d, "stroke-width": "4", "stroke-dasharray": "10 8" }, svg), pts: [], rots: [] };
    var nomes = ["50", "40", "32", "25,6", "20,48", "16,38", "13,11"];
    for (var j = 0; j <= 6; j++) {
      var cx = ox + j * sx, cy = oy - 50 * Math.pow(0.8, j) * sy;
      e.pts.push(el("circle", { cx: cx, cy: cy, r: 11, fill: j === 3 ? COR.amarelo : COR.forte, stroke: COR.carvao, "stroke-width": "2", opacity: 0 }, svg));
      e.rots.push(txt(svg, cx + 14, cy - 16, nomes[j], { "font-size": "22", fill: COR.carvao, opacity: 0 }));
    }
    e.lei = txt(svg, ox + 3.4 * sx, oy - 44 * sy, "y = 50 · 0,8ˣ", { "font-size": "32", fill: COR.forte, opacity: 0 });
    return e;
  }, function (e, t) {
    t = t % 11;
    for (var j = 0; j <= 6; j++) {
      var p = suave((t - 0.4 - j * 0.7) / 0.5);
      e.pts[j].setAttribute("opacity", p);
      e.rots[j].setAttribute("opacity", j <= 3 ? p : p * 0.8);
    }
    var L = e.curva.getTotalLength(), q = suave((t - 5.6) / 1.6);
    e.curva.setAttribute("stroke-dasharray", q >= 1 ? "10 8" : L);
    e.curva.setAttribute("stroke-dashoffset", q >= 1 ? 0 : L * (1 - q));
    e.lei.setAttribute("opacity", suave((t - 6.8) / 0.6));
  }, 10);
})();
