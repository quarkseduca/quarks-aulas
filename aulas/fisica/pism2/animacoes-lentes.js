/* Animações das partes de Lentes (Física, PISM II, Óptica 7.6).
   Todas as animações deste arquivo começam por "oo-lent-". Só rodam na tela aberta, depois do clique que mostra a figura,
   e mostram a figura parada no fim quando o sistema pede menos movimento (prefers-reduced-motion).
   Os raios seguem a lente delgada de verdade: equação de Gauss 1/f = 1/p + 1/p' (f < 0 na divergente). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var D = "#0F8B8D", DF = "#0B6B6D", ROXO = "#6551D1", RT = "#3F2FA0", CAR = "#292B2C", CINZA = "#5E5A70", LIN = "#DCD6F3";
  var VIDRO = "#DDF1F1", LIQ = "#C9C2EC";

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": 800, "font-size": 28 }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function reduz() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function fmt(n, casas) { return n.toFixed(casas || 0).replace(".", ","); }
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
  function faixa(t, a, b) { return suave((t - a) / (b - a)); }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  /* Laço padrão: desenha(estado, t) com t em segundos; com PAUSA > 0 recomeça; com idaVolta, vai e volta. */
  function anima(monta, desenha, DUR, PAUSA, idaVolta) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, DUR); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var t = (agora - t0) / 1000, ciclo = idaVolta ? 2 * (DUR + PAUSA) : DUR + PAUSA;
          if (PAUSA && t > ciclo) { t0 = agora; t = 0; }
          var u = t;
          if (idaVolta) u = t < DUR + PAUSA ? Math.min(DUR, t) : Math.max(0, DUR - (t - DUR - PAUSA));
          desenha(e, Math.min(DUR, u), t);
          if (PAUSA || t < DUR) requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); }
    };
  }

  /* ---------- desenho comum ---------- */
  function lente(pai, x, y, meia, conv, cor) {
    var w = 18, d;
    if (conv) d = "M" + x + " " + (y - meia) + " Q" + (x + 2 * w) + " " + y + " " + x + " " + (y + meia) + " Q" + (x - 2 * w) + " " + y + " " + x + " " + (y - meia) + " Z";
    else d = "M" + (x - w) + " " + (y - meia) + " L" + (x + w) + " " + (y - meia) + " Q" + (x + 2) + " " + y + " " + (x + w) + " " + (y + meia) +
      " L" + (x - w) + " " + (y + meia) + " Q" + (x - 2) + " " + y + " " + (x - w) + " " + (y - meia) + " Z";
    return el("path", { d: d, fill: cor || VIDRO, stroke: DF, "stroke-width": 4, "stroke-linejoin": "round" }, pai);
  }
  function eixo(pai, x1, x2, y) { el("line", { x1: x1, y1: y, x2: x2, y2: y, stroke: CAR, "stroke-width": 3 }, pai); }
  function ponto(pai, x, y, nome, cor) {
    el("circle", { cx: x, cy: y, r: 7, fill: cor || CAR }, pai);
    if (nome) txt(pai, x, y + 38, nome, { "text-anchor": "middle", fill: CAR, "font-size": 26 });
  }
  function marcos(pai, xL, y, f, comC) {
    ponto(pai, xL, y, "O");
    ponto(pai, xL + f, y, "F'");
    ponto(pai, xL - f, y, "F");
    if (comC) { ponto(pai, xL + 2 * f, y, "C'"); ponto(pai, xL - 2 * f, y, "C"); }
  }
  function seta(pai, x, yBase, yPonta, cor, tracejada) {
    var g = el("g", {}, pai);
    var l = el("line", { x1: x, y1: yBase, x2: x, y2: yPonta, stroke: cor, "stroke-width": 7, "stroke-linecap": "round" }, g);
    if (tracejada) l.setAttribute("stroke-dasharray", "10 9");
    var s = yPonta < yBase ? -1 : 1;
    var cab = el("path", { d: "M" + (x - 13) + " " + (yPonta - s * 18) + " L" + x + " " + (yPonta + s * 4) + " L" + (x + 13) + " " + (yPonta - s * 18) + " Z", fill: cor }, g);
    return { g: g, l: l, cab: cab };
  }
  function moveSeta(sv, x, yBase, yPonta) {
    sv.l.setAttribute("x1", x); sv.l.setAttribute("x2", x); sv.l.setAttribute("y1", yBase); sv.l.setAttribute("y2", yPonta);
    var s = yPonta < yBase ? -1 : 1;
    sv.cab.setAttribute("d", "M" + (x - 13) + " " + (yPonta - s * 18) + " L" + x + " " + (yPonta + s * 4) + " L" + (x + 13) + " " + (yPonta - s * 18) + " Z");
  }
  function linha(pai, cor, tracejada, larg) {
    var l = el("line", { x1: 0, y1: 0, x2: 0, y2: 0, stroke: cor, "stroke-width": larg || 4, "stroke-linecap": "round", opacity: 0 }, pai);
    if (tracejada) l.setAttribute("stroke-dasharray", "9 9");
    return l;
  }
  /* mostra o segmento A→B até a fração u */
  function parcial(l, A, B, u) {
    l.setAttribute("x1", A[0]); l.setAttribute("y1", A[1]);
    l.setAttribute("x2", A[0] + (B[0] - A[0]) * u); l.setAttribute("y2", A[1] + (B[1] - A[1]) * u);
    l.setAttribute("opacity", u > 0.001 ? 1 : 0);
  }
  /* ponto onde a semirreta P + k d (k > 0) chega a x = xFim, sem passar dos limites verticais */
  function ate(P, d, xFim, yMin, yMax) {
    var k = (xFim - P[0]) / d[0];
    var y = P[1] + d[1] * k;
    if (y < yMin) k = (yMin - P[1]) / d[1];
    else if (y > yMax) k = (yMax - P[1]) / d[1];
    return [P[0] + d[0] * k, P[1] + d[1] * k];
  }
  /* Raios notáveis saindo da ponta T de um objeto de altura h (px, para cima) a p (px) da lente em xL, eixo em y, foco f (px, com sinal).
     Cada raio: entrada [T, L], saída [L, S] e, se a imagem for virtual, prolongamento [L, I]. */
  function raiosNotaveis(xL, y, f, p, h, xFim, yMin, yMax) {
    var T = [xL - p, y - h], fin = Math.abs(p - f) > 0.5;
    var pl = fin ? p * f / (p - f) : Infinity;
    var I = fin ? [xL + pl, y + h * pl / p] : null;
    var r = [];
    var L1 = [xL, y - h], d1 = f > 0 ? [f, h] : [-f, -h];
    r.push({ nome: "paralelo", e: [T, L1], s: [L1, ate(L1, d1, xFim, yMin, yMax)] });
    var L2 = [xL, y], d2 = [p, h];
    r.push({ nome: "centro", e: [T, L2], s: [L2, ate(L2, d2, xFim, yMin, yMax)] });
    if (fin) {
      var L3 = [xL, y - h + h * p / (p - f)];
      r.push({ nome: "foco", e: [T, L3], s: [L3, [xFim, L3[1]]] });
    }
    if (fin && pl < 0) r.forEach(function (q) { q.v = [q.s[0], I]; });
    return { T: T, I: I, pl: pl, raios: r };
  }

  /* ---------- oo-lent-feixe: feixe paralelo numa convergente (em cima) e numa divergente (embaixo).
     Os raios chegam, atravessam e saem: na convergente se encontram em F' (real); na divergente se espalham,
     e os prolongamentos (tracejados) mostram que parecem sair de F' (virtual), do lado de onde a luz veio. */
  window.QuarksAnimacoes["oo-lent-feixe"] = (function () {
    var XL = 330, F = 200, DY = [-80, -40, 40, 80], PAINEL = [{ y: 130, f: F, nome: "convergente" }, { y: 395, f: -F, nome: "divergente" }];
    function monta(box) {
      var svg = svgBase(box, 760, 520), e = { p: [] };
      PAINEL.forEach(function (pn) {
        var g = el("g", {}, svg), q = { pn: pn, r: [] };
        eixo(g, 20, 740, pn.y);
        lente(g, XL, pn.y, 110, pn.f > 0);
        txt(g, 20, pn.y - 100, pn.nome, { fill: RT, "font-size": 28 });
        DY.forEach(function (dy) {
          var A = [30, pn.y + dy], L = [XL, pn.y + dy], Fp = [XL + pn.f, pn.y];
          var d = pn.f > 0 ? [Fp[0] - L[0], Fp[1] - L[1]] : [L[0] - Fp[0], L[1] - Fp[1]];
          var S = ate(L, d, 740, pn.y - 125, pn.y + 125);
          q.r.push({ A: A, L: L, S: S, Fp: Fp, e: linha(g, D), s: linha(g, D), v: pn.f < 0 ? linha(g, CINZA, true, 3) : null });
        });
        q.foco = el("g", { opacity: 0 }, g);
        ponto(q.foco, XL + pn.f, pn.y, "F'", DF);
        txt(q.foco, XL + pn.f + (pn.f > 0 ? 70 : -60), pn.y - 18, pn.f > 0 ? "real" : "virtual", { fill: DF, "font-size": 24, "text-anchor": "middle" });
        e.p.push(q);
      });
      return e;
    }
    function desenha(e, t) {
      e.p.forEach(function (q) {
        q.r.forEach(function (r) {
          parcial(r.e, r.A, r.L, faixa(t, 0, 1.6));
          parcial(r.s, r.L, r.S, faixa(t, 1.6, 3.4));
          if (r.v) parcial(r.v, r.L, r.Fp, faixa(t, 3.6, 4.8));
        });
        q.foco.setAttribute("opacity", faixa(t, q.pn.f > 0 ? 3.0 : 4.6, q.pn.f > 0 ? 3.5 : 5.1));
      });
    }
    return anima(monta, desenha, 5.4, 2.2);
  })();

  /* ---------- oo-lent-meio: a mesma lente biconvexa de vidro (n = 1,5) com o meio em volta ficando cada vez mais refringente,
     do ar (1,00) até um líquido de 1,70 (valores da figura da apostila). A força da lente segue (n_lente/n_meio − 1):
     converge cada vez menos, não desvia com índices iguais (1,50) e passa a divergir. */
  window.QuarksAnimacoes["oo-lent-meio"] = (function () {
    var XL = 330, Y = 250, F0 = 170, DY = [-80, -40, 40, 80];
    function monta(box) {
      var svg = svgBase(box, 760, 520), e = { r: [] };
      e.meio = el("rect", { x: 10, y: 60, width: 740, height: 380, rx: 22, fill: LIQ, opacity: 0 }, svg);
      eixo(svg, 20, 740, Y);
      lente(svg, XL, Y, 115, true);
      DY.forEach(function (dy) { e.r.push({ dy: dy, e: linha(svg, D), s: linha(svg, D), v: linha(svg, CINZA, true, 3) }); });
      e.n = txt(svg, 30, 40, "", { fill: CAR, "font-size": 28, style: "font-variant-numeric:tabular-nums" });
      txt(svg, 30, 490, "lente de vidro: n = 1,50", { fill: DF, "font-size": 26 });
      e.est = txt(svg, 740, 490, "", { fill: RT, "font-size": 30, "text-anchor": "end" });
      return e;
    }
    function desenha(e, t) {
      var u = faixa(t, 0.4, 5.6), n = 1 + 0.7 * u;
      var k = (1.5 / n - 1) / 0.5, inv = k / F0;   /* 1/f proporcional a (n_lente/n_meio − 1) */
      e.meio.setAttribute("opacity", u * 0.75);
      e.n.textContent = "meio: n = " + fmt(n, 2) + (n < 1.005 ? " (ar)" : "");
      e.est.textContent = Math.abs(inv) < 1e-4 ? "não desvia a luz" : inv > 0 ? "convergente" : "divergente";
      e.r.forEach(function (r) {
        var A = [30, Y + r.dy], L = [XL, Y + r.dy];
        parcial(r.e, A, L, 1);
        if (Math.abs(inv) < 1e-6) { parcial(r.s, L, [740, L[1]], 1); r.v.setAttribute("opacity", 0); return; }
        var f = 1 / inv, Fp = [XL + f, Y];
        var d = f > 0 ? [Fp[0] - L[0], Fp[1] - L[1]] : [L[0] - Fp[0], L[1] - Fp[1]];
        parcial(r.s, L, ate(L, d, 740, 70, 430), 1);
        if (f < 0) parcial(r.v, L, ate(L, [-d[0], -d[1]], 20, 70, 430), 1); else r.v.setAttribute("opacity", 0);
      });
    }
    return anima(monta, desenha, 6, 1.6, true);
  })();

  /* ---------- oo-lent-raios / oo-lent-raios-div: os três raios notáveis saindo da ponta do objeto, um de cada vez
     (paralelo, pelo centro óptico, pelo foco F), e a imagem aparecendo onde eles (ou os prolongamentos) se cruzam.
     data-f, data-p e data-h (px) trocam a lente, a distância e a altura do objeto; data-raios limita quantos raios. */
  function raiosAnim(fPad, pPad, hPad, xLPad) {
    return function () {
      function monta(box) {
        var W = 1100, H = 520, Y = 280;
        var f = +(box.dataset.f || fPad), p = +(box.dataset.p || pPad), h = +(box.dataset.h || hPad), xL = +(box.dataset.x || xLPad);
        var nr = +(box.dataset.raios || 3);
        var svg = svgBase(box, W, H), e = { cor: [] };
        eixo(svg, 10, W - 10, Y);
        lente(svg, xL, Y, 200, f > 0);
        marcos(svg, xL, Y, f, box.dataset.c ? box.dataset.c !== "0" : f > 0);
        var R = raiosNotaveis(xL, Y, f, p, h, W - 10, 20, H - 20);
        e.R = R;
        e.obj = seta(svg, R.T[0], Y, R.T[1], ROXO);
        txt(svg, R.T[0] - 18, R.T[1] + 4, "o", { fill: ROXO, "font-size": 28, "text-anchor": "end" });
        e.l = R.raios.slice(0, nr).map(function (q) {
          return { q: q, e: linha(svg, D), s: linha(svg, D), v: q.v ? linha(svg, CINZA, true, 3) : null };
        });
        e.img = el("g", { opacity: 0 }, svg);
        if (R.I) {
          seta(e.img, R.I[0], Y, R.I[1], RT, R.pl < 0);
          txt(e.img, R.I[0] + 20, R.I[1] + (R.I[1] > Y ? 26 : 4), "i", { fill: RT, "font-size": 28 });
          if (R.pl > 0) txt(e.img, R.I[0], R.I[1] > Y ? R.I[1] + 64 : R.I[1] - 22, "imagem real", { fill: RT, "font-size": 24, "text-anchor": "middle" });
          else txt(e.img, R.I[0], (R.I[1] > Y ? Y - 24 : Y + 76), "imagem virtual", { fill: RT, "font-size": 24, "text-anchor": "middle" });
        }
        e.n = nr;
        return e;
      }
      function desenha(e, t) {
        e.l.forEach(function (r, k) {
          var a = 0.3 + k * 1.9;
          parcial(r.e, r.q.e[0], r.q.e[1], faixa(t, a, a + 0.8));
          parcial(r.s, r.q.s[0], r.q.s[1], faixa(t, a + 0.8, a + 1.6));
          if (r.v) parcial(r.v, r.q.v[0], r.q.v[1], faixa(t, a + 1.4, a + 1.9));
        });
        var fim = 0.3 + e.n * 1.9;
        e.img.setAttribute("opacity", faixa(t, fim - 0.2, fim + 0.3));
      }
      return anima(monta, desenha, 0.6 + 3 * 1.9, 0);
    };
  }
  window.QuarksAnimacoes["oo-lent-raios"] = raiosAnim(150, 360, 90, 480)();
  window.QuarksAnimacoes["oo-lent-raios-div"] = raiosAnim(-170, 340, 120, 560)();

  /* ---------- oo-lent-casos: o objeto anda diante da convergente, de além de C até entre F e O, e volta.
     Dois raios notáveis (paralelo e pelo centro) acham a imagem em cada posição, pela equação de Gauss;
     a legenda diz o caso da tabela. Quando a imagem sai da figura, a legenda avisa. */
  window.QuarksAnimacoes["oo-lent-casos"] = (function () {
    var W = 1100, H = 560, Y = 300, XL = 560, F = 140, h = 70;
    function monta(box) {
      var svg = svgBase(box, W, H), e = {};
      eixo(svg, 10, W - 10, Y);
      lente(svg, XL, Y, 230, true);
      marcos(svg, XL, Y, F, true);
      e.r = [0, 1].map(function () { return { e: linha(svg, D), s: linha(svg, D), v: linha(svg, CINZA, true, 3) }; });
      e.obj = seta(svg, 100, Y, Y - h, ROXO);
      e.img = seta(svg, 800, Y, Y + h, RT);
      e.leg = txt(svg, W - 20, 40, "", { fill: RT, "font-size": 30, "text-anchor": "end" });
      e.lg2 = txt(svg, W - 20, 78, "", { fill: CINZA, "font-size": 24, "text-anchor": "end" });
      return e;
    }
    function caso(p) {
      var c = p / F;
      if (Math.abs(c - 2) < 0.05) return ["sobre C", "real, invertida, igual (sobre C')"];
      if (Math.abs(c - 1) < 0.04) return ["sobre F", "imprópria: os raios saem paralelos"];
      if (c > 2) return ["além de C", "real, invertida, menor"];
      if (c > 1) return ["entre C e F", "real, invertida, maior"];
      return ["entre F e O", "virtual, direita, maior"];
    }
    /* o objeto para um instante sobre C e sobre F */
    function posicao(t) {
      var marcas = [[0, 2.6], [1.6, 2], [2.4, 2], [3.6, 1], [4.4, 1], [6, 0.5]];
      for (var i = 1; i < marcas.length; i++) {
        if (t <= marcas[i][0]) {
          var a = marcas[i - 1], b = marcas[i];
          return F * (a[1] + (b[1] - a[1]) * suave((t - a[0]) / (b[0] - a[0])));
        }
      }
      return F * 0.5;
    }
    function desenha(e, t) {
      var p = posicao(t);
      var R = raiosNotaveis(XL, Y, F, p, h, W - 10, 20, H - 20);
      moveSeta(e.obj, R.T[0], Y, R.T[1]);
      R.raios.slice(0, 2).forEach(function (q, k) {
        var r = e.r[k];
        parcial(r.e, q.e[0], q.e[1], 1);
        parcial(r.s, q.s[0], q.s[1], 1);
        if (q.v && R.I && R.I[0] > 15 && Math.abs(R.I[1] - Y) < 270) parcial(r.v, q.v[0], q.v[1], 1);
        else if (q.v) parcial(r.v, q.s[0], ate(q.s[0], [q.s[0][0] - q.s[1][0], q.s[0][1] - q.s[1][1]], 15, 20, H - 20), 1);
        else r.v.setAttribute("opacity", 0);
      });
      var dentro = R.I && R.I[0] > 15 && R.I[0] < W - 15 && Math.abs(R.I[1] - Y) < 255;
      e.img.g.setAttribute("opacity", dentro ? 1 : 0);
      if (dentro) {
        moveSeta(e.img, R.I[0], Y, R.I[1]);
        e.img.l.setAttribute("stroke-dasharray", R.pl < 0 ? "10 9" : "none");
      }
      var c = caso(p);
      e.leg.textContent = "objeto " + c[0] + ": " + c[1];
      e.lg2.textContent = dentro || c[0] === "sobre F" ? "" : "imagem longe, fora da figura";
    }
    return anima(monta, desenha, 6, 1.6, true);
  })();

  /* ---------- oo-lent-vergencia: a lente fica mais curva e o foco chega mais perto; os números de f e V acompanham,
     de 2,0 di (f = 50 cm) a 5,0 di (f = 20 cm). Mais curva, mais desvio, vergência maior. */
  window.QuarksAnimacoes["oo-lent-vergencia"] = (function () {
    var XL = 160, Y = 250, PXCM = 11, DY = [-90, -45, 45, 90];
    function monta(box) {
      var svg = svgBase(box, 760, 520), e = { r: [] };
      eixo(svg, 10, 750, Y);
      e.lente = el("path", { fill: VIDRO, stroke: DF, "stroke-width": 4 }, svg);
      DY.forEach(function () { e.r.push({ e: linha(svg, D), s: linha(svg, D) }); });
      e.foco = el("circle", { r: 8, fill: DF, cy: Y }, svg);
      e.fn = txt(svg, 0, Y + 40, "F'", { fill: CAR, "font-size": 26, "text-anchor": "middle" });
      e.tf = txt(svg, 740, 450, "", { fill: CAR, "font-size": 30, "text-anchor": "end", style: "font-variant-numeric:tabular-nums" });
      e.tv = txt(svg, 740, 494, "", { fill: RT, "font-size": 34, "text-anchor": "end", style: "font-variant-numeric:tabular-nums" });
      return e;
    }
    function desenha(e, t) {
      var V = 2 + 3 * faixa(t, 0.3, 4.7), fcm = 100 / V, f = fcm * PXCM, meia = 130, w = 6 + 7 * V;
      e.lente.setAttribute("d", "M" + XL + " " + (Y - meia) + " Q" + (XL + w) + " " + Y + " " + XL + " " + (Y + meia) + " Q" + (XL - w) + " " + Y + " " + XL + " " + (Y - meia) + " Z");
      DY.forEach(function (dy, k) {
        var A = [20, Y + dy], L = [XL, Y + dy];
        parcial(e.r[k].e, A, L, 1);
        parcial(e.r[k].s, L, ate(L, [f, -dy], 750, 20, 500), 1);
      });
      e.foco.setAttribute("cx", XL + f);
      e.fn.setAttribute("x", XL + f);
      e.tf.textContent = "f = " + fmt(fcm, 0) + " cm = " + fmt(fcm / 100, 2) + " m";
      e.tv.textContent = "V = 1/f = " + fmt(V, 1) + " di";
    }
    return anima(monta, desenha, 5, 1.6, true);
  })();
})();
