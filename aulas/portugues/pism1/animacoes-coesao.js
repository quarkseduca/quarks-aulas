/* Animações do Português do PISM I: Coesão e coerência (1.3, Partes 1 e 2). Prefixo cc-.
   Em Português, a "figura que se move" mostra a operação de leitura: a palavra que acende como pista, a seta que liga a
   retomada ao termo retomado, o dado que puxa a informação nova na progressão do texto.
   Regras do repositório: só se move a tela aberta e depois que a figura aparece; ao sair, o motor chama zera.
   Cada figura anda uma vez e fica parada no quadro final (nada de piscar em laço).
   Com prefers-reduced-motion, cada figura aparece direto no quadro final.
   - cc-marca: cópia do cs-marca do Português do IF. Elementos com data-marca="1", "2"... acendem em ordem (marca-texto
       rosa); depois aparecem os elementos com data-surge.
   - cc-retoma: cópia do cs-retoma do Português do IF (setas de retomada), com uma mudança: quando a retomada está numa
       linha abaixo do termo, a seta sobe pelo vão entre as linhas e chega por baixo dele (não corta o texto). Cada termo retomado leva data-alvo="k" (ou
       "k1 k2", se é retomado mais de uma vez) e cada retomada (pronome, sinônimo, hiperônimo, expressão nominal) leva
       data-ref="k". Em ordem, a retomada acende, uma seta curva volta até o termo que ela retoma, e o termo acende.
       Com vários data-ref para o mesmo termo, a figura mostra a cadeia de retomada (Portal, animação lpcoesao).
       Elementos data-surge aparecem no fim.
   - cc-cadeia: as cadeias de retomada como figura (Portal, animação lpcoesao): data-cadeias="Marina>Ela|pronome|2>a dona|expressão nominal|6;..."
       (o referente, depois cada retomada com o recurso e a ordem em que aparece no texto). Em ordem, cada retomada entra
       na fila do seu referente, com a seta que aponta para trás.
   - cc-progressao: a progressão textual (Portal, "Progressão textual e coerência"). data-frases="dado|novo;dado|novo;..."
       Em data-modo="escada", o novo de uma frase desce e vira o dado da frase seguinte (a escada sobe para a direita);
       em data-modo="tema", o mesmo dado fica à esquerda e cada frase acrescenta um novo a ele. data-w, data-h (tamanho
       do desenho, igual ao da caixa) e data-fs (letra). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#E8408A", forte: "#CC2A72", escura: "#4A0F2B", clara: "#FFE8F1", media: "#F7B8D2",
              roxo: "#6551D1", titulo: "#3F2FA0", lilas: "#F1EEFD", linha: "#BFB6E6", amarelo: "#FFD10C",
              carvao: "#292B2C", cinza: "#5E5A70", barra: "#8B8898", branco: "#FFFFFF" };

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": "700", "font-size": "24", fill: COR.carvao }, at || {}), pai);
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

  /* ---------- 1. Marca-texto (cópia do lt-marca) ---------- */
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
    window.QuarksAnimacoes["cc-marca"] = {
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

  /* ---------- 2. Setas de retomada ---------- */
  (function () {
    var PASSO = 1.6;
    function pinta(m, a, forte) {
      m.style.backgroundColor = "rgba(" + (forte ? "247,184,210" : "241,238,253") + "," + (0.95 * a).toFixed(3) + ")";
      m.style.boxShadow = a > 0 ? "0 3px 0 0 rgba(" + (forte ? "204,42,114" : "101,81,209") + "," + (0.9 * a).toFixed(3) + ")" : "none";
    }
    function monta(box) {
      var refs = [].slice.call(box.querySelectorAll("[data-ref]"));
      var alvos = [].slice.call(box.querySelectorAll("[data-alvo]"));
      var surgem = [].slice.call(box.querySelectorAll("[data-surge]"));
      if (getComputedStyle(box).position === "static") box.style.position = "relative";
      var velho = box.querySelector(":scope > svg.cc-setas");
      if (velho) velho.remove();
      var svg = el("svg", { "class": "cc-setas", "aria-hidden": "true", style: "position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;pointer-events:none" });
      box.appendChild(svg);
      [].concat(refs, alvos).forEach(function (m) { m.style.borderRadius = "8px"; m.style.padding = "0 4px"; });
      var n = 0;
      refs.forEach(function (r) { n = Math.max(n, +r.getAttribute("data-ref")); });
      return { box: box, svg: svg, refs: refs, alvos: alvos, surgem: surgem, n: n, setas: null };
    }
    function medeSetas(e) {
      /* posições medidas na tela já montada; o palco pode estar em escala, por isso divide pela escala */
      var caixa = e.box.getBoundingClientRect();
      var esc = e.box.offsetWidth ? caixa.width / e.box.offsetWidth : 1;
      if (!esc) esc = 1;
      e.svg.innerHTML = "";
      var defs = el("defs", {}, e.svg);
      var mk = el("marker", { id: "cc-ponta-" + Math.random().toString(36).slice(2, 7), viewBox: "0 0 10 10", refX: "8", refY: "5", markerWidth: "7", markerHeight: "7", orient: "auto-start-reverse" }, defs);
      el("path", { d: "M0 0 L10 5 L0 10 z", fill: COR.forte }, mk);
      var idm = mk.getAttribute("id");
      e.setas = e.refs.map(function (r) {
        var k = r.getAttribute("data-ref");
        var alvo = e.alvos.filter(function (a) { return a.getAttribute("data-alvo").split(/\s+/).indexOf(k) >= 0; })[0];
        if (!alvo) return null;
        var rr = r.getBoundingClientRect(), ra = alvo.getBoundingClientRect();
        var x1 = (rr.left + rr.width / 2 - caixa.left) / esc, y1 = (rr.top - caixa.top) / esc - 2;
        var x2 = (ra.left + ra.width / 2 - caixa.left) / esc, y2 = (ra.top - caixa.top) / esc - 2;
        var mesmo = Math.abs(y1 - y2) < 8;
        var d;
        if (mesmo || y1 < y2) {
          var alto = Math.min(y1, y2) - (mesmo ? 40 : 30) - 22 * ((+k - 1) % 4);
          d = "M" + x1.toFixed(1) + " " + y1.toFixed(1) + " C" + x1.toFixed(1) + " " + alto.toFixed(1) + " " + x2.toFixed(1) + " " + alto.toFixed(1) + " " + x2.toFixed(1) + " " + y2.toFixed(1);
        } else {
          /* PISM I: retomada numa linha de baixo: a seta sobe pelo vão entre as linhas e chega por baixo do termo */
          var yb = (ra.bottom - caixa.top) / esc + 4, meio = (y1 + yb) / 2;
          d = "M" + x1.toFixed(1) + " " + y1.toFixed(1) + " C" + x1.toFixed(1) + " " + meio.toFixed(1) + " " + x2.toFixed(1) + " " + meio.toFixed(1) + " " + x2.toFixed(1) + " " + yb.toFixed(1);
        }
        var p = el("path", { d: d, fill: "none", stroke: COR.forte, "stroke-width": "4", "stroke-linecap": "round", "marker-end": "url(#" + idm + ")" }, e.svg);
        var L = p.getTotalLength ? p.getTotalLength() : 400;
        p.setAttribute("stroke-dasharray", L.toFixed(1));
        p.setAttribute("stroke-dashoffset", L.toFixed(1));
        return { k: +k, ref: r, alvo: alvo, p: p, L: L };
      });
    }
    function desenha(e, t) {
      if (!e.setas) medeSetas(e);
      e.setas.forEach(function (s) {
        if (!s) return;
        var t0 = (s.k - 1) * PASSO;
        var a1 = faixa(t, t0, t0 + 0.4);
        var a2 = faixa(t, t0 + 0.4, t0 + 1.1);
        var a3 = faixa(t, t0 + 1.0, t0 + 1.4);
        pinta(s.ref, a1, true);
        s.p.setAttribute("stroke-dashoffset", (s.L * (1 - a2)).toFixed(1));
        s.p.style.opacity = a2 > 0 ? 1 : 0;
        pinta(s.alvo, a3, false);
      });
      var t1 = e.n * PASSO + 0.2;
      e.surgem.forEach(function (s, i) {
        var a = faixa(t, t1 + i * 0.7, t1 + i * 0.7 + 0.7);
        s.style.opacity = a.toFixed(3);
        s.style.transform = "translateY(" + (12 * (1 - a)).toFixed(1) + "px)";
      });
    }
    function fimDe(e) { return e.n * PASSO + 0.2 + e.surgem.length * 0.7 + 0.8; }
    window.QuarksAnimacoes["cc-retoma"] = {
      inicia: function (box) { var e = box._estado = monta(box); requestAnimationFrame(function () { if (box._estado === e) desenha(e, 99); }); },
      zera: function (box) { var e = box._estado = monta(box); requestAnimationFrame(function () { if (box._estado === e) desenha(e, 99); }); },
      roda: function (box) {
        var e = box._estado = monta(box);
        var fim = fimDe(e);
        requestAnimationFrame(function () {
          if (box._estado !== e) return;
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
        });
      }
    };
  })();

  /* ---------- 3. A progressão: o dado puxa o novo ---------- */
  var regua = null;
  function largura(s, fs, peso) {
    try {
      if (!regua) regua = document.createElement("canvas").getContext("2d");
      regua.font = (peso || 700) + " " + fs + "px Figtree, 'Segoe UI', sans-serif";
      return regua.measureText(s).width;
    } catch (e) { return s.length * fs * 0.56; }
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
  laco("cc-progressao", function (box) {
    var W = +(box.getAttribute("data-w") || 1200), H = +(box.getAttribute("data-h") || 300);
    var s = tela(box, W, H);
    var modo = box.getAttribute("data-modo") || "escada";
    var fs = +(box.getAttribute("data-fs") || 28);
    var frases = (box.getAttribute("data-frases") || "").split(";").map(function (f) { return f.split("|"); });
    var bh = fs + 26, dy = bh + 26, pad = 16, ytop = 50;
    txt(s, 0, 24, "dado", { "font-size": "23", "font-weight": "800", fill: COR.roxo });
    el("rect", { x: 64, y: 6, width: 26, height: 22, rx: 6, fill: COR.lilas, stroke: COR.roxo, "stroke-width": 2 }, s);
    txt(s, 116, 24, "novo", { "font-size": "23", "font-weight": "800", fill: COR.forte });
    el("rect", { x: 178, y: 6, width: 26, height: 22, rx: 6, fill: COR.clara, stroke: COR.forte, "stroke-width": 2 }, s);
    var linhas = [], x = 0;
    var tw = 0;
    if (modo === "tema") tw = largura(frases[0][0], fs, 800) + 2 * pad;
    frases.forEach(function (f, i) {
      var y = ytop + i * dy;
      var wd = largura(f[0], fs, 800) + 2 * pad, wn = largura(f[1], fs, 700) + 2 * pad;
      var xd = modo === "tema" ? 0 : x, xn = modo === "tema" ? tw + 70 : x + wd + 12;
      var gd = el("g", {}, s), gn = el("g", {}, s);
      if (modo !== "tema" || i === 0) {
        el("rect", { x: xd, y: modo === "tema" ? y + (frases.length - 1) * dy / 2 : y, width: wd, height: bh, rx: 14, fill: COR.lilas, stroke: COR.roxo, "stroke-width": 2 }, gd);
        txt(gd, xd + pad, (modo === "tema" ? y + (frases.length - 1) * dy / 2 : y) + bh / 2 + fs * 0.36, f[0], { "font-size": fs, "font-weight": "800", fill: COR.titulo });
      }
      el("rect", { x: xn, y: y, width: wn, height: bh, rx: 14, fill: COR.clara, stroke: COR.forte, "stroke-width": 2 }, gn);
      txt(gn, xn + pad, y + bh / 2 + fs * 0.36, f[1], { "font-size": fs, "font-weight": "700", fill: COR.carvao });
      var seta = null;
      if (modo === "tema") {
        var yc = ytop + (frases.length - 1) * dy / 2 + bh / 2;
        seta = el("path", { d: "M" + (tw + 6) + " " + yc + " C" + (tw + 40) + " " + yc + " " + (tw + 30) + " " + (y + bh / 2) + " " + (xn - 8) + " " + (y + bh / 2), stroke: COR.roxo, "stroke-width": 4, fill: "none", "stroke-linecap": "round" }, s);
      } else if (i > 0) {
        var p = linhas[i - 1];
        seta = el("path", { d: "M" + (p.xn + 30) + " " + (p.y + bh) + " L" + (p.xn + 30) + " " + (y - 2), stroke: COR.forte, "stroke-width": 4, fill: "none", "stroke-linecap": "round" }, s);
      }
      if (seta) {
        var L = seta.getTotalLength ? seta.getTotalLength() : 100;
        seta.setAttribute("stroke-dasharray", L.toFixed(1));
        seta.setAttribute("stroke-dashoffset", L.toFixed(1));
        seta._L = L;
      }
      linhas.push({ gd: gd, gn: gn, seta: seta, xn: xn, y: y, i: i });
      if (modo !== "tema") x = xn;
    });
    return { linhas: linhas, modo: modo, fim: 0.4 + frases.length * 1.5 + 0.6 };
  }, function (e, t) {
    e.linhas.forEach(function (l) {
      var t0 = 0.4 + l.i * 1.5;
      var ad = l.i === 0 ? faixa(t, t0, t0 + 0.5) : faixa(t, t0, t0 + 0.5);
      var an = faixa(t, t0 + 0.7, t0 + 1.2);
      l.gd.style.opacity = ad.toFixed(3);
      l.gn.style.opacity = an.toFixed(3);
      l.gn.setAttribute("transform", "translate(" + (18 * (1 - an)).toFixed(1) + " 0)");
      if (l.seta) {
        var as = e.modo === "tema" ? faixa(t, t0 + 0.3, t0 + 0.8) : faixa(t, t0 - 0.4, t0 + 0.1);
        l.seta.setAttribute("stroke-dashoffset", (l.seta._L * (1 - as)).toFixed(1));
        l.seta.style.opacity = as > 0 ? 1 : 0;
      }
    });
  });

  /* ---------- 4. As cadeias de retomada (Portal, animação lpcoesao) ---------- */
  laco("cc-cadeia", function (box) {
    var W = +(box.getAttribute("data-w") || 1760), H = +(box.getAttribute("data-h") || 300);
    var s = tela(box, W, H);
    var fs = +(box.getAttribute("data-fs") || 28);
    var cad = (box.getAttribute("data-cadeias") || "").split(";").map(function (c) {
      return c.split(">").map(function (it, i) {
        var p = it.split("|"), k = i === 0 ? 0 : +(p[2] || i);
        return { t: p[0], r: p[1] || "", k: k };
      });
    });
    var bh = fs + 26, dy = bh + 52, gap = 64, pad = 16;
    var n = 0, itens = [];
    cad.forEach(function (c, j) {
      var x = 0, y = 4 + j * dy;
      c.forEach(function (it, i) {
        var w = Math.max(largura(it.t, fs, 800), it.r ? largura(it.r, 22, 600) : 0) + 2 * pad;
        var g = el("g", {}, s);
        el("rect", { x: x, y: y, width: w, height: bh, rx: 14, fill: i === 0 ? COR.lilas : COR.clara, stroke: i === 0 ? COR.roxo : COR.forte, "stroke-width": 2 }, g);
        txt(g, x + w / 2, y + bh / 2 + fs * 0.36, it.t, { "font-size": fs, "font-weight": "800", fill: i === 0 ? COR.titulo : COR.carvao, "text-anchor": "middle" });
        if (it.r) txt(g, x + w / 2, y + bh + 26, it.r, { "font-size": "22", "font-weight": "600", fill: COR.cinza, "text-anchor": "middle" });
        var seta = null;
        if (i > 0) {
          seta = el("path", { d: "M" + (x - 8) + " " + (y + bh / 2) + " L" + (x - gap + 10) + " " + (y + bh / 2), stroke: COR.forte, "stroke-width": 4, fill: "none", "stroke-linecap": "round" }, s);
          el("path", { d: "M" + (x - gap + 22) + " " + (y + bh / 2 - 10) + " L" + (x - gap + 8) + " " + (y + bh / 2) + " L" + (x - gap + 22) + " " + (y + bh / 2 + 10), stroke: COR.forte, "stroke-width": 4, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round", "class": "ponta" }, s);
          seta = { linha: seta, ponta: s.lastChild };
        }
        itens.push({ g: g, seta: seta, k: it.k });
        n = Math.max(n, it.k);
        x += w + gap;
      });
    });
    return { itens: itens, fim: 0.5 + n * 0.9 + 0.6 };
  }, function (e, t) {
    e.itens.forEach(function (it) {
      var t0 = it.k === 0 ? 0 : 0.5 + (it.k - 1) * 0.9;
      var a = faixa(t, t0, t0 + 0.5);
      it.g.style.opacity = a.toFixed(3);
      it.g.setAttribute("transform", "translate(" + (14 * (1 - a)).toFixed(1) + " 0)");
      if (it.seta) {
        var b = faixa(t, t0 + 0.3, t0 + 0.7);
        it.seta.linha.style.opacity = b.toFixed(3);
        it.seta.ponta.style.opacity = b.toFixed(3);
      }
    });
  });
})();
