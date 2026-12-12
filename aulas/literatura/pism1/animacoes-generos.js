/* Animações de Literatura do PISM I: Gêneros literários (Teoria literária, 1.1).
   A figura mostra o que muda quando muda o gênero, nunca enfeite: a frase do aviso que vira verso e imagem,
   os três gêneros que se cruzam (a interface), a cena contada que vira cena encenada.
   Regras do repositório: só se movem na tela aberta e depois que a figura aparece; rodam uma vez e param no
   quadro final; com prefers-reduced-motion aparecem direto no quadro final. Cores da Literatura como em
   animacoes-versificacao.js (vinho e creme; o vermelho só em detalhe). O marca-texto (li-marca) mora em
   animacoes-versificacao.js: as partes de Gêneros listam os dois arquivos.
   - li-quebra: o aviso "O ônibus atrasou de novo." (data-a) vira poema: ganha o segundo verso (data-b) e a
       imagem (data-img, o trecho do 2º verso que acende); o rótulo passa de "Aviso" a "Poema".
   - li-interface: os três gêneros em círculos (lírico, narrativo, dramático), com quem fala em cada um; o encontro
       do lírico com o narrativo acende (gêneros em interface) e os exemplos entram embaixo.
   - li-cena: HTML já escrito na tela. Os elementos data-de="1", "2"... (a cena contada) acendem em creme, um de
       cada vez, e logo depois aparece o data-para de mesmo número (a cena encenada) e a seta data-seta;
       por fim, os data-surge. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#D62839", forte: "#B81D2D", escura: "#4D0F17", clara: "#FDE7E9",
              creme: "#FFEBA0", cremeClaro: "#FFF6D6", ambar: "#C99A00", ambarEsc: "#7A5B00",
              roxo: "#6551D1", titulo: "#3F2FA0", lilas: "#F1EEFD", lilas2: "#E4DEFB", linha: "#BFB6E6",
              carvao: "#292B2C", cinza: "#5E5A70", teal: "#0F8B8D", verde: "#1F9D62", branco: "#FFFFFF" };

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
  var regua = null;
  function largura(s, fs, peso) {
    try {
      if (!regua) regua = document.createElement("canvas").getContext("2d");
      regua.font = (peso || 600) + " " + fs + "px Figtree, 'Segoe UI', sans-serif";
      return regua.measureText(s).width;
    } catch (e) { return s.length * fs * 0.52; }
  }
  function laco(nome, monta, desenha) {
    window.QuarksAnimacoes[nome] = {
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, box._estado.fim); },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, box._estado.fim); },
      roda: function (box) {
        var e = box._estado = monta(box);
        if (reduz()) { desenha(e, e.fim); return; }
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

  /* ---------- 1. O aviso que vira poema ---------- */
  laco("li-quebra", function (box) {
    var a = box.getAttribute("data-a") || "O ônibus atrasou de novo.";
    var b = box.getAttribute("data-b") || "e a manhã ficou parada no ponto";
    var img = box.getAttribute("data-img") || "ficou parada no ponto";
    var W = 1100, H = 430, fs = 44;
    var s = tela(box, W, H);
    var card = el("rect", { x: 20, y: 20, width: 1000, height: 300, rx: 28, fill: COR.branco, stroke: COR.linha, "stroke-width": 3 }, s);
    var rot1 = txt(s, 64, 82, "AVISO DA EMPRESA DE ÔNIBUS", { "font-size": 24, fill: COR.cinza, "letter-spacing": "3" });
    var rot2 = txt(s, 64, 82, "POEMA", { "font-size": 24, fill: COR.forte, "letter-spacing": "3" });
    var a1 = a.replace(/\.$/, "");
    var l1 = txt(s, 64, 170, a1, { "font-size": fs, "font-weight": 600, fill: COR.carvao });
    var ponto = largura(a1, fs);
    var i = b.indexOf(img), antes = largura(b.slice(0, i), fs), wi = largura(img, fs);
    var hl = el("rect", { x: 64 + antes - 6, y: 250 - fs * 0.86, width: wi + 12, height: fs * 1.15, rx: 10, fill: COR.creme }, s);
    var l2 = txt(s, 64, 250, "", { "font-size": fs, "font-weight": 600, fill: COR.carvao });
    var dot = txt(s, 64 + ponto, 170, a.length > a1.length ? "." : "", { "font-size": fs, "font-weight": 600, fill: COR.carvao });
    var leg = txt(s, 20, 392, "A linguagem deixou de só informar: virou imagem.", { "font-size": 32, fill: COR.titulo });
    return { card: card, rot1: rot1, rot2: rot2, l1: l1, dot: dot, l2: l2, b: b, hl: hl, leg: leg, fim: 6.2 };
  }, function (e, t) {
    var a0 = faixa(t, 0, 0.5);
    e.card.setAttribute("opacity", a0.toFixed(3));
    e.l1.setAttribute("opacity", a0.toFixed(3));
    var m = faixa(t, 1.6, 2.2);
    e.rot1.setAttribute("opacity", (a0 * (1 - m)).toFixed(3));
    e.rot2.setAttribute("opacity", m.toFixed(3));
    e.card.setAttribute("stroke", m > 0.5 ? COR.d : COR.linha);
    e.dot.setAttribute("opacity", (a0 * (1 - faixa(t, 2.0, 2.4))).toFixed(3));   /* o ponto final sai: a frase continua no verso de baixo */
    var k = Math.round(e.b.length * faixa(t, 2.6, 4.2));
    e.l2.textContent = e.b.slice(0, k);
    e.hl.setAttribute("opacity", faixa(t, 4.4, 4.9).toFixed(3));
    e.leg.setAttribute("opacity", faixa(t, 5.2, 5.8).toFixed(3));
  });

  /* ---------- 2. Os três gêneros e a interface ---------- */
  laco("li-interface", function (box) {
    var W = 1180, H = 620;
    var s = tela(box, W, H);
    var lente = el("path", { d: "", fill: COR.creme, opacity: 0 }, s);
    var C = [
      { x: 420, y: 250, nome: "Lírico", quem: "um eu lírico", cor: COR.roxo, lx: 300, ly: 200 },
      { x: 680, y: 250, nome: "Narrativo", quem: "um narrador", cor: COR.teal, lx: 800, ly: 200 },
      { x: 550, y: 440, nome: "Dramático", quem: "as personagens", cor: COR.escura, lx: 550, ly: 520 }
    ];
    var R = 190;
    /* lente entre lírico e narrativo: interseção de dois círculos */
    var dx = (C[1].x - C[0].x) / 2, hh = Math.sqrt(R * R - dx * dx), mx = (C[0].x + C[1].x) / 2;
    lente.setAttribute("d", "M" + mx + " " + (C[0].y - hh) + " A" + R + " " + R + " 0 0 1 " + mx + " " + (C[0].y + hh) +
                            " A" + R + " " + R + " 0 0 1 " + mx + " " + (C[0].y - hh) + "Z");
    var circ = C.map(function (c) {
      var g = el("g", {}, s);
      el("circle", { cx: c.x, cy: c.y, r: R, fill: c.cor, "fill-opacity": 0.07, stroke: c.cor, "stroke-width": 5 }, g);
      txt(g, c.lx, c.ly, c.nome, { "text-anchor": "middle", "font-size": 36, fill: c.cor });
      txt(g, c.lx, c.ly + 38, c.quem, { "text-anchor": "middle", "font-size": 26, "font-weight": 600, fill: COR.cinza });
      return g;
    });
    var rot = txt(s, mx, 150, "interface", { "text-anchor": "middle", "font-size": 28, fill: COR.ambarEsc });
    var ponto = el("circle", { cx: mx, cy: 190, r: 12, fill: COR.ambar }, s);
    var ex = ["poema que conta uma história", "crônica lírica", "canção que narra"];
    var chips = ex.map(function (x, i) {
      var g = el("g", {}, s), w = largura(x, 26, 700) + 40, xx = 940, yy = 330 + i * 72;
      el("rect", { x: xx, y: yy, width: w, height: 52, rx: 26, fill: COR.cremeClaro, stroke: COR.ambar, "stroke-width": 2.5 }, g);
      txt(g, xx + 20, yy + 35, x, { "font-size": 26, fill: COR.carvao, "font-weight": 700 });
      return g;
    });
    var fio = el("path", { d: "M" + (mx + 14) + " 196 C 820 210 880 300 936 352", fill: "none", stroke: COR.ambar, "stroke-width": 4, "stroke-dasharray": "8 8" }, s);
    return { circ: circ, lente: lente, rot: rot, ponto: ponto, chips: chips, fio: fio, fim: 5.4 };
  }, function (e, t) {
    e.circ.forEach(function (g, i) {
      var a = faixa(t, i * 0.6, i * 0.6 + 0.6);
      g.setAttribute("opacity", a.toFixed(3));
      g.setAttribute("transform", "translate(0," + (16 * (1 - a)).toFixed(1) + ")");
    });
    var l = faixa(t, 2.1, 2.7);
    e.lente.setAttribute("opacity", (0.9 * l).toFixed(3));
    e.rot.setAttribute("opacity", faixa(t, 2.6, 3.0).toFixed(3));
    var p = faixa(t, 2.8, 3.2);
    e.ponto.setAttribute("opacity", p.toFixed(3));
    e.ponto.setAttribute("r", (12 + 4 * Math.sin(Math.PI * p)).toFixed(1));
    e.fio.setAttribute("opacity", faixa(t, 3.2, 3.6).toFixed(3));
    e.chips.forEach(function (g, i) { g.setAttribute("opacity", faixa(t, 3.6 + 0.5 * i, 4.0 + 0.5 * i).toFixed(3)); });
  });

  /* ---------- 3. A cena contada que vira cena encenada ---------- */
  (function () {
    var PASSO = 1.5;
    laco("li-cena", function (box) {
      var de = [].slice.call(box.querySelectorAll("[data-de]"));
      var para = [].slice.call(box.querySelectorAll("[data-para]"));
      var setas = [].slice.call(box.querySelectorAll("[data-seta]"));
      var surgem = [].slice.call(box.querySelectorAll("[data-surge]"));
      var n = 0;
      de.forEach(function (m) {
        n = Math.max(n, +m.getAttribute("data-de"));
        m.style.borderRadius = "8px"; m.style.padding = "0 4px"; m.style.transition = "none";
        m.style.boxDecorationBreak = "clone"; m.style.webkitBoxDecorationBreak = "clone";
      });
      para.concat(setas, surgem).forEach(function (s) { s.style.transition = "none"; });
      return { de: de, para: para, setas: setas, surgem: surgem, n: n, fim: n * PASSO + 0.4 + surgem.length * 0.7 + 0.6 };
    }, function (e, t) {
      e.de.forEach(function (m) {
        var k = +m.getAttribute("data-de"), a = faixa(t, (k - 1) * PASSO, (k - 1) * PASSO + 0.5);
        m.style.backgroundColor = "rgba(255,235,160," + (0.98 * a).toFixed(3) + ")";
        m.style.boxShadow = a > 0 ? "0 3px 0 0 rgba(201,154,0," + (0.95 * a).toFixed(3) + ")" : "none";
      });
      e.setas.forEach(function (s) {
        var k = +s.getAttribute("data-seta"), a = faixa(t, (k - 1) * PASSO + 0.5, (k - 1) * PASSO + 0.9);
        s.style.opacity = a.toFixed(3);
        s.style.transform = "translateX(" + (-20 * (1 - a)).toFixed(1) + "px)";
      });
      e.para.forEach(function (s) {
        var k = +s.getAttribute("data-para"), a = faixa(t, (k - 1) * PASSO + 0.7, (k - 1) * PASSO + 1.2);
        s.style.opacity = a.toFixed(3);
        s.style.transform = "translateX(" + (-24 * (1 - a)).toFixed(1) + "px)";
      });
      var t1 = e.n * PASSO + 0.4;
      e.surgem.forEach(function (s, i) {
        var a = faixa(t, t1 + i * 0.7, t1 + i * 0.7 + 0.7);
        s.style.opacity = a.toFixed(3);
        s.style.transform = "translateY(" + (12 * (1 - a)).toFixed(1) + "px)";
      });
    });
  })();
})();
