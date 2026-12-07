/* Animações de Mol, Leis ponderais e Cálculo estequiométrico (Química, PISM II).
   Regra: só se movem na tela aberta (.slide.ativo) e depois que a figura aparece (data-anima-passo);
   com prefers-reduced-motion, cada uma mostra o quadro final, parado. Cada uma toca uma vez e fica
   no quadro final, com os átomos vibrando de leve (nada pisca).
   - ml-massa    balança: uma molécula de CO2 num prato e "fatias" de 1 u no outro (12 + 16 + 16 = 44 u); o travessão fica no nível.
   - ml-atomos   molécula de H2SO4 vibrando; os 4 oxigênios se acendem um a um (4 mol de O em cada mol de H2SO4).
   - ml-balao    hipótese de Avogadro: dois balões iguais, um com hélio e outro com CO2, com o mesmo número de partículas em movimento.
   - ml-mapa     o mol no centro: 88 g de CO2 viram 2 mol (÷ 44) e 44,8 L nas CNTP (× 22,4); a bolinha percorre o caminho.
   - ml-proust   massas de H2 e O2 que reagem por completo: os pontos (1; 8), (2; 16), (3; 24), (4; 32) aparecem e a reta passa pela origem.
   - ml-dalton   o mesmo carbono com um oxigênio (CO) e com dois (CO2): as massas de oxigênio 16 g e 32 g, razão 1 : 2.
   - ml-reacao   data-reacao="metano" (CH4 + 2 O2 -> CO2 + 2 H2O) ou "amonia" (N2 + 3 H2 -> 2 NH3, com 10 L, 30 L e 20 L):
                 os mesmos átomos trocam de parceiro.
   - ml-fator    ustulação da blenda: as colunas 2, 3, 2, 2 (mol) encolhem para 0,50; 0,75; 0,50; 0,50 (fator 0,25).
   - ml-airbag   2 NaN3 -> 2 Na + 3 N2: as pastilhas de azida somem e a bolsa enche de moléculas de N2 (3 para cada 2),
                 130 g -> 3 mol -> 67,2 L. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "Figtree,'Segoe UI',sans-serif";
  var COR = { H: ["#FFFFFF", "#D9D4EE", "#8C84B8"], O: ["#FF9A8A", "#D9402B", "#8E2115"], C: ["#8A8A96", "#2E2E36", "#1E1E24"],
              N: ["#A99BF5", "#6551D1", "#3F2FA0"], S: ["#FFF0A0", "#FFD10C", "#B88A00"], He: ["#FFF6C8", "#F5C542", "#B88A00"] };
  var RAIO = { H: 14, He: 14, O: 22, C: 22, N: 22, S: 26 };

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
  function faixa(t, a, b) { return suave((t - a) / (b - a)); }
  function sorteio(i) { var x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); }
  function gradientes() {
    if (document.getElementById("ml-defs")) return;
    var svg = el("svg", { id: "ml-defs", width: 0, height: 0, "aria-hidden": "true" });
    svg.style.position = "absolute";
    var defs = el("defs", {}, svg);
    Object.keys(COR).forEach(function (k) {
      var g = el("radialGradient", { id: "ml-" + k, cx: ".35", cy: ".3", r: ".8" }, defs);
      el("stop", { offset: "0", "stop-color": COR[k][0] }, g);
      el("stop", { offset: "1", "stop-color": COR[k][1] }, g);
    });
    document.body.appendChild(svg);
  }
  function atomo(pai, elem, rotulo, r) {
    r = r || RAIO[elem];
    var g = el("g", {}, pai);
    el("circle", { r: r, fill: "url(#ml-" + elem + ")", stroke: COR[elem][2], "stroke-width": 2 }, g);
    if (rotulo) txt(g, 0, r > 18 ? 8 : 6, elem, { "text-anchor": "middle", "font-weight": 800, "font-size": r > 18 ? 22 : 16,
                                                  fill: (elem === "H" || elem === "S" || elem === "He") ? "#3F2FA0" : "#fff" });
    return g;
  }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 " + w + " " + h, "aria-hidden": "true" }, box);
    svg.style.cssText = "display:block;width:100%;height:100%;overflow:visible";
    return svg;
  }
  function seta(svg, x0, x1, y, cor) {
    cor = cor || "#6551D1";
    el("path", { d: "M" + x0 + " " + y + " H" + (x1 - 4), stroke: cor, "stroke-width": 6, "stroke-linecap": "round", fill: "none" }, svg);
    el("path", { d: "M" + (x1 - 18) + " " + (y - 14) + " L" + x1 + " " + y + " L" + (x1 - 18) + " " + (y + 14), stroke: cor, "stroke-width": 6,
                 "stroke-linecap": "round", "stroke-linejoin": "round", fill: "none" }, svg);
  }
  function pos(g, x, y, s) { g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")" + (s ? " scale(" + s.toFixed(3) + ")" : "")); }
  function treme(t, f) { return [1.4 * Math.sin(t * 4.3 + f), 1.4 * Math.cos(t * 3.7 + f * 1.7)]; }

  /* Motor comum: monta(box) devolve o estado; desenha(E, t, final) põe o quadro do instante t (s). */
  function cria(nome, monta, desenha) {
    function prepara(box) { gradientes(); var E = box._ml = monta(box); E.vez = 0; desenha(E, 0, false); return E; }
    window.QuarksAnimacoes[nome] = {
      inicia: prepara,
      zera: function (box) { if (box._ml) box._ml.vez = -1; prepara(box); },
      roda: function (box) {
        if (box._ml) box._ml.vez = -1;
        var E = prepara(box), slide = box.closest(".slide");
        if (parado()) { desenha(E, 999, true); return; }
        var t0 = null, ultimo = 0, pausa = 0;
        function quadro(agora) {
          if (box._ml !== E || E.vez !== 0) return;
          if (slide && !slide.classList.contains("ativo")) { t0 = null; requestAnimationFrame(quadro); return; }
          if (t0 === null) t0 = agora - pausa;
          if (agora - ultimo > 33) { ultimo = agora; pausa = agora - t0; desenha(E, pausa / 1000, false); }
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      }
    };
  }

  /* ---------- ml-massa ---------- */
  cria("ml-massa", function (box) {
    var svg = svgBase(box, 900, 460);
    el("path", { d: "M450 120 V400", stroke: "#3F2FA0", "stroke-width": 12, "stroke-linecap": "round" }, svg);
    el("path", { d: "M370 420 H530", stroke: "#3F2FA0", "stroke-width": 14, "stroke-linecap": "round" }, svg);
    var trav = el("g", {}, svg);
    el("path", { d: "M130 0 H770", stroke: "#3F2FA0", "stroke-width": 10, "stroke-linecap": "round" }, trav);
    el("circle", { cx: 450, cy: 0, r: 14, fill: "#FFD10C" }, trav);
    var pratoE = el("g", {}, svg), pratoD = el("g", {}, svg);
    [pratoE, pratoD].forEach(function (p) {
      el("path", { d: "M0 0 L-112 150 M0 0 L112 150", stroke: "#B9B0E8", "stroke-width": 3 }, p);
      el("path", { d: "M-122 150 H122 A122 34 0 0 1 -122 150 Z", fill: "#EFEBFF", stroke: "#8C7BEA", "stroke-width": 3 }, p);
    });
    // molécula de CO2 no prato esquerdo
    var mol = el("g", {}, pratoE);
    var a1 = atomo(mol, "O", true), a2 = atomo(mol, "C", true), a3 = atomo(mol, "O", true);
    // 44 fatias de 1 u: 6 colunas de 8 (a última com 4)
    var fatias = [];
    for (var i = 0; i < 44; i++) {
      var col = Math.floor(i / 8), lin = i % 8;
      var cor = i < 12 ? "#2E2E36" : (i < 28 ? "#D9402B" : "#E8604D");
      var r = el("rect", { x: -67 + col * 23, y: 138 - lin * 11, width: 19, height: 9, rx: 3, fill: cor, opacity: 0 }, pratoD);
      fatias.push(r);
    }
    var conta = txt(svg, 450, 40, "", { "text-anchor": "middle", "font-weight": 800, "font-size": 34, fill: "#3F2FA0" });
    var rotE = txt(svg, 210, 450, "1 molécula de CO₂", { "text-anchor": "middle", "font-weight": 800, "font-size": 26, fill: "#3F2FA0" });
    var rotD = txt(svg, 690, 450, "fatias de 1 u", { "text-anchor": "middle", "font-weight": 800, "font-size": 26, fill: "#3F2FA0" });
    return { trav: trav, pratoE: pratoE, pratoD: pratoD, at: [a1, a2, a3], fatias: fatias, conta: conta };
  }, function (E, t, final) {
    var n = final ? 44 : Math.min(44, Math.floor(Math.max(0, t - .8) / 0.11));
    E.fatias.forEach(function (f, i) { f.setAttribute("opacity", i < n ? 1 : 0); });
    var ang = 9 * (1 - n / 44);               // inclinação: pende para a molécula até equilibrar
    var rad = ang * Math.PI / 180, yE = 140 + 320 * Math.sin(rad), yD = 140 - 320 * Math.sin(rad);
    E.trav.setAttribute("transform", "translate(0 140) rotate(" + (-ang).toFixed(2) + " 450 0)");
    pos(E.pratoE, 450 - 320 * Math.cos(rad), yE);
    pos(E.pratoD, 450 + 320 * Math.cos(rad), yD);
    var v = final ? [0, 0] : treme(t, 0), w = final ? [0, 0] : treme(t, 2.1), z = final ? [0, 0] : treme(t, 4.3);
    pos(E.at[0], -44 + v[0], 118 + v[1]); pos(E.at[1], 0 + w[0], 118 + w[1]); pos(E.at[2], 44 + z[0], 118 + z[1]);
    var s = n <= 12 ? "C: " + n + " u" : n <= 28 ? "12 + " + (n - 12) + " u" : "12 + 16 + " + (n - 28) + " u";
    if (n === 44) s = "12 + 16 + 16 = 44 u";
    E.conta.textContent = n ? s : "";
  });

  /* ---------- ml-atomos ---------- */
  cria("ml-atomos", function (box) {
    var svg = svgBase(box, 640, 420);
    var lig = el("g", {}, svg), mol = el("g", {}, svg);
    // S no centro, 4 O em cruz, 2 H presos em dois O
    var P = [["S", 320, 200], ["O", 320, 100], ["O", 320, 300], ["O", 210, 200], ["O", 430, 200], ["H", 150, 250], ["H", 490, 150]];
    var L = [[0, 1], [0, 2], [0, 3], [0, 4], [3, 5], [4, 6]];
    var linhas = L.map(function (p) { return el("line", { stroke: "#B9B0E8", "stroke-width": 8, "stroke-linecap": "round" }, lig); });
    var at = P.map(function (p) { return atomo(mol, p[0], true, p[0] === "H" ? 18 : (p[0] === "S" ? 34 : 28)); });
    var aneis = [1, 2, 3, 4].map(function (k) { return el("circle", { r: 40, fill: "none", stroke: "#FFD10C", "stroke-width": 6, opacity: 0 }, svg); });
    var nums = [1, 2, 3, 4].map(function (k) { return txt(svg, 0, 0, String(k), { "text-anchor": "middle", "font-weight": 800, "font-size": 26, fill: "#B88A00", opacity: 0 }); });
    var cont = txt(svg, 320, 405, "", { "text-anchor": "middle", "font-weight": 800, "font-size": 30, fill: "#3F2FA0" });
    return { P: P, L: L, linhas: linhas, at: at, aneis: aneis, nums: nums, cont: cont };
  }, function (E, t, final) {
    var xy = E.P.map(function (p, i) { var v = final ? [0, 0] : treme(t, i * 1.3); return [p[1] + v[0], p[2] + v[1]]; });
    E.at.forEach(function (g, i) { pos(g, xy[i][0], xy[i][1]); });
    E.linhas.forEach(function (l, i) { var a = xy[E.L[i][0]], b = xy[E.L[i][1]];
      l.setAttribute("x1", a[0]); l.setAttribute("y1", a[1]); l.setAttribute("x2", b[0]); l.setAttribute("y2", b[1]); });
    var k = final ? 4 : Math.min(4, Math.floor(Math.max(0, t - .6) / .9));
    var off = [[0, -52], [0, 66], [0, -52], [0, 66]];
    E.aneis.forEach(function (a, i) {
      var c = xy[i + 1]; a.setAttribute("cx", c[0]); a.setAttribute("cy", c[1]);
      a.setAttribute("opacity", i < k ? 1 : 0);
      E.nums[i].setAttribute("x", c[0] + off[i][0]); E.nums[i].setAttribute("y", c[1] + off[i][1]);
      E.nums[i].setAttribute("opacity", i < k ? 1 : 0);
    });
    E.cont.textContent = k === 4 ? "4 átomos de O em cada molécula" : (k ? k + " O" : "");
  });

  /* ---------- ml-balao ---------- */
  cria("ml-balao", function (box) {
    var svg = svgBase(box, 900, 440), lados = [];
    [["hélio", 230, "He"], ["gás carbônico", 670, "CO2"]].forEach(function (p, j) {
      var cx = p[1], cy = 190, R = 150;
      el("path", { d: "M" + cx + " " + (cy + R) + " q-10 30 6 70", stroke: "#8C84B8", "stroke-width": 4, fill: "none" }, svg);
      el("circle", { cx: cx, cy: cy, r: R, fill: j ? "#FFEDEA" : "#FFF8D6", stroke: j ? "#D9402B" : "#F5C542", "stroke-width": 5 }, svg);
      el("path", { d: "M" + (cx - 10) + " " + (cy + R - 2) + " l10 16 l10 -16 Z", fill: j ? "#D9402B" : "#F5C542" }, svg);
      txt(svg, cx, 430, p[0], { "text-anchor": "middle", "font-weight": 800, "font-size": 28, fill: "#3F2FA0" });
      var ps = [];
      for (var i = 0; i < 8; i++) {
        var g = el("g", {}, svg);
        if (p[2] === "He") atomo(g, "He", false, 12);
        else { var a = atomo(g, "O", false, 13); pos(a, -24, 0); var b = atomo(g, "C", false, 14); pos(b, 0, 0); var c = atomo(g, "O", false, 13); pos(c, 24, 0); }
        var ang = sorteio(i + 10 * j) * 6.283, rr = 30 + sorteio(i * 3 + j) * 80;
        ps.push({ g: g, x: cx + rr * Math.cos(ang), y: cy + rr * Math.sin(ang), vx: Math.cos(ang * 2.3) * 55, vy: Math.sin(ang * 1.7) * 55, rot: sorteio(i + 7) * 360 });
      }
      lados.push({ cx: cx, cy: cy, R: R - (p[2] === "He" ? 16 : 40), ps: ps });
    });
    var cont = txt(svg, 450, 200, "8 = 8", { "text-anchor": "middle", "font-weight": 800, "font-size": 40, fill: "#6551D1" });
    return { lados: lados, t: 0, cont: cont };
  }, function (E, t, final) {
    var dt = Math.min(.05, Math.max(0, t - E.t)); E.t = t;
    E.lados.forEach(function (L) {
      L.ps.forEach(function (p, i) {
        if (!final) {
          p.x += p.vx * dt; p.y += p.vy * dt; p.rot += 20 * dt;
          var dx = p.x - L.cx, dy = p.y - L.cy, d = Math.sqrt(dx * dx + dy * dy);
          if (d > L.R) { var nx = dx / d, ny = dy / d, vn = p.vx * nx + p.vy * ny; p.vx -= 2 * vn * nx; p.vy -= 2 * vn * ny; p.x = L.cx + nx * L.R; p.y = L.cy + ny * L.R; }
        }
        p.g.setAttribute("transform", "translate(" + p.x.toFixed(1) + " " + p.y.toFixed(1) + ") rotate(" + p.rot.toFixed(0) + ")");
      });
    });
  });

  /* ---------- ml-mapa ---------- */
  cria("ml-mapa", function (box) {
    var svg = svgBase(box, 1100, 440);
    function no(x, y, w, tit, sub, cor) {
      var g = el("g", {}, svg);
      el("rect", { x: x - w / 2, y: y - 50, width: w, height: 100, rx: 50, fill: cor ? "#6551D1" : "#fff", stroke: "#6551D1", "stroke-width": 4 }, g);
      txt(g, x, sub ? y - 6 : y + 10, tit, { "text-anchor": "middle", "font-weight": 800, "font-size": 30, fill: cor ? "#fff" : "#3F2FA0" });
      txt(g, x, y + 30, sub, { "text-anchor": "middle", "font-weight": 600, "font-size": 24, fill: cor ? "#EFEBFF" : "#5E5A70" });
      return g;
    }
    var C = [550, 220], M = [160, 220], P = [940, 90], V = [940, 350];
    function ramo(a, b, s1, s2, yt) {
      el("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: "#C9C0F0", "stroke-width": 8, "stroke-linecap": "round" }, svg);
      var mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
      el("rect", { x: mx - 70, y: my - 22 + yt, width: 140, height: 44, rx: 22, fill: "#FFF8D6", stroke: "#F5DD6B", "stroke-width": 2 }, svg);
      txt(svg, mx, my + 10 + yt, s1, { "text-anchor": "middle", "font-weight": 800, "font-size": 26, fill: "#8A6A00" });
    }
    ramo(M, C, "÷ M", "", -40); ramo(C, P, "× 6·10²³", "", -36); ramo(C, V, "× 22,4", "", 36);
    var bola = el("circle", { r: 18, fill: "#FFD10C", stroke: "#B88A00", "stroke-width": 3 }, svg);   // por baixo dos nós
    no(M[0], M[1], 250, "massa", "(g)"); no(C[0], C[1], 230, "n", "(mol)", true);
    no(P[0], P[1], 280, "partículas", ""); no(V[0], V[1], 300, "volume de gás", "(L, nas CNTP)");
    var v1 = txt(svg, M[0], M[1] + 92, "88 g de CO₂", { "text-anchor": "middle", "font-weight": 800, "font-size": 28, fill: "#D9402B", opacity: 0 });
    var v2 = txt(svg, C[0], C[1] + 92, "2 mol", { "text-anchor": "middle", "font-weight": 800, "font-size": 28, fill: "#D9402B", opacity: 0 });
    var v3 = txt(svg, V[0], V[1] + 82, "44,8 L", { "text-anchor": "middle", "font-weight": 800, "font-size": 28, fill: "#D9402B", opacity: 0 });
    return { bola: bola, C: C, M: M, V: V, v: [v1, v2, v3] };
  }, function (E, t, final) {
    var u1 = final ? 1 : faixa(t, 1, 2.6), u2 = final ? 1 : faixa(t, 3.2, 4.8);
    var x, y;
    if (u1 < 1) { x = E.M[0] + (E.C[0] - E.M[0]) * u1; y = E.M[1]; }
    else { x = E.C[0] + (E.V[0] - E.C[0]) * u2; y = E.C[1] + (E.V[1] - E.C[1]) * u2; }
    E.bola.setAttribute("cx", x.toFixed(1)); E.bola.setAttribute("cy", y.toFixed(1));
    E.v[0].setAttribute("opacity", final || t > .4 ? 1 : 0);
    E.v[1].setAttribute("opacity", u1 >= 1 ? 1 : 0);
    E.v[2].setAttribute("opacity", u2 >= 1 ? 1 : 0);
  });

  /* ---------- ml-proust ---------- */
  cria("ml-proust", function (box) {
    var svg = svgBase(box, 640, 460);
    var X0 = 90, Y0 = 390, sx = 120, sy = 10.5;   // 1 g de H2 = 120 px; 1 g de O2 = 10,5 px
    el("path", { d: "M" + X0 + " " + Y0 + " H600 M" + X0 + " " + Y0 + " V20", stroke: "#3F2FA0", "stroke-width": 4, fill: "none" }, svg);
    for (var k = 1; k <= 4; k++) {
      el("line", { x1: X0 + k * sx, y1: Y0, x2: X0 + k * sx, y2: Y0 + 10, stroke: "#3F2FA0", "stroke-width": 3 }, svg);
      txt(svg, X0 + k * sx, Y0 + 36, String(k), { "text-anchor": "middle", "font-size": 24, "font-weight": 700, fill: "#292B2C" });
      el("line", { x1: X0 - 10, y1: Y0 - 8 * k * sy, x2: X0, y2: Y0 - 8 * k * sy, stroke: "#3F2FA0", "stroke-width": 3 }, svg);
      txt(svg, X0 - 16, Y0 - 8 * k * sy + 8, String(8 * k), { "text-anchor": "end", "font-size": 24, "font-weight": 700, fill: "#292B2C" });
    }
    txt(svg, 600, Y0 + 66, "massa de H₂ (g)", { "text-anchor": "end", "font-size": 24, "font-weight": 800, fill: "#3F2FA0" });
    txt(svg, X0 - 10, 12, "massa de O₂ (g)", { "text-anchor": "start", "font-size": 24, "font-weight": 800, fill: "#3F2FA0" });
    var reta = el("line", { x1: X0, y1: Y0, x2: X0, y2: Y0, stroke: "#6551D1", "stroke-width": 5, "stroke-linecap": "round" }, svg);
    var pts = [1, 2, 3, 4].map(function (k) { return el("circle", { cx: X0 + k * sx, cy: Y0 - 8 * k * sy, r: 11, fill: "#D9402B", stroke: "#fff", "stroke-width": 3, opacity: 0 }, svg); });
    var rot = txt(svg, X0 + 300, Y0 - 330, "O₂ ÷ H₂ = 8", { "text-anchor": "middle", "font-size": 30, "font-weight": 800, fill: "#6551D1", opacity: 0 });
    return { reta: reta, pts: pts, rot: rot, X0: X0, Y0: Y0, sx: sx, sy: sy };
  }, function (E, t, final) {
    var k = final ? 4 : Math.min(4, Math.floor(Math.max(0, t - .5) / .8));
    E.pts.forEach(function (p, i) {
      p.setAttribute("opacity", i < k ? 1 : 0);
      var r = 11 + (final || i >= k ? 0 : .8 * Math.sin(t * 3 + i));
      p.setAttribute("r", r.toFixed(1));
    });
    var u = final ? 1 : faixa(t, 3.9, 5.4), xm = 4.3;
    E.reta.setAttribute("x2", (E.X0 + xm * E.sx * u).toFixed(1));
    E.reta.setAttribute("y2", (E.Y0 - 8 * xm * E.sy * u).toFixed(1));
    E.rot.setAttribute("opacity", u >= 1 ? 1 : 0);
  });

  /* ---------- ml-dalton ---------- */
  cria("ml-dalton", function (box) {
    var svg = svgBase(box, 900, 440), linhas = [];
    [["CO", 1, 110], ["CO₂", 2, 300]].forEach(function (p) {
      var y = p[2], g = el("g", {}, svg);
      var c = atomo(g, "C", true, 34);
      var os = [];
      for (var i = 0; i < p[1]; i++) os.push(atomo(g, "O", true, 30));
      txt(svg, 40, y + 10, p[0], { "font-weight": 800, "font-size": 36, fill: "#3F2FA0" });
      el("rect", { x: 520, y: y - 26, width: 320, height: 52, rx: 14, fill: "#F1EEFD" }, svg);
      var barra = el("rect", { x: 520, y: y - 26, width: 0, height: 52, rx: 14, fill: "#D9402B" }, svg);
      var val = txt(svg, 530, y - 40, "", { "font-weight": 800, "font-size": 26, fill: "#8E2115" });
      linhas.push({ y: y, c: c, os: os, barra: barra, val: val, n: p[1] });
    });
    txt(svg, 520, 205, "oxigênio para 12 g de carbono", { "font-weight": 700, "font-size": 24, fill: "#5E5A70" });
    var raz = txt(svg, 680, 420, "16 : 32 = 1 : 2", { "text-anchor": "middle", "font-weight": 800, "font-size": 34, fill: "#6551D1", opacity: 0 });
    return { linhas: linhas, raz: raz };
  }, function (E, t, final) {
    var u = final ? 1 : faixa(t, .8, 2.6);
    E.linhas.forEach(function (L, j) {
      var v = final ? [0, 0] : treme(t, j * 2);
      pos(L.c, 230 + v[0], L.y + v[1]);
      L.os.forEach(function (o, i) {
        var lado = i === 0 ? 1 : -1, xf = 230 + lado * 60, x0 = 230 + lado * 210, w = final ? [0, 0] : treme(t, j * 2 + i + 1);
        pos(o, x0 + (xf - x0) * u + w[0], L.y + w[1]);
      });
      L.barra.setAttribute("width", (160 * L.n * u).toFixed(1));
      L.val.textContent = u > .98 ? (16 * L.n) + " g de O" : "";
    });
    E.raz.setAttribute("opacity", u > .98 ? 1 : 0);
  });

  /* ---------- ml-reacao ---------- */
  var MOL = {
    CH4: [["C", 0, 0], ["H", 0, -36], ["H", 36, 0], ["H", 0, 36], ["H", -36, 0]],
    O2: [["O", -21, 0], ["O", 21, 0]],
    CO2: [["O", -42, 0], ["C", 0, 0], ["O", 42, 0]],
    H2O: [["O", 0, -6], ["H", -28, 16], ["H", 28, 16]],
    N2: [["N", -21, 0], ["N", 21, 0]],
    H2: [["H", -15, 0], ["H", 15, 0]],
    NH3: [["N", 0, 0], ["H", -30, 18], ["H", 30, 18], ["H", 0, -34]]
  };
  var REACOES = {
    metano: { reag: [["CH4", 1, "CH₄"], ["O2", 2, "2 O₂"]], prod: [["CO2", 1, "CO₂"], ["H2O", 2, "2 H₂O"]] },
    amonia: { reag: [["N2", 1, "N₂ · 10 L"], ["H2", 3, "3 H₂ · 30 L"]], prod: [["NH3", 2, "2 NH₃ · 20 L"]] }
  };
  function arranjo(lista, x0, x1, svg) {
    var n = lista.length, w = (x1 - x0) / n, out = [];
    lista.forEach(function (sp, k) {
      var cx = x0 + w * (k + .5), q = sp[1], dy = 300 / q;
      txt(svg, cx, 392, sp[2], { "text-anchor": "middle", "font-weight": 800, "font-size": 26, fill: "#3F2FA0" });
      for (var m = 0; m < q; m++) {
        var cy = 20 + dy * (m + .5);
        MOL[sp[0]].forEach(function (a) { out.push([a[0], cx + a[1], cy + a[2]]); });
      }
    });
    return out;
  }
  cria("ml-reacao", function (box) {
    var R = REACOES[box.dataset.reacao] || REACOES.metano;
    var svg = svgBase(box, 1000, 410);
    seta(svg, 455, 545, 170);
    var A = arranjo(R.reag, 0, 440, svg), B = arranjo(R.prod, 560, 1000, svg);
    var usados = B.map(function () { return false; }), at = [];
    A.forEach(function (a, i) {
      var j = B.findIndex(function (b, k) { return !usados[k] && b[0] === a[0]; });
      usados[j] = true;
      at.push({ g: atomo(svg, a[0], true), a: a, b: B[j], f: i * 1.1, arco: (i % 2 ? -1 : 1) * (30 + (i % 3) * 14) });
    });
    return { at: at };
  }, function (E, t, final) {
    var u = final ? 1 : faixa(t, 1.4, 4.2);
    E.at.forEach(function (o) {
      var x = o.a[1] + (o.b[1] - o.a[1]) * u, y = o.a[2] + (o.b[2] - o.a[2]) * u + Math.sin(Math.PI * u) * o.arco;
      if (!final && (u === 0 || u === 1)) { var v = treme(t, o.f); x += v[0]; y += v[1]; }
      pos(o.g, x, y);
    });
  });

  /* ---------- ml-fator ---------- */
  cria("ml-fator", function (box) {
    var svg = svgBase(box, 900, 440), cols = [];
    var D = [["ZnS", 2, "0,50"], ["O₂", 3, "0,75"], ["ZnO", 2, "0,50"], ["SO₂", 2, "0,50"]];
    el("line", { x1: 40, y1: 380, x2: 860, y2: 380, stroke: "#3F2FA0", "stroke-width": 4 }, svg);
    D.forEach(function (d, i) {
      var x = 80 + i * 200;
      var r = el("rect", { x: x, y: 380, width: 140, height: 0, rx: 14, fill: i < 2 ? "#6551D1" : "#D9402B" }, svg);
      var v = txt(svg, x + 70, 370, "", { "text-anchor": "middle", "font-weight": 800, "font-size": 30, fill: "#292B2C" });
      txt(svg, x + 70, 420, d[0], { "text-anchor": "middle", "font-weight": 800, "font-size": 30, fill: "#3F2FA0" });
      cols.push({ r: r, v: v, c: d[1], f: d[2] });
    });
    var fat = txt(svg, 450, 40, "× 0,25", { "text-anchor": "middle", "font-weight": 800, "font-size": 40, fill: "#B88A00", opacity: 0 });
    return { cols: cols, fat: fat };
  }, function (E, t, final) {
    var u = final ? 1 : faixa(t, 2, 4);
    E.cols.forEach(function (c) {
      var h = 100 * c.c * (1 - .75 * u);
      c.r.setAttribute("y", (380 - h).toFixed(1)); c.r.setAttribute("height", h.toFixed(1));
      c.v.setAttribute("y", (370 - h).toFixed(1));
      c.v.textContent = u >= 1 ? c.f + " mol" : c.c + " mol";
    });
    E.fat.setAttribute("opacity", final || t > 1.2 ? 1 : 0);
  });
  /* ---------- ml-airbag ---------- */
  cria("ml-airbag", function (box) {
    var svg = svgBase(box, 760, 420), past = [];
    for (var i = 0; i < 2; i++) {
      var p = el("g", {}, svg);
      el("rect", { x: 30, y: 140 + i * 78, width: 130, height: 56, rx: 20, fill: "#E9E4FB", stroke: "#6551D1", "stroke-width": 3 }, p);
      txt(p, 95, 177 + i * 78, "NaN₃", { "text-anchor": "middle", "font-weight": 800, "font-size": 26, fill: "#3F2FA0" });
      past.push(p);
    }
    txt(svg, 95, 330, "2 mol", { "text-anchor": "middle", "font-weight": 800, "font-size": 26, fill: "#5E5A70" });
    seta(svg, 190, 280, 210);
    var saco = el("ellipse", { cx: 510, cy: 210, rx: 40, ry: 30, fill: "#FFF8D6", stroke: "#B88A00", "stroke-width": 4 }, svg);
    var mols = [];
    for (var k = 0; k < 9; k++) {
      var g = el("g", { opacity: 0 }, svg);
      pos(atomo(g, "N", false, 15), -14, 0); pos(atomo(g, "N", false, 15), 14, 0);
      var a = sorteio(k + 3) * 6.283;
      mols.push({ g: g, x: 510 + 20 * Math.cos(a), y: 210 + 14 * Math.sin(a), vx: 120 * Math.cos(a), vy: 120 * Math.sin(a), rot: sorteio(k + 9) * 180, vr: 40 * (sorteio(k + 1) - .5), k: k });
    }
    var rot = txt(svg, 510, 405, "3 mol de N₂ = 67,2 L", { "text-anchor": "middle", "font-weight": 800, "font-size": 30, fill: "#D9402B", opacity: 0 });
    return { past: past, saco: saco, mols: mols, rot: rot, t: 0 };
  }, function (E, t, final) {
    var u = final ? 1 : faixa(t, 1, 3.5), RX = 40 + 180 * u, RY = 30 + 130 * u;
    E.saco.setAttribute("rx", RX.toFixed(1)); E.saco.setAttribute("ry", RY.toFixed(1));
    E.past.forEach(function (p) { p.setAttribute("opacity", (1 - .8 * u).toFixed(2)); });
    var dt = final ? 0 : Math.min(.05, Math.max(0, t - E.t)); E.t = t;
    E.mols.forEach(function (m, i) {
      var vis = final || u > i / 10;
      m.g.setAttribute("opacity", vis ? 1 : 0);
      if (final) { var ang = i / 9 * 6.283; m.x = 510 + 120 * Math.cos(ang) * (i % 3 ? .9 : .4); m.y = 210 + 90 * Math.sin(ang) * (i % 3 ? .9 : .4); }
      else if (vis) {
        m.x += m.vx * dt; m.y += m.vy * dt; m.rot += m.vr * dt;
        var lx = Math.max(1, RX - 34), ly = Math.max(1, RY - 24), dx = (m.x - 510) / lx, dy = (m.y - 210) / ly, d = Math.sqrt(dx * dx + dy * dy);
        if (d > 1) {
          var nx = dx / d, ny = dy / d, vn = m.vx * nx + m.vy * ny;
          if (vn > 0) { m.vx -= 2 * vn * nx; m.vy -= 2 * vn * ny; }
          m.x = 510 + nx * lx; m.y = 210 + ny * ly;
        }
      }
      m.g.setAttribute("transform", "translate(" + m.x.toFixed(1) + " " + m.y.toFixed(1) + ") rotate(" + m.rot.toFixed(0) + ")");
    });
    E.rot.setAttribute("opacity", u >= 1 ? 1 : 0);
  });
})();
