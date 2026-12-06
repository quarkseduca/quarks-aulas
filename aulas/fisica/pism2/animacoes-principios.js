/* Animações das partes de Princípios da óptica geométrica (Física, PISM II): feixes, fenômenos ópticos, a luz que sai do Sol,
   raios que se cruzam, sombra e penumbra, eclipse solar, câmara escura, tamanho do furo e ângulo visual.
   Todas as animações deste arquivo começam por "oo-princ-". Só rodam na tela aberta, depois do clique que mostra a figura,
   e mostram a figura parada quando o sistema pede menos movimento (prefers-reduced-motion). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var ROXO = "#6551D1", RT = "#3F2FA0", AM = "#FFD10C", AMF = "#C99A00", CAR = "#292B2C", CINZA = "#5E5A70", LIN = "#DCD6F3", LIL = "#F1EEFD";
  var LUZ = "#E0A800", AGUA = "#BFE6E6", AGUAF = "#0B6B6D";

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": 800, "font-size": 26, fill: CAR }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function reduz() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function fmt(n, casas) { return n.toFixed(casas || 0).replace(".", ","); }
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  function seta(svg, id, cor) {
    var defs = svg.querySelector("defs") || el("defs", {}, svg);
    var m = el("marker", { id: id, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: "auto-start-reverse" }, defs);
    el("path", { d: "M0 0 L10 5 L0 10 Z", fill: cor }, m);
    return "url(#" + id + ")";
  }
  var nId = 0;
  function uid(s) { nId += 1; return "oo-princ-" + s + "-" + nId; }
  /* Linha de luz com tracejado que corre no sentido da propagação (o "fluxo" da luz). */
  function raio(pai, x1, y1, x2, y2, at) {
    return el("line", Object.assign({ x1: x1, y1: y1, x2: x2, y2: y2, stroke: LUZ, "stroke-width": 4, "stroke-linecap": "round", "stroke-dasharray": "18 12" }, at || {}), pai);
  }
  function corre(lista, t, vel) {
    var off = (-(t || 0) * (vel || 40)).toFixed(1);
    lista.forEach(function (l) { l.setAttribute("stroke-dashoffset", off); });
  }
  /* Laço padrão: desenha(estado, u, t) com u de 0 a DUR (para no fim, ou volta com idaVolta) e t o tempo corrido.
     Com PAUSA > 0, o ciclo recomeça; com PAUSA = 0 e DUR = Infinity, roda sem parar. */
  function anima(monta, desenha, DUR, PAUSA, idaVolta) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, isFinite(DUR) ? DUR : 0, 0); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var t = (agora - t0) / 1000, u;
          if (!isFinite(DUR)) u = t;
          else {
            var ciclo = idaVolta ? 2 * (DUR + PAUSA) : DUR + PAUSA, tc = PAUSA ? t % ciclo : t;
            u = tc;
            if (idaVolta) u = tc < DUR + PAUSA ? Math.min(DUR, tc) : Math.max(0, DUR - (tc - DUR - PAUSA));
            u = Math.min(DUR, u);
          }
          desenha(e, u, t);
          if (PAUSA || !isFinite(DUR) || t < DUR) requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); }
    };
  }

  /* ---------- oo-princ-feixes: feixe convergente, divergente e paralelo, com a luz correndo no sentido das setas. */
  window.QuarksAnimacoes["oo-princ-feixes"] = (function () {
    function monta(box) {
      var svg = svgBase(box, 1000, 330), e = { r: [] }, s = seta(svg, uid("s"), LUZ);
      function painel(x0, nome, linhas) {
        el("rect", { x: x0, y: 0, width: 300, height: 260, rx: 18, fill: LIL }, svg);
        linhas.forEach(function (l) { e.r.push(raio(svg, x0 + l[0], l[1], x0 + l[2], l[3], { "marker-end": s })); });
        txt(svg, x0 + 150, 305, nome, { "text-anchor": "middle", fill: RT, "font-size": 28 });
      }
      painel(0, "convergente", [[20, 40, 240, 130], [20, 85, 240, 130], [20, 130, 240, 130], [20, 175, 240, 130], [20, 220, 240, 130]]);
      el("circle", { cx: 240, cy: 130, r: 6, fill: CAR }, svg);
      painel(350, "divergente", [[70, 130, 280, 30], [70, 130, 280, 80], [70, 130, 280, 130], [70, 130, 280, 180], [70, 130, 280, 230]]);
      el("circle", { cx: 420, cy: 130, r: 14, fill: AM, stroke: AMF, "stroke-width": 3 }, svg);
      painel(700, "paralelo", [[20, 50, 280, 50], [20, 90, 280, 90], [20, 130, 280, 130], [20, 170, 280, 170], [20, 210, 280, 210]]);
      return e;
    }
    function desenha(e, u, t) { corre(e.r, t, 45); }
    return anima(monta, desenha, Infinity, 0);
  })();

  /* ---------- oo-princ-fenomenos: o mesmo feixe paralelo chega a quatro superfícies. Espelho: volta organizado.
     Papel: volta espalhado em todas as direções. Vidro: passa para o outro meio, desviado. Superfície preta: a luz some
     e a superfície vai esquentando (o vermelho cresce). */
  window.QuarksAnimacoes["oo-princ-fenomenos"] = (function () {
    var W = 260, G = 30;
    function monta(box) {
      var svg = svgBase(box, 4 * W + 3 * G, 400), e = { r: [], dif: [] }, s = seta(svg, uid("s"), LUZ);
      var nomes = ["reflexão regular", "reflexão difusa", "refração", "absorção"];
      for (var k = 0; k < 4; k++) {
        var x0 = k * (W + G), yS = 230, g = el("g", {}, svg);
        el("rect", { x: x0, y: 0, width: W, height: 340, rx: 16, fill: "#fff", stroke: LIN, "stroke-width": 3 }, g);
        var incid = [];
        for (var i = 0; i < 3; i++) {
          var xa = x0 + 30 + i * 30, xb = x0 + 100 + i * 30;
          incid.push([xa, 30, xb, yS]);
          e.r.push(raio(g, xa, 30, xb, yS));
        }
        if (k === 0) {
          el("rect", { x: x0 + 10, y: yS, width: W - 20, height: 14, fill: "#C9C1EC", stroke: RT, "stroke-width": 2 }, g);
          incid.forEach(function (p) { e.r.push(raio(g, p[2], yS, p[2] + 70, 30, { "marker-end": s })); });
        } else if (k === 1) {
          el("path", { d: "M" + (x0 + 10) + " " + yS + " q 8 -7 16 0 t 16 0 t 16 0 t 16 0 t 16 0 t 16 0 t 16 0 t 16 0 t 16 0 t 16 0 t 16 0 t 16 0 t 16 0 t 16 0 L" + (x0 + W - 10) + " " + (yS + 16) + " L" + (x0 + 10) + " " + (yS + 16) + " Z", fill: "#EDEAE0", stroke: CINZA, "stroke-width": 2 }, g);
          var ang = [-160, -135, -110, -85, -60, -35, -20, -150, -70, -45, -120, -95];
          incid.forEach(function (p, i) {
            for (var j = 0; j < 4; j++) {
              var a = ang[(i * 4 + j) % ang.length] * Math.PI / 180, L = 70 + 20 * ((i + j) % 3);
              var l = raio(g, p[2], yS, p[2] + L * Math.cos(a), yS + L * Math.sin(a), { "stroke-width": 3, "marker-end": s });
              e.r.push(l); e.dif.push(l);
            }
          });
        } else if (k === 2) {
          el("rect", { x: x0 + 10, y: yS, width: W - 20, height: 96, fill: AGUA, opacity: 0.8 }, g);
          el("line", { x1: x0 + 10, y1: yS, x2: x0 + W - 10, y2: yS, stroke: AGUAF, "stroke-width": 3 }, g);
          txt(g, x0 + 22, yS + 86, "vidro", { fill: AGUAF, "font-size": 22 });
          incid.forEach(function (p) { e.r.push(raio(g, p[2], yS, p[2] + 34, yS + 92, { "marker-end": s })); });
        } else {
          e.preto = el("rect", { x: x0 + 10, y: yS, width: W - 20, height: 16, fill: CAR }, g);
          e.calor = el("rect", { x: x0 + 10, y: yS + 16, width: W - 20, height: 10, fill: "#E2553B", opacity: 0 }, g);
          e.txtCalor = txt(g, x0 + W / 2, yS + 70, "esquenta", { "text-anchor": "middle", fill: "#C2402A", "font-size": 24, opacity: 0 });
        }
        txt(svg, x0 + W / 2, 385, nomes[k], { "text-anchor": "middle", fill: RT, "font-size": 26 });
      }
      return e;
    }
    function desenha(e, u, t) {
      corre(e.r, t, 40);
      var q = 0.25 + 0.75 * suave(((t || 0) % 8) / 6);
      e.calor.setAttribute("opacity", (q * 0.9).toFixed(2));
      e.txtCalor.setAttribute("opacity", q > 0.6 ? 1 : 0);
    }
    return anima(monta, desenha, Infinity, 0);
  })();

  /* ---------- oo-princ-sol-terra: um pulso de luz sai do Sol e chega à Terra; o relógio conta até 500 s (8 min 20 s).
     Fora de escala: o tempo de tela é acelerado. */
  window.QuarksAnimacoes["oo-princ-sol-terra"] = (function () {
    var X0 = 150, X1 = 700, DUR = 6;
    function monta(box) {
      var svg = svgBase(box, 820, 300), e = {};
      el("circle", { cx: 40, cy: 130, r: 110, fill: AM, stroke: AMF, "stroke-width": 3 }, svg);
      txt(svg, 40, 140, "Sol", { "text-anchor": "middle", fill: "#6B5200", "font-size": 30 });
      el("circle", { cx: 740, cy: 130, r: 26, fill: "#4C9F8F", stroke: AGUAF, "stroke-width": 3 }, svg);
      txt(svg, 740, 196, "Terra", { "text-anchor": "middle", fill: AGUAF, "font-size": 26 });
      el("line", { x1: X0, y1: 130, x2: X1, y2: 130, stroke: LIN, "stroke-width": 3, "stroke-dasharray": "6 8" }, svg);
      e.rastro = el("line", { x1: X0, y1: 130, x2: X0, y2: 130, stroke: LUZ, "stroke-width": 6, "stroke-linecap": "round" }, svg);
      e.pulso = el("circle", { cx: X0, cy: 130, r: 11, fill: LUZ }, svg);
      e.rel = txt(svg, 425, 70, "", { "text-anchor": "middle", fill: RT, "font-size": 34, style: "font-variant-numeric:tabular-nums" });
      txt(svg, 425, 260, "1,5 · 10¹¹ m (fora de escala)", { "text-anchor": "middle", fill: CINZA, "font-size": 24, "font-weight": 700 });
      return e;
    }
    function desenha(e, u) {
      var f = Math.min(1, u / DUR), x = X0 + (X1 - X0) * f, s = Math.round(500 * f);
      e.pulso.setAttribute("cx", x.toFixed(1)); e.rastro.setAttribute("x2", x.toFixed(1));
      var m = Math.floor(s / 60), r = s % 60;
      e.rel.textContent = "t = " + s + " s" + (f >= 1 ? " = 8 min 20 s" : (m ? " (" + m + " min " + r + " s)" : ""));
    }
    return anima(monta, desenha, DUR, 3);
  })();

  /* ---------- oo-princ-cruza: dois feixes de laser se cruzam no ar e cada um acerta o seu ponto da parede.
     O feixe de baixo apaga e acende: o ponto do outro não sai do lugar (independência dos raios). */
  window.QuarksAnimacoes["oo-princ-cruza"] = (function () {
    function monta(box) {
      var svg = svgBase(box, 760, 420), e = {};
      el("rect", { x: 700, y: 10, width: 30, height: 400, rx: 6, fill: LIL, stroke: LIN, "stroke-width": 3 }, svg);
      el("rect", { x: 10, y: 50, width: 70, height: 36, rx: 8, fill: RT }, svg);
      el("rect", { x: 10, y: 330, width: 70, height: 36, rx: 8, fill: RT }, svg);
      e.a = raio(svg, 80, 68, 700, 330, { stroke: "#E2553B", "stroke-width": 5 });
      e.b = raio(svg, 80, 348, 700, 90, { stroke: "#2E9F5B", "stroke-width": 5 });
      e.pa = el("circle", { cx: 700, cy: 330, r: 12, fill: "#E2553B" }, svg);
      e.pb = el("circle", { cx: 700, cy: 90, r: 12, fill: "#2E9F5B" }, svg);
      txt(svg, 30, 36, "laser 1", { fill: "#C2402A", "font-size": 24 });
      txt(svg, 30, 400, "laser 2", { fill: "#1E7A43", "font-size": 24 });
      return e;
    }
    function desenha(e, u, t) {
      corre([e.a, e.b], t, 60);
      var liga = ((t || 0) % 8) < 5;
      e.b.setAttribute("opacity", liga ? 1 : 0); e.pb.setAttribute("opacity", liga ? 1 : 0);
    }
    return anima(monta, desenha, Infinity, 0);
  })();

  /* Sombra e penumbra num corte: fonte de y = ys − R a ys + R em x = xs, objeto de yo − a a yo + a em x = xo,
     anteparo em x = xe. Devolve os limites da sombra [u1, u2] (vazio se u1 > u2) e da penumbra [p1, p2]. */
  function regioes(xs, ys, R, xo, yo, a, xe) {
    var k = (xe - xs) / (xo - xs), Smin = ys - R, Smax = ys + R, Ob = yo - a, Ot = yo + a;
    return { u1: k * Ob + (1 - k) * Smin, u2: k * Ot + (1 - k) * Smax, p1: k * Ob + (1 - k) * Smax, p2: k * Ot + (1 - k) * Smin, k: k };
  }
  function figSombra(svg, e, xs, xo, xe, a, yc) {
    e.pen = el("polygon", { fill: "#9C93C4", opacity: 0.35 }, svg);
    e.som = el("polygon", { fill: CAR, opacity: 0.55 }, svg);
    e.raios = [];
    for (var i = 0; i < 4; i++) e.raios.push(el("line", { stroke: LUZ, "stroke-width": 3, "stroke-dasharray": "10 8" }, svg));
    el("rect", { x: xe, y: yc - 230, width: 18, height: 460, rx: 4, fill: LIL, stroke: LIN, "stroke-width": 3 }, svg);
    e.mPen1 = el("rect", { x: xe, width: 18, fill: "#9C93C4" }, svg);
    e.mSom = el("rect", { x: xe, width: 18, fill: CAR }, svg);
    e.fonte = el("rect", { x: xs - 9, width: 18, rx: 9, fill: AM, stroke: AMF, "stroke-width": 3 }, svg);
    e.obj = el("rect", { y: yc - a, width: 14, height: 2 * a, rx: 4, fill: RT }, svg);
  }
  function desenhaSombra(e, xs, R, xo, a, xe, yc) {
    var g = regioes(xs, yc, R, xo, yc, a, xe), Ob = yc - a, Ot = yc + a;
    e.fonte.setAttribute("y", (yc - R - 9).toFixed(1)); e.fonte.setAttribute("height", (2 * R + 18).toFixed(1));
    e.obj.setAttribute("x", (xo - 7).toFixed(1));
    var temSom = g.u1 < g.u2;
    function pts(l) { return l.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" "); }
    e.pen.setAttribute("points", pts([[xo, Ob], [xe, g.p1], [xe, g.p2], [xo, Ot]]));
    if (temSom) e.som.setAttribute("points", pts([[xo, Ob], [xe, g.u1], [xe, g.u2], [xo, Ot]]));
    else {
      /* a sombra termina num vértice antes do anteparo */
      var xv = xo + (xe - xo) * (2 * a) / ((2 * a) + (g.u1 - g.u2));
      e.som.setAttribute("points", pts([[xo, Ob], [xv, yc], [xo, Ot]]));
    }
    var L = [[yc - R, Ob], [yc + R, Ot], [yc + R, Ob], [yc - R, Ot]];
    L.forEach(function (l, i) {
      var y2 = l[0] + (l[1] - l[0]) * (xe - xs) / (xo - xs);
      e.raios[i].setAttribute("x1", xs); e.raios[i].setAttribute("y1", l[0].toFixed(1));
      e.raios[i].setAttribute("x2", xe); e.raios[i].setAttribute("y2", y2.toFixed(1));
    });
    e.mPen1.setAttribute("y", Math.min(g.p1, g.p2).toFixed(1)); e.mPen1.setAttribute("height", Math.abs(g.p2 - g.p1).toFixed(1));
    if (temSom) { e.mSom.setAttribute("y", g.u1.toFixed(1)); e.mSom.setAttribute("height", (g.u2 - g.u1).toFixed(1)); e.mSom.setAttribute("opacity", 1); }
    else e.mSom.setAttribute("opacity", 0);
    return g;
  }

  /* ---------- oo-princ-fonte: a fonte começa puntiforme e vai crescendo. Com fonte puntiforme, só sombra, de contorno nítido;
     com fonte extensa, aparece a penumbra em volta da sombra. */
  window.QuarksAnimacoes["oo-princ-fonte"] = (function () {
    var XS = 60, XO = 330, XE = 740, A = 50, YC = 240;
    function monta(box) {
      var svg = svgBase(box, 800, 500), e = {};
      figSombra(svg, e, XS, XO, XE, A, YC);
      e.rot = txt(svg, 400, 495, "", { "text-anchor": "middle", fill: RT, "font-size": 28 });
      txt(svg, 770, 30, "anteparo", { "text-anchor": "end", fill: CINZA, "font-size": 22 });
      return e;
    }
    function desenha(e, u) {
      var f = suave((u - 0.8) / 4), R = 1 + 79 * f;
      desenhaSombra(e, XS, R, XO, A, XE, YC);
      e.rot.textContent = R < 6 ? "fonte puntiforme: só sombra" : "fonte extensa: sombra e penumbra";
    }
    return anima(monta, desenha, 5.5, 2.5, true);
  })();

  /* ---------- oo-princ-penumbra: fonte extensa parada; o objeto se aproxima do anteparo e a faixa de penumbra se estreita
     (a sombra fica mais nítida); afastando-se, a penumbra se alarga. */
  window.QuarksAnimacoes["oo-princ-penumbra"] = (function () {
    var XS = 60, XE = 740, A = 40, YC = 240, R = 70;
    function monta(box) {
      var svg = svgBase(box, 800, 500), e = {};
      figSombra(svg, e, XS, 300, XE, A, YC);
      e.rot = txt(svg, 400, 495, "", { "text-anchor": "middle", fill: RT, "font-size": 28, style: "font-variant-numeric:tabular-nums" });
      return e;
    }
    function desenha(e, u) {
      var xo = 260 + 400 * suave((u - 0.5) / 4.5);
      desenhaSombra(e, XS, R, xo, A, XE, YC);
      e.rot.textContent = xo > 560 ? "perto do anteparo: penumbra estreita, sombra nítida" : (xo < 360 ? "longe do anteparo: penumbra larga, sombra borrada" : "");
    }
    return anima(monta, desenha, 5.5, 2, true);
  })();

  /* ---------- oo-princ-eclipse: eclipse solar fora de escala. A Lua passa devagar entre o Sol e a Terra; o cone de sombra
     e a penumbra dela varrem a superfície da Terra. No cone: eclipse total; na penumbra: parcial. */
  window.QuarksAnimacoes["oo-princ-eclipse"] = (function () {
    var XS = 150, RS = 100, RF = 75, XL = 600, RL = 30, XT = 820, RT2 = 90, YC = 230;
    function monta(box) {
      var svg = svgBase(box, 940, 470), e = {}, cid = uid("terra");
      var cp = el("clipPath", { id: cid }, el("defs", {}, svg));
      el("circle", { cx: XT, cy: YC, r: RT2 }, cp);
      el("circle", { cx: XS, cy: YC, r: RS, fill: AM, stroke: AMF, "stroke-width": 3 }, svg);
      txt(svg, XS, YC + 10, "Sol", { "text-anchor": "middle", fill: "#6B5200", "font-size": 30 });
      e.pen = el("polygon", { fill: "#9C93C4", opacity: 0.22 }, svg);
      e.som = el("polygon", { fill: CAR, opacity: 0.35 }, svg);
      e.raios = [];
      for (var i = 0; i < 4; i++) e.raios.push(el("line", { stroke: LUZ, "stroke-width": 2.5, "stroke-dasharray": "8 7" }, svg));
      el("circle", { cx: XT, cy: YC, r: RT2, fill: "#5FB3A1", stroke: AGUAF, "stroke-width": 3 }, svg);
      var g = el("g", { "clip-path": "url(#" + cid + ")" }, svg);
      e.penT = el("polygon", { fill: "#3F2FA0", opacity: 0.35 }, g);
      e.somT = el("polygon", { fill: CAR, opacity: 0.9 }, g);
      e.lua = el("circle", { cx: XL, r: RL, fill: "#B9B4CC", stroke: CINZA, "stroke-width": 3 }, svg);
      txt(svg, XT, YC - RT2 - 18, "Terra", { "text-anchor": "middle", fill: AGUAF, "font-size": 28 });
      e.lt = txt(svg, XL, 40, "Lua", { "text-anchor": "middle", fill: CINZA, "font-size": 26 });
      txt(svg, 470, 462, "fora de escala", { "text-anchor": "middle", fill: CINZA, "font-size": 22, "font-weight": 700 });
      return e;
    }
    function desenha(e, u) {
      var yl = YC - 150 + 300 * suave(u / 9);
      e.lua.setAttribute("cy", yl.toFixed(1)); e.lt.setAttribute("y", (yl - RL - 12).toFixed(1));
      var xe = XT, g = regioes(XS, YC, RF, XL, yl, RL, xe);
      function pts(l) { return l.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" "); }
      var P = [[XL, yl - RL], [xe, g.p1], [xe, g.p2], [XL, yl + RL]], S = [[XL, yl - RL], [xe, g.u1], [xe, g.u2], [XL, yl + RL]];
      e.pen.setAttribute("points", pts(P)); e.som.setAttribute("points", pts(S));
      e.penT.setAttribute("points", pts(P)); e.somT.setAttribute("points", pts(S));
      [[YC - RF, yl - RL, g.u1], [YC + RF, yl + RL, g.u2], [YC + RF, yl - RL, g.p1], [YC - RF, yl + RL, g.p2]].forEach(function (r, i) {
        e.raios[i].setAttribute("x1", XS); e.raios[i].setAttribute("y1", r[0].toFixed(1));
        e.raios[i].setAttribute("x2", xe); e.raios[i].setAttribute("y2", r[2].toFixed(1));
      });
    }
    return anima(monta, desenha, 9, 2, true);
  })();

  /* ---------- oo-princ-camara: câmara escura com uma árvore que se aproxima e se afasta. Os raios do topo e da base
     se cruzam no orifício; a imagem invertida cresce quando a distância diminui (i · p constante).
     Números do exemplo da apostila: i = 3 cm a 12 m; a 8 m, 4,5 cm; a 6 m, 6 cm. Figura fora de escala. */
  window.QuarksAnimacoes["oo-princ-camara"] = (function () {
    var XF = 680, PL = 130, Y0 = 250, O = 180, ESC = 40; /* 40 px por metro de distância, só para desenhar */
    function monta(box) {
      var svg = svgBase(box, 860, 470), e = {};
      el("rect", { x: XF, y: Y0 - 120, width: PL, height: 240, fill: "#3A3550", stroke: CAR, "stroke-width": 4 }, svg);
      el("rect", { x: XF + PL - 8, y: Y0 - 116, width: 10, height: 232, fill: "#F4EFD9" }, svg);
      el("rect", { x: XF - 4, y: Y0 - 4, width: 8, height: 8, fill: "#fff" }, svg);
      e.arv = el("g", {}, svg);
      e.tronco = el("rect", { width: 16, fill: "#8C6A5A" }, e.arv);
      e.copa = el("ellipse", { fill: "#4C9F6F" }, e.arv);
      e.r1 = raio(svg, 0, 0, 0, 0, { "stroke-width": 3 });
      e.r2 = raio(svg, 0, 0, 0, 0, { "stroke-width": 3 });
      e.img = el("g", {}, svg);
      e.iTr = el("rect", { width: 4, fill: "#8C6A5A" }, e.img);
      e.iCo = el("ellipse", { fill: "#4C9F6F" }, e.img);
      el("line", { x1: 0, y1: Y0 + O / 2, x2: XF, y2: Y0 + O / 2, stroke: LIN, "stroke-width": 3 }, svg);
      e.lp = txt(svg, 340, 450, "", { "text-anchor": "middle", fill: RT, "font-size": 30, style: "font-variant-numeric:tabular-nums" });
      txt(svg, XF + PL / 2, Y0 + 160, "p' fixo", { "text-anchor": "middle", fill: CINZA, "font-size": 22 });
      return e;
    }
    function desenha(e, u, t) {
      var p = 12 - 6 * suave((u - 0.5) / 5), xo = XF - p * ESC, top = Y0 - O / 2, base = Y0 + O / 2;
      e.tronco.setAttribute("x", xo - 8); e.tronco.setAttribute("y", top + 80); e.tronco.setAttribute("height", O - 80);
      e.copa.setAttribute("cx", xo); e.copa.setAttribute("cy", top + 50); e.copa.setAttribute("rx", 46); e.copa.setAttribute("ry", 50);
      var k = PL / (p * ESC), xi = XF + PL, yiTop = Y0 + (Y0 - top) * k, yiBase = Y0 - (base - Y0) * k;
      [[e.r1, top, yiTop], [e.r2, base, yiBase]].forEach(function (r) {
        r[0].setAttribute("x1", xo); r[0].setAttribute("y1", r[1]); r[0].setAttribute("x2", xi - 6); r[0].setAttribute("y2", r[2].toFixed(1));
      });
      corre([e.r1, e.r2], t, 40);
      var h = O * k;
      e.iTr.setAttribute("x", xi - 9); e.iTr.setAttribute("y", (Y0 - h / 2).toFixed(1)); e.iTr.setAttribute("height", ((O - 80) * k).toFixed(1));
      e.iCo.setAttribute("cx", xi - 7); e.iCo.setAttribute("cy", (Y0 + h / 2 - 50 * k).toFixed(1)); e.iCo.setAttribute("rx", 4); e.iCo.setAttribute("ry", (50 * k).toFixed(1));
      var i = 36 / p;
      e.lp.textContent = "p = " + fmt(p, 1) + " m  →  i = " + fmt(i, 1) + " cm";
    }
    return anima(monta, desenha, 6, 2, true);
  })();

  /* ---------- oo-princ-furo: três pontos de um objeto e um furo que vai alargando. Cada ponto deixa no fundo uma mancha
     do tamanho da abertura projetada; com o furo maior, entra mais luz (mancha mais forte) e as manchas se sobrepõem. */
  window.QuarksAnimacoes["oo-princ-furo"] = (function () {
    var XO = 60, XF = 470, XE = 720, YC = 220, PTS = [-120, 0, 120], COR = ["#E2553B", "#2E9F5B", ROXO];
    function monta(box) {
      var svg = svgBase(box, 800, 470), e = { cones: [], manchas: [] };
      PTS.forEach(function (dy, i) {
        e.cones.push(el("polygon", { fill: COR[i], opacity: 0.16 }, svg));
        el("circle", { cx: XO, cy: YC + dy, r: 10, fill: COR[i] }, svg);
      });
      e.p1 = el("rect", { x: XF - 6, y: YC - 220, width: 12, fill: CAR }, svg);
      e.p2 = el("rect", { x: XF - 6, width: 12, fill: CAR }, svg);
      el("rect", { x: XE, y: YC - 200, width: 14, height: 400, fill: "#F4EFD9", stroke: CINZA, "stroke-width": 2 }, svg);
      PTS.forEach(function (dy, i) { e.manchas.push(el("rect", { x: XE, width: 14, fill: COR[i] }, svg)); });
      e.rot = txt(svg, 400, 462, "", { "text-anchor": "middle", fill: RT, "font-size": 28 });
      return e;
    }
    function desenha(e, u) {
      var w = 4 + 66 * suave((u - 0.8) / 4.2), k = (XE - XO) / (XF - XO);
      e.p1.setAttribute("height", (220 - w / 2).toFixed(1));
      e.p2.setAttribute("y", (YC + w / 2).toFixed(1)); e.p2.setAttribute("height", (220 - w / 2).toFixed(1));
      PTS.forEach(function (dy, i) {
        var y0 = YC + dy, a = y0 + k * (YC - w / 2 - y0), b = y0 + k * (YC + w / 2 - y0);
        e.cones[i].setAttribute("points", XO + "," + y0 + " " + XE + "," + a.toFixed(1) + " " + XE + "," + b.toFixed(1));
        e.manchas[i].setAttribute("y", a.toFixed(1)); e.manchas[i].setAttribute("height", (b - a).toFixed(1));
        e.manchas[i].setAttribute("opacity", (0.35 + 0.65 * w / 70).toFixed(2));
      });
      e.rot.textContent = w < 20 ? "furo pequeno: imagem nítida e escura" : "furo grande: imagem clara e borrada";
    }
    return anima(monta, desenha, 5.5, 2.5, true);
  })();

  /* ---------- oo-princ-angulo: o mesmo poste se afasta do olho. Os raios das pontas chegam ao olho e o ângulo visual
     (o arco) diminui: o poste parece menor (a barrinha "como o olho vê" encolhe junto). */
  window.QuarksAnimacoes["oo-princ-angulo"] = (function () {
    var XOL = 70, YOL = 230, H = 200;
    function monta(box) {
      var svg = svgBase(box, 860, 470), e = {};
      el("ellipse", { cx: XOL - 24, cy: YOL, rx: 26, ry: 18, fill: "#fff", stroke: CAR, "stroke-width": 3 }, svg);
      el("circle", { cx: XOL - 14, cy: YOL, r: 8, fill: RT }, svg);
      e.arco = el("path", { fill: "rgba(255,209,12,.35)", stroke: AMF, "stroke-width": 3 }, svg);
      e.r1 = raio(svg, 0, 0, XOL, YOL, { "stroke-width": 3 });
      e.r2 = raio(svg, 0, 0, XOL, YOL, { "stroke-width": 3 });
      e.obj = el("rect", { width: 14, height: H, rx: 4, y: YOL - H / 2, fill: RT }, svg);
      e.ang = txt(svg, 190, 40, "", { fill: AMF, "font-size": 28 });
      txt(svg, 430, 455, "o mesmo poste, cada vez mais longe", { "text-anchor": "middle", fill: CINZA, "font-size": 24, "font-weight": 700 });
      return e;
    }
    function desenha(e, u, t) {
      var x = 240 + 540 * suave((u - 0.5) / 5), y1 = YOL - H / 2, y2 = YOL + H / 2;
      e.obj.setAttribute("x", x - 7);
      e.r1.setAttribute("x1", x); e.r1.setAttribute("y1", y1);
      e.r2.setAttribute("x1", x); e.r2.setAttribute("y1", y2);
      corre([e.r1, e.r2], t, 40);
      var a = Math.atan2(H / 2, x - XOL), R = 110;
      e.arco.setAttribute("d", "M" + XOL + " " + YOL + " L" + (XOL + R * Math.cos(a)).toFixed(1) + " " + (YOL - R * Math.sin(a)).toFixed(1) +
        " A" + R + " " + R + " 0 0 1 " + (XOL + R * Math.cos(a)).toFixed(1) + " " + (YOL + R * Math.sin(a)).toFixed(1) + " Z");
      e.ang.textContent = "ângulo visual: " + Math.round(2 * a * 180 / Math.PI) + "° (na figura)";
    }
    return anima(monta, desenha, 6, 2, true);
  })();

  document.addEventListener("DOMContentLoaded", function () {
    Object.keys(window.QuarksAnimacoes).filter(function (n) { return n.indexOf("oo-princ-") === 0; }).forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
