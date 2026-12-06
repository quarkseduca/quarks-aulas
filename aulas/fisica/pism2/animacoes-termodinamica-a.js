/* Animações de Termodinâmica, Partes 1 a 3 (Física, PISM II): trabalho de um gás, energia interna, primeira lei,
   transformações gasosas e calores molares. Todas começam por "gt-termo-a-". Só rodam na tela aberta, depois do clique
   que mostra a figura, e mostram a figura parada quando o sistema pede menos movimento (prefers-reduced-motion).
   Os números que aparecem são os dos exemplos da apostila (6.7). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var D = "#0F8B8D", DF = "#0B6B6D", DC = "#DDF1F1", ROXO = "#6551D1", RT = "#3F2FA0", LIL = "#F1EEFD",
      CAR = "#292B2C", CINZA = "#5E5A70", LIN = "#DCD6F3", QUENTE = "#E8590C", QF = "#A8431B", FRIO = "#2B8A8C";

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
  /* texto com índice: partes [["Q", ""], ["p", "sub"]] */
  function txtSub(pai, x, y, partes, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": 800, "font-size": 28, fill: CAR }, at || {}), pai);
    partes.forEach(function (p) {
      var s = el("tspan", p[1] === "sub" ? { "font-size": "70%", dy: 8 } : (p[1] === "volta" ? { dy: -8 } : {}), t);
      s.textContent = p[0];
    });
    return t;
  }
  function reduz() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function fmt(n, casas) { return n.toFixed(casas || 0).replace(".", ","); }
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  function seta(pai, x1, y1, x2, y2, cor, larg) {
    var g = el("g", {}, pai), ang = Math.atan2(y2 - y1, x2 - x1), c = 14;
    el("line", { x1: x1, y1: y1, x2: x2 - Math.cos(ang) * c * 0.8, y2: y2 - Math.sin(ang) * c * 0.8, stroke: cor, "stroke-width": larg || 5, "stroke-linecap": "round" }, g);
    el("path", { d: "M" + x2 + " " + y2 + " L" + (x2 - c * Math.cos(ang - 0.45)) + " " + (y2 - c * Math.sin(ang - 0.45)) + " L" + (x2 - c * Math.cos(ang + 0.45)) + " " + (y2 - c * Math.sin(ang + 0.45)) + " Z", fill: cor }, g);
    return g;
  }
  /* Laço padrão (igual ao de Fluidos): desenha(estado, t, tt); com PAUSA > 0 recomeça; com idaVolta vai e volta. */
  function anima(monta, desenha, DUR, PAUSA, idaVolta) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, DUR, 0); return; }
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
  /* partículas que andam dentro de um retângulo e batem nas paredes */
  function gas(pai, n, cor, r) {
    var lista = [];
    for (var i = 0; i < n; i++) {
      var a = (i * 2.399) % (2 * Math.PI);
      lista.push({ fx: ((i * 0.618) % 1), fy: ((i * 0.382 + 0.17) % 1), vx: Math.cos(a), vy: Math.sin(a),
        c: el("circle", { r: r || 7, fill: cor }, pai) });
    }
    return lista;
  }
  function moveGas(lista, x0, y0, w, h, desloc) {
    lista.forEach(function (p) {
      var bx = (p.fx + p.vx * desloc) % 2, by = (p.fy + p.vy * desloc) % 2;
      if (bx < 0) bx += 2; if (by < 0) by += 2;
      var px = bx > 1 ? 2 - bx : bx, py = by > 1 ? 2 - by : by;
      p.c.setAttribute("cx", (x0 + 10 + px * (w - 20)).toFixed(1));
      p.c.setAttribute("cy", (y0 + 10 + py * (h - 20)).toFixed(1));
    });
  }
  /* eixos de um gráfico p × V */
  function eixos(pai, x0, y0, w, h, rotY, rotX) {
    seta(pai, x0, y0, x0 + w, y0, CAR, 4);
    seta(pai, x0, y0, x0, y0 - h, CAR, 4);
    txt(pai, x0 + 14, y0 - h + 22, rotY || "p", { "font-size": 26 });
    txt(pai, x0 + w - 6, y0 + 38, rotX || "V", { "font-size": 26, "text-anchor": "end" });
  }

  /* ---------- gt-termo-a-embolo: o gás a 2·10⁵ Pa recebe calor e empurra o êmbolo; o volume vai de 3 L a 8 L
     e o trabalho cresce até 1000 J (exemplo "Expansão e compressão" da apostila). */
  window.QuarksAnimacoes["gt-termo-a-embolo"] = (function () {
    var X = 60, W = 260, BASE = 430, H0 = 110, H1 = 290; // altura do gás: 3 L → 8 L (proporcional)
    function monta(box) {
      var svg = svgBase(box, 760, 520), e = {};
      el("path", { d: "M" + (X - 8) + " 60 L" + (X - 8) + " " + (BASE + 8) + " L" + (X + W + 8) + " " + (BASE + 8) + " L" + (X + W + 8) + " 60", fill: "none", stroke: CAR, "stroke-width": 8, "stroke-linejoin": "round" }, svg);
      e.gasRet = el("rect", { x: X, y: BASE - H0, width: W, height: H0, fill: "#FBE2D3" }, svg);
      e.gp = el("g", {}, svg);
      e.parts = gas(e.gp, 16, QUENTE, 7);
      e.emb = el("g", {}, svg);
      el("rect", { x: X, y: -26, width: W, height: 26, rx: 4, fill: CINZA }, e.emb);
      el("rect", { x: X + W / 2 - 50, y: -86, width: 100, height: 60, rx: 8, fill: "#9C93C4", stroke: CAR, "stroke-width": 3 }, e.emb);
      txt(e.emb, X + W / 2, -48, "peso", { "text-anchor": "middle", "font-size": 22, fill: "#fff" });
      e.fSeta = seta(e.emb, X + W / 2, -96, X + W / 2, -150, ROXO, 6);
      txt(e.emb, X + W / 2 + 18, -128, "F = p A", { "font-size": 24, fill: RT });
      /* chama */
      e.chama = el("g", {}, svg);
      [0, 1, 2].forEach(function (i) {
        el("path", { d: "M" + (X + 70 + i * 60) + " " + (BASE + 70) + " q-18 -26 0 -46 q18 20 0 46 Z", fill: QUENTE, opacity: 0.9 }, e.chama);
      });
      txt(svg, X + W / 2, BASE + 104, "o gás recebe calor", { "text-anchor": "middle", "font-size": 24, fill: QF });
      /* régua do deslocamento */
      e.regua = el("g", {}, svg);
      e.dLin = el("line", { x1: X + W + 34, x2: X + W + 34, stroke: RT, "stroke-width": 4, "stroke-dasharray": "8 6" }, e.regua);
      e.dTxt = txt(e.regua, X + W + 46, 0, "d", { "font-size": 28, fill: RT });
      /* placar */
      var px = 450;
      txt(svg, px, 120, "p = 2·10⁵ Pa (fixa)", { "font-size": 27, fill: CINZA });
      e.vTxt = txt(svg, px, 180, "", { "font-size": 32, style: "font-variant-numeric:tabular-nums" });
      e.dvTxt = txt(svg, px, 236, "", { "font-size": 32, style: "font-variant-numeric:tabular-nums" });
      e.tTxt = txt(svg, px, 312, "", { "font-size": 38, fill: DF, style: "font-variant-numeric:tabular-nums" });
      txt(svg, px, 360, "τ = p ΔV", { "font-size": 28, fill: RT });
      return e;
    }
    function desenha(e, t, tt) {
      var u = suave((t - 0.8) / 4.2), h = H0 + (H1 - H0) * u, V = 3 + 5 * u;
      e.gasRet.setAttribute("y", BASE - h); e.gasRet.setAttribute("height", h);
      e.emb.setAttribute("transform", "translate(0 " + (BASE - h) + ")");
      moveGas(e.parts, X, BASE - h, W, h, (tt || 0) * 0.35);
      e.chama.setAttribute("opacity", 0.6 + 0.4 * Math.abs(Math.sin((tt || 0) * 3)));
      e.dLin.setAttribute("y1", BASE - H0); e.dLin.setAttribute("y2", BASE - h);
      e.dTxt.setAttribute("y", BASE - (H0 + h) / 2 + 10);
      e.regua.setAttribute("opacity", u > 0.05 ? 1 : 0);
      e.vTxt.textContent = "V = " + fmt(V, 1) + " L";
      e.dvTxt.textContent = "ΔV = " + fmt(V - 3, 1) + " L";
      e.tTxt.textContent = "τ = " + fmt(2e5 * (V - 3) * 1e-3, 0) + " J";
    }
    return anima(monta, desenha, 5.5, 3);
  })();

  /* ---------- gt-termo-a-area: a pressão sobe de 2·10⁵ Pa para 4·10⁵ Pa enquanto o volume vai de 1 L para 4 L
     (exemplo "Pressão variando"). Retângulos cada vez mais finos preenchem a área sob a reta: 900 J. */
  window.QuarksAnimacoes["gt-termo-a-area"] = (function () {
    var X0 = 80, Y0 = 420, SX = 130, SY = 80; // 1 L = 130 px; 10⁵ Pa = 80 px
    function px(v) { return X0 + v * SX; } function py(p) { return Y0 - p * SY; }
    function pDe(v) { return 2 + (2 / 3) * (v - 1); }
    function monta(box) {
      var svg = svgBase(box, 760, 500), e = {};
      for (var v = 1; v <= 5; v++) {
        el("line", { x1: px(v), y1: Y0, x2: px(v), y2: py(4.6), stroke: LIN, "stroke-width": 2 }, svg);
        txt(svg, px(v), Y0 + 34, String(v), { "font-size": 22, "text-anchor": "middle", fill: CINZA });
      }
      for (var p = 1; p <= 4; p++) {
        el("line", { x1: X0, y1: py(p), x2: px(5.2), y2: py(p), stroke: LIN, "stroke-width": 2 }, svg);
        txt(svg, X0 - 12, py(p) + 8, String(p), { "font-size": 22, "text-anchor": "end", fill: CINZA });
      }
      e.rets = el("g", {}, svg);
      e.trap = el("path", { d: "M" + px(1) + " " + Y0 + " L" + px(1) + " " + py(2) + " L" + px(4) + " " + py(4) + " L" + px(4) + " " + Y0 + " Z", fill: DC, opacity: 0 }, svg);
      eixos(svg, X0, Y0, 640, 400, "p (10⁵ Pa)", "V (L)");
      el("line", { x1: px(1), y1: py(2), x2: px(4), y2: py(4), stroke: D, "stroke-width": 6, "stroke-linecap": "round" }, svg);
      el("circle", { cx: px(1), cy: py(2), r: 9, fill: DF }, svg); txt(svg, px(1) - 10, py(2) - 16, "A", { "text-anchor": "end" });
      el("circle", { cx: px(4), cy: py(4), r: 9, fill: DF }, svg); txt(svg, px(4) + 14, py(4) - 12, "B");
      e.rot = txt(svg, px(4.6), py(2.4), "", { "font-size": 28, fill: RT, "text-anchor": "middle" });
      e.res = txt(svg, px(2.5), py(1.0), "", { "font-size": 32, fill: DF, "text-anchor": "middle" });
      return e;
    }
    var FASES = [2, 4, 8, 24];
    function desenha(e, t) {
      var k = Math.min(FASES.length, Math.floor(t / 1.6)), final = t >= FASES.length * 1.6;
      var n = FASES[Math.max(0, Math.min(FASES.length - 1, k))];
      e.rets.innerHTML = "";
      if (!final) {
        var dv = 3 / n;
        for (var i = 0; i < n; i++) {
          var v = 1 + i * dv, p = pDe(v + dv / 2);
          el("rect", { x: px(v), y: py(p), width: dv * SX, height: p * SY, fill: DC, stroke: D, "stroke-width": n > 10 ? 1 : 2 }, e.rets);
        }
        e.rot.textContent = n + " retângulos";
      } else e.rot.textContent = "";
      e.trap.setAttribute("opacity", final ? 1 : 0);
      e.res.textContent = final ? "área = τ = 900 J" : "";
    }
    return anima(monta, desenha, 8, 3);
  })();

  /* ---------- gt-termo-a-caminhos: de A até B por três caminhos; a área sob cada um se acende por vez. */
  window.QuarksAnimacoes["gt-termo-a-caminhos"] = (function () {
    var X0 = 70, Y0 = 430, AX = 170, AY = 130, BX = 560, BY = 330;
    var CAM = [
      { nome: "I", cor: DF, d: "M" + AX + " " + AY + " L" + BX + " " + AY + " L" + BX + " " + BY, area: "M" + AX + " " + Y0 + " L" + AX + " " + AY + " L" + BX + " " + AY + " L" + BX + " " + Y0 + " Z" },
      { nome: "II", cor: D, d: "M" + AX + " " + AY + " L" + BX + " " + BY, area: "M" + AX + " " + Y0 + " L" + AX + " " + AY + " L" + BX + " " + BY + " L" + BX + " " + Y0 + " Z" },
      { nome: "III", cor: "#8A8698", d: "M" + AX + " " + AY + " L" + AX + " " + BY + " L" + BX + " " + BY, area: "M" + AX + " " + Y0 + " L" + AX + " " + BY + " L" + BX + " " + BY + " L" + BX + " " + Y0 + " Z" }
    ];
    function monta(box) {
      var svg = svgBase(box, 760, 520), e = { areas: [], linhas: [] };
      CAM.forEach(function (c) { e.areas.push(el("path", { d: c.area, fill: c.cor, opacity: 0 }, svg)); });
      eixos(svg, X0, Y0, 640, 400);
      CAM.forEach(function (c) { e.linhas.push(el("path", { d: c.d, fill: "none", stroke: c.cor, "stroke-width": 5, "stroke-linejoin": "round" }, svg)); });
      txt(svg, (AX + BX) / 2, AY - 14, "I", { fill: DF, "text-anchor": "middle" });
      txt(svg, (AX + BX) / 2 + 20, (AY + BY) / 2 - 8, "II", { fill: D });
      txt(svg, (AX + BX) / 2, BY - 14, "III", { fill: "#8A8698", "text-anchor": "middle" });
      el("circle", { cx: AX, cy: AY, r: 10, fill: DF }, svg); txt(svg, AX - 16, AY - 8, "A", { "text-anchor": "end" });
      el("circle", { cx: BX, cy: BY, r: 10, fill: DF }, svg); txt(svg, BX + 16, BY + 10, "B");
      e.res = txt(svg, 400, 500, "", { "font-size": 30, fill: RT, "text-anchor": "middle" });
      return e;
    }
    function desenha(e, t) {
      var k = Math.floor(t / 1.8);
      CAM.forEach(function (c, i) {
        var on = k === i;
        e.areas[i].setAttribute("opacity", on ? 0.22 : 0);
        e.linhas[i].setAttribute("stroke-width", on ? 8 : 5);
      });
      e.res.textContent = k >= 3 ? "τI > τII > τIII" : (k >= 0 && k < 3 ? "área sob o caminho " + CAM[k].nome : "");
    }
    return anima(monta, desenha, 7, 2.5);
  })();

  /* ---------- gt-termo-a-agitacao: duas garrafas iguais, ar quente e ar frio; as partículas do quente andam mais depressa. */
  window.QuarksAnimacoes["gt-termo-a-agitacao"] = (function () {
    function garrafa(svg, x, cor, rot, corTxt) {
      el("path", { d: "M" + (x + 70) + " 40 L" + (x + 130) + " 40 L" + (x + 130) + " 90 Q" + (x + 190) + " 110 " + (x + 190) + " 170 L" + (x + 190) + " 400 Q" + (x + 190) + " 420 " + (x + 170) + " 420 L" + (x + 30) + " 420 Q" + (x + 10) + " 420 " + (x + 10) + " 400 L" + (x + 10) + " 170 Q" + (x + 10) + " 110 " + (x + 70) + " 90 Z", fill: "#F7F5FD", stroke: CAR, "stroke-width": 5 }, svg);
      var g = el("g", {}, svg);
      txt(svg, x + 100, 466, rot, { "text-anchor": "middle", "font-size": 28, fill: corTxt });
      return gas(g, 14, cor, 8);
    }
    function monta(box) {
      var svg = svgBase(box, 640, 500), e = {};
      e.q = garrafa(svg, 40, QUENTE, "ar quente", QF);
      e.f = garrafa(svg, 380, FRIO, "ar frio", DF);
      return e;
    }
    function desenha(e, t, tt) {
      moveGas(e.q, 50, 180, 180, 230, (tt || 0) * 0.55);
      moveGas(e.f, 390, 180, 180, 230, (tt || 0) * 0.12);
    }
    return anima(monta, desenha, 600, 1);
  })();

  /* ---------- gt-termo-a-balanco: o ar do balão recebe 50 J de calor e realiza 20 J de trabalho ao estufar;
     sobram 30 J como aumento da energia interna (exemplo da apostila). */
  window.QuarksAnimacoes["gt-termo-a-balanco"] = (function () {
    var CX = 250, CY = 220;
    function monta(box) {
      var svg = svgBase(box, 760, 480), e = {};
      e.bal = el("ellipse", { cx: CX, cy: CY, rx: 110, ry: 130, fill: "#FBE2D3", stroke: QF, "stroke-width": 5 }, svg);
      el("path", { d: "M" + (CX - 12) + " 360 L" + (CX + 12) + " 360 L" + CX + " 345 Z", fill: QF }, svg);
      el("path", { d: "M" + CX + " 360 q -20 40 0 80", fill: "none", stroke: CINZA, "stroke-width": 3 }, svg);
      e.calor = el("g", {}, svg);
      seta(e.calor, CX - 210, CY + 40, CX - 120, CY + 10, QUENTE, 7);
      txt(e.calor, CX - 125, CY + 80, "Q = 50 J", { "font-size": 24, fill: QF, "text-anchor": "end" });
      txt(e.calor, CX - 125, CY + 108, "entra", { "font-size": 24, fill: QF, "text-anchor": "end" });
      e.trab = el("g", {}, svg);
      [[-1, -1], [1, -1], [1, 1]].forEach(function (s) {
        seta(e.trab, CX + s[0] * 100, CY + s[1] * 110, CX + s[0] * 140, CY + s[1] * 150, ROXO, 5);
      });
      txt(e.trab, CX + 150, CY - 150, "τ = 20 J sai", { "font-size": 24, fill: RT });
      txt(e.trab, CX + 150, CY - 124, "(empurra o ar de fora)", { "font-size": 20, fill: RT, "font-weight": 700 });
      /* barras */
      var bx = 470, by = 400, esc = 5;
      e.barras = [];
      [["Q", QUENTE, 50], ["τ", ROXO, 20], ["ΔU", D, 30]].forEach(function (b, i) {
        var x = bx + i * 90;
        var r = el("rect", { x: x, y: by, width: 60, height: 0, rx: 6, fill: b[1] }, svg);
        txt(svg, x + 30, by + 34, b[0], { "text-anchor": "middle", "font-size": 28 });
        var v = txt(svg, x + 30, by - 10, "", { "text-anchor": "middle", "font-size": 24 });
        e.barras.push({ r: r, v: v, val: b[2], esc: esc, by: by });
      });
      e.eq = txt(svg, 560, 32, "", { "text-anchor": "middle", "font-size": 30, fill: DF });
      return e;
    }
    function desenha(e, t) {
      var u1 = suave(t / 1.6), u2 = suave((t - 1.8) / 1.6), u3 = suave((t - 3.6) / 1.2);
      e.calor.setAttribute("opacity", u1);
      e.trab.setAttribute("opacity", u2);
      var esc = 1 + 0.12 * u2;
      e.bal.setAttribute("rx", 110 * esc); e.bal.setAttribute("ry", 130 * esc);
      [u1, u2, u3].forEach(function (u, i) {
        var b = e.barras[i], h = b.val * b.esc * u;
        b.r.setAttribute("y", b.by - h); b.r.setAttribute("height", h);
        b.v.setAttribute("y", b.by - h - 10);
        b.v.textContent = u > 0.02 ? b.val + " J" : "";
      });
      e.eq.textContent = u3 > 0.5 ? "50 = 20 + 30" : "";
    }
    return anima(monta, desenha, 5.2, 3);
  })();

  /* ---------- gt-termo-a-adiabatica: compressão rápida (Q = 0): o êmbolo desce, as partículas aceleram e o termômetro sobe;
     depois a expansão: o gás empurra o êmbolo e esfria. Sem números: só o sentido das mudanças. */
  window.QuarksAnimacoes["gt-termo-a-adiabatica"] = (function () {
    var X = 60, W = 240, BASE = 430, HA = 300, HB = 150;
    function monta(box) {
      var svg = svgBase(box, 680, 500), e = {};
      el("rect", { x: X - 22, y: 70, width: W + 44, height: BASE - 70 + 22, rx: 14, fill: "none", stroke: "#9C93C4", "stroke-width": 10, "stroke-dasharray": "4 10" }, svg);
      txt(svg, X + W / 2, BASE + 62, "isolante: Q = 0", { "text-anchor": "middle", "font-size": 24, fill: RT });
      el("path", { d: "M" + (X - 6) + " 90 L" + (X - 6) + " " + (BASE + 6) + " L" + (X + W + 6) + " " + (BASE + 6) + " L" + (X + W + 6) + " 90", fill: "none", stroke: CAR, "stroke-width": 7 }, svg);
      e.gasRet = el("rect", { x: X, width: W, fill: DC }, svg);
      e.gp = el("g", {}, svg);
      e.parts = gas(e.gp, 14, FRIO, 7);
      e.emb = el("g", {}, svg);
      el("rect", { x: X, y: -22, width: W, height: 22, fill: CINZA }, e.emb);
      el("rect", { x: X + W / 2 - 10, y: -110, width: 20, height: 88, fill: CINZA }, e.emb);
      /* termômetro */
      var tx = 400;
      el("rect", { x: tx, y: 120, width: 34, height: 280, rx: 17, fill: "#fff", stroke: CAR, "stroke-width": 4 }, svg);
      el("circle", { cx: tx + 17, cy: 412, r: 28, fill: QUENTE, stroke: CAR, "stroke-width": 4 }, svg);
      e.col = el("rect", { x: tx + 9, width: 16, fill: QUENTE }, svg);
      e.fase = txt(svg, 470, 200, "", { "font-size": 28, fill: RT });
      e.f2 = txt(svg, 470, 244, "", { "font-size": 28, fill: DF });
      e.f3 = txt(svg, 470, 288, "", { "font-size": 28, fill: QF });
      return e;
    }
    function desenha(e, t, tt) {
      /* 0–1: parado; 1–2,2: compressão rápida; 2,2–4: pausa; 4–5,2: expansão; 5,2–7: pausa */
      var u;
      if (t < 1) u = 0; else if (t < 2.2) u = suave((t - 1) / 1.2); else if (t < 4) u = 1; else if (t < 5.2) u = 1 - suave((t - 4) / 1.2); else u = 0;
      var h = HA - (HA - HB) * u;
      e.gasRet.setAttribute("y", BASE - h); e.gasRet.setAttribute("height", h);
      e.emb.setAttribute("transform", "translate(0 " + (BASE - h) + ")");
      var cor = u > 0.5 ? QUENTE : FRIO;
      e.parts.forEach(function (p) { p.c.setAttribute("fill", cor); });
      e.gasRet.setAttribute("fill", u > 0.5 ? "#FBE2D3" : DC);
      e.parts._d = (e.parts._d || 0) + (0.004 + 0.02 * u);
      moveGas(e.parts, X, BASE - h, W, h, e.parts._d);
      var nivel = 120 + 100 * u;
      e.col.setAttribute("y", 400 - nivel); e.col.setAttribute("height", nivel);
      var comp = t >= 1 && t < 4, exp = t >= 4;
      e.fase.textContent = comp ? "compressão: τ < 0" : (exp ? "expansão: τ > 0" : "");
      e.f2.textContent = comp ? "ΔU = −τ > 0" : (exp ? "ΔU = −τ < 0" : "");
      e.f3.textContent = comp ? "esquenta" : (exp ? "esfria" : "");
    }
    return anima(monta, desenha, 7, 0.01);
  })();

  /* ---------- gt-termo-a-mayer: 2 mol de gás monoatômico, de 300 K para 600 K, em dois cilindros: êmbolo travado (volume
     constante) e êmbolo livre (pressão constante). Mesmo ΔT, mas Q_V = 1800 cal e Q_p = 3000 cal (exemplo da apostila). */
  window.QuarksAnimacoes["gt-termo-a-mayer"] = (function () {
    var BASE = 380, H0 = 120, W = 170;
    function cil(svg, x, livre, e, k) {
      el("path", { d: "M" + (x - 6) + " 120 L" + (x - 6) + " " + (BASE + 6) + " L" + (x + W + 6) + " " + (BASE + 6) + " L" + (x + W + 6) + " 120", fill: "none", stroke: CAR, "stroke-width": 7 }, svg);
      var r = el("rect", { x: x, width: W, fill: "#FBE2D3" }, svg);
      var emb = el("g", {}, svg);
      el("rect", { x: x, y: -18, width: W, height: 18, fill: CINZA }, emb);
      if (!livre) {
        el("rect", { x: x - 22, y: BASE - H0 - 30, width: 18, height: 14, fill: CAR }, svg);
        el("rect", { x: x + W + 4, y: BASE - H0 - 30, width: 18, height: 14, fill: CAR }, svg);
      }
      [0, 1].forEach(function (i) { el("path", { d: "M" + (x + 55 + i * 60) + " " + (BASE + 60) + " q-15 -22 0 -38 q15 16 0 38 Z", fill: QUENTE }, svg); });
      txt(svg, x + W / 2, 90, livre ? "êmbolo livre" : "êmbolo travado", { "text-anchor": "middle", "font-size": 24 });
      e[k] = { r: r, emb: emb, livre: livre };
    }
    function monta(box) {
      var svg = svgBase(box, 820, 560), e = {};
      cil(svg, 40, false, e, "v");
      cil(svg, 300, true, e, "p");
      e.T = txt(svg, 260, 480, "", { "text-anchor": "middle", "font-size": 30, fill: QF, style: "font-variant-numeric:tabular-nums" });
      /* barras de calor */
      var bx = 560, by = 420, esc = 0.1;
      e.b = [];
      [["Q", "V", 1800, D], ["Q", "p", 3000, ROXO]].forEach(function (b, i) {
        var x = bx + i * 110;
        var r = el("rect", { x: x, y: by, width: 70, height: 0, rx: 6, fill: b[3] }, svg);
        txtSub(svg, x + 22, by + 38, [[b[0], ""], [b[1], "sub"]], { "font-size": 28 });
        var v = txt(svg, x + 35, by - 10, "", { "text-anchor": "middle", "font-size": 22 });
        e.b.push({ r: r, v: v, val: b[2], esc: esc, by: by });
      });
      e.dif = txt(svg, 670, 60, "", { "text-anchor": "middle", "font-size": 24, fill: RT });
      return e;
    }
    function desenha(e, t) {
      var u = suave((t - 0.6) / 4);
      var T = 300 + 300 * u;
      ["v", "p"].forEach(function (k) {
        var c = e[k], h = c.livre ? H0 * (1 + u) : H0;
        c.r.setAttribute("y", BASE - h); c.r.setAttribute("height", h);
        c.emb.setAttribute("transform", "translate(0 " + (BASE - h) + ")");
      });
      e.T.textContent = "T = " + fmt(T, 0) + " K nos dois";
      e.b.forEach(function (b) {
        var val = b.val * u, h = val * b.esc;
        b.r.setAttribute("y", b.by - h); b.r.setAttribute("height", h);
        b.v.setAttribute("y", b.by - h - 10);
        b.v.textContent = u > 0.02 ? fmt(val, 0) + " cal" : "";
      });
      e.dif.textContent = u > 0.98 ? "a diferença, 1200 cal, é o trabalho" : "";
    }
    return anima(monta, desenha, 5, 3);
  })();

  document.addEventListener("DOMContentLoaded", function () {
    ["gt-termo-a-embolo", "gt-termo-a-area", "gt-termo-a-caminhos", "gt-termo-a-agitacao", "gt-termo-a-balanco", "gt-termo-a-adiabatica", "gt-termo-a-mayer"].forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
