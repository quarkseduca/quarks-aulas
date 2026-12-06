/* Animações de Progressão aritmética do PISM II (Matemática).
   Mesma fábrica "laco" de animacoes-medidas.js; nomes com o prefixo pa- para não colidir.
   Regra: só se movem na tela aberta; ao sair da tela, o motor chama zera.
   Com prefers-reduced-motion, cada figura fica parada no quadro que mostra o conteúdo.
   Parte 1 (Sequências e lei de formação; Progressão aritmética):
   - pa-flechas: a sequência aₙ = n² − 1 como função: cada posição 1, 2, 3, 4, 5 manda uma flecha para um único termo.
   - pa-escada: a bolinha sobe do patamar a₁ ao a₅, degrau por degrau; o contador mostra os 4 degraus de altura r.
   Parte 2 (Propriedades da PA; Interpolação aritmética):
   - pa-pares: na PA (3, 8, …, 33), os arcos ligam os pares equidistantes e cada soma dá 36; o termo médio 18 é a metade.
   - pa-rampa: entre as colunas de 4 dm e 22 dm, as 5 colunas do meio crescem até 7, 10, 13, 16 e 19 dm.
   Parte 3 (Soma dos termos da PA; PA e função afim):
   - pa-gauss: os pares de Gauss, 1 + 100, 2 + 99, 3 + 98, 4 + 97, todos dão 101; 50 pares dão 5050.
   - pa-retangulo: as colunas da PA (2, 3, 4, 5, 6) e a cópia invertida se encaixam num retângulo 5 × 8; a soma é 40 : 2 = 20.
   - pa-pontos: os termos da PA da Bia aparecem como pontos isolados sobre a reta tracejada; a cada semana o ponto sobe 0,5 km. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#2F6BFF", forte: "#1E4FD8", clara: "#E8F0FF", media: "#CFE0FF", roxo: "#6551D1", titulo: "#3F2FA0",
              lilas: "#F1EEFD", linha: "#BFB6E6", amarelo: "#FFD10C", creme: "#FFF4C2", carvao: "#292B2C", cinza: "#5E5A70",
              vermelho: "#C2384F", verde: "#1F9D62" };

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

  /* Pílula com fundo branco e texto no centro (rótulo dos arcos). */
  function pilula(pai, x, y, s, cor) {
    var g = el("g", {}, pai);
    var w = 22 + s.length * 17;
    el("rect", { x: x - w / 2, y: y - 19, width: w, height: 38, rx: 19, fill: "#fff", stroke: cor, "stroke-width": "3" }, g);
    txt(g, x, y + 10, s, { "text-anchor": "middle", "font-size": "28", fill: cor });
    return g;
  }

  /* 1. pa-flechas: posições → termos de aₙ = n² − 1. */
  laco("pa-flechas", function (box) {
    var svg = tela(box, 560, 440), fl = [], vs = [];
    txt(svg, 120, 36, "posição n", { "text-anchor": "middle", "font-size": "26", fill: COR.cinza });
    txt(svg, 430, 36, "termo aₙ", { "text-anchor": "middle", "font-size": "26", fill: COR.cinza });
    [0, 3, 8, 15, 24].forEach(function (v, i) {
      var y = 90 + i * 68;
      el("rect", { x: 80, y: y - 26, width: 80, height: 52, rx: 26, fill: COR.lilas, stroke: COR.roxo, "stroke-width": "3" }, svg);
      txt(svg, 120, y + 10, String(i + 1), { "text-anchor": "middle", fill: COR.roxo });
      var g = el("g", {}, svg);
      el("rect", { x: 390, y: y - 26, width: 80, height: 52, rx: 26, fill: COR.clara, stroke: COR.d, "stroke-width": "3" }, g);
      txt(g, 430, y + 10, String(v), { "text-anchor": "middle", fill: COR.forte });
      vs.push(g);
      var p = el("path", { d: "M170 " + y + " H370", stroke: COR.d, "stroke-width": "4", fill: "none", "stroke-dasharray": "200", "stroke-linecap": "round" }, svg);
      var ponta = el("path", { d: "M366 " + (y - 10) + " L382 " + y + " L366 " + (y + 10) + " Z", fill: COR.d }, svg);
      fl.push({ p: p, ponta: ponta });
    });
    txt(svg, 280, 432, "aₙ = n² − 1", { "text-anchor": "middle", "font-size": "32", fill: COR.titulo });
    return { fl: fl, vs: vs };
  }, function (e, t) {
    var u = t % 11;
    e.fl.forEach(function (f, i) {
      var k = suave((u - 0.5 - i * 1.2) / 0.8);
      f.p.setAttribute("stroke-dashoffset", String(200 * (1 - k)));
      f.ponta.setAttribute("opacity", k > 0.9 ? "1" : "0");
      e.vs[i].setAttribute("opacity", String(0.15 + 0.85 * k));
    });
  }, 8);

  /* 2. pa-escada: do patamar a₁ ao a₅ são 4 degraus de altura r. */
  laco("pa-escada", function (box) {
    var svg = tela(box, 680, 470), x0 = 50, W = 115, R = 60, base = 440, topo1 = 380;
    var d = "M" + x0 + " " + base;
    for (var i = 0; i < 5; i++) d += " V" + (topo1 - i * R) + " H" + (x0 + (i + 1) * W);
    d += " V" + base + " Z";
    el("path", { d: d, fill: COR.lilas, stroke: COR.roxo, "stroke-width": "3", "stroke-linejoin": "round" }, svg);
    var esp = [], rs = [];
    for (i = 0; i < 5; i++) {
      txt(svg, x0 + i * W + W / 2, topo1 - i * R + 40, "a" + "₁₂₃₄₅"[i], { "text-anchor": "middle", "font-size": "28", fill: COR.roxo });
      if (i > 0) {
        var xr = x0 + i * W;
        esp.push(el("line", { x1: xr, y1: topo1 - (i - 1) * R, x2: xr, y2: topo1 - i * R, stroke: COR.roxo, "stroke-width": "7", "stroke-linecap": "round" }, svg));
        rs.push(txt(svg, xr - 10, topo1 - (i - 0.5) * R + 10, "r", { "text-anchor": "end", "font-size": "26", fill: COR.vermelho, "font-style": "italic" }));
      }
    }
    var bola = el("circle", { r: 16, fill: COR.d, stroke: COR.forte, "stroke-width": "3" }, svg);
    var cont = txt(svg, x0, 50, "", { "font-size": "30", fill: COR.titulo });
    var form = txt(svg, x0, 96, "a₅ = a₁ + 4r", { "font-size": "34", fill: COR.forte });
    return { svg: svg, x0: x0, W: W, R: R, topo1: topo1, esp: esp, rs: rs, bola: bola, cont: cont, form: form };
  }, function (e, t) {
    var u = t % 10, pos = 0, sub = 0;
    for (var j = 1; j <= 4; j++) {
      var k = suave((u - 0.8 - (j - 1) * 1.5) / 0.9);
      pos += k;
      if (k >= 1) sub = j;
      e.esp[j - 1].setAttribute("stroke", k >= 1 ? COR.amarelo : COR.roxo);
      e.rs[j - 1].setAttribute("opacity", k > 0.5 ? "1" : "0.25");
    }
    var i0 = Math.min(3, Math.floor(pos)), fr = pos - i0;
    var cx = e.x0 + e.W / 2 + pos * e.W;
    var cy = e.topo1 - pos * e.R - 18 - Math.sin(Math.PI * fr) * 40;
    if (pos >= 4) cy = e.topo1 - 4 * e.R - 18;
    e.bola.setAttribute("cx", cx); e.bola.setAttribute("cy", cy);
    e.cont.textContent = "degraus subidos: " + sub;
    e.form.setAttribute("opacity", sub === 4 ? "1" : "0");
  }, 9);

  /* 3. pa-pares: pares equidistantes de (3, 8, …, 33) somam 36; o termo médio é 18. */
  laco("pa-pares", function (box) {
    var svg = tela(box, 1500, 320), xs = [], arcos = [], rot = [];
    for (var i = 0; i < 7; i++) {
      var x = 150 + i * 200; xs.push(x);
    }
    var picos = [52, 102, 152];
    for (var k = 0; k < 3; k++) {
      var x1 = xs[k], x2 = xs[6 - k], cy = 2 * picos[k] - 184;
      var cor = [COR.d, COR.roxo, COR.verde][k];
      arcos.push(el("path", { d: "M" + x1 + " 184 Q" + (x1 + x2) / 2 + " " + cy + " " + x2 + " 184", fill: "none", stroke: cor, "stroke-width": "5", "stroke-dasharray": "1400", "stroke-linecap": "round" }, svg));
      rot.push(pilula(svg, 750, picos[k], "36", cor));
    }
    var circ = [];
    [3, 8, 13, 18, 23, 28, 33].forEach(function (v, i) {
      circ.push(el("circle", { cx: xs[i], cy: 230, r: 46, fill: i === 3 ? COR.creme : COR.clara, stroke: i === 3 ? "#B8860B" : COR.d, "stroke-width": "4" }, svg));
      txt(svg, xs[i], 241, String(v), { "text-anchor": "middle", "font-size": "34", fill: COR.forte });
    });
    var meio = txt(svg, 750, 312, "termo médio: 18 = 36 : 2", { "text-anchor": "middle", "font-size": "28", fill: "#8A6500" });
    return { arcos: arcos, rot: rot, circ: circ, meio: meio };
  }, function (e, t) {
    var u = t % 10;
    for (var k = 0; k < 3; k++) {
      var f = suave((u - 0.8 - k * 2) / 1.1);
      e.arcos[k].setAttribute("stroke-dashoffset", String(1400 * (1 - f)));
      e.rot[k].setAttribute("opacity", f > 0.95 ? "1" : "0");
    }
    var m = suave((u - 7.2) / 0.8);
    e.meio.setAttribute("opacity", String(m));
    e.circ[3].setAttribute("r", String(46 + (m > 0 ? 3 * Math.sin(u * 3) * m : 0)));
  }, 9);

  /* 4. pa-rampa: 5 meios aritméticos entre 4 dm e 22 dm. */
  laco("pa-rampa", function (box) {
    var svg = tela(box, 700, 470), base = 430, esc = 16, cols = [], rots = [];
    el("line", { x1: 20, y1: base, x2: 690, y2: base, stroke: COR.carvao, "stroke-width": "4" }, svg);
    var rampa = el("line", { x1: 80, y1: base - 4 * esc, x2: 650, y2: base - 22 * esc, stroke: COR.amarelo, "stroke-width": "6", "stroke-dasharray": "14 10", "stroke-linecap": "round" }, svg);
    for (var i = 0; i < 7; i++) {
      var x = 80 + i * 95, ext = (i === 0 || i === 6);
      cols.push(el("rect", { x: x - 22, width: 44, rx: 6, fill: ext ? COR.roxo : COR.d, opacity: ext ? "1" : ".85" }, svg));
      rots.push(txt(svg, x, 0, String(4 + 3 * i), { "text-anchor": "middle", "font-size": "28", fill: ext ? COR.roxo : COR.forte }));
    }
    txt(svg, 20, 40, "de 4 dm a 22 dm", { "font-size": "28", fill: COR.titulo });
    var r = txt(svg, 20, 82, "r = 3 dm", { "font-size": "30", fill: COR.vermelho });
    return { cols: cols, rots: rots, rampa: rampa, r: r, base: base, esc: esc };
  }, function (e, t) {
    var u = t % 10;
    for (var i = 0; i < 7; i++) {
      var alvo = (4 + 3 * i) * e.esc, f = (i === 0 || i === 6) ? 1 : suave((u - 0.6 - (i - 1) * 1.2) / 0.9);
      var h = alvo * f;
      e.cols[i].setAttribute("y", e.base - h); e.cols[i].setAttribute("height", Math.max(0, h));
      e.rots[i].setAttribute("y", e.base - h - 12);
      e.rots[i].setAttribute("opacity", f > 0.95 ? "1" : "0");
    }
    var g = suave((u - 6.8) / 0.8);
    e.rampa.setAttribute("opacity", String(g)); e.r.setAttribute("opacity", String(g));
  }, 9);

  /* 5. pa-gauss: 1 + 100 = 2 + 99 = … = 101; 50 pares. */
  laco("pa-gauss", function (box) {
    var svg = tela(box, 1500, 300), nums = ["1", "2", "3", "4", "…", "97", "98", "99", "100"], xs = [], arcos = [], rot = [];
    for (var i = 0; i < 9; i++) xs.push(110 + i * 160);
    var picos = [40, 82, 124, 166];
    for (var k = 0; k < 4; k++) {
      var x1 = xs[k], x2 = xs[8 - k], cy = 2 * picos[k] - 190;
      var cor = [COR.d, COR.roxo, COR.verde, COR.vermelho][k];
      arcos.push(el("path", { d: "M" + x1 + " 190 Q" + (x1 + x2) / 2 + " " + cy + " " + x2 + " 190", fill: "none", stroke: cor, "stroke-width": "5", "stroke-dasharray": "1400", "stroke-linecap": "round" }, svg));
      rot.push(pilula(svg, 750, picos[k], "101", cor));
    }
    nums.forEach(function (s, i) { txt(svg, xs[i], 234, s, { "text-anchor": "middle", "font-size": "44", fill: COR.forte }); });
    var fim = txt(svg, 750, 292, "50 pares de 101:  50 · 101 = 5050", { "text-anchor": "middle", "font-size": "34", fill: COR.titulo });
    return { arcos: arcos, rot: rot, fim: fim };
  }, function (e, t) {
    var u = t % 11;
    for (var k = 0; k < 4; k++) {
      var f = suave((u - 0.8 - k * 1.6) / 1.0);
      e.arcos[k].setAttribute("stroke-dashoffset", String(1400 * (1 - f)));
      e.rot[k].setAttribute("opacity", f > 0.95 ? "1" : "0");
    }
    e.fim.setAttribute("opacity", String(suave((u - 7.8) / 0.8)));
  }, 10);

  /* 6. pa-retangulo: a PA (2, 3, 4, 5, 6) e a cópia invertida formam um retângulo 5 × 8. */
  laco("pa-retangulo", function (box) {
    var svg = tela(box, 600, 470), x0 = 40, W = 58, U = 40, base = 430, copias = [];
    var pa = [2, 3, 4, 5, 6];
    pa.forEach(function (v, i) {
      var x = x0 + i * W;
      for (var j = 0; j < v; j++) el("rect", { x: x + 2, y: base - (j + 1) * U + 2, width: W - 4, height: U - 4, rx: 5, fill: COR.d, opacity: ".85" }, svg);
      txt(svg, x + W / 2, base - v * U / 2 + 10, String(v), { "text-anchor": "middle", fill: "#fff" });
      var g = el("g", {}, svg), w = pa[4 - i];
      for (j = 0; j < w; j++) el("rect", { x: x + 2, y: base - (v + j + 1) * U + 2, width: W - 4, height: U - 4, rx: 5, fill: COR.creme, stroke: "#B8860B", "stroke-width": "2" }, g);
      txt(g, x + W / 2, base - (v + w / 2) * U + 10, String(w), { "text-anchor": "middle", fill: "#8A6500" });
      copias.push(g);
    });
    var linhas = [
      txt(svg, 350, 170, "base: n = 5", { "font-size": "28" }),
      txt(svg, 350, 215, "altura: 2 + 6 = 8", { "font-size": "28" }),
      txt(svg, 350, 280, "5 · 8 = 40", { "font-size": "30", fill: COR.forte }),
      txt(svg, 350, 330, "S = 40 : 2 = 20", { "font-size": "32", fill: COR.vermelho })
    ];
    return { copias: copias, linhas: linhas };
  }, function (e, t) {
    var u = t % 10;
    e.copias.forEach(function (g, i) {
      var f = suave((u - 0.8 - i * 0.5) / 1.4);
      g.setAttribute("transform", "translate(0," + (-180 * (1 - f)) + ")");
      g.setAttribute("opacity", String(f));
    });
    e.linhas.forEach(function (l, i) { l.setAttribute("opacity", String(suave((u - 4.6 - i * 0.9) / 0.6))); });
  }, 9);

  /* 7. pa-pontos: aₙ = 0,5n + 1,5 como pontos isolados sobre a reta. */
  laco("pa-pontos", function (box) {
    var svg = tela(box, 720, 470), ox = 70, oy = 420, sx = 48, sy = 45, pts = [];
    function X(n) { return ox + n * sx; }
    function Y(v) { return oy - v * sy; }
    el("line", { x1: ox, y1: oy, x2: X(13), y2: oy, stroke: COR.carvao, "stroke-width": "3" }, svg);
    el("line", { x1: ox, y1: oy, x2: ox, y2: Y(8.6), stroke: COR.carvao, "stroke-width": "3" }, svg);
    for (var n = 1; n <= 12; n++) {
      el("line", { x1: X(n), y1: oy, x2: X(n), y2: oy + 8, stroke: COR.carvao, "stroke-width": "2" }, svg);
      txt(svg, X(n), oy + 32, String(n), { "text-anchor": "middle", "font-size": "20", fill: COR.cinza });
    }
    for (var v = 2; v <= 8; v += 2) {
      el("line", { x1: ox - 8, y1: Y(v), x2: ox, y2: Y(v), stroke: COR.carvao, "stroke-width": "2" }, svg);
      txt(svg, ox - 14, Y(v) + 7, String(v), { "text-anchor": "end", "font-size": "20", fill: COR.cinza });
    }
    txt(svg, X(13), oy - 12, "n", { "text-anchor": "middle", "font-size": "24", fill: COR.cinza, "font-style": "italic" });
    txt(svg, ox + 12, Y(8.6) + 6, "km", { "font-size": "22", fill: COR.cinza });
    el("line", { x1: X(0), y1: Y(1.5), x2: X(12.6), y2: Y(7.8), stroke: COR.linha, "stroke-width": "3", "stroke-dasharray": "10 8" }, svg);
    var degrau = el("path", { fill: "none", stroke: COR.vermelho, "stroke-width": "3" }, svg);
    var dr = txt(svg, 0, 0, "+0,5", { "font-size": "20", fill: COR.vermelho });
    for (n = 1; n <= 12; n++) pts.push(el("circle", { cx: X(n), cy: Y(0.5 * n + 1.5), r: 9, fill: COR.d, stroke: "#fff", "stroke-width": "2" }, svg));
    var guia = el("path", { d: "M" + X(11) + " " + oy + " V" + Y(7) + " H" + ox, fill: "none", stroke: COR.verde, "stroke-width": "3", "stroke-dasharray": "6 6" }, svg);
    var gt = txt(svg, X(11) - 10, Y(7) - 22, "n = 11: 7 km", { "text-anchor": "end", "font-size": "26", fill: COR.verde });
    var lei = txt(svg, ox + 80, 40, "aₙ = 0,5n + 1,5", { "font-size": "30", fill: COR.titulo });
    return { pts: pts, degrau: degrau, dr: dr, guia: guia, gt: gt, X: X, Y: Y };
  }, function (e, t) {
    var u = t % 12, vis = 0;
    e.pts.forEach(function (p, i) {
      var f = suave((u - 0.6 - i * 0.55) / 0.3);
      p.setAttribute("opacity", String(f));
      if (f > 0.5) vis = i + 1;
    });
    if (vis >= 2) {
      var a = vis - 1, b = vis;
      e.degrau.setAttribute("d", "M" + e.X(a) + " " + e.Y(0.5 * a + 1.5) + " H" + e.X(b) + " V" + e.Y(0.5 * b + 1.5));
      e.dr.setAttribute("x", e.X(b) + 8); e.dr.setAttribute("y", e.Y(0.5 * b + 1.75) + 26);
      e.degrau.setAttribute("opacity", "1"); e.dr.setAttribute("opacity", "1");
    } else { e.degrau.setAttribute("opacity", "0"); e.dr.setAttribute("opacity", "0"); }
    var g = suave((u - 7.8) / 0.8);
    e.guia.setAttribute("opacity", String(g)); e.gt.setAttribute("opacity", String(g));
  }, 11);
})();
