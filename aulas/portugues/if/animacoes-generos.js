/* Animações de Português do IF: Gênero, suporte e contexto (2.2 Tipos textuais, 2.3 Funções da linguagem,
   2.4 Texto e contexto) e Relação entre textos (3.1 Intertextualidade). Prefixo gn-.
   Em Português, a "figura que se move" mostra o conteúdo: palavras que acendem como pistas, a curva do enredo
   que se desenha, o elemento da comunicação que fica em destaque, a mesma frase que muda de lugar e de sentido.
   Regra: só se movem na tela aberta e depois que a figura aparece; ao sair, o motor chama zera.
   Cada figura se monta uma vez e fica parada no quadro final (nada de piscar em laço).
   Com prefers-reduced-motion, cada figura aparece direto no quadro final.
   - gn-marca: cópia da lt-marca (animacoes-leitura.js). Elementos com data-marca="1", "2"... acendem em ordem
       (marca-texto rosa); depois aparecem os com data-surge.
   - gn-enredo: a curva do enredo (situação inicial, conflito gerador, clímax, desfecho) se desenha da esquerda para
       a direita; os rótulos entram quando a linha chega a cada ponto, com o exemplo da Joana embaixo.
   - gn-funcoes: os seis elementos da comunicação; o destaque (anel rosa) passa por cada um enquanto o nome da função
       correspondente aparece ao lado. Termina com os seis acesos.
   - gn-contexto: a mesma frase "Aqui você encontra de tudo." aparece primeiro na placa do mercadinho (propaganda)
       e depois desliza para a legenda da foto do terreno com lixo (crítica). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#E8408A", forte: "#CC2A72", escura: "#4A0F2B", clara: "#FFE8F1", media: "#F7B8D2",
              roxo: "#6551D1", titulo: "#3F2FA0", lilas: "#F1EEFD", linha: "#BFB6E6", amarelo: "#FFD10C",
              carvao: "#292B2C", cinza: "#5E5A70", verde: "#1F9D62", marrom: "#8B5E3C", branco: "#FFFFFF" };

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

  /* ---------- 1. Marca-texto (cópia da lt-marca) ---------- */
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
    window.QuarksAnimacoes["gn-marca"] = {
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

  /* ---------- 2. A curva do enredo ---------- */
  (function () {
    var W = 1100, H = 470;
    var P = [ { x: 60, y: 330 }, { x: 330, y: 330 }, { x: 760, y: 130 }, { x: 1040, y: 330 } ];
    var ROT = [
      { t: "Situação inicial", s: "Joana treina todo dia", dx: -20, dy: -84 },
      { t: "Conflito gerador", s: "torce o tornozelo", dx: 0, dy: 50 },
      { t: "Clímax", s: "corre mesmo com dor", dx: 0, dy: -70 },
      { t: "Desfecho", s: "chega em último, aplaudida", dx: -60, dy: 50 }
    ];
    function monta(box) {
      var svg = tela(box, W, H);
      el("line", { x1: 40, y1: 330, x2: W - 30, y2: 330, stroke: COR.linha, "stroke-width": 3, "stroke-dasharray": "8 10" }, svg);
      var d = "M" + P[0].x + " " + P[0].y + " L" + P[1].x + " " + P[1].y + " Q" + 560 + " " + 100 + " " + P[2].x + " " + P[2].y + " Q" + 900 + " " + 240 + " " + P[3].x + " " + P[3].y;
      var linha = el("path", { d: d, fill: "none", stroke: COR.d, "stroke-width": 9, "stroke-linecap": "round", "stroke-linejoin": "round" }, svg);
      var tam = linha.getTotalLength ? linha.getTotalLength() : 1400;
      linha.setAttribute("stroke-dasharray", tam);
      var pontos = [], rots = [];
      P.forEach(function (p, i) {
        var g = el("g", {}, svg);
        el("circle", { cx: p.x, cy: p.y, r: 16, fill: i === 1 ? COR.amarelo : COR.branco, stroke: COR.forte, "stroke-width": 6 }, g);
        pontos.push(g);
        var r = el("g", {}, svg);
        var ax = p.x + ROT[i].dx, ay = p.y + ROT[i].dy;
        txt(r, ax, ay, ROT[i].t, { "text-anchor": i === 0 ? "start" : (i === 3 ? "end" : "middle"), "font-size": "30" });
        txt(r, ax, ay + 34, ROT[i].s, { "text-anchor": i === 0 ? "start" : (i === 3 ? "end" : "middle"), "font-size": "24", "font-weight": "600", fill: COR.cinza });
        rots.push(r);
      });
      /* posições dos pontos ao longo da linha (fração do comprimento) */
      var frac = [0, 0.2, 0.62, 1];
      return { linha: linha, tam: tam, pontos: pontos, rots: rots, frac: frac };
    }
    function desenha(e, t) {
      var a = faixa(t, 0.3, 4.3);
      e.linha.setAttribute("stroke-dashoffset", (e.tam * (1 - a)).toFixed(1));
      e.frac.forEach(function (f, i) {
        var b = a >= f - 0.001 ? faixa(t, 0.3 + 4 * f, 0.3 + 4 * f + 0.5) : 0;
        e.pontos[i].setAttribute("opacity", b.toFixed(3));
        e.rots[i].setAttribute("opacity", b.toFixed(3));
      });
    }
    laco("gn-enredo", monta, desenha, 5.2);
  })();

  /* ---------- 3. Os seis elementos e as seis funções ---------- */
  (function () {
    var W = 1100, H = 570;
    var EL = [
      { n: "Referente", f: "Referencial", x: 550, y: 70 },
      { n: "Emissor", f: "Emotiva", x: 130, y: 260 },
      { n: "Mensagem", f: "Poética", x: 550, y: 260 },
      { n: "Receptor", f: "Conativa", x: 970, y: 260 },
      { n: "Canal", f: "Fática", x: 550, y: 420 },
      { n: "Código", f: "Metalinguística", x: 550, y: 520 }
    ];
    var ORDEM = [2, 0, 1, 3, 4, 5]; /* a ordem do quadro: poética no centro primeiro? não: a ordem da apostila */
    ORDEM = [0, 1, 3, 4, 5, 2]; /* referencial, emotiva, conativa, fática, metalinguística, poética */
    function monta(box) {
      var svg = tela(box, W, H);
      el("line", { x1: 230, y1: 260, x2: 440, y2: 260, stroke: COR.linha, "stroke-width": 5 }, svg);
      el("line", { x1: 660, y1: 260, x2: 870, y2: 260, stroke: COR.linha, "stroke-width": 5 }, svg);
      el("path", { d: "M440 260 l-18 -11 v22 z M870 260 l-18 -11 v22 z", fill: COR.linha }, svg);
      var nos = [];
      EL.forEach(function (o, i) {
        var g = el("g", {}, svg);
        var w = o.n.length * 17 + 60;
        var anel = el("rect", { x: o.x - w / 2 - 8, y: o.y - 38, width: w + 16, height: 76, rx: 38, fill: "none", stroke: COR.d, "stroke-width": 6, opacity: 0 }, g);
        el("rect", { x: o.x - w / 2, y: o.y - 30, width: w, height: 60, rx: 30, fill: COR.branco, stroke: COR.linha, "stroke-width": 3 }, g);
        txt(g, o.x, o.y + 10, o.n, { "text-anchor": "middle", "font-size": "28" });
        var baixo = (i === 1 || i === 2 || i === 3);
        var fx = baixo ? o.x : o.x + w / 2 + 24;
        var fy = baixo ? o.y + 70 : o.y + 10;
        var fa = baixo ? "middle" : "start";
        var fn = txt(g, fx, fy, "→ " + o.f, { "text-anchor": fa, "font-size": "26", fill: COR.forte, opacity: 0 });
        if (baixo) fn.textContent = o.f;
        nos.push({ anel: anel, fn: fn });
      });
      return { nos: nos };
    }
    function desenha(e, t) {
      ORDEM.forEach(function (i, k) {
        var a = faixa(t, 0.4 + k * 1.1, 0.9 + k * 1.1);
        var fora = k < ORDEM.length - 1 ? faixa(t, 1.3 + k * 1.1, 1.6 + k * 1.1) : 0;
        var fimTodos = faixa(t, 0.4 + ORDEM.length * 1.1, 0.9 + ORDEM.length * 1.1);
        e.nos[i].anel.setAttribute("opacity", Math.max(a * (1 - fora), fimTodos * 0.55).toFixed(3));
        e.nos[i].fn.setAttribute("opacity", a.toFixed(3));
      });
    }
    laco("gn-funcoes", monta, desenha, 0.9 + ORDEM.length * 1.1 + 0.4);
  })();

  /* ---------- 4. A mesma frase em dois lugares ---------- */
  (function () {
    var W = 1160, H = 470;
    function monta(box) {
      var svg = tela(box, W, H);
      /* mercadinho */
      var m = el("g", {}, svg);
      el("rect", { x: 30, y: 150, width: 460, height: 260, rx: 16, fill: "#FFF4C2", stroke: COR.marrom, "stroke-width": 4 }, m);
      el("rect", { x: 200, y: 280, width: 120, height: 130, rx: 8, fill: COR.branco, stroke: COR.marrom, "stroke-width": 4 }, m);
      el("rect", { x: 60, y: 260, width: 110, height: 80, rx: 8, fill: "#DFF3FA", stroke: COR.marrom, "stroke-width": 3 }, m);
      el("rect", { x: 350, y: 260, width: 110, height: 80, rx: 8, fill: "#DFF3FA", stroke: COR.marrom, "stroke-width": 3 }, m);
      el("path", { d: "M20 150 L80 100 L440 100 L500 150 Z", fill: COR.d, stroke: COR.forte, "stroke-width": 3 }, m);
      txt(m, 260, 136, "MERCADINHO", { "text-anchor": "middle", fill: COR.branco, "font-size": "26" });
      txt(m, 260, 450, "Placa na porta: propaganda", { "text-anchor": "middle", "font-size": "24", fill: COR.cinza, "font-weight": "700" });
      /* terreno com lixo (foto postada) */
      var f = el("g", {}, svg);
      el("rect", { x: 660, y: 100, width: 470, height: 310, rx: 16, fill: COR.branco, stroke: COR.linha, "stroke-width": 4 }, f);
      el("rect", { x: 680, y: 120, width: 430, height: 210, rx: 10, fill: "#E7E2D6" }, f);
      el("path", { d: "M700 320 q40 -50 80 -10 q30 -60 90 -5 q40 -40 80 0 q50 -50 110 5 L1090 320 Z", fill: "#B9AD93" }, f);
      el("rect", { x: 760, y: 250, width: 60, height: 40, rx: 6, fill: "#7C8A99", transform: "rotate(-12 790 270)" }, f);
      el("circle", { cx: 900, cy: 275, r: 22, fill: "#5E5A70" }, f);
      el("rect", { x: 980, y: 255, width: 70, height: 30, rx: 6, fill: "#A6544C", transform: "rotate(10 1015 270)" }, f);
      el("path", { d: "M850 300 l20 -30 l18 30 z", fill: "#6B8E5A" }, f);
      txt(f, 895, 450, "Legenda da foto: crítica", { "text-anchor": "middle", "font-size": "24", fill: COR.cinza, "font-weight": "700" });
      /* a frase */
      var frase = el("g", {}, svg);
      el("rect", { x: -200, y: -32, width: 400, height: 64, rx: 14, fill: COR.clara, stroke: COR.d, "stroke-width": 4 }, frase);
      txt(frase, 0, 10, "“Aqui você encontra de tudo.”", { "text-anchor": "middle", "font-size": "27", fill: COR.escura });
      var fica = el("g", {}, svg);
      el("rect", { x: 60, y: 178, width: 400, height: 64, rx: 14, fill: COR.clara, stroke: COR.d, "stroke-width": 4 }, fica);
      txt(fica, 260, 220, "“Aqui você encontra de tudo.”", { "text-anchor": "middle", "font-size": "27", fill: COR.escura });
      var seta = el("path", { d: "M520 230 C 570 200, 600 200, 640 230", fill: "none", stroke: COR.forte, "stroke-width": 5, "stroke-dasharray": "10 10", opacity: 0 }, svg);
      return { m: m, f: f, frase: frase, seta: seta, fica: fica };
    }
    function desenha(e, t) {
      var a = faixa(t, 0.2, 1.0);
      e.m.setAttribute("opacity", a.toFixed(3));
      var b = faixa(t, 1.2, 1.8);
      /* a frase aparece na placa e depois vai para a legenda da foto */
      var ida = faixa(t, 2.6, 4.0);
      var x = 260 + (895 - 260) * ida, y = 210 + (360 - 210) * ida;
      e.frase.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")");
      e.frase.setAttribute("opacity", b.toFixed(3));
      e.seta.setAttribute("opacity", (faixa(t, 2.2, 2.6) * (1 - faixa(t, 4.0, 4.4))).toFixed(3));
      e.f.setAttribute("opacity", faixa(t, 2.0, 2.8).toFixed(3));
      e.fica.setAttribute("opacity", faixa(t, 3.6, 4.2).toFixed(3));
    }
    laco("gn-contexto", monta, desenha, 4.6);
  })();
})();
