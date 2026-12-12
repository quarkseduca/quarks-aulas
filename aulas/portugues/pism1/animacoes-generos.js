/* Animações do Português do PISM I: Gêneros textuais (Partes 1 a 4). Prefixo gt-.
   Em Português, a "figura que se move" mostra a própria operação de leitura: a palavra que acende, o foco que cada
   manchete escolhe, a pirâmide que põe o essencial no alto, o dado que cresce, a conclusão que o dado não sustenta.
   Regra: só se movem na tela aberta e depois que a figura aparece; ao sair, o motor chama zera.
   Cada figura roda uma vez e fica parada no quadro final (nada de piscar em laço).
   Com prefers-reduced-motion, cada figura aparece direto no quadro final.
   - gt-marca: cópia da gn-marca do Português do IF. Elementos com data-marca="1", "2"... acendem em ordem
       (marca-texto rosa); depois aparecem, em ordem, os com data-surge (deixe style="opacity:0" neles).
   - gt-piramide: a pirâmide invertida da notícia se monta de cima para baixo (manchete, lide, detalhes, contexto);
       a linha de corte mostra que o jornal pode cortar pelo fim sem perder o fato.
   - gt-manchete: o mesmo bairro alagado (a água sobe: é o fato) e duas manchetes; cada uma joga luz numa parte
       da cena: a primeira na chuva, a segunda ("de novo", "obra prometida há três anos") na placa da obra.
   - gt-charge: a charge do outdoor, desenhada pelo Quarks a partir da descrição do Portal: "CADA GOTA CONTA.
       ECONOMIZE!" no alto; embaixo, o cano rachado pinga até formar a poça; o morador segura o balde vazio.
   - gt-barras: o infográfico do sono lido na ordem do método: título, recorte (quem foi pesquisado), fonte,
       as barras crescendo, a recomendação e, por fim, a soma dos que dormem menos de 8 horas.
   - gt-dado: o gráfico das bibliotecas: as barras crescem, chega a manchete, a queda da Vargem risca "em toda a
       cidade" e o aumento do Centro e do Morro Alto aparece em número e em proporção.
   - gt-meme: o meme do copo (Quarks): o segundo quadro encosta no primeiro, o copo cai no chão da praça e
       aparece o choque entre a fala e o gesto. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#E8408A", forte: "#CC2A72", escura: "#4A0F2B", clara: "#FFE8F1", media: "#F7B8D2",
              roxo: "#6551D1", titulo: "#3F2FA0", lilas: "#F1EEFD", lilas2: "#D9D2F7", linha: "#BFB6E6",
              claro2024: "#B8AEEF", amarelo: "#FFD10C", creme: "#FFF4C2", carvao: "#292B2C", cinza: "#5E5A70",
              agua: "#7FB8E0", aguaEsc: "#3E86BF", verde: "#1F9D62", marrom: "#8B5E3C", branco: "#FFFFFF" };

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
  function op(g, a) { g.setAttribute("opacity", a.toFixed(3)); }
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

  /* ---------- 1. Marca-texto (cópia da gn-marca do IF) ---------- */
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
        m.style.webkitBoxDecorationBreak = "clone";
        m.style.boxDecorationBreak = "clone";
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
    window.QuarksAnimacoes["gt-marca"] = {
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

  /* ---------- 2. A pirâmide invertida ---------- */
  (function () {
    var W = 1240, H = 560;
    var Y = [20, 150, 300, 430, 540];
    var X0 = 20, X1 = 880, BASE = 180;
    function larg(y) { return (X1 - X0) - ((X1 - X0) - BASE) * (y - Y[0]) / (Y[4] - Y[0]); }
    var FAIXAS = [
      { t: "Manchete e linha fina", s: "o fato resumido", cor: COR.forte, tc: COR.branco },
      { t: "Lide", s: "o quê, quem, quando, onde, como", cor: COR.d, tc: COR.branco },
      { t: "Detalhes", s: "falas das fontes", cor: COR.media, tc: COR.escura },
      { t: "Contexto", s: "", cor: COR.clara, tc: COR.escura }
    ];
    function monta(box) {
      var svg = tela(box, W, H);
      var cx = (X0 + X1) / 2;
      var fx = [];
      FAIXAS.forEach(function (f, i) {
        var g = el("g", {}, svg);
        var a = Y[i], b = Y[i + 1], la = larg(a) / 2, lb = larg(b) / 2;
        el("path", { d: "M" + (cx - la) + " " + a + " L" + (cx + la) + " " + a + " L" + (cx + lb) + " " + (b - 6) + " L" + (cx - lb) + " " + (b - 6) + " Z",
                     fill: f.cor, stroke: COR.branco, "stroke-width": 3, "stroke-linejoin": "round" }, g);
        var meio = (a + b) / 2;
        txt(g, cx, f.s ? meio - 6 : meio + 10, f.t, { "text-anchor": "middle", "font-size": i === 0 ? "34" : "32", fill: f.tc });
        if (f.s) txt(g, cx, meio + 30, f.s, { "text-anchor": "middle", "font-size": "26", "font-weight": "600", fill: f.tc });
        fx.push(g);
      });
      /* notas à direita */
      var n1 = el("g", {}, svg);
      el("path", { d: "M800 225 L900 225", stroke: COR.forte, "stroke-width": 4, "stroke-linecap": "round" }, n1);
      txt(n1, 912, 214, "Quem lê só até aqui", { "font-size": "26", fill: COR.carvao, "font-weight": "700" });
      txt(n1, 912, 246, "já sabe o fato.", { "font-size": "26", fill: COR.carvao, "font-weight": "700" });
      var corte = el("g", {}, svg);
      el("line", { x1: 60, y1: 424, x2: 900, y2: 424, stroke: COR.carvao, "stroke-width": 4, "stroke-dasharray": "14 10" }, corte);
      txt(corte, 912, 414, "O jornal pode cortar", { "font-size": "26", fill: COR.carvao, "font-weight": "700" });
      txt(corte, 912, 446, "daqui para baixo.", { "font-size": "26", fill: COR.carvao, "font-weight": "700" });
      return { fx: fx, n1: n1, corte: corte };
    }
    function desenha(e, t) {
      e.fx.forEach(function (g, i) {
        var a = faixa(t, 0.3 + i * 0.9, 0.9 + i * 0.9);
        op(g, a);
        g.setAttribute("transform", "translate(0 " + (-24 * (1 - a)).toFixed(1) + ")");
      });
      op(e.n1, faixa(t, 4.0, 4.6));
      op(e.corte, faixa(t, 5.0, 5.6));
      e.fx[3].setAttribute("opacity", (faixa(t, 2.7, 3.3) * (1 - 0.55 * faixa(t, 5.4, 6.0))).toFixed(3));
    }
    laco("gt-piramide", monta, desenha, 6.2);
  })();

  /* ---------- 3. O mesmo fato, duas manchetes, dois focos ---------- */
  (function () {
    var W = 1240, H = 540;
    function monta(box) {
      var svg = tela(box, W, H);
      /* cena: o bairro */
      var cena = el("g", {}, svg);
      el("rect", { x: 10, y: 120, width: 560, height: 400, rx: 24, fill: COR.lilas, stroke: COR.linha, "stroke-width": 3 }, cena);
      [[60, 300], [230, 280]].forEach(function (c) {
        el("rect", { x: c[0], y: c[1], width: 130, height: 200, rx: 6, fill: COR.branco, stroke: COR.carvao, "stroke-width": 4 }, cena);
        el("path", { d: "M" + (c[0] - 12) + " " + c[1] + " L" + (c[0] + 65) + " " + (c[1] - 60) + " L" + (c[0] + 142) + " " + c[1] + " Z", fill: COR.d, stroke: COR.carvao, "stroke-width": 4, "stroke-linejoin": "round" }, cena);
        el("rect", { x: c[0] + 45, y: c[1] + 110, width: 40, height: 90, fill: COR.media, stroke: COR.carvao, "stroke-width": 3 }, cena);
      });
      /* placa da obra */
      var placa = el("g", {}, svg);
      el("line", { x1: 470, y1: 330, x2: 470, y2: 510, stroke: COR.carvao, "stroke-width": 6 }, placa);
      var placaFundo = el("rect", { x: 400, y: 250, width: 150, height: 90, rx: 10, fill: COR.creme, stroke: COR.carvao, "stroke-width": 4 }, placa);
      txt(placa, 475, 285, "OBRA", { "text-anchor": "middle", "font-size": "24", fill: COR.carvao });
      txt(placa, 475, 318, "PROMETIDA", { "text-anchor": "middle", "font-size": "23", fill: COR.carvao });
      /* nuvem e chuva */
      var nuvem = el("g", {}, svg);
      var nuvemCorpo = el("path", { d: "M90 230 a50 50 0 0 1 40 -80 a70 70 0 0 1 130 -10 a55 55 0 0 1 80 60 a40 40 0 0 1 -20 30 Z", fill: "#C9CED8", stroke: COR.carvao, "stroke-width": 4 }, nuvem);
      var gotas = [];
      for (var i = 0; i < 9; i++) gotas.push(el("line", { x1: 0, y1: 0, x2: -6, y2: 18, stroke: COR.aguaEsc, "stroke-width": 4, "stroke-linecap": "round" }, nuvem));
      /* água */
      var agua = el("rect", { x: 12, y: 520, width: 556, height: 0, fill: COR.agua, opacity: 0.75 }, svg);
      /* manchetes */
      function card(y, l1, l2, partes) {
        var g = el("g", {}, svg);
        el("rect", { x: 640, y: y, width: 590, height: 150, rx: 22, fill: COR.branco, stroke: COR.linha, "stroke-width": 3 }, g);
        var a = el("text", { x: 668, y: y + 58, "font-size": "28", "font-weight": "800", fill: COR.titulo }, g);
        var b = el("text", { x: 668, y: y + 100, "font-size": "28", "font-weight": "800", fill: COR.titulo }, g);
        var real = [];
        [[a, l1], [b, l2]].forEach(function (par) {
          par[1].forEach(function (p) {
            var ts = el("tspan", {}, par[0]);
            ts.textContent = p[0];
            if (p[1]) real.push(ts);
          });
        });
        return { g: g, real: real };
      }
      var c1 = card(20, [["Chuva forte", 1], [" alaga ruas do bairro", 0]], [["e deixa moradores ilhados", 0]]);
      var c2 = card(250, [["Bairro alaga ", 0], ["de novo", 1], ["; moradores", 0]], [["cobram ", 0], ["obra prometida há três anos", 1]]);
      var foco1 = el("g", {}, svg);
      el("rect", { x: 820, y: 186, width: 410, height: 46, rx: 23, fill: COR.clara, stroke: COR.d, "stroke-width": 3 }, foco1);
      txt(foco1, 1025, 218, "Foco: a força da chuva", { "text-anchor": "middle", "font-size": "25", fill: COR.forte });
      var foco2 = el("g", {}, svg);
      el("rect", { x: 820, y: 416, width: 410, height: 46, rx: 23, fill: COR.clara, stroke: COR.d, "stroke-width": 3 }, foco2);
      txt(foco2, 1025, 448, "Foco: o poder público", { "text-anchor": "middle", "font-size": "25", fill: COR.forte });
      /* fachos de luz: da manchete para a parte da cena que ela destaca */
      var facho1 = el("path", { d: "M640 60 L640 140 L340 220 L120 170 Z", fill: COR.amarelo, opacity: 0 }, svg);
      var facho2 = el("path", { d: "M640 290 L640 370 L550 330 L400 270 Z", fill: COR.amarelo, opacity: 0 }, svg);
      svg.insertBefore(facho1, cena.nextSibling);
      svg.insertBefore(facho2, cena.nextSibling);
      return { cena: cena, nuvem: nuvem, nuvemCorpo: nuvemCorpo, gotas: gotas, agua: agua, placa: placa, placaFundo: placaFundo,
               c1: c1, c2: c2, foco1: foco1, foco2: foco2, facho1: facho1, facho2: facho2 };
    }
    function desenha(e, t) {
      op(e.cena, faixa(t, 0, 0.5));
      op(e.placa, faixa(t, 0, 0.5));
      op(e.nuvem, faixa(t, 0.1, 0.6));
      /* chuva cai até 2,4 s e fica parada no quadro final */
      var tc = Math.min(t, 2.4);
      e.gotas.forEach(function (g, i) {
        var x = 120 + i * 26, y = 240 + ((tc * 260 + i * 47) % 150);
        g.setAttribute("transform", "translate(" + x + " " + y.toFixed(1) + ")");
        g.setAttribute("opacity", faixa(t, 0.3, 0.6).toFixed(3));
      });
      var h = 90 * faixa(t, 0.4, 2.4);
      e.agua.setAttribute("y", (518 - h).toFixed(1));
      e.agua.setAttribute("height", h.toFixed(1));
      op(e.c1.g, faixa(t, 2.6, 3.1));
      var a1 = faixa(t, 3.3, 3.9);
      e.facho1.setAttribute("opacity", (0.38 * a1).toFixed(3));
      e.nuvemCorpo.setAttribute("fill", a1 > 0.5 ? "#E9DD9A" : "#C9CED8");
      e.c1.real.forEach(function (s) { s.setAttribute("fill", a1 > 0.5 ? COR.forte : COR.titulo); });
      op(e.foco1, faixa(t, 3.9, 4.4));
      op(e.c2.g, faixa(t, 4.8, 5.3));
      var a2 = faixa(t, 5.5, 6.1);
      e.c2.real.forEach(function (s) { s.setAttribute("fill", a2 > 0.5 ? COR.forte : COR.titulo); });
      e.facho2.setAttribute("opacity", (0.45 * a2).toFixed(3));
      e.placaFundo.setAttribute("fill", a2 > 0.5 ? COR.amarelo : COR.creme);
      op(e.foco2, faixa(t, 6.1, 6.6));
    }
    laco("gt-manchete", monta, desenha, 6.8);
  })();

  /* ---------- 4. A charge do outdoor ---------- */
  (function () {
    var W = 1160, H = 640;
    function boneco(pai, x, y, cor) {
      var g = el("g", {}, pai);
      el("circle", { cx: x, cy: y, r: 30, fill: COR.branco, stroke: COR.carvao, "stroke-width": 5 }, g);
      el("path", { d: "M" + x + " " + (y + 30) + " v80 M" + x + " " + (y + 110) + " l-30 60 M" + x + " " + (y + 110) + " l30 60", stroke: COR.carvao, "stroke-width": 6, fill: "none", "stroke-linecap": "round" }, g);
      el("rect", { x: x - 22, y: y + 40, width: 44, height: 60, rx: 14, fill: cor }, g);
      return g;
    }
    function monta(box) {
      var svg = tela(box, W, H);
      el("rect", { x: 0, y: 560, width: W, height: 60, rx: 10, fill: "#D9D4E6" }, svg);
      /* outdoor */
      var out = el("g", {}, svg);
      el("line", { x1: 600, y1: 200, x2: 600, y2: 560, stroke: COR.carvao, "stroke-width": 10 }, out);
      el("line", { x1: 900, y1: 200, x2: 900, y2: 560, stroke: COR.carvao, "stroke-width": 10 }, out);
      el("rect", { x: 230, y: 20, width: 780, height: 190, rx: 14, fill: COR.roxo, stroke: COR.carvao, "stroke-width": 5 }, out);
      txt(out, 620, 100, "CADA GOTA CONTA.", { "text-anchor": "middle", "font-size": "54", fill: COR.branco });
      txt(out, 620, 170, "ECONOMIZE!", { "text-anchor": "middle", "font-size": "54", fill: COR.amarelo });
      /* cano rachado */
      var cano = el("g", {}, svg);
      el("rect", { x: 40, y: 496, width: 520, height: 34, rx: 8, fill: "#9AA3AF", stroke: COR.carvao, "stroke-width": 4 }, cano);
      el("path", { d: "M400 496 l10 14 l-12 8 l12 12", fill: "none", stroke: COR.carvao, "stroke-width": 4, "stroke-linejoin": "round" }, cano);
      /* poça */
      var poca = el("ellipse", { cx: 480, cy: 566, rx: 0, ry: 0, fill: COR.agua, opacity: 0.9 }, svg);
      /* gotas que saem da rachadura e caem em arco */
      var gotas = [];
      for (var i = 0; i < 10; i++) gotas.push(el("ellipse", { cx: 0, cy: 0, rx: 7, ry: 10, fill: COR.aguaEsc }, svg));
      /* menino com barquinho na poça */
      var menino = el("g", {}, svg);
      boneco(menino, 720, 400, COR.d);
      var barco = el("path", { d: "M520 556 l50 0 l-12 14 l-26 0 Z M545 556 l0 -26 l18 22", fill: COR.branco, stroke: COR.carvao, "stroke-width": 3, "stroke-linejoin": "round" }, svg);
      /* morador com balde vazio, olhando o outdoor */
      var morador = el("g", {}, svg);
      boneco(morador, 1010, 380, COR.roxo);
      el("path", { d: "M1040 470 l18 10", stroke: COR.carvao, "stroke-width": 6, "stroke-linecap": "round" }, morador);
      el("path", { d: "M1040 482 h60 l-8 60 h-44 Z", fill: COR.branco, stroke: COR.carvao, "stroke-width": 4, "stroke-linejoin": "round" }, morador);
      el("path", { d: "M1040 482 q30 -34 60 0", fill: "none", stroke: COR.carvao, "stroke-width": 3 }, morador);
      var vazio = txt(morador, 1070, 618, "balde vazio", { "text-anchor": "middle", "font-size": "24", fill: COR.carvao });
      var rotulo = el("g", {}, svg);
      el("rect", { x: 30, y: 270, width: 330, height: 100, rx: 16, fill: COR.clara, stroke: COR.d, "stroke-width": 3 }, rotulo);
      txt(rotulo, 195, 310, "vazamento", { "text-anchor": "middle", "font-size": "28", fill: COR.forte });
      txt(rotulo, 195, 346, "sem conserto", { "text-anchor": "middle", "font-size": "28", fill: COR.forte });
      el("path", { d: "M300 370 L398 494", stroke: COR.forte, "stroke-width": 4, "stroke-dasharray": "8 8", fill: "none" }, rotulo);
      return { out: out, cano: cano, poca: poca, gotas: gotas, menino: menino, barco: barco, morador: morador, rotulo: rotulo, vazio: vazio };
    }
    function desenha(e, t) {
      op(e.out, faixa(t, 0, 0.6));
      op(e.cano, faixa(t, 0.4, 0.9));
      op(e.morador, faixa(t, 0.6, 1.1));
      /* a água jorra de 1,0 s a 5,0 s; depois as gotas ficam paradas ao longo do arco */
      var tc = Math.min(Math.max(t - 1.0, 0), 4.0);
      e.gotas.forEach(function (g, i) {
        var f = ((tc * 0.9 + i / e.gotas.length) % 1);
        var x = 406 + 60 * f, y = 516 + 48 * f * f;
        g.setAttribute("cx", x.toFixed(1));
        g.setAttribute("cy", y.toFixed(1));
        g.setAttribute("opacity", faixa(t, 1.0, 1.3).toFixed(3));
      });
      var p = faixa(t, 1.3, 5.0);
      e.poca.setAttribute("rx", (140 * p).toFixed(1));
      e.poca.setAttribute("ry", (18 * p).toFixed(1));
      op(e.menino, faixa(t, 3.6, 4.2));
      op(e.barco, faixa(t, 4.2, 4.8));
      op(e.rotulo, faixa(t, 5.2, 5.8));
    }
    laco("gt-charge", monta, desenha, 6.0);
  })();

  /* ---------- 5. O infográfico do sono, lido na ordem do método ---------- */
  (function () {
    var W = 1100, H = 760;
    var BARRAS = [["Menos de 6 h", 22], ["De 6 a 7 h", 41], ["De 7 a 8 h", 25], ["8 h ou mais", 12]];
    var X0 = 250, ESC = 13, Y0 = 250, PASSO = 78;
    function monta(box) {
      var svg = tela(box, W, H);
      el("rect", { x: 0, y: 0, width: W, height: H, rx: 24, fill: COR.lilas, stroke: COR.linha, "stroke-width": 3 }, svg);
      var tit = txt(svg, 40, 62, "Quanto dormem os alunos do 1º ano", { "font-size": "38", fill: COR.titulo });
      var rec = el("g", {}, svg);
      txt(rec, 40, 104, "Pesquisa com 200 estudantes de uma escola de Vila Serena,", { "font-size": "26", "font-weight": "600", fill: COR.carvao });
      txt(rec, 40, 138, "agosto de 2026", { "font-size": "26", "font-weight": "600", fill: COR.carvao });
      var uni = txt(svg, 40, 200, "Horas de sono numa noite de semana (% dos estudantes)", { "font-size": "26", fill: COR.forte });
      var bs = [];
      BARRAS.forEach(function (b, i) {
        var y = Y0 + i * PASSO;
        var g = el("g", {}, svg);
        txt(g, 40, y + 36, b[0], { "font-size": "26", "font-weight": "700", fill: COR.carvao });
        var r = el("rect", { x: X0, y: y, width: 0, height: 52, rx: 8, fill: COR.roxo }, g);
        var v = txt(g, X0 + 12, y + 37, b[1] + "%", { "font-size": "28", fill: COR.carvao });
        bs.push({ g: g, r: r, v: v, w: b[1] * ESC });
      });
      var reco = el("g", {}, svg);
      el("rect", { x: 40, y: 572, width: 1020, height: 60, rx: 18, fill: COR.amarelo }, reco);
      txt(reco, 550, 612, "Recomendado de 13 a 18 anos: de 8 a 10 horas por noite", { "text-anchor": "middle", "font-size": "27", fill: COR.carvao });
      var cel = txt(svg, 40, 674, "64% usam o celular na cama depois das 23 h", { "font-size": "26", fill: COR.carvao });
      var fonte = txt(svg, 40, 724, "Fonte: pesquisa fictícia, elaborada pelo Quarks para fins didáticos.", { "font-size": "23", "font-weight": "600", fill: COR.cinza });
      var soma = el("g", {}, svg);
      var xs = X0 + 41 * ESC + 90;
      el("path", { d: "M" + (xs - 20) + " " + Y0 + " h20 v" + (2 * PASSO + 52) + " h-20", fill: "none", stroke: COR.forte, "stroke-width": 5, "stroke-linejoin": "round" }, soma);
      txt(soma, xs + 16, Y0 + 2 * PASSO / 2 + 8, "abaixo de 8 h:", { "font-size": "25", fill: COR.forte });
      txt(soma, xs + 16, Y0 + 2 * PASSO / 2 + 44, "22 + 41 + 25", { "font-size": "25", fill: COR.forte });
      txt(soma, xs + 16, Y0 + 2 * PASSO / 2 + 84, "= 88%", { "font-size": "34", fill: COR.forte });
      return { tit: tit, rec: rec, uni: uni, bs: bs, reco: reco, cel: cel, fonte: fonte, soma: soma };
    }
    function desenha(e, t) {
      op(e.tit, faixa(t, 0, 0.5));
      op(e.rec, faixa(t, 0.7, 1.2));
      op(e.fonte, faixa(t, 1.3, 1.8));
      op(e.uni, faixa(t, 1.9, 2.4));
      e.bs.forEach(function (b, i) {
        var a = faixa(t, 2.5 + i * 0.5, 3.3 + i * 0.5);
        op(b.g, Math.min(1, a * 4));
        b.r.setAttribute("width", (b.w * a).toFixed(1));
        b.v.setAttribute("x", (X0 + b.w * a + 12).toFixed(1));
      });
      op(e.reco, faixa(t, 5.0, 5.5));
      op(e.cel, faixa(t, 5.0, 5.5));
      op(e.soma, faixa(t, 6.0, 6.6));
    }
    laco("gt-barras", monta, desenha, 6.8);
  })();

  /* ---------- 6. O gráfico das bibliotecas e a manchete ---------- */
  (function () {
    var W = 1160, H = 640;
    var DADOS = [["Centro", 1200, 1500], ["Morro Alto", 200, 400], ["Vargem", 800, 760]];
    var BASE = 540, ESC = 0.27, X0 = 120;
    function monta(box) {
      var svg = tela(box, W, H);
      el("rect", { x: 0, y: 0, width: 720, height: H, rx: 22, fill: COR.branco, stroke: COR.linha, "stroke-width": 3 }, svg);
      txt(svg, 30, 50, "Leitores cadastrados nas bibliotecas", { "font-size": "28", fill: COR.carvao });
      txt(svg, 30, 84, "de bairro de Vila Serena", { "font-size": "28", fill: COR.carvao });
      [0, 400, 800, 1200, 1600].forEach(function (v) {
        var y = BASE - v * ESC;
        el("line", { x1: X0 - 10, y1: y, x2: 700, y2: y, stroke: v ? COR.lilas2 : COR.carvao, "stroke-width": v ? 2 : 4 }, svg);
        txt(svg, X0 - 18, y + 8, v.toLocaleString("pt-BR"), { "text-anchor": "end", "font-size": "22", "font-weight": "600", fill: COR.cinza });
      });
      var leg = el("g", {}, svg);
      el("rect", { x: 470, y: 150, width: 26, height: 26, fill: COR.claro2024 }, leg);
      txt(leg, 504, 172, "2024", { "font-size": "24", "font-weight": "700", fill: COR.carvao });
      el("rect", { x: 590, y: 150, width: 26, height: 26, fill: COR.roxo }, leg);
      txt(leg, 624, 172, "2026", { "font-size": "24", "font-weight": "700", fill: COR.carvao });
      var gr = [];
      DADOS.forEach(function (d, i) {
        var x = X0 + 30 + i * 190;
        var g = { };
        g.r1 = el("rect", { x: x, y: BASE, width: 70, height: 0, fill: COR.claro2024 }, svg);
        g.r2 = el("rect", { x: x + 72, y: BASE, width: 70, height: 0, fill: COR.roxo }, svg);
        g.v1 = txt(svg, x + 35, BASE, d[1].toLocaleString("pt-BR"), { "text-anchor": "middle", "font-size": "22", fill: COR.carvao });
        g.v2 = txt(svg, x + 107, BASE, d[2].toLocaleString("pt-BR"), { "text-anchor": "middle", "font-size": "22", fill: COR.carvao });
        txt(svg, x + 71, BASE + 36, d[0], { "text-anchor": "middle", "font-size": "25", "font-weight": "700", fill: COR.carvao });
        g.x = x; g.d = d;
        gr.push(g);
      });
      txt(svg, 30, 622, "Dados fictícios, elaborados pelo Quarks.", { "font-size": "22", "font-weight": "600", fill: COR.cinza });
      /* manchete */
      var man = el("g", {}, svg);
      el("rect", { x: 750, y: 0, width: 410, height: 176, rx: 20, fill: COR.clara, stroke: COR.d, "stroke-width": 3 }, man);
      txt(man, 772, 46, "Leitura cresce", { "font-size": "30", fill: COR.titulo });
      var risca = txt(man, 772, 92, "em toda a cidade,", { "font-size": "30", fill: COR.titulo });
      txt(man, 772, 138, "e Centro lidera o aumento", { "font-size": "28", fill: COR.titulo });
      var traco = el("line", { x1: 768, y1: 82, x2: 768, y2: 82, stroke: COR.forte, "stroke-width": 6, "stroke-linecap": "round" }, svg);
      var queda = el("g", {}, svg);
      var xv = gr[2].x;
      el("rect", { x: xv - 12, y: BASE - 1500 * ESC - 20, width: 166, height: 1500 * ESC + 20, rx: 14, fill: "none", stroke: COR.forte, "stroke-width": 5, "stroke-dasharray": "10 8" }, queda);
      txt(queda, xv + 71, BASE - 760 * ESC - 120, "−40", { "text-anchor": "middle", "font-size": "40", fill: COR.forte });
      var n1 = el("g", {}, svg);
      txt(n1, 760, 250, "Centro: +300", { "font-size": "28", fill: COR.carvao });
      txt(n1, 760, 286, "(cresceu 25%)", { "font-size": "26", "font-weight": "600", fill: COR.carvao });
      var n2 = el("g", {}, svg);
      txt(n2, 760, 350, "Morro Alto: +200", { "font-size": "28", fill: COR.carvao });
      txt(n2, 760, 386, "(dobrou: +100%)", { "font-size": "26", "font-weight": "600", fill: COR.carvao });
      var n3 = el("g", {}, svg);
      txt(n3, 760, 460, "Mais leitores ou", { "font-size": "27", fill: COR.forte });
      txt(n3, 760, 496, "mais em proporção?", { "font-size": "27", fill: COR.forte });
      txt(n3, 760, 532, "Diga qual comparação.", { "font-size": "27", fill: COR.forte });
      return { gr: gr, man: man, risca: risca, traco: traco, queda: queda, n1: n1, n2: n2, n3: n3 };
    }
    function desenha(e, t) {
      e.gr.forEach(function (g, i) {
        var a = faixa(t, 0.2 + i * 0.4, 1.4 + i * 0.4);
        var h1 = g.d[1] * ESC * a, h2 = g.d[2] * ESC * a;
        g.r1.setAttribute("y", (BASE - h1).toFixed(1)); g.r1.setAttribute("height", h1.toFixed(1));
        g.r2.setAttribute("y", (BASE - h2).toFixed(1)); g.r2.setAttribute("height", h2.toFixed(1));
        g.v1.setAttribute("y", (BASE - h1 - 10).toFixed(1)); g.v2.setAttribute("y", (BASE - h2 - 10).toFixed(1));
        op(g.v1, faixa(t, 1.2 + i * 0.4, 1.6 + i * 0.4)); op(g.v2, faixa(t, 1.2 + i * 0.4, 1.6 + i * 0.4));
      });
      op(e.man, faixa(t, 2.6, 3.1));
      op(e.queda, faixa(t, 3.6, 4.1));
      var l = 270;
      try { l = e.risca.getComputedTextLength() || 270; } catch (err) { l = 270; }
      var a = faixa(t, 4.3, 4.9);
      e.traco.setAttribute("x2", (768 + (l + 8) * a).toFixed(1));
      op(e.traco, a > 0.01 ? 1 : 0);
      op(e.n1, faixa(t, 5.3, 5.8));
      op(e.n2, faixa(t, 5.9, 6.4));
      op(e.n3, faixa(t, 6.6, 7.1));
    }
    laco("gt-dado", monta, desenha, 7.3);
  })();

  /* ---------- 7. O meme do copo ---------- */
  (function () {
    var W = 1160, H = 560;
    function pessoa(pai, x, braco) {
      var g = el("g", {}, pai);
      el("circle", { cx: x, cy: 250, r: 44, fill: COR.branco, stroke: COR.carvao, "stroke-width": 5 }, g);
      el("circle", { cx: x - 15, cy: 244, r: 4, fill: COR.carvao }, g);
      el("circle", { cx: x + 15, cy: 244, r: 4, fill: COR.carvao }, g);
      el("path", { d: braco === "feliz" ? "M" + (x - 18) + " 266 q18 14 36 0" : "M" + (x - 18) + " 270 h36", fill: "none", stroke: COR.carvao, "stroke-width": 4, "stroke-linecap": "round" }, g);
      el("path", { d: "M" + x + " 294 v110 M" + x + " 404 l-40 70 M" + x + " 404 l40 70", fill: "none", stroke: COR.carvao, "stroke-width": 6, "stroke-linecap": "round" }, g);
      if (braco === "feliz") el("path", { d: "M" + x + " 330 l-56 34 M" + x + " 330 l52 34", fill: "none", stroke: COR.carvao, "stroke-width": 6, "stroke-linecap": "round" }, g);
      else el("path", { d: "M" + x + " 330 l-60 -34 M" + x + " 330 l60 -34", fill: "none", stroke: COR.carvao, "stroke-width": 6, "stroke-linecap": "round" }, g);
      return g;
    }
    function copo() {
      return "M-18 -30 h36 l-6 60 h-24 Z";
    }
    function monta(box) {
      var svg = tela(box, W, H);
      var q1 = el("g", {}, svg);
      el("rect", { x: 10, y: 10, width: 520, height: 530, rx: 8, fill: COR.branco, stroke: COR.carvao, "stroke-width": 5 }, q1);
      el("rect", { x: 12, y: 474, width: 516, height: 64, fill: COR.clara }, q1);
      txt(q1, 270, 70, "Eu no Dia do Meio Ambiente:", { "text-anchor": "middle", "font-size": "28", fill: COR.carvao });
      txt(q1, 270, 108, "precisamos salvar o planeta!", { "text-anchor": "middle", "font-size": "28", fill: COR.carvao });
      pessoa(q1, 250, "feliz");
      el("path", { d: copo(), transform: "translate(320 378)", fill: COR.d, stroke: COR.carvao, "stroke-width": 4, "stroke-linejoin": "round" }, q1);
      var q2 = el("g", {}, svg);
      el("rect", { x: 630, y: 10, width: 520, height: 530, rx: 8, fill: COR.branco, stroke: COR.carvao, "stroke-width": 5 }, q2);
      el("rect", { x: 632, y: 474, width: 516, height: 64, fill: COR.clara }, q2);
      txt(q2, 890, 90, "Eu cinco minutos depois", { "text-anchor": "middle", "font-size": "28", fill: COR.carvao });
      el("path", { d: "M670 410 h170 M670 440 h170 M690 410 v66 M820 410 v66", fill: "none", stroke: COR.forte, "stroke-width": 8 }, q2);
      pessoa(q2, 950, "solto");
      var cp = el("path", { d: copo(), fill: COR.d, stroke: COR.carvao, "stroke-width": 4, "stroke-linejoin": "round" }, q2);
      var choque = el("g", {}, svg);
      el("circle", { cx: 580, cy: 275, r: 40, fill: COR.amarelo, stroke: COR.carvao, "stroke-width": 4 }, choque);
      txt(choque, 580, 292, "≠", { "text-anchor": "middle", "font-size": "48", fill: COR.carvao });
      var rot = el("g", {}, svg);
      el("rect", { x: 405, y: 140, width: 350, height: 54, rx: 27, fill: COR.clara, stroke: COR.d, "stroke-width": 3 }, rot);
      txt(rot, 580, 177, "a fala × o gesto", { "text-anchor": "middle", "font-size": "28", fill: COR.forte });
      return { q1: q1, q2: q2, cp: cp, choque: choque, rot: rot };
    }
    function desenha(e, t) {
      op(e.q1, faixa(t, 0, 0.6));
      var a = faixa(t, 1.0, 2.2);
      op(e.q2, a);
      e.q2.setAttribute("transform", "translate(" + (80 * (1 - a)).toFixed(1) + " 0)");
      /* o copo sai da mão (1010, 300) e cai no chão (1080, 490), girando */
      var c = faixa(t, 2.6, 3.6);
      var x = 1012 + 70 * c, y = 290 + 200 * c * c, r = 100 * c;
      e.cp.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + r.toFixed(1) + ")");
      op(e.choque, faixa(t, 4.0, 4.5));
      op(e.rot, faixa(t, 4.5, 5.0));
    }
    laco("gt-meme", monta, desenha, 5.2);
  })();
})();
