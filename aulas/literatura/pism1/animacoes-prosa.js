/* Animações de Literatura do PISM I: Literatura contemporânea, Prosa contemporânea (representações da pobreza).
   Em Literatura, a figura que se move mostra uma relação do texto (quem fala e de onde, o espaço que divide); nunca é enfeite.
   Regra: só se movem na tela aberta e depois que a figura aparece; ao sair da tela, o motor chama zera.
   Cada figura se monta uma vez e fica parada no quadro final (nada de piscar em laço).
   Com prefers-reduced-motion, cada figura aparece direto no quadro final.
   Cores da Literatura escritas aqui (#D62839 e tons); o marca-texto é creme, para não parecer o vermelho de "errado".
   Nomes com o prefixo pr- para não colidir com as outras animações.
   - pr-marca: anima um trecho de HTML já escrito na tela. Os elementos com data-marca="1", "2"... acendem em ordem
       (marca-texto creme); depois aparecem os com data-surge.
   - pr-quemfala: as três posições de quem narra a pobreza. Narrador de fora: um olho fora do quadro observa uma multidão
       de figuras iguais, sem nome. Voz de dentro: uma das figuras fala, e o balão sai de dentro do grupo. Mediador:
       alguém de dentro conta, o cronista ouve e passa a fala adiante ao leitor (o balão viaja de um a outro).
   - pr-cidade: a metáfora do título de Quarto de despejo. A cidade desenhada como casa: na frente, a sala de visitas
       (os bairros centrais); nos fundos, o quarto de despejo (a favela), para onde vão as coisas que ninguém quer mostrar.
       No fim, um ponto se acende no quarto de despejo: é de lá que Carolina escreve.
   - pr-fronteira: o morro e o asfalto. Um jovem desce do morro, onde está em casa, e vai à praia; quando atravessa uma linha
       que não está no mapa, ela aparece tracejada, e os olhares de suspeita se voltam para ele. */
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
    window.QuarksAnimacoes["pr-marca"] = {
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


  function pessoa(pai, cx, cy, r, cor) {
    var g = el("g", {}, pai);
    el("circle", { cx: cx, cy: cy - r * 1.25, r: r * 0.62, fill: cor }, g);
    el("path", { d: "M" + (cx - r) + " " + (cy + r * 0.9) + "a" + r + " " + r + " 0 0 1 " + 2 * r + " 0z", fill: cor }, g);
    return g;
  }
  function balao(pai, x, y, w, h, texto, cor, fs) {
    var g = el("g", {}, pai);
    el("rect", { x: x, y: y, width: w, height: h, rx: 18, fill: COR.branco, stroke: cor, "stroke-width": 4 }, g);
    txt(g, x + w / 2, y + h / 2 + 9, texto, { "font-size": fs || 25, fill: cor, "text-anchor": "middle" });
    return g;
  }

  /* ---------- 2. Quem fala: de fora, de dentro, mediador ---------- */
  (function () {
    var W = 1760, H = 420;
    function painel(s, x, titulo, rodape) {
      var g = el("g", { transform: "translate(" + x + " 0)" }, s);
      el("rect", { x: 0, y: 0, width: 560, height: H, rx: 28, fill: COR.branco, stroke: COR.lilas2, "stroke-width": 3 }, g);
      txt(g, 280, 44, titulo, { "font-size": 22, fill: COR.forte, "text-anchor": "middle", "letter-spacing": "1.5" });
      txt(g, 280, 398, rodape, { "font-size": 23, fill: COR.cinza, "text-anchor": "middle", "font-weight": "700" });
      return g;
    }
    function monta(box) {
      var s = tela(box, W, H), e = { s: s };
      /* 1. de fora */
      e.p1 = painel(s, 0, "NARRADOR DE FORA · 3ª PESSOA", "multidão sem nome");
      el("rect", { x: 210, y: 100, width: 320, height: 250, rx: 22, fill: COR.clara, stroke: COR.media, "stroke-width": 3, "stroke-dasharray": "10 8" }, e.p1);
      [[270, 190], [350, 190], [430, 190], [270, 310], [350, 310], [430, 310]].forEach(function (c) { pessoa(e.p1, c[0] + 20, c[1], 24, COR.media); });
      e.olho = el("g", {}, e.p1);
      el("ellipse", { cx: 95, cy: 225, rx: 58, ry: 34, fill: COR.branco, stroke: COR.titulo, "stroke-width": 5 }, e.olho);
      el("circle", { cx: 105, cy: 225, r: 17, fill: COR.titulo }, e.olho);
      e.mira = [150, 225, 300].map(function (y) {
        return el("line", { x1: 150, y1: 225, x2: 150, y2: 225, stroke: COR.titulo, "stroke-width": 3, "stroke-dasharray": "8 8" }, e.p1);
      });
      e.miraY = [150, 225, 300];
      /* 2. de dentro */
      e.p2 = painel(s, 600, "VOZ DE DENTRO · 1ª PESSOA", "o detalhe de quem vive");
      el("rect", { x: 30, y: 150, width: 500, height: 200, rx: 22, fill: COR.clara, stroke: COR.media, "stroke-width": 3, "stroke-dasharray": "10 8" }, e.p2);
      [100, 180, 380, 460].forEach(function (cx) { pessoa(e.p2, cx, 290, 26, COR.forte); });
      e.eu = pessoa(e.p2, 280, 296, 32, COR.escura);
      e.b2 = balao(e.p2, 200, 70, 160, 66, "eu", COR.escura, 28);
      e.b2p = el("path", { d: "M268 134 L280 196 L296 134", fill: COR.branco, stroke: COR.escura, "stroke-width": 4, "stroke-linejoin": "round" }, e.b2);
      /* 3. mediador */
      e.p3 = painel(s, 1200, "MEDIADOR · O CRONISTA", "a fala passa adiante");
      el("rect", { x: 20, y: 150, width: 170, height: 200, rx: 22, fill: COR.clara, stroke: COR.media, "stroke-width": 3, "stroke-dasharray": "10 8" }, e.p3);
      pessoa(e.p3, 105, 290, 28, COR.forte);
      pessoa(e.p3, 290, 290, 30, COR.titulo);
      txt(e.p3, 290, 352, "cronista", { "font-size": 22, fill: COR.titulo, "text-anchor": "middle", "font-weight": "700" });
      pessoa(e.p3, 470, 290, 30, COR.carvao);
      txt(e.p3, 470, 352, "leitor", { "font-size": 22, fill: COR.carvao, "text-anchor": "middle", "font-weight": "700" });
      e.b3 = balao(e.p3, 0, 0, 120, 56, "...", COR.forte, 30);
      return e;
    }
    function desenha(e, t) {
      op(e.p1, faixa(t, 0, 0.5));
      var a = faixa(t, 0.5, 1.6);
      e.mira.forEach(function (m, i) {
        m.setAttribute("x2", (150 + (230 - 150) * a).toFixed(1));
        m.setAttribute("y2", (225 + (e.miraY[i] - 225) * a).toFixed(1));
      });
      op(e.p2, faixa(t, 1.8, 2.3));
      var b = faixa(t, 2.4, 3.1);
      op(e.b2, b);
      e.b2.setAttribute("transform", "translate(0 " + (16 * (1 - b)).toFixed(1) + ")");
      op(e.p3, faixa(t, 3.3, 3.8));
      var c = faixa(t, 3.9, 5.6);
      var x, y;
      if (c < 0.5) { var k = c / 0.5; x = 45 + (230 - 45) * k; y = 150 - 60 * Math.sin(Math.PI * k); }
      else { var k2 = (c - 0.5) / 0.5; x = 230 + (410 - 230) * k2; y = 150 - 60 * Math.sin(Math.PI * k2); }
      e.b3.setAttribute("transform", "translate(" + x.toFixed(1) + " " + (y - 40).toFixed(1) + ")");
      op(e.b3, faixa(t, 3.9, 4.2));
    }
    laco("pr-quemfala", monta, desenha, 5.8);
  })();

  /* ---------- 3. A cidade como casa: a sala de visitas e o quarto de despejo ---------- */
  (function () {
    var W = 1000, H = 440;
    function monta(box) {
      var s = tela(box, W, H), e = { s: s };
      e.casa = el("g", {}, s);
      el("path", { d: "M40 150 L500 26 L960 150 Z", fill: COR.lilas, stroke: COR.titulo, "stroke-width": 5, "stroke-linejoin": "round" }, e.casa);
      txt(e.casa, 500, 118, "São Paulo", { "font-size": 30, fill: COR.titulo, "text-anchor": "middle" });
      el("rect", { x: 40, y: 150, width: 920, height: 270, fill: COR.branco, stroke: COR.titulo, "stroke-width": 5 }, e.casa);
      el("rect", { x: 660, y: 150, width: 300, height: 270, fill: "#F3E3E5", stroke: COR.titulo, "stroke-width": 5 }, e.casa);
      e.porta = el("line", { x1: 660, y1: 300, x2: 660, y2: 380, stroke: COR.branco, "stroke-width": 10 }, e.casa);
      e.sala = el("g", {}, s);
      txt(e.sala, 350, 200, "sala de visitas", { "font-size": 30, fill: COR.titulo, "text-anchor": "middle" });
      txt(e.sala, 350, 236, "os bairros centrais", { "font-size": 24, fill: COR.cinza, "text-anchor": "middle", "font-weight": "700" });
      e.quarto = el("g", {}, s);
      txt(e.quarto, 810, 200, "quarto de", { "font-size": 28, fill: COR.forte, "text-anchor": "middle" });
      txt(e.quarto, 810, 232, "despejo", { "font-size": 28, fill: COR.forte, "text-anchor": "middle" });
      txt(e.quarto, 810, 266, "a favela", { "font-size": 24, fill: COR.cinza, "text-anchor": "middle", "font-weight": "700" });
      e.coisas = [[180, 330], [300, 350], [420, 330]].map(function (p, i) {
        var g = el("g", {}, s);
        el("rect", { x: -30, y: -26, width: 60, height: 52, rx: 8, fill: [COR.media, COR.linha, COR.amarelo][i], stroke: COR.carvao, "stroke-width": 3 }, g);
        return { g: g, x0: p[0], y0: p[1], x1: [740, 810, 880][i], y1: [372, 382, 372][i] };
      });
      e.carolina = el("g", {}, s);
      el("circle", { cx: 810, cy: 318, r: 15, fill: COR.d, stroke: COR.branco, "stroke-width": 4 }, e.carolina);
      return e;
    }
    function desenha(e, t) {
      op(e.casa, faixa(t, 0, 0.6));
      op(e.sala, faixa(t, 0.6, 1.1));
      op(e.quarto, faixa(t, 1.1, 1.6));
      e.coisas.forEach(function (c, i) {
        var a = faixa(t, 1.8 + i * 0.8, 2.6 + i * 0.8);
        var x = c.x0 + (c.x1 - c.x0) * a, y = c.y0 + (c.y1 - c.y0) * a - 40 * Math.sin(Math.PI * a);
        c.g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") scale(" + (1 - 0.35 * a).toFixed(3) + ")");
      });
      var k = faixa(t, 4.6, 5.2);
      op(e.carolina, k);
      e.carolina.setAttribute("transform", "translate(810 318) scale(" + (0.6 + 0.4 * k).toFixed(3) + ") translate(-810 -318)");
    }
    laco("pr-cidade", monta, desenha, 5.4);
  })();

  /* ---------- 4. O morro e o asfalto: a fronteira que não está no mapa ---------- */
  (function () {
    var W = 1760, H = 420, FRONT = 760;
    var D = "M190 170 C 260 200, 330 260, 420 300 S 620 352, 760 352 L 1180 352 C 1260 352, 1320 350, 1400 348";
    function monta(box) {
      var s = tela(box, W, H), e = { s: s };
      el("path", { d: "M0 380 L0 250 C 80 140, 170 110, 240 130 C 330 160, 470 290, 620 380 Z", fill: "#EDE9FB", stroke: COR.titulo, "stroke-width": 4 }, s);
      [[110, 210], [170, 168], [235, 150], [300, 190], [380, 250], [460, 300]].forEach(function (c) {
        el("rect", { x: c[0] - 22, y: c[1] - 20, width: 44, height: 38, rx: 6, fill: COR.branco, stroke: COR.titulo, "stroke-width": 3 }, s);
      });
      txt(s, 120, 330, "o morro", { "font-size": 27, fill: COR.titulo });
      el("line", { x1: 620, y1: 380, x2: 1760, y2: 380, stroke: COR.carvao, "stroke-width": 4 }, s);
      txt(s, 930, 414, "o asfalto", { "font-size": 26, fill: COR.carvao, "text-anchor": "middle" });
      el("path", { d: "M1440 380 q30 -18 60 0 t60 0 t60 0 t60 0 t60 0", fill: "none", stroke: "#4BA3C7", "stroke-width": 5 }, s);
      txt(s, 1590, 414, "a praia", { "font-size": 26, fill: "#2B7FA3", "text-anchor": "middle" });
      e.front = el("g", {}, s);
      el("line", { x1: FRONT, y1: 60, x2: FRONT, y2: 380, stroke: COR.forte, "stroke-width": 5, "stroke-dasharray": "14 12" }, e.front);
      txt(e.front, FRONT + 18, 92, "uma fronteira que", { "font-size": 25, fill: COR.forte });
      txt(e.front, FRONT + 18, 124, "não está no mapa", { "font-size": 25, fill: COR.forte });
      e.olhos = [[1120, 150], [1300, 120], [1480, 160]].map(function (c) {
        var g = el("g", {}, s);
        el("ellipse", { cx: c[0], cy: c[1], rx: 36, ry: 22, fill: COR.branco, stroke: COR.escura, "stroke-width": 4 }, g);
        g._pupila = el("circle", { cx: c[0], cy: c[1], r: 11, fill: COR.escura }, g);
        g._c = c;
        return g;
      });
      e.lblSusp = txt(s, 1300, 70, "o olhar de suspeita", { "font-size": 26, fill: COR.escura, "text-anchor": "middle" });
      e.trilha = el("path", { d: D, fill: "none", stroke: "none" }, s);
      e.L = e.trilha.getTotalLength();
      e.jovem = el("g", {}, s);
      pessoa(e.jovem, 0, 0, 24, COR.d);
      e.rotulo = txt(s, 0, 0, "em casa", { "font-size": 24, fill: COR.d, "text-anchor": "middle" });
      return e;
    }
    function desenha(e, t) {
      var a = faixa(t, 0.4, 4.6);
      var p = e.trilha.getPointAtLength(e.L * a);
      e.jovem.setAttribute("transform", "translate(" + p.x.toFixed(1) + " " + (p.y - 12).toFixed(1) + ")");
      e.rotulo.setAttribute("x", p.x.toFixed(1));
      e.rotulo.setAttribute("y", (p.y - 66).toFixed(1));
      var cruzou = p.x >= FRONT;
      e.rotulo.textContent = cruzou ? "suspeito" : "em casa";
      e.rotulo.setAttribute("fill", cruzou ? COR.escura : COR.d);
      var f = p.x >= FRONT - 40 ? Math.min(1, (p.x - FRONT + 40) / 120) : 0;
      if (t >= 4.6) f = 1;
      op(e.front, f);
      var o = p.x >= FRONT + 120 ? Math.min(1, (p.x - FRONT - 120) / 160) : 0;
      if (t >= 4.6) o = 1;
      op(e.lblSusp, o);
      e.olhos.forEach(function (g) {
        op(g, o);
        var dx = p.x - g._c[0], dy = p.y - g._c[1], n = Math.sqrt(dx * dx + dy * dy) || 1;
        g._pupila.setAttribute("cx", (g._c[0] + 16 * dx / n).toFixed(1));
        g._pupila.setAttribute("cy", (g._c[1] + 8 * dy / n).toFixed(1));
      });
    }
    laco("pr-fronteira", monta, desenha, 4.8);
  })();
})();
