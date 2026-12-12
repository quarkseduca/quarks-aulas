/* Animações do Português do PISM I: Variação linguística (apostila 1.6, com a Teoria do Portal, lp08).
   Em Português, a "figura que se move" é a própria língua: a mesma fruta que ganha três nomes, a forma de
   tratamento que encurta com o tempo, a mesma mensagem que vai para um ponto ou outro da régua da formalidade,
   os gêneros que se espalham num contínuo entre a fala e a escrita, o plural marcado uma vez só ("nós vai"),
   a norma-padrão que entra no repertório sem expulsar a variedade de quem fala.
   Regra: só se movem na tela aberta e depois que a figura aparece; ao sair da tela, o motor chama zera.
   Cada figura toca uma vez e fica parada no quadro final (nada de piscar em laço).
   Com prefers-reduced-motion, quadro final direto. Base: animacoes-variacao.js do Português do IF (vl-fruta, vl-tempo),
   refeitas com letra de 22 px ou mais e nomes novos (nenhum nome igual aos do IF).
   Prefixo vl- em todos os nomes.
   - vl-acende: os elementos data-marca="1", "2"... acendem em ordem (marca-texto rosa); depois aparecem os data-surge.
   - vl-nomes: uma fruta no meio e três nomes em volta, cada um com a sua região (mexerica, bergamota, tangerina).
   - vl-epocas: a linha do tempo "vossa mercê" → "vosmecê" → "você" → "cê".
   - vl-regua: a régua da formalidade. A mensagem para o colega vai para a ponta informal; a da coordenação,
       para a ponta formal; cada uma ganha o selo "adequada".
   - vl-continuo: o contínuo de Marcuschi. Os gêneros aparecem da fala espontânea à escrita formal, misturando
       orais e escritos (a palestra preparada fica perto do artigo; a mensagem no celular, perto da conversa).
   - vl-plural: "Nós vamos" marca o plural duas vezes; "Nós vai", uma vez só, no pronome: é regra, não falta de regra.
   - vl-repertorio: substituir × ampliar. Num lado, a variedade de quem fala some e a norma-padrão toma o lugar dela (✗);
       no outro, a norma-padrão entra ao lado dela, e as duas cabem no repertório (✓). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#E8408A", forte: "#CC2A72", escura: "#4A0F2B", clara: "#FFE8F1", media: "#F7B8D2",
              roxo: "#6551D1", titulo: "#3F2FA0", lilas: "#F1EEFD", linha: "#BFB6E6", amarelo: "#FFD10C",
              carvao: "#292B2C", cinza: "#5E5A70", verde: "#1F9D62", laranja: "#F29A2E", branco: "#FFFFFF" };

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": "800", "font-size": "30", fill: COR.titulo, "text-anchor": "middle" }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function reduz() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function suave(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function faixa(t, a, b) { return suave((t - a) / (b - a)); }
  /* o viewBox tem o tamanho da caixa em px do palco: a letra do SVG é a letra da tela */
  function tela(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE, "aria-hidden": "true" }, box);
  }
  function aparece(g, a, dy) {
    g.setAttribute("opacity", a.toFixed(3));
    g.setAttribute("transform", "translate(0 " + ((dy || 14) * (1 - a)).toFixed(1) + ")");
  }

  /* Fábrica: monta(box) devolve o estado; desenha(estado, t em segundos); fimDe(estado) = instante mostrado parado. */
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

  /* ---------- vl-acende: marca-texto ---------- */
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
    registra("vl-acende", monta, desenha, function (e) { return e.n * PASSO + 0.2 + e.surgem.length * 0.7 + 0.8; });
  })();

  /* ---------- vl-nomes: uma fruta, três nomes ---------- */
  /* HTML: <div data-anima="vl-nomes" style="width:1000px;height:520px"></div> */
  (function () {
    var W = 1000, H = 520, CX = 500, CY = 270;
    var NOMES = [
      { nome: "mexerica", onde: "em Minas e em São Paulo", x: 190, y: 90 },
      { nome: "bergamota", onde: "no Sul", x: 810, y: 90 },
      { nome: "tangerina", onde: "em muitos lugares", x: 500, y: 470 }
    ];
    function monta(box) {
      var s = tela(box, W, H);
      var fruta = el("g", {}, s);
      el("circle", { cx: CX, cy: CY, r: 78, fill: COR.laranja, stroke: "#C8731A", "stroke-width": 4 }, fruta);
      for (var i = 0; i < 8; i++) {
        var a = i * Math.PI / 4;
        el("line", { x1: CX, y1: CY, x2: CX + Math.cos(a) * 58, y2: CY + Math.sin(a) * 58, stroke: "#FFC979", "stroke-width": 3 }, fruta);
      }
      el("path", { d: "M" + CX + " " + (CY - 78) + " q12 -24 40 -20 q-16 18 -40 20z", fill: COR.verde }, fruta);
      var g = NOMES.map(function (n) {
        var gr = el("g", { opacity: 0 }, s);
        var dx = n.x - CX, dy = n.y - CY, d = Math.sqrt(dx * dx + dy * dy);
        el("line", { x1: CX + dx / d * 92, y1: CY + dy / d * 92, x2: n.x - dx / d * 70, y2: n.y - dy / d * 54, stroke: COR.media, "stroke-width": 4, "stroke-dasharray": "8 8" }, gr);
        el("rect", { x: n.x - 165, y: n.y - 52, width: 330, height: 98, rx: 24, fill: COR.branco, stroke: COR.d, "stroke-width": 3 }, gr);
        txt(gr, n.x, n.y - 10, "“" + n.nome + "”", { "font-size": "34", fill: COR.forte });
        txt(gr, n.x, n.y + 28, n.onde, { "font-size": "24", "font-weight": "600", fill: COR.cinza });
        return gr;
      });
      return { g: g };
    }
    function desenha(e, t) {
      e.g.forEach(function (gr, i) { aparece(gr, faixa(t, 0.4 + i * 1.0, 1.1 + i * 1.0)); });
    }
    registra("vl-nomes", monta, desenha, function () { return 3.6; });
  })();

  /* ---------- vl-epocas: vossa mercê → vosmecê → você → cê ---------- */
  /* HTML: <div data-anima="vl-epocas" style="width:1100px;height:300px"></div> */
  (function () {
    var W = 1100, H = 300;
    var ETAPAS = [["vossa mercê", "tratamento antigo"], ["vosmecê", "a forma encurta"], ["você", "hoje"], ["cê", "na fala"]];
    var XS = [150, 420, 690, 950];
    function monta(box) {
      var s = tela(box, W, H);
      var linha = el("line", { x1: 60, y1: 190, x2: 60, y2: 190, stroke: COR.linha, "stroke-width": 6, "stroke-linecap": "round" }, s);
      var gs = ETAPAS.map(function (et, i) {
        var g = el("g", { opacity: 0 }, s);
        el("circle", { cx: XS[i], cy: 190, r: 15, fill: i === 3 ? COR.amarelo : COR.d, stroke: COR.branco, "stroke-width": 4 }, g);
        txt(g, XS[i], 140, et[0], { "font-size": i === 0 ? "38" : "42" });
        txt(g, XS[i], 245, et[1], { "font-size": "25", fill: COR.cinza, "font-weight": "600" });
        if (i < 3) el("path", { d: "M" + (XS[i] + 75) + " 190 l40 0 m-12 -12 l12 12 l-12 12", stroke: COR.forte, "stroke-width": 5, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
        return g;
      });
      return { linha: linha, gs: gs };
    }
    function desenha(e, t) {
      var a = faixa(t, 0, 3.8);
      e.linha.setAttribute("x2", (60 + 960 * a).toFixed(1));
      e.linha.setAttribute("opacity", a > 0.01 ? "1" : "0");
      e.gs.forEach(function (g, i) { aparece(g, faixa(t, 0.2 + i * 1.0, 0.9 + i * 1.0), 16); });
    }
    registra("vl-epocas", monta, desenha, function () { return 4.4; });
  })();

  /* ---------- vl-regua: a mesma pessoa, duas mensagens, duas pontas da régua ---------- */
  /* HTML: <div data-anima="vl-regua" style="width:1700px;height:400px"></div> */
  (function () {
    var W = 1700, H = 400, Y = 232;
    function cartao(s, x, quem, linhas, cor) {
      var g = el("g", { opacity: 0 }, s);
      txt(g, x, 30, quem, { "font-size": "26", fill: COR.cinza, "font-weight": "700" });
      el("rect", { x: x - 330, y: 46, width: 660, height: 40 + linhas.length * 36, rx: 22, fill: COR.branco, stroke: cor, "stroke-width": 4 }, g);
      linhas.forEach(function (l, i) { txt(g, x, 84 + i * 36, l, { "font-size": "26", "font-weight": "600", fill: COR.carvao }); });
      return g;
    }
    function selo(s, x) {
      var g = el("g", { opacity: 0 }, s);
      el("rect", { x: x - 110, y: Y + 40, width: 220, height: 50, rx: 25, fill: "#E3F6EC", stroke: COR.verde, "stroke-width": 3 }, g);
      txt(g, x, Y + 74, "adequada ✓", { "font-size": "26", fill: COR.verde });
      return g;
    }
    function monta(box) {
      var s = tela(box, W, H);
      var grad = el("linearGradient", { id: "vlg" + Math.random().toString(36).slice(2), x1: "0", x2: "1", y1: "0", y2: "0" }, el("defs", {}, s));
      el("stop", { offset: "0", "stop-color": COR.media }, grad);
      el("stop", { offset: "1", "stop-color": COR.titulo }, grad);
      el("rect", { x: 20, y: Y - 9, width: 1660, height: 18, rx: 9, fill: "url(#" + grad.id + ")" }, s);
      for (var i = 0; i <= 10; i++) el("line", { x1: 20 + i * 166, y1: Y - 22, x2: 20 + i * 166, y2: Y + 22, stroke: COR.branco, "stroke-width": 3 }, s);
      txt(s, 20, Y + 130, "mais informal", { "font-size": "28", fill: COR.forte, "text-anchor": "start" });
      txt(s, 1680, Y + 130, "mais formal", { "font-size": "28", fill: COR.titulo, "text-anchor": "end" });
      var c1 = cartao(s, 350, "para um colega", ["E aí, me manda a matéria de ontem?", "Faltei, tava doente."], COR.d);
      var c2 = cartao(s, 1350, "para a coordenação", ["Prezada coordenadora, faltei ontem por motivo", "de saúde e gostaria de saber como posso", "recuperar o conteúdo."], COR.titulo);
      var m1 = el("circle", { cx: 350, cy: Y, r: 16, fill: COR.d, stroke: COR.branco, "stroke-width": 4, opacity: 0 }, s);
      var m2 = el("circle", { cx: 1350, cy: Y, r: 16, fill: COR.titulo, stroke: COR.branco, "stroke-width": 4, opacity: 0 }, s);
      var s1 = selo(s, 350), s2 = selo(s, 1350);
      return { c1: c1, c2: c2, m1: m1, m2: m2, s1: s1, s2: s2 };
    }
    function desenha(e, t) {
      var a = faixa(t, 0.3, 1.1), b = faixa(t, 1.6, 2.4);
      aparece(e.c1, a); e.m1.setAttribute("opacity", a.toFixed(3));
      aparece(e.c2, b); e.m2.setAttribute("opacity", b.toFixed(3));
      aparece(e.s1, faixa(t, 2.8, 3.3), 8);
      aparece(e.s2, faixa(t, 3.2, 3.7), 8);
    }
    registra("vl-regua", monta, desenha, function () { return 3.9; });
  })();

  /* ---------- vl-continuo: da fala espontânea à escrita formal (Marcuschi) ---------- */
  /* HTML: <div data-anima="vl-continuo" style="width:1500px;height:470px"></div> */
  (function () {
    var W = 1500, H = 470, Y = 240;
    var G = [["Conversa", "entre amigos", "oral"], ["Mensagem", "de áudio", "oral"], ["Mensagem", "no celular", "escrita"],
             ["Relato em", "rede social", "escrita"], ["Notícia", "", "escrita"], ["Palestra", "preparada", "oral"], ["Ofício e artigo", "científico", "escrita"]];
    function monta(box) {
      var s = tela(box, W, H);
      var grad = el("linearGradient", { id: "vlc" + Math.random().toString(36).slice(2), x1: "0", x2: "1", y1: "0", y2: "0" }, el("defs", {}, s));
      el("stop", { offset: "0", "stop-color": COR.lilas }, grad);
      el("stop", { offset: "1", "stop-color": COR.roxo }, grad);
      el("rect", { x: 20, y: Y - 14, width: 1400, height: 28, fill: "url(#" + grad.id + ")" }, s);
      el("path", { d: "M1410 " + (Y - 44) + " L1480 " + Y + " L1410 " + (Y + 44) + " Z", fill: COR.roxo }, s);
      txt(s, 20, 34, "mais perto da fala espontânea", { "font-size": "28", "text-anchor": "start" });
      txt(s, 1480, 34, "mais perto da escrita formal", { "font-size": "28", "text-anchor": "end" });
      var pts = G.map(function (g, i) {
        var x = 80 + i * 210, cima = i % 2 === 0;
        var gr = el("g", { opacity: 0 }, s);
        el("line", { x1: x, y1: Y, x2: x, y2: cima ? Y - 60 : Y + 60, stroke: COR.titulo, "stroke-width": 3 }, gr);
        el("circle", { cx: x, cy: Y, r: 13, fill: COR.branco, stroke: COR.titulo, "stroke-width": 5 }, gr);
        var oral = g[2] === "oral";
        var y0 = cima ? Y - 150 : Y + 92;
        txt(gr, x, y0, g[0], { "font-size": "24", "font-weight": "600", fill: COR.carvao });
        if (g[1]) txt(gr, x, y0 + 30, g[1], { "font-size": "24", "font-weight": "600", fill: COR.carvao });
        txt(gr, x, cima ? Y - 72 : Y + (g[1] ? 158 : 128), "(" + g[2] + ")", { "font-size": "24", fill: oral ? COR.forte : COR.titulo });
        return gr;
      });
      return { pts: pts };
    }
    function desenha(e, t) {
      e.pts.forEach(function (g, i) { aparece(g, faixa(t, 0.3 + i * 0.6, 0.8 + i * 0.6), 10); });
    }
    registra("vl-continuo", monta, desenha, function () { return 0.3 + G.length * 0.6 + 0.6; });
  })();

  /* ---------- vl-plural: o plural marcado duas vezes ou uma vez só ---------- */
  /* HTML: <div data-anima="vl-plural" style="width:1100px;height:420px"></div> */
  (function () {
    var W = 1100, H = 420;
    function linha(s, y, palavras, marcas, rot, cor) {
      var g = el("g", {}, s);
      txt(g, 20, y - 70, rot, { "font-size": "26", fill: cor, "text-anchor": "start" });
      var x = 40, pontos = [];
      palavras.forEach(function (p, i) {
        var t = txt(g, x, y, p, { "font-size": "54", fill: COR.carvao, "text-anchor": "start" });
        var w = p.length * 30 + 10;
        try { var ww = t.getComputedTextLength(); if (ww > 0) w = ww; } catch (err) { /* segue */ }
        if (marcas[i]) pontos.push(el("circle", { cx: x + w / 2, cy: y + 32, r: 12, fill: COR.d, opacity: 0 }, g));
        x += w + 30;
      });
      return { pontos: pontos, x: x };
    }
    function monta(box) {
      var s = tela(box, W, H);
      var a = linha(s, 120, ["Nós", "vamos", "plantar."], [1, 1, 0], "norma-padrão: o plural no pronome e no verbo", COR.titulo);
      var b = linha(s, 310, ["Nós", "vai", "plantar."], [1, 0, 0], "variedade popular: o plural uma vez só, no pronome", COR.forte);
      var c1 = txt(s, 1080, 140, "2 marcas", { "font-size": "28", fill: COR.titulo, "text-anchor": "end", opacity: 0 });
      var c2 = txt(s, 1080, 330, "1 marca: uma regra", { "font-size": "28", fill: COR.forte, "text-anchor": "end", opacity: 0 });
      return { pa: a.pontos, pb: b.pontos, c1: c1, c2: c2 };
    }
    function desenha(e, t) {
      e.pa.forEach(function (p, i) { p.setAttribute("opacity", faixa(t, 0.4 + i * 0.6, 0.8 + i * 0.6).toFixed(3)); });
      e.c1.setAttribute("opacity", faixa(t, 1.6, 2.0).toFixed(3));
      e.pb.forEach(function (p, i) { p.setAttribute("opacity", faixa(t, 2.4 + i * 0.6, 2.8 + i * 0.6).toFixed(3)); });
      e.c2.setAttribute("opacity", faixa(t, 3.1, 3.6).toFixed(3));
    }
    registra("vl-plural", monta, desenha, function () { return 3.8; });
  })();

  /* ---------- vl-repertorio: substituir × ampliar ---------- */
  /* HTML: <div data-anima="vl-repertorio" style="width:1100px;height:460px"></div> */
  (function () {
    var W = 1100, H = 460;
    function bola(s, cx, cy, l1, l2, cor, fundo) {
      var g = el("g", {}, s);
      el("circle", { cx: cx, cy: cy, r: 92, fill: fundo, stroke: cor, "stroke-width": 4 }, g);
      txt(g, cx, cy - 6, l1, { "font-size": "26", fill: cor });
      txt(g, cx, cy + 26, l2, { "font-size": "26", fill: cor });
      return g;
    }
    function monta(box) {
      var s = tela(box, W, H);
      txt(s, 250, 40, "substituir", { "font-size": "32", fill: COR.cinza });
      txt(s, 800, 40, "ampliar", { "font-size": "32", fill: COR.titulo });
      el("line", { x1: 520, y1: 20, x2: 520, y2: 440, stroke: COR.linha, "stroke-width": 4, "stroke-dasharray": "10 10" }, s);
      var aE = bola(s, 250, 230, "a sua", "variedade", COR.forte, COR.clara);
      var bE = bola(s, 250, 230, "norma-", "padrão", COR.titulo, COR.lilas);
      var xE = txt(s, 250, 410, "✗ a fala de quem aprende vira “erro”", { "font-size": "24", fill: COR.cinza });
      var aD = bola(s, 690, 230, "a sua", "variedade", COR.forte, COR.clara);
      var bD = bola(s, 910, 230, "norma-", "padrão", COR.titulo, COR.lilas);
      var contorno = el("rect", { x: 580, y: 120, width: 440, height: 220, rx: 110, fill: "none", stroke: COR.verde, "stroke-width": 5, "stroke-dasharray": "14 10" }, s);
      var xD = txt(s, 800, 410, "✓ as duas no repertório", { "font-size": "26", fill: COR.verde });
      return { aE: aE, bE: bE, xE: xE, aD: aD, bD: bD, contorno: contorno, xD: xD };
    }
    function desenha(e, t) {
      var a = faixa(t, 0.8, 1.8);
      e.aE.setAttribute("opacity", (1 - a).toFixed(3));
      e.bE.setAttribute("opacity", a.toFixed(3));
      e.xE.setAttribute("opacity", faixa(t, 1.9, 2.4).toFixed(3));
      var b = faixa(t, 2.8, 3.8);
      e.bD.setAttribute("opacity", b.toFixed(3));
      e.bD.setAttribute("transform", "translate(" + (60 * (1 - b)).toFixed(1) + " 0)");
      e.contorno.setAttribute("opacity", faixa(t, 3.9, 4.4).toFixed(3));
      e.xD.setAttribute("opacity", faixa(t, 4.4, 4.9).toFixed(3));
    }
    registra("vl-repertorio", monta, desenha, function () { return 5.1; });
  })();
})();
