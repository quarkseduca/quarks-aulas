/* Animações das aulas de Movimento uniforme (Física, PISM I). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

/* Duas pistas: em cima, MU a 20 m/s (marcas sempre a 20 m); embaixo, acelerando (a = 8 m/s²).
   As duas chegam aos 100 m em 5 s, mas só a de cima anda distâncias iguais em tempos iguais. */
window.QuarksAnimacoes["mu-pistas"] = (function () {
  var NS = "http://www.w3.org/2000/svg";
  var X0 = 150, PX = 14.5, DUR = 5, SEG_REAL = 1.25; // 1 s da simulação = 1,25 s na tela
  var pistas = [
    { y: 120, pos: function (t) { return 20 * t; }, cor: "var(--d)", corTexto: "var(--d-forte)", nome: "Velocidade constante: 20 m/s" },
    { y: 360, pos: function (t) { return 4 * t * t; }, cor: "#9C93C4", corTexto: "#6E6694", nome: "Velocidade aumentando" }
  ];

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function carro(pai, cor) {
    var g = el("g", {}, pai);
    el("rect", { x: -96, y: -52, width: 96, height: 34, rx: 14, fill: cor }, g);
    el("path", { d: "M-78 -52 Q-70 -76 -48 -76 L-34 -76 Q-18 -76 -12 -52 Z", fill: cor }, g);
    el("path", { d: "M-68 -54 Q-63 -70 -50 -70 L-44 -70 L-44 -54 Z M-38 -54 L-38 -70 L-34 -70 Q-24 -70 -20 -54 Z", fill: "#fff", opacity: ".85" }, g);
    el("circle", { cx: -74, cy: -16, r: 12, fill: "#292B2C" }, g);
    el("circle", { cx: -22, cy: -16, r: 12, fill: "#292B2C" }, g);
    el("circle", { cx: -74, cy: -16, r: 4.5, fill: "#fff" }, g);
    el("circle", { cx: -22, cy: -16, r: 4.5, fill: "#fff" }, g);
    return g;
  }

  function monta(box) {
    box.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 1760 520", width: "1760", height: "520", style: "overflow:visible;font-family:Figtree,'Segoe UI',sans-serif" }, box);
    var relogio = txt(svg, 1740, 36, "t = 0 s", { "text-anchor": "end", "font-size": "44", "font-weight": "800", fill: "#3F2FA0", style: "font-variant-numeric:tabular-nums" });
    var estado = { svg: svg, relogio: relogio, linhas: [] };
    pistas.forEach(function (p) {
      var g = el("g", {}, svg);
      txt(g, X0 - 60, p.y - 92, p.nome, { "font-size": "30", "font-weight": "700", fill: p.corTexto });
      el("line", { x1: X0 - 60, y1: p.y, x2: X0 + 100 * PX + 40, y2: p.y, stroke: "#DCD6F3", "stroke-width": "8", "stroke-linecap": "round" }, g);
      var marcas = el("g", {}, g);
      var c = carro(g, p.cor);
      estado.linhas.push({ p: p, marcas: marcas, carro: c, feitas: 0 });
    });
    desenha(estado, 0);
    return estado;
  }

  function marca(L, t) {
    var x = X0 + L.p.pos(t) * PX, y = L.p.y;
    el("line", { x1: x, y1: y - 18, x2: x, y2: y + 18, stroke: L.p.cor, "stroke-width": "5", "stroke-linecap": "round" }, L.marcas);
    txt(L.marcas, x, y + 50, t + " s", { "text-anchor": "middle", "font-size": "28", "font-weight": "700", fill: "#5E5A70" });
    if (t > 0) {
      var xa = X0 + L.p.pos(t - 1) * PX, d = L.p.pos(t) - L.p.pos(t - 1);
      var g = el("g", { opacity: "0" }, L.marcas);
      el("path", { d: "M" + (xa + 6) + " " + (y + 66) + " L" + (x - 6) + " " + (y + 66), stroke: L.p.cor, "stroke-width": "3", fill: "none" }, g);
      txt(g, (xa + x) / 2, y + 100, d + " m", { "text-anchor": "middle", "font-size": "28", "font-weight": "800", fill: L.p.corTexto });
      requestAnimationFrame(function () { g.style.transition = "opacity .5s"; g.setAttribute("opacity", "1"); });
    }
  }

  function desenha(e, t) {
    e.relogio.textContent = "t = " + Math.floor(t + 1e-6) + " s";
    e.linhas.forEach(function (L) {
      while (L.feitas <= Math.floor(t + 1e-6) && L.feitas <= DUR) { marca(L, L.feitas); L.feitas++; }
      var x = X0 + L.p.pos(t) * PX;
      L.carro.setAttribute("transform", "translate(" + (x + 48) + " " + L.p.y + ")");
    });
  }

  return {
    roda: function (box, direto) {
      var e = box._estado = monta(box);
      var reduz = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (direto || reduz) { desenha(e, DUR); return; }
      var t0 = null;
      function quadro(agora) {
        if (box._estado !== e) return;
        if (t0 === null) t0 = agora;
        var t = Math.min(DUR, (agora - t0) / 1000 / SEG_REAL);
        desenha(e, t);
        if (t < DUR) requestAnimationFrame(quadro);
      }
      requestAnimationFrame(quadro);
    },
    zera: function (box) { box._estado = monta(box); },
    inicia: function (box) { box._estado = monta(box); }
  };
})();

