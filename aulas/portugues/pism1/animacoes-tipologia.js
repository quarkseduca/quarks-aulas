/* Animações do Português do PISM I: Tipologia textual (1.2, Partes 1 e 2). Prefixo tt-.
   Em Português, a "figura que se move" mostra a operação de leitura: o trecho que ganha a cor do tipo que ele usa,
   a palavra que acende como pista, a força do imperativo que muda de gênero para gênero, a ordem que importa (passos)
   ou não importa (dicas).
   Regras do repositório: só se move a tela aberta e depois que a figura aparece; ao sair, o motor chama zera.
   Cada figura roda uma vez e fica parada no quadro final (nada de piscar em laço).
   Com prefers-reduced-motion, cada figura aparece direto no quadro final.
   - tt-marca: cópia do cs-marca do Português do IF. Elementos com data-marca="1", "2"... acendem em ordem (marca-texto
       rosa; com data-tom="roxo", lilás com risco roxo); depois aparecem os elementos com data-surge.
   - tt-tipos: um texto em que cada trecho (data-tipo="1", "2"...; data-cor="narr", "desc", "expo", "arg" ou "inj")
       ganha, em ordem, a cor do tipo textual que usa, e a etiqueta do tipo (data-chip="k") aparece. Mostra que um mesmo
       gênero mistura vários tipos.
   - tt-forca: a régua da força do imperativo (Portal, "O imperativo nem sempre manda"): um marcador anda de "manda"
       para "convida" e, em cada parada, aparece o valor (norma, instrução, conselho, convite, exortação), o gênero, um
       exemplo e o que acontece se o leitor não seguir.
   - tt-passos: passos × dicas × características (Portal, "A organização do texto injuntivo"). Nos passos, a troca de
       ordem dá errado e as caixas voltam ao lugar (a ordem importa); nas dicas, a troca não muda nada (a ordem só
       organiza); nas características, não há verbo de ordem. data-a, data-b e data-c: os itens, separados por "|". */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#E8408A", forte: "#CC2A72", escura: "#4A0F2B", clara: "#FFE8F1", media: "#F7B8D2",
              roxo: "#6551D1", titulo: "#3F2FA0", lilas: "#F1EEFD", lilas2: "#E4DEFB", linha: "#BFB6E6", amarelo: "#FFD10C",
              carvao: "#292B2C", cinza: "#5E5A70", branco: "#FFFFFF" };
  /* cores dos tipos textuais: nenhuma em vermelho, para não parecer correção; [fundo, risco] */
  var TIPO = { narr: ["rgba(228,222,251,1)", "#6551D1"], desc: ["rgba(214,242,240,1)", "#0F8B8D"],
               expo: ["rgba(255,241,196,1)", "#B38600"], arg: ["rgba(247,184,210,1)", "#CC2A72"],
               inj: ["rgba(219,243,228,1)", "#1F9D62"] };

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": "700", "font-size": "24", fill: COR.carvao }, at || {}), pai);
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
  function rgba(hex, a) {
    var n = parseInt(hex.slice(1), 16);
    return "rgba(" + (n >> 16) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + a.toFixed(3) + ")";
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
  function surgem(lista, t, t1) {
    lista.forEach(function (s, i) {
      var a = faixa(t, t1 + i * 0.7, t1 + i * 0.7 + 0.7);
      s.style.opacity = a.toFixed(3);
      s.style.transform = "translateY(" + (12 * (1 - a)).toFixed(1) + "px)";
    });
  }

  /* ---------- 1. Marca-texto (cópia do cs-marca, com o tom roxo) ---------- */
  (function () {
    var PASSO = 1.1;
    laco("tt-marca", function (box) {
      var marcas = [].slice.call(box.querySelectorAll("[data-marca]"));
      var surge = [].slice.call(box.querySelectorAll("[data-surge]"));
      var n = 0;
      marcas.forEach(function (m) {
        n = Math.max(n, +m.getAttribute("data-marca"));
        m.style.borderRadius = "8px";
        m.style.padding = "0 4px";
        m.style.transition = "none";
      });
      surge.forEach(function (s) { s.style.transition = "none"; });
      return { marcas: marcas, surge: surge, n: n, fim: n * PASSO + 0.2 + surge.length * 0.7 + 0.8 };
    }, function (e, t) {
      e.marcas.forEach(function (m) {
        var k = +m.getAttribute("data-marca");
        var a = faixa(t, (k - 1) * PASSO, (k - 1) * PASSO + 0.6);
        var roxo = m.getAttribute("data-tom") === "roxo";
        m.style.backgroundColor = roxo ? rgba("#E4DEFB", a) : "rgba(247,184,210," + (0.95 * a).toFixed(3) + ")";
        m.style.boxShadow = a > 0 ? "0 3px 0 0 " + (roxo ? rgba("#6551D1", 0.9 * a) : "rgba(204,42,114," + (0.9 * a).toFixed(3) + ")") : "none";
      });
      surgem(e.surge, t, e.n * PASSO + 0.2);
    });
  })();

  /* ---------- 2. Cada trecho com a cor do seu tipo ---------- */
  (function () {
    var PASSO = 1.3;
    laco("tt-tipos", function (box) {
      var trechos = [].slice.call(box.querySelectorAll("[data-tipo]"));
      var chips = [].slice.call(box.querySelectorAll("[data-chip]"));
      var surge = [].slice.call(box.querySelectorAll("[data-surge]"));
      var n = 0;
      trechos.forEach(function (m) {
        n = Math.max(n, +m.getAttribute("data-tipo"));
        m.style.borderRadius = "8px";
        m.style.padding = "0 4px";
        m.style.transition = "none";
        m.style.webkitBoxDecorationBreak = "clone";
        m.style.boxDecorationBreak = "clone";
      });
      chips.forEach(function (c) { c.style.transition = "none"; });
      surge.forEach(function (s) { s.style.transition = "none"; });
      return { trechos: trechos, chips: chips, surge: surge, n: n, fim: n * PASSO + 0.4 + surge.length * 0.7 + 0.8 };
    }, function (e, t) {
      e.trechos.forEach(function (m) {
        var k = +m.getAttribute("data-tipo");
        var c = TIPO[m.getAttribute("data-cor")] || TIPO.narr;
        var a = faixa(t, (k - 1) * PASSO + 0.2, (k - 1) * PASSO + 0.9);
        m.style.backgroundColor = c[0].replace(",1)", "," + a.toFixed(3) + ")");
        m.style.boxShadow = a > 0 ? "0 3px 0 0 " + rgba(c[1], 0.9 * a) : "none";
      });
      e.chips.forEach(function (c) {
        var k = +c.getAttribute("data-chip");
        var a = faixa(t, (k - 1) * PASSO + 0.6, (k - 1) * PASSO + 1.2);
        c.style.opacity = a.toFixed(3);
        c.style.transform = "translateX(" + (-14 * (1 - a)).toFixed(1) + "px)";
      });
      surgem(e.surge, t, e.n * PASSO + 0.4);
    });
  })();

  /* ---------- 3. A régua da força do imperativo ---------- */
  laco("tt-forca", function (box) {
    var W = 1760, H = 470, s = tela(box, W, H);
    var dados = [
      ["Norma ou ordem", "lei, regulamento, edital", "“Não ultrapasse.”", "Não seguiu?", "há sanção."],
      ["Instrução", "receita, manual", "“Misture a farinha.”", "Não seguiu?", "o resultado não sai."],
      ["Conselho ou sugestão", "dicas, blog", "“Faça uma lista.”", "Não seguiu?", "nada: o leitor escolhe."],
      ["Apelo ou convite", "campanha, anúncio", "“Doe sangue.”", "Não seguiu?", "a peça não convenceu."],
      ["Exortação", "poema, discurso, hino", "“Conte as nuvens.”", "Nada a cumprir:", "é um apelo emocional."]
    ];
    var defs = el("defs", {}, s);
    var gr = el("linearGradient", { id: "tt-forca-grad", x1: "0", y1: "0", x2: "1", y2: "0" }, defs);
    el("stop", { offset: "0", "stop-color": COR.escura }, gr);
    el("stop", { offset: "0.5", "stop-color": COR.d }, gr);
    el("stop", { offset: "1", "stop-color": COR.media }, gr);
    el("rect", { x: 0, y: 30, width: W - 30, height: 16, rx: 8, fill: "url(#tt-forca-grad)" }, s);
    el("path", { d: "M" + (W - 40) + " 16 L" + W + " 38 L" + (W - 40) + " 60 z", fill: COR.media }, s);
    txt(s, 0, 16, "MANDA", { "font-size": "22", "font-weight": "800", fill: COR.escura, "letter-spacing": "2" });
    txt(s, W - 50, 16, "CONVIDA", { "font-size": "22", "font-weight": "800", fill: COR.forte, "text-anchor": "end", "letter-spacing": "2" });
    var cw = 336, gap = 20;
    var marc = el("circle", { cx: 20, cy: 38, r: 18, fill: COR.amarelo, stroke: COR.branco, "stroke-width": 4 }, s);
    var cards = dados.map(function (d, i) {
      var x = i * (cw + gap);
      var g = el("g", {}, s);
      el("rect", { x: x, y: 80, width: cw, height: 380, rx: 22, fill: COR.branco, stroke: COR.lilas2, "stroke-width": 2 }, g);
      el("rect", { x: x, y: 80, width: cw, height: 10, rx: 5, fill: i === 0 ? COR.escura : (i < 3 ? COR.d : COR.media) }, g);
      txt(g, x + 22, 136, d[0], { "font-size": "28", "font-weight": "800", fill: COR.titulo });
      txt(g, x + 22, 176, d[1], { "font-size": "22", "font-weight": "600", fill: COR.cinza });
      txt(g, x + 22, 250, d[2], { "font-size": "27", "font-weight": "700", "font-style": "italic", fill: COR.carvao });
      el("line", { x1: x + 22, y1: 300, x2: x + cw - 22, y2: 300, stroke: COR.lilas2, "stroke-width": 2 }, g);
      txt(g, x + 22, 350, d[3], { "font-size": "23", "font-weight": "700", fill: COR.forte });
      txt(g, x + 22, 388, d[4], { "font-size": "23", "font-weight": "700", fill: COR.carvao });
      return { g: g, cx: x + cw / 2, i: i };
    });
    return { marc: marc, cards: cards, fim: 0.6 + 5 * 1.25 + 0.6 };
  }, function (e, t) {
    var pos = 20;
    e.cards.forEach(function (c) {
      var t0 = 0.6 + c.i * 1.25;
      var a = faixa(t, t0, t0 + 0.6);
      c.g.style.opacity = a.toFixed(3);
      c.g.setAttribute("transform", "translate(0 " + (16 * (1 - a)).toFixed(1) + ")");
      var m = faixa(t, t0 - 0.6, t0);
      if (m > 0) pos = (c.i === 0 ? 20 : e.cards[c.i - 1].cx) + ((c.i === 0 ? c.cx - 20 : c.cx - e.cards[c.i - 1].cx) * m);
    });
    e.marc.setAttribute("cx", pos.toFixed(1));
  });

  /* ---------- 4. Passos, dicas e características ---------- */
  laco("tt-passos", function (box) {
    var W = 1760, H = 450, s = tela(box, W, H);
    var cols = [
      { tit: "Passos", sub: "receita, montagem, cadastro", itens: (box.getAttribute("data-a") || "").split("|"), num: true },
      { tit: "Dicas", sub: "estudo, saúde, segurança", itens: (box.getAttribute("data-b") || "").split("|"), num: true },
      { tit: "Características do resultado", sub: "como o produto deve ser", itens: (box.getAttribute("data-c") || "").split("|"), num: false }
    ];
    var cw = 560, gap = 40, bh = 70, y0 = 120, dy = 92;
    var obj = cols.map(function (c, j) {
      var x = j * (cw + gap);
      var g = el("g", {}, s);
      txt(g, x, 34, c.tit, { "font-size": "30", "font-weight": "800", fill: COR.titulo });
      txt(g, x, 72, c.sub, { "font-size": "22", "font-weight": "600", fill: COR.cinza });
      var caixas = c.itens.map(function (it, i) {
        var gi = el("g", {}, g);
        el("rect", { x: x + 70, y: 0, width: cw - 90, height: bh, rx: 18, fill: j === 2 ? COR.lilas : COR.clara, stroke: j === 2 ? COR.linha : COR.media, "stroke-width": 2 }, gi);
        if (c.num) {
          /* o número fica no lugar (é a posição); só o item se move */
          el("circle", { cx: x + 38, cy: y0 + i * dy + bh / 2, r: 22, fill: j === 0 ? COR.forte : COR.d }, g);
          txt(g, x + 38, y0 + i * dy + bh / 2 + 9, String(i + 1), { "font-size": "26", "font-weight": "800", fill: COR.branco, "text-anchor": "middle" });
        } else {
          txt(gi, x + 38, bh / 2 + 10, "•", { "font-size": "34", "font-weight": "800", fill: COR.roxo, "text-anchor": "middle" });
        }
        txt(gi, x + 92, bh / 2 + 9, it, { "font-size": "26", "font-weight": "700", fill: COR.carvao });
        return { g: gi, i: i };
      });
      var setas = [];
      if (j === 0) {
        for (var i = 0; i < caixas.length - 1; i++) {
          var p = el("path", { d: "M" + (x + cw - 50) + " " + (y0 + i * dy + bh - 2) + " l0 " + (dy - bh + 4), stroke: COR.forte, "stroke-width": 4, "stroke-linecap": "round", fill: "none" }, g);
          setas.push(p);
        }
      }
      var rot = txt(g, x, y0 + caixas.length * dy + 26, j === 0 ? "A ordem importa." : (j === 1 ? "A ordem não importa: o número só organiza." : "Quase não há imperativo."), { "font-size": "24", "font-weight": "800", fill: j === 2 ? COR.roxo : COR.forte });
      return { g: g, caixas: caixas, setas: setas, rot: rot, j: j, x: x };
    });
    var aviso = txt(s, 0, 0, "✗ o resultado não sai", { "font-size": "24", "font-weight": "800", fill: COR.carvao });
    return { obj: obj, aviso: aviso, y0: y0, dy: dy, bh: bh, cw: cw, fim: 8.2 };
  }, function (e, t) {
    e.obj.forEach(function (o) {
      var a = faixa(t, 0.2 + o.j * 0.5, 0.8 + o.j * 0.5);
      o.g.style.opacity = a.toFixed(3);
      var n = o.caixas.length;
      o.caixas.forEach(function (c) {
        var lugar = c.i, lado = 0;
        if (o.j === 0 && n > 2) {
          /* troca o 1º com o último e depois desfaz */
          var ida = faixa(t, 2.2, 3.2), volta = faixa(t, 5.0, 6.0), k = ida - volta;
          if (c.i === 0) { lugar = (n - 1) * k; lado = 34 * Math.sin(Math.PI * k); }
          if (c.i === n - 1) { lugar = (n - 1) * (1 - k); lado = -34 * Math.sin(Math.PI * k); }
        } else if (o.j === 1 && n > 2) {
          var tr = faixa(t, 3.6, 4.6);
          if (c.i === 0) { lugar = (n - 1) * tr; lado = 34 * Math.sin(Math.PI * tr); }
          if (c.i === n - 1) { lugar = (n - 1) * (1 - tr); lado = -34 * Math.sin(Math.PI * tr); }
        }
        c.g.setAttribute("transform", "translate(" + lado.toFixed(1) + " " + (e.y0 + lugar * e.dy).toFixed(1) + ")");
      });
      o.setas.forEach(function (p) { p.style.opacity = (faixa(t, 1.0, 1.5) * (1 - faixa(t, 2.2, 2.6) + faixa(t, 5.6, 6.2))).toFixed(3); });
      o.rot.style.opacity = faixa(t, o.j === 0 ? 6.2 : (o.j === 1 ? 4.8 : 1.6), o.j === 0 ? 6.8 : (o.j === 1 ? 5.4 : 2.2)).toFixed(3);
    });
    var av = faixa(t, 3.2, 3.6) * (1 - faixa(t, 4.8, 5.2));
    e.aviso.setAttribute("x", (e.obj[0].x + 10).toFixed(1));
    e.aviso.setAttribute("y", (e.y0 + e.obj[0].caixas.length * e.dy + 26).toFixed(1));
    e.aviso.style.opacity = av.toFixed(3);
  });
})();
