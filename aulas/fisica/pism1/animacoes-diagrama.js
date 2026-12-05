/* Animações da parte "Diagrama de corpo livre" (Leis de Newton · Parte 3 de 4, Física, PISM I).
   Todas começam por "dg-". Formato do motor: window.QuarksAnimacoes[nome] = {inicia, roda, zera}.
   Cores das forças iguais às de animacoes-dinamica.js: peso roxo, normal verde-azulado, tração amarelo-escuro,
   força aplicada carvão; velocidade em lilás acinzentado (não é força). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { P: "#6551D1", N: "#0F8B8D", Ntxt: "#0B6B6D", T: "#C99700", Ttxt: "#8A6A00", Tc: "#E0A800", F: "#292B2C", v: "#9C93C4", txt: "#3F2FA0", cinza: "#5E5A70" };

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
  /* Texto com índice: base, índice (menor e mais baixo) e o resto. */
  function txtIndice(pai, x, y, base, ind, resto, at) {
    var t = el("text", Object.assign({ x: x, y: y }, at || {}), pai);
    var a = el("tspan", {}, t); a.textContent = base;
    var b = el("tspan", { "font-size": "0.7em", dy: "7" }, t); b.textContent = ind;
    var c = el("tspan", { dy: "-7" }, t); c.textContent = resto;
    return t;
  }
  function reduz() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }

  /* Seta que pode mudar de lugar e de tamanho a cada quadro. */
  function seta(pai, cor, larg) {
    larg = larg || 8;
    var g = el("g", {}, pai);
    var l = el("line", { stroke: cor, "stroke-width": larg, "stroke-linecap": "round" }, g);
    var p = el("path", { fill: cor }, g);
    return {
      g: g,
      poe: function (x1, y1, x2, y2) {
        var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy);
        if (L < 4) { g.setAttribute("display", "none"); return; }
        g.setAttribute("display", "inline");
        var c = dx / L, s = dy / L, h = Math.min(24, L * 0.6);
        l.setAttribute("x1", x1); l.setAttribute("y1", y1);
        l.setAttribute("x2", x2 - h * 0.35 * c); l.setAttribute("y2", y2 - h * 0.35 * s);
        p.setAttribute("d", "M" + x2 + " " + y2 + " L" + (x2 - h * c + h * 0.58 * s) + " " + (y2 - h * s - h * 0.58 * c) + " L" + (x2 - h * c - h * 0.58 * s) + " " + (y2 - h * s + h * 0.58 * c) + " Z");
      }
    };
  }

  /* Uma passada de DUR segundos; com PAUSA > 0, recomeça depois de parar um pouco no fim. */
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
  /* Laço sem fim (o desenho cuida do ciclo); parado num quadro representativo se o movimento estiver reduzido. */
  function laco(monta, desenha, QUADRO_PARADO) {
    return {
      roda: function (box) {
        var e = box._estado = monta(box);
        if (reduz()) { desenha(e, QUADRO_PARADO); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          desenha(e, (agora - t0) / 1000);
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, QUADRO_PARADO); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, QUADRO_PARADO); }
    };
  }

  function pessoa(pai, cor) {
    var g = el("g", {}, pai);
    el("circle", { cx: 0, cy: -118, r: 17, fill: cor }, g);
    el("rect", { x: -16, y: -98, width: 32, height: 56, rx: 14, fill: cor }, g);
    el("rect", { x: -14, y: -50, width: 11, height: 50, rx: 5, fill: cor }, g);
    el("rect", { x: 3, y: -50, width: 11, height: 50, rx: 5, fill: cor }, g);
    return g;
  }

  /* 1. Isolar o corpo: a caixa puxada pelo fio sai da cena e vai para o quadro "corpo isolado";
     depois chegam as forças, uma de cada vez, e na cena acende quem faz cada uma (Terra, chão, fio). */
  window.QuarksAnimacoes["dg-isola"] = (function () {
    var DUR = 6.4, PAUSA = 3.5;
    var CX0 = 260, CY0 = 225, CX1 = 1340, CY1 = 150;
    function monta(box) {
      var svg = svgBase(box, 1760, 310);
      el("rect", { x: 1040, y: -6, width: 600, height: 322, rx: 30, fill: "#F6F4FF", stroke: "#C9C0F0", "stroke-width": 3, "stroke-dasharray": "12 10" }, svg);
      txt(svg, 1064, 26, "corpo isolado", { "font-size": 24, "font-weight": 800, fill: COR.cinza });
      el("line", { x1: 20, y1: 280, x2: 800, y2: 280, stroke: "#292B2C", "stroke-width": 5, "stroke-linecap": "round" }, svg);
      var terra = txt(svg, 560, 316, "Terra (puxa de longe)", { "font-size": 24, "font-weight": 800, fill: COR.cinza });
      var fantasma = el("rect", { x: 175, y: 170, width: 170, height: 110, rx: 14, fill: "none", stroke: "#8C7BEA", "stroke-width": 4, "stroke-dasharray": "10 8", opacity: 0 }, svg);
      el("line", { x1: 345, y1: 225, x2: 612, y2: 225, stroke: COR.cinza, "stroke-width": 5, "stroke-linecap": "round" }, svg);
      var cordaLuz = el("line", { x1: 345, y1: 225, x2: 612, y2: 225, stroke: COR.T, "stroke-width": 10, "stroke-linecap": "round", opacity: 0 }, svg);
      var chaoLuz = el("line", { x1: 175, y1: 280, x2: 345, y2: 280, stroke: COR.N, "stroke-width": 11, "stroke-linecap": "round", opacity: 0 }, svg);
      var gente = pessoa(svg, "#292B2C"); gente.setAttribute("transform", "translate(650 280) rotate(8)");
      el("line", { x1: 660, y1: 194, x2: 614, y2: 225, stroke: "#292B2C", "stroke-width": 10, "stroke-linecap": "round" }, svg);
      var caixa = el("g", {}, svg);
      el("rect", { x: -85, y: -55, width: 170, height: 110, rx: 14, fill: "#6551D1" }, caixa);
      el("rect", { x: -85, y: -55, width: 170, height: 16, rx: 8, fill: "#8C7BEA" }, caixa);
      var sP = seta(svg, COR.P), sN = seta(svg, COR.N), sT = seta(svg, COR.T);
      var rP = txt(svg, CX1 + 20, CY1 + 140, "P · Terra", { "font-size": 30, "font-weight": 800, fill: COR.P, opacity: 0 });
      var rN = txt(svg, CX1 + 20, CY1 - 112, "N · chão", { "font-size": 30, "font-weight": 800, fill: COR.Ntxt, opacity: 0 });
      var rT = txt(svg, CX1 + 175, CY1 - 24, "T · fio", { "text-anchor": "end", "font-size": 30, "font-weight": 800, fill: COR.Ttxt, opacity: 0 });
      return { terra: terra, fantasma: fantasma, cordaLuz: cordaLuz, chaoLuz: chaoLuz, caixa: caixa, sP: sP, sN: sN, sT: sT, rP: rP, rN: rN, rT: rT };
    }
    function desenha(e, t) {
      var u = suave((t - 0.8) / 1.4);
      var x = CX0 + (CX1 - CX0) * u, y = CY0 + (CY1 - CY0) * u, k = 1 - 0.24 * u;
      e.caixa.setAttribute("transform", "translate(" + x + " " + y + ") scale(" + k + ")");
      e.fantasma.setAttribute("opacity", Math.min(1, u * 2));
      var fP = suave((t - 2.5) / 0.8), fN = suave((t - 3.5) / 0.8), fT = suave((t - 4.5) / 0.8);
      e.sP.poe(CX1, CY1, CX1, CY1 + 140 * fP);
      e.sN.poe(CX1, CY1, CX1, CY1 - 140 * fN);
      e.sT.poe(CX1, CY1, CX1 + 175 * fT, CY1);
      e.rP.setAttribute("opacity", fP); e.rN.setAttribute("opacity", fN); e.rT.setAttribute("opacity", fT);
      e.terra.setAttribute("fill", fP > 0.5 ? COR.P : COR.cinza);
      e.chaoLuz.setAttribute("opacity", fN);
      e.cordaLuz.setAttribute("opacity", fT);
    }
    return anima(monta, desenha, DUR, PAUSA);
  })();

  /* 2. A bola lançada para cima: a velocidade muda de tamanho e de sentido, a força (só o peso) não muda.
     Não aparece nenhuma "força do movimento". Na pausa no chão as setas somem (lá haveria a normal da mão). */
  window.QuarksAnimacoes["dg-bola"] = (function () {
    var H = 250, TS = 1.9, ESPERA = 1.0, CICLO = 2 * TS + ESPERA;
    var G = 2 * H / (TS * TS), V0 = G * TS;
    var X = 300, Y0 = 340, ESC_V = 0.33;
    function monta(box) {
      var svg = svgBase(box, 760, 460);
      el("line", { x1: 80, y1: 370, x2: 560, y2: 370, stroke: "#292B2C", "stroke-width": 5, "stroke-linecap": "round" }, svg);
      el("line", { x1: 150, y1: Y0 - H, x2: 470, y2: Y0 - H, stroke: "#C9C0F0", "stroke-width": 3, "stroke-dasharray": "10 10" }, svg);
      txt(svg, 476, Y0 - H + 8, "topo", { "font-size": 22, "font-weight": 700, fill: COR.cinza });
      var sV = seta(svg, COR.v, 7);
      var rV = txt(svg, 0, 0, "v", { "text-anchor": "end", "font-size": 30, "font-weight": 800, "font-style": "italic", fill: COR.v });
      var bola = el("g", {}, svg);
      el("circle", { cx: 0, cy: 0, r: 26, fill: "#FFD10C", stroke: "#C99700", "stroke-width": 3 }, bola);
      el("path", { d: "M-24 -8 Q0 4 24 -8 M-10 -24 Q-2 0 -14 22 M12 -23 Q20 0 6 25", fill: "none", stroke: "#C99700", "stroke-width": 2.5 }, bola);
      var sP = seta(svg, COR.P, 8);
      var rP = txt(svg, 0, 0, "P", { "font-size": 30, "font-weight": 800, fill: COR.P });
      var placa = txt(svg, 740, 40, "", { "text-anchor": "end", "font-size": 30, "font-weight": 800, fill: COR.txt });
      txt(svg, 740, 440, "Força só para baixo: ninguém empurra a bola", { "text-anchor": "end", "font-size": 22, "font-weight": 700, fill: COR.cinza });
      return { bola: bola, sP: sP, rP: rP, sV: sV, rV: rV, placa: placa };
    }
    function desenha(e, tt) {
      var t = tt % CICLO, voo = t < 2 * TS;
      var s = voo ? V0 * t - G * t * t / 2 : 0, v = voo ? V0 - G * t : 0;
      var y = Y0 - s;
      e.bola.setAttribute("transform", "translate(" + X + " " + y + ")");
      if (voo) {
        e.sP.poe(X, y, X, y + 110); e.rP.setAttribute("x", X + 22); e.rP.setAttribute("y", y + 104); e.rP.setAttribute("display", "inline");
        e.sV.poe(X - 70, y, X - 70, y - v * ESC_V);
        var vy = Math.abs(v * ESC_V) > 20 ? y - v * ESC_V / 2 + 10 : y + 10;
        e.rV.setAttribute("x", X - 90); e.rV.setAttribute("y", vy); e.rV.setAttribute("display", Math.abs(v) > 0.12 * V0 ? "inline" : "none");
        e.placa.textContent = Math.abs(v) < 0.12 * V0 ? "No topo: v = 0, mas a força continua: P" : (v > 0 ? "Subindo: v para cima, força para baixo" : "Descendo: v e força para baixo");
      } else {
        e.sP.poe(0, 0, 0, 0); e.sV.poe(0, 0, 0, 0); e.rP.setAttribute("display", "none"); e.rV.setAttribute("display", "none");
        e.placa.textContent = "Lançando de novo…";
      }
    }
    return laco(monta, desenha, 0.55);
  })();

  /* 3. Diagrama da caixa em escala (11 px por newton: P = 20 N, T = 10 N a 30°, N ainda desconhecida) e, ao lado,
     a tração ampliada (20 px por newton), que se divide em Tx, ao longo de x, e Ty, para cima, presa na ponta de Tx. */
  window.QuarksAnimacoes["dg-eixos"] = (function () {
    var DUR = 3.2, K = 11, CX = 200, CY = 195, K2 = 20, OX = 440, OY = 280;
    var C30 = Math.cos(Math.PI / 6);
    function monta(box) {
      var svg = svgBase(box, 760, 430);
      var ex = el("g", { stroke: "#B9B0E3", "stroke-width": 3 }, svg);
      el("line", { x1: 70, y1: CY, x2: 350, y2: CY }, ex);
      el("line", { x1: CX, y1: 425, x2: CX, y2: 10 }, ex);
      el("path", { d: "M338 " + (CY - 10) + " L356 " + CY + " L338 " + (CY + 10), fill: "none", stroke: "#B9B0E3", "stroke-width": 3 }, svg);
      txt(svg, 362, CY + 9, "x", { "font-size": 28, "font-weight": 800, "font-style": "italic", fill: COR.cinza });
      txt(svg, CX - 30, 30, "y", { "font-size": 28, "font-weight": 800, "font-style": "italic", fill: COR.cinza });
      el("rect", { x: CX - 30, y: CY - 22, width: 60, height: 44, rx: 9, fill: "#6551D1" }, svg);
      seta(svg, COR.N).poe(CX, CY, CX, CY - 15 * K);
      txt(svg, CX + 18, CY - 15 * K + 14, "N = ?", { "font-size": 28, "font-weight": 800, fill: COR.Ntxt });
      seta(svg, COR.P).poe(CX, CY, CX, CY + 20 * K);
      txt(svg, CX + 18, CY + 20 * K - 4, "P = 20 N", { "font-size": 28, "font-weight": 800, fill: COR.P });
      seta(svg, COR.T).poe(CX, CY, CX + 10 * C30 * K, CY - 5 * K);
      txt(svg, CX + 10 * C30 * K + 6, CY - 5 * K - 12, "T", { "font-size": 28, "font-weight": 800, fill: COR.Ttxt });
      /* a tração ampliada */
      el("rect", { x: 400, y: 40, width: 350, height: 290, rx: 22, fill: "#FFFBEA", stroke: "#F5DD6B", "stroke-width": 3, "stroke-dasharray": "10 8" }, svg);
      txt(svg, 420, 72, "a tração, ampliada", { "font-size": 22, "font-weight": 800, fill: COR.Ttxt });
      el("line", { x1: OX, y1: OY, x2: 735, y2: OY, stroke: "#E8D9A0", "stroke-width": 3, "stroke-dasharray": "8 7" }, svg);
      var gT = el("g", {}, svg);
      seta(gT, COR.T).poe(OX, OY, OX + 10 * C30 * K2, OY - 5 * K2);
      txt(gT, OX + 60, OY - 112, "T = 10 N", { "font-size": 26, "font-weight": 800, fill: COR.Ttxt });
      el("path", { d: "M" + (OX + 60) + " " + OY + " A60 60 0 0 0 " + (OX + 60 * C30) + " " + (OY - 30), fill: "none", stroke: COR.cinza, "stroke-width": 3 }, gT);
      txt(gT, OX + 66, OY - 12, "30°", { "font-size": 22, "font-weight": 700, fill: COR.cinza });
      var proj = el("line", { x1: OX + 10 * C30 * K2, y1: OY - 5 * K2, x2: OX + 10 * C30 * K2, y2: OY, stroke: "#C9C0F0", "stroke-width": 3, "stroke-dasharray": "8 7", opacity: 0 }, svg);
      var sX = seta(svg, COR.Tc, 7), sY = seta(svg, COR.Tc, 7);
      var rX = txtIndice(svg, OX + 40, OY + 38, "T", "x", " = 8,7 N", { "font-size": 26, "font-weight": 800, fill: COR.Ttxt, opacity: 0 });
      var rY = txtIndice(svg, OX + 10 * C30 * K2 + 12, OY - 5 * K2 / 2 + 8, "T", "y", " = 5 N", { "font-size": 26, "font-weight": 800, fill: COR.Ttxt, opacity: 0 });
      return { gT: gT, proj: proj, sX: sX, sY: sY, rX: rX, rY: rY };
    }
    function desenha(e, t) {
      var a = suave(t / 0.7), fx = suave((t - 0.7) / 1.1), fy = suave((t - 1.9) / 1.1);
      var X = OX + 10 * C30 * K2;
      e.proj.setAttribute("opacity", a);
      e.sX.poe(OX, OY, OX + (X - OX) * fx, OY);
      e.sY.poe(X, OY, X, OY - 5 * K2 * fy);
      e.rX.setAttribute("opacity", fx); e.rY.setAttribute("opacity", fy);
      e.gT.setAttribute("opacity", 1 - 0.55 * fy);
    }
    return anima(monta, desenha, DUR, 0);
  })();

  document.addEventListener("DOMContentLoaded", function () {
    ["dg-isola", "dg-bola", "dg-eixos"].forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
