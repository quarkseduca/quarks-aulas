/* Animações de Literatura do PISM I: Literatura e outras artes (1.5 da apostila; intertextualidade e adaptações).
   A figura que se move mostra o diálogo entre obras: o que um texto mantém do outro e o que muda; o que o narrador
   do livro vira em cada linguagem; o caminho para comparar dois textos.
   Regra: só se movem na tela aberta; ao sair da tela, o motor chama zera. Cada figura toca uma vez e fica parada
   no quadro final. Com prefers-reduced-motion, quadro final direto. Cores da Literatura; marca-texto creme.
   Prefixo li- e nomes só deste arquivo.
   - li-amarca: os elementos data-marca="1", "2"... acendem em ordem (marca-texto creme); depois aparecem os data-surge.
   - li-dialogo: duas colunas (Castro Alves, "O navio negreiro" × Conceição Evaristo, "Vozes-mulheres"); as linhas
       entre o que se corresponde se desenham uma a uma; o que fica igual liga em lilás, o que muda acende em creme;
       no fim, "o mesmo navio, dois olhares".
   - li-linguagens: no centro, o que o narrador faz no livro; as setas levam ao cinema, à HQ, ao teatro e à canção,
       com os recursos de cada linguagem.
   - li-compara: o quadro Texto I × Texto II se preenche na ordem do método (quem é cada um, tema comum,
       o que cada um faz, a relação). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#D62839", forte: "#B81D2D", escura: "#4D0F17", clara: "#FDE7E9", creme: "#FFF4C2", ouro: "#C99A00",
              roxo: "#6551D1", titulo: "#3F2FA0", lilas: "#F1EEFD", linha: "#BFB6E6", amarelo: "#FFD10C",
              carvao: "#292B2C", cinza: "#5E5A70", branco: "#FFFFFF" };

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": "800", "font-size": "28", fill: COR.titulo, "text-anchor": "middle" }, at || {}), pai);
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
  function registra(nome, monta, desenha, fimDe) {
    window.QuarksAnimacoes[nome] = {
      inicia: function (box) { var e = box._estado = monta(box); desenha(e, fimDe(e)); },
      zera: function (box) { var e = box._estado = monta(box); desenha(e, fimDe(e)); },
      roda: function (box) {
        var e = box._estado = monta(box);
        var fim = fimDe(e);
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
  }
  function caixa(pai, x, y, w, h, linhas, at) {
    at = at || {};
    var g = el("g", {}, pai);
    var r = el("rect", { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 20, fill: at.fundo || COR.branco, stroke: at.borda || COR.linha, "stroke-width": "3" }, g);
    var fs = at.fs || 24, y0 = y - (linhas.length - 1) * fs * 0.6 + fs * 0.35;
    linhas.forEach(function (l, i) {
      txt(g, x, y0 + i * fs * 1.2, l, { "font-size": String(fs), fill: at.cor || COR.carvao, "font-weight": at.peso || "700" });
    });
    g._rect = r;
    return g;
  }

  /* ---------- li-amarca: marca-texto creme ---------- */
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
        m.style.backgroundColor = "rgba(255,236,150," + (0.95 * a).toFixed(3) + ")";
        m.style.boxShadow = a > 0 ? "0 3px 0 0 rgba(201,154,0," + (0.9 * a).toFixed(3) + ")" : "none";
      });
      var t1 = e.n * PASSO + 0.2;
      e.surgem.forEach(function (s, i) {
        var a = faixa(t, t1 + i * 0.7, t1 + i * 0.7 + 0.7);
        s.style.opacity = a.toFixed(3);
        s.style.transform = "translateY(" + (12 * (1 - a)).toFixed(1) + "px)";
      });
    }
    registra("li-amarca", monta, desenha, function (e) { return e.n * PASSO + 0.2 + e.surgem.length * 0.7 + 0.8; });
  })();

  /* ---------- li-dialogo: o que fica e o que muda entre dois textos ---------- */
  (function () {
    /* [Texto I, Texto II, muda?] (da teoria: Castro Alves "fala sobre", a poesia negra contemporânea "fala de dentro") */
    var PARES = [
      [["o navio negreiro"], ["o navio, o porão"], false],
      [["quem fala: poeta branco,", "de fora"], ["quem fala: voz negra,", "de dentro"], true],
      [["a pessoa negra: vítima", "que desperta piedade"], ["a pessoa negra: sujeito", "da própria história"], true],
      [["o porão: cena de horror", "olhada de fora"], ["o porão: memória", "da própria família"], true]
    ];
    function monta(box) {
      var s = tela(box, 1160, 560);
      txt(s, 230, 34, "Castro Alves (século XIX)", { "font-size": "26", fill: COR.cinza });
      txt(s, 930, 34, "Conceição Evaristo (hoje)", { "font-size": "26", fill: COR.cinza });
      var linhas = PARES.map(function (p, i) {
        var y = 105 + i * 108;
        var a = caixa(s, 230, y, 420, 88, p[0], { fs: 24 });
        var b = caixa(s, 930, y, 420, 88, p[1], { fs: 24, fundo: p[2] ? COR.branco : COR.branco });
        a.setAttribute("opacity", 0); b.setAttribute("opacity", 0);
        var l = el("path", { d: "M440 " + y + " H720", stroke: p[2] ? COR.d : COR.linha, "stroke-width": "5", "stroke-linecap": "round", "stroke-dasharray": "280", "stroke-dashoffset": "280" }, s);
        var rot = txt(s, 580, y - 12, p[2] ? "muda" : "fica", { "font-size": "24", fill: p[2] ? COR.forte : COR.cinza, opacity: 0 });
        return { a: a, b: b, l: l, rot: rot, muda: p[2] };
      });
      var fim = caixa(s, 580, 525, 700, 58, ["o mesmo navio, dois olhares"], { fs: 28, fundo: COR.clara, borda: COR.d, cor: COR.forte, peso: "800" });
      fim.setAttribute("opacity", 0);
      return { linhas: linhas, fim: fim };
    }
    function desenha(e, t) {
      e.linhas.forEach(function (L, i) {
        var t0 = 0.3 + i * 1.2;
        L.a.setAttribute("opacity", faixa(t, t0, t0 + 0.4).toFixed(3));
        var al = faixa(t, t0 + 0.3, t0 + 0.9);
        L.l.setAttribute("stroke-dashoffset", (280 * (1 - al)).toFixed(1));
        L.l.setAttribute("opacity", al > 0.01 ? 1 : 0);
        L.b.setAttribute("opacity", faixa(t, t0 + 0.7, t0 + 1.1).toFixed(3));
        L.rot.setAttribute("opacity", faixa(t, t0 + 0.7, t0 + 1.0).toFixed(3));
        if (L.muda) L.b._rect.setAttribute("fill", faixa(t, t0 + 0.9, t0 + 1.2) > 0.5 ? COR.creme : COR.branco);
      });
      e.fim.setAttribute("opacity", faixa(t, 5.3, 5.9).toFixed(3));
    }
    registra("li-dialogo", monta, desenha, function () { return 6.0; });
  })();

  /* ---------- li-linguagens: o que o narrador vira em cada linguagem ---------- */
  (function () {
    var LING = [
      ["cinema e série", ["câmera, close, trilha,", "voz em off, montagem"], 200, 90],
      ["quadrinhos", ["quadro, balão,", "recordatório, onomatopeia"], 920, 90],
      ["teatro", ["diálogo, gesto,", "cenário, luz"], 200, 470],
      ["canção", ["melodia, ritmo,", "refrão, a voz de quem canta"], 920, 470]
    ];
    function monta(box) {
      var s = tela(box, 1120, 560);
      var centro = caixa(s, 560, 280, 420, 120, ["no livro: o narrador", "entra na cabeça, descreve"], { fs: 26, fundo: COR.clara, borda: COR.d, cor: COR.forte, peso: "800" });
      var ramos = LING.map(function (L) {
        var g = el("g", { opacity: 0 }, s);
        var dx = L[2] < 560 ? 1 : -1, dy = L[3] < 280 ? 1 : -1;
        var x1 = 560 - dx * 200, y1 = 280 - dy * 60, x2 = L[2] + dx * 190, y2 = L[3] + dy * 50;
        var seta = el("path", { d: "M" + x1 + " " + y1 + " L" + x2 + " " + y2, stroke: COR.titulo, "stroke-width": "4", "stroke-linecap": "round", "stroke-dasharray": "300", "stroke-dashoffset": "300" }, s);
        txt(g, L[2], L[3] - 34, L[0], { "font-size": "28", fill: COR.titulo });
        caixa(g, L[2], L[3] + 22, 370, 84, L[1], { fs: 23 });
        return { g: g, seta: seta };
      });
      return { centro: centro, ramos: ramos };
    }
    function desenha(e, t) {
      e.ramos.forEach(function (R, i) {
        var t0 = 0.5 + i * 1.1;
        var as = faixa(t, t0, t0 + 0.6);
        R.seta.setAttribute("stroke-dashoffset", (300 * (1 - as)).toFixed(1));
        R.seta.setAttribute("opacity", as > 0.01 ? 1 : 0);
        R.g.setAttribute("opacity", faixa(t, t0 + 0.4, t0 + 0.9).toFixed(3));
      });
    }
    registra("li-linguagens", monta, desenha, function () { return 5.2; });
  })();

  /* ---------- li-compara: o quadro de comparação se preenche ---------- */
  (function () {
    var LINHAS = [
      ["1", "quem é cada um", ["gênero, época, autor", "(pela referência)"], ["gênero, época, autor", "(pela referência)"], false],
      ["2", "tema comum", ["do que os dois falam?"], null, true],
      ["3", "o que cada um faz", ["ponto de vista, tom,", "desfecho"], ["ponto de vista, tom,", "desfecho"], false],
      ["4", "a relação", ["retoma? partilha uma visão? atualiza?"], null, true]
    ];
    function monta(box) {
      var s = tela(box, 1120, 560);
      txt(s, 610, 34, "Texto I", { "font-size": "28", fill: COR.forte });
      txt(s, 930, 34, "Texto II", { "font-size": "28", fill: COR.forte });
      var linhas = LINHAS.map(function (L, i) {
        var y = 110 + i * 120;
        var g = el("g", { opacity: 0 }, s);
        el("circle", { cx: 40, cy: y, r: 26, fill: COR.d }, g);
        txt(g, 40, y + 10, L[0], { "font-size": "28", fill: COR.branco });
        txt(g, 84, y + 9, L[1], { "font-size": "27", fill: COR.titulo, "text-anchor": "start" });
        if (L[4]) caixa(g, 770, y, 620, 90, L[2], { fs: 24, fundo: COR.creme, borda: COR.ouro });
        else { caixa(g, 610, y, 300, 90, L[2], { fs: 22 }); caixa(g, 930, y, 300, 90, L[3], { fs: 22 }); }
        return g;
      });
      return { linhas: linhas };
    }
    function desenha(e, t) {
      e.linhas.forEach(function (g, i) {
        var a = faixa(t, 0.4 + i * 1.1, 1.0 + i * 1.1);
        g.setAttribute("opacity", a.toFixed(3));
        g.setAttribute("transform", "translate(" + (-24 * (1 - a)).toFixed(1) + ",0)");
      });
    }
    registra("li-compara", monta, desenha, function () { return 5.0; });
  })();
})();
