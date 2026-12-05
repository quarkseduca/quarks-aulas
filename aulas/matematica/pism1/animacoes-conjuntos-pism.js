/* Animações de Conjuntos e Intervalos (Matemática, PISM I).
   cj-venn: diagrama de Venn (1 a 3 conjuntos, com ou sem universo) descrito em data-v (JSON). Os elementos voam
            para a sua região e depois as regiões pedidas se pintam, uma operação por vez, com a legenda embaixo;
            os números de contagem aparecem região por região ("de dentro para fora").
   cj-inclusao: H e M entram inteiros no conjunto B; T entra, mas um elemento fica do lado de fora (T ⊄ B).
   cj-partes: a tabela S/N monta, linha a linha, os 8 subconjuntos de {x, y, z}.
   cj-eixo: a construção do eixo real (origem, A a uma distância x, o simétrico A') e alguns reais no lugar.
   cj-faixa: um intervalo se pinta entre a e b, com bolinha cheia ou vazia, nos quatro tipos limitados.
   cj-opint: dois intervalos alinhados, as linhas tracejadas e o resultado de cada operação, descritos em data-i (JSON).
   Regras do Quarks: só a tela aberta se move, lento, nada na zona da câmera; com prefers-reduced-motion (ou ao voltar
   um clique) a figura já aparece pronta. Cada animação: window.QuarksAnimacoes[nome] = {inicia, roda, zera}. */