document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll('[data-anima="mu-pistas"]').forEach(function (b) { window.QuarksAnimacoes["mu-pistas"].inicia(b); });
});

/* ---------- Partes 2 a 5 do Movimento uniforme (acrescentadas em 05/12/2026; as de cima ficam como estão) ---------- */
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function reduz() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function fmt(n, casas) { return n.toFixed(casas || 0).replace(".", ","); }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  /* desenha(estado, t) com t em segundos de tela; PAUSA > 0 repete depois de parar um pouco no fim */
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
          if (PAUSA && t > DUR + PAUSA) { t0 = agora; t = 0; e = box._estado = monta(box); }
          desenha(e, Math.min(DUR, t));
          if (PAUSA || t < DUR) requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 0); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0); }
    };
  }
  function carrinho(pai, cor) {
    var g = el("g", {}, pai);
    el("rect", { x: -44, y: -40, width: 88, height: 30, rx: 12, fill: cor }, g);
    el("path", { d: "M-26 -40 Q-20 -60 0 -60 L10 -60 Q24 -60 28 -40 Z", fill: cor }, g);
    el("circle", { cx: -24, cy: -10, r: 10, fill: "#292B2C" }, g);
    el("circle", { cx: 24, cy: -10, r: 10, fill: "#292B2C" }, g);
    return g;
  }
  function eixos(pai, x0, y0, w, h, nomeX, nomeY) {
    el("path", { d: "M" + x0 + " " + (y0 - h - 20) + " L" + x0 + " " + y0 + " L" + (x0 + w + 20) + " " + y0, fill: "none", stroke: "#292B2C", "stroke-width": 4, "stroke-linecap": "round" }, pai);
    el("path", { d: "M" + (x0 - 9) + " " + (y0 - h - 6) + " L" + x0 + " " + (y0 - h - 24) + " L" + (x0 + 9) + " " + (y0 - h - 6) + " M" + (x0 + w + 6) + " " + (y0 - 9) + " L" + (x0 + w + 24) + " " + y0 + " L" + (x0 + w + 6) + " " + (y0 + 9), fill: "none", stroke: "#292B2C", "stroke-width": 4, "stroke-linecap": "round", "stroke-linejoin": "round" }, pai);
    txt(pai, x0 + 16, y0 - h - 14, nomeY, { "font-size": 28, "font-weight": 800, fill: "#292B2C" });
    txt(pai, x0 + w + 36, y0 + 10, nomeX, { "font-size": 28, "font-weight": 800, fill: "#292B2C" });
  }

  /* Gráfico s × t nascendo do movimento: o carro anda de 20 m a 60 m em 5 s (v = 8 m/s) e o ponto desenha a reta. */
  window.QuarksAnimacoes["mu-grafico"] = (function () {
    var ESC = 1.2, TF = 5; // 1 s do movimento = 1,2 s de tela
    var RX0 = 120, RPX = 17, RY = 80;          // estrada: s = 0 em x = 120, 17 px por metro
    var GX0 = 620, GY0 = 540, GPT = 150, GPS = 4; // gráfico: 150 px por segundo, 4 px por metro
    function s(t) { return 20 + 8 * t; }
    function monta(box) {
      var svg = svgBase(box, 1760, 580);
      el("line", { x1: RX0 - 30, y1: RY, x2: RX0 + 80 * RPX + 30, y2: RY, stroke: "#DCD6F3", "stroke-width": 10, "stroke-linecap": "round" }, svg);
      [0, 20, 40, 60, 80].forEach(function (m) {
        el("line", { x1: RX0 + m * RPX, y1: RY - 12, x2: RX0 + m * RPX, y2: RY + 12, stroke: "#9C93C4", "stroke-width": 4 }, svg);
        txt(svg, RX0 + m * RPX, RY + 44, m + " m", { "text-anchor": "middle", "font-size": 24, "font-weight": 700, fill: "#5E5A70" });
      });
      var carro = carrinho(svg, "var(--d)");
      eixos(svg, GX0, GY0, 6 * GPT, 80 * GPS, "t (s)", "s (m)");
      var grade = el("g", { stroke: "#E4DEFB", "stroke-width": 2 }, svg);
      for (var i = 1; i <= 6; i++) el("line", { x1: GX0 + i * GPT, y1: GY0, x2: GX0 + i * GPT, y2: GY0 - 80 * GPS }, grade);
      [20, 40, 60, 80].forEach(function (m) { el("line", { x1: GX0, y1: GY0 - m * GPS, x2: GX0 + 6 * GPT, y2: GY0 - m * GPS }, grade); });
      for (i = 0; i <= 6; i++) txt(svg, GX0 + i * GPT, GY0 + 34, i, { "text-anchor": "middle", "font-size": 24, "font-weight": 700, fill: "#5E5A70" });
      [20, 40, 60, 80].forEach(function (m) { txt(svg, GX0 - 14, GY0 - m * GPS + 8, m, { "text-anchor": "end", "font-size": 24, "font-weight": 700, fill: "#5E5A70" }); });
      var guia = el("path", { d: "", fill: "none", stroke: "#8C7BEA", "stroke-width": 3, "stroke-dasharray": "8 8" }, svg);
      var reta = el("path", { d: "", fill: "none", stroke: "#6551D1", "stroke-width": 7, "stroke-linecap": "round" }, svg);
      var ponto = el("circle", { r: 12, fill: "#FFD10C", stroke: "#3F2FA0", "stroke-width": 4 }, svg);
      var rotulos = el("g", { "font-size": 28, "font-weight": 800, fill: "#3F2FA0" }, svg);
      var relogio = txt(svg, 1740, 300, "", { "text-anchor": "end", "font-size": 40, "font-weight": 800, fill: "#3F2FA0", style: "font-variant-numeric:tabular-nums" });
      var posicao = txt(svg, 1740, 352, "", { "text-anchor": "end", "font-size": 34, "font-weight": 800, fill: "var(--d-forte)", style: "font-variant-numeric:tabular-nums" });
      txt(rotulos, GX0 + 18, GY0 - 20 * GPS + 40, "(0; 20)");
      return { carro: carro, guia: guia, reta: reta, ponto: ponto, rotulos: rotulos, relogio: relogio, posicao: posicao, fim: false };
    }
    function desenha(e, tt) {
      var t = Math.min(TF, tt / ESC), x = GX0 + t * GPT, y = GY0 - s(t) * GPS;
      e.carro.setAttribute("transform", "translate(" + (RX0 + s(t) * RPX) + " " + (RY - 6) + ")");
      e.reta.setAttribute("d", "M" + GX0 + " " + (GY0 - 20 * GPS) + " L" + x + " " + y);
      e.guia.setAttribute("d", "M" + GX0 + " " + y + " L" + x + " " + y + " L" + x + " " + GY0);
      e.ponto.setAttribute("cx", x); e.ponto.setAttribute("cy", y);
      e.relogio.textContent = "t = " + fmt(t, 1) + " s";
      e.posicao.textContent = "s = " + fmt(s(t)) + " m";
      if (t >= TF && !e.fim) { e.fim = true; txt(e.rotulos, x + 20, y + 8, "(5; 60)"); }
    }
    return anima(monta, desenha, TF * ESC, 0);
  })();

  /* Encontro na ciclovia: Ana parte do marco 0 a 6 m/s; Davi parte do marco 300 m a 4 m/s, vindo contra ela.
     Embaixo, as retas do s × t de cada um se cruzam em (30 s; 180 m). */
  window.QuarksAnimacoes["mu-encontro"] = (function () {
    var ESC = 0.2, TF = 30; // 1 s do movimento = 0,2 s de tela (30 s em 6 s)
    var RX0 = 110, RPX = 4.6, RY = 80;
    var GX0 = 620, GY0 = 560, GPT = 26, GPS = 1.05;
    function sa(t) { return 6 * t; }
    function sb(t) { return 300 - 4 * t; }
    function ciclista(pai, cor, letra) {
      var g = el("g", {}, pai);
      el("circle", { cx: 0, cy: -22, r: 22, fill: cor, stroke: "#fff", "stroke-width": 4 }, g);
      txt(g, 0, -12, letra, { "text-anchor": "middle", "font-size": 26, "font-weight": 800, fill: "#fff" });
      return g;
    }
    function monta(box) {
      var svg = svgBase(box, 1760, 600);
      el("line", { x1: RX0 - 30, y1: RY, x2: RX0 + 300 * RPX + 30, y2: RY, stroke: "#DCD6F3", "stroke-width": 10, "stroke-linecap": "round" }, svg);
      [0, 60, 120, 180, 240, 300].forEach(function (m) {
        el("line", { x1: RX0 + m * RPX, y1: RY - 12, x2: RX0 + m * RPX, y2: RY + 12, stroke: "#9C93C4", "stroke-width": 4 }, svg);
        txt(svg, RX0 + m * RPX, RY + 44, m + " m", { "text-anchor": "middle", "font-size": 24, "font-weight": 700, fill: "#5E5A70" });
      });
      var A = ciclista(svg, "var(--d)", "A"), B = ciclista(svg, "#6551D1", "B");
      eixos(svg, GX0, GY0, 35 * GPT, 300 * GPS, "t (s)", "s (m)");
      var grade = el("g", { stroke: "#E4DEFB", "stroke-width": 2 }, svg);
      [10, 20, 30].forEach(function (t) { el("line", { x1: GX0 + t * GPT, y1: GY0, x2: GX0 + t * GPT, y2: GY0 - 300 * GPS }, grade); });
      [100, 200, 300].forEach(function (m) { el("line", { x1: GX0, y1: GY0 - m * GPS, x2: GX0 + 35 * GPT, y2: GY0 - m * GPS }, grade); });
      [0, 10, 20, 30].forEach(function (t) { txt(svg, GX0 + t * GPT, GY0 + 34, t, { "text-anchor": "middle", "font-size": 24, "font-weight": 700, fill: "#5E5A70" }); });
      [100, 200, 300].forEach(function (m) { txt(svg, GX0 - 14, GY0 - m * GPS + 8, m, { "text-anchor": "end", "font-size": 24, "font-weight": 700, fill: "#5E5A70" }); });
      var la = el("path", { d: "", fill: "none", stroke: "var(--d)", "stroke-width": 7, "stroke-linecap": "round" }, svg);
      var lb = el("path", { d: "", fill: "none", stroke: "#6551D1", "stroke-width": 7, "stroke-linecap": "round" }, svg);
      var fim = el("g", { opacity: 0 }, svg);
      el("path", { d: "M" + GX0 + " " + (GY0 - 180 * GPS) + " L" + (GX0 + 30 * GPT) + " " + (GY0 - 180 * GPS) + " L" + (GX0 + 30 * GPT) + " " + GY0, fill: "none", stroke: "#8C7BEA", "stroke-width": 3, "stroke-dasharray": "8 8" }, fim);
      el("circle", { cx: GX0 + 30 * GPT, cy: GY0 - 180 * GPS, r: 13, fill: "#FFD10C", stroke: "#3F2FA0", "stroke-width": 4 }, fim);
      txt(fim, GX0 + 30 * GPT + 24, GY0 - 180 * GPS - 18, "encontro: (30 s; 180 m)", { "font-size": 30, "font-weight": 800, fill: "#3F2FA0" });
      txt(fim, GX0 - 14, GY0 - 180 * GPS + 8, "180", { "text-anchor": "end", "font-size": 24, "font-weight": 800, fill: "#3F2FA0" });
      var relogio = txt(svg, 1740, 210, "", { "text-anchor": "end", "font-size": 40, "font-weight": 800, fill: "#3F2FA0", style: "font-variant-numeric:tabular-nums" });
      return { A: A, B: B, la: la, lb: lb, fim: fim, relogio: relogio };
    }
    function desenha(e, tt) {
      var t = Math.min(TF, tt / ESC);
      e.A.setAttribute("transform", "translate(" + (RX0 + sa(t) * RPX) + " " + RY + ")");
      e.B.setAttribute("transform", "translate(" + (RX0 + sb(t) * RPX) + " " + RY + ")");
      e.la.setAttribute("d", "M" + GX0 + " " + GY0 + " L" + (GX0 + t * GPT) + " " + (GY0 - sa(t) * GPS));
      e.lb.setAttribute("d", "M" + GX0 + " " + (GY0 - 300 * GPS) + " L" + (GX0 + t * GPT) + " " + (GY0 - sb(t) * GPS));
      e.relogio.textContent = "t = " + fmt(Math.floor(t + 1e-6)) + " s";
      e.fim.setAttribute("opacity", t >= TF ? 1 : 0);
    }
    return anima(monta, desenha, TF * ESC, 0);
  })();

  /* Ultrapassagem vista do caminhão: o caminhão (25 m, 20 m/s) fica parado na tela e o chão corre para trás;
     o ônibus (15 m, 30 m/s) avança só 10 m/s em relação a ele e precisa ganhar 15 + 25 = 40 m (4 s). */
  window.QuarksAnimacoes["mu-ultrapassa"] = (function () {
    var ESC = 1.5, TF = 4, PX = 14; // 1 s = 1,5 s de tela; 14 px por metro
    var TX = 760, TL = 25 * PX, BL = 15 * PX;
    function monta(box) {
      var svg = svgBase(box, 1760, 320);
      el("rect", { x: 0, y: 40, width: 1760, height: 230, rx: 20, fill: "#ECEAF4" }, svg);
      var faixas = [];
      for (var i = 0; i < 15; i++) faixas.push(el("rect", { x: i * 120, y: 151, width: 60, height: 8, rx: 4, fill: "#fff" }, svg));
      /* caminhão (faixa de baixo) */
      var cam = el("g", {}, svg);
      el("rect", { x: TX, y: 180, width: TL - 60, height: 70, rx: 8, fill: "#8C7BEA" }, cam);
      el("rect", { x: TX + TL - 56, y: 194, width: 56, height: 56, rx: 10, fill: "#6551D1" }, cam);
      el("circle", { cx: TX + 50, cy: 254, r: 14, fill: "#292B2C" }, cam); el("circle", { cx: TX + TL - 30, cy: 254, r: 14, fill: "#292B2C" }, cam);
      txt(cam, TX + (TL - 60) / 2, 224, "caminhão 25 m", { "text-anchor": "middle", "font-size": 24, "font-weight": 800, fill: "#fff" });
      /* ônibus (faixa de cima) */
      var bus = el("g", {}, svg);
      el("rect", { x: 0, y: 70, width: BL, height: 66, rx: 14, fill: "var(--d)" }, bus);
      for (i = 0; i < 4; i++) el("rect", { x: 14 + i * 48, y: 80, width: 36, height: 22, rx: 5, fill: "#E0F4F4" }, bus);
      el("circle", { cx: 36, cy: 138, r: 13, fill: "#292B2C" }, bus); el("circle", { cx: BL - 36, cy: 138, r: 13, fill: "#292B2C" }, bus);
      txt(bus, BL / 2, 128, "ônibus 15 m", { "text-anchor": "middle", "font-size": 22, "font-weight": 800, fill: "#fff" });
      var marcaIni = el("line", { x1: TX, y1: 50, x2: TX, y2: 262, stroke: "#E0A800", "stroke-width": 4, "stroke-dasharray": "10 8" }, svg);
      var marcaFim = el("line", { x1: TX + TL, y1: 50, x2: TX + TL, y2: 262, stroke: "#E0A800", "stroke-width": 4, "stroke-dasharray": "10 8" }, svg);
      var placar = txt(svg, 1740, 26, "", { "text-anchor": "end", "font-size": 30, "font-weight": 800, fill: "#3F2FA0", style: "font-variant-numeric:tabular-nums" });
      txt(svg, 20, 26, "Visto de dentro do caminhão", { "font-size": 30, "font-weight": 800, fill: "var(--d-forte)" });
      txt(svg, 20, 306, "o chão corre para trás a 20 m/s", { "font-size": 26, "font-weight": 700, fill: "#5E5A70" });
      return { faixas: faixas, bus: bus, placar: placar, marcaIni: marcaIni, marcaFim: marcaFim };
    }
    function desenha(e, tt) {
      var t = Math.min(TF, tt / ESC), rel = 10 * t; // metros ganhos em relação ao caminhão
      var frente = TX + rel * PX;
      e.bus.setAttribute("transform", "translate(" + (frente - BL) + " 0)");
      var off = 20 * t * PX; // o chão corre para trás a 20 m/s
      e.faixas.forEach(function (r, i) {
        var x = (((i * 120 - off) % 1800) + 1800) % 1800;
        r.setAttribute("x", x); r.setAttribute("display", x > 1700 ? "none" : "inline");
      });
      e.placar.textContent = "t = " + fmt(t, 1) + " s  ·  ganhou " + fmt(rel) + " m";
    }
    return anima(monta, desenha, TF * ESC, 2);
  })();

  /* Travessia do rio: o barco aponta para a outra margem (4 m/s em relação à água) e a correnteza (3 m/s) o arrasta.
     De A ele chega em C, 45 m rio abaixo; o tracejado mostra o relativo (A → B) e o arrastamento (B → C). */
  window.QuarksAnimacoes["mu-travessia"] = (function () {
    var ESC = 0.4, TF = 15, PX = 5; // 15 s em 6 s; 5 px por metro
    var AX = 170, AY = 440, L = 60 * PX;
    function seta(pai, x1, y1, x2, y2, cor) {
      var g = el("g", {}, pai);
      var ang = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(ang), s = Math.sin(ang);
      el("line", { x1: x1, y1: y1, x2: x2 - 14 * c, y2: y2 - 14 * s, stroke: cor, "stroke-width": 7, "stroke-linecap": "round" }, g);
      el("path", { d: "M" + x2 + " " + y2 + " L" + (x2 - 22 * c + 11 * s) + " " + (y2 - 22 * s - 11 * c) + " L" + (x2 - 22 * c - 11 * s) + " " + (y2 - 22 * s + 11 * c) + " Z", fill: cor }, g);
      return g;
    }
    function monta(box) {
      var svg = svgBase(box, 920, 560);
      el("rect", { x: 0, y: AY - L, width: 920, height: L, fill: "#E0F4F4" }, svg);
      el("line", { x1: 0, y1: AY - L, x2: 920, y2: AY - L, stroke: "#292B2C", "stroke-width": 6 }, svg);
      el("line", { x1: 0, y1: AY, x2: 920, y2: AY, stroke: "#292B2C", "stroke-width": 6 }, svg);
      var gOndas = el("g", { stroke: "#7CC4C5", "stroke-width": 4, fill: "none", "stroke-linecap": "round" }, svg), ondas = [];
      for (var i = 0; i < 10; i++) for (var j = 0; j < 4; j++) ondas.push({ x0: i * 90 + (j % 2) * 45, y: AY - L + 40 + j * 72, p: el("path", { d: "M0 0 q12 -10 24 0 t24 0" }, gOndas) });
      txt(svg, 900, AY - L + 34, "correnteza 3 m/s →", { "text-anchor": "end", "font-size": 26, "font-weight": 800, fill: "var(--d-forte)" });
      var guias = el("g", { opacity: 0 }, svg);
      el("line", { x1: AX, y1: AY, x2: AX, y2: AY - L, stroke: "var(--d)", "stroke-width": 4, "stroke-dasharray": "12 10" }, guias);
      el("line", { x1: AX, y1: AY - L, x2: AX + 45 * PX, y2: AY - L, stroke: "#E0A800", "stroke-width": 6, "stroke-dasharray": "12 10" }, guias);
      txt(guias, AX - 16, AY - L / 2, "60 m", { "text-anchor": "end", "font-size": 28, "font-weight": 800, fill: "var(--d-forte)" });
      txt(guias, AX + 45 * PX / 2, AY - L - 18, "45 m", { "text-anchor": "middle", "font-size": 28, "font-weight": 800, fill: "#8A6A00" });
      txt(guias, AX + 45 * PX / 2 + 50, AY - L / 2 + 40, "75 m", { "font-size": 28, "font-weight": 800, fill: "#3F2FA0" });
      var rastro = el("path", { d: "", fill: "none", stroke: "#6551D1", "stroke-width": 6, "stroke-linecap": "round" }, svg);
      [["A", AX, AY + 40], ["B", AX, AY - L - 18], ["C", AX + 45 * PX, AY - L - 52]].forEach(function (p) {
        el("circle", { cx: p[1], cy: p[0] === "A" ? AY : AY - L, r: 9, fill: "#292B2C" }, svg);
        txt(svg, p[1], p[2], p[0], { "text-anchor": "middle", "font-size": 30, "font-weight": 800, fill: "#292B2C" });
      });
      var barco = el("g", {}, svg);
      el("path", { d: "M0 -34 Q16 -10 14 22 L-14 22 Q-16 -10 0 -34 Z", fill: "#3F2FA0" }, barco);
      var vet = el("g", {}, barco);
      seta(vet, 0, 0, 0, -88, "var(--d)");
      seta(vet, 0, 0, 66, 0, "#E0A800");
      seta(vet, 0, 0, 66, -88, "#6551D1");
      txt(vet, -14, -70, "4", { "text-anchor": "end", "font-size": 26, "font-weight": 800, fill: "var(--d-forte)" });
      txt(vet, 50, 30, "3", { "font-size": 26, "font-weight": 800, fill: "#8A6A00" });
      txt(vet, 76, -84, "5 m/s", { "font-size": 26, "font-weight": 800, fill: "#3F2FA0" });
      var relogio = txt(svg, 900, 540, "", { "text-anchor": "end", "font-size": 34, "font-weight": 800, fill: "#3F2FA0", style: "font-variant-numeric:tabular-nums" });
      return { ondas: ondas, guias: guias, rastro: rastro, barco: barco, vet: vet, relogio: relogio };
    }
    function desenha(e, tt) {
      var t = Math.min(TF, tt / ESC);
      var x = AX + 3 * t * PX, y = AY - 4 * t * PX;
      e.barco.setAttribute("transform", "translate(" + x + " " + y + ")");
      e.vet.setAttribute("opacity", t < TF ? 1 : 0);
      e.rastro.setAttribute("d", "M" + AX + " " + AY + " L" + x + " " + y);
      var off = 3 * t * PX; // a água anda com a correnteza
      e.ondas.forEach(function (o) {
        var x = (o.x0 + off) % 900;
        o.p.setAttribute("transform", "translate(" + (x + 10) + " " + o.y + ")");
        o.p.setAttribute("display", x > 850 ? "none" : "inline");
      });
      e.guias.setAttribute("opacity", t >= TF ? 1 : 0);
      e.relogio.textContent = "t = " + fmt(Math.floor(t + 1e-6)) + " s";
    }
    return anima(monta, desenha, TF * ESC, 0);
  })();

  document.addEventListener("DOMContentLoaded", function () {
    ["mu-grafico", "mu-encontro", "mu-ultrapassa", "mu-travessia"].forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
