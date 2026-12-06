/* Animações das partes de Propagação do calor (Física, PISM II): condução, lei de Fourier, convecção, brisas e irradiação.
   Todas começam por "tc-prop-". Só rodam na tela aberta, depois do clique que mostra a figura,
   e ficam paradas quando o sistema pede menos movimento (prefers-reduced-motion). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var QUENTE = "#E8590C", QE = "#A8431B", FRIO = "#0F8B8D", FE = "#0B6B6D", ROXO = "#6551D1", RT = "#3F2FA0",
      AM = "#FFD10C", CAR = "#292B2C", CINZA = "#5E5A70", LIN = "#DCD6F3", AGUA = "#BFE6E6", METAL = "#B9B4CC";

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
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
  function fmt(n, c) { return n.toFixed(c || 0).replace(".", ","); }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  /* cor entre frio (0) e quente (1) */
  function corT(u) {
    u = Math.max(0, Math.min(1, u));
    var a = [15, 139, 141], b = [232, 89, 12], c = [];
    for (var i = 0; i < 3; i++) c.push(Math.round(a[i] + (b[i] - a[i]) * u));
    return "rgb(" + c.join(",") + ")";
  }
  /* Laço contínuo: desenha(estado, t) com t em segundos; para quando a tela fecha (zera troca o estado). */
  function laco(monta, desenha, tParado) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, tParado); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          desenha(e, (agora - t0) / 1000);
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 0); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0); }
    };
  }
  function seta(pai, x1, y1, x2, y2, cor, larg) {
    var g = el("g", {}, pai), ang = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(ang), s = Math.sin(ang);
    el("line", { x1: x1, y1: y1, x2: x2 - 14 * c, y2: y2 - 14 * s, stroke: cor, "stroke-width": larg || 5, "stroke-linecap": "round" }, g);
    el("path", { d: "M" + x2 + " " + y2 + " L" + (x2 - 20 * c + 10 * s) + " " + (y2 - 20 * s - 10 * c) + " L" + (x2 - 20 * c - 10 * s) + " " + (y2 - 20 * s + 10 * c) + " Z", fill: cor }, g);
    return g;
  }

  /* ---------- tc-prop-particulas: uma barra com a ponta esquerda na chama. As partículas da ponta passam a vibrar mais
     e a agitação vai passando de vizinha em vizinha até a outra ponta; nenhuma sai do lugar (cada uma vibra em torno do seu ponto). */
  window.QuarksAnimacoes["tc-prop-particulas"] = (function () {
    var N = 11, X0 = 120, DX = 62, Y = 150;
    function monta(box) {
      var svg = svgBase(box, 860, 330), e = { p: [] };
      el("rect", { x: X0 - 40, y: Y - 50, width: (N - 1) * DX + 80, height: 100, rx: 14, fill: "#F1EEFD", stroke: CINZA, "stroke-width": 3 }, svg);
      e.chama = el("path", { d: "M70 250 C40 210 60 180 75 150 C80 185 95 175 100 155 C115 190 110 230 70 250 Z", fill: QUENTE, opacity: 0.9 }, svg);
      for (var i = 0; i < N; i++) {
        var c = el("circle", { cx: X0 + i * DX, cy: Y, r: 16, fill: corT(0) }, svg);
        el("line", { x1: X0 + i * DX, y1: Y + 30, x2: X0 + i * DX, y2: Y + 40, stroke: LIN, "stroke-width": 3 }, svg);
        e.p.push(c);
      }
      txt(svg, 60, 290, "chama", { fill: QE, "font-size": 24 });
      e.mao = txt(svg, X0 + (N - 1) * DX - 30, 290, "", { fill: CAR, "font-size": 24 });
      txt(svg, 430, 40, "só a agitação caminha; as partículas ficam no lugar", { "text-anchor": "middle", fill: RT, "font-size": 24 });
      return e;
    }
    function desenha(e, t) {
      var frente = Math.min(N + 2, t * 1.1), osc = 0.5 + 0.5 * Math.sin(t * 7);
      e.chama.setAttribute("transform", "translate(0 " + (1.5 * Math.sin(t * 5)).toFixed(2) + ")");
      e.p.forEach(function (c, i) {
        var u = Math.max(0, Math.min(1, (frente - i) / 3)) * (1 - 0.45 * i / N);
        var a = 1 + 6 * u, ph = t * 9 + i * 1.3;
        c.setAttribute("transform", "translate(" + (a * Math.sin(ph)).toFixed(2) + " " + (a * 0.6 * Math.cos(1.4 * ph)).toFixed(2) + ")");
        c.setAttribute("fill", corT(u));
      });
      e.mao.textContent = frente > N - 1 ? "aqui já esquenta" : "";
      void osc;
    }
    return laco(monta, desenha, 14);
  })();

  /* ---------- tc-prop-regime: barra isolada na lateral, inicialmente a 20 °C, com uma ponta no vapor (100 °C) e a outra no gelo (0 °C)
     (situação da apostila). O gráfico T × posição evolui do regime variável até a reta do regime estacionário (diferenças finitas). */
  window.QuarksAnimacoes["tc-prop-regime"] = (function () {
    var M = 41, GX = 110, GY = 380, GW = 620, GH = 240, BX = 110, BY = 14, DUR = 9, PAUSA = 3;
    function perfil(tau) {
      var T = [], i, k, novo;
      for (i = 0; i < M; i++) T.push(20);
      T[0] = 100; T[M - 1] = 0;
      var passos = Math.round(tau * 1400);
      for (k = 0; k < passos; k++) {
        novo = T.slice();
        for (i = 1; i < M - 1; i++) novo[i] = T[i] + 0.45 * (T[i - 1] - 2 * T[i] + T[i + 1]);
        T = novo;
      }
      return T;
    }
    function monta(box) {
      var svg = svgBase(box, 820, 460), e = { cel: [] };
      el("rect", { x: BX - 70, y: BY - 10, width: 60, height: 60, rx: 10, fill: "#FBE2D3", stroke: QE, "stroke-width": 3 }, svg);
      txt(svg, BX - 40, BY + 28, "100", { "text-anchor": "middle", fill: QE, "font-size": 22 });
      el("rect", { x: BX + GW + 10, y: BY - 10, width: 60, height: 60, rx: 10, fill: "#DDF1F1", stroke: FE, "stroke-width": 3 }, svg);
      txt(svg, BX + GW + 40, BY + 28, "0", { "text-anchor": "middle", fill: FE, "font-size": 22 });
      for (var i = 0; i < M - 1; i++) e.cel.push(el("rect", { x: BX + i * GW / (M - 1), y: BY, width: GW / (M - 1) + 0.6, height: 40, fill: corT(0.2) }, svg));
      el("rect", { x: BX, y: BY, width: GW, height: 40, fill: "none", stroke: CAR, "stroke-width": 3 }, svg);
      el("path", { d: "M" + GX + " " + (GY - GH - 20) + " L" + GX + " " + GY + " L" + (GX + GW + 20) + " " + GY, fill: "none", stroke: CAR, "stroke-width": 3 }, svg);
      txt(svg, GX - 12, GY - GH + 6, "100", { "text-anchor": "end", "font-size": 20 });
      txt(svg, GX - 12, GY - GH * 0.2 + 6, "20", { "text-anchor": "end", "font-size": 20 });
      txt(svg, GX - 12, GY + 6, "0", { "text-anchor": "end", "font-size": 20 });
      txt(svg, GX - 12, GY - GH - 30, "T (°C)", { "text-anchor": "start", "font-size": 22 });
      txt(svg, GX + GW + 24, GY + 8, "x", { "font-size": 22 });
      el("line", { x1: GX, y1: GY - GH, x2: GX + GW, y2: GY, stroke: LIN, "stroke-width": 3, "stroke-dasharray": "8 8" }, svg);
      e.curva = el("polyline", { fill: "none", stroke: QUENTE, "stroke-width": 5, "stroke-linejoin": "round" }, svg);
      e.rot = txt(svg, GX + GW / 2, GY + 60, "", { "text-anchor": "middle", fill: RT, "font-size": 26 });
      return e;
    }
    function desenha(e, t) {
      var ciclo = DUR + PAUSA, u = t % ciclo, tau = Math.min(1, u / DUR);
      var T = perfil(tau * tau * 1.0 + tau * 0.6), pts = [];
      for (var i = 0; i < M; i++) pts.push((GX + i * GW / (M - 1)).toFixed(1) + "," + (GY - GH * T[i] / 100).toFixed(1));
      e.curva.setAttribute("points", pts.join(" "));
      e.cel.forEach(function (c, i) { c.setAttribute("fill", corT((T[i] + T[i + 1]) / 200)); });
      e.rot.textContent = tau < 1 ? "regime variável: as temperaturas mudam" : "regime estacionário: a temperatura cai em linha reta";
    }
    return laco(monta, desenha, 9.5);
  })();

  /* ---------- tc-prop-fourier: parede de tijolo da apostila (A = 10 m², 35 °C fora, 20 °C dentro, k = 0,6).
     Os "pacotes" de calor atravessam a parede: com L = 15 cm, 600 W; com a parede duas vezes mais grossa, metade: 300 W. */
  window.QuarksAnimacoes["tc-prop-fourier"] = (function () {
    var XC = 400, Y0 = 70, H = 300, L1 = 90, DUR = 5, PAUSA = 2;
    function monta(box) {
      var svg = svgBase(box, 800, 440), e = { gotas: [] };
      el("rect", { x: 20, y: Y0, width: 300, height: H, fill: "#FBE2D3" }, svg);
      el("rect", { x: 480, y: Y0, width: 300, height: H, fill: "#DDF1F1" }, svg);
      txt(svg, 110, Y0 - 16, "fora: 35 °C", { fill: QE, "font-size": 26 });
      txt(svg, 560, Y0 - 16, "dentro: 20 °C", { fill: FE, "font-size": 26 });
      e.parede = el("rect", { y: Y0, height: H, fill: "#C9B8A6", stroke: CAR, "stroke-width": 4 }, svg);
      e.tij = el("g", {}, svg);
      for (var i = 0; i < 9; i++) e.gotas.push(el("circle", { r: 10, fill: QUENTE }, svg));
      e.L = txt(svg, XC, Y0 + H + 40, "", { "text-anchor": "middle", fill: CAR, "font-size": 26 });
      e.phi = txt(svg, XC, Y0 + H + 80, "", { "text-anchor": "middle", fill: RT, "font-size": 32 });
      return e;
    }
    function desenha(e, t) {
      var ciclo = 2 * (DUR + PAUSA), u = t % ciclo, f;
      if (u < DUR) f = 0; else if (u < DUR + PAUSA) f = suave((u - DUR) / PAUSA); else if (u < 2 * DUR + PAUSA) f = 1; else f = 1 - suave((u - 2 * DUR - PAUSA) / PAUSA);
      var L = L1 * (1 + f), x0 = XC - L / 2;
      e.parede.setAttribute("x", x0); e.parede.setAttribute("width", L);
      var vel = 120 / (1 + f), dt = Math.max(0, Math.min(0.1, t - (e.tAnt || 0)));
      e.tAnt = t; e.fase = (e.fase || 0) + vel * dt;
      e.gotas.forEach(function (g, i) {
        var s = (e.fase + i * 82) % 740;
        var x = 30 + s, y = Y0 + 40 + (i % 5) * 55;
        var dentro = x > x0 && x < x0 + L;
        g.setAttribute("cx", x); g.setAttribute("cy", y);
        g.setAttribute("fill", x < x0 ? QUENTE : dentro ? corT(1 - (x - x0) / L) : FRIO);
        g.setAttribute("opacity", x < 30 || x > 770 ? 0 : 1);
      });
      e.L.textContent = "L = " + fmt(15 * (1 + f), 0) + " cm";
      e.phi.textContent = "Φ = " + fmt(600 / (1 + f), 0) + " W";
    }
    return laco(monta, desenha, 0);
  })();

  /* ---------- tc-prop-conveccao: panela aquecida no centro do fundo; a água quente (menos densa) sobe pelo meio,
     espalha-se na superfície e a fria (mais densa) desce pelas bordas. Os grãos de serragem mostram as correntes. */
  window.QuarksAnimacoes["tc-prop-conveccao"] = (function () {
    var CX = 300, Y0 = 70, W = 440, H = 300, NG = 18;
    function ponto(s, lado) {
      /* percurso fechado de cada lado: sobe pelo meio, vai para a borda na superfície, desce pela borda, volta pelo fundo */
      var a = 2 * Math.PI * s, rx = W / 4 - 20, ry = H / 2 - 40;
      var cx = CX + lado * (W / 4), cy = Y0 + H / 2;
      return { x: cx - lado * rx * Math.cos(a), y: cy + ry * Math.sin(a) * -1, quente: Math.cos(a) > 0.2 || Math.sin(a) > 0.5 };
    }
    function monta(box) {
      var svg = svgBase(box, 600, 470), e = { g: [] };
      var grad = el("defs", {}, svg), lg = el("linearGradient", { id: "tcpAgua", x1: 0, y1: 1, x2: 0, y2: 0 }, grad);
      el("stop", { offset: "0", "stop-color": "#F7C9AE" }, lg); el("stop", { offset: "0.5", "stop-color": AGUA }, lg); el("stop", { offset: "1", "stop-color": "#9ED5D5" }, lg);
      el("rect", { x: CX - W / 2, y: Y0, width: W, height: H, fill: "url(#tcpAgua)" }, svg);
      el("path", { d: "M" + (CX - W / 2 - 6) + " " + (Y0 - 30) + " L" + (CX - W / 2 - 6) + " " + (Y0 + H + 6) + " L" + (CX + W / 2 + 6) + " " + (Y0 + H + 6) + " L" + (CX + W / 2 + 6) + " " + (Y0 - 30), fill: "none", stroke: CAR, "stroke-width": 7, "stroke-linejoin": "round" }, svg);
      e.chama = el("path", { d: "M" + (CX - 40) + " 455 C" + (CX - 50) + " 420 " + (CX - 20) + " 410 " + CX + " 384 C" + (CX + 20) + " 410 " + (CX + 50) + " 420 " + (CX + 40) + " 455 Z", fill: QUENTE }, svg);
      for (var i = 0; i < NG; i++) e.g.push(el("rect", { width: 9, height: 6, rx: 2, fill: "#8A5A2B" }, svg));
      e.setas = el("g", { opacity: 0 }, svg);
      seta(e.setas, CX, Y0 + H - 50, CX, Y0 + 50, QE, 6);
      seta(e.setas, CX - W / 2 + 40, Y0 + 60, CX - W / 2 + 40, Y0 + H - 50, FE, 6);
      seta(e.setas, CX + W / 2 - 40, Y0 + 60, CX + W / 2 - 40, Y0 + H - 50, FE, 6);
      txt(svg, CX + 16, Y0 + H / 2, "quente sobe", { fill: QE, "font-size": 22 });
      txt(svg, CX + W / 2 + 18, Y0 + H / 2 + 8, "fria desce", { fill: FE, "font-size": 22 });
      return e;
    }
    function desenha(e, t) {
      e.chama.setAttribute("transform", "translate(0 " + (1.5 * Math.sin(t * 5)).toFixed(2) + ")");
      e.setas.setAttribute("opacity", Math.min(1, t / 2));
      e.g.forEach(function (g, i) {
        var lado = i % 2 ? 1 : -1, s = (t * 0.09 + i / NG * 1.7) % 1, p = ponto(s, lado);
        g.setAttribute("x", (p.x - 4.5 + 1.5 * Math.sin(t * 3 + i)).toFixed(1));
        g.setAttribute("y", (p.y - 3).toFixed(1));
        g.setAttribute("transform", "rotate(" + ((t * 40 + i * 30) % 360).toFixed(0) + " " + p.x.toFixed(1) + " " + p.y.toFixed(1) + ")");
      });
    }
    return laco(monta, desenha, 6);
  })();

  /* ---------- tc-prop-brisa: de dia a terra esquenta mais depressa que o mar; o ar sobe sobre a terra e o vento sopra do mar
     para a terra (brisa marítima). À noite o circuito se inverte (brisa terrestre). Alterna dia e noite. */
  window.QuarksAnimacoes["tc-prop-brisa"] = (function () {
    var DUR = 7, NP = 16;
    function caminho(s, dia) {
      /* circuito retangular arredondado: x de 120 a 680, y de 110 a 300 */
      var x0 = 140, x1 = 660, y0 = 120, y1 = 290, per = 2 * (x1 - x0) + 2 * (y1 - y0), d = (s % 1) * per, x, y;
      if (d < x1 - x0) { x = x0 + d; y = y1; }                    /* embaixo, do mar para a terra (dia) */
      else if ((d -= x1 - x0) < y1 - y0) { x = x1; y = y1 - d; }   /* sobe sobre a terra */
      else if ((d -= y1 - y0) < x1 - x0) { x = x1 - d; y = y0; }   /* em cima, volta ao mar */
      else { d -= x1 - x0; x = x0; y = y0 + d; }                   /* desce sobre o mar */
      if (!dia) x = 800 - x;
      return { x: x, y: y };
    }
    function monta(box) {
      var svg = svgBase(box, 800, 440), e = { p: [] };
      e.ceu = el("rect", { x: 0, y: 0, width: 800, height: 340, rx: 14, fill: "#F1EEFD" }, svg);
      e.astro = el("circle", { cx: 400, cy: 60, r: 30, fill: AM }, svg);
      el("rect", { x: 0, y: 340, width: 400, height: 80, fill: "#9ED5D5" }, svg);
      el("rect", { x: 400, y: 330, width: 400, height: 90, fill: "#E9D9B8" }, svg);
      txt(svg, 200, 390, "mar", { "text-anchor": "middle", fill: FE });
      txt(svg, 600, 390, "terra", { "text-anchor": "middle", fill: "#7A5A2F" });
      for (var i = 0; i < NP; i++) e.p.push(el("circle", { r: 8, fill: ROXO }, svg));
      e.vento = el("g", {}, svg);
      e.rot = txt(svg, 400, 436, "", { "text-anchor": "middle", fill: RT, "font-size": 26 });
      e.tm = txt(svg, 200, 324, "", { "text-anchor": "middle", "font-size": 22 });
      e.tt = txt(svg, 600, 316, "", { "text-anchor": "middle", "font-size": 22 });
      return e;
    }
    function desenha(e, t) {
      var dia = (t % (2 * DUR)) < DUR;
      e.ceu.setAttribute("fill", dia ? "#F1EEFD" : "#D9D3F0");
      e.astro.setAttribute("fill", dia ? AM : "#FFFFFF");
      e.astro.setAttribute("cx", dia ? 600 : 200);
      e.p.forEach(function (c, i) {
        var p = caminho(t * 0.06 + i / NP, dia), quente = dia ? p.x > 560 : p.x < 240;
        c.setAttribute("cx", p.x.toFixed(1)); c.setAttribute("cy", p.y.toFixed(1));
        c.setAttribute("fill", quente ? QUENTE : FRIO);
      });
      e.vento.innerHTML = "";
      if (dia) seta(e.vento, 300, 300, 500, 300, RT, 6); else seta(e.vento, 500, 300, 300, 300, RT, 6);
      e.rot.textContent = dia ? "de dia: brisa marítima (do mar para a terra)" : "à noite: brisa terrestre (da terra para o mar)";
      e.tm.textContent = dia ? "mais frio" : "mais quente";
      e.tt.textContent = dia ? "mais quente" : "mais fria";
      e.tm.setAttribute("fill", dia ? FE : QE); e.tt.setAttribute("fill", dia ? QE : FE);
    }
    return laco(monta, desenha, 3);
  })();

  /* ---------- tc-prop-art: a radiação que chega a um corpo opaco (t = 0) que absorve 80% e reflete 20% (número da apostila).
     De cada 10 "pacotes" de infravermelho que chegam, 8 entram e aquecem o corpo e 2 voltam refletidos. */
  window.QuarksAnimacoes["tc-prop-art"] = (function () {
    var NPAC = 10, PER = 4.5;
    function monta(box) {
      var svg = svgBase(box, 760, 420), e = { pac: [] };
      e.corpo = el("rect", { x: 460, y: 90, width: 200, height: 230, rx: 14, fill: CINZA, stroke: CAR, "stroke-width": 4 }, svg);
      txt(svg, 560, 350, "corpo opaco", { "text-anchor": "middle", "font-size": 24 });
      for (var i = 0; i < NPAC; i++) e.pac.push(el("path", { d: "", fill: "none", stroke: QUENTE, "stroke-width": 5, "stroke-linecap": "round" }, svg));
      e.ca = txt(svg, 560, 210, "", { "text-anchor": "middle", fill: "#fff", "font-size": 28 });
      txt(svg, 40, 60, "chega: 100%", { fill: QE, "font-size": 26 });
      txt(svg, 40, 380, "refletida: 20%", { fill: RT, "font-size": 26 });
      txt(svg, 560, 70, "absorvida: 80%", { "text-anchor": "middle", fill: QE, "font-size": 26 });
      return e;
    }
    function onda(x, y, ang) {
      var d = "", c = Math.cos(ang), s = Math.sin(ang);
      for (var k = 0; k <= 12; k++) {
        var u = k * 5, w = 7 * Math.sin(k * 1.05);
        var px = x + u * c - w * s, py = y + u * s + w * c;
        d += (k ? " L" : "M") + px.toFixed(1) + " " + py.toFixed(1);
      }
      return d;
    }
    function desenha(e, t) {
      var abs = 0;
      e.pac.forEach(function (p, i) {
        var u = ((t + i * PER / NPAC) % PER) / PER, refl = (i % 5 === 2);
        var x, y, ang;
        if (u < 0.55) { var v = u / 0.55; x = 30 + v * 400; y = 110 + i * 20 + v * 10; ang = 0.03; }
        else if (refl) { var w2 = (u - 0.55) / 0.45; x = 430 - w2 * 360; y = 120 + i * 20 + w2 * 120; ang = Math.PI - 0.3; }
        else { var w3 = (u - 0.55) / 0.45; x = 462 + w3 * 60; y = 120 + i * 20; ang = 0.03; }
        p.setAttribute("d", onda(x, y, ang));
        p.setAttribute("opacity", !refl && u > 0.55 ? (1 - (u - 0.55) / 0.45).toFixed(2) : 1);
        p.setAttribute("stroke", refl && u > 0.55 ? ROXO : QUENTE);
        if (!refl) abs++;
      });
      var aq = 0.5 + 0.5 * suave(t / 8);
      e.corpo.setAttribute("fill", t < 0.1 ? CINZA : "rgb(" + Math.round(94 + 80 * (aq - 0.5)) + "," + Math.round(90 - 10 * (aq - 0.5)) + "," + Math.round(112 - 40 * (aq - 0.5)) + ")");
      e.ca.textContent = "aquece";
      void abs;
    }
    return laco(monta, desenha, 2.2);
  })();

  /* ---------- tc-prop-t4: exemplo da apostila: a chapa preta passa de 27 °C (300 K) a 327 °C (600 K).
     A temperatura absoluta dobra e a barra da potência irradiada cresce até 16 vezes (E proporcional a T⁴). */
  window.QuarksAnimacoes["tc-prop-t4"] = (function () {
    var DUR = 5, PAUSA = 2.5, BASE = 360, HMAX = 300;
    function monta(box) {
      var svg = svgBase(box, 760, 440), e = {};
      el("line", { x1: 60, y1: BASE, x2: 720, y2: BASE, stroke: CAR, "stroke-width": 3 }, svg);
      e.bT = el("rect", { x: 120, width: 120, fill: ROXO, rx: 6 }, svg);
      e.bE = el("rect", { x: 440, width: 120, fill: QUENTE, rx: 6 }, svg);
      txt(svg, 180, BASE + 36, "T (kelvin)", { "text-anchor": "middle", fill: RT, "font-size": 24 });
      txt(svg, 500, BASE + 36, "potência irradiada", { "text-anchor": "middle", fill: QE, "font-size": 24 });
      e.vT = txt(svg, 180, 0, "", { "text-anchor": "middle", fill: RT, "font-size": 28 });
      e.vE = txt(svg, 500, 0, "", { "text-anchor": "middle", fill: QE, "font-size": 28 });
      e.c = txt(svg, 380, 420, "", { "text-anchor": "middle", fill: CAR, "font-size": 24 });
      return e;
    }
    function desenha(e, t) {
      var ciclo = 2 * (DUR + PAUSA), u = t % ciclo, f;
      if (u < DUR) f = suave(u / DUR); else if (u < DUR + PAUSA) f = 1; else if (u < 2 * DUR + PAUSA) f = 1 - suave((u - DUR - PAUSA) / DUR); else f = 0;
      var T = 300 + 300 * f, r = Math.pow(T / 300, 4);
      var hT = 60 * T / 300, hE = HMAX * r / 16;
      e.bT.setAttribute("y", BASE - hT); e.bT.setAttribute("height", hT);
      e.bE.setAttribute("y", BASE - hE); e.bE.setAttribute("height", hE);
      e.vT.setAttribute("y", BASE - hT - 14); e.vT.textContent = fmt(T, 0) + " K";
      e.vE.setAttribute("y", BASE - hE - 14); e.vE.textContent = "× " + fmt(r, 1).replace(",0", "");
      e.c.textContent = "T × " + fmt(T / 300, 2).replace(",00", "") + "  →  E × " + fmt(r, 1).replace(",0", "");
    }
    return laco(monta, desenha, DUR);
  })();

  document.addEventListener("DOMContentLoaded", function () {
    ["tc-prop-particulas", "tc-prop-regime", "tc-prop-fourier", "tc-prop-conveccao", "tc-prop-brisa", "tc-prop-art", "tc-prop-t4"].forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
