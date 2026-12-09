/* Animações de Português do IF: Recursos expressivos (6.2 Figuras de linguagem, 6.3 Ironia e humor,
   6.4 Escolha e ordem das palavras). Em Português, a "figura que se move" é a própria frase:
   a palavra que sai e a frase que se fecha (comparação que vira metáfora, elipse, assíndeto),
   o "só" que muda de lugar e muda o sentido, as letras que se afastam, a gradação que cresce,
   a chuva lá fora enquanto alguém diz "que dia lindo".
   Regra: só se movem na tela aberta; ao sair da tela, o motor chama zera. Cada figura toca uma vez
   e fica parada no quadro final (nada de piscar em laço). Com prefers-reduced-motion, quadro final direto.
   Prefixo fg- em todos os nomes.
   - fg-marca: cópia do lt-marca do piloto. Os elementos data-marca="1", "2"... acendem em ordem (marca-texto
       rosa); depois aparecem os data-surge (a conclusão).
   - fg-tira: numa frase escrita em HTML, os trechos data-sai somem e a frase se fecha sem eles
       (comparação → metáfora, a elipse do "havia", o assíndeto sem o "e"); depois aparecem os data-surge.
   - fg-espaco: a palavra ESPAÇO com as letras se afastando (o recurso visual que reforça o sentido).
   - fg-gradacao: "sorriu, riu, gargalhou": cada verbo entra maior que o anterior, numa escada.
   - fg-so: o "só" que anda pela frase "ela falou" (só ela falou / ela só falou / ela falou só),
       com o sentido de cada posição embaixo. data-modo="pobre": o adjetivo "pobre" troca de lado
       ("o pobre homem" / "o homem pobre").
   - fg-chuva: a janela com a tempestade lá fora e o balão de Rafael: "Que dia lindo para uma caminhada!".
       Depois da chuva, o balão ganha o carimbo "o contrário".  */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#E8408A", forte: "#CC2A72", escura: "#4A0F2B", clara: "#FFE8F1", media: "#F7B8D2",
              roxo: "#6551D1", titulo: "#3F2FA0", lilas: "#F1EEFD", linha: "#BFB6E6", amarelo: "#FFD10C",
              carvao: "#292B2C", cinza: "#5E5A70", agua: "#4BA3C7", nuvem: "#8C88A3", branco: "#FFFFFF" };

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": "800", "font-size": "40", fill: COR.titulo, "text-anchor": "middle" }, at || {}), pai);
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

  /* Fábrica: monta(box) devolve o estado; desenha(estado, t em segundos); fim = instante mostrado parado.
     O quadro final aparece em inicia e em zera (a tela fechada mostra a figura pronta). */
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

  /* ---------- fg-marca: pistas que acendem (cópia do lt-marca) ---------- */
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
    registra("fg-marca", monta, desenha, function (e) { return e.n * PASSO + 0.2 + e.surgem.length * 0.7 + 0.8; });
  })();

  /* ---------- fg-tira: o trecho sai e a frase se fecha ---------- */
  (function () {
    function monta(box) {
      var sai = [].slice.call(box.querySelectorAll("[data-sai]"));
      var surgem = [].slice.call(box.querySelectorAll("[data-surge]"));
      sai.forEach(function (s) {
        s.style.display = "inline-block";
        s.style.whiteSpace = "pre";
        s.style.overflow = "hidden";
        s.style.verticalAlign = "bottom";
        s.style.maxWidth = "none";
        s.style.transition = "none";
        s._w = s.getBoundingClientRect().width || 300;
        s.style.color = COR.forte;
        s.style.textDecoration = "line-through";
        s.style.textDecorationThickness = "3px";
      });
      surgem.forEach(function (s) { s.style.transition = "none"; });
      return { sai: sai, surgem: surgem };
    }
    function desenha(e, t) {
      var a = faixa(t, 1.2, 2.4);
      e.sai.forEach(function (s) {
        s.style.opacity = (1 - a).toFixed(3);
        s.style.maxWidth = (s._w * (1 - a)).toFixed(1) + "px";
      });
      e.surgem.forEach(function (s, i) {
        var b = faixa(t, 2.6 + i * 0.7, 3.3 + i * 0.7);
        s.style.opacity = b.toFixed(3);
        s.style.transform = "translateY(" + (12 * (1 - b)).toFixed(1) + "px)";
      });
    }
    registra("fg-tira", monta, desenha, function (e) { return 3.6 + e.surgem.length * 0.7; });
  })();

  /* ---------- fg-espaco: as letras se afastam ---------- */
  (function () {
    var L = ["E", "S", "P", "A", "Ç", "O"];
    function monta(box) {
      var s = tela(box, 800, 240);
      var g = [];
      L.forEach(function (c) { g.push(txt(s, 400, 150, c, { "font-size": "92", fill: COR.titulo, "font-family": "'Bricolage Grotesque',Figtree,sans-serif" })); });
      var leg = txt(s, 400, 225, "a forma da palavra repete o sentido dela", { "font-size": "26", "font-weight": "600", fill: COR.cinza });
      return { g: g, leg: leg };
    }
    function desenha(e, t) {
      var a = faixa(t, 0.6, 3.2);
      var passo = 64 + 64 * a; /* de letras juntas a bem separadas */
      e.g.forEach(function (n, i) {
        n.setAttribute("x", (400 + (i - 2.5) * passo).toFixed(1));
      });
      e.leg.setAttribute("opacity", faixa(t, 3.2, 3.9).toFixed(3));
    }
    registra("fg-espaco", monta, desenha, function () { return 4.0; });
  })();

  /* ---------- fg-gradacao: a escada que cresce ---------- */
  (function () {
    var P = [["sorriu,", 40], ["riu,", 54], ["gargalhou.", 70]];
    function monta(box) {
      var s = tela(box, 900, 300);
      el("path", { d: "M60 270 H840", stroke: COR.linha, "stroke-width": "4", "stroke-linecap": "round" }, s);
      var g = P.map(function (p, i) {
        var x = 150 + i * 270, y = 215 - i * 70;
        el("rect", { x: x - 120, y: y + 22, width: 240, height: 270 - (y + 22), rx: 14, fill: i === 2 ? COR.clara : COR.lilas, opacity: 0 }, s);
        return txt(s, x, y, p[0], { "font-size": String(p[1]), fill: i === 2 ? COR.forte : COR.titulo, opacity: 0 });
      });
      var degraus = [].slice.call(s.querySelectorAll("rect"));
      return { g: g, d: degraus };
    }
    function desenha(e, t) {
      e.g.forEach(function (n, i) {
        var a = faixa(t, 0.4 + i * 1.0, 1.0 + i * 1.0);
        n.setAttribute("opacity", a.toFixed(3));
        n.setAttribute("transform", "translate(0," + (16 * (1 - a)).toFixed(1) + ")");
        e.d[i].setAttribute("opacity", a.toFixed(3));
      });
    }
    registra("fg-gradacao", monta, desenha, function () { return 3.4; });
  })();

  /* ---------- fg-so: a palavra que anda e muda o sentido ---------- */
  (function () {
    var MODOS = {
      so: { palavras: ["ela", "falou"], movel: "só", posicoes: [0, 1, 2],
            sentidos: ["ninguém mais falou", "falou e não fez mais nada", "falou sozinha"] },
      pobre: { palavras: ["o", "homem"], movel: "pobre", posicoes: [1, 2],
               sentidos: ["dá pena: o coitado", "não tem dinheiro"] }
    };
    function monta(box) {
      var m = MODOS[box.getAttribute("data-modo") || "so"];
      var s = tela(box, 1000, 260);
      var fixas = m.palavras.map(function (p) { return txt(s, 0, 110, p, { "font-size": "56", fill: COR.carvao, "font-weight": "700" }); });
      var movel = txt(s, 0, 110, m.movel, { "font-size": "56", fill: COR.forte });
      var sub = el("rect", { x: 0, y: 124, width: 0, height: 8, rx: 4, fill: COR.media }, s);
      var sentido = txt(s, 500, 215, "", { "font-size": "34", "font-weight": "700", fill: COR.titulo });
      return { m: m, s: s, fixas: fixas, movel: movel, sub: sub, sentido: sentido };
    }
    /* larguras aproximadas das palavras em 56px */
    function larg(p) { return p.length * 30 + 10; }
    function arranjo(e, pos) {
      var seq = e.m.palavras.slice();
      seq.splice(pos, 0, e.m.movel);
      var tot = seq.reduce(function (s, p) { return s + larg(p); }, 0) + 26 * (seq.length - 1);
      var x = 500 - tot / 2, mapa = {};
      seq.forEach(function (p, i) { mapa[i] = x + larg(p) / 2; x += larg(p) + 26; });
      return { seq: seq, mapa: mapa, pos: pos };
    }
    function desenha(e, t) {
      var n = e.m.posicoes.length, dur = 2.4;
      var k = Math.min(n - 1, Math.floor(t / dur));
      var f = faixa(t - k * dur, 0, 0.8);
      var A = arranjo(e, e.m.posicoes[Math.max(0, k - 1)]), B = arranjo(e, e.m.posicoes[k]);
      if (k === 0) { A = B; f = 1; }
      function xDe(R, idx) { return R.mapa[idx]; }
      /* posição de cada palavra fixa nos dois arranjos */
      var fixasA = [], fixasB = [];
      A.seq.forEach(function (p, i) { if (i !== A.pos) fixasA.push(xDe(A, i)); });
      B.seq.forEach(function (p, i) { if (i !== B.pos) fixasB.push(xDe(B, i)); });
      e.fixas.forEach(function (n2, i) { n2.setAttribute("x", (fixasA[i] + (fixasB[i] - fixasA[i]) * f).toFixed(1)); });
      var xa = xDe(A, A.pos), xb = xDe(B, B.pos);
      var xm = xa + (xb - xa) * f;
      e.movel.setAttribute("x", xm.toFixed(1));
      e.movel.setAttribute("y", (110 - 38 * Math.sin(Math.PI * f) * (k === 0 ? 0 : 1)).toFixed(1));
      var w = larg(e.m.movel);
      e.sub.setAttribute("x", (xm - w / 2).toFixed(1));
      e.sub.setAttribute("width", w.toFixed(1));
      e.sub.setAttribute("opacity", f.toFixed(3));
      e.sentido.textContent = "→ " + e.m.sentidos[k];
      e.sentido.setAttribute("opacity", faixa(t - k * dur, 0.8, 1.3).toFixed(3));
    }
    registra("fg-so", monta, desenha, function (e) { return e.m.posicoes.length * 2.4 - 0.6; });
  })();

  /* ---------- fg-chuva: a tempestade e o "dia lindo" ---------- */
  (function () {
    function monta(box) {
      var s = tela(box, 900, 520);
      /* janela */
      el("rect", { x: 40, y: 40, width: 420, height: 440, rx: 22, fill: "#E7E3F4", stroke: COR.titulo, "stroke-width": "8" }, s);
      var ceu = el("rect", { x: 48, y: 48, width: 404, height: 424, rx: 16, fill: "#CFCBE0" }, s);
      var nuvens = el("g", {}, s);
      [[150, 120, 70], [260, 100, 85], [360, 135, 65]].forEach(function (n) {
        el("circle", { cx: n[0], cy: n[1], r: n[2], fill: COR.nuvem }, nuvens);
      });
      var raio = el("path", { d: "M270 170 L240 250 L275 250 L250 330", stroke: COR.amarelo, "stroke-width": "10", fill: "none", "stroke-linejoin": "round", opacity: 0 }, s);
      var gotas = el("g", { stroke: COR.agua, "stroke-width": "5", "stroke-linecap": "round" }, s);
      var lista = [];
      for (var i = 0; i < 22; i++) {
        lista.push({ x: 70 + (i * 53) % 370, y0: 190 + (i * 37) % 260, l: el("line", { x1: 0, y1: 0, x2: -8, y2: 26 }, gotas) });
      }
      el("line", { x1: 250, y1: 44, x2: 250, y2: 476, stroke: COR.titulo, "stroke-width": "8" }, s);
      el("line", { x1: 44, y1: 260, x2: 456, y2: 260, stroke: COR.titulo, "stroke-width": "8" }, s);
      /* balão */
      var balao = el("g", { opacity: 0 }, s);
      el("rect", { x: 500, y: 90, width: 380, height: 170, rx: 36, fill: COR.branco, stroke: COR.forte, "stroke-width": "5" }, balao);
      el("path", { d: "M560 258 L540 320 L610 258 Z", fill: COR.branco, stroke: COR.forte, "stroke-width": "5", "stroke-linejoin": "round" }, balao);
      el("rect", { x: 556, y: 252, width: 60, height: 12, fill: COR.branco }, balao);
      txt(balao, 690, 160, "Que dia lindo", { "font-size": "40" });
      txt(balao, 690, 212, "para uma caminhada!", { "font-size": "34", "font-weight": "700", fill: COR.carvao });
      var carimbo = el("g", { opacity: 0 }, s);
      el("rect", { x: 560, y: 360, width: 270, height: 74, rx: 16, fill: COR.clara, stroke: COR.forte, "stroke-width": "4" }, carimbo);
      txt(carimbo, 695, 410, "= o contrário", { "font-size": "36", fill: COR.forte });
      return { gotas: lista, raio: raio, balao: balao, carimbo: carimbo };
    }
    function desenha(e, t) {
      var chuva = faixa(t, 0, 0.6);
      e.gotas.forEach(function (g, i) {
        var y = 60 + ((g.y0 + t * 260 + i * 11) % 380);
        if (t >= 5.6) y = 60 + ((g.y0 + 5.6 * 260 + i * 11) % 380);
        g.l.setAttribute("transform", "translate(" + g.x + "," + y.toFixed(1) + ")");
        g.l.setAttribute("opacity", (0.9 * chuva).toFixed(3));
      });
      e.raio.setAttribute("opacity", faixa(t, 1.2, 1.7).toFixed(3));
      e.balao.setAttribute("opacity", faixa(t, 2.0, 2.6).toFixed(3));
      e.carimbo.setAttribute("opacity", faixa(t, 4.2, 4.8).toFixed(3));
    }
    registra("fg-chuva", monta, desenha, function () { return 5.6; });
  })();
})();
