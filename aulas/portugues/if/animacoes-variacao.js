/* Animações de Português do IF: Variação linguística (7.1 Variação linguística e 7.2 Norma-padrão).
   Em Português, a "figura que se move" é o próprio texto: as marcas da variedade que acendem, a palavra que muda
   com a região ou com o tempo, o pronome que troca de lugar na frase.
   Regra: só se movem na tela aberta e depois que a figura aparece; ao sair da tela, o motor chama zera.
   Cada figura se monta uma vez e fica parada no quadro final (nada de piscar em laço).
   Com prefers-reduced-motion, cada figura aparece direto no quadro final.
   Nomes com o prefixo vl- para não colidir com as outras animações.
   - vl-marca: a mesma do piloto (lt-marca), com o prefixo vl-. Os elementos com data-marca="1", "2"... acendem em ordem
       (marca-texto rosa); depois aparecem os com data-surge.
   - vl-fruta: a mesma fruta e três nomes: "mexerica", "bergamota" e "tangerina" surgem em três regiões de um mapa
       simplificado (variação geográfica, o exemplo da apostila).
   - vl-tempo: "vossa mercê" vira "vosmecê", que vira "você" (e "cê" na fala): a linha do tempo da variação histórica.
   - vl-pronome: o pronome muda de lugar na frase. data-de="Me|ligue|amanhã." e data-para="Ligue-me|amanhã.":
       os blocos deslizam, e o "me" passa do começo para depois do verbo, com hífen (próclise → ênclise). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#E8408A", forte: "#CC2A72", escura: "#4A0F2B", clara: "#FFE8F1", media: "#F7B8D2",
              roxo: "#6551D1", titulo: "#3F2FA0", lilas: "#F1EEFD", linha: "#BFB6E6", amarelo: "#FFD10C",
              creme: "#FFF4C2", carvao: "#292B2C", cinza: "#5E5A70", verde: "#1F9D62", laranja: "#F29A2E",
              branco: "#FFFFFF" };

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

  /* ---------- 1. Marca-texto (cópia do lt-marca do piloto) ---------- */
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
    window.QuarksAnimacoes["vl-marca"] = {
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

  /* ---------- 2. Uma fruta, três nomes (variação geográfica) ---------- */
  function fruta(g, cx, cy, r) {
    el("circle", { cx: cx, cy: cy, r: r, fill: COR.laranja, stroke: "#C8731A", "stroke-width": 3 }, g);
    el("path", { d: "M" + cx + " " + (cy - r) + " q8 -14 22 -12 q-10 10 -22 12z", fill: COR.verde }, g);
    for (var i = 0; i < 6; i++) {
      var a = i * Math.PI / 3;
      el("line", { x1: cx, y1: cy, x2: cx + Math.cos(a) * r * 0.75, y2: cy + Math.sin(a) * r * 0.75, stroke: "#FFC979", "stroke-width": 2 }, g);
    }
  }
  laco("vl-fruta", function (box) {
    var W = 900, H = 560, svg = tela(box, W, H);
    /* mapa do Brasil bem simplificado (só para situar Norte/Nordeste, Sudeste e Sul) */
    var mapa = el("path", { d: "M300 60 L520 40 L640 110 L760 160 L740 250 L640 330 L560 420 L470 520 L400 500 L380 430 L300 380 L220 300 L150 230 L170 140 Z",
      fill: COR.lilas, stroke: COR.linha, "stroke-width": 4 }, svg);
    var regioes = [
      { x: 540, y: 150, nome: "tangerina", onde: "em muitos lugares" },
      { x: 560, y: 330, nome: "mexerica", onde: "em Minas e São Paulo" },
      { x: 420, y: 470, nome: "bergamota", onde: "no Sul" }
    ];
    var grupos = regioes.map(function (r) {
      var g = el("g", { opacity: 0 }, svg);
      fruta(g, r.x - 90, r.y - 6, 26);
      el("rect", { x: r.x - 54, y: r.y - 40, width: 290, height: 70, rx: 18, fill: COR.branco, stroke: COR.media, "stroke-width": 3 }, g);
      txt(g, r.x - 36, r.y - 6, "“" + r.nome + "”", { "font-size": "30", fill: COR.forte });
      txt(g, r.x - 36, r.y + 20, r.onde, { "font-size": "23", fill: COR.cinza, "font-weight": "600" });
      return g;
    });
    return { grupos: grupos, mapa: mapa };
  }, function (e, t) {
    e.grupos.forEach(function (g, i) {
      var a = faixa(t, 0.3 + i * 1.0, 1.0 + i * 1.0);
      g.setAttribute("opacity", a.toFixed(3));
      g.setAttribute("transform", "translate(0 " + (14 * (1 - a)).toFixed(1) + ")");
    });
  }, 3.6);

  /* ---------- 3. A linha do tempo: vossa mercê → vosmecê → você → cê ---------- */
  laco("vl-tempo", function (box) {
    var W = 1100, H = 300, svg = tela(box, W, H);
    var linha = el("line", { x1: 60, y1: 200, x2: 60, y2: 200, stroke: COR.linha, "stroke-width": 6, "stroke-linecap": "round" }, svg);
    var etapas = [["vossa mercê", "tratamento antigo"], ["vosmecê", "a forma vai encurtando"], ["você", "hoje"], ["cê", "na fala"]];
    var xs = [150, 420, 690, 950];
    var gs = etapas.map(function (s, i) {
      var g = el("g", { opacity: 0 }, svg);
      el("circle", { cx: xs[i], cy: 200, r: 14, fill: i === 3 ? COR.amarelo : COR.d, stroke: COR.branco, "stroke-width": 4 }, g);
      txt(g, xs[i], 150, s[0], { "text-anchor": "middle", "font-size": i === 0 ? "38" : "42", fill: COR.titulo });
      txt(g, xs[i], 250, s[1], { "text-anchor": "middle", "font-size": "22", fill: COR.cinza, "font-weight": "600" });
      if (i < 3) el("path", { d: "M" + (xs[i] + 70) + " 200 l40 0 m-12 -12 l12 12 l-12 12", stroke: COR.forte, "stroke-width": 5, fill: "none", "stroke-linecap": "round" }, g);
      return g;
    });
    return { gs: gs, linha: linha };
  }, function (e, t) {
    e.linha.setAttribute("x2", (60 + 960 * faixa(t, 0, 3.8)).toFixed(1));
    e.gs.forEach(function (g, i) {
      var a = faixa(t, 0.2 + i * 1.0, 0.9 + i * 1.0);
      g.setAttribute("opacity", a.toFixed(3));
      g.setAttribute("transform", "translate(0 " + (16 * (1 - a)).toFixed(1) + ")");
    });
  }, 4.4);

  /* ---------- 4. O pronome muda de lugar (próclise no início → ênclise) ---------- */
  /* HTML: <div data-anima="vl-pronome" data-de="Me|ligue|amanhã." data-para="Ligue-me|amanhã." data-pron="0"></div>
     Mostra a frase da fala, risca o pronome no começo e monta a forma da norma-padrão embaixo. */
  laco("vl-pronome", function (box) {
    var de = (box.getAttribute("data-de") || "Me|ligue|amanhã.").split("|");
    var para = (box.getAttribute("data-para") || "Ligue-me|amanhã.").split("|");
    var W = 1000, H = 300, svg = tela(box, W, H);
    function linhaDe(pal, y, cor) {
      var g = el("g", {}, svg), x = 40, itens = [];
      pal.forEach(function (p, i) {
        var t = txt(g, x, y, p, { "font-size": "56", fill: cor, "font-weight": i === 0 ? "800" : "700" });
        itens.push(t);
        var w = 0; try { w = t.getComputedTextLength(); } catch (err) { w = 0; }
        t._w = w > 0 ? w : p.length * 30;
        x += t._w + 26;
      });
      return { g: g, itens: itens };
    }
    var a = linhaDe(de, 90, COR.carvao);
    a.itens[0].setAttribute("fill", COR.forte);
    var risco = el("line", { x1: 36, y1: 72, x2: 36, y2: 72, stroke: COR.forte, "stroke-width": 6, "stroke-linecap": "round" }, svg);
    var rot1 = txt(svg, 40, 140, "na fala: natural", { "font-size": "27", fill: COR.cinza, "font-weight": "600", opacity: 0 });
    var b = linhaDe(para, 230, COR.titulo);
    b.g.setAttribute("opacity", 0);
    var rot2 = txt(svg, 40, 280, "na norma-padrão", { "font-size": "27", fill: COR.verde, "font-weight": "700", opacity: 0 });
    var larg = a.itens[0]._w + 10;
    return { risco: risco, rot1: rot1, b: b, rot2: rot2, larg: larg };
  }, function (e, t) {
    e.rot1.setAttribute("opacity", faixa(t, 0.2, 0.8).toFixed(3));
    e.risco.setAttribute("x2", (36 + e.larg * faixa(t, 1.0, 1.6)).toFixed(1));
    var a = faixa(t, 1.8, 2.6);
    e.b.g.setAttribute("opacity", a.toFixed(3));
    e.b.g.setAttribute("transform", "translate(0 " + (16 * (1 - a)).toFixed(1) + ")");
    e.rot2.setAttribute("opacity", faixa(t, 2.6, 3.2).toFixed(3));
  }, 3.4);
})();
