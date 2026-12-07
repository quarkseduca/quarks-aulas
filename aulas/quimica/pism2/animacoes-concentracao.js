/* Animações de Concentração das soluções e Diluição de soluções (Química, PISM II).
   Regra: só se movem na tela aberta (.slide.ativo) e depois que a figura aparece (data-anima-passo);
   com prefers-reduced-motion, cada uma mostra o quadro final, parado.
   - cc-dispersoes  solução, coloide e suspensão: partículas de tamanhos diferentes; o feixe de luz só aparece no coloide;
                    os grãos da suspensão descem e ficam no fundo.
   - cc-mesma       20 g em 1 L e 60 g em 3 L: as linhas dividem o frasco grande em três litros com 20 g cada.
   - cc-densimetro  densímetro boiando na água (1,00 g/mL) e numa solução mais concentrada (afunda menos).
   - cc-dissocia    CaCl2 -> Ca2+ + 2 Cl-: cada unidade se separa em um íon cálcio e dois íons cloreto (0,1 -> 0,1 e 0,2 mol/L).
   - cc-balao       preparo da solução: 4 g de NaOH vão para o balão e a água sobe até o traço (250 mL, 0,4 mol/L).
   - cc-titulo      200 g de solução: a barra mostra 20 g de sal e 180 g de água (τ = 20/200 = 0,1).
   - cc-ppm         zoom em três passos: 1 quadradinho num milhão (100 x 100 x 100).
   - cc-diluicao    água entra no béquer: de 100 mL a 500 mL, as mesmas partículas se espalham; 2 -> 0,4 mol/L.
   - cc-pipeta      a pipeta tira 25 mL do estoque, solta no balão e a água completa até o traço de 500 mL (f = 20).
   - cc-evapora     a panela ferve, o vapor sobe, o nível cai de 2 L para 0,5 L e as mesmas partículas ficam; 5 -> 20 g/L. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "Figtree,'Segoe UI',sans-serif";
  var ROXO = "#6551D1", ESCURO = "#3F2FA0", LILAS = "#F1EEFD", CARVAO = "#292B2C", AMARELO = "#FFD10C";
  var AGUA = "#CFE3F7", AGUA2 = "#9CC6EE", SOLUTO = "#D9402B";
  var ids = 0;

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-family": FONTE, "font-weight": 800, fill: ESCURO }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function parado() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; }
  function fase(t, a, b) { return suave((t - a) / (b - a)); }
  function sorteio(i) { var x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 " + w + " " + h, "aria-hidden": "true" }, box);
    svg.style.cssText = "display:block;width:100%;height:100%;overflow:visible";
    return svg;
  }
  function num(v, casas) { return v.toFixed(casas).replace(".", ","); }

  /* béquer: contorno aberto em cima; devolve o grupo do líquido (recortado) e o retângulo do líquido */
  function bequer(svg, x, y, w, h, cor) {
    var id = "ccClip" + (++ids);
    var cp = el("clipPath", { id: id }, el("defs", {}, svg));
    el("path", { d: "M" + x + " " + y + " V" + (y + h - 24) + " Q" + x + " " + (y + h) + " " + (x + 24) + " " + (y + h) + " H" + (x + w - 24) + " Q" + (x + w) + " " + (y + h) + " " + (x + w) + " " + (y + h - 24) + " V" + y + " Z" }, cp);
    var g = el("g", { "clip-path": "url(#" + id + ")" }, svg);
    var liq = el("rect", { x: x - 2, y: y + h, width: w + 4, height: 0, fill: cor || AGUA }, g);
    var dentro = el("g", {}, g);
    el("path", { d: "M" + (x - 10) + " " + (y - 6) + " Q" + x + " " + (y - 6) + " " + x + " " + (y + 6) + " V" + (y + h - 24) + " Q" + x + " " + (y + h) + " " + (x + 24) + " " + (y + h) + " H" + (x + w - 24) + " Q" + (x + w) + " " + (y + h) + " " + (x + w) + " " + (y + h - 24) + " V" + (y + 6) + " Q" + (x + w) + " " + (y - 6) + " " + (x + w + 10) + " " + (y - 6),
                 fill: "none", stroke: ESCURO, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, svg);
    return { liq: liq, dentro: dentro, x: x, y: y, w: w, h: h,
             nivel: function (alt) { liq.setAttribute("y", (y + h - alt).toFixed(1)); liq.setAttribute("height", alt.toFixed(1)); } };
  }
  function bolinhas(pai, n, r, cor) {
    var a = [];
    for (var i = 0; i < n; i++) a.push(el("circle", { r: r, fill: cor || SOLUTO, stroke: "#8E2115", "stroke-width": 1.5 }, pai));
    return a;
  }
  /* espalha n partículas no retângulo (x0,y0,w,h) com um pouco de vibração no tempo t */
  function espalha(lista, x0, y0, w, h, t, semente, amp) {
    var n = lista.length, col = Math.ceil(Math.sqrt(n * w / h)), lin = Math.ceil(n / col);
    lista.forEach(function (c, i) {
      var cx = x0 + (i % col + .5 + (sorteio(i + semente) - .5) * .7) * w / col;
      var cy = y0 + (Math.floor(i / col) + .5 + (sorteio(i * 3 + semente) - .5) * .7) * h / lin;
      cx += Math.sin(t * 2.1 + i) * (amp || 1.6); cy += Math.cos(t * 1.7 + i * 1.3) * (amp || 1.6);
      c.setAttribute("cx", cx.toFixed(1)); c.setAttribute("cy", cy.toFixed(1));
    });
  }

  /* Motor comum: monta(box) devolve o estado; desenha(E, t, final) põe o quadro do instante t (s). */
  function cria(nome, monta, desenha) {
    function prepara(box) { var E = box._cc = monta(box); E.vez = 0; desenha(E, 0, false); return E; }
    window.QuarksAnimacoes[nome] = {
      inicia: prepara,
      zera: function (box) { if (box._cc) box._cc.vez = -1; prepara(box); },
      roda: function (box) {
        if (box._cc) box._cc.vez = -1;
        var E = prepara(box), slide = box.closest(".slide");
        if (parado()) { desenha(E, 0, true); return; }
        var t0 = null, ultimo = 0, pausa = 0;
        function quadro(agora) {
          if (box._cc !== E || E.vez !== 0) return;
          if (slide && !slide.classList.contains("ativo")) { t0 = null; requestAnimationFrame(quadro); return; }
          if (t0 === null) t0 = agora - pausa;
          if (agora - ultimo > 33) { ultimo = agora; pausa = agora - t0; desenha(E, pausa / 1000, false); }
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      }
    };
  }

  /* ---------- cc-dispersoes ---------- */
  cria("cc-dispersoes", function (box) {
    var svg = svgBase(box, 960, 420), E = { svg: svg, cop: [] };
    var nomes = ["Solução", "Coloide", "Suspensão"], ex = ["sal na água", "leite, gelatina", "água barrenta"];
    // lanterna e feixe
    el("rect", { x: 0, y: 166, width: 46, height: 40, rx: 8, fill: CARVAO }, svg);
    el("path", { d: "M46 172 L62 160 V212 L46 200 Z", fill: "#555" }, svg);
    E.feixe = el("g", {}, svg);
    [0, 1, 2].forEach(function (k) {
      var x = 90 + k * 300, b = bequer(svg, x, 80, 230, 230);
      b.nivel(200);
      var parts = k === 0 ? bolinhas(b.dentro, 46, 3.2, ROXO) : k === 1 ? bolinhas(b.dentro, 26, 8, "#F4F1E8") : bolinhas(b.dentro, 14, 14, "#9A6B3F");
      if (k === 1) parts.forEach(function (c) { c.setAttribute("stroke", "#C9BFA8"); });
      if (k === 2) parts.forEach(function (c) { c.setAttribute("stroke", "#5E3E20"); });
      txt(svg, x + 115, 360, nomes[k], { "text-anchor": "middle", "font-size": 30 });
      txt(svg, x + 115, 396, ex[k], { "text-anchor": "middle", "font-size": 22, "font-weight": 600, fill: CARVAO });
      E.cop.push({ b: b, p: parts, x: x });
    });
    // feixe: tracejado fraco em solução e suspensão, cone visível no coloide
    E.raio1 = el("path", { d: "M62 186 H90", stroke: AMARELO, "stroke-width": 4, opacity: 0 }, E.feixe);
    E.cone = el("path", { d: "M390 180 L620 168 V204 L390 192 Z", fill: AMARELO, opacity: 0 }, E.feixe);
    E.raio2 = el("path", { d: "M320 186 H390 M620 186 H690", stroke: AMARELO, "stroke-width": 4, "stroke-dasharray": "6 10", opacity: 0 }, E.feixe);
    E.rot = txt(svg, 505, 40, "o feixe de luz aparece no coloide", { "text-anchor": "middle", "font-size": 24, fill: "#B88A00", opacity: 0 });
    return E;
  }, function (E, t, final) {
    if (final) t = 12;
    var luz = fase(t, 1, 3);
    E.raio1.setAttribute("opacity", luz); E.raio2.setAttribute("opacity", luz * .7);
    E.cone.setAttribute("opacity", luz * .45); E.rot.setAttribute("opacity", luz);
    E.cop.forEach(function (c, k) {
      var b = c.b;
      if (k === 0) espalha(c.p, c.x + 14, 124, 202, 176, t, 1, 1.8);
      else if (k === 1) espalha(c.p, c.x + 16, 128, 198, 168, t * .6, 7, 2.4);
      else {
        var desce = fase(t, 2, 9);
        c.p.forEach(function (g, i) {
          var x0 = c.x + 24 + (i % 7) * 30 + sorteio(i) * 8, y0 = 130 + sorteio(i + 9) * 140;
          var yf = 290 - Math.floor(i / 7) * 24;
          g.setAttribute("cx", (x0 + Math.sin(t + i) * (1 - desce) * 2).toFixed(1));
          g.setAttribute("cy", (y0 + (yf - y0) * desce).toFixed(1));
        });
      }
    });
  });

  /* ---------- cc-mesma ---------- */
  cria("cc-mesma", function (box) {
    var svg = svgBase(box, 860, 440), E = {};
    E.a = bequer(svg, 40, 150, 200, 200); E.a.nivel(170);
    E.b = bequer(svg, 340, 60, 480, 290); E.b.nivel(260);
    E.pa = bolinhas(E.a.dentro, 20, 6); E.pb = bolinhas(E.b.dentro, 60, 6);
    txt(svg, 140, 400, "20 g em 1 L", { "text-anchor": "middle", "font-size": 28 });
    txt(svg, 580, 400, "60 g em 3 L", { "text-anchor": "middle", "font-size": 28 });
    E.div = el("g", { opacity: 0 }, svg);
    [500, 660].forEach(function (x) { el("path", { d: "M" + x + " 82 V350", stroke: ESCURO, "stroke-width": 4, "stroke-dasharray": "12 10" }, E.div); });
    ["1 L", "1 L", "1 L"].forEach(function (s, i) { txt(E.div, 420 + i * 160, 50, s + " · 20 g", { "text-anchor": "middle", "font-size": 24, fill: ROXO }); });
    return E;
  }, function (E, t, final) {
    if (final) t = 10;
    espalha(E.pa, 54, 196, 172, 140, t, 2);
    var u = fase(t, 2, 4);
    // no frasco grande, as partículas se arrumam em três grupos de 20
    E.pb.forEach(function (c, i) {
      var g = Math.floor(i / 20), j = i % 20;
      var xs = 354 + (i % 12 + .5 + (sorteio(i + 5) - .5) * .7) * 452 / 12, ys = 106 + (Math.floor(i / 12) + .5) * 236 / 5;
      var xf = 352 + g * 160 + (j % 4 + .5 + (sorteio(i) - .5) * .5) * 136 / 4, yf = 106 + (Math.floor(j / 4) + .5) * 236 / 5;
      c.setAttribute("cx", (xs + (xf - xs) * u + Math.sin(t * 2 + i) * 1.6).toFixed(1));
      c.setAttribute("cy", (ys + (yf - ys) * u + Math.cos(t * 1.7 + i) * 1.6).toFixed(1));
    });
    E.div.setAttribute("opacity", fase(t, 3.5, 5));
  });

  /* ---------- cc-densimetro ---------- */
  cria("cc-densimetro", function (box) {
    var svg = svgBase(box, 640, 460), E = { d: [] };
    [[60, "água", "1,00 g/mL", 0], [360, "solução concentrada", "1,25 g/mL", 1]].forEach(function (c) {
      var x = c[0];
      el("rect", { x: x, y: 70, width: 200, height: 300, rx: 18, fill: "#fff", stroke: ESCURO, "stroke-width": 5 }, svg);
      el("rect", { x: x + 4, y: 130, width: 192, height: 236, rx: 14, fill: c[3] ? "#B9A9F2" : AGUA }, svg);
      var g = el("g", {}, svg);
      el("rect", { x: x + 88, y: 0, width: 24, height: 190, rx: 10, fill: "#fff", stroke: CARVAO, "stroke-width": 3 }, g);
      el("ellipse", { cx: x + 100, cy: 215, rx: 34, ry: 50, fill: "#fff", stroke: CARVAO, "stroke-width": 3 }, g);
      el("circle", { cx: x + 100, cy: 245, r: 18, fill: CARVAO }, g);
      for (var k = 0; k < 7; k++) el("path", { d: "M" + (x + 88) + " " + (30 + k * 20) + " h12", stroke: ROXO, "stroke-width": 3 }, g);
      txt(svg, x + 100, 410, c[1], { "text-anchor": "middle", "font-size": 26 });
      txt(svg, x + 100, 446, c[2], { "text-anchor": "middle", "font-size": 24, fill: ROXO });
      E.d.push({ g: g, base: c[3] ? 30 : 88 });
    });
    return E;
  }, function (E, t, final) {
    if (final) t = 8;
    var u = fase(t, 0, 2.5);
    E.d.forEach(function (d, i) {
      var y = -60 + (d.base + 60) * u + Math.sin(t * 1.3 + i) * 3 * u;
      d.g.setAttribute("transform", "translate(0 " + y.toFixed(1) + ")");
    });
  });

  /* ---------- cc-dissocia ---------- */
  cria("cc-dissocia", function (box) {
    var svg = svgBase(box, 900, 400), E = { u: [] };
    var b = bequer(svg, 30, 40, 560, 320); b.nivel(300);
    for (var i = 0; i < 6; i++) {
      var g = el("g", {}, b.dentro);
      var ca = el("g", {}, g), c1 = el("g", {}, g), c2 = el("g", {}, g);
      el("circle", { r: 20, fill: AMARELO, stroke: "#B88A00", "stroke-width": 2 }, ca); txt(ca, 0, 7, "Ca²⁺", { "text-anchor": "middle", "font-size": 15, fill: CARVAO });
      [c1, c2].forEach(function (c) { el("circle", { r: 16, fill: "#4FBF6A", stroke: "#2A7A3D", "stroke-width": 2 }, c); txt(c, 0, 6, "Cl⁻", { "text-anchor": "middle", "font-size": 14, fill: "#fff" }); });
      E.u.push({ ca: ca, c1: c1, c2: c2, x: 140 + (i % 3) * 160, y: 140 + Math.floor(i / 3) * 130 });
    }
    var q = el("g", {}, svg);
    txt(q, 620, 120, "CaCl₂ 0,1 mol/L", { "font-size": 28 });
    E.l1 = txt(q, 620, 200, "[Ca²⁺] = 0,1 mol/L", { "font-size": 28, fill: "#B88A00", opacity: 0 });
    E.l2 = txt(q, 620, 250, "[Cl⁻] = 0,2 mol/L", { "font-size": 28, fill: "#2A7A3D", opacity: 0 });
    return E;
  }, function (E, t, final) {
    if (final) t = 10;
    var u = fase(t, 1, 4);
    function p(g, x, y) { g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")"); }
    E.u.forEach(function (o, i) {
      var vx = Math.sin(t * 1.4 + i) * 2, vy = Math.cos(t * 1.1 + i * 2) * 2;
      p(o.ca, o.x + vx, o.y + vy);
      p(o.c1, o.x - 32 - 22 * u + vy, o.y + 4 + 34 * u * (i % 2 ? 1 : -1) + vx);
      p(o.c2, o.x + 32 + 22 * u - vy, o.y + 4 - 34 * u * (i % 2 ? 1 : -1) - vx);
    });
    E.l1.setAttribute("opacity", fase(t, 3.5, 4.5)); E.l2.setAttribute("opacity", fase(t, 4.5, 5.5));
  });

  /* ---------- cc-balao ---------- */
  cria("cc-balao", function (box) {
    var svg = svgBase(box, 820, 440), E = {};
    // balança
    el("rect", { x: 30, y: 330, width: 230, height: 70, rx: 16, fill: ESCURO }, svg);
    el("rect", { x: 60, y: 310, width: 170, height: 20, rx: 6, fill: "#C9C0F0" }, svg);
    el("rect", { x: 90, y: 346, width: 110, height: 38, rx: 8, fill: "#1E1650" }, svg);
    E.vis = txt(svg, 145, 375, "4,00 g", { "text-anchor": "middle", "font-size": 24, fill: AMARELO });
    E.pilha = el("g", {}, svg);
    for (var i = 0; i < 9; i++) el("circle", { cx: 120 + (i % 5) * 12 + (i > 4 ? 6 : 0), cy: i > 4 ? 290 : 302, r: 7, fill: "#fff", stroke: CARVAO, "stroke-width": 2 }, E.pilha);
    // balão volumétrico
    var id = "ccClip" + (++ids), cp = el("clipPath", { id: id }, el("defs", {}, svg));
    var forma = "M546 40 V200 C 546 220 470 236 470 320 C 470 384 520 420 580 420 C 640 420 690 384 690 320 C 690 236 614 220 614 200 V40 Z";
    el("path", { d: forma }, cp);
    var g = el("g", { "clip-path": "url(#" + id + ")" }, svg);
    E.liq = el("rect", { x: 460, y: 420, width: 240, height: 0, fill: AGUA }, g);
    E.parts = bolinhas(g, 12, 5, "#fff");
    E.parts.forEach(function (c) { c.setAttribute("stroke", CARVAO); });
    el("path", { d: forma, fill: "none", stroke: ESCURO, "stroke-width": 5 }, svg);
    el("path", { d: "M540 110 H620", stroke: SOLUTO, "stroke-width": 4 }, svg);
    txt(svg, 632, 118, "250 mL", { "font-size": 22, fill: SOLUTO });
    E.res = txt(svg, 580, 30, "0,4 mol/L", { "text-anchor": "middle", "font-size": 26, opacity: 0 });
    return E;
  }, function (E, t, final) {
    if (final) t = 12;
    var vai = fase(t, .5, 2.5), agua = fase(t, 3, 7);
    E.pilha.setAttribute("transform", "translate(" + (440 * vai).toFixed(1) + " " + (-200 * Math.sin(Math.PI * vai) + 90 * vai).toFixed(1) + ")");
    E.pilha.setAttribute("opacity", vai < .98 ? 1 : 0);
    E.vis.textContent = vai < .98 ? "4,00 g" : "0,00 g";
    var alt = 30 + 280 * agua; // até o traço (y = 110)
    E.liq.setAttribute("y", (420 - alt).toFixed(1)); E.liq.setAttribute("height", alt.toFixed(1));
    E.parts.forEach(function (c, i) {
      var show = vai > .98;
      var x0 = 540 + sorteio(i) * 80, y0 = 395 - sorteio(i + 4) * 12;
      var x1 = 490 + sorteio(i + 2) * 180, y1 = 260 + sorteio(i + 7) * 140;
      var esp = agua;
      c.setAttribute("cx", (x0 + (x1 - x0) * esp + Math.sin(t * 2 + i) * 1.5).toFixed(1));
      c.setAttribute("cy", (y0 + (y1 - y0) * esp + Math.cos(t * 1.6 + i) * 1.5).toFixed(1));
      c.setAttribute("opacity", show ? 1 : 0);
    });
    E.res.setAttribute("opacity", fase(t, 7, 8));
  });

  /* ---------- cc-titulo ---------- */
  cria("cc-titulo", function (box) {
    var svg = svgBase(box, 900, 300), E = {};
    el("rect", { x: 40, y: 80, width: 800, height: 90, rx: 20, fill: LILAS, stroke: ESCURO, "stroke-width": 4 }, svg);
    E.sal = el("rect", { x: 40, y: 80, width: 0, height: 90, rx: 20, fill: AMARELO }, svg);
    E.agua = el("rect", { x: 120, y: 84, width: 0, height: 82, fill: AGUA }, svg);
    E.ts = txt(svg, 80, 136, "20 g de sal", { "font-size": 24, fill: CARVAO, opacity: 0 });
    E.ta = txt(svg, 480, 136, "180 g de água", { "text-anchor": "middle", "font-size": 26, fill: ESCURO, opacity: 0 });
    E.chave = el("path", { d: "M40 196 Q40 214 60 214 H420 Q440 214 440 232 Q440 214 460 214 H820 Q840 214 840 196", fill: "none", stroke: ROXO, "stroke-width": 4, opacity: 0 }, svg);
    E.tt = txt(svg, 440, 270, "solução: 200 g  ·  τ = 20/200 = 0,1 = 10%", { "text-anchor": "middle", "font-size": 28, opacity: 0 });
    return E;
  }, function (E, t, final) {
    if (final) t = 10;
    var a = fase(t, .3, 1.8), b = fase(t, 1.8, 3.6);
    E.sal.setAttribute("width", (80 * a + 20 * (a > 0 ? 1 : 0)).toFixed(1));
    E.agua.setAttribute("width", (716 * b).toFixed(1));
    E.ts.setAttribute("opacity", 0); // rótulo do sal fica abaixo
    E.ta.setAttribute("opacity", fase(t, 3, 4));
    E.chave.setAttribute("opacity", fase(t, 4, 5)); E.tt.setAttribute("opacity", fase(t, 4.5, 5.5));
    if (!E.ls) { E.ls = txt(E.sal.parentNode, 80, 60, "20 g de sal", { "text-anchor": "middle", "font-size": 24, fill: "#B88A00" }); }
    E.ls.setAttribute("opacity", fase(t, 1.2, 2));
  });

  /* ---------- cc-ppm ---------- */
  cria("cc-ppm", function (box) {
    var svg = svgBase(box, 900, 460), E = { n: [] };
    function grade(x, y, lado, destaque) {
      var g = el("g", { opacity: 0 }, svg), c = lado / 10;
      for (var i = 0; i < 100; i++) {
        var hit = i === destaque;
        el("rect", { x: x + (i % 10) * c + 1, y: y + Math.floor(i / 10) * c + 1, width: c - 2, height: c - 2, rx: 2, fill: hit ? SOLUTO : "#DCD6F7" }, g);
      }
      return g;
    }
    var L = 300;
    E.g = [grade(20, 60, L, 99), grade(300, 60, L, 99), grade(580, 60, L, 99)];
    E.g[0].querySelectorAll("rect")[99].setAttribute("fill", AMARELO);
    E.g[1].querySelectorAll("rect")[99].setAttribute("fill", AMARELO);
    E.z = [el("path", { d: "M290 330 L320 60 M290 360 L320 360", stroke: ROXO, "stroke-width": 2.5, opacity: 0, fill: "none" }, svg),
           el("path", { d: "M570 330 L600 60 M570 360 L600 360", stroke: ROXO, "stroke-width": 2.5, opacity: 0, fill: "none" }, svg)];
    E.t = [txt(svg, 170, 410, "100 blocos", { "text-anchor": "middle", "font-size": 24, opacity: 0 }),
           txt(svg, 450, 410, "× 100", { "text-anchor": "middle", "font-size": 24, opacity: 0 }),
           txt(svg, 730, 410, "× 100 = 1 milhão", { "text-anchor": "middle", "font-size": 24, opacity: 0 })];
    E.fim = txt(svg, 450, 30, "1 parte vermelha em 1 000 000 = 1 ppm", { "text-anchor": "middle", "font-size": 28, fill: SOLUTO, opacity: 0 });
    return E;
  }, function (E, t, final) {
    if (final) t = 12;
    for (var k = 0; k < 3; k++) {
      var o = fase(t, k * 2, k * 2 + 1);
      E.g[k].setAttribute("opacity", o); E.t[k].setAttribute("opacity", o);
      if (k) E.z[k - 1].setAttribute("opacity", o);
    }
    E.fim.setAttribute("opacity", fase(t, 6, 7));
    var pulso = t > 6 ? 1 + .06 * Math.sin(t * 2.4) : 1;
    var r = E.g[2].querySelectorAll("rect")[99];
    r.setAttribute("transform", "translate(" + (r.getAttribute("x") * (1 - pulso)).toFixed(2) + " " + (r.getAttribute("y") * (1 - pulso)).toFixed(2) + ") scale(" + pulso.toFixed(3) + ")");
  });

  /* ---------- cc-diluicao ---------- */
  cria("cc-diluicao", function (box) {
    var svg = svgBase(box, 900, 460), E = {};
    E.b = bequer(svg, 300, 60, 300, 340);
    E.p = bolinhas(E.b.dentro, 20, 6.5);
    // escala de volume
    [100, 200, 300, 400, 500].forEach(function (v) {
      var y = 400 - v * .6;
      el("path", { d: "M600 " + y + " h-20", stroke: ESCURO, "stroke-width": 3 }, svg);
      txt(svg, 612, y + 8, v + " mL", { "font-size": 20, fill: ESCURO });
    });
    E.jato = el("path", { d: "M450 0 V60", stroke: AGUA2, "stroke-width": 14, "stroke-linecap": "round", opacity: 0 }, svg);
    E.c = txt(svg, 60, 160, "", { "font-size": 30 });
    E.n = txt(svg, 60, 220, "n = 0,2 mol", { "font-size": 28, fill: ROXO });
    txt(svg, 60, 254, "(não muda)", { "font-size": 22, "font-weight": 600, fill: CARVAO });
    E.f = txt(svg, 450, 448, "", { "font-size": 26, fill: "#B88A00", "text-anchor": "middle" });
    return E;
  }, function (E, t, final) {
    if (final) t = 12;
    var u = fase(t, 1, 6), V = 100 + 400 * u, alt = V * .6;
    E.b.nivel(alt);
    espalha(E.p, 314, 400 - alt + 10, 272, alt - 20, t, 3, 1.8);
    E.jato.setAttribute("opacity", t > 1 && u < 1 ? 1 : 0);
    E.jato.setAttribute("d", "M450 0 V" + (400 - alt).toFixed(1));
    E.c.textContent = "𝔐 = " + num(0.2 / (V / 1000), V > 499 ? 1 : 2) + " mol/L";
    E.f.textContent = u >= 1 ? "volume × 5, concentração ÷ 5" : "";
  });

  /* ---------- cc-pipeta ---------- */
  cria("cc-pipeta", function (box) {
    var svg = svgBase(box, 980, 460), E = {};
    // estoque
    E.est = bequer(svg, 40, 160, 200, 230, "#B9A9F2"); E.est.nivel(200);
    txt(svg, 140, 430, "estoque 2 mol/L", { "text-anchor": "middle", "font-size": 24 });
    // balão
    var id = "ccClip" + (++ids), cp = el("clipPath", { id: id }, el("defs", {}, svg));
    var forma = "M676 60 V200 C 676 220 600 236 600 320 C 600 384 650 420 710 420 C 770 420 820 384 820 320 C 820 236 744 220 744 200 V60 Z";
    el("path", { d: forma }, cp);
    var g = el("g", { "clip-path": "url(#" + id + ")" }, svg);
    E.liq = el("rect", { x: 590, y: 420, width: 240, height: 0, fill: AGUA }, g);
    el("path", { d: forma, fill: "none", stroke: ESCURO, "stroke-width": 5 }, svg);
    el("path", { d: "M670 130 H750", stroke: SOLUTO, "stroke-width": 4 }, svg);
    txt(svg, 762, 138, "500 mL", { "font-size": 22, fill: SOLUTO });
    // pipeta
    E.pip = el("g", {}, svg);
    el("rect", { x: -9, y: 0, width: 18, height: 230, rx: 8, fill: "#fff", stroke: CARVAO, "stroke-width": 3 }, E.pip);
    el("ellipse", { cx: 0, cy: 110, rx: 20, ry: 34, fill: "#fff", stroke: CARVAO, "stroke-width": 3 }, E.pip);
    E.ali = el("rect", { x: -16, y: 230, width: 32, height: 0, fill: "#B9A9F2" }, E.pip);
    E.rot = txt(svg, 460, 60, "", { "text-anchor": "middle", "font-size": 26 });
    E.f = txt(svg, 460, 440, "", { "text-anchor": "middle", "font-size": 26, fill: "#B88A00" });
    return E;
  }, function (E, t, final) {
    if (final) t = 14;
    var desce = fase(t, .3, 1.5), puxa = fase(t, 1.5, 2.8), leva = fase(t, 2.8, 5), solta = fase(t, 5, 6.3), agua = fase(t, 6.5, 10);
    var x = 140 + 570 * leva, y = -40 + 150 * desce - 150 * fase(t, 2.8, 3.6) + 130 * fase(t, 4.2, 5);
    E.pip.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")");
    var a = 80 * puxa * (1 - solta);
    E.ali.setAttribute("y", (130 + 100 - a).toFixed(1)); E.ali.setAttribute("height", a.toFixed(1));
    E.ali.setAttribute("x", -7); E.ali.setAttribute("width", 14);
    E.est.nivel(200 - 10 * puxa);
    var alt = 22 * solta + 268 * agua;
    E.liq.setAttribute("y", (420 - alt).toFixed(1)); E.liq.setAttribute("height", alt.toFixed(1));
    E.liq.setAttribute("fill", agua > 0 ? AGUA : "#B9A9F2");
    E.rot.textContent = t < 1.5 ? "" : t < 6.5 ? "alíquota: 25 mL" : "água até o traço: 500 mL";
    E.f.textContent = agua >= 1 ? "f = 500/25 = 20  →  2 ÷ 20 = 0,1 mol/L" : "";
  });

  /* ---------- cc-evapora ---------- */
  cria("cc-evapora", function (box) {
    var svg = svgBase(box, 900, 460), E = { vap: [] };
    // fogo
    for (var i = 0; i < 4; i++) el("path", { d: "M" + (330 + i * 50) + " 430 q12 -36 0 -56 q26 22 14 56 Z", fill: i % 2 ? AMARELO : "#F08A24" }, svg);
    E.b = bequer(svg, 260, 160, 380, 210, "#F2D9A6");
    el("path", { d: "M240 166 H260 M640 166 H660", stroke: ESCURO, "stroke-width": 10, "stroke-linecap": "round" }, svg);
    E.p = bolinhas(E.b.dentro, 24, 6.5, "#fff");
    E.p.forEach(function (c) { c.setAttribute("stroke", CARVAO); });
    for (var k = 0; k < 6; k++) E.vap.push(el("path", { d: "M0 0 q10 -16 0 -32 q-10 -16 0 -32", fill: "none", stroke: "#A9A6B8", "stroke-width": 5, "stroke-linecap": "round" }, svg));
    E.v = txt(svg, 60, 220, "", { "font-size": 30 });
    E.c = txt(svg, 60, 280, "", { "font-size": 30, fill: ROXO });
    E.f = txt(svg, 450, 40, "", { "text-anchor": "middle", "font-size": 26, fill: "#B88A00" });
    return E;
  }, function (E, t, final) {
    if (final) t = 12;
    var u = fase(t, 1, 7), V = 2 - 1.5 * u, alt = 190 * V / 2;
    E.b.nivel(alt);
    espalha(E.p, 276, 370 - alt + 10, 348, Math.max(alt - 20, 20), t, 4, 1.6);
    E.vap.forEach(function (v, k) {
      var ciclo = ((t * .5 + k / 6) % 1), x = 300 + k * 60, y = 370 - alt - 10 - ciclo * 110;
      v.setAttribute("transform", "translate(" + x + " " + y.toFixed(1) + ")");
      v.setAttribute("opacity", final || u >= 1 ? 0 : (t > 1 ? (1 - ciclo) * .8 : 0));
    });
    E.v.textContent = "V = " + num(V, 2) + " L";
    E.c.textContent = "C = " + num(10 / V, 1) + " g/L";
    E.f.textContent = u >= 1 ? "volume ÷ 4, concentração × 4" : "";
  });
})();
