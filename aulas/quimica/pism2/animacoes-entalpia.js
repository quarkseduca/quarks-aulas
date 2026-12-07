/* Animações de Entalpia e Lei de Hess (Química, PISM II). Prefixo en-.
   Regra: só se movem na tela aberta (.slide.ativo) e depois que a figura aparece (data-anima-passo);
   com prefers-reduced-motion, cada uma mostra o quadro final, parado.
   - en-trocas     exotérmico x endotérmico: o calor sai do frasco (o termômetro da vizinhança sobe) ou entra (ele desce).
   - en-estados    sólido, líquido e gás com as partículas cada vez mais agitadas; setas de ida (absorve) e de volta (libera).
   - en-calorimetro bomba calorimétrica: a faísca acende a amostra, o calor passa para a água e o termômetro sobe 11 °C.
   - en-grafico    gráfico de entalpia que se desenha uma vez e fica: data-r, data-p, data-pico (kJ), data-max,
                   data-lr / data-lp (nomes), data-num="0" para o gráfico sem números, data-dh="0" para não mostrar a seta do ΔH.
   - en-agua       níveis de entalpia da formação da água nos três estados (−242, −286, −292 kJ), fora de escala.
   - en-zero       o nível zero: as substâncias simples ficam no zero; os compostos descem (ou sobem) até a sua entalpia de formação.
   - en-morro      dois caminhos até o alto do morro (estrada e trilha): a diferença de altitude é a mesma.
   - en-hess       ciclo de Hess: data-caso="carbono" (C → CO → CO2) ou "metano" (formação do CH4 pelas combustões).
   - en-cancela    soma de equações: os termos com .en-c são riscados um a um e a linha .en-res aparece no fim. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "Figtree,'Segoe UI',sans-serif";
  var ROXO = "#6551D1", ROXO_T = "#3F2FA0", CARVAO = "#292B2C", CINZA = "#8C84B8", QUENTE = "#E2553D", FRIO = "#2F8FD8", AMARELO = "#FFD10C";

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-family": FONTE }, at || {}), pai);
    t.innerHTML = s;
    return t;
  }
  function parado() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; }
  function lim(u) { return Math.max(0, Math.min(1, u)); }
  function sorteio(i) { var x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 " + w + " " + h, "aria-hidden": "true" }, box);
    svg.style.cssText = "display:block;width:100%;height:100%;overflow:visible";
    return svg;
  }
  function sub(s) { return s.replace(/_(\d+)/g, '<tspan baseline-shift="sub" font-size="70%">$1</tspan>'); }
  function seta(pai, x0, y0, x1, y1, cor, larg) {
    var g = el("g", {}, pai), ang = Math.atan2(y1 - y0, x1 - x0), p = 18;
    el("line", { x1: x0, y1: y0, x2: x1 - Math.cos(ang) * 6, y2: y1 - Math.sin(ang) * 6, stroke: cor, "stroke-width": larg || 6, "stroke-linecap": "round" }, g);
    el("path", { d: "M" + (x1 - p * Math.cos(ang - .45)) + " " + (y1 - p * Math.sin(ang - .45)) + " L" + x1 + " " + y1 + " L" +
                 (x1 - p * Math.cos(ang + .45)) + " " + (y1 - p * Math.sin(ang + .45)), fill: "none", stroke: cor, "stroke-width": larg || 6,
                 "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
    return g;
  }
  function op(e, v) { e.setAttribute("opacity", lim(v).toFixed(2)); }
  function tracoParcial(path, u) {
    var L = path.getTotalLength ? path.getTotalLength() : 1000;
    path.style.strokeDasharray = L + " " + L;
    path.style.strokeDashoffset = (L * (1 - lim(u))).toFixed(1);
  }

  /* Motor comum: monta(box) devolve o estado; desenha(E, t, final) põe o quadro do instante t (s). */
  function cria(nome, monta, desenha) {
    function prepara(box) { var E = box._en = monta(box); E.vez = 0; desenha(E, 0, false); return E; }
    window.QuarksAnimacoes[nome] = {
      inicia: prepara,
      zera: function (box) { if (box._en) box._en.vez = -1; prepara(box); },
      roda: function (box) {
        if (box._en) box._en.vez = -1;
        var E = prepara(box), slide = box.closest(".slide");
        if (parado()) { desenha(E, 999, true); return; }
        var t0 = null, ultimo = 0, pausa = 0;
        function quadro(agora) {
          if (box._en !== E || E.vez !== 0) return;
          if (slide && !slide.classList.contains("ativo")) { t0 = null; requestAnimationFrame(quadro); return; }
          if (t0 === null) t0 = agora - pausa;
          if (agora - ultimo > 33) { ultimo = agora; pausa = agora - t0; desenha(E, pausa / 1000, false); }
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      }
    };
  }

  function termometro(pai, x, y, alt, cor) {
    var g = el("g", {}, pai);
    el("rect", { x: x - 13, y: y, width: 26, height: alt, rx: 13, fill: "#FFFFFF", stroke: CINZA, "stroke-width": 3 }, g);
    el("circle", { cx: x, cy: y + alt + 14, r: 22, fill: cor, stroke: CINZA, "stroke-width": 3 }, g);
    var col = el("rect", { x: x - 6, y: y + alt / 2, width: 12, height: alt / 2 + 8, rx: 6, fill: cor }, g);
    return { g: g, col: col, y: y, alt: alt };
  }
  function nivelTermo(T, frac) { var h = 10 + (T.alt - 20) * lim(frac); T.col.setAttribute("y", (T.y + T.alt - h).toFixed(1)); T.col.setAttribute("height", (h + 8).toFixed(1)); }

  /* ---------- en-trocas ---------- */
  cria("en-trocas", function (box) {
    var svg = svgBase(box, 1000, 440), lados = [];
    [["exo", 250], ["endo", 750]].forEach(function (p) {
      var cx = p[1], exo = p[0] === "exo", cor = exo ? QUENTE : FRIO;
      txt(svg, cx, 34, exo ? "exotérmico: libera calor" : "endotérmico: absorve calor", { "text-anchor": "middle", "font-weight": 800, "font-size": 29, fill: ROXO_T });
      el("rect", { x: cx - 230, y: 60, width: 460, height: 360, rx: 34, fill: exo ? "#FFF1EC" : "#EAF4FC" }, svg);
      txt(svg, cx - 210, 400, "vizinhança", { "font-weight": 700, "font-size": 22, fill: "#6E6694" });
      // frasco (sistema)
      el("path", { d: "M" + (cx - 34) + " 150 V200 L" + (cx - 100) + " 320 Q" + (cx - 106) + " 340 " + (cx - 84) + " 340 H" + (cx + 44) +
                   " Q" + (cx + 66) + " 340 " + (cx + 60) + " 320 L" + (cx - 6) + " 200 V150", fill: "#F6F4FF", stroke: "#8C7BEA", "stroke-width": 5, "stroke-linejoin": "round" }, svg);
      el("path", { d: "M" + (cx - 78) + " 282 H" + (cx + 38) + " L" + (cx + 58) + " 322 Q" + (cx + 62) + " 336 " + (cx + 44) + " 336 H" + (cx - 84) + " Q" + (cx - 100) + " 336 " + (cx - 96) + " 322 Z", fill: exo ? "#FFC2B3" : "#BFE0F7" }, svg);
      txt(svg, cx - 20, 372, "sistema", { "text-anchor": "middle", "font-weight": 700, "font-size": 22, fill: "#6E6694" });
      var ondas = el("g", {}, svg), lo = [];
      for (var i = 0; i < 6; i++) {
        var a = -Math.PI / 2 + (i - 2.5) * .5;
        var g = el("g", {}, ondas);
        el("path", { d: "M0 0 q8 -10 0 -20 q-8 -10 0 -20", fill: "none", stroke: cor, "stroke-width": 5, "stroke-linecap": "round" }, g);
        lo.push({ g: g, a: a });
      }
      var T = termometro(svg, cx + 170, 110, 200, cor);
      var leg = txt(svg, cx + 170, 100, "", { "text-anchor": "middle", "font-weight": 800, "font-size": 24, fill: cor });
      lados.push({ cx: cx, exo: exo, lo: lo, T: T, leg: leg });
    });
    return { lados: lados };
  }, function (E, t, final) {
    var c = final ? 99 : t, u = lim(c / 6);
    E.lados.forEach(function (L) {
      nivelTermo(L.T, L.exo ? .5 + .45 * suave(u) : .5 - .4 * suave(u));
      L.leg.textContent = Math.round(L.exo ? 25 + 15 * suave(u) : 25 - 13 * suave(u)) + " °C";
      L.lo.forEach(function (o, i) {
        var s = final ? .5 : ((c * .45 + i / 6) % 1), d = L.exo ? 60 + 110 * s : 170 - 110 * s;
        var x = L.cx - 20 + Math.cos(o.a) * d * 1.25, y = 250 + Math.sin(o.a) * d;
        var rot = o.a * 180 / Math.PI + 90 + (L.exo ? 0 : 180);
        o.g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + rot.toFixed(1) + ") scale(.9)");
        op(o.g, s < .15 ? s / .15 : s > .8 ? (1 - s) / .2 : 1);
      });
    });
  });

  /* ---------- en-estados ---------- */
  cria("en-estados", function (box) {
    var svg = svgBase(box, 1000, 440), caixas = [];
    [["sólido", 150, .6], ["líquido", 500, 5], ["gás", 850, 30]].forEach(function (p, k) {
      var cx = p[1];
      el("rect", { x: cx - 120, y: 130, width: 240, height: 190, rx: 24, fill: "#FFFFFF", stroke: "#C9C0F0", "stroke-width": 4 }, svg);
      txt(svg, cx, 355, p[0], { "text-anchor": "middle", "font-weight": 800, "font-size": 30, fill: ROXO_T });
      var g = el("g", {}, svg), ps = [];
      for (var i = 0; i < 12; i++) {
        var bx, by;
        if (k === 0) { bx = cx - 75 + (i % 4) * 50; by = 185 + Math.floor(i / 4) * 45; }
        else if (k === 1) { bx = cx - 85 + sorteio(i + 5) * 170; by = 215 + sorteio(i + 9) * 85; }
        else { bx = cx - 95 + sorteio(i + 2) * 190; by = 150 + sorteio(i + 4) * 150; }
        ps.push({ c: el("circle", { r: 15, fill: "#9C8CF0", stroke: ROXO, "stroke-width": 2 }, g), x: bx, y: by, f: i * 1.7 });
      }
      caixas.push({ cx: cx, ps: ps, amp: p[2], k: k });
    });
    // setas: ida (em cima) e volta (embaixo)
    [[270, 380, "fusão"], [620, 730, "vaporização"]].forEach(function (s) {
      seta(svg, s[0], 100, s[1], 100, QUENTE, 5); txt(svg, (s[0] + s[1]) / 2, 80, s[2], { "text-anchor": "middle", "font-weight": 700, "font-size": 22, fill: QUENTE });
    });
    txt(svg, 500, 30, "absorve calor →", { "text-anchor": "middle", "font-weight": 800, "font-size": 25, fill: QUENTE });
    [[380, 270, "solidificação"], [730, 620, "condensação"]].forEach(function (s) {
      seta(svg, s[0], 392, s[1], 392, FRIO, 5); txt(svg, (s[0] + s[1]) / 2, 425, s[2], { "text-anchor": "middle", "font-weight": 700, "font-size": 22, fill: FRIO });
    });
    return { caixas: caixas };
  }, function (E, t, final) {
    E.caixas.forEach(function (C) {
      C.ps.forEach(function (p, i) {
        var x = p.x, y = p.y;
        if (!final) {
          if (C.k === 0) { x += C.amp * 2 * Math.sin(t * 9 + p.f); y += C.amp * 2 * Math.cos(t * 8 + p.f); }
          else if (C.k === 1) { x += 14 * Math.sin(t * 1.3 + p.f); y += 8 * Math.cos(t * 1.1 + p.f * 1.3); }
          else { // gás: anda e bate nas paredes
            var w = 190, h = 150, vx = 40 + sorteio(i) * 35, vy = 30 + sorteio(i + 1) * 30;
            var px = ((p.x - (C.cx - 95)) + vx * t) % (2 * w), py = ((p.y - 150) + vy * t) % (2 * h);
            x = C.cx - 95 + (px < w ? px : 2 * w - px); y = 150 + (py < h ? py : 2 * h - py);
          }
        }
        p.c.setAttribute("cx", x.toFixed(1)); p.c.setAttribute("cy", y.toFixed(1));
      });
    });
  });

  /* ---------- en-calorimetro ---------- */
  cria("en-calorimetro", function (box) {
    var svg = svgBase(box, 600, 520);
    el("rect", { x: 60, y: 120, width: 400, height: 370, rx: 30, fill: "#E9E6F7", stroke: CINZA, "stroke-width": 5 }, svg); // isolante
    var agua = el("rect", { x: 85, y: 160, width: 350, height: 305, rx: 18, fill: "#CFE6F8" }, svg);
    el("rect", { x: 175, y: 250, width: 170, height: 170, rx: 26, fill: "#B7B9C4", stroke: "#5E5A70", "stroke-width": 5 }, svg); // bomba de aço
    txt(svg, 260, 445, "bomba de aço", { "text-anchor": "middle", "font-weight": 700, "font-size": 20, fill: "#3B3950" });
    el("rect", { x: 230, y: 360, width: 60, height: 20, rx: 6, fill: "#B8875B" }, svg); // amostra
    var chama = el("path", { d: "M260 360 q-26 -30 -6 -66 q4 22 14 26 q4 -26 20 -40 q6 40 -6 80 Z", fill: "#FF8A3D", opacity: 0 }, svg);
    var faisca = el("path", { d: "M250 300 l10 22 l-14 0 l16 30", fill: "none", stroke: AMARELO, "stroke-width": 5, "stroke-linecap": "round", opacity: 0 }, svg);
    el("line", { x1: 220, y1: 150, x2: 220, y2: 260, stroke: "#5E5A70", "stroke-width": 4 }, svg);
    el("line", { x1: 300, y1: 150, x2: 300, y2: 260, stroke: "#5E5A70", "stroke-width": 4 }, svg);
    txt(svg, 260, 100, "fios da ignição", { "text-anchor": "middle", "font-weight": 700, "font-size": 20, fill: "#6E6694" });
    el("rect", { x: 40, y: 110, width: 440, height: 22, rx: 10, fill: CINZA }, svg); // tampa
    var ondas = el("g", {}, svg), lo = [];
    for (var i = 0; i < 8; i++) {
      var g = el("g", {}, ondas); el("path", { d: "M0 0 q6 -8 0 -16 q-6 -8 0 -16", fill: "none", stroke: QUENTE, "stroke-width": 4, "stroke-linecap": "round" }, g);
      lo.push({ g: g, a: i / 8 * Math.PI * 2 });
    }
    var T = termometro(svg, 530, 60, 340, QUENTE);
    el("line", { x1: 517, y1: 250, x2: 470, y2: 250, stroke: CINZA, "stroke-width": 3 }, svg);
    var leg = txt(svg, 530, 40, "25 °C", { "text-anchor": "middle", "font-weight": 800, "font-size": 26, fill: QUENTE });
    txt(svg, 140, 200, "água", { "font-weight": 800, "font-size": 24, fill: "#2F6E9E" });
    return { agua: agua, chama: chama, faisca: faisca, lo: lo, T: T, leg: leg };
  }, function (E, t, final) {
    var c = final ? 99 : t;
    op(E.faisca, c > .8 && c < 1.4 ? 1 : 0);
    var fogo = c > 1.2 && c < 4.5 ? Math.min(1, (c - 1.2) / .4, (4.5 - c) / .5) : 0;
    op(E.chama, fogo);
    if (fogo > 0) E.chama.setAttribute("transform", "translate(260 360) scale(1 " + (1 + .08 * Math.sin(c * 14)).toFixed(3) + ") translate(-260 -360)");
    var u = suave(lim((c - 1.5) / 6));
    nivelTermo(E.T, .3 + .5 * u);
    E.leg.textContent = Math.round(25 + 11 * u) + " °C";
    var r = Math.round(207 + (250 - 207) * u), g = Math.round(230 + (215 - 230) * u), b = Math.round(248 + (200 - 248) * u);
    E.agua.setAttribute("fill", "rgb(" + r + "," + g + "," + b + ")");
    E.lo.forEach(function (o, i) {
      var ativo = c > 1.6 && c < 7.6, s = ((c * .6 + i / 8) % 1);
      var d = 92 + 32 * s, x = 260 + Math.cos(o.a) * d * 1.3, y = 335 + Math.sin(o.a) * d * .85;
      o.g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + (o.a * 180 / Math.PI + 90).toFixed(1) + ")");
      op(o.g, ativo && !final ? (s < .2 ? s / .2 : (1 - s) / .8) : 0);
    });
  });

  /* ---------- en-grafico ---------- */
  cria("en-grafico", function (box) {
    var d = box.dataset, W = 760, H = 480, x0 = 110, y0 = 420, x1 = 730, yT = 50;
    var r = +d.r, p = +d.p, pico = +d.pico, max = +(d.max || Math.max(r, p, pico) * 1.15), mn = +(d.min || 0), num = d.num !== "0";
    function Y(v) { return y0 - (v - mn) / (max - mn) * (y0 - yT - 20); }
    var svg = svgBase(box, W, H);
    seta(svg, x0, y0 + 10, x0, yT - 10, CARVAO, 4); seta(svg, x0 - 10, y0, x1 + 10, y0, CARVAO, 4);
    txt(svg, x0 + 16, yT + 4, "H" + (num ? " (kJ)" : ""), { "font-weight": 800, "font-size": 26, fill: CARVAO });
    txt(svg, x1, y0 + 42, "caminho da reação", { "text-anchor": "end", "font-weight": 700, "font-size": 24, fill: CARVAO });
    var yr = Y(r), yp = Y(p), yk = Y(pico);
    var guias = el("g", { stroke: "#9A94B8", "stroke-width": 2.5, "stroke-dasharray": "9 8" }, svg);
    var gl = [];
    [[yr, r], [yp, p]].concat(num && d.picolinha !== "0" ? [[yk, pico]] : []).forEach(function (q) {
      gl.push(el("line", { x1: x0, y1: q[0], x2: x1 - 20, y2: q[0] }, guias));
      if (num) gl.push(txt(svg, x0 - 12, q[0] + 9, String(q[1]).replace(".", ","), { "text-anchor": "end", "font-weight": 700, "font-size": 24, fill: CARVAO }));
    });
    var xa = x0 + 140, xb = x0 + 330, xc = x1 - 170;
    var caminho = el("path", { d: "M" + x0 + " " + yr + " H" + xa + " C" + (xa + 70) + " " + yr + " " + (xb - 80) + " " + yk + " " + xb + " " + yk +
                               " C" + (xb + 80) + " " + yk + " " + (xc - 70) + " " + yp + " " + xc + " " + yp + " H" + (x1 - 20),
                               fill: "none", stroke: ROXO, "stroke-width": 6, "stroke-linecap": "round" }, svg);
    var lr = txt(svg, x0 + 12, yr - 14, sub(d.lr || "reagentes"), { "font-weight": 800, "font-size": 24, fill: ROXO_T });
    var lp = txt(svg, x1 - 20, yp - 14, sub(d.lp || "produtos"), { "text-anchor": "end", "font-weight": 800, "font-size": 24, fill: ROXO_T });
    var xs = x1 + 12, dh = el("g", {}, svg);
    seta(dh, xs, yr, xs, yp, p < r ? QUENTE : FRIO, 5);
    el("line", { x1: x1 - 20, y1: yr, x2: xs + 14, y2: yr, stroke: p < r ? QUENTE : FRIO, "stroke-width": 2.5, "stroke-dasharray": "6 6" }, dh);
    txt(dh, xs - 14, (yr + yp) / 2 + 9, "ΔH " + (p < r ? "&lt; 0" : "&gt; 0"), { "text-anchor": "end", "font-weight": 800, "font-size": 26, fill: p < r ? QUENTE : FRIO });
    if (d.dh === "0") dh.style.display = "none";
    return { caminho: caminho, gl: gl, lr: lr, lp: lp, dh: dh };
  }, function (E, t, final) {
    var c = final ? 99 : t;
    tracoParcial(E.caminho, c / 2.6);
    op(E.lr, c / .5); op(E.lp, (c - 2.4) / .5);
    E.gl.forEach(function (g) { op(g, (c - 2.8) / .6); });
    op(E.dh, (c - 3.4) / .6);
  });

  /* ---------- en-agua ---------- */
  cria("en-agua", function (box) {
    var svg = svgBase(box, 820, 500);
    var niveis = [["H_2(g) + ½ O_2(g)", 70, "0"], ["H_2O(g)", 300, "−242 kJ"], ["H_2O(l)", 390, "−286 kJ"], ["H_2O(s)", 450, "−292 kJ"]];
    var linhas = [], setas = [], mols = [];
    niveis.forEach(function (n, i) {
      var g = el("g", {}, svg);
      el("line", { x1: 40, y1: n[1], x2: 520, y2: n[1], stroke: i ? ROXO : CARVAO, "stroke-width": 5, "stroke-linecap": "round" }, g);
      txt(g, 540, n[1] + 9, sub(n[0]), { "font-weight": 800, "font-size": 26, fill: ROXO_T });
      linhas.push(g);
      if (i) {
        var x = 120 + (i - 1) * 140, s = el("g", {}, svg);
        seta(s, x, 70, x, n[1], QUENTE, 5);
        txt(s, x + 12, (70 + n[1]) / 2 + (i === 1 ? -40 : 30), n[2], { "font-weight": 800, "font-size": 23, fill: QUENTE });
        setas.push(s);
        var m = el("g", {}, svg); // molécula de água, agitada conforme o estado
        el("circle", { cx: 0, cy: 0, r: 13, fill: "#E2553D" }, m); el("circle", { cx: -14, cy: 9, r: 8, fill: "#FFFFFF", stroke: CINZA, "stroke-width": 2 }, m); el("circle", { cx: 14, cy: 9, r: 8, fill: "#FFFFFF", stroke: CINZA, "stroke-width": 2 }, m);
        mols.push({ g: m, y: n[1] - 22, x: 760, amp: [9, 4, 1][i - 1] });
      }
    });
    txt(svg, 40, 32, "H", { "font-weight": 800, "font-size": 26, fill: CARVAO });
    txt(svg, 40, 492, "fora de escala", { "font-weight": 600, "font-size": 20, fill: "#8C84B8" });
    return { linhas: linhas, setas: setas, mols: mols };
  }, function (E, t, final) {
    var c = final ? 99 : t;
    E.linhas.forEach(function (l, i) { op(l, i ? (c - 1 - (i - 1) * 1.4) / .5 : 1); });
    E.setas.forEach(function (s, i) { op(s, (c - .6 - i * 1.4) / .5); });
    E.mols.forEach(function (m, i) {
      var x = m.x, y = m.y;
      if (!final) { x += m.amp * Math.sin(t * 7 + i * 2); y += m.amp * .6 * Math.cos(t * 6.3 + i); }
      m.g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")");
      op(m.g, (c - 1 - i * 1.4) / .5);
    });
  });

  /* ---------- en-zero ---------- */
  cria("en-zero", function (box) {
    var svg = svgBase(box, 980, 520), y0 = 200;
    function Y(v) { return y0 - v * .72; } // 1 kJ = 0,72 px (o diamante fica perto do zero: valor escrito)
    el("line", { x1: 30, y1: y0, x2: 950, y2: y0, stroke: CARVAO, "stroke-width": 5 }, svg);
    txt(svg, 30, y0 - 14, "zero: C(grafite), H_2(g), O_2(g), N_2(g)".replace(/_(\d)/g, '<tspan baseline-shift="sub" font-size="70%">$1</tspan>'), { "font-weight": 800, "font-size": 24, fill: CARVAO });
    var itens = [["O_3(g)", 143, 470], ["C(diamante)", 1.9, 710], ["CH_4(g)", -75, 200], ["H_2O(l)", -286, 470], ["CO_2(g)", -393, 710]];
    var lista = itens.map(function (it, i) {
      var g = el("g", {}, svg), y = Y(it[1]), cor = it[1] > 0 ? FRIO : QUENTE;
      var x = it[2];
      var s = seta(g, x, y0, x, it[1] > 0 && it[1] < 10 ? y0 - 40 : y, cor, 5);
      var b = el("g", {}, g);
      el("line", { x1: x - 60, y1: it[1] > 0 && it[1] < 10 ? y0 - 40 : y, x2: x + 60, y2: it[1] > 0 && it[1] < 10 ? y0 - 40 : y, stroke: ROXO, "stroke-width": 5, "stroke-linecap": "round" }, b);
      txt(b, x + 70, (it[1] > 0 && it[1] < 10 ? y0 - 40 : y) + 9, sub(it[0]) + "  " + (it[1] > 0 ? "+" : "−") + String(Math.abs(it[1])).replace(".", ","), { "font-weight": 800, "font-size": 23, fill: ROXO_T });
      return { g: g, s: s };
    });
    return { lista: lista };
  }, function (E, t, final) {
    var c = final ? 99 : t;
    E.lista.forEach(function (o, i) { op(o.g, (c - .4 - i * 1.1) / .5); });
  });

  /* ---------- en-morro ---------- */
  cria("en-morro", function (box) {
    var svg = svgBase(box, 900, 440);
    el("path", { d: "M20 400 C200 400 300 120 470 90 C640 120 740 400 880 400 Z", fill: "#DCEFD9", stroke: "#7BB37A", "stroke-width": 4 }, svg);
    el("rect", { x: 440, y: 52, width: 60, height: 38, rx: 6, fill: "#FFFFFF", stroke: CINZA, "stroke-width": 3 }, svg);
    txt(svg, 470, 40, "mirante", { "text-anchor": "middle", "font-weight": 800, "font-size": 22, fill: ROXO_T });
    var estrada = el("path", { d: "M70 400 C200 395 330 380 300 330 C270 290 420 300 400 250 C380 205 260 220 330 170 C380 140 430 130 470 92", fill: "none", stroke: "#8C84B8", "stroke-width": 7, "stroke-dasharray": "14 10", "stroke-linecap": "round" }, svg);
    var trilha = el("path", { d: "M70 400 C250 380 360 250 470 92", fill: "none", stroke: QUENTE, "stroke-width": 5, "stroke-linecap": "round" }, svg);
    txt(svg, 440, 350, "estrada", { "font-weight": 800, "font-size": 24, fill: "#6E6694" });
    txt(svg, 218, 245, "trilha", { "text-anchor": "end", "font-weight": 800, "font-size": 24, fill: QUENTE });
    var carro = el("circle", { r: 13, fill: ROXO }, svg), pe = el("circle", { r: 11, fill: QUENTE }, svg);
    seta(svg, 790, 400, 790, 92, ROXO_T, 5); seta(svg, 790, 92, 790, 400, ROXO_T, 5);
    el("line", { x1: 470, y1: 92, x2: 820, y2: 92, stroke: ROXO_T, "stroke-width": 2, "stroke-dasharray": "6 6" }, svg);
    el("line", { x1: 20, y1: 400, x2: 880, y2: 400, stroke: ROXO_T, "stroke-width": 2, "stroke-dasharray": "6 6" }, svg);
    txt(svg, 806, 240, "Δh", { "font-weight": 800, "font-size": 30, fill: ROXO_T });
    return { estrada: estrada, trilha: trilha, carro: carro, pe: pe };
  }, function (E, t, final) {
    var T = 7, c = final ? T : t % T;
    var uc = suave(lim(c / 5.5)), up = suave(lim(c / 3.6));
    if (final) { uc = 1; up = 1; }
    var L1 = E.estrada.getTotalLength(), L2 = E.trilha.getTotalLength();
    var p1 = E.estrada.getPointAtLength(L1 * uc), p2 = E.trilha.getPointAtLength(L2 * up);
    E.carro.setAttribute("cx", p1.x.toFixed(1)); E.carro.setAttribute("cy", p1.y.toFixed(1));
    E.pe.setAttribute("cx", p2.x.toFixed(1)); E.pe.setAttribute("cy", p2.y.toFixed(1));
  });

  /* ---------- en-hess ---------- */
  var CASOS = {
    carbono: { niveis: [["C(grafite) + O_2(g)", 0], ["CO(g) + ½ O_2(g)", -110], ["CO_2(g)", -393]],
               direto: [0, 2, "−393 kJ"], etapas: [[0, 1, "−110 kJ"], [1, 2, "−283 kJ"]], soma: "−110 + (−283) = −393 kJ", escala: .8 },
    metano: { niveis: [["C(grafite) + 2 H_2(g) + 2 O_2(g)", 0], ["CH_4(g) + 2 O_2(g)", -250], ["CO_2(g) + 2 H_2O(l)", -965]],
              direto: [0, 2, "−393 + 2(−286) = −965 kJ"], etapas: [[0, 1, "ΔH = ?"], [1, 2, "−890 kJ"]], soma: "ΔH − 890 = −965  →  ΔH = −75 kJ", escala: .33 } // o nível do CH4 (−75) fica fora de escala, mais baixo, para caber o rótulo
  };
  cria("en-hess", function (box) {
    var K = CASOS[box.dataset.caso || "carbono"], svg = svgBase(box, 980, 500), yT = 60;
    function Y(v) { return yT - v * K.escala; }
    var g0 = el("g", {}, svg), nv = [];
    K.niveis.forEach(function (n, i) {
      var y = Y(n[1]), g = el("g", {}, g0);
      el("line", { x1: 40, y1: y, x2: 560, y2: y, stroke: i ? ROXO : CARVAO, "stroke-width": 5, "stroke-linecap": "round" }, g);
      txt(g, 575, y + 9, sub(n[0]), { "font-weight": 800, "font-size": 25, fill: ROXO_T });
      nv.push(g);
    });
    var d = K.direto, sd = el("g", {}, svg);
    var pd = el("path", { d: "M130 " + Y(K.niveis[d[0]][1]) + " V" + Y(K.niveis[d[1]][1]), stroke: QUENTE, "stroke-width": 6, fill: "none", "stroke-linecap": "round" }, sd);
    seta(sd, 130, Y(K.niveis[d[1]][1]) - 30, 130, Y(K.niveis[d[1]][1]), QUENTE, 6);
    txt(sd, 146, (Y(K.niveis[d[0]][1]) + Y(K.niveis[d[1]][1])) / 2, d[2], { "font-weight": 800, "font-size": 23, fill: QUENTE });
    var se = [], pe = [];
    K.etapas.forEach(function (e, i) {
      var x = 400 + i * 100, ya = Y(K.niveis[e[0]][1]), yb = Y(K.niveis[e[1]][1]), g = el("g", {}, svg);
      pe.push(el("path", { d: "M" + x + " " + ya + " V" + yb, stroke: ROXO, "stroke-width": 6, fill: "none", "stroke-linecap": "round" }, g));
      seta(g, x, yb - 30, x, yb, ROXO, 6);
      txt(g, x + 14, (ya + yb) / 2 + 9, e[2], { "font-weight": 800, "font-size": 23, fill: ROXO });
      se.push(g);
    });
    var soma = txt(svg, 40, 490, K.soma, { "font-weight": 800, "font-size": 26, fill: ROXO_T });
    var bola1 = el("circle", { r: 11, fill: QUENTE }, svg), bola2 = el("circle", { r: 11, fill: ROXO }, svg);
    return { K: K, Y: Y, nv: nv, sd: sd, pd: pd, se: se, pe: pe, soma: soma, bola1: bola1, bola2: bola2 };
  }, function (E, t, final) {
    var c = final ? 99 : t, K = E.K, Y = E.Y;
    op(E.sd, (c - .3) / .5); tracoParcial(E.pd, (c - .3) / 1);
    E.se.forEach(function (g, i) { op(g, (c - 1.8 - i * 1.2) / .5); tracoParcial(E.pe[i], (c - 1.8 - i * 1.2) / 1); });
    op(E.soma, (c - 4.4) / .6);
    var vis = !final && c > 5;
    op(E.bola1, vis ? 1 : 0); op(E.bola2, vis ? 1 : 0);
    if (vis) {
      var s = ((c - 5) % 5) / 4, u = suave(lim(s));
      var y0 = Y(K.niveis[0][1]), y2 = Y(K.niveis[2][1]), y1 = Y(K.niveis[1][1]);
      E.bola1.setAttribute("cx", 110); E.bola1.setAttribute("cy", (y0 + (y2 - y0) * u).toFixed(1));
      var x = u < .5 ? 380 : 480, yy = u < .5 ? y0 + (y1 - y0) * suave(u * 2) : y1 + (y2 - y1) * suave(u * 2 - 1);
      E.bola2.setAttribute("cx", x); E.bola2.setAttribute("cy", yy.toFixed(1));
      op(E.bola1, s > 1.1 ? 0 : 1); op(E.bola2, s > 1.1 ? 0 : 1);
    }
  });

  /* ---------- en-cancela (HTML: risca os .en-c e mostra o .en-res) ---------- */
  window.QuarksAnimacoes["en-cancela"] = (function () {
    function prep(box) {
      box._enVez = (box._enVez || 0) + 1;
      box.querySelectorAll(".en-c").forEach(function (c) {
        c.style.position = "relative";
        var r = c.querySelector(".en-risco");
        if (!r) { r = document.createElement("span"); r.className = "en-risco"; c.appendChild(r); }
        r.style.cssText = "position:absolute;left:-4px;top:52%;height:4px;border-radius:2px;background:#E2553D;width:0;transform:rotate(-12deg);transform-origin:0 50%";
      });
      box.querySelectorAll(".en-res").forEach(function (e) { e.style.opacity = 0; });
      return box._enVez;
    }
    function quadro(box, c) {
      var cs = box.querySelectorAll(".en-c");
      cs.forEach(function (e, i) {
        var u = lim((c - .6 - Math.floor(i / 2) * .9) / .5);
        e.querySelector(".en-risco").style.width = "calc((100% + 8px) * " + u.toFixed(2) + ")";
      });
      var fim = .6 + Math.ceil(cs.length / 2) * .9 + .4;
      box.querySelectorAll(".en-res").forEach(function (e) { e.style.opacity = lim((c - fim) / .6).toFixed(2); });
    }
    return {
      inicia: function (box) { prep(box); },
      zera: function (box) { prep(box); },
      roda: function (box) {
        var vez = prep(box), slide = box.closest(".slide");
        if (parado()) { quadro(box, 99); return; }
        var t0 = null, pausa = 0;
        function passo(agora) {
          if (box._enVez !== vez) return;
          if (slide && !slide.classList.contains("ativo")) { t0 = null; requestAnimationFrame(passo); return; }
          if (t0 === null) t0 = agora - pausa;
          pausa = agora - t0; quadro(box, pausa / 1000);
          if (pausa < 12000) requestAnimationFrame(passo);
        }
        requestAnimationFrame(passo);
      }
    };
  })();
})();
