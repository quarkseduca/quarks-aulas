/* Animações das partes de Visão humana (Física, PISM II, Ótica): olho × câmera, acomodação, miopia, hipermetropia e astigmatismo.
   Todas as animações deste arquivo começam por "oo-visao-". Só rodam na tela aberta, depois do clique que mostra a figura,
   e mostram a figura parada (no estado final) quando o sistema pede menos movimento (prefers-reduced-motion).
   As distâncias na tela são esquemáticas, mas os raios obedecem à equação de Gauss em unidades da própria figura. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var ROXO = "#6551D1", RT = "#3F2FA0", CAR = "#292B2C", CINZA = "#5E5A70", LIN = "#DCD6F3", LIL = "#F1EEFD";
  var LUZ = "#E8590C", D = "#0F8B8D", DF = "#0B6B6D", RET = "#D62839", CRIS = "#E0F4F4";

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
  /* Laço padrão (o mesmo das outras partes): desenha(estado, t) com t em segundos; com idaVolta, vai até DUR, espera PAUSA e volta. */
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

  /* Lente convergente (elipse) ou divergente (bordas côncavas), centrada em (x, y), com meia altura ry e "espessura" rx. */
  function lenteConv(g, cor) { return el("ellipse", { fill: CRIS, stroke: cor || DF, "stroke-width": 4 }, g); }
  function poeConv(e, x, y, rx, ry) { e.setAttribute("cx", x); e.setAttribute("cy", y); e.setAttribute("rx", rx); e.setAttribute("ry", ry); }
  function lenteDiv(g, x, y, ry) {
    var a = 16, b = 5;
    return el("path", { d: "M" + (x - a) + " " + (y - ry) + " L" + (x + a) + " " + (y - ry) + " Q" + (x + b) + " " + y + " " + (x + a) + " " + (y + ry) +
      " L" + (x - a) + " " + (y + ry) + " Q" + (x - b) + " " + y + " " + (x - a) + " " + (y - ry) + " Z", fill: LIL, stroke: RT, "stroke-width": 4 }, g);
  }
  function linha(g, cor, larg, tracejado) {
    var at = { stroke: cor, "stroke-width": larg || 3, fill: "none", "stroke-linecap": "round" };
    if (tracejado) at["stroke-dasharray"] = "8 7";
    return el("polyline", at, g);
  }
  function pontos(pl, lista) { pl.setAttribute("points", lista.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ")); }
  /* Olho visto de lado: globo, córnea e a retina no fundo (em vermelho). Devolve o grupo. */
  function globo(g, cx, cy, rx, ry, xRet) {
    el("ellipse", { cx: cx, cy: cy, rx: rx, ry: ry, fill: "#F7F6FB", stroke: CAR, "stroke-width": 4 }, g);
    var a0 = 0.62, a1 = -0.62, p0 = [cx + rx * Math.cos(a0), cy + ry * Math.sin(a0)], p1 = [cx + rx * Math.cos(a1), cy + ry * Math.sin(a1)];
    el("path", { d: "M" + p1[0] + " " + p1[1] + " A" + rx + " " + ry + " 0 0 1 " + p0[0] + " " + p0[1], fill: "none", stroke: RET, "stroke-width": 7 }, g);
    return g;
  }

  /* ---------- oo-visao-camera: em cima, a câmera; embaixo, o olho. Um objeto se aproxima dos dois.
     A objetiva da câmera tem f fixa (120 na figura) e se afasta do sensor: 1/p' = 1/f − 1/p.
     O cristalino fica a distância fixa da retina (180) e fica mais curvo: 1/f = 1/p + 1/p'. Os raios saem do mesmo ponto do objeto. */
  window.QuarksAnimacoes["oo-visao-camera"] = (function () {
    var FC = 120, R = 180, XS = 800, XL = 620, K = 240, HS = [-46, -23, 23, 46];
    function linhaRaios(g) { return HS.map(function () { return linha(g, LUZ, 3); }); }
    function monta(box) {
      var svg = svgBase(box, 900, 520), e = {};
      /* câmera */
      var gc = el("g", {}, svg);
      txt(gc, 20, 34, "Câmera: f fixa, a lente anda", { fill: RT, "font-size": 28 });
      el("rect", { x: 520, y: 60, width: 300, height: 180, rx: 18, fill: LIL, stroke: CAR, "stroke-width": 4 }, gc);
      el("rect", { x: XS, y: 95, width: 14, height: 110, fill: CINZA }, gc);
      txt(gc, XS + 7, 262, "sensor", { "text-anchor": "middle", fill: CINZA, "font-size": 22 });
      el("line", { x1: 20, y1: 150, x2: XS, y2: 150, stroke: LIN, "stroke-width": 2, "stroke-dasharray": "6 6" }, gc);
      e.raiosC = linhaRaios(gc);
      e.lenteC = lenteConv(gc);
      e.objC = el("g", {}, gc);
      el("circle", { cx: 0, cy: 150, r: 9, fill: LUZ }, e.objC);
      /* olho */
      var go = el("g", {}, svg);
      txt(go, 20, 300, "Olho: p' fixa, o cristalino muda", { fill: RT, "font-size": 28 });
      globo(go, 700, 410, 100, 92, XS);
      el("line", { x1: 20, y1: 410, x2: XS, y2: 410, stroke: LIN, "stroke-width": 2, "stroke-dasharray": "6 6" }, go);
      e.raiosO = linhaRaios(go);
      e.lenteO = lenteConv(go);
      txt(go, 812, 486, "retina", { fill: RET, "font-size": 22 });
      e.objO = el("g", {}, go);
      el("circle", { cx: 0, cy: 410, r: 9, fill: LUZ }, e.objO);
      e.fO = txt(go, 20, 506, "", { fill: DF, "font-size": 22 });
      return e;
    }
    function raios(lista, xObj, D, xLente, yEixo, xImg) {
      lista.forEach(function (pl, i) {
        var h = HS[i], ini = Math.max(20, xObj);
        var yIni = yEixo + h * (1 - (xLente - ini) / D);
        pontos(pl, [[ini, yIni], [xLente, yEixo + h], [xImg, yEixo]]);
      });
    }
    function desenha(e, t) {
      var u = suave(t / 5), D = u < 1e-3 ? 1e9 : K / u;
      var B = 1 / (1 / FC - 1 / D), xLc = XS - B;
      poeConv(e.lenteC, xLc, 150, 12, 62);
      raios(e.raiosC, xLc - D, D, xLc, 150, XS);
      e.objC.setAttribute("transform", "translate(" + (xLc - D) + " 0)");
      e.objC.style.display = xLc - D < 20 ? "none" : "";
      poeConv(e.lenteO, XL, 410, 10 + 22 * u, 60);
      raios(e.raiosO, XL - D, D, XL, 410, XS);
      e.objO.setAttribute("transform", "translate(" + (XL - D) + " 0)");
      e.objO.style.display = XL - D < 20 ? "none" : "";
      e.fO.textContent = u < 0.05 ? "objeto muito longe: cristalino relaxado" : (u > 0.95 ? "objeto perto: cristalino mais curvo" : "o objeto se aproxima…");
    }
    return anima(monta, desenha, 5, 1.6, true);
  })();

  /* ---------- oo-visao-acomodacao: olho reduzido com a retina a 2 cm da lente (o exemplo da apostila).
     O objeto vem de muito longe até 25 cm; o cristalino engrossa, os músculos ciliares contraem, e a imagem continua na retina.
     O mostrador dá p e V = 1/p + 1/0,02 (de 50 a 54 di). Na figura, 1/p vira distância de tela K/u, com u = 1/p dividido por 4. */
  window.QuarksAnimacoes["oo-visao-acomodacao"] = (function () {
    var XL = 520, XR = 790, Y = 230, K = 160, HS = [-64, -32, 32, 64];
    function monta(box) {
      var svg = svgBase(box, 900, 470), e = {};
      el("line", { x1: 20, y1: Y, x2: XR, y2: Y, stroke: LIN, "stroke-width": 2, "stroke-dasharray": "6 6" }, svg);
      globo(svg, 655, Y, 135, 150, XR);
      el("path", { d: "M" + (XL + 4) + " " + (Y - 110) + " Q" + (XL - 70) + " " + Y + " " + (XL + 4) + " " + (Y + 110), fill: "none", stroke: DF, "stroke-width": 4 }, svg);
      txt(svg, XR + 30, Y - 120, "retina", { fill: RET, "font-size": 24 });
      e.mus = [el("ellipse", { fill: ROXO, opacity: 0.85 }, svg), el("ellipse", { fill: ROXO, opacity: 0.85 }, svg)];
      e.ray = HS.map(function () { return linha(svg, LUZ, 3); });
      e.lente = lenteConv(svg);
      e.obj = el("g", {}, svg);
      el("circle", { cx: 0, cy: Y, r: 10, fill: LUZ }, e.obj);
      e.longe = txt(svg, 30, Y - 84, "← objeto muito longe", { fill: CINZA, "font-size": 24 });
      e.p = txt(svg, 20, 40, "", { fill: CAR, "font-size": 30, style: "font-variant-numeric:tabular-nums" });
      e.v = txt(svg, 20, 82, "", { fill: DF, "font-size": 30, style: "font-variant-numeric:tabular-nums" });
      e.m = txt(svg, XL, 452, "", { "text-anchor": "middle", fill: RT, "font-size": 24 });
      return e;
    }
    function desenha(e, t) {
      var u = suave(t / 5), D = u < 1e-3 ? 1e9 : K / u, xo = XL - D;
      var rx = 12 + 20 * u, ry = 82;
      poeConv(e.lente, XL, Y, rx, ry);
      var mr = 13 - 4 * u, mry = 16 + 8 * u;
      [[-1], [1]].forEach(function (s, i) {
        var m = e.mus[i];
        m.setAttribute("cx", XL); m.setAttribute("cy", Y + s[0] * (ry + 18)); m.setAttribute("rx", mr); m.setAttribute("ry", mry);
      });
      e.ray.forEach(function (pl, i) {
        var h = HS[i], ini = Math.max(20, xo);
        pontos(pl, [[ini, Y + h * (1 - (XL - ini) / D)], [XL, Y + h], [XR, Y]]);
      });
      e.obj.setAttribute("transform", "translate(" + xo + " 0)");
      e.obj.style.display = xo < 20 ? "none" : "";
      e.longe.style.display = xo < 20 ? "" : "none";
      var inv = 4 * u;
      e.p.textContent = inv < 0.2 ? "objeto: muito longe" : "objeto a " + fmt(Math.round(100 / inv / 5) * 5) + " cm";
      e.v.textContent = "V = " + fmt(inv + 50, 1) + " di";
      e.m.textContent = u < 0.05 ? "músculos ciliares relaxados" : (u > 0.95 ? "contraídos ao máximo: ponto próximo" : "músculos ciliares contraindo");
    }
    return anima(monta, desenha, 5, 1.6, true);
  })();

  /* ---------- oo-visao-defeito: miopia (data-tipo ausente) ou hipermetropia (data-tipo="hiper"). Primeiro o olho sem lente
     (a imagem cai antes ou atrás da retina e o ponto vira uma mancha); depois a lente corretora entra e a imagem vai para a retina.
     Unidades da figura: lente do olho em XE, retina a R = 240 dela.
     Miopia: ponto remoto a 500; luz paralela converge a 1/(1/500 + 1/240)⁻¹ ≈ 162, antes da retina. A divergente faz a luz parecer vir do PR.
     Hipermetropia: ponto próximo a 520 (acomodação máxima); o objeto a 250 ("25 cm") cairia atrás da retina, a ≈ 478.
     A convergente faz a luz do objeto parecer vir do PP. */
  window.QuarksAnimacoes["oo-visao-defeito"] = (function () {
    var XE = 600, R = 240, Y = 220, G = 80, XO = XE - G, HS = [-58, -29, 29, 58];
    function cfg(box) {
      var hiper = box.getAttribute("data-tipo") === "hiper";
      return hiper ? { hiper: true, A0: 250, A1: 520, iF: 1 / 520 + 1 / R } : { hiper: false, A0: 1e9, A1: 500, iF: 1 / 500 + 1 / R };
    }
    function monta(box) {
      var c = cfg(box), svg = svgBase(box, 900, 470), e = { c: c };
      el("line", { x1: 20, y1: Y, x2: XE + R + 40, y2: Y, stroke: LIN, "stroke-width": 2, "stroke-dasharray": "6 6" }, svg);
      globo(svg, XE + 120, Y, 120, 140, XE + R);
      el("path", { d: "M" + (XE + 4) + " " + (Y - 100) + " Q" + (XE - 62) + " " + Y + " " + (XE + 4) + " " + (Y + 100), fill: "none", stroke: DF, "stroke-width": 4 }, svg);
      e.prol = HS.map(function () { return linha(svg, CINZA, 2.5, true); });
      e.atras = HS.map(function () { return linha(svg, LUZ, 2.5, true); });
      e.ray = HS.map(function () { return linha(svg, LUZ, 3); });
      poeConv(lenteConv(svg), XE, Y, 18, 76);
      e.mancha = el("line", { x1: XE + R, x2: XE + R, stroke: RET, "stroke-width": 9, "stroke-linecap": "round" }, svg);
      e.foco = el("circle", { r: 7, fill: LUZ }, svg);
      e.oculos = el("g", {}, svg);
      if (c.hiper) poeConv(lenteConv(e.oculos, RT), XO, Y, 14, 92);
      else lenteDiv(e.oculos, XO, Y, 92);
      e.marca = el("g", {}, svg);
      var xm = XE - c.A1;
      el("line", { x1: xm, y1: Y - 30, x2: xm, y2: Y + 30, stroke: CINZA, "stroke-width": 4 }, e.marca);
      txt(e.marca, xm, Y + 62, c.hiper ? "PP" : "PR", { "text-anchor": "middle", fill: CINZA, "font-size": 26 });
      if (c.hiper) {
        el("circle", { cx: XE - c.A0, cy: Y, r: 10, fill: LUZ }, svg);
        txt(svg, XE - c.A0, Y + 112, "objeto a 25 cm", { "text-anchor": "middle", fill: CAR, "font-size": 22 });
      } else txt(svg, 24, Y - 86, "← objeto muito longe", { fill: CINZA, "font-size": 24 });
      e.leg = txt(svg, 20, 40, "", { fill: CAR, "font-size": 28 });
      e.leg2 = txt(svg, 20, 78, "", { fill: RT, "font-size": 26 });
      txt(svg, XE + R + 26, Y - 118, "retina", { fill: RET, "font-size": 22 });
      return e;
    }
    /* s: quanto da lente corretora já entrou (0 a 1). A luz que chega ao olho parece vir de A, com 1/A entre 1/A0 e 1/A1. */
    function desenha(e, t) {
      var c = e.c, s = suave((t - 2.4) / 1.8);
      var iA = (1 / c.A0) * (1 - s) + (1 / c.A1) * s, A = 1 / Math.max(iA, 1e-9);
      var B = 1 / (c.iF - iA), xR = XE + R, xB = XE + B;
      e.ray.forEach(function (pl, i) {
        var h = HS[i], hO = h * (1 - G * iA), lista;
        if (c.hiper) {
          var xs = XE - c.A0, hO0 = h * (1 - G / c.A0), hOr = hO0 + (hO - hO0) * s;
          lista = [[xs, Y], [XO, Y + hOr]];
        } else lista = [[20, Y + hO], [XO, Y + hO]];
        lista.push([XE, Y + h]);
        var yR = Y + h * (1 - R / B);
        if (B < R) lista.push([xB, Y], [xR, yR]); else lista.push([xR, yR]);
        pontos(pl, lista);
        var xFim = Math.min(xB, 890), yFim = yR + (Y - yR) * (xFim - xR) / Math.max(xB - xR, 1e-6);
        pontos(e.atras[i], B > R + 1 ? [[xR, yR], [xFim, yFim]] : [[xR, yR], [xR, yR]]);
        pontos(e.prol[i], s > 0.02 ? [[XE - A, Y], [XO, Y + h * (1 - G / A)]] : [[XO, Y], [XO, Y]]);
        e.prol[i].setAttribute("opacity", s);
      });
      var mh = Math.abs(58 * (1 - R / B));
      e.mancha.setAttribute("y1", Y - mh - 1); e.mancha.setAttribute("y2", Y + mh + 1);
      e.foco.setAttribute("cx", xB); e.foco.setAttribute("cy", Y);
      e.foco.style.display = xB > 890 ? "none" : "";
      e.oculos.setAttribute("opacity", s);
      e.oculos.setAttribute("transform", "translate(0 " + (-(1 - s) * 60) + ")");
      e.marca.setAttribute("opacity", 0.35 + 0.65 * s);
      if (c.hiper) {
        e.leg.textContent = s < 0.5 ? "Sem lente: a imagem cairia atrás da retina" : "Com lente convergente: imagem na retina";
        e.leg2.textContent = s < 0.5 ? "o ponto vira uma mancha" : "a luz parece vir do ponto próximo (PP)";
      } else {
        e.leg.textContent = s < 0.5 ? "Sem lente: a imagem se forma antes da retina" : "Com lente divergente: imagem na retina";
        e.leg2.textContent = s < 0.5 ? "o ponto vira uma mancha" : "a luz parece vir do ponto remoto (PR)";
      }
    }
    return anima(monta, desenha, 4.2, 2.4, true);
  })();

  /* ---------- oo-visao-astigmatismo: os raios do plano vertical (roxo) convergem em P1; os do plano horizontal (laranja), em P2.
     Um anteparo vai e volta entre a lente e além de P2; o quadro à direita mostra a mancha nele: tracinho deitado em P1,
     mancha oval entre os dois, tracinho em pé em P2. Em nenhum lugar a luz forma um ponto. */
  window.QuarksAnimacoes["oo-visao-astigmatismo"] = (function () {
    var XL = 110, Y = 220, P1 = 380, P2 = 560, H = 80;
    function monta(box) {
      var svg = svgBase(box, 900, 450), e = {};
      el("line", { x1: 20, y1: Y, x2: 690, y2: Y, stroke: LIN, "stroke-width": 2, "stroke-dasharray": "6 6" }, svg);
      [-1, 1].forEach(function (s) {
        pontos(linha(svg, ROXO, 3), [[20, Y + s * H], [XL, Y + s * H], [P1, Y], [690, Y - s * H * (690 - P1) / (P1 - XL)]]);
        pontos(linha(svg, LUZ, 3), [[20, Y + s * H * 0.5], [XL, Y + s * H * 0.5], [P2, Y], [690, Y - s * H * 0.5 * (690 - P2) / (P2 - XL)]]);
      });
      poeConv(lenteConv(svg), XL, Y, 16, 100);
      [[P1, "P₁", ROXO], [P2, "P₂", LUZ]].forEach(function (p) {
        el("circle", { cx: p[0], cy: Y, r: 6, fill: p[2] }, svg);
        txt(svg, p[0], Y + 128, p[1], { "text-anchor": "middle", fill: p[2] === LUZ ? "#A8431B" : RT, "font-size": 28 });
      });
      txt(svg, 20, 30, "plano vertical", { fill: RT, "font-size": 24 });
      txt(svg, 20, 62, "plano horizontal", { fill: "#A8431B", "font-size": 24 });
      e.anteparo = el("rect", { y: Y - 120, width: 10, height: 240, rx: 4, fill: CINZA, opacity: 0.55 }, svg);
      el("rect", { x: 720, y: 120, width: 170, height: 200, rx: 16, fill: "#fff", stroke: CAR, "stroke-width": 3 }, svg);
      txt(svg, 805, 350, "no anteparo", { "text-anchor": "middle", fill: CINZA, "font-size": 22 });
      e.mancha = el("ellipse", { cx: 805, cy: 220, fill: LUZ, opacity: 0.9 }, svg);
      e.leg = txt(svg, 805, 104, "", { "text-anchor": "middle", fill: CAR, "font-size": 22 });
      return e;
    }
    function desenha(e, t) {
      var x = 300 + 340 * suave(t / 6);
      e.anteparo.setAttribute("x", x - 5);
      var v = Math.abs(H * (1 - (x - XL) / (P1 - XL))), h = Math.abs(H * 0.5 * (1 - (x - XL) / (P2 - XL)));
      e.mancha.setAttribute("rx", Math.max(3, h * 0.9)); e.mancha.setAttribute("ry", Math.max(3, v * 0.9));
      e.leg.textContent = Math.abs(x - P1) < 18 ? "tracinho deitado" : (Math.abs(x - P2) < 18 ? "tracinho em pé" : "mancha");
    }
    return anima(monta, desenha, 6, 1.2, true);
  })();
})();
