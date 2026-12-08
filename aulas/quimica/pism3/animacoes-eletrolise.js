/* Animações de Eletrólise e Metalurgia (Química, PISM III). Prefixo el3-.
   Regra: só se movem na tela aberta (.slide.ativo) e depois que a figura aparece (data-anima-passo);
   com prefers-reduced-motion, cada uma mostra o quadro final, parado.
   - el3-cuba       cuba eletrolítica com gerador: data-modo="geral" (cátions vão ao cátodo, ânions ao ânodo),
                    "ignea" (NaCl fundido: sódio no cátodo, bolhas de Cl2 no ânodo),
                    "cuso4" (CuSO4 aquoso: cobre se deposita no cátodo, bolhas de O2 no ânodo).
   - el3-agua       eletrólise da água com H2SO4: o gás do cátodo (H2) ocupa o dobro do volume do gás do ânodo (O2).
   - el3-galvano    eletrodo ativo: data-modo="niquel" (o níquel do ânodo passa para a peça),
                    "refino" (cobre impuro → cobre puro; Zn e Fe ficam na solução; Ag cai na lama anódica).
   - el3-altoforno  alto-forno: a carga desce, os gases sobem, sai ferro-gusa embaixo com a escória por cima.
   - el3-gota       a pilha da ferrugem numa gota: o ferro se oxida no centro, os elétrons vão pelo metal até a borda,
                    onde o O2 se reduz; a ferrugem aparece entre os dois.
   - el3-sacrificio metal de sacrifício: o bloco de magnésio se desgasta e manda elétrons para o cano de ferro.
   - el3-aluminio   cuba de Hall-Héroult: o alumínio líquido se junta no fundo e os ânodos de grafite se gastam (CO2 sobe). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "Figtree,'Segoe UI',sans-serif";
  var ROXO = "#6551D1", ROXO_T = "#3F2FA0", CARVAO = "#292B2C", CINZA = "#8C84B8", AMARELO = "#FFD10C";
  var ANION = "#1F9D7A", COBRE = "#C8702E", NIQUEL = "#8E99A8", FERRO = "#6E7177", FERRUGEM = "#A4512A", AGUA = "#DCEBFA", GRAFITE = "#4A4A52";

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-family": FONTE, "font-size": 22, "font-weight": 700, fill: CARVAO }, at || {}), pai);
    t.innerHTML = s;
    return t;
  }
  function parado() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function lim(u) { return Math.max(0, Math.min(1, u)); }
  function suave(u) { u = lim(u); return u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; }
  function sorteio(i) { var x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); }
  function sub(s) { return s.replace(/_(\d+)/g, '<tspan baseline-shift="sub" font-size="70%">$1</tspan>').replace(/\^([0-9]*[+\-−])/g, '<tspan baseline-shift="super" font-size="68%">$1</tspan>'); }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 " + w + " " + h, "aria-hidden": "true" }, box);
    svg.style.cssText = "display:block;width:100%;height:100%;overflow:visible";
    return svg;
  }
  function seta(pai, x0, y0, x1, y1, cor, larg) {
    var g = el("g", {}, pai), ang = Math.atan2(y1 - y0, x1 - x0), p = 14;
    el("line", { x1: x0, y1: y0, x2: x1 - Math.cos(ang) * 5, y2: y1 - Math.sin(ang) * 5, stroke: cor, "stroke-width": larg || 4, "stroke-linecap": "round" }, g);
    el("path", { d: "M" + (x1 - p * Math.cos(ang - .45)) + " " + (y1 - p * Math.sin(ang - .45)) + " L" + x1 + " " + y1 + " L" +
                 (x1 - p * Math.cos(ang + .45)) + " " + (y1 - p * Math.sin(ang + .45)), fill: "none", stroke: cor, "stroke-width": larg || 4,
                 "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
    return g;
  }
  function on(e, v) { e.setAttribute("opacity", lim(v).toFixed(2)); }

  /* Motor comum: monta(box) devolve o estado; desenha(E, t) põe o quadro do instante t (s). */
  function cria(nome, monta, desenha, tfinal) {
    function prepara(box) { var E = box._el3 = monta(box); E.vez = 0; desenha(E, 0); return E; }
    window.QuarksAnimacoes[nome] = {
      inicia: prepara,
      zera: function (box) { if (box._el3) box._el3.vez = -1; prepara(box); },
      roda: function (box) {
        if (box._el3) box._el3.vez = -1;
        var E = prepara(box), slide = box.closest(".slide");
        if (parado()) { desenha(E, tfinal || 30); return; }
        var t0 = null, ultimo = 0, pausa = 0;
        function quadro(agora) {
          if (box._el3 !== E || E.vez !== 0) return;
          if (slide && !slide.classList.contains("ativo")) { t0 = null; requestAnimationFrame(quadro); return; }
          if (t0 === null) t0 = agora - pausa;
          if (agora - ultimo > 33) { ultimo = agora; pausa = agora - t0; desenha(E, pausa / 1000); }
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      }
    };
  }

  /* gerador de corrente contínua com os fios até dois eletrodos (x1 à esquerda, ligado ao polo −; x2 à direita, ao polo +) */
  function gerador(svg, x1, x2, yTopo, yGer) {
    var g = el("g", {}, svg), xm = (x1 + x2) / 2;
    el("path", { d: "M" + x1 + " " + yTopo + " V" + yGer + " H" + (xm - 34) + " M" + (xm + 34) + " " + yGer + " H" + x2 + " V" + yTopo,
                 fill: "none", stroke: CARVAO, "stroke-width": 4, "stroke-linejoin": "round" }, g);
    el("rect", { x: xm - 34, y: yGer - 30, width: 68, height: 60, rx: 14, fill: "#fff", stroke: CARVAO, "stroke-width": 3 }, g);
    el("line", { x1: xm - 8, y1: yGer - 10, x2: xm - 8, y2: yGer + 10, stroke: CARVAO, "stroke-width": 7 }, g);   /* placa curta e grossa: polo − */
    el("line", { x1: xm + 8, y1: yGer - 18, x2: xm + 8, y2: yGer + 18, stroke: CARVAO, "stroke-width": 4 }, g);   /* placa longa e fina: polo + */
    txt(g, xm - 62, yGer - 10, "−", { "font-size": 34, fill: "#1F6FB2", "text-anchor": "middle" });
    txt(g, xm + 62, yGer - 10, "+", { "font-size": 32, fill: "#C2412C", "text-anchor": "middle" });
    return { xm: xm, yGer: yGer };
  }
  /* bolinha de elétron andando por um caminho de pontos (fração u do caminho) */
  function pontoNoCaminho(P, u) {
    var L = 0, seg = [];
    for (var i = 1; i < P.length; i++) { var d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); seg.push(d); L += d; }
    var alvo = (u % 1) * L;
    for (i = 0; i < seg.length; i++) {
      if (alvo <= seg[i]) { var f = alvo / seg[i]; return [P[i][0] + (P[i + 1][0] - P[i][0]) * f, P[i][1] + (P[i + 1][1] - P[i][1]) * f]; }
      alvo -= seg[i];
    }
    return P[P.length - 1];
  }
  function ion(pai, cor, rotulo, r) {
    var g = el("g", {}, pai);
    el("circle", { cx: 0, cy: 0, r: r || 15, fill: cor, stroke: "#fff", "stroke-width": 2 }, g);
    txt(g, 0, 6, rotulo, { "font-size": 15, fill: "#fff", "text-anchor": "middle" });
    return g;
  }
  function poe(g, x, y) { g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")"); }

  /* ---------- el3-cuba ---------- */
  cria("el3-cuba", function (box) {
    var modo = box.dataset.modo || "geral";
    var svg = svgBase(box, 700, 460), E = { modo: modo, svg: svg };
    var xA = 200, xB = 500, yTopo = 150, yFundo = 430;
    /* cuba */
    el("path", { d: "M110 150 V420 Q110 440 130 440 H570 Q590 440 590 420 V150", fill: "none", stroke: CINZA, "stroke-width": 4 }, svg);
    var liq = modo === "ignea" ? "#FDE6C8" : (modo === "cuso4" ? "#CFE3FA" : AGUA);
    el("rect", { x: 112, y: 200, width: 476, height: 238, fill: liq, opacity: .85 }, svg);
    if (modo === "cuso4") E.azul = el("rect", { x: 112, y: 200, width: 476, height: 238, fill: "#3E8EDB", opacity: .35 }, svg);
    gerador(svg, xA, xB, yTopo, 60);
    /* eletrodos */
    el("rect", { x: xA - 16, y: yTopo, width: 32, height: 250, rx: 6, fill: GRAFITE }, svg);
    el("rect", { x: xB - 16, y: yTopo, width: 32, height: 250, rx: 6, fill: GRAFITE }, svg);
    E.deposito = el("rect", { x: xA - 20, y: 230, width: 40, height: 0, rx: 8, fill: modo === "ignea" ? "#A9AEB6" : COBRE, opacity: 0 }, svg);
    txt(svg, xA - 22, 120, "cátodo (−)", { fill: "#1F6FB2", "text-anchor": "end" }); txt(svg, xA - 22, 144, "redução", { "font-size": 19, "font-weight": 600, "text-anchor": "end" });
    txt(svg, xB + 26, 120, "ânodo (+)", { fill: "#C2412C" }); txt(svg, xB + 26, 144, "oxidação", { "font-size": 19, "font-weight": 600 });
    /* íons */
    var catRot = modo === "ignea" ? "Na⁺" : (modo === "cuso4" ? "Cu²⁺" : "+");
    var anRot = modo === "ignea" ? "Cl⁻" : (modo === "cuso4" ? "SO₄²⁻" : "−");
    E.ions = [];
    for (var i = 0; i < 12; i++) {
      var cat = i % 2 === 0;
      var g = ion(svg, cat ? ROXO : ANION, cat ? catRot : anRot, modo === "cuso4" && !cat ? 19 : 15);
      E.ions.push({ g: g, cat: cat, x0: 240 + sorteio(i + 3) * 220, y0: 230 + sorteio(i + 17) * 180, fase: sorteio(i + 31) });
    }
    E.bolhas = [];
    for (i = 0; i < 7; i++) E.bolhas.push(el("circle", { cx: xB + 26, cy: 400, r: 7 + (i % 3) * 2, fill: "#fff", stroke: modo === "ignea" ? "#7FB536" : "#6FA8DC", "stroke-width": 3, opacity: 0 }, svg));
    if (modo !== "geral") txt(svg, xB + 34, 196, modo === "ignea" ? "Cl" + sub("_2") : "O" + sub("_2"), { fill: modo === "ignea" ? "#5C8F1E" : "#2F6FB2" });
    E.eletrons = [];
    for (i = 0; i < 4; i++) E.eletrons.push(el("circle", { r: 7, fill: AMARELO, stroke: "#B58E00", "stroke-width": 2 }, svg));
    E.caminho = [[xB, yTopo], [xB, 60], [384, 60], [316, 60], [xA, 60], [xA, yTopo]];
    E.xA = xA; E.xB = xB;
    return E;
  }, function (E, t) {
    var xA = E.xA, xB = E.xB;
    E.ions.forEach(function (o, i) {
      var ciclo = 6, u = ((t / ciclo) + o.fase) % 1, alvoX = o.cat ? xA + 24 : xB - 24;
      if (E.modo === "cuso4" && !o.cat) { /* o sulfato não descarrega: só passeia */
        poe(o.g, o.x0 + Math.sin(t * .9 + i) * 18, o.y0 + Math.cos(t * .7 + i) * 12); on(o.g, 1); return;
      }
      var x = o.x0 + (alvoX - o.x0) * suave(u), y = o.y0 + Math.sin(t * 1.3 + i) * 6;
      poe(o.g, x, y);
      on(o.g, E.modo === "geral" ? 1 : (u > .9 ? (1 - u) * 10 : Math.min(1, u * 10)));
    });
    var cresce = lim(t / 14);
    if (E.modo !== "geral") {
      on(E.deposito, cresce > 0 ? 1 : 0);
      E.deposito.setAttribute("height", (160 * cresce).toFixed(1));
      E.bolhas.forEach(function (b, i) {
        var u = ((t / 3) + i / 7) % 1;
        b.setAttribute("cy", (400 - u * 200).toFixed(1));
        b.setAttribute("cx", (xB + 26 + Math.sin(t * 3 + i) * 5).toFixed(1));
        on(b, t > .5 ? (u < .9 ? 1 : (1 - u) * 10) : 0);
      });
      if (E.azul) on(E.azul, .35 * (1 - .75 * cresce));
    }
    E.eletrons.forEach(function (e, i) {
      var p = pontoNoCaminho(E.caminho, t / 4 + i / 4);
      e.setAttribute("cx", p[0].toFixed(1)); e.setAttribute("cy", p[1].toFixed(1));
      on(e, p[0] > 312 && p[0] < 388 && p[1] < 70 ? 0 : 1);
    });
  }, 30);

  /* ---------- el3-agua ---------- */
  cria("el3-agua", function (box) {
    var svg = svgBase(box, 560, 460), E = {};
    el("path", { d: "M60 230 V420 Q60 440 80 440 H480 Q500 440 500 420 V230", fill: "none", stroke: CINZA, "stroke-width": 4 }, svg);
    el("rect", { x: 62, y: 260, width: 436, height: 178, fill: AGUA }, svg);
    gerador(svg, 170, 390, 430, 470);
    /* tubos invertidos */
    [170, 390].forEach(function (x) {
      el("rect", { x: x - 40, y: 40, width: 80, height: 370, rx: 18, fill: "#EAF4FD", stroke: CINZA, "stroke-width": 3 }, svg);
      el("rect", { x: x - 10, y: 340, width: 20, height: 100, rx: 4, fill: "#C9CDD6" }, svg);
    });
    E.gasH = el("rect", { x: 133, y: 44, width: 74, height: 0, rx: 14, fill: "#fff", stroke: "#6FA8DC", "stroke-width": 2 }, svg);
    E.gasO = el("rect", { x: 353, y: 44, width: 74, height: 0, rx: 14, fill: "#fff", stroke: "#C2412C", "stroke-width": 2 }, svg);
    E.rotH = txt(svg, 170, 30, "H" + sub("_2"), { "text-anchor": "middle", fill: "#1F6FB2" });
    E.rotO = txt(svg, 390, 30, "O" + sub("_2"), { "text-anchor": "middle", fill: "#C2412C" });
    txt(svg, 110, 476, "cátodo (−)", { "font-size": 19, fill: "#1F6FB2", "text-anchor": "middle" });
    txt(svg, 452, 476, "ânodo (+)", { "font-size": 19, fill: "#C2412C", "text-anchor": "middle" });
    E.bolhas = [];
    for (var i = 0; i < 10; i++) E.bolhas.push({ c: el("circle", { r: 5, fill: "#fff", stroke: i < 7 ? "#6FA8DC" : "#C2412C", "stroke-width": 2 }, svg), x: i < 7 ? 170 : 390, f: sorteio(i + 5) });
    E.v1 = txt(svg, 238, 200, "2 V", { "font-size": 26, fill: "#1F6FB2", opacity: 0 });
    E.v2 = txt(svg, 312, 200, "1 V", { "font-size": 26, fill: "#C2412C", opacity: 0, "text-anchor": "end" });
    return E;
  }, function (E, t) {
    var u = suave(lim(t / 10)), hH = 260 * u, hO = 130 * u;
    E.gasH.setAttribute("height", hH.toFixed(1));
    E.gasO.setAttribute("height", hO.toFixed(1));
    E.bolhas.forEach(function (b, i) {
      var v = ((t / 2) + b.f) % 1, topo = 44 + (b.x === 170 ? hH : hO);
      var y = 336 - v * (336 - topo);
      b.c.setAttribute("cx", (b.x + Math.sin(t * 4 + i) * 8).toFixed(1));
      b.c.setAttribute("cy", y.toFixed(1));
      on(b.c, t < 10 ? 1 : Math.max(0, 1 - (t - 10)));
    });
    on(E.v1, (t - 9) / 1); on(E.v2, (t - 9) / 1);
  }, 12);

  /* ---------- el3-galvano ---------- */
  cria("el3-galvano", function (box) {
    var modo = box.dataset.modo || "niquel";
    var svg = svgBase(box, 700, 460), E = { modo: modo };
    var xA = 200, xB = 500;
    el("path", { d: "M110 150 V420 Q110 440 130 440 H570 Q590 440 590 420 V150", fill: "none", stroke: CINZA, "stroke-width": 4 }, svg);
    el("rect", { x: 112, y: 200, width: 476, height: 238, fill: modo === "refino" ? "#CFE3FA" : "#DDF2E6", opacity: .9 }, svg);
    gerador(svg, xA, xB, 150, 60);
    var cor = modo === "refino" ? COBRE : NIQUEL;
    /* cátodo: peça (chave) ou chapa fina de cobre puro */
    if (modo === "refino") E.cat = el("rect", { x: xA - 8, y: 150, width: 16, height: 250, rx: 4, fill: COBRE }, svg);
    else {
      E.cat = el("path", { d: "M" + (xA - 20) + " 150 V300 a26 26 0 1 0 40 0 V150 Z", fill: "#C9A54A" }, svg);
    }
    E.camada = el(modo === "refino" ? "rect" : "path", modo === "refino" ? { x: xA - 8, y: 150, width: 16, height: 250, rx: 6, fill: "none", stroke: COBRE, "stroke-width": 0 }
      : { d: "M" + (xA - 20) + " 200 V300 a26 26 0 1 0 40 0 V200", fill: "none", stroke: NIQUEL, "stroke-width": 0, "stroke-linejoin": "round" }, svg);
    /* ânodo ativo */
    E.an = el("rect", { x: xB - 28, y: 150, width: 56, height: 250, rx: 6, fill: modo === "refino" ? "#B07040" : NIQUEL }, svg);
    if (modo === "refino") {
      E.manchas = [];
      for (var k = 0; k < 6; k++) E.manchas.push(el("circle", { cx: xB - 16 + (k % 2) * 30, cy: 220 + k * 30, r: 5, fill: k % 3 === 0 ? "#D7DBE0" : "#5D6A78" }, svg));
    }
    txt(svg, xA - 22, 120, modo === "refino" ? "cobre puro (−)" : "peça (−)", { fill: "#1F6FB2", "text-anchor": "end" });
    txt(svg, xB + 22, 120, modo === "refino" ? "cobre impuro (+)" : "níquel (+)", { fill: "#C2412C" });
    E.ions = [];
    for (var i = 0; i < 9; i++) E.ions.push({ g: ion(svg, modo === "refino" ? COBRE : "#5E7FA8", modo === "refino" ? "Cu²⁺" : "Ni²⁺", 17), f: i / 9, y: 230 + sorteio(i + 2) * 160 });
    if (modo === "refino") {
      E.fica = [];
      for (i = 0; i < 4; i++) E.fica.push({ g: ion(svg, i % 2 ? "#5D6A78" : "#7A7F86", i % 2 ? "Zn²⁺" : "Fe²⁺", 17), x: 300 + i * 40, y: 260 + sorteio(i + 9) * 120, i: i });
      E.lama = [];
      for (i = 0; i < 8; i++) E.lama.push(el("circle", { cx: xB - 30 + sorteio(i + 40) * 60, cy: 420 + sorteio(i + 50) * 12, r: 5, fill: "#D7DBE0", stroke: "#9AA0A6", "stroke-width": 1.5, opacity: 0 }, svg));
      E.rotLama = txt(svg, xB + 40, 430, "lama", { "font-size": 19, fill: CARVAO, opacity: 0 });
    }
    E.eletrons = [];
    for (i = 0; i < 4; i++) E.eletrons.push(el("circle", { r: 7, fill: AMARELO, stroke: "#B58E00", "stroke-width": 2 }, svg));
    E.caminho = [[xB, 150], [xB, 60], [384, 60], [316, 60], [xA, 60], [xA, 150]];
    E.xA = xA; E.xB = xB;
    return E;
  }, function (E, t) {
    var g = lim(t / 16), xA = E.xA, xB = E.xB;
    var larg = 56 - 26 * g;
    E.an.setAttribute("width", larg.toFixed(1)); E.an.setAttribute("x", (xB - larg / 2).toFixed(1));
    if (E.modo === "refino") {
      E.cat.setAttribute("width", (16 + 26 * g).toFixed(1)); E.cat.setAttribute("x", (xA - 8 - 13 * g).toFixed(1));
      E.manchas.forEach(function (m, k) { m.setAttribute("cx", (xB - larg / 2 + 10 + (k % 2) * (larg - 20)).toFixed(1)); on(m, 1 - g); });
      E.lama.forEach(function (c, i) { on(c, lim(g * 8 - i)); });
      on(E.rotLama, g > .2 ? 1 : 0);
      E.fica.forEach(function (o) { poe(o.g, o.x + Math.sin(t * .8 + o.i) * 20, o.y + Math.cos(t * .6 + o.i) * 14); on(o.g, lim(g * 6 - o.i * .5)); });
    } else {
      E.camada.setAttribute("stroke-width", (2 + 8 * g).toFixed(1));
    }
    E.ions.forEach(function (o, i) {
      var u = ((t / 5) + o.f) % 1, x = (xB - larg / 2 - 10) + ((xA + 30) - (xB - larg / 2 - 10)) * u;
      poe(o.g, x, o.y + Math.sin(t * 2 + i) * 6);
      on(o.g, u < .1 ? u * 10 : (u > .9 ? (1 - u) * 10 : 1));
    });
    E.eletrons.forEach(function (e, i) {
      var p = pontoNoCaminho(E.caminho, t / 4 + i / 4);
      e.setAttribute("cx", p[0].toFixed(1)); e.setAttribute("cy", p[1].toFixed(1));
      on(e, p[0] > 312 && p[0] < 388 && p[1] < 70 ? 0 : 1);
    });
  }, 30);

  /* ---------- el3-altoforno ---------- */
  cria("el3-altoforno", function (box) {
    var svg = svgBase(box, 640, 560), E = {};
    var forno = "M250 40 H390 L440 260 L410 470 H230 L200 260 Z";
    el("path", { d: forno, fill: "#FFF3E6", stroke: "#8A5A3C", "stroke-width": 10, "stroke-linejoin": "round" }, svg);
    var grad = el("linearGradient", { id: "el3-calor", x1: 0, y1: 0, x2: 0, y2: 1 }, el("defs", {}, svg));
    el("stop", { offset: "0", "stop-color": "#FFE8C2" }, grad); el("stop", { offset: "1", "stop-color": "#FF9F43" }, grad);
    el("path", { d: "M255 46 H385 L432 260 L404 464 H236 L208 260 Z", fill: "url(#el3-calor)", opacity: .55 }, svg);
    E.gusa = el("rect", { x: 236, y: 440, width: 168, height: 24, fill: "#FF7A1A" }, svg);
    E.escoria = el("rect", { x: 236, y: 420, width: 168, height: 20, fill: "#C9B79C" }, svg);
    /* sopro de ar quente */
    seta(svg, 130, 380, 214, 380, "#C2412C", 5); seta(svg, 510, 380, 428, 380, "#C2412C", 5);
    txt(svg, 40, 370, "ar quente", { "font-size": 20 });
    /* entradas e saídas */
    seta(svg, 320, -14, 320, 30, CARVAO, 4);
    txt(svg, 345, 4, "minério, carvão e calcário", { "font-size": 19 });
    seta(svg, 410, 474, 520, 506, "#FF7A1A", 5); txt(svg, 470, 538, "ferro-gusa", { "font-size": 20, fill: "#C2581A" });
    seta(svg, 232, 430, 120, 470, "#9C8B70", 5); txt(svg, 40, 498, "escória", { "font-size": 20, fill: "#7C6B50" });
    txt(svg, 470, 150, "≈ 500 °C", { "font-size": 20, fill: "#8A5A3C" });
    txt(svg, 470, 320, "≈ 1000 °C", { "font-size": 20, fill: "#C2412C" });
    E.carga = [];
    var cores = ["#9B3B2A", "#2E2E33", "#E8E3D7"];
    for (var i = 0; i < 18; i++) E.carga.push({ c: el("rect", { width: 16, height: 12, rx: 4, fill: cores[i % 3], stroke: "#fff", "stroke-width": 1 }, svg), cor: cores[i % 3], f: sorteio(i + 3), x: sorteio(i + 11) });
    E.gas = [];
    for (i = 0; i < 6; i++) E.gas.push({ g: el("g", {}, svg), f: i / 6, x: 270 + sorteio(i + 20) * 100 });
    E.gas.forEach(function (o) { el("circle", { cx: 0, cy: 0, r: 15, fill: "#fff", stroke: "#6A6A74", "stroke-width": 2 }, o.g); txt(o.g, 0, 6, "CO", { "font-size": 14, "text-anchor": "middle" }); });
    return E;
  }, function (E, t) {
    E.carga.forEach(function (o) {
      var u = ((t / 9) + o.f) % 1, y = 50 + u * 360;
      var meio = y < 260 ? 250 + (y - 40) / 220 * 50 : 300 - (y - 260) / 210 * 30;
      var larg = y < 260 ? 140 + (y - 40) / 220 * 100 : 240 - (y - 260) / 210 * 70;
      var x = meio - larg / 2 + 12 + o.x * (larg - 40);
      o.c.setAttribute("x", x.toFixed(1)); o.c.setAttribute("y", y.toFixed(1));
      o.c.setAttribute("fill", u > .75 && o.cor !== "#E8E3D7" ? "#FF7A1A" : o.cor);
      on(o.c, u > .92 ? (1 - u) * 12 : 1);
    });
    E.gas.forEach(function (o) {
      var u = ((t / 5) + o.f) % 1;
      poe(o.g, o.x + Math.sin(t + o.f * 9) * 10, 380 - u * 320);
      on(o.g, u < .1 ? u * 10 : (u > .85 ? (1 - u) * 6 : .95));
    });
  }, 30);

  /* ---------- el3-gota ---------- */
  cria("el3-gota", function (box) {
    var svg = svgBase(box, 760, 420), E = {};
    el("rect", { x: 20, y: 300, width: 720, height: 90, rx: 10, fill: FERRO }, svg);
    txt(svg, 40, 370, "ferro", { fill: "#fff" });
    el("path", { d: "M130 300 C150 170 610 170 630 300 Z", fill: "#D6EAFB", stroke: "#6FA8DC", "stroke-width": 3 }, svg);
    E.ferrugem = el("path", { d: "M215 300 C230 262 290 252 300 300 Z M460 300 C470 252 530 262 545 300 Z", fill: FERRUGEM, opacity: 0 }, svg);
    E.cava = el("ellipse", { cx: 380, cy: 300, rx: 0, ry: 0, fill: "#4C4E52" }, svg);
    txt(svg, 380, 412, "centro: ânodo (Fe se oxida)", { "font-size": 20, fill: "#C2412C", "text-anchor": "middle" });
    txt(svg, 30, 110, "borda: cátodo", { "font-size": 20, fill: "#1F6FB2" });
    txt(svg, 30, 134, "(O" + sub("_2") + " se reduz)", { "font-size": 19, "font-weight": 600 });
    txt(svg, 610, 150, "ar (O" + sub("_2") + ")", { "font-size": 20, fill: "#1F6FB2" });
    E.fe = [];
    for (var i = 0; i < 5; i++) E.fe.push({ g: ion(svg, "#7A7F86", "Fe²⁺", 17), f: i / 5, dx: (i - 2) * 22 });
    E.o2 = [];
    for (i = 0; i < 4; i++) E.o2.push({ g: ion(svg, "#E2553D", "O₂", 16), f: i / 4, lado: i % 2 ? 1 : -1 });
    E.el = [];
    for (i = 0; i < 6; i++) E.el.push({ c: el("circle", { r: 7, fill: AMARELO, stroke: "#B58E00", "stroke-width": 2 }, svg), f: i / 6, lado: i % 2 ? 1 : -1 });
    return E;
  }, function (E, t) {
    var g = lim(t / 14);
    E.cava.setAttribute("rx", (30 * g).toFixed(1)); E.cava.setAttribute("ry", (10 * g).toFixed(1));
    on(E.ferrugem, g);
    E.fe.forEach(function (o, i) {
      var u = ((t / 4) + o.f) % 1;
      poe(o.g, 380 + o.dx + o.dx * u, 296 - u * 70);
      on(o.g, u < .1 ? u * 10 : (u > .85 ? (1 - u) * 6 : 1));
    });
    E.o2.forEach(function (o) {
      var u = ((t / 4) + o.f) % 1, x0 = o.lado > 0 ? 640 : 120, x1 = o.lado > 0 ? 580 : 180;
      poe(o.g, x0 + (x1 - x0) * u, 180 + u * 100);
      on(o.g, u < .1 ? u * 10 : (u > .85 ? (1 - u) * 6 : 1));
    });
    E.el.forEach(function (o) {
      var u = ((t / 2.5) + o.f) % 1, x = 380 + o.lado * u * 220;
      o.c.setAttribute("cx", x.toFixed(1)); o.c.setAttribute("cy", "320");
      on(o.c, u > .9 ? (1 - u) * 10 : 1);
    });
  }, 30);

  /* ---------- el3-sacrificio ---------- */
  cria("el3-sacrificio", function (box) {
    var svg = svgBase(box, 760, 400), E = {};
    el("rect", { x: 0, y: 120, width: 760, height: 280, fill: "#E9DCC6" }, svg);
    txt(svg, 20, 150, "solo úmido", { "font-size": 20, fill: "#7C6B50" });
    el("rect", { x: 40, y: 250, width: 480, height: 56, rx: 28, fill: FERRO }, svg);
    txt(svg, 280, 286, "cano de ferro (cátodo, protegido)", { "font-size": 20, fill: "#fff", "text-anchor": "middle" });
    E.mg = el("rect", { x: 610, y: 230, width: 90, height: 110, rx: 10, fill: "#CFD3DB", stroke: "#8E99A8", "stroke-width": 3 }, svg);
    txt(svg, 712, 250, "Mg", { "font-size": 26 });
    txt(svg, 655, 372, "ânodo (se gasta)", { "font-size": 19, fill: "#C2412C", "text-anchor": "middle" });
    el("path", { d: "M480 250 V60 H655 V200", fill: "none", stroke: CARVAO, "stroke-width": 4 }, svg);
    E.fio = el("line", { x1: 655, y1: 198, x2: 655, y2: 230, stroke: CARVAO, "stroke-width": 4 }, svg);
    E.el = [];
    for (var i = 0; i < 5; i++) E.el.push(el("circle", { r: 7, fill: AMARELO, stroke: "#B58E00", "stroke-width": 2 }, svg));
    E.ions = [];
    for (i = 0; i < 4; i++) E.ions.push({ g: ion(svg, ROXO, "Mg²⁺", 18), f: i / 4 });
    E.caminho = [[655, 230], [655, 60], [480, 60], [480, 250]];
    return E;
  }, function (E, t) {
    var g = lim(t / 18), w = 90 - 50 * g, h = 110 - 50 * g;
    E.mg.setAttribute("width", w.toFixed(1)); E.mg.setAttribute("x", (655 - w / 2).toFixed(1));
    E.mg.setAttribute("height", h.toFixed(1)); E.mg.setAttribute("y", (285 - h / 2).toFixed(1));
    E.fio.setAttribute("y2", (285 - h / 2).toFixed(1));
    E.el.forEach(function (e, i) { var p = pontoNoCaminho(E.caminho, t / 4 + i / 5); e.setAttribute("cx", p[0].toFixed(1)); e.setAttribute("cy", p[1].toFixed(1)); });
    E.ions.forEach(function (o, i) {
      var u = ((t / 4) + o.f) % 1;
      poe(o.g, 655 + Math.cos(i * 1.7) * (40 + u * 50), 285 + Math.sin(i * 1.7) * (30 + u * 40));
      on(o.g, u < .15 ? u * 6 : (1 - u) * 1.2);
    });
  }, 30);

  /* ---------- el3-aluminio ---------- */
  cria("el3-aluminio", function (box) {
    var svg = svgBase(box, 700, 460), E = {};
    el("rect", { x: 80, y: 170, width: 540, height: 250, rx: 16, fill: "#5B5B66" }, svg);
    el("rect", { x: 100, y: 180, width: 500, height: 220, rx: 10, fill: "#FFD8A8" }, svg);
    txt(svg, 590, 318, "alumina em", { "font-size": 18, "text-anchor": "end", fill: "#8A5A3C" });
    txt(svg, 590, 340, "criolita fundida", { "font-size": 18, "text-anchor": "end", fill: "#8A5A3C" });
    E.al = el("rect", { x: 100, y: 380, width: 500, height: 20, fill: "#C5CDD6" }, svg);
    E.rotAl = txt(svg, 350, 395, "alumínio líquido (cátodo, −)", { "font-size": 19, "text-anchor": "middle" });
    E.anodos = [];
    [170, 290, 410].forEach(function (x) { E.anodos.push(el("rect", { x: x, y: 70, width: 100, height: 210, rx: 8, fill: GRAFITE }, svg)); });
    el("path", { d: "M220 70 V30 H460 V70 M340 30 V70", fill: "none", stroke: CARVAO, "stroke-width": 4 }, svg);
    txt(svg, 476, 40, "ânodos de grafite (+)", { "font-size": 19 });
    E.bolhas = [];
    for (var i = 0; i < 6; i++) {
      var b = el("g", {}, svg);
      el("circle", { cx: 0, cy: 0, r: 16, fill: "#fff", stroke: "#6A6A74", "stroke-width": 2 }, b);
      txt(b, 0, 6, "CO" + sub("_2"), { "font-size": 13, "text-anchor": "middle" });
      E.bolhas.push({ g: b, f: i / 6, x: 160 + (i % 3) * 120 + (i > 2 ? 110 : 0) });
    }
    E.gotas = [];
    for (i = 0; i < 5; i++) E.gotas.push({ c: el("circle", { r: 7, fill: "#C5CDD6", stroke: "#8E99A8", "stroke-width": 1.5 }, svg), f: i / 5, x: 160 + i * 70 });
    return E;
  }, function (E, t) {
    var g = lim(t / 16);
    E.al.setAttribute("height", (20 + 40 * g).toFixed(1)); E.al.setAttribute("y", (380 - 40 * g).toFixed(1));
    E.rotAl.setAttribute("y", (395 - 20 * g).toFixed(1));
    E.anodos.forEach(function (a) { a.setAttribute("height", (210 - 50 * g).toFixed(1)); });
    E.bolhas.forEach(function (o) {
      var u = ((t / 4) + o.f) % 1;
      poe(o.g, o.x + Math.sin(t * 2 + o.f * 7) * 6, 290 - 50 * g - u * 90);
      on(o.g, u < .1 ? u * 10 : (u > .8 ? (1 - u) * 5 : 1));
    });
    E.gotas.forEach(function (o) {
      var u = ((t / 3) + o.f) % 1;
      o.c.setAttribute("cx", o.x.toFixed(1)); o.c.setAttribute("cy", (300 + u * (80 - 40 * g)).toFixed(1));
      on(o.c, u > .9 ? (1 - u) * 10 : 1);
    });
  }, 30);
})();
