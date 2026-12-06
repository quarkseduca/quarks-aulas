/* Animações das partes de Espelhos esféricos (Física, PISM II).
   Todas as animações deste arquivo começam por "oo-esfer-". Só rodam na tela aberta, depois do clique que mostra a figura,
   e mostram a figura parada quando o sistema pede menos movimento (prefers-reduced-motion).
   Convenção dos desenhos: a luz chega da esquerda; o vértice V fica à direita; as abscissas de Gauss crescem para a esquerda
   (frente do espelho). Os raios refletem como manda a construção de Gauss (raios perto do eixo); a curvatura aparece exagerada. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var LUZ = "#0F8B8D", LUZF = "#0B6B6D", ROXO = "#6551D1", RT = "#3F2FA0", AM = "#FFD10C", CAR = "#292B2C", CINZA = "#5E5A70",
      EIXO = "#8F8AA6", IMG = "#B04BD8", LIN = "#DCD6F3";

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": 800, "font-size": 26 }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function reduz() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function fmt(n, casas) { return n.toFixed(casas || 0).replace(".", ",").replace("-", "−"); }
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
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

  /* ---------- Peças comuns ---------- */
  /* Espelho: arco de raio Rpx com vértice em (xV, y0); côncavo tem o centro à esquerda, convexo à direita. Hachuras atrás (à direita). */
  function espelho(g, xV, y0, Rpx, concavo, meia) {
    var pts = [], hach = [];
    for (var h = -meia; h <= meia + 0.1; h += 4) pts.push([xArco(xV, Rpx, concavo, h), y0 + h]);
    el("path", { d: "M" + pts.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" L"), fill: "none", stroke: CAR, "stroke-width": 6, "stroke-linecap": "round" }, g);
    for (var k = -meia + 10; k <= meia; k += 22) {
      var x = xArco(xV, Rpx, concavo, k) + 4;
      hach.push("M" + x.toFixed(1) + " " + (y0 + k) + " l16 -14");
    }
    el("path", { d: hach.join(" "), stroke: EIXO, "stroke-width": 2.5 }, g);
  }
  function xArco(xV, Rpx, concavo, h) {
    var s = Rpx - Math.sqrt(Math.max(0, Rpx * Rpx - h * h));
    return concavo ? xV - s : xV + s;
  }
  /* Prolonga a partir de (x, y) na direção (dx, dy) até a borda da caixa [x0, x1] × [y0, y1]. */
  function ate(x, y, dx, dy, cx) {
    var t = 1e9;
    if (dx < 0) t = Math.min(t, (cx[0] - x) / dx); if (dx > 0) t = Math.min(t, (cx[1] - x) / dx);
    if (dy < 0) t = Math.min(t, (cx[2] - y) / dy); if (dy > 0) t = Math.min(t, (cx[3] - y) / dy);
    if (!isFinite(t) || t > 1e8) t = 0;
    return [x + dx * t, y + dy * t];
  }
  function d(pts) { return "M" + pts.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" L"); }
  function comp(pts) { var L = 0; for (var i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return L; }
  /* Caminho com desenho parcial (fração u) e ponto de luz na ponta. */
  function traco(path, pts, u, ponto) {
    var L = comp(pts) || 1;
    path.setAttribute("d", d(pts));
    path.setAttribute("stroke-dasharray", L.toFixed(1) + " " + (L + 10).toFixed(1));
    path.setAttribute("stroke-dashoffset", (L * (1 - Math.max(0, Math.min(1, u)))).toFixed(1));
    if (ponto) {
      var alvo = L * Math.max(0, Math.min(1, u)), x = pts[0][0], y = pts[0][1];
      for (var i = 1; i < pts.length; i++) {
        var s = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
        if (alvo <= s) { x = pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * alvo / s; y = pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * alvo / s; break; }
        alvo -= s; x = pts[i][0]; y = pts[i][1];
      }
      ponto.setAttribute("cx", x.toFixed(1)); ponto.setAttribute("cy", y.toFixed(1));
      ponto.setAttribute("opacity", u > 0 && u < 1 ? 1 : 0);
    }
  }
  function seta(g, cor, tracejada) {
    var gg = el("g", {}, g);
    var haste = el("line", { stroke: cor, "stroke-width": 6, "stroke-linecap": "round" }, gg);
    if (tracejada) haste.setAttribute("stroke-dasharray", "10 8");
    var ponta = el("path", { fill: cor }, gg);
    return { g: gg, haste: haste, ponta: ponta };
  }
  function poeSeta(s, x, y0, h) {
    s.haste.setAttribute("x1", x); s.haste.setAttribute("y1", y0); s.haste.setAttribute("x2", x); s.haste.setAttribute("y2", y0 - h + (h > 0 ? 14 : -14));
    var yt = y0 - h, sg = h > 0 ? 1 : -1;
    s.ponta.setAttribute("d", "M" + x + " " + yt + " l-12 " + (18 * sg) + " l24 0 Z");
  }
  function pontoEixo(g, x, y0, nome) {
    var gg = el("g", {}, g);
    el("circle", { cx: x, cy: y0, r: 6, fill: CAR }, gg);
    txt(gg, x, y0 + 36, nome, { "text-anchor": "middle", fill: CAR, "font-size": 26 });
    return gg;
  }

  /* Cena de imagem: objeto (seta) na abscissa p, espelho de distância focal f (com sinal, em cm), escala s px/cm.
     Traça do topo do objeto o raio paralelo ao eixo (reflete pelo foco) e o raio no vértice (reflete simétrico);
     a imagem sai da equação de Gauss. Imagem virtual: prolongamentos tracejados e seta tracejada. */
  function montaCena(svg, c) {
    var e = { c: c }, g = el("g", {}, svg);
    el("line", { x1: c.cx[0], y1: c.y0, x2: c.cx[1], y2: c.y0, stroke: EIXO, "stroke-width": 2.5 }, g);
    var Rpx = 2 * Math.abs(c.f) * c.s, conc = c.f > 0;
    espelho(g, c.xV, c.y0, Rpx, conc, c.meia);
    pontoEixo(g, c.xV, c.y0, "V");
    pontoEixo(g, c.xV - c.f * c.s, c.y0, "F");
    if (c.mostraC !== false) pontoEixo(g, c.xV - 2 * c.f * c.s, c.y0, "C");
    e.r1 = el("path", { fill: "none", stroke: LUZ, "stroke-width": 3.5 }, g);
    e.r2 = el("path", { fill: "none", stroke: LUZ, "stroke-width": 3.5 }, g);
    e.p1 = el("path", { fill: "none", stroke: LUZ, "stroke-width": 3, "stroke-dasharray": "9 8", opacity: 0 }, g);
    e.p2 = el("path", { fill: "none", stroke: LUZ, "stroke-width": 3, "stroke-dasharray": "9 8", opacity: 0 }, g);
    e.l1 = el("circle", { r: 7, fill: AM, opacity: 0 }, g);
    e.l2 = el("circle", { r: 7, fill: AM, opacity: 0 }, g);
    e.obj = seta(g, ROXO, false);
    e.img = seta(g, IMG, false);
    e.imgV = seta(g, IMG, true);
    e.rotO = txt(g, 0, 0, c.nomeO || "o", { "text-anchor": "middle", fill: ROXO, "font-size": 26 });
    e.rotI = txt(g, 0, 0, "i", { "text-anchor": "middle", fill: IMG, "font-size": 26 });
    return e;
  }
  function desenhaCena(e, p, u, uProl) {
    var c = e.c, s = c.s, f = c.f, oh = c.oh, xV = c.xV, y0 = c.y0, cx = c.cx;
    var conc = f > 0, Rpx = 2 * Math.abs(f) * s;
    var xo = xV - p * s, T = [xo, y0 - oh];
    poeSeta(e.obj, xo, y0, oh);
    e.rotO.setAttribute("x", xo); e.rotO.setAttribute("y", y0 - oh - 14);
    var xF = xV - f * s;
    /* raio 1: paralelo ao eixo */
    var M1 = [xArco(xV, Rpx, conc, -oh), y0 - oh], dir1 = conc ? [xF - xV, oh] : [xV - xF, -oh];
    var fim1 = ate(M1[0], M1[1], dir1[0], dir1[1], cx);
    traco(e.r1, [T, M1, fim1], u, e.l1);
    /* raio 2: no vértice */
    var Vt = [xV, y0], fim2 = ate(xV, y0, -(xV - xo), oh, cx);
    traco(e.r2, [T, Vt, fim2], u, e.l2);
    var imp = Math.abs(p - f) < 1e-6, pl = imp ? Infinity : 1 / (1 / f - 1 / p), A = -pl / p;
    var xi = xV - pl * s, hi = A * oh;
    var dentro = !imp && xi > cx[0] - 1 && xi < cx[1] + 1 && y0 - hi > cx[2] - 1 && y0 - hi < cx[3] + 1;
    var real = pl > 0;
    e.img.g.setAttribute("opacity", dentro && real ? uProl : 0);
    e.imgV.g.setAttribute("opacity", dentro && !real ? uProl : 0);
    e.rotI.setAttribute("opacity", dentro ? uProl : 0);
    if (dentro) {
      poeSeta(real ? e.img : e.imgV, xi, y0, hi);
      e.rotI.setAttribute("x", xi + 22); e.rotI.setAttribute("y", y0 - hi / 2 + 8);
    }
    /* prolongamentos (imagem virtual): voltam dos pontos de reflexão até a imagem */
    var mostraP = dentro && !real;
    if (!conc) {
      e.p1.setAttribute("d", d([M1, [xF, y0]])); e.p1.setAttribute("opacity", uProl);
      e.p2.setAttribute("d", d([Vt, dentro ? [xi, y0 - hi] : Vt])); e.p2.setAttribute("opacity", mostraP ? uProl : 0);
    } else {
      e.p1.setAttribute("d", mostraP ? d([M1, [xi, y0 - hi]]) : ""); e.p1.setAttribute("opacity", mostraP ? uProl : 0);
      e.p2.setAttribute("d", mostraP ? d([Vt, [xi, y0 - hi]]) : ""); e.p2.setAttribute("opacity", mostraP ? uProl : 0);
    }
    return { pl: pl, A: A, imp: imp, dentro: dentro };
  }

  /* ---------- oo-esfer-foco: feixe paralelo ao eixo chega aos dois espelhos.
     No côncavo, os refletidos se cruzam no foco (real, na frente); no convexo, se abrem, e os prolongamentos tracejados
     se cruzam no foco virtual, atrás. f = R/2 nos dois (R = 300 px no desenho). */
  window.QuarksAnimacoes["oo-esfer-foco"] = (function () {
    var Y0 = 210, H = [-120, -60, 60, 120], R = 300;
    var PAINEIS = [
      { x0: 10, x1: 540, xV: 500, conc: true, nome: "côncavo: foco real" },
      { x0: 600, x1: 1150, xV: 920, conc: false, nome: "convexo: foco virtual" }
    ];
    function monta(box) {
      var svg = svgBase(box, 1160, 440), e = { p: [] };
      PAINEIS.forEach(function (P) {
        var g = el("g", {}, svg), q = { P: P, raios: [], prol: [], luz: [] };
        el("line", { x1: P.x0, y1: Y0, x2: P.x1, y2: Y0, stroke: EIXO, "stroke-width": 2.5 }, g);
        espelho(g, P.xV, Y0, R, P.conc, 165);
        var xF = P.conc ? P.xV - R / 2 : P.xV + R / 2;
        H.forEach(function () {
          q.raios.push(el("path", { fill: "none", stroke: LUZ, "stroke-width": 3.5 }, g));
          q.prol.push(el("path", { fill: "none", stroke: LUZ, "stroke-width": 3, "stroke-dasharray": "9 8", opacity: 0 }, g));
          q.luz.push(el("circle", { r: 7, fill: AM, opacity: 0 }, g));
        });
        q.foco = el("circle", { cx: xF, cy: Y0, r: 9, fill: AM, stroke: CAR, "stroke-width": 3, opacity: 0 }, g);
        pontoEixo(g, xF, Y0, "F"); pontoEixo(g, P.xV, Y0, "V");
        txt(g, (P.x0 + P.x1) / 2, 420, P.nome, { "text-anchor": "middle", fill: P.conc ? LUZF : RT, "font-size": 28 });
        q.xF = xF;
        e.p.push(q);
      });
      return e;
    }
    function desenha(e, t) {
      var u = suave(t / 3), v = suave((t - 3) / 0.8);
      e.p.forEach(function (q) {
        var P = q.P, cx = [P.x0, P.x1, 0, 400];
        H.forEach(function (h, i) {
          var M = [xArco(P.xV, R, P.conc, h), Y0 + h];
          var dir = P.conc ? [q.xF - P.xV, -h] : [P.xV - q.xF, h];
          var fim = ate(M[0], M[1], dir[0], dir[1], cx);
          traco(q.raios[i], [[P.x0 + (P.conc ? 0 : 0), Y0 + h], M, fim], u, q.luz[i]);
          if (!P.conc) { q.prol[i].setAttribute("d", d([M, [q.xF, Y0]])); q.prol[i].setAttribute("opacity", v); }
        });
        q.foco.setAttribute("opacity", v);
      });
    }
    return anima(monta, desenha, 4, 3);
  })();

  /* ---------- oo-esfer-raios: os quatro raios notáveis do espelho côncavo, um de cada vez, com a regra escrita.
     Um ponto amarelo mostra a luz andando: paralelo → foco; pelo foco → paralelo; pelo centro → volta sobre si; no vértice → simétrico. */
  window.QuarksAnimacoes["oo-esfer-raios"] = (function () {
    var W = 1000, Hh = 460, xV = 900, Y0 = 230, R = 320, xF = xV - R / 2, xC = xV - R, CX = [20, 990, 10, 450];
    var REGRAS = ["1. Paralelo ao eixo: reflete passando pelo foco", "2. Passando pelo foco: reflete paralelo ao eixo",
                  "3. Na direção do centro: volta sobre si mesmo", "4. No vértice: reflete simétrico ao eixo"];
    function caminho(k) {
      if (k === 0) { var M = [xArco(xV, R, true, -110), Y0 - 110]; return [[40, Y0 - 110], M, ate(M[0], M[1], xF - xV, 110, CX)]; }
      if (k === 1) { var M2 = [xArco(xV, R, true, -110), Y0 - 110]; return [[xF - 1.5 * (xV - xF), Y0 + 1.5 * 110], M2, [40, Y0 - 110]]; }
      if (k === 2) {
        var hy = 130, xh = xC + Math.sqrt(R * R - hy * hy), dx = xh - xC, ini = [xC - 0.85 * dx, Y0 - 0.85 * hy];
        return [ini, [xh, Y0 + hy], ini];
      }
      return [[xV - 600, Y0 - 160], [xV, Y0], [xV - 600, Y0 + 160]];
    }
    function monta(box) {
      var svg = svgBase(box, W, Hh), e = {};
      el("line", { x1: 20, y1: Y0, x2: 990, y2: Y0, stroke: EIXO, "stroke-width": 2.5 }, svg);
      espelho(svg, xV, Y0, R, true, 200);
      pontoEixo(svg, xC, Y0, "C"); pontoEixo(svg, xF, Y0, "F"); pontoEixo(svg, xV, Y0, "V");
      e.sombra = [0, 1, 2, 3].map(function () { return el("path", { fill: "none", stroke: LUZ, "stroke-width": 3, opacity: 0 }, svg); });
      e.r = el("path", { fill: "none", stroke: LUZ, "stroke-width": 4.5 }, svg);
      e.luz = el("circle", { r: 8, fill: AM, opacity: 0 }, svg);
      e.regra = txt(svg, 20, 34, "", { fill: LUZF, "font-size": 30 });
      return e;
    }
    var PASSO = 3.6;
    function desenha(e, t) {
      var k = Math.min(3, Math.floor(t / PASSO)), u = suave((t - k * PASSO) / 2.2);
      e.regra.textContent = REGRAS[k];
      traco(e.r, caminho(k), u, e.luz);
      e.sombra.forEach(function (s, j) { s.setAttribute("d", d(caminho(j))); s.setAttribute("opacity", j < k ? 0.22 : 0); });
    }
    return anima(monta, desenha, 4 * PASSO, 2.5);
  })();

  /* ---------- oo-esfer-casos: o objeto se aproxima de um espelho côncavo de f = 20 cm e para nas cinco posições da tabela
     (52 cm, além de C; 40 cm, em C; 30 cm, entre C e F; 20 cm, em F; 10 cm, entre F e V). A imagem sai da equação de Gauss. */
  window.QuarksAnimacoes["oo-esfer-casos"] = (function () {
    var POS = [52, 40, 30, 20, 10], SEG = 3.2, MOV = 1.6;
    var NOMES = [["Objeto além de C", "imagem real, invertida e menor, entre C e F"], ["Objeto em C", "imagem real, invertida e igual, em C"],
                 ["Objeto entre C e F", "imagem real, invertida e maior, além de C"], ["Objeto em F", "imagem imprópria: os refletidos saem paralelos"],
                 ["Objeto entre F e V", "imagem virtual, direita e maior, atrás do espelho"]];
    var C = { f: 20, s: 7.5, oh: 60, xV: 930, y0: 230, meia: 200, cx: [0, 1140, 92, 450] };
    function monta(box) {
      var svg = svgBase(box, 1140, 460), e = montaCena(svg, C);
      e.t1 = txt(svg, 0, 34, "", { fill: RT, "font-size": 30 });
      e.t2 = txt(svg, 0, 72, "", { fill: LUZF, "font-size": 26 });
      e.num = txt(svg, 1140, 34, "", { "text-anchor": "end", fill: CINZA, "font-size": 24, style: "font-variant-numeric:tabular-nums" });
      return e;
    }
    function desenha(e, t) {
      var k = 0, p = POS[0], parado = true, tt = t;
      for (var i = 0; i < POS.length; i++) {
        if (tt <= SEG || i === POS.length - 1) { k = i; p = POS[i]; parado = true; break; }
        tt -= SEG;
        if (tt <= MOV) { k = i; p = POS[i] + (POS[i + 1] - POS[i]) * suave(tt / MOV); parado = false; break; }
        tt -= MOV;
      }
      var r = desenhaCena(e, p, 1, 1);
      e.t1.textContent = parado ? NOMES[k][0] : "";
      e.t2.textContent = parado ? NOMES[k][1] : "";
      e.num.textContent = "f = 20 cm · p = " + fmt(p, 0) + " cm · p' = " + (r.imp ? "∞" : (Math.abs(r.pl) > 999 ? "—" : fmt(r.pl, 1) + " cm"));
    }
    return anima(monta, desenha, 5 * SEG + 4 * MOV, 1);
  })();

  /* ---------- oo-esfer-convexo: o objeto anda de 50 cm até 8 cm de um espelho convexo de f = −20 cm e volta.
     A imagem é sempre virtual, direita e menor, entre V e F; ela cresce quando o objeto se aproxima, mas nunca passa dele. */
  window.QuarksAnimacoes["oo-esfer-convexo"] = (function () {
    var C = { f: -20, s: 7.5, oh: 90, xV: 760, y0: 250, meia: 190, cx: [0, 1140, 92, 460] };
    function monta(box) {
      var svg = svgBase(box, 1140, 470), e = montaCena(svg, C);
      e.t1 = txt(svg, 0, 34, "Imagem virtual, direita e menor, entre V e F", { fill: RT, "font-size": 28 });
      e.num = txt(svg, 0, 74, "", { fill: CINZA, "font-size": 24, style: "font-variant-numeric:tabular-nums" });
      return e;
    }
    function desenha(e, t) {
      var p = 50 - 42 * suave(t / 6), r = desenhaCena(e, p, 1, 1);
      e.num.textContent = "f = −20 cm · p = " + fmt(p, 0) + " cm · p' = " + fmt(r.pl, 1) + " cm · A = " + fmt(r.A, 2);
    }
    return anima(monta, desenha, 6, 1.5, true);
  })();

  /* ---------- oo-esfer-vela: a vela na parede (exemplo da apostila). Espelho côncavo de f = 0,8 m, vela a 1 m e parede a 4 m:
     os dois raios do topo da chama se cruzam na parede, e a imagem é real, invertida e 4 vezes maior. Escala: 200 px por metro. */
  window.QuarksAnimacoes["oo-esfer-vela"] = (function () {
    var C = { f: 0.8, s: 200, oh: 36, xV: 1060, y0: 150, meia: 130, cx: [258, 1140, 0, 320], nomeO: "vela", mostraC: true };
    function monta(box) {
      var svg = svgBase(box, 1140, 400), e = {};
      el("rect", { x: 236, y: 10, width: 22, height: 310, rx: 6, fill: "#E7E3F4", stroke: CINZA, "stroke-width": 3 }, svg);
      txt(svg, 247, 4, "parede", { "text-anchor": "middle", fill: CINZA, "font-size": 22 });
      Object.assign(e, montaCena(svg, C));
      var gd = el("g", { "font-size": 24 }, svg);
      el("path", { d: "M860 344 L1060 344 M860 334 L860 354 M1060 334 L1060 354", stroke: ROXO, "stroke-width": 3 }, gd);
      txt(gd, 960, 338, "p = 1 m", { "text-anchor": "middle", fill: ROXO, "font-size": 24 });
      e.dim2 = el("g", { opacity: 0 }, svg);
      el("path", { d: "M260 384 L1060 384 M260 374 L260 394 M1060 374 L1060 394", stroke: IMG, "stroke-width": 3 }, e.dim2);
      txt(e.dim2, 560, 378, "p' = 4 m", { "text-anchor": "middle", fill: IMG, "font-size": 24 });
      e.dif = txt(svg, 560, 300, "p' − p = 3 m", { "text-anchor": "middle", fill: CAR, "font-size": 26, opacity: 0 });
      return e;
    }
    function desenha(e, t) {
      var u = suave(t / 3.4), v = suave((t - 3.4) / 0.8);
      desenhaCena(e, 1, u, v);
      e.dim2.setAttribute("opacity", v); e.dif.setAttribute("opacity", suave((t - 4.4) / 0.8));
    }
    return anima(monta, desenha, 5.4, 3.5);
  })();

  /* ---------- oo-esfer-grafico: p' em função de p para um côncavo de f = 10 cm (gráfico da apostila).
     O ponto percorre a curva de p = 40 cm até p = 1 cm: p' cresce até disparar perto do foco e volta negativo (imagem virtual). */
  window.QuarksAnimacoes["oo-esfer-grafico"] = (function () {
    var X0 = 90, SX = 17, Y0 = 290, SY = 4, PMAX = 40, YT = 50, YB = 450;
    function X(p) { return X0 + p * SX; } function Y(q) { return Y0 - q * SY; }
    function pl(p) { return 10 * p / (p - 10); }
    function monta(box) {
      var svg = svgBase(box, 820, 500), e = {};
      var gr = el("g", { stroke: LIN, "stroke-width": 2 }, svg);
      for (var p = 10; p <= PMAX; p += 10) el("line", { x1: X(p), y1: YT, x2: X(p), y2: YB }, gr);
      for (var q = -40; q <= 60; q += 20) el("line", { x1: X0, y1: Y(q), x2: X(PMAX) + 10, y2: Y(q) }, gr);
      el("path", { d: "M" + X0 + " " + Y0 + " L" + (X(PMAX) + 24) + " " + Y0 + " M" + X0 + " " + YB + " L" + X0 + " " + (YT - 16), stroke: CAR, "stroke-width": 3, fill: "none" }, svg);
      var gt = el("g", { "font-size": 20, "font-weight": 700, fill: CAR }, svg);
      for (p = 10; p <= PMAX; p += 10) txt(gt, X(p), Y0 + 26, String(p), { "text-anchor": "middle", "font-size": 20, "font-weight": 700 });
      for (q = -40; q <= 60; q += 20) if (q) txt(gt, X0 - 10, Y(q) + 7, String(q).replace("-", "−"), { "text-anchor": "end", "font-size": 20, "font-weight": 700 });
      txt(svg, X(PMAX) + 30, Y0 + 8, "p (cm)", { fill: CAR, "font-size": 22 });
      txt(svg, X0 + 10, YT - 22, "p' (cm)", { fill: CAR, "font-size": 22 });
      el("line", { x1: X(10), y1: YT, x2: X(10), y2: YB, stroke: CINZA, "stroke-width": 2.5, "stroke-dasharray": "8 7" }, svg);
      el("line", { x1: X0, y1: Y(10), x2: X(PMAX), y2: Y(10), stroke: CINZA, "stroke-width": 2, "stroke-dasharray": "4 7" }, svg);
      var a = [], b = [];
      for (p = 12; p <= PMAX + 1e-9; p += 0.25) a.push([X(p), Y(pl(p))]);
      for (p = 0; p <= 8 + 1e-9; p += 0.1) b.push([X(p), Y(pl(p))]);
      el("path", { d: d(a), fill: "none", stroke: LUZ, "stroke-width": 5 }, svg);
      el("path", { d: d(b), fill: "none", stroke: IMG, "stroke-width": 5 }, svg);
      txt(svg, X(10) + 8, YB - 6, "F", { fill: CINZA, "font-size": 22 });
      e.pt = el("circle", { r: 11, fill: AM, stroke: CAR, "stroke-width": 3 }, svg);
      e.guia = el("path", { fill: "none", stroke: CINZA, "stroke-width": 2, "stroke-dasharray": "5 5" }, svg);
      e.t = txt(svg, 820, 30, "", { "text-anchor": "end", fill: RT, "font-size": 26, style: "font-variant-numeric:tabular-nums" });
      e.t2 = txt(svg, 820, 64, "", { "text-anchor": "end", fill: LUZF, "font-size": 24 });
      return e;
    }
    function desenha(e, t) {
      var p = PMAX - (PMAX - 1) * (t / 9), q = pl(p), fora = q > 60 || q < -40;
      e.pt.setAttribute("opacity", fora ? 0 : 1); e.guia.setAttribute("opacity", fora ? 0 : 1);
      if (!fora) {
        e.pt.setAttribute("cx", X(p)); e.pt.setAttribute("cy", Y(q));
        e.guia.setAttribute("d", "M" + X(p) + " " + Y0 + " L" + X(p) + " " + Y(q) + " L" + X0 + " " + Y(q));
      }
      e.t.textContent = "p = " + fmt(p, 0) + " cm → p' = " + (fora ? (q > 0 ? "muito grande" : "muito negativo") : fmt(q, 1) + " cm");
      e.t2.textContent = fora ? "perto do foco: imagem quase imprópria" : (q > 0 ? "p' > 0: imagem real" : "p' < 0: imagem virtual");
      e.t2.setAttribute("fill", q > 0 ? LUZF : IMG);
    }
    return anima(monta, desenha, 9, 2.5);
  })();

  document.addEventListener("DOMContentLoaded", function () {
    ["oo-esfer-foco", "oo-esfer-raios", "oo-esfer-casos", "oo-esfer-convexo", "oo-esfer-vela", "oo-esfer-grafico"].forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
