/* Animações da parte "Aplicações das leis de Newton" (Física, PISM I, Dinâmica, parte única).
   Cada exemplo mostra o sistema andando: os corpos ligados partem do repouso juntos, com a mesma aceleração
   (deslocamento proporcional a t², como no MUV), param um pouco no fim, somem e recomeçam.
   Só roda na tela aberta (o motor chama roda/zera); com prefers-reduced-motion a figura fica parada no fim. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var ROXO = "#6551D1", ROXO2 = "#8C7BEA", CARVAO = "#292B2C", D = "#0F8B8D", DF = "#0B6B6D",
      ATR = "#C2384F", CINZA = "#5E5A70", LILAS = "#F1EEFD", RISCO = "#9C93C4";

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-size": "24", "font-weight": "800", fill: CARVAO }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function reduz() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function fmt(n, casas) { return n.toFixed(casas).replace(".", ","); }
  /* seta de (x1, y1) até (x2, y2), com a ponta em (x2, y2) */
  function seta(pai, x1, y1, x2, y2, cor, larg) {
    larg = larg || 6;
    var g = el("g", {}, pai), ang = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(ang), s = Math.sin(ang), L = 18, W = 11;
    var bx = x2 - c * L, by = y2 - s * L;
    el("line", { x1: x1, y1: y1, x2: bx, y2: by, stroke: cor, "stroke-width": larg, "stroke-linecap": "round" }, g);
    el("path", { d: "M" + x2 + " " + y2 + " L" + (bx - s * W) + " " + (by + c * W) + " L" + (bx + s * W) + " " + (by - c * W) + " Z", fill: cor }, g);
    return g;
  }
  function piso(pai, x1, x2, y) {
    el("line", { x1: x1, y1: y, x2: x2, y2: y, stroke: CARVAO, "stroke-width": "4" }, pai);
    for (var x = x1 + 6; x < x2; x += 22) el("line", { x1: x, y1: y + 4, x2: x - 12, y2: y + 16, stroke: RISCO, "stroke-width": "2.5" }, pai);
  }
  function bloco(pai, x, y, w, h, cor, nome, massa) {
    var g = el("g", {}, pai);
    el("rect", { x: x, y: y, width: w, height: h, rx: 10, fill: cor }, g);
    txt(g, x + w / 2, y + h / 2 - 4, nome, { "text-anchor": "middle", fill: "#fff", "font-size": "26" });
    txt(g, x + w / 2, y + h / 2 + 24, massa, { "text-anchor": "middle", fill: "#fff", "font-size": "20", "font-weight": "700" });
    return g;
  }

  /* Motor de cada cena: monta(svg) devolve o estado com e.movel (o que some entre um ciclo e outro);
     poe(e, s, t) põe os corpos na fração s (0 a 1) do caminho, no instante t (s de tela). */
  function cena(w, h, monta, poe, MOV, PAUSA) {
    MOV = MOV || 4; PAUSA = PAUSA || 1.6;
    function novo(box) {
      box.innerHTML = "";
      var svg = el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
      var e = monta(svg);
      poe(e, 0, 0);
      return e;
    }
    return {
      inicia: function (box) { box._estado = novo(box); },
      zera: function (box) { box._estado = novo(box); },
      roda: function (box) {
        var e = box._estado = novo(box);
        if (reduz()) { poe(e, 1, MOV); return; }
        var t0 = null, C = MOV + PAUSA;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var t = (agora - t0) / 1000, tc = t % C, u = Math.min(1, tc / MOV), op = 1;
          poe(e, u * u, Math.min(tc, MOV));
          if (tc > C - 0.45) op = (C - tc) / 0.45;
          else if (t > C && tc < 0.35) op = tc / 0.35;
          e.movel.setAttribute("opacity", op.toFixed(3));
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      }
    };
  }

  /* 1. Dois caixotes encostados num piso com atrito, empurrados por F */
  window.QuarksAnimacoes["apl-encostados"] = cena(520, 350, function (svg) {
    piso(svg, 10, 510, 290);
    txt(svg, 505, 340, "μ = 0,2", { "text-anchor": "end", fill: CINZA, "font-size": "22" });
    var movel = el("g", {}, svg), g = el("g", {}, movel);
    seta(g, 6, 236, 66, 236, CARVAO, 7); txt(g, 22, 218, "F");
    bloco(g, 70, 190, 110, 100, ROXO, "A", "4 kg");
    bloco(g, 180, 220, 80, 70, ROXO2, "B", "2 kg");
    seta(g, 150, 304, 98, 304, ATR, 5); txt(g, 124, 334, "8 N", { "text-anchor": "middle", fill: ATR, "font-size": "20" });
    seta(g, 244, 304, 204, 304, ATR, 5); txt(g, 224, 334, "4 N", { "text-anchor": "middle", fill: ATR, "font-size": "20" });
    seta(g, 110, 160, 210, 160, DF, 5); txt(g, 220, 168, "a", { fill: DF });
    return { movel: movel, g: g };
  }, function (e, s) { e.g.setAttribute("transform", "translate(" + (s * 160).toFixed(1) + " 0)"); });

  /* 2. Bloco na mesa com atrito, puxado por um bloco pendurado */
  window.QuarksAnimacoes["apl-mesa"] = cena(520, 480, function (svg) {
    el("rect", { x: 0, y: 200, width: 404, height: 14, rx: 4, fill: CARVAO }, svg);
    el("rect", { x: 360, y: 214, width: 16, height: 250, fill: CARVAO }, svg);
    for (var x = 8; x < 400; x += 22) el("line", { x1: x, y1: 196, x2: x + 10, y2: 186, stroke: RISCO, "stroke-width": "2.5" }, svg);
    txt(svg, 20, 256, "μ = 0,5", { fill: CINZA, "font-size": "22" });
    el("line", { x1: 396, y1: 206, x2: 430, y2: 180, stroke: CARVAO, "stroke-width": "6", "stroke-linecap": "round" }, svg);
    var movel = el("g", {}, svg);
    var e = { movel: movel };
    e.fioH = el("line", { y1: 160, y2: 160, x2: 430, stroke: CARVAO, "stroke-width": "3" }, movel);
    e.fioV = el("line", { x1: 450, x2: 450, y1: 180, stroke: CARVAO, "stroke-width": "3" }, movel);
    el("circle", { cx: 430, cy: 180, r: 20, fill: "#fff", stroke: DF, "stroke-width": "5" }, svg);
    el("circle", { cx: 430, cy: 180, r: 4, fill: DF }, svg);
    e.A = el("g", {}, movel);
    bloco(e.A, 60, 120, 100, 80, ROXO, "A", "3 kg");
    seta(e.A, 130, 230, 70, 230, ATR, 5); txt(e.A, 100, 262, "Fat", { "text-anchor": "middle", fill: ATR, "font-size": "20" });
    seta(e.A, 70, 96, 160, 96, DF, 5); txt(e.A, 170, 104, "a", { fill: DF });
    e.B = el("g", {}, movel);
    bloco(e.B, 425, 250, 50, 60, ROXO2, "B", "2 kg");
    seta(e.B, 500, 250, 500, 320, DF, 5); txt(e.B, 508, 300, "a", { fill: DF });
    return e;
  }, function (e, s) {
    var d = s * 150;
    e.A.setAttribute("transform", "translate(" + d.toFixed(1) + " 0)");
    e.B.setAttribute("transform", "translate(0 " + d.toFixed(1) + ")");
    e.fioH.setAttribute("x1", (160 + d).toFixed(1));
    e.fioV.setAttribute("y2", (250 + d).toFixed(1));
  });

  /* 3. Máquina de Atwood: 4 kg desce, 1 kg sobe */
  window.QuarksAnimacoes["apl-atwood"] = cena(520, 420, function (svg) {
    el("rect", { x: 160, y: 0, width: 200, height: 14, rx: 4, fill: CARVAO }, svg);
    el("line", { x1: 260, y1: 14, x2: 260, y2: 80, stroke: CARVAO, "stroke-width": "6" }, svg);
    var movel = el("g", {}, svg), e = { movel: movel };
    e.fioA = el("line", { x1: 220, x2: 220, y1: 80, stroke: CARVAO, "stroke-width": "3" }, movel);
    e.fioB = el("line", { x1: 300, x2: 300, y1: 80, stroke: CARVAO, "stroke-width": "3" }, movel);
    el("circle", { cx: 260, cy: 80, r: 40, fill: "#fff", stroke: DF, "stroke-width": "5" }, svg);
    el("circle", { cx: 260, cy: 80, r: 6, fill: DF }, svg);
    e.A = el("g", {}, movel);
    bloco(e.A, 175, 170, 90, 100, ROXO, "A", "4 kg");
    seta(e.A, 140, 180, 140, 260, DF, 5); txt(e.A, 112, 236, "a", { fill: DF });
    e.B = el("g", {}, movel);
    bloco(e.B, 275, 280, 50, 56, ROXO2, "B", "1 kg");
    seta(e.B, 360, 336, 360, 270, DF, 5); txt(e.B, 372, 312, "a", { fill: DF });
    return e;
  }, function (e, s) {
    var d = s * 110;
    e.A.setAttribute("transform", "translate(0 " + d.toFixed(1) + ")");
    e.B.setAttribute("transform", "translate(0 " + (-d).toFixed(1) + ")");
    e.fioA.setAttribute("y2", (170 + d).toFixed(1));
    e.fioB.setAttribute("y2", (280 - d).toFixed(1));
  });

  /* 4. Rampa de 45° com atrito, polia no alto e bloco pendurado: A desce a rampa e B sobe */
  window.QuarksAnimacoes["apl-rampa"] = (function () {
    var TP = [360, 100], u = [-Math.SQRT1_2, Math.SQRT1_2], n = [-Math.SQRT1_2, -Math.SQRT1_2], H = 32, R = 22;
    function pt(d, off) { return [TP[0] + d * u[0] + off * n[0], TP[1] + d * u[1] + off * n[1]]; }
    var L = pt(-44, H), CP = [L[0] - R * n[0], L[1] - R * n[1]];
    return cena(560, 470, function (svg) {
      el("path", { d: "M30 430 L360 100 L360 430 Z", fill: LILAS, stroke: CARVAO, "stroke-width": "4", "stroke-linejoin": "round" }, svg);
      for (var k = 20; k < 460; k += 26) { var a = pt(k, 0), b = pt(k + 12, -12); el("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: RISCO, "stroke-width": "2.5" }, svg); }
      el("path", { d: "M110 430 A80 80 0 0 0 86.6 373.4", fill: "none", stroke: CARVAO, "stroke-width": "3" }, svg);
      txt(svg, 122, 408, "45°", { "font-size": "22" });
      txt(svg, 250, 410, "μ = 0,2", { fill: CINZA, "font-size": "22" });
      el("line", { x1: 360, y1: 100, x2: CP[0], y2: CP[1], stroke: CARVAO, "stroke-width": "6", "stroke-linecap": "round" }, svg);
      var movel = el("g", {}, svg), e = { movel: movel };
      e.fioA = el("line", { x2: L[0], y2: L[1], stroke: CARVAO, "stroke-width": "3" }, movel);
      e.fioB = el("line", { x1: CP[0] + R, x2: CP[0] + R, y1: CP[1], stroke: CARVAO, "stroke-width": "3" }, movel);
      el("circle", { cx: CP[0], cy: CP[1], r: R, fill: "#fff", stroke: DF, "stroke-width": "5" }, svg);
      el("circle", { cx: CP[0], cy: CP[1], r: 4, fill: DF }, svg);
      e.A = el("g", {}, movel);
      var gA = el("g", { transform: "rotate(-45)" }, e.A);
      el("rect", { x: -50, y: -H, width: 100, height: 2 * H, rx: 10, fill: ROXO }, gA);
      txt(gA, 0, -4, "A", { "text-anchor": "middle", fill: "#fff", "font-size": "24" });
      txt(gA, 0, 22, "10 kg", { "text-anchor": "middle", fill: "#fff", "font-size": "19", "font-weight": "700" });
      seta(gA, 40, -H - 18, -40, -H - 18, DF, 5); txt(gA, -52, -H - 10, "a", { "text-anchor": "end", fill: DF });
      seta(gA, -36, H + 16, 40, H + 16, ATR, 5); txt(gA, 0, H + 44, "Fat", { "text-anchor": "middle", fill: ATR, "font-size": "20" });
      e.B = el("g", {}, movel);
      bloco(e.B, CP[0] + R - 25, 250, 50, 56, ROXO2, "B", "3 kg");
      seta(e.B, CP[0] + R + 46, 306, CP[0] + R + 46, 240, DF, 5); txt(e.B, CP[0] + R + 58, 284, "a", { fill: DF });
      return e;
    }, function (e, s) {
      var d = 130 + s * 130, c = pt(d, H), at = pt(d - 50, H);
      e.A.setAttribute("transform", "translate(" + c[0].toFixed(1) + " " + c[1].toFixed(1) + ")");
      e.fioA.setAttribute("x1", at[0].toFixed(1)); e.fioA.setAttribute("y1", at[1].toFixed(1));
      e.B.setAttribute("transform", "translate(0 " + (-s * 130).toFixed(1) + ")");
      e.fioB.setAttribute("y2", (250 - s * 130).toFixed(1));
    });
  })();

  /* 5. Duas etapas: a caixa da garagem parte do repouso com a = 2 m/s² e anda 4 m (relógio, distância e velocidade) */
  window.QuarksAnimacoes["apl-caixa"] = cena(520, 340, function (svg) {
    piso(svg, 10, 510, 250);
    var X0 = 120, PX = 75;
    for (var k = 0; k <= 4; k++) {
      el("line", { x1: X0 + k * PX, y1: 236, x2: X0 + k * PX, y2: 264, stroke: D, "stroke-width": "3" }, svg);
      txt(svg, X0 + k * PX, 318, k + " m", { "text-anchor": "middle", fill: CINZA, "font-size": "20", "font-weight": "700" });
    }
    var e = {};
    e.t = txt(svg, 10, 30, "", { "font-size": "26", fill: "#3F2FA0", style: "font-variant-numeric:tabular-nums" });
    e.s = txt(svg, 10, 64, "", { "font-size": "26", fill: "#3F2FA0", style: "font-variant-numeric:tabular-nums" });
    e.v = txt(svg, 10, 98, "", { "font-size": "26", fill: DF, style: "font-variant-numeric:tabular-nums" });
    e.kmh = txt(svg, 10, 132, "= 14,4 km/h", { "font-size": "26", fill: DF, opacity: "0" });
    var movel = el("g", {}, svg); e.movel = movel;
    e.g = el("g", {}, movel);
    bloco(e.g, 40, 170, 80, 80, ROXO, "caixa", "30 kg");
    seta(e.g, 124, 200, 196, 200, CARVAO, 6); txt(e.g, 160, 186, "F", { "text-anchor": "middle" });
    seta(e.g, 96, 280, 46, 280, ATR, 5);
    return e;
  }, function (e, s, t) {
    var tr = t / 2, ds = tr * tr, v = 2 * tr;   // 1 s de tela = 0,5 s do movimento; a = 2 m/s²: Δs = t², v = 2t
    e.g.setAttribute("transform", "translate(" + (ds * 75).toFixed(1) + " 0)");
    e.t.textContent = "t = " + fmt(tr, 1) + " s";
    e.s.textContent = "Δs = " + fmt(ds, 1) + " m";
    e.v.textContent = "v = " + fmt(v, 1) + " m/s";
    e.kmh.setAttribute("opacity", tr >= 2 - 1e-6 ? "1" : "0");
  }, 4, 2);

  document.addEventListener("DOMContentLoaded", function () {
    ["apl-encostados", "apl-mesa", "apl-atwood", "apl-rampa", "apl-caixa"].forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
