/* Animações de Literatura do PISM II: Segunda fase do Modernismo (poesia): a poesia de 30, Drummond, Cecília, Vinicius,
   Murilo e Quintana (partes segunda-fase-poesia-1 a 4). Prefixo dr- (só deste arquivo).
   Cada figura mostra uma relação do texto, nunca enfeite: o tempo da crise e da guerra, o eu que sai do alinhamento,
   a pedra que volta invertida, o coração que diminui diante do mundo, o leite e o sangue que viram aurora, a pessoa
   coberta de marcas, a serra levada pelo trem enquanto a foto fica, a onda que escreve e apaga, o soneto 4 + 4 + 3 + 3,
   a classe das palavras que decide a rima, o rio que nunca é o mesmo.
   Regras do repositório: só se movem na tela aberta e depois que a figura aparece; ao sair da tela, o motor chama zera.
   Cada figura roda uma vez e para no quadro final. Com prefers-reduced-motion, aparece direto no quadro final.
   Cores: o vermelho da Literatura (#D62839) é quase o "errado" do motor; aqui ele fica de fora. Destaques em vinho
   (#4D0F17), marca-texto creme (#FFEBA0) com risco âmbar (#C99A00), roxo e teal.
   - dr-marca: os elementos com data-marca="1", "2"... de um trecho de HTML acendem em ordem (marca-texto creme);
       depois aparecem os com data-surge (a conclusão; comece com style="opacity:0").
   - dr-tempo: data-itens="1929|Quebra da Bolsa;1930|Revolução de 1930;..." (ano|rótulo; até 6) e data-faixa (o nome do
       período, opcional). A linha cresce, os marcos acendem em ordem e a chave do período se fecha embaixo.
   - dr-gauche: uma fila de figuras alinhadas; uma delas sai da linha, torta: o eu deslocado. data-rot (rótulo final).
   - dr-pedra: "No meio do caminho" em blocos: as duas expressões trocam de lugar de um verso para o outro (a inversão)
       e a pedra volta a cada verso. data-a e data-b (as duas expressões).
   - dr-mundo: 1930, o coração maior que o mundo; 1940, o coração menor; depois, ligado aos outros: do eu ao nós.
   - dr-leite: duas cores (leite e sangue) escorrem, se tocam e formam um terceiro tom: a aurora.
   - dr-etiqueta: uma pessoa com o nome no peito; as marcas grudam uma a uma e o nome some: a pessoa vira anúncio.
   - dr-serra: da varanda, a serra; o trem leva uma camada por vez; na parede, a foto guarda a serra inteira.
   - dr-onda: a onda escreve na areia e a mesma onda apaga: a fugacidade. data-palavra (o que se escreve).
   - dr-soneto: os 14 versos entram em blocos (4 + 4 + 3 + 3), com o nome de cada estrofe.
   - dr-rimas: data-pares="vinha:verbo|cozinha:substantivo;dinheiro:substantivo|cheiro:substantivo": a classe de cada
       palavra aparece, o arco liga o par e o veredito (rica ou pobre) acende.
   - dr-rio: o rio corre; quem se banha entra duas vezes, e a água já é outra: tudo muda (Heráclito). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { escura: "#4D0F17", vinhoClaro: "#F6E3E6", creme: "#FFEBA0", cremeClaro: "#FFF6D6", ambar: "#C99A00", ambarEsc: "#7A5B00",
              roxo: "#6551D1", titulo: "#3F2FA0", lilas: "#F1EEFD", lilas2: "#E4DEFB", linha: "#BFB6E6",
              carvao: "#292B2C", cinza: "#5E5A70", cinzaClaro: "#D9D6E3", teal: "#0F8B8D", tealClaro: "#DDF4F4",
              verde: "#1F9D62", ferro: "#8A5A44", ferroClaro: "#E9D8CF", branco: "#FFFFFF", sangue: "#9E1B2A", aurora: "#F2A25C" };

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
  function op(g, a) { g.setAttribute("opacity", Math.max(0, Math.min(1, a)).toFixed(3)); }
  function tela(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE, "aria-hidden": "true" }, box);
  }
  var regua = null;
  function largura(s, fs, peso) {
    try {
      if (!regua) regua = document.createElement("canvas").getContext("2d");
      regua.font = (peso || 800) + " " + fs + "px Figtree, 'Segoe UI', sans-serif";
      return regua.measureText(s).width;
    } catch (e) { return s.length * fs * 0.56; }
  }
  function corHex(a, b, k) {
    var p = function (h, i) { return parseInt(h.substr(1 + 2 * i, 2), 16); };
    var r = [0, 1, 2].map(function (i) { return Math.round(mix(p(a, i), p(b, i), k)); });
    return "rgb(" + r.join(",") + ")";
  }

  /* Fábrica: monta(box) devolve o estado (com e.fim, a duração); desenha(estado, t em segundos). */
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

  /* ---------- 1. Marca-texto creme: as pistas acendem no próprio texto da tela ---------- */
  (function () {
    var PASSO = 1.1;
    laco("dr-marca", function (box) {
      var marcas = [].slice.call(box.querySelectorAll("[data-marca]"));
      var surgem = [].slice.call(box.querySelectorAll("[data-surge]"));
      var n = 0;
      marcas.forEach(function (m) {
        n = Math.max(n, +m.getAttribute("data-marca"));
        m.style.borderRadius = "8px";
        m.style.padding = "0 4px";
        m.style.transition = "none";
        m.style.boxDecorationBreak = "clone";
        m.style.webkitBoxDecorationBreak = "clone";
      });
      surgem.forEach(function (s) { s.style.transition = "none"; });
      return { marcas: marcas, surgem: surgem, n: n, fim: n * PASSO + 0.2 + surgem.length * 0.7 + 0.8 };
    }, function (e, t) {
      e.marcas.forEach(function (m) {
        var k = +m.getAttribute("data-marca");
        var a = faixa(t, (k - 1) * PASSO, (k - 1) * PASSO + 0.6);
        m.style.backgroundColor = "rgba(255,235,160," + (0.98 * a).toFixed(3) + ")";
        m.style.boxShadow = a > 0 ? "0 3px 0 0 rgba(201,154,0," + (0.95 * a).toFixed(3) + ")" : "none";
      });
      var t1 = e.n * PASSO + 0.2;
      e.surgem.forEach(function (s, i) {
        var a = faixa(t, t1 + i * 0.7, t1 + i * 0.7 + 0.7);
        s.style.opacity = a.toFixed(3);
        s.style.transform = "translateY(" + (12 * (1 - a)).toFixed(1) + "px)";
      });
    });
  })();

  /* ---------- 2. Linha do tempo: crise e guerra ---------- */
  laco("dr-tempo", function (box) {
    var itens = (box.getAttribute("data-itens") || "").split(";").filter(Boolean).map(function (x) { return x.split("|"); });
    var faixaNome = box.getAttribute("data-faixa") || "";
    var W = 1240, H = 330, x0 = 60, x1 = W - 60, y = 120;
    var s = tela(box, W, H);
    var linha = el("line", { x1: x0, y1: y, x2: x0, y2: y, stroke: COR.linha, "stroke-width": 8, "stroke-linecap": "round" }, s);
    var marcos = itens.map(function (it, i) {
      var x = x0 + 40 + i * (x1 - x0 - 80) / Math.max(1, itens.length - 1);
      var g = el("g", { opacity: 0 }, s);
      el("circle", { cx: x, cy: y, r: 16, fill: COR.roxo, stroke: COR.branco, "stroke-width": 4 }, g);
      txt(g, x, y - 34, it[0], { "text-anchor": "middle", "font-size": 34, fill: COR.titulo });
      var rot = (it[1] || "").split("/");
      rot.forEach(function (r, j) { txt(g, x, y + 56 + j * 32, r.trim(), { "text-anchor": "middle", "font-size": 26, "font-weight": 700, fill: COR.carvao }); });
      return { g: g, t0: 0.9 + i * 0.9 };
    });
    var chave = el("g", { opacity: 0 }, s);
    if (faixaNome) {
      var xa = x0 + 40 + (itens.length > 1 ? (x1 - x0 - 80) / (itens.length - 1) : 0), xb = x1 - 20;
      el("path", { d: "M" + xa + " 250 V270 H" + xb + " V250", fill: "none", stroke: COR.escura, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, chave);
      txt(chave, (xa + xb) / 2, 310, faixaNome, { "text-anchor": "middle", "font-size": 28, fill: COR.escura });
    }
    var fimMarcos = 0.9 + itens.length * 0.9;
    return { linha: linha, marcos: marcos, chave: chave, x0: x0, x1: x1, tC: fimMarcos, fim: fimMarcos + 1.2 };
  }, function (e, t) {
    e.linha.setAttribute("x2", mix(e.x0, e.x1, faixa(t, 0, 0.9)).toFixed(1));
    e.marcos.forEach(function (m) {
      var a = faixa(t, m.t0, m.t0 + 0.6);
      op(m.g, a);
      m.g.setAttribute("transform", "translate(0," + (10 * (1 - a)).toFixed(1) + ")");
    });
    op(e.chave, faixa(t, e.tC, e.tC + 0.8));
  });

  /* ---------- 3. O eu gauche: o que sai da fila ---------- */
  laco("dr-gauche", function (box) {
    var W = 900, H = 420, s = tela(box, W, H);
    var rot = box.getAttribute("data-rot") || "gauche: fora do lugar";
    el("line", { x1: 40, y1: 300, x2: 860, y2: 300, stroke: COR.linha, "stroke-width": 5, "stroke-dasharray": "14 12", "stroke-linecap": "round" }, s);
    var figs = [];
    for (var i = 0; i < 6; i++) {
      var x = 110 + i * 136, eu = i === 3;
      var g = el("g", {}, s);
      el("circle", { cx: 0, cy: -150, r: 30, fill: eu ? COR.escura : COR.cinzaClaro }, g);
      el("rect", { x: -36, y: -112, width: 72, height: 112, rx: 30, fill: eu ? COR.escura : COR.cinzaClaro }, g);
      figs.push({ g: g, x: x, eu: eu });
    }
    var anjo = el("g", { opacity: 0 }, s);
    el("path", { d: "M556 40 q 30 -24 60 0 q -30 10 -60 0 Z", fill: COR.creme, stroke: COR.ambar, "stroke-width": 3 }, anjo);
    var seta = el("path", { d: "M590 52 Q 620 90 560 118", fill: "none", stroke: COR.ambar, "stroke-width": 5, "stroke-linecap": "round", "stroke-dasharray": "8 9" }, anjo);
    txt(anjo, 640, 50, "o anjo torto", { "font-size": 26, fill: COR.ambarEsc });
    var lab = el("g", { opacity: 0 }, s);
    el("rect", { x: 250, y: 345, width: 420, height: 54, rx: 27, fill: COR.escura }, lab);
    txt(lab, 460, 381, rot, { "text-anchor": "middle", "font-size": 28, fill: COR.branco });
    return { figs: figs, anjo: anjo, lab: lab, seta: seta, fim: 4.4 };
  }, function (e, t) {
    e.figs.forEach(function (f, i) {
      var a = faixa(t, i * 0.15, i * 0.15 + 0.5);
      var dx = 0, dy = 0, ang = 0;
      if (f.eu) { var k = faixa(t, 1.9, 2.9); ang = 16 * k; dx = 22 * k; dy = 34 * k; }
      f.g.setAttribute("transform", "translate(" + (f.x + dx) + "," + (300 + dy - 12 * (1 - a)) + ") rotate(" + ang.toFixed(1) + ")");
      op(f.g, a);
    });
    op(e.anjo, faixa(t, 1.2, 1.8));
    op(e.lab, faixa(t, 3.2, 3.9));
  });

  /* ---------- 4. A pedra no meio do caminho: repetição e inversão ---------- */
  laco("dr-pedra", function (box) {
    var A = box.getAttribute("data-a") || "no meio do caminho", B = box.getAttribute("data-b") || "tinha uma pedra";
    var W = 1180, H = 470, s = tela(box, W, H), fs = 34;
    var wA = largura(A, fs) + 56, wB = largura(B, fs) + 96;
    var linhas = [["A", "B"], ["B", "A"], ["B"], ["A", "B"]];
    var blocos = [];
    linhas.forEach(function (ln, r) {
      var x = 70;
      ln.forEach(function (k, c) {
        var w = k === "A" ? wA : wB, y = 20 + r * 118;
        var g = el("g", { opacity: 0 }, s);
        if (k === "A") {
          el("rect", { x: x, y: y, width: w, height: 66, rx: 33, fill: COR.lilas2 }, g);
          txt(g, x + w / 2, y + 45, r === 0 && c === 0 ? A.charAt(0).toUpperCase() + A.slice(1) : A, { "text-anchor": "middle", "font-size": fs, fill: COR.titulo });
        } else {
          el("rect", { x: x, y: y, width: w, height: 66, rx: 33, fill: COR.cinzaClaro, stroke: COR.cinza, "stroke-width": 3 }, g);
          el("path", { d: "M" + (x + 20) + " " + (y + 48) + " q 6 -26 26 -24 q 18 -2 20 22 q -22 10 -46 2 Z", fill: COR.cinza }, g);
          txt(g, x + 58 + (w - 58) / 2, y + 45, B, { "text-anchor": "middle", "font-size": fs, fill: COR.carvao });
        }
        blocos.push({ g: g, k: k, r: r, x: x, w: w, t0: 0.4 + r * 1.0 + c * 0.35 });
        x += w + 18;
      });
    });
    var xA2 = 70 + wB + 18;
    var cruz = el("g", { opacity: 0 }, s);
    el("path", { d: "M" + (70 + wA / 2) + " 92 L" + (xA2 + wA / 2) + " 132", fill: "none", stroke: COR.ambar, "stroke-width": 5, "stroke-linecap": "round", "stroke-dasharray": "9 9" }, cruz);
    el("path", { d: "M" + (70 + wA + 18 + wB / 2) + " 92 L" + (70 + wB / 2) + " 132", fill: "none", stroke: COR.ambar, "stroke-width": 5, "stroke-linecap": "round", "stroke-dasharray": "9 9" }, cruz);
    var lab = el("g", { opacity: 0 }, s);
    var lx = Math.max(70 + wA + wB + 60, 760);
    el("rect", { x: lx, y: 200, width: W - lx - 10, height: 150, rx: 26, fill: COR.creme, stroke: COR.ambar, "stroke-width": 3 }, lab);
    txt(lab, lx + (W - lx - 10) / 2, 260, "a ordem se inverte;", { "text-anchor": "middle", "font-size": 28, fill: COR.ambarEsc });
    txt(lab, lx + (W - lx - 10) / 2, 302, "a pedra volta sempre", { "text-anchor": "middle", "font-size": 28, fill: COR.ambarEsc });
    return { blocos: blocos, cruz: cruz, lab: lab, fim: 6.4 };
  }, function (e, t) {
    e.blocos.forEach(function (b) {
      var a = faixa(t, b.t0, b.t0 + 0.5);
      op(b.g, a);
      b.g.setAttribute("transform", "translate(" + (b.k === "B" ? 18 * (1 - a) : -18 * (1 - a)).toFixed(1) + ",0)");
    });
    op(e.cruz, faixa(t, 1.9, 2.5));
    op(e.lab, faixa(t, 5.0, 5.7));
  });

  /* ---------- 5. Do eu ao nós: o coração e o mundo ---------- */
  laco("dr-mundo", function (box) {
    var W = 1240, H = 500, s = tela(box, W, H);
    function quadro(cx, ano, frase) {
      var g = el("g", { opacity: 0 }, s);
      txt(g, cx, 40, ano, { "text-anchor": "middle", "font-size": 36, fill: COR.titulo });
      var f = txt(g, cx, 478, frase, { "text-anchor": "middle", "font-size": 27, "font-weight": 700, fill: COR.carvao });
      return g;
    }
    var g1 = quadro(200, "1930", "coração maior que o mundo");
    var m1 = el("circle", { cx: 200, cy: 250, r: 90, fill: COR.tealClaro, stroke: COR.teal, "stroke-width": 4 }, g1);
    var c1 = el("circle", { cx: 200, cy: 250, r: 150, fill: "none", stroke: COR.escura, "stroke-width": 6 }, g1);
    txt(g1, 200, 260, "mundo", { "text-anchor": "middle", "font-size": 26, fill: COR.teal });
    txt(g1, 200, 120, "coração", { "text-anchor": "middle", "font-size": 24, fill: COR.escura });
    var g2 = quadro(620, "1940", "coração menor que o mundo");
    el("circle", { cx: 620, cy: 250, r: 170, fill: COR.tealClaro, stroke: COR.teal, "stroke-width": 4 }, g2);
    var c2 = el("circle", { cx: 620, cy: 250, r: 150, fill: COR.vinhoClaro, stroke: COR.escura, "stroke-width": 6 }, g2);
    var t2 = txt(g2, 620, 258, "coração", { "text-anchor": "middle", "font-size": 30, fill: COR.escura });
    txt(g2, 620, 120, "mundo", { "text-anchor": "middle", "font-size": 26, fill: COR.teal });
    var g3 = quadro(1040, "o sentimento do mundo", "do eu ao nós");
    el("circle", { cx: 1040, cy: 250, r: 170, fill: COR.tealClaro, stroke: COR.teal, "stroke-width": 4 }, g3);
    var outros = [], fios = [];
    for (var i = 0; i < 8; i++) {
      var ang = -Math.PI / 2 + i * Math.PI / 4, x = 1040 + 125 * Math.cos(ang), y = 250 + 125 * Math.sin(ang);
      fios.push(el("line", { x1: 1040, y1: 250, x2: x, y2: y, stroke: COR.escura, "stroke-width": 4, "stroke-linecap": "round", opacity: 0 }, g3));
      outros.push(el("circle", { cx: x, cy: y, r: 18, fill: COR.roxo, opacity: 0 }, g3));
    }
    el("circle", { cx: 1040, cy: 250, r: 26, fill: COR.escura }, g3);
    var setas = el("g", { opacity: 0 }, s);
    [[395, 250], [815, 250]].forEach(function (p) { el("path", { d: "M" + (p[0] - 18) + " " + (p[1] - 22) + " L" + (p[0] + 14) + " " + p[1] + " L" + (p[0] - 18) + " " + (p[1] + 22), fill: "none", stroke: COR.ambar, "stroke-width": 7, "stroke-linecap": "round", "stroke-linejoin": "round" }, setas); });
    return { g1: g1, g2: g2, g3: g3, c2: c2, t2: t2, outros: outros, fios: fios, setas: setas, fim: 6.6 };
  }, function (e, t) {
    op(e.g1, faixa(t, 0, 0.7));
    op(e.setas, faixa(t, 1.2, 1.6));
    op(e.g2, faixa(t, 1.6, 2.2));
    var k = faixa(t, 2.2, 3.6);
    e.c2.setAttribute("r", mix(150, 46, k).toFixed(1));
    e.t2.setAttribute("font-size", mix(30, 22, k).toFixed(1));
    op(e.g3, faixa(t, 3.8, 4.4));
    e.outros.forEach(function (o, i) {
      var a = faixa(t, 4.4 + i * 0.2, 4.8 + i * 0.2);
      op(o, a); op(e.fios[i], a);
    });
  });

  /* ---------- 6. Leite e sangue: o terceiro tom, a aurora ---------- */
  laco("dr-leite", function (box) {
    var W = 900, H = 400, s = tela(box, W, H);
    var defs = el("defs", {}, s);
    var gr = el("radialGradient", { id: "dr-aurora-" + Math.random().toString(36).slice(2, 7) }, defs);
    el("stop", { offset: "0", "stop-color": "#FFE3B0" }, gr);
    el("stop", { offset: "0.55", "stop-color": COR.aurora }, gr);
    el("stop", { offset: "1", "stop-color": "#E7738A", "stop-opacity": "0.85" }, gr);
    el("rect", { x: 40, y: 250, width: 820, height: 26, rx: 13, fill: COR.cinzaClaro }, s);
    txt(s, 450, 315, "o ladrilho", { "text-anchor": "middle", "font-size": 24, "font-weight": 700, fill: COR.cinza });
    var aur = el("ellipse", { cx: 450, cy: 245, rx: 10, ry: 4, fill: "url(#" + gr.getAttribute("id") + ")", opacity: 0 }, s);
    var leite = el("ellipse", { cx: 160, cy: 245, rx: 90, ry: 16, fill: COR.branco, stroke: COR.cinza, "stroke-width": 3 }, s);
    var sangue = el("ellipse", { cx: 740, cy: 245, rx: 90, ry: 16, fill: COR.sangue }, s);
    var r1 = txt(s, 160, 200, "leite", { "text-anchor": "middle", "font-size": 30, fill: COR.carvao });
    var r2 = txt(s, 740, 200, "sangue", { "text-anchor": "middle", "font-size": 30, fill: COR.sangue });
    var r3 = txt(s, 450, 150, "aurora", { "text-anchor": "middle", "font-size": 40, fill: COR.ambarEsc, opacity: 0 });
    var r4 = txt(s, 450, 375, "duas cores se procuram e formam um terceiro tom", { "text-anchor": "middle", "font-size": 25, "font-weight": 700, fill: COR.carvao, opacity: 0 });
    return { leite: leite, sangue: sangue, aur: aur, r1: r1, r2: r2, r3: r3, r4: r4, fim: 5.2 };
  }, function (e, t) {
    var k = faixa(t, 0.6, 3.0);
    e.leite.setAttribute("cx", mix(160, 400, k).toFixed(1));
    e.sangue.setAttribute("cx", mix(740, 500, k).toFixed(1));
    var m = faixa(t, 2.6, 3.8);
    op(e.leite, 1 - m); op(e.sangue, 1 - m);
    op(e.aur, m);
    e.aur.setAttribute("rx", mix(10, 190, m).toFixed(1));
    e.aur.setAttribute("ry", mix(4, 30, m).toFixed(1));
    op(e.r1, 1 - m); op(e.r2, 1 - m);
    op(e.r3, faixa(t, 3.6, 4.3));
    op(e.r4, faixa(t, 4.2, 4.9));
  });

  /* ---------- 7. Eu, etiqueta: as marcas cobrem a pessoa ---------- */
  laco("dr-etiqueta", function (box) {
    var W = 900, H = 560, s = tela(box, W, H);
    var corpo = el("g", {}, s);
    el("circle", { cx: 450, cy: 110, r: 62, fill: COR.lilas2 }, corpo);
    el("rect", { x: 340, y: 186, width: 220, height: 300, rx: 70, fill: COR.lilas2 }, corpo);
    var nome = el("g", {}, s);
    el("rect", { x: 385, y: 280, width: 130, height: 56, rx: 14, fill: COR.branco, stroke: COR.roxo, "stroke-width": 4 }, nome);
    txt(nome, 450, 318, "eu", { "text-anchor": "middle", "font-size": 32, fill: COR.titulo });
    var marcas = [["MARCA", 360, 210, -8], ["LOGO", 470, 228, 7], ["®", 420, 380, -4], ["GRIFE", 350, 430, 6], ["SLOGAN", 455, 440, -6], ["NOVO!", 412, 85, 3], ["MODA", 395, 300, -3]];
    var tags = marcas.map(function (m, i) {
      var g = el("g", { opacity: 0 }, s), w = largura(m[0], 24) + 30;
      el("rect", { x: -w / 2, y: -22, width: w, height: 44, rx: 10, fill: i % 2 ? COR.escura : COR.ambar }, g);
      txt(g, 0, 9, m[0], { "text-anchor": "middle", "font-size": 24, fill: COR.branco });
      var lado = i % 2 ? 1 : -1;
      return { g: g, x: m[1] + w / 2, y: m[2], ang: m[3], x0: 450 + lado * 520, t0: 0.6 + i * 0.5 };
    });
    var q = txt(s, 450, 318, "?", { "text-anchor": "middle", "font-size": 0, fill: COR.cinza, opacity: 0 });
    var lab = el("g", { opacity: 0 }, s);
    el("rect", { x: 175, y: 500, width: 550, height: 52, rx: 26, fill: COR.escura }, lab);
    txt(lab, 450, 535, "a pessoa vira anúncio", { "text-anchor": "middle", "font-size": 28, fill: COR.branco });
    var fimTags = 0.6 + marcas.length * 0.5;
    return { tags: tags, nome: nome, lab: lab, tN: fimTags - 0.6, fim: fimTags + 1.6 };
  }, function (e, t) {
    e.tags.forEach(function (g) {
      var a = faixa(t, g.t0, g.t0 + 0.55);
      op(g.g, a);
      g.g.setAttribute("transform", "translate(" + mix(g.x0, g.x, a).toFixed(1) + "," + g.y + ") rotate(" + (g.ang * a).toFixed(1) + ")");
    });
    op(e.nome, 1 - faixa(t, e.tN, e.tN + 0.8));
    op(e.lab, faixa(t, e.tN + 0.8, e.tN + 1.4));
  });

  /* ---------- 8. A serra levada pelo trem; a foto fica ---------- */
  laco("dr-serra", function (box) {
    var W = 1260, H = 560, s = tela(box, W, H);
    /* a foto na parede */
    var foto = el("g", {}, s);
    el("rect", { x: 30, y: 60, width: 300, height: 230, rx: 14, fill: COR.branco, stroke: COR.ferro, "stroke-width": 8 }, foto);
    el("path", { d: "M50 270 L120 150 L170 190 L230 110 L310 270 Z", fill: "#7FAF8E" }, foto);
    el("rect", { x: 46, y: 270, width: 268, height: 6, fill: COR.ferroClaro }, foto);
    txt(foto, 180, 330, "a foto na parede", { "text-anchor": "middle", "font-size": 26, "font-weight": 700, fill: COR.cinza });
    /* a varanda: janela com a serra ao fundo */
    el("rect", { x: 400, y: 30, width: 830, height: 420, rx: 24, fill: COR.lilas, stroke: COR.linha, "stroke-width": 4 }, s);
    var camadas = [];
    var picos = [[470, 400, 640, 150, 760, 210, 880, 90, 1040, 230, 1160, 400],
                 [470, 400, 640, 200, 760, 250, 880, 160, 1040, 270, 1160, 400],
                 [470, 400, 640, 260, 760, 300, 880, 240, 1040, 320, 1160, 400],
                 [470, 400, 640, 330, 760, 350, 880, 320, 1040, 360, 1160, 400]];
    var tons = ["#5E9470", "#6FA27F", "#86B293", "#9DC1A6"];
    picos.forEach(function (p, i) {
      var d = "M" + p[0] + " " + p[1];
      for (var j = 2; j < p.length; j += 2) d += " L" + p[j] + " " + p[j + 1];
      camadas.push(el("path", { d: d + " Z", fill: tons[i] }, s));
    });
    var cava = el("path", { d: "M470 400 Q 815 470 1160 400 Z", fill: COR.ferro, opacity: 0 }, s);
    /* os trilhos e o trem */
    el("rect", { x: 400, y: 470, width: 830, height: 8, rx: 4, fill: COR.cinza }, s);
    var trens = [];
    for (var i = 0; i < 4; i++) {
      var g = el("g", { opacity: 0 }, s);
      el("rect", { x: 0, y: 0, width: 120, height: 46, rx: 8, fill: COR.ferro }, g);
      el("rect", { x: 6, y: -14, width: 108, height: 18, rx: 9, fill: tons[i] }, g);
      el("circle", { cx: 26, cy: 50, r: 9, fill: COR.carvao }, g);
      el("circle", { cx: 94, cy: 50, r: 9, fill: COR.carvao }, g);
      trens.push({ g: g, t0: 1.0 + i * 1.3 });
    }
    var po = el("g", { opacity: 0 }, s);
    for (var k = 0; k < 26; k++) el("circle", { cx: 480 + (k * 97) % 670, cy: 300 + (k * 53) % 100, r: 4 + (k % 3), fill: COR.ferro, opacity: 0.55 }, po);
    var lab = el("g", { opacity: 0 }, s);
    el("rect", { x: 580, y: 500, width: 560, height: 54, rx: 27, fill: COR.escura }, lab);
    txt(lab, 860, 536, "a foto fica; a serra, não", { "text-anchor": "middle", "font-size": 28, fill: COR.branco });
    return { camadas: camadas, trens: trens, cava: cava, po: po, lab: lab, foto: foto, fim: 7.8 };
  }, function (e, t) {
    e.trens.forEach(function (tr, i) {
      var a = faixa(t, tr.t0, tr.t0 + 1.2);
      op(tr.g, a > 0 && a < 1 ? 1 : 0);
      tr.g.setAttribute("transform", "translate(" + mix(1120, 380, a).toFixed(1) + ",418)");
      /* a camada de cima (i = 0) é a primeira a ir embora no trem */
      var k = faixa(t, tr.t0, tr.t0 + 0.5);
      op(e.camadas[i], 1 - k);
    });
    op(e.cava, faixa(t, 5.2, 6.0));
    op(e.po, faixa(t, 5.4, 6.2));
    op(e.lab, faixa(t, 6.4, 7.1));
    e.foto.setAttribute("transform", "translate(0,0)");
  });

  /* ---------- 9. A onda escreve e apaga ---------- */
  laco("dr-onda", function (box) {
    var W = 1000, H = 400, s = tela(box, W, H);
    var palavra = box.getAttribute("data-palavra") || "existiu";
    el("rect", { x: 20, y: 150, width: 960, height: 200, rx: 30, fill: COR.cremeClaro }, s);
    var fs = 66, larg = largura(palavra, fs, 700), x0 = 500 - larg / 2;
    var letras = [], x = x0;
    for (var i = 0; i < palavra.length; i++) {
      var c = palavra[i], w = largura(c, fs, 700);
      letras.push({ t: txt(s, x, 280, c, { "font-size": fs, "font-weight": 700, fill: COR.ambarEsc, opacity: 0 }), x: x + w / 2 });
      x += w;
    }
    var marca = el("path", { d: "M" + (x0 - 10) + " 300 H" + (x0 + larg + 10), stroke: COR.ambar, "stroke-width": 4, "stroke-dasharray": "6 10", opacity: 0 }, s);
    var onda = el("path", { d: "", fill: COR.tealClaro, stroke: COR.teal, "stroke-width": 5, "stroke-linejoin": "round" }, s);
    var r1 = txt(s, 500, 60, "a onda escreve na areia...", { "text-anchor": "middle", "font-size": 30, fill: COR.teal, opacity: 0 });
    var r2 = txt(s, 500, 110, "...e a mesma onda apaga", { "text-anchor": "middle", "font-size": 30, fill: COR.titulo, opacity: 0 });
    var r3 = txt(s, 500, 392, "fica só saber que existiu: a fugacidade", { "text-anchor": "middle", "font-size": 27, "font-weight": 700, fill: COR.escura, opacity: 0 });
    return { letras: letras, onda: onda, marca: marca, r1: r1, r2: r2, r3: r3, fim: 7.2 };
  }, function (e, t) {
    /* frente da onda: avança da direita (t 0.2 a 1.8), recua; volta (3.4 a 5.0) e apaga */
    var ida = faixa(t, 0.2, 1.6) * (1 - faixa(t, 1.8, 2.8));
    var volta = faixa(t, 3.4, 4.8) * (1 - faixa(t, 5.0, 6.0));
    var frente = 1000 - 760 * Math.max(ida * 0.0 + ida, volta * 1.08);
    var d = "M1000 150 L" + frente.toFixed(1) + " 150";
    for (var y = 150; y <= 350; y += 25) d += " Q " + (frente - 26 + (y % 50 ? 14 : -10)).toFixed(1) + " " + (y + 12) + " " + frente.toFixed(1) + " " + (y + 25);
    d += " L1000 375 Z";
    e.onda.setAttribute("d", d);
    op(e.onda, Math.max(ida, volta) > 0.02 ? 0.9 : 0);
    e.letras.forEach(function (l, i) {
      var esc = faixa(t, 2.0 + i * 0.12, 2.3 + i * 0.12);
      var apaga = volta > 0.02 && frente < l.x ? 1 : 0;
      var ap = t > 5.0 ? 1 : apaga;
      op(l.t, esc * (1 - ap) + (ap ? 0 : 0));
    });
    op(e.marca, faixa(t, 5.6, 6.2) * 0.8);
    op(e.r1, faixa(t, 1.6, 2.2));
    op(e.r2, faixa(t, 4.4, 5.0));
    op(e.r3, faixa(t, 6.2, 6.9));
  });

  /* ---------- 10. O soneto: 4 + 4 + 3 + 3 ---------- */
  laco("dr-soneto", function (box) {
    var W = 660, H = 640, s = tela(box, W, H);
    var blocos = [4, 4, 3, 3], nomes = ["1º quarteto", "2º quarteto", "1º terceto", "2º terceto"];
    var larg = [300, 270, 290, 260, 280, 305, 270, 290, 275, 300, 265, 285, 270, 310];
    var y = 6, v = 0, e = { blocos: [] };
    blocos.forEach(function (n, b) {
      var g = el("g", { opacity: 0 }, s), y0 = y;
      for (var i = 0; i < n; i++, v++) {
        el("rect", { x: 56, y: y, width: larg[v], height: 26, rx: 13, fill: b < 2 ? COR.lilas2 : COR.tealClaro }, g);
        txt(g, 44, y + 23, String(v + 1), { "text-anchor": "end", "font-size": 27, "font-weight": 700, fill: COR.cinza });
        y += 36;
      }
      txt(g, 390, (y0 + y - 36 + 26) / 2 + 11, nomes[b], { "font-size": 32, fill: b < 2 ? COR.titulo : COR.teal });
      e.blocos.push({ g: g, t0: b * 0.9 });
      y += 20;
    });
    e.total = txt(s, 56, y + 30, "4 + 4 + 3 + 3 = 14 versos", { "font-size": 36, fill: COR.escura, opacity: 0 });
    e.tT = 4 * 0.9 + 0.2;
    e.fim = e.tT + 1.0;
    return e;
  }, function (e, t) {
    e.blocos.forEach(function (b) {
      var a = faixa(t, b.t0, b.t0 + 0.6);
      op(b.g, a);
      b.g.setAttribute("transform", "translate(0," + (-26 * (1 - a)).toFixed(1) + ")");
    });
    op(e.total, faixa(t, e.tT, e.tT + 0.6));
  });

  /* ---------- 11. Rima rica × rima pobre: a classe das palavras decide ---------- */
  laco("dr-rimas", function (box) {
    var pares = (box.getAttribute("data-pares") || "").split(";").filter(Boolean).map(function (p) {
      return p.split("|").map(function (w) { return w.split(":"); });
    });
    var W = 1180, H = 150 + pares.length * 180, s = tela(box, W, H);
    var CL = { substantivo: [COR.roxo, COR.lilas2], verbo: [COR.teal, COR.tealClaro], adjetivo: [COR.ambarEsc, COR.creme] };
    var e = { pares: [], fim: 0 };
    pares.forEach(function (p, i) {
      var y = 40 + i * 190, g = { ws: [], arco: null, ver: null, t0: 0.3 + i * 2.6 };
      p.forEach(function (w, j) {
        var x = 60 + j * 420, c = CL[w[1]] || CL.substantivo;
        var pal = el("g", { opacity: 0 }, s);
        var lw = largura(w[0], 40) + 50;
        el("rect", { x: x, y: y, width: lw, height: 64, rx: 32, fill: COR.branco, stroke: COR.linha, "stroke-width": 3 }, pal);
        txt(pal, x + lw / 2, y + 45, w[0], { "text-anchor": "middle", "font-size": 40, fill: COR.carvao });
        var cl = el("g", { opacity: 0 }, s), cw = largura(w[1], 26) + 34;
        el("rect", { x: x + lw / 2 - cw / 2, y: y + 76, width: cw, height: 42, rx: 21, fill: c[1], stroke: c[0], "stroke-width": 3 }, cl);
        txt(cl, x + lw / 2, y + 106, w[1], { "text-anchor": "middle", "font-size": 26, fill: c[0] });
        g.ws.push({ pal: pal, cl: cl, x: x + lw / 2, lw: lw });
      });
      var a = g.ws[0], b = g.ws[1];
      g.arco = el("path", { d: "M" + (a.x + a.lw / 2 + 8) + " " + (y + 32) + " C " + (a.x + a.lw / 2 + 80) + " " + (y - 20) + " " + (b.x - b.lw / 2 - 80) + " " + (y - 20) + " " + (b.x - b.lw / 2 - 8) + " " + (y + 32), fill: "none", stroke: COR.ambar, "stroke-width": 5, "stroke-linecap": "round", opacity: 0 }, s);
      var rica = p[0][1] !== p[1][1];
      var ver = el("g", { opacity: 0 }, s);
      el("rect", { x: 880, y: y + 20, width: 280, height: 64, rx: 32, fill: rica ? COR.escura : COR.cinzaClaro }, ver);
      txt(ver, 1020, y + 63, rica ? "rima rica" : "rima pobre", { "text-anchor": "middle", "font-size": 32, fill: rica ? COR.branco : COR.carvao });
      txt(ver, 1020, y + 118, rica ? "classes diferentes" : "mesma classe", { "text-anchor": "middle", "font-size": 25, "font-weight": 700, fill: COR.cinza });
      g.ver = ver;
      e.pares.push(g);
    });
    e.fim = 0.3 + pares.length * 2.6 + 0.4;
    return e;
  }, function (e, t) {
    e.pares.forEach(function (g) {
      g.ws.forEach(function (w, j) {
        op(w.pal, faixa(t, g.t0 + j * 0.3, g.t0 + j * 0.3 + 0.4));
        op(w.cl, faixa(t, g.t0 + 1.2 + j * 0.3, g.t0 + 1.6 + j * 0.3));
      });
      op(g.arco, faixa(t, g.t0 + 0.7, g.t0 + 1.1));
      op(g.ver, faixa(t, g.t0 + 2.0, g.t0 + 2.5));
    });
  });

  /* ---------- 12. O rio de Heráclito: nunca a mesma água ---------- */
  laco("dr-rio", function (box) {
    var W = 1180, H = 420, s = tela(box, W, H);
    el("path", { d: "M0 170 C 300 140 600 200 1180 160 L1180 300 C 600 330 300 280 0 310 Z", fill: COR.tealClaro, stroke: COR.teal, "stroke-width": 4 }, s);
    var gotas = [];
    for (var i = 0; i < 18; i++) {
      var g = el("rect", { x: 0, y: 0, width: 46, height: 10, rx: 5, fill: i % 2 ? COR.teal : COR.roxo, opacity: 0.7 }, s);
      gotas.push({ g: g, x0: (i * 131) % 1180, y: 190 + (i * 37) % 90, v: 70 + (i % 4) * 14, roxo: i % 2 === 0 });
    }
    function pessoa(x, rot) {
      var g = el("g", { opacity: 0 }, s);
      el("circle", { cx: x, cy: 120, r: 24, fill: COR.escura }, g);
      el("rect", { x: x - 26, y: 150, width: 52, height: 100, rx: 22, fill: COR.escura }, g);
      txt(g, x, 60, rot, { "text-anchor": "middle", "font-size": 28, fill: COR.titulo });
      return g;
    }
    var p1 = pessoa(380, "1ª vez"), p2 = pessoa(800, "2ª vez");
    var aviso = txt(s, 800, 360, "a água já é outra", { "text-anchor": "middle", "font-size": 28, fill: COR.teal, opacity: 0 });
    var lab = el("g", { opacity: 0 }, s);
    el("rect", { x: 220, y: 370, width: 740, height: 46, rx: 23, fill: COR.escura }, lab);
    txt(lab, 590, 402, "tudo muda: nem o rio nem quem se banha", { "text-anchor": "middle", "font-size": 26, fill: COR.branco });
    return { gotas: gotas, p1: p1, p2: p2, aviso: aviso, lab: lab, fim: 7.0 };
  }, function (e, t) {
    e.gotas.forEach(function (g) {
      var x = (g.x0 + g.v * t) % 1240 - 50;
      g.g.setAttribute("x", x.toFixed(1)); g.g.setAttribute("y", g.y);
      /* depois da primeira entrada, a água muda de cor: é outra água */
      var k = faixa(t, 2.6, 3.8);
      g.g.setAttribute("fill", g.roxo ? corHex(COR.roxo, COR.teal, k) : corHex(COR.teal, COR.verde, k));
    });
    op(e.p1, faixa(t, 0.6, 1.2) * (1 - 0.6 * faixa(t, 2.4, 3.0)));
    op(e.p2, faixa(t, 3.4, 4.0));
    op(e.aviso, faixa(t, 4.2, 4.8));
    op(e.lab, faixa(t, 5.6, 6.3));
  });
})();
