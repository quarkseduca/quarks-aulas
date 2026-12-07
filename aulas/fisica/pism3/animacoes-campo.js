/* Animações das partes de Campo e potencial elétrico (Física, PISM III).
   Todas começam por "ce-". Só rodam na tela aberta, depois do clique que mostra a figura,
   e ficam paradas no estado final quando o sistema pede menos movimento (prefers-reduced-motion).
   Cores fixas do curso: carga positiva em vermelho-alaranjado, negativa em roxo, campo elétrico
   na cor da Física (verde-azulado), força em carvão. Os números escritos são os da apostila
   (exemplos de 9.3) e as linhas de campo são calculadas a partir das cargas (não desenhadas à mão). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var POS = "#E4572E", NEG = "#6551D1", CAMPO = "#0F8B8D", CAMPOF = "#0B6B6D", CAR = "#292B2C",
      CINZA = "#5E5A70", LIN = "#DCD6F3", AM = "#FFD10C", LILAS = "#F1EEFD", METAL = "#C9C4DD";

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": 800, "font-size": 26, fill: CAR, "text-anchor": "middle" }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function reduz() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
  function lim(u) { return Math.max(0, Math.min(1, u)); }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  /* seta de (x1,y1) a (x2,y2); devolve {linha, ponta} para atualizar */
  function seta(g, cor, larg) {
    var l = el("line", { stroke: cor, "stroke-width": larg || 5, "stroke-linecap": "round" }, g);
    var p = el("path", { fill: cor }, g);
    return { l: l, p: p, cor: cor, w: larg || 5 };
  }
  function poeSeta(s, x1, y1, x2, y2) {
    var dx = x2 - x1, dy = y2 - y1, n = Math.sqrt(dx * dx + dy * dy);
    if (n < 2) { s.l.setAttribute("visibility", "hidden"); s.p.setAttribute("visibility", "hidden"); return; }
    s.l.setAttribute("visibility", "visible"); s.p.setAttribute("visibility", "visible");
    var ux = dx / n, uy = dy / n, c = Math.min(18 + s.w, n * 0.6), m = 7 + s.w * 0.8;
    var bx = x2 - ux * c, by = y2 - uy * c;
    s.l.setAttribute("x1", x1); s.l.setAttribute("y1", y1); s.l.setAttribute("x2", bx + ux * 2); s.l.setAttribute("y2", by + uy * 2);
    s.p.setAttribute("d", "M" + x2 + " " + y2 + " L" + (bx - uy * m) + " " + (by + ux * m) + " L" + (bx + uy * m) + " " + (by - ux * m) + " Z");
  }
  function carga(g, x, y, sinal, r) {
    r = r || 24;
    var c = el("g", { transform: "translate(" + x + " " + y + ")" }, g);
    el("circle", { r: r, fill: sinal > 0 ? POS : NEG, stroke: CAR, "stroke-width": 2.5 }, c);
    var k = Math.min(11, r * 0.5), w = r < 14 ? 3 : 4.5;
    el("path", { d: sinal > 0 ? "M" + -k + " 0 H" + k + " M0 " + -k + " V" + k : "M" + -k + " 0 H" + k, stroke: "#fff", "stroke-width": w, "stroke-linecap": "round" }, c);
    return c;
  }
  function ponto(g, x, y, nome, dx, dy) {
    el("circle", { cx: x, cy: y, r: 7, fill: CAR }, g);
    if (nome) txt(g, x + (dx || 0), y + (dy === undefined ? -16 : dy), nome, { "font-size": 26 });
  }
  /* uma passagem: desenha(e, u) com u de 0 a 1 em DUR segundos, e fica parada no fim */
  function umaVez(monta, desenha, DUR) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, 1, 0); return; }
        var t0 = null;
        function q(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var t = (agora - t0) / 1000;
          desenha(e, Math.min(1, t / DUR), t);
          if (t < DUR + 0.1 || e.continua) requestAnimationFrame(q);
        }
        requestAnimationFrame(q);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); }
    };
  }
  /* laço: desenha(e, t) com t contínuo; parado em FIM quando pede menos movimento */
  function laco(monta, desenha, FIM) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, FIM); return; }
        var t0 = null;
        function q(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          desenha(e, (agora - t0) / 1000);
          requestAnimationFrame(q);
        }
        requestAnimationFrame(q);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 0); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0); }
    };
  }
  function eixos(g, x0, y0, w, h, rx, ry) {
    el("line", { x1: x0, y1: y0, x2: x0 + w, y2: y0, stroke: CAR, "stroke-width": 3 }, g);
    el("line", { x1: x0, y1: y0 + (h < 0 ? 0 : 0), x2: x0, y2: y0 - h, stroke: CAR, "stroke-width": 3 }, g);
    el("path", { d: "M" + (x0 + w + 12) + " " + y0 + " l-14 -7 v14 z", fill: CAR }, g);
    el("path", { d: "M" + x0 + " " + (y0 - h - 12) + " l-7 14 h14 z", fill: CAR }, g);
    txt(g, x0 + w + 4, y0 + 34, rx, { "font-size": 24, fill: CINZA, "text-anchor": "end" });
    txt(g, x0 + 14, y0 - h - 4, ry, { "font-size": 24, fill: CINZA, "text-anchor": "start" });
  }
  /* caminho parcial de uma polilinha: os primeiros u (0 a 1) do comprimento */
  function parcial(pts, u) {
    if (u >= 1) return pts;
    var tot = 0, i, seg = [];
    for (i = 1; i < pts.length; i++) { var d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; }
    var alvo = tot * u, acc = 0, out = [pts[0]];
    for (i = 1; i < pts.length; i++) {
      if (acc + seg[i - 1] >= alvo) {
        var f = (alvo - acc) / seg[i - 1];
        out.push([pts[i - 1][0] + f * (pts[i][0] - pts[i - 1][0]), pts[i - 1][1] + f * (pts[i][1] - pts[i - 1][1])]);
        return out;
      }
      acc += seg[i - 1]; out.push(pts[i]);
    }
    return out;
  }
  function dPath(pts) { return pts.map(function (p, i) { return (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" "); }
  /* ponta de seta no meio de uma polilinha, no sentido dela */
  function pontaNoMeio(g, pts, cor, frac) {
    var k = Math.max(1, Math.min(pts.length - 2, Math.floor(pts.length * (frac || 0.5))));
    var a = pts[k - 1], b = pts[k + 1], dx = b[0] - a[0], dy = b[1] - a[1], n = Math.hypot(dx, dy) || 1, ux = dx / n, uy = dy / n;
    var x = pts[k][0], y = pts[k][1];
    return el("path", { d: "M" + (x + ux * 9) + " " + (y + uy * 9) + " L" + (x - ux * 7 - uy * 7) + " " + (y - uy * 7 + ux * 7) + " L" + (x - ux * 7 + uy * 7) + " " + (y - uy * 7 - ux * 7) + " Z", fill: cor }, g);
  }
  /* linhas de campo de cargas puntiformes (q com sinal), integradas passo a passo */
  function linhasDeCampo(cargas, caixa, nPorUnidade) {
    function E(x, y) {
      var ex = 0, ey = 0;
      cargas.forEach(function (c) { var dx = x - c.x, dy = y - c.y, r2 = dx * dx + dy * dy, r3 = Math.pow(r2, 1.5) || 1e-9; ex += c.q * dx / r3; ey += c.q * dy / r3; });
      return [ex, ey];
    }
    var linhas = [];
    var fontes = cargas.filter(function (c) { return c.q > 0; }), sentido = 1;
    if (!fontes.length) { fontes = cargas; sentido = -1; }
    fontes.forEach(function (c) {
      var n = Math.round(Math.abs(c.q) * nPorUnidade);
      for (var i = 0; i < n; i++) {
        var a = (i + 0.5) / n * 2 * Math.PI + (c.giro || 0);
        var x = c.x + 26 * Math.cos(a), y = c.y + 26 * Math.sin(a), pts = [[x, y]];
        for (var k = 0; k < 900; k++) {
          var e = E(x, y), m = Math.hypot(e[0], e[1]) || 1e-9;
          x += sentido * 3 * e[0] / m; y += sentido * 3 * e[1] / m;
          pts.push([x, y]);
          if (x < caixa[0] || x > caixa[2] || y < caixa[1] || y > caixa[3]) break;
          var fim = cargas.some(function (d) { return d !== c && Math.hypot(x - d.x, y - d.y) < 24; });
          if (fim) break;
        }
        if (sentido < 0) pts.reverse();
        linhas.push(pts);
      }
    });
    return linhas;
  }

  /* ---------- ce-sonda: carga de prova em P; o campo (verde) não muda, a força (carvão) muda com q.
     Três situações de 5 s cada: q, 2q e −q. A tabela mostra F/q sempre igual. */
  window.QuarksAnimacoes["ce-sonda"] = laco(function (box) {
    var svg = svgBase(box, 820, 420), e = {};
    var P = [250, 200];
    e.sE = seta(svg, CAMPO, 7);
    poeSeta(e.sE, P[0], P[1] - 70, P[0] + 190, P[1] - 70);
    txt(svg, P[0] + 205, P[1] - 92, "E", { fill: CAMPO, "font-style": "italic", "font-size": 32 });
    txt(svg, P[0] + 95, P[1] - 100, "o campo em P", { fill: CAMPO, "font-size": 22 });
    e.sF = seta(svg, CAR, 6);
    e.g = el("g", {}, svg);
    e.bola = el("circle", { cx: P[0], cy: P[1], r: 20, stroke: CAR, "stroke-width": 2.5 }, svg);
    e.sinal = el("path", { stroke: "#fff", "stroke-width": 4, "stroke-linecap": "round" }, svg);
    txt(svg, P[0] - 40, P[1] + 50, "P", { "font-size": 26 });
    e.rF = txt(svg, 0, 0, "F", { "font-style": "italic", "font-size": 30 });
    var tab = el("g", { transform: "translate(560 70)" }, svg);
    el("rect", { x: 0, y: 0, width: 230, height: 250, rx: 22, fill: LILAS }, tab);
    e.lq = txt(tab, 115, 60, "", { "font-size": 30 });
    e.lF = txt(tab, 115, 120, "", { "font-size": 30 });
    e.lE = txt(tab, 115, 200, "F/q = E", { "font-size": 30, fill: CAMPO });
    e.P = P;
    return e;
  }, function (e, t) {
    var c = Math.floor((t % 15) / 5), q = [1, 2, -1][c], L = 95;
    var f = lim(((t % 5) - 0.3) / 1.2);
    var P = e.P, comp = suave(f) * L * Math.abs(q) * (q > 0 ? 1 : -1);
    e.bola.setAttribute("fill", q > 0 ? POS : NEG);
    e.bola.setAttribute("r", q === 2 ? 26 : 20);
    e.sinal.setAttribute("d", q > 0 ? "M" + (P[0] - 10) + " " + P[1] + " h20 M" + P[0] + " " + (P[1] - 10) + " v20" : "M" + (P[0] - 10) + " " + P[1] + " h20");
    poeSeta(e.sF, P[0] + (q > 0 ? 28 : -28), P[1], P[0] + (q > 0 ? 28 : -28) + comp, P[1]);
    e.rF.setAttribute("x", P[0] + (q > 0 ? 28 : -28) + comp / 2); e.rF.setAttribute("y", P[1] + 50);
    e.rF.setAttribute("opacity", f);
    e.lq.textContent = "carga " + (q === 1 ? "+q" : q === 2 ? "+2q" : "−q");
    e.lF.textContent = q === 2 ? "força 2F" : q === 1 ? "força F" : "F oposta";
  }, 0.4);

  /* ---------- ce-radial: vetores campo em volta de uma carga positiva (afastamento) e de uma
     negativa (aproximação). Perto da carga o vetor é maior (cai com 1/d²). */
  window.QuarksAnimacoes["ce-radial"] = umaVez(function (box) {
    var svg = svgBase(box, 860, 420), e = { s: [] };
    [[210, 1], [650, -1]].forEach(function (c) {
      var cx = c[0], cy = 190;
      [62, 105, 145].forEach(function (r, ir) {
        for (var i = 0; i < 8; i++) {
          var a = i * Math.PI / 4 + (ir % 2 ? Math.PI / 8 : 0);
          var L = 58 * Math.pow(62 / r, 2) + 8;
          e.s.push({ s: seta(svg, CAMPO, 4), cx: cx, cy: cy, r: r, a: a, L: L, sinal: c[1], ir: ir });
        }
      });
      carga(svg, cx, cy, c[1]);
      txt(svg, cx, 412, c[1] > 0 ? "Q > 0: afastamento" : "Q < 0: aproximação", { "font-size": 24, fill: CINZA });
    });
    return e;
  }, function (e, u) {
    e.s.forEach(function (o) {
      var f = suave((u * 3 - o.ir * 0.6));
      var L = o.L * f, x0 = o.cx + o.r * Math.cos(o.a), y0 = o.cy + o.r * Math.sin(o.a);
      var x1, y1, x2, y2;
      if (o.sinal > 0) { x1 = x0; y1 = y0; x2 = x0 + L * Math.cos(o.a); y2 = y0 + L * Math.sin(o.a); }
      else { x1 = x0 + L * Math.cos(o.a); y1 = y0 + L * Math.sin(o.a); x2 = x0; y2 = y0; }
      poeSeta(o.s, x1, y1, x2, y2);
    });
  }, 4);

  /* ---------- ce-grafico-ed: E × d de uma carga puntiforme, desenhado uma vez.
     Marca d e 2d: o campo cai para um quarto. */
  window.QuarksAnimacoes["ce-grafico-ed"] = umaVez(function (box) {
    var svg = svgBase(box, 720, 440), e = {};
    var X0 = 80, Y0 = 380;
    eixos(svg, X0, Y0, 580, 330, "d", "E");
    var pts = [];
    for (var d = 0.55; d <= 6.2; d += 0.05) pts.push([X0 + d * 90, Y0 - Math.min(330, 300 / (d * d))]);
    e.pts = pts;
    e.curva = el("path", { fill: "none", stroke: CAMPO, "stroke-width": 6, "stroke-linecap": "round" }, svg);
    e.m = el("g", { opacity: 0 }, svg);
    var x1 = X0 + 90 * 1.4, y1 = Y0 - 300 / (1.4 * 1.4), x2 = X0 + 90 * 2.8, y2 = Y0 - 300 / (2.8 * 2.8);
    [[x1, y1, "d", "E"], [x2, y2, "2d", "E/4"]].forEach(function (p) {
      el("line", { x1: p[0], y1: Y0, x2: p[0], y2: p[1], stroke: CINZA, "stroke-width": 2, "stroke-dasharray": "6 6" }, e.m);
      el("line", { x1: X0, y1: p[1], x2: p[0], y2: p[1], stroke: CINZA, "stroke-width": 2, "stroke-dasharray": "6 6" }, e.m);
      el("circle", { cx: p[0], cy: p[1], r: 8, fill: AM, stroke: CAR, "stroke-width": 2.5 }, e.m);
      txt(e.m, p[0], Y0 + 32, p[2], { "font-size": 24 });
      txt(e.m, X0 - 14, p[1] + 8, p[3], { "font-size": 24, "text-anchor": "end" });
    });
    return e;
  }, function (e, u) {
    e.curva.setAttribute("d", dPath(parcial(e.pts, suave(u * 1.3))));
    e.m.setAttribute("opacity", lim((u - 0.75) / 0.2));
  }, 4);

  /* ---------- ce-superpoe: soma dos campos num ponto entre duas cargas.
     data-caso="opostas": +2 μC e −2 μC, ponto médio M, os dois campos para a negativa (somam).
     data-caso="anula": +9 μC e +1 μC a 40 cm, o ponto N a 30 cm da maior, campos iguais e opostos. */
  window.QuarksAnimacoes["ce-superpoe"] = umaVez(function (box) {
    var caso = box.dataset.caso || "opostas";
    var svg = svgBase(box, 900, 330), e = { caso: caso };
    el("line", { x1: 40, y1: 150, x2: 860, y2: 150, stroke: LIN, "stroke-width": 3, "stroke-dasharray": "10 8" }, svg);
    if (caso === "opostas") {
      carga(svg, 130, 150, 1); carga(svg, 770, 150, -1);
      txt(svg, 130, 105, "+2 μC", { "font-size": 26 }); txt(svg, 770, 105, "−2 μC", { "font-size": 26 });
      ponto(svg, 450, 150, "M", -22, 8);
      e.s1 = seta(svg, POS, 7); e.s2 = seta(svg, NEG, 7); e.sR = seta(svg, CAMPO, 9);
      e.l1 = txt(svg, 0, 0, "E₁", { fill: POS, "font-size": 28, "font-style": "italic" });
      e.l2 = txt(svg, 0, 0, "E₂", { fill: NEG, "font-size": 28, "font-style": "italic" });
      e.lR = txt(svg, 0, 0, "E = E₁ + E₂", { fill: CAMPO, "font-size": 28 });
    } else {
      carga(svg, 130, 150, 1, 30); carga(svg, 770, 150, 1, 20);
      txt(svg, 130, 100, "+9 μC", { "font-size": 26 }); txt(svg, 770, 100, "+1 μC", { "font-size": 26 });
      ponto(svg, 610, 150, "N", 0, -22);
      el("line", { x1: 130, y1: 240, x2: 610, y2: 240, stroke: CINZA, "stroke-width": 2 }, svg);
      el("line", { x1: 610, y1: 240, x2: 770, y2: 240, stroke: CINZA, "stroke-width": 2 }, svg);
      [130, 610, 770].forEach(function (x) { el("line", { x1: x, y1: 228, x2: x, y2: 252, stroke: CINZA, "stroke-width": 2 }, svg); });
      txt(svg, 370, 280, "30 cm", { "font-size": 24, fill: CINZA }); txt(svg, 690, 280, "10 cm", { "font-size": 24, fill: CINZA });
      e.s1 = seta(svg, POS, 7); e.s2 = seta(svg, POS, 7);
      e.l1 = txt(svg, 0, 0, "E₁", { fill: POS, "font-size": 28, "font-style": "italic" });
      e.l2 = txt(svg, 0, 0, "E₂", { fill: POS, "font-size": 28, "font-style": "italic" });
      e.lR = txt(svg, 610, 320, "E = 0 em N", { fill: CAMPO, "font-size": 28 });
    }
    return e;
  }, function (e, u) {
    var a = suave(u * 3), b = suave(u * 3 - 1), c = suave(u * 3 - 2);
    if (e.caso === "opostas") {
      poeSeta(e.s1, 462, 96, 462 + 130 * a, 96); e.l1.setAttribute("x", 462 + 65); e.l1.setAttribute("y", 76); e.l1.setAttribute("opacity", a);
      poeSeta(e.s2, 462, 200, 462 + 130 * b, 200); e.l2.setAttribute("x", 462 + 65); e.l2.setAttribute("y", 236); e.l2.setAttribute("opacity", b);
      poeSeta(e.sR, 450, 270, 450 + 260 * c, 270); e.lR.setAttribute("x", 450 + 130); e.lR.setAttribute("y", 316); e.lR.setAttribute("opacity", c);
    } else {
      poeSeta(e.s1, 610, 150, 610 + 110 * a, 150); e.l1.setAttribute("x", 680); e.l1.setAttribute("y", 128); e.l1.setAttribute("opacity", a);
      poeSeta(e.s2, 610, 150, 610 - 110 * b, 150); e.l2.setAttribute("x", 540); e.l2.setAttribute("y", 128); e.l2.setAttribute("opacity", b);
      e.lR.setAttribute("opacity", c);
    }
  }, 5);

  /* ---------- ce-linhas: linhas de campo calculadas e desenhadas uma a uma.
     data-caso = "pos", "neg", "dipolo" (sinais opostos) ou "iguais" (duas positivas, ponto N de campo nulo). */
  window.QuarksAnimacoes["ce-linhas"] = umaVez(function (box) {
    var caso = box.dataset.caso || "pos";
    var W = 600, H = 420, svg = svgBase(box, W, H), e = { l: [] };
    var cargas;
    if (caso === "pos") cargas = [{ x: 300, y: 210, q: 1 }];
    else if (caso === "neg") cargas = [{ x: 300, y: 210, q: -1 }];
    else if (caso === "dipolo") cargas = [{ x: 190, y: 210, q: 1 }, { x: 410, y: 210, q: -1 }];
    else cargas = [{ x: 190, y: 210, q: 1, giro: 0 }, { x: 410, y: 210, q: 1, giro: 0 }];
    var linhas = linhasDeCampo(cargas, [8, 8, W - 8, H - 8], caso === "pos" || caso === "neg" ? 12 : 12);
    var g = el("g", {}, svg);
    linhas.forEach(function (pts) {
      var p = el("path", { fill: "none", stroke: CAMPO, "stroke-width": 3.5, "stroke-linecap": "round" }, g);
      var pt = pontaNoMeio(g, pts, CAMPO, caso === "neg" ? 0.4 : 0.45);
      pt.setAttribute("opacity", 0);
      e.l.push({ p: p, pts: pts, pt: pt });
    });
    e.cg = [];
    cargas.forEach(function (c) { e.cg.push(carga(svg, c.x, c.y, c.q)); });
    if (caso === "iguais") ponto(svg, 300, 210, "N", 0, -18);
    return e;
  }, function (e, u) {
    var n = e.l.length;
    e.l.forEach(function (o, i) {
      var f = suave((u * 1.6 - i / n * 0.6) / 0.6);
      o.p.setAttribute("d", dPath(parcial(o.pts, f)));
      o.pt.setAttribute("opacity", f >= 0.98 ? 1 : 0);
    });
  }, 4);

  /* ---------- ce-fiapos: fiapos de tecido no óleo perto de uma carga positiva. Cada fiapo é um
     pequeno dipolo (ponta + e ponta −) e gira até ficar alinhado com o campo, a ponta + para fora. */
  window.QuarksAnimacoes["ce-fiapos"] = umaVez(function (box) {
    var svg = svgBase(box, 700, 420), e = { f: [] };
    el("rect", { x: 10, y: 10, width: 680, height: 400, rx: 30, fill: "#FFF7D6", stroke: "#E8D98A", "stroke-width": 3 }, svg);
    var C = [350, 210], sem = 11;
    function r() { sem = (sem * 16807) % 2147483647; return (sem % 1000) / 1000; }
    for (var i = 0; i < 46; i++) {
      var ang = r() * 2 * Math.PI, rad = 70 + r() * 150;
      var x = C[0] + rad * Math.cos(ang) * 1.45, y = C[1] + rad * Math.sin(ang) * 0.85;
      if (x < 40 || x > 660 || y < 40 || y > 380) continue;
      var alvo = Math.atan2(y - C[1], x - C[0]) * 180 / Math.PI, ini = r() * 360;
      var g = el("g", {}, svg);
      el("line", { x1: -16, y1: 0, x2: 16, y2: 0, stroke: CINZA, "stroke-width": 5, "stroke-linecap": "round" }, g);
      el("circle", { cx: 16, cy: 0, r: 5, fill: POS }, g);
      el("circle", { cx: -16, cy: 0, r: 5, fill: NEG }, g);
      e.f.push({ g: g, x: x, y: y, ini: ini, alvo: alvo + (ini - alvo > 180 ? 360 : ini - alvo < -180 ? -360 : 0) });
    }
    carga(svg, C[0], C[1], 1, 28);
    return e;
  }, function (e, u) {
    var f = suave(u);
    e.f.forEach(function (o) {
      var a = o.ini + (o.alvo - o.ini) * f;
      o.g.setAttribute("transform", "translate(" + o.x.toFixed(1) + " " + o.y.toFixed(1) + ") rotate(" + a.toFixed(1) + ")");
    });
  }, 5);

  /* placas verticais (+ à esquerda, − à direita) com linhas do campo uniforme */
  function placasVerticais(svg, x1, x2, y1, y2, bordas) {
    var g = el("g", {}, svg);
    for (var y = y1 + 30; y < y2 - 10; y += 52) {
      var s = seta(g, CAMPO, 3.5); poeSeta(s, x1 + 18, y, x2 - 18, y);
    }
    if (bordas) {
      [[y1 - 8, -1], [y2 + 8, 1]].forEach(function (b) {
        el("path", { d: "M" + (x1 + 14) + " " + b[0] + " Q" + ((x1 + x2) / 2) + " " + (b[0] + b[1] * 55) + " " + (x2 - 14) + " " + b[0], fill: "none", stroke: CAMPO, "stroke-width": 3, "stroke-dasharray": "8 7" }, g);
      });
    }
    el("rect", { x: x1 - 14, y: y1 - 20, width: 18, height: y2 - y1 + 40, rx: 6, fill: POS }, g);
    el("rect", { x: x2 - 4, y: y1 - 20, width: 18, height: y2 - y1 + 40, rx: 6, fill: NEG }, g);
    for (var k = y1; k <= y2; k += 46) {
      txt(g, x1 - 34, k + 9, "+", { fill: POS, "font-size": 28 });
      txt(g, x2 + 34, k + 9, "−", { fill: NEG, "font-size": 28 });
    }
    return g;
  }

  /* ---------- ce-placas: carga positiva solta junto à placa positiva. Força constante:
     MUV, com as marcas (a cada 0,2 s do desenho) cada vez mais afastadas. */
  window.QuarksAnimacoes["ce-placas"] = laco(function (box) {
    var svg = svgBase(box, 820, 460), e = { marcas: [] };
    placasVerticais(svg, 110, 710, 60, 380);
    for (var i = 0; i < 9; i++) e.marcas.push(el("circle", { r: 7, fill: POS, opacity: 0, cy: 230 }, svg));
    e.sF = seta(svg, CAR, 6);
    e.b = el("g", {}, svg);
    carga(e.b, 0, 0, 1, 20);
    txt(svg, 410, 450, "força constante → aceleração constante (MUV)", { "font-size": 24, fill: CINZA });
    return e;
  }, function (e, t) {
    var T = 7, c = t % T, mov = 3.2, u = Math.min(c, mov) / mov, op = c > T - 0.8 ? (T - c) / 0.8 : 1;
    var x = 150 + 520 * u * u;
    e.b.setAttribute("transform", "translate(" + x + " 230)"); e.b.setAttribute("opacity", op);
    poeSeta(e.sF, x, 180, x + 70, 180); e.sF.l.setAttribute("opacity", op); e.sF.p.setAttribute("opacity", op);
    e.marcas.forEach(function (m, i) {
      var ui = (i + 1) / 9; var vis = u >= ui;
      m.setAttribute("cx", 150 + 520 * ui * ui); m.setAttribute("opacity", vis ? 0.45 * op : 0);
    });
  }, 6);

  /* ---------- ce-parabola: carga positiva lançada perpendicular às linhas (campo para baixo):
     movimento uniforme na horizontal e MUV na vertical. A trajetória é um arco de parábola. */
  window.QuarksAnimacoes["ce-parabola"] = laco(function (box) {
    var svg = svgBase(box, 820, 440), e = {};
    var g = el("g", {}, svg);
    for (var x = 200; x <= 700; x += 70) { var s = seta(g, CAMPO, 3.5); poeSeta(s, x, 92, x, 352); }
    el("rect", { x: 160, y: 64, width: 580, height: 18, rx: 6, fill: POS }, g);
    el("rect", { x: 160, y: 362, width: 580, height: 18, rx: 6, fill: NEG }, g);
    for (var k = 190; k <= 720; k += 60) { txt(g, k, 54, "+", { fill: POS, "font-size": 28 }); txt(g, k, 412, "−", { fill: NEG, "font-size": 30 }); }
    e.rastro = el("path", { fill: "none", stroke: POS, "stroke-width": 4, "stroke-dasharray": "3 9", "stroke-linecap": "round" }, svg);
    e.v0 = seta(svg, CAR, 5); poeSeta(e.v0, 40, 140, 140, 140);
    txt(svg, 90, 122, "v₀", { "font-size": 26, "font-style": "italic" });
    e.b = el("g", {}, svg); carga(e.b, 0, 0, 1, 18);
    return e;
  }, function (e, t) {
    var T = 6.5, c = t % T, mov = 3.6, u = Math.min(c, mov) / mov, op = c > T - 0.7 ? (T - c) / 0.7 : 1;
    var pts = [];
    for (var k = 0; k <= 40; k++) { var v = u * k / 40; pts.push([140 + 600 * v, 140 + 170 * v * v]); }
    e.rastro.setAttribute("d", dPath(pts)); e.rastro.setAttribute("opacity", op);
    var p = pts[pts.length - 1];
    e.b.setAttribute("transform", "translate(" + p[0] + " " + p[1] + ")"); e.b.setAttribute("opacity", op);
  }, 3.6);

  /* ---------- ce-caminhos: três caminhos de A até B num campo uniforme (para a direita).
     Uma carga percorre cada um; no fim, a distância d na direção das linhas acende: só ela conta. */
  window.QuarksAnimacoes["ce-caminhos"] = umaVez(function (box) {
    var svg = svgBase(box, 820, 440), e = {};
    for (var y = 50; y <= 390; y += 68) { var s = seta(svg, CAMPO, 3); poeSeta(s, 20, y, 800, y); s.l.setAttribute("opacity", 0.45); s.p.setAttribute("opacity", 0.45); }
    var A = [170, 300], B = [620, 140];
    e.cam = [
      [A, B],
      [A, [170, 140], B],
      (function () { var p = []; for (var k = 0; k <= 40; k++) { var v = k / 40; p.push([A[0] + (B[0] - A[0]) * v + 90 * Math.sin(v * Math.PI * 2), A[1] + (B[1] - A[1]) * v + 70 * Math.sin(v * Math.PI)]); } return p; })()
    ];
    e.p = e.cam.map(function (c, i) { return el("path", { fill: "none", stroke: [CAR, NEG, POS][i], "stroke-width": 4.5, "stroke-dasharray": i ? "10 8" : "none", "stroke-linecap": "round" }, svg); });
    ponto(svg, A[0], A[1], "A", -26, 10); ponto(svg, B[0], B[1], "B", 26, -10);
    e.d = el("g", { opacity: 0 }, svg);
    el("line", { x1: A[0], y1: 410, x2: B[0], y2: 410, stroke: AM, "stroke-width": 8, "stroke-linecap": "round" }, e.d);
    el("line", { x1: A[0], y1: A[1] + 10, x2: A[0], y2: 410, stroke: CINZA, "stroke-width": 2, "stroke-dasharray": "6 6" }, e.d);
    el("line", { x1: B[0], y1: B[1] + 10, x2: B[0], y2: 410, stroke: CINZA, "stroke-width": 2, "stroke-dasharray": "6 6" }, e.d);
    txt(e.d, (A[0] + B[0]) / 2, 400, "d", { "font-size": 30, "font-style": "italic" });
    e.b = el("g", {}, svg); carga(e.b, 0, 0, 1, 16);
    return e;
  }, function (e, u) {
    var fase = u * 3.4;
    e.cam.forEach(function (c, i) { e.p[i].setAttribute("d", dPath(parcial(c, suave(fase - i)))); });
    var i = Math.min(2, Math.floor(fase)), pc = parcial(e.cam[i], suave(fase - i)), p = pc[pc.length - 1];
    e.b.setAttribute("transform", "translate(" + p[0] + " " + p[1] + ")");
    e.d.setAttribute("opacity", lim((fase - 3) / 0.3));
  }, 8);

  /* ---------- ce-grafico-vd: V × d para Q positiva (positivo, cai com 1/d) e Q negativa
     (negativo, sobe até zero). Desenhados uma vez. */
  window.QuarksAnimacoes["ce-grafico-vd"] = umaVez(function (box) {
    var svg = svgBase(box, 840, 420), e = { c: [] };
    [[60, 1, "Q > 0"], [470, -1, "Q < 0"]].forEach(function (cfg) {
      var X0 = cfg[0], Y0 = 210, g = el("g", {}, svg);
      el("line", { x1: X0, y1: Y0, x2: X0 + 320, y2: Y0, stroke: CAR, "stroke-width": 3 }, g);
      el("path", { d: "M" + (X0 + 332) + " " + Y0 + " l-14 -7 v14 z", fill: CAR }, g);
      el("line", { x1: X0, y1: 30, x2: X0, y2: 390, stroke: CAR, "stroke-width": 3 }, g);
      el("path", { d: "M" + X0 + " 18 l-7 14 h14 z", fill: CAR }, g);
      txt(g, X0 + 330, Y0 + (cfg[1] > 0 ? 34 : -16), "d", { "font-size": 24, fill: CINZA });
      txt(g, X0 + 20, 24, "V", { "font-size": 24, fill: CINZA });
      txt(g, X0 + 200, cfg[1] > 0 ? 70 : 360, cfg[2], { "font-size": 28, fill: cfg[1] > 0 ? POS : NEG });
      var pts = [];
      for (var d = 0.45; d <= 3.4; d += 0.03) pts.push([X0 + d * 92, Y0 - cfg[1] * Math.min(170, 75 / d)]);
      e.c.push({ p: el("path", { fill: "none", stroke: cfg[1] > 0 ? POS : NEG, "stroke-width": 6, "stroke-linecap": "round" }, g), pts: pts });
    });
    return e;
  }, function (e, u) {
    e.c.forEach(function (c, i) { c.p.setAttribute("d", dPath(parcial(c.pts, suave(u * 2 - i * 0.6)))); });
  }, 4);

  /* ---------- ce-desce: equipotenciais de 100 V a 20 V num campo uniforme. A carga positiva vai
     sozinha para potenciais menores; o elétron, para potenciais maiores. */
  window.QuarksAnimacoes["ce-desce"] = laco(function (box) {
    var svg = svgBase(box, 820, 440), e = {};
    for (var y = 70; y <= 400; y += 82) { var s = seta(svg, CAMPO, 3); poeSeta(s, 60, y, 780, y); s.l.setAttribute("opacity", 0.5); s.p.setAttribute("opacity", 0.5); }
    [100, 80, 60, 40, 20].forEach(function (v, i) {
      var x = 110 + i * 150;
      el("line", { x1: x, y1: 40, x2: x, y2: 400, stroke: CINZA, "stroke-width": 3, "stroke-dasharray": "10 8" }, svg);
      txt(svg, x, 30, v + " V", { "font-size": 24, fill: CINZA });
    });
    e.p = el("g", {}, svg); carga(e.p, 0, 0, 1, 20);
    e.n = el("g", {}, svg); carga(e.n, 0, 0, -1, 20);
    e.lp = txt(svg, 410, 120, "", { "font-size": 24, fill: POS, stroke: "#fff", "stroke-width": 6, "paint-order": "stroke" });
    e.ln = txt(svg, 410, 366, "", { "font-size": 24, fill: NEG, stroke: "#fff", "stroke-width": 6, "paint-order": "stroke" });
    return e;
  }, function (e, t) {
    var T = 7, c = t % T, u = suave(Math.min(c, 4) / 4), op = c > T - 0.8 ? (T - c) / 0.8 : Math.min(1, c / 0.4 + 0.2);
    e.p.setAttribute("transform", "translate(" + (185 + 450 * u) + " 195)"); e.p.setAttribute("opacity", op);
    e.n.setAttribute("transform", "translate(" + (635 - 450 * u) + " 285)"); e.n.setAttribute("opacity", op);
    e.lp.textContent = "positiva: para V menor"; e.ln.textContent = "negativa: para V maior";
    e.lp.setAttribute("opacity", op); e.ln.setAttribute("opacity", op);
  }, 4.5);

  /* ---------- ce-equipot: equipotenciais (tracejadas) e linhas de campo. À esquerda, esferas em volta
     de uma carga; à direita, planos no campo uniforme. Sempre perpendiculares. */
  window.QuarksAnimacoes["ce-equipot"] = umaVez(function (box) {
    var svg = svgBase(box, 860, 420), e = { c: [], pl: [] };
    var C = [210, 210];
    for (var i = 0; i < 12; i++) { var a = i * Math.PI / 6, s = seta(svg, CAMPO, 3); poeSeta(s, C[0] + 30 * Math.cos(a), C[1] + 30 * Math.sin(a), C[0] + 195 * Math.cos(a), C[1] + 195 * Math.sin(a)); }
    [70, 120, 175].forEach(function (r) { e.c.push(el("circle", { cx: C[0], cy: C[1], r: r, fill: "none", stroke: CINZA, "stroke-width": 3.5, "stroke-dasharray": "10 8", opacity: 0 }, svg)); });
    carga(svg, C[0], C[1], 1);
    for (var y = 60; y <= 360; y += 60) { var s2 = seta(svg, CAMPO, 3); poeSeta(s2, 500, y, 830, y); }
    [540, 620, 700, 780].forEach(function (x) { e.pl.push(el("line", { x1: x, y1: 30, x2: x, y2: 390, stroke: CINZA, "stroke-width": 3.5, "stroke-dasharray": "10 8", opacity: 0 }, svg)); });
    return e;
  }, function (e, u) {
    e.c.forEach(function (c, i) { c.setAttribute("opacity", lim(u * 4 - i * 0.8)); });
    e.pl.forEach(function (p, i) { p.setAttribute("opacity", lim(u * 4 - i * 0.7)); });
  }, 4);

  /* ---------- ce-gota: a gota de óleo parada entre placas horizontais (a positiva embaixo):
     a força elétrica para cima equilibra o peso. A gota oscila 1 a 2 px, devagar. */
  window.QuarksAnimacoes["ce-gota"] = laco(function (box) {
    var svg = svgBase(box, 560, 440), e = {};
    el("rect", { x: 40, y: 50, width: 480, height: 18, rx: 6, fill: NEG }, svg);
    el("rect", { x: 40, y: 372, width: 480, height: 18, rx: 6, fill: POS }, svg);
    for (var k = 70; k <= 500; k += 60) { txt(svg, k, 40, "−", { fill: NEG, "font-size": 30 }); txt(svg, k, 424, "+", { fill: POS, "font-size": 28 }); }
    for (var x = 90; x <= 480; x += 78) { if (Math.abs(x - 280) < 50) continue; var s = seta(svg, CAMPO, 3); poeSeta(s, x, 352, x, 88); s.l.setAttribute("opacity", 0.55); s.p.setAttribute("opacity", 0.55); }
    e.g = el("g", {}, svg);
    el("ellipse", { cx: 0, cy: 0, rx: 20, ry: 22, fill: "#F2C14E", stroke: CAR, "stroke-width": 2.5 }, e.g);
    var sF = seta(e.g, CAMPO, 6); poeSeta(sF, 0, -28, 0, -120);
    var sP = seta(e.g, CAR, 6); poeSeta(sP, 0, 28, 0, 120);
    txt(e.g, 34, -86, "F", { "font-size": 28, "font-style": "italic", fill: CAMPO, "text-anchor": "start" });
    txt(e.g, 34, 104, "P", { "font-size": 28, "font-style": "italic", "text-anchor": "start" });
    return e;
  }, function (e, t) {
    e.g.setAttribute("transform", "translate(280 " + (220 + 1.8 * Math.sin(t * 2 * Math.PI / 5)).toFixed(2) + ")");
  }, 0);

  /* ---------- ce-condutor: um condutor num campo externo. Os elétrons livres correm para a esquerda,
     sobra carga positiva à direita, e o campo dentro do metal some: equilíbrio eletrostático. */
  window.QuarksAnimacoes["ce-condutor"] = umaVez(function (box) {
    var svg = svgBase(box, 860, 420), e = { el: [], dentro: [] };
    for (var y = 60; y <= 360; y += 75) { var s = seta(svg, CAMPO, 3.5); poeSeta(s, 20, y, 840, y); }
    el("rect", { x: 250, y: 90, width: 360, height: 240, rx: 40, fill: METAL, stroke: CAR, "stroke-width": 3 }, svg);
    for (var y2 = 130; y2 <= 290; y2 += 80) { var s2 = seta(svg, CAMPOF, 4); poeSeta(s2, 330, y2, 530, y2); e.dentro.push(s2); }
    var sem = 5;
    function r() { sem = (sem * 16807) % 2147483647; return (sem % 1000) / 1000; }
    for (var i = 0; i < 12; i++) {
      var x0 = 290 + r() * 280, y0 = 115 + r() * 190, yf = 120 + Math.floor(i / 2) * 36;
      var g = el("g", {}, svg); carga(g, 0, 0, -1, 10);
      e.el.push({ g: g, x0: x0, y0: y0, xf: 268 + (i % 2) * 24, yf: yf, fase: r() * 6 });
    }
    e.mais = el("g", { opacity: 0 }, svg);
    for (var j = 0; j < 12; j++) carga(e.mais, 592 - (j % 2) * 24, 120 + Math.floor(j / 2) * 36, 1, 10);
    e.zero = txt(svg, 430, 220, "E = 0 dentro", { "font-size": 30, fill: CAR, opacity: 0 });
    e.continua = true;
    return e;
  }, function (e, u, t) {
    var f = suave(u);
    e.el.forEach(function (o) {
      var x = o.x0 + (o.xf - o.x0) * f, y = o.y0 + (o.yf - o.y0) * f;
      var j = (1 - f) * 2 + 0.8;
      x += j * Math.sin((t || 0) * 2.2 + o.fase); y += j * Math.cos((t || 0) * 1.9 + o.fase);
      o.g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")");
    });
    e.mais.setAttribute("opacity", f);
    e.dentro.forEach(function (s) { s.l.setAttribute("opacity", 1 - f); s.p.setAttribute("opacity", 1 - f); });
    e.zero.setAttribute("opacity", lim((u - 0.8) / 0.2));
  }, 5);

  /* ---------- ce-esfera: campo e potencial de uma esfera condutora eletrizada, em função da distância
     ao centro. Dentro: E = 0 e V = kQ/R; fora: E = kQ/d² e V = kQ/d. */
  window.QuarksAnimacoes["ce-esfera"] = umaVez(function (box) {
    var svg = svgBase(box, 860, 400), e = { c: [] };
    [[60, "E", function (d) { return d < 1 ? 0 : 240 / (d * d); }], [480, "V", function (d) { return d < 1 ? 240 : 240 / d; }]].forEach(function (cfg) {
      var X0 = cfg[0], Y0 = 340, g = el("g", {}, svg), R = 100;
      eixos(g, X0, Y0, 320, 290, "d", cfg[1]);
      el("line", { x1: X0 + R, y1: Y0, x2: X0 + R, y2: Y0 - 260, stroke: CINZA, "stroke-width": 2, "stroke-dasharray": "6 6" }, g);
      txt(g, X0 + R, Y0 + 32, "R", { "font-size": 24 });
      var pts = [];
      for (var d = 0; d <= 3.2; d += 0.02) pts.push([X0 + d * R, Y0 - cfg[2](d)]);
      if (cfg[1] === "E") { pts = pts.filter(function (p) { return p[0] < X0 + R; }).concat([[X0 + R, Y0], [X0 + R, Y0 - 240]]).concat(pts.filter(function (p) { return p[0] > X0 + R; })); }
      e.c.push({ p: el("path", { fill: "none", stroke: cfg[1] === "E" ? CAMPO : POS, "stroke-width": 6, "stroke-linejoin": "round", "stroke-linecap": "round" }, g), pts: pts });
    });
    return e;
  }, function (e, u) {
    e.c.forEach(function (c, i) { c.p.setAttribute("d", dPath(parcial(c.pts, suave(u * 2 - i * 0.7)))); });
  }, 4.5);

  /* ---------- ce-pontas: condutor em forma de gota, eletrizado. As cargas se juntam na ponta,
     e ali o campo (setas) é mais forte. Íons do ar saem devagar da ponta. */
  window.QuarksAnimacoes["ce-pontas"] = laco(function (box) {
    var svg = svgBase(box, 760, 400), e = { s: [], ions: [] };
    var forma = function (a) { /* contorno: ponta à direita */
      var x = 300 + 200 * Math.cos(a) * (Math.cos(a) > 0 ? 1.25 : 0.8), y = 200 + 120 * Math.sin(a) * (Math.cos(a) > 0 ? Math.pow(1 - Math.cos(a), 0.9) : 1);
      return [x, y];
    };
    var pts = []; for (var k = 0; k <= 120; k++) pts.push(forma(k / 120 * 2 * Math.PI));
    el("path", { d: dPath(pts) + " Z", fill: METAL, stroke: CAR, "stroke-width": 3 }, svg);
    /* cargas: espaçadas na parte redonda e juntas na ponta */
    var angs = [];
    for (var i = 0; i < 9; i++) angs.push(1.0 + i * (2 * Math.PI - 2.0) / 8);
    [-0.72, -0.5, -0.27, 0, 0.27, 0.5, 0.72].forEach(function (a) { angs.push(a); });
    angs.forEach(function (a) {
      var p = forma(a), dx = 300 - p[0], dy = 200 - p[1], n = Math.hypot(dx, dy) || 1, k = a === 0 ? 22 : 13;
      carga(svg, p[0] + dx / n * k, p[1] + dy / n * k, 1, 10);
    });
    [[0, 150], [0.5, 70], [-0.5, 70], [1.6, 45], [-1.6, 45], [Math.PI, 38], [2.4, 40], [-2.4, 40]].forEach(function (c) {
      var p = forma(c[0]), nx = Math.cos(c[0]), ny = Math.sin(c[0]);
      if (c[0] === 0) { nx = 1; ny = 0; }
      var s = seta(svg, CAMPO, 4); poeSeta(s, p[0] + nx * 16, p[1] + ny * 16, p[0] + nx * (16 + c[1]), p[1] + ny * (16 + c[1]));
    });
    for (var m = 0; m < 5; m++) e.ions.push(el("circle", { r: 5, fill: POS, opacity: 0 }, svg));
    e.tip = forma(0);
    return e;
  }, function (e, t) {
    e.ions.forEach(function (c, i) {
      var f = ((t / 6) + i / 5) % 1;
      c.setAttribute("cx", e.tip[0] + 30 + 170 * f); c.setAttribute("cy", e.tip[1] + (i - 2) * 22 * f);
      c.setAttribute("opacity", (f < 0.15 ? f / 0.15 : 1 - f) * 0.7);
    });
  }, 0);

  /* ---------- ce-pararaios: a nuvem negativa induz cargas positivas na ponta da haste; a descarga
     é desenhada uma vez da nuvem até a ponta e desce pelo cabo até a terra. */
  window.QuarksAnimacoes["ce-pararaios"] = umaVez(function (box) {
    var svg = svgBase(box, 820, 470), e = {};
    el("path", { d: "M120 110 q-60 0 -60 -45 q0 -45 60 -45 q30 -35 95 -20 q55 -35 120 0 q75 -15 95 35 q55 5 45 50 q-5 30 -50 25 Z", fill: "#D9D6E8", stroke: CINZA, "stroke-width": 3 }, svg);
    for (var i = 0; i < 8; i++) carga(svg, 110 + i * 45, 112, -1, 11);
    el("rect", { x: 0, y: 440, width: 820, height: 30, fill: "#CFE7D0" }, svg);
    el("rect", { x: 480, y: 250, width: 190, height: 190, fill: "#E8E4F6", stroke: CINZA, "stroke-width": 3 }, svg);
    el("path", { d: "M465 250 L575 190 L685 250 Z", fill: "#BDB5DD", stroke: CINZA, "stroke-width": 3 }, svg);
    el("line", { x1: 575, y1: 190, x2: 575, y2: 120, stroke: CAR, "stroke-width": 6 }, svg);
    el("path", { d: "M563 128 L575 104 L587 128", fill: "none", stroke: CAR, "stroke-width": 5 }, svg);
    e.cabo = el("path", { d: "M575 190 L700 190 L700 440 L700 462", fill: "none", stroke: CAR, "stroke-width": 4 }, svg);
    carga(svg, 597, 122, 1, 10); carga(svg, 597, 152, 1, 10);
    e.mais = [];
    for (var k = 0; k < 6; k++) carga(svg, 90 + k * 60, 455, 1, 9);
    e.raio = [[330, 125], [380, 150], [360, 165], [430, 182], [415, 196], [500, 160], [490, 140], [575, 108]];
    e.r = el("path", { fill: "none", stroke: AM, "stroke-width": 8, "stroke-linejoin": "round", "stroke-linecap": "round" }, svg);
    e.r2 = el("path", { fill: "none", stroke: CAR, "stroke-width": 2, "stroke-linejoin": "round" }, svg);
    e.desc = el("path", { fill: "none", stroke: AM, "stroke-width": 7, "stroke-linecap": "round" }, svg);
    e.cpts = [[575, 190], [700, 190], [700, 452]];
    txt(svg, 140, 260, "nuvem negativa", { "font-size": 22, fill: CINZA });
    txt(svg, 140, 290, "induz + na ponta", { "font-size": 22, fill: CINZA });
    return e;
  }, function (e, u) {
    var a = suave(u * 2 - 0.4), b = suave(u * 2 - 1.2);
    var p = dPath(parcial(e.raio, a)); e.r.setAttribute("d", p); e.r2.setAttribute("d", p);
    e.desc.setAttribute("d", dPath(parcial(e.cpts, b)));
  }, 5);

  /* ---------- ce-gaiola: um condutor oco num campo externo. As linhas chegam perpendiculares à
     superfície (cargas induzidas − à esquerda e + à direita) e nenhuma entra: dentro, E = 0. */
  window.QuarksAnimacoes["ce-gaiola"] = umaVez(function (box) {
    var W = 860, H = 420, svg = svgBase(box, W, H), e = { l: [] };
    var C = [430, 210], R = 120;
    function E(x, y) {
      var X = x - C[0], Y = y - C[1], r2 = X * X + Y * Y, r4 = r2 * r2, R2 = R * R;
      return [1 - R2 * (Y * Y - X * X) / r4, 2 * R2 * X * Y / r4];
    }
    var ys = [-180, -130, -88, -52, -20, 20, 52, 88, 130, 180];
    ys.forEach(function (y0) {
      var x = 10, y = C[1] + y0, pts = [[x, y]];
      for (var k = 0; k < 600; k++) {
        var v = E(x, y), m = Math.hypot(v[0], v[1]) || 1e-9;
        x += 3 * v[0] / m; y += 3 * v[1] / m; pts.push([x, y]);
        if (Math.hypot(x - C[0], y - C[1]) <= R + 1 || x > C[0]) break;
      }
      var dentroCirc = Math.hypot(x - C[0], y - C[1]) <= R + 2;
      var esp = pts.map(function (p) { return [2 * C[0] - p[0], p[1]]; }).reverse();
      var todos = dentroCirc ? null : pts.concat(esp.slice(1));
      if (todos) e.l.push({ pts: todos });
      else { e.l.push({ pts: pts }); e.l.push({ pts: esp }); }
    });
    e.l.forEach(function (o) {
      o.p = el("path", { fill: "none", stroke: CAMPO, "stroke-width": 3.5, "stroke-linecap": "round" }, svg);
      o.pt = pontaNoMeio(svg, o.pts, CAMPO, 0.5); o.pt.setAttribute("opacity", 0);
    });
    el("circle", { cx: C[0], cy: C[1], r: R, fill: "#fff", stroke: CAR, "stroke-width": 12 }, svg);
    el("circle", { cx: C[0], cy: C[1], r: R, fill: "none", stroke: METAL, "stroke-width": 7 }, svg);
    e.ind = el("g", { opacity: 0 }, svg);
    for (var i = -2; i <= 2; i++) {
      var a = i * 0.42;
      carga(e.ind, C[0] - (R + 18) * Math.cos(a), C[1] + (R + 18) * Math.sin(a), -1, 10);
      carga(e.ind, C[0] + (R + 18) * Math.cos(a), C[1] + (R + 18) * Math.sin(a), 1, 10);
    }
    el("rect", { x: C[0] - 32, y: C[1] - 6, width: 64, height: 44, rx: 8, fill: LILAS, stroke: CAR, "stroke-width": 2.5 }, svg);
    txt(svg, C[0], C[1] - 24, "E = 0", { "font-size": 30 });
    return e;
  }, function (e, u) {
    e.l.forEach(function (o, i) {
      var f = suave(u * 1.5 - (i % 6) * 0.06);
      o.p.setAttribute("d", dPath(parcial(o.pts, f)));
      o.pt.setAttribute("opacity", f > 0.97 ? 1 : 0);
    });
    e.ind.setAttribute("opacity", lim((u - 0.6) / 0.3));
  }, 4.5);

  document.addEventListener("DOMContentLoaded", function () {
    Object.keys(window.QuarksAnimacoes).forEach(function (nome) {
      if (nome.indexOf("ce-") !== 0) return;
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
