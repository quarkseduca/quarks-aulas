/* Animações de Funções orgânicas, Partes 1 e 2 (Química, PISM II). Prefixo "fo-".
   Usa o motor de moléculas window.QuarksMolHc de animacoes-hidrocarbonetos.js (liste os dois em "scripts", nessa ordem).
   Regra: só se movem na tela aberta e depois que a figura aparece; os átomos vibram de leve (1 px).
   - "fo-grupo":    etano → etanol: um H sai e o grupo OH entra no lugar; o rótulo diz o que muda.
   - "fo-agua":     água → álcool → éter: um H da água vira uma cadeia R, depois os dois.
   - "fo-classe":   propan-1-ol → propan-2-ol → metilpropan-2-ol: o carbono do OH (amarelo) conta 1, 2 e 3 vizinhos carbono.
   - "fo-ligh":     etanol na água: as ligações de hidrogênio (tracejadas) entre o OH e a água se formam e se desfazem.
   - "fo-fenol":    o OH no anel aromático (fenol), num CH₂ fora do anel (álcool) e num anel sem duplas (álcool).
   - "fo-carbonila": a carbonila na ponta (propanal, aldeído) desliza para o meio (propanona, cetona).
   Com prefers-reduced-motion, cada uma mostra direto o quadro final, parado. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var Mol = window.QuarksMolHc;
  if (!Mol) return;
  var cadeia = Mol.cadeia;
  function com(m, extra) { for (var k in extra) m[k] = extra[k]; return m; }

  /* ---------- etano → etanol ---------- */
  Mol.registra("fo-grupo", function () {
    var etano = cadeia(2, [1], 330, 190, 140);
    var etanol = cadeia(2, [1], 330, 190, 140);
    delete etanol.a.H2_r;
    etanol.l = etanol.l.filter(function (l) { return l[1] !== "H2_r"; });
    etanol.a.O = ["O", 470, 190]; etanol.a.HO = ["H", 540, 190];
    etanol.l.push(["C2", "O", 1], ["O", "HO", 1]);
    return {
      w: 720, h: 380, ciclo: true, pausa: 2.8, trans: 1.8, ry: 350, rf: 28,
      est: [com(etano, { r: "etano: gás, não se mistura com a água" }), com(etanol, { r: "etanol: líquido, mistura com a água" })]
    };
  });

  /* ---------- água → álcool → éter ---------- */
  Mol.registra("fo-agua", function () {
    function m(e, d, rot) {
      var A = { O: ["O", 300, 150] }, L = [];
      A[e] = [e.charAt(0) === "R" ? "R" : "H", e.charAt(0) === "R" ? 180 : 230, 230];
      A[d] = [d.charAt(0) === "R" ? "R′" : "H", d.charAt(0) === "R" ? 420 : 370, 230];
      L.push(["O", e, 1], ["O", d, 1]);
      return { a: A, l: L, r: rot };
    }
    return {
      w: 600, h: 340, ciclo: true, pausa: 2.6, trans: 1.6, ry: 316, rf: 28,
      est: [m("H1", "H2", "água: H–O–H"), m("R1", "H2", "álcool: R–OH"), m("R1", "R2", "éter: R–O–R′")]
    };
  });

  /* ---------- primário, secundário, terciário ---------- */
  Mol.registra("fo-classe", function () {
    var x = [170, 300, 430], y = 200;
    function base() { return { C1: ["C", x[0], y], C2: ["C", x[1], y], C3: ["C", x[2], y] }; }
    var e1 = { a: base(), l: [["C1", "C2", 1], ["C2", "C3", 1], ["C1", "O", 1], ["O", "HO", 1]], hl: "C1", r: "primário: 1 carbono vizinho" };
    e1.a.O = ["O", x[0], y - 100]; e1.a.HO = ["H", x[0] + 60, y - 140];
    var e2 = { a: base(), l: [["C1", "C2", 1], ["C2", "C3", 1], ["C2", "O", 1], ["O", "HO", 1]], hl: "C2", r: "secundário: 2 carbonos vizinhos" };
    e2.a.O = ["O", x[1], y - 100]; e2.a.HO = ["H", x[1] + 60, y - 140];
    var e3 = { a: base(), l: [["C1", "C2", 1], ["C2", "C3", 1], ["C2", "C4", 1], ["C2", "O", 1], ["O", "HO", 1]], hl: "C2", r: "terciário: 3 carbonos vizinhos" };
    e3.a.O = ["O", x[1], y - 100]; e3.a.HO = ["H", x[1] + 60, y - 140]; e3.a.C4 = ["C", x[1], y + 110];
    return { w: 600, h: 400, halo: true, ciclo: true, pausa: 2.8, trans: 1.6, ry: 380, rf: 28, est: [e1, e2, e3] };
  });

  /* ---------- etanol e água: ligações de hidrogênio ---------- */
  (function () {
    var el = Mol.el;
    function monta(box) {
      if (box._lh) return box._lh;
      box.innerHTML = "";
      var svg = el("svg", { viewBox: "0 0 640 420", width: "100%", height: "100%", "aria-hidden": "true" }, box);
      var gL = el("g", {}, svg), gM = el("g", {}, svg), mols = [], pontes = [];
      function at(g, s, x, y) {
        var c = s === "O" ? ["#D62839", "#A81E2C", "#fff", 22] : s === "C" ? ["#292B2C", "#292B2C", "#fff", 22] : ["#fff", "#6551D1", "#3F2FA0", 15];
        el("circle", { cx: x, cy: y, r: c[3], fill: c[0], stroke: c[1], "stroke-width": 3 }, g);
        var t = el("text", { x: x, y: y + (s === "H" ? 6 : 8), "text-anchor": "middle", "font-family": "Bricolage Grotesque,sans-serif", "font-weight": 800, "font-size": s === "H" ? 18 : 24, fill: c[2] }, g); t.textContent = s;
      }
      function lig(g, x1, y1, x2, y2) { el("line", { x1: x1, y1: y1, x2: x2, y2: y2, stroke: "#292B2C", "stroke-width": 4 }, g); }
      /* etanol no centro: C–C–O–H */
      var ge = el("g", {}, gM);
      lig(ge, 200, 210, 280, 210); lig(ge, 280, 210, 350, 170); lig(ge, 350, 170, 410, 200);
      at(ge, "C", 200, 210); at(ge, "C", 280, 210); at(ge, "O", 350, 170); at(ge, "H", 410, 200);
      mols.push({ g: ge, f: 0 });
      /* águas em volta (O e os dois H) */
      var aguas = [[350, 60, 0], [500, 250, 1], [250, 340, 2], [540, 110, 3], [90, 120, 4], [80, 320, 5]];
      aguas.forEach(function (a) {
        var g = el("g", {}, gM); lig(g, a[0], a[1], a[0] - 32, a[1] + 26); lig(g, a[0], a[1], a[0] + 32, a[1] + 26);
        at(g, "O", a[0], a[1]); at(g, "H", a[0] - 32, a[1] + 26); at(g, "H", a[0] + 32, a[1] + 26);
        mols.push({ g: g, f: a[2] + 1 });
      });
      /* pontes: O do etanol ← H da água de cima; H do etanol → O da água da direita; entre águas */
      [[350, 148, 350 + 0, 86 + 4, 0], [425, 210, 500, 230, 1.6], [318, 337, 350, 194, 3.1], [530, 132, 508, 228, 4.4], [122, 130, 200, 190, 2.3]].forEach(function (p) {
        pontes.push({ l: el("line", { x1: p[0], y1: p[1], x2: p[2], y2: p[3], stroke: "#6551D1", "stroke-width": 4, "stroke-dasharray": "8 8", "stroke-linecap": "round", opacity: 0 }, gL), fase: p[4] });
      });
      var t = el("text", { x: 320, y: 408, "text-anchor": "middle", "font-family": "Figtree,sans-serif", "font-weight": 700, "font-size": 26, fill: "#3F2FA0" }, svg);
      t.textContent = "tracejado: ligação de hidrogênio";
      box._lh = { mols: mols, pontes: pontes };
      return box._lh;
    }
    function desenha(L, t) {
      L.mols.forEach(function (m) { m.g.setAttribute("transform", "translate(" + (1.3 * Math.sin(t * 2 + m.f)).toFixed(2) + " " + (1.3 * Math.cos(t * 1.7 + m.f * 1.4)).toFixed(2) + ")"); });
      L.pontes.forEach(function (p) { var o = .5 + .5 * Math.sin((t + p.fase) * 2 * Math.PI / 5.5); p.l.setAttribute("opacity", Math.max(0, Math.min(1, o * 1.4 - .2)).toFixed(2)); });
    }
    function prep(box) { var L = monta(box); box._vez = (box._vez || 0) + 1; return L; }
    window.QuarksAnimacoes["fo-ligh"] = {
      inicia: function (box) { desenha(prep(box), 0); },
      zera: function (box) { desenha(prep(box), 0); },
      roda: function (box) {
        var L = prep(box);
        if (Mol.reduz()) { L.pontes.forEach(function (p) { p.l.setAttribute("opacity", 1); }); return; }
        var vez = box._vez, t0 = null, ult = 0;
        function q(a) { if (box._vez !== vez) return; if (t0 === null) t0 = a; if (a - ult > 33) { ult = a; desenha(L, (a - t0) / 1000 + 1.4); } requestAnimationFrame(q); }
        requestAnimationFrame(q);
      }
    };
    document.addEventListener("DOMContentLoaded", function () {
      document.querySelectorAll('[data-anima="fo-ligh"]').forEach(function (b) { window.QuarksAnimacoes["fo-ligh"].inicia(b); });
    });
  })();

  /* ---------- fenol ou álcool ---------- */
  Mol.registra("fo-fenol", function () {
    function anel(duplas) {
      var m = Mol.anel(6, 260, 220, 105, "", false), A = {}, L = [];
      for (var k in m.a) A[k] = ["", m.a[k][1], m.a[k][2]];
      for (var i = 1; i <= 6; i++) L.push(["C" + i, "C" + (i % 6 + 1), duplas && i % 2 ? 2 : 1]);
      return { a: A, l: L };
    }
    /* C2 é o vértice de cima à direita (ângulo -60°) */
    var e1 = anel(true); e1.a.O = ["O", 350, 66]; e1.a.HO = ["H", 420, 46]; e1.l.push(["C2", "O", 1], ["O", "HO", 1]);
    e1.r = "OH no anel aromático: fenol";
    var e2 = anel(true); e2.a.CH2 = ["C", 350, 66]; e2.a.O = ["O", 460, 66]; e2.a.HO = ["H", 530, 46]; e2.l.push(["C2", "CH2", 1], ["CH2", "O", 1], ["O", "HO", 1]);
    e2.r = "OH num carbono fora do anel: álcool";
    var e3 = anel(false); e3.a.O = ["O", 350, 66]; e3.a.HO = ["H", 420, 46]; e3.l.push(["C2", "O", 1], ["O", "HO", 1]);
    e3.r = "anel sem duplas (ciclo-hexanol): álcool";
    return { w: 620, h: 420, ciclo: true, pausa: 2.8, trans: 1.8, ry: 398, rf: 28, est: [e1, e2, e3] };
  });

  /* ---------- aldeído → cetona ---------- */
  Mol.registra("fo-carbonila", function () {
    var x = [150, 290, 430], y = 220;
    /* propanal: CH3–CH2–CHO */
    var A1 = { C1: ["C", x[0], y], C2: ["C", x[1], y], C3: ["C", x[2], y],
      H1a: ["H", x[0], y - 68], H1b: ["H", x[0], y + 68], H1c: ["H", x[0] - 68, y],
      H2a: ["H", x[1], y - 68], H2b: ["H", x[1], y + 68],
      O: ["O", x[2] + 52, y - 62], H3: ["H", x[2] + 50, y + 50] };
    var L1 = [["C1", "C2", 1], ["C2", "C3", 1], ["C1", "H1a", 1], ["C1", "H1b", 1], ["C1", "H1c", 1], ["C2", "H2a", 1], ["C2", "H2b", 1], ["C3", "O", 2], ["C3", "H3", 1]];
    /* propanona: CH3–CO–CH3 (o H do C3 vira um dos H do metil, o O sobe para o meio) */
    var A2 = { C1: ["C", x[0], y], C2: ["C", x[1], y], C3: ["C", x[2], y],
      H1a: ["H", x[0], y - 68], H1b: ["H", x[0], y + 68], H1c: ["H", x[0] - 68, y],
      O: ["O", x[1], y - 90], H2a: ["H", x[2], y - 68], H2b: ["H", x[2], y + 68], H3: ["H", x[2] + 68, y] };
    var L2 = [["C1", "C2", 1], ["C2", "C3", 1], ["C1", "H1a", 1], ["C1", "H1b", 1], ["C1", "H1c", 1], ["C2", "O", 2], ["C3", "H2a", 1], ["C3", "H2b", 1], ["C3", "H3", 1]];
    return {
      w: 600, h: 400, ciclo: true, pausa: 3, trans: 2, ry: 376, rf: 28,
      est: [{ a: A1, l: L1, r: "C=O na ponta: propanal (aldeído)" }, { a: A2, l: L2, r: "C=O no meio: propanona (cetona)" }]
    };
  });
})();
