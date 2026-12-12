/* Animações do Português do PISM I: Estilística (Semântica e estilística, 6.2). Prefixo es-.
   Em Português, a "figura que se move" mostra o conteúdo: a fala do outro que muda de forma quando passa para a
   voz de quem conta, as duas vozes que se misturam no indireto livre, o tempo verbal que põe o fato na linha do tempo.
   Regra: só se movem na tela aberta e depois que a figura aparece; ao sair, o motor chama zera.
   Cada figura se monta uma vez e fica parada no quadro final (nada de piscar em laço).
   Com prefers-reduced-motion, cada figura aparece direto no quadro final.
   - es-marca: (cópia da gn-marca do Português do IF) elementos com data-marca="1", "2"... acendem em ordem
       (marca-texto rosa); depois aparecem os com data-surge.
   - es-troca: a transposição, uma troca de cada vez (base: pc-troca do IF e a animação lpdiscurso do Portal).
       Cada span com data-troca="texto novo" (e data-ordem="k"; sem ela, vale a ordem do arquivo) acende, é riscado
       e dá lugar ao texto novo, em rosa (texto novo vazio: a palavra some, como o "eu" no indireto). Junto com a troca k aparecem os elementos com data-rotulo="k" (o nome da
       mudança). Depois de todas, aparecem os data-surge.
   - es-vozes: as duas vozes do indireto livre. Os spans com data-voz="n" (narrador) ganham o fundo lilás; depois os
       com data-voz="p" (personagem) ganham o rosa, no meio da mesma narração; por fim aparecem os data-surge.
   - es-linha: os tempos do passado numa linha do tempo. O imperfeito ("lia") é uma faixa que se estende (o cenário,
       a ação em curso); o perfeito ("tocou") cai como um ponto que a interrompe; depois o mais-que-perfeito
       ("tinha partido") aparece antes de outro passado ("cheguei"), com a seta que volta no tempo. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#E8408A", forte: "#CC2A72", escura: "#4A0F2B", clara: "#FFE8F1", media: "#F7B8D2",
              roxo: "#6551D1", titulo: "#3F2FA0", lilas: "#F1EEFD", lilas2: "#DCD5F7", linha: "#BFB6E6", amarelo: "#FFD10C",
              carvao: "#292B2C", cinza: "#5E5A70", branco: "#FFFFFF" };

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
  function surgem(box) {
    var s = [].slice.call(box.querySelectorAll("[data-surge]"));
    s.forEach(function (x) { x.style.transition = "none"; });
    return s;
  }
  function mostraSurgem(lista, t, t1) {
    lista.forEach(function (s, i) {
      var a = faixa(t, t1 + i * 0.7, t1 + i * 0.7 + 0.7);
      s.style.opacity = a.toFixed(3);
      s.style.transform = "translateY(" + (12 * (1 - a)).toFixed(1) + "px)";
    });
  }

  /* Fábrica: monta(box) devolve o estado (com fim = duração); desenha(estado, t em segundos). */
  function laco(nome, monta, desenha) {
    window.QuarksAnimacoes[nome] = {
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 999); },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 999); },
      roda: function (box) {
        var e = box._estado = monta(box);
        if (reduz()) { desenha(e, 999); return; }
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

  /* ---------- 1. Marca-texto (cópia da gn-marca) ---------- */
  (function () {
    var PASSO = 1.1;
    laco("es-marca", function (box) {
      var marcas = [].slice.call(box.querySelectorAll("[data-marca]"));
      var n = 0;
      marcas.forEach(function (m) {
        n = Math.max(n, +m.getAttribute("data-marca"));
        m.style.borderRadius = "8px"; m.style.padding = "0 4px"; m.style.transition = "none";
      });
      var s = surgem(box);
      return { marcas: marcas, surgem: s, n: n, fim: n * PASSO + 0.2 + s.length * 0.7 + 0.8 };
    }, function (e, t) {
      e.marcas.forEach(function (m) {
        var k = +m.getAttribute("data-marca");
        var a = faixa(t, (k - 1) * PASSO, (k - 1) * PASSO + 0.6);
        m.style.backgroundColor = "rgba(247,184,210," + (0.95 * a).toFixed(3) + ")";
        m.style.boxShadow = a > 0 ? "0 3px 0 0 rgba(204,42,114," + (0.9 * a).toFixed(3) + ")" : "none";
      });
      mostraSurgem(e.surgem, t, e.n * PASSO + 0.2);
    });
  })();

  /* ---------- 2. A transposição: uma troca de cada vez ---------- */
  (function () {
    var PASSO = 1.7;
    laco("es-troca", function (box) {
      var trocas = [].slice.call(box.querySelectorAll("[data-troca]")).map(function (s, i) {
        if (s._velho === undefined) s._velho = s.innerHTML;
        s.style.borderRadius = "8px"; s.style.padding = "0 4px"; s.style.transition = "none";
        return { s: s, k: +(s.getAttribute("data-ordem") || (i + 1)) };
      });
      var rotulos = [].slice.call(box.querySelectorAll("[data-rotulo]"));
      rotulos.forEach(function (r) { r.style.transition = "none"; });
      var n = trocas.reduce(function (m, x) { return Math.max(m, x.k); }, 0);
      var s = surgem(box);
      return { trocas: trocas, rotulos: rotulos, surgem: s, n: n, fim: 0.4 + n * PASSO + 0.3 + s.length * 0.7 + 0.6 };
    }, function (e, t) {
      e.trocas.forEach(function (x) {
        var t0 = 0.4 + (x.k - 1) * PASSO;
        var acende = faixa(t, t0, t0 + 0.4), risca = faixa(t, t0 + 0.5, t0 + 0.8);
        var novo = t >= t0 + 0.9, entra = faixa(t, t0 + 0.9, t0 + 1.4);
        var s = x.s;
        if (!novo) {
          if (s.innerHTML !== s._velho) s.innerHTML = s._velho;
          s.style.padding = s._velho ? "0 4px" : "0";
          s.style.color = "";
          s.style.textDecoration = risca > 0.5 ? "line-through" : "none";
          s.style.textDecorationColor = COR.forte;
          s.style.opacity = (1 - 0.5 * risca).toFixed(3);
          s.style.backgroundColor = "rgba(247,184,210," + (0.9 * acende).toFixed(3) + ")";
          s.style.boxShadow = "none";
        } else {
          var nv = s.getAttribute("data-troca");
          if (s.innerHTML !== nv) s.innerHTML = nv;
          s.style.padding = nv ? "0 4px" : "0";
          if (!nv) entra = 0;
          s.style.textDecoration = "none";
          s.style.opacity = (0.3 + 0.7 * entra).toFixed(3);
          s.style.color = COR.escura;
          s.style.backgroundColor = "rgba(255,232,241," + entra.toFixed(3) + ")";
          s.style.boxShadow = "0 3px 0 0 rgba(204,42,114," + (0.9 * entra).toFixed(3) + ")";
        }
      });
      e.rotulos.forEach(function (r) {
        var k = +r.getAttribute("data-rotulo");
        var a = faixa(t, 0.4 + (k - 1) * PASSO + 0.9, 0.4 + (k - 1) * PASSO + 1.4);
        r.style.opacity = a.toFixed(3);
        r.style.transform = "translateY(" + (10 * (1 - a)).toFixed(1) + "px)";
      });
      mostraSurgem(e.surgem, t, 0.4 + e.n * PASSO + 0.3);
    });
  })();

  /* ---------- 3. As duas vozes do indireto livre ---------- */
  (function () {
    laco("es-vozes", function (box) {
      var vozes = [].slice.call(box.querySelectorAll("[data-voz]"));
      vozes.forEach(function (v) { v.style.borderRadius = "8px"; v.style.padding = "0 4px"; v.style.transition = "none";
        v.style.webkitBoxDecorationBreak = "clone"; v.style.boxDecorationBreak = "clone"; });
      var s = surgem(box);
      return { vozes: vozes, surgem: s, fim: 3.4 + s.length * 0.7 + 0.6 };
    }, function (e, t) {
      var n = faixa(t, 0.4, 1.2), p = faixa(t, 1.8, 2.8);
      e.vozes.forEach(function (v) {
        if (v.getAttribute("data-voz") === "n") {
          v.style.backgroundColor = "rgba(220,213,247," + (0.9 * n).toFixed(3) + ")";
          v.style.boxShadow = n > 0 ? "0 3px 0 0 rgba(101,81,209," + (0.7 * n).toFixed(3) + ")" : "none";
        } else {
          v.style.backgroundColor = "rgba(247,184,210," + (0.95 * p).toFixed(3) + ")";
          v.style.boxShadow = p > 0 ? "0 3px 0 0 rgba(204,42,114," + (0.9 * p).toFixed(3) + ")" : "none";
        }
      });
      mostraSurgem(e.surgem, t, 3.2);
    });
  })();

  /* ---------- 4. Os tempos do passado na linha do tempo ---------- */
  (function () {
    var W = 1240, H = 560, Y1 = 170, Y2 = 440, X0 = 40, X1 = 1200, AGORA = 1150;
    function eixo(svg, y) {
      el("line", { x1: X0, y1: y, x2: X1 - 14, y2: y, stroke: COR.linha, "stroke-width": 5 }, svg);
      el("path", { d: "M" + X1 + " " + y + " l-24 -14 v28 z", fill: COR.linha }, svg);
      el("line", { x1: AGORA, y1: y - 16, x2: AGORA, y2: y + 16, stroke: COR.titulo, "stroke-width": 5 }, svg);
      txt(svg, AGORA, y + 50, "agora", { "text-anchor": "middle", "font-size": "24", fill: COR.cinza, "font-weight": "700" });
    }
    laco("es-linha", function (box) {
      var svg = tela(box, W, H);
      eixo(svg, Y1);
      /* 1. imperfeito × perfeito */
      var fx0 = 120, fx1 = 860, fp = 600;
      var faixaR = el("rect", { x: fx0, y: Y1 - 26, width: 0, height: 52, rx: 26, fill: COR.lilas2, stroke: COR.roxo, "stroke-width": 3 }, svg);
      var rLia = txt(svg, fx0 + 20, Y1 - 46, "Ela lia… (imperfeito: o cenário, em curso)", { "font-size": "27", fill: COR.titulo });
      var ponto = el("g", {}, svg);
      el("circle", { cx: fp, cy: Y1, r: 22, fill: COR.d, stroke: COR.branco, "stroke-width": 5 }, ponto);
      txt(ponto, fp, Y1 + 66, "…quando o telefone tocou (perfeito: o fato pontual)", { "text-anchor": "middle", "font-size": "27", fill: COR.forte });
      var corte = el("rect", { x: fp + 24, y: Y1 - 28, width: fx1 - fp - 22, height: 56, rx: 26, fill: "#FFFFFF", opacity: 0 }, svg);
      /* 2. mais-que-perfeito */
      var g2 = el("g", { opacity: 0 }, svg);
      eixo(g2, Y2);
      var pa = 380, pb = 860;
      el("circle", { cx: pb, cy: Y2, r: 20, fill: COR.roxo, stroke: COR.branco, "stroke-width": 5 }, g2);
      txt(g2, pb, Y2 - 62, "Quando cheguei (perfeito)", { "text-anchor": "middle", "font-size": "27", fill: COR.titulo });
      var pmq = el("g", { opacity: 0 }, svg);
      el("circle", { cx: pa, cy: Y2, r: 20, fill: COR.d, stroke: COR.branco, "stroke-width": 5 }, pmq);
      txt(pmq, pa, Y2 - 62, "o ônibus já tinha partido", { "text-anchor": "middle", "font-size": "27", fill: COR.forte });
      txt(pmq, pa, Y2 + 62, "(mais-que-perfeito: antes do outro passado)", { "text-anchor": "middle", "font-size": "25", fill: COR.forte, "font-weight": "700" });
      var volta = el("path", { d: "M" + (pb - 30) + " " + (Y2 - 4) + " Q" + ((pa + pb) / 2) + " " + (Y2 - 90) + " " + (pa + 32) + " " + (Y2 - 6), fill: "none", stroke: COR.forte, "stroke-width": 5, "stroke-linecap": "round", opacity: 0 }, svg);
      var ponta = el("path", { d: "M" + (pa + 30) + " " + (Y2 - 8) + " l20 -16 M" + (pa + 30) + " " + (Y2 - 8) + " l26 4", fill: "none", stroke: COR.forte, "stroke-width": 5, "stroke-linecap": "round", opacity: 0 }, svg);
      var tam = volta.getTotalLength ? volta.getTotalLength() : 520;
      volta.setAttribute("stroke-dasharray", tam);
      return { faixaR: faixaR, rLia: rLia, ponto: ponto, corte: corte, g2: g2, pmq: pmq, volta: volta, ponta: ponta, tam: tam, fx0: fx0, fx1: fx1, fp: fp, fim: 7.2 };
    }, function (e, t) {
      var a = faixa(t, 0.3, 2.0);
      e.faixaR.setAttribute("width", ((e.fx1 - e.fx0) * a).toFixed(1));
      e.rLia.setAttribute("opacity", faixa(t, 0.3, 0.9).toFixed(3));
      var b = faixa(t, 2.2, 2.8);
      e.ponto.setAttribute("opacity", b.toFixed(3));
      e.ponto.setAttribute("transform", "translate(0 " + (-50 * (1 - b)).toFixed(1) + ")");
      /* a parte da faixa depois do telefone fica clara: a leitura foi interrompida */
      e.corte.setAttribute("opacity", (0.75 * faixa(t, 3.0, 3.6)).toFixed(3));
      e.g2.setAttribute("opacity", faixa(t, 4.0, 4.6).toFixed(3));
      var c = faixa(t, 4.9, 5.9);
      e.volta.setAttribute("opacity", c > 0.01 ? "1" : "0");
      e.volta.setAttribute("stroke-dashoffset", (e.tam * (1 - c)).toFixed(1));
      e.pmq.setAttribute("opacity", faixa(t, 5.7, 6.3).toFixed(3));
      e.ponta.setAttribute("opacity", faixa(t, 5.7, 5.9).toFixed(3));
    });
  })();
})();
