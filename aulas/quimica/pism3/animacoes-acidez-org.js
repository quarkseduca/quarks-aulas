/* Animações de Propriedades dos compostos orgânicos, Partes 3 e 4 (Química, PISM III): acidez e basicidade.
   Regra: só se movem na tela aberta (.slide.ativo) e depois que a figura aparece (data-anima-passo);
   com prefers-reduced-motion, cada uma mostra o quadro final, parado.
   - ac3-escala   escala de Ka em potências de 10 (cada risco vale 100 vezes); os compostos entram um a um e ficam.
                  data-modo="funcoes" (álcool, fenol, ácido carboxílico e a linha do ácido carbônico) ou "cloro" (efeito indutivo).
   - ac3-carga    o ânion que sobra: no carboxilato a carga se reparte entre os dois oxigênios (brilho que passa de um O
                  para o outro, ciclo de 6 s); no etóxido ela fica num oxigênio só.
   - ac3-teste    o teste do bicarbonato: três frascos; o bicarbonato cai nos três e só o do ácido carboxílico solta bolhas.
   - ac3-amina    o par livre do nitrogênio recebe o H⁺: CH₃–NH₂ vira CH₃–NH₃⁺; data-fonte="agua" (sobra OH⁻) ou "hcl" (sobra Cl⁻).
   - ac3-kb       barras de Kb em escala de potências de 10 (secundária, primária, terciária, amônia, aromática), uma a uma. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "Figtree,'Segoe UI',sans-serif";
  var TIT = "Bricolage Grotesque,sans-serif";

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-family": FONTE }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function parado() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 " + w + " " + h, "aria-hidden": "true" }, box);
    svg.style.cssText = "display:block;width:100%;height:100%;overflow:visible";
    return svg;
  }
  function pos(g, x, y) { g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")"); }

  function cria(nome, monta, desenha) {
    function prepara(box) { var E = box._ac3 = monta(box); E.vez = 0; desenha(E, 0, false); return E; }
    window.QuarksAnimacoes[nome] = {
      inicia: prepara,
      zera: function (box) { if (box._ac3) box._ac3.vez = -1; prepara(box); },
      roda: function (box) {
        if (box._ac3) box._ac3.vez = -1;
        var E = prepara(box), slide = box.closest(".slide");
        if (parado()) { desenha(E, 0, true); return; }
        var t0 = null, ultimo = 0, pausa = 0;
        function quadro(agora) {
          if (box._ac3 !== E || E.vez !== 0) return;
          if (slide && !slide.classList.contains("ativo")) { t0 = null; requestAnimationFrame(quadro); return; }
          if (t0 === null) t0 = agora - pausa;
          if (agora - ultimo > 33) { ultimo = agora; pausa = agora - t0; desenha(E, pausa / 1000, false); }
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      }
    };
  }

  /* ---------- ac3-escala ---------- */
  var ESCALAS = {
    funcoes: { min: -17, max: -1, itens: [
      { k: -16, n: "álcool", f: "etanol", cor: "#5E5A70" },
      { k: -10, n: "fenol", f: "C₆H₅OH", cor: "#B88A00" },
      { k: Math.log10(1.8e-5), n: "ácido carboxílico", f: "ácido etanoico", cor: "#D9402B", baixo: true }
    ], linha: { k: Math.log10(4.3e-7), n: "ácido carbônico" } },
    cloro: { min: -6, max: 0, itens: [
      { k: Math.log10(1.3e-5), n: "propanoico", f: "1,3·10⁻⁵", cor: "#5E5A70", baixo: true },
      { k: Math.log10(1.8e-5), n: "etanoico", f: "1,8·10⁻⁵", cor: "#6551D1" },
      { k: Math.log10(1.8e-4), n: "metanoico", f: "1,8·10⁻⁴", cor: "#3F2FA0", baixo: true },
      { k: Math.log10(1.4e-3), n: "cloroetanoico", f: "1,4·10⁻³", cor: "#2E8B57" },
      { k: Math.log10(5e-2), n: "dicloro", f: "5·10⁻²", cor: "#2E8B57", baixo: true },
      { k: Math.log10(2e-1), n: "tricloro", f: "2·10⁻¹", cor: "#1D5E3A" }
    ] }
  };
  cria("ac3-escala", function (box) {
    var D = ESCALAS[box.getAttribute("data-modo")] || ESCALAS.funcoes;
    var W = 1100, H = 380, x0 = 70, x1 = 1030, y = 200;
    var svg = svgBase(box, W, H), E = { svg: svg, D: D, marcas: [] };
    function X(k) { return x0 + (k - D.min) / (D.max - D.min) * (x1 - x0); }
    E.eixo = el("line", { x1: x0, y1: y, x2: x0, y2: y, stroke: "#292B2C", "stroke-width": 5, "stroke-linecap": "round" }, svg);
    E.ponta = el("path", { d: "M" + (x1 + 4) + " " + (y - 12) + " L" + (x1 + 26) + " " + y + " L" + (x1 + 4) + " " + (y + 12) + " Z", fill: "#292B2C" }, svg);
    E.riscos = el("g", {}, svg);
    var passo = D.max - D.min > 8 ? 2 : 1;
    for (var k = D.min + (D.min % 2 === 0 || passo === 1 ? 0 : 1); k <= D.max; k += passo) {
      el("line", { x1: X(k), y1: y - 10, x2: X(k), y2: y + 10, stroke: "#292B2C", "stroke-width": 3 }, E.riscos);
      var tk = txt(E.riscos, X(k) - 12, y + 46, "10", { "text-anchor": "middle", "font-size": 24, "font-weight": 700, fill: "#5E5A70" });
      var sp = el("tspan", { dy: -12, "font-size": 16 }, tk); sp.textContent = String(k).replace("-", "−");
    }
    txt(E.riscos, x1 + 10, y + 182, "Kₐ maior: ácido mais forte →", { "text-anchor": "end", "font-size": 24, "font-weight": 800, fill: "#3F2FA0" });
    if (D.linha) {
      var xl = X(D.linha.k);
      E.lin = el("g", {}, svg);
      el("line", { x1: xl, y1: 40, x2: xl, y2: y + 8, stroke: "#6551D1", "stroke-width": 3, "stroke-dasharray": "10 8" }, E.lin);
      txt(E.lin, xl, 30, D.linha.n, { "text-anchor": "middle", "font-size": 22, "font-weight": 800, fill: "#6551D1" });
      txt(E.lin, xl + 12, 62, "o bicarbonato só reage com", { "font-size": 19, "font-weight": 600, fill: "#5E5A70" });
      txt(E.lin, xl + 12, 86, "ácidos à direita desta linha", { "font-size": 19, "font-weight": 600, fill: "#5E5A70" });
    }
    D.itens.forEach(function (it) {
      var g = el("g", {}, svg), xi = X(it.k), up = !it.baixo;
      var yb = up ? y - 70 : y + 120;
      el("line", { x1: xi, y1: up ? y - 14 : y + 56, x2: xi, y2: up ? yb + 12 : yb - 34, stroke: it.cor, "stroke-width": 3 }, g);
      el("circle", { cx: xi, cy: y, r: 13, fill: it.cor, stroke: "#fff", "stroke-width": 3 }, g);
      txt(g, xi, yb - (up ? 18 : 0), it.n, { "text-anchor": "middle", "font-size": 26, "font-weight": 800, fill: it.cor, "font-family": TIT });
      txt(g, xi, yb + (up ? 8 : 28), it.f, { "text-anchor": "middle", "font-size": 20, "font-weight": 700, fill: "#5E5A70" });
      E.marcas.push(g);
    });
    E.X = X; E.x0 = x0; E.x1 = x1; E.y = y;
    return E;
  }, function (E, t, final) {
    var T = final ? 30 : t;
    var a = suave(T / 1.4);
    E.eixo.setAttribute("x2", E.x0 + (E.x1 - E.x0) * a);
    E.ponta.setAttribute("opacity", a >= 1 ? 1 : 0);
    E.riscos.setAttribute("opacity", suave((T - 0.8) / 0.8));
    E.marcas.forEach(function (g, i) {
      var u = suave((T - 1.8 - i * 0.9) / 0.6);
      g.setAttribute("opacity", u);
      g.setAttribute("transform", "translate(0 " + ((1 - u) * -16).toFixed(1) + ")");
    });
    if (E.lin) E.lin.setAttribute("opacity", suave((T - 2.2 - E.marcas.length * 0.9) / 0.8));
  });

  /* ---------- ac3-carga ---------- */
  cria("ac3-carga", function (box) {
    var W = 1100, H = 380, svg = svgBase(box, W, H), E = { svg: svg };
    function O(pai, x, y) { txt(pai, x, y + 14, "O", { "text-anchor": "middle", "font-size": 44, "font-weight": 800, fill: "#D9402B" }); }
    function lig(pai, x1, y1, x2, y2) { el("line", { x1: x1, y1: y1, x2: x2, y2: y2, stroke: "#292B2C", "stroke-width": 5, "stroke-linecap": "round" }, pai); }
    // carboxilato: CH3–C(=O)–O⁻ desenhado com as duas ligações C–O iguais (a carga dividida)
    var g1 = el("g", {}, svg);
    E.brA = el("circle", { cx: 300, cy: 90, r: 46, fill: "#FFD10C" }, g1);
    E.brB = el("circle", { cx: 300, cy: 270, r: 46, fill: "#FFD10C" }, g1);
    txt(g1, 90, 194, "CH₃", { "text-anchor": "middle", "font-size": 40, "font-weight": 800, fill: "#292B2C" });
    lig(g1, 140, 180, 196, 180);
    txt(g1, 216, 194, "C", { "text-anchor": "middle", "font-size": 44, "font-weight": 800, fill: "#292B2C" });
    lig(g1, 236, 162, 282, 112); lig(g1, 236, 198, 282, 248);
    el("line", { x1: 246, y1: 176, x2: 286, y2: 132, stroke: "#292B2C", "stroke-width": 4, "stroke-dasharray": "6 6" }, g1);
    el("line", { x1: 246, y1: 184, x2: 286, y2: 228, stroke: "#292B2C", "stroke-width": 4, "stroke-dasharray": "6 6" }, g1);
    O(g1, 300, 90); O(g1, 300, 270);
    E.qA = txt(g1, 344, 70, "½−", { "font-size": 30, "font-weight": 800, fill: "#8E2115" });
    E.qB = txt(g1, 344, 250, "½−", { "font-size": 30, "font-weight": 800, fill: "#8E2115" });
    txt(g1, 230, 350, "carboxilato: carga espalhada", { "text-anchor": "middle", "font-size": 27, "font-weight": 800, fill: "#3F2FA0", "font-family": TIT });
    // etóxido: CH3–CH2–O⁻ com a carga num O só
    var g2 = el("g", {}, svg);
    E.brC = el("circle", { cx: 930, cy: 180, r: 50, fill: "#FFD10C" }, g2);
    txt(g2, 650, 194, "CH₃", { "text-anchor": "middle", "font-size": 40, "font-weight": 800, fill: "#292B2C" });
    lig(g2, 700, 180, 750, 180);
    txt(g2, 800, 194, "CH₂", { "text-anchor": "middle", "font-size": 40, "font-weight": 800, fill: "#292B2C" });
    lig(g2, 850, 180, 902, 180);
    O(g2, 930, 180);
    txt(g2, 968, 156, "−", { "font-size": 44, "font-weight": 800, fill: "#8E2115" });
    txt(g2, 820, 350, "etóxido: carga num O só", { "text-anchor": "middle", "font-size": 27, "font-weight": 800, fill: "#3F2FA0", "font-family": TIT });
    E.g1 = g1; E.g2 = g2;
    return E;
  }, function (E, t, final) {
    var ap = final ? 1 : suave(t / 1.2);
    E.g1.setAttribute("opacity", ap); E.g2.setAttribute("opacity", final ? 1 : suave((t - 1) / 1.2));
    var c = final ? 0.5 : 0.5 + 0.5 * Math.sin(t * 2 * Math.PI / 6);
    // o brilho nunca some de um O: a carga está repartida, só passeia de leve
    E.brA.setAttribute("opacity", (0.25 + 0.35 * c).toFixed(2));
    E.brB.setAttribute("opacity", (0.25 + 0.35 * (1 - c)).toFixed(2));
    E.brC.setAttribute("opacity", final ? 0.85 : (0.75 + 0.15 * Math.sin(t * 2 * Math.PI / 5)).toFixed(2));
  });

  /* ---------- ac3-teste ---------- */
  cria("ac3-teste", function (box) {
    var W = 1100, H = 420, svg = svgBase(box, W, H), E = { svg: svg, bolhas: [], graos: [] };
    var nomes = [["A", "ácido etanoico"], ["B", "fenol"], ["C", "etanol"]];
    E.xs = [200, 550, 900];
    E.xs.forEach(function (x, i) {
      var g = el("g", {}, svg);
      el("path", { d: "M" + (x - 90) + " 140 L" + (x - 90) + " 330 Q" + (x - 90) + " 360 " + (x - 60) + " 360 L" + (x + 60) + " 360 Q" + (x + 90) + " 360 " + (x + 90) + " 330 L" + (x + 90) + " 140", fill: "none", stroke: "#3F2FA0", "stroke-width": 5, "stroke-linejoin": "round" }, g);
      el("rect", { x: x - 86, y: 220, width: 172, height: 136, rx: 24, fill: "#C7BEF3", opacity: .55 }, g);
      txt(g, x, 400, nomes[i][0] + " · " + nomes[i][1], { "text-anchor": "middle", "font-size": 26, "font-weight": 800, fill: "#292B2C", "font-family": TIT });
    });
    for (var i = 0; i < 3; i++) for (var j = 0; j < 6; j++)
      E.graos.push({ i: i, dx: -40 + j * 16, dt: j * 0.12, c: el("rect", { width: 10, height: 10, rx: 2, fill: "#fff", stroke: "#8C84B8", "stroke-width": 2 }, svg) });
    for (var b = 0; b < 14; b++)
      E.bolhas.push({ dx: -60 + (b * 37) % 120, fase: b * 0.29, r: 6 + (b % 3) * 3, c: el("circle", { r: 8, fill: "#fff", stroke: "#6551D1", "stroke-width": 2.5 }, svg) });
    E.co2 = txt(svg, 200, 110, "CO₂ ↑", { "text-anchor": "middle", "font-size": 32, "font-weight": 800, fill: "#D9402B" });
    E.nao = [txt(svg, 550, 120, "sem gás", { "text-anchor": "middle", "font-size": 26, "font-weight": 700, fill: "#5E5A70" }),
             txt(svg, 900, 120, "sem gás", { "text-anchor": "middle", "font-size": 26, "font-weight": 700, fill: "#5E5A70" })];
    E.rot = txt(svg, 550, 40, "+ bicarbonato de sódio, NaHCO₃", { "text-anchor": "middle", "font-size": 28, "font-weight": 800, fill: "#3F2FA0" });
    return E;
  }, function (E, t, final) {
    var T = final ? 20 : t;
    E.graos.forEach(function (g) {
      var u = Math.max(0, Math.min(1, (T - 0.6 - g.dt) / 1.1));
      var x = E.xs[g.i] + g.dx, y = 60 + u * 280;
      g.c.setAttribute("x", x); g.c.setAttribute("y", Math.min(y, 340));
      g.c.setAttribute("opacity", u > 0 ? 1 : 0);
    });
    var ativo = T > 2.2;
    E.bolhas.forEach(function (b) {
      if (!ativo) { b.c.setAttribute("opacity", 0); return; }
      var ciclo = final ? (b.fase * 3) % 1 : ((T - 2.2) * 0.45 + b.fase) % 1;
      var y = 340 - ciclo * 200, x = E.xs[0] + b.dx + Math.sin((ciclo + b.fase) * 9) * 4;
      b.c.setAttribute("cx", x); b.c.setAttribute("cy", y); b.c.setAttribute("r", b.r);
      b.c.setAttribute("opacity", y < 150 ? Math.max(0, (y - 130) / 20) : 1);
    });
    var lab = suave((T - 2.8) / 0.8);
    E.co2.setAttribute("opacity", lab); E.nao.forEach(function (n) { n.setAttribute("opacity", lab); });
    E.rot.setAttribute("opacity", final ? 1 : suave(T / 0.6));
  });

  /* ---------- ac3-amina ---------- */
  cria("ac3-amina", function (box) {
    var hcl = box.getAttribute("data-fonte") === "hcl";
    var W = 1100, H = 340, svg = svgBase(box, W, H), E = { svg: svg, hcl: hcl };
    function lig(x1, y1, x2, y2) { return el("line", { x1: x1, y1: y1, x2: x2, y2: y2, stroke: "#292B2C", "stroke-width": 5, "stroke-linecap": "round" }, svg); }
    txt(svg, 470, 194, "CH₃", { "text-anchor": "middle", "font-size": 44, "font-weight": 800, fill: "#292B2C" });
    lig(525, 180, 585, 180);
    txt(svg, 612, 196, "N", { "text-anchor": "middle", "font-size": 50, "font-weight": 800, fill: "#6551D1" });
    lig(612, 202, 612, 250); txt(svg, 612, 290, "H", { "text-anchor": "middle", "font-size": 40, "font-weight": 800, fill: "#292B2C" });
    lig(638, 180, 690, 180); txt(svg, 714, 194, "H", { "text-anchor": "middle", "font-size": 40, "font-weight": 800, fill: "#292B2C" });
    E.par = el("g", {}, svg);
    el("circle", { cx: 602, cy: 128, r: 7, fill: "#FFD10C", stroke: "#B88A00", "stroke-width": 2 }, E.par);
    el("circle", { cx: 622, cy: 128, r: 7, fill: "#FFD10C", stroke: "#B88A00", "stroke-width": 2 }, E.par);
    E.ligNova = lig(612, 152, 612, 108);
    E.H = el("g", {}, svg);
    el("circle", { r: 26, fill: "#fff", stroke: "#8C84B8", "stroke-width": 3 }, E.H);
    txt(E.H, 0, 11, "H⁺", { "text-anchor": "middle", "font-size": 28, "font-weight": 800, fill: "#3F2FA0" });
    E.doador = txt(svg, 170, 110, hcl ? "HCl" : "H₂O", { "text-anchor": "middle", "font-size": 44, "font-weight": 800, fill: "#2E8B57" });
    E.sobra = txt(svg, 170, 110, hcl ? "Cl⁻" : "OH⁻", { "text-anchor": "middle", "font-size": 44, "font-weight": 800, fill: "#2E8B57" });
    E.carga = txt(svg, 660, 150, "+", { "font-size": 40, "font-weight": 800, fill: "#B88A00" });
    E.nome = txt(svg, 612, 30, "CH₃–NH₃⁺ · " + (hcl ? "cloreto de metilamônio" : "íon metilamônio"), { "text-anchor": "middle", "font-size": 28, "font-weight": 800, fill: "#3F2FA0", "font-family": TIT });
    E.rot = txt(svg, 612, 330, "par livre do N", { "text-anchor": "middle", "font-size": 22, "font-weight": 700, fill: "#B88A00" });
    return E;
  }, function (E, t, final) {
    var T = final ? 9 : t;
    var u = suave((T - 1.2) / 2.2);
    var x = 220 + (612 - 220) * u, y = 110 + (80 - 110) * u - Math.sin(u * Math.PI) * 40;
    pos(E.H, x, y);
    E.ligNova.setAttribute("opacity", u >= 1 ? 1 : 0);
    E.par.setAttribute("opacity", 1 - suave((T - 3.2) / 0.6));
    E.doador.setAttribute("opacity", 1 - suave((T - 1.2) / 0.8));
    E.sobra.setAttribute("opacity", suave((T - 1.6) / 0.8));
    E.carga.setAttribute("opacity", suave((T - 3.4) / 0.6));
    E.nome.setAttribute("opacity", suave((T - 3.8) / 0.8));
    E.rot.setAttribute("opacity", 1 - suave((T - 3.2) / 0.6));
  });

  /* ---------- ac3-kb ---------- */
  cria("ac3-kb", function (box) {
    var W = 1100, H = 420, svg = svgBase(box, W, H), E = { svg: svg, barras: [] };
    var dados = [["dimetilamina", "secundária", 5e-4, "5·10⁻⁴"], ["metilamina", "primária", 4.4e-4, "4,4·10⁻⁴"],
                 ["trimetilamina", "terciária", 6e-5, "6·10⁻⁵"], ["amônia", "", 1.8e-5, "1,8·10⁻⁵"], ["fenilamina", "aromática", 4e-10, "4·10⁻¹⁰"]];
    var xb = 330, larg = 560;
    dados.forEach(function (d, i) {
      var y = 30 + i * 74, fr = (Math.log10(d[2]) + 11) / 8;
      txt(svg, xb - 18, y + 30, d[0], { "text-anchor": "end", "font-size": 27, "font-weight": 800, fill: "#292B2C", "font-family": TIT });
      if (d[1]) txt(svg, xb - 18, y + 54, d[1], { "text-anchor": "end", "font-size": 19, "font-weight": 600, fill: "#5E5A70" });
      var r = el("rect", { x: xb, y: y + 6, height: 40, rx: 12, width: 0, fill: i === 4 ? "#C7BEF3" : i === 3 ? "#8C84B8" : "#6551D1" }, svg);
      var v = txt(svg, xb + 12, y + 36, "Kb = " + d[3], { "font-size": 22, "font-weight": 800, fill: "#3F2FA0" });
      E.barras.push({ r: r, v: v, w: fr * larg });
    });
    txt(svg, xb, 410, "barra maior: base mais forte (escala de potências de 10)", { "font-size": 22, "font-weight": 700, fill: "#5E5A70" });
    E.xb = xb;
    return E;
  }, function (E, t, final) {
    var T = final ? 20 : t;
    E.barras.forEach(function (b, i) {
      var u = suave((T - 0.3 - i * 0.7) / 0.9);
      b.r.setAttribute("width", (b.w * u).toFixed(1));
      b.v.setAttribute("x", (E.xb + b.w * u + 12).toFixed(1));
      b.v.setAttribute("opacity", u);
    });
  });
})();
