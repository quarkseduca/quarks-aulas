/* Animações de Literatura do PISM I: Romantismo, Poesia romântica (Castro Alves e a escravidão).
   Em Literatura, a figura que se move mostra uma relação do texto (o tom que muda, para quem o poeta fala); nunca é enfeite.
   Regra: só se movem na tela aberta e depois que a figura aparece; ao sair da tela, o motor chama zera.
   Cada figura se monta uma vez e fica parada no quadro final (nada de piscar em laço).
   Com prefers-reduced-motion, cada figura aparece direto no quadro final.
   Cores da Literatura escritas aqui (#D62839 e tons); o marca-texto é creme, para não parecer o vermelho de "errado".
   Nomes com o prefixo ro- para não colidir com as outras animações.
   - ro-marca: anima um trecho de HTML já escrito na tela. Os elementos com data-marca="1", "2"... acendem em ordem
       (marca-texto creme); depois aparecem os com data-surge.
   - ro-tom: a linha de tom de "O navio negreiro". Ela corre alta e ondulada na parte I (o encanto com o mar),
       despenca na parte IV (o horror do porão) e segue embaixo, em ziguezague, nas partes V (a pergunta a Deus e ao mar)
       e VI (a bandeira do Brasil no navio). Um ponto percorre a linha, e o verso-pista de cada parte aparece quando ele passa.
   - ro-apostrofe: o eu lírico no centro e quatro setas que saem dele, uma de cada vez, para quem ele chama em
       "O navio negreiro": Deus, o mar, os astros e a tempestade, a bandeira. */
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
    window.QuarksAnimacoes["ro-marca"] = {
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


  /* ---------- 2. A linha de tom de "O navio negreiro" ---------- */
  (function () {
    var W = 1760, H = 440, ALTO = 96, BAIXO = 332;
    var D = "M40 " + ALTO + " C 120 60, 200 132, 280 " + ALTO + " S 440 60, 560 " + ALTO +
            " C 610 116, 650 300, 720 " + BAIXO + " L 1000 " + BAIXO + " L 1090 300 L 1170 350 L 1250 296 L 1330 352 L 1420 " + BAIXO +
            " L 1500 300 L 1590 356 L 1680 306 L 1730 330";
    var PARTES = [
      { x: 250, y: 140, p: "I · o mar", v: "“’Stamos em pleno mar...”", cor: "#3F2FA0" },
      { x: 860, y: 176, p: "IV · o porão", v: "“Era um sonho dantesco...”", cor: "#B81D2D" },
      { x: 1225, y: 176, p: "V · Deus e o mar", v: "“Senhor Deus dos desgraçados!”", cor: "#B81D2D" },
      { x: 1585, y: 176, p: "VI · a bandeira", v: "“Auriverde pendão...”", cor: "#4D0F17" }
    ];
    function monta(box) {
      var s = tela(box, W, H), e = { s: s };
      txt(s, 600, 52, "encanto", { "font-size": 26, fill: COR.titulo, "font-weight": "800" });
      txt(s, 740, 400, "horror e revolta", { "font-size": 26, fill: COR.forte, "font-weight": "800" });
      e.linha = el("path", { d: D, fill: "none", stroke: COR.carvao, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, s);
      e.L = e.linha.getTotalLength();
      e.linha.setAttribute("stroke-dasharray", e.L.toFixed(1));
      e.ponto = el("circle", { r: 14, fill: COR.d, stroke: COR.branco, "stroke-width": 4 }, s);
      e.cx = PARTES.map(function (q) {
        var g = el("g", {}, s);
        el("rect", { x: q.x - 175, y: q.y, width: 350, height: 84, rx: 16, fill: COR.branco, stroke: q.cor, "stroke-width": 3 }, g);
        txt(g, q.x, q.y + 34, q.p, { "font-size": 24, fill: q.cor, "text-anchor": "middle" });
        txt(g, q.x, q.y + 68, q.v, { "font-size": 22, fill: COR.carvao, "text-anchor": "middle", "font-weight": "600" });
        return g;
      });
      e.pontos = [];
      for (var k = 0; k <= 200; k++) { var p = e.linha.getPointAtLength(e.L * k / 200); e.pontos.push(p.x); }
      return e;
    }
    function desenha(e, t) {
      var a = faixa(t, 0.2, 5.4);
      e.linha.setAttribute("stroke-dashoffset", (e.L * (1 - a)).toFixed(1));
      var p = e.linha.getPointAtLength(e.L * a);
      e.ponto.setAttribute("cx", p.x.toFixed(1));
      e.ponto.setAttribute("cy", p.y.toFixed(1));
      e.cx.forEach(function (g, i) {
        var lim = PARTES[i].x - 150;
        var k = p.x >= lim ? Math.min(1, (p.x - lim) / 120) : 0;
        if (t >= 5.4) k = 1;
        op(g, k);
      });
    }
    laco("ro-tom", monta, desenha, 5.6);
  })();

  /* ---------- 3. Apóstrofes: para quem o poeta fala ---------- */
  (function () {
    var W = 1760, H = 460, CX = 880, CY = 230;
    var ALVOS = [
      { x: 260, y: 70, p: "Deus (parte V)", v: "“Senhor Deus dos desgraçados!”" },
      { x: 1500, y: 70, p: "os astros (parte V)", v: "“Astros! noites! tempestades!”" },
      { x: 260, y: 390, p: "o mar (parte V)", v: "“Ó mar, por que não apagas...”" },
      { x: 1500, y: 390, p: "a bandeira (parte VI)", v: "“Auriverde pendão de minha terra”" }
    ];
    function monta(box) {
      var s = tela(box, W, H), e = { s: s, setas: [], caixas: [] };
      ALVOS.forEach(function (q) {
        var dx = q.x - CX, dy = q.y - CY, n = Math.sqrt(dx * dx + dy * dy);
        var x0 = CX + dx / n * 86, y0 = CY + dy / n * 86;
        var x1 = q.x - dx / n * (Math.abs(dx) > 0 ? 250 : 0) * Math.abs(dx / n) - (dx / n) * 0, y1 = q.y - dy / n * 60;
        x1 = q.x + (dx > 0 ? -232 : 232); y1 = q.y + (dy > 0 ? -10 : 10);
        var linha = el("line", { x1: x0, y1: y0, x2: x0, y2: y0, stroke: COR.forte, "stroke-width": 5, "stroke-linecap": "round" }, s);
        var ang = Math.atan2(y1 - y0, x1 - x0);
        var ponta = el("path", { d: "M0 0 L-22 -11 L-22 11 Z", fill: COR.forte, transform: "translate(" + x1 + " " + y1 + ") rotate(" + (ang * 180 / Math.PI).toFixed(1) + ")" }, s);
        e.setas.push({ linha: linha, ponta: ponta, x0: x0, y0: y0, x1: x1, y1: y1 });
        var g = el("g", {}, s);
        el("rect", { x: q.x - 230, y: q.y - 50, width: 460, height: 100, rx: 18, fill: COR.branco, stroke: COR.forte, "stroke-width": 3 }, g);
        txt(g, q.x, q.y - 12, q.p, { "font-size": 23, fill: COR.forte, "text-anchor": "middle" });
        txt(g, q.x, q.y + 26, q.v, { "font-size": 24, fill: COR.carvao, "text-anchor": "middle", "font-weight": "600" });
        e.caixas.push(g);
      });
      e.eu = el("g", {}, s);
      el("circle", { cx: CX, cy: CY, r: 82, fill: COR.escura }, e.eu);
      txt(e.eu, CX, CY - 4, "eu", { "font-size": 30, fill: COR.branco, "text-anchor": "middle" });
      txt(e.eu, CX, CY + 30, "lírico", { "font-size": 30, fill: COR.branco, "text-anchor": "middle" });
      return e;
    }
    function desenha(e, t) {
      op(e.eu, faixa(t, 0, 0.5));
      e.setas.forEach(function (sa, i) {
        var a = faixa(t, 0.6 + i * 1.0, 1.3 + i * 1.0);
        sa.linha.setAttribute("x2", (sa.x0 + (sa.x1 - sa.x0) * a).toFixed(1));
        sa.linha.setAttribute("y2", (sa.y0 + (sa.y1 - sa.y0) * a).toFixed(1));
        op(sa.ponta, a >= 0.98 ? 1 : 0);
        op(e.caixas[i], faixa(t, 1.1 + i * 1.0, 1.5 + i * 1.0));
      });
      var k = 1 + 0.05 * Math.sin(Math.PI * Math.min(1, t / 4.6) * 4);
      e.eu.setAttribute("transform", "translate(" + CX + " " + CY + ") scale(" + k.toFixed(3) + ") translate(" + (-CX) + " " + (-CY) + ")");
    }
    laco("ro-apostrofe", monta, desenha, 4.8);
  })();
})();
