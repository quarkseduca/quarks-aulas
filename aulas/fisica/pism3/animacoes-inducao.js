/* Animações de Indução eletromagnética · Partes 1 a 3 (Física, PISM III): experiência de Faraday com o galvanômetro,
   fluxo numa espira que inclina, gráfico do fluxo e da fem, lei de Lenz, barra nos trilhos e freio de Foucault.
   Todos os nomes começam por "in-". Só rodam na tela aberta, depois do clique que mostra a figura, e ficam paradas no
   quadro final quando o sistema pede menos movimento (prefers-reduced-motion).
   Cores: campo B em verde-água, corrente em laranja, força em roxo; polo norte vermelho e polo sul azul. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var CB = "#0F8B8D", CBC = "#BFE6E6", CI = "#E0701B", CF = "#6551D1", CAR = "#292B2C", CINZA = "#5E5A70";
  var NORTE = "#D9483B", SUL = "#3F6FD1", COBRE = "#B87333", LIN = "#DCD6F3";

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
  function lim(u) { return Math.max(0, Math.min(1, u)); }
  function suave(u) { u = lim(u); return u * u * (3 - 2 * u); }
  function fmt(n, c) { return n.toFixed(c || 0).replace(".", ","); }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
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
        var ux = dx / c, uy = dy / c, ph = Math.min(20, c * 0.6), w = ph * 0.6;
        var bx = x + dx - ux * ph, by = y + dy - uy * ph;
        l.setAttribute("x1", x); l.setAttribute("y1", y); l.setAttribute("x2", bx); l.setAttribute("y2", by);
        p.setAttribute("d", "M" + (x + dx) + " " + (y + dy) + " L" + (bx - uy * w) + " " + (by + ux * w) + " L" + (bx + uy * w) + " " + (by - ux * w) + " Z");
      }
    };
  }
  function simbolo(pai, r, cor, saindo, cx, cy) {
    var g = el("g", { transform: "translate(" + cx + " " + cy + ")" }, pai);
    el("circle", { cx: 0, cy: 0, r: r, fill: "#fff", stroke: cor, "stroke-width": 3 }, g);
    if (saindo) el("circle", { cx: 0, cy: 0, r: r * 0.3, fill: cor }, g);
    else { var d = r * 0.62; el("path", { d: "M" + (-d) + " " + (-d) + " L" + d + " " + d + " M" + d + " " + (-d) + " L" + (-d) + " " + d, stroke: cor, "stroke-width": 3 }, g); }
    return g;
  }
  /* Ímã em barra horizontal com o polo norte virado para "lado" (+1 direita, −1 esquerda). */
  function ima(pai, w, h, lado) {
    var g = el("g", {}, pai);
    var esq = lado > 0 ? SUL : NORTE, dir = lado > 0 ? NORTE : SUL;
    el("rect", { x: -w / 2, y: -h / 2, width: w / 2, height: h, rx: 8, fill: esq }, g);
    el("rect", { x: 0, y: -h / 2, width: w / 2, height: h, rx: 8, fill: dir }, g);
    txt(g, -w / 4, 11, lado > 0 ? "S" : "N", { "text-anchor": "middle", fill: "#fff", "font-size": 32 });
    txt(g, w / 4, 11, lado > 0 ? "N" : "S", { "text-anchor": "middle", fill: "#fff", "font-size": 32 });
    return g;
  }
  function anima(monta, desenha, DUR, PAUSA) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, DUR); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var t = (agora - t0) / 1000;
          if (PAUSA && t > DUR + PAUSA) { t0 = agora; t = 0; }
          desenha(e, Math.min(DUR, t));
          if (PAUSA || t < DUR) requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 0); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0); }
    };
  }
  /* Bobina vista de lado: espiras como elipses, centrada em (cx, cy). */
  function bobina(pai, cx, cy, n, passo, rx, ry) {
    var g = el("g", {}, pai);
    for (var i = 0; i < n; i++) {
      var x = cx - (n - 1) * passo / 2 + i * passo;
      el("path", { d: "M" + x + " " + (cy - ry) + " A" + rx + " " + ry + " 0 0 0 " + x + " " + (cy + ry), fill: "none", stroke: COBRE, "stroke-width": 6, opacity: 0.55 }, g);
      el("path", { d: "M" + x + " " + (cy - ry) + " A" + rx + " " + ry + " 0 0 1 " + x + " " + (cy + ry), fill: "none", stroke: COBRE, "stroke-width": 6 }, g);
    }
    return g;
  }

  /* ---------- in-ima-bobina: a experiência de Faraday. O ímã se aproxima da bobina (o ponteiro do galvanômetro vai para um
     lado), para dentro dela (ponteiro no zero), se afasta (ponteiro para o outro lado) e depois se aproxima mais depressa
     (desvio maior). O desvio é proporcional à rapidez do ímã. */
  window.QuarksAnimacoes["in-ima-bobina"] = anima(function (box) {
    var s = svgBase(box, 760, 520), e = { s: s };
    bobina(s, 560, 170, 7, 22, 22, 90);
    el("path", { d: "M494 260 L494 296 L400 296 L400 335 M626 260 L626 296 L500 296 L500 335", fill: "none", stroke: COBRE, "stroke-width": 4 }, s);
    /* galvanômetro: mostrador com zero no meio */
    el("circle", { cx: 450, cy: 400, r: 84, fill: "#fff", stroke: CAR, "stroke-width": 5 }, s);
    el("path", { d: "M386 400 A64 64 0 0 1 514 400", fill: "none", stroke: LIN, "stroke-width": 10 }, s);
    for (var k = -4; k <= 4; k++) {
      var a = (90 - k * 18) * Math.PI / 180;
      el("line", { x1: 450 + 56 * Math.cos(a), y1: 400 - 56 * Math.sin(a), x2: 450 + 68 * Math.cos(a), y2: 400 - 68 * Math.sin(a), stroke: CAR, "stroke-width": k === 0 ? 4 : 2 }, s);
    }
    txt(s, 450, 330, "0", { "text-anchor": "middle", "font-size": 18 });
    txt(s, 450, 450, "G", { "text-anchor": "middle", "font-size": 30, fill: CINZA });
    e.pont = el("line", { x1: 450, y1: 400, x2: 450, y2: 340, stroke: CI, "stroke-width": 6, "stroke-linecap": "round" }, s);
    el("circle", { cx: 450, cy: 400, r: 9, fill: CAR }, s);
    e.ima = ima(s, 200, 64, 1);
    e.v = seta(s, CF, 6);
    e.leg = txt(s, 380, 505, "", { "text-anchor": "middle", "font-size": 26 });
    e.xAnt = null;
    return e;
  }, function (e, t) {
    /* posição do centro do ímã (x): 0–3 s aproxima; 3–5 s parado dentro; 5–8 s afasta; 8–9 s parado; 9–10,2 s aproxima depressa. */
    function pos(t) {
      if (t < 0.6) return 140;
      if (t < 3) return 140 + 300 * suave((t - 0.6) / 2.4);
      if (t < 5) return 440;
      if (t < 8) return 440 - 300 * suave((t - 5) / 3);
      if (t < 9) return 140;
      if (t < 10.2) return 140 + 300 * suave((t - 9) / 1.2);
      return 440;
    }
    var x = pos(t), dt = 0.04, vel = (pos(t + dt) - pos(Math.max(0, t - dt))) / (2 * dt);
    e.ima.setAttribute("transform", "translate(" + x + " 170)");
    var ang = Math.max(-72, Math.min(72, vel * 0.42));
    var a = (90 - ang) * Math.PI / 180;
    e.pont.setAttribute("x2", 450 + 60 * Math.cos(a)); e.pont.setAttribute("y2", 400 - 60 * Math.sin(a));
    e.v.poe(x + (vel > 0 ? 110 : -110), 110, Math.max(-90, Math.min(90, vel * 0.3)), 0);
    e.leg.textContent = Math.abs(vel) < 5 ? "Ímã parado: o ponteiro fica no zero"
      : t > 9 ? "Mais depressa: desvio maior"
      : vel > 0 ? "Ímã se aproximando: o ponteiro vai para um lado" : "Ímã se afastando: vai para o outro lado";
  }, 11, 1.5);

  /* ---------- in-fluxo: linhas de campo horizontais e uma espira vista de lado, girando devagar de 0° a 90° e voltando.
     As linhas que atravessam a espira ficam destacadas, e o valor de cos θ (θ entre B e a normal) acompanha. */
  window.QuarksAnimacoes["in-fluxo"] = anima(function (box) {
    var s = svgBase(box, 760, 520), e = { s: s, lin: [] };
    for (var i = 0; i < 11; i++) {
      var y = 60 + i * 34;
      var l = seta(s, CB, 4); l.poe(30, y, 600, 0);
      e.lin.push({ s: l, y: y });
    }
    e.esp = el("line", { stroke: CAR, "stroke-width": 10, "stroke-linecap": "round" }, s);
    e.n = seta(s, CF, 6);
    e.rn = txt(s, 0, 0, "n", { fill: CF, "font-size": 30, "font-style": "italic" });
    e.arco = el("path", { fill: "none", stroke: CF, "stroke-width": 3 }, s);
    e.rt = txt(s, 0, 0, "θ", { fill: CF, "font-size": 26, "font-style": "italic" });
    txt(s, 650, 236, "B", { fill: CB, "font-size": 32, "font-style": "italic" });
    e.val = txt(s, 380, 470, "", { "text-anchor": "middle", "font-size": 30 });
    e.leg = txt(s, 380, 508, "", { "text-anchor": "middle", "font-size": 24, fill: CINZA });
    return e;
  }, function (e, t) {
    /* θ: 0° (2 s), sobe a 60° (2,5 s), para (1,5 s), sobe a 90° (1,5 s), para (1,5 s) */
    var th = t < 2 ? 0 : t < 4.5 ? 60 * suave((t - 2) / 2.5) : t < 6 ? 60 : t < 7.5 ? 60 + 30 * suave((t - 6) / 1.5) : 90;
    var r = th * Math.PI / 180, cx = 330, cy = 230, a = 150;
    /* a espira é perpendicular à normal; a normal forma θ com B (horizontal) */
    var ex = a * Math.sin(r), ey = a * Math.cos(r);
    e.esp.setAttribute("x1", cx - ex); e.esp.setAttribute("y1", cy - ey);
    e.esp.setAttribute("x2", cx + ex); e.esp.setAttribute("y2", cy + ey);
    var meia = a * Math.cos(r);
    e.lin.forEach(function (q) {
      var dentro = Math.abs(q.y - cy) <= meia + 2;
      q.s.g.setAttribute("opacity", dentro ? 1 : 0.25);
    });
    e.n.poe(cx, cy, 120 * Math.cos(r), -120 * Math.sin(r));
    e.rn.setAttribute("x", cx + 132 * Math.cos(r)); e.rn.setAttribute("y", cy - 132 * Math.sin(r) + 8);
    if (th > 4) {
      var R = 60;
      e.arco.setAttribute("d", "M" + (cx + R) + " " + cy + " A" + R + " " + R + " 0 0 0 " + (cx + R * Math.cos(r)) + " " + (cy - R * Math.sin(r)));
      e.arco.setAttribute("opacity", 1);
      e.rt.setAttribute("x", cx + 76 * Math.cos(r / 2)); e.rt.setAttribute("y", cy - 76 * Math.sin(r / 2) + 6); e.rt.setAttribute("opacity", 1);
    } else { e.arco.setAttribute("opacity", 0); e.rt.setAttribute("opacity", 0); }
    var c = Math.cos(r);
    e.val.textContent = "θ = " + Math.round(th) + "° · Φ = B·A·" + fmt(Math.abs(c) < 0.005 ? 0 : c, 2);
    e.leg.textContent = th < 1 ? "De frente para o campo: fluxo máximo" : th > 89 ? "Plano paralelo ao campo: fluxo zero" : "Inclinada: menos linhas atravessam";
  }, 9, 1.5);

  /* ---------- in-grafico-fluxo: o exemplo "Lendo o gráfico do fluxo". Em cima, o fluxo em cada espira (Wb); embaixo, a fem
     da bobina de 20 espiras (V). Os dois se desenham juntos uma vez e ficam. */
  window.QuarksAnimacoes["in-grafico-fluxo"] = anima(function (box) {
    var s = svgBase(box, 760, 540), e = { s: s };
    function eixos(y0, h, rotY, marcas, rotX) {
      el("path", { d: "M90 " + (y0 - h - 10) + " L90 " + y0 + " L720 " + y0, fill: "none", stroke: CAR, "stroke-width": 3 }, s);
      txt(s, 96, y0 - h - 18, rotY, { "font-size": 22 });
      [0.1, 0.2, 0.3, 0.4, 0.5, 0.6].forEach(function (v) {
        var x = 90 + v * 1000;
        el("line", { x1: x, y1: y0 - 6, x2: x, y2: y0 + 6, stroke: CAR, "stroke-width": 2 }, s);
        txt(s, x, rotX, fmt(v, 1), { "text-anchor": "middle", "font-size": 19, fill: CINZA });
      });
      marcas.forEach(function (m) {
        el("line", { x1: 84, y1: m[0], x2: 720, y2: m[0], stroke: LIN, "stroke-width": 2 }, s);
        txt(s, 80, m[0] + 7, m[1], { "text-anchor": "end", "font-size": 19 });
      });
    }
    eixos(230, 170, "Φ (Wb)", [[90, "0,04"]], 256);
    eixos(470, 120, "ε (V)", [[350, "8"], [470, "0"], [530, "−4"]], 562);
    /* no gráfico de baixo, o zero fica em y = 470; desenhamos a parte negativa abaixo */
    el("line", { x1: 90, y1: 470, x2: 90, y2: 540, stroke: CAR, "stroke-width": 3 }, s);
    txt(s, 726, 238, "t (s)", { "font-size": 20 }); txt(s, 726, 478, "t (s)", { "font-size": 20 });
    e.phi = el("polyline", { fill: "none", stroke: CB, "stroke-width": 6, "stroke-linejoin": "round" }, s);
    e.fem = el("polyline", { fill: "none", stroke: CF, "stroke-width": 6, "stroke-linejoin": "round" }, s);
    e.cursor = el("line", { y1: 50, y2: 540, stroke: CI, "stroke-width": 2, "stroke-dasharray": "6 6" }, s);
    return e;
  }, function (e, t) {
    var tt = 0.6 * lim(t / 6); /* tempo do gráfico (s) */
    function phi(x) { return x < 0.2 ? 0.04 * x / 0.2 : x < 0.5 ? 0.04 : 0.04 * (1 - (x - 0.5) / 0.1); }
    function fem(x) { return x < 0.2 ? -4 : x < 0.5 ? 0 : 8; }
    var p1 = [], p2 = [];
    for (var x = 0; x <= tt + 1e-9; x += 0.002) {
      var X = 90 + x * 1000;
      p1.push(X + "," + (230 - phi(x) / 0.04 * 140));
      p2.push(X + "," + (470 - fem(x) * 15));
    }
    e.phi.setAttribute("points", p1.join(" "));
    e.fem.setAttribute("points", p2.join(" "));
    e.cursor.setAttribute("x1", 90 + tt * 1000); e.cursor.setAttribute("x2", 90 + tt * 1000);
    e.cursor.setAttribute("opacity", tt < 0.6 ? 1 : 0);
  }, 6.5, 0);

  /* ---------- in-lenz: o polo norte do ímã se aproxima da espira; a face da espira voltada para ele vira um polo norte
     (corrente anti-horária para quem está no ímã) e repele. Depois o ímã se afasta: a face vira sul e atrai. */
  window.QuarksAnimacoes["in-lenz"] = anima(function (box) {
    var s = svgBase(box, 760, 520), e = { s: s };
    /* espira vista de lado (elipse fina) */
    e.espAtras = el("path", { d: "M520 110 A26 130 0 0 1 520 370", fill: "none", stroke: COBRE, "stroke-width": 8, opacity: 0.45 }, s);
    e.ima = ima(s, 220, 70, 1);
    el("path", { d: "M520 110 A26 130 0 0 0 520 370", fill: "none", stroke: COBRE, "stroke-width": 8 }, s);
    e.face = txt(s, 470, 108, "", { "text-anchor": "middle", "font-size": 34 });
    e.bi = seta(s, CI, 7);
    e.rbi = txt(s, 0, 0, "B induzido", { fill: CI, "font-size": 22, "text-anchor": "middle" });
    e.forca = seta(s, CF, 8);
    /* detalhe: a espira vista por quem está no lugar do ímã */
    el("rect", { x: 590, y: 14, width: 170, height: 190, rx: 18, fill: "#fff", stroke: LIN, "stroke-width": 3 }, s);
    el("circle", { cx: 675, cy: 95, r: 46, fill: "none", stroke: COBRE, "stroke-width": 7 }, s);
    /* setas de giro em arco: anti-horária (face norte) e horária (face sul), vistas por quem está no ímã */
    function arcoSeta(ccw) {
      var g = el("g", {}, s), cx = 675, cy = 95, R = 60, a0 = ccw ? 200 : 340, a1 = ccw ? 420 : 120, n = 30, d = "";
      for (var k = 0; k <= n; k++) {
        var th = (a0 + (a1 - a0) * k / n) * Math.PI / 180;
        d += (k ? " L" : "M") + (cx + R * Math.cos(th)).toFixed(1) + " " + (cy - R * Math.sin(th)).toFixed(1);
      }
      el("path", { d: d, fill: "none", stroke: CI, "stroke-width": 5 }, g);
      var t = a1 * Math.PI / 180, px = cx + R * Math.cos(t), py = cy - R * Math.sin(t);
      var sx = ccw ? -Math.sin(t) : Math.sin(t), sy = ccw ? -Math.cos(t) : Math.cos(t);
      el("path", { d: "M" + (px + 14 * sx) + " " + (py + 14 * sy) + " L" + (px - 6 * sx - 10 * sy) + " " + (py - 6 * sy + 10 * sx) + " L" + (px - 6 * sx + 10 * sy) + " " + (py - 6 * sy - 10 * sx) + " Z", fill: CI }, g);
      return g;
    }
    e.ccw = arcoSeta(true); e.cw = arcoSeta(false);
    e.rface = txt(s, 675, 107, "", { "text-anchor": "middle", "font-size": 32 });
    txt(s, 675, 192, "visto do ímã", { "text-anchor": "middle", "font-size": 18, fill: CINZA });
    e.leg = txt(s, 380, 505, "", { "text-anchor": "middle", "font-size": 26 });
    return e;
  }, function (e, t) {
    /* 0–3,5 s aproxima; 3,5–5 s parado; 5–8,5 s afasta; 8,5–9 s parado */
    var x = t < 3.5 ? 120 + 200 * suave(t / 3.5) : t < 5 ? 320 : t < 8.5 ? 320 - 200 * suave((t - 5) / 3.5) : 120;
    var ap = t < 3.5, af = t >= 5 && t < 8.5;
    e.ima.setAttribute("transform", "translate(" + x + " 240)");
    var ativo = ap || af;
    e.face.textContent = ap ? "N" : af ? "S" : "";
    e.face.setAttribute("fill", ap ? NORTE : SUL);
    e.rface.textContent = ap ? "N" : af ? "S" : "";
    e.rface.setAttribute("fill", ap ? NORTE : SUL);
    /* campo induzido dentro da espira: aproximando, aponta para o ímã (oposto ao do ímã); afastando, para longe dele */
    if (ativo) {
      e.bi.poe(520, 240, ap ? -110 : 110, 0);
      e.rbi.setAttribute("x", ap ? 440 : 600); e.rbi.setAttribute("y", 222); e.rbi.setAttribute("opacity", 1);
      e.forca.poe(x + 120, 196, ap ? -70 : 70, 0);
    } else { e.bi.poe(0, 0, 0, 0); e.forca.poe(0, 0, 0, 0); e.rbi.setAttribute("opacity", 0); }
    e.ccw.setAttribute("opacity", ap ? 1 : 0);
    e.cw.setAttribute("opacity", af ? 1 : 0);
    e.leg.textContent = ap ? "Aproximando: a face vira norte e repele o ímã"
      : af ? "Afastando: a face vira sul e atrai o ímã" : "Ímã parado: nenhuma corrente";
  }, 9, 1.2);

  /* ---------- in-barra: barra que desliza nos trilhos para a direita, num campo que entra no papel. A área do circuito
     cresce, aparece a corrente induzida (anti-horária; na barra, para cima) e a força magnética na barra aponta contra a
     velocidade: freio. */
  window.QuarksAnimacoes["in-barra"] = anima(function (box) {
    var s = svgBase(box, 760, 520), e = { s: s };
    for (var i = 0; i < 7; i++) for (var j = 0; j < 4; j++) { var g = simbolo(s, 10, CB, false, 130 + i * 90, 90 + j * 90); g.setAttribute("opacity", 0.5); }
    e.area = el("rect", { x: 70, y: 60, height: 320, fill: CI, "fill-opacity": 0.12 }, s);
    el("line", { x1: 70, y1: 60, x2: 740, y2: 60, stroke: CINZA, "stroke-width": 8 }, s);
    el("line", { x1: 70, y1: 380, x2: 740, y2: 380, stroke: CINZA, "stroke-width": 8 }, s);
    /* resistor em zigue-zague */
    el("path", { d: "M70 60 L70 150 L50 165 L90 185 L50 205 L90 225 L50 245 L90 265 L70 280 L70 380", fill: "none", stroke: CAR, "stroke-width": 5 }, s);
    txt(s, 24, 226, "R", { "font-size": 28 });
    e.barra = el("rect", { y: 44, width: 18, height: 352, rx: 6, fill: COBRE }, s);
    e.i1 = seta(s, CI, 6); e.i2 = seta(s, CI, 6); e.i3 = seta(s, CI, 6);
    e.v = seta(s, CAR, 7); e.f = seta(s, CF, 8);
    e.rv = txt(s, 0, 0, "v", { "font-size": 30, "font-style": "italic" });
    e.rf = txt(s, 0, 0, "F", { "font-size": 30, "font-style": "italic", fill: CF });
    e.ind = simbolo(s, 16, CI, true, 0, 0);
    e.leg = txt(s, 400, 440, "", { "text-anchor": "middle", "font-size": 26 });
    e.leg2 = txt(s, 400, 476, "", { "text-anchor": "middle", "font-size": 22, fill: CINZA });
    return e;
  }, function (e, t) {
    var x = 220 + 400 * lim(t / 7);
    e.barra.setAttribute("x", x - 9);
    e.area.setAttribute("width", x - 70);
    var on = t > 0.3 && t < 7;
    e.i1.poe(x, 300, 0, on ? -160 : 0);
    e.i2.poe((x + 70) / 2 + 40, 60, on ? -80 : 0, 0);
    e.i3.poe((x + 70) / 2 - 40, 380, on ? 80 : 0, 0);
    e.v.poe(x + 20, 230, on ? 90 : 0, 0);
    e.f.poe(x - 20, 230, on ? -90 : 0, 0);
    e.rv.setAttribute("x", x + 70); e.rv.setAttribute("y", 216); e.rv.setAttribute("opacity", on ? 1 : 0);
    e.rf.setAttribute("x", x - 88); e.rf.setAttribute("y", 216); e.rf.setAttribute("opacity", on ? 1 : 0);
    e.ind.setAttribute("transform", "translate(" + ((x + 70) / 2) + " 300)");
    e.ind.setAttribute("opacity", on ? 1 : 0);
    e.leg.textContent = on ? "A área cresce, o fluxo aumenta: corrente anti-horária" : "";
    e.leg2.textContent = on ? "Na barra a corrente sobe, e a força magnética freia o movimento" : "";
  }, 7.4, 1.2);

  /* ---------- in-foucault: duas placas de cobre balançam como pêndulos. A da esquerda não passa por campo e balança muito
     tempo; a da direita passa entre os polos de um ímã, ganha correntes em redemoinho e para em poucas oscilações. */
  window.QuarksAnimacoes["in-foucault"] = anima(function (box) {
    var s = svgBase(box, 760, 520), e = { s: s };
    el("line", { x1: 40, y1: 40, x2: 720, y2: 40, stroke: CAR, "stroke-width": 6 }, s);
    /* região do ímã (vista de frente: o campo atravessa a placa), embaixo do pêndulo da direita */
    el("rect", { x: 470, y: 300, width: 160, height: 140, rx: 18, fill: CBC, stroke: CB, "stroke-width": 3 }, s);
    for (var i = 0; i < 3; i++) for (var j = 0; j < 2; j++) simbolo(s, 9, CB, false, 510 + i * 40, 345 + j * 50);
    txt(s, 550, 470, "ímã", { "text-anchor": "middle", fill: CB, "font-size": 22 });
    function pend(ox) {
      var g = el("g", {}, s);
      el("line", { x1: 0, y1: 0, x2: 0, y2: 290, stroke: CAR, "stroke-width": 4 }, g);
      el("rect", { x: -50, y: 290, width: 100, height: 90, rx: 10, fill: COBRE }, g);
      return { g: g, ox: ox };
    }
    e.p1 = pend(210); e.p2 = pend(550);
    e.red = el("g", {}, e.p2.g);
    [[-22, 320], [22, 350]].forEach(function (c, k) {
      el("circle", { cx: c[0], cy: c[1], r: 15, fill: "none", stroke: CI, "stroke-width": 4 }, e.red);
      el("path", { d: "M" + (c[0] + 15) + " " + (c[1] - 6) + " l6 10 l-12 0 Z", fill: CI, transform: k ? "rotate(180 " + c[0] + " " + c[1] + ")" : "" }, e.red);
    });
    txt(s, 210, 500, "sem ímã", { "text-anchor": "middle", "font-size": 24 });
    txt(s, 550, 500, "com ímã: freia", { "text-anchor": "middle", "font-size": 24, fill: CF });
    return e;
  }, function (e, t) {
    var w = 2 * Math.PI / 2.2;
    var a1 = 28 * Math.exp(-0.05 * t) * Math.cos(w * t);
    var a2 = 28 * Math.exp(-0.75 * t) * Math.cos(w * t);
    e.p1.g.setAttribute("transform", "translate(" + e.p1.ox + " 40) rotate(" + a1 + ")");
    e.p2.g.setAttribute("transform", "translate(" + e.p2.ox + " 40) rotate(" + a2 + ")");
    /* redemoinhos visíveis enquanto a placa se move dentro do campo */
    var vel = Math.abs(28 * Math.exp(-0.75 * t) * w * Math.sin(w * t));
    e.red.setAttribute("opacity", Math.min(1, vel / 25));
  }, 9, 1.5);
})();
