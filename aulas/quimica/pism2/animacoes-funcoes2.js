/* Animações de Funções orgânicas, Partes 3 e 4 (Química, PISM II): ácidos carboxílicos, ésteres, aminas, nitrocompostos e haletos.
   Regra: só se movem na tela aberta (.slide.ativo) e depois que a figura aparece (data-anima-passo);
   com prefers-reduced-motion, cada uma mostra o quadro final, parado.
   - fq-neutraliza  CH3COOH + NaOH: o H da carboxila vai até o OH e forma água; o Na+ fica com o ânion etanoato (toca uma vez e fica).
   - fq-ester       o éster se separa no oxigênio ligado por simples: lado da carbonila (-oato) e grupo do oxigênio (-ila);
                    data-ester="etanoato-etila" ou "propanoato-metila".
   - fq-amina       amônia, NH3: os H trocados um a um por CH3 (amina primária, secundária e terciária).
   - fq-nitro       nitrometano (grupo NO2 preso ao C pelo N) ao lado da nitroglicerina (NO2 preso pelo O): o átomo ligado ao carbono pulsa.
   - fq-spray       spray de cloreto de etila na pele: as gotas evaporam depressa e as moléculas sobem. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "Figtree,'Segoe UI',sans-serif";
  var COR = { H: ["#FFFFFF", "#D9D4EE", "#8C84B8"], O: ["#FF9A8A", "#D9402B", "#8E2115"], C: ["#8A8A96", "#2E2E36", "#1E1E24"],
              N: ["#A99BF5", "#6551D1", "#3F2FA0"], Na: ["#FFF0A0", "#FFD10C", "#B88A00"], Cl: ["#9FE0B5", "#2E8B57", "#1D5E3A"] };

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
  function sorteio(i) { var x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); }
  function gradientes() {
    if (document.getElementById("fq-defs")) return;
    var svg = el("svg", { id: "fq-defs", width: 0, height: 0, "aria-hidden": "true" });
    svg.style.position = "absolute";
    var defs = el("defs", {}, svg);
    Object.keys(COR).forEach(function (k) {
      var g = el("radialGradient", { id: "fq-" + k, cx: ".35", cy: ".3", r: ".8" }, defs);
      el("stop", { offset: "0", "stop-color": COR[k][0] }, g);
      el("stop", { offset: "1", "stop-color": COR[k][1] }, g);
    });
    document.body.appendChild(svg);
  }
  function atomo(pai, elem, r, rotulo) {
    var g = el("g", {}, pai);
    el("circle", { r: r, fill: "url(#fq-" + elem + ")", stroke: COR[elem][2], "stroke-width": 2 }, g);
    if (rotulo !== false) {
      var s = rotulo || elem;
      txt(g, 0, r * 0.36, s, { "text-anchor": "middle", "font-weight": 800, "font-size": Math.round(r * (s.length > 1 ? 0.78 : 1.0)),
                              fill: elem === "H" || elem === "Na" ? "#3F2FA0" : "#fff" });
    }
    return g;
  }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 " + w + " " + h, "aria-hidden": "true" }, box);
    svg.style.cssText = "display:block;width:100%;height:100%;overflow:visible";
    return svg;
  }
  function pos(g, x, y) { g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")"); }
  function liga(pai, x1, y1, x2, y2, larg) {
    return el("line", { x1: x1, y1: y1, x2: x2, y2: y2, stroke: "#292B2C", "stroke-width": larg || 5, "stroke-linecap": "round" }, pai);
  }

  /* Motor comum: monta(box) devolve o estado; desenha(E, t, final) põe o quadro do instante t (s). */
  function cria(nome, monta, desenha) {
    function prepara(box) { gradientes(); var E = box._fq = monta(box); E.vez = 0; desenha(E, 0, false); return E; }
    window.QuarksAnimacoes[nome] = {
      inicia: prepara,
      zera: function (box) { if (box._fq) box._fq.vez = -1; prepara(box); },
      roda: function (box) {
        if (box._fq) box._fq.vez = -1;
        var E = prepara(box), slide = box.closest(".slide");
        if (parado()) { desenha(E, 0, true); return; }
        var t0 = null, ultimo = 0, pausa = 0;
        function quadro(agora) {
          if (box._fq !== E || E.vez !== 0) return;
          if (slide && !slide.classList.contains("ativo")) { t0 = null; requestAnimationFrame(quadro); return; }
          if (t0 === null) t0 = agora - pausa;
          if (agora - ultimo > 33) { ultimo = agora; pausa = agora - t0; desenha(E, pausa / 1000, false); }
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      }
    };
  }

  /* ---------- fq-neutraliza ---------- */
  cria("fq-neutraliza", function (box) {
    var svg = svgBase(box, 1140, 330), E = { svg: svg };
    var acido = el("g", {}, svg);
    E.acido = acido;
    var C1 = [90, 170], C2 = [190, 170], Od = [190, 80], Os = [280, 200];
    liga(acido, C1[0], C1[1], C2[0], C2[1]);
    liga(acido, C2[0] - 6, C2[1], Od[0] - 6, Od[1]); liga(acido, C2[0] + 6, C2[1], Od[0] + 6, Od[1]);
    liga(acido, C2[0], C2[1], Os[0], Os[1]);
    pos(atomo(acido, "C", 30, "CH₃"), C1[0], C1[1]);
    pos(atomo(acido, "C", 26), C2[0], C2[1]);
    pos(atomo(acido, "O", 26), Od[0], Od[1]);
    pos(atomo(acido, "O", 26), Os[0], Os[1]);
    E.Os = Os;
    E.ligH = liga(svg, Os[0], Os[1], Os[0] + 66, Os[1] - 22);
    svg.insertBefore(E.ligH, acido);
    E.H = atomo(svg, "H", 20);
    E.H0 = [Os[0] + 66, Os[1] - 22];
    E.mais = txt(svg, 430, 185, "+", { "text-anchor": "middle", "font-weight": 800, "font-size": 56, fill: "#6551D1" });
    E.Na = atomo(svg, "Na", 30);
    E.Na0 = [560, 170];
    var OH = el("g", {}, svg); E.OH = OH;
    E.OHx = [760, 170];
    E.OHlig = liga(OH, 0, 0, 62, -26);
    pos(atomo(OH, "O", 28), 0, 0);
    E.Hb = atomo(OH, "H", 20); pos(E.Hb, 62, -26);
    E.cargaNa = txt(svg, 0, 0, "+", { "font-weight": 800, "font-size": 32, fill: "#B88A00" });
    E.cargaOH = txt(svg, 0, 0, "−", { "font-weight": 800, "font-size": 36, fill: "#8E2115" });
    E.cargaAn = txt(svg, 0, 0, "−", { "font-weight": 800, "font-size": 36, fill: "#8E2115" });
    E.lsal = txt(svg, 230, 310, "sal: etanoato de sódio", { "text-anchor": "middle", "font-weight": 800, "font-size": 30, fill: "#3F2FA0" });
    E.lagua = txt(svg, 920, 310, "água", { "text-anchor": "middle", "font-weight": 800, "font-size": 30, fill: "#8E2115" });
    E.lini1 = txt(svg, 190, 300, "ácido etanoico", { "text-anchor": "middle", "font-weight": 700, "font-size": 26, fill: "#5E5A70" });
    E.lini2 = txt(svg, 680, 300, "hidróxido de sódio", { "text-anchor": "middle", "font-weight": 700, "font-size": 26, fill: "#5E5A70" });
    return E;
  }, function (E, t, final) {
    var T = final ? 9 : t;
    var u = suave((T - 1) / 2.4), v = suave((T - 2.2) / 2.2), w = suave((T - 4.6) / 1);
    var ox = E.OHx[0] + 140 * v;
    pos(E.OH, ox, E.OHx[1]);
    // o H sai do O da carboxila e vai até o O do OH (forma a água à direita)
    var dest = [E.OHx[0] + 140 - 50, E.OHx[1] + 46];
    var hx = E.H0[0] + (dest[0] - E.H0[0]) * u, hy = E.H0[1] + (dest[1] - E.H0[1]) * u - Math.sin(u * Math.PI) * 70;
    pos(E.H, hx, hy);
    E.ligH.setAttribute("opacity", Math.max(0, 1 - u * 3));
    // o Na+ vai até o ânion
    var vib = final ? 0 : Math.sin(t * 2.1) * 1.2;
    var nx = E.Na0[0] + (E.Os[0] + 86 - E.Na0[0]) * v, ny = E.Na0[1] + (E.Os[1] + 26 - E.Na0[1]) * v;
    pos(E.Na, nx, ny + vib);
    E.cargaNa.setAttribute("x", nx + 26); E.cargaNa.setAttribute("y", ny - 22);
    E.cargaOH.setAttribute("x", ox + 26); E.cargaOH.setAttribute("y", E.OHx[1] - 28);
    E.cargaOH.setAttribute("opacity", 1 - u);
    E.cargaAn.setAttribute("x", E.Os[0] + 22); E.cargaAn.setAttribute("y", E.Os[1] - 28);
    E.cargaAn.setAttribute("opacity", u);
    E.mais.setAttribute("opacity", 1 - w * 0.0);
    E.lsal.setAttribute("opacity", w); E.lagua.setAttribute("opacity", w);
    E.lini1.setAttribute("opacity", 1 - w); E.lini2.setAttribute("opacity", 1 - w);
    pos(E.acido, 0, vib * 0.6);
  });

  /* ---------- fq-ester ---------- */
  var ESTERES = {
    "etanoato-etila": { esq: 2, dir: 2, nomes: ["etanoato", "de etila"] },
    "propanoato-metila": { esq: 3, dir: 1, nomes: ["propanoato", "de metila"] }
  };
  cria("fq-ester", function (box) {
    var tipo = ESTERES[box.getAttribute("data-ester")] || ESTERES["etanoato-etila"];
    var W = 860, H = 380;
    var svg = svgBase(box, W, H), E = { svg: svg };
    var L = 92, dx = L * Math.cos(Math.PI / 6), dy = L * Math.sin(Math.PI / 6);
    var n = tipo.esq + 1 + tipo.dir;  // carbonos da esquerda, o O, carbonos da direita
    var larg = (n - 1) * dx, x0 = (W - larg) / 2, yb = 230;
    var P = [], ic = tipo.esq - 1, io = tipo.esq, i;
    for (i = 0; i < n; i++) P.push([x0 + i * dx, ((ic - i) % 2 === 0) ? yb - dy : yb]);
    var esq = el("g", {}, svg), dir = el("g", {}, svg);
    E.esq = esq; E.dir = dir;
    function seg(g, a, b, cortaA, cortaB) {
      var ux = b[0] - a[0], uy = b[1] - a[1], d = Math.hypot(ux, uy); ux /= d; uy /= d;
      liga(g, a[0] + ux * cortaA, a[1] + uy * cortaA, b[0] - ux * cortaB, b[1] - uy * cortaB, 5);
    }
    for (i = 0; i < tipo.esq - 1; i++) seg(esq, P[i], P[i + 1], 0, 0);
    seg(esq, P[ic], P[io], 0, 24);
    var Oc = [P[ic][0], P[ic][1] - L];
    liga(esq, P[ic][0] - 7, P[ic][1], Oc[0] - 7, Oc[1] + 24, 5); liga(esq, P[ic][0] + 7, P[ic][1], Oc[0] + 7, Oc[1] + 24, 5);
    txt(esq, Oc[0], Oc[1] + 13, "O", { "text-anchor": "middle", "font-weight": 800, "font-size": 40, fill: "#D9402B" });
    txt(esq, P[io][0], P[io][1] + 14, "O", { "text-anchor": "middle", "font-weight": 800, "font-size": 40, fill: "#D9402B" });
    seg(dir, P[io], P[io + 1], 24, 0);
    for (i = io + 1; i < n - 1; i++) seg(dir, P[i], P[i + 1], 0, 0);
    E.pontos = [];
    for (i = 0; i < tipo.esq; i++) E.pontos.push(el("circle", { cx: P[i][0], cy: P[i][1], r: 9, fill: "#FFD10C", stroke: "#B88A00", "stroke-width": 2 }, esq));
    for (i = io + 1; i < n; i++) E.pontos.push(el("circle", { cx: P[i][0], cy: P[i][1], r: 9, fill: "#C7BEF3", stroke: "#6551D1", "stroke-width": 2 }, dir));
    var xc = (P[io][0] + P[io + 1][0]) / 2 + 6;
    E.corte = el("line", { x1: xc - 14, y1: 40, x2: xc + 14, y2: 290, stroke: "#6551D1", "stroke-width": 4, "stroke-dasharray": "14 10", "stroke-linecap": "round" }, svg);
    var me = (P[0][0] + P[io][0]) / 2 - 30, md = (P[io + 1][0] + P[n - 1][0]) / 2 + 40;
    var at = { "text-anchor": "middle", "font-weight": 800, "font-size": 40, fill: "#3F2FA0", "font-family": "Bricolage Grotesque,sans-serif" };
    E.lE = txt(svg, me, 322, tipo.nomes[0], at);
    E.lD = txt(svg, md, 322, tipo.nomes[1], at);
    var at2 = { "text-anchor": "middle", "font-weight": 600, "font-size": 22, fill: "#5E5A70" };
    E.sE = txt(svg, me, 360, tipo.esq + " C · lado da carbonila", at2);
    E.sD = txt(svg, md, 360, tipo.dir + " C · preso ao O", at2);
    return E;
  }, function (E, t, final) {
    var c = final ? 4 : t % 9;
    var a = final ? 1 : (c < 1.2 ? 0 : c < 2.6 ? suave((c - 1.2) / 1.4) : c < 7 ? 1 : 1 - suave((c - 7) / 1.6));
    var leg = final ? 1 : (c < 2.4 ? 0 : c < 3.2 ? (c - 2.4) / .8 : c < 7 ? 1 : 1 - suave((c - 7) / .8));
    pos(E.esq, -36 * a, 0);
    pos(E.dir, 46 * a, 0);
    E.corte.setAttribute("opacity", a);
    [E.lE, E.lD, E.sE, E.sD].forEach(function (x) { x.setAttribute("opacity", leg); });
    var p = final ? 1 : .75 + .25 * Math.sin(t * 1.3);
    E.pontos.forEach(function (q) { q.setAttribute("opacity", leg * p); });
  });

  /* ---------- fq-amina ---------- */
  cria("fq-amina", function (box) {
    var svg = svgBase(box, 640, 440), E = { svg: svg };
    var N0 = [320, 220];
    var dirs = [[-130, 76], [130, 76], [0, -140]];
    E.H = []; E.C = [];
    dirs.forEach(function (d) { liga(svg, N0[0], N0[1], N0[0] + d[0], N0[1] + d[1], 6); });
    E.N = atomo(svg, "N", 40); pos(E.N, N0[0], N0[1]);
    dirs.forEach(function (d) {
      var h = atomo(svg, "H", 24); E.H.push(h);
      var c = atomo(svg, "C", 34, "CH₃"); E.C.push(c);
    });
    E.dirs = dirs; E.N0 = N0;
    E.rot = txt(svg, 320, 425, "", { "text-anchor": "middle", "font-weight": 800, "font-size": 38, fill: "#3F2FA0", "font-family": "Bricolage Grotesque,sans-serif" });
    E.form = txt(svg, 520, 60, "", { "text-anchor": "middle", "font-weight": 700, "font-size": 32, fill: "#292B2C" });
    return E;
  }, function (E, t, final) {
    var c = final ? 8 : t % 11;
    var fase = final ? 3 : c < 2.2 ? 0 : c < 4.4 ? 1 : c < 6.6 ? 2 : c < 10 ? 3 : 0;
    var nomes = ["amônia", "amina primária", "amina secundária", "amina terciária"];
    var forms = ["NH₃", "CH₃–NH₂", "(CH₃)₂NH", "(CH₃)₃N"];
    for (var i = 0; i < 3; i++) {
      var k = 0;
      if (i < fase) k = final ? 1 : Math.min(1, Math.max(0, (c - 2.2 * (i + 1)) / .6));
      E.H[i].setAttribute("opacity", 1 - k);
      E.C[i].setAttribute("opacity", k);
      var d = E.dirs[i], vib = final ? 0 : Math.sin(t * 2 + i * 2) * 1.5;
      pos(E.C[i], E.N0[0] + d[0] * 1.08 + vib, E.N0[1] + d[1] * 1.08);
      pos(E.H[i], E.N0[0] + d[0] + vib, E.N0[1] + d[1]);
    }
    E.rot.textContent = nomes[fase];
    E.form.textContent = forms[fase];
  });

  /* ---------- fq-nitro ---------- */
  cria("fq-nitro", function (box) {
    var svg = svgBase(box, 1000, 400), E = { svg: svg, aneis: [] };
    function grupo(x, viaO, titulo, sub, cor) {
      var g = el("g", {}, svg);
      var C = [x, 230], A = viaO ? [x + 110, 230] : null;
      var N = viaO ? [x + 220, 230] : [x + 120, 230];
      var O1 = [N[0] + 80, N[1] - 70], O2 = [N[0] + 80, N[1] + 70];
      liga(g, C[0], C[1], (A || N)[0], (A || N)[1], 6);
      if (A) liga(g, A[0], A[1], N[0], N[1], 6);
      liga(g, N[0] - 4, N[1] - 5, O1[0] - 4, O1[1] - 5, 6); liga(g, N[0] + 5, N[1] + 5, O1[0] + 5, O1[1] + 5, 6);
      liga(g, N[0], N[1], O2[0], O2[1], 6);
      var lig = A || N;
      E.aneis.push(el("circle", { cx: lig[0], cy: lig[1], r: 50, fill: "none", stroke: cor, "stroke-width": 6 }, g));
      pos(atomo(g, "C", 34, "C"), C[0], C[1]);
      if (A) pos(atomo(g, "O", 32), A[0], A[1]);
      pos(atomo(g, "N", 32), N[0], N[1]);
      pos(atomo(g, "O", 30), O1[0], O1[1]);
      pos(atomo(g, "O", 30), O2[0], O2[1]);
      var xm = viaO ? x + 150 : x + 100;
      txt(g, xm, 70, titulo, { "text-anchor": "middle", "font-weight": 800, "font-size": 32, fill: cor, "font-family": "Bricolage Grotesque,sans-serif" });
      txt(g, xm, 385, sub, { "text-anchor": "middle", "font-weight": 700, "font-size": 24, fill: "#5E5A70" });
      return g;
    }
    E.g1 = grupo(70, false, "nitrocomposto", "C ligado ao N: C–NO₂", "#3F2FA0");
    E.g2 = grupo(580, true, "não é nitro", "C ligado ao O: C–O–NO₂", "#B04A2A");
    return E;
  }, function (E, t, final) {
    var f = t * 2 * Math.PI / 5;
    E.aneis[0].setAttribute("opacity", final ? 1 : .55 + .45 * (0.5 + 0.5 * Math.sin(f)));
    E.aneis[1].setAttribute("opacity", final ? 1 : .55 + .45 * (0.5 + 0.5 * Math.sin(f + Math.PI)));
    var v = final ? 0 : Math.sin(t * 1.7) * 1.2;
    pos(E.g1, 0, v); pos(E.g2, 0, -v);
  });

  /* ---------- fq-spray ---------- */
  cria("fq-spray", function (box) {
    var svg = svgBase(box, 640, 440), E = { svg: svg, mol: [] };
    el("path", { d: "M20 380 Q320 350 620 380 V440 H20 Z", fill: "#F3D2B8", stroke: "#D9A27E", "stroke-width": 3 }, svg);
    txt(svg, 560, 425, "pele", { "text-anchor": "middle", "font-weight": 700, "font-size": 24, fill: "#8A5A3C" });
    var lata = el("g", {}, svg);
    el("rect", { x: 30, y: 60, width: 70, height: 150, rx: 18, fill: "#C7BEF3", stroke: "#6551D1", "stroke-width": 3 }, lata);
    el("rect", { x: 48, y: 40, width: 34, height: 26, rx: 6, fill: "#6551D1" }, lata);
    lata.setAttribute("transform", "rotate(30 65 135)");
    for (var i = 0; i < 14; i++) {
      var g = el("g", {}, svg);
      pos(atomo(g, "C", 9, false), -12, 0);
      pos(atomo(g, "C", 9, false), 4, -6);
      pos(atomo(g, "Cl", 11, false), 20, 2);
      E.mol.push({ g: g, x: 170 + sorteio(i) * 400, fase: sorteio(i + 7) * 6, v: 40 + sorteio(i + 3) * 25 });
    }
    E.gotas = [];
    for (i = 0; i < 6; i++) E.gotas.push(el("ellipse", { cx: 200 + i * 60, cy: 372, rx: 18, ry: 7, fill: "#B9E3C9", stroke: "#2E8B57", "stroke-width": 2 }, svg));
    return E;
  }, function (E, t, final) {
    E.mol.forEach(function (m, i) {
      var c = final ? 2 + (i % 4) : (t + m.fase) % 6;
      pos(m.g, m.x + Math.sin((t + i) * 0.9) * 10, 360 - c * m.v);
      m.g.setAttribute("opacity", final ? .9 : Math.max(0, Math.min(1, c / .4)) * Math.max(0, 1 - c / 6));
    });
    E.gotas.forEach(function (g, i) {
      var c = final ? 1 : (t * 0.8 + i * 0.7) % 5;
      var s = c < 0.4 ? c / 0.4 : Math.max(0, 1 - (c - 0.4) / 3);
      g.setAttribute("rx", (18 * s).toFixed(1)); g.setAttribute("ry", (7 * s).toFixed(1));
    });
  });
})();
