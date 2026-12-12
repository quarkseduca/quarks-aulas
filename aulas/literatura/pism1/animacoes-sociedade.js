/* Animações de Literatura do PISM I: Literatura e sociedade (Teoria literária).
   Em Literatura, a figura que se move mostra uma relação do texto com o seu tempo e com quem fala; nunca é enfeite.
   Regra: só se movem na tela aberta e depois que a figura aparece; ao sair da tela, o motor chama zera.
   Cada figura se monta uma vez e fica parada no quadro final (nada de piscar em laço).
   Com prefers-reduced-motion, cada figura aparece direto no quadro final.
   Cores da Literatura escritas aqui (#D62839 e tons); o marca-texto é creme, para não parecer o vermelho de "errado".
   Nomes com o prefixo ls- para não colidir com as outras animações.
   - ls-marca: anima um trecho de HTML já escrito na tela. Os elementos com data-marca="1", "2"... acendem em ordem
       (marca-texto creme, como quem grifa a pista); depois aparecem os com data-surge (a conclusão).
   - ls-linha: linha do tempo de 1840 a 1990. Primeiro se desenham as faixas do "essencial da época" (a escravidão
       legal até 1888, com o fim do tráfico em 1850; a ditadura militar de 1964 a 1985); depois cada texto desce e cai
       no seu ano: "O navio negreiro" (1868) dentro da faixa da escravidão; Quarto de despejo (1960) antes da ditadura.
   - ls-voz: representação e autorrepresentação. À esquerda, alguém de fora fala sobre um grupo (o balão sai de fora
       e aponta para o grupo, que fica calado); à direita, uma pessoa do próprio grupo fala de si (o balão sai de dentro). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#D62839", forte: "#B81D2D", escura: "#4D0F17", clara: "#FDE7E9", media: "#F2A3AB",
              roxo: "#6551D1", titulo: "#3F2FA0", lilas: "#F1EEFD", lilas2: "#E4DEFB", linha: "#BFB6E6",
              amarelo: "#FFD10C", creme: "#FFF4C2", carvao: "#292B2C", cinza: "#5E5A70", branco: "#FFFFFF" };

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
  function op(n, a) { n.setAttribute("opacity", a.toFixed(3)); }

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

  /* ---------- 1. Marca-texto creme ---------- */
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
        m.style.backgroundColor = "rgba(255,235,160," + a.toFixed(3) + ")";
        m.style.boxShadow = a > 0 ? "0 3px 0 0 rgba(201,154,0," + a.toFixed(3) + ")" : "none";
      });
      var t1 = e.n * PASSO + 0.2;
      e.surgem.forEach(function (s, i) {
        var a = faixa(t, t1 + i * 0.7, t1 + i * 0.7 + 0.7);
        s.style.opacity = a.toFixed(3);
        s.style.transform = "translateY(" + (12 * (1 - a)).toFixed(1) + "px)";
      });
    }
    window.QuarksAnimacoes["ls-marca"] = {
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

  /* ---------- 2. Linha do tempo: cada texto cai no seu tempo ---------- */
  (function () {
    var W = 1760, H = 440, X0 = 70, X1 = 1690, A0 = 1840, A1 = 1990, EIXO = 330;
    function x(ano) { return X0 + (ano - A0) * (X1 - X0) / (A1 - A0); }
    function monta(box) {
      var s = tela(box, W, H), e = { s: s };
      e.eixo = el("line", { x1: X0, y1: EIXO, x2: X0, y2: EIXO, stroke: COR.carvao, "stroke-width": 5, "stroke-linecap": "round" }, s);
      /* faixa da escravidão (até 1888) */
      e.fEsc = el("g", {}, s);
      e.rEsc = el("rect", { x: X0, y: EIXO - 70, width: 0, height: 56, rx: 16, fill: COR.clara, stroke: COR.d, "stroke-width": 3 }, e.fEsc);
      e.lEsc = txt(e.fEsc, X0 + 18, EIXO - 33, "escravidão legal", { "font-size": 26, fill: COR.forte });
      /* faixa da ditadura (1964 a 1985) */
      e.fDit = el("g", {}, s);
      e.rDit = el("rect", { x: x(1964), y: EIXO - 70, width: 0, height: 56, rx: 16, fill: "#EDE9FB", stroke: COR.roxo, "stroke-width": 3 }, e.fDit);
      e.lDit = txt(e.fDit, x(1964) + (x(1985) - x(1964)) / 2, EIXO - 33, "ditadura", { "font-size": 26, fill: COR.titulo, "text-anchor": "middle" });
      /* marcos */
      e.marcos = [[1850, "1850 · fim do tráfico"], [1888, "1888 · abolição"], [1964, "1964"], [1985, "1985"]].map(function (m, i) {
        var g = el("g", {}, s);
        el("line", { x1: x(m[0]), y1: EIXO - 10, x2: x(m[0]), y2: EIXO + 14, stroke: COR.carvao, "stroke-width": 4 }, g);
        var anc = m[0] === 1850 ? "start" : (m[0] === 1985 ? "start" : (m[0] === 1964 ? "end" : "middle"));
        var dx = m[0] === 1850 ? -10 : (m[0] === 1985 ? 6 : (m[0] === 1964 ? -6 : 0));
        txt(g, x(m[0]) + dx, EIXO + 50, m[1], { "font-size": 25, fill: COR.carvao, "font-weight": "700", "text-anchor": anc });
        return g;
      });
      /* os textos que caem no seu ano */
      function cartao(ano, linha1, linha2, cor, largura) {
        var g = el("g", {}, s);
        el("line", { x1: x(ano), y1: 128, x2: x(ano), y2: EIXO - 6, stroke: cor, "stroke-width": 3, "stroke-dasharray": "6 8" }, g);
        el("rect", { x: x(ano) - largura / 2, y: 20, width: largura, height: 104, rx: 18, fill: COR.branco, stroke: cor, "stroke-width": 3 }, g);
        txt(g, x(ano), 62, linha1, { "font-size": 27, fill: COR.carvao, "text-anchor": "middle" });
        txt(g, x(ano), 100, linha2, { "font-size": 25, fill: cor, "text-anchor": "middle", "font-weight": "800" });
        el("circle", { cx: x(ano), cy: EIXO, r: 13, fill: cor, stroke: COR.branco, "stroke-width": 4 }, g);
        return g;
      }
      e.c1 = cartao(1868, "“O navio negreiro”", "1868", COR.forte, 330);
      e.c2 = cartao(1960, "Quarto de despejo", "1960", COR.titulo, 300);
      return e;
    }
    function desenha(e, t) {
      var a = faixa(t, 0, 1.2);
      e.eixo.setAttribute("x2", (X0 + (X1 - X0) * a).toFixed(1));
      e.marcos.forEach(function (m, i) { op(m, faixa(t, 0.6 + i * 0.25, 1.1 + i * 0.25)); });
      var b = faixa(t, 1.3, 2.5);
      e.rEsc.setAttribute("width", ((x(1888) - X0) * b).toFixed(1));
      op(e.lEsc, faixa(t, 2.2, 2.7));
      var c = faixa(t, 2.6, 3.4);
      e.rDit.setAttribute("width", ((x(1985) - x(1964)) * c).toFixed(1));
      op(e.lDit, faixa(t, 3.2, 3.6));
      [[e.c1, 3.8], [e.c2, 5.0]].forEach(function (p) {
        var k = faixa(t, p[1], p[1] + 1.0);
        op(p[0], Math.min(1, k * 1.6));
        p[0].setAttribute("transform", "translate(0 " + (-40 * (1 - k)).toFixed(1) + ")");
      });
    }
    laco("ls-linha", monta, desenha, 6.2);
  })();

  /* ---------- 3. Quem fala: de fora (representação) e de dentro (autorrepresentação) ---------- */
  (function () {
    var W = 1760, H = 420;
    function pessoa(pai, cx, cy, r, cor) {
      var g = el("g", {}, pai);
      el("circle", { cx: cx, cy: cy - r * 1.25, r: r * 0.62, fill: cor }, g);
      el("path", { d: "M" + (cx - r) + " " + (cy + r * 0.9) + "a" + r + " " + r + " 0 0 1 " + 2 * r + " 0z", fill: cor }, g);
      return g;
    }
    function balao(pai, x, y, w, h, ponta, texto, cor) {
      var g = el("g", {}, pai);
      el("rect", { x: x, y: y, width: w, height: h, rx: 22, fill: COR.branco, stroke: cor, "stroke-width": 4 }, g);
      el("path", { d: ponta, fill: COR.branco, stroke: cor, "stroke-width": 4, "stroke-linejoin": "round" }, g);
      el("rect", { x: x + 4, y: y + h - 14, width: w - 8, height: 10, fill: COR.branco }, g);
      txt(g, x + w / 2, y + h / 2 + 9, texto, { "font-size": 27, fill: cor, "text-anchor": "middle" });
      return g;
    }
    function monta(box) {
      var s = tela(box, W, H), e = { s: s };
      /* painel da esquerda: de fora */
      e.p1 = el("g", {}, s);
      el("rect", { x: 0, y: 0, width: 850, height: H, rx: 30, fill: COR.branco, stroke: COR.lilas2, "stroke-width": 3 }, e.p1);
      txt(e.p1, 30, 50, "REPRESENTAÇÃO · DE FORA", { "font-size": 24, fill: COR.forte, "letter-spacing": "2" });
      el("rect", { x: 380, y: 170, width: 440, height: 210, rx: 26, fill: COR.clara, stroke: COR.media, "stroke-width": 3, "stroke-dasharray": "10 8" }, e.p1);
      txt(e.p1, 600, 365, "o grupo", { "font-size": 24, fill: COR.cinza, "text-anchor": "middle", "font-weight": "700" });
      [450, 540, 630, 720].forEach(function (cx) { pessoa(e.p1, cx, 290, 30, COR.forte); });
      e.fora = pessoa(e.p1, 140, 300, 44, COR.titulo);
      txt(e.p1, 140, 395, "quem escreve", { "font-size": 24, fill: COR.titulo, "text-anchor": "middle", "font-weight": "700" });
      e.b1 = balao(e.p1, 40, 80, 340, 76, "M150 152 L150 200 L190 152", "fala sobre eles", COR.titulo);
      e.seta1 = el("path", { d: "M390 118 C 470 110, 540 150, 560 190", fill: "none", stroke: COR.titulo, "stroke-width": 4, "stroke-dasharray": "8 8" }, e.p1);
      /* painel da direita: de dentro */
      e.p2 = el("g", { transform: "translate(910 0)" }, s);
      el("rect", { x: 0, y: 0, width: 850, height: H, rx: 30, fill: COR.branco, stroke: COR.lilas2, "stroke-width": 3 }, e.p2);
      txt(e.p2, 30, 50, "AUTORREPRESENTAÇÃO · DE DENTRO", { "font-size": 24, fill: COR.forte, "letter-spacing": "2" });
      el("rect", { x: 60, y: 170, width: 730, height: 210, rx: 26, fill: COR.clara, stroke: COR.media, "stroke-width": 3, "stroke-dasharray": "10 8" }, e.p2);
      txt(e.p2, 425, 365, "o grupo", { "font-size": 24, fill: COR.cinza, "text-anchor": "middle", "font-weight": "700" });
      [170, 300, 550, 680].forEach(function (cx) { pessoa(e.p2, cx, 290, 30, COR.forte); });
      e.dentro = pessoa(e.p2, 425, 300, 40, COR.escura);
      e.b2 = balao(e.p2, 250, 70, 350, 76, "M405 142 L425 205 L450 142", "fala de si", COR.escura);
      return e;
    }
    function desenha(e, t) {
      op(e.p1, faixa(t, 0, 0.6));
      var a = faixa(t, 0.8, 1.6);
      op(e.b1, a); e.b1.setAttribute("transform", "translate(0 " + (14 * (1 - a)).toFixed(1) + ")");
      op(e.seta1, faixa(t, 1.6, 2.2));
      op(e.p2, faixa(t, 2.4, 3.0));
      var b = faixa(t, 3.2, 4.0);
      op(e.b2, b); e.b2.setAttribute("transform", "translate(0 " + (14 * (1 - b)).toFixed(1) + ")");
      var k = 1 + 0.12 * Math.sin(Math.PI * faixa(t, 3.2, 4.4));
      e.dentro.setAttribute("transform", "translate(425 300) scale(" + k.toFixed(3) + ") translate(-425 -300)");
    }
    laco("ls-voz", monta, desenha, 4.6);
  })();
})();
