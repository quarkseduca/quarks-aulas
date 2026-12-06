/* Animações das partes de Empuxo (Física, PISM II): princípio de Arquimedes, peso aparente e flutuação.
   Todas as animações deste arquivo começam por "flu-empuxo-". Só rodam na tela aberta, depois do clique que mostra a figura,
   e mostram a figura parada quando o sistema pede menos movimento (prefers-reduced-motion). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var DF = "#0B6B6D", RT = "#3F2FA0", AM = "#FFD10C", AMT = "#8A6A00", CAR = "#292B2C", CINZA = "#5E5A70", LIN = "#DCD6F3";
  var AGUA = "#BFE6E6", AGUAF = "#9ED5D5", PEDRA = "#8C7F99", ROXO = "#6551D1";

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
  function lim(u) { return Math.max(0, Math.min(1, u)); }
  function suave(u) { u = lim(u); return u * u * (3 - 2 * u); }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  /* Seta vertical ou horizontal: um grupo com haste e ponta, redesenhado por seta.poe(x, y, dx, dy). */
  function seta(pai, cor, larg) {
    var g = el("g", {}, pai);
    var l = el("line", { stroke: cor, "stroke-width": larg || 6, "stroke-linecap": "round" }, g);
    var p = el("path", { fill: cor }, g);
    return {
      g: g,
      poe: function (x, y, dx, dy) {
        var c = Math.sqrt(dx * dx + dy * dy);
        if (c < 4) { g.setAttribute("opacity", 0); return; }
        g.setAttribute("opacity", 1);
        var ux = dx / c, uy = dy / c, ph = Math.min(18, c * 0.6), w = ph * 0.6;
        var bx = x + dx - ux * ph, by = y + dy - uy * ph;
        l.setAttribute("x1", x); l.setAttribute("y1", y); l.setAttribute("x2", bx); l.setAttribute("y2", by);
        p.setAttribute("d", "M" + (x + dx) + " " + (y + dy) + " L" + (bx - uy * w) + " " + (by + ux * w) + " L" + (bx + uy * w) + " " + (by - ux * w) + " Z");
      }
    };
  }
  /* Laço padrão: desenha(estado, t) com t em segundos de tela; com PAUSA > 0, recomeça depois de parar no fim.
     Com idaVolta, t vai de 0 a DUR, espera PAUSA e volta. */
  function anima(monta, desenha, DUR, PAUSA, idaVolta) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, DUR, DUR); return; }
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

  /* ---------- flu-empuxo-transborda: a experiência da apostila. Uma pedra de 20 N desce, presa ao dinamômetro, num vaso cheio
     até o bico. A leitura cai enquanto ela entra na água e para em 15 N quando ela fica toda mergulhada; a água que transborda
     cai no copo, e o peso dela chega a 5 N, exatamente o que o dinamômetro perdeu. Depois de toda mergulhada, a pedra ainda
     desce um pouco e a leitura não muda. */
  window.QuarksAnimacoes["flu-empuxo-transborda"] = (function () {
    var P = 20, E = 5, NA = 290, VX = 70, VW = 230, VB = 490, PH = 70, PW = 100, CX = VX + VW / 2;
    var Y0 = 260, CURSO = 190; // base da pedra: começa em 260 (fora da água) e desce até 450
    function monta(box) {
      var svg = svgBase(box, 820, 540), e = {};
      // dinamômetro
      el("rect", { x: CX - 26, y: 6, width: 52, height: 120, rx: 10, fill: "#fff", stroke: CAR, "stroke-width": 4 }, svg);
      e.mola = el("path", { fill: "none", stroke: CINZA, "stroke-width": 3 }, svg);
      e.fio = el("line", { x1: CX, x2: CX, stroke: CAR, "stroke-width": 3 }, svg);
      // vaso de transbordamento com bico e copo
      el("rect", { x: VX + 2, y: NA, width: VW - 4, height: VB - NA - 2, fill: AGUA }, svg);
      e.pedra = el("rect", { x: CX - PW / 2, width: PW, height: PH, rx: 22, fill: PEDRA, stroke: CAR, "stroke-width": 3 }, svg);
      el("rect", { x: VX + 2, y: NA, width: VW - 4, height: VB - NA - 2, fill: AGUA, opacity: 0.45 }, svg);
      el("rect", { x: VX + 2, y: NA, width: VW - 4, height: 5, fill: AGUAF }, svg);
      el("path", { d: "M" + VX + " 230 L" + VX + " " + VB + " L" + (VX + VW) + " " + VB + " L" + (VX + VW) + " " + (NA + 8) + " L" + (VX + VW + 60) + " " + (NA + 24), fill: "none", stroke: CAR, "stroke-width": 5, "stroke-linejoin": "round" }, svg);
      el("path", { d: "M" + (VX + VW) + " " + (NA - 6) + " L" + (VX + VW) + " 230", fill: "none", stroke: CAR, "stroke-width": 5 }, svg);
      el("path", { d: "M" + (VX + VW) + " " + (NA - 6) + " L" + (VX + VW + 60) + " " + (NA + 10), fill: "none", stroke: CAR, "stroke-width": 5 }, svg);
      var KX = 340, KY = 400, KW = 90, KH = 90;
      e.copoAgua = el("rect", { x: KX + 2, width: KW - 4, fill: AGUA }, svg);
      el("path", { d: "M" + KX + " " + KY + " L" + KX + " " + (KY + KH) + " L" + (KX + KW) + " " + (KY + KH) + " L" + (KX + KW) + " " + KY, fill: "none", stroke: CAR, "stroke-width": 4 }, svg);
      e.KY = KY; e.KH = KH;
      e.gotas = [0, 1, 2].map(function () { return el("circle", { r: 6, fill: "#7CC7C7", opacity: 0 }, svg); });
      txt(svg, KX + KW / 2, KY + KH + 34, "copo", { "text-anchor": "middle", fill: CINZA, "font-size": 22 });
      // painel de leituras
      var X = 480;
      txt(svg, X, 70, "dinamômetro", { fill: CINZA, "font-size": 24 });
      e.leit = txt(svg, X, 116, "", { fill: CAR, "font-size": 44, style: "font-variant-numeric:tabular-nums" });
      txt(svg, X, 200, "água que transbordou", { fill: CINZA, "font-size": 24 });
      e.copo = txt(svg, X, 246, "", { fill: DF, "font-size": 44, style: "font-variant-numeric:tabular-nums" });
      e.fim = txt(svg, X, 330, "a água empurra a", { fill: RT, "font-size": 26, opacity: 0 });
      e.fim2 = txt(svg, X, 364, "pedra para cima com 5 N", { fill: RT, "font-size": 26, opacity: 0 });
      return e;
    }
    function desenha(e, t, tt) {
      var u = suave((t - 0.8) / 4.2), base = Y0 + CURSO * u, topo = base - PH;
      var f = lim((base - NA) / PH), leitura = P - E * f;
      e.pedra.setAttribute("y", topo);
      e.fio.setAttribute("y1", 126); e.fio.setAttribute("y2", topo);
      // mola: estica um pouco mais quanto maior a leitura
      var y0 = 20, comp = 60 + 2 * leitura, d = "M" + e.fio.getAttribute("x1") + " " + y0, n = 8;
      for (var i = 1; i <= n; i++) d += " L" + (+e.fio.getAttribute("x1") + (i % 2 ? 14 : -14)) + " " + (y0 + comp * i / n);
      e.mola.setAttribute("d", d);
      e.fio.setAttribute("y1", y0 + comp);
      e.leit.textContent = fmt(leitura, 1) + " N";
      var h = (e.KH - 6) * 0.55 * f;
      e.copoAgua.setAttribute("y", e.KY + e.KH - 2 - h); e.copoAgua.setAttribute("height", h);
      e.copo.textContent = fmt(E * f, 1) + " N";
      var enchendo = f > 0 && f < 1 && t < 5;
      e.gotas.forEach(function (g, k) {
        var s = ((tt || 0) * 1.6 + k / 3) % 1;
        g.setAttribute("cx", 360 + 18 * s); g.setAttribute("cy", 318 + 90 * s * s);
        g.setAttribute("opacity", enchendo ? 1 : 0);
      });
      var ok = f >= 1 ? 1 : 0;
      e.fim.setAttribute("opacity", ok); e.fim2.setAttribute("opacity", ok);
    }
    return anima(monta, desenha, 6, 3.5);
  })();

  /* ---------- flu-empuxo-pressoes: de onde vem o empuxo. Num bloco mergulhado, a água empurra cada face; a pressão cresce com a
     profundidade (Stevin). As setas laterais aparecem aos pares e se cancelam; a face de baixo, mais funda, recebe mais força
     que a de cima, e a diferença é o empuxo, para cima. */
  window.QuarksAnimacoes["flu-empuxo-pressoes"] = (function () {
    var BX = 270, BY = 190, BW = 220, BH = 160;
    function f(y) { return 26 + 0.22 * (y - 60); } // tamanho da seta proporcional à profundidade
    function monta(box) {
      var svg = svgBase(box, 760, 500), e = {};
      el("rect", { x: 20, y: 60, width: 720, height: 420, rx: 8, fill: AGUA }, svg);
      el("line", { x1: 20, y1: 60, x2: 740, y2: 60, stroke: DF, "stroke-width": 4 }, svg);
      txt(svg, 40, 100, "água", { fill: DF, "font-size": 24 });
      el("rect", { x: BX, y: BY, width: BW, height: BH, rx: 8, fill: "#B9B4CC", stroke: CAR, "stroke-width": 4 }, svg);
      e.cima = [0, 1, 2].map(function () { return seta(svg, ROXO, 6); });
      e.baixo = [0, 1, 2].map(function () { return seta(svg, ROXO, 6); });
      e.esq = [0, 1, 2].map(function () { return seta(svg, CINZA, 5); });
      e.dir = [0, 1, 2].map(function () { return seta(svg, CINZA, 5); });
      e.E = seta(svg, AM, 12);
      e.rotE = txt(svg, BX + BW / 2 + 26, BY - 70, "E", { fill: AMT, "font-size": 40, "font-style": "italic" });
      e.lat = txt(svg, 380, 470, "laterais: se cancelam aos pares", { "text-anchor": "middle", fill: CINZA, "font-size": 26 });
      return e;
    }
    function desenha(e, t) {
      var a = suave(t / 1.4), b = suave((t - 1.4) / 1.4), c = suave((t - 3.2) / 1.3);
      [0, 1, 2].forEach(function (i) {
        var x = BX + 45 + i * 65;
        e.cima[i].poe(x, BY - 8 - f(BY) * a, 0, f(BY) * a);
        e.baixo[i].poe(x, BY + BH + 8 + f(BY + BH) * a, 0, -f(BY + BH) * a);
        e.cima[i].g.setAttribute("opacity", a > 0.05 ? 1 - 0.75 * c : 0);
        e.baixo[i].g.setAttribute("opacity", a > 0.05 ? 1 - 0.75 * c : 0);
        var y = BY + 30 + i * 50, L = f(y) * b;
        e.esq[i].poe(BX - 8 - L, y, L, 0);
        e.dir[i].poe(BX + BW + 8 + L, y, -L, 0);
        e.esq[i].g.setAttribute("opacity", b > 0.05 ? 1 - 0.8 * c : 0);
        e.dir[i].g.setAttribute("opacity", b > 0.05 ? 1 - 0.8 * c : 0);
      });
      var dif = (f(BY + BH) - f(BY)) * 3.2;
      e.E.poe(BX + BW / 2, BY + BH / 2, 0, -(BH / 2 + dif) * c);
      e.rotE.setAttribute("opacity", c);
      e.lat.setAttribute("opacity", c);
    }
    return anima(monta, desenha, 5, 3);
  })();

  /* ---------- flu-empuxo-tres: três cubos de mesmo volume soltos no meio do tanque, de densidades 1,5, 1,0 e 0,6 vez a da água.
     Mergulhados, os três recebem o mesmo empuxo (mesmo volume); o peso é que muda. O mais denso afunda, o de densidade igual
     fica onde foi solto, e o menos denso sobe: ao sair da água o empuxo diminui até ficar igual ao peso, com 60% submerso. */
  window.QuarksAnimacoes["flu-empuxo-tres"] = (function () {
    var NA = 140, FUNDO = 450, L = 100, Y0 = 290, K = 60; // K: tamanho da seta do empuxo com o cubo todo mergulhado
    var C = [
      { d: 1.5, x: 150, cor: CINZA, sinal: " > ", r2: "afunda" },
      { d: 1.0, x: 410, cor: "#9C93C4", sinal: " = ", r2: "fica parado" },
      { d: 0.6, x: 670, cor: "#E9C46A", sinal: " < ", r2: "sobe e flutua" }
    ];
    function rotulo(pai, x, y, sinal) {
      var t = el("text", { x: x, y: y, "text-anchor": "middle", "font-weight": 800, "font-size": 27, fill: CAR }, pai);
      [["d", 0], ["C", 7], [sinal + "d", -7], ["L", 7]].forEach(function (p) {
        var s = el("tspan", { dy: p[1] }, t); s.textContent = p[0];
        if (p[0].length === 1 && p[0] !== "d") s.setAttribute("font-size", 19);
      });
      el("tspan", { dy: -7 }, t).textContent = "";
    }
    function monta(box) {
      var svg = svgBase(box, 820, 560), e = { c: [] };
      el("rect", { x: 30, y: NA, width: 760, height: FUNDO - NA, fill: AGUA }, svg);
      el("path", { d: "M30 60 L30 " + FUNDO + " L790 " + FUNDO + " L790 60", fill: "none", stroke: CAR, "stroke-width": 5 }, svg);
      el("line", { x1: 32, y1: NA, x2: 788, y2: NA, stroke: DF, "stroke-width": 3 }, svg);
      C.forEach(function (c) {
        var o = { c: c };
        o.q = el("rect", { x: c.x - L / 2, width: L, height: L, rx: 6, fill: c.cor, stroke: CAR, "stroke-width": 3 }, svg);
        o.P = seta(svg, ROXO, 7); o.E = seta(svg, DF, 7);
        o.rP = txt(svg, 0, 0, "P", { fill: ROXO, "font-size": 28, "font-style": "italic", "text-anchor": "middle" });
        o.rE = txt(svg, 0, 0, "E", { fill: DF, "font-size": 28, "font-style": "italic", "text-anchor": "middle" });
        rotulo(svg, c.x, FUNDO + 44, c.sinal);
        txt(svg, c.x, FUNDO + 84, c.r2, { "text-anchor": "middle", fill: RT, "font-size": 27 });
        e.c.push(o);
      });
      txt(svg, 410, 40, "mesmo volume: mergulhados, mesmo empuxo", { "text-anchor": "middle", fill: CINZA, "font-size": 24 });
      return e;
    }
    /* As setas ficam ao lado do cubo: o peso desce a partir da altura da face de cima, o empuxo sobe a partir da face de baixo. */
    function desenha(e, t) {
      var u = suave((t - 1) / 3.2);
      e.c.forEach(function (o) {
        var c = o.c, yc;
        if (c.d > 1) yc = Y0 + (FUNDO - L / 2 - Y0) * u;
        else if (c.d < 1) yc = Y0 + (NA - L / 2 + c.d * L - Y0) * u;
        else yc = Y0;
        var topo = yc - L / 2, base = yc + L / 2;
        o.q.setAttribute("y", topo);
        var fsub = lim((base - NA) / L), E = K * fsub, P = K * c.d;
        var xp = c.x - L / 2 - 20, xe = c.x + L / 2 + 20;
        o.P.poe(xp, topo, 0, P);
        o.E.poe(xe, base, 0, -E);
        o.rP.setAttribute("x", xp - 22); o.rP.setAttribute("y", topo + P);
        o.rE.setAttribute("x", xe + 22); o.rE.setAttribute("y", base - E + 20);
      });
    }
    return anima(monta, desenha, 5, 3);
  })();

  /* ---------- flu-empuxo-submarino: o submarino controla a própria densidade. Os tanques de lastro enchem de água: ele fica
     mais denso que o mar e desce. Depois o ar comprimido expulsa a água: ele fica menos denso e sobe. O volume (e o empuxo,
     com ele todo mergulhado) não muda; o que muda é o peso. */
  window.QuarksAnimacoes["flu-empuxo-submarino"] = (function () {
    var NA = 70, X = 240, W = 320, H = 96;
    function monta(box) {
      var svg = svgBase(box, 800, 520), e = {};
      el("rect", { x: 0, y: NA, width: 800, height: 450, fill: AGUA }, svg);
      el("line", { x1: 0, y1: NA, x2: 800, y2: NA, stroke: DF, "stroke-width": 4 }, svg);
      e.sub = el("g", {}, svg);
      el("rect", { x: X, y: 0, width: W, height: H, rx: H / 2, fill: "#5E5A70", stroke: CAR, "stroke-width": 4 }, e.sub);
      el("rect", { x: X + W / 2 - 40, y: -40, width: 70, height: 44, rx: 10, fill: "#5E5A70", stroke: CAR, "stroke-width": 4 }, e.sub);
      // tanque de lastro (corte)
      el("rect", { x: X + 60, y: 20, width: W - 120, height: H - 40, rx: 8, fill: "#fff", stroke: "#DCD6F3", "stroke-width": 3 }, e.sub);
      e.agua = el("rect", { x: X + 62, width: W - 124, fill: "#6FC2C2" }, e.sub);
      e.rot = txt(e.sub, X + W / 2, H / 2 + 10, "", { "text-anchor": "middle", fill: CAR, "font-size": 22 });
      e.bolhas = [0, 1, 2, 3].map(function () { return el("circle", { r: 7, fill: "#fff", stroke: DF, "stroke-width": 2, opacity: 0 }, svg); });
      e.leg = txt(svg, 400, 505, "", { "text-anchor": "middle", fill: RT, "font-size": 28 });
      return e;
    }
    /* Linha do tempo: 0 a 2 s enche os tanques; 1,2 a 4,5 s desce; 6 a 8 s o ar expulsa a água; 7 a 10,5 s sobe. */
    function desenha(e, t, tt) {
      var w = suave(t / 2) - suave((t - 6) / 2);
      var y = 140 + 230 * (suave((t - 1.2) / 3.3) - suave((t - 7) / 3.5));
      e.sub.setAttribute("transform", "translate(0 " + y.toFixed(1) + ")");
      var hT = (H - 44) * w;
      e.agua.setAttribute("y", 22 + (H - 44) - hT); e.agua.setAttribute("height", hT);
      e.rot.textContent = w > 0.5 ? "água" : "ar";
      var volta = t >= 6;
      e.leg.textContent = t < 0.05 || t >= 10.5 ? "tanques com ar: flutua" : (volta ? "ar expulsa a água: fica menos denso e sobe" : "tanques enchem de água: fica mais denso e desce");
      e.bolhas.forEach(function (b, k) {
        var s = ((tt || 0) * 0.7 + k / 4) % 1;
        b.setAttribute("cx", X + W - 70 + 12 * Math.sin(6 * s + k)); b.setAttribute("cy", y + 10 - 200 * s);
        b.setAttribute("opacity", t > 6 && t < 8.5 && y + 10 - 200 * s > NA + 8 ? 1 : 0);
      });
    }
    return anima(monta, desenha, 11, 2.5);
  })();

  document.addEventListener("DOMContentLoaded", function () {
    ["flu-empuxo-transborda", "flu-empuxo-pressoes", "flu-empuxo-tres", "flu-empuxo-submarino"].forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
