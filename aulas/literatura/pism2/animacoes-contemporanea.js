/* Animações de Literatura do PISM II: Poesia contemporânea (11.1), o diálogo da poesia modernista com a produção
   de hoje. A figura que se move mostra a relação entre os textos, nunca enfeite: as três chaves de leitura acendendo
   no mesmo poema, a cena antiga que vira a cena nova (a resposta de um texto ao outro), o anjo torto de Drummond
   retomado de década em década, o poema que passa da página para a canção e para o palco do slam.
   Regras do repositório: só se movem na tela aberta e depois que a figura aparece; ao sair da tela, o motor chama
   zera. Cada figura roda uma vez e fica parada no quadro final. Com prefers-reduced-motion, aparece o quadro final.
   Os poemas e letras citados são protegidos: nenhuma figura escreve verso deles; só o que a teoria descreve.
   Nomes com o prefixo mb- (Modernismo e a produção contemporânea); o SVG usa a medida da própria caixa
   (1 unidade = 1 px do palco) e nenhuma letra fica abaixo de 22 px.
   - mb-cmarca: marca-texto creme (data-marca="1", "2"...; depois os data-surge, com style="opacity:0" no HTML).
   - mb-chaves: no texto da tela, os data-chave="1" (ruptura, lilás), "2" (subjetividade, verde-água) e "3" (memória,
       creme) acendem, uma chave por vez; o data-leg da mesma chave aparece junto; no fim, os data-surge.
   - mb-resposta: os data-de="k" (o texto antigo) acendem em creme; logo depois aparecem a seta data-seta="k" e o
       data-para="k" (o texto novo); por fim, os data-surge.
   - mb-anjos: data-itens="ano|autor|a ordem do anjo|o que muda;..." (o primeiro é a matriz). Os textos entram em
       ordem e um arco liga cada retomada à matriz.
   - mb-suportes: três quadros (livro, canção, palco do slam); o mesmo poema passa de um para o outro e cada quadro
       acende com o que o suporte acrescenta. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#D62839", forte: "#B81D2D", escura: "#4D0F17", clara: "#FDE7E9",
              creme: "#FFEBA0", cremeClaro: "#FFF6D6", ambar: "#C99A00", ambarEsc: "#7A5B00",
              roxo: "#6551D1", titulo: "#3F2FA0", lilas: "#F1EEFD", lilas2: "#E4DEFB", linha: "#BFB6E6",
              carvao: "#292B2C", cinza: "#5E5A70", teal: "#0F8B8D", verde: "#1F9D62", branco: "#FFFFFF" };
  /* cor de cada chave: fundo e risco (nenhuma em vermelho, para não parecer correção) */
  var CHAVE = { 1: ["236,232,252", "101,81,209"], 2: ["221,244,244", "15,139,141"], 3: ["255,235,160", "201,154,0"] };

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": "800", "font-size": "26", fill: COR.titulo }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function reduz() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function suave(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function faixa(t, a, b) { return suave((t - a) / (b - a)); }
  function mix(a, b, k) { return a + (b - a) * k; }
  function medida(box) { return { w: box.clientWidth || 1200, h: box.clientHeight || 400 }; }
  function tela(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE, "aria-hidden": "true" }, box);
  }
  var regua = null;
  function largura(s, fs, peso) {
    try {
      if (!regua) regua = document.createElement("canvas").getContext("2d");
      regua.font = (peso || 700) + " " + fs + "px Figtree, 'Segoe UI', sans-serif";
      return regua.measureText(s).width;
    } catch (e) { return s.length * fs * 0.56; }
  }
  function quebra(s, fs, peso, max) {
    var pal = s.split(" "), linhas = [], at = "";
    pal.forEach(function (p) {
      var t = at ? at + " " + p : p;
      if (at && largura(t, fs, peso) > max) { linhas.push(at); at = p; } else at = t;
    });
    if (at) linhas.push(at);
    return linhas;
  }
  function pinta(m, rgb, a) {
    m.style.backgroundColor = "rgba(" + rgb[0] + "," + (0.98 * a).toFixed(3) + ")";
    m.style.boxShadow = a > 0 ? "0 3px 0 0 rgba(" + rgb[1] + "," + (0.95 * a).toFixed(3) + ")" : "none";
  }
  function prepara(m) {
    m.style.borderRadius = "8px"; m.style.padding = "0 4px"; m.style.transition = "none";
    m.style.boxDecorationBreak = "clone"; m.style.webkitBoxDecorationBreak = "clone";
  }

  function laco(nome, monta, desenha) {
    window.QuarksAnimacoes[nome] = {
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, box._estado.fim); },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, box._estado.fim); },
      roda: function (box) {
        var e = box._estado = monta(box);
        if (reduz()) { desenha(e, e.fim); return; }
        desenha(e, 0);
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var t = (agora - t0) / 1000;
          desenha(e, Math.min(t, e.fim));
          if (t < e.fim) requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      }
    };
  }
  function surgem(lista, t, t1) {
    lista.forEach(function (s, i) {
      var a = faixa(t, t1 + i * 0.7, t1 + i * 0.7 + 0.7);
      s.style.opacity = a.toFixed(3);
      s.style.transform = "translateY(" + (12 * (1 - a)).toFixed(1) + "px)";
    });
  }

  /* ---------- 1. Marca-texto creme ---------- */
  (function () {
    var PASSO = 1.1;
    laco("mb-cmarca", function (box) {
      var marcas = [].slice.call(box.querySelectorAll("[data-marca]"));
      var sur = [].slice.call(box.querySelectorAll("[data-surge]"));
      var n = 0;
      marcas.forEach(function (m) { n = Math.max(n, +m.getAttribute("data-marca")); prepara(m); });
      sur.forEach(function (s) { s.style.transition = "none"; });
      return { marcas: marcas, sur: sur, n: n, fim: n * PASSO + 0.2 + sur.length * 0.7 + 0.8 };
    }, function (e, t) {
      e.marcas.forEach(function (m) {
        var k = +m.getAttribute("data-marca");
        pinta(m, CHAVE[3], faixa(t, (k - 1) * PASSO, (k - 1) * PASSO + 0.6));
      });
      surgem(e.sur, t, e.n * PASSO + 0.2);
    });
  })();

  /* ---------- 2. As três chaves no mesmo poema ---------- */
  (function () {
    var PASSO = 1.8;
    laco("mb-chaves", function (box) {
      var marcas = [].slice.call(box.querySelectorAll("[data-chave]"));
      var legs = [].slice.call(box.querySelectorAll("[data-leg]"));
      var sur = [].slice.call(box.querySelectorAll("[data-surge]"));
      marcas.forEach(prepara);
      legs.concat(sur).forEach(function (s) { s.style.transition = "none"; });
      return { marcas: marcas, legs: legs, sur: sur, fim: 3 * PASSO + 0.4 + sur.length * 0.7 + 0.6 };
    }, function (e, t) {
      e.marcas.forEach(function (m) {
        var k = +m.getAttribute("data-chave");
        pinta(m, CHAVE[k], faixa(t, (k - 1) * PASSO + 0.3, (k - 1) * PASSO + 0.9));
      });
      e.legs.forEach(function (l) {
        var k = +l.getAttribute("data-leg"), a = faixa(t, (k - 1) * PASSO, (k - 1) * PASSO + 0.6);
        l.style.opacity = a.toFixed(3);
        l.style.transform = "translateY(" + (10 * (1 - a)).toFixed(1) + "px)";
      });
      surgem(e.sur, t, 3 * PASSO + 0.4);
    });
  })();

  /* ---------- 3. A cena antiga que vira a cena nova ---------- */
  (function () {
    var PASSO = 1.5;
    laco("mb-resposta", function (box) {
      var de = [].slice.call(box.querySelectorAll("[data-de]"));
      var para = [].slice.call(box.querySelectorAll("[data-para]"));
      var setas = [].slice.call(box.querySelectorAll("[data-seta]"));
      var sur = [].slice.call(box.querySelectorAll("[data-surge]"));
      var n = 0;
      de.forEach(function (m) { n = Math.max(n, +m.getAttribute("data-de")); prepara(m); });
      para.concat(setas, sur).forEach(function (s) { s.style.transition = "none"; });
      return { de: de, para: para, setas: setas, sur: sur, n: n, fim: n * PASSO + 0.4 + sur.length * 0.7 + 0.6 };
    }, function (e, t) {
      e.de.forEach(function (m) {
        var k = +m.getAttribute("data-de");
        pinta(m, CHAVE[3], faixa(t, (k - 1) * PASSO, (k - 1) * PASSO + 0.5));
      });
      e.setas.forEach(function (s) {
        var k = +s.getAttribute("data-seta"), a = faixa(t, (k - 1) * PASSO + 0.5, (k - 1) * PASSO + 0.9);
        s.style.opacity = a.toFixed(3);
      });
      e.para.forEach(function (s) {
        var k = +s.getAttribute("data-para"), a = faixa(t, (k - 1) * PASSO + 0.7, (k - 1) * PASSO + 1.2);
        s.style.opacity = a.toFixed(3);
        s.style.transform = "translateX(" + (-14 * (1 - a)).toFixed(1) + "px)";
      });
      surgem(e.sur, t, e.n * PASSO + 0.4);
    });
  })();

  /* ---------- 4. A família do anjo torto ---------- */
  laco("mb-anjos", function (box) {
    var m = medida(box), W = m.w, H = m.h;
    var itens = (box.getAttribute("data-itens") || "").split(";").map(function (s) { return s.split("|"); });
    var svg = tela(box, W, H);
    var n = itens.length, passo = W / n, topo = 120;
    var e = { nos: [], arcos: [], fim: 1.2 * n + 1.6 };
    var xs = itens.map(function (x, i) { return passo * (i + 0.5); });
    /* arcos de retomada: de cada texto novo até a matriz */
    for (var i = 1; i < n; i++) {
      var x0 = xs[0], x1 = xs[i], alto = 18 + i * 26;
      var d = "M" + x1 + " " + topo + " C" + x1 + " " + (topo - alto - 30) + " " + x0 + " " + (topo - alto - 30) + " " + x0 + " " + topo;
      var p = el("path", { d: d, fill: "none", stroke: COR.ambar, "stroke-width": 4, "stroke-linecap": "round" }, svg);
      e.arcos.push(p);
    }
    itens.forEach(function (it, i) {
      var g = el("g", {}, svg), x = xs[i], matriz = i === 0;
      el("rect", { x: x - passo * 0.46, y: topo, width: passo * 0.92, height: H - topo, rx: 22,
                   fill: matriz ? COR.cremeClaro : COR.branco, stroke: matriz ? COR.ambar : COR.lilas2, "stroke-width": 3 }, g);
      txt(g, x, topo + 44, it[0], { "text-anchor": "middle", "font-size": "32", fill: COR.forte, style: "font-family:'Bricolage Grotesque',Figtree,sans-serif" });
      txt(g, x, topo + 84, it[1], { "text-anchor": "middle", "font-size": "27", fill: COR.titulo });
      var yy = topo + 132;
      txt(g, x, yy, "a ordem do anjo:", { "text-anchor": "middle", "font-size": "22", "font-weight": "700", fill: COR.cinza }); yy += 32;
      quebra(it[2], 26, 800, passo * 0.84).forEach(function (l) { txt(g, x, yy, l, { "text-anchor": "middle", "font-size": "26", fill: COR.carvao }); yy += 32; });
      yy += 14;
      quebra(it[3], 24, 600, passo * 0.84).forEach(function (l) { txt(g, x, yy, l, { "text-anchor": "middle", "font-size": "24", "font-weight": "600", fill: matriz ? COR.ambarEsc : COR.roxo }); yy += 30; });
      e.nos.push(g);
    });
    return e;
  }, function (e, t) {
    e.nos.forEach(function (g, i) {
      var a = faixa(t, i * 1.2, i * 1.2 + 0.6);
      g.style.opacity = a.toFixed(3);
      g.setAttribute("transform", "translate(0," + (16 * (1 - a)).toFixed(1) + ")");
    });
    e.arcos.forEach(function (p, i) {
      var L = p.getTotalLength ? p.getTotalLength() : 600;
      var a = faixa(t, (i + 1) * 1.2 + 0.4, (i + 1) * 1.2 + 1.2);
      p.setAttribute("stroke-dasharray", L.toFixed(1) + " " + L.toFixed(1));
      p.setAttribute("stroke-dashoffset", (L * (1 - a)).toFixed(1));
      p.style.opacity = a > 0.02 ? 1 : 0;
    });
  });

  /* ---------- 5. Da página para a canção e para o palco ---------- */
  laco("mb-suportes", function (box) {
    var m = medida(box), W = m.w, H = m.h;
    var svg = tela(box, W, H);
    var n = 3, gap = 40, pw = (W - gap * (n - 1)) / n, ph = H - 10;
    var rot = [["Livro", "leitura silenciosa"], ["Canção", "voz, música, refrão"], ["Slam", "corpo, voz e plateia"]];
    var e = { q: [], fim: 7.2, xs: [] };
    rot.forEach(function (r, i) {
      var x = i * (pw + gap), g = el("g", {}, svg);
      var fundo = el("rect", { x: x, y: 0, width: pw, height: ph, rx: 24, fill: COR.branco, stroke: COR.lilas2, "stroke-width": 3 }, g);
      var cx = x + pw / 2, cy = ph * 0.42;
      if (i === 0) {
        el("rect", { x: cx - 90, y: cy - 90, width: 180, height: 170, rx: 14, fill: COR.lilas, stroke: COR.linha, "stroke-width": 3 }, g);
        for (var k = 0; k < 5; k++) el("rect", { x: cx - 64, y: cy - 62 + k * 28, width: [120, 90, 128, 70, 104][k], height: 10, rx: 5, fill: COR.linha }, g);
      } else if (i === 1) {
        el("circle", { cx: cx, cy: cy, r: 86, fill: COR.carvao }, g);
        el("circle", { cx: cx, cy: cy, r: 58, fill: "none", stroke: "#4A4C50", "stroke-width": 3 }, g);
        el("circle", { cx: cx, cy: cy, r: 22, fill: COR.d }, g);
        el("path", { d: "M" + (cx + 100) + " " + (cy - 70) + " v52 a14 12 0 1 1 -8 -10 v-36 l28 -8 v42 a14 12 0 1 1 -8 -10 v-32 Z", fill: COR.roxo }, g);
      } else {
        el("rect", { x: cx - 120, y: cy + 50, width: 240, height: 26, rx: 13, fill: COR.lilas2 }, g);
        el("rect", { x: cx - 7, y: cy - 40, width: 14, height: 90, rx: 7, fill: COR.carvao }, g);
        el("rect", { x: cx - 22, y: cy - 92, width: 44, height: 60, rx: 22, fill: COR.carvao }, g);
        [-90, -45, 0, 45, 90].forEach(function (d) { el("circle", { cx: cx + d, cy: ph - 96, r: 14, fill: COR.linha }, g); });
      }
      txt(g, cx, ph - 52, r[0], { "text-anchor": "middle", "font-size": "28", fill: COR.titulo });
      txt(g, cx, ph - 18, r[1], { "text-anchor": "middle", "font-size": "24", "font-weight": "600", fill: COR.carvao });
      e.q.push({ g: g, fundo: fundo });
      e.xs.push(cx);
    });
    /* o mesmo poema, que passa de um suporte para o outro */
    e.chip = el("g", {}, svg);
    el("rect", { x: -70, y: -22, width: 140, height: 44, rx: 22, fill: COR.creme, stroke: COR.ambar, "stroke-width": 3 }, e.chip);
    txt(e.chip, 0, 9, "o poema", { "text-anchor": "middle", "font-size": "24", fill: COR.ambarEsc });
    e.chipY = 30;
    return e;
  }, function (e, t) {
    var a0 = faixa(t, 0, 0.8), a1 = faixa(t, 2.2, 3.4), a2 = faixa(t, 4.6, 5.8);
    var x = a2 > 0 ? mix(e.xs[1], e.xs[2], a2) : mix(e.xs[0], e.xs[1], a1);
    e.chip.setAttribute("transform", "translate(" + x.toFixed(1) + "," + e.chipY + ")");
    e.chip.style.opacity = a0.toFixed(3);
    var at = [1 - a1, a1 * (1 - a2), a2];
    e.q.forEach(function (q, i) {
      q.g.style.opacity = Math.max(0.45, faixa(t, i * 0.3, i * 0.3 + 0.6) * (0.55 + 0.45 * at[i])).toFixed(3);
      var forte = at[i] > 0.5;
      q.fundo.setAttribute("fill", forte ? COR.cremeClaro : COR.branco);
      q.fundo.setAttribute("stroke", forte ? COR.ambar : COR.lilas2);
    });
  });
})();
