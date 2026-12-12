/* Animações do Português do PISM I: Figuras de linguagem (apostila 1.5, com a Teoria do Portal, lp12).
   Em Português, a "figura que se move" é a própria frase: o "como" que sai e a comparação que vira metáfora,
   a seta da ligação real (metonímia), o peso da ideia que sobe ou desce (hipérbole × eufemismo), os opostos
   que ficam em dois seres ou se fundem num só (antítese × paradoxo), os passos rápidos sem "e" e a espera
   esticada com "e" (assíndeto × polissíndeto).
   Regra: só se movem na tela aberta e depois que a figura aparece; ao sair da tela, o motor chama zera.
   Cada figura toca uma vez e fica parada no quadro final (nada de piscar em laço).
   Com prefers-reduced-motion, quadro final direto. Base: animacoes-figuras.js do Português do IF (fg-marca, fg-tira).
   Prefixo fl- em todos os nomes.
   - fl-marca: os elementos data-marca="1", "2"... acendem em ordem (marca-texto rosa); depois aparecem os data-surge.
   - fl-tira: numa frase em HTML, os trechos data-sai são riscados e somem, e a frase se fecha sem eles
       (comparação → metáfora; a elipse e o zeugma); depois aparecem os data-surge.
   - fl-liga: metonímia como ligação real. data-pares="palavra usada|o que ela indica|a ligação;..." :
       em cada linha, a palavra acende, a seta corre até o sentido e o nome da ligação aparece em cima da seta.
   - fl-peso: o peso da ideia. Duas colunas: na hipérbole, a barra de "falei muitas vezes" cresce até
       "falei um milhão de vezes"; no eufemismo, a barra de "morreu" encolhe até "nos deixou".
   - fl-opostos: antítese × paradoxo. Na antítese, "ri" e "choro" vão para dois seres (ela / eu);
       no paradoxo, "rio" e "chorando" entram no mesmo ser (eu), ao mesmo tempo.
   - fl-passos: assíndeto × polissíndeto na linha do tempo. "Acordou, vestiu..., perdeu o ônibus":
       os passos caem juntos e rápidos; "E esperou, e esperou, e esperou": os passos se espaçam, cada um com o seu "e". */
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
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": "800", "font-size": "34", fill: COR.titulo, "text-anchor": "middle" }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function reduz() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function suave(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function faixa(t, a, b) { return suave((t - a) / (b - a)); }
  /* o viewBox tem o tamanho da caixa em px do palco: 1 unidade = 1 px, e a letra do SVG é a letra da tela */
  function tela(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE, "aria-hidden": "true" }, box);
  }

  /* Fábrica: monta(box) devolve o estado; desenha(estado, t em segundos); fimDe(estado) = instante mostrado parado.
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

  /* ---------- fl-marca: pistas que acendem ---------- */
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
    registra("fl-marca", monta, desenha, function (e) { return e.n * PASSO + 0.2 + e.surgem.length * 0.7 + 0.8; });
  })();

  /* ---------- fl-tira: o trecho sai e a frase se fecha ---------- */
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
    registra("fl-tira", monta, desenha, function (e) { return 3.6 + e.surgem.length * 0.7; });
  })();

  /* ---------- fl-liga: a ligação real da metonímia ---------- */
  /* HTML: <div data-anima="fl-liga" data-pares="dois copos|a água|continente → conteúdo;..." style="width:1100px;height:...">
     Largura do viewBox = 1100; cada linha tem 96 de altura. */
  (function () {
    var W = 1100, LH = 96, DUR = 1.3;
    function monta(box) {
      var pares = (box.getAttribute("data-pares") || "").split(";").map(function (p) { return p.split("|"); });
      var H = pares.length * LH + 10;
      var s = tela(box, W, H);
      var linhas = pares.map(function (p, i) {
        var y = i * LH + 62;
        var g = el("g", {}, s);
        var caixa = el("rect", { x: 0, y: y - 40, width: 330, height: 56, rx: 16, fill: COR.clara, stroke: COR.media, "stroke-width": 3 }, g);
        var a = txt(g, 165, y - 2, p[0], { "font-size": "30", fill: COR.forte });
        var seta = el("path", { d: "M350 " + (y - 12) + " H730", stroke: COR.titulo, "stroke-width": 5, fill: "none", "stroke-linecap": "round" }, g);
        var ponta = el("path", { d: "M716 " + (y - 26) + " L736 " + (y - 12) + " L716 " + (y + 2), stroke: COR.titulo, "stroke-width": 5, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
        var rel = txt(g, 540, y - 24, p[2] || "", { "font-size": "24", "font-weight": "700", fill: COR.cinza });
        var b = txt(g, 756, y - 2, p[1], { "font-size": "30", fill: COR.carvao, "text-anchor": "start", "font-weight": "700" });
        return { caixa: caixa, a: a, seta: seta, ponta: ponta, rel: rel, b: b };
      });
      return { linhas: linhas };
    }
    function desenha(e, t) {
      e.linhas.forEach(function (l, i) {
        var t0 = 0.3 + i * DUR;
        var a = faixa(t, t0, t0 + 0.4);
        l.caixa.setAttribute("opacity", a.toFixed(3));
        l.a.setAttribute("opacity", a.toFixed(3));
        var c = faixa(t, t0 + 0.35, t0 + 0.9);
        l.seta.setAttribute("d", l.seta.getAttribute("d").replace(/H[\d.]+/, "H" + (350 + 380 * c).toFixed(1)));
        l.seta.setAttribute("opacity", c > 0.01 ? "1" : "0");
        l.ponta.setAttribute("opacity", faixa(t, t0 + 0.85, t0 + 0.95).toFixed(3));
        var d = faixa(t, t0 + 0.8, t0 + 1.2);
        l.b.setAttribute("opacity", d.toFixed(3));
        l.rel.setAttribute("opacity", d.toFixed(3));
      });
    }
    registra("fl-liga", monta, desenha, function (e) { return 0.3 + e.linhas.length * DUR + 0.2; });
  })();

  /* ---------- fl-peso: hipérbole aumenta, eufemismo suaviza ---------- */
  /* HTML: <div data-anima="fl-peso" style="width:1100px;height:520px"></div> */
  (function () {
    var W = 1100, H = 520, BASE = 400;
    function coluna(s, x, nome, antes, depois, cor) {
      el("line", { x1: x - 150, y1: BASE, x2: x + 150, y2: BASE, stroke: COR.linha, "stroke-width": 5, "stroke-linecap": "round" }, s);
      var barra = el("rect", { x: x - 70, y: BASE - 160, width: 140, height: 160, rx: 14, fill: cor }, s);
      var rot = txt(s, x, BASE - 180, antes, { "font-size": "30", fill: COR.carvao, "font-weight": "700" });
      txt(s, x, BASE + 50, nome, { "font-size": "32", fill: COR.titulo });
      return { barra: barra, rot: rot, antes: antes, depois: depois };
    }
    function monta(box) {
      var s = tela(box, W, H);
      var hip = coluna(s, 280, "hipérbole", "falei muitas vezes", "falei um milhão de vezes", COR.d);
      var euf = coluna(s, 820, "eufemismo", "morreu", "nos deixou", COR.media);
      var leg1 = txt(s, 280, BASE + 96, "aumenta: dá ênfase", { "font-size": "28", "font-weight": "700", fill: COR.forte });
      var leg2 = txt(s, 820, BASE + 96, "suaviza: tira o peso", { "font-size": "28", "font-weight": "700", fill: COR.forte });
      return { hip: hip, euf: euf, leg1: leg1, leg2: leg2 };
    }
    function poe(c, h, troca) {
      c.barra.setAttribute("y", (BASE - h).toFixed(1));
      c.barra.setAttribute("height", h.toFixed(1));
      c.rot.setAttribute("y", (BASE - h - 20).toFixed(1));
      c.rot.textContent = troca ? c.depois : c.antes;
    }
    function desenha(e, t) {
      var a = faixa(t, 0.8, 2.2);
      poe(e.hip, 160 + 170 * a, a > 0.5);
      e.leg1.setAttribute("opacity", faixa(t, 2.2, 2.7).toFixed(3));
      var b = faixa(t, 3.0, 4.4);
      poe(e.euf, 160 - 110 * b, b > 0.5);
      e.leg2.setAttribute("opacity", faixa(t, 4.4, 4.9).toFixed(3));
    }
    registra("fl-peso", monta, desenha, function () { return 5.1; });
  })();

  /* ---------- fl-opostos: antítese (dois seres) × paradoxo (o mesmo ser) ---------- */
  /* HTML: <div data-anima="fl-opostos" style="width:1200px;height:420px"></div> */
  (function () {
    var W = 1200, H = 420;
    function ser(s, cx, cy, nome) {
      var g = el("g", {}, s);
      el("circle", { cx: cx, cy: cy, r: 78, fill: COR.lilas, stroke: COR.linha, "stroke-width": 4 }, g);
      txt(g, cx, cy - 92, nome, { "font-size": "30", fill: COR.titulo });
      return g;
    }
    function palavra(s, x, y, p, cor) {
      var g = el("g", {}, s);
      el("rect", { x: -70, y: -30, width: 140, height: 48, rx: 14, fill: COR.branco, stroke: cor, "stroke-width": 3 }, g);
      txt(g, 0, 4, p, { "font-size": "30", fill: cor });
      g.setAttribute("transform", "translate(" + x + " " + y + ")");
      return g;
    }
    function monta(box) {
      var s = tela(box, W, H);
      txt(s, 290, 40, "antítese", { "font-size": "34", fill: COR.forte });
      txt(s, 910, 40, "paradoxo", { "font-size": "34", fill: COR.forte });
      el("line", { x1: 600, y1: 20, x2: 600, y2: 400, stroke: COR.linha, "stroke-width": 4, "stroke-dasharray": "10 10" }, s);
      ser(s, 170, 230, "ela"); ser(s, 410, 230, "eu"); ser(s, 910, 230, "eu");
      var p = [
        { g: palavra(s, 290, 400, "ri", COR.forte), de: [290, 400], para: [170, 238] },
        { g: palavra(s, 290, 400, "choro", COR.titulo), de: [290, 400], para: [410, 238] },
        { g: palavra(s, 910, 400, "rio", COR.forte), de: [830, 400], para: [910, 206] },
        { g: palavra(s, 910, 400, "chorando", COR.titulo), de: [990, 400], para: [910, 262] }
      ];
      p[3].g.querySelector("rect").setAttribute("x", "-80");
      p[3].g.querySelector("rect").setAttribute("width", "160");
      var legA = txt(s, 290, 375, "um oposto para cada ser", { "font-size": "26", "font-weight": "700", fill: COR.cinza });
      var legP = txt(s, 910, 375, "os dois no mesmo ser, juntos", { "font-size": "26", "font-weight": "700", fill: COR.cinza });
      return { p: p, legA: legA, legP: legP };
    }
    function desenha(e, t) {
      var tempos = [[0.3, 1.3], [0.9, 1.9], [2.6, 3.6], [2.6, 3.6]];
      e.p.forEach(function (w, i) {
        var a = faixa(t, tempos[i][0], tempos[i][1]);
        var x = w.de[0] + (w.para[0] - w.de[0]) * a, y = w.de[1] + (w.para[1] - w.de[1]) * a;
        w.g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")");
        w.g.setAttribute("opacity", faixa(t, tempos[i][0] - 0.3, tempos[i][0]).toFixed(3));
      });
      e.legA.setAttribute("opacity", faixa(t, 2.0, 2.5).toFixed(3));
      e.legP.setAttribute("opacity", faixa(t, 3.7, 4.2).toFixed(3));
    }
    registra("fl-opostos", monta, desenha, function () { return 4.4; });
  })();

  /* ---------- fl-passos: assíndeto (rápido) × polissíndeto (demorado) ---------- */
  /* HTML: <div data-anima="fl-passos" style="width:1200px;height:430px"></div> */
  (function () {
    var W = 1200, H = 430;
    var RAP = ["acordou", "vestiu", "engoliu", "correu", "perdeu"];
    var DEM = ["e esperou", "e esperou", "e esperou"];
    function monta(box) {
      var s = tela(box, W, H);
      el("line", { x1: 20, y1: 120, x2: 1180, y2: 120, stroke: COR.linha, "stroke-width": 5, "stroke-linecap": "round" }, s);
      el("line", { x1: 20, y1: 330, x2: 1180, y2: 330, stroke: COR.linha, "stroke-width": 5, "stroke-linecap": "round" }, s);
      var rap = RAP.map(function (p, i) {
        var g = el("g", {}, s);
        var x = 80 + i * 150;
        el("circle", { cx: x, cy: 120, r: 13, fill: COR.d }, g);
        txt(g, x, 85, p, { "font-size": "26", "font-weight": "700", fill: COR.carvao });
        return g;
      });
      var dem = DEM.map(function (p, i) {
        var g = el("g", {}, s);
        var x = 110 + i * 470;
        el("circle", { cx: x, cy: 330, r: 13, fill: COR.titulo }, g);
        txt(g, x, 295, p, { "font-size": "26", "font-weight": "700", fill: COR.carvao });
        return g;
      });
      var l1 = txt(s, 1180, 178, "assíndeto: sem conectivo, pressa", { "font-size": "28", fill: COR.forte, "text-anchor": "end" });
      var l2 = txt(s, 1180, 392, "polissíndeto: o “e” repetido, a espera se arrasta", { "font-size": "28", fill: COR.titulo, "text-anchor": "end" });
      return { rap: rap, dem: dem, l1: l1, l2: l2 };
    }
    function desenha(e, t) {
      e.rap.forEach(function (g, i) {
        var a = faixa(t, 0.3 + i * 0.28, 0.5 + i * 0.28);
        g.setAttribute("opacity", a.toFixed(3));
        g.setAttribute("transform", "translate(0 " + (-14 * (1 - a)).toFixed(1) + ")");
      });
      e.l1.setAttribute("opacity", faixa(t, 1.9, 2.3).toFixed(3));
      e.dem.forEach(function (g, i) {
        var a = faixa(t, 2.8 + i * 1.3, 3.6 + i * 1.3);
        g.setAttribute("opacity", a.toFixed(3));
        g.setAttribute("transform", "translate(0 " + (-14 * (1 - a)).toFixed(1) + ")");
      });
      e.l2.setAttribute("opacity", faixa(t, 6.5, 7.0).toFixed(3));
    }
    registra("fl-passos", monta, desenha, function () { return 7.2; });
  })();
})();
