/* Animações de Radioatividade, partes 3 e 4 (Química, PISM III): datação, transmutação, fissão, usina, fusão, aplicações e riscos.
   Regra: só se movem na tela aberta (.slide.ativo) e depois que a figura aparece (data-anima-passo);
   com prefers-reduced-motion, cada uma mostra o quadro final, parado. Cada uma toca uma vez e fica no quadro final
   (os núcleos vibram de leve; nada pisca), menos nu-usina, que circula a água devagar, em ciclo.
   - nu-c14        16 núcleos de carbono-14 de um osso; o relógio anda 0 → 5730 → 11 460 anos e os núcleos viram nitrogênio-14
                   (16 → 8 → 4): um quarto depois de 2 meias-vidas.
   - nu-rutherford a partícula alfa entra no núcleo de nitrogênio-14; sai um próton e fica o oxigênio-17 (somas 18 e 9).
   - nu-cadeia     um nêutron parte um urânio-235 em dois fragmentos; os 3 nêutrons partem 3 núcleos, e os 9 nêutrons, 9 núcleos (1 → 3 → 9).
   - nu-usina      esquema da usina de água pressurizada: as barras de controle descem e sobem; a água do circuito primário
                   (vermelha) e o vapor do secundário (azul) circulam; a turbina gira.
   - nu-fusao      deutério e trítio se aproximam, se fundem em hélio-4 e soltam um nêutron rápido.
   - nu-irradia    à esquerda, a fonte ilumina a maçã com gama e é retirada: a maçã não emite nada (irradiada);
                   à direita, grãos radioativos dentro da maçã emitem o tempo todo (contaminada).
   - nu-protecao   uma fonte gama; a pessoa se afasta (menos raios a atingem) e depois uma parede de chumbo barra os raios. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "Figtree,'Segoe UI',sans-serif";
  var ROXO = "#6551D1", ROXO_E = "#3F2FA0", LILAS = "#EFEBFF", AMAR = "#FFD10C", VERM = "#D9402B", CINZA = "#8C84B8";

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-family": FONTE, "font-size": 24, fill: ROXO_E }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function parado() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; }
  function faixa(t, a, b) { return suave((t - a) / (b - a)); }
  function sorteio(i) { var x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); }
  function treme(t, f) { return [1.3 * Math.sin(t * 4.3 + f), 1.3 * Math.cos(t * 3.7 + f * 1.7)]; }
  function pos(g, x, y, s) { g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")" + (s !== undefined ? " scale(" + s.toFixed(3) + ")" : "")); }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 " + w + " " + h, "aria-hidden": "true" }, box);
    svg.style.cssText = "display:block;width:100%;height:100%;overflow:visible";
    return svg;
  }
  function gradientes() {
    if (document.getElementById("nu-defs")) return;
    var svg = el("svg", { id: "nu-defs", width: 0, height: 0, "aria-hidden": "true" });
    svg.style.position = "absolute";
    var defs = el("defs", {}, svg);
    [["p", "#FF9A8A", VERM], ["n", "#E4E0F2", "#9A93B8"], ["u", "#B7ACF7", ROXO], ["c", "#B7ACF7", ROXO], ["x", "#D8D4E6", "#8E88A6"], ["f", "#FFF3B0", "#F5B800"]].forEach(function (c) {
      var g = el("radialGradient", { id: "nu-" + c[0], cx: ".35", cy: ".3", r: ".8" }, defs);
      el("stop", { offset: "0", "stop-color": c[1] }, g);
      el("stop", { offset: "1", "stop-color": c[2] }, g);
    });
    var b = el("radialGradient", { id: "nu-brilho", cx: ".5", cy: ".5", r: ".5" }, defs);
    el("stop", { offset: "0", "stop-color": AMAR, "stop-opacity": ".75" }, b);
    el("stop", { offset: "1", "stop-color": AMAR, "stop-opacity": "0" }, b);
    document.body.appendChild(svg);
  }
  /* núcleo: bolinhas de prótons (vermelhas) e nêutrons (cinza) num cacho */
  function nucleo(pai, np, nn, r) {
    r = r || 9;
    var g = el("g", {}, pai), tot = np + nn, ang = 2.399963, feitos = 0;
    for (var i = 0; i < tot; i++) {
      var raio = r * 0.95 * Math.sqrt(i + 0.4), a = i * ang;
      var ehP = Math.floor((i + 1) * np / tot) > feitos; if (ehP) feitos++;
      el("circle", { cx: (raio * Math.cos(a)).toFixed(1), cy: (raio * Math.sin(a)).toFixed(1), r: r, fill: ehP ? "url(#nu-p)" : "url(#nu-n)", stroke: ehP ? "#8E2115" : "#7C7596", "stroke-width": 1.2 }, g);
    }
    return g;
  }
  function particula(pai, tipo, r) {
    r = r || 9;
    var g = el("g", {}, pai);
    el("circle", { r: r, fill: tipo === "p" ? "url(#nu-p)" : "url(#nu-n)", stroke: tipo === "p" ? "#8E2115" : "#7C7596", "stroke-width": 1.2 }, g);
    return g;
  }
  function bola(pai, cor, r, rot, corTxt) {
    var g = el("g", {}, pai);
    el("circle", { r: r, fill: "url(#nu-" + cor + ")", stroke: cor === "c" || cor === "u" ? ROXO_E : "#7C7596", "stroke-width": 2 }, g);
    if (rot) txt(g, 0, 7, rot, { "text-anchor": "middle", "font-weight": 800, "font-size": r > 26 ? 20 : 16, fill: corTxt || "#fff" });
    return g;
  }

  function cria(nome, monta, desenha, ciclo) {
    function prepara(box) { gradientes(); var E = box._nu = monta(box); E.vez = 0; desenha(E, 0, false); return E; }
    window.QuarksAnimacoes[nome] = {
      inicia: prepara,
      zera: function (box) { if (box._nu) box._nu.vez = -1; prepara(box); },
      roda: function (box) {
        if (box._nu) box._nu.vez = -1;
        var E = prepara(box), slide = box.closest(".slide");
        if (parado()) { desenha(E, 999, true); return; }
        var t0 = null, ultimo = 0, pausa = 0;
        function quadro(agora) {
          if (box._nu !== E || E.vez !== 0) return;
          if (slide && !slide.classList.contains("ativo")) { t0 = null; requestAnimationFrame(quadro); return; }
          if (t0 === null) t0 = agora - pausa;
          if (agora - ultimo > 33) { ultimo = agora; pausa = agora - t0; desenha(E, pausa / 1000, false); }
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      }
    };
  }

  /* ---------- nu-c14 ---------- */
  cria("nu-c14", function (box) {
    var svg = svgBase(box, 900, 420), E = { svg: svg, nuc: [] };
    el("rect", { x: 20, y: 20, width: 860, height: 250, rx: 30, fill: LILAS, stroke: "#D9D2F5", "stroke-width": 2 }, svg);
    txt(svg, 50, 62, "Carbono-14 num osso", { "font-weight": 800, "font-size": 26 });
    E.lbl = txt(svg, 850, 62, "16 núcleos", { "text-anchor": "end", "font-weight": 800, "font-size": 26, fill: ROXO });
    for (var i = 0; i < 16; i++) {
      var x = 110 + (i % 8) * 95, y = 125 + Math.floor(i / 8) * 95;
      var g = el("g", {}, svg);
      var c = bola(g, "c", 30, "C", "#fff");
      var nn = bola(g, "x", 30, "N", "#4B4466"); nn.setAttribute("opacity", 0);
      E.nuc.push({ g: g, c: c, n: nn, x: x, y: y, ordem: 0 });
    }
    /* ordem de decaimento: 8 na 1ª meia-vida, 4 na 2ª */
    var ord = [3, 9, 14, 0, 6, 11, 4, 13, 1, 7, 10, 15, 2, 5, 8, 12];
    ord.forEach(function (k, j) { E.nuc[k].ordem = j; });
    /* linha do tempo */
    el("path", { d: "M80 340 H820", stroke: "#C9C1EE", "stroke-width": 10, "stroke-linecap": "round" }, svg);
    E.barra = el("path", { d: "M80 340 H80", stroke: ROXO, "stroke-width": 10, "stroke-linecap": "round" }, svg);
    [[80, "0"], [450, "5730 anos"], [820, "11 460 anos"]].forEach(function (m) {
      el("circle", { cx: m[0], cy: 340, r: 10, fill: "#fff", stroke: ROXO, "stroke-width": 4 }, svg);
      txt(svg, m[0], 385, m[1], { "text-anchor": "middle", "font-size": 22, "font-weight": 700 });
    });
    E.frac = [txt(svg, 80, 312, "1", { "text-anchor": "middle", "font-weight": 800, fill: ROXO }),
              txt(svg, 450, 312, "1/2", { "text-anchor": "middle", "font-weight": 800, fill: ROXO, opacity: 0 }),
              txt(svg, 820, 312, "1/4", { "text-anchor": "middle", "font-weight": 800, fill: VERM, opacity: 0 })];
    return E;
  }, function (E, t, fim) {
    var T = fim ? 99 : t, u = Math.min(1, Math.max(0, (T - 0.6) / 7));
    var x = 80 + 740 * u;
    E.barra.setAttribute("d", "M80 340 H" + x.toFixed(1));
    var meias = 2 * u, vivos = 0;
    E.nuc.forEach(function (o, i) {
      /* o j-ésimo decai quando 16·(1/2)^meias cai abaixo de 16 − j */
      var restantes = 16 * Math.pow(0.5, meias), k = Math.max(0, Math.min(1, (16 - restantes - o.ordem) * 2 - 1));
      if (o.ordem >= 12) k = 0;
      o.c.setAttribute("opacity", (1 - k).toFixed(2));
      o.n.setAttribute("opacity", k.toFixed(2));
      if (k < 0.5) vivos++;
      var d = treme(T, i);
      pos(o.g, o.x + d[0], o.y + d[1]);
    });
    E.lbl.textContent = vivos + (vivos === 1 ? " núcleo" : " núcleos");
    E.frac[1].setAttribute("opacity", u >= 0.5 ? 1 : 0);
    E.frac[2].setAttribute("opacity", u >= 0.999 ? 1 : 0);
  });

  /* ---------- nu-rutherford ---------- */
  cria("nu-rutherford", function (box) {
    var svg = svgBase(box, 900, 380), E = { svg: svg };
    E.n14 = nucleo(svg, 7, 7, 10);
    E.o17 = nucleo(svg, 8, 9, 10); E.o17.setAttribute("opacity", 0);
    E.alfa = nucleo(svg, 2, 2, 10);
    E.prot = particula(svg, "p", 10); E.prot.setAttribute("opacity", 0);
    E.r1 = txt(svg, 450, 300, "nitrogênio-14", { "text-anchor": "middle", "font-weight": 800 });
    E.r2 = txt(svg, 120, 120, "alfa", { "text-anchor": "middle", "font-weight": 800, fill: VERM });
    E.r3 = txt(svg, 730, 70, "próton", { "text-anchor": "middle", "font-weight": 800, fill: VERM, opacity: 0 });
    return E;
  }, function (E, t, fim) {
    var T = fim ? 99 : t;
    var ida = faixa(T, 0.4, 2.6), sai = faixa(T, 3.0, 5.0), d = treme(T, 1);
    pos(E.n14, 450 + d[0], 200 + d[1]); E.n14.setAttribute("opacity", ida < 1 ? 1 : 0);
    pos(E.o17, 450 + d[0], 200 + d[1]); E.o17.setAttribute("opacity", ida < 1 ? 0 : 1);
    pos(E.alfa, 120 + 300 * ida, 200 + d[1]); E.alfa.setAttribute("opacity", ida < 1 ? 1 : 0);
    E.prot.setAttribute("opacity", ida < 1 ? 0 : 1);
    pos(E.prot, 480 + 250 * sai, 180 - 80 * sai);
    E.r1.textContent = ida < 1 ? "nitrogênio-14" : "oxigênio-17";
    E.r2.setAttribute("opacity", ida < 1 ? 1 : 0);
    E.r3.setAttribute("opacity", sai > 0.6 ? 1 : 0);
  });

  /* ---------- nu-cadeia ---------- */
  cria("nu-cadeia", function (box) {
    var svg = svgBase(box, 900, 520), E = { svg: svg, ger: [], voos: [] };
    var ys = [[255], [105, 255, 405], [55, 105, 155, 205, 255, 305, 355, 405, 455]], xs = [130, 450, 780], rr = [30, 26, 18];
    E.nlab = [];
    for (var g = 0; g < 3; g++) {
      var lista = [];
      ys[g].forEach(function (y) {
        var o = { x: xs[g], y: y, fr: [] };
        o.anel = el("circle", { cx: xs[g], cy: y, r: rr[g], fill: "none", stroke: AMAR, "stroke-width": 4, opacity: 0 }, svg);
        o.u = bola(svg, "u", rr[g], g < 2 ? "U" : "", "#fff");
        for (var k = 0; k < 2; k++) { var f = bola(svg, "f", rr[g] * 0.62); f.setAttribute("opacity", 0); o.fr.push(f); }
        lista.push(o);
      });
      E.ger.push(lista);
      E.nlab.push(txt(svg, xs[g], 512, ["1 fissão", "3 fissões", "9 fissões"][g], { "text-anchor": "middle", "font-weight": 800, fill: ROXO, opacity: 0 }));
    }
    /* nêutrons: 1 inicial, 3 da geração 1 e 9 da geração 2 */
    E.voos.push({ de: [20, 255], para: [130 - 34, 255], t: [0.3, 1.2], n: particula(svg, "n", 8) });
    for (var a = 0; a < 3; a++) { var alvo = E.ger[1][a]; E.voos.push({ de: [150, 255], para: [alvo.x - 32, alvo.y], t: [2.0, 3.3], n: particula(svg, "n", 8) }); }
    for (var b = 0; b < 9; b++) { var pai2 = E.ger[1][Math.floor(b / 3)], alvo2 = E.ger[2][b]; E.voos.push({ de: [pai2.x + 18, pai2.y], para: [alvo2.x - 24, alvo2.y], t: [4.3, 5.6], n: particula(svg, "n", 7) }); }
    E.voos.forEach(function (v) {
      v.linha = el("path", { d: "M" + v.de[0] + " " + v.de[1] + " L" + v.de[0] + " " + v.de[1], stroke: "#C9C1EE", "stroke-width": 3, "stroke-dasharray": "6 6" }, svg);
      svg.insertBefore(v.linha, svg.firstChild);
    });
    return E;
  }, function (E, t, fim) {
    var T = fim ? 99 : t, quebra = [1.2, 3.3, 5.6];
    E.voos.forEach(function (v) {
      var u = faixa(T, v.t[0], v.t[1]);
      v.linha.setAttribute("d", "M" + v.de[0] + " " + v.de[1] + " L" + (v.de[0] + (v.para[0] - v.de[0]) * u).toFixed(1) + " " + (v.de[1] + (v.para[1] - v.de[1]) * u).toFixed(1));
      v.n.setAttribute("opacity", T >= v.t[0] && u < 1 ? 1 : 0);
      pos(v.n, v.de[0] + (v.para[0] - v.de[0]) * u, v.de[1] + (v.para[1] - v.de[1]) * u);
    });
    E.ger.forEach(function (lista, g) {
      var parte = faixa(T, quebra[g], quebra[g] + 0.7);
      lista.forEach(function (o, i) {
        var d = treme(T, i + g * 7);
        o.u.setAttribute("opacity", parte < 0.3 ? 1 : 0);
        pos(o.u, o.x + d[0], o.y + d[1]);
        o.anel.setAttribute("opacity", parte > 0 && parte < 1 ? (1 - parte).toFixed(2) : 0);
        o.anel.setAttribute("r", (10 + 30 * parte).toFixed(1));
        o.fr.forEach(function (f, k) {
          f.setAttribute("opacity", parte >= 0.3 ? 1 : 0);
          pos(f, o.x + (k ? 1 : -1) * (6 + 12 * parte) + d[0], o.y + d[1]);
        });
      });
      E.nlab[g].setAttribute("opacity", parte > 0.5 ? 1 : 0);
    });
  });

  /* ---------- nu-usina (em ciclo) ---------- */
  cria("nu-usina", function (box) {
    var svg = svgBase(box, 1100, 460), E = { svg: svg, pri: [], sec: [], mar: [] };
    /* contenção e reator */
    el("path", { d: "M40 440 V150 A170 130 0 0 1 380 150 V440 Z", fill: "#F6F4FC", stroke: "#B9B0E8", "stroke-width": 4 }, svg);
    txt(svg, 210, 432, "contenção", { "text-anchor": "middle", "font-size": 20, fill: CINZA });
    el("rect", { x: 80, y: 200, width: 120, height: 200, rx: 26, fill: "#FFF7D6", stroke: "#C99A00", "stroke-width": 3 }, svg);
    E.brilho = el("ellipse", { cx: 140, cy: 320, rx: 90, ry: 110, fill: "url(#nu-brilho)" }, svg);
    for (var i = 0; i < 4; i++) el("rect", { x: 96 + i * 26, y: 250, width: 12, height: 130, rx: 5, fill: "#F5B800" }, svg);
    E.barras = el("g", {}, svg);
    for (var j = 0; j < 3; j++) el("rect", { x: 108 + j * 26, y: 120, width: 10, height: 150, rx: 4, fill: "#5E5A70" }, E.barras);
    txt(svg, 140, 108, "reator", { "text-anchor": "middle", "font-size": 20, "font-weight": 700 });
    /* gerador de vapor */
    el("rect", { x: 270, y: 180, width: 90, height: 220, rx: 30, fill: "#EAF3FF", stroke: "#6C8FD6", "stroke-width": 3 }, svg);
    txt(svg, 315, 172, "gerador de vapor", { "text-anchor": "middle", "font-size": 18, "font-weight": 700 });
    /* circuito primário (retângulo arredondado entre reator e gerador) */
    E.caminhoP = [[200, 230], [270, 230], [270, 370], [200, 370]];
    el("path", { d: "M200 230 H270 M270 370 H200", stroke: "#F3B3A8", "stroke-width": 14, "stroke-linecap": "round" }, svg);
    /* circuito secundário: gerador -> turbina -> condensador -> gerador */
    E.caminhoS = [[360, 210], [620, 210], [620, 330], [820, 330], [820, 400], [360, 400]];
    el("path", { d: "M360 210 H620 V330 H820 V400 H360", fill: "none", stroke: "#BFD3F5", "stroke-width": 14, "stroke-linejoin": "round", "stroke-linecap": "round" }, svg);
    /* turbina */
    E.turb = el("g", {}, svg);
    for (var p = 0; p < 6; p++) el("path", { d: "M0 0 L46 -10 L46 10 Z", fill: ROXO, transform: "rotate(" + (p * 60) + ")" }, E.turb);
    el("circle", { r: 12, fill: "#fff", stroke: ROXO_E, "stroke-width": 4 }, E.turb);
    txt(svg, 620, 140, "turbina", { "text-anchor": "middle", "font-size": 20, "font-weight": 700 });
    el("path", { d: "M670 210 H760", stroke: "#5E5A70", "stroke-width": 8 }, svg);
    el("rect", { x: 760, y: 170, width: 110, height: 80, rx: 22, fill: "#FFF3B0", stroke: "#C99A00", "stroke-width": 3 }, svg);
    txt(svg, 815, 217, "gerador", { "text-anchor": "middle", "font-size": 19, "font-weight": 700 });
    E.raio = txt(svg, 905, 220, "⚡", { "font-size": 36, fill: "#C99A00" });
    /* condensador e mar */
    el("rect", { x: 780, y: 300, width: 90, height: 130, rx: 22, fill: "#EAF3FF", stroke: "#6C8FD6", "stroke-width": 3 }, svg);
    txt(svg, 825, 455, "condensador", { "text-anchor": "middle", "font-size": 18, "font-weight": 700 });
    el("path", { d: "M900 360 H1080", stroke: "#9CC3EA", "stroke-width": 16, "stroke-linecap": "round" }, svg);
    txt(svg, 990, 340, "água do mar", { "text-anchor": "middle", "font-size": 18, fill: "#3A6EA5", "font-weight": 700 });
    for (var a = 0; a < 5; a++) E.mar.push(el("circle", { r: 6, fill: "#3A6EA5" }, svg));
    for (var b = 0; b < 4; b++) E.pri.push(el("circle", { r: 7, fill: VERM }, svg));
    for (var c = 0; c < 10; c++) E.sec.push(el("circle", { r: 7, fill: "#3A6EA5" }, svg));
    return E;
  }, function (E, t, fim) {
    var T = fim ? 0 : t;
    /* barras: descem e sobem devagar (ciclo de 12 s) */
    var h = 30 + 30 * Math.sin(T * 2 * Math.PI / 12);
    E.barras.setAttribute("transform", "translate(0 " + h.toFixed(1) + ")");
    E.brilho.setAttribute("opacity", (0.95 - h / 120).toFixed(2));
    function anda(lista, cam, vel, fase) {
      var tot = 0, seg = [];
      for (var i = 0; i < cam.length; i++) { var a = cam[i], b = cam[(i + 1) % cam.length]; var l = Math.hypot(b[0] - a[0], b[1] - a[1]); seg.push(l); tot += l; }
      lista.forEach(function (bol, k) {
        var s = ((T * vel + k * tot / lista.length + fase) % tot + tot) % tot, i = 0;
        while (s > seg[i]) { s -= seg[i]; i++; }
        var a = cam[i], b = cam[(i + 1) % cam.length], u = s / seg[i];
        bol.setAttribute("cx", (a[0] + (b[0] - a[0]) * u).toFixed(1));
        bol.setAttribute("cy", (a[1] + (b[1] - a[1]) * u).toFixed(1));
      });
    }
    anda(E.pri, E.caminhoP, 45, 0);
    anda(E.sec, E.caminhoS, 70, 0);
    E.mar.forEach(function (m, k) { var x = 900 + ((T * 50 + k * 36) % 180); m.setAttribute("cx", x.toFixed(1)); m.setAttribute("cy", 360); });
    E.turb.setAttribute("transform", "translate(620 210) rotate(" + ((T * 70) % 360).toFixed(1) + ")");
  });

  /* ---------- nu-fusao ---------- */
  cria("nu-fusao", function (box) {
    var svg = svgBase(box, 820, 380), E = { svg: svg };
    E.calor = el("ellipse", { cx: 410, cy: 190, rx: 260, ry: 150, fill: "url(#nu-brilho)", opacity: 0 }, svg);
    E.d = nucleo(svg, 1, 1, 13);
    E.t = nucleo(svg, 1, 2, 13);
    E.he = nucleo(svg, 2, 2, 13); E.he.setAttribute("opacity", 0);
    E.n = particula(svg, "n", 13); E.n.setAttribute("opacity", 0);
    E.ld = txt(svg, 110, 120, "deutério", { "text-anchor": "middle", "font-weight": 800 });
    E.lt = txt(svg, 710, 120, "trítio", { "text-anchor": "middle", "font-weight": 800 });
    E.lhe = txt(svg, 410, 300, "hélio-4", { "text-anchor": "middle", "font-weight": 800, opacity: 0 });
    E.ln = txt(svg, 720, 60, "nêutron + energia", { "text-anchor": "middle", "font-weight": 800, fill: VERM, opacity: 0 });
    E.lc = txt(svg, 410, 40, "milhões de graus: plasma", { "text-anchor": "middle", "font-weight": 700, fill: "#B88A00", opacity: 0 });
    return E;
  }, function (E, t, fim) {
    var T = fim ? 99 : t, junta = faixa(T, 1.0, 3.4), sai = faixa(T, 3.8, 5.6), d = treme(T * 2, 3);
    E.calor.setAttribute("opacity", (0.9 * faixa(T, 0.2, 1.4)).toFixed(2));
    E.lc.setAttribute("opacity", faixa(T, 0.4, 1.4).toFixed(2));
    var fundiu = junta >= 1;
    pos(E.d, 110 + 270 * junta + d[0], 190 + d[1]); E.d.setAttribute("opacity", fundiu ? 0 : 1);
    pos(E.t, 710 - 270 * junta - d[0], 190 - d[1]); E.t.setAttribute("opacity", fundiu ? 0 : 1);
    pos(E.he, 410 + d[0] * 0.5, 190 + d[1] * 0.5); E.he.setAttribute("opacity", fundiu ? 1 : 0);
    E.n.setAttribute("opacity", fundiu ? 1 : 0);
    pos(E.n, 440 + 280 * sai, 170 - 90 * sai);
    E.ld.setAttribute("opacity", fundiu ? 0 : 1); E.lt.setAttribute("opacity", fundiu ? 0 : 1);
    E.lhe.setAttribute("opacity", fundiu ? 1 : 0); E.ln.setAttribute("opacity", sai > 0.5 ? 1 : 0);
  });

  /* ---------- nu-irradia ---------- */
  function maca(pai, x, y) {
    var g = el("g", { transform: "translate(" + x + " " + y + ")" }, pai);
    el("path", { d: "M0 -58 C-36 -84 -92 -52 -86 6 C-80 66 -36 92 0 76 C36 92 80 66 86 6 C92 -52 36 -84 0 -58 Z", fill: "#E8574A", stroke: "#9C2B22", "stroke-width": 3 }, g);
    el("path", { d: "M2 -60 C4 -78 12 -88 22 -94", stroke: "#6B4A2B", "stroke-width": 6, fill: "none", "stroke-linecap": "round" }, g);
    el("path", { d: "M14 -76 C30 -96 54 -92 58 -84 C44 -70 26 -70 14 -76 Z", fill: "#4E9F5A" }, g);
    return g;
  }
  cria("nu-irradia", function (box) {
    var svg = svgBase(box, 1040, 400), E = { svg: svg, raios: [], grao: [], emit: [] };
    [[20, "Irradiada"], [540, "Contaminada"]].forEach(function (p) {
      el("rect", { x: p[0], y: 20, width: 480, height: 360, rx: 30, fill: LILAS, stroke: "#D9D2F5", "stroke-width": 2 }, svg);
      txt(svg, p[0] + 240, 62, p[1], { "text-anchor": "middle", "font-weight": 800, "font-size": 28 });
    });
    /* fonte gama à esquerda */
    E.fonte = el("g", {}, svg);
    el("rect", { x: -34, y: -40, width: 68, height: 80, rx: 14, fill: "#5E5A70" }, E.fonte);
    txt(E.fonte, 0, 8, "γ", { "text-anchor": "middle", "font-size": 34, "font-weight": 800, fill: AMAR });
    for (var i = 0; i < 5; i++) E.raios.push(el("path", { d: "M0 0", stroke: AMAR, "stroke-width": 5, "stroke-linecap": "round", fill: "none" }, svg));
    maca(svg, 340, 230);
    E.l1 = txt(svg, 260, 360, "não emite nada", { "text-anchor": "middle", "font-weight": 800, fill: ROXO, opacity: 0 });
    /* maçã contaminada */
    maca(svg, 780, 230);
    for (var k = 0; k < 5; k++) {
      var gx = 780 + (sorteio(k + 3) - 0.5) * 100, gy = 230 + (sorteio(k + 9) - 0.5) * 90;
      E.grao.push([gx, gy]);
      el("circle", { cx: gx, cy: gy, r: 6, fill: AMAR, stroke: "#8E6A00", "stroke-width": 1.5 }, svg);
      E.emit.push(el("path", { d: "M0 0", stroke: "#B88A00", "stroke-width": 3, "stroke-linecap": "round", fill: "none" }, svg));
    }
    E.l2 = txt(svg, 780, 360, "emite o tempo todo", { "text-anchor": "middle", "font-weight": 800, fill: VERM });
    return E;
  }, function (E, t, fim) {
    var T = fim ? 99 : t, sai = faixa(T, 3.2, 4.6);
    pos(E.fonte, 90 - 160 * sai, 230);
    E.fonte.setAttribute("opacity", (1 - sai).toFixed(2));
    E.raios.forEach(function (r, i) {
      var on = sai < 0.2, f = ((T * 1.4 + i / 5) % 1);
      var x0 = 130 + 150 * f, y0 = 200 + i * 15;
      r.setAttribute("d", on ? "M" + x0.toFixed(1) + " " + y0 + " h34" : "M0 0");
    });
    E.l1.setAttribute("opacity", sai > 0.9 ? 1 : 0);
    E.grao.forEach(function (g, k) {
      var f = ((T * 0.9 + k * 0.21) % 1), a = k * 1.3 + 0.4, r0 = 12 + 70 * f;
      E.emit[k].setAttribute("d", fim ? "M" + (g[0] + 12 * Math.cos(a)).toFixed(1) + " " + (g[1] + 12 * Math.sin(a)).toFixed(1) + " l" + (20 * Math.cos(a)).toFixed(1) + " " + (20 * Math.sin(a)).toFixed(1)
        : "M" + (g[0] + r0 * Math.cos(a)).toFixed(1) + " " + (g[1] + r0 * Math.sin(a)).toFixed(1) + " l" + (16 * Math.cos(a)).toFixed(1) + " " + (16 * Math.sin(a)).toFixed(1));
      E.emit[k].setAttribute("opacity", fim ? 1 : (1 - f).toFixed(2));
    });
  });

  /* ---------- nu-protecao ---------- */
  cria("nu-protecao", function (box) {
    var svg = svgBase(box, 1000, 420), E = { svg: svg, raios: [] };
    el("rect", { x: 20, y: 20, width: 960, height: 380, rx: 30, fill: LILAS, stroke: "#D9D2F5", "stroke-width": 2 }, svg);
    var f = el("g", { transform: "translate(110 210)" }, svg);
    el("circle", { r: 34, fill: "#5E5A70" }, f);
    txt(f, 0, 11, "γ", { "text-anchor": "middle", "font-size": 34, "font-weight": 800, fill: AMAR });
    var cp = el("clipPath", { id: "nu-prot-clip" }, el("defs", {}, svg));
    el("rect", { x: 24, y: 24, width: 952, height: 372, rx: 28 }, cp);
    var grp = el("g", { "clip-path": "url(#nu-prot-clip)" }, svg);
    for (var i = 0; i < 13; i++) E.raios.push(el("path", { d: "M0 0", stroke: "#E0A800", "stroke-width": 4, "stroke-linecap": "round", fill: "none" }, grp));
    E.pessoa = el("g", {}, svg);
    el("circle", { cx: 0, cy: -70, r: 22, fill: ROXO }, E.pessoa);
    el("rect", { x: -24, y: -44, width: 48, height: 96, rx: 20, fill: ROXO }, E.pessoa);
    E.chumbo = el("rect", { x: 590, y: 70, width: 44, height: 280, rx: 10, fill: "#7A7F8C", stroke: "#4B4F5A", "stroke-width": 3, opacity: 0 }, svg);
    E.lc = txt(svg, 612, 60, "chumbo", { "text-anchor": "middle", "font-weight": 800, opacity: 0 });
    E.cont = txt(svg, 950, 60, "", { "text-anchor": "end", "font-weight": 800, fill: VERM });
    E.fase = txt(svg, 50, 380, "", { "font-weight": 800, fill: ROXO });
    return E;
  }, function (E, t, fim) {
    var T = fim ? 99 : t, afasta = faixa(T, 1.0, 4.0), parede = faixa(T, 5.0, 6.0);
    var xp = 330 + 520 * afasta;
    pos(E.pessoa, xp, 220);
    E.chumbo.setAttribute("opacity", parede.toFixed(2)); E.lc.setAttribute("opacity", parede.toFixed(2));
    var atingem = 0;
    E.raios.forEach(function (r, i) {
      var a = (i - 6) * 0.075, f = ((T * 0.8 + i * 0.137) % 1), L = 900;
      var x0 = 110 + 40 * Math.cos(a), y0 = 210 + 40 * Math.sin(a);
      var xmax = 110 + L * Math.cos(a), yAtP = 210 + (xp - 110) * Math.tan(a);
      var bate = Math.abs(yAtP - 210) < 60;
      var limite = parede > 0.5 ? 590 : (bate ? xp - 26 : 960);
      if (bate && parede <= 0.5) atingem++;
      var xa = x0 + (limite - x0) * f, xb = Math.min(limite, xa + 40);
      if (fim) { xa = limite - 40; xb = limite; }
      r.setAttribute("d", "M" + xa.toFixed(1) + " " + (210 + (xa - 110) * Math.tan(a)).toFixed(1) + " L" + xb.toFixed(1) + " " + (210 + (xb - 110) * Math.tan(a)).toFixed(1));
    });
    E.cont.textContent = "raios na pessoa: " + atingem;
    E.fase.textContent = parede > 0.5 ? "blindagem" : (afasta > 0.05 ? "distância" : "perto da fonte");
  });
})();
