/* Animações do Português do PISM I: Pronomes (Morfologia, 3.3; Partes 1 e 2). Prefixo pr-.
   Em Português, a "figura que se move" mostra a operação de leitura, nunca enfeite. Aqui, o pronome como recurso de
   coesão e de sentido: a seta que sai do pronome e volta ao nome que ele retoma; o relativo que retoma e, ao mesmo
   tempo, junta duas frases numa; o demonstrativo que aponta para trás (esse) ou para a frente (este); o "seu" com dois
   donos possíveis; este, esse e aquele no espaço de quem fala e de quem ouve.
   Regras do repositório: só se move a tela aberta e depois que a figura aparece; ao sair, o motor chama zera.
   Cada figura roda uma vez e fica parada no quadro final (nada de piscar em laço).
   Com prefers-reduced-motion, cada figura aparece direto no quadro final.
   - pr-cena: as palavras de um trecho de HTML fazem, passo a passo, o que diz data-faz (marca, alvo, risca, some,
       encolhe, surge, cresce, seta); a seta vai do pronome (data-para) ao termo retomado (data-id). Detalhes abaixo.
   - pr-marca: marca-texto rosa (data-marca="1", "2"...), depois os data-surge.
   - pr-espaco: este, esse e aquele no espaço (perto de quem fala, perto de quem ouve, longe dos dois). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#E8408A", forte: "#CC2A72", escura: "#4A0F2B", clara: "#FFE8F1", media: "#F7B8D2",
              roxo: "#6551D1", titulo: "#3F2FA0", lilas: "#F1EEFD", lilas2: "#E4DEFB", linha: "#BFB6E6", amarelo: "#FFD10C",
              carvao: "#292B2C", cinza: "#5E5A70", apagado: "#9A96AA", branco: "#FFFFFF", teal: "#0F8B8D", verde: "#1F9D62" };

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": "700", "font-size": "26", fill: COR.carvao }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function reduz() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function suave(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function faixa(t, a, b) { return suave((t - a) / (b - a)); }
  function mix(a, b, k) { return a + (b - a) * k; }
  function rgba(hex, a) {
    var n = parseInt(hex.slice(1), 16);
    return "rgba(" + (n >> 16) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + Math.max(0, Math.min(1, a)).toFixed(3) + ")";
  }
  function tela(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE, "aria-hidden": "true" }, box);
  }
  var regua = null;
  function largura(s, fs, peso) {
    try {
      if (!regua) regua = document.createElement("canvas").getContext("2d");
      regua.font = (peso || 700) + " " + fs + "px Figtree, 'Segoe UI', sans-serif";
      return regua.measureText(s).width;
    } catch (e) { return s.length * fs * 0.56; }
  }

  /* Fábrica: monta(box) devolve o estado (com e.fim, a duração); desenha(estado, t em segundos). */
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

  /* ---------- Cena de texto: o que acontece com as palavras, passo a passo ----------
     Dentro do contêiner (data-anima="pr-cena"), cada elemento com data-k="n" (n = 1, 2, 3... ou 1.5) faz, no passo n,
     o que diz data-faz (uma ou mais ações, separadas por espaço):
       marca   marca-texto rosa (a pista, o pronome, a palavra que retoma);
       alvo    fundo lilás com risco roxo (o termo retomado, o antecedente);
       risca   a palavra é riscada e fica cinza (o que sai: apagamento, repetição);
       some    a palavra desaparece; com encolhe, o espaço dela fecha e o texto se junta;
       encolhe a largura vai a zero (use em trechos curtos, numa linha só);
       surge   aparece (comece o elemento com style="opacity:0"); com cresce, abre espaço no meio da frase;
       cresce  a largura vai de zero ao tamanho do elemento;
       seta    uma seta sai deste elemento e vai até o(s) elemento(s) com data-id igual a data-para (vários: separados
               por espaço); data-arco="baixo" faz a curva por baixo; data-duvida desenha a seta tracejada com "?"
               (as duas leituras de uma ambiguidade).
     Cada passo dura data-passo-s segundos (padrão 1,1). Fica parado no quadro final. */
  (function () {
    function mede(box, x, svg) {
      var rb = svg.getBoundingClientRect(), r = x.getBoundingClientRect();
      var k = box.offsetWidth ? box.getBoundingClientRect().width / box.offsetWidth : 1;
      if (!k) k = 1;
      return { x0: (r.left - rb.left) / k, y0: (r.top - rb.top) / k, x1: (r.right - rb.left) / k, y1: (r.bottom - rb.top) / k };
    }
    laco("pr-cena", function (box) {
      var velho = box.querySelector("svg.pr-setas");
      if (velho) velho.remove();
      var P = +(box.getAttribute("data-passo-s") || 1.1);
      var itens = [].slice.call(box.querySelectorAll("[data-k]")).map(function (x) {
        var faz = (x.getAttribute("data-faz") || "").split(/\s+/);
        x.style.transition = "none";
        var item = { el: x, k: +x.getAttribute("data-k"), faz: faz, w: 0 };
        if (faz.indexOf("marca") >= 0 || faz.indexOf("alvo") >= 0) { x.style.borderRadius = "8px"; x.style.boxDecorationBreak = "clone"; x.style.webkitBoxDecorationBreak = "clone"; }
        if (faz.indexOf("encolhe") >= 0 || faz.indexOf("cresce") >= 0) {
          x.style.display = "inline-block"; x.style.whiteSpace = "nowrap"; x.style.overflow = "hidden"; x.style.verticalAlign = "top";
          x.style.maxWidth = "none";
          item.w = x.scrollWidth + 2;
        }
        return item;
      });
      var n = 0;
      itens.forEach(function (i) { n = Math.max(n, i.k); });
      var svg = el("svg", { "class": "pr-setas", "aria-hidden": "true",
        style: "position:absolute;left:0;top:0;width:" + box.clientWidth + "px;height:" + box.clientHeight + "px;overflow:visible;pointer-events:none;z-index:3;" + FONTE });
      box.appendChild(svg);
      var setas = [];
      itens.forEach(function (i) {
        if (i.faz.indexOf("seta") < 0) return;
        (i.el.getAttribute("data-para") || "").split(/\s+/).forEach(function (id) {
          var alvo = box.querySelector('[data-id="' + id + '"]');
          if (!alvo) return;
          var duvida = i.el.hasAttribute("data-duvida");
          var g = el("g", {}, svg);
          var p = el("path", { fill: "none", stroke: duvida ? COR.roxo : COR.forte, "stroke-width": 4, "stroke-linecap": "round" }, g);
          var cab = el("path", { d: "M0 0 L-16 -9 L-16 9 Z", fill: duvida ? COR.roxo : COR.forte }, g);
          var q = duvida ? txt(g, 0, 0, "?", { "font-size": "34", "font-weight": "800", fill: COR.roxo, "text-anchor": "middle" }) : null;
          setas.push({ de: i.el, para: alvo, k: i.k, g: g, p: p, cab: cab, q: q, duvida: duvida, baixo: i.el.getAttribute("data-arco") === "baixo" });
        });
      });
      return { box: box, svg: svg, itens: itens, setas: setas, P: P, n: n, fim: n * P + 0.6 };
    }, function (e, t) {
      e.itens.forEach(function (i) {
        var a = faixa(t, (i.k - 1) * e.P, (i.k - 1) * e.P + 0.7);
        var s = i.el.style, f = i.faz;
        if (f.indexOf("marca") >= 0) {
          s.backgroundColor = "rgba(247,184,210," + (0.95 * a).toFixed(3) + ")";
          s.boxShadow = a > 0 ? "0 3px 0 0 rgba(204,42,114," + (0.9 * a).toFixed(3) + ")" : "none";
        }
        if (f.indexOf("alvo") >= 0) {
          s.backgroundColor = rgba("#E4DEFB", a);
          s.boxShadow = a > 0 ? "0 3px 0 0 " + rgba("#6551D1", 0.9 * a) : "none";
        }
        if (f.indexOf("risca") >= 0) {
          s.textDecorationLine = a > 0.05 ? "line-through" : "none";
          s.textDecorationColor = rgba(COR.forte, a);
          s.textDecorationThickness = "4px";
          s.color = a > 0 ? rgba("#8E8A9E", 0.4 + 0.6 * a) : "";
        }
        if (f.indexOf("some") >= 0) s.opacity = (1 - a).toFixed(3);
        if (f.indexOf("surge") >= 0) s.opacity = a.toFixed(3);
        if (f.indexOf("encolhe") >= 0) s.maxWidth = (i.w * (1 - a)).toFixed(1) + "px";
        if (f.indexOf("cresce") >= 0) s.maxWidth = (i.w * a).toFixed(1) + "px";
      });
      e.setas.forEach(function (s) {
        var t0 = (s.k - 1) * e.P + 0.25;
        var a = faixa(t, t0, t0 + 0.75);
        if (a <= 0.001) { s.g.setAttribute("opacity", "0"); return; }
        s.g.setAttribute("opacity", "1");
        var A = mede(e.box, s.de, e.svg), B = mede(e.box, s.para, e.svg);
        var xa = (A.x0 + A.x1) / 2, xb = (B.x0 + B.x1) / 2, ya, yb, yc, lift;
        lift = s.duvida ? Math.max(50, Math.min(150, 40 + 0.3 * Math.abs(xb - xa))) : Math.max(34, Math.min(110, 30 + 0.16 * Math.abs(xb - xa)));
        if (s.baixo) { ya = A.y1 + 4; yb = B.y1 + 6; yc = Math.max(ya, yb) + lift; }
        else { ya = A.y0 - 2; yb = B.y0 - 4; yc = Math.min(ya, yb) - lift; }
        var d = "M" + xa.toFixed(1) + " " + ya.toFixed(1) + " C" + xa.toFixed(1) + " " + yc.toFixed(1) + " " + xb.toFixed(1) + " " + yc.toFixed(1) + " " + xb.toFixed(1) + " " + yb.toFixed(1);
        s.p.setAttribute("d", d);
        var L = s.p.getTotalLength ? s.p.getTotalLength() : 400;
        if (s.duvida) {
          s.p.setAttribute("stroke-dasharray", "12 9");
          s.p.removeAttribute("stroke-dashoffset");
          s.g.setAttribute("opacity", a.toFixed(3));
        } else {
          s.p.setAttribute("stroke-dasharray", L.toFixed(1) + " " + (L + 10).toFixed(1));
          s.p.setAttribute("stroke-dashoffset", (L * (1 - a)).toFixed(1));
        }
        var ang = s.baixo ? -90 : 90;
        s.cab.setAttribute("transform", "translate(" + xb.toFixed(1) + " " + yb.toFixed(1) + ") rotate(" + ang + ")");
        s.cab.setAttribute("opacity", s.duvida ? "1" : faixa(a, 0.85, 1).toFixed(3));
        if (s.q) { s.q.setAttribute("x", ((xa + xb) / 2).toFixed(1)); s.q.setAttribute("y", (0.125 * ya + 0.75 * yc + 0.125 * yb + (s.baixo ? 34 : -12)).toFixed(1)); }
      });
    });
  })();

  /* ---------- Marca-texto rosa: pistas que acendem no próprio texto (como o cs-marca do Português do IF) ----------
     data-marca="1", "2"... acendem em ordem; depois aparecem os data-surge (comece-os com style="opacity:0"). */
  (function () {
    var PASSO = 1.1;
    laco("pr-marca", function (box) {
      var marcas = [].slice.call(box.querySelectorAll("[data-marca]"));
      var surge = [].slice.call(box.querySelectorAll("[data-surge]"));
      var n = 0;
      marcas.forEach(function (m) {
        n = Math.max(n, +m.getAttribute("data-marca"));
        m.style.borderRadius = "8px";
        m.style.padding = "0 4px";
        m.style.transition = "none";
        m.style.boxDecorationBreak = "clone";
        m.style.webkitBoxDecorationBreak = "clone";
      });
      surge.forEach(function (s) { s.style.transition = "none"; });
      return { marcas: marcas, surge: surge, n: n, fim: n * PASSO + 0.2 + surge.length * 0.7 + 0.8 };
    }, function (e, t) {
      e.marcas.forEach(function (m) {
        var k = +m.getAttribute("data-marca");
        var a = faixa(t, (k - 1) * PASSO, (k - 1) * PASSO + 0.6);
        m.style.backgroundColor = "rgba(247,184,210," + (0.95 * a).toFixed(3) + ")";
        m.style.boxShadow = a > 0 ? "0 3px 0 0 rgba(204,42,114," + (0.9 * a).toFixed(3) + ")" : "none";
      });
      var t1 = e.n * PASSO + 0.2;
      e.surge.forEach(function (s, i) {
        var a = faixa(t, t1 + i * 0.7, t1 + i * 0.7 + 0.7);
        s.style.opacity = a.toFixed(3);
        s.style.transform = "translateY(" + (12 * (1 - a)).toFixed(1) + "px)";
      });
    });
  })();

  /* ---------- Este, esse e aquele no espaço ----------
     Quem fala (rosa) e quem ouve (roxo); um livro perto de cada um e um longe dos dois. Cada livro ganha o seu
     demonstrativo: este (perto de quem fala), esse (perto de quem ouve), aquele (longe dos dois). */
  laco("pr-espaco", function (box) {
    var W = 1240, H = 360, svg = tela(box, W, H);
    function pessoa(x, cor, rot, sub) {
      var g = el("g", {}, svg);
      el("circle", { cx: x, cy: 96, r: 34, fill: cor }, g);
      el("rect", { x: x - 50, y: 138, width: 100, height: 108, rx: 44, fill: cor }, g);
      txt(g, x, 290, rot, { "text-anchor": "middle", "font-size": "28", "font-weight": "800", fill: COR.carvao });
      txt(g, x, 322, sub, { "text-anchor": "middle", "font-size": "24", "font-weight": "600", fill: COR.cinza });
      return g;
    }
    var zonaA = el("circle", { cx: 200, cy: 172, r: 158, fill: COR.clara, stroke: COR.d, "stroke-width": 3, "stroke-dasharray": "10 8" }, svg);
    var zonaB = el("circle", { cx: 720, cy: 172, r: 158, fill: COR.lilas, stroke: COR.roxo, "stroke-width": 3, "stroke-dasharray": "10 8" }, svg);
    var linhas = el("g", { stroke: COR.cinza, "stroke-width": 3, "stroke-dasharray": "6 9", fill: "none" }, svg);
    el("path", { d: "M250 100 C600 0 900 0 1120 100" }, linhas);
    el("path", { d: "M770 110 C900 50 1020 50 1120 110" }, linhas);
    var pA = pessoa(200, COR.d, "quem fala", "(eu)");
    var pB = pessoa(720, COR.roxo, "quem ouve", "(você)");
    function livro(x, y, esc, cor, rotulo) {
      var g = el("g", {}, svg);
      var b = el("g", { transform: "translate(" + x + " " + y + ") scale(" + esc + ")" }, g);
      el("rect", { x: -30, y: -40, width: 60, height: 80, rx: 8, fill: cor }, b);
      el("rect", { x: -20, y: -28, width: 40, height: 8, rx: 4, fill: "#fff", "fill-opacity": ".8" }, b);
      el("rect", { x: -20, y: -12, width: 28, height: 8, rx: 4, fill: "#fff", "fill-opacity": ".6" }, b);
      var w = largura(rotulo, 30, 800) + 36;
      var tg = el("g", {}, g);
      el("rect", { x: x - w / 2, y: y - 112, width: w, height: 50, rx: 25, fill: "#fff", stroke: cor, "stroke-width": 3 }, tg);
      txt(tg, x, y - 77, rotulo, { "text-anchor": "middle", "font-size": "30", "font-weight": "800", fill: cor === COR.cinza ? COR.carvao : cor });
      return { g: g, tg: tg };
    }
    var lA = livro(336, 214, 1, COR.forte, "este livro");
    var lB = livro(856, 214, 1, COR.roxo, "esse livro");
    var lC = livro(1150, 180, 0.8, COR.cinza, "aquele livro");
    var notaC = txt(svg, 1150, 270, "longe dos dois", { "text-anchor": "middle", "font-size": "24", "font-weight": "700", fill: COR.cinza });
    return { zonaA: zonaA, zonaB: zonaB, linhas: linhas, pA: pA, pB: pB, lA: lA, lB: lB, lC: lC, notaC: notaC, fim: 5.6 };
  }, function (e, t) {
    var a0 = faixa(t, 0, 0.7);
    e.pA.setAttribute("opacity", a0); e.pB.setAttribute("opacity", a0);
    var a1 = faixa(t, 1.0, 1.7), b1 = faixa(t, 1.5, 2.2);
    e.zonaA.setAttribute("opacity", (0.7 * a1).toFixed(3));
    e.lA.g.setAttribute("opacity", a1); e.lA.tg.setAttribute("opacity", b1);
    var a2 = faixa(t, 2.5, 3.2), b2 = faixa(t, 3.0, 3.7);
    e.zonaB.setAttribute("opacity", (0.7 * a2).toFixed(3));
    e.lB.g.setAttribute("opacity", a2); e.lB.tg.setAttribute("opacity", b2);
    var a3 = faixa(t, 4.0, 4.7), b3 = faixa(t, 4.5, 5.2);
    e.lC.g.setAttribute("opacity", a3); e.lC.tg.setAttribute("opacity", b3);
    e.linhas.setAttribute("opacity", (0.8 * a3).toFixed(3)); e.notaC.setAttribute("opacity", b3);
  });
})();
