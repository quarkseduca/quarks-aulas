/* Animações de Teorias ácido-base e Constante de equilíbrio (Química, PISM III).
   Regra: só se movem na tela aberta e depois que a figura aparece (data-anima-passo); com
   prefers-reduced-motion, cada uma mostra direto o quadro final, parado.
   - eq-proton: o próton (H⁺) passa do doador para o par livre do receptor. data-a, data-b (antes) e
     data-a2, data-b2 (depois), data-xa (símbolo do átomo do doador), data-xb (do receptor).
   - eq-pares: uma equação com os dois pares conjugados ligados por arcos. data-eq="A|B|C|D" (A + B → C + D,
     A/C par 1 e B/D par 2), data-seta="dupla" para ⇌.
   - eq-anfotero: o HCO₃⁻ recebe um próton (vira H₂CO₃) e doa um próton (vira CO₃²⁻).
   - eq-forca: a escada dos pares: a força do ácido cai de cima para baixo e a da base conjugada sobe.
   - eq-limao: a amina do peixe evapora da água (cheiro); com o limão (H₃O⁺), vira íon e fica na água.
   - eq-esteira: 10 CO e 10 NO₂ num frasco fechado chegam a 2 CO, 2 NO₂, 8 CO₂ e 8 NO, e continuam reagindo
     nos dois sentidos (equilíbrio dinâmico); a cor castanha (NO₂) enfraquece e fica constante.
   - eq-grafico: data-modo="conc" (as concentrações da tabela até ficarem horizontais aos 40 min) ou "vel"
     (ilustrativo: v₁ ∝ [CO] e v₂ ∝ [CO₂]/4, que se igualam aos 40 min). Desenha uma vez e fica.
   - eq-dois: os dois experimentos do CO com NO₂: concentrações diferentes, o mesmo Kc = 16.
   - eq-forno: dois frascos com CaCO₃ ⇌ CaO + CO₂: muito ou pouco sólido, a mesma concentração de CO₂.
   - eq-tabela: barras do início ao equilíbrio. data-nomes="N2O4,NO2", data-ini="0.50,0", data-eq="0.40,0.20",
     data-un="mol/L".
   - eq-q: a reta de Q: data-q (início) e data-k; o ponto Q anda até K (sentido direto ou inverso). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "Figtree,'Segoe UI',sans-serif";
  var ROXO = "#6551D1", ROXO_T = "#3A2196", CARVAO = "#292B2C", AMARELO = "#FFD10C", LILAS = "#E6E2F5";
  var parado = function () { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; };
  function el(nome, at, pai) { var e = document.createElementNS(NS, nome); for (var k in at) e.setAttribute(k, at[k]); if (pai) pai.appendChild(e); return e; }
  function txt(pai, x, y, s, at) { var t = el("text", Object.assign({ x: x, y: y, "font-family": FONTE, "font-weight": 800, "text-anchor": "middle" }, at || {}), pai); t.textContent = s; return t; }
  /* fórmula química em SVG: dígitos em índice; carga final (+, −, 2−, ^2-) em expoente */
  function fq(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-family": FONTE, "font-weight": 800, "text-anchor": "middle" }, at || {}), pai);
    var m = s.match(/^(.*?)(\^\d*[+\-−]|[+\-−])?$/), corpo = m[1], carga = m[2] || "";
    corpo.split(/(\d+)/).forEach(function (p, i) {
      if (!p) return;
      var ts = el("tspan", {}, t); ts.textContent = p;
      if (i % 2 === 1) { ts.setAttribute("baseline-shift", "-25%"); ts.setAttribute("font-size", "70%"); }
    });
    if (carga) {
      var c = el("tspan", { "baseline-shift": "45%", "font-size": "68%" }, t);
      c.textContent = carga.replace("^", "").replace("-", "−");
    }
    return t;
  }
  function sorte(semente) { var s = semente || 7; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function suave(k) { return k < 0 ? 0 : k > 1 ? 1 : k * k * (3 - 2 * k); }
  function lim(k) { return k < 0 ? 0 : k > 1 ? 1 : k; }
  function num(v, c) { return v.toFixed(c === undefined ? 2 : c).replace(".", ","); }
  var conta = 0;

  var COR = {
    H: ["#FFFFFF", "#B9B3D3", "#3F2FA0"], O: ["#FF8A7A", "#C8301F", "#fff"], Cl: ["#9BE8AE", "#22964A", "#fff"],
    C: ["#8A8A96", "#2E2E36", "#fff"], N: ["#7FA8FF", "#2A5BD0", "#fff"], S: ["#FFEB85", "#D1A800", "#4A3B00"],
    P: ["#FFC48A", "#D0761E", "#fff"], Ca: ["#E9E3D2", "#9C8F6B", "#4A4230"]
  };
  function defs(svg) {
    var id = "eq" + (++conta), d = el("defs", {}, svg);
    Object.keys(COR).forEach(function (k) {
      var g = el("radialGradient", { id: id + k, cx: ".35", cy: ".3", r: ".8" }, d);
      el("stop", { offset: "0", "stop-color": COR[k][0] }, g); el("stop", { offset: "1", "stop-color": COR[k][1] }, g);
    });
    return id;
  }
  function atomo(pai, id, s, x, y, r) {
    var g = el("g", { transform: "translate(" + x + " " + y + ")" }, pai);
    var cor = COR[s] || COR.C;
    el("circle", { r: r, fill: "url(#" + id + (COR[s] ? s : "C") + ")", stroke: cor[1], "stroke-width": 1.6 }, g);
    txt(g, 0, r * .36, s, { "font-size": Math.max(10, r * (s.length > 1 ? .8 : .95)), fill: cor[2] });
    return g;
  }
  function seta(pai, cor, w, c) {
    var g = el("g", {}, pai);
    var l = el("line", { stroke: cor, "stroke-width": w || 5, "stroke-linecap": "round" }, g);
    var p = el("polygon", { fill: cor }, g);
    g._poe = function (x1, y1, x2, y2) {
      var dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d, cc = c || 14;
      if (d < 2) { g.setAttribute("opacity", 0); return; }
      g.setAttribute("opacity", 1);
      var bx = x2 - ux * cc, by = y2 - uy * cc;
      l.setAttribute("x1", x1); l.setAttribute("y1", y1); l.setAttribute("x2", bx); l.setAttribute("y2", by);
      p.setAttribute("points", [x2, y2, bx - uy * cc * .55, by + ux * cc * .55, bx + uy * cc * .55, by - ux * cc * .55].map(function (v) { return v.toFixed(1); }).join(" "));
    };
    return g;
  }
  function laco(box, passo) {
    box._vez = (box._vez || 0) + 1;
    var vez = box._vez, antes = null;
    function quadro(agora) {
      if (box._vez !== vez) return;
      if (antes === null) antes = agora;
      var dt = Math.min(0.05, (agora - antes) / 1000); antes = agora;
      passo(dt);
      requestAnimationFrame(quadro);
    }
    requestAnimationFrame(quadro);
  }
  var NOMES = [];
  function anima(nome, def) {
    NOMES.push(nome);
    function monta(box) {
      var svg = el("svg", { viewBox: "0 0 " + def.vb[0] + " " + def.vb[1], width: "100%", height: "100%", "aria-hidden": "true", style: "display:block;overflow:visible" });
      var id = defs(svg);
      box.innerHTML = ""; box.appendChild(svg);
      box._S = def.monta(svg, box, id) || {};
      return box._S;
    }
    window.QuarksAnimacoes[nome] = {
      inicia: function (box) { monta(box); def.quadro(box._S, 0); },
      zera: function (box) { box._vez = (box._vez || 0) + 1; monta(box); def.quadro(box._S, 0); },
      roda: function (box) {
        var S = box._S || monta(box);
        if (parado()) { box._vez = (box._vez || 0) + 1; def.quadro(S, def.fim); return; }
        var t = 0;
        laco(box, function (dt) { t += dt; if (def.ciclo && t > def.ciclo) t -= def.ciclo; def.quadro(S, t); });
      }
    };
  }

  /* ================= eq-proton ================= */
  anima("eq-proton", {
    vb: [620, 300], fim: 6,
    monta: function (svg, box, id) {
      var d = box.dataset, S = {};
      var xa = d.xa || "Cl", xb = d.xb || "O";
      // doador: átomo X com o H à direita; receptor: átomo Y com o par livre à esquerda
      S.A = { x: 150, y: 140 }; S.B = { x: 470, y: 140 };
      S.lig = el("line", { x1: S.A.x, y1: S.A.y, x2: S.A.x + 68, y2: S.A.y, stroke: "#C9C0F0", "stroke-width": 8, "stroke-linecap": "round" }, svg);
      S.nova = el("line", { x1: S.B.x - 68, y1: S.B.y, x2: S.B.x, y2: S.B.y, stroke: "#C9C0F0", "stroke-width": 8, "stroke-linecap": "round", opacity: 0 }, svg);
      // outros H do receptor (fixos), para dar forma à molécula
      var extras = +(d.hb || 2);
      var ang = extras === 3 ? [70, 180, 290] : extras === 2 ? [125, 235] : extras === 1 ? [180] : [];
      ang.forEach(function (a) {
        var r = a * Math.PI / 180, x = S.B.x + Math.cos(r) * 62 * -1, y = S.B.y + Math.sin(r) * 62;
        el("line", { x1: S.B.x, y1: S.B.y, x2: x, y2: y, stroke: "#C9C0F0", "stroke-width": 7, "stroke-linecap": "round" }, svg);
        atomo(svg, id, "H", x, y, 15);
      });
      atomo(svg, id, xa, S.A.x, S.A.y, 32);
      atomo(svg, id, xb, S.B.x, S.B.y, 32);
      // par livre do receptor (do lado do doador) e par que fica no doador
      S.par = el("g", {}, svg);
      el("circle", { cx: S.B.x - 46, cy: S.B.y - 7, r: 5, fill: CARVAO }, S.par); el("circle", { cx: S.B.x - 46, cy: S.B.y + 7, r: 5, fill: CARVAO }, S.par);
      S.parA = el("g", { opacity: 0 }, svg);
      el("circle", { cx: S.A.x + 46, cy: S.A.y - 7, r: 5, fill: CARVAO }, S.parA); el("circle", { cx: S.A.x + 46, cy: S.A.y + 7, r: 5, fill: CARVAO }, S.parA);
      // o próton
      S.H = el("g", {}, svg);
      el("circle", { r: 17, fill: AMARELO, stroke: "#C9A100", "stroke-width": 2 }, S.H);
      txt(S.H, 0, 6, "H⁺", { "font-size": 17, fill: CARVAO });
      // rótulos
      S.ra = fq(svg, S.A.x, 240, d.a || "HCl", { "font-size": 34, fill: ROXO_T });
      S.rb = fq(svg, S.B.x, 240, d.b || "H2O", { "font-size": 34, fill: ROXO_T });
      S.ra2 = fq(svg, S.A.x, 240, d.a2 || "Cl-", { "font-size": 34, fill: ROXO_T, opacity: 0 });
      S.rb2 = fq(svg, S.B.x, 240, d.b2 || "H3O+", { "font-size": 34, fill: ROXO_T, opacity: 0 });
      S.ta = txt(svg, S.A.x, 282, "doa H⁺: ácido", { "font-size": 22, fill: "#C8301F", opacity: 0 });
      S.tb = txt(svg, S.B.x, 282, "recebe H⁺: base", { "font-size": 22, fill: "#2A5BD0", opacity: 0 });
      S.arco = el("path", { d: "M" + (S.A.x + 70) + " " + (S.A.y - 26) + " Q 310 30 " + (S.B.x - 70) + " " + (S.B.y - 26), fill: "none", stroke: AMARELO, "stroke-width": 4, "stroke-dasharray": "10 8", opacity: 0 }, svg);
      return S;
    },
    quadro: function (S, t) {
      var k = suave((t - 1) / 1.6);
      // caminho do H em arco, do doador ao receptor
      var x0 = S.A.x + 68, x1 = S.B.x - 68, y0 = S.A.y;
      var x = x0 + (x1 - x0) * k, y = y0 - Math.sin(Math.PI * k) * 85;
      var vib = t > 3 ? Math.sin(t * 2.4) * 1.5 : 0;
      S.H.setAttribute("transform", "translate(" + x.toFixed(1) + " " + (y + vib).toFixed(1) + ")");
      S.lig.setAttribute("opacity", (1 - suave((t - .9) / .4)).toFixed(2));
      S.parA.setAttribute("opacity", suave((t - .9) / .4).toFixed(2));
      S.nova.setAttribute("opacity", suave((t - 2.5) / .3).toFixed(2));
      S.par.setAttribute("opacity", (1 - suave((t - 2.5) / .3)).toFixed(2));
      S.arco.setAttribute("opacity", (.7 * suave((t - .6) / .4) * (1 - suave((t - 2.8) / .5))).toFixed(2));
      var troca = suave((t - 2.9) / .6);
      S.ra.setAttribute("opacity", (1 - troca).toFixed(2)); S.rb.setAttribute("opacity", (1 - troca).toFixed(2));
      S.ra2.setAttribute("opacity", troca.toFixed(2)); S.rb2.setAttribute("opacity", troca.toFixed(2));
      S.ta.setAttribute("opacity", suave((t - 1.2) / .5).toFixed(2)); S.tb.setAttribute("opacity", suave((t - 2.4) / .5).toFixed(2));
    }
  });

  /* ================= eq-pares ================= */
  anima("eq-pares", {
    vb: [880, 300], fim: 5,
    monta: function (svg, box) {
      var p = (box.dataset.eq || "HCl|H2O|Cl-|H3O+").split("|"), S = { arcos: [], rot: [] };
      var xs = [110, 330, 590, 790], y = 155;
      p.forEach(function (f, i) { fq(svg, xs[i], y + 14, f, { "font-size": 44, fill: CARVAO }); });
      txt(svg, 220, y + 12, "+", { "font-size": 40, fill: "#8C84B8" });
      txt(svg, 690, y + 12, "+", { "font-size": 40, fill: "#8C84B8" });
      txt(svg, 460, y + 12, box.dataset.seta === "dupla" ? "⇌" : "→", { "font-size": 48, fill: "#8C84B8" });
      // par 1: arco por cima (A com C); par 2: arco por baixo (B com D)
      var d1 = "M" + xs[0] + " " + (y - 34) + " C " + xs[0] + " " + (y - 140) + ", " + xs[2] + " " + (y - 140) + ", " + xs[2] + " " + (y - 34);
      var d2 = "M" + xs[1] + " " + (y + 30) + " C " + xs[1] + " " + (y + 130) + ", " + xs[3] + " " + (y + 130) + ", " + xs[3] + " " + (y + 30);
      [[d1, ROXO, "par 1: ácido e base conjugada", y - 112], [d2, "#E0731E", "par 2: base e ácido conjugado", y + 128]].forEach(function (a) {
        var c = el("path", { d: a[0], fill: "none", stroke: a[1], "stroke-width": 5, "stroke-linecap": "round" }, svg);
        var L = 900; c.setAttribute("stroke-dasharray", L); c.setAttribute("stroke-dashoffset", L);
        S.arcos.push({ c: c, L: L });
        var g = el("g", { opacity: 0 }, svg);
        var tw = 400, mx = (a === undefined ? 0 : 0) + 450;
        el("rect", { x: mx - tw / 2, y: a[3] - 22, width: tw, height: 36, rx: 18, fill: "#fff", stroke: a[1], "stroke-width": 2 }, g);
        txt(g, mx, a[3] + 4, a[2], { "font-size": 21, fill: a[1] });
        S.rot.push(g);
      });
      return S;
    },
    quadro: function (S, t) {
      S.arcos.forEach(function (a, i) {
        var k = suave((t - .5 - i * 1.6) / 1.2);
        a.c.setAttribute("stroke-dashoffset", (a.L * (1 - k)).toFixed(0));
        S.rot[i].setAttribute("opacity", suave((t - 1.5 - i * 1.6) / .5).toFixed(2));
      });
    }
  });

  /* ================= eq-anfotero ================= */
  anima("eq-anfotero", {
    vb: [880, 330], fim: 7,
    monta: function (svg) {
      var S = {};
      function caixa(x, y, f, cor) {
        var g = el("g", {}, svg);
        el("rect", { x: x - 105, y: y - 44, width: 210, height: 80, rx: 26, fill: "#fff", stroke: cor, "stroke-width": 3 }, g);
        fq(g, x, y + 12, f, { "font-size": 38, fill: CARVAO });
        return g;
      }
      caixa(440, 150, "HCO3-", ROXO);
      S.esq = caixa(120, 150, "H2CO3", "#2A5BD0"); S.dir = caixa(760, 150, "CO3^2-", "#C8301F");
      S.s1 = seta(svg, "#2A5BD0", 5, 16); S.s2 = seta(svg, "#C8301F", 5, 16);
      S.t1 = el("g", { opacity: 0 }, svg); txt(S.t1, 280, 255, "recebe H⁺: base", { "font-size": 22, fill: "#2A5BD0" }); txt(S.t1, 280, 285, "(diante de um ácido)", { "font-size": 19, fill: "#5E5A70", "font-weight": 600 });
      S.t2 = el("g", { opacity: 0 }, svg); txt(S.t2, 600, 255, "doa H⁺: ácido", { "font-size": 22, fill: "#C8301F" }); txt(S.t2, 600, 285, "(diante de uma base)", { "font-size": 19, fill: "#5E5A70", "font-weight": 600 });
      S.h1 = el("g", {}, svg); el("circle", { r: 16, fill: AMARELO, stroke: "#C9A100", "stroke-width": 2 }, S.h1); txt(S.h1, 0, 6, "H⁺", { "font-size": 16, fill: CARVAO });
      S.h2 = el("g", {}, svg); el("circle", { r: 16, fill: AMARELO, stroke: "#C9A100", "stroke-width": 2 }, S.h2); txt(S.h2, 0, 6, "H⁺", { "font-size": 16, fill: CARVAO });
      return S;
    },
    quadro: function (S, t) {
      var a = suave((t - .5) / 1), b = suave((t - 3.2) / 1);
      S.esq.setAttribute("opacity", suave((t - 1.5) / .5).toFixed(2));
      S.dir.setAttribute("opacity", suave((t - 4.2) / .5).toFixed(2));
      if (t > .3) S.s1._poe(335, 150, 335 - 100 * a, 150); else S.s1.setAttribute("opacity", 0);
      if (t > 3) S.s2._poe(545, 150, 545 + 100 * b, 150); else S.s2.setAttribute("opacity", 0);
      // o primeiro H⁺ chega de cima e entra no íon (vira H₂CO₃); o segundo sai do íon para a direita
      var y1 = 40 + 70 * suave((t - .2) / 1.2);
      S.h1.setAttribute("transform", "translate(" + (250 - 60 * suave((t - 1.2) / .6)).toFixed(1) + " " + y1.toFixed(1) + ")");
      S.h1.setAttribute("opacity", (suave(t / .3) * (1 - suave((t - 1.6) / .4))).toFixed(2));
      S.h2.setAttribute("transform", "translate(" + (470 + 170 * suave((t - 3.2) / 1.2)).toFixed(1) + " " + (90 - 40 * suave((t - 3.2) / 1.2)).toFixed(1) + ")");
      S.h2.setAttribute("opacity", (suave((t - 3) / .3) * (1 - suave((t - 4.6) / .5))).toFixed(2));
      S.t1.setAttribute("opacity", suave((t - 1.4) / .5).toFixed(2)); S.t2.setAttribute("opacity", suave((t - 4.1) / .5).toFixed(2));
    }
  });

  /* ================= eq-forca ================= */
  anima("eq-forca", {
    vb: [760, 470], fim: 5,
    monta: function (svg) {
      var P = [["HCl", "Cl-", 1.0], ["HNO3", "NO3-", .95], ["H3O+", "H2O", .78], ["H3PO4", "H2PO4-", .62], ["CH3COOH", "CH3COO-", .5], ["H2CO3", "HCO3-", .42], ["NH4+", "NH3", .28], ["H2O", "OH-", .12]];
      var S = { b: [] }, y0 = 70, dy = 49;
      txt(svg, 175, 28, "Ácido", { "font-size": 26, fill: "#C8301F" });
      txt(svg, 585, 28, "Base conjugada", { "font-size": 26, fill: "#2A5BD0" });
      P.forEach(function (p, i) {
        var y = y0 + i * dy;
        el("rect", { x: 10, y: y - 21, width: 740, height: 42, rx: 12, fill: i % 2 ? "#F7F5FE" : "#fff" }, svg);
        fq(svg, 110, y + 10, p[0], { "font-size": 26, fill: CARVAO });
        fq(svg, 650, y + 10, p[1], { "font-size": 26, fill: CARVAO });
        var ba = el("rect", { x: 200, y: y - 12, height: 24, rx: 8, fill: "#F08A7A" }, svg);
        var bb = el("rect", { y: y - 12, height: 24, rx: 8, fill: "#7FA8FF" }, svg);
        S.b.push({ ba: ba, bb: bb, fa: p[2], fb: 1.12 - p[2] });
      });
      S.lin = el("line", { x1: 380, y1: 45, x2: 380, y2: y0 + 8 * dy - 20, stroke: "#D8D2F2", "stroke-width": 2, "stroke-dasharray": "6 6" }, svg);
      S.s1 = seta(svg, "#C8301F", 5, 15); S.s2 = seta(svg, "#2A5BD0", 5, 15);
      S.r = el("g", { opacity: 0 }, svg);
      txt(S.r, 380, 462, "ácido mais forte  ↔  base conjugada mais fraca", { "font-size": 21, fill: ROXO_T });
      return S;
    },
    quadro: function (S, t) {
      S.b.forEach(function (b, i) {
        var k = suave((t - .3 - i * .12) / 1.2);
        b.ba.setAttribute("width", Math.max(0, 170 * b.fa * k).toFixed(1));
        var w = 170 * b.fb * k; b.bb.setAttribute("width", Math.max(0, w).toFixed(1)); b.bb.setAttribute("x", (560 - w).toFixed(1));
      });
      S.r.setAttribute("opacity", suave((t - 2.6) / .6).toFixed(2));
    }
  });

  /* ================= eq-limao ================= */
  anima("eq-limao", {
    vb: [520, 420], ciclo: 0, fim: 12,
    monta: function (svg) {
      var S = { m: [], g: [] }, r = sorte(31);
      el("rect", { x: 40, y: 250, width: 440, height: 150, rx: 18, fill: "#DCEDFB", stroke: "#9CC3E6", "stroke-width": 3 }, svg);
      txt(svg, 420, 390, "água do peixe", { "font-size": 18, fill: "#2B5E9A", "font-weight": 700 });
      txt(svg, 100, 40, "ar", { "font-size": 20, fill: "#8C84B8", "font-weight": 700 });
      for (var i = 0; i < 9; i++) {
        var g = el("g", {}, svg);
        var c = el("circle", { r: 15, fill: "#7FA8FF", stroke: "#2A5BD0", "stroke-width": 2 }, g);
        var l = txt(g, 0, 6, "N", { "font-size": 16, fill: "#fff" });
        var mais = txt(g, 15, -12, "+", { "font-size": 20, fill: "#C8301F", opacity: 0 });
        S.m.push({ g: g, c: c, mais: mais, x: 70 + i * 46 + r() * 10, y: 290 + r() * 90, f: r() * 6, sobe: i % 3 === 0, fase: r() });
      }
      for (var j = 0; j < 6; j++) {
        var gg = el("g", { opacity: 0 }, svg);
        el("circle", { r: 13, fill: AMARELO, stroke: "#C9A100", "stroke-width": 2 }, gg);
        txt(gg, 0, 5, "H⁺", { "font-size": 13, fill: CARVAO });
        S.g.push({ g: gg, x: 120 + j * 55, f: r() * 6 });
      }
      S.nariz = el("g", {}, svg);
      txt(S.nariz, 420, 52, "cheiro!", { "font-size": 22, fill: "#C8301F" });
      S.lim = el("g", { opacity: 0 }, svg);
      el("ellipse", { cx: 250, cy: 60, rx: 46, ry: 32, fill: "#C9E66A", stroke: "#7FA22A", "stroke-width": 3 }, S.lim);
      txt(S.lim, 250, 67, "limão", { "font-size": 18, fill: "#3E5A0E" });
      return S;
    },
    quadro: function (S, t) {
      var lim0 = 4.5, kl = suave((t - lim0) / .8);
      S.lim.setAttribute("opacity", kl.toFixed(2));
      S.g.forEach(function (g, j) {
        var k = suave((t - lim0 - .4 - j * .15) / 1.2);
        g.g.setAttribute("opacity", (k * (1 - .6 * suave((t - lim0 - 2.4) / .8))).toFixed(2));
        g.g.setAttribute("transform", "translate(" + (g.x + Math.sin(t * 1.3 + g.f) * 5).toFixed(1) + " " + (95 + 220 * k).toFixed(1) + ")");
      });
      var ion = suave((t - lim0 - 1.6) / .8);
      var sobeAinda = 0;
      S.m.forEach(function (m) {
        var x = m.x + Math.sin(t * 1.7 + m.f) * 3, y = m.y + Math.cos(t * 1.4 + m.f) * 3;
        if (m.sobe && t < lim0 + 1) {
          // sobe e evapora, volta a aparecer embaixo (ciclo de 3 s)
          var p = ((t / 3) + m.fase) % 1;
          y = 360 - p * 330; x += Math.sin(p * 9) * 10;
          m.g.setAttribute("opacity", (p > .85 ? (1 - p) / .15 : 1).toFixed(2));
          if (y < 240) sobeAinda++;
        } else {
          y = Math.max(y, 280);
          m.g.setAttribute("opacity", 1);
        }
        m.g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")");
        m.mais.setAttribute("opacity", ion.toFixed(2));
        m.c.setAttribute("fill", ion > .5 ? "#B79CFF" : "#7FA8FF");
      });
      S.nariz.setAttribute("opacity", (suave((t - .8) / .6) * (1 - suave((t - lim0 - 1.2) / .8))).toFixed(2));
    }
  });

  /* ================= eq-esteira ================= */
  anima("eq-esteira", {
    vb: [640, 420], fim: 10,
    monta: function (svg) {
      var S = { p: [], ev: [] }, r = sorte(77);
      S.fundo = el("rect", { x: 20, y: 20, width: 420, height: 380, rx: 30, fill: "#C8642A", opacity: .3 }, svg);
      el("rect", { x: 20, y: 20, width: 420, height: 380, rx: 30, fill: "none", stroke: "#8C84B8", "stroke-width": 4 }, svg);
      function mol(tipo) {
        var g = el("g", {}, svg), c = el("circle", { r: 16, "stroke-width": 2 }, g), l = el("text", { y: 5, "font-family": FONTE, "font-weight": 800, "text-anchor": "middle", "font-size": 12 }, g);
        var m = { g: g, c: c, l: l, x: 50 + r() * 360, y: 50 + r() * 320, vx: (r() - .5) * 60, vy: (r() - .5) * 60, tipo: tipo, flash: 0 };
        S.p.push(m); return m;
      }
      for (var i = 0; i < 10; i++) { mol("CO"); mol("NO2"); }
      // agenda: 8 reações diretas até 4 s; depois, de 1,2 em 1,2 s, uma direta e uma inversa juntas
      var tt = .6;
      for (var k = 0; k < 8; k++) { S.ev.push([tt, 1]); tt += .45 * (1 + k * .12); }
      for (var j = 0; j < 30; j++) { S.ev.push([5 + j * 1.2, 1]); S.ev.push([5 + j * 1.2 + .1, -1]); }
      S.cont = el("g", {}, svg);
      S.linhas = [];
      [["CO", "#4A4C55"], ["NO₂", "#B5501D"], ["CO₂", "#6E6C7A"], ["NO", "#6E6C7A"]].forEach(function (a, i) {
        var y = 70 + i * 60;
        txt(S.cont, 520, y, a[0], { "font-size": 26, fill: a[1], "text-anchor": "end" });
        S.linhas.push(txt(S.cont, 600, y, "10", { "font-size": 30, fill: ROXO_T, "text-anchor": "end" }));
      });
      S.eq = txt(svg, 540, 340, "", { "font-size": 22, fill: ROXO_T });
      S.eq2 = txt(svg, 540, 370, "", { "font-size": 18, fill: "#5E5A70", "font-weight": 600 });
      S.feito = 0;
      return S;
    },
    quadro: function (S, t) {
      // os eventos dependem do tempo: refaz do zero quando t volta para trás (zera)
      if (t < S.ultimo) { S.feito = 0; S.p.forEach(function (m, i) { m.tipo = i % 2 ? "NO2" : "CO"; }); }
      S.ultimo = t;
      var dt = S.tAnt === undefined ? 0 : Math.max(0, t - S.tAnt); S.tAnt = t;
      while (S.feito < S.ev.length && S.ev[S.feito][0] <= t) {
        var s = S.ev[S.feito][1];
        var a = S.p.filter(function (m) { return m.tipo === (s > 0 ? "CO" : "CO2"); })[0];
        var b = S.p.filter(function (m) { return m.tipo === (s > 0 ? "NO2" : "NO"); })[0];
        if (a && b) { a.tipo = s > 0 ? "CO2" : "CO"; b.tipo = s > 0 ? "NO" : "NO2"; a.flash = b.flash = .5; }
        S.feito++;
      }
      var n = { CO: 0, NO2: 0, CO2: 0, NO: 0 };
      S.p.forEach(function (m) {
        n[m.tipo]++;
        m.x += m.vx * dt; m.y += m.vy * dt;
        if (m.x < 44 || m.x > 416) m.vx *= -1; if (m.y < 44 || m.y > 376) m.vy *= -1;
        m.x = Math.min(416, Math.max(44, m.x)); m.y = Math.min(376, Math.max(44, m.y));
        m.flash = Math.max(0, m.flash - dt);
        var cor = { CO: ["#4A4C55", "#2E2E36", "#fff"], NO2: ["#C8642A", "#8A3A10", "#fff"], CO2: ["#FFFFFF", "#9C93C7", "#3A2196"], NO: ["#FFFFFF", "#9C93C7", "#3A2196"] }[m.tipo];
        m.c.setAttribute("fill", m.flash > 0 ? AMARELO : cor[0]); m.c.setAttribute("stroke", cor[1]);
        m.l.setAttribute("fill", m.flash > 0 ? CARVAO : cor[2]);
        m.l.textContent = { CO: "CO", NO2: "NO₂", CO2: "CO₂", NO: "NO" }[m.tipo];
        m.g.setAttribute("transform", "translate(" + m.x.toFixed(1) + " " + m.y.toFixed(1) + ")");
      });
      [n.CO, n.NO2, n.CO2, n.NO].forEach(function (v, i) { S.linhas[i].textContent = v; });
      S.fundo.setAttribute("opacity", (.04 + .26 * n.NO2 / 10).toFixed(2));
      if (t > 4.8) { S.eq.textContent = "equilíbrio"; S.eq2.textContent = "as trocas continuam"; } else { S.eq.textContent = ""; S.eq2.textContent = ""; }
    }
  });

  /* ================= eq-grafico ================= */
  (function () {
    var T = [0, 10, 20, 30, 40, 60], C = [1, .5, .32, .24, .2, .2];
    // interpolação monótona (Fritsch-Carlson): as curvas não passam do valor do equilíbrio
    function monot(xs, ys) {
      var n = xs.length, d = [], m = [];
      for (var i = 0; i < n - 1; i++) d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
      m[0] = d[0]; m[n - 1] = d[n - 2];
      for (var j = 1; j < n - 1; j++) m[j] = d[j - 1] * d[j] <= 0 ? 0 : (d[j - 1] + d[j]) / 2;
      for (var k = 0; k < n - 1; k++) {
        if (d[k] === 0) { m[k] = m[k + 1] = 0; continue; }
        var a = m[k] / d[k], b = m[k + 1] / d[k], s = a * a + b * b;
        if (s > 9) { var tt = 3 / Math.sqrt(s); m[k] = tt * a * d[k]; m[k + 1] = tt * b * d[k]; }
      }
      return function (x) {
        if (x >= xs[n - 1]) return ys[n - 1];
        var i = 0; while (x > xs[i + 1]) i++;
        var h = xs[i + 1] - xs[i], u = (x - xs[i]) / h, u2 = u * u, u3 = u2 * u;
        return (2 * u3 - 3 * u2 + 1) * ys[i] + (u3 - 2 * u2 + u) * h * m[i] + (-2 * u3 + 3 * u2) * ys[i + 1] + (u3 - u2) * h * m[i + 1];
      };
    }
    var c = monot(T, C);
    anima("eq-grafico", {
      vb: [700, 440], fim: 6,
      monta: function (svg, box) {
        var vel = box.dataset.modo === "vel", S = { vel: vel };
        var X0 = 90, X1 = 640, Y0 = 380, Y1 = 40;
        S.px = function (tm) { return X0 + (X1 - X0) * tm / 60; };
        S.py = function (v) { return Y0 - (Y0 - Y1) * v; };
        // faixa do equilíbrio (a partir de 40 min)
        S.faixa = el("rect", { x: S.px(40), y: Y1, width: S.px(60) - S.px(40), height: Y0 - Y1, fill: "#FFF3C4", opacity: 0 }, svg);
        S.faixaT = txt(svg, S.px(50), Y1 + 26, "equilíbrio", { "font-size": 20, fill: "#8A6500", opacity: 0 });
        for (var tm = 0; tm <= 60; tm += 10) {
          el("line", { x1: S.px(tm), y1: Y0, x2: S.px(tm), y2: Y0 + 8, stroke: "#8C84B8", "stroke-width": 2 }, svg);
          txt(svg, S.px(tm), Y0 + 32, String(tm), { "font-size": 19, fill: "#5E5A70", "font-weight": 700 });
        }
        if (!vel) [0, .2, .4, .6, .8, 1].forEach(function (v) {
          el("line", { x1: X0 - 8, y1: S.py(v), x2: X0, y2: S.py(v), stroke: "#8C84B8", "stroke-width": 2 }, svg);
          txt(svg, X0 - 14, S.py(v) + 7, num(v, v === 0 || v === 1 ? 1 : 1), { "font-size": 18, fill: "#5E5A70", "font-weight": 700, "text-anchor": "end" });
        });
        el("line", { x1: X0, y1: Y0, x2: X1 + 20, y2: Y0, stroke: "#5E5A70", "stroke-width": 3 }, svg);
        el("line", { x1: X0, y1: Y0, x2: X0, y2: Y1 - 14, stroke: "#5E5A70", "stroke-width": 3 }, svg);
        txt(svg, X1 + 22, Y0 - 12, "t (min)", { "font-size": 19, fill: "#5E5A70", "text-anchor": "end" });
        txt(svg, X0 + 8, Y1 - 20, vel ? "velocidade" : "mol/L", { "font-size": 19, fill: "#5E5A70", "text-anchor": "start" });
        var f1, f2, cor1, cor2, n1, n2;
        if (vel) { f1 = function (tm) { return c(tm); }; f2 = function (tm) { return (1 - c(tm)) / 4; }; cor1 = "#C8301F"; cor2 = "#2A5BD0"; n1 = "v₁ (direta)"; n2 = "v₂ (inversa)"; }
        else { f1 = c; f2 = function (tm) { return 1 - c(tm); }; cor1 = "#B5501D"; cor2 = ROXO; n1 = "[CO] = [NO₂]"; n2 = "[CO₂] = [NO]"; }
        S.f = [f1, f2];
        S.l1 = el("polyline", { fill: "none", stroke: cor1, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, svg);
        S.l2 = el("polyline", { fill: "none", stroke: cor2, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, svg);
        S.r1 = txt(svg, vel ? S.px(5) + 30 : S.px(41), vel ? S.py(f1(5)) - 14 : S.py(f1(45)) + 36, n1, { "font-size": 21, fill: cor1, "text-anchor": "start", opacity: 0 });
        S.r2 = txt(svg, vel ? S.px(18) : S.px(41), vel ? S.py(f2(20)) + 36 : S.py(f2(45)) + 32, n2, { "font-size": 21, fill: cor2, "text-anchor": "start", opacity: 0 });
        if (vel) S.igual = txt(svg, S.px(50), S.py(.2) - 22, "v₁ = v₂", { "font-size": 24, fill: ROXO_T, opacity: 0 });
        else {
          S.cruz = el("g", { opacity: 0 }, svg);
          el("circle", { cx: S.px(10), cy: S.py(.5), r: 10, fill: "none", stroke: CARVAO, "stroke-width": 3 }, S.cruz);
          el("line", { x1: S.px(10), y1: S.py(.5) + 12, x2: S.px(12), y2: S.py(.1) - 18, stroke: CARVAO, "stroke-width": 2 }, S.cruz);
          txt(S.cruz, S.px(9), S.py(.1), "cruzamento (10 min) ≠ equilíbrio", { "font-size": 18, fill: CARVAO, "text-anchor": "start" });
        }
        return S;
      },
      quadro: function (S, t) {
        var k = suave((t - .3) / 3.2), tmax = 60 * k;
        [S.l1, S.l2].forEach(function (l, i) {
          var pts = [];
          for (var tm = 0; tm <= tmax + .001; tm += .5) pts.push(S.px(tm).toFixed(1) + "," + S.py(S.f[i](tm)).toFixed(1));
          if (pts.length < 2) pts = [S.px(0) + "," + S.py(S.f[i](0)), S.px(0) + "," + S.py(S.f[i](0))];
          l.setAttribute("points", pts.join(" "));
        });
        S.r1.setAttribute("opacity", suave((t - 1) / .5).toFixed(2)); S.r2.setAttribute("opacity", suave((t - 1.4) / .5).toFixed(2));
        var kf = suave((t - 3.2) / .6);
        S.faixa.setAttribute("opacity", (.9 * kf).toFixed(2)); S.faixaT.setAttribute("opacity", kf.toFixed(2));
        if (S.igual) S.igual.setAttribute("opacity", kf.toFixed(2));
        if (S.cruz) S.cruz.setAttribute("opacity", suave((t - 4) / .6).toFixed(2));
      }
    });
  })();

  /* ================= eq-dois ================= */
  anima("eq-dois", {
    vb: [860, 400], fim: 6,
    monta: function (svg) {
      var S = { b: [], k: [] };
      var E = [[.2, .2, .8, .8], [1.053, .053, .947, .947]], N = ["CO", "NO2", "CO2", "NO"], CR = ["#4A4C55", "#C8642A", "#9C93C7", "#9C93C7"];
      E.forEach(function (e, j) {
        var x0 = 40 + j * 430, base = 300;
        el("rect", { x: x0, y: 20, width: 380, height: 360, rx: 26, fill: "#fff", stroke: "#D8D2F2", "stroke-width": 2 }, svg);
        txt(svg, x0 + 190, 54, j ? "2º experimento" : "1º experimento", { "font-size": 22, fill: ROXO_T });
        e.forEach(function (v, i) {
          var x = x0 + 30 + i * 88;
          var r = el("rect", { x: x, width: 60, rx: 8, fill: CR[i], y: base, height: 0 }, svg);
          fq(svg, x + 30, base + 28, N[i], { "font-size": 20, fill: CARVAO });
          var tv = txt(svg, x + 30, base - 8, num(v, v < .1 || v > 1 || (v * 100) % 10 ? 3 : 2), { "font-size": 17, fill: CARVAO, opacity: 0 });
          S.b.push({ r: r, v: v, base: base, tv: tv, i: i, j: j });
        });
        var kg = el("g", { opacity: 0 }, svg);
        el("rect", { x: x0 + 110, y: 340, width: 160, height: 34, rx: 17, fill: AMARELO }, kg);
        txt(kg, x0 + 190, 364, j ? "Kc ≈ 16" : "Kc = 16", { "font-size": 22, fill: CARVAO });
        S.k.push(kg);
      });
      return S;
    },
    quadro: function (S, t) {
      S.b.forEach(function (b) {
        var k = suave((t - .3 - b.j * 1.4 - b.i * .1) / 1), h = 210 * b.v / 1.06 * k;
        b.r.setAttribute("y", (b.base - h).toFixed(1)); b.r.setAttribute("height", h.toFixed(1));
        b.tv.setAttribute("y", (b.base - h - 8).toFixed(1));
        b.tv.setAttribute("opacity", suave((t - 1 - b.j * 1.4) / .4).toFixed(2));
      });
      S.k.forEach(function (k, j) { k.setAttribute("opacity", suave((t - 3.3 - j * .6) / .5).toFixed(2)); });
    }
  });

  /* ================= eq-forno ================= */
  anima("eq-forno", {
    vb: [760, 400], fim: 8, ciclo: 0,
    monta: function (svg, box, id) {
      var S = { g: [] }, r = sorte(5);
      [[40, 2], [420, 9]].forEach(function (f, j) {
        var x0 = f[0];
        el("rect", { x: x0, y: 60, width: 300, height: 300, rx: 26, fill: "#F7F5FE", stroke: "#8C84B8", "stroke-width": 4 }, svg);
        // o sólido no fundo: poucos ou muitos blocos
        var cols = 6, linhas = Math.ceil(f[1] * 2 / cols);
        for (var i = 0; i < f[1] * 2; i++) {
          var cx = x0 + 28 + (i % cols) * 42, cy = 330 - Math.floor(i / cols) * 26;
          el("rect", { x: cx, y: cy, width: 38, height: 22, rx: 4, fill: i % 3 ? "#E9E3D2" : "#FFFFFF", stroke: "#9C8F6B", "stroke-width": 1.5 }, svg);
        }
        var topo = 330 - (linhas - 1) * 26;
        txt(svg, x0 + 150, 395, j ? "muito sólido" : "pouco sólido", { "font-size": 20, fill: "#5E5A70" });
        for (var q = 0; q < 8; q++) {
          var g = el("g", {}, svg);
          atomo(g, id, "O", -13, 0, 9); atomo(g, id, "C", 0, 0, 10); atomo(g, id, "O", 13, 0, 9);
          S.g.push({ g: g, x0: x0 + 30, x1: x0 + 270, y0: 82, y1: topo - 16, x: x0 + 40 + r() * 220, y: 90 + r() * (topo - 120), vx: (r() - .5) * 70, vy: (r() - .5) * 70 });
        }
      });
      S.rot = el("g", { opacity: 0 }, svg);
      el("rect", { x: 230, y: 4, width: 300, height: 40, rx: 20, fill: AMARELO }, S.rot);
      txt(S.rot, 380, 32, "mesma [CO₂] nos dois", { "font-size": 22, fill: CARVAO });
      return S;
    },
    quadro: function (S, t) {
      var dt = S.tAnt === undefined ? 0 : Math.max(0, t - S.tAnt); S.tAnt = t;
      S.g.forEach(function (m) {
        m.x += m.vx * dt; m.y += m.vy * dt;
        if (m.x < m.x0 || m.x > m.x1) m.vx *= -1; if (m.y < m.y0 || m.y > m.y1) m.vy *= -1;
        m.x = Math.min(m.x1, Math.max(m.x0, m.x)); m.y = Math.min(m.y1, Math.max(m.y0, m.y));
        m.g.setAttribute("transform", "translate(" + m.x.toFixed(1) + " " + m.y.toFixed(1) + ") rotate(" + ((t * 25 + m.x) % 360).toFixed(0) + ")");
      });
      S.rot.setAttribute("opacity", suave((t - 1.5) / .6).toFixed(2));
    }
  });

  /* ================= eq-tabela ================= */
  anima("eq-tabela", {
    vb: [620, 400], fim: 5,
    monta: function (svg, box) {
      var d = box.dataset, N = (d.nomes || "N2O4,NO2").split(","), I = (d.ini || "0.50,0").split(",").map(Number), Q = (d.eq || "0.40,0.20").split(",").map(Number);
      var mx = Math.max.apply(null, I.concat(Q)), S = { b: [] }, base = 320, larg = 520 / N.length;
      el("line", { x1: 30, y1: base, x2: 600, y2: base, stroke: "#5E5A70", "stroke-width": 3 }, svg);
      N.forEach(function (n, i) {
        var x = 50 + i * larg + larg / 2 - 50;
        var r = el("rect", { x: x, width: 100, rx: 10, fill: i ? ROXO : "#C8642A" }, svg);
        fq(svg, x + 50, base + 36, n, { "font-size": 26, fill: CARVAO });
        var tv = txt(svg, x + 50, 0, "", { "font-size": 22, fill: CARVAO });
        var dv = txt(svg, x + 50, 0, "", { "font-size": 22, fill: Q[i] < I[i] ? "#C8301F" : "#22964A", opacity: 0 });
        S.b.push({ r: r, a: I[i], b: Q[i], tv: tv, dv: dv, x: x });
      });
      S.base = base; S.mx = mx; S.un = d.un || "mol/L";
      S.rot = txt(svg, 310, 30, "início", { "font-size": 24, fill: ROXO_T });
      return S;
    },
    quadro: function (S, t) {
      var k = suave((t - 1.2) / 1.6);
      S.b.forEach(function (b) {
        var v = b.a + (b.b - b.a) * k, h = 230 * v / S.mx;
        b.r.setAttribute("y", (S.base - h).toFixed(1)); b.r.setAttribute("height", Math.max(0, h).toFixed(1));
        b.tv.textContent = num(v); b.tv.setAttribute("y", (S.base - h - 12).toFixed(1));
        var dlt = b.b - b.a;
        b.dv.textContent = (dlt > 0 ? "+" : "−") + num(Math.abs(dlt));
        b.dv.setAttribute("y", (S.base - h - 42).toFixed(1));
        b.dv.setAttribute("opacity", suave((t - 1.4) / .5).toFixed(2));
      });
      S.rot.textContent = k < .5 ? "início" : "equilíbrio (" + S.un + ")";
    }
  });

  /* ================= eq-q ================= */
  anima("eq-q", {
    vb: [760, 260], fim: 5,
    monta: function (svg, box) {
      var d = box.dataset, S = { q: +(d.q || 100), k: +(d.k || 64) };
      var X0 = 60, X1 = 700, lo = Math.log10(1), hi = Math.log10(1000);
      S.px = function (v) { return X0 + (X1 - X0) * (Math.log10(v) - lo) / (hi - lo); };
      el("line", { x1: X0, y1: 150, x2: X1, y2: 150, stroke: "#5E5A70", "stroke-width": 4, "stroke-linecap": "round" }, svg);
      [1, 10, 100, 1000].forEach(function (v) {
        el("line", { x1: S.px(v), y1: 140, x2: S.px(v), y2: 160, stroke: "#5E5A70", "stroke-width": 3 }, svg);
        txt(svg, S.px(v), 192, String(v), { "font-size": 20, fill: "#5E5A70", "font-weight": 700 });
      });
      txt(svg, (X0 + S.px(S.k)) / 2, 240, "Q < K: anda no sentido direto", { "font-size": 19, fill: "#2A5BD0" });
      txt(svg, (S.px(S.k) + X1) / 2 + 20, 240, "Q > K: sentido inverso", { "font-size": 19, fill: "#C8301F" });
      var kg = el("g", {}, svg);
      el("rect", { x: S.px(S.k) - 46, y: 54, width: 92, height: 38, rx: 19, fill: AMARELO }, kg);
      txt(kg, S.px(S.k), 81, "K = " + S.k, { "font-size": 21, fill: CARVAO });
      el("line", { x1: S.px(S.k), y1: 92, x2: S.px(S.k), y2: 150, stroke: "#C9A100", "stroke-width": 3, "stroke-dasharray": "6 5" }, svg);
      S.ponto = el("g", {}, svg);
      el("circle", { r: 15, fill: ROXO }, S.ponto);
      txt(S.ponto, 0, 6, "Q", { "font-size": 17, fill: "#fff" });
      S.s = seta(svg, ROXO, 4, 13);
      return S;
    },
    quadro: function (S, t) {
      var k = suave((t - 1) / 2.2);
      var v = Math.pow(10, Math.log10(S.q) + (Math.log10(S.k) - Math.log10(S.q)) * k);
      var x = S.px(v);
      S.ponto.setAttribute("transform", "translate(" + x.toFixed(1) + " 150)");
      if (k > .02 && k < .98) S.s._poe(x, 120, x + (S.k > S.q ? 40 : -40), 120); else S.s.setAttribute("opacity", 0);
    }
  });

  document.addEventListener("DOMContentLoaded", function () {
    NOMES.forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
