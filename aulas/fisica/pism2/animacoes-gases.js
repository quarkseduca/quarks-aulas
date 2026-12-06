/* Animações das partes de Estudo dos gases (Física, PISM II): transformações gasosas, Clapeyron e teoria cinética.
   Todas começam por "gt-gas-". Só rodam na tela aberta, depois do clique que mostra a figura,
   e ficam paradas no estado final quando o sistema pede menos movimento (prefers-reduced-motion).
   As partículas são um desenho do modelo (poucas bolinhas no lugar de bilhões de moléculas); os números
   escritos são os dos exemplos da apostila (seringa 30 mL → 10 mL; 27 °C → 177 °C; válvula 4,0 → 3,0 mol;
   H2 × O2 com razão 4 das velocidades). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var ROXO = "#6551D1", RT = "#3F2FA0", AM = "#FFD10C", CAR = "#292B2C", CINZA = "#5E5A70", LIN = "#DCD6F3", LILAS = "#F1EEFD";
  var D = "#0F8B8D", DF = "#0B6B6D", QUENTE = "#E4572E", GAS = "#7FB8E6", METAL = "#8F8AA6";

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": 800, "font-size": 28, fill: CAR }, at || {}), pai);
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
  /* posição de uma bolinha que vai e volta entre 0 e w (choque elástico com as paredes) */
  function tri(s, w) { var m = ((s % (2 * w)) + 2 * w) % (2 * w); return m < w ? m : 2 * w - m; }
  /* sorteio fixo (as bolinhas ficam sempre nos mesmos lugares) */
  function sorteio(sem) { var x = sem; return function () { x = (x * 16807) % 2147483647; return (x % 10000) / 10000; }; }
  function particulas(n, sem) {
    var r = sorteio(sem), l = [];
    for (var i = 0; i < n; i++) {
      var a = r() * 6.283;
      l.push({ x: r(), y: r(), vx: Math.cos(a), vy: Math.sin(a), v: 0.75 + 0.5 * r() });
    }
    return l;
  }
  /* Laço com ida e volta: desenha(estado, u, t) com u de 0 a DUR (parado PAUSA no fim e no começo) e t contínuo. */
  function anima(monta, desenha, DUR, PAUSA) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, DUR, 0); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var t = (agora - t0) / 1000, ciclo = 2 * (DUR + PAUSA), c = t % ciclo;
          var u = c < DUR + PAUSA ? Math.min(DUR, c) : Math.max(0, DUR - (c - DUR - PAUSA));
          desenha(e, u, t);
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); }
    };
  }
  function eixos(g, x0, y0, w, h, rx, ry) {
    el("line", { x1: x0, y1: y0, x2: x0 + w, y2: y0, stroke: CAR, "stroke-width": 3 }, g);
    el("line", { x1: x0, y1: y0, x2: x0, y2: y0 - h, stroke: CAR, "stroke-width": 3 }, g);
    el("path", { d: "M" + (x0 + w + 12) + " " + y0 + " l-14 -7 v14 z", fill: CAR }, g);
    el("path", { d: "M" + x0 + " " + (y0 - h - 12) + " l-7 14 h14 z", fill: CAR }, g);
    txt(g, x0 + w, y0 - 14, rx, { "font-size": 26, "text-anchor": "end", fill: CINZA });
    txt(g, x0 + 16, y0 - h + 6, ry, { "font-size": 26, "text-anchor": "start", fill: CINZA });
  }

  /* ---------- gt-gas-seringa: seringa tampada com 30 mL de ar a 1 atm; o êmbolo desce devagar até 10 mL.
     As bolinhas ficam mais juntas, o manômetro vai a 3 atm e o ponto anda sobre a isoterma p·V = 30. */
  window.QuarksAnimacoes["gt-gas-seringa"] = (function () {
    var X0 = 30, Y0 = 70, H = 150, LMAX = 240; /* 30 mL = 240 px */
    var PTS = particulas(14, 7);
    function monta(box) {
      var svg = svgBase(box, 820, 520), e = {};
      /* corpo da seringa */
      el("rect", { x: X0, y: Y0, width: LMAX + 60, height: H, rx: 10, fill: "#fff", stroke: CAR, "stroke-width": 5 }, svg);
      el("rect", { x: X0 - 22, y: Y0 + H / 2 - 18, width: 26, height: 36, rx: 6, fill: CAR }, svg);
      txt(svg, X0 - 10, Y0 - 16, "ponta tampada", { "font-size": 22, fill: CINZA });
      e.gas = el("rect", { x: X0 + 3, y: Y0 + 3, width: LMAX, height: H - 6, fill: LILAS }, svg);
      e.bolas = PTS.map(function () { return el("circle", { r: 9, fill: GAS, stroke: "#2F6FA6", "stroke-width": 2 }, svg); });
      e.embolo = el("g", {}, svg);
      el("rect", { x: 0, y: Y0 + 4, width: 16, height: H - 8, fill: METAL, stroke: CAR, "stroke-width": 3 }, e.embolo);
      el("rect", { x: 16, y: Y0 + H / 2 - 9, width: 180, height: 18, fill: METAL, stroke: CAR, "stroke-width": 3 }, e.embolo);
      el("rect", { x: 190, y: Y0 + 10, width: 18, height: H - 20, rx: 5, fill: METAL, stroke: CAR, "stroke-width": 3 }, e.embolo);
      e.v = txt(svg, X0, Y0 + H + 52, "", { "font-size": 34, style: "font-variant-numeric:tabular-nums" });
      e.p = txt(svg, X0 + 230, Y0 + H + 52, "", { "font-size": 34, fill: RT, style: "font-variant-numeric:tabular-nums" });
      txt(svg, X0, Y0 + H + 96, "T constante", { "font-size": 26, fill: DF });
      /* gráfico p × V */
      var g = el("g", {}, svg), gx = 540, gy = 470, gw = 250, gh = 340;
      eixos(g, gx, gy, gw, gh, "V (mL)", "p (atm)");
      var d = "", sx = function (V) { return gx + V * 7.5; }, sy = function (p) { return gy - p * 100; };
      for (var V = 9; V <= 32; V += 0.5) d += (d ? " L" : "M") + sx(V).toFixed(1) + " " + sy(30 / V).toFixed(1);
      el("path", { d: d, fill: "none", stroke: ROXO, "stroke-width": 4 }, g);
      [[30, 1], [10, 3]].forEach(function (q) {
        el("line", { x1: gx, y1: sy(q[1]), x2: sx(q[0]), y2: sy(q[1]), stroke: LIN, "stroke-width": 2, "stroke-dasharray": "6 6" }, g);
        el("line", { x1: sx(q[0]), y1: gy, x2: sx(q[0]), y2: sy(q[1]), stroke: LIN, "stroke-width": 2, "stroke-dasharray": "6 6" }, g);
        txt(g, sx(q[0]), gy + 30, String(q[0]), { "font-size": 22, "text-anchor": "middle", fill: CINZA });
        txt(g, gx - 10, sy(q[1]) + 8, String(q[1]), { "font-size": 22, "text-anchor": "end", fill: CINZA });
      });
      txt(g, sx(24), sy(30 / 24) - 18, "isoterma", { "font-size": 24, fill: ROXO });
      e.ponto = el("circle", { r: 11, fill: AM, stroke: CAR, "stroke-width": 3 }, g);
      e.sx = sx; e.sy = sy;
      return e;
    }
    function desenha(e, u, t) {
      var V = 30 - 20 * suave((u - 0.5) / 4), p = 30 / V, L = LMAX * V / 30;
      e.gas.setAttribute("width", L);
      e.embolo.setAttribute("transform", "translate(" + (X0 + 3 + L) + " 0)");
      PTS.forEach(function (q, i) {
        var x = X0 + 14 + tri(q.x * 400 + q.vx * q.v * 140 * t, Math.max(10, L - 22));
        var y = Y0 + 14 + tri(q.y * 300 + q.vy * q.v * 140 * t, H - 28);
        e.bolas[i].setAttribute("cx", x.toFixed(1)); e.bolas[i].setAttribute("cy", y.toFixed(1));
      });
      e.v.textContent = "V = " + fmt(V, 0) + " mL";
      e.p.textContent = "p = " + fmt(p, 1) + " atm";
      e.ponto.setAttribute("cx", e.sx(V)); e.ponto.setAttribute("cy", e.sy(p));
    }
    return anima(monta, desenha, 5, 2.5);
  })();

  /* ---------- gt-gas-charles: o mesmo aquecimento de 27 °C (300 K) a 177 °C (450 K) em dois cilindros.
     À esquerda o êmbolo é livre (isobárica): 20 L viram 30 L. À direita o êmbolo está travado (isocórica): 2 atm viram 3 atm.
     As bolinhas andam mais depressa quando a temperatura sobe. */
  window.QuarksAnimacoes["gt-gas-charles"] = (function () {
    var PA = particulas(10, 11), PB = particulas(10, 23);
    var W = 200, HB = 160, YF = 380; /* fundo dos cilindros em YF; 20 L = 160 px de altura */
    function cilindro(svg, x, travado, nome) {
      var c = { x: x };
      el("path", { d: "M" + x + " 60 V" + YF + " H" + (x + W) + " V60", fill: "none", stroke: CAR, "stroke-width": 5 }, svg);
      c.gas = el("rect", { x: x + 3, width: W - 6, fill: LILAS }, svg);
      c.bolas = PA.map(function () { return el("circle", { r: 8, fill: GAS, stroke: "#2F6FA6", "stroke-width": 2 }, svg); });
      c.emb = el("g", {}, svg);
      el("rect", { x: x + 4, y: -14, width: W - 8, height: 18, fill: METAL, stroke: CAR, "stroke-width": 3 }, c.emb);
      el("rect", { x: x + W / 2 - 8, y: -80, width: 16, height: 70, fill: METAL, stroke: CAR, "stroke-width": 3 }, c.emb);
      if (travado) {
        el("rect", { x: x - 18, y: YF - HB - 34, width: 22, height: 14, fill: CAR }, svg);
        el("rect", { x: x + W - 4, y: YF - HB - 34, width: 22, height: 14, fill: CAR }, svg);
      }
      c.chama = el("g", {}, svg);
      for (var k = 0; k < 3; k++) el("path", { d: "M" + (x + 50 + k * 50) + " " + (YF + 52) + " q-14 -20 0 -40 q14 20 0 40 z", fill: QUENTE }, c.chama);
      txt(svg, x + W / 2, 30, nome, { "text-anchor": "middle", "font-size": 28, fill: RT });
      c.l1 = txt(svg, x + W / 2, YF + 96, "", { "text-anchor": "middle", "font-size": 30, style: "font-variant-numeric:tabular-nums" });
      c.l2 = txt(svg, x + W / 2, YF + 134, "", { "text-anchor": "middle", "font-size": 30, fill: DF, style: "font-variant-numeric:tabular-nums" });
      return c;
    }
    function monta(box) {
      var svg = svgBase(box, 820, 540), e = {};
      e.a = cilindro(svg, 60, false, "êmbolo livre");
      e.b = cilindro(svg, 500, true, "êmbolo travado");
      e.t = txt(svg, 410, 250, "", { "text-anchor": "middle", "font-size": 34, fill: QUENTE, style: "font-variant-numeric:tabular-nums" });
      e.tc = txt(svg, 410, 292, "", { "text-anchor": "middle", "font-size": 26, fill: CINZA, style: "font-variant-numeric:tabular-nums" });
      return e;
    }
    function bolas(c, lista, h, vel, t) {
      lista.forEach(function (q, i) {
        var x = c.x + 12 + tri(q.x * 400 + q.vx * q.v * vel * t, W - 24);
        var y = YF - h + 12 + tri(q.y * 300 + q.vy * q.v * vel * t, h - 24);
        c.bolas[i].setAttribute("cx", x.toFixed(1)); c.bolas[i].setAttribute("cy", y.toFixed(1));
      });
    }
    function desenha(e, u, t) {
      var f = suave((u - 0.5) / 4), T = 300 + 150 * f, vel = 120 * Math.sqrt(T / 300);
      var hA = HB * T / 300, hB = HB;
      [[e.a, hA, PA], [e.b, hB, PB]].forEach(function (z) {
        z[0].gas.setAttribute("y", YF - z[1]); z[0].gas.setAttribute("height", z[1] - 3);
        z[0].emb.setAttribute("transform", "translate(0 " + (YF - z[1]) + ")");
        z[0].chama.setAttribute("opacity", f > 0.02 ? 0.65 + 0.35 * Math.abs(Math.sin(t * 5)) : 0);
        bolas(z[0], z[2], z[1], vel, t);
      });
      e.a.l1.textContent = "V = " + fmt(20 * T / 300, 0) + " L";
      e.a.l2.textContent = "p = 2 atm (fixa)";
      e.b.l1.textContent = "p = " + fmt(2 * T / 300, 1) + " atm";
      e.b.l2.textContent = "V fixo";
      e.t.textContent = "T = " + fmt(T, 0) + " K";
      e.tc.textContent = "(" + fmt(T - 273, 0) + " °C)";
    }
    return anima(monta, desenha, 5, 2.5);
  })();

  /* ---------- gt-gas-valvula: tanque rígido com 4,0 mol a 27 °C (300 K), aquecido até 127 °C (400 K).
     A válvula deixa sair gás para a pressão não mudar: ficam 3,0 mol (n·T constante = 1200). Cada bolinha vale 0,5 mol. */
  window.QuarksAnimacoes["gt-gas-valvula"] = (function () {
    var P = particulas(8, 31), X = 80, Y = 120, W = 380, H = 280;
    function monta(box) {
      var svg = svgBase(box, 820, 520), e = {};
      el("rect", { x: X, y: Y, width: W, height: H, rx: 30, fill: LILAS, stroke: CAR, "stroke-width": 6 }, svg);
      el("rect", { x: X + W / 2 - 18, y: Y - 50, width: 36, height: 54, fill: METAL, stroke: CAR, "stroke-width": 4 }, svg);
      el("rect", { x: X + W / 2 - 40, y: Y - 64, width: 80, height: 18, rx: 6, fill: CAR }, svg);
      txt(svg, X + W / 2 + 56, Y - 46, "válvula", { "font-size": 24, fill: CINZA });
      e.bolas = P.map(function () { return el("circle", { r: 12, fill: GAS, stroke: "#2F6FA6", "stroke-width": 2 }, svg); });
      e.chama = el("g", {}, svg);
      for (var k = 0; k < 5; k++) el("path", { d: "M" + (X + 60 + k * 65) + " " + (Y + H + 62) + " q-16 -24 0 -46 q16 22 0 46 z", fill: QUENTE }, e.chama);
      var x0 = 520;
      e.t = txt(svg, x0, 170, "", { "font-size": 34, fill: QUENTE, style: "font-variant-numeric:tabular-nums" });
      e.n = txt(svg, x0, 230, "", { "font-size": 34, style: "font-variant-numeric:tabular-nums" });
      e.nt = txt(svg, x0, 290, "", { "font-size": 32, fill: RT, style: "font-variant-numeric:tabular-nums" });
      txt(svg, x0, 350, "p e V fixos", { "font-size": 28, fill: DF });
      txt(svg, x0, 392, "cada bolinha: 0,5 mol", { "font-size": 22, fill: CINZA, "font-weight": 700 });
      return e;
    }
    function desenha(e, u, t) {
      var f = suave((u - 0.5) / 4), T = 300 + 100 * f, n = 1200 / T;
      var vel = 110 * Math.sqrt(T / 300);
      /* as duas últimas bolinhas saem pela válvula: a 7ª quando n passa de 3,75 e a 8ª quando passa de 3,25 */
      P.forEach(function (q, i) {
        var b = e.bolas[i], x = X + 18 + tri(q.x * 500 + q.vx * q.v * vel * t, W - 36), y = Y + 18 + tri(q.y * 400 + q.vy * q.v * vel * t, H - 36);
        if (i >= 6) {
          var lim = i === 6 ? 3.75 : 3.25;
          if (n < lim) { /* saindo: vai até a válvula e sobe */
            var vx = X + W / 2, sobe = Math.min(1, (lim - n) / 0.2);
            x = x + (vx - x) * Math.min(1, sobe * 2); y = sobe < 0.5 ? y + (Y + 10 - y) * sobe * 2 : Y + 10 - (sobe - 0.5) * 2 * 140;
            b.setAttribute("opacity", sobe >= 1 ? 0 : 1);
          } else b.setAttribute("opacity", 1);
        }
        b.setAttribute("cx", x.toFixed(1)); b.setAttribute("cy", y.toFixed(1));
      });
      e.chama.setAttribute("opacity", f > 0.02 ? 0.65 + 0.35 * Math.abs(Math.sin(t * 4)) : 0);
      e.t.textContent = "T = " + fmt(T, 0) + " K";
      e.n.textContent = "n = " + fmt(n, 2) + " mol";
      e.nt.textContent = "n · T = 1200";
    }
    return anima(monta, desenha, 5, 2.5);
  })();

  /* ---------- gt-gas-choques: o mesmo número de moléculas, à mesma temperatura, em dois recipientes;
     o da direita tem metade da largura. Cada choque contra a parede da direita acende um risco amarelo,
     e os contadores mostram que a caixa estreita leva o dobro de choques (Boyle visto por dentro). */
  window.QuarksAnimacoes["gt-gas-choques"] = (function () {
    var P1 = particulas(9, 41), P2 = particulas(9, 53), H = 260, Y = 90, VEL = 150;
    function caixa(svg, x, w, nome) {
      var c = { x: x, w: w };
      el("rect", { x: x, y: Y, width: w, height: H, fill: LILAS, stroke: CAR, "stroke-width": 5 }, svg);
      c.parede = el("rect", { x: x + w - 3, y: Y, width: 10, height: H, fill: AM, opacity: 0 }, svg);
      c.bolas = P1.map(function () { return el("circle", { r: 9, fill: GAS, stroke: "#2F6FA6", "stroke-width": 2 }, svg); });
      txt(svg, x + w / 2, Y - 20, nome, { "text-anchor": "middle", "font-size": 26, fill: RT });
      c.cont = txt(svg, x + w / 2, Y + H + 48, "", { "text-anchor": "middle", "font-size": 28, style: "font-variant-numeric:tabular-nums" });
      return c;
    }
    function monta(box) {
      var svg = svgBase(box, 820, 470), e = {};
      e.a = caixa(svg, 40, 400, "volume V");
      e.b = caixa(svg, 560, 200, "volume V/2");
      txt(svg, 410, Y + H + 100, "choques na parede amarela (mesmo tamanho nas duas)", { "text-anchor": "middle", "font-size": 22, fill: CINZA, "font-weight": 700 });
      return e;
    }
    function passo(c, lista, t) {
      var L = c.w - 18, total = 0, aceso = false;
      lista.forEach(function (q, i) {
        var s = q.x * L + Math.abs(q.vx) * q.v * VEL * t;
        var x = c.x + 9 + tri(s, L), y = Y + 9 + tri(q.y * 400 + q.vy * q.v * VEL * t, H - 18);
        c.bolas[i].setAttribute("cx", x.toFixed(1)); c.bolas[i].setAttribute("cy", y.toFixed(1));
        var hits = Math.floor((s + L) / (2 * L)) - Math.floor((q.x * L + L) / (2 * L));
        total += hits;
        var m = ((s % (2 * L)) + 2 * L) % (2 * L);
        if (Math.abs(m - L) < 14) aceso = true;
      });
      c.parede.setAttribute("opacity", aceso ? 1 : 0);
      return total;
    }
    function desenha(e, u, t) {
      var na = passo(e.a, P1, t), nb = passo(e.b, P2, t);
      e.a.cont.textContent = na + " choques";
      e.b.cont.textContent = nb + " choques";
    }
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, 0, 6); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var t = ((agora - t0) / 1000) % 30; /* recomeça a contagem a cada 30 s */
          desenha(e, 0, t);
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); }
    };
  })();

  /* ---------- gt-gas-velocidades: hidrogênio (M = 2 g/mol) e oxigênio (M = 32 g/mol) à mesma temperatura.
     As moléculas têm a mesma energia média, mas a do hidrogênio, 16 vezes mais leve, anda 4 vezes mais depressa. */
  window.QuarksAnimacoes["gt-gas-velocidades"] = (function () {
    var PH = particulas(9, 61), PO = particulas(9, 71), H = 250, Y = 80, W = 340, V0 = 45;
    function caixa(svg, x, nome, cor, r) {
      var c = { x: x, r: r };
      el("rect", { x: x, y: Y, width: W, height: H, fill: LILAS, stroke: CAR, "stroke-width": 5 }, svg);
      c.bolas = PH.map(function () { return el("circle", { r: r, fill: cor, stroke: CAR, "stroke-width": 2 }, svg); });
      txt(svg, x + W / 2, Y - 20, nome, { "text-anchor": "middle", "font-size": 28, fill: RT });
      return c;
    }
    function monta(box) {
      var svg = svgBase(box, 820, 460), e = {};
      e.h = caixa(svg, 40, "H₂ (M = 2 g/mol)", "#F4F2FB", 8);
      e.o = caixa(svg, 440, "O₂ (M = 32 g/mol)", "#E4572E", 15);
      txt(svg, 40 + W / 2, Y + H + 46, "v = 4 · v₀", { "text-anchor": "middle", "font-size": 30, fill: DF });
      txt(svg, 440 + W / 2, Y + H + 46, "v = v₀", { "text-anchor": "middle", "font-size": 30, fill: DF });
      txt(svg, 410, Y + H + 100, "mesma temperatura: mesma energia média por molécula", { "text-anchor": "middle", "font-size": 24, fill: CINZA, "font-weight": 700 });
      return e;
    }
    function bolas(c, lista, vel, t) {
      lista.forEach(function (q, i) {
        var x = c.x + c.r + 2 + tri(q.x * 500 + q.vx * q.v * vel * t, W - 2 * c.r - 4);
        var y = Y + c.r + 2 + tri(q.y * 400 + q.vy * q.v * vel * t, H - 2 * c.r - 4);
        c.bolas[i].setAttribute("cx", x.toFixed(1)); c.bolas[i].setAttribute("cy", y.toFixed(1));
      });
    }
    function desenha(e, u, t) { bolas(e.h, PH, 4 * V0, t); bolas(e.o, PO, V0, t); }
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, 0, 0); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          desenha(e, 0, (agora - t0) / 1000);
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); }
    };
  })();

  document.addEventListener("DOMContentLoaded", function () {
    ["gt-gas-seringa", "gt-gas-charles", "gt-gas-valvula", "gt-gas-choques", "gt-gas-velocidades"].forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
