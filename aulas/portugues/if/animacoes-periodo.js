/* Animações de Português do IF: Coerência e coesão (4.3 Conectivos e relações lógicas, 4.4 Elementos da narrativa
   e 4.5 Período composto). Prefixo pc-. Molde do piloto (animacoes-leitura.js): em Português, a figura que se move
   é o próprio texto: palavras que acendem, conectivos que trocam e mudam o sentido, o caminho para classificar o narrador.
   Regra: só se movem na tela aberta e depois que a figura aparece; ao sair da tela, o motor chama zera.
   Cada animação roda uma vez e fica parada no quadro final (nada de piscar em laço).
   Com prefers-reduced-motion, tudo aparece direto no quadro final.
   - pc-marca: cópia do lt-marca do piloto. Os elementos com data-marca="1", "2"... acendem em ordem (marca-texto rosa);
       depois aparecem os com data-surge (a conclusão). Usado para verbos contados, pistas do narrador, marcas de tempo
       e espaço, a oração destacada.
   - pc-troca: cada span com data-troca="novo texto" mostra primeiro o texto escrito e, depois de um tempo, troca para
       o novo (a palavra velha risca e some, a nova entra em rosa). Todos os data-troca de uma mesma figura trocam juntos;
       depois aparecem os data-surge. Serve para o conectivo que muda o raciocínio, a oração que vira "isso",
       a passiva que vira ativa.
   - pc-foco: o caminho para classificar o narrador. Primeira pergunta: ele participa? Sim: 1ª pessoa (narrador-
       personagem: protagonista ou testemunha). Não: 3ª pessoa. Segunda pergunta: sabe o que as personagens pensam?
       Sim: onisciente. Não: observador. As caixas e as setas se desenham uma a uma. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#E8408A", forte: "#CC2A72", escura: "#4A0F2B", clara: "#FFE8F1", media: "#F7B8D2",
              roxo: "#6551D1", titulo: "#3F2FA0", lilas: "#F1EEFD", linha: "#BFB6E6", amarelo: "#FFD10C",
              carvao: "#292B2C", cinza: "#5E5A70", branco: "#FFFFFF" };

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function reduz() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function suave(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function faixa(t, a, b) { return suave((t - a) / (b - a)); }

  /* registra uma animação de tempo: monta(box) -> estado; desenha(estado, t); duracao(estado) -> fim */
  function registra(nome, monta, desenha, duracao) {
    window.QuarksAnimacoes[nome] = {
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 999); },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 999); },
      roda: function (box) {
        var e = box._estado = monta(box);
        var fim = duracao(e);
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

  /* ---------- pc-marca: marca-texto (cópia do lt-marca do piloto) ---------- */
  var PASSO = 1.1;
  registra("pc-marca", function (box) {
    var marcas = [].slice.call(box.querySelectorAll("[data-marca]"));
    var surgem = [].slice.call(box.querySelectorAll("[data-surge]"));
    var n = 0;
    marcas.forEach(function (m) {
      n = Math.max(n, +m.getAttribute("data-marca"));
      m.style.borderRadius = "8px"; m.style.padding = "0 4px"; m.style.transition = "none";
    });
    surgem.forEach(function (s) { s.style.transition = "none"; });
    return { marcas: marcas, surgem: surgem, n: n };
  }, function (e, t) {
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
  }, function (e) { return e.n * PASSO + 0.2 + e.surgem.length * 0.7 + 0.8; });

  /* ---------- pc-troca: a palavra (ou a oração) que é trocada ---------- */
  var T_RISCA = 1.0, T_TROCA = 2.0;
  registra("pc-troca", function (box) {
    var trocas = [].slice.call(box.querySelectorAll("[data-troca]")).map(function (s) {
      if (s._velho === undefined) s._velho = s.innerHTML;
      s.style.borderRadius = "8px"; s.style.padding = "0 4px"; s.style.transition = "none";
      return s;
    });
    var surgem = [].slice.call(box.querySelectorAll("[data-surge]"));
    surgem.forEach(function (s) { s.style.transition = "none"; });
    return { trocas: trocas, surgem: surgem };
  }, function (e, t) {
    var risca = faixa(t, T_RISCA, T_RISCA + 0.5);
    var novo = t >= T_TROCA;
    var entra = faixa(t, T_TROCA, T_TROCA + 0.6);
    e.trocas.forEach(function (s) {
      if (!novo) {
        if (s.innerHTML !== s._velho) s.innerHTML = s._velho;
        s.style.textDecoration = risca > 0.5 ? "line-through" : "none";
        s.style.textDecorationColor = COR.forte;
        s.style.opacity = (1 - 0.55 * risca).toFixed(3);
        s.style.backgroundColor = "transparent";
        s.style.boxShadow = "none";
      } else {
        var alvo = s.getAttribute("data-troca");
        if (s.innerHTML !== alvo) s.innerHTML = alvo;
        s.style.textDecoration = "none";
        s.style.opacity = (0.3 + 0.7 * entra).toFixed(3);
        s.style.backgroundColor = "rgba(247,184,210," + (0.95 * entra).toFixed(3) + ")";
        s.style.boxShadow = "0 3px 0 0 rgba(204,42,114," + (0.9 * entra).toFixed(3) + ")";
      }
    });
    var t1 = T_TROCA + 0.9;
    e.surgem.forEach(function (s, i) {
      var a = faixa(t, t1 + i * 0.7, t1 + i * 0.7 + 0.7);
      s.style.opacity = a.toFixed(3);
      s.style.transform = "translateY(" + (12 * (1 - a)).toFixed(1) + "px)";
    });
  }, function (e) { return T_TROCA + 0.9 + e.surgem.length * 0.7 + 0.8; });

  /* ---------- pc-foco: o caminho para classificar o narrador ---------- */
  function caixa(g, x, y, w, h, texto, sub, cor) {
    var gr = el("g", {}, g);
    el("rect", { x: x, y: y, width: w, height: h, rx: 22, fill: cor.fundo, stroke: cor.borda, "stroke-width": 3 }, gr);
    var t = el("text", { x: x + w / 2, y: y + (sub ? h / 2 - 4 : h / 2 + 10), "text-anchor": "middle", "font-size": 28, "font-weight": 800, fill: cor.texto }, gr);
    t.textContent = texto;
    if (sub) {
      var s = el("text", { x: x + w / 2, y: y + h / 2 + 28, "text-anchor": "middle", "font-size": 21, "font-weight": 600, fill: cor.sub || cor.texto }, gr);
      s.textContent = sub;
    }
    return gr;
  }
  function seta(g, x1, y1, x2, y2, rotulo) {
    var gr = el("g", {}, g);
    var linha = el("line", { x1: x1, y1: y1, x2: x2, y2: y2, stroke: COR.titulo, "stroke-width": 4, "stroke-linecap": "round" }, gr);
    var ang = Math.atan2(y2 - y1, x2 - x1), p = 16;
    el("polygon", { points: [x2, y2, x2 - p * Math.cos(ang - 0.45), y2 - p * Math.sin(ang - 0.45), x2 - p * Math.cos(ang + 0.45), y2 - p * Math.sin(ang + 0.45)].join(" "), fill: COR.titulo }, gr);
    if (rotulo) {
      var t = el("text", { x: (x1 + x2) / 2 + (x2 < x1 ? -18 : 18), y: (y1 + y2) / 2 - 6, "text-anchor": x2 < x1 ? "end" : "start", "font-size": 24, "font-weight": 800, fill: COR.forte }, gr);
      t.textContent = rotulo;
    }
    var comp = Math.hypot(x2 - x1, y2 - y1);
    linha.setAttribute("stroke-dasharray", comp);
    return { g: gr, linha: linha, comp: comp };
  }
  var PERG = { fundo: COR.lilas, borda: COR.roxo, texto: COR.titulo };
  var RESP = { fundo: COR.clara, borda: COR.d, texto: COR.escura, sub: COR.forte };
  var FIM = { fundo: COR.branco, borda: COR.d, texto: COR.escura, sub: COR.cinza };
  registra("pc-foco", function (box) {
    box.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 1000 560", width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE, "aria-hidden": "true" }, box);
    var pecas = [];
    pecas.push({ tipo: "c", g: caixa(svg, 300, 10, 400, 80, "Ele participa da história?", null, PERG) });
    pecas.push({ tipo: "s", s: seta(svg, 420, 92, 250, 170, "sim") });
    pecas.push({ tipo: "c", g: caixa(svg, 40, 172, 400, 96, "1ª pessoa", "narrador-personagem", RESP) });
    pecas.push({ tipo: "c", g: caixa(svg, 40, 330, 400, 96, "protagonista ou", "testemunha", FIM) });
    pecas.push({ tipo: "s", s: seta(svg, 240, 270, 240, 326, null) });
    pecas.push({ tipo: "s", s: seta(svg, 580, 92, 750, 170, "não") });
    pecas.push({ tipo: "c", g: caixa(svg, 560, 172, 400, 96, "3ª pessoa", "sabe o que pensam?", RESP) });
    pecas.push({ tipo: "s", s: seta(svg, 680, 270, 620, 400, "sim") });
    pecas.push({ tipo: "s", s: seta(svg, 840, 270, 880, 400, "não") });
    pecas.push({ tipo: "c", g: caixa(svg, 470, 404, 250, 80, "onisciente", null, FIM) });
    pecas.push({ tipo: "c", g: caixa(svg, 740, 404, 250, 80, "observador", null, FIM) });
    return { pecas: pecas };
  }, function (e, t) {
    e.pecas.forEach(function (p, i) {
      var a = faixa(t, i * 0.45, i * 0.45 + 0.5);
      if (p.tipo === "c") {
        p.g.setAttribute("opacity", a.toFixed(3));
      } else {
        p.s.g.setAttribute("opacity", a > 0 ? 1 : 0);
        p.s.linha.setAttribute("stroke-dashoffset", (p.s.comp * (1 - a)).toFixed(1));
      }
    });
  }, function (e) { return e.pecas.length * 0.45 + 0.6; });
})();
