/* Animações de Conjuntos numéricos e de Operações e expressões numéricas (Matemática, PISM I).
   Regra do Quarks: só se movem na tela aberta e depois que a figura aparece (data-anima-passo);
   são lentas, rodam uma vez e param no fim; com prefers-reduced-motion (ou ao voltar um clique),
   mostram direto o estado final. Cada animação: window.QuarksAnimacoes[nome] = {inicia, roda, zera}.
   - nm-divisao: a divisão p ÷ q casa a casa, com os restos; o resto zera (decimal finito) ou volta (dízima).
   - nm-geratriz: x = 0,2727… e 100x = 27,2727…; as caudas iguais se alinham e somem na subtração.
   - nm-cerco: a diagonal do quadrado de lado 1 deita na reta (compasso) e é cercada por decimais: √2.
   - nm-conjuntos: os números voam para ℕ, ℤ, ℚ e para os irracionais; juntos, formam ℝ.
   - nm-pizza: meia pizza vira dois quartos e junta com mais um quarto: 3/4.
   - nm-dobra: a bactéria que se divide em duas a cada geração (2, 4, 8, 16): a potência 2ⁿ.
   - nm-fatores: 7² e 7³ juntam os fatores numa fila só: 7⁵.
   - nm-virgula: a vírgula anda casa por casa e o expoente da notação científica vai sendo contado.
   - nm-radical: ∛16 = ∛(2·2·2·2); três fatores 2 formam um cubo e saem da raiz: 2∛2.
   - nm-soma-raiz: 9 + 16 quadradinhos montam um quadrado de lado 5, e não 7.
   - nm-cerca-pot: 3 elevado a 1,4; 1,41; 1,414… por falta e por excesso se aproximam de 3^√2. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var AZUL = "#1E4FD8", ROXO = "#3F2FA0", CINZA = "#5E5A70", AMARELO = "#FFD10C", OURO = "#8A6A00";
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
  function pot(pai, x, y, base, exp, at, tamExp) {
    var t = el("text", Object.assign({ x: x, y: y }, at || {}), pai);
    var a = el("tspan", {}, t); a.textContent = base;
    if (exp !== "" && exp !== undefined) {
      var b = el("tspan", { dy: "-0.55em", "font-size": tamExp || "62%" }, t); b.textContent = exp;
    }
    return t;
  }
  function reduz() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function lim(v) { return Math.max(0, Math.min(1, v)); }
  function suave(v) { v = lim(v); return v * v * (3 - 2 * v); }
  /* roda f(t), t em segundos, até dur; com reduced-motion vai direto ao fim */
  function linhaDoTempo(box, estado, dur, f) {
    if (reduz()) { f(dur); return; }
    var t0 = null;
    function q(agora) {
      if (box._estado !== estado) return;
      if (t0 === null) t0 = agora;
      var t = Math.min(dur, (agora - t0) / 1000);
      f(t);
      if (t < dur) requestAnimationFrame(q);
    }
    requestAnimationFrame(q);
  }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: w, height: h, style: "overflow:visible;max-width:100%;height:auto;" + FONTE }, box);
  }
  /* animação simples: monta(box) devolve estado; desenha(e, t); dur(e) */
  function simples(monta, desenha, dur) {
    return {
      inicia: function (box) { var e = box._estado = monta(box); desenha(e, 0); },
      zera: function (box) { var e = box._estado = monta(box); desenha(e, 0); },
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        var d = typeof dur === "function" ? dur(e) : dur;
        if (direto) { desenha(e, d); return; }
        linhaDoTempo(box, e, d, function (t) { desenha(e, t); });
      }
    };
  }
  function vis(g, on) { g.setAttribute("opacity", on ? "1" : "0"); }

  /* ---------- nm-divisao ---------- */
  window.QuarksAnimacoes["nm-divisao"] = (function () {
    var PASSO = 1.5;
    function monta(box) {
      var p = +box.dataset.p, q = +box.dataset.q;
      var svg = svgBase(box, 760, 330);
      var e = { svg: svg, dig: [], res: [] };
      // contas: restos e algarismos
      var r = p % q, inteiro = Math.floor(p / q), vistos = {}, k = 0;
      e.inteiro = inteiro;
      vistos[r] = 0;
      while (r !== 0 && k < 8) {
        var n = r * 10, d = Math.floor(n / q);
        r = n % q; k++;
        e.dig.push(d); e.res.push(r);
        if (r !== 0 && vistos[r] !== undefined) { e.volta = vistos[r]; break; }
        vistos[r] = k;
      }
      e.r0 = p % q;
      txt(svg, 0, 56, p + " ÷ " + q, { "font-size": "50", "font-weight": "800", fill: ROXO });
      e.linha = txt(svg, 230, 56, "", { "font-size": "50", "font-weight": "800", fill: AZUL });
      txt(svg, 0, 150, "restos", { "font-size": "28", "font-weight": "700", fill: CINZA });
      e.chips = [];
      var todos = [e.r0].concat(e.res);
      todos.forEach(function (v, i) {
        var g = el("g", { opacity: i === 0 ? "1" : "0" }, svg);
        g.style.transition = "opacity .5s";
        var x = 130 + i * 96;
        var c = el("rect", { x: x, y: 112, width: 78, height: 58, rx: 18, fill: "#fff", stroke: "#C9C0F0", "stroke-width": "3" }, g);
        txt(g, x + 39, 154, String(v), { "text-anchor": "middle", "font-size": "34", "font-weight": "800", fill: "#292B2C" });
        e.chips.push({ g: g, c: c, v: v });
      });
      e.fim = el("g", { opacity: "0" }, svg);
      e.fim.style.transition = "opacity .6s";
      var finito = e.volta === undefined;
      el("rect", { x: 0, y: 214, width: 760, height: 96, rx: 26, fill: finito ? "var(--d-clara)" : "#FFF8D6", stroke: finito ? "var(--d)" : "#F5DD6B", "stroke-width": "3" }, e.fim);
      txt(e.fim, 380, 274, finito ? "o resto zerou: decimal finito" : "o resto voltou: os algarismos se repetem", { "text-anchor": "middle", "font-size": "32", "font-weight": "800", fill: finito ? ROXO : OURO });
      e.n = e.dig.length;
      return e;
    }
    function desenha(e, t) {
      var k = Math.min(e.n, Math.floor(t / PASSO));
      var s = e.inteiro + ",";
      for (var i = 0; i < k; i++) s += e.dig[i];
      if (k === 0) s = "";
      if (k >= e.n && e.volta !== undefined) {
        var per = e.dig.slice(e.volta).join("");
        s = e.inteiro + "," + e.dig.join("") + per + "…";
      }
      e.linha.textContent = s ? "= " + s : "";
      e.chips.forEach(function (c, i) {
        vis(c.g, i <= k);
        var repete = k >= e.n && e.volta !== undefined && (i === e.volta || i === e.n);
        var zero = k >= e.n && e.volta === undefined && i === e.n;
        c.c.setAttribute("fill", repete ? AMARELO : (zero ? "var(--d-clara)" : "#fff"));
        c.c.setAttribute("stroke", repete ? "#C9A100" : (zero ? "var(--d)" : "#C9C0F0"));
      });
      vis(e.fim, k >= e.n && t >= e.n * PASSO + .4);
    }
    return simples(monta, desenha, function (e) { return e.n * PASSO + .5; });
  })();

  /* ---------- nm-geratriz ---------- */
  window.QuarksAnimacoes["nm-geratriz"] = (function () {
    var CEL = 46;
    function monta(box) {
      var per = box.dataset.periodo || "27", m = per.length, mult = Math.pow(10, m);
      var svg = svgBase(box, 900, 400);
      var e = { svg: svg, m: m, per: per, mult: mult };
      var X0 = 360; // posição da vírgula
      function linha(y, inteiro, rot, cor) {
        var g = el("g", {}, svg);
        txt(g, 0, y + 38, rot, { "font-size": "40", "font-weight": "800", fill: cor });
        txt(g, X0 - 12, y + 38, inteiro, { "text-anchor": "end", "font-size": "40", "font-weight": "800", fill: "#292B2C" });
        txt(g, X0 - 4, y + 38, ",", { "font-size": "40", "font-weight": "800", fill: "#292B2C" });
        var cauda = el("g", {}, g);
        for (var i = 0; i < 10; i++) {
          var d = per[i % m];
          el("rect", { x: X0 + 14 + i * CEL, y: y, width: CEL - 6, height: 54, rx: 12, fill: i % (2 * m) < m ? "#E8F0FF" : "#F1EEFD" }, cauda);
          txt(cauda, X0 + 14 + i * CEL + (CEL - 6) / 2, y + 40, d, { "text-anchor": "middle", "font-size": "36", "font-weight": "800", fill: AZUL });
        }
        txt(cauda, X0 + 14 + 10 * CEL + 4, y + 38, "…", { "font-size": "40", "font-weight": "800", fill: AZUL });
        return { g: g, cauda: cauda };
      }
      e.cima = linha(20, per, mult + "x =", ROXO);
      e.baixo = linha(130, "0", "x =", ROXO);
      e.cima.g.setAttribute("opacity", "0");
      e.menos = el("g", { opacity: "0" }, svg);
      txt(e.menos, 0, 180, "−", { "font-size": "54", "font-weight": "800", fill: "#C2384F" });
      el("line", { x1: 0, y1: 212, x2: 900, y2: 212, stroke: "#292B2C", "stroke-width": "4", "stroke-linecap": "round" }, e.menos);
      e.risco = el("line", { x1: X0 + 10, y1: 102, x2: X0 + 10, y2: 102, stroke: "#C2384F", "stroke-width": "6", "stroke-linecap": "round", opacity: ".85" }, svg);
      e.risco2 = el("line", { x1: X0 + 10, y1: 157, x2: X0 + 10, y2: 157, stroke: "#C2384F", "stroke-width": "6", "stroke-linecap": "round", opacity: ".85" }, svg);
      e.res = el("g", { opacity: "0" }, svg);
      el("rect", { x: 0, y: 236, width: 900, height: 76, rx: 24, fill: "var(--d-clara)", stroke: "var(--d)", "stroke-width": "3" }, e.res);
      txt(e.res, 30, 288, (mult - 1) + "x = " + per + "   →   x = " + per + "/" + (mult - 1), { "font-size": "40", "font-weight": "800", fill: ROXO });
      e.leg = txt(svg, 0, 380, "", { "font-size": "28", "font-weight": "700", fill: CINZA });
      e.X0 = X0;
      return e;
    }
    function desenha(e, t) {
      // 0-1,5: só x; 1,5-3,5: a linha de cima entra e a vírgula "pula" m casas (a cauda desliza); 4-5,5: caudas riscadas; 6: resultado
      var a = suave((t - 1.2) / 2);
      e.cima.g.setAttribute("opacity", String(lim((t - 1) / .6)));
      e.cima.cauda.setAttribute("transform", "translate(" + ((1 - a) * e.m * CEL) + " 0)");
      vis(e.menos, t >= 3.6);
      var r = suave((t - 4) / 1.5), x2 = e.X0 + 10 + r * (10 * CEL + 40);
      e.risco.setAttribute("x2", x2); e.risco2.setAttribute("x2", x2);
      vis(e.res, t >= 5.8);
      e.leg.textContent = t < 1 ? "" : (t < 3.6 ? "× " + e.mult + ": a vírgula anda " + e.m + " casas" : (t < 5.8 ? "as caudas são iguais: somem na subtração" : "sobra uma conta sem dízima"));
    }
    return simples(monta, desenha, 6.2);
  })();

  /* ---------- nm-cerco ---------- */
  window.QuarksAnimacoes["nm-cerco"] = (function () {
    var U = 330, OX = 60, OY = 300;
    function monta(box) {
      var svg = svgBase(box, 900, 620);
      var e = { svg: svg };
      // reta
      el("line", { x1: 20, y1: OY, x2: 880, y2: OY, stroke: "#292B2C", "stroke-width": "4" }, svg);
      el("path", { d: "M870 " + (OY - 10) + " L888 " + OY + " L870 " + (OY + 10) + "Z", fill: "#292B2C" }, svg);
      [0, 1, 2].forEach(function (k) {
        el("line", { x1: OX + k * U, y1: OY - 10, x2: OX + k * U, y2: OY + 10, stroke: "#292B2C", "stroke-width": "4" }, svg);
        txt(svg, OX + k * U, OY + 44, String(k), { "text-anchor": "middle", "font-size": "32", "font-weight": "800", fill: ROXO });
      });
      // quadrado de lado 1
      el("rect", { x: OX, y: OY - U, width: U, height: U, fill: "#E8F0FF", stroke: "#4B39B3", "stroke-width": "4" }, svg);
      txt(svg, OX + U / 2, OY - U - 14, "1", { "text-anchor": "middle", "font-size": "30", "font-weight": "800", fill: ROXO });
      txt(svg, OX + U + 16, OY - U / 2 + 10, "1", { "font-size": "30", "font-weight": "800", fill: ROXO });
      e.arco = el("path", { d: "", fill: "none", stroke: AZUL, "stroke-width": "3", "stroke-dasharray": "10 8" }, svg);
      e.diag = el("line", { x1: OX, y1: OY, x2: OX + U, y2: OY - U, stroke: AZUL, "stroke-width": "7", "stroke-linecap": "round" }, svg);
      e.d = txt(svg, OX + U / 2 - 40, OY - U / 2 - 10, "d", { "font-size": "36", "font-weight": "800", "font-style": "italic", fill: AZUL });
      e.ponto = el("circle", { cx: OX + Math.SQRT2 * U, cy: OY, r: 12, fill: AMARELO, stroke: "#292B2C", "stroke-width": "3", opacity: "0" }, svg);
      e.rotP = txt(svg, OX + Math.SQRT2 * U, OY + 44, "√2", { "text-anchor": "middle", "font-size": "32", "font-weight": "800", fill: OURO, opacity: "0" });
      // lupas: três réguas cada vez mais finas
      e.lupas = [];
      var faixas = [[1.4, 1.5, "1,4", "1,5"], [1.41, 1.42, "1,41", "1,42"], [1.414, 1.415, "1,414", "1,415"]];
      faixas.forEach(function (f, i) {
        var g = el("g", { opacity: "0" }, svg), y = 400 + i * 74, x0 = 250, w = 520;
        g.style.transition = "opacity .6s";
        el("line", { x1: x0, y1: y, x2: x0 + w, y2: y, stroke: "#7F7A99", "stroke-width": "3" }, g);
        for (var j = 0; j <= 10; j++) el("line", { x1: x0 + j * w / 10, y1: y - (j % 10 ? 7 : 12), x2: x0 + j * w / 10, y2: y + (j % 10 ? 7 : 12), stroke: "#7F7A99", "stroke-width": "2" }, g);
        txt(g, x0 - 16, y + 10, f[2], { "text-anchor": "end", "font-size": "28", "font-weight": "800", fill: ROXO });
        txt(g, x0 + w + 16, y + 10, f[3], { "font-size": "28", "font-weight": "800", fill: ROXO });
        var px = x0 + (Math.SQRT2 - f[0]) / (f[1] - f[0]) * w;
        el("circle", { cx: px, cy: y, r: 10, fill: AMARELO, stroke: "#292B2C", "stroke-width": "3" }, g);
        txt(g, 0, y + 10, (i + 1) + "ª casa", { "font-size": "24", "font-weight": "700", fill: CINZA });
        e.lupas.push(g);
      });
      return e;
    }
    function desenha(e, t) {
      var a = suave((t - .6) / 2.4), ang = Math.PI / 4 * (1 - a), r = Math.SQRT2 * U;
      var x = OX + r * Math.cos(ang), y = OY - r * Math.sin(ang);
      e.diag.setAttribute("x2", x); e.diag.setAttribute("y2", y);
      e.arco.setAttribute("d", a > 0 ? "M" + (OX + U) + " " + (OY - U) + " A" + r + " " + r + " 0 0 1 " + x + " " + y : "");
      e.d.setAttribute("opacity", a > .05 ? "0" : "1");
      e.ponto.setAttribute("opacity", a >= 1 ? "1" : "0");
      e.rotP.setAttribute("opacity", a >= 1 ? "1" : "0");
      e.lupas.forEach(function (g, i) { vis(g, t >= 3.6 + i * 1.6); });
    }
    return simples(monta, desenha, 7.2);
  })();

  /* ---------- nm-conjuntos ---------- */
  window.QuarksAnimacoes["nm-conjuntos"] = (function () {
    var ITENS = [
      { t: "5", x: 250, y: 330, de: [-80, 60] },
      { t: "0", x: 205, y: 290, de: [-80, 60] },
      { t: "−3", x: 160, y: 200, de: [-80, 60] },
      { t: "1/2", x: 470, y: 160, de: [-80, 60] },
      { t: "0,333…", x: 420, y: 300, de: [-80, 60] },
      { t: "√2", x: 760, y: 190, de: [1000, 60] },
      { t: "π", x: 800, y: 300, de: [1000, 60] }
    ];
    var PASSO = .9;
    function monta(box) {
      var svg = svgBase(box, 960, 460);
      var e = { svg: svg, itens: [] };
      el("rect", { x: 10, y: 10, width: 940, height: 420, rx: 34, fill: "#fff", stroke: "#4B39B3", "stroke-width": "4" }, svg);
      txt(svg, 36, 58, "ℝ", { "font-size": "46", "font-weight": "800", fill: "#4B39B3", "font-family": "Bricolage Grotesque,Figtree,sans-serif" });
      el("ellipse", { cx: 330, cy: 250, rx: 270, ry: 160, fill: "#F1EEFD", stroke: "#6551D1", "stroke-width": "4" }, svg);
      el("ellipse", { cx: 255, cy: 270, rx: 170, ry: 120, fill: "#E8F0FF", stroke: AZUL, "stroke-width": "4" }, svg);
      el("ellipse", { cx: 235, cy: 300, rx: 80, ry: 62, fill: "#FFF3B8", stroke: "#C9A100", "stroke-width": "4" }, svg);
      txt(svg, 520, 130, "ℚ", { "font-size": "40", "font-weight": "800", fill: "#6551D1" });
      txt(svg, 108, 186, "ℤ", { "font-size": "40", "font-weight": "800", fill: AZUL });
      txt(svg, 150, 268, "ℕ", { "font-size": "36", "font-weight": "800", fill: OURO });
      el("rect", { x: 640, y: 110, width: 280, height: 280, rx: 30, fill: "#FCE8EC", stroke: "#C2384F", "stroke-width": "4" }, svg);
      txt(svg, 780, 375, "ℝ − ℚ", { "text-anchor": "middle", "font-size": "32", "font-weight": "800", fill: "#C2384F" });
      ITENS.forEach(function (it) {
        var g = el("g", {}, svg);
        txt(g, 0, 12, it.t, { "text-anchor": "middle", "font-size": "34", "font-weight": "800", fill: "#292B2C" });
        e.itens.push({ g: g, it: it });
      });
      e.leg = el("g", { opacity: "0" }, svg);
      e.leg.style.transition = "opacity .6s";
      txt(e.leg, 480, 456, "ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ   e   ℝ = ℚ ∪ (ℝ − ℚ)", { "text-anchor": "middle", "font-size": "30", "font-weight": "800", fill: ROXO });
      return e;
    }
    function desenha(e, t) {
      e.itens.forEach(function (o, i) {
        var a = suave((t - i * PASSO) / 1.1), it = o.it;
        var x = it.de[0] + (it.x - it.de[0]) * a, y = it.de[1] + (it.y - it.de[1]) * a - Math.sin(Math.PI * a) * 50;
        o.g.setAttribute("transform", "translate(" + x + " " + y + ")");
        o.g.setAttribute("opacity", a > 0 ? "1" : "0");
      });
      vis(e.leg, t >= ITENS.length * PASSO + .6);
    }
    return simples(monta, desenha, ITENS.length * PASSO + 1);
  })();

  /* ---------- nm-pizza ---------- */
  window.QuarksAnimacoes["nm-pizza"] = (function () {
    var R = 120;
    function fatia(pai, cx, cy, a0, a1, cor) {
      var p = function (a) { return (cx + R * Math.cos(a)) + " " + (cy + R * Math.sin(a)); };
      return el("path", { d: "M" + cx + " " + cy + " L" + p(a0) + " A" + R + " " + R + " 0 0 1 " + p(a1) + " Z", fill: cor, stroke: "#fff", "stroke-width": "5", "stroke-linejoin": "round" }, pai);
    }
    function monta(box) {
      var svg = svgBase(box, 820, 360);
      var e = { svg: svg };
      var D = Math.PI / 2;
      // contornos das pizzas inteiras
      [[150, 160], [440, 160]].forEach(function (c) { el("circle", { cx: c[0], cy: c[1], r: R, fill: "none", stroke: "#E4DEFB", "stroke-width": "4", "stroke-dasharray": "10 8" }, svg); });
      // meia pizza: metade de baixo (dois quartos)
      fatia(svg, 150, 160, 0, 2 * D, "#FFB547");
      e.corte = el("line", { x1: 150, y1: 160, x2: 150, y2: 160 + R, stroke: "#fff", "stroke-width": "6", "stroke-dasharray": "10 8", opacity: "0" }, svg);
      e.quarto = el("g", {}, svg);
      fatia(e.quarto, 440, 160, -D, 0, "#FFD10C");
      txt(svg, 150, 330, "1/2", { "text-anchor": "middle", "font-size": "36", "font-weight": "800", fill: ROXO });
      txt(svg, 295, 175, "+", { "text-anchor": "middle", "font-size": "48", "font-weight": "800", fill: ROXO });
      txt(svg, 440, 330, "1/4", { "text-anchor": "middle", "font-size": "36", "font-weight": "800", fill: ROXO });
      e.rot = txt(svg, 150, 40, "", { "text-anchor": "middle", "font-size": "30", "font-weight": "800", fill: AZUL });
      e.res = el("g", { opacity: "0" }, svg);
      e.res.style.transition = "opacity .6s";
      el("rect", { x: 600, y: 120, width: 210, height: 84, rx: 24, fill: "var(--d-clara)", stroke: "var(--d)", "stroke-width": "3" }, e.res);
      txt(e.res, 705, 176, "= 3/4", { "text-anchor": "middle", "font-size": "40", "font-weight": "800", fill: ROXO });
      return e;
    }
    function desenha(e, t) {
      e.corte.setAttribute("opacity", t >= .8 ? "1" : "0");
      e.rot.textContent = t >= .8 ? "= 2/4" : "";
      var a = suave((t - 2) / 2);
      // o quarto vai do centro (440,160) para (150,160): mesmo ângulo, encaixa no quarto de cima à direita
      e.quarto.setAttribute("transform", "translate(" + (-290 * a) + " " + (-Math.sin(Math.PI * a) * 60) + ")");
      vis(e.res, t >= 4.3);
    }
    return simples(monta, desenha, 4.6);
  })();

  /* ---------- nm-dobra ---------- */
  window.QuarksAnimacoes["nm-dobra"] = (function () {
    var N = 4, W = 760, H = 400, PASSO = 1.4;
    function monta(box) {
      var svg = svgBase(box, 1060, H);
      var e = { svg: svg, niveis: [] };
      var ys = [];
      for (var k = 0; k <= N; k++) ys.push(30 + k * 88);
      for (k = 0; k <= N; k++) {
        var g = el("g", { opacity: k === 0 ? "1" : "0" }, svg);
        g.style.transition = "opacity .6s ease";
        var n = Math.pow(2, k), rx = k < 3 ? 22 : (k === 3 ? 18 : 13), ry = rx * .62;
        for (var i = 0; i < n; i++) {
          var x = (i + .5) * W / n;
          if (k > 0) {
            var xp = (Math.floor(i / 2) + .5) * W / (n / 2);
            el("line", { x1: xp, y1: ys[k - 1] + 14, x2: x, y2: ys[k] - ry - 2, stroke: "#B9C8F5", "stroke-width": "3", "stroke-linecap": "round" }, g);
          }
          el("ellipse", { cx: x, cy: ys[k], rx: rx, ry: ry, fill: k === N ? AMARELO : (k === 0 ? ROXO : "var(--d)"), stroke: k === N ? "#C9A100" : "#fff", "stroke-width": "2" }, g);
        }
        if (k > 0) {
          pot(g, 810, ys[k] + 13, "2", String(k), { "font-size": "38", "font-weight": "800", fill: ROXO });
          txt(g, 872, ys[k] + 13, "= " + n, { "font-size": "38", "font-weight": "800", fill: k === N ? OURO : AZUL });
        } else {
          txt(g, 810, ys[0] + 12, "1 bactéria", { "font-size": "28", "font-weight": "700", fill: CINZA });
        }
        e.niveis.push(g);
      }
      return e;
    }
    function desenha(e, t) {
      e.niveis.forEach(function (g, k) { if (k) vis(g, t >= (k - 1) * PASSO + .3); });
    }
    return simples(monta, desenha, (N - 1) * PASSO + .5);
  })();

  /* ---------- nm-fatores ---------- */
  window.QuarksAnimacoes["nm-fatores"] = (function () {
    var CEL = 92;
    function monta(box) {
      var svg = svgBase(box, 900, 300);
      var e = { svg: svg, f: [] };
      // origem: 7·7 em x 0..; 7·7·7 em x 420..; destino: fila de 5 a partir de x 200
      var ini = [0, 1, 4.6, 5.6, 6.6], fim = [0, 1, 2, 3, 4];
      for (var i = 0; i < 5; i++) {
        var g = el("g", {}, svg);
        el("circle", { cx: 0, cy: 0, r: 36, fill: i < 2 ? "#E8F0FF" : "#FFF3B8", stroke: i < 2 ? AZUL : "#C9A100", "stroke-width": "4" }, g);
        txt(g, 0, 15, "7", { "text-anchor": "middle", "font-size": "42", "font-weight": "800", fill: "#292B2C" });
        e.f.push({ g: g, a: 40 + ini[i] * CEL, b: 190 + fim[i] * CEL });
      }
      e.ini = el("g", {}, svg);
      pot(e.ini, 86, 190, "7", "2", { "text-anchor": "middle", "font-size": "40", "font-weight": "800", fill: AZUL });
      txt(e.ini, 300, 108, "·", { "text-anchor": "middle", "font-size": "60", "font-weight": "800", fill: ROXO });
      pot(e.ini, 40 + 5.6 * CEL, 190, "7", "3", { "text-anchor": "middle", "font-size": "40", "font-weight": "800", fill: OURO });
      el("path", { d: "M10 140 Q86 166 162 140", fill: "none", stroke: AZUL, "stroke-width": "4" }, e.ini);
      el("path", { d: "M" + (40 + 4.6 * CEL - 30) + " 140 Q" + (40 + 5.6 * CEL) + " 170 " + (40 + 6.6 * CEL + 30) + " 140", fill: "none", stroke: "#C9A100", "stroke-width": "4" }, e.ini);
      e.fim = el("g", { opacity: "0" }, svg);
      e.fim.style.transition = "opacity .6s";
      el("path", { d: "M160 140 Q" + (190 + 2 * CEL) + " 186 " + (190 + 4 * CEL + 30) + " 140", fill: "none", stroke: ROXO, "stroke-width": "4" }, e.fim);
      pot(e.fim, 190 + 2 * CEL, 226, "7", "5", { "text-anchor": "middle", "font-size": "46", "font-weight": "800", fill: ROXO });
      txt(e.fim, 190 + 2 * CEL, 284, "5 fatores: 2 + 3", { "text-anchor": "middle", "font-size": "30", "font-weight": "700", fill: CINZA });
      return e;
    }
    function desenha(e, t) {
      var a = suave((t - .8) / 2.2);
      e.f.forEach(function (o) { o.g.setAttribute("transform", "translate(" + (o.a + (o.b - o.a) * a) + " 96)"); });
      e.ini.setAttribute("opacity", String(1 - lim((t - .6) / .5)));
      vis(e.fim, t >= 3.2);
    }
    return simples(monta, desenha, 3.5);
  })();

  /* ---------- nm-virgula ---------- */
  window.QuarksAnimacoes["nm-virgula"] = (function () {
    var CEL = 60, PULO = .8, Y = 44;
    function monta(box) {
      var dig = box.dataset.digitos, de = +box.dataset.de, ate = +box.dataset.ate;
      var w = dig.length * CEL + 40;
      var svg = svgBase(box, w + 380, 170);
      var e = { svg: svg, de: de, ate: ate, casas: Math.abs(de - ate), feitos: 0 };
      for (var i = 0; i < dig.length; i++) {
        el("rect", { x: 20 + i * CEL, y: Y, width: CEL - 8, height: 76, rx: 14, fill: "#fff", stroke: "#D5DEFA", "stroke-width": "2" }, svg);
        txt(svg, 20 + i * CEL + (CEL - 8) / 2, Y + 58, dig[i], { "text-anchor": "middle", "font-size": "48", "font-weight": "800", fill: "#292B2C" });
      }
      e.trilha = el("g", {}, svg);
      e.virgula = el("g", {}, svg);
      el("circle", { cx: 0, cy: Y + 68, r: 9, fill: AMARELO, stroke: "#C9A100", "stroke-width": "2" }, e.virgula);
      el("path", { d: "M6 " + (Y + 72) + " Q4 " + (Y + 88) + " -6 " + (Y + 96), fill: "none", stroke: "#C9A100", "stroke-width": "6", "stroke-linecap": "round" }, e.virgula);
      var xr = w + 20;
      e.cont = txt(svg, xr, Y + 20, "", { "font-size": "28", "font-weight": "700", fill: CINZA });
      e.res = el("g", { opacity: "0" }, svg);
      e.res.style.transition = "opacity .6s";
      el("rect", { x: xr - 12, y: Y + 38, width: 300, height: 66, rx: 22, fill: "var(--d-clara)", stroke: "var(--d)", "stroke-width": "2" }, e.res);
      pot(e.res, xr + 8, Y + 86, box.dataset.base, box.dataset.exp, { "font-size": "40", "font-weight": "800", fill: ROXO });
      e.xDe = function (p) { return 20 + p * CEL - 4; };
      return e;
    }
    function desenha(e, t) {
      var dir = e.ate < e.de ? -1 : 1;
      var feitos = Math.min(e.casas, Math.floor(t / PULO));
      var f = Math.min(1, t / PULO - feitos);
      if (feitos >= e.casas) f = 0;
      var p = e.de + dir * (feitos + f);
      var y = -Math.sin(Math.PI * f) * 30;
      e.virgula.setAttribute("transform", "translate(" + e.xDe(p) + " " + y + ")");
      while (e.feitos < feitos) {
        var j = e.feitos, x0 = e.xDe(e.de + dir * j), x1 = e.xDe(e.de + dir * (j + 1));
        el("path", { d: "M" + (x0 + dir * 4) + " " + (Y - 6) + " Q" + (x0 + x1) / 2 + " " + (Y - 32) + " " + (x1 - dir * 4) + " " + (Y - 6), fill: "none", stroke: "var(--d)", "stroke-width": "3", "stroke-dasharray": "6 6" }, e.trilha);
        txt(e.trilha, (x0 + x1) / 2, Y - 24, String(j + 1), { "text-anchor": "middle", "font-size": "20", "font-weight": "800", fill: AZUL });
        e.feitos++;
      }
      e.cont.textContent = feitos === 0 ? "" : feitos + (feitos === 1 ? " casa para a " : " casas para a ") + (dir < 0 ? "esquerda" : "direita");
      vis(e.res, feitos >= e.casas);
    }
    return simples(monta, desenha, function (e) { return e.casas * PULO + .2; });
  })();

  /* ---------- nm-radical ---------- */
  window.QuarksAnimacoes["nm-radical"] = (function () {
    var CEL = 86;
    function monta(box) {
      var svg = svgBase(box, 860, 330);
      var e = { svg: svg, f: [] };
      // sinal da raiz cúbica
      e.raiz = el("path", { d: "M150 150 L180 140 L222 250 L268 40 L700 40", fill: "none", stroke: "#292B2C", "stroke-width": "6", "stroke-linejoin": "round", "stroke-linecap": "round" }, svg);
      txt(svg, 150, 118, "3", { "font-size": "36", "font-weight": "800", fill: "#292B2C" });
      var xs = [300, 300 + CEL, 300 + 2 * CEL, 300 + 3 * CEL];
      for (var i = 0; i < 4; i++) {
        var g = el("g", {}, svg);
        el("rect", { x: -30, y: -40, width: 60, height: 74, rx: 16, fill: i < 3 ? "#E8F0FF" : "#fff", stroke: i < 3 ? AZUL : "#C9C0F0", "stroke-width": "3" }, g);
        txt(g, 0, 18, "2", { "text-anchor": "middle", "font-size": "48", "font-weight": "800", fill: "#292B2C" });
        e.f.push({ g: g, x: xs[i] });
        if (i < 3) txt(svg, xs[i] + CEL / 2, 162, "·", { "text-anchor": "middle", "font-size": "48", "font-weight": "800", fill: CINZA, "class": "nm-ponto" });
      }
      e.chave = el("g", { opacity: "0" }, svg);
      e.chave.style.transition = "opacity .5s";
      el("path", { d: "M270 200 Q" + (300 + CEL) + " 236 " + (330 + 2 * CEL) + " 200", fill: "none", stroke: AZUL, "stroke-width": "4" }, e.chave);
      pot(e.chave, 300 + CEL, 262, "2", "3", { "text-anchor": "middle", "font-size": "36", "font-weight": "800", fill: AZUL });
      e.sai = el("g", { opacity: "0" }, svg);
      el("rect", { x: -32, y: -42, width: 64, height: 78, rx: 18, fill: AMARELO, stroke: "#C9A100", "stroke-width": "3" }, e.sai);
      txt(e.sai, 0, 18, "2", { "text-anchor": "middle", "font-size": "50", "font-weight": "800", fill: "#292B2C" });
      e.leg = txt(svg, 430, 316, "", { "text-anchor": "middle", "font-size": "30", "font-weight": "800", fill: ROXO });
      return e;
    }
    function desenha(e, t) {
      vis(e.chave, t >= .8 && t < 2.4);
      var a = suave((t - 2.4) / 1.6);
      // os três primeiros se juntam no centro e somem; um 2 amarelo sai para a frente da raiz
      e.f.forEach(function (o, i) {
        var x = o.x, y = 150, op = 1;
        if (i < 3) { x = o.x + ((300 + CEL) - o.x) * a; op = 1 - lim((a - .6) / .4); }
        else { x = o.x + (300 - o.x) * a; }
        o.g.setAttribute("transform", "translate(" + x + " " + y + ")");
        o.g.setAttribute("opacity", String(op));
      });
      e.svg.querySelectorAll(".nm-ponto").forEach(function (p) { p.setAttribute("opacity", String(1 - a)); });
      var b = suave((t - 3.4) / 1.2);
      e.sai.setAttribute("opacity", b > 0 ? "1" : "0");
      e.sai.setAttribute("transform", "translate(" + ((300 + CEL) + (80 - (300 + CEL)) * b) + " " + (150 - Math.sin(Math.PI * b) * 80) + ")");
      e.raiz.setAttribute("d", "M150 150 L180 140 L222 250 L268 40 L" + (700 - 300 * suave((t - 3.4) / 1.2)) + " 40");
      e.leg.textContent = t < .8 ? "16 = 2 · 2 · 2 · 2" : (t < 4.6 ? "três fatores 2 formam um cubo" : "∛16 = 2∛2");
    }
    return simples(monta, desenha, 5);
  })();

  /* ---------- nm-soma-raiz ---------- */
  window.QuarksAnimacoes["nm-soma-raiz"] = (function () {
    var L = 42;
    function monta(box) {
      box.innerHTML = "";
      var svg = el("svg", { viewBox: "0 0 980 340", width: "980", height: "340", style: "overflow:visible;max-width:100%;height:auto;" + FONTE }, box);
      var e = { svg: svg, cel: [] };
      var livres = [];
      for (var r = 0; r < 5; r++) for (var c = 0; c < 5; c++) if (r >= 3 || c >= 3) livres.push([r, c]);
      var k = 0;
      el("rect", { x: 16, y: 126, width: 3 * L + 4, height: 3 * L + 4, rx: 12, fill: "none", stroke: "#B9C8F5", "stroke-width": "3", "stroke-dasharray": "8 7" }, svg);
      el("rect", { x: 226, y: 84, width: 4 * L + 4, height: 4 * L + 4, rx: 12, fill: "none", stroke: "#E8D27A", "stroke-width": "3", "stroke-dasharray": "8 7" }, svg);
      function cel(x, y, cor, borda, alvo) {
        var q = el("rect", { x: 0, y: 0, width: L - 4, height: L - 4, rx: 8, fill: cor, stroke: borda, "stroke-width": "2" }, svg);
        q.style.transition = "transform 2.4s ease-in-out";
        q._fim = alvo;
        q.style.transform = "translate(" + x + "px," + y + "px)";
        e.cel.push(q);
      }
      for (r = 0; r < 3; r++) for (c = 0; c < 3; c++) cel(20 + c * L, 130 + r * L, "var(--d)", "#fff", [720 + c * L, 60 + r * L]);
      for (r = 0; r < 4; r++) for (c = 0; c < 4; c++) { var d = livres[k++]; cel(230 + c * L, 88 + r * L, "#FFD10C", "#C9A100", [720 + d[1] * L, 60 + d[0] * L]); }
      txt(svg, 20 + 1.5 * L, 118, "9", { "text-anchor": "middle", "font-size": "32", "font-weight": "800", fill: AZUL });
      txt(svg, 230 + 2 * L, 76, "16", { "text-anchor": "middle", "font-size": "32", "font-weight": "800", fill: OURO });
      txt(svg, 20 + 1.5 * L, 290, "lado 3", { "text-anchor": "middle", "font-size": "26", "font-weight": "700", fill: CINZA });
      txt(svg, 230 + 2 * L, 290, "lado 4", { "text-anchor": "middle", "font-size": "26", "font-weight": "700", fill: CINZA });
      txt(svg, 178, 210, "+", { "text-anchor": "middle", "font-size": "46", "font-weight": "800", fill: ROXO });
      el("path", { d: "M450 200 H660", stroke: "var(--d)", "stroke-width": "6", "stroke-linecap": "round" }, svg);
      el("path", { d: "M642 186 L662 200 L642 214", fill: "none", stroke: "var(--d)", "stroke-width": "6", "stroke-linecap": "round", "stroke-linejoin": "round" }, svg);
      e.fim = el("g", { opacity: "0" }, svg);
      e.fim.style.transition = "opacity .8s";
      txt(e.fim, 720 + 2.5 * L - 2, 40, "25", { "text-anchor": "middle", "font-size": "32", "font-weight": "800", fill: ROXO });
      txt(e.fim, 720 + 2.5 * L - 2, 306, "lado 5, não 7", { "text-anchor": "middle", "font-size": "28", "font-weight": "800", fill: ROXO });
      return e;
    }
    function fim(e) { e.cel.forEach(function (q) { q.style.transform = "translate(" + q._fim[0] + "px," + q._fim[1] + "px)"; }); }
    return {
      inicia: function (box) { box._estado = monta(box); },
      zera: function (box) { box._estado = monta(box); },
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { e.cel.forEach(function (q) { q.style.transition = "none"; }); fim(e); e.fim.setAttribute("opacity", "1"); return; }
        setTimeout(function () { if (box._estado !== e) return; e.cel.forEach(function (q, i) { q.style.transitionDelay = (i % 9) * .06 + "s"; }); fim(e); }, 700);
        setTimeout(function () { if (box._estado === e) e.fim.setAttribute("opacity", "1"); }, 3700);
      }
    };
  })();

  /* ---------- nm-cerca-pot ---------- */
  window.QuarksAnimacoes["nm-cerca-pot"] = (function () {
    var LINHAS = [[1.4, 1.5, "1,4", "1,5"], [1.41, 1.42, "1,41", "1,42"], [1.414, 1.415, "1,414", "1,415"], [1.4142, 1.4143, "1,4142", "1,4143"]];
    var V0 = 4.6, V1 = 5.25, X0 = 60, W = 800, PASSO = 1.5;
    function xv(v) { return X0 + (v - V0) / (V1 - V0) * W; }
    function monta(box) {
      var svg = svgBase(box, 920, 420);
      var e = { svg: svg, ls: [] };
      var alvo = Math.pow(3, Math.SQRT2);
      el("line", { x1: xv(alvo), y1: 20, x2: xv(alvo), y2: 330, stroke: AMARELO, "stroke-width": "5", "stroke-dasharray": "10 8", opacity: ".9" }, svg);
      LINHAS.forEach(function (l, i) {
        var g = el("g", { opacity: "0" }, svg), y = 50 + i * 72;
        g.style.transition = "opacity .5s";
        var a = Math.pow(3, l[0]), b = Math.pow(3, l[1]);
        el("line", { x1: X0, y1: y, x2: X0 + W, y2: y, stroke: "#D5DEFA", "stroke-width": "3" }, g);
        el("line", { x1: xv(a), y1: y, x2: xv(b), y2: y, stroke: "var(--d)", "stroke-width": "12", "stroke-linecap": "round" }, g);
        el("circle", { cx: xv(a), cy: y, r: 9, fill: "#fff", stroke: AZUL, "stroke-width": "4" }, g);
        el("circle", { cx: xv(b), cy: y, r: 9, fill: "#fff", stroke: AZUL, "stroke-width": "4" }, g);
        pot(g, X0 - 10, y + 10, "3", l[2], { "text-anchor": "end", "font-size": "26", "font-weight": "800", fill: ROXO });
        pot(g, X0 + W + 10, y + 10, "3", l[3], { "font-size": "26", "font-weight": "800", fill: ROXO });
        e.ls.push(g);
      });
      // escala
      el("line", { x1: X0, y1: 340, x2: X0 + W, y2: 340, stroke: "#292B2C", "stroke-width": "3" }, svg);
      [4.6, 4.8, 5.0, 5.2].forEach(function (v) {
        el("line", { x1: xv(v), y1: 332, x2: xv(v), y2: 348, stroke: "#292B2C", "stroke-width": "3" }, svg);
        txt(svg, xv(v), 378, String(v.toFixed(1)).replace(".", ","), { "text-anchor": "middle", "font-size": "24", "font-weight": "700", fill: CINZA });
      });
      e.res = el("g", { opacity: "0" }, svg);
      e.res.style.transition = "opacity .6s";
      pot(e.res, xv(alvo) - 8, 414, "3", "√2", { "text-anchor": "end", "font-size": "30", "font-weight": "800", fill: OURO });
      txt(e.res, xv(alvo) + 8, 414, "≈ 4,7288", { "font-size": "30", "font-weight": "800", fill: OURO });
      return e;
    }
    function desenha(e, t) {
      e.ls.forEach(function (g, i) { vis(g, t >= i * PASSO); });
      vis(e.res, t >= LINHAS.length * PASSO);
    }
    return simples(monta, desenha, LINHAS.length * PASSO + .3);
  })();

  document.addEventListener("DOMContentLoaded", function () {
    ["nm-divisao", "nm-geratriz", "nm-cerco", "nm-conjuntos", "nm-pizza", "nm-dobra", "nm-fatores", "nm-virgula", "nm-radical", "nm-soma-raiz", "nm-cerca-pot"].forEach(function (n) {
      document.querySelectorAll('[data-anima="' + n + '"]').forEach(function (b) { window.QuarksAnimacoes[n].inicia(b); });
    });
  });
})();
