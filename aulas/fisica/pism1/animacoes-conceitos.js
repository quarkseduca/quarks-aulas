/* Animações das partes de Conceitos básicos da cinemática (Física, PISM I).
   Cada uma no formato window.QuarksAnimacoes[nome] = {inicia, roda, zera}: só roda na tela aberta,
   depois do clique indicado em data-anima-passo, e para no zera. Com prefers-reduced-motion, mostra a figura parada no fim. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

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

  /* Fábrica: monta(box) devolve o estado; desenha(estado, t) põe a figura no instante t (em segundos de tela).
     DUR é a duração do movimento; PAUSA, o tempo parado no fim antes de recomeçar (0 = toca uma vez só). */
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

  /* 1. Ônibus na Rio Branco: o ônibus anda; os dois passageiros vão junto; quem está no ponto fica parado. */
  function pessoa(pai, x, y, cor) {
    var g = el("g", { transform: "translate(" + x + " " + y + ")" }, pai);
    el("circle", { cx: 0, cy: -58, r: 13, fill: cor }, g);
    el("path", { d: "M-14 -40 Q0 -46 14 -40 L14 -6 L-14 -6 Z", fill: cor }, g);
    return g;
  }
  window.QuarksAnimacoes["cin-onibus"] = anima(function (box) {
    box.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 1760 300", width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
    el("line", { x1: 0, y1: 262, x2: 1760, y2: 262, stroke: "#DCD6F3", "stroke-width": 10, "stroke-linecap": "round" }, svg);
    /* ponto de ônibus e quem espera */
    el("rect", { x: 1200, y: 120, width: 10, height: 142, fill: "#9C93C4" }, svg);
    el("rect", { x: 1172, y: 104, width: 66, height: 34, rx: 10, fill: "#FFD10C" }, svg);
    pessoa(svg, 1270, 262, "#8C7BEA");
    txt(svg, 1270, 296, "no ponto", { "text-anchor": "middle", "font-size": 24, "font-weight": 800, fill: "#5E5A70" });
    var bus = el("g", {}, svg);
    el("rect", { x: 0, y: 92, width: 420, height: 150, rx: 26, fill: "var(--d)" }, bus);
    for (var i = 0; i < 5; i++) el("rect", { x: 26 + i * 76, y: 112, width: 60, height: 54, rx: 10, fill: "#E0F4F4" }, bus);
    pessoa(bus, 132, 168, "#3F2FA0");
    pessoa(bus, 208, 168, "#E0A800");
    txt(bus, 170, 82, "você e o colega", { "text-anchor": "middle", "font-size": 24, "font-weight": 800, fill: "var(--d-forte)" });
    el("circle", { cx: 90, cy: 246, r: 24, fill: "#292B2C" }, bus);
    el("circle", { cx: 330, cy: 246, r: 24, fill: "#292B2C" }, bus);
    return { bus: bus };
  }, function (e, t) {
    var x = 20 + 1300 * (t / 7);
    e.bus.setAttribute("transform", "translate(" + x + " 0)");
  }, 7, 1.5);

  /* 2. A lâmpada que cai no trem: à esquerda, vista de dentro (reta vertical); à direita, vista da plataforma (arco de parábola).
     Os pontos marcam a lâmpada em intervalos de tempo iguais. */
  window.QuarksAnimacoes["cin-trem"] = (function () {
    var QUEDA = 3.2, N = 8; // 3,2 s de tela para a queda; 8 intervalos iguais
    var H = 230, VX = 520 / QUEDA; // altura da queda (px) e avanço do trem por segundo de tela (px)
    function vagao(pai, x) {
      var g = el("g", { transform: "translate(" + x + " 0)" }, pai);
      el("rect", { x: 0, y: 60, width: 300, height: 290, rx: 24, fill: "#F7F5FE", stroke: "var(--d)", "stroke-width": 6 }, g);
      el("rect", { x: 110, y: 60, width: 80, height: 10, fill: "var(--d)" }, g);
      el("circle", { cx: 60, cy: 362, r: 18, fill: "#292B2C" }, g);
      el("circle", { cx: 240, cy: 362, r: 18, fill: "#292B2C" }, g);
      return g;
    }
    function monta(box) {
      box.innerHTML = "";
      var svg = el("svg", { viewBox: "0 0 1760 440", width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
      /* esquerda: dentro do trem */
      txt(svg, 20, 30, "Para o passageiro", { "font-size": 30, "font-weight": 800, fill: "var(--d-forte)" });
      vagao(svg, 120);
      var esq = el("g", {}, svg);
      var lampE = el("circle", { cx: 270, cy: 92, r: 14, fill: "#FFD10C", stroke: "#8A6A00", "stroke-width": 3 }, svg);
      /* direita: da plataforma */
      txt(svg, 700, 30, "Para quem está na plataforma", { "font-size": 30, "font-weight": 800, fill: "#3F2FA0" });
      el("line", { x1: 690, y1: 384, x2: 1740, y2: 384, stroke: "#C9C1EC", "stroke-width": 8, "stroke-linecap": "round" }, svg);
      var trem = vagao(svg, 700);
      var dir = el("g", {}, svg);
      var lampD = el("circle", { cx: 850, cy: 92, r: 14, fill: "#FFD10C", stroke: "#8A6A00", "stroke-width": 3 }, svg);
      return { esq: esq, dir: dir, lampE: lampE, lampD: lampD, trem: trem, feitos: 0 };
    }
    function pos(t) { var f = Math.min(1, t / QUEDA); return { y: 92 + H * f * f, x: VX * Math.min(t, QUEDA) }; }
    function desenha(e, t) {
      var p = pos(t);
      e.lampE.setAttribute("cy", p.y);
      e.lampD.setAttribute("cy", p.y);
      e.lampD.setAttribute("cx", 850 + p.x);
      e.trem.setAttribute("transform", "translate(" + (700 + p.x) + " 0)");
      while (e.feitos <= N && e.feitos * QUEDA / N <= t + 1e-6) {
        var q = pos(e.feitos * QUEDA / N);
        el("circle", { cx: 270, cy: q.y, r: 7, fill: "var(--d)" }, e.esq);
        el("circle", { cx: 850 + q.x, cy: q.y, r: 7, fill: "#6551D1" }, e.dir);
        e.feitos++;
      }
    }
    return anima(monta, desenha, QUEDA, 2.5);
  })();

  /* 3. Cicloide: a roda rola sem escorregar; o centro anda em linha reta e o ponto da borda desenha arcos.
     No quadro da direita, para o ciclista, o mesmo ponto só gira em círculo. */
  window.QuarksAnimacoes["cin-cicloide"] = (function () {
    var R = 62, X0 = 90, Y0 = 250, VOLTAS = 2, DUR = 9;
    function monta(box) {
      box.innerHTML = "";
      var svg = el("svg", { viewBox: "0 0 1180 330", width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
      txt(svg, 20, 34, "Vista do chão", { "font-size": 28, "font-weight": 800, fill: "#3F2FA0" });
      el("line", { x1: 20, y1: Y0 + R, x2: 1000, y2: Y0 + R, stroke: "#C9C1EC", "stroke-width": 8, "stroke-linecap": "round" }, svg);
      var centro = el("path", { d: "M" + X0 + " " + Y0, fill: "none", stroke: "#9C93C4", "stroke-width": 4, "stroke-dasharray": "10 10" }, svg);
      var rastro = el("path", { d: "", fill: "none", stroke: "#FFD10C", "stroke-width": 7, "stroke-linecap": "round" }, svg);
      var roda = el("g", {}, svg);
      el("circle", { cx: 0, cy: 0, r: R, fill: "none", stroke: "#292B2C", "stroke-width": 10 }, roda);
      var raios = el("g", {}, roda);
      for (var i = 0; i < 6; i++) el("line", { x1: 0, y1: 0, x2: R * Math.cos(i * Math.PI / 3), y2: R * Math.sin(i * Math.PI / 3), stroke: "#9C93C4", "stroke-width": 3 }, raios);
      el("circle", { cx: 0, cy: 0, r: 8, fill: "var(--d)" }, roda);
      var ponto = el("circle", { cx: 0, cy: R, r: 11, fill: "#E0A800", stroke: "#fff", "stroke-width": 3 }, roda);
      /* quadro do ciclista */
      txt(svg, 1040, 34, "Para o ciclista", { "font-size": 28, "font-weight": 800, fill: "var(--d-forte)", "text-anchor": "middle" });
      el("circle", { cx: 1040, cy: Y0 - 40, r: R, fill: "none", stroke: "#292B2C", "stroke-width": 10 }, svg);
      el("circle", { cx: 1040, cy: Y0 - 40, r: R, fill: "none", stroke: "#FFD10C", "stroke-width": 5, "stroke-dasharray": "4 10", "stroke-linecap": "round" }, svg);
      el("circle", { cx: 1040, cy: Y0 - 40, r: 8, fill: "var(--d)" }, svg);
      var ponto2 = el("circle", { cx: 1040, cy: Y0 - 40 + R, r: 11, fill: "#E0A800", stroke: "#fff", "stroke-width": 3 }, svg);
      return { centro: centro, rastro: rastro, roda: roda, raios: raios, ponto2: ponto2, d: "" };
    }
    function desenha(e, t) {
      var ang = 2 * Math.PI * VOLTAS * (t / DUR); // ângulo girado
      var cx = X0 + R * ang;
      e.roda.setAttribute("transform", "translate(" + cx + " " + Y0 + ") rotate(" + (ang * 180 / Math.PI) + ")");
      e.centro.setAttribute("d", "M" + X0 + " " + Y0 + " L" + cx + " " + Y0);
      var d = "";
      for (var a = 0; a <= ang + 1e-9; a += 0.05) d += (d ? " L" : "M") + (X0 + R * a - R * Math.sin(a)).toFixed(1) + " " + (Y0 + R * Math.cos(a)).toFixed(1);
      e.rastro.setAttribute("d", d);
      e.ponto2.setAttribute("cx", 1040 - R * Math.sin(ang));
      e.ponto2.setAttribute("cy", Y0 - 40 + R * Math.cos(ang));
    }
    return anima(monta, desenha, DUR, 2.5);
  })();

  /* 4. Ida e volta na estrada: o carro vai do km 20 ao km 80 e volta ao km 50.
     Os contadores mostram a posição, a distância percorrida (só cresce) e o deslocamento. */
  window.QuarksAnimacoes["cin-ida-volta"] = (function () {
    var X0 = 80, PX = 16, Y = 150, T1 = 4, T2 = 2; // km 0 em x = 80; 16 px por km
    function km(t) { return t <= T1 ? 20 + 60 * t / T1 : 80 - 30 * (t - T1) / T2; }
    function monta(box) {
      box.innerHTML = "";
      var svg = el("svg", { viewBox: "0 0 1760 250", width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
      el("line", { x1: 40, y1: Y, x2: X0 + 100 * PX + 20, y2: Y, stroke: "#DCD6F3", "stroke-width": 12, "stroke-linecap": "round" }, svg);
      [0, 20, 50, 80, 100].forEach(function (k) {
        var x = X0 + k * PX;
        el("line", { x1: x, y1: Y - 14, x2: x, y2: Y + 14, stroke: "#9C93C4", "stroke-width": 4 }, svg);
        txt(svg, x, Y + 50, "km " + k, { "text-anchor": "middle", "font-size": 28, "font-weight": 800, fill: k === 20 || k === 50 ? "var(--d-forte)" : "#5E5A70" });
      });
      var rastro = el("path", { d: "", fill: "none", stroke: "#FFD10C", "stroke-width": 7, "stroke-linecap": "round", "stroke-linejoin": "round" }, svg);
      var carro = el("g", {}, svg);
      el("rect", { x: -44, y: -40, width: 88, height: 30, rx: 12, fill: "var(--d)" }, carro);
      el("path", { d: "M-26 -40 Q-20 -60 0 -60 L10 -60 Q24 -60 28 -40 Z", fill: "var(--d)" }, carro);
      el("circle", { cx: -24, cy: -10, r: 10, fill: "#292B2C" }, carro);
      el("circle", { cx: 24, cy: -10, r: 10, fill: "#292B2C" }, carro);
      var cont = el("g", { "font-size": 32, "font-weight": 800 }, svg);
      var a = txt(cont, 1740, 34, "", { "text-anchor": "end", fill: "#3F2FA0" });
      return { rastro: rastro, carro: carro, cont: a };
    }
    function desenha(e, t) {
      var k = km(t), d = t <= T1 ? k - 20 : 60 + (80 - k);
      e.carro.setAttribute("transform", "translate(" + (X0 + k * PX) + " " + (Y - 4) + ")" + (t > T1 ? " scale(-1 1)" : ""));
      var pts = "M" + (X0 + 20 * PX) + " " + (Y - 70) + " L" + (X0 + Math.min(k, 80) * PX) + " " + (Y - 70);
      if (t > T1) pts += " L" + (X0 + 80 * PX) + " " + (Y - 82) + " L" + (X0 + k * PX) + " " + (Y - 82);
      e.rastro.setAttribute("d", t > 0 ? pts : "");
      e.cont.textContent = "posição: km " + fmt(k) + "   ·   distância percorrida: " + fmt(d) + " km   ·   Δs = " + fmt(k - 20) + " km";
    }
    return anima(monta, desenha, T1 + T2, 0);
  })();

  /* 5. Três movimentos da tabela horária (s em metros, t em segundos):
     s = 10 + 5t (progressivo), s = 20 − 5t (retrógrado) e s = 8 − 4t + t² (volta e depois avança). */
  window.QuarksAnimacoes["cin-tres-moveis"] = (function () {
    var X0 = 40, PX = 30, ESC = 1.6, TMAX = 3; // 0 a 25 m; 1 s do movimento = 1,6 s de tela
    var linhas = [
      { y: 90, f: function (t) { return 10 + 5 * t; }, nome: "s = 10 + 5t", cor: "var(--d)" },
      { y: 210, f: function (t) { return 20 - 5 * t; }, nome: "s = 20 − 5t", cor: "#6551D1" },
      { y: 330, f: function (t) { return 8 - 4 * t + t * t; }, nome: "s = 8 − 4t + t²", cor: "#E0A800" }
    ];
    function monta(box) {
      box.innerHTML = "";
      var svg = el("svg", { viewBox: "0 0 860 380", width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
      var relogio = txt(svg, 850, 30, "t = 0 s", { "text-anchor": "end", "font-size": 34, "font-weight": 800, fill: "#3F2FA0", style: "font-variant-numeric:tabular-nums" });
      var L = linhas.map(function (l) {
        var g = el("g", {}, svg);
        txt(g, X0, l.y - 34, l.nome, { "font-size": 28, "font-weight": 800, fill: l.cor === "#E0A800" ? "#8A6A00" : l.cor });
        el("line", { x1: X0 - 10, y1: l.y, x2: X0 + 25 * PX + 10, y2: l.y, stroke: "#DCD6F3", "stroke-width": 8, "stroke-linecap": "round" }, g);
        [0, 5, 10, 15, 20, 25].forEach(function (s) {
          el("line", { x1: X0 + s * PX, y1: l.y - 10, x2: X0 + s * PX, y2: l.y + 10, stroke: "#C9C1EC", "stroke-width": 3 }, g);
          txt(g, X0 + s * PX, l.y + 38, s, { "text-anchor": "middle", "font-size": 22, "font-weight": 700, fill: "#5E5A70" });
        });
        var marcas = el("g", {}, g);
        var p = el("circle", { cx: X0 + l.f(0) * PX, cy: l.y, r: 15, fill: l.cor, stroke: "#fff", "stroke-width": 4 }, g);
        return { l: l, p: p, marcas: marcas, feitas: 0 };
      });
      return { relogio: relogio, L: L };
    }
    function desenha(e, tt) {
      var t = tt / ESC;
      e.relogio.textContent = "t = " + fmt(Math.floor(t + 1e-6)) + " s";
      e.L.forEach(function (o) {
        while (o.feitas <= Math.floor(t + 1e-6) && o.feitas <= TMAX) {
          var x = X0 + o.l.f(o.feitas) * PX;
          el("circle", { cx: x, cy: o.l.y, r: 6, fill: o.l.cor, opacity: ".55" }, o.marcas);
          o.feitas++;
        }
        o.p.setAttribute("cx", X0 + o.l.f(t) * PX);
      });
    }
    return anima(monta, desenha, TMAX * ESC, 2);
  })();
})();

document.addEventListener("DOMContentLoaded", function () {
  ["cin-onibus", "cin-trem", "cin-cicloide", "cin-ida-volta", "cin-tres-moveis"].forEach(function (nome) {
    document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
  });
});
