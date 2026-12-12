/* Animações da Literatura do PISM I: Autoria feminina e diversidade (Literatura contemporânea, partes 1 e 2).
   A figura que se move mostra uma relação do texto (quem conta, o espaço entre o vivido e o contado, a parábola que
   se aplica a outra história), nunca enfeite. Cores da Literatura (#D62839) no COR; marca-texto creme.
   Regra: só se movem na tela aberta e depois que a figura aparece; ao sair da tela, o motor chama zera.
   Cada figura se monta uma vez e fica parada no quadro final. Com prefers-reduced-motion, aparece direto no quadro final.
   Nomes com o prefixo aut- (único deste arquivo). O marca-texto destas partes é o afr-marca de animacoes-africanas.js.
   - aut-voz: "Outro ponto de vista" (apostila 11.5 e Portal lit07): primeiro, três figuras ("eles") olham para "ela"
       (livros escritos por homens, sobre mulheres vistas por eles); depois os olhares se apagam, ela ganha cor e o
       balão "eu conto" (a voz dela); por fim, as duas marcas que se somam (ser mulher; ser negra ou pobre).
   - aut-espaco: a escrevivência (Portal lit07; Conceição Evaristo em "Da construção de Becos"): entre o fato vivido e
       o fato contado há um espaço, e ali entra a invenção; depois, um ponto ("uma") se multiplica em muitos ("muitas"):
       contando a história de uma, o texto conta a de muitas.
   - aut-alegoria: parábola e alegoria, elemento por elemento. Lê do HTML duas colunas com itens data-par="1", "2"...;
       cada par acende em creme e uma linha liga a história (a parábola) ao sentido (a vida da personagem). Serve a
       "Mutola" (a águia e a atleta) e ao exemplo "A lata" (o embondeiro e Celeste). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#D62839", forte: "#B81D2D", escura: "#4D0F17", clara: "#FDE7E9", media: "#F2A7AF",
              roxo: "#6551D1", titulo: "#3F2FA0", lilas: "#F1EEFD", linha: "#BFB6E6", creme: "#FFEBA0", ambar: "#C99A00",
              carvao: "#292B2C", cinza: "#5E5A70", cinzaClaro: "#A9A6B8", branco: "#FFFFFF" };

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": "800", "font-size": "24", fill: COR.titulo }, at || {}), pai);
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
  function laco(nome, monta, desenha, fim) {
    function duracao(e) { return typeof fim === "function" ? fim(e) : fim; }
    window.QuarksAnimacoes[nome] = {
      inicia: function (box) { var e = box._estado = monta(box); desenha(e, duracao(e)); },
      zera: function (box) { var e = box._estado = monta(box); desenha(e, duracao(e)); },
      roda: function (box) {
        var e = box._estado = monta(box), f = duracao(e);
        if (reduz()) { desenha(e, f); return; }
        desenha(e, 0);
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var t = (agora - t0) / 1000;
          desenha(e, Math.min(t, f));
          if (t < f) requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      }
    };
  }
  function pessoa(g, x, y, cor, k) {
    k = k || 1;
    var p = el("g", {}, g);
    el("circle", { cx: x, cy: y, r: 26 * k, fill: cor }, p);
    el("path", { d: "M" + (x - 38 * k) + " " + (y + 86 * k) + " Q" + x + " " + (y + 10 * k) + " " + (x + 38 * k) + " " + (y + 86 * k) + " Z", fill: cor }, p);
    return p;
  }

  /* ---------- 1. Outro ponto de vista: de "vista por eles" a "a voz dela" ---------- */
  (function () {
    var W = 1600, H = 460, EX = 860, EY = 200;
    function monta(box) {
      var s = tela(box, W, H), e = {};
      e.eles = el("g", {}, s);
      e.olhares = [];
      [[180, 170], [330, 230], [180, 300]].forEach(function (p, i) {
        pessoa(e.eles, p[0], p[1], COR.cinzaClaro, 0.8);
        var l = el("path", { d: "M" + (p[0] + 50) + " " + (p[1] + 20) + " L" + (EX - 70) + " " + (EY + 30 + (i - 1) * 20), stroke: COR.cinza, "stroke-width": 3, "stroke-dasharray": "4 10", fill: "none", "stroke-linecap": "round" }, s);
        e.olhares.push(l);
      });
      e.elesRot = txt(s, 255, 440, "livros escritos por homens", { "text-anchor": "middle", "font-size": 24, fill: COR.cinza, "font-weight": "700" });
      e.ela = pessoa(s, EX, EY, COR.cinzaClaro, 1.1);
      e.elaRot = txt(s, EX, 340, "ela, vista por eles", { "text-anchor": "middle", "font-size": 26, fill: COR.cinza });
      e.balao = el("g", {}, s);
      el("path", { d: "M950 70 h300 a30 30 0 0 1 30 30 v60 a30 30 0 0 1 -30 30 h-220 l-46 34 l6 -34 h-40 a30 30 0 0 1 -30 -30 v-60 a30 30 0 0 1 30 -30 z", fill: COR.branco, stroke: COR.d, "stroke-width": 3 }, e.balao);
      txt(e.balao, 1100, 142, "eu conto", { "text-anchor": "middle", "font-size": 36, fill: COR.forte });
      e.vozRot = txt(s, EX, 340, "a voz dela", { "text-anchor": "middle", "font-size": 28, fill: COR.forte });
      e.marcas = el("g", {}, s);
      el("rect", { x: 1060, y: 270, width: 210, height: 50, rx: 25, fill: COR.lilas, stroke: COR.roxo, "stroke-width": 2 }, e.marcas);
      txt(e.marcas, 1165, 304, "ser mulher", { "text-anchor": "middle", "font-size": 24 });
      el("rect", { x: 1290, y: 270, width: 290, height: 50, rx: 25, fill: COR.lilas, stroke: COR.roxo, "stroke-width": 2 }, e.marcas);
      txt(e.marcas, 1435, 304, "ser negra ou pobre", { "text-anchor": "middle", "font-size": 24 });
      txt(e.marcas, 1320, 372, "preconceitos que se somam,", { "text-anchor": "middle", "font-size": 24, fill: COR.cinza, "font-weight": "700" });
      txt(e.marcas, 1320, 404, "mostrados no detalhe", { "text-anchor": "middle", "font-size": 24, fill: COR.cinza, "font-weight": "700" });
      return e;
    }
    function desenha(e, t) {
      var a = faixa(t, 0, 0.6);
      e.eles.setAttribute("opacity", (a * (1 - 0.75 * faixa(t, 2.6, 3.4))).toFixed(3));
      e.elesRot.setAttribute("opacity", (a * (1 - 0.6 * faixa(t, 2.6, 3.4))).toFixed(3));
      e.olhares.forEach(function (l, i) {
        var b = faixa(t, 0.6 + i * 0.4, 1.2 + i * 0.4);
        l.setAttribute("opacity", (b * (1 - faixa(t, 2.6, 3.2))).toFixed(3));
      });
      e.ela.setAttribute("opacity", a.toFixed(3));
      var c = faixa(t, 2.8, 3.6);
      [].forEach.call(e.ela.childNodes, function (n) { n.setAttribute("fill", c > 0.5 ? COR.d : COR.cinzaClaro); });
      e.elaRot.setAttribute("opacity", (faixa(t, 1.6, 2.2) * (1 - c)).toFixed(3));
      e.vozRot.setAttribute("opacity", c.toFixed(3));
      var d = faixa(t, 3.4, 4.0);
      e.balao.setAttribute("opacity", d.toFixed(3));
      e.balao.setAttribute("transform", "translate(960 220) scale(" + (0.6 + 0.4 * d).toFixed(3) + ") translate(-960 -220)");
      e.marcas.setAttribute("opacity", faixa(t, 4.6, 5.3).toFixed(3));
    }
    laco("aut-voz", monta, desenha, 5.6);
  })();

  /* ---------- 2. Escrevivência: o espaço entre o vivido e o contado; uma e muitas ---------- */
  (function () {
    var W = 1600, H = 440;
    function monta(box) {
      var s = tela(box, W, H), e = {};
      e.a = el("g", {}, s);
      el("rect", { x: 40, y: 30, width: 400, height: 120, rx: 24, fill: COR.branco, stroke: COR.roxo, "stroke-width": 3 }, e.a);
      txt(e.a, 240, 84, "o fato vivido", { "text-anchor": "middle", "font-size": 30 });
      txt(e.a, 240, 120, "(a vivência, a memória)", { "text-anchor": "middle", "font-size": 23, fill: COR.cinza, "font-weight": "700" });
      e.b = el("g", {}, s);
      el("rect", { x: 1160, y: 30, width: 400, height: 120, rx: 24, fill: COR.branco, stroke: COR.roxo, "stroke-width": 3 }, e.b);
      txt(e.b, 1360, 84, "o fato contado", { "text-anchor": "middle", "font-size": 30 });
      txt(e.b, 1360, 120, "(a narração)", { "text-anchor": "middle", "font-size": 23, fill: COR.cinza, "font-weight": "700" });
      e.vao = el("g", {}, s);
      el("path", { d: "M470 40 V140 M1130 40 V140", stroke: COR.linha, "stroke-width": 3, "stroke-dasharray": "6 8" }, e.vao);
      e.vaoRot = txt(e.vao, 800, 32, "um espaço", { "text-anchor": "middle", "font-size": 24, fill: COR.cinza });
      e.faiscas = [];
      for (var i = 0; i < 18; i++) {
        var x = 500 + (i % 9) * 72 + (i > 8 ? 36 : 0), y = i > 8 ? 128 : 66;
        e.faiscas.push(el("circle", { cx: x, cy: y, r: 7, fill: i % 2 ? COR.creme : COR.media, stroke: COR.ambar, "stroke-width": 1 }, s));
      }
      e.invencao = el("g", {}, s);
      el("rect", { x: 650, y: 70, width: 300, height: 52, rx: 26, fill: COR.escura }, e.invencao);
      txt(e.invencao, 800, 105, "a invenção", { "text-anchor": "middle", "font-size": 28, fill: COR.branco });
      e.leg1 = txt(s, 800, 200, "memória + invenção: ficção que nasce da vivência", { "text-anchor": "middle", "font-size": 26, fill: COR.forte });
      /* uma → muitas */
      e.uma = el("circle", { cx: 300, cy: 330, r: 26, fill: COR.d }, s);
      e.umaRot = txt(s, 300, 400, "uma", { "text-anchor": "middle", "font-size": 26, fill: COR.forte });
      e.muitas = [];
      for (var j = 0; j < 8; j++) e.muitas.push(el("circle", { cx: 300, cy: 330, r: 22, fill: j % 2 ? COR.forte : COR.roxo, opacity: 0 }, s));
      e.muitasRot = txt(s, 1100, 400, "muitas: “minha e dos meus”", { "text-anchor": "middle", "font-size": 26, fill: COR.forte });
      return e;
    }
    function desenha(e, t) {
      e.a.setAttribute("opacity", faixa(t, 0, 0.5).toFixed(3));
      e.b.setAttribute("opacity", faixa(t, 0.3, 0.8).toFixed(3));
      e.vao.setAttribute("opacity", faixa(t, 0.9, 1.4).toFixed(3));
      e.faiscas.forEach(function (f, i) {
        var a = faixa(t, 1.5 + i * 0.06, 1.9 + i * 0.06);
        f.setAttribute("opacity", (a * (1 - 0.55 * faixa(t, 2.9, 3.3))).toFixed(3));
        f.setAttribute("r", (7 * a).toFixed(2));
      });
      e.invencao.setAttribute("opacity", faixa(t, 2.7, 3.2).toFixed(3));
      e.leg1.setAttribute("opacity", faixa(t, 3.2, 3.7).toFixed(3));
      var u = faixa(t, 3.8, 4.2);
      e.uma.setAttribute("opacity", u.toFixed(3));
      e.umaRot.setAttribute("opacity", u.toFixed(3));
      e.muitas.forEach(function (c, j) {
        var a = faixa(t, 4.4 + j * 0.12, 5.0 + j * 0.12);
        c.setAttribute("cx", (300 + (j + 1) * 120 * a).toFixed(1));
        c.setAttribute("opacity", a.toFixed(3));
      });
      e.muitasRot.setAttribute("opacity", faixa(t, 5.6, 6.1).toFixed(3));
    }
    laco("aut-espaco", monta, desenha, 6.3);
  })();

  /* ---------- 3. Parábola e alegoria: elemento por elemento ---------- */
  (function () {
    var PASSO = 1.1;
    function monta(box) {
      var velho = box.querySelector("svg.aut-linhas");
      if (velho) velho.remove();
      var itens = [].slice.call(box.querySelectorAll("[data-par]"));
      var br = box.getBoundingClientRect(), k = br.width / (box.offsetWidth || 1) || 1;
      var svg = document.createElementNS(NS, "svg");
      svg.setAttribute("class", "aut-linhas");
      svg.setAttribute("aria-hidden", "true");
      svg.style.cssText = "position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;pointer-events:none";
      box.insertBefore(svg, box.firstChild);
      var pares = {}, n = 0;
      itens.forEach(function (it) {
        var p = +it.getAttribute("data-par"); n = Math.max(n, p);
        (pares[p] = pares[p] || []).push(it);
        it.style.transition = "none";
      });
      var linhas = [];
      Object.keys(pares).forEach(function (p) {
        var par = pares[p];
        if (par.length < 2) return;
        var a = par[0].getBoundingClientRect(), b = par[1].getBoundingClientRect();
        var x1 = (a.right - br.left) / k, y1 = (a.top + a.height / 2 - br.top) / k;
        var x2 = (b.left - br.left) / k, y2 = (b.top + b.height / 2 - br.top) / k;
        var dx = (x2 - x1) / 2;
        var l = el("path", { d: "M" + x1.toFixed(1) + " " + y1.toFixed(1) + " C" + (x1 + dx).toFixed(1) + " " + y1.toFixed(1) + " " + (x2 - dx).toFixed(1) + " " + y2.toFixed(1) + " " + x2.toFixed(1) + " " + y2.toFixed(1),
                             stroke: COR.ambar, "stroke-width": 4, fill: "none", "stroke-linecap": "round" }, svg);
        var comp = Math.max(1, Math.hypot(x2 - x1, y2 - y1) * 1.2);
        l.setAttribute("stroke-dasharray", comp.toFixed(1));
        linhas.push({ p: +p, l: l, comp: comp });
      });
      var surgem = [].slice.call(box.querySelectorAll("[data-surge]"));
      surgem.forEach(function (s) { s.style.transition = "none"; });
      return { itens: itens, linhas: linhas, n: n, surgem: surgem };
    }
    function desenha(e, t) {
      e.itens.forEach(function (it) {
        var p = +it.getAttribute("data-par"), a = faixa(t, (p - 1) * PASSO, (p - 1) * PASSO + 0.5);
        it.style.backgroundColor = a > 0.02 ? "rgba(255,235,160," + (0.95 * a).toFixed(3) + ")" : "";
        it.style.boxShadow = a > 0.02 ? "0 3px 0 0 rgba(201,154,0," + (0.9 * a).toFixed(3) + ")" : "";
      });
      e.linhas.forEach(function (o) {
        var a = faixa(t, (o.p - 1) * PASSO + 0.2, (o.p - 1) * PASSO + 0.9);
        o.l.setAttribute("stroke-dashoffset", (o.comp * (1 - a)).toFixed(1));
        o.l.setAttribute("opacity", a > 0.01 ? 1 : 0);
      });
      var t1 = e.n * PASSO + 0.2;
      e.surgem.forEach(function (s, i) {
        var a = faixa(t, t1 + i * 0.7, t1 + i * 0.7 + 0.7);
        s.style.opacity = a.toFixed(3);
      });
    }
    laco("aut-alegoria", monta, desenha, function (e) { return e.n * PASSO + 0.4 + e.surgem.length * 0.7 + 0.6; });
  })();
})();
