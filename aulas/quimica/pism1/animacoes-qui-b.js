/* Animações de Separação de misturas, Tratamento de água e Fenômenos físicos e químicos (Química, PISM I).
   Regra: só se movem na tela aberta e depois que a figura aparece (o motor chama roda/zera pelo data-anima-passo).
   Os nomes têm o prefixo "qb-" para não colidir com os de outros arquivos. Cada animação mostra o conteúdo acontecendo:
   - "qb-ima":        o ímã desce (data-sobe px, padrão 60) e só os grãos de ferro sobem até ele; o resto fica (com data-nferro="0", nada sobe: o FeS).
   - "qb-decanta":    a terra desce e assenta no fundo do béquer; a água vai clareando (sedimentação).
   - "qb-funil":      a torneira abre, o líquido de baixo (mais denso) escoa e a torneira fecha na divisa das camadas.
   - "qb-centrifuga": no tubo, as células do sangue (mais densas) descem e o plasma aparece em cima.
   - "qb-destila":    bolhas no balão, o vapor sobe, condensa no tubo resfriado e pinga no frasco coletor.
   - "qb-sublima":    o iodo sublima: o vapor violeta sobe, toca a superfície fria e vira cristais; as impurezas ficam.
   - "qb-eta":        a água atravessa a estação de tratamento: o lixo fica na grade, a sujeira gruda no hidróxido de
                      alumínio, junta-se em flocos, desce na decantação, o resto fica na areia e o cloro elimina os micróbios.
   - "qb-rearranjo":  data-modo="fisico": a água ferve e as moléculas se afastam, inteiras;
                      data-modo="quimico": C + O2 -> CO2, os átomos se separam e se juntam de outro jeito.
   Com prefers-reduced-motion, cada uma mostra direto um quadro parado, sem movimento. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  function reduz() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function num(el, k, padrao) { var v = parseFloat(el.dataset[k]); return isNaN(v) ? padrao : v; }
  function el(tag, at) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); return e; }
  function suave(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  /* números "aleatórios" sempre iguais (a figura não muda a cada abertura) */
  function sorteio(semente) { var s = semente || 7; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }

  /* laço de quadros comum: chama desenha(g, t em segundos); para quando o g é zerado */
  function laco(g, desenha, fim) {
    g._vez = (g._vez || 0) + 1;
    var vez = g._vez, t0 = null, ultimo = 0;
    function quadro(agora) {
      if (g._vez !== vez) return;
      if (t0 === null) t0 = agora;
      var t = (agora - t0) / 1000;
      if (agora - ultimo > 33) { ultimo = agora; desenha(g, t); }
      if (fim && t > fim) { desenha(g, fim); return; }
      requestAnimationFrame(quadro);
    }
    requestAnimationFrame(quadro);
  }
  function para(g) { g._vez = (g._vez || 0) + 1; }
  function registra(nome, prep, des, fim, tParado) {
    window.QuarksAnimacoes[nome] = {
      inicia: function (g) { prep(g); des(g, 0); },
      zera: function (g) { para(g); prep(g); des(g, 0); },
      roda: function (g) { prep(g); if (reduz()) { des(g, tParado); return; } laco(g, des, fim); }
    };
  }

  /* ---------- separação magnética: só o ferro sobe ---------- */
  function prepIma(g) {
    if (g._p) return;
    var r = sorteio(5), x0 = num(g, "x0", 0), x1 = num(g, "x1", 100), y0 = num(g, "y0", 0), y1 = num(g, "y1", 20);
    var polos = (g.dataset.polos || "0,40").split(";").map(function (s) { return s.split(",").map(Number); });
    var ym = num(g, "ym", 0), nOutro = num(g, "noutro", 70), nFerro = num(g, "nferro", 34);
    var cores = (g.dataset.cores || "#E2C48C,#D2AE6E").split(","), corFerro = g.dataset.corferro || "#5A5A66";
    g._areia = el("g", {}); g._ferro = el("g", {});
    g.appendChild(g._areia); g.appendChild(g._ferro);
    for (var i = 0; i < nOutro; i++) {
      g._areia.appendChild(el("circle", { cx: (x0 + r() * (x1 - x0)).toFixed(1), cy: (y0 + r() * (y1 - y0)).toFixed(1), r: (4 + r() * 3).toFixed(1), fill: cores[i % cores.length] }));
    }
    g._p = [];
    for (var j = 0; j < nFerro; j++) {
      var polo = polos[j % polos.length];
      var e = el("rect", { x: -7, y: -2, width: 14, height: 4, rx: 2, fill: corFerro });
      g._ferro.appendChild(e);
      g._p.push({ e: e, x: x0 + r() * (x1 - x0), y: y0 + r() * (y1 - y0), a: r() * 180, xf: polo[0] + r() * (polo[1] - polo[0]), yf: ym + 4 + r() * 16, af: 90 + (r() - .5) * 40, atraso: r() * 1.2 });
    }
    g._corpo = g.querySelector(".ima-corpo");
  }
  function desIma(g, t) {
    var desce = suave(t / 1.4);
    if (g._corpo) g._corpo.setAttribute("transform", "translate(0 " + (-num(g, "sobe", 60) * (1 - desce)).toFixed(1) + ")");
    g._p.forEach(function (p) {
      var f = suave((t - 1.4 - p.atraso) / 1.3), x = p.x + (p.xf - p.x) * f, y = p.y + (p.yf - p.y) * f, a = p.a + (p.af - p.a) * f;
      if (f >= 1 && t < 40) x += Math.sin(t * 6 + p.xf) * .8; /* preso ao ímã, tremendo de leve */
      p.e.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + a.toFixed(0) + ")");
    });
  }
  registra("qb-ima", prepIma, desIma, 40, 99);

  /* ---------- sedimentação: terra que assenta ---------- */
  function prepDecanta(g) {
    if (g._p) return;
    var r = sorteio(11), x0 = num(g, "x0", 0), x1 = num(g, "x1", 100), y0 = num(g, "y0", 0), y1 = num(g, "y1", 100), n = num(g, "n", 60);
    g._p = [];
    for (var i = 0; i < n; i++) {
      var raio = 3 + r() * 5, x = x0 + raio + r() * (x1 - x0 - 2 * raio);
      var c = el("circle", { r: raio.toFixed(1), fill: r() < .5 ? "#9C6B3E" : "#B98A57" });
      g.appendChild(c);
      g._p.push({ c: c, x: x, y: y0 + raio + r() * (y1 - y0 - 2 * raio - 30), yf: y1 - raio - r() * 22, dur: 2 + 4.5 * (1 - (raio - 3) / 5) });
    }
    g._turvo = g.querySelector(".turvo");
  }
  function desDecanta(g, t) {
    g._p.forEach(function (p) {
      var f = suave(t / p.dur);
      p.c.setAttribute("cx", p.x.toFixed(1));
      p.c.setAttribute("cy", (p.y + (p.yf - p.y) * f).toFixed(1));
    });
    if (g._turvo) g._turvo.setAttribute("opacity", (0.42 * (1 - suave(t / 6.5)) + 0.04).toFixed(2));
  }
  registra("qb-decanta", prepDecanta, desDecanta, 7, 99);

  /* ---------- funil de decantação: o de baixo escoa e a torneira fecha na divisa ---------- */
  function prepFunil(g) {
    if (g._ok) return;
    g._ok = true;
    g._cima = g.querySelector(".cima"); g._baixo = g.querySelector(".baixo"); g._bequer = g.querySelector(".coletado");
    g._valv = g.querySelector(".valvula"); g._gota = g.querySelector(".gota");
  }
  function desFunil(g, t) {
    var yO0 = num(g, "cima0", 150), yI0 = num(g, "inter0", 260), yI1 = num(g, "inter1", 360), yB0 = num(g, "beq0", 540), yB1 = num(g, "beq1", 500);
    var yFim = num(g, "fim", 420), xT = num(g, "xt", 210), yT = num(g, "yt", 440), yS = num(g, "ys", 520);
    var abre = t > .8, f = suave((t - .8) / 5.5), fechado = t > 6.5;
    var yI = yI0 + (yI1 - yI0) * f, desl = yI - yI0;
    g._cima.setAttribute("y", (yO0 + desl * .55).toFixed(1));
    g._cima.setAttribute("height", (yI - yO0 - desl * .55).toFixed(1));
    g._baixo.setAttribute("y", yI.toFixed(1));
    g._baixo.setAttribute("height", Math.max(0, yFim - yI).toFixed(1));
    var yb = yB0 + (yB1 - yB0) * f;
    g._bequer.setAttribute("y", yb.toFixed(1));
    g._bequer.setAttribute("height", (yB0 - yb + 2).toFixed(1));
    if (g._valv) g._valv.setAttribute("transform", "rotate(" + (abre && !fechado ? 90 : 0) + " " + xT + " " + num(g, "yv", 400) + ")");
    if (g._gota) {
      if (abre && !fechado) {
        var c = ((t - .8) % .55) / .55;
        g._gota.setAttribute("opacity", "1");
        g._gota.setAttribute("cy", (yT + (Math.min(yS, yb) - yT) * c * c).toFixed(1));
      } else g._gota.setAttribute("opacity", "0");
    }
  }
  registra("qb-funil", prepFunil, desFunil, 7.5, 99);

  /* ---------- centrifugação: as células descem, o plasma aparece ---------- */
  function prepCentrifuga(g) {
    if (g._p) return;
    var r = sorteio(3), x0 = num(g, "x0", 0), x1 = num(g, "x1", 40), y0 = num(g, "y0", 0), y1 = num(g, "y1", 200), yc = num(g, "yc", 120);
    g._p = [];
    for (var i = 0; i < 46; i++) {
      var c = el("circle", { r: "4.5", fill: "#B5202E", stroke: "#7E1220", "stroke-width": "1" });
      g.appendChild(c);
      g._p.push({ c: c, x: x0 + 5 + r() * (x1 - x0 - 10), y: y0 + 5 + r() * (y1 - y0 - 10), yf: yc + 6 + r() * (y1 - yc - 12) });
    }
    g._mistura = g.querySelector(".mistura");
  }
  function desCentrifuga(g, t) {
    var f = suave(t / 6);
    g._p.forEach(function (p) {
      p.c.setAttribute("cx", p.x.toFixed(1)); p.c.setAttribute("cy", (p.y + (p.yf - p.y) * f).toFixed(1));
    });
    if (g._mistura) g._mistura.setAttribute("opacity", (1 - f).toFixed(2));
  }
  registra("qb-centrifuga", prepCentrifuga, desCentrifuga, 6.5, 99);

  /* ---------- destilação: bolhas, vapor que vira gota, frasco que enche ---------- */
  function prepDestila(g) {
    if (g._ok) return;
    g._ok = true;
    var r = sorteio(17);
    g._cam = g.querySelector(".caminho");
    g._L = g._cam.getTotalLength();
    g._liq = parseFloat(g.dataset.liquido || "0.45"); /* fração do caminho em que o vapor já virou líquido */
    var corV = g.dataset.vapor || "#C9C0F0", corL = g.dataset.cor || "#5DA9E9";
    g._corV = corV; g._corL = corL;
    g._v = []; g._b = [];
    for (var i = 0; i < 14; i++) { var c = el("circle", { r: "6" }); g.appendChild(c); g._v.push({ c: c, fase: i / 14 }); }
    var bx0 = num(g, "bx0", 0), bx1 = num(g, "bx1", 50), by0 = num(g, "by0", 0), by1 = num(g, "by1", 40);
    for (var j = 0; j < 9; j++) {
      var b = el("circle", { r: (3 + r() * 3).toFixed(1), fill: "none", stroke: "#fff", "stroke-width": "2.5" });
      g.appendChild(b);
      g._b.push({ c: b, x: bx0 + r() * (bx1 - bx0), y0: by1, y1: by0, fase: r() });
    }
    g._gota = el("circle", { r: "6", fill: corL }); g.appendChild(g._gota);
    g._col = g.querySelector(".coletado");
    g._fimP = g._cam.getPointAtLength(g._L);
  }
  function desDestila(g, t) {
    var per = 3.2;
    g._v.forEach(function (v) {
      var s = ((t / per) + v.fase) % 1, p = g._cam.getPointAtLength(s * g._L), liquido = s > g._liq;
      v.c.setAttribute("cx", p.x.toFixed(1)); v.c.setAttribute("cy", p.y.toFixed(1));
      v.c.setAttribute("fill", liquido ? g._corL : g._corV);
      v.c.setAttribute("r", liquido ? "5" : "7");
      v.c.setAttribute("opacity", t === 0 ? "0" : (liquido ? ".95" : ".8"));
    });
    g._b.forEach(function (b) {
      var s = ((t / 1.6) + b.fase) % 1;
      b.c.setAttribute("cx", (b.x + Math.sin(s * 9) * 2).toFixed(1));
      b.c.setAttribute("cy", (b.y0 + (b.y1 - b.y0) * s).toFixed(1));
      b.c.setAttribute("opacity", t === 0 ? "0" : (s < .85 ? ".9" : "0"));
    });
    var yc0 = num(g, "c0", 570), yc1 = num(g, "c1", 520), enche = Math.min(1, t / 24), yc = yc0 - (yc0 - yc1) * enche;
    if (g._col) { g._col.setAttribute("y", yc.toFixed(1)); g._col.setAttribute("height", (yc0 - yc + 2).toFixed(1)); }
    var q = (t % .8) / .8;
    g._gota.setAttribute("cx", g._fimP.x.toFixed(1));
    g._gota.setAttribute("cy", (g._fimP.y + (yc - g._fimP.y) * q * q).toFixed(1));
    g._gota.setAttribute("opacity", t === 0 ? "0" : "1");
  }
  window.QuarksAnimacoes["qb-destila"] = {
    inicia: function (g) { prepDestila(g); desDestila(g, 0); },
    zera: function (g) { para(g); prepDestila(g); desDestila(g, 0); },
    roda: function (g) {
      prepDestila(g);
      if (reduz()) { desDestila(g, 24); g._v.concat(g._b).forEach(function (v) { v.c.setAttribute("opacity", "0"); }); g._gota.setAttribute("opacity", "0"); return; }
      laco(g, desDestila);
    }
  };

  /* ---------- sublimação do iodo: o vapor sobe e vira cristal na superfície fria ---------- */
  function prepSublima(g) {
    if (g._ok) return;
    g._ok = true;
    var r = sorteio(23), x0 = num(g, "x0", 0), x1 = num(g, "x1", 200), yb = num(g, "yb", 300), yt = num(g, "yt", 60);
    g._x0 = x0; g._x1 = x1; g._yb = yb; g._yt = yt;
    g._iodo = []; /* grãos de iodo no fundo, que vão sumindo */
    for (var i = 0; i < 30; i++) {
      var c = el("rect", { width: 9, height: 9, rx: 2, fill: "#4B2A6B", transform: "translate(" + (x0 + 10 + r() * (x1 - x0 - 30)).toFixed(1) + " " + (yb - 12 - r() * 16).toFixed(1) + ") rotate(" + (r() * 90).toFixed(0) + ")" });
      g.appendChild(c); g._iodo.push({ c: c, some: 2 + r() * 20 });
    }
    for (var k = 0; k < 9; k++) g.appendChild(el("circle", { cx: (x0 + 14 + r() * (x1 - x0 - 28)).toFixed(1), cy: (yb - 7 - r() * 8).toFixed(1), r: (4 + r() * 2).toFixed(1), fill: "#8E8A98" }));
    g._cri = [];  /* cristais que crescem embaixo da superfície fria */
    for (var m = 0; m < 22; m++) {
      var x = x0 + 16 + (x1 - x0 - 32) * (m + .5) / 22 + (r() - .5) * 6;
      var cr = el("path", { d: "M0 0 L5 9 L0 16 L-5 9 Z", fill: "#5B2C83", stroke: "#3A1A57", "stroke-width": "1", transform: "translate(" + x.toFixed(1) + " " + yt + ") scale(0)" });
      g.appendChild(cr); g._cri.push({ e: cr, x: x, nasce: 1.5 + r() * 16 });
    }
    g._v = [];
    for (var n = 0; n < 16; n++) { var v = el("circle", { r: (5 + r() * 3).toFixed(1), fill: "#9B5FCF", opacity: 0 }); g.appendChild(v); g._v.push({ c: v, x: x0 + 20 + r() * (x1 - x0 - 40), fase: r(), dur: 2.6 + r() * 1.2 }); }
  }
  function desSublima(g, t) {
    g._iodo.forEach(function (p) { p.c.setAttribute("opacity", t > p.some ? Math.max(.25, 1 - (t - p.some) / 3).toFixed(2) : "1"); });
    g._cri.forEach(function (c) { var f = suave((t - c.nasce) / 2.5); c.e.setAttribute("transform", "translate(" + c.x.toFixed(1) + " " + g._yt + ") scale(" + f.toFixed(2) + ")"); });
    g._v.forEach(function (v) {
      if (t === 0) { v.c.setAttribute("opacity", "0"); return; }
      var s = ((t / v.dur) + v.fase) % 1, y = g._yb - 20 - (g._yb - 20 - g._yt - 18) * s;
      v.c.setAttribute("cx", (v.x + Math.sin(s * 8 + v.fase * 6) * 6).toFixed(1));
      v.c.setAttribute("cy", y.toFixed(1));
      v.c.setAttribute("opacity", (s < .1 ? s * 7 : s > .88 ? (1 - s) * 6 : .7).toFixed(2));
    });
  }
  window.QuarksAnimacoes["qb-sublima"] = {
    inicia: function (g) { prepSublima(g); desSublima(g, 0); },
    zera: function (g) { para(g); prepSublima(g); desSublima(g, 0); },
    roda: function (g) { prepSublima(g); if (reduz()) { desSublima(g, 30); g._v.forEach(function (v) { v.c.setAttribute("opacity", "0"); }); return; } laco(g, desSublima, 60); }
  };

  /* ---------- estação de tratamento de água ----------
     Tanques (data-tanques="x0,x1;x0,x1;...", 7 tanques na ordem: gradeamento, coagulação, floculação, decantação,
     filtração, desinfecção, fluoretação), água de data-y0 a data-y1, fluxo em data-yf, fundo da areia em data-areia. */
  function prepEta(g) {
    if (g._ok) return;
    g._ok = true;
    var r = sorteio(31);
    g._T = (g.dataset.tanques || "").split(";").map(function (s) { return s.split(",").map(Number); });
    g._yf = num(g, "yf", 190); g._y0 = num(g, "y0", 100); g._y1 = num(g, "y1", 280); g._ya = num(g, "areia", 230);
    g._xf = num(g, "xfim", 1760);
    var camada = el("g", {}); g.appendChild(camada);
    g._p = [];
    function novo(tipo, k) {
      var o = { tipo: tipo, fase: k, sub: [], halo: null, corpo: null, dy: (r() - .5) * 60, desce: r(), passa: r() };
      if (tipo === "galho") {
        o.corpo = el("g", {});
        o.corpo.appendChild(el("path", { d: "M-16 0 L16 0 M-4 0 L4 -9 M6 0 L12 7", stroke: "#6B4E2E", "stroke-width": "4", "stroke-linecap": "round", fill: "none" }));
        o.corpo.appendChild(el("ellipse", { cx: 4, cy: -10, rx: 7, ry: 4, fill: "#5E9E4E" }));
      } else if (tipo === "floco") {
        o.corpo = el("g", {});
        o.halo = el("circle", { r: 0, fill: "#FFFFFF", opacity: .75, stroke: "#C9C4DC", "stroke-width": "1.5" });
        o.corpo.appendChild(o.halo);
        for (var i = 0; i < 4; i++) {
          var a = i * Math.PI / 2 + r(), d = 14 + r() * 6;
          var c = el("circle", { r: (3.5 + r() * 1.5).toFixed(1), fill: "#9C6B3E" });
          o.corpo.appendChild(c); o.sub.push({ c: c, ox: Math.cos(a) * d, oy: Math.sin(a) * d });
        }
      } else if (tipo === "micro") {
        o.corpo = el("rect", { x: -7, y: -3, width: 14, height: 6, rx: 3, fill: "#3E9B4F" });
      }
      camada.appendChild(o.corpo);
      return o;
    }
    for (var i = 0; i < 4; i++) g._p.push(novo("galho", i / 4));
    for (var j = 0; j < 16; j++) g._p.push(novo("floco", j / 16));
    for (var k = 0; k < 8; k++) g._p.push(novo("micro", (k + .5) / 8));
    /* cloro e flúor que ficam na água dos dois últimos tanques */
    g._cl = [];
    for (var m = 0; m < 2; m++) {
      var tq = g._T[5 + m];
      if (!tq) continue;
      for (var n = 0; n < 10; n++) {
        var c = el("circle", { r: m ? 3 : 4, fill: m ? "#2AA7C9" : "#C9B800", opacity: 0 });
        g.appendChild(c); g._cl.push({ c: c, x: tq[0] + 12 + r() * (tq[1] - tq[0] - 24), y: g._y0 + 14 + r() * (g._y1 - g._y0 - 28), f: r() * 6, m: m });
      }
    }
    g._fluxo = g.querySelectorAll(".eta-fluxo");
  }
  function tanque(g, x) { for (var i = 0; i < g._T.length; i++) if (x >= g._T[i][0] && x <= g._T[i][1]) return i; return -1; }
  function desEta(g, t) {
    var v = 70, per = (g._xf + 40) / v; /* segundos para atravessar a estação */
    g._p.forEach(function (o) {
      var s = ((t / per) + o.fase) % 1, x = -20 + s * (g._xf + 40), y = g._yf + o.dy * .5, op = 1, esc = 1;
      var T = g._T, i = tanque(g, x);
      if (o.tipo === "galho") {
        var xg = T[0][0] + (T[0][1] - T[0][0]) * .62; /* a grade */
        if (x > xg - 18) { x = xg - 18 - o.fase * 4; y = g._yf + o.dy * .6; var preso = (s * (g._xf + 40) - 20) - (xg - 18); op = Math.max(0, 1 - preso / 500); }
      } else if (o.tipo === "floco") {
        var junta = 0, halo = 0, xd = T[3][0] + 30 + o.desce * (T[3][1] - T[3][0] - 60);
        if (x > T[1][0]) halo = suave((x - T[1][0]) / (T[1][1] - T[1][0]));
        if (x > T[2][0]) junta = suave((x - T[2][0]) / (T[2][1] - T[2][0]));
        var vai = o.passa < .2; /* alguns flocos pequenos escapam da decantação e ficam na areia do filtro */
        if (!vai && x > xd) { /* desce para o fundo do tanque de decantação e fica no lodo */
          var dx = x - xd, f = suave(dx / 150);
          y = (g._yf + o.dy * .5) + (g._y1 - 12 - (g._yf + o.dy * .5)) * f; x = xd + Math.min(dx, 40) * .6;
          op = Math.max(0, 1 - Math.max(0, dx - 260) / 300);
        } else if (vai && x > T[4][0] + 20) {
          var dx2 = x - (T[4][0] + 20), f2 = suave(dx2 / 60);
          y = (g._yf + o.dy * .5) + (g._ya - 8 - (g._yf + o.dy * .5)) * f2; x = T[4][0] + 20 + Math.min(dx2, 30) + o.fase * 120;
          op = Math.max(0, 1 - Math.max(0, dx2 - 200) / 300);
        }
        if (o.halo) o.halo.setAttribute("r", (halo * (10 + 12 * (1 - junta)) + (halo ? 6 : 0)).toFixed(1));
        var sp = 1 - .7 * junta;
        o.sub.forEach(function (q) { q.c.setAttribute("cx", (q.ox * sp).toFixed(1)); q.c.setAttribute("cy", (q.oy * sp).toFixed(1)); });
      } else if (o.tipo === "micro") {
        y = g._yf + o.dy * .7 + Math.sin(t * 3 + o.fase * 9) * 3;
        if (x > T[5][0] + 20) { var k = suave((x - T[5][0] - 20) / 120); op = 1 - k; esc = 1 - .6 * k; }
      }
      if (x > g._xf) op = 0;
      o.corpo.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") scale(" + esc.toFixed(2) + ")");
      o.corpo.setAttribute("opacity", t === 0 ? "0" : op.toFixed(2));
    });
    g._cl.forEach(function (c) {
      c.c.setAttribute("cx", (c.x + Math.sin(t * 1.3 + c.f) * 3).toFixed(1));
      c.c.setAttribute("cy", (c.y + Math.cos(t * 1.1 + c.f) * 3).toFixed(1));
      c.c.setAttribute("opacity", t === 0 ? "0" : ".85");
    });
    for (var i = 0; i < g._fluxo.length; i++) g._fluxo[i].setAttribute("stroke-dashoffset", (-t * 30).toFixed(1));
  }
  window.QuarksAnimacoes["qb-eta"] = {
    inicia: function (g) { prepEta(g); desEta(g, 0); },
    zera: function (g) { para(g); prepEta(g); desEta(g, 0); },
    roda: function (g) { prepEta(g); if (reduz()) { desEta(g, 9.3); return; } laco(g, desEta); }
  };

  /* ---------- partículas: físico (a água ferve) e químico (C + O2 -> CO2) ---------- */
  var RO = 22, RH = 13, RC = 21, DOH = 27, ANG = 52 * Math.PI / 180, DCO = 40;
  function agua(x, y, a) {
    return [[x, y, "O"], [x + DOH * Math.sin(a - ANG), y + DOH * Math.cos(a - ANG), "H"], [x + DOH * Math.sin(a + ANG), y + DOH * Math.cos(a + ANG), "H"]];
  }
  function cenaFisico(W, H) {
    var A = [], B = [], cx = W / 2, cy = H / 2 + 6;
    var junto = [[-92, -30, .3], [-30, -42, 2.1], [34, -28, -1], [-62, 30, 3.4], [6, 26, 1.2], [70, 34, -2.4]];
    var longe = [[-300, -78, .6], [-90, -96, 2.4], [150, -70, -1.2], [-210, 74, 3.6], [40, 70, 1.1], [290, 60, -2.6]];
    for (var i = 0; i < 6; i++) {
      A = A.concat(agua(cx + junto[i][0], cy + junto[i][1], junto[i][2]));
      B = B.concat(agua(cx + longe[i][0], cy + longe[i][1], longe[i][2]));
    }
    return { A: A, B: B, ciclo: 9, fases: [1.6, 4.4, 6.6, 9], rotA: "água líquida: moléculas juntas", rotB: "vapor: moléculas afastadas" };
  }
  function cenaQuimico(W, H) {
    var y1 = H / 2 - 62, y2 = H / 2 + 58;
    /* reagentes: 2 C e 2 O2; produtos: 2 CO2, com os mesmos átomos */
    var A = [[110, y1, "C"], [110, y2, "C"], [236, y1, "O"], [280, y1, "O"], [236, y2, "O"], [280, y2, "O"]];
    var xb = W - 170;
    var B = [[xb, y1, "C"], [xb, y2, "C"], [xb - DCO, y1, "O"], [xb + DCO, y1, "O"], [xb - DCO, y2, "O"], [xb + DCO, y2, "O"]];
    return { A: A, B: B, ciclo: 9, fases: [1.8, 4.8, 7.6, 9], rotA: "antes: C e O₂ (reagentes)", rotB: "depois: CO₂ (produto)", separa: true };
  }
  function monta(box) {
    if (box._r) return box._r;
    var W = +box.dataset.w || 760, H = +box.dataset.h || 260;
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, width: W, height: H, "aria-hidden": "true" });
    svg.style.display = "block"; svg.style.overflow = "visible";
    var lig = el("g", { stroke: "#B9B0E6", "stroke-width": 6, "stroke-linecap": "round" }), at = el("g", {});
    svg.appendChild(lig); svg.appendChild(at);
    box.insertBefore(svg, box.firstChild);
    var C = box.dataset.modo === "quimico" ? cenaQuimico(W, H) : cenaFisico(W, H);
    C.circ = C.A.map(function (p) {
      var k = p[2];
      return at.appendChild(el("circle", { r: k === "O" ? RO : k === "C" ? RC : RH, fill: k === "O" ? "url(#qbO)" : k === "C" ? "url(#qbC)" : "url(#qbH)", stroke: k === "O" ? "#8E2115" : k === "C" ? "#1C1C22" : "#8C84B8", "stroke-width": 2 }));
    });
    C.lig = lig; C.rot = (box.closest(".painel") || box.parentNode).querySelector("[data-fase]");
    box._r = C; return C;
  }
  function desenha(C, t) {
    var f = C.fases, s, op = 1;
    if (t < f[0]) s = 0; else if (t < f[1]) s = suave((t - f[0]) / (f[1] - f[0])); else if (t < f[2]) s = 1; else s = 1 - suave((t - f[2]) / (f[3] - f[2]));
    if (C.separa && t >= f[2]) { /* no químico, o produto some e os reagentes aparecem de novo (não é a reação ao contrário) */
      var m = (f[2] + f[3]) / 2;
      if (t < m) { s = 1; op = 1 - (t - f[2]) / (m - f[2]); } else { s = 0; op = (t - m) / (f[3] - m); }
    }
    var P = C.A.map(function (a, i) {
      var b = C.B[i], x = a[0] + (b[0] - a[0]) * s, y = a[1] + (b[1] - a[1]) * s;
      if (C.separa && s > 0 && s < 1) y += Math.sin(Math.PI * s) * (i % 2 ? -24 : 24); /* as moléculas se desfazem no caminho */
      var ph = i * 1.7;
      x += 1.5 * Math.sin(t * 7.1 + ph); y += 1.5 * Math.cos(t * 6.3 + ph * 1.3);
      return [x, y, a[2]];
    });
    P.forEach(function (p, i) { C.circ[i].setAttribute("cx", p[0].toFixed(1)); C.circ[i].setAttribute("cy", p[1].toFixed(1)); C.circ[i].setAttribute("opacity", op.toFixed(2)); });
    var h = "";
    for (var i = 0; i < P.length; i++) for (var j = i + 1; j < P.length; j++) {
      var d = Math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1]), par = [P[i][2], P[j][2]].sort().join("");
      var lim = par === "HO" ? 34 : par === "CO" ? 48 : par === "OO" ? 50 : 0;
      if (lim && d < lim) h += '<line x1="' + P[i][0].toFixed(1) + '" y1="' + P[i][1].toFixed(1) + '" x2="' + P[j][0].toFixed(1) + '" y2="' + P[j][1].toFixed(1) + '" opacity="' + op.toFixed(2) + '"/>';
    }
    C.lig.innerHTML = h;
    var rotulo = s < .5 ? C.rotA : C.rotB;
    if (C.rot && C.rot.textContent !== rotulo) C.rot.textContent = rotulo;
  }
  function prepara(box) { var C = monta(box); box._vez = (box._vez || 0) + 1; desenha(C, 0); return C; }
  window.QuarksAnimacoes["qb-rearranjo"] = {
    inicia: prepara,
    zera: prepara,
    roda: function (box) {
      var C = prepara(box);
      if (reduz()) { desenha(C, C.fases[1]); return; }
      var vez = box._vez, t0 = null, ultimo = 0;
      function quadro(agora) {
        if (box._vez !== vez) return;
        if (t0 === null) t0 = agora;
        if (agora - ultimo > 33) { ultimo = agora; desenha(C, ((agora - t0) / 1000) % C.ciclo); }
        requestAnimationFrame(quadro);
      }
      requestAnimationFrame(quadro);
    }
  };

  document.addEventListener("DOMContentLoaded", function () {
    ["qb-ima", "qb-decanta", "qb-funil", "qb-centrifuga", "qb-destila", "qb-sublima", "qb-eta", "qb-rearranjo"].forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (g) { window.QuarksAnimacoes[nome].inicia(g); });
    });
  });
})();
