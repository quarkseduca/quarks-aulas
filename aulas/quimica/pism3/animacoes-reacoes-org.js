/* Animações de Reações orgânicas e Reações orgânicas no cotidiano (Química, PISM III).
   Regra: só se movem na tela aberta (.slide.ativo) e depois que a figura aparece (data-anima-passo);
   com prefers-reduced-motion, cada uma mostra o quadro final, parado.
   - ro-troca     substituição: um H sai e outro átomo ou grupo entra no lugar; data-modo="metano" (Cl₂, sob luz)
                  ou "benzeno" (o grupo que entra muda a cada volta: Cl, NO₂, SO₃H, CH₃). Ciclo de 7 s.
   - ro-bromo     teste do bromo: dois tubos castanhos; só o do alceno (ciclo-hexeno) perde a cor. Toca uma vez e fica.
   - ro-adicao    adição: a segunda ligação da dupla se abre e cada carbono recebe um átomo; data-modo="eteno"
                  (H₂, os dois H iguais) ou "propeno" (HBr: o H vai para o CH₂, o Br para o CH, regra de Markovnikov).
   - ro-oxida     escada do Nox do carbono: etanol (−1) → etanal (+1) → ácido etanoico (+3) → CO₂ (+4). Toca uma vez e fica.
   - ro-ester     esterificação: o OH do ácido e o H do álcool saem juntos como água; o O do álcool (marcado) fica no éster.
   - ro-triester  um triglicerídeo se parte em três: data-modo="sabao" (3 NaOH → 3 sais e glicerol)
                  ou "biodiesel" (3 metanol → 3 ésteres metílicos e glicerol). Toca uma vez e fica.
   - ro-empilha   cadeias com dobra cis (óleo, desarrumadas) recebem H₂, ficam retas e se empilham (gordura). Toca uma vez e fica.
   - ro-bafometro o ar soprado passa no tubo: a faixa verde (Cr³⁺) avança sobre o laranja (dicromato). Toca uma vez e fica.
   - ro-micela    moléculas de sabão cercam a gota de gordura: caudas para dentro, pontas para a água. Toca uma vez e fica. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "Figtree,'Segoe UI',sans-serif";
  var ROXO = "#6551D1", ROXO_T = "#3F2FA0", CARVAO = "#292B2C", VERM = "#D9402B", AMAR = "#FFD10C", CINZA = "#5E5A70", VERDE = "#2E8B57";

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-family": FONTE, "font-weight": 800, "text-anchor": "middle" }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function parado() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; }
  function sorteio(i) { var x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 " + w + " " + h, "aria-hidden": "true" }, box);
    svg.style.cssText = "display:block;width:100%;height:100%;overflow:visible";
    return svg;
  }
  function pos(g, x, y) { g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")"); }
  function liga(pai, x1, y1, x2, y2, larg, cor) {
    return el("line", { x1: x1, y1: y1, x2: x2, y2: y2, stroke: cor || CARVAO, "stroke-width": larg || 5, "stroke-linecap": "round" }, pai);
  }
  /* bolinha com o símbolo do átomo ou do grupo */
  function bola(pai, r, rot, fundo, borda, corTxt) {
    var g = el("g", {}, pai);
    el("circle", { r: r, fill: fundo, stroke: borda, "stroke-width": 3 }, g);
    txt(g, 0, r * 0.36, rot, { "font-size": Math.round(r * (rot.length > 2 ? 0.62 : rot.length > 1 ? 0.8 : 1.0)), fill: corTxt || "#fff" });
    return g;
  }
  var ESTILO = {
    C: ["#2E2E36", "#1E1E24", "#fff"], H: ["#FFFFFF", "#8C84B8", ROXO_T], Cl: ["#9FE0B5", "#1D5E3A", "#14432A"],
    Br: ["#C9623E", "#7A2E14", "#fff"], O: ["#FF9A8A", "#8E2115", "#fff"], X: [AMAR, "#B88A00", CARVAO]
  };
  function atomo(pai, tipo, r, rot) { var s = ESTILO[tipo] || ESTILO.X; return bola(pai, r, rot || tipo, s[0], s[1], s[2]); }

  /* Motor comum: monta(box) devolve o estado; desenha(E, t, final) põe o quadro do instante t (s). */
  function cria(nome, monta, desenha) {
    function prepara(box) { var E = box._ro = monta(box); E.vez = 0; desenha(E, 0, false); return E; }
    window.QuarksAnimacoes[nome] = {
      inicia: prepara,
      zera: function (box) { if (box._ro) box._ro.vez = -1; prepara(box); },
      roda: function (box) {
        if (box._ro) box._ro.vez = -1;
        var E = prepara(box), slide = box.closest(".slide");
        if (parado()) { desenha(E, 0, true); return; }
        var t0 = null, ultimo = 0, pausa = 0;
        function quadro(agora) {
          if (box._ro !== E || E.vez !== 0) return;
          if (slide && !slide.classList.contains("ativo")) { t0 = null; requestAnimationFrame(quadro); return; }
          if (t0 === null) t0 = agora - pausa;
          if (agora - ultimo > 33) { ultimo = agora; pausa = agora - t0; desenha(E, pausa / 1000, false); }
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      }
    };
  }

  /* ---------- ro-troca ---------- */
  var GRUPOS = [
    { rot: "Cl", tipo: "Cl", sai: "HCl", nome: "halogenação" },
    { rot: "NO₂", tipo: "X", sai: "H₂O", nome: "nitração" },
    { rot: "SO₃H", tipo: "X", sai: "H₂O", nome: "sulfonação" },
    { rot: "CH₃", tipo: "C", sai: "HCl", nome: "alquilação" }
  ];
  cria("ro-troca", function (box) {
    var modo = box.getAttribute("data-modo") || "metano";
    var W = 900, H = 420, svg = svgBase(box, W, H), E = { svg: svg, modo: modo };
    var cx = 300, cy = 185, mol = el("g", {}, svg);
    E.mol = mol;
    var saiPos;
    if (modo === "benzeno") {
      var R = 96, P = [];
      for (var i = 0; i < 6; i++) { var a = Math.PI / 6 + i * Math.PI / 3; P.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]); }
      var hex = el("polygon", { points: P.map(function (p) { return p.join(","); }).join(" "), fill: "#F1EEFD", stroke: CARVAO, "stroke-width": 6, "stroke-linejoin": "round" }, mol);
      el("circle", { cx: cx, cy: cy, r: R * 0.58, fill: "none", stroke: ROXO, "stroke-width": 5 }, mol);
      E.ligH = [];
      for (i = 0; i < 6; i++) {
        var u = [(P[i][0] - cx) / R, (P[i][1] - cy) / R], fim = [P[i][0] + u[0] * 62, P[i][1] + u[1] * 62];
        var lg = liga(mol, P[i][0], P[i][1], fim[0], fim[1], 5);
        if (i === 5) { E.lig = lg; saiPos = fim; }
        else pos(atomo(mol, "H", 22), fim[0], fim[1]);
      }
      hex.parentNode.appendChild(hex.parentNode.removeChild(hex)); // o anel por cima das ligações
      mol.insertBefore(hex, mol.firstChild);
    } else {
      var dirs = [[0, -1], [-1, 0], [0, 1], [1, 0]];
      dirs.forEach(function (d, k) {
        var fim = [cx + d[0] * 110, cy + d[1] * 110];
        var lg = liga(mol, cx, cy, fim[0], fim[1], 6);
        if (k === 3) { E.lig = lg; saiPos = fim; }
        else pos(atomo(mol, "H", 30), fim[0], fim[1]);
      });
      pos(atomo(mol, "C", 40), cx, cy);
    }
    E.saiPos = saiPos;
    E.H = atomo(svg, "H", modo === "benzeno" ? 22 : 30);
    E.novo = el("g", {}, svg);
    E.rotNovo = null;
    E.nome = txt(svg, cx, 412, "", { "font-size": 30, fill: ROXO_T });
    E.saiTxt = txt(svg, 760, 405, "", { "font-size": 30, fill: VERM });
    E.legenda = txt(svg, 760, 22, modo === "benzeno" ? "o anel fica" : "luz", { "font-size": 28, fill: CINZA, "font-weight": 700 });
    E.grupoIdx = -1;
    return E;
  }, function (E, t, final) {
    var ciclo = 7, volta = final ? 0 : Math.floor(t / ciclo), c = final ? 4.5 : t % ciclo;
    var g = E.modo === "benzeno" ? GRUPOS[volta % 4] : GRUPOS[0];
    if (E.grupoIdx !== volta) {
      E.grupoIdx = volta;
      E.novo.innerHTML = "";
      var s = ESTILO[g.tipo];
      bola(E.novo, E.modo === "benzeno" ? 34 : 34, g.rot, s[0], s[1], s[2]);
      E.nome.textContent = E.modo === "benzeno" ? g.nome : "halogenação";
      E.saiTxt.textContent = "+ " + g.sai;
    }
    var u = suave((c - 1) / 2), f = c < 5.6 ? 1 : 1 - suave((c - 5.6) / 1.2);
    // H sai para a direita e para baixo; o novo grupo chega de cima
    var sx = E.saiPos[0], sy = E.saiPos[1];
    pos(E.H, sx + (760 - sx) * u, sy + (330 - sy) * u);
    E.H.setAttribute("opacity", f);
    var nx = 760 + (sx - 760) * u, ny = 60 + (sy - 60) * u;
    pos(E.novo, nx, ny);
    E.novo.setAttribute("opacity", f);
    E.lig.setAttribute("opacity", 1);
    var leg = suave((c - 2.6) / 0.8) * f;
    E.nome.setAttribute("opacity", leg);
    E.saiTxt.setAttribute("opacity", leg);
    var vib = final ? 0 : Math.sin(t * 2.3) * 1.2;
    pos(E.mol, 0, vib);
  });

  /* ---------- ro-bromo ---------- */
  cria("ro-bromo", function (box) {
    var W = 760, H = 460, svg = svgBase(box, W, H), E = { svg: svg, liq: [], gotas: [] };
    [[200, "ciclo-hexano", "alcano"], [560, "ciclo-hexeno", "alceno"]].forEach(function (d, k) {
      var x = d[0], g = el("g", {}, svg);
      E.liq.push(el("rect", { x: x - 60, y: 190, width: 120, height: 170, rx: 0, fill: "#C9623E" }, g));
      el("path", { d: "M" + (x - 62) + " 60 V330 a62 62 0 0 0 124 0 V60", fill: "none", stroke: CARVAO, "stroke-width": 6, "stroke-linejoin": "round" }, g);
      var clip = el("clipPath", { id: "ro-tubo-" + k + "-" + Math.round(Math.random() * 1e6) }, svg);
      el("path", { d: "M" + (x - 59) + " 60 V330 a59 59 0 0 0 118 0 V60 Z" }, clip);
      E.liq[k].setAttribute("clip-path", "url(#" + clip.getAttribute("id") + ")");
      E.liq[k].setAttribute("height", 240);
      txt(svg, x, 428, d[1], { "font-size": 32, fill: ROXO_T });
      txt(svg, x, 458, d[2], { "font-size": 24, fill: CINZA, "font-weight": 700 });
    });
    E.res = txt(svg, 560, 36, "descorou", { "font-size": 32, fill: ROXO });
    E.res2 = txt(svg, 200, 36, "a cor fica", { "font-size": 32, fill: "#7A2E14" });
    return E;
  }, function (E, t, final) {
    var u = final ? 1 : suave((t - 1.2) / 3);
    // tubo da direita: castanho → quase incolor
    var r = Math.round(201 + (238 - 201) * u), g = Math.round(98 + (234 - 98) * u), b = Math.round(62 + (250 - 62) * u);
    E.liq[1].setAttribute("fill", "rgb(" + r + "," + g + "," + b + ")");
    var leg = final ? 1 : suave((t - 3.6) / 0.8);
    E.res.setAttribute("opacity", leg);
    E.res2.setAttribute("opacity", leg);
  });

  /* ---------- ro-adicao ---------- */
  cria("ro-adicao", function (box) {
    var modo = box.getAttribute("data-modo") || "eteno";
    var W = 900, H = 420, svg = svgBase(box, W, H), E = { svg: svg, modo: modo };
    var C1 = [330, 230], C2 = [520, 230];
    E.C1 = C1; E.C2 = C2;
    var mol = el("g", {}, svg); E.mol = mol;
    liga(mol, C1[0], C1[1] + 9, C2[0], C2[1] + 9, 6);
    E.pi = liga(mol, C1[0], C1[1] - 9, C2[0], C2[1] - 9, 6, ROXO);
    if (modo === "propeno") {
      // CH2 (2 H) = CH – CH3
      liga(mol, C1[0], C1[1], C1[0] - 70, C1[1] + 70, 5); pos(atomo(mol, "H", 24), C1[0] - 70, C1[1] + 70);
      liga(mol, C1[0], C1[1], C1[0] - 90, C1[1], 5); pos(atomo(mol, "H", 24), C1[0] - 90, C1[1]);
      liga(mol, C2[0], C2[1], C2[0] + 70, C2[1] + 70, 5); pos(atomo(mol, "H", 24), C2[0] + 70, C2[1] + 70);
      liga(mol, C2[0], C2[1], C2[0] + 110, C2[1], 5); pos(atomo(mol, "C", 32, "CH₃"), C2[0] + 110, C2[1]);
      txt(svg, C1[0] - 40, C1[1] + 118, "2 H", { "font-size": 26, fill: ROXO_T });
      txt(svg, C2[0] + 40, C2[1] + 118, "1 H", { "font-size": 26, fill: ROXO_T });
    } else {
      [[-90, 0], [-60, 70]].forEach(function (d) { var f = [C1[0] + d[0], C1[1] + d[1]]; liga(mol, C1[0], C1[1], f[0], f[1], 5); pos(atomo(mol, "H", 24), f[0], f[1]); });
      [[90, 0], [60, 70]].forEach(function (d) { var f = [C2[0] + d[0], C2[1] + d[1]]; liga(mol, C2[0], C2[1], f[0], f[1], 5); pos(atomo(mol, "H", 24), f[0], f[1]); });
    }
    pos(atomo(mol, "C", 32), C1[0], C1[1]);
    pos(atomo(mol, "C", 32), C2[0], C2[1]);
    // os dois átomos que chegam: de cima
    E.ligA = liga(svg, 0, 0, 0, 0, 5); E.ligB = liga(svg, 0, 0, 0, 0, 5);
    svg.insertBefore(E.ligA, mol); svg.insertBefore(E.ligB, mol);
    E.ligAB = liga(svg, 0, 0, 0, 0, 5, ROXO);
    E.A = atomo(svg, "H", 24);
    E.B = modo === "propeno" ? atomo(svg, "Br", 30) : atomo(svg, "H", 24);
    E.reag = txt(svg, 425, 40, modo === "propeno" ? "HBr" : "H₂", { "font-size": 30, fill: ROXO_T });
    E.prod = txt(svg, 425, 412, modo === "propeno" ? "CH₃–CHBr–CH₃" : "CH₃–CH₃", { "font-size": 32, fill: ROXO_T });
    return E;
  }, function (E, t, final) {
    var T = final ? 8 : t;
    var u = suave((T - 0.8) / 2), v = suave((T - 2.8) / 1.8), w = final ? 1 : suave((T - 4.8) / 0.8);
    E.pi.setAttribute("opacity", 1 - v);
    // as duas metades juntas no alto, depois cada uma desce para o seu carbono
    var A0 = [395, 70], B0 = [455, 70];
    var Af = [E.C1[0], E.C1[1] - 80], Bf = [E.C2[0], E.C2[1] - 80];
    var ax = A0[0] + (Af[0] - A0[0]) * v, ay = A0[1] + (Af[1] - A0[1]) * v + 30 * u * (1 - v);
    var bx = B0[0] + (Bf[0] - B0[0]) * v, by = B0[1] + (Bf[1] - B0[1]) * v + 30 * u * (1 - v);
    pos(E.A, ax, ay); pos(E.B, bx, by);
    [E.A, E.B].forEach(function (g) { g.setAttribute("opacity", Math.max(.0001, u)); });
    E.ligAB.setAttribute("x1", ax); E.ligAB.setAttribute("y1", ay); E.ligAB.setAttribute("x2", bx); E.ligAB.setAttribute("y2", by);
    E.ligAB.setAttribute("opacity", u * (1 - v));
    E.ligA.setAttribute("x1", E.C1[0]); E.ligA.setAttribute("y1", E.C1[1]); E.ligA.setAttribute("x2", ax); E.ligA.setAttribute("y2", ay);
    E.ligB.setAttribute("x1", E.C2[0]); E.ligB.setAttribute("y1", E.C2[1]); E.ligB.setAttribute("x2", bx); E.ligB.setAttribute("y2", by);
    E.ligA.setAttribute("opacity", v); E.ligB.setAttribute("opacity", v);
    E.reag.setAttribute("opacity", u * (1 - v));
    E.prod.setAttribute("opacity", w);
    var vib = final ? 0 : Math.sin(t * 2.1) * 1.2;
    pos(E.mol, 0, vib);
  });

  /* ---------- ro-oxida ---------- */
  cria("ro-oxida", function (box) {
    var W = 1100, H = 440, svg = svgBase(box, W, H), E = { svg: svg, deg: [] };
    var D = [["etanol", "CH₃–CH₂–OH", "−1"], ["etanal", "CH₃–CHO", "+1"], ["ác. etanoico", "CH₃–COOH", "+3"], ["gás carbônico", "CO₂", "+4"]];
    E.seta = el("path", { d: "M60 420 L1050 150", fill: "none", stroke: AMAR, "stroke-width": 10, "stroke-linecap": "round", "stroke-dasharray": "1100", "stroke-dashoffset": "1100", opacity: .8 }, svg);
    D.forEach(function (d, i) {
      var x = 20 + i * 272, y = [370, 300, 230, 190][i];
      var g = el("g", {}, svg);
      el("rect", { x: x, y: y, width: 250, height: 440 - y, rx: 18, fill: i === 3 ? "#FFF6CC" : "#F1EEFD", stroke: i === 3 ? "#B88A00" : ROXO, "stroke-width": 3 }, g);
      txt(g, x + 125, y + 54, d[2], { "font-size": 52, fill: i === 3 ? "#B88A00" : ROXO_T, "font-family": "Bricolage Grotesque,sans-serif" });
      txt(g, x + 125, y - 44, d[1], { "font-size": 32, fill: CARVAO });
      txt(g, x + 125, y - 12, d[0], { "font-size": 26, fill: CINZA, "font-weight": 700 });
      E.deg.push(g);
    });
    E.rot = txt(svg, 20, 50, "Nox do carbono sobe: oxidação", { "font-size": 34, fill: ROXO_T, "text-anchor": "start" });
    return E;
  }, function (E, t, final) {
    E.deg.forEach(function (g, i) { g.setAttribute("opacity", final ? 1 : suave((t - 0.4 - i * 1.1) / 0.8)); });
    var u = final ? 1 : suave((t - 4.6) / 1.6);
    E.seta.setAttribute("stroke-dashoffset", 1100 * (1 - u));
    E.rot.setAttribute("opacity", u);
  });

  /* ---------- ro-ester ---------- */
  cria("ro-ester", function (box) {
    var W = 1100, H = 380, svg = svgBase(box, W, H), E = { svg: svg };
    var at = { "font-size": 44, fill: CARVAO, "text-anchor": "start" };
    E.acido = el("g", {}, svg);
    txt(E.acido, 0, 0, "CH₃–C", at);
    txt(E.acido, 104, -70, "O", Object.assign({}, at, { fill: VERM }));
    liga(E.acido, 112, -60, 112, -36, 4); liga(E.acido, 124, -60, 124, -36, 4);
    E.OH = el("g", {}, svg);
    txt(E.OH, 0, 0, "OH", Object.assign({}, at, { fill: VERM }));
    E.H = el("g", {}, svg);
    txt(E.H, 0, 0, "H", Object.assign({}, at, { fill: ROXO }));
    E.alc = el("g", {}, svg);
    el("circle", { cx: 16, cy: -15, r: 28, fill: AMAR, opacity: .55 }, E.alc);
    txt(E.alc, 0, 0, "O–CH₂–CH₃", Object.assign({}, at, { fill: CARVAO }));
    E.traco = txt(svg, 0, 0, "–", Object.assign({}, at));
    E.mais = txt(svg, 470, 175, "+", { "font-size": 52, fill: ROXO });
    E.agua = txt(svg, 860, 330, "H₂O", { "font-size": 40, fill: VERM });
    E.lE = txt(svg, 190, 330, "ácido + álcool", { "font-size": 26, fill: CINZA, "font-weight": 700 });
    E.lP = txt(svg, 380, 330, "éster: etanoato de etila", { "font-size": 30, fill: ROXO_T });
    E.marca = txt(svg, 820, 60, "O marcado (¹⁸O) fica no éster", { "font-size": 30, fill: "#B88A00", "font-weight": 800 });
    return E;
  }, function (E, t, final) {
    var T = final ? 9 : t;
    var u = suave((T - 1) / 1.6), v = suave((T - 2.8) / 1.8), w = final ? 1 : suave((T - 4.8) / 0.8);
    // posições iniciais: ácido à esquerda (OH no fim), álcool à direita (H–O–...)
    var ax = 40 + 160 * v, ay = 175;
    pos(E.acido, ax, ay);
    pos(E.OH, ax + 150 + 0 * u + (720 - (ax + 150)) * v, ay + 155 * v);
    pos(E.H, 560 + (790 - 560) * v, ay + 155 * v);
    var ox = 600 + (ax + 150 + 24 - 600) * v;
    pos(E.alc, ox, ay);
    E.traco.setAttribute("x", ax + 140); E.traco.setAttribute("y", ay); E.traco.setAttribute("opacity", v);
    E.mais.setAttribute("opacity", 1 - v);
    [E.OH, E.H].forEach(function (g) { g.setAttribute("opacity", 1 - w * 0.999); });
    E.agua.setAttribute("opacity", w);
    E.lE.setAttribute("opacity", 1 - v);
    E.lP.setAttribute("opacity", w);
    E.marca.setAttribute("opacity", w);
    // destaque do OH e do H antes de saírem
    var p = final ? 1 : (u > 0 && v < 1 ? .6 + .4 * Math.sin(T * 5) : 1);
    E.OH.firstChild.setAttribute("opacity", p); E.H.firstChild.setAttribute("opacity", p);
  });

  /* ---------- ro-triester ---------- */
  cria("ro-triester", function (box) {
    var modo = box.getAttribute("data-modo") || "sabao";
    var W = 1200, H = 420, svg = svgBase(box, W, H), E = { svg: svg, modo: modo, rest: [], reag: [], gli: [] };
    var ys = [110, 210, 310], glic = ["CH₂–", "CH–", "CH₂–"];
    var at = { "font-size": 36, fill: CARVAO, "text-anchor": "start" };
    ys.forEach(function (y, i) {
      var g = el("g", {}, svg); pos(g, 60, y);
      txt(g, 0, 0, glic[i], at);
      E.gli.push(txt(g, i === 1 ? 70 : 90, 0, "O", Object.assign({}, at, { fill: VERM })));
      var r = el("g", {}, svg); E.rest.push(r);
      txt(r, 0, 0, "–CO–R", Object.assign({}, at, { fill: ROXO_T }));
      var q = el("g", {}, svg); E.reag.push(q);
      txt(q, 0, 0, modo === "sabao" ? "Na⁺ OH⁻" : "CH₃–OH", Object.assign({}, at, { fill: modo === "sabao" ? "#B88A00" : CARVAO }));
    });
    E.ys = ys;
    E.colH = [];
    ys.forEach(function (y, i) { E.colH.push(txt(svg, (i === 1 ? 60 + 70 + 27 : 60 + 90 + 27), y, "H", Object.assign({}, at, { fill: ROXO }))); });
    E.lgli = txt(svg, 150, 400, "glicerol", { "font-size": 30, fill: ROXO_T });
    E.lprod = txt(svg, 900, 400, modo === "sabao" ? "3 sais de ácido graxo: sabão" : "3 ésteres metílicos: biodiesel", { "font-size": 30, fill: ROXO_T });
    E.lini = txt(svg, 330, 400, "triglicerídeo (óleo ou gordura)", { "font-size": 28, fill: CINZA, "font-weight": 700 });
    return E;
  }, function (E, t, final) {
    var T = final ? 9 : t;
    var u = suave((T - 0.8) / 1.8), v = suave((T - 2.8) / 2), w = final ? 1 : suave((T - 5) / 0.8);
    E.ys.forEach(function (y, i) {
      var xo = (i === 1 ? 60 + 70 : 60 + 90) + 30;
      // o resto acila sai para a direita; o reagente chega da direita e vai para o lugar
      pos(E.rest[i], xo + 640 * v, y);
      E.reag[i].setAttribute("opacity", 1 - v);
      pos(E.reag[i], 1060 - 280 * u - 120 * v, y);
      E.colH[i].setAttribute("opacity", v);
      E.colH[i].lastChild && 0;
      var restTxt = E.rest[i].firstChild;
      restTxt.textContent = v < .5 ? "–CO–R" : (E.modo === "sabao" ? "R–COO⁻ Na⁺" : "R–COO–CH₃");
      restTxt.setAttribute("fill", v < .5 ? ROXO_T : (E.modo === "sabao" ? "#B88A00" : VERDE));
    });
    E.lgli.setAttribute("opacity", w); E.lprod.setAttribute("opacity", w); E.lini.setAttribute("opacity", 1 - v);
  });

  /* ---------- ro-empilha ---------- */
  cria("ro-empilha", function (box) {
    var W = 900, H = 420, svg = svgBase(box, W, H), E = { svg: svg, cad: [] };
    for (var i = 0; i < 8; i++) {
      var p = el("polyline", { fill: "none", stroke: i % 2 ? "#B88A00" : "#D9A400", "stroke-width": 7, "stroke-linecap": "round", "stroke-linejoin": "round" }, svg);
      E.cad.push({ p: p, x0: 120 + sorteio(i) * 520, y0: 60 + sorteio(i + 20) * 260, a0: (sorteio(i + 40) - .5) * 2.4, x1: 280 + (i % 4) * 0, y1: 0 });
    }
    E.cad.forEach(function (c, i) { c.x1 = 250 + (i % 2) * 16; c.y1 = 70 + i * 38; });
    E.lOleo = txt(svg, 450, 405, "óleo: dobras cis, moléculas soltas (líquido)", { "font-size": 26, fill: CINZA, "font-weight": 700 });
    E.lGord = txt(svg, 450, 405, "gordura: cadeias retas e empilhadas (sólido)", { "font-size": 26, fill: ROXO_T });
    E.h2 = txt(svg, 820, 60, "+ H₂ (Ni)", { "font-size": 30, fill: ROXO });
    return E;
  }, function (E, t, final) {
    var T = final ? 9 : t;
    var u = suave((T - 1.5) / 2.5), v = suave((T - 3.5) / 2.2);
    var n = 12, L = 34;
    E.cad.forEach(function (c, i) {
      var dobra = 0.95 * (1 - u), ang = c.a0 * (1 - v);
      var x = c.x0 + (c.x1 - c.x0) * v, y = c.y0 + (c.y1 - c.y0) * v;
      var j = final ? 0 : Math.sin(t * 2 + i) * 2 * (1 - v);
      var pts = [], px = 0, py = 0, dir = ang;
      for (var k = 0; k <= n; k++) {
        pts.push((x + px).toFixed(1) + "," + (y + py + (k % 2 ? 9 : -9) + j).toFixed(1));
        if (k === 6) dir += dobra;
        px += L * Math.cos(dir); py += L * Math.sin(dir);
      }
      c.p.setAttribute("points", pts.join(" "));
    });
    E.lOleo.setAttribute("opacity", 1 - v); E.lGord.setAttribute("opacity", v);
    E.h2.setAttribute("opacity", final ? 0 : Math.sin(Math.PI * Math.min(1, Math.max(0, (T - 1) / 3))));
  });

  /* ---------- ro-bafometro ---------- */
  cria("ro-bafometro", function (box) {
    var W = 1000, H = 300, svg = svgBase(box, W, H), E = { svg: svg, ar: [] };
    el("rect", { x: 180, y: 100, width: 700, height: 90, rx: 45, fill: "#F2994A", stroke: CARVAO, "stroke-width": 5 }, svg);
    E.verde = el("rect", { x: 183, y: 103, width: 0, height: 84, rx: 42, fill: "#3FA36B" }, svg);
    el("rect", { x: 180, y: 100, width: 700, height: 90, rx: 45, fill: "none", stroke: CARVAO, "stroke-width": 5 }, svg);
    el("path", { d: "M40 145 H180", stroke: CARVAO, "stroke-width": 5, "stroke-linecap": "round" }, svg);
    for (var i = 0; i < 9; i++) E.ar.push(el("circle", { r: 6 + (i % 3), fill: ROXO, opacity: .6 }, svg));
    txt(svg, 90, 90, "ar soprado", { "font-size": 24, fill: CINZA, "font-weight": 700 });
    txt(svg, 760, 250, "Cr₂O₇²⁻ laranja", { "font-size": 28, fill: "#C65E12" });
    E.lv = txt(svg, 320, 250, "Cr³⁺ verde", { "font-size": 28, fill: VERDE });
    return E;
  }, function (E, t, final) {
    var T = final ? 8 : t;
    var u = final ? 1 : suave((T - 0.8) / 5);
    E.verde.setAttribute("width", 380 * u);
    E.lv.setAttribute("opacity", Math.min(1, u * 2));
    E.ar.forEach(function (c, i) {
      var f = final ? -1 : ((T * 0.45 + i / 9) % 1);
      if (f < 0 || T > 6.5) { c.setAttribute("opacity", 0); return; }
      c.setAttribute("cx", 40 + f * 520); c.setAttribute("cy", 145 + Math.sin(f * 9 + i) * 14);
      c.setAttribute("opacity", .55 * (1 - f));
    });
  });

  /* ---------- ro-micela ---------- */
  cria("ro-micela", function (box) {
    var W = 760, H = 460, svg = svgBase(box, W, H), E = { svg: svg, mol: [] };
    E.gota = el("circle", { cx: 380, cy: 230, r: 92, fill: "#FFE680", stroke: "#B88A00", "stroke-width": 3 }, svg);
    txt(svg, 380, 242, "gordura", { "font-size": 28, fill: "#7A5A00" });
    var n = 14;
    for (var i = 0; i < n; i++) {
      var a = i / n * Math.PI * 2, g = el("g", {}, svg);
      el("line", { x1: 0, y1: 0, x2: -70, y2: 0, stroke: CARVAO, "stroke-width": 6, "stroke-linecap": "round", "stroke-dasharray": "10 6" }, g);
      el("circle", { cx: 0, cy: 0, r: 14, fill: ROXO, stroke: ROXO_T, "stroke-width": 2 }, g);
      txt(g, 0, 6, "−", { "font-size": 22, fill: "#fff" });
      E.mol.push({ g: g, a: a, x0: 60 + sorteio(i) * 640, y0: 40 + sorteio(i + 9) * 380, r0: sorteio(i + 3) * 6.3 });
    }
    E.lag = txt(svg, 380, 445, "pontas polares para a água, caudas apolares na gordura", { "font-size": 24, fill: ROXO_T });
    return E;
  }, function (E, t, final) {
    var T = final ? 8 : t;
    var u = final ? 1 : suave((T - 0.8) / 3.2);
    E.mol.forEach(function (m, i) {
      var xf = 380 + Math.cos(m.a) * 160, yf = 230 + Math.sin(m.a) * 160;
      var x = m.x0 + (xf - m.x0) * u, y = m.y0 + (yf - m.y0) * u;
      var rot = (m.r0 + (m.a - m.r0) * u) * 180 / Math.PI;
      var j = final ? 0 : Math.sin(t * 1.6 + i) * 1.5;
      m.g.setAttribute("transform", "translate(" + (x + j).toFixed(1) + " " + y.toFixed(1) + ") rotate(" + rot.toFixed(1) + ")");
    });
    E.lag.setAttribute("opacity", final ? 1 : suave((T - 3.6) / 0.8));
  });
})();