(function () {
  "use strict";
  var A = window.QuarksAnimacoes = window.QuarksAnimacoes || {};
  var NS = "http://www.w3.org/2000/svg";
  var COR = "#2F6BFF", FORTE = "#1E4FD8", CLARA = "#E8F0FF", ROXO = "#3F2FA0", BORDA = "#4B39B3", CINZA = "#5E5A70",
    LINHA = "#C9C0F0", AMARELO = "#FFD10C", ERRO = "#C2384F", CARVAO = "#292B2C";
  var FONTE = "Figtree,'Segoe UI',sans-serif", TITULO = "'Bricolage Grotesque',Figtree,sans-serif";
  var uid = 0;

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) if (at[k] !== undefined) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-family": FONTE }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function parado() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function svgDe(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", preserveAspectRatio: "xMidYMid meet", style: "overflow:visible;display:block" }, box);
  }
  /* relógio: cada chamada a roda/zera invalida os timers da anterior */
  function relogio(box) {
    var id = (box._id = (box._id || 0) + 1);
    return {
      vivo: function () { return box._id === id; },
      depois: function (ms, f) { setTimeout(function () { if (box._id === id) f(); }, ms); }
    };
  }
  function para(box) { box._id = (box._id || 0) + 1; }
  function cfg(box, chave) { try { return JSON.parse(box.dataset[chave] || "{}"); } catch (e) { return {}; } }
  function some(n, v) { n.style.opacity = v ? "1" : "0"; }

  /* ================= cj-venn ================= */
  A["cj-venn"] = (function () {
    var LETRAS = "abc";
    function monta(box) {
      var c = cfg(box, "v"), W = c.w || 780, H = c.h || 460, svg = svgDe(box, W, H), id = "cjv" + (++uid);
      var circ = c.c || [];
      var defs = el("defs", {}, svg);
      circ.forEach(function (k, i) {
        var cp = el("clipPath", { id: id + "c" + i }, defs);
        el("circle", { cx: k.x, cy: k.y, r: k.r }, cp);
      });
      var U = c.u ? { x: 8, y: 8, w: W - 16, h: (c.uh || H) - 16 } : { x: 0, y: 0, w: W, h: H };
      if (c.u) el("rect", { x: U.x, y: U.y, width: U.w, height: U.h, rx: 26, fill: "#fff", stroke: LINHA, "stroke-width": 3 }, svg);
      /* uma forma por região: dentro dos círculos da chave e fora dos outros */
      var regs = {};
      function regiao(chave) {
        if (regs[chave]) return regs[chave];
        var dentro = [], fora = [];
        circ.forEach(function (k, i) { (chave.indexOf(LETRAS[i]) >= 0 ? dentro : fora).push(i); });
        var g = el("g", { style: "opacity:0;transition:opacity .9s ease" }, null), pai = g;
        dentro.forEach(function (i) { pai = el("g", { "clip-path": "url(#" + id + "c" + i + ")" }, pai); });
        var mk;
        if (fora.length) {
          var mid = id + "m" + chave.replace(/[^a-z]/g, "") + "x";
          mk = el("mask", { id: mid, maskUnits: "userSpaceOnUse", x: -2000, y: -2000, width: 6000, height: 6000 }, defs);
          el("rect", { x: -2000, y: -2000, width: 6000, height: 6000, fill: "#fff" }, mk);
          fora.forEach(function (i) { el("circle", { cx: circ[i].x, cy: circ[i].y, r: circ[i].r, fill: "#000" }, mk); });
        }
        var forma = el("rect", { x: U.x, y: U.y, width: U.w, height: U.h, rx: c.u ? 26 : 0, fill: COR, "fill-opacity": ".3", mask: mk ? "url(#" + mk.id + ")" : undefined }, pai);
        regs[chave] = { g: g, forma: forma };
        return regs[chave];
      }
      var camada = el("g", {}, svg);
      var todas = [];
      (c.seq || []).forEach(function (s) { (s.r || []).forEach(function (r) { if (todas.indexOf(r) < 0) todas.push(r); }); });
      todas.forEach(function (r) { camada.appendChild(regiao(r).g); });
      circ.forEach(function (k) {
        el("circle", { cx: k.x, cy: k.y, r: k.r, fill: "none", stroke: BORDA, "stroke-width": 4 }, svg);
        txt(svg, k.lx, k.ly, k.n, { "font-family": TITULO, "font-size": k.fs || 44, "font-weight": 800, fill: FORTE, "text-anchor": k.ta || "middle" });
      });
      if (c.u) txt(svg, U.x + 26, U.y + 50, c.un || "U", { "font-family": TITULO, "font-size": 40, "font-weight": 800, fill: FORTE });
      var els = (c.el || []).map(function (k, i) {
        var g = el("g", { style: "transition:transform 1.4s cubic-bezier(.5,0,.3,1), opacity .6s;opacity:0" }, svg);
        txt(g, k.x, k.y, k.t, { "text-anchor": "middle", "font-size": k.fs || 36, "font-weight": 800, fill: k.fora ? ERRO : ROXO });
        var dx = (c.de ? c.de[0] : W / 2) - k.x, dy = (c.de ? c.de[1] : H + 40) - k.y;
        return { g: g, dx: dx, dy: dy, k: k, i: i };
      });
      var nums = {};
      Object.keys(c.num || {}).forEach(function (r) {
        var p = c.num[r];
        var t = txt(svg, p[0], p[1], p[2], { "text-anchor": "middle", "font-family": TITULO, "font-size": c.nfs || 44, "font-weight": 800, fill: p[3] || ROXO, style: "opacity:0;transition:opacity .7s" });
        nums[r] = t;
      });
      var leg = txt(svg, c.lx || W / 2, c.ly || H - 6, "", { "text-anchor": c.la || "middle", "font-size": c.lfs || 34, "font-weight": 800, fill: FORTE });
      return { c: c, regs: regs, els: els, nums: nums, leg: leg };
    }
    function elementos(e, voa) {
      e.els.forEach(function (o) {
        o.g.style.transition = voa ? "" : "none";
        o.g.style.transform = voa ? "translate(" + o.dx + "px," + o.dy + "px)" : "none";
        o.g.style.opacity = voa ? "0" : "1";
      });
    }
    function estado(e, j) {
      var s = (e.c.seq || [])[j] || {};
      Object.keys(e.regs).forEach(function (r) {
        var on = (s.r || []).indexOf(r) >= 0;
        e.regs[r].g.style.opacity = on ? "1" : "0";
        e.regs[r].forma.setAttribute("fill", s.cor || COR);
      });
      e.leg.textContent = s.leg || "";
      if (s.n) s.n.forEach(function (r) { if (e.nums[r]) e.nums[r].style.opacity = "1"; });
    }
    function tudoPronto(e) {
      elementos(e, false);
      var seq = e.c.seq || [];
      for (var j = 0; j < seq.length; j++) if (seq[j].n) estado(e, j);
      if (seq.length) estado(e, e.c.ciclo ? (e.c.final != null ? e.c.final : seq.length - 1) : seq.length - 1);
    }
    function inicial(e) {
      elementos(e, true);
      Object.keys(e.nums).forEach(function (r) { e.nums[r].style.opacity = "0"; });
      if (e.c.pronto) tudoPronto(e);
    }
    return {
      inicia: function (box) { inicial(monta(box)); },
      zera: function (box) { para(box); inicial(monta(box)); },
      roda: function (box, direto) {
        var e = monta(box), r = relogio(box), seq = e.c.seq || [];
        if (direto || parado()) { tudoPronto(e); return; }
        inicial(e);
        Object.keys(e.nums).forEach(function (k) { e.nums[k].style.opacity = "0"; });
        var t = 250;
        e.els.forEach(function (o, i) {
          r.depois(t + i * 260, function () {
            o.g.style.transition = "transform 1.4s cubic-bezier(.5,0,.3,1), opacity .6s";
            o.g.style.transform = "none"; o.g.style.opacity = "1";
          });
        });
        t += e.els.length ? e.els.length * 260 + 1600 : 200;
        var passo = e.c.passo || 3200;
        (function vai(j, t0) {
          if (!seq.length) return;
          r.depois(t0, function () {
            if (j === 0 && e.c.ciclo) Object.keys(e.nums).forEach(function (k) { if (!e.c.fixos || e.c.fixos.indexOf(k) < 0) e.nums[k].style.opacity = "0"; });
            estado(e, j);
            if (j + 1 < seq.length) vai(j + 1, passo);
            else if (e.c.ciclo) vai(0, passo + 1600);
          });
        })(0, t);
      }
    };
  })();

  /* ================= cj-inclusao ================= */
  A["cj-inclusao"] = (function () {
    var W = 900, H = 560;
    function monta(box) {
      var svg = svgDe(box, W, H);
      el("ellipse", { cx: 400, cy: 270, rx: 380, ry: 250, fill: "#fff", stroke: BORDA, "stroke-width": 4 }, svg);
      txt(svg, 60, 70, "B", { "font-family": TITULO, "font-size": 48, "font-weight": 800, fill: FORTE });
      txt(svg, 100, 70, "moram no Brasil", { "font-size": 26, "font-weight": 700, fill: CINZA });
      [[120, 280], [170, 400], [640, 120], [700, 360], [560, 450], [260, 140]].forEach(function (p) { el("circle", { cx: p[0], cy: p[1], r: 9, fill: LINHA }, svg); });
      function grupo(nome, cx, cy, rx, ry, pontos, cor) {
        var g = el("g", { style: "transition:transform 2.2s cubic-bezier(.5,0,.3,1)" }, svg);
        el("ellipse", { cx: cx, cy: cy, rx: rx, ry: ry, fill: CLARA, "fill-opacity": ".85", stroke: cor, "stroke-width": 4 }, g);
        txt(g, cx, cy - ry + 40, nome, { "text-anchor": "middle", "font-family": TITULO, "font-size": 40, "font-weight": 800, fill: cor });
        var pts = pontos.map(function (p) { return el("circle", { cx: p[0], cy: p[1], r: 11, fill: cor }, g); });
        return { g: g, pts: pts };
      }
      var h = grupo("H", 270, 290, 110, 95, [[240, 300], [300, 280], [270, 340]], FORTE);
      var m = grupo("M", 470, 260, 110, 95, [[440, 270], [500, 250], [470, 320]], FORTE);
      var t = grupo("T", 760, 410, 120, 90, [[690, 420], [760, 400], [840, 440]], "#6551D1");
      var fora = t.pts[2];
      var legH = txt(svg, 20, H - 10, "", { "font-size": 32, "font-weight": 800, fill: FORTE });
      var legT = txt(svg, W - 10, H - 10, "", { "font-size": 32, "font-weight": 800, fill: ERRO, "text-anchor": "end" });
      return { h: h, m: m, t: t, fora: fora, legH: legH, legT: legT };
    }
    function poe(e, fase, anima) {
      [e.h, e.m, e.t].forEach(function (o) { o.g.style.transition = anima ? "transform 2.2s cubic-bezier(.5,0,.3,1)" : "none"; });
      e.h.g.style.transform = fase >= 1 ? "none" : "translate(560px,330px)";
      e.m.g.style.transform = fase >= 1 ? "none" : "translate(420px,360px)";
      e.t.g.style.transform = fase >= 2 ? "none" : "translate(200px,200px)";
      e.legH.textContent = fase >= 1 ? "H ⊂ B e M ⊂ B" : "";
      e.legT.textContent = fase >= 2 ? "T ⊄ B" : "";
      e.fora.setAttribute("fill", fase >= 2 ? ERRO : "#6551D1");
      e.fora.setAttribute("r", fase >= 2 ? 14 : 11);
    }
    return {
      inicia: function (box) { poe(monta(box), 0, false); },
      zera: function (box) { para(box); poe(monta(box), 0, false); },
      roda: function (box, direto) {
        var e = monta(box), r = relogio(box);
        if (direto || parado()) { poe(e, 2, false); return; }
        poe(e, 0, false);
        r.depois(300, function () { poe(e, 1, true); });
        r.depois(3600, function () { poe(e, 2, true); });
      }
    };
  })();

  /* ================= cj-partes ================= */
  A["cj-partes"] = (function () {
    var W = 860, H = 660;
    var LIN = [["S", "S", "S", "{x, y, z}"], ["S", "S", "N", "{x, y}"], ["S", "N", "S", "{x, z}"], ["N", "S", "S", "{y, z}"],
      ["S", "N", "N", "{x}"], ["N", "S", "N", "{y}"], ["N", "N", "S", "{z}"], ["N", "N", "N", "∅"]];
    function monta(box) {
      var svg = svgDe(box, W, H), X = [70, 180, 290], XS = 560, Y0 = 50, DY = 64;
      el("rect", { x: 10, y: 6, width: W - 20, height: 64, rx: 20, fill: CLARA }, svg);
      ["x", "y", "z"].forEach(function (s, i) { txt(svg, X[i], 50, s, { "text-anchor": "middle", "font-size": 34, "font-weight": 800, fill: FORTE, "font-style": "italic" }); });
      txt(svg, XS, 50, "subconjunto", { "text-anchor": "middle", "font-size": 30, "font-weight": 800, fill: FORTE });
      var linhas = LIN.map(function (L, k) {
        var y = Y0 + DY * (k + 1), g = el("g", { style: "opacity:0;transition:opacity .6s" }, svg);
        el("line", { x1: 20, y1: y - 44, x2: W - 20, y2: y - 44, stroke: "#ECE8FB", "stroke-width": 2 }, g);
        L.slice(0, 3).forEach(function (s, i) {
          el("rect", { x: X[i] - 28, y: y - 38, width: 56, height: 46, rx: 14, fill: s === "S" ? COR : "#fff", stroke: s === "S" ? COR : LINHA, "stroke-width": 3 }, g);
          txt(g, X[i], y - 4, s, { "text-anchor": "middle", "font-size": 28, "font-weight": 800, fill: s === "S" ? "#fff" : CINZA });
        });
        txt(g, XS, y - 2, L[3], { "text-anchor": "middle", "font-size": 36, "font-weight": 800, fill: ROXO });
        return g;
      });
      var cont = txt(svg, W / 2, H - 14, "", { "text-anchor": "middle", "font-size": 34, "font-weight": 800, fill: FORTE });
      return { linhas: linhas, cont: cont };
    }
    function ate(e, n) {
      e.linhas.forEach(function (g, k) { g.style.opacity = k < n ? "1" : "0"; });
      e.cont.textContent = n === 8 ? "2 · 2 · 2 = 8 subconjuntos" : n ? n + (n === 1 ? " subconjunto" : " subconjuntos") : "";
    }
    return {
      inicia: function (box) { ate(monta(box), 0); },
      zera: function (box) { para(box); ate(monta(box), 0); },
      roda: function (box, direto) {
        var e = monta(box), r = relogio(box);
        if (direto || parado()) { ate(e, 8); return; }
        ate(e, 0);
        for (var n = 1; n <= 8; n++) (function (n) { r.depois(400 + (n - 1) * 1300, function () { ate(e, n); }); })(n);
      }
    };
  })();

  /* ---------- eixo: utilidades ---------- */
  function eixo(svg, y, X0, X1, cor) {
    el("line", { x1: X0, y1: y, x2: X1, y2: y, stroke: cor || CARVAO, "stroke-width": 4, "stroke-linecap": "round" }, svg);
    el("path", { d: "M" + (X1 - 6) + " " + (y - 11) + " L" + (X1 + 14) + " " + y + " L" + (X1 - 6) + " " + (y + 11) + "Z", fill: cor || CARVAO }, svg);
  }
  function bola(pai, x, y, cheia, cor) {
    return el("circle", { cx: x, cy: y, r: 14, fill: cheia ? cor : "#fff", stroke: cheia ? cor : CARVAO, "stroke-width": 5 }, pai);
  }

  /* ================= cj-eixo ================= */
  A["cj-eixo"] = (function () {
    var W = 1100, H = 330, X0 = 40, X1 = 1040, O = 540, U = 110; // 1 unidade = 110 px
    function px(v) { return O + v * U; }
    function monta(box) {
      var svg = svgDe(box, W, H), y = 150;
      eixo(svg, y, X0, X1);
      var g0 = el("g", {}, svg);
      el("circle", { cx: O, cy: y, r: 10, fill: CARVAO }, g0);
      txt(g0, O, y + 48, "0", { "text-anchor": "middle", "font-size": 30, "font-weight": 800, fill: CARVAO });
      txt(g0, O, y - 26, "O", { "text-anchor": "middle", "font-size": 28, "font-weight": 800, fill: CINZA });
      var xa = px(2.8);
      var seg = el("line", { x1: O, y1: y - 60, x2: O, y2: y - 60, stroke: COR, "stroke-width": 5, "stroke-linecap": "round" }, svg);
      var segT = txt(svg, (O + xa) / 2, y - 78, "distância x", { "text-anchor": "middle", "font-size": 26, "font-weight": 700, fill: FORTE, style: "opacity:0;transition:opacity .6s" });
      var pA = el("g", { style: "opacity:0;transition:opacity .6s" }, svg);
      el("circle", { cx: xa, cy: y, r: 13, fill: COR, stroke: "#fff", "stroke-width": 4 }, pA);
      txt(pA, xa, y - 26, "A", { "text-anchor": "middle", "font-size": 30, "font-weight": 800, fill: FORTE });
      txt(pA, xa, y + 48, "x", { "text-anchor": "middle", "font-size": 30, "font-weight": 800, "font-style": "italic", fill: FORTE });
      var arco = el("path", { d: "M" + xa + " " + (y + 70) + " Q" + O + " " + (y + 170) + " " + px(-2.8) + " " + (y + 70), fill: "none", stroke: "#6551D1", "stroke-width": 3, "stroke-dasharray": "8 9", style: "opacity:0;transition:opacity .8s" }, svg);
      var pB = el("g", { style: "opacity:0;transition:opacity .6s" }, svg);
      el("circle", { cx: px(-2.8), cy: y, r: 13, fill: "#6551D1", stroke: "#fff", "stroke-width": 4 }, pB);
      txt(pB, px(-2.8), y - 26, "A'", { "text-anchor": "middle", "font-size": 30, "font-weight": 800, fill: "#6551D1" });
      txt(pB, px(-2.8), y + 48, "−x", { "text-anchor": "middle", "font-size": 30, "font-weight": 800, "font-style": "italic", fill: "#6551D1" });
      var constr = [seg, segT, pA, arco, pB];
      var reais = [[-2, "−2"], [-1.5, "−3/2"], [Math.SQRT2, "√2"], [Math.PI, "π"]].map(function (p, i) {
        var g = el("g", { style: "opacity:0;transition:opacity .7s" }, svg);
        el("line", { x1: px(p[0]), y1: y - 14, x2: px(p[0]), y2: y + 14, stroke: CARVAO, "stroke-width": 3 }, g);
        el("circle", { cx: px(p[0]), cy: y, r: 11, fill: AMARELO, stroke: CARVAO, "stroke-width": 3 }, g);
        txt(g, px(p[0]), y + (i % 2 ? 92 : 48), p[1], { "text-anchor": "middle", "font-size": 30, "font-weight": 800, fill: ROXO });
        return g;
      });
      var maior = el("g", { style: "opacity:0;transition:opacity .8s" }, svg);
      el("path", { d: "M" + px(-3) + " 40 H" + px(3.4), stroke: FORTE, "stroke-width": 4, fill: "none" }, maior);
      el("path", { d: "M" + (px(3.4) - 4) + " 30 L" + (px(3.4) + 14) + " 40 L" + (px(3.4) - 4) + " 50Z", fill: FORTE }, maior);
      txt(maior, px(0), 26, "mais à direita, maior", { "text-anchor": "middle", "font-size": 28, "font-weight": 800, fill: FORTE });
      return { seg: seg, xa: xa, y: y, constr: constr, reais: reais, maior: maior };
    }
    function fase(e, f) {
      e.seg.setAttribute("x2", f >= 1 ? e.xa : O);
      some(e.constr[1], f >= 1); some(e.constr[2], f >= 1); some(e.constr[3], f >= 2); some(e.constr[4], f >= 2);
      e.reais.forEach(function (g, i) { some(g, f >= 3 + i); });
      some(e.maior, f >= 7);
      if (f >= 3) { some(e.constr[3], false); e.seg.style.opacity = "0"; some(e.constr[1], false); } else e.seg.style.opacity = "1";
    }
    return {
      inicia: function (box) { fase(monta(box), 0); },
      zera: function (box) { para(box); fase(monta(box), 0); },
      roda: function (box, direto) {
        var e = monta(box), r = relogio(box);
        if (direto || parado()) { fase(e, 7); return; }
        fase(e, 0);
        var t0 = null;
        function cresce(agora) {
          if (!r.vivo()) return;
          if (t0 === null) t0 = agora;
          var p = Math.min(1, (agora - t0) / 1800);
          e.seg.setAttribute("x2", O + (e.xa - O) * p);
          if (p < 1) requestAnimationFrame(cresce); else fase(e, 1);
        }
        r.depois(400, function () { requestAnimationFrame(cresce); });
        r.depois(3000, function () { fase(e, 2); });
        [6000, 7300, 8600, 9900, 11400].forEach(function (t, i) { r.depois(t, function () { fase(e, 3 + i); }); });
      }
    };
  })();

  /* ================= cj-faixa ================= */
  A["cj-faixa"] = (function () {
    var W = 1000, H = 300, X0 = 40, X1 = 940, XA = 280, XB = 700, Y = 150;
    var TIPOS = [[1, 1, "[a, b]", "a ≤ x ≤ b", "fechado"], [0, 0, "]a, b[", "a < x < b", "aberto"],
      [1, 0, "[a, b[", "a ≤ x < b", "fechado à esquerda, aberto à direita"], [0, 1, "]a, b]", "a < x ≤ b", "aberto à esquerda, fechado à direita"]];
    function monta(box) {
      var svg = svgDe(box, W, H);
      eixo(svg, Y, X0, X1);
      var faixa = el("line", { x1: XA, y1: Y, x2: XA, y2: Y, stroke: COR, "stroke-width": 12 }, svg);
      var ba = bola(svg, XA, Y, true, COR), bb = bola(svg, XB, Y, true, COR);
      txt(svg, XA, Y + 54, "a", { "text-anchor": "middle", "font-size": 34, "font-weight": 800, "font-style": "italic", fill: ROXO });
      txt(svg, XB, Y + 54, "b", { "text-anchor": "middle", "font-size": 34, "font-weight": 800, "font-style": "italic", fill: ROXO });
      var not = txt(svg, X0, 60, "", { "font-family": TITULO, "font-size": 50, "font-weight": 800, fill: FORTE });
      var prop = txt(svg, 330, 60, "", { "font-size": 36, "font-weight": 800, fill: ROXO });
      var nome = txt(svg, W / 2, H - 14, "", { "text-anchor": "middle", "font-size": 30, "font-weight": 700, fill: CINZA });
      return { faixa: faixa, ba: ba, bb: bb, not: not, prop: prop, nome: nome };
    }
    function tipo(e, k, p) {
      var T = TIPOS[k];
      e.faixa.setAttribute("x2", XA + (XB - XA) * p);
      [[e.ba, T[0]], [e.bb, T[1]]].forEach(function (q) {
        q[0].setAttribute("fill", q[1] ? COR : "#fff"); q[0].setAttribute("stroke", q[1] ? COR : CARVAO);
      });
      e.bb.style.opacity = p >= 1 ? "1" : "0";
      e.not.textContent = T[2]; e.prop.textContent = T[3]; e.nome.textContent = T[4];
    }
    return {
      inicia: function (box) { tipo(monta(box), 0, 1); },
      zera: function (box) { para(box); tipo(monta(box), 0, 1); },
      roda: function (box, direto) {
        var e = monta(box), r = relogio(box);
        if (direto || parado()) { tipo(e, 0, 1); return; }
        (function vai(k) {
          var t0 = null;
          function q(agora) {
            if (!r.vivo()) return;
            if (t0 === null) t0 = agora;
            var p = Math.min(1, (agora - t0) / 1600);
            tipo(e, k, p);
            if (p < 1) requestAnimationFrame(q);
            else r.depois(2600, function () { vai((k + 1) % TIPOS.length); });
          }
          requestAnimationFrame(q);
        })(0);
      }
    };
  })();

  /* ================= cj-opint ================= */
  /* data-i: {"min":-2,"max":7,"marcas":[-1,2,4,6],"A":{"n":"A","a":-1,"b":4,"fa":1,"fb":0},"B":{...},
             "ops":[{"n":"A ∩ B","s":[{"a":2,"b":4,"fa":0,"fb":0}],"t":"]2, 4["}], "w":1000} — a ou b nulos: −∞ ou +∞ */
  A["cj-opint"] = (function () {
    function monta(box) {
      var c = cfg(box, "i"), W = c.w || 1000, H = c.h || 470, X0 = 120, X1 = W - 50, svg = svgDe(box, W, H);
      function px(v) { return X0 + 20 + (v - c.min) / (c.max - c.min) * (X1 - X0 - 40); }
      var YS = [70, 190, 370];
      var guias = el("g", { style: "opacity:0;transition:opacity .8s" }, svg);
      (c.marcas || []).forEach(function (m) {
        el("line", { x1: px(m), y1: 30, x2: px(m), y2: YS[2] + 20, stroke: "#8C7BEA", "stroke-width": 2.5, "stroke-dasharray": "7 8" }, guias);
      });
      function intervalo(pai, I, y, cor) {
        var xa = I.a == null ? X0 : px(I.a), xb = I.b == null ? X1 + 6 : px(I.b);
        el("line", { x1: xa, y1: y, x2: xb, y2: y, stroke: cor, "stroke-width": 12, "stroke-linecap": I.a == null ? "round" : "butt" }, pai);
        if (I.a != null) bola(pai, xa, y, I.fa, cor);
        if (I.b != null) bola(pai, xb, y, I.fb, cor);
      }
      function linha(I, y, cor, rot) {
        var g = el("g", { style: "opacity:0;transition:opacity .8s" }, svg);
        txt(g, 10, y + 12, rot, { "font-family": TITULO, "font-size": 40, "font-weight": 800, fill: cor });
        eixo(g, y, X0, X1, CINZA);
        (c.marcas || []).forEach(function (m) { txt(g, px(m), y + 48, String(m).replace("-", "−"), { "text-anchor": "middle", "font-size": 26, "font-weight": 800, fill: ROXO }); });
        if (I) intervalo(g, I, y, cor);
        return g;
      }
      var gA = linha(c.A, YS[0], COR, c.A.n), gB = linha(c.B, YS[1], "#6551D1", c.B.n);
      var gR = el("g", { style: "opacity:0;transition:opacity .8s" }, svg);
      eixo(gR, YS[2], X0, X1, CINZA);
      (c.marcas || []).forEach(function (m) { txt(gR, px(m), YS[2] + 48, String(m).replace("-", "−"), { "text-anchor": "middle", "font-size": 26, "font-weight": 800, fill: ROXO }); });
      var res = (c.ops || []).map(function (o) {
        var g = el("g", { style: "opacity:0;transition:opacity .9s" }, gR);
        (o.s || []).forEach(function (I) { intervalo(g, I, YS[2], o.cor || "#1F9D62"); });
        if (o.todo) { el("line", { x1: X0, y1: YS[2], x2: X1 + 6, y2: YS[2], stroke: o.cor || "#1F9D62", "stroke-width": 12, "stroke-linecap": "round" }, g); }
        return g;
      });
      var rot = txt(svg, 10, YS[2] - 44, "", { "font-family": TITULO, "font-size": 38, "font-weight": 800, fill: "#1F9D62" });
      var leg = txt(svg, X1, YS[2] - 44, "", { "text-anchor": "end", "font-size": 38, "font-weight": 800, fill: CARVAO });
      return { c: c, gA: gA, gB: gB, guias: guias, gR: gR, res: res, rot: rot, leg: leg };
    }
    function op(e, k) {
      var o = (e.c.ops || [])[k];
      e.res.forEach(function (g, j) { some(g, j === k); });
      e.rot.textContent = o ? o.n : ""; e.leg.textContent = o ? "= " + o.t : "";
    }
    function fase(e, f) {
      some(e.gA, f >= 1); some(e.gB, f >= 2); some(e.guias, f >= 3); some(e.gR, f >= 4);
      if (f < 4) { e.rot.textContent = ""; e.leg.textContent = ""; }
    }
    return {
      inicia: function (box) { fase(monta(box), 0); },
      zera: function (box) { para(box); fase(monta(box), 0); },
      roda: function (box, direto) {
        var e = monta(box), r = relogio(box), n = (e.c.ops || []).length;
        if (direto || parado()) { fase(e, 4); op(e, n - 1); return; }
        fase(e, 0);
        r.depois(300, function () { fase(e, 1); });
        r.depois(1500, function () { fase(e, 2); });
        r.depois(2900, function () { fase(e, 3); });
        (function vai(k, t) {
          r.depois(t, function () {
            fase(e, 4); op(e, k);
            if (n > 1) vai((k + 1) % n, 3600);
          });
        })(0, 4300);
      }
    };
  })();

  function liga() {
    document.querySelectorAll("[data-anima^='cj-']").forEach(function (b) { var a = A[b.dataset.anima]; if (a) a.inicia(b); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", liga); else liga();
})();
