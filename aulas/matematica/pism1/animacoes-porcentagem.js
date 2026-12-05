/* Animações de Porcentagem (Matemática, PISM I).
   Cada uma mostra o conteúdo: a vírgula que anda duas casas, a porcentagem de uma porcentagem (a fatia da fatia),
   a barra que cresce ou encolhe pelo fator, as variações sucessivas (cada fator sobre o valor novo) e o câmbio em duas etapas.
   Só rodam na tela aberta (o motor chama roda quando a figura aparece e zera quando sai) e respeitam prefers-reduced-motion.
   Ao voltar um clique (roda com "direto"), a figura aparece pronta. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var ROXO = "#3F2FA0", AZUL = "#2F6BFF", AZUL_F = "#1E4FD8", AMARELO = "#FFD10C", OURO = "#8A6A00", CINZA = "#5E5A70", LILAS = "#E4DEFB";
  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function reduz() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; }
  function br(n, casas) { // número no jeito brasileiro: vírgula decimal e espaço nos milhares
    var s = (casas === undefined ? String(Math.round(n * 1000) / 1000) : n.toFixed(casas)).split(".");
    s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    return s.join(",");
  }
  function fmtv(x, casas) { return Math.abs(x - Math.round(x)) < 1e-9 ? br(Math.round(x), 0) : br(x, casas); }
  function laco(box, f) { // laço de quadros que para sozinho quando a figura é zerada (box._id muda)
    var id = box._id = (box._id || 0) + 1, t0 = null;
    function q(agora) {
      if (box._id !== id) return;
      if (t0 === null) t0 = agora;
      if (f((agora - t0) / 1000) !== false) requestAnimationFrame(q);
    }
    requestAnimationFrame(q);
  }
  function svgNovo(box, W, H) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + W + " " + H, width: "100%", height: "100%", style: "overflow:visible;" + FONTE }, box);
  }
  /* registra uma animação com monta(box) e desenha(e, s), s de 0 a FIM (em segundos de animação) */
  function registra(nome, monta, desenha, FIM) {
    window.QuarksAnimacoes[nome] = {
      inicia: function (box) { box._e = monta(box); desenha(box._e, 0); },
      roda: function (box, direto) {
        var e = box._e = monta(box);
        if (direto || reduz()) { desenha(e, FIM); return; }
        desenha(e, 0);
        laco(box, function (t) { desenha(e, Math.min(FIM, t)); return t < FIM; });
      },
      zera: function (box) { box._id = (box._id || 0) + 1; box._e = monta(box); desenha(box._e, 0); }
    };
  }

  /* ---------- 1. A vírgula anda duas casas ----------
     42% ÷ 100: a vírgula pula duas casas para a esquerda (0,42). 0,058 × 100: pula duas para a direita (5,8%). */
  (function () {
    var W = 900, H = 400, CEL = 78;
    var linhas = [
      { y: 110, cel: ["0", "4", "2"], de: 3, ate: 1, rot: "42%  ÷ 100", fim: "= 0,42", some: [], aparece: [0], t0: .6 },
      { y: 300, cel: ["0", "0", "5", "8"], de: 1, ate: 3, rot: "0,058  × 100", fim: "= 5,8%", some: [0, 1], aparece: [], t0: 4.4 }
    ];
    function monta(box) {
      var svg = svgNovo(box, W, H), e = [];
      linhas.forEach(function (L) {
        var x0 = 300, g = el("g", {}, svg), cel = [];
        txt(g, 0, L.y - 46, L.rot, { "font-size": 30, "font-weight": 800, fill: CINZA });
        L.cel.forEach(function (c, k) {
          el("rect", { x: x0 + k * CEL + 6, y: L.y - 40, width: CEL - 12, height: 92, rx: 16, fill: "#fff", stroke: "#C9C0F0", "stroke-width": 3 }, g);
          cel.push(txt(g, x0 + k * CEL + CEL / 2, L.y + 26, c, { "text-anchor": "middle", "font-size": 62, "font-weight": 800, fill: "#292B2C" }));
        });
        var arco = el("path", { d: "", fill: "none", stroke: AMARELO, "stroke-width": 5, "stroke-dasharray": "8 8", "stroke-linecap": "round" }, g);
        var virg = el("circle", { cx: 0, cy: L.y + 40, r: 11, fill: AZUL }, g);
        var fim = txt(g, x0 + L.cel.length * CEL + 30, L.y + 24, L.fim, { "font-size": 54, "font-weight": 800, fill: AZUL_F, opacity: 0 });
        e.push({ L: L, x0: x0, cel: cel, virg: virg, arco: arco, fim: fim });
      });
      return e;
    }
    function desenha(e, s) {
      e.forEach(function (o) {
        var L = o.L, u = (s - L.t0) / 2.4, passos = Math.abs(L.ate - L.de), dir = L.ate > L.de ? 1 : -1;
        var p = L.de + dir * passos * suave(u); // posição da vírgula (entre células), contínua
        var k = Math.floor(Math.min(passos - 1e-6, Math.max(0, (p - L.de) * dir))), f = (p - L.de) * dir - k;
        var x = o.x0 + p * CEL, y = L.y + 40 - (u > 0 && u < 1 ? Math.sin(Math.PI * f) * 46 : 0);
        o.virg.setAttribute("cx", x.toFixed(1)); o.virg.setAttribute("cy", y.toFixed(1));
        var xa = o.x0 + L.de * CEL, xb = o.x0 + L.ate * CEL;
        o.arco.setAttribute("d", u > 0 ? "M" + xa + " " + (L.y + 58) + " Q" + ((xa + xb) / 2) + " " + (L.y + 120) + " " + xb + " " + (L.y + 58) : "");
        var pronto = u >= 1;
        L.aparece.forEach(function (i) { o.cel[i].setAttribute("opacity", pronto ? 1 : .2); });
        L.some.forEach(function (i) { o.cel[i].setAttribute("opacity", pronto ? .2 : 1); });
        o.fim.setAttribute("opacity", Math.max(0, Math.min(1, (u - 1) * 3)).toFixed(2));
        o.arco.setAttribute("opacity", u > 0 && !pronto ? 1 : (pronto ? .45 : 0));
      });
    }
    registra("pc-virgula", monta, desenha, 7.6);
  })();

  /* ---------- 2. Porcentagem de porcentagem: 40% de 30% de 2 000 ----------
     O retângulo é o total. A faixa azul é 30% (600); dentro dela, 40% da altura fica amarela: 240, que é 12% do total. */
  (function () {
    var W = 900, H = 520, X = 40, Y = 60, LW = 600, LH = 400;
    function monta(box) {
      var svg = svgNovo(box, W, H), e = {};
      el("rect", { x: X, y: Y, width: LW, height: LH, rx: 18, fill: LILAS, stroke: "#C9C0F0", "stroke-width": 3 }, svg);
      txt(svg, X, Y - 18, "2 000 inscritos", { "font-size": 30, "font-weight": 800, fill: CINZA });
      e.faixa = el("rect", { x: X, y: Y, width: 0, height: LH, rx: 18, fill: AZUL }, svg);
      e.fatia = el("rect", { x: X, y: Y + LH, width: LW * .3, height: 0, fill: AMARELO }, svg);
      e.r1 = txt(svg, X + LW + 30, Y + 70, "30% → 600 de JF", { "font-size": 32, "font-weight": 800, fill: AZUL_F, opacity: 0 });
      e.r2 = txt(svg, X + LW + 30, Y + LH - 90, "40% de 600 → 240", { "font-size": 32, "font-weight": 800, fill: OURO, opacity: 0 });
      e.r3 = txt(svg, X + LW + 30, Y + LH - 40, "= 12% do total", { "font-size": 32, "font-weight": 800, fill: ROXO, opacity: 0 });
      e.grade = el("g", { opacity: 0 }, svg);
      for (var i = 1; i < 10; i++) el("line", { x1: X + i * LW / 10, y1: Y, x2: X + i * LW / 10, y2: Y + LH, stroke: "#fff", "stroke-width": 2, "stroke-dasharray": "6 8" }, e.grade);
      for (var j = 1; j < 10; j++) el("line", { x1: X, y1: Y + j * LH / 10, x2: X + LW, y2: Y + j * LH / 10, stroke: "#fff", "stroke-width": 2, "stroke-dasharray": "6 8" }, e.grade);
      return e;
    }
    function desenha(e, s) {
      var a = suave((s - .5) / 1.8), b = suave((s - 3) / 1.8), c = Math.max(0, Math.min(1, (s - 5.4) / .8));
      e.faixa.setAttribute("width", (LW * .3 * a).toFixed(1));
      e.r1.setAttribute("opacity", a.toFixed(2));
      var h = LH * .4 * b;
      e.fatia.setAttribute("y", (Y + LH - h).toFixed(1)); e.fatia.setAttribute("height", h.toFixed(1));
      e.r2.setAttribute("opacity", b.toFixed(2));
      e.r3.setAttribute("opacity", c.toFixed(2)); e.grade.setAttribute("opacity", (c * .9).toFixed(2));
    }
    registra("pc-aninhado", monta, desenha, 6.4);
  })();

  /* ---------- 3. O fator: a barra cresce para 120% ou encolhe para 80% ----------
     A barra do meio é o valor V (100%). A da esquerda perde 20% (× 0,8); a da direita ganha 20% (× 1,2). */
  (function () {
    var W = 900, H = 520, Y0 = 450, K = 3; // 1% = 3 px
    var barras = [{ x: 60, alvo: 80, cor: AMARELO, rot: "desconto de 20%", f: "× 0,8", fc: OURO }, { x: 350, alvo: 100, cor: "#8C7BEA", rot: "valor V", f: "100%", fc: ROXO }, { x: 640, alvo: 120, cor: AZUL, rot: "aumento de 20%", f: "× 1,2", fc: AZUL_F }];
    function monta(box) {
      var svg = svgNovo(box, W, H), e = [];
      el("line", { x1: 20, y1: Y0, x2: W - 20, y2: Y0, stroke: "#9C93C4", "stroke-width": 4, "stroke-linecap": "round" }, svg);
      el("line", { x1: 20, y1: Y0 - 100 * K, x2: W - 20, y2: Y0 - 100 * K, stroke: "#C9C0F0", "stroke-width": 3, "stroke-dasharray": "10 8" }, svg);
      barras.forEach(function (B) {
        var r = el("rect", { x: B.x, y: Y0 - 100 * K, width: 200, height: 100 * K, rx: 14, fill: B.cor }, svg);
        var v = txt(svg, B.x + 100, Y0 - 100 * K - 16, "100%", { "text-anchor": "middle", "font-size": 34, "font-weight": 800, fill: B.fc, style: "font-variant-numeric:tabular-nums" });
        txt(svg, B.x + 100, Y0 + 40, B.rot, { "text-anchor": "middle", "font-size": 26, "font-weight": 700, fill: CINZA });
        var f = txt(svg, B.x + 100, Y0 - 40, B.f, { "text-anchor": "middle", "font-size": 40, "font-weight": 800, fill: B.alvo === 80 ? "#4B258D" : "#fff", opacity: B.alvo === 100 ? 1 : 0 });
        e.push({ B: B, r: r, v: v, f: f });
      });
      return e;
    }
    function desenha(e, s) {
      e.forEach(function (o, i) {
        var u = o.B.alvo === 100 ? 1 : suave((s - (i === 0 ? 3.2 : .6)) / 1.8);
        var p = 100 + (o.B.alvo - 100) * u, h = p * K;
        o.r.setAttribute("y", (Y0 - h).toFixed(1)); o.r.setAttribute("height", h.toFixed(1));
        o.v.setAttribute("y", (Y0 - h - 16).toFixed(1)); o.v.textContent = Math.round(p) + "%";
        if (o.B.alvo !== 100) o.f.setAttribute("opacity", u.toFixed(2));
      });
    }
    registra("pc-fator", monta, desenha, 5.2);
  })();

  /* ---------- 4. Variações sucessivas: cada fator age sobre o valor novo ----------
     data-v: valor inicial; data-fatores: "1.2,0.8"; data-k: px por unidade; data-total: rótulo do fator total.
     Cada barra nasce da altura da anterior e cresce ou encolhe pelo seu fator; a linha tracejada é o valor inicial. */
  (function () {
    var W = 900, H = 520, Y0 = 450;
    function cfg(box) {
      return { v: +(box.dataset.v || 200), fat: (box.dataset.fatores || "1.2,0.8").split(",").map(Number), k: +(box.dataset.k || 1.2), total: box.dataset.total || "", casas: +(box.dataset.casas || 0) };
    }
    function monta(box) {
      var c = cfg(box), svg = svgNovo(box, W, H), e = { c: c, b: [] }, n = c.fat.length + 1, larg = Math.min(170, (W - 60) / n - 60), passo = (W - 60) / n;
      el("line", { x1: 10, y1: Y0, x2: W - 10, y2: Y0, stroke: "#9C93C4", "stroke-width": 4, "stroke-linecap": "round" }, svg);
      el("line", { x1: 10, y1: Y0 - c.v * c.k, x2: W - 10, y2: Y0 - c.v * c.k, stroke: "#C9C0F0", "stroke-width": 3, "stroke-dasharray": "10 8" }, svg);
      var val = c.v;
      for (var i = 0; i < n; i++) {
        var x = 30 + i * passo + (passo - larg) / 2, ant = val;
        if (i > 0) val = val * c.fat[i - 1];
        var g = el("g", { opacity: i === 0 ? 1 : 0 }, svg);
        var r = el("rect", { x: x, y: Y0 - ant * c.k, width: larg, height: ant * c.k, rx: 12, fill: i === 0 ? "#8C7BEA" : (c.fat[i - 1] >= 1 ? AZUL : AMARELO) }, g);
        var t = txt(g, x + larg / 2, Y0 - ant * c.k - 14, fmtv(ant, c.casas), { "text-anchor": "middle", "font-size": 32, "font-weight": 800, fill: ROXO, style: "font-variant-numeric:tabular-nums" });
        var f = i > 0 ? txt(svg, x - (passo - larg) / 2, Y0 + 44, "× " + br(c.fat[i - 1]), { "text-anchor": "middle", "font-size": 30, "font-weight": 800, fill: c.fat[i - 1] >= 1 ? AZUL_F : OURO, opacity: 0 }) : null;
        e.b.push({ g: g, r: r, t: t, f: f, de: ant, ate: val });
      }
      e.tot = txt(svg, W - 10, 40, c.total, { "text-anchor": "end", "font-size": 34, "font-weight": 800, fill: ROXO, opacity: 0 });
      e.fim = 1 + 2.2 * c.fat.length;
      return e;
    }
    function desenha(e, s) {
      var c = e.c;
      e.b.forEach(function (o, i) {
        if (i === 0) return;
        var t0 = .6 + 2.2 * (i - 1), u = suave((s - t0 - .5) / 1.4), vis = s >= t0;
        o.g.setAttribute("opacity", vis ? 1 : 0);
        if (o.f) o.f.setAttribute("opacity", vis ? 1 : 0);
        var v = o.de + (o.ate - o.de) * u;
        o.r.setAttribute("y", (Y0 - v * c.k).toFixed(1)); o.r.setAttribute("height", (v * c.k).toFixed(1));
        o.t.setAttribute("y", (Y0 - v * c.k - 14).toFixed(1)); o.t.textContent = u >= 1 ? fmtv(o.ate, c.casas) : br(v, 0);
      });
      e.tot.setAttribute("opacity", Math.max(0, Math.min(1, (s - e.fim + .4) * 2)).toFixed(2));
    }
    window.QuarksAnimacoes["pc-sucessivos"] = {
      inicia: function (box) { box._e = monta(box); desenha(box._e, 0); },
      roda: function (box, direto) {
        var e = box._e = monta(box);
        if (direto || reduz()) { desenha(e, e.fim + 1); return; }
        desenha(e, 0);
        laco(box, function (t) { desenha(e, t); return t < e.fim + 1; });
      },
      zera: function (box) { box._id = (box._id || 0) + 1; box._e = monta(box); desenha(box._e, 0); }
    };
  })();

  /* ---------- 5. Câmbio em duas etapas: euros → reais → dólares ----------
     Os 300 euros viram 1 800 reais (× 6) e os reais viram 360 dólares (÷ 5); os números contam enquanto a troca acontece. */
  (function () {
    var W = 1000, H = 300;
    var caixas = [{ x: 0, moeda: "euros", s: "€", fim: 300, cor: "#8C7BEA" }, { x: 370, moeda: "reais", s: "R$", fim: 1800, cor: AZUL }, { x: 740, moeda: "dólares", s: "US$", fim: 360, cor: "#0F8B5F" }];
    function monta(box) {
      var svg = svgNovo(box, W, H), e = { c: [], seta: [] };
      caixas.forEach(function (C, i) {
        var g = el("g", { opacity: i === 0 ? 1 : .25 }, svg);
        el("rect", { x: C.x, y: 40, width: 260, height: 180, rx: 28, fill: "#fff", stroke: C.cor, "stroke-width": 5 }, g);
        txt(g, C.x + 130, 100, C.s, { "text-anchor": "middle", "font-size": 40, "font-weight": 800, fill: C.cor });
        var n = txt(g, C.x + 130, 170, i === 0 ? "300" : "0", { "text-anchor": "middle", "font-size": 58, "font-weight": 800, fill: "#292B2C", style: "font-variant-numeric:tabular-nums" });
        txt(g, C.x + 130, 262, C.moeda, { "text-anchor": "middle", "font-size": 28, "font-weight": 700, fill: CINZA });
        e.c.push({ g: g, n: n, C: C });
      });
      [["× 6", 265], ["÷ 5", 635]].forEach(function (a) {
        var g = el("g", { opacity: 0 }, svg);
        el("path", { d: "M" + (a[1] + 8) + " 130 h86 m-16 -14 l16 14 l-16 14", fill: "none", stroke: ROXO, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
        txt(g, a[1] + 52, 108, a[0], { "text-anchor": "middle", "font-size": 30, "font-weight": 800, fill: ROXO });
        var bola = el("circle", { cx: a[1] + 8, cy: 130, r: 10, fill: AMARELO }, g);
        e.seta.push({ g: g, bola: bola, x: a[1] + 8 });
      });
      return e;
    }
    function desenha(e, s) {
      [[.6, 1], [3.4, 2]].forEach(function (p, j) {
        var t0 = p[0], u = suave((s - t0) / 1.6), dest = e.c[p[1]];
        e.seta[j].g.setAttribute("opacity", s >= t0 ? 1 : 0);
        e.seta[j].bola.setAttribute("cx", (e.seta[j].x + 86 * Math.min(1, Math.max(0, (s - t0) / 1)) ).toFixed(1));
        dest.g.setAttribute("opacity", s >= t0 ? (.4 + .6 * Math.min(1, (s - t0) / .6)).toFixed(2) : .25);
        dest.n.textContent = br(Math.round(dest.C.fim * u));
      });
    }
    registra("pc-cambio", monta, desenha, 5.4);
  })();

  document.addEventListener("DOMContentLoaded", function () {
    ["pc-virgula", "pc-aninhado", "pc-fator", "pc-sucessivos", "pc-cambio"].forEach(function (n) {
      document.querySelectorAll('[data-anima="' + n + '"]').forEach(function (b) { window.QuarksAnimacoes[n].inicia(b); });
    });
  });
})();
