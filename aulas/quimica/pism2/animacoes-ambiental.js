/* Animações de Química ambiental (Química, PISM II): compostos orgânicos na água, no solo e no ar; concentração; fontes de energia.
   Regra: só se movem na tela aberta (.slide.ativo) e depois que a figura aparece (data-anima-passo);
   com prefers-reduced-motion, cada uma mostra o quadro final, parado.
   - am-mancha     petróleo derramado se espalha na superfície do mar: a película barra a luz e o oxigênio do ar.
   - am-vazamento  tanque de posto vaza: a gasolina boia sobre o lençol freático, mas o benzeno dissolvido chega ao poço.
   - am-oxigenio   esgoto entra no rio: bactérias consomem o oxigênio dissolvido e o medidor cai;
                   data-mgl="1" mostra a escala em mg/L (9 mg/L limpa, 5 mg/L limite dos peixes).
   - am-smog       sob a luz do Sol, o NO2 se quebra em NO + O; o O se junta ao O2 e o ozônio se acumula perto do chão.
   - am-ozonio     na estratosfera: Cl + O3 -> ClO + O2; ClO + O -> Cl + O2; o cloro volta e o contador de O3 destruídos sobe.
   - am-biomag     cadeia alimentar: a concentração do poluente persistente cresce a cada nível (água, plâncton, peixes, ave).
   - am-sol        o Sol por trás das fontes: aquece o ar (vento), move o ciclo da água (represas), alimenta a fotossíntese (biomassa e fósseis). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "Figtree,'Segoe UI',sans-serif";
  var TIT = "Bricolage Grotesque,sans-serif";
  var COR = { H: ["#FFFFFF", "#D9D4EE", "#8C84B8"], O: ["#FF9A8A", "#D9402B", "#8E2115"], C: ["#8A8A96", "#2E2E36", "#1E1E24"],
              N: ["#A99BF5", "#6551D1", "#3F2FA0"], Cl: ["#9FE0B5", "#2E8B57", "#1D5E3A"] };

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
  function lim(u) { return Math.max(0, Math.min(1, u)); }
  function suave(u) { u = lim(u); return u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; }
  function sorteio(i) { var x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); }
  function gradientes() {
    if (document.getElementById("am-defs")) return;
    var svg = el("svg", { id: "am-defs", width: 0, height: 0, "aria-hidden": "true" });
    svg.style.position = "absolute";
    var defs = el("defs", {}, svg);
    Object.keys(COR).forEach(function (k) {
      var g = el("radialGradient", { id: "am-" + k, cx: ".35", cy: ".3", r: ".8" }, defs);
      el("stop", { offset: "0", "stop-color": COR[k][0] }, g);
      el("stop", { offset: "1", "stop-color": COR[k][1] }, g);
    });
    document.body.appendChild(svg);
  }
  function atomo(pai, elem, r, rotulo) {
    var g = el("g", {}, pai);
    el("circle", { r: r, fill: "url(#am-" + elem + ")", stroke: COR[elem][2], "stroke-width": 2 }, g);
    if (rotulo !== false) {
      var s = rotulo || elem;
      txt(g, 0, r * 0.36, s, { "text-anchor": "middle", "font-weight": 800, "font-size": Math.round(r * (s.length > 1 ? 0.78 : 1.0)),
                              fill: elem === "H" ? "#3F2FA0" : "#fff" });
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
  /* molécula pequena: lista de [elem, dx, dy, r] */
  function molecula(pai, partes) {
    var g = el("g", {}, pai);
    for (var i = 1; i < partes.length; i++)
      el("line", { x1: partes[0][1], y1: partes[0][2], x2: partes[i][1], y2: partes[i][2], stroke: "#292B2C", "stroke-width": 3 }, g);
    partes.forEach(function (p) { pos(atomo(g, p[0], p[3], false), p[1], p[2]); });
    return g;
  }
  function O2(pai, r) { r = r || 10; return molecula(pai, [["O", -r * .8, 0, r], ["O", r * .8, 0, r]]); }
  function O3(pai, r) { r = r || 10; return molecula(pai, [["O", 0, -r * .6, r], ["O", -r * 1.4, r * .5, r], ["O", r * 1.4, r * .5, r]]); }

  /* Motor comum: monta(box) devolve o estado; desenha(E, t, final) põe o quadro do instante t (s). */
  function cria(nome, monta, desenha) {
    function prepara(box) { gradientes(); var E = box._am = monta(box); E.vez = 0; desenha(E, 0, false); return E; }
    window.QuarksAnimacoes[nome] = {
      inicia: prepara,
      zera: function (box) { if (box._am) box._am.vez = -1; prepara(box); },
      roda: function (box) {
        if (box._am) box._am.vez = -1;
        var E = prepara(box), slide = box.closest(".slide");
        if (parado()) { desenha(E, 0, true); return; }
        var t0 = null, ultimo = 0, pausa = 0;
        function quadro(agora) {
          if (box._am !== E || E.vez !== 0) return;
          if (slide && !slide.classList.contains("ativo")) { t0 = null; requestAnimationFrame(quadro); return; }
          if (t0 === null) t0 = agora - pausa;
          if (agora - ultimo > 33) { ultimo = agora; pausa = agora - t0; desenha(E, pausa / 1000, false); }
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      }
    };
  }

  /* ---------- am-mancha ---------- */
  cria("am-mancha", function (box) {
    var W = 1000, H = 420, svg = svgBase(box, W, H), E = { svg: svg };
    el("rect", { x: 0, y: 150, width: W, height: 270, rx: 24, fill: "#CFE7F2" }, svg);
    el("circle", { cx: 880, cy: 50, r: 34, fill: "#FFD10C" }, svg);
    E.raios = [];
    for (var i = 0; i < 6; i++) {
      var x = 140 + i * 140;
      E.raios.push({ x: x, l: el("line", { x1: x, y1: 20, x2: x, y2: 330, stroke: "#E0A800", "stroke-width": 5, "stroke-dasharray": "14 10", "stroke-linecap": "round" }, svg) });
    }
    E.algas = [];
    for (i = 0; i < 6; i++) {
      var a = el("path", { d: "M0 0 q-14 -30 0 -60 q14 -30 0 -60", fill: "none", stroke: "#2E8B57", "stroke-width": 7, "stroke-linecap": "round" }, svg);
      E.algas.push({ g: a, x: 140 + i * 140 });
    }
    E.oleo = el("ellipse", { cx: 500, cy: 152, rx: 10, ry: 9, fill: "#292B2C", "fill-opacity": .88 }, svg);
    E.bolhas = [];
    for (i = 0; i < 7; i++) {
      var g = O2(svg, 9);
      E.bolhas.push({ g: g, x: 90 + i * 135, fase: sorteio(i) * 4 });
    }
    E.rot = txt(svg, 500, 120, "película de petróleo", { "text-anchor": "middle", "font-weight": 800, "font-size": 30, fill: "#292B2C", "font-family": TIT });
    txt(svg, 40, 405, "água", { "font-weight": 700, "font-size": 26, fill: "#2B6A86" });
    return E;
  }, function (E, t, final) {
    var u = final ? 1 : suave(t / 6);
    var rx = 10 + 430 * u;
    E.oleo.setAttribute("rx", rx.toFixed(1));
    E.rot.setAttribute("opacity", lim((u - .3) / .3));
    E.raios.forEach(function (r) {
      var coberto = Math.abs(r.x - 500) < rx;
      r.l.setAttribute("y2", coberto ? 140 : 330);
      r.l.setAttribute("stroke-dashoffset", final ? 0 : (-t * 30) % 24);
    });
    E.algas.forEach(function (a) {
      var coberto = Math.abs(a.x - 500) < rx;
      var bal = final ? 0 : Math.sin(t * 1.2 + a.x) * 4;
      a.g.setAttribute("transform", "translate(" + (a.x + bal).toFixed(1) + " 410)");
      a.g.setAttribute("stroke", coberto ? "#8FA89A" : "#2E8B57");
    });
    E.bolhas.forEach(function (b, i) {
      var c = final ? 2 : (t * .7 + b.fase) % 4;
      var coberto = Math.abs(b.x - 500) < rx;
      var y = coberto ? 70 + Math.min(c, 1.6) * 40 : 70 + c * 70;
      pos(b.g, b.x + Math.sin(t + i) * 3, Math.min(y, coberto ? 128 : 380));
      b.g.setAttribute("opacity", final ? (coberto ? .5 : 1) : (coberto ? .5 : lim(1.3 - c / 4)));
    });
  });

  /* ---------- am-vazamento ---------- */
  cria("am-vazamento", function (box) {
    var W = 900, H = 440, svg = svgBase(box, W, H), E = { svg: svg, pts: [] };
    el("rect", { x: 0, y: 60, width: W, height: 380, rx: 20, fill: "#E8D7C3" }, svg);
    el("rect", { x: 0, y: 300, width: W, height: 140, rx: 20, fill: "#BFE0EE" }, svg);
    txt(svg, 860, 425, "lençol freático", { "text-anchor": "end", "font-weight": 700, "font-size": 24, fill: "#2B6A86" });
    txt(svg, 20, 100, "solo", { "font-weight": 700, "font-size": 24, fill: "#8A5A3C" });
    /* posto e tanque */
    el("rect", { x: 70, y: 10, width: 120, height: 50, rx: 10, fill: "#6551D1" }, svg);
    txt(svg, 130, 44, "posto", { "text-anchor": "middle", "font-weight": 800, "font-size": 24, fill: "#fff" });
    el("rect", { x: 60, y: 120, width: 160, height: 70, rx: 30, fill: "#C9C6D6", stroke: "#5E5A70", "stroke-width": 4 }, svg);
    txt(svg, 140, 164, "tanque", { "text-anchor": "middle", "font-weight": 700, "font-size": 22, fill: "#292B2C" });
    /* poço */
    el("rect", { x: 740, y: 20, width: 46, height: 380, fill: "#F7F5FF", stroke: "#5E5A70", "stroke-width": 4 }, svg);
    txt(svg, 763, 14, "poço", { "text-anchor": "middle", "font-weight": 800, "font-size": 24, fill: "#292B2C" });
    E.mancha = el("path", { d: "", fill: "#F2C14E", "fill-opacity": .85 }, svg);
    E.pluma = el("path", { d: "", fill: "none", stroke: "#F2C14E", "stroke-width": 16, "stroke-linecap": "round", "stroke-opacity": .8 }, svg);
    for (var i = 0; i < 16; i++) {
      var c = el("circle", { r: 7, fill: "#6551D1", stroke: "#3F2FA0", "stroke-width": 2 }, svg);
      E.pts.push({ c: c, fase: sorteio(i) * 7, dy: 320 + sorteio(i + 5) * 90 });
    }
    E.rotG = txt(svg, 400, 285, "gasolina boia", { "text-anchor": "middle", "font-weight": 800, "font-size": 26, fill: "#8A6200" });
    E.rotB = txt(svg, 520, 395, "benzeno dissolvido", { "text-anchor": "middle", "font-weight": 800, "font-size": 26, fill: "#3F2FA0" });
    return E;
  }, function (E, t, final) {
    var u = final ? 1 : suave(t / 4);
    E.pluma.setAttribute("d", "M180 190 L" + (180 + 60 * u).toFixed(0) + " " + (190 + 105 * u).toFixed(0));
    var larg = 40 + 360 * u;
    E.mancha.setAttribute("d", "M240 300 h" + larg.toFixed(0) + " q-" + (larg / 2).toFixed(0) + " -22 -" + larg.toFixed(0) + " 0 Z");
    E.rotG.setAttribute("opacity", lim((u - .5) / .3));
    var v = final ? 1 : lim((t - 3) / 1.5);
    E.rotB.setAttribute("opacity", v);
    E.pts.forEach(function (p, i) {
      var c = final ? (i / 16) * 7 : (t - 3 + p.fase) % 7;
      if (!final && t < 3) { p.c.setAttribute("opacity", 0); return; }
      var k = c / 7;
      var x = 300 + k * 460, y = 305 + Math.min(1, k * 3) * (p.dy - 305);
      pos(p.c, x + Math.sin(t * 2 + i) * 2, y);
      p.c.setAttribute("opacity", final ? .9 : lim(c / .5) * (k > .97 ? 0 : 1) * v);
    });
  });

  /* ---------- am-oxigenio ---------- */
  cria("am-oxigenio", function (box) {
    var W = 1000, H = 420, svg = svgBase(box, W, H), E = { svg: svg, o2: [], bac: [] };
    var mg = box.getAttribute("data-mgl") === "1";
    el("rect", { x: 0, y: 90, width: 760, height: 320, rx: 26, fill: "#CFE7F2" }, svg);
    el("path", { d: "M0 70 h80 v60 h-80 Z", fill: "#9C7A5A" }, svg);
    E.esgoto = el("path", { d: "", fill: "#8C6B4A", "fill-opacity": .5 }, svg);
    txt(svg, 10, 58, "esgoto", { "font-weight": 800, "font-size": 26, fill: "#6E4E30" });
    for (var i = 0; i < 18; i++) {
      var g = O2(svg, 9);
      E.o2.push({ g: g, x: 120 + sorteio(i) * 600, y: 140 + sorteio(i + 9) * 240, s: i / 18 });
    }
    for (i = 0; i < 10; i++) {
      var b = el("ellipse", { rx: 16, ry: 8, fill: "#2E8B57", stroke: "#1D5E3A", "stroke-width": 2 }, svg);
      E.bac.push({ g: b, x: 140 + sorteio(i + 30) * 560, y: 170 + sorteio(i + 40) * 210, s: i / 10 });
    }
    E.peixe = el("g", {}, svg);
    el("ellipse", { cx: 0, cy: 0, rx: 46, ry: 22, fill: "#6551D1" }, E.peixe);
    el("path", { d: "M40 0 l34 -22 v44 Z", fill: "#6551D1" }, E.peixe);
    el("circle", { cx: -24, cy: -5, r: 5, fill: "#fff" }, E.peixe);
    /* medidor */
    el("rect", { x: 830, y: 80, width: 70, height: 300, rx: 20, fill: "#fff", stroke: "#6551D1", "stroke-width": 4 }, svg);
    E.barra = el("rect", { x: 838, y: 88, width: 54, height: 284, rx: 14, fill: "#6551D1" }, svg);
    txt(svg, 865, 60, "O₂ dissolvido", { "text-anchor": "middle", "font-weight": 800, "font-size": 26, fill: "#3F2FA0", "font-family": TIT });
    E.mg = mg;
    if (mg) {
      var y5 = 372 - 284 * 5 / 9;
      el("line", { x1: 812, y1: y5, x2: 918, y2: y5, stroke: "#D9402B", "stroke-width": 4, "stroke-dasharray": "10 6" }, svg);
      txt(svg, 926, y5 + 8, "5", { "font-weight": 800, "font-size": 26, fill: "#D9402B" });
      txt(svg, 926, 96, "9", { "font-weight": 800, "font-size": 26, fill: "#3F2FA0" });
      E.valor = txt(svg, 865, 415, "", { "text-anchor": "middle", "font-weight": 800, "font-size": 28, fill: "#292B2C" });
    }
    return E;
  }, function (E, t, final) {
    var c = final ? 8 : t % 10;
    var u = suave(c / 7);
    if (!final && c > 8.5) u = 1 - suave((c - 8.5) / 1.5);
    E.esgoto.setAttribute("d", "M80 100 q" + (120 + 400 * u).toFixed(0) + " 20 " + (160 + 520 * u).toFixed(0) + " " + (60 + 200 * u).toFixed(0) + " q-" + (200 + 300 * u).toFixed(0) + " -40 -" + (160 + 520 * u).toFixed(0) + " -" + (30 + 140 * u).toFixed(0) + " Z");
    E.o2.forEach(function (o, i) {
      var vivo = o.s >= u * 0.85;
      pos(o.g, o.x + (final ? 0 : Math.sin(t * 1.3 + i) * 2), o.y + (final ? 0 : Math.cos(t + i) * 2));
      o.g.setAttribute("opacity", vivo ? 1 : 0);
    });
    E.bac.forEach(function (b, i) {
      b.g.setAttribute("cx", (b.x + (final ? 0 : Math.sin(t * .8 + i) * 4)).toFixed(1));
      b.g.setAttribute("cy", b.y.toFixed(1));
      b.g.setAttribute("opacity", b.s < u ? 1 : 0);
    });
    var nivel = 1 - 0.75 * u;
    var h = 284 * nivel;
    E.barra.setAttribute("y", (372 - h).toFixed(1)); E.barra.setAttribute("height", h.toFixed(1));
    E.barra.setAttribute("fill", nivel < 5 / 9 ? "#D9402B" : "#6551D1");
    var peixeOk = nivel >= 5 / 9;
    pos(E.peixe, 420 + (final ? 0 : Math.sin(t * .6) * 120), peixeOk ? 260 : 260 + (5 / 9 - nivel) * 260);
    E.peixe.setAttribute("opacity", peixeOk ? 1 : .35);
    if (E.mg) E.valor.textContent = (9 * nivel).toFixed(1).replace(".", ",") + " mg/L";
  });

  /* ---------- am-smog ---------- */
  cria("am-smog", function (box) {
    var W = 1000, H = 420, svg = svgBase(box, W, H), E = { svg: svg, o3: [] };
    E.ceu = el("rect", { x: 0, y: 0, width: W, height: 360, rx: 24, fill: "#E8E4FB" }, svg);
    E.nevoa = el("rect", { x: 0, y: 150, width: W, height: 210, fill: "#B07A3C", "fill-opacity": 0 }, svg);
    el("circle", { cx: 90, cy: 70, r: 40, fill: "#FFD10C" }, svg);
    E.raio = el("line", { x1: 130, y1: 95, x2: 380, y2: 190, stroke: "#E0A800", "stroke-width": 6, "stroke-dasharray": "16 10", "stroke-linecap": "round" }, svg);
    /* prédios */
    [[40, 200], [140, 160], [250, 230], [620, 180], [720, 140], [840, 210]].forEach(function (p) {
      el("rect", { x: p[0], y: 360 - (360 - p[1]), width: 90, height: 360 - p[1], fill: "#C7BEF3", stroke: "#6551D1", "stroke-width": 3 }, svg);
    });
    el("rect", { x: 0, y: 356, width: W, height: 64, rx: 0, fill: "#5E5A70" }, svg);
    /* NO2 e produtos */
    E.no2 = el("g", {}, svg);
    E.N = atomo(E.no2, "N", 20); E.Oa = atomo(E.no2, "O", 18); E.Ob = atomo(E.no2, "O", 18);
    E.O2 = O2(svg, 16);
    E.lbl = txt(svg, 600, 60, "", { "text-anchor": "middle", "font-weight": 800, "font-size": 34, fill: "#292B2C" });
    for (var i = 0; i < 9; i++) {
      var g = O3(svg, 9);
      E.o3.push({ g: g, x: 60 + sorteio(i) * 880, y: 190 + sorteio(i + 4) * 140 });
    }
    E.novoO3 = O3(svg, 15);
    txt(svg, 980, 400, "chão", { "text-anchor": "end", "font-weight": 700, "font-size": 22, fill: "#fff" });
    return E;
  }, function (E, t, final) {
    var c = final ? 6.5 : t % 7;
    var cx = 460, cy = 220;
    /* fase 0-2: NO2 inteiro; 2-3.5: quebra em NO + O; 3.5-5.5: O vai até O2 e forma O3 */
    var q = lim((c - 2) / 1.5), j = lim((c - 3.5) / 2);
    pos(E.N, cx, cy); pos(E.Oa, cx - 32, cy - 18);
    var oxL = cx + 32 + q * 110, oyL = cy - 18 - q * 40;
    var alvoX = 700, alvoY = 160;
    pos(E.Ob, oxL + (alvoX - 28 - oxL) * suave(j), oyL + (alvoY - oyL) * suave(j));
    pos(E.no2, final ? 0 : Math.sin(t * 2) * 1.2, 0);
    pos(E.O2, alvoX + 14, alvoY + 10);
    E.O2.setAttribute("opacity", c < 5.5 ? 1 : 0);
    E.Ob.setAttribute("opacity", c < 5.5 ? 1 : 0);
    E.novoO3.setAttribute("opacity", c >= 5.5 ? 1 : 0);
    pos(E.novoO3, alvoX, alvoY + 6);
    E.raio.setAttribute("stroke-dashoffset", final ? 0 : (-t * 40) % 26);
    E.lbl.textContent = c < 2 ? "NO₂ ao Sol" : c < 3.5 ? "NO₂ → NO + O" : c < 5.5 ? "O + O₂ → O₃" : "ozônio perto do chão";
    var acum = final ? 1 : lim(t / 21);
    E.nevoa.setAttribute("fill-opacity", (0.08 + 0.22 * acum).toFixed(2));
    E.o3.forEach(function (o, i) {
      o.g.setAttribute("opacity", i / 9 < acum ? .9 : 0);
      pos(o.g, o.x + (final ? 0 : Math.sin(t * .7 + i) * 6), o.y + (final ? 0 : Math.cos(t * .5 + i) * 3));
    });
  });

  /* ---------- am-ozonio ---------- */
  cria("am-ozonio", function (box) {
    var W = 1000, H = 420, svg = svgBase(box, W, H), E = { svg: svg };
    el("rect", { x: 0, y: 0, width: W, height: 420, rx: 26, fill: "#EEEAFD" }, svg);
    txt(svg, 30, 44, "estratosfera", { "font-weight": 800, "font-size": 26, fill: "#3F2FA0", "font-family": TIT });
    /* ciclo */
    el("path", { d: "M320 210 A180 120 0 1 1 680 210", fill: "none", stroke: "#C7BEF3", "stroke-width": 8 }, svg);
    el("path", { d: "M680 210 A180 120 0 1 1 320 210", fill: "none", stroke: "#C7BEF3", "stroke-width": 8 }, svg);
    E.l1 = txt(svg, 500, 60, "Cl + O₃ → ClO + O₂", { "text-anchor": "middle", "font-weight": 800, "font-size": 32, fill: "#292B2C" });
    E.l2 = txt(svg, 500, 395, "ClO + O → Cl + O₂", { "text-anchor": "middle", "font-weight": 800, "font-size": 32, fill: "#292B2C" });
    E.Cl = atomo(svg, "Cl", 26);
    E.Oc = atomo(svg, "O", 18, false);
    E.O3 = O3(svg, 14);
    E.Ol = atomo(svg, "O", 16, false);
    E.sai1 = O2(svg, 13); E.sai2 = O2(svg, 13);
    E.cont = txt(svg, 970, 44, "", { "text-anchor": "end", "font-weight": 800, "font-size": 28, fill: "#D9402B" });
    return E;
  }, function (E, t, final) {
    var P = 6, c = final ? 1.6 : t % P, n = final ? 1 : Math.floor(t / P) + (c > 1.5 ? 1 : 0);
    /* Cl percorre a elipse: metade de cima (0-3s) etapa 1, metade de baixo (3-6s) etapa 2 */
    var ang = Math.PI + (c / P) * 2 * Math.PI;
    var x = 500 + 180 * Math.cos(ang), y = 210 + 120 * Math.sin(ang);
    pos(E.Cl, x, y);
    /* etapa 1 no topo (c≈1.5): O3 encontra o Cl */
    var e1 = c < 1.5;
    pos(E.O3, 500, 90 + (e1 ? 0 : 0));
    E.O3.setAttribute("opacity", e1 ? lim(1 - (c - 1.2) / .3) : 0);
    var d1 = lim((c - 1.5) / 1.2);
    pos(E.sai1, 520 + d1 * 120, 90 - d1 * 40);
    E.sai1.setAttribute("opacity", c > 1.5 && c < 3 ? 1 - d1 * .6 : 0);
    /* ClO: o O fica preso ao Cl entre 1.5 e 4.5 */
    var preso = c >= 1.5 && c < 4.5;
    E.Oc.setAttribute("opacity", preso ? 1 : 0);
    pos(E.Oc, x + 30, y - 10);
    /* etapa 2 embaixo (c≈4.5): O livre encontra o ClO */
    E.Ol.setAttribute("opacity", c > 3 && c < 4.5 ? 1 : 0);
    pos(E.Ol, 500 + (1 - lim((c - 3) / 1.5)) * 70, 330);
    var d2 = lim((c - 4.5) / 1.2);
    pos(E.sai2, 520 - d2 * 140, 330 + d2 * 30);
    E.sai2.setAttribute("opacity", c > 4.5 && c < 6 ? 1 - d2 * .6 : 0);
    E.l1.setAttribute("opacity", c < 3 ? 1 : .4);
    E.l2.setAttribute("opacity", c >= 3 ? 1 : .4);
    E.cont.textContent = "O₃ destruídos: " + n;
  });

  /* ---------- am-biomag ---------- */
  cria("am-biomag", function (box) {
    var W = 1100, H = 420, svg = svgBase(box, W, H), E = { svg: svg, niveis: [] };
    var dados = [["água", "0,00005 ppm", 1], ["plâncton", "0,04 ppm", 3], ["peixe pequeno", "0,5 ppm", 6], ["peixe grande", "2 ppm", 10], ["ave", "25 ppm", 18]];
    dados.forEach(function (d, i) {
      var x = 30 + i * 214, g = el("g", {}, svg);
      el("rect", { x: x, y: 70, width: 180, height: 240, rx: 24, fill: i === 0 ? "#CFE7F2" : "#fff", stroke: "#C7BEF3", "stroke-width": 3 }, g);
      txt(g, x + 90, 50, d[0], { "text-anchor": "middle", "font-weight": 800, "font-size": 26, fill: "#3F2FA0", "font-family": TIT });
      var lbl = txt(g, x + 90, 350, d[1], { "text-anchor": "middle", "font-weight": 800, "font-size": 26, fill: "#292B2C" });
      var pts = [];
      for (var k = 0; k < d[2]; k++)
        pts.push(el("circle", { cx: x + 30 + sorteio(i * 40 + k) * 120, cy: 100 + sorteio(i * 40 + k + 17) * 180, r: 9, fill: "#D9402B" }, g));
      if (i < 4) el("path", { d: "M" + (x + 184) + " 190 l26 0 m-10 -10 l10 10 l-10 10", fill: "none", stroke: "#6551D1", "stroke-width": 4, "stroke-linecap": "round" }, svg);
      E.niveis.push({ g: g, pts: pts, lbl: lbl });
    });
    txt(svg, 550, 405, "valores ilustrativos", { "text-anchor": "middle", "font-weight": 600, "font-size": 22, fill: "#5E5A70" });
    return E;
  }, function (E, t, final) {
    var c = final ? 10 : t % 12;
    E.niveis.forEach(function (n, i) {
      var on = final ? 1 : lim((c - i * 1.6) / .8);
      if (!final && c > 10.5) on = Math.max(i === 0 ? 1 : 0, 1 - (c - 10.5) / 1.5);
      n.g.setAttribute("opacity", (0.25 + 0.75 * on).toFixed(2));
      n.lbl.setAttribute("opacity", on);
      n.pts.forEach(function (p, k) {
        p.setAttribute("opacity", k / n.pts.length < on ? 1 : 0);
        p.setAttribute("transform", final ? "" : "translate(0 " + (Math.sin(t * 1.5 + k) * 1.5).toFixed(1) + ")");
      });
    });
  });

  /* ---------- am-sol ---------- */
  cria("am-sol", function (box) {
    var W = 900, H = 440, svg = svgBase(box, W, H), E = { svg: svg, setas: [] };
    E.sol = el("circle", { cx: 450, cy: 90, r: 62, fill: "#FFD10C", stroke: "#E0A800", "stroke-width": 4 }, svg);
    txt(svg, 450, 100, "Sol", { "text-anchor": "middle", "font-weight": 800, "font-size": 32, fill: "#292B2C", "font-family": TIT });
    var alvos = [[110, "vento", "eólica"], [337, "chuva e rios", "hidrelétrica"], [563, "fotossíntese", "biomassa"], [790, "fósseis", "milhões de anos"]];
    alvos.forEach(function (a, i) {
      var g = el("g", {}, svg);
      var linha = el("line", { x1: 450, y1: 160, x2: a[0], y2: 300, stroke: "#E0A800", "stroke-width": 6, "stroke-dasharray": "14 10", "stroke-linecap": "round" }, g);
      el("rect", { x: a[0] - 100, y: 305, width: 200, height: 110, rx: 24, fill: i === 3 ? "#EDE9E4" : "#fff", stroke: i === 3 ? "#5E5A70" : "#6551D1", "stroke-width": 3 }, g);
      txt(g, a[0], 350, a[1], { "text-anchor": "middle", "font-weight": 800, "font-size": 26, fill: "#3F2FA0", "font-family": TIT });
      txt(g, a[0], 392, a[2], { "text-anchor": "middle", "font-weight": 700, "font-size": 23, fill: i === 3 ? "#5E5A70" : "#292B2C" });
      E.setas.push({ g: g, l: linha });
    });
  return E;
  }, function (E, t, final) {
    E.sol.setAttribute("r", final ? 62 : (62 + Math.sin(t * 1.2) * 2).toFixed(1));
    E.setas.forEach(function (s, i) {
      var on = final ? 1 : lim((t - i * 1.2) / .8);
      s.g.setAttribute("opacity", (0.15 + 0.85 * on).toFixed(2));
      s.l.setAttribute("stroke-dashoffset", final ? 0 : (-t * 30) % 24);
    });
  });
})();
