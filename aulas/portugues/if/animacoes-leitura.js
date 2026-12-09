/* Animações de Português do IF: Procedimentos de leitura (1.1 Leitura e interpretação e 1.2 Situação de comunicação).
   Primeiro arquivo de animações de Português. Em Português, a "figura que se move" é o próprio texto sendo lido:
   palavras que acendem como pistas, a conclusão que só aparece depois delas, a mensagem que viaja do emissor ao receptor.
   Regra: só se movem na tela aberta e depois que a figura aparece; ao sair da tela, o motor chama zera.
   Cada figura se monta uma vez e fica parada no quadro final (nada de piscar em laço).
   Com prefers-reduced-motion, cada figura aparece direto no quadro final.
   Nomes com o prefixo lt- para não colidir com as outras animações.
   - lt-marca: anima um trecho de HTML já escrito na tela. Os elementos com data-marca="1", "2"... acendem em ordem
       (marca-texto rosa, como quem grifa a pista no texto); depois aparecem os com data-surge (a conclusão).
       Serve para pistas de inferência, palavras que criam pressuposto, marcas de linguagem informal etc.
   - lt-tres: os três tipos de linguagem entram um a um: verbal (o bilhete), não verbal (a placa amarela da vaca)
       e misto (o cartaz da torneira sobre o planeta, com a frase "Cada gota conta.").
   - lt-cartaz: o cartaz do exemplo: a torneira pinga três gotas sobre o planeta; depois entra a frase.
   - lt-grafico: o gráfico da questão do Censo (POR-0688): as três barras sobem até 4,7%, 4,8% e 6,5%.
   - lt-comunicacao: os seis elementos da comunicação no áudio de Bia para a mãe. A mensagem sai do celular (emissor),
       passa pelo canal e chega à mãe (receptor); os rótulos entram um a um. data-modo="ruido": a mensagem se parte
       no meio do canal (o áudio cortado) e a mãe fica sem entender. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#E8408A", forte: "#CC2A72", escura: "#4A0F2B", clara: "#FFE8F1", media: "#F7B8D2",
              roxo: "#6551D1", titulo: "#3F2FA0", lilas: "#F1EEFD", linha: "#BFB6E6", amarelo: "#FFD10C",
              creme: "#FFF4C2", carvao: "#292B2C", cinza: "#5E5A70", verde: "#1F9D62", teal: "#0F8B8D",
              agua: "#4BA3C7", branco: "#FFFFFF" };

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
  function tela(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE, "aria-hidden": "true" }, box);
  }

  /* Fábrica: monta(box) devolve o estado; desenha(estado, t em segundos); fim = instante mostrado parado. */
  function laco(nome, monta, desenha, fim) {
    window.QuarksAnimacoes[nome] = {
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, fim); },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, fim); },
      roda: function (box) {
        var e = box._estado = monta(box);
        if (reduz()) { desenha(e, fim); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var t = (agora - t0) / 1000;
          desenha(e, Math.min(t, fim));
          if (t < fim) requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      }
    };
  }

  /* ---------- 1. Marca-texto: pistas que acendem no próprio texto da tela ---------- */
  (function () {
    var PASSO = 1.1;
    function monta(box) {
      var marcas = [].slice.call(box.querySelectorAll("[data-marca]"));
      var surgem = [].slice.call(box.querySelectorAll("[data-surge]"));
      var n = 0;
      marcas.forEach(function (m) {
        n = Math.max(n, +m.getAttribute("data-marca"));
        m.style.borderRadius = "8px";
        m.style.padding = "0 4px";
        m.style.transition = "none";
      });
      surgem.forEach(function (s) { s.style.transition = "none"; });
      return { marcas: marcas, surgem: surgem, n: n };
    }
    function desenha(e, t) {
      e.marcas.forEach(function (m) {
        var k = +m.getAttribute("data-marca");
        var a = faixa(t, (k - 1) * PASSO, (k - 1) * PASSO + 0.6);
        m.style.backgroundColor = "rgba(247,184,210," + (0.95 * a).toFixed(3) + ")";
        m.style.boxShadow = a > 0 ? "0 3px 0 0 rgba(204,42,114," + (0.9 * a).toFixed(3) + ")" : "none";
      });
      var t1 = e.n * PASSO + 0.2;
      e.surgem.forEach(function (s, i) {
        var a = faixa(t, t1 + i * 0.7, t1 + i * 0.7 + 0.7);
        s.style.opacity = a.toFixed(3);
        s.style.transform = "translateY(" + (12 * (1 - a)).toFixed(1) + "px)";
      });
    }
    window.QuarksAnimacoes["lt-marca"] = {
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 99); },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 99); },
      roda: function (box) {
        var e = box._estado = monta(box);
        var fim = e.n * PASSO + 0.2 + e.surgem.length * 0.7 + 0.8;
        if (reduz()) { desenha(e, fim); return; }
        desenha(e, 0);
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var t = (agora - t0) / 1000;
          desenha(e, Math.min(t, fim));
          if (t < fim) requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      }
    };
  })();

  /* ---------- desenhos reaproveitados ---------- */
  function placaVaca(g, cx, cy, s) {
    /* placa de advertência: losango amarelo com borda preta e uma vaca simplificada */
    var p = el("g", { transform: "translate(" + cx + " " + cy + ") scale(" + s + ")" }, g);
    el("rect", { x: -70, y: -70, width: 140, height: 140, rx: 14, fill: COR.amarelo, stroke: COR.carvao, "stroke-width": 7, transform: "rotate(45)" }, p);
    var v = el("g", { fill: COR.carvao }, p);
    el("rect", { x: -40, y: -16, width: 64, height: 32, rx: 12 }, v);          /* corpo */
    el("rect", { x: 20, y: -26, width: 26, height: 22, rx: 8 }, v);            /* cabeça */
    el("rect", { x: -36, y: 12, width: 8, height: 26, rx: 3 }, v);             /* pernas */
    el("rect", { x: -20, y: 12, width: 8, height: 26, rx: 3 }, v);
    el("rect", { x: 4, y: 12, width: 8, height: 26, rx: 3 }, v);
    el("rect", { x: 16, y: 12, width: 8, height: 26, rx: 3 }, v);
    el("path", { d: "M-40 -8 q-14 6 -12 26", stroke: COR.carvao, "stroke-width": 5, fill: "none" }, v); /* rabo */
    el("circle", { cx: -18, cy: -4, r: 7, fill: COR.amarelo }, v);            /* malhas */
    el("circle", { cx: 4, cy: 4, r: 5, fill: COR.amarelo }, v);
    return p;
  }
  function planeta(g, cx, cy, r) {
    el("circle", { cx: cx, cy: cy, r: r, fill: COR.agua, stroke: COR.titulo, "stroke-width": 4 }, g);
    el("path", { d: "M" + (cx - r * 0.55) + " " + (cy - r * 0.35) + " q" + (r * 0.3) + " " + (-r * 0.3) + " " + (r * 0.55) + " " + (-r * 0.05) +
      " q" + (r * 0.15) + " " + (r * 0.3) + " " + (-r * 0.15) + " " + (r * 0.45) + " q" + (-r * 0.35) + " " + (r * 0.05) + " " + (-r * 0.4) + " " + (-r * 0.4) + "z", fill: COR.verde }, g);
    el("path", { d: "M" + (cx + r * 0.15) + " " + (cy + r * 0.2) + " q" + (r * 0.35) + " " + (-r * 0.15) + " " + (r * 0.5) + " " + (r * 0.15) +
      " q" + (-r * 0.05) + " " + (r * 0.35) + " " + (-r * 0.35) + " " + (r * 0.35) + " q" + (-r * 0.2) + " " + (-r * 0.2) + " " + (-r * 0.15) + " " + (-r * 0.5) + "z", fill: COR.verde }, g);
  }
  function torneira(g, x, y) {
    el("rect", { x: x - 60, y: y - 26, width: 90, height: 26, rx: 10, fill: "#A9A6B8", stroke: COR.cinza, "stroke-width": 3 }, g);
    el("rect", { x: x + 10, y: y - 26, width: 26, height: 54, rx: 9, fill: "#A9A6B8", stroke: COR.cinza, "stroke-width": 3 }, g);
    el("rect", { x: x - 40, y: y - 46, width: 16, height: 22, rx: 4, fill: COR.cinza }, g);
    el("rect", { x: x - 56, y: y - 54, width: 48, height: 12, rx: 6, fill: COR.cinza }, g);
  }

  /* ---------- 2. Verbal, não verbal e misto ---------- */
  laco("lt-tres", function (box) {
    var W = 1000, H = 400, svg = tela(box, W, H), cards = [];
    var nomes = [["Verbal", "palavras"], ["Não verbal", "imagens, cores, formas"], ["Misto", "palavras + imagem"]];
    for (var i = 0; i < 3; i++) {
      var g = el("g", { opacity: 0 }, svg), x = i * 340;
      el("rect", { x: x + 6, y: 6, width: 310, height: 380, rx: 26, fill: COR.branco, stroke: COR.media, "stroke-width": 3 }, g);
      txt(g, x + 161, 344, nomes[i][0], { "text-anchor": "middle", "font-size": "32", fill: COR.forte });
      txt(g, x + 161, 374, nomes[i][1], { "text-anchor": "middle", "font-size": "20", fill: COR.cinza, "font-weight": "600" });
      cards.push(g);
    }
    /* verbal: um bilhete com linhas escritas */
    var b = el("g", {}, cards[0]);
    el("rect", { x: 56, y: 50, width: 210, height: 230, rx: 10, fill: COR.creme, stroke: "#E2C96B", "stroke-width": 3, transform: "rotate(-3 161 165)" }, b);
    txt(b, 80, 100, "Fui ao", { "font-size": "28", fill: COR.carvao, "font-weight": "700", transform: "rotate(-3 161 165)" });
    txt(b, 80, 140, "mercado.", { "font-size": "28", fill: COR.carvao, "font-weight": "700", transform: "rotate(-3 161 165)" });
    txt(b, 80, 180, "Volto às 6.", { "font-size": "28", fill: COR.carvao, "font-weight": "700", transform: "rotate(-3 161 165)" });
    txt(b, 150, 240, "Ana", { "font-size": "28", fill: COR.forte, "font-weight": "800", transform: "rotate(-3 161 165)" });
    /* não verbal: a placa da vaca */
    placaVaca(cards[1], 501, 165, 1.05);
    /* misto: o cartaz */
    var c = el("g", {}, cards[2]);
    el("rect", { x: 726, y: 40, width: 230, height: 260, rx: 12, fill: COR.lilas, stroke: COR.linha, "stroke-width": 3 }, c);
    torneira(c, 830, 92);
    el("path", { d: "M856 128 q-6 12 0 18 q6 -6 0 -18z", fill: COR.agua }, c);
    planeta(c, 842, 200, 50);
    txt(c, 841, 284, "Cada gota conta.", { "text-anchor": "middle", "font-size": "22", fill: COR.titulo });
    return { cards: cards };
  }, function (e, t) {
    e.cards.forEach(function (g, i) {
      var a = faixa(t, i * 1.0, i * 1.0 + 0.7);
      g.setAttribute("opacity", a.toFixed(3));
      g.setAttribute("transform", "translate(0 " + (18 * (1 - a)).toFixed(1) + ")");
    });
  }, 3.2);

  /* ---------- 3. O cartaz: torneira pingando sobre o planeta ---------- */
  laco("lt-cartaz", function (box) {
    var W = 520, H = 560, svg = tela(box, W, H);
    el("rect", { x: 10, y: 10, width: 500, height: 540, rx: 26, fill: COR.lilas, stroke: COR.linha, "stroke-width": 4 }, svg);
    torneira(svg, 250, 110);
    var gotas = [];
    for (var i = 0; i < 3; i++) gotas.push(el("path", { d: "M0 -16 q-11 20 0 28 q11 -8 0 -28z", fill: COR.agua, opacity: 0 }, svg));
    var pl = el("g", {}, svg);
    planeta(pl, 262, 330, 110);
    var poca = el("ellipse", { cx: 262, cy: 222, rx: 0, ry: 0, fill: COR.agua, opacity: 0.8 }, svg);
    var frase = txt(svg, 260, 505, "Cada gota conta.", { "text-anchor": "middle", "font-size": "40", fill: COR.titulo, opacity: 0 });
    return { gotas: gotas, poca: poca, frase: frase };
  }, function (e, t) {
    e.gotas.forEach(function (g, i) {
      var t0 = 0.3 + i * 1.1, k = Math.max(0, Math.min(1, (t - t0) / 0.8));
      var y = 150 + (222 - 150) * k * k;
      g.setAttribute("transform", "translate(276 " + y.toFixed(1) + ")");
      g.setAttribute("opacity", (t < t0 || k >= 1) ? 0 : 1);
    });
    var cai = Math.min(3, Math.floor(Math.max(0, t - 1.1) / 1.1) + (t >= 1.1 ? 1 : 0));
    e.poca.setAttribute("rx", (12 * cai).toFixed(0));
    e.poca.setAttribute("ry", (4 * cai).toFixed(0));
    e.frase.setAttribute("opacity", faixa(t, 3.6, 4.4).toFixed(3));
  }, 4.6);

  /* ---------- 4. O gráfico do Censo (POR-0688) ---------- */
  laco("lt-grafico", function (box) {
    var W = 560, H = 430, svg = tela(box, W, H), base = 340, esc = 40, barras = [], rot = [];
    txt(svg, 280, 30, "Crescimento da população (2010–2022)", { "text-anchor": "middle", "font-size": "22", fill: COR.titulo });
    el("line", { x1: 60, y1: base, x2: 530, y2: base, stroke: COR.cinza, "stroke-width": 3 }, svg);
    [0, 2, 4, 6].forEach(function (v) {
      el("line", { x1: 60, y1: base - v * esc, x2: 530, y2: base - v * esc, stroke: COR.linha, "stroke-width": 1.5, "stroke-dasharray": v ? "6 6" : "" }, svg);
      txt(svg, 50, base - v * esc + 8, v + "%", { "text-anchor": "end", "font-size": "20", fill: COR.cinza, "font-weight": "700" });
    });
    var dados = [["Juiz de Fora", 4.7, COR.d], ["Minas Gerais", 4.8, COR.roxo], ["Brasil", 6.5, COR.teal]];
    dados.forEach(function (d, i) {
      var x = 110 + i * 150;
      barras.push({ r: el("rect", { x: x, y: base, width: 90, height: 0, rx: 8, fill: d[2] }, svg), v: d[1] });
      rot.push(txt(svg, x + 45, base - 12, String(d[1]).replace(".", ",") + "%", { "text-anchor": "middle", "font-size": "26", fill: COR.carvao, opacity: 0 }));
      txt(svg, x + 45, base + 34, d[0], { "text-anchor": "middle", "font-size": "21", fill: COR.carvao, "font-weight": "700" });
    });
    txt(svg, 280, 412, "Fonte: IBGE, Censos 2010 e 2022.", { "text-anchor": "middle", "font-size": "18", fill: COR.cinza, "font-weight": "600" });
    return { barras: barras, rot: rot, base: base, esc: esc };
  }, function (e, t) {
    e.barras.forEach(function (b, i) {
      var a = faixa(t, i * 0.5, i * 0.5 + 1.2), h = b.v * e.esc * a;
      b.r.setAttribute("y", (e.base - h).toFixed(1));
      b.r.setAttribute("height", h.toFixed(1));
      e.rot[i].setAttribute("y", (e.base - h - 12).toFixed(1));
      e.rot[i].setAttribute("opacity", faixa(t, i * 0.5 + 1.0, i * 0.5 + 1.4).toFixed(3));
    });
  }, 2.8);

  /* ---------- 5. Os elementos da comunicação (e o ruído) ---------- */
  laco("lt-comunicacao", function (box) {
    var ruido = box.getAttribute("data-modo") === "ruido";
    var W = 1000, H = 430, svg = tela(box, W, H);
    /* emissor: Bia com o celular */
    var em = el("g", {}, svg);
    el("circle", { cx: 120, cy: 150, r: 46, fill: "#F3C9A8", stroke: COR.escura, "stroke-width": 4 }, em);
    el("path", { d: "M74 140 q46 -70 92 0 q-10 -40 -46 -44 q-36 4 -46 44z", fill: COR.escura }, em);
    el("rect", { x: 66, y: 200, width: 108, height: 120, rx: 30, fill: COR.d }, em);
    el("rect", { x: 150, y: 196, width: 40, height: 70, rx: 8, fill: COR.carvao, stroke: COR.branco, "stroke-width": 3 }, em);
    txt(em, 120, 360, "Bia", { "text-anchor": "middle", "font-size": "28", fill: COR.carvao });
    /* receptor: a mãe */
    var re = el("g", {}, svg);
    el("circle", { cx: 880, cy: 150, r: 46, fill: "#D9A27C", stroke: COR.escura, "stroke-width": 4 }, re);
    el("path", { d: "M832 150 q48 -84 96 0 q8 50 -8 70 q-4 -60 -40 -70 q-36 10 -40 70 q-16 -20 -8 -70z", fill: "#6B3A2A" }, re);
    el("rect", { x: 826, y: 200, width: 108, height: 120, rx: 30, fill: COR.roxo }, re);
    txt(re, 880, 360, "a mãe", { "text-anchor": "middle", "font-size": "28", fill: COR.carvao });
    /* canal: a linha do celular */
    var canal = el("line", { x1: 200, y1: 230, x2: 800, y2: 230, stroke: COR.linha, "stroke-width": 6, "stroke-dasharray": "14 12", "stroke-linecap": "round" }, svg);
    /* mensagem: o balão do áudio, que viaja */
    var msg = el("g", {}, svg);
    el("rect", { x: -78, y: -30, width: 156, height: 60, rx: 30, fill: COR.branco, stroke: COR.forte, "stroke-width": 4 }, msg);
    var ondas = el("g", { stroke: COR.forte, "stroke-width": 5, "stroke-linecap": "round" }, msg);
    [-44, -28, -12, 4, 20, 36, 52].forEach(function (x, i) {
      var h = [10, 20, 14, 24, 12, 18, 8][i];
      el("line", { x1: x, y1: -h, x2: x, y2: h }, ondas);
    });
    /* pedaços do áudio cortado */
    var pedacos = [];
    if (ruido) for (var k = 0; k < 4; k++) pedacos.push(el("rect", { x: -16, y: -12, width: 32, height: 24, rx: 8, fill: COR.media, opacity: 0 }, svg));
    var xis = el("g", { opacity: 0, stroke: "#C2384F", "stroke-width": 10, "stroke-linecap": "round" }, svg);
    el("line", { x1: 470, y1: 200, x2: 530, y2: 260 }, xis);
    el("line", { x1: 530, y1: 200, x2: 470, y2: 260 }, xis);
    var duvida = txt(svg, 880, 82, "?", { "text-anchor": "middle", "font-size": "64", fill: COR.forte, opacity: 0 });
    /* rótulos dos seis elementos */
    var rot = [];
    var nomes = ruido
      ? [[120, 400, "emissor"], [500, 170, "ruído: o áudio cortou"], [880, 400, "receptor"]]
      : [[120, 400, "emissor"], [500, 160, "mensagem: o pedido"], [500, 300, "canal: o celular"], [880, 400, "receptor"],
         [500, 360, "código: o português falado"], [500, 412, "referente: a saída da escola"]];
    nomes.forEach(function (n) {
      rot.push(txt(svg, n[0], n[1], n[2], { "text-anchor": "middle", "font-size": "26", fill: n[2].indexOf("ruído") === 0 ? "#C2384F" : COR.forte, opacity: 0 }));
    });
    return { ruido: ruido, msg: msg, canal: canal, pedacos: pedacos, xis: xis, duvida: duvida, rot: rot };
  }, function (e, t) {
    if (!e.ruido) {
      var a = faixa(t, 0.4, 2.6), x = 250 + (700 - 250) * a;
      e.msg.setAttribute("transform", "translate(" + x.toFixed(1) + " 230)");
      e.rot.forEach(function (r, i) { r.setAttribute("opacity", faixa(t, 2.6 + i * 0.5, 3.0 + i * 0.5).toFixed(3)); });
    } else {
      var b = faixa(t, 0.4, 1.8), x2 = 250 + (480 - 250) * b, quebra = faixa(t, 1.8, 2.6);
      e.msg.setAttribute("transform", "translate(" + x2.toFixed(1) + " 230)");
      e.msg.setAttribute("opacity", (1 - quebra).toFixed(3));
      e.pedacos.forEach(function (p, i) {
        var dx = [-60, -20, 30, 70][i], dy = [50, 90, 70, 110][i];
        p.setAttribute("transform", "translate(" + (480 + dx * quebra).toFixed(1) + " " + (230 + dy * quebra).toFixed(1) + ") rotate(" + (40 * quebra * (i % 2 ? 1 : -1)).toFixed(1) + ")");
        p.setAttribute("opacity", (quebra * (1 - 0.6 * faixa(t, 3.0, 3.6))).toFixed(3));
      });
      e.xis.setAttribute("opacity", faixa(t, 2.4, 2.9).toFixed(3));
      e.duvida.setAttribute("opacity", faixa(t, 2.9, 3.4).toFixed(3));
      e.rot.forEach(function (r, i) { r.setAttribute("opacity", faixa(t, 3.2 + i * 0.4, 3.6 + i * 0.4).toFixed(3)); });
    }
  }, 6);
})();
