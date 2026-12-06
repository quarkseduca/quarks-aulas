/* Animações das partes de Espelhos planos (Física, PISM II, Óptica): reflexão, imagem, campo visual,
   corpo inteiro, translação, rotação e associação de espelhos.
   Todas as animações deste arquivo começam por "oo-eplan-". Só rodam na tela aberta, depois do clique que mostra a figura,
   e mostram a figura parada quando o sistema pede menos movimento (prefers-reduced-motion). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var D = "#0F8B8D", DF = "#0B6B6D", ROXO = "#6551D1", RT = "#3F2FA0", AM = "#FFD10C", CAR = "#292B2C", CINZA = "#5E5A70", LIN = "#DCD6F3", LIL = "#F1EEFD";
  var RAIO = "#E0A100"; /* luz: amarelo escurecido, para ler no fundo branco */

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
  function rad(g) { return g * Math.PI / 180; }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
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
  function linha(g, x1, y1, x2, y2, at) {
    return el("line", Object.assign({ x1: x1, y1: y1, x2: x2, y2: y2, stroke: RAIO, "stroke-width": 5, "stroke-linecap": "round" }, at || {}), g);
  }
  function poe(l, x1, y1, x2, y2) { l.setAttribute("x1", x1); l.setAttribute("y1", y1); l.setAttribute("x2", x2); l.setAttribute("y2", y2); }
  /* ponta de seta no meio de um raio, apontando de (x1,y1) para (x2,y2) */
  function ponta(g, cor) { return el("path", { d: "M0 0 L-16 -9 L-16 9 Z", fill: cor || RAIO }, g); }
  function poePonta(p, x1, y1, x2, y2, f) {
    f = f === undefined ? 0.55 : f;
    var x = x1 + (x2 - x1) * f, y = y1 + (y2 - y1) * f, a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
    p.setAttribute("transform", "translate(" + x + " " + y + ") rotate(" + a + ")");
  }
  /* espelho: traço grosso de (x1,y1) a (x2,y2) com hachuras do lado (nx,ny), o lado de trás */
  function espelho(g, x1, y1, x2, y2, nx, ny, at) {
    var gr = el("g", at || {}, g), L = Math.hypot(x2 - x1, y2 - y1), n = Math.floor(L / 22);
    for (var i = 0; i <= n; i++) {
      var x = x1 + (x2 - x1) * i / n, y = y1 + (y2 - y1) * i / n;
      el("line", { x1: x, y1: y, x2: x + nx * 16 + (x2 - x1) / L * 12, y2: y + ny * 16 + (y2 - y1) / L * 12, stroke: "#8F8AA6", "stroke-width": 2.5 }, gr);
    }
    el("line", { x1: x1, y1: y1, x2: x2, y2: y2, stroke: CAR, "stroke-width": 8, "stroke-linecap": "round" }, gr);
    return gr;
  }
  function arco(cx, cy, r, a1, a2) { /* ângulos em graus de tela (0 = direita, 90 = baixo) */
    var x1 = cx + r * Math.cos(rad(a1)), y1 = cy + r * Math.sin(rad(a1)), x2 = cx + r * Math.cos(rad(a2)), y2 = cy + r * Math.sin(rad(a2));
    var d = a2 - a1, grande = Math.abs(d) > 180 ? 1 : 0, sent = d > 0 ? 1 : 0;
    return "M" + x1 + " " + y1 + " A" + r + " " + r + " 0 " + grande + " " + sent + " " + x2 + " " + y2;
  }
  function olho(g, x, y, olhaDireita) {
    var s = olhaDireita ? 1 : -1, gr = el("g", { transform: "translate(" + x + " " + y + ") scale(" + s + " 1)" }, g);
    el("path", { d: "M-22 0 Q0 -18 22 0 Q0 18 -22 0 Z", fill: "#fff", stroke: CAR, "stroke-width": 3 }, gr);
    el("circle", { cx: 8, cy: 0, r: 7, fill: CAR }, gr);
    return gr;
  }

  /* ---------- oo-eplan-reflexao: o raio de uma lanterna muda de inclinação devagar; o refletido acompanha do outro lado
     da normal, sempre com o mesmo ângulo. Os dois ângulos são medidos a partir da normal. */
  window.QuarksAnimacoes["oo-eplan-reflexao"] = (function () {
    var IX = 400, IY = 400, R = 300;
    function monta(box) {
      var svg = svgBase(box, 800, 470), e = {};
      espelho(svg, 70, IY, 730, IY, 0, 1);
      el("line", { x1: IX, y1: IY, x2: IX, y2: 50, stroke: CINZA, "stroke-width": 3, "stroke-dasharray": "10 8" }, svg);
      txt(svg, IX + 12, 62, "N (normal)", { fill: CINZA, "font-size": 24 });
      e.ai = el("path", { fill: "none", stroke: ROXO, "stroke-width": 4 }, svg);
      e.ar = el("path", { fill: "none", stroke: ROXO, "stroke-width": 4 }, svg);
      e.inc = linha(svg, 0, 0, IX, IY); e.ref = linha(svg, IX, IY, 0, 0);
      e.pi = ponta(svg); e.pr = ponta(svg);
      e.lan = el("g", {}, svg);
      el("rect", { x: -34, y: -16, width: 48, height: 32, rx: 6, fill: CINZA }, e.lan);
      el("rect", { x: 10, y: -20, width: 16, height: 40, rx: 4, fill: CAR }, e.lan);
      el("circle", { cx: IX, cy: IY, r: 7, fill: CAR }, svg);
      e.ti = txt(svg, 0, 0, "θi", { fill: RT, "font-size": 24, "text-anchor": "middle" });
      e.tr = txt(svg, 0, 0, "θr", { fill: RT, "font-size": 24, "text-anchor": "middle" });
      e.vi = txt(svg, IX - 40, IY + 56, "", { fill: RT, "font-size": 30, "text-anchor": "end" });
      e.vr = txt(svg, IX + 40, IY + 56, "", { fill: RT, "font-size": 30 });
      txt(svg, IX, IY + 56, "=", { fill: DF, "font-size": 34, "text-anchor": "middle" });
      return e;
    }
    function desenha(e, t) {
      var th = 25 + 40 * suave(t / 5), s = Math.sin(rad(th)), c = Math.cos(rad(th));
      var sx = IX - R * s, sy = IY - R * c, qx = IX + R * s, qy = IY - R * c;
      poe(e.inc, sx, sy, IX, IY); poe(e.ref, IX, IY, qx, qy);
      poePonta(e.pi, sx, sy, IX, IY); poePonta(e.pr, IX, IY, qx, qy, 0.6);
      e.lan.setAttribute("transform", "translate(" + sx + " " + sy + ") rotate(" + (90 - th) + ")");
      e.ai.setAttribute("d", arco(IX, IY, 90, -90, -90 - th));
      e.ar.setAttribute("d", arco(IX, IY, 90, -90, -90 + th));
      var lx = 70 * Math.sin(rad(th / 2)), ly = 70 * Math.cos(rad(th / 2));
      e.ti.setAttribute("x", IX - lx); e.ti.setAttribute("y", IY - ly + 8);
      e.tr.setAttribute("x", IX + lx); e.tr.setAttribute("y", IY - ly + 8);
      e.vi.textContent = "θi = " + Math.round(th) + "°"; e.vr.textContent = "θr = " + Math.round(th) + "°";
    }
    return anima(monta, desenha, 5, 1.5, true);
  })();

  /* ---------- oo-eplan-imagem: um ponto P anda diante de um espelho vertical. Dois raios saem de P e refletem;
     os prolongamentos (tracejados) se cruzam em P', sempre na mesma perpendicular e à mesma distância do espelho. */
  window.QuarksAnimacoes["oo-eplan-imagem"] = (function () {
    var MX = 420, PY = 170;
    function monta(box) {
      var svg = svgBase(box, 840, 480), e = {};
      espelho(svg, MX, 30, MX, 450, 1, 0);
      e.perp = el("line", { stroke: "#B9B4CC", "stroke-width": 2, "stroke-dasharray": "6 6", y1: PY, y2: PY }, svg);
      e.r = [];
      [90, 170].forEach(function () {
        var r = { inc: linha(svg, 0, 0, 0, 0), ref: linha(svg, 0, 0, 0, 0), pro: linha(svg, 0, 0, 0, 0, { stroke: RAIO, "stroke-width": 3, "stroke-dasharray": "9 8", opacity: 0.85 }) };
        r.p1 = ponta(svg); r.p2 = ponta(svg);
        e.r.push(r);
      });
      e.p = el("circle", { r: 13, fill: D, stroke: CAR, "stroke-width": 3 }, svg);
      e.pl = el("circle", { r: 13, fill: "#fff", stroke: ROXO, "stroke-width": 3, "stroke-dasharray": "5 4" }, svg);
      e.tp = txt(svg, 0, 0, "P", { fill: DF, "font-size": 32, "text-anchor": "middle" });
      e.tpl = txt(svg, 0, 0, "P'", { fill: RT, "font-size": 32, "text-anchor": "middle" });
      e.d1 = txt(svg, 0, PY - 18, "d", { fill: CAR, "font-size": 28, "text-anchor": "middle", "font-style": "italic" });
      e.d2 = txt(svg, 0, PY - 18, "d", { fill: CAR, "font-size": 28, "text-anchor": "middle", "font-style": "italic" });
      txt(svg, 210, 474, "objeto real", { fill: DF, "font-size": 24, "text-anchor": "middle" });
      txt(svg, 630, 474, "imagem virtual", { fill: RT, "font-size": 24, "text-anchor": "middle" });
      return e;
    }
    function desenha(e, t) {
      var d = 130 + 150 * suave(t / 4), px = MX - d, plx = MX + d;
      poe(e.perp, px, PY, plx, PY);
      e.p.setAttribute("cx", px); e.p.setAttribute("cy", PY);
      e.pl.setAttribute("cx", plx); e.pl.setAttribute("cy", PY);
      e.tp.setAttribute("x", px); e.tp.setAttribute("y", PY - 26);
      e.tpl.setAttribute("x", plx); e.tpl.setAttribute("y", PY - 26);
      e.d1.setAttribute("x", (px + MX) / 2); e.d2.setAttribute("x", (plx + MX) / 2);
      [90, 170].forEach(function (dy, i) {
        var r = e.r[i], jy = PY + dy, k = Math.min(1.2, (465 - jy) / dy);
        var fx = MX - (MX - px) * k, fy = jy + dy * k; /* refletido: continua a reta de P' até J */
        poe(r.inc, px, PY, MX, jy); poe(r.ref, MX, jy, fx, fy); poe(r.pro, MX, jy, plx, PY);
        poePonta(r.p1, px, PY, MX, jy); poePonta(r.p2, MX, jy, fx, fy, 0.5);
      });
    }
    return anima(monta, desenha, 4, 1.2, true);
  })();

  /* ---------- oo-eplan-campo: o olho O se aproxima e se afasta de um espelho pequeno. O campo visual é a região limitada
     pelas retas que saem da imagem do olho (O') e passam pelas bordas do espelho: olho mais perto, campo maior.
     Os objetos dentro do campo se acendem. */
  window.QuarksAnimacoes["oo-eplan-campo"] = (function () {
    var MX = 540, Y1 = 190, Y2 = 310, OY = 250, XL = 10;
    var OBJ = [[130, 60], [70, 250], [190, 450], [340, 110], [300, 400]];
    function monta(box) {
      var svg = svgBase(box, 840, 500), e = {};
      e.campo = el("path", { fill: LIL, stroke: "none" }, svg);
      e.b1 = linha(svg, 0, 0, 0, 0, { stroke: D, "stroke-width": 3 }); e.b2 = linha(svg, 0, 0, 0, 0, { stroke: D, "stroke-width": 3 });
      e.t1 = linha(svg, 0, 0, 0, 0, { stroke: D, "stroke-width": 3, "stroke-dasharray": "9 8" }); e.t2 = linha(svg, 0, 0, 0, 0, { stroke: D, "stroke-width": 3, "stroke-dasharray": "9 8" });
      espelho(svg, MX, Y1, MX, Y2, 1, 0);
      e.obj = OBJ.map(function (p) { return el("circle", { cx: p[0], cy: p[1], r: 15, fill: "#C9C9D2", stroke: CINZA, "stroke-width": 3 }, svg); });
      e.o = olho(svg, 0, OY, true);
      e.ol = el("circle", { r: 10, fill: "#fff", stroke: ROXO, "stroke-width": 3, "stroke-dasharray": "4 4" }, svg);
      e.to = txt(svg, 0, OY + 48, "O", { fill: CAR, "font-size": 30, "text-anchor": "middle" });
      e.tol = txt(svg, 0, OY + 48, "O'", { fill: RT, "font-size": 30, "text-anchor": "middle" });
      txt(svg, 150, 140, "campo visual", { fill: DF, "font-size": 26, "text-anchor": "middle" });
      return e;
    }
    function desenha(e, t) {
      var eo = 300 - 210 * suave(t / 4.5), ox = MX - eo, olx = MX + eo;
      function emX(yb) { return function (x) { return OY + (yb - OY) * (olx - x) / (olx - MX); }; }
      var fa = emX(Y1), fb = emX(Y2), ya = fa(XL), yb = fb(XL);
      e.campo.setAttribute("d", "M" + MX + " " + Y1 + " L" + XL + " " + ya + " L" + XL + " " + yb + " L" + MX + " " + Y2 + " Z");
      poe(e.b1, MX, Y1, XL, ya); poe(e.b2, MX, Y2, XL, yb);
      poe(e.t1, olx, OY, MX, Y1); poe(e.t2, olx, OY, MX, Y2);
      e.o.setAttribute("transform", "translate(" + ox + " " + OY + ")");
      e.ol.setAttribute("cx", olx); e.ol.setAttribute("cy", OY);
      e.to.setAttribute("x", ox); e.tol.setAttribute("x", olx);
      OBJ.forEach(function (p, i) {
        var dentro = p[1] >= fa(p[0]) && p[1] <= fb(p[0]);
        e.obj[i].setAttribute("fill", dentro ? AM : "#C9C9D2");
        e.obj[i].setAttribute("stroke", dentro ? CAR : CINZA);
      });
    }
    return anima(monta, desenha, 4.5, 1.5, true);
  })();

  /* ---------- oo-eplan-corpo-inteiro: uma pessoa se aproxima e se afasta do espelho da parede. Os raios que saem do alto
     da cabeça e dos pés refletem sempre nos mesmos pontos do espelho: o trecho usado (em destaque) tem H/2 e fica a h/2
     do chão, qualquer que seja a distância. */
  window.QuarksAnimacoes["oo-eplan-corpo-inteiro"] = (function () {
    var MX = 480, CHAO = 480, TOPO = 120, OLHO = 150;
    var YT = (TOPO + OLHO) / 2, YB = (CHAO + OLHO) / 2;
    function pessoa(g, cor, tr) {
      var p = el("g", { opacity: tr ? 0.45 : 1 }, g);
      el("circle", { cx: 0, cy: 150, r: 30, fill: cor }, p);
      el("rect", { x: -26, y: 186, width: 52, height: 150, rx: 18, fill: cor }, p);
      el("rect", { x: -24, y: 330, width: 20, height: 150, rx: 9, fill: cor }, p);
      el("rect", { x: 4, y: 330, width: 20, height: 150, rx: 9, fill: cor }, p);
      return p;
    }
    function monta(box) {
      var svg = svgBase(box, 900, 520), e = {};
      el("line", { x1: 0, y1: CHAO, x2: 900, y2: CHAO, stroke: "#B9B4CC", "stroke-width": 4 }, svg);
      espelho(svg, MX, 60, MX, CHAO - 10, 1, 0, { opacity: 0.55 });
      el("line", { x1: MX, y1: YT, x2: MX, y2: YB, stroke: D, "stroke-width": 12, "stroke-linecap": "round" }, svg);
      e.p = pessoa(svg, CINZA); e.im = pessoa(svg, ROXO, true);
      e.pro1 = linha(svg, 0, 0, 0, 0, { "stroke-width": 3, "stroke-dasharray": "9 8" }); e.pro2 = linha(svg, 0, 0, 0, 0, { "stroke-width": 3, "stroke-dasharray": "9 8" });
      e.a1 = linha(svg, 0, 0, 0, 0, { "stroke-width": 4 }); e.a2 = linha(svg, 0, 0, 0, 0, { "stroke-width": 4 });
      e.b1 = linha(svg, 0, 0, 0, 0, { "stroke-width": 4 }); e.b2 = linha(svg, 0, 0, 0, 0, { "stroke-width": 4 });
      e.pa = ponta(svg); e.pb = ponta(svg);
      el("line", { x1: MX + 40, y1: YT, x2: MX + 40, y2: YB, stroke: DF, "stroke-width": 3 }, svg);
      txt(svg, MX + 52, (YT + YB) / 2 + 10, "H/2", { fill: DF, "font-size": 30 });
      el("line", { x1: MX + 40, y1: YB + 12, x2: MX + 40, y2: CHAO, stroke: CINZA, "stroke-width": 3, "stroke-dasharray": "6 5" }, svg);
      txt(svg, MX + 52, (YB + CHAO) / 2 + 10, "h/2", { fill: CINZA, "font-size": 30 });
      return e;
    }
    function desenha(e, t) {
      var s = 370 - 220 * suave(t / 4.5), px = MX - s, ix = MX + s, ex = px + 12;
      e.p.setAttribute("transform", "translate(" + px + " 0)");
      e.im.setAttribute("transform", "translate(" + ix + " 0)");
      poe(e.a1, px, TOPO, MX, YT); poe(e.a2, MX, YT, ex, OLHO);
      poe(e.b1, px, CHAO - 4, MX, YB); poe(e.b2, MX, YB, ex, OLHO);
      poe(e.pro1, MX, YT, ix, TOPO); poe(e.pro2, MX, YB, ix, CHAO - 4);
      poePonta(e.pa, MX, YT, ex, OLHO, 0.6); poePonta(e.pb, MX, YB, ex, OLHO, 0.6);
    }
    return anima(monta, desenha, 4.5, 1.5, true);
  })();

  /* ---------- oo-eplan-translacao: a vela P fica parada; o espelho anda d (de A para B) e a imagem anda 2d, no mesmo
     sentido. Os contadores mostram os dois deslocamentos (régua: cada traço = 0,5 m). */
  window.QuarksAnimacoes["oo-eplan-translacao"] = (function () {
    var PX = 110, A = 260, D0 = 120, ESC = 60; /* 60 px = 0,5 m */
    function vela(g, x, cor, tr) {
      var v = el("g", { transform: "translate(" + x + " 0)", opacity: tr ? 0.5 : 1 }, g);
      el("rect", { x: -14, y: 200, width: 28, height: 90, rx: 5, fill: cor }, v);
      el("path", { d: "M0 160 Q14 182 0 196 Q-14 182 0 160 Z", fill: AM, stroke: "#C98F00", "stroke-width": 2 }, v);
      return v;
    }
    function monta(box) {
      var svg = svgBase(box, 860, 470), e = {};
      el("line", { x1: 20, y1: 290, x2: 850, y2: 290, stroke: "#B9B4CC", "stroke-width": 3 }, svg);
      for (var x = PX; x <= 840; x += ESC) el("line", { x1: x, y1: 290, x2: x, y2: 302, stroke: "#B9B4CC", "stroke-width": 3 }, svg);
      vela(svg, PX, D); txt(svg, PX, 330, "P", { fill: DF, "font-size": 30, "text-anchor": "middle" });
      espelho(svg, A, 120, A, 290, 1, 0, { opacity: 0.28 }); txt(svg, A, 108, "A", { fill: CINZA, "font-size": 28, "text-anchor": "middle" });
      vela(svg, 2 * A - PX, ROXO, true); txt(svg, 2 * A - PX, 330, "P₁", { fill: RT, "font-size": 28, "text-anchor": "middle", opacity: 0.7 });
      e.esp = el("g", {}, svg); espelho(e.esp, 0, 120, 0, 290, 1, 0);
      e.tb = txt(svg, 0, 108, "B", { fill: CAR, "font-size": 28, "text-anchor": "middle" });
      e.im = vela(svg, 0, ROXO, true);
      e.tim = txt(svg, 0, 330, "P₂", { fill: RT, "font-size": 28, "text-anchor": "middle" });
      e.sd = el("line", { y1: 372, y2: 372, x1: A, stroke: CAR, "stroke-width": 4 }, svg);
      e.sD = el("line", { y1: 372, y2: 372, x1: 2 * A - PX, stroke: ROXO, "stroke-width": 4 }, svg);
      e.td = txt(svg, 0, 410, "", { fill: CAR, "font-size": 26, "text-anchor": "middle" });
      e.tD = txt(svg, 0, 448, "", { fill: RT, "font-size": 26, "text-anchor": "middle" });
      return e;
    }
    function desenha(e, t) {
      var d = D0 * suave(t / 4), m = A + d, im = 2 * m - PX;
      e.esp.setAttribute("transform", "translate(" + m + " 0)");
      e.tb.setAttribute("x", m); e.tb.setAttribute("opacity", d > 30 ? 1 : 0);
      e.im.setAttribute("transform", "translate(" + im + " 0)"); e.im.setAttribute("opacity", 0.85);
      e.tim.setAttribute("x", im); e.tim.setAttribute("opacity", d > 30 ? 1 : 0);
      e.sd.setAttribute("x2", m); e.sD.setAttribute("x2", im);
      e.td.setAttribute("x", A + 60); e.td.textContent = "espelho: d = " + fmt(d / ESC * 0.5, 1) + " m";
      e.tD.setAttribute("x", 2 * A - PX + 150); e.tD.textContent = "imagem: D = " + fmt(2 * d / ESC * 0.5, 1) + " m";
    }
    return anima(monta, desenha, 4, 1.5, true);
  })();

  /* ---------- oo-eplan-rotacao: o raio incidente fica fixo e o espelho gira α em torno do ponto de incidência.
     A normal gira α junto; o refletido gira 2α. Em tracejado claro, as posições iniciais. */
  window.QuarksAnimacoes["oo-eplan-rotacao"] = (function () {
    var IX = 470, IY = 330, T0 = 15, RL = 330, ME = 170;
    function dir(phi) { return [-Math.cos(rad(phi)), -Math.sin(rad(phi))]; } /* phi a partir do incidente invertido (para a esquerda), girando para cima */
    function monta(box) {
      var svg = svgBase(box, 840, 500), e = {};
      var n0 = dir(T0), r0 = dir(2 * T0);
      var m0 = [n0[1], -n0[0]];
      el("line", { x1: IX - m0[0] * ME, y1: IY - m0[1] * ME, x2: IX + m0[0] * ME, y2: IY + m0[1] * ME, stroke: "#B9B4CC", "stroke-width": 5, "stroke-dasharray": "10 8" }, svg);
      el("line", { x1: IX, y1: IY, x2: IX + r0[0] * RL, y2: IY + r0[1] * RL, stroke: RAIO, "stroke-width": 3, "stroke-dasharray": "10 8", opacity: 0.55 }, svg);
      e.esp = el("g", {}, svg);
      e.nor = el("line", { x1: IX, y1: IY, stroke: CINZA, "stroke-width": 3, "stroke-dasharray": "8 7" }, svg);
      linha(svg, 30, IY, IX, IY); poePonta(ponta(svg), 30, IY, IX, IY, 0.5);
      el("rect", { x: 0, y: IY - 18, width: 40, height: 36, rx: 6, fill: CINZA }, svg);
      e.ref = linha(svg, IX, IY, 0, 0); e.pr = ponta(svg);
      e.aa = el("path", { fill: "none", stroke: CAR, "stroke-width": 4 }, svg);
      e.ab = el("path", { fill: "none", stroke: ROXO, "stroke-width": 4 }, svg);
      e.ta = txt(svg, 0, 0, "α", { fill: CAR, "font-size": 30, "text-anchor": "middle" });
      e.tb = txt(svg, 0, 0, "2α", { fill: RT, "font-size": 30, "text-anchor": "middle" });
      el("circle", { cx: IX, cy: IY, r: 7, fill: CAR }, svg);
      e.l1 = txt(svg, 820, 400, "", { fill: CAR, "font-size": 28, "text-anchor": "end" });
      e.l2 = txt(svg, 820, 444, "", { fill: RT, "font-size": 28, "text-anchor": "end" });
      return e;
    }
    function desenha(e, t) {
      var a = 30 * suave(t / 4), n = dir(T0 + a), r = dir(2 * (T0 + a)), m = [n[1], -n[0]];
      e.esp.innerHTML = "";
      espelho(e.esp, IX - m[0] * ME, IY - m[1] * ME, IX + m[0] * ME, IY + m[1] * ME, -n[0], -n[1]);
      e.nor.setAttribute("x2", IX + n[0] * 200); e.nor.setAttribute("y2", IY + n[1] * 200);
      var rx = IX + r[0] * RL, ry = IY + r[1] * RL;
      poe(e.ref, IX, IY, rx, ry); poePonta(e.pr, IX, IY, rx, ry, 0.6);
      /* ângulos de tela: dir(phi) tem ângulo 180 + phi */
      var mA0 = Math.atan2(-dir(T0)[0], dir(T0)[1]) * 180 / Math.PI, mA = Math.atan2(-n[0], n[1]) * 180 / Math.PI;
      e.aa.setAttribute("d", a > 0.5 ? arco(IX, IY, 120, mA0, mA) : "");
      e.ab.setAttribute("d", a > 0.5 ? arco(IX, IY, 250, 180 + 2 * T0, 180 + 2 * (T0 + a)) : "");
      var mm = (mA0 + mA) / 2, rm = 180 + 2 * T0 + a;
      e.ta.setAttribute("x", IX + 150 * Math.cos(rad(mm))); e.ta.setAttribute("y", IY + 150 * Math.sin(rad(mm)) + 10);
      e.tb.setAttribute("x", IX + 285 * Math.cos(rad(rm))); e.tb.setAttribute("y", IY + 285 * Math.sin(rad(rm)) + 10);
      e.ta.setAttribute("opacity", a > 6 ? 1 : 0); e.tb.setAttribute("opacity", a > 6 ? 1 : 0);
      e.l1.textContent = "espelho girou " + Math.round(a) + "°";
      e.l2.textContent = "refletido girou " + Math.round(2 * a) + "°";
    }
    return anima(monta, desenha, 4, 1.5, true);
  })();

  /* ---------- oo-eplan-associacao: dois espelhos com a aresta em V e a vela no bissetor. As imagens aparecem uma a uma,
     todas na circunferência de centro V; a região cinza é o ângulo morto. O ângulo passa por 90°, 72°, 60° e 45°,
     e o contador mostra N = 360°/α − 1. */
  window.QuarksAnimacoes["oo-eplan-associacao"] = (function () {
    var VX = 330, VY = 250, R = 170, ML = 235, ANG = [90, 72, 60, 45], FASE = 6;
    function pt(phi) { return [VX + R * Math.cos(rad(phi)), VY - R * Math.sin(rad(phi))]; } /* phi em graus matemáticos */
    function imagens(al) {
      var b1 = -90 - al / 2, b2 = -90 + al / 2, ob = -90, vistos = [ob], fila = [ob], ordem = [];
      function nova(a) { a = ((a % 360) + 360) % 360; for (var i = 0; i < vistos.length; i++) { var dd = Math.abs((((vistos[i] - a) % 360) + 360) % 360); if (dd < 0.01 || dd > 359.99) return null; } return a; }
      while (fila.length) {
        var p = fila.shift();
        [b1, b2].forEach(function (b) { var q = nova(2 * b - p); if (q !== null) { vistos.push(q); fila.push(q); ordem.push(q); } });
      }
      return ordem;
    }
    function monta(box) {
      var svg = svgBase(box, 840, 500), e = {};
      e.morto = el("path", { fill: "#E9E7EF" }, svg);
      el("circle", { cx: VX, cy: VY, r: R, fill: "none", stroke: "#B9B4CC", "stroke-width": 2.5, "stroke-dasharray": "7 7" }, svg);
      e.esp = el("g", {}, svg);
      e.imgs = el("g", {}, svg);
      var o = pt(-90);
      e.vela = el("g", {}, svg);
      el("circle", { cx: o[0], cy: o[1], r: 14, fill: D, stroke: CAR, "stroke-width": 3 }, e.vela);
      el("circle", { cx: VX, cy: VY, r: 6, fill: CAR }, svg);
      txt(svg, VX + 14, VY - 12, "V", { fill: CAR, "font-size": 26 });
      e.ta = txt(svg, 830, 120, "", { fill: CAR, "font-size": 34, "text-anchor": "end" });
      e.tn = txt(svg, 830, 175, "", { fill: RT, "font-size": 30, "text-anchor": "end" });
      e.tc = txt(svg, 830, 225, "", { fill: CINZA, "font-size": 26, "text-anchor": "end" });
      e.fase = -1;
      return e;
    }
    function montaFase(e, k) {
      var al = ANG[k], b1 = -90 - al / 2, b2 = -90 + al / 2;
      e.esp.innerHTML = ""; e.imgs.innerHTML = "";
      [b1, b2].forEach(function (b, i) {
        var x2 = VX + ML * Math.cos(rad(b)), y2 = VY - ML * Math.sin(rad(b));
        var nx = Math.cos(rad(b + (i ? 90 : -90))), ny = -Math.sin(rad(b + (i ? 90 : -90)));
        espelho(e.esp, VX, VY, x2, y2, nx, ny);
      });
      var q1 = [VX - 330 * Math.cos(rad(b1)), VY + 330 * Math.sin(rad(b1))], q2 = [VX - 330 * Math.cos(rad(b2)), VY + 330 * Math.sin(rad(b2))];
      e.morto.setAttribute("d", "M" + VX + " " + VY + " L" + q1[0] + " " + q1[1] + " L" + q2[0] + " " + q2[1] + " Z");
      e.lista = imagens(al).map(function (a, i) {
        var p = pt(a), g = el("g", { opacity: 0 }, e.imgs);
        el("circle", { cx: p[0], cy: p[1], r: 14, fill: "#fff", stroke: ROXO, "stroke-width": 3, "stroke-dasharray": "4 3" }, g);
        txt(g, p[0], p[1] + 9, String(i + 1), { fill: RT, "font-size": 22, "text-anchor": "middle" });
        return g;
      });
      e.ta.textContent = "α = " + al + "°";
      e.tn.textContent = "N = 360°/" + al + "° − 1 = " + (360 / al - 1);
      e.fase = k;
    }
    return {
      inicia: function (box) { var e = box._estado = monta(box); montaFase(e, 0); },
      zera: function (box) { var e = box._estado = monta(box); montaFase(e, 0); },
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { montaFase(e, 2); e.lista.forEach(function (g) { g.setAttribute("opacity", 1); }); e.tc.textContent = e.lista.length + " imagens"; return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var t = (agora - t0) / 1000, k = Math.floor(t / FASE) % ANG.length, u = t % FASE;
          if (k !== e.fase) montaFase(e, k);
          var passo = 0.55, vis = 0;
          e.lista.forEach(function (g, i) { var o = Math.max(0, Math.min(1, (u - 0.6 - i * passo) / 0.35)); g.setAttribute("opacity", o); if (o > 0.5) vis++; });
          e.tc.textContent = vis + (vis === 1 ? " imagem" : " imagens");
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      }
    };
  })();
})();
