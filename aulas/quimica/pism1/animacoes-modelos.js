/* Animações de Modelos atômicos (Química, PISM I), partes 1 e 2.
   Regra: só se movem na tela aberta e depois que a figura aparece (data-anima-passo); respeitam prefers-reduced-motion.
   - quic-rearranjo: Dalton. Queima do carvão, 2 C + 2 O2 → 2 CO2: os mesmos átomos só trocam de arranjo.
   - quic-palha: a palha de aço que engorda. Átomos de oxigênio do ar se prendem aos de ferro (sistema aberto).
   - quic-catodicos: tubo de raios catódicos. Os elétrons saem do cátodo (−) e acendem a mancha luminosa; com as placas
     ligadas (marcador [data-placas] visível na tela), o feixe curva para a placa positiva.
   - quic-canais: raios canais (Goldstein). Com o cátodo furado, um feixe positivo passa pelos furos no sentido contrário
     ao dos elétrons.
   - quic-radiacoes: emissões radioativas entre placas: alfa desvia pouco para a placa negativa, beta desvia muito para a
     positiva, gama passa reto.
   - folha-de-ouro: experimento de Rutherford. A maioria das alfas atravessa reto, algumas desviam e pouquíssimas voltam;
     cada chegada acende um ponto na tela fluorescente.
   - quic-zoom-ouro: dentro da folha. Núcleos minúsculos e positivos no meio de muito espaço vazio.
   - quic-orbitas: a imagem popular do "sistema solar": elétrons girando em elipses em volta do núcleo. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) { var t = el("text", Object.assign({ x: x, y: y }, at || {}), pai); t.textContent = s; return t; }
  function parado() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function suave(f) { f = Math.max(0, Math.min(1, f)); return f * f * (3 - 2 * f); }
  function lin(a, b, f) { return a + (b - a) * f; }
  function svgBase(box, W, H) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + W + " " + H, width: W, height: H, "aria-hidden": "true", style: "display:block;overflow:visible;font-family:Figtree,'Segoe UI',sans-serif" }, box);
  }
  /* laço: chama desenha(t) a cerca de 30 quadros por segundo até zerar ou trocar de tela */
  function laco(box, desenha, fim) {
    box._vez = (box._vez || 0) + 1;
    var vez = box._vez, t0 = null, ultimo = 0;
    if (parado()) { desenha(fim === undefined ? 0 : fim); return; }
    function quadro(agora) {
      if (box._vez !== vez) return;
      if (t0 === null) t0 = agora;
      if (agora - ultimo > 33) { ultimo = agora; desenha((agora - t0) / 1000); }
      requestAnimationFrame(quadro);
    }
    requestAnimationFrame(quadro);
  }
  function para(box) { box._vez = (box._vez || 0) + 1; }
  function anima(nome, obj) { window.QuarksAnimacoes[nome] = obj; }
  function eletron(pai, r) {
    var g = el("g", {}, pai);
    el("circle", { r: r, fill: "#3F2FA0", stroke: "#fff", "stroke-width": 2.5 }, g);
    el("path", { d: "M" + (-r * .5) + " 0H" + (r * .5), stroke: "#fff", "stroke-width": Math.max(2, r * .28), "stroke-linecap": "round" }, g);
    return g;
  }
  function nucleo(pai, x, y, r, sinal) {
    var g = el("g", { transform: "translate(" + x + " " + y + ")" }, pai);
    el("circle", { r: r, fill: "#FFD10C", stroke: "#B88A00", "stroke-width": 2 }, g);
    if (sinal) txt(g, 0, r * .36, "+", { "text-anchor": "middle", "font-size": r * 1.1, "font-weight": 800, fill: "#8A6A00" });
    return g;
  }
  function onda(x, y, dx, dy, L, A, lam) {
    var px = -dy, py = dx, d = "";
    for (var s = 0; s <= L; s += 4) {
      var o = A * Math.sin(2 * Math.PI * s / lam) * Math.sin(Math.PI * s / L);
      d += (s ? "L" : "M") + (x + dx * s + px * o).toFixed(1) + " " + (y + dy * s + py * o).toFixed(1);
    }
    return d;
  }
  function sorteio(i) { var x = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return x - Math.floor(x); }

  /* ---------------- quic-rearranjo (Dalton: queima do carvão) ---------------- */
  anima("quic-rearranjo", (function () {
    var C = 30, O = 24;
    // 0, 1: carbonos; 2 a 5: oxigênios (dois O2)
    var ANTES = [[90, 90], [90, 200], [250, 90], [298, 90], [250, 200], [298, 200]];
    var DEPOIS = [[760, 90], [760, 200], [706, 90], [814, 90], [706, 200], [814, 200]];
    function monta(box) {
      var s = svgBase(box, 920, 290);
      el("path", { d: "M400 145H520M502 127l22 18-22 18", fill: "none", stroke: "#6551D1", "stroke-width": 7, "stroke-linecap": "round", "stroke-linejoin": "round" }, s);
      txt(s, 190, 280, "carbono + oxigênio", { "text-anchor": "middle", "font-size": 26, "font-weight": 700, fill: "#5E5A70" });
      txt(s, 760, 280, "gás carbônico", { "text-anchor": "middle", "font-size": 26, "font-weight": 700, fill: "#5E5A70" });
      var at = [];
      for (var i = 0; i < 6; i++) {
        var c = i < 2, g = el("g", {}, s);
        el("circle", { r: c ? C : O, fill: c ? "#3A3A44" : "url(#gOxi)", stroke: c ? "#1A1A20" : "#8E2115", "stroke-width": 2.5 }, g);
        txt(g, 0, c ? 11 : 9, c ? "C" : "O", { "text-anchor": "middle", "font-size": c ? 30 : 24, "font-weight": 800, fill: "#fff" });
        at.push(g);
      }
      // carbonos por cima dos oxigênios
      s.appendChild(at[0]); s.appendChild(at[1]);
      box._e = { at: at };
      desenha(box, 0);
    }
    function desenha(box, t) {
      var e = box._e, c = t % 8, f, op = 1;
      if (c < 2) f = 0; else if (c < 4) f = suave((c - 2) / 2); else f = 1;
      if (c > 6.6 && c < 7.2) op = 1 - (c - 6.6) / .6;
      if (c >= 7.2) { f = 0; op = (c - 7.2) / .8; }
      e.at.forEach(function (g, i) {
        var a = ANTES[i], b = DEPOIS[i], arco = Math.sin(Math.PI * f) * (i % 2 ? -36 : 36) * (i < 2 ? .4 : 1);
        var x = lin(a[0], b[0], f) + 1.4 * Math.sin(t * 3.7 + i * 1.9), y = lin(a[1], b[1], f) + arco + 1.4 * Math.cos(t * 3.1 + i * 2.3);
        g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")");
        g.setAttribute("opacity", op.toFixed(2));
      });
    }
    return {
      inicia: monta, zera: function (b) { para(b); monta(b); },
      roda: function (b) { if (!b._e) monta(b); laco(b, function (t) { desenha(b, t); }, 4); }
    };
  })());

  /* ---------------- quic-palha (a palha de aço que engorda) ---------------- */
  anima("quic-palha", (function () {
    var W = 520, H = 440, CICLO = 10;
    var FE = [], AR = [];
    for (var i = 0; i < 12; i++) FE.push([150 + (i % 4) * 66 + (Math.floor(i / 4) % 2) * 33, 300 + Math.floor(i / 4) * 44]);
    for (var j = 0; j < 6; j++) AR.push([90 + j * 68, 70 + (j % 2) * 60]);
    function monta(box) {
      var s = svgBase(box, W, H);
      el("path", { d: "M100 40V400Q100 424 124 424H396Q420 424 420 400V40", fill: "#F7F5FE", stroke: "#BFB6E6", "stroke-width": 5 }, s);
      txt(s, 260, 28, "frasco aberto: o ar entra", { "text-anchor": "middle", "font-size": 24, "font-weight": 700, fill: "#5E5A70" });
      var fe = [];
      FE.forEach(function (p) {
        var g = el("g", { transform: "translate(" + p[0] + " " + p[1] + ")" }, s);
        var c = el("circle", { r: 20, fill: "#8C8A96", stroke: "#4A4852", "stroke-width": 2 }, g);
        txt(g, 0, 7, "Fe", { "text-anchor": "middle", "font-size": 17, "font-weight": 800, fill: "#fff" });
        fe.push({ g: g, c: c });
      });
      var ox = [];
      AR.forEach(function (p, k) {
        for (var m = 0; m < 2; m++) {
          var g = el("g", {}, s);
          el("circle", { r: 14, fill: "url(#gOxi)", stroke: "#8E2115", "stroke-width": 2 }, g);
          txt(g, 0, 5, "O", { "text-anchor": "middle", "font-size": 15, "font-weight": 800, fill: "#fff" });
          var alvo = FE[(k * 2 + m) % FE.length];
          ox.push({ g: g, x0: p[0] + (m ? 13 : -13), y0: p[1], x1: alvo[0] + (m ? 14 : -14), y1: alvo[1] - 22, k: k });
        }
      });
      box._e = { fe: fe, ox: ox };
      desenha(box, 0);
    }
    function desenha(box, t) {
      var e = box._e, c = t % CICLO, op = c > CICLO - .8 ? (CICLO - c) / .8 : (c < .5 ? c / .5 : 1);
      e.ox.forEach(function (o, i) {
        var f = suave((c - 1.2 - o.k * .7) / 2.2);
        var x = lin(o.x0, o.x1, f) + (1 - f) * 6 * Math.sin(t * 1.3 + i), y = lin(o.y0, o.y1, f) + (1 - f) * 5 * Math.cos(t * 1.1 + i * 1.7);
        x += 1.2 * Math.sin(t * 4 + i); y += 1.2 * Math.cos(t * 3.6 + i);
        o.g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")");
        o.g.setAttribute("opacity", op.toFixed(2));
      });
      var ferr = suave((c - 4) / 2);
      e.fe.forEach(function (q, i) {
        var r = Math.round(lin(140, 168, ferr)), g = Math.round(lin(138, 82, ferr)), b = Math.round(lin(150, 50, ferr));
        q.c.setAttribute("fill", "rgb(" + r + "," + g + "," + b + ")");
      });
    }
    return {
      inicia: monta, zera: function (b) { para(b); monta(b); },
      roda: function (b) { if (!b._e) monta(b); laco(b, function (t) { desenha(b, t); }, 7); }
    };
  })());

  /* ---------------- quic-catodicos (Thomson) ---------------- */
  anima("quic-catodicos", (function () {
    var X0 = 150, X1 = 560, X2 = 780, XT = 955, Y0 = 190, V = 430, K = 60 / 127600;
    function yDe(x, f) {
      if (x < X1) return Y0;
      if (x < X2) return Y0 - f * K * (x - X1) * (x - X1);
      var D = X2 - X1; return Y0 - f * K * (D * D + 2 * D * (x - X2));
    }
    function monta(box) {
      var s = svgBase(box, 1040, 400);
      el("path", { d: "M470 280v56h-30v40h90v-40h-30v-56", fill: "#F1EEFD", stroke: "#BFB6E6", "stroke-width": 4 }, s);
      txt(s, 485, 398, "bomba de vácuo", { "text-anchor": "middle", "font-size": 24, "font-weight": 700, fill: "#5E5A70" });
      el("rect", { x: 20, y: 100, width: 1000, height: 180, rx: 90, fill: "#F7F5FE", stroke: "#BFB6E6", "stroke-width": 5 }, s);
      txt(s, 290, 160, "gás rarefeito", { "font-size": 24, "font-weight": 700, fill: "#9A95AD" });
      el("rect", { x: 70, y: 140, width: 22, height: 100, rx: 6, fill: "#3F2FA0" }, s);
      txt(s, 81, 76, "cátodo (−)", { "text-anchor": "middle", "font-size": 28, "font-weight": 800, fill: "#3F2FA0" });
      el("path", { d: "M200 112V178M200 202V268", stroke: "#C63C28", "stroke-width": 12, "stroke-linecap": "round" }, s);
      txt(s, 200, 318, "ânodo (+)", { "text-anchor": "middle", "font-size": 28, "font-weight": 800, fill: "#C63C28" });
      var placas = el("g", { opacity: 0 }, s);
      el("rect", { x: X1, y: 112, width: X2 - X1, height: 14, rx: 6, fill: "#C63C28" }, placas);
      txt(placas, (X1 + X2) / 2, 98, "placa +", { "text-anchor": "middle", "font-size": 26, "font-weight": 800, fill: "#C63C28" });
      el("rect", { x: X1, y: 254, width: X2 - X1, height: 14, rx: 6, fill: "#3F2FA0" }, placas);
      txt(placas, (X1 + X2) / 2, 318, "placa −", { "text-anchor": "middle", "font-size": 26, "font-weight": 800, fill: "#3F2FA0" });
      var raio = el("path", { fill: "none", stroke: "#FFD10C", "stroke-width": 16, "stroke-opacity": .45, "stroke-linecap": "round" }, s);
      var mancha = el("ellipse", { cx: XT + 18, cy: Y0, rx: 14, ry: 26, fill: "#B6F07A", opacity: 0 }, s);
      txt(s, 1010, 70, "mancha luminosa", { "text-anchor": "end", "font-size": 24, "font-weight": 700, fill: "#4E8A1E" });
      var bolas = el("g", {}, s);
      var raiz = box.closest(".slide") || document;
      box._e = { placas: placas, raio: raio, mancha: mancha, bolas: bolas, marca: raiz.querySelector("[data-placas]"), f: 0, tAnt: 0 };
      desenha(box, 0, true);
    }
    function desenha(box, t, estatico) {
      var e = box._e, liga = e.marca && e.marca.classList.contains("mostra");
      var dt = Math.max(0, t - e.tAnt); e.tAnt = t;
      e.f = estatico ? (liga ? 1 : 0) : Math.max(0, Math.min(1, e.f + (liga ? 1 : -1) * dt / .8));
      e.placas.setAttribute("opacity", liga ? 1 : 0);
      var vis = estatico && t === 0 && !box._rodando ? 0 : 1, d = "";
      for (var x = X0; x <= XT; x += 10) d += (x === X0 ? "M" : "L") + x + " " + yDe(x, e.f).toFixed(1);
      e.raio.setAttribute("d", d); e.raio.setAttribute("opacity", vis);
      e.mancha.setAttribute("cy", yDe(XT, e.f).toFixed(1)); e.mancha.setAttribute("opacity", vis ? .85 : 0);
      var h = "";
      if (vis) for (var i = 0; i < 18; i++) {
        var xx = X0 + ((t * V + i * (XT - X0) / 18) % (XT - X0));
        h += '<circle cx="' + xx.toFixed(1) + '" cy="' + (yDe(xx, e.f) + ((i * 7) % 5 - 2) * 1.5).toFixed(1) + '" r="6" fill="#3F2FA0" stroke="#fff" stroke-width="1.5"/>';
      }
      e.bolas.innerHTML = h;
    }
    return {
      inicia: function (b) { b._rodando = false; monta(b); },
      zera: function (b) { para(b); b._rodando = false; monta(b); },
      roda: function (b) {
        b._rodando = true; if (!b._e) monta(b);
        if (parado()) { desenha(b, 1, true); return; }
        laco(b, function (t) { desenha(b, t); });
      }
    };
  })());

  /* ---------------- quic-canais (Goldstein: raios canais) ---------------- */
  anima("quic-canais", (function () {
    var XA = 90, XC = 640, XF = 980, FUROS = [150, 190, 230];
    function monta(box) {
      var s = svgBase(box, 1040, 380);
      el("rect", { x: 20, y: 90, width: 1000, height: 200, rx: 100, fill: "#F7F5FE", stroke: "#BFB6E6", "stroke-width": 5 }, s);
      txt(s, 330, 130, "gás rarefeito", { "text-anchor": "middle", "font-size": 24, "font-weight": 700, fill: "#9A95AD" });
      el("rect", { x: XA - 11, y: 140, width: 22, height: 100, rx: 6, fill: "#C63C28" }, s);
      txt(s, XA, 66, "ânodo (+)", { "text-anchor": "middle", "font-size": 28, "font-weight": 800, fill: "#C63C28" });
      // cátodo furado: placa com três furos
      var y = 104;
      [130, 170, 210, 250].forEach(function (yy, i) {
        var y1 = i === 0 ? 104 : FUROS[i - 1] + 8, y2 = i === 3 ? 276 : FUROS[i] - 8;
        el("rect", { x: XC - 10, y: y1, width: 20, height: y2 - y1, rx: 4, fill: "#3F2FA0" }, s);
      });
      txt(s, XC, 66, "cátodo furado (−)", { "text-anchor": "middle", "font-size": 28, "font-weight": 800, fill: "#3F2FA0" });
      var brilho = el("ellipse", { cx: XF + 18, cy: 190, rx: 14, ry: 70, fill: "#FFB0C0", opacity: 0 }, s);
      txt(s, 1010, 340, "raios canais (+) →", { "text-anchor": "end", "font-size": 26, "font-weight": 800, fill: "#B07800" });
      txt(s, 330, 340, "← elétrons (raios catódicos)", { "text-anchor": "middle", "font-size": 24, "font-weight": 700, fill: "#3F2FA0" });
      box._e = { g: el("g", {}, s), brilho: brilho };
      desenha(box, 0, true);
    }
    function desenha(box, t, estatico) {
      var e = box._e, h = "";
      if (!estatico) {
        // elétrons: do cátodo para o ânodo (para a esquerda), rápidos e pequenos
        for (var i = 0; i < 14; i++) {
          var x = XC - 20 - ((t * 380 + i * 40) % (XC - XA - 40)), yy = 150 + (i * 23) % 80;
          h += '<circle cx="' + x.toFixed(1) + '" cy="' + yy + '" r="5" fill="#3F2FA0" stroke="#fff" stroke-width="1.4"/>';
        }
        // íons positivos: do lado do ânodo para o cátodo; os que acertam um furo passam e seguem até o fim do tubo
        for (var k = 0; k < 9; k++) {
          var yf = FUROS[k % 3], L = XF - XA - 40, x2 = XA + 30 + ((t * 170 + k * L / 9) % L);
          var y0 = yf + (sorteio(k) - .5) * 6;
          h += '<g transform="translate(' + x2.toFixed(1) + ' ' + y0.toFixed(1) + ')"><circle r="11" fill="#FFD10C" stroke="#B88A00" stroke-width="2"/><text y="6" text-anchor="middle" font-size="16" font-weight="800" fill="#8A6A00">+</text></g>';
        }
        e.brilho.setAttribute("opacity", (.55 + .1 * Math.sin(t * 2)).toFixed(2));
      }
      e.g.innerHTML = h;
    }
    return {
      inicia: monta, zera: function (b) { para(b); monta(b); },
      roda: function (b) {
        if (!b._e) monta(b);
        if (parado()) { desenha(b, 1.3); return; }
        laco(b, function (t) { desenha(b, t); });
      }
    };
  })());

  /* ---------------- quic-radiacoes (alfa, beta e gama entre placas) ---------------- */
  anima("quic-radiacoes", (function () {
    var X0 = 200, X1 = 380, X2 = 640, XT = 900, Y0 = 220, V = 300;
    // desvio no fim das placas (px, para cima negativo): alfa pouco para cima (placa −), beta muito para baixo (placa +)
    var RAIOS = { a: -30, b: 120, g: 0 };
    function yDe(x, d) {
      var L = X2 - X1, k = d / (L * L);
      if (x < X1) return Y0;
      if (x < X2) return Y0 + k * (x - X1) * (x - X1);
      return Y0 + d + 2 * d / L * (x - X2);
    }
    function monta(box) {
      var s = svgBase(box, 1000, 460);
      el("rect", { x: 40, y: 150, width: 150, height: 140, rx: 20, fill: "#9C98A8", stroke: "#5E5A70", "stroke-width": 4 }, s);
      el("rect", { x: 120, y: 211, width: 74, height: 18, fill: "#F7F5FE" }, s);
      el("circle", { cx: 100, cy: 220, r: 24, fill: "#7BD86A", stroke: "#2F7A1E", "stroke-width": 3 }, s);
      txt(s, 115, 330, "material radioativo", { "text-anchor": "middle", "font-size": 24, "font-weight": 800, fill: "#3F2FA0" });
      txt(s, 115, 360, "num bloco de chumbo", { "text-anchor": "middle", "font-size": 22, "font-weight": 600, fill: "#5E5A70" });
      el("rect", { x: X1, y: 110, width: X2 - X1, height: 14, rx: 6, fill: "#3F2FA0" }, s);
      txt(s, (X1 + X2) / 2, 96, "placa −", { "text-anchor": "middle", "font-size": 26, "font-weight": 800, fill: "#3F2FA0" });
      el("rect", { x: X1, y: 330, width: X2 - X1, height: 14, rx: 6, fill: "#C63C28" }, s);
      txt(s, (X1 + X2) / 2, 380, "placa +", { "text-anchor": "middle", "font-size": 26, "font-weight": 800, fill: "#C63C28" });
      el("rect", { x: XT, y: 60, width: 16, height: 400, rx: 6, fill: "#DCD6F3" }, s);
      txt(s, XT + 8, 40, "filme", { "text-anchor": "middle", "font-size": 24, "font-weight": 700, fill: "#5E5A70" });
      var rastros = el("g", {}, s);
      ["a", "b", "g"].forEach(function (k) {
        var d = "";
        for (var x = X0; x <= XT; x += 10) d += (x === X0 ? "M" : "L") + x + " " + yDe(x, RAIOS[k]).toFixed(1);
        el("path", { d: d, fill: "none", stroke: k === "a" ? "#E7B437" : k === "b" ? "#6551D1" : "#E5533D", "stroke-width": 4, "stroke-opacity": .35, "stroke-dasharray": "8 8" }, rastros);
      });
      var rot = el("g", { opacity: 0 }, s);
      txt(rot, XT - 14, yDe(XT, RAIOS.a) + 8, "α", { "text-anchor": "end", "font-size": 34, "font-weight": 800, fill: "#B07800" });
      txt(rot, XT - 14, yDe(XT, RAIOS.g) - 14, "γ", { "text-anchor": "end", "font-size": 34, "font-weight": 800, fill: "#C63C28" });
      txt(rot, XT - 20, yDe(XT, RAIOS.b) + 4, "β", { "text-anchor": "end", "font-size": 34, "font-weight": 800, fill: "#3F2FA0" });
      box._e = { rastros: rastros, rot: rot, g: el("g", {}, s) };
      rastros.setAttribute("opacity", 0);
    }
    function desenha(box, t) {
      var e = box._e, h = "", L = XT - X0;
      e.rastros.setAttribute("opacity", Math.min(1, t / 3).toFixed(2));
      e.rot.setAttribute("opacity", Math.min(1, Math.max(0, (t - 2.5) / 1)).toFixed(2));
      for (var i = 0; i < 5; i++) {
        var xa = X0 + ((t * V * .7 + i * L / 5) % L);
        h += '<g transform="translate(' + xa.toFixed(1) + ' ' + yDe(xa, RAIOS.a).toFixed(1) + ')"><circle r="12" fill="#FFD10C" stroke="#B88A00" stroke-width="2"/><text y="6" text-anchor="middle" font-size="16" font-weight="800" fill="#8A6A00">+</text></g>';
        var xb = X0 + ((t * V * 1.4 + i * L / 5 + 40) % L);
        h += '<circle cx="' + xb.toFixed(1) + '" cy="' + yDe(xb, RAIOS.b).toFixed(1) + '" r="6" fill="#3F2FA0" stroke="#fff" stroke-width="1.5"/>';
      }
      for (var j = 0; j < 3; j++) {
        var xg = X0 + ((t * V * 1.8 + j * L / 3) % (L - 60));
        h += '<path d="' + onda(xg, Y0, 1, 0, 60, 9, 20) + '" fill="none" stroke="#E5533D" stroke-width="4" stroke-linecap="round"/>';
      }
      e.g.innerHTML = h;
    }
    return {
      inicia: monta, zera: function (b) { para(b); monta(b); },
      roda: function (b) { monta(b); laco(b, function (t) { desenha(b, t); }, 4); }
    };
  })());

  /* ---------------- folha-de-ouro (Rutherford: o aparelho) ---------------- */
  anima("folha-de-ouro", (function () {
    var FONTE = { x: 250, y: 280 }, FOLHA = 800, TELA = { cx: 940, cy: 270, rx: 700, ry: 230 };
    var VEL = 760, INTERVALO = 0.13, N = 64, DESVIOS = {};
    [[5, 24], [11, -38], [17, 61], [23, -18], [30, 47], [37, -72], [44, 30], [52, -55], [58, 21]].forEach(function (d) { DESVIOS[d[0]] = d[1]; });
    DESVIOS[14] = -152; DESVIOS[41] = -138; // as que voltam (para cima e para a esquerda, longe da câmera)
    function batida(y0, ang) {
      var a = ang * Math.PI / 180, dx = Math.cos(a), dy = Math.sin(a);
      var px = (FOLHA - TELA.cx) / TELA.rx, py = (y0 - TELA.cy) / TELA.ry, qx = dx / TELA.rx, qy = dy / TELA.ry;
      var A = qx * qx + qy * qy, B = 2 * (px * qx + py * qy), C = px * px + py * py - 1;
      var t = (-B + Math.sqrt(B * B - 4 * A * C)) / (2 * A);
      return { x: FOLHA + t * dx, y: y0 + t * dy, t: t };
    }
    function lista() {
      var l = [];
      for (var i = 0; i < N; i++) {
        var y0 = FONTE.y + (sorteio(i) - .5) * 26, ang = DESVIOS[i] !== undefined ? DESVIOS[i] : (sorteio(i + 99) - .5) * 4;
        var b = batida(y0, ang), t1 = (FOLHA - FONTE.x - 40) / VEL;
        l.push({ ini: i * INTERVALO, y0: y0, b: b, t1: t1, t2: t1 + b.t / VEL, grande: Math.abs(ang) > 10 });
      }
      return l;
    }
    function monta(box) {
      var s = svgBase(box, 1760, 560), d = "";
      for (var g = 200; g <= 520; g += 4) {
        var a = g * Math.PI / 180;
        d += (g === 200 ? "M" : "L") + (TELA.cx + TELA.rx * Math.cos(a)).toFixed(1) + " " + (TELA.cy + TELA.ry * Math.sin(a)).toFixed(1);
      }
      el("path", { d: d, fill: "none", stroke: "#DCD6F3", "stroke-width": 18, "stroke-linecap": "round" }, s);
      txt(s, 1720, 20, "tela fluorescente", { "text-anchor": "end", "font-size": 28, "font-weight": 700, fill: "#5E5A70" });
      el("rect", { x: 40, y: 200, width: 170, height: 160, rx: 26, fill: "#F1EEFD", stroke: "#3F2FA0", "stroke-width": 4 }, s);
      el("circle", { cx: 125, cy: 280, r: 30, fill: "#FFD10C", stroke: "#292B2C", "stroke-width": 3 }, s);
      el("rect", { x: 205, y: 266, width: 30, height: 28, rx: 6, fill: "#3F2FA0" }, s);
      txt(s, 125, 410, "fonte de partículas α", { "text-anchor": "middle", "font-size": 28, "font-weight": 700, fill: "#3F2FA0" });
      txt(s, 125, 446, "(positivas e pesadas)", { "text-anchor": "middle", "font-size": 24, "font-weight": 600, fill: "#5E5A70" });
      el("rect", { x: FOLHA - 7, y: 150, width: 14, height: 260, rx: 5, fill: "#E7B437", stroke: "#8A6A00", "stroke-width": 2 }, s);
      txt(s, FOLHA, 130, "folha de ouro finíssima", { "text-anchor": "middle", "font-size": 28, "font-weight": 700, fill: "#8A6A00" });
      box._e = { pontos: el("g", {}, s), rastros: el("g", {}, s), bolas: el("g", {}, s), lista: lista(), feitas: {} };
    }
    function acende(e, p, i) {
      if (e.feitas[i]) return;
      e.feitas[i] = true;
      var r = p.grande ? 11 : 7;
      el("circle", { cx: p.b.x.toFixed(1), cy: p.b.y.toFixed(1), r: r + 10, fill: "#FFD10C", opacity: ".28" }, e.pontos);
      el("circle", { cx: p.b.x.toFixed(1), cy: p.b.y.toFixed(1), r: r, fill: "#FFD10C", stroke: "#B88A00", "stroke-width": "1.5" }, e.pontos);
      if (p.grande) el("path", { d: "M" + (FONTE.x + 40) + " " + p.y0.toFixed(1) + "L" + FOLHA + " " + p.y0.toFixed(1) + "L" + p.b.x.toFixed(1) + " " + p.b.y.toFixed(1), fill: "none", stroke: "#6551D1", "stroke-width": 3, "stroke-opacity": ".45", "stroke-dasharray": "8 8" }, e.rastros);
    }
    function pos(p, t) {
      var s = t - p.ini;
      if (s < 0 || s > p.t2) return null;
      if (s < p.t1) return [FONTE.x + 40 + s * VEL, p.y0];
      var f = (s - p.t1) / (p.t2 - p.t1);
      return [FOLHA + (p.b.x - FOLHA) * f, p.y0 + (p.b.y - p.y0) * f];
    }
    function desenha(e, t) {
      var h = "";
      e.lista.forEach(function (p, i) {
        var q = pos(p, t);
        if (q) h += '<circle cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="8" fill="#6551D1" stroke="#fff" stroke-width="2.5"/>';
        else if (t - p.ini > p.t2) acende(e, p, i);
      });
      e.bolas.innerHTML = h;
    }
    function fim(e) { var u = e.lista[e.lista.length - 1]; return u.ini + u.t2 + .05; }
    return {
      inicia: monta, zera: function (b) { para(b); monta(b); },
      roda: function (b, direto) {
        monta(b); var e = b._e;
        if (direto || parado()) { desenha(e, fim(e)); return; }
        laco(b, function (t) { desenha(e, Math.min(t, fim(e))); if (t > fim(e)) para(b); });
      }
    };
  })());

  /* ---------------- quic-zoom-ouro (dentro da folha) ---------------- */
  anima("quic-zoom-ouro", (function () {
    var W = 980, H = 460, V = 240, KC = 60000;
    var NUC = [[430, 85], [430, 230], [430, 375], [570, 157], [570, 302]];
    // quase todas passam longe dos núcleos; 150, 88 e 299 passam perto e desviam; 229.95 vem de frente e volta
    var ENTRADAS = [[30, 0], [150, .5], [340, 1.0], [195, 1.5], [229.95, 2.0], [120, 2.6], [410, 3.1], [265, 3.6], [88, 4.2], [60, 4.7], [440, 5.2], [299, 5.7], [10, 6.2]];
    var CICLO = 11.5;
    function trajeto(y0) {
      var x = -20, y = y0, vx = V, vy = 0, dt = 1 / 600, pts = [[x, y]];
      for (var k = 0; k < 600 * 7; k++) {
        var ax = 0, ay = 0;
        NUC.forEach(function (n) {
          var dx = x - n[0], dy = y - n[1], r2 = dx * dx + dy * dy + 4, r = Math.sqrt(r2), a = KC / r2;
          ax += a * dx / r; ay += a * dy / r;
        });
        vx += ax * dt; vy += ay * dt; x += vx * dt; y += vy * dt;
        if (k % 20 === 19) pts.push([x, y]);
        if (x < -40 || x > W + 40 || y < -40 || y > H + 40) break;
      }
      return pts;
    }
    function monta(box) {
      var s = svgBase(box, W, H);
      s.style.overflow = "hidden";
      el("rect", { x: 0, y: 0, width: W, height: H, rx: 26, fill: "#FFFDF4", stroke: "#E7C766", "stroke-width": 2 }, s);
      var nuvens = el("g", {}, s);
      NUC.forEach(function (n) {
        el("circle", { cx: n[0], cy: n[1], r: 68, fill: "#FFF8DC", "fill-opacity": .55, stroke: "#E7C766", "stroke-width": 2, "stroke-dasharray": "6 8" }, nuvens);
      });
      var rastros = el("g", {}, s);
      NUC.forEach(function (n) { nucleo(s, n[0], n[1], 7, false); });
      el("path", { d: "M437 222 L486 196", stroke: "#8A6A00", "stroke-width": 2 }, s);
      txt(s, 490, 196, "núcleo (+)", { "font-size": 24, "font-weight": 800, fill: "#8A6A00" });
      txt(s, 640, 444, "eletrosfera: quase vazia", { "font-size": 24, "font-weight": 800, fill: "#B88A00" });
      txt(s, 16, 444, "partículas α (+) →", { "font-size": 24, "font-weight": 800, fill: "#5340B8" });
      box._e = { rastros: rastros, bolas: el("g", {}, s), tr: ENTRADAS.map(function (p) { return { pts: trajeto(p[0]), ini: p[1] }; }) };
    }
    function desenha(box, t) {
      var e = box._e, c = t % CICLO, h = "", r = "";
      e.tr.forEach(function (p) {
        var i = Math.floor((c - p.ini) * 30);
        if (i < 0) return;
        var pts = p.pts, j = Math.min(i, pts.length - 1), d = "";
        for (var k = 0; k <= j; k += 2) d += (k ? "L" : "M") + pts[k][0].toFixed(0) + " " + pts[k][1].toFixed(0);
        r += '<path d="' + d + '" fill="none" stroke="#6551D1" stroke-width="3" stroke-opacity=".3" stroke-dasharray="6 7"/>';
        if (i < pts.length - 1) h += '<circle cx="' + pts[j][0].toFixed(1) + '" cy="' + pts[j][1].toFixed(1) + '" r="8" fill="#6551D1" stroke="#fff" stroke-width="2.5"/>';
      });
      var op = c > CICLO - .6 ? (CICLO - c) / .6 : 1;
      e.rastros.innerHTML = r; e.rastros.setAttribute("opacity", op.toFixed(2));
      e.bolas.innerHTML = h;
    }
    return {
      inicia: monta, zera: function (b) { para(b); monta(b); },
      roda: function (b) { if (!b._e) monta(b); laco(b, function (t) { desenha(b, t); }, CICLO - .7); }
    };
  })());

  /* ---------------- quic-orbitas (a imagem popular do sistema solar) ---------------- */
  anima("quic-orbitas", (function () {
    var C = [280, 230], ORB = [[150, 62, -18, 7], [220, 96, 14, 11], [90, 175, 32, 9]]; // rx, ry, rotação (graus), período (s)
    function monta(box) {
      var s = svgBase(box, 560, 470);
      ORB.forEach(function (o) {
        el("ellipse", { cx: C[0], cy: C[1], rx: o[0], ry: o[1], fill: "none", stroke: "#BFB6E6", "stroke-width": 2.5, transform: "rotate(" + o[2] + " " + C[0] + " " + C[1] + ")" }, s);
      });
      el("circle", { cx: C[0], cy: C[1], r: 34, fill: "url(#gNucleo)", stroke: "#B88A00", "stroke-width": 2 }, s);
      txt(s, C[0], C[1] + 10, "+", { "text-anchor": "middle", "font-size": 28, "font-weight": 800, fill: "#8A6A00" });
      txt(s, C[0], 462, "a imagem popular: elétrons como planetas", { "text-anchor": "middle", "font-size": 26, "font-weight": 800, fill: "#5E5A70" });
      var es = ORB.map(function () { return eletron(s, 14); });
      box._e = { es: es };
      desenha(box, 0);
    }
    function desenha(box, t) {
      box._e.es.forEach(function (g, i) {
        var o = ORB[i], a = 2 * Math.PI * t / o[3] + i * 2.1, r = o[2] * Math.PI / 180;
        var x = o[0] * Math.cos(a), y = o[1] * Math.sin(a);
        g.setAttribute("transform", "translate(" + (C[0] + x * Math.cos(r) - y * Math.sin(r)).toFixed(1) + " " + (C[1] + x * Math.sin(r) + y * Math.cos(r)).toFixed(1) + ")");
      });
    }
    return {
      inicia: monta, zera: function (b) { para(b); monta(b); },
      roda: function (b) { if (!b._e) monta(b); laco(b, function (t) { desenha(b, t); }, 0); }
    };
  })());

  document.addEventListener("DOMContentLoaded", function () {
    ["quic-rearranjo", "quic-palha", "quic-catodicos", "quic-canais", "quic-radiacoes", "folha-de-ouro", "quic-zoom-ouro", "quic-orbitas"].forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
