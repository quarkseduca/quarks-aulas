/* Animações de Português do IF: Norma-padrão no texto (5.5 Regência e crase) e Recursos expressivos (6.1 Estrutura do poema).
   Em Português, a "figura que se move" mostra o conteúdo: a preposição que acende ao lado do verbo, o "a" que se junta
   ao outro "a" e ganha o acento grave, as sílabas que se fundem e param na tônica, as letras do esquema de rimas.
   Regra: só se movem na tela aberta e depois que a figura aparece; ao sair da tela, o motor chama zera.
   Cada figura se monta uma vez e fica parada no quadro final (nada de piscar em laço).
   Com prefers-reduced-motion, cada figura aparece direto no quadro final.
   Nomes com o prefixo rg- (cópia das funções do piloto animacoes-leitura.js, com outro prefixo).
   - rg-marca: os elementos com data-marca="1", "2"... de um trecho de HTML acendem em ordem (marca-texto rosa);
       depois aparecem os com data-surge (a conclusão).
   - rg-crase: a preposição "a" e o artigo "a" entram, se juntam num "a" só e recebem o acento grave: a + a = à.
   - rg-silabas: data-s="Mi|nha|ter|ra|tem|pal|mei|ras" (sílabas gramaticais), data-j="3,6" (índices que se juntam com
       a sílaba seguinte, vogais que se encontram), data-t="6" (índice da última tônica). As caixas entram uma a uma,
       as vogais vizinhas se fundem, o que vem depois da tônica apaga e os números contam as sílabas poéticas.
   - rg-rimas: os versos com data-rima="A", "B"... ganham, em ordem, a letra do esquema de rimas, e a palavra final
       (span data-fim) acende com a cor da letra. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#E8408A", forte: "#CC2A72", escura: "#4A0F2B", clara: "#FFE8F1", media: "#F7B8D2",
              roxo: "#6551D1", titulo: "#3F2FA0", lilas: "#F1EEFD", linha: "#BFB6E6", amarelo: "#FFD10C",
              carvao: "#292B2C", cinza: "#5E5A70", verde: "#1F9D62", teal: "#0F8B8D", branco: "#FFFFFF" };

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function reduz() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function suave(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function faixa(t, a, b) { return suave((t - a) / (b - a)); }
  function mix(a, b, k) { return a + (b - a) * k; }
  function tela(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE, "aria-hidden": "true" }, box);
  }

  /* Fábrica: monta(box) devolve o estado e o instante final; desenha(estado, t em segundos). */
  function laco(nome, monta, desenha) {
    window.QuarksAnimacoes[nome] = {
      inicia: function (box) { var e = box._estado = monta(box); desenha(e, e.fim); },
      zera: function (box) { var e = box._estado = monta(box); desenha(e, e.fim); },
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

  /* ---------- 1. Marca-texto (cópia de lt-marca) ---------- */
  (function () {
    var PASSO = 1.1;
    laco("rg-marca", function (box) {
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
      return { marcas: marcas, surgem: surgem, n: n, fim: n * PASSO + 0.2 + surgem.length * 0.7 + 0.8 };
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
    });
  })();

  /* ---------- 2. a + a = à ---------- */
  laco("rg-crase", function (box) {
    var s = tela(box, 1000, 300);
    function ficha(cor, fundo, rotulo) {
      var g = el("g", {}, s);
      el("rect", { x: -70, y: -70, width: 140, height: 140, rx: 34, fill: fundo, stroke: cor, "stroke-width": 5 }, g);
      var l = el("text", { x: 0, y: 30, "text-anchor": "middle", "font-size": 92, "font-weight": 800, fill: cor }, g);
      l.textContent = "a";
      var r = el("text", { x: 0, y: 118, "text-anchor": "middle", "font-size": 28, "font-weight": 700, fill: COR.cinza }, g);
      r.textContent = rotulo;
      return { g: g, r: r };
    }
    var p = ficha(COR.roxo, COR.lilas, "preposição");
    var a = ficha(COR.forte, COR.clara, "artigo");
    var mais = el("text", { x: 500, y: 140, "text-anchor": "middle", "font-size": 70, "font-weight": 800, fill: COR.cinza }, s);
    mais.textContent = "+";
    var junto = el("g", {}, s);
    el("rect", { x: 430, y: 40, width: 140, height: 140, rx: 34, fill: COR.amarelo, stroke: COR.carvao, "stroke-width": 5 }, junto);
    var la = el("text", { x: 500, y: 140, "text-anchor": "middle", "font-size": 92, "font-weight": 800, fill: COR.carvao }, junto);
    la.textContent = "a";
    var acento = el("path", { d: "M478 52 L506 82", stroke: COR.carvao, "stroke-width": 11, "stroke-linecap": "round", fill: "none" }, junto);
    var rot = el("text", { x: 500, y: 238, "text-anchor": "middle", "font-size": 30, "font-weight": 800, fill: COR.forte }, s);
    rot.textContent = "crase: o acento grave marca a fusão";
    return { p: p, a: a, mais: mais, junto: junto, acento: acento, rot: rot, fim: 4.6 };
  }, function (e, t) {
    var ap = faixa(t, 0, 0.7), aa = faixa(t, 0.5, 1.2), vai = faixa(t, 1.7, 2.9);
    var xp = mix(260, 500, vai), xa = mix(740, 500, vai);
    e.p.g.setAttribute("transform", "translate(" + xp + ",110)");
    e.a.g.setAttribute("transform", "translate(" + xa + ",110)");
    e.p.g.setAttribute("opacity", (ap * (1 - faixa(t, 2.7, 3.0))).toFixed(3));
    e.a.g.setAttribute("opacity", (aa * (1 - faixa(t, 2.7, 3.0))).toFixed(3));
    e.mais.setAttribute("opacity", (aa * (1 - faixa(t, 1.6, 2.1))).toFixed(3));
    e.junto.setAttribute("opacity", faixa(t, 2.7, 3.0).toFixed(3));
    var c = faixa(t, 3.1, 3.7);
    e.acento.setAttribute("opacity", c.toFixed(3));
    e.acento.setAttribute("transform", "translate(0," + (-40 * (1 - c)).toFixed(1) + ")");
    e.rot.setAttribute("opacity", faixa(t, 3.7, 4.3).toFixed(3));
  });

  /* ---------- 3. Contar sílabas poéticas ---------- */
  laco("rg-silabas", function (box) {
    var sil = (box.getAttribute("data-s") || "").split("|");
    var junta = (box.getAttribute("data-j") || "").split(",").filter(function (x) { return x !== ""; }).map(Number);
    var ton = +(box.getAttribute("data-t") || (sil.length - 1));
    var fs = +(box.getAttribute("data-fs") || 38);
    var cw = fs * 0.56, pad = 16, gap = 14, h = fs + 30;
    // grupos (sílabas poéticas)
    var grupos = [], g = [];
    sil.forEach(function (x, i) { g.push(i); if (junta.indexOf(i) < 0) { grupos.push(g); g = []; } });
    if (g.length) grupos.push(g);
    var larg = sil.map(function (x) { return Math.max(x.length, 1) * cw; });
    // layout A: cada sílaba numa caixa
    var xa = [], x = 0;
    sil.forEach(function (s0, i) { xa.push(x); x += larg[i] + 2 * pad + gap; });
    var totalA = x - gap;
    // layout B: cada grupo numa caixa; o texto das sílabas do grupo fica lado a lado, separado por um espaço curto
    var xb = [], gx = [], gw = [], txb = [];
    x = 0;
    grupos.forEach(function (gr) {
      var w = 2 * pad, tx = x + pad;
      gr.forEach(function (i, k) { txb[i] = tx + larg[i] / 2; tx += larg[i] + (k < gr.length - 1 ? cw * 0.35 : 0); w += larg[i] + (k < gr.length - 1 ? cw * 0.35 : 0); });
      gr.forEach(function (i) { xb[i] = x; });
      gx.push(x); gw.push(w);
      x += w + gap;
    });
    var totalB = x - gap;
    var W = Math.max(totalA, totalB) + 20, H = h + 150;
    var s = tela(box, W, H);
    var offA = (W - totalA) / 2, offB = (W - totalB) / 2;
    var y0 = 62;
    // primeiro todas as caixas, depois todos os textos (a caixa de uma sílaba não pode cobrir o texto da vizinha quando se juntam)
    var itens = sil.map(function (t0, i) {
      var gi = grupos.findIndex(function (gr) { return gr.indexOf(i) >= 0; });
      var r = el("rect", { y: y0, height: h, rx: 18, fill: COR.branco, stroke: COR.linha, "stroke-width": 3 }, s);
      return { r: r, gi: gi, i: i };
    });
    itens.forEach(function (it) {
      it.tx = el("text", { y: y0 + h / 2 + fs * 0.36, "text-anchor": "middle", "font-size": fs, "font-weight": 700, fill: COR.carvao }, s);
      it.tx.textContent = sil[it.i];
    });
    var nums = grupos.map(function (gr, k) {
      var n = el("text", { y: 42, "text-anchor": "middle", "font-size": 30, "font-weight": 800, fill: COR.forte }, s);
      n.textContent = String(k + 1);
      return n;
    });
    var gti = grupos.findIndex(function (gr) { return gr.indexOf(ton) >= 0; });
    var conta = el("text", { x: W / 2, y: y0 + h + 66, "text-anchor": "middle", "font-size": 32, "font-weight": 800, fill: COR.titulo }, s);
    var poet = gti + 1;
    var n0 = sil.length;
    var e = { itens: itens, nums: nums, grupos: grupos, gti: gti, ton: ton, xa: xa, xb: xb, txb: txb, larg: larg, gx: gx, gw: gw,
              offA: offA, offB: offB, pad: pad, conta: conta, poet: poet, n0: n0, n: sil.length };
    e.tA = 0.25 * e.n + 0.4;
    e.tB = e.tA + 0.8;
    e.tC = e.tB + 1.4;
    e.tD = e.tC + 0.6;
    e.fim = e.tD + 0.32 * poet + 1.0;
    return e;
  }, function (e, t) {
    var mor = faixa(t, e.tB, e.tB + 1.2);
    e.itens.forEach(function (it) {
      var i = it.i;
      var apar = faixa(t, i * 0.25, i * 0.25 + 0.4);
      var xA = e.offA + e.xa[i], wA = e.larg[i] + 2 * e.pad;
      var xB = e.offB + e.gx[it.gi], wB = e.gw[it.gi];
      var xr = mix(xA, xB, mor), wr = mix(wA, wB, mor);
      it.r.setAttribute("x", xr.toFixed(1));
      it.r.setAttribute("width", wr.toFixed(1));
      var ctA = xA + wA / 2, ctB = e.offB + e.txb[i];
      it.tx.setAttribute("x", mix(ctA, ctB, mor).toFixed(1));
      var depois = it.gi > e.gti;
      var apaga = depois ? faixa(t, e.tC, e.tC + 0.5) : 0;
      it.r.setAttribute("opacity", (apar * (1 - 0.75 * apaga)).toFixed(3));
      it.tx.setAttribute("opacity", (apar * (1 - 0.7 * apaga)).toFixed(3));
      it.tx.setAttribute("text-decoration", apaga > 0.5 ? "line-through" : "none");
      var tonica = it.gi === e.gti;
      var ac = tonica ? faixa(t, e.tC, e.tC + 0.5) : 0;
      it.r.setAttribute("fill", ac > 0.5 ? COR.clara : COR.branco);
      it.r.setAttribute("stroke", ac > 0.5 ? COR.forte : COR.linha);
      it.tx.setAttribute("fill", ac > 0.5 ? COR.forte : COR.carvao);
    });
    e.nums.forEach(function (n, k) {
      var ok = k <= e.gti;
      var a = ok ? faixa(t, e.tD + 0.32 * k, e.tD + 0.32 * k + 0.3) : 0;
      n.setAttribute("x", (e.offB + e.gx[k] + e.gw[k] / 2).toFixed(1));
      n.setAttribute("opacity", a.toFixed(3));
    });
    var fimNum = e.tD + 0.32 * e.poet + 0.2;
    if (t < e.tB) e.conta.textContent = "Sílabas da gramática: " + e.n0;
    else if (t < fimNum) e.conta.textContent = "Pelo som: junte as vogais e pare na tônica";
    else e.conta.textContent = "Sílabas poéticas: " + e.poet;
    e.conta.setAttribute("opacity", faixa(t, 0.2, 0.8).toFixed(3));
  });

  /* ---------- 4. Esquema de rimas ---------- */
  (function () {
    var CORES = { A: ["#E8408A", "#FFE8F1"], B: ["#6551D1", "#F1EEFD"], C: ["#0F8B8D", "#DDF4F4"], D: ["#1F9D62", "#DFF5EA"], E: ["#8A6A00", "#FFF4C2"] };
    var PASSO = 0.7;
    laco("rg-rimas", function (box) {
      var versos = [].slice.call(box.querySelectorAll("[data-rima]"));
      versos.forEach(function (v) {
        var b = v.querySelector(".rg-letra");
        if (!b) {
          b = document.createElement("b");
          b.className = "rg-letra";
          v.appendChild(b);
        }
        var L = v.getAttribute("data-rima"), c = CORES[L] || CORES.A;
        b.textContent = L;
        b.style.cssText = "display:inline-block;margin-left:14px;min-width:34px;text-align:center;border-radius:10px;font-size:0.8em;line-height:1.3;color:#fff;background:" + c[0] + ";transition:none";
        var f = v.querySelector("[data-fim]");
        if (f) { f.style.borderRadius = "8px"; f.style.padding = "0 4px"; f.style.transition = "none"; }
      });
      return { versos: versos, fim: versos.length * PASSO + 0.8 };
    }, function (e, t) {
      e.versos.forEach(function (v, i) {
        var a = faixa(t, i * PASSO, i * PASSO + 0.5);
        var L = v.getAttribute("data-rima"), c = CORES[L] || CORES.A;
        var b = v.querySelector(".rg-letra");
        b.style.opacity = a.toFixed(3);
        var f = v.querySelector("[data-fim]");
        if (f) f.style.backgroundColor = a > 0.05 ? c[1] : "transparent";
        if (f) f.style.color = a > 0.5 ? c[0] : "";
      });
    });
  })();
})();
