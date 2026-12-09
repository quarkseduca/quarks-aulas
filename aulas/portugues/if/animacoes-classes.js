/* Animações de Português do IF: 6.5 Classes gramaticais e sentido (Partes 1 e 2) e os blocos de questões
   de Recursos expressivos e efeitos de sentido. Prefixo cg- para não colidir com as outras animações.
   Em Português, a figura que se move é o texto: a palavra que ganha a sua classe, a palavra que é trocada
   por outra, a frase que se reordena. Tudo se monta uma vez e fica parado no quadro final (nada pisca em laço).
   Com prefers-reduced-motion, cada figura aparece direto no quadro final. Só se move a tela aberta
   (o motor chama roda ao entrar e zera ao sair).
   - cg-marca: o marca-texto do molde (cópia de lt-marca): os [data-marca="1"], "2"... acendem em ordem com
       marca-texto rosa; depois aparecem os [data-surge].
   - cg-rotulo: cada palavra [data-rotulo="..."] ganha embaixo a etiqueta da sua classe, na ordem de
       data-ordem (ou da esquerda para a direita).
   - cg-troca: cada [data-para="..."] troca, em ordem, o texto que mostra pelo texto de data-para
       (a palavra repetida que vira pronome; o adjetivo que muda de lugar; a ativa que vira passiva).
   - cg-linha: a linha do tempo do verbo "estudar": passado, presente e futuro entram um a um e o marcador
       anda pela linha.
   - cg-aspecto: o pretérito perfeito ("li", uma ação que começa e termina) e o imperfeito ("lia", a ação
       que se repete noite após noite).
   - cg-tapete: a charge da questão POR-0342 (IF 2018) redesenhada: a moça com a vassoura levanta o tapete e os
       olhos escondidos aparecem embaixo dele. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#E8408A", forte: "#CC2A72", escura: "#4A0F2B", clara: "#FFE8F1", media: "#F7B8D2",
              roxo: "#6551D1", titulo: "#3F2FA0", lilas: "#F1EEFD", linha: "#BFB6E6", amarelo: "#FFD10C",
              creme: "#FFF4C2", carvao: "#292B2C", cinza: "#5E5A70", verde: "#1F9D62", branco: "#FFFFFF" };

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

  /* Fábrica: monta(box) devolve o estado; desenha(estado, t em segundos); fim(estado) = instante final. */
  function laco(nome, monta, desenha, fim) {
    function tfim(e) { return typeof fim === "function" ? fim(e) : fim; }
    window.QuarksAnimacoes[nome] = {
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, tfim(box._estado)); },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, tfim(box._estado)); },
      roda: function (box) {
        var e = box._estado = monta(box);
        var f = tfim(e);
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

  /* ---------- 1. Marca-texto (cópia de lt-marca, com o prefixo cg-) ---------- */
  (function () {
    var PASSO = 1.1;
    laco("cg-marca", function (box) {
      var marcas = [].slice.call(box.querySelectorAll("[data-marca]"));
      var surgem = [].slice.call(box.querySelectorAll("[data-surge]"));
      var n = 0;
      marcas.forEach(function (m) {
        n = Math.max(n, +m.getAttribute("data-marca"));
        m.style.borderRadius = "8px";
        m.style.padding = "0 4px";
      });
      return { marcas: marcas, surgem: surgem, n: n };
    }, function (e, t) {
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
    }, function (e) { return e.n * PASSO + 0.2 + e.surgem.length * 0.7 + 0.8; });
  })();

  /* ---------- 2. Etiqueta da classe embaixo de cada palavra ---------- */
  (function () {
    var PASSO = 0.75;
    laco("cg-rotulo", function (box) {
      var ps = [].slice.call(box.querySelectorAll("[data-rotulo]"));
      ps.forEach(function (p, i) {
        if (!p._cgFeito) {
          var palavra = p.innerHTML;
          p.innerHTML = "";
          p.style.display = "inline-flex";
          p.style.flexDirection = "column";
          p.style.alignItems = "center";
          p.style.verticalAlign = "top";
          var w = document.createElement("span");
          w.innerHTML = palavra;
          w.className = "cg-palavra";
          var r = document.createElement("span");
          r.className = "cg-etiqueta";
          r.textContent = p.getAttribute("data-rotulo");
          p.appendChild(w);
          p.appendChild(r);
          p._cgFeito = { w: w, r: r };
        }
        p._ordem = p.hasAttribute("data-ordem") ? +p.getAttribute("data-ordem") : i + 1;
      });
      var n = ps.reduce(function (m, p) { return Math.max(m, p._ordem); }, 0);
      return { ps: ps, n: n };
    }, function (e, t) {
      e.ps.forEach(function (p) {
        var a = faixa(t, (p._ordem - 1) * PASSO, (p._ordem - 1) * PASSO + 0.5);
        p._cgFeito.r.style.opacity = a.toFixed(3);
        p._cgFeito.r.style.transform = "translateY(" + (10 * (1 - a)).toFixed(1) + "px)";
        p._cgFeito.w.style.color = a > 0.5 ? "var(--roxo-titulo)" : "";
      });
    }, function (e) { return e.n * PASSO + 0.6; });
  })();

  /* ---------- 3. Troca de palavras: o texto de cada [data-para] vira outro ---------- */
  (function () {
    var PASSO = 1.2;
    laco("cg-troca", function (box) {
      var ps = [].slice.call(box.querySelectorAll("[data-para]"));
      ps.forEach(function (p, i) {
        if (p._cgDe === undefined) p._cgDe = p.innerHTML;
        p._ordem = p.hasAttribute("data-ordem") ? +p.getAttribute("data-ordem") : i + 1;
        p.style.display = "inline-block";
        p.style.borderRadius = "8px";
        p.style.padding = "0 4px";
      });
      var surgem = [].slice.call(box.querySelectorAll("[data-surge]"));
      var n = ps.reduce(function (m, p) { return Math.max(m, p._ordem); }, 0);
      return { ps: ps, n: n, surgem: surgem };
    }, function (e, t) {
      e.ps.forEach(function (p) {
        var t0 = (p._ordem - 1) * PASSO;
        var a = faixa(t, t0, t0 + 0.45), b = faixa(t, t0 + 0.45, t0 + 0.9);
        var trocou = t >= t0 + 0.45;
        var novo = p.getAttribute("data-para");
        var alvo = trocou ? novo : p._cgDe;
        if (p.innerHTML !== alvo) p.innerHTML = alvo;
        p.style.opacity = (trocou ? b : 1 - a).toFixed(3);
        p.style.backgroundColor = trocou ? "rgba(247,184,210," + (0.9 * b).toFixed(3) + ")" : "transparent";
      });
      var t1 = e.n * PASSO + 0.3;
      e.surgem.forEach(function (s, i) {
        var a = faixa(t, t1 + i * 0.7, t1 + i * 0.7 + 0.7);
        s.style.opacity = a.toFixed(3);
        s.style.transform = "translateY(" + (12 * (1 - a)).toFixed(1) + "px)";
      });
    }, function (e) { return e.n * PASSO + 0.3 + e.surgem.length * 0.7 + 0.6; });
  })();

  /* ---------- 4. A linha do tempo do verbo ---------- */
  laco("cg-linha", function (box) {
    var s = tela(box, 1100, 300);
    el("line", { x1: 60, y1: 150, x2: 1040, y2: 150, stroke: COR.linha, "stroke-width": 6, "stroke-linecap": "round" }, s);
    el("path", { d: "M1040 150 l-22 -14 v28 z", fill: COR.linha }, s);
    var pontos = [
      { x: 200, rot: "passado (pretérito)", ex: "estudei" },
      { x: 550, rot: "presente", ex: "estudo" },
      { x: 900, rot: "futuro", ex: "estudarei" }
    ];
    var gs = pontos.map(function (p) {
      var g = el("g", {}, s);
      el("circle", { cx: p.x, cy: 150, r: 16, fill: COR.d }, g);
      txt(g, p.x, 100, p.ex, { "text-anchor": "middle", "font-size": 40, fill: COR.titulo });
      txt(g, p.x, 245, p.rot, { "text-anchor": "middle", "font-size": 28, "font-weight": 700, fill: COR.cinza });
      return g;
    });
    var marca = el("g", {}, s);
    el("path", { d: "M0 24 l14 22 h-28 z", fill: COR.amarelo, stroke: COR.carvao, "stroke-width": 2 }, marca);
    txt(marca, 0, 268, "", { "text-anchor": "middle", "font-size": 1 });
    return { gs: gs, marca: marca, pontos: pontos };
  }, function (e, t) {
    e.gs.forEach(function (g, i) { g.setAttribute("opacity", faixa(t, i * 1.1, i * 1.1 + 0.6).toFixed(3)); });
    var x;
    if (t < 1.1) x = e.pontos[0].x;
    else if (t < 2.2) x = e.pontos[0].x + (e.pontos[1].x - e.pontos[0].x) * faixa(t, 1.1, 1.9);
    else x = e.pontos[1].x + (e.pontos[2].x - e.pontos[1].x) * faixa(t, 2.2, 3.0);
    if (t >= 3.4) x = e.pontos[1].x + (e.pontos[2].x - e.pontos[1].x) * (1 - faixa(t, 3.4, 4.2));
    e.marca.setAttribute("transform", "translate(" + x.toFixed(1) + ",150)");
    e.marca.setAttribute("opacity", faixa(t, 0, 0.5).toFixed(3));
  }, 4.4);

  /* ---------- 5. Aspecto: "li" (concluída) e "lia" (hábito) ---------- */
  laco("cg-aspecto", function (box) {
    var s = tela(box, 1100, 330);
    function faixaLinha(y, rot) {
      el("line", { x1: 300, y1: y, x2: 1040, y2: y, stroke: COR.linha, "stroke-width": 4, "stroke-dasharray": "2 10", "stroke-linecap": "round" }, s);
      txt(s, 20, y + 12, rot, { "font-size": 34, fill: COR.titulo });
    }
    faixaLinha(90, "Eu li o livro.");
    faixaLinha(250, "Eu lia toda noite.");
    var barra = el("rect", { x: 300, y: 72, width: 0, height: 36, rx: 18, fill: COR.d }, s);
    var ok = el("g", { opacity: 0 }, s);
    el("circle", { cx: 1000, cy: 90, r: 26, fill: COR.verde }, ok);
    el("path", { d: "M987 91 l9 9 l18 -20", fill: "none", stroke: "#fff", "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, ok);
    var rot1 = txt(s, 640, 150, "ação concluída: começou e terminou", { "text-anchor": "middle", "font-size": 26, "font-weight": 700, fill: COR.cinza, opacity: 0 });
    var noites = [];
    for (var i = 0; i < 6; i++) {
      var g = el("g", { opacity: 0 }, s);
      el("rect", { x: 320 + i * 120, y: 232, width: 80, height: 36, rx: 18, fill: COR.media }, g);
      el("circle", { cx: 360 + i * 120, cy: 205, r: 9, fill: COR.amarelo }, g);
      noites.push(g);
    }
    var rot2 = txt(s, 640, 310, "ação que se repetia: um hábito no passado", { "text-anchor": "middle", "font-size": 26, "font-weight": 700, fill: COR.cinza, opacity: 0 });
    return { barra: barra, ok: ok, rot1: rot1, noites: noites, rot2: rot2 };
  }, function (e, t) {
    e.barra.setAttribute("width", (640 * faixa(t, 0.2, 1.6)).toFixed(1));
    e.ok.setAttribute("opacity", faixa(t, 1.6, 2.0).toFixed(3));
    e.rot1.setAttribute("opacity", faixa(t, 1.8, 2.3).toFixed(3));
    e.noites.forEach(function (g, i) { g.setAttribute("opacity", faixa(t, 2.6 + i * 0.35, 2.9 + i * 0.35).toFixed(3)); });
    e.rot2.setAttribute("opacity", faixa(t, 4.8, 5.3).toFixed(3));
  }, 5.4);

  /* ---------- 6. A charge do tapete (POR-0342), redesenhada ---------- */
  laco("cg-tapete", function (box) {
    var s = tela(box, 600, 420);
    el("rect", { x: 0, y: 0, width: 600, height: 420, rx: 24, fill: "#FFFBEA" }, s);
    el("line", { x1: 0, y1: 360, x2: 600, y2: 360, stroke: COR.linha, "stroke-width": 3 }, s);
    /* o tapete no chão */
    el("rect", { x: 30, y: 344, width: 300, height: 16, rx: 4, fill: "#8E5BB8", stroke: "#6C3E96", "stroke-width": 3 }, s);
    /* o que estava escondido: o monte escuro, olhos e uma garra */
    var olhos = el("g", { opacity: 0 }, s);
    el("path", { d: "M70 346 Q120 250 210 262 Q250 285 262 346 Z", fill: "#2B2440" }, olhos);
    [[120, 300], [160, 286], [200, 296], [236, 316]].forEach(function (p, i) {
      el("ellipse", { cx: p[0], cy: p[1], rx: 11, ry: 8, fill: i % 2 ? "#FF7A3D" : "#fff" }, olhos);
      el("circle", { cx: p[0] + 2, cy: p[1], r: 4, fill: COR.carvao }, olhos);
    });
    el("path", { d: "M226 290 q30 -50 62 -44 q-20 14 -24 40", fill: "#4CB88A" }, olhos);
    /* a ponta do tapete que a moça levanta */
    var aba = el("path", { d: "", fill: "#9E6CC8", stroke: "#6C3E96", "stroke-width": 3 }, s);
    /* a moça (simples): cabeça, lenço, avental, vassoura */
    var moca = el("g", {}, s);
    el("circle", { cx: 490, cy: 110, r: 34, fill: "#F6D3B5", stroke: COR.carvao, "stroke-width": 3 }, moca);
    el("path", { d: "M456 100 q34 -44 68 0 z", fill: "#4BA3C7", stroke: COR.carvao, "stroke-width": 3 }, moca);
    el("circle", { cx: 480, cy: 112, r: 5, fill: COR.carvao }, moca);
    el("circle", { cx: 502, cy: 112, r: 5, fill: COR.carvao }, moca);
    el("ellipse", { cx: 491, cy: 130, rx: 9, ry: 7, fill: COR.carvao }, moca);
    el("path", { d: "M460 150 h62 l18 160 h-98 z", fill: "#4BA3C7", stroke: COR.carvao, "stroke-width": 3 }, moca);
    el("path", { d: "M468 170 h46 l10 120 h-66 z", fill: "#fff", stroke: COR.carvao, "stroke-width": 2 }, moca);
    el("line", { x1: 545, y1: 160, x2: 450, y2: 345, stroke: "#9A6A3A", "stroke-width": 8, "stroke-linecap": "round" }, moca);
    el("path", { d: "M435 330 l40 22 l-28 28 l-36 -18 z", fill: COR.amarelo, stroke: COR.carvao, "stroke-width": 2 }, moca);
    return { aba: aba, olhos: olhos };
  }, function (e, t) {
    var a = faixa(t, 0.3, 1.6);
    /* a aba sai do chão (x 230 a 330) e gira para cima e para a direita */
    var x2 = 330 + 60 * a, y2 = 344 - 170 * a, x3 = 230 + 150 * a, y3 = 344 - 200 * a;
    e.aba.setAttribute("d", "M230 346 L330 346 L" + x2.toFixed(1) + " " + y2.toFixed(1) + " L" + x3.toFixed(1) + " " + y3.toFixed(1) + " Z");
    e.olhos.setAttribute("opacity", faixa(t, 1.0, 1.8).toFixed(3));
  }, 2.0);
})();
