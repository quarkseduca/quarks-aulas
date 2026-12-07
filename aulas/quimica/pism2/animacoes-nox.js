/* Animações de Oxirredução e número de oxidação (Química, PISM II).
   Regra: só se movem na tela aberta e depois que a figura aparece (data-anima-passo); com
   prefers-reduced-motion, cada uma mostra direto o quadro final, parado.
   - nx-transfere: o sódio entrega o seu elétron de valência ao cloro; aparecem Na+ (oxidação) e Cl− (redução).
   - nx-ruptura: a ruptura imaginária do Nox. Os pares das ligações vão para o átomo mais eletronegativo
     (ou se dividem, em átomos iguais) e aparecem os Nox. data-mol: HCl, H2O, CO2, Cl2, CH4.
     (Base: qf-ruptura da Química do PISM I, copiada aqui com nome novo e gradientes próprios.)
   - nx-soma: a soma dos Nox. Fichas com o Nox de cada átomo entram, uma a uma, no total, que termina na carga q.
     data-itens='[["Cu","+2"],["S","+6"],...]', data-q="0". (Base: qf-soma do PISM I.)
   - nx-escala: na escala do Nox, o enxofre anda para a direita (oxidação: H2S, S, SO2, H2SO4) e volta (redução).
   - nx-lamina: a lâmina de zinco na solução azul de sulfato de cobre: o cobre se deposita, os íons Zn2+
     vão para a solução e o azul enfraquece. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "Figtree,'Segoe UI',sans-serif";
  var parado = function () { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; };
  function el(nome, at, pai) { var e = document.createElementNS(NS, nome); for (var k in at) e.setAttribute(k, at[k]); if (pai) pai.appendChild(e); return e; }
  function txt(pai, x, y, s, at) { var t = el("text", Object.assign({ x: x, y: y, "font-family": FONTE, "font-weight": 800, "text-anchor": "middle" }, at || {}), pai); t.textContent = s; return t; }
  function sorte(semente) { var s = semente || 7; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function suave(k) { return k < 0 ? 0 : k > 1 ? 1 : k * k * (3 - 2 * k); }
  var conta = 0;
  var COR = {
    H: ["#FFFFFF", "#B9B3D3", "#3F2FA0"], O: ["#FF8A7A", "#C8301F", "#fff"], Cl: ["#9BE8AE", "#22964A", "#fff"],
    C: ["#8A8A96", "#2E2E36", "#fff"], Na: ["#CBBFFF", "#5B45C9", "#fff"], S: ["#FFEB85", "#D1A800", "#4A3B00"],
    Zn: ["#E4E7EC", "#8E96A3", "#2E3440"], Cu: ["#F5B08A", "#B8582A", "#fff"]
  };
  function defs(svg) {
    var id = "nx" + (++conta), d = el("defs", {}, svg);
    Object.keys(COR).forEach(function (k) {
      var g = el("radialGradient", { id: id + k, cx: ".35", cy: ".3", r: ".8" }, d);
      el("stop", { offset: "0", "stop-color": COR[k][0] }, g); el("stop", { offset: "1", "stop-color": COR[k][1] }, g);
    });
    return id;
  }
  function laco(box, passo) {
    box._vez = (box._vez || 0) + 1;
    var vez = box._vez, antes = null;
    function quadro(agora) {
      if (box._vez !== vez) return;
      if (antes === null) antes = agora;
      var dt = Math.min(0.05, (agora - antes) / 1000); antes = agora;
      passo(dt);
      requestAnimationFrame(quadro);
    }
    requestAnimationFrame(quadro);
  }
  function anima(nome, def) {
    function monta(box) {
      var svg = el("svg", { viewBox: "0 0 " + def.vb[0] + " " + def.vb[1], width: "100%", height: "100%", "aria-hidden": "true", style: "display:block;overflow:visible" });
      var id = defs(svg);
      box.innerHTML = ""; box.appendChild(svg);
      box._S = def.monta(svg, box, id) || {};
      return box._S;
    }
    window.QuarksAnimacoes[nome] = {
      inicia: function (box) { monta(box); def.quadro(box._S, 0); },
      zera: function (box) { box._vez = (box._vez || 0) + 1; monta(box); def.quadro(box._S, 0); },
      roda: function (box) {
        var S = box._S || monta(box);
        if (parado()) { box._vez = (box._vez || 0) + 1; def.quadro(S, def.fim); return; }
        var t = 0;
        laco(box, function (dt) { t += dt; if (def.ciclo && t > def.ciclo) t -= def.ciclo; def.quadro(S, t); });
      }
    };
  }
  function pilula(pai, x, y, s, sinal) {
    var g = el("g", { opacity: 0 }, pai);
    var cor = sinal === "0" ? ["#EFEBFF", "#6551D1"] : sinal === "+" ? ["#FFE3DD", "#C63C28"] : ["#DDEBFA", "#1F6FB3"];
    var w = Math.max(68, s.length * 13 + 30);
    el("rect", { x: x - w / 2, y: y - 30, width: w, height: 40, rx: 20, fill: cor[0], stroke: cor[1], "stroke-width": 2.5 }, g);
    txt(g, x, y - 2, s, { "font-size": 24, fill: "#292B2C" });
    return g;
  }

  /* ================= nx-transfere ================= */
  anima("nx-transfere", {
    vb: [600, 300], fim: 8,
    monta: function (svg, box, id) {
      var gNa = el("g", {}, svg), gCl = el("g", {}, svg);
      var na = el("circle", { cx: 160, cy: 140, r: 62, fill: "url(#" + id + "Na)", stroke: "#5B45C9", "stroke-width": 2 }, gNa);
      txt(gNa, 160, 156, "Na", { "font-size": 44, fill: "#fff" });
      var cl = el("circle", { cx: 430, cy: 140, r: 70, fill: "url(#" + id + "Cl)", stroke: "#22964A", "stroke-width": 2 }, gCl);
      txt(gCl, 430, 156, "Cl", { "font-size": 46, fill: "#fff" });
      var setePontos = [];
      for (var i = 0; i < 7; i++) {
        var a = (40 + i * 40) * Math.PI / 180; // deixa a vaga em 180°
        setePontos.push(el("circle", { cx: 430 + Math.cos(a) * 82, cy: 140 + Math.sin(a) * 82, r: 7, fill: "#FFD10C", stroke: "#8A6A00", "stroke-width": 1.5 }, svg));
      }
      var e = el("circle", { r: 9, fill: "#FFD10C", stroke: "#8A6A00", "stroke-width": 2 }, svg);
      var rNa = pilula(svg, 160, 52, "Na⁺", "+"), rCl = pilula(svg, 430, 44, "Cl⁻", "−");
      var lNa = el("g", { opacity: 0 }, svg), lCl = el("g", { opacity: 0 }, svg);
      txt(lNa, 160, 252, "perdeu 1 e⁻", { "font-size": 22, fill: "#292B2C" }); txt(lNa, 160, 282, "oxidação", { "font-size": 24, fill: "#C63C28" });
      txt(lCl, 430, 252, "ganhou 1 e⁻", { "font-size": 22, fill: "#292B2C" }); txt(lCl, 430, 282, "redução", { "font-size": 24, fill: "#1F6FB3" });
      return { na: na, cl: cl, e: e, rNa: rNa, rCl: rCl, lNa: lNa, lCl: lCl, pts: setePontos };
    },
    quadro: function (S, t) {
      var k = suave((t - 1) / 2.2);
      var x0 = 232, x1 = 348, x = x0 + (x1 - x0) * k, y = 140 - Math.sin(Math.PI * k) * 70;
      var vib = k < 1 ? Math.sin(t * 7) * 1.5 * (1 - k) : 0;
      S.e.setAttribute("cx", (x + vib).toFixed(1)); S.e.setAttribute("cy", y.toFixed(1));
      S.na.setAttribute("r", (62 - 16 * k).toFixed(1)); S.cl.setAttribute("r", (70 + 6 * k).toFixed(1));
      var o = suave((t - 3.4) / .8).toFixed(2);
      [S.rNa, S.rCl, S.lNa, S.lCl].forEach(function (g) { g.setAttribute("opacity", o); });
      S.pts.forEach(function (p, i) { p.setAttribute("transform", "translate(" + (Math.sin(t * 2 + i) * 1.2).toFixed(1) + " 0)"); });
    }
  });

  /* ================= nx-ruptura ================= */
  (function () {
    var MOL = {
      HCl: { w: 480, h: 260, at: [["H", 150, 130, 34, "+1"], ["Cl", 320, 130, 52, "−1"]], lig: [[0, 1, 1, 1]] },
      H2O: { w: 480, h: 260, at: [["O", 240, 110, 48, "−2"], ["H", 120, 190, 32, "+1"], ["H", 360, 190, 32, "+1"]], lig: [[0, 1, 1, 0], [0, 2, 1, 0]] },
      CO2: { w: 480, h: 260, at: [["O", 85, 130, 44, "−2"], ["C", 240, 130, 42, "+4"], ["O", 395, 130, 44, "−2"]], lig: [[1, 0, 2, 1], [1, 2, 2, 1]] },
      Cl2: { w: 480, h: 260, at: [["Cl", 150, 130, 52, "0"], ["Cl", 330, 130, 52, "0"]], lig: [[0, 1, 1, -1]] },
      CH4: { w: 480, h: 260, at: [["C", 240, 130, 42, "−4"], ["H", 240, 35, 28, "+1"], ["H", 240, 225, 28, "+1"], ["H", 120, 130, 28, "+1"], ["H", 360, 130, 28, "+1"]], lig: [[0, 1, 1, 0], [0, 2, 1, 0], [0, 3, 1, 0], [0, 4, 1, 0]] }
    };
    var T1 = 1.4, T2 = 3.4, T3 = 4.2, CICLO = 10;
    function monta(box) {
      var m = MOL[box.dataset.mol || "HCl"];
      var svg = el("svg", { viewBox: "0 0 " + m.w + " " + m.h, width: "100%", height: "100%", "aria-hidden": "true", style: "display:block;overflow:visible" });
      var id = defs(svg);
      var lig = el("g", {}, svg), ats = el("g", {}, svg), els = el("g", {}, svg), cart = el("g", {}, svg);
      var S = { m: m, e: [], cart: [], t: 0 };
      m.lig.forEach(function (L) {
        var a = m.at[L[0]], b = m.at[L[1]], dx = b[1] - a[1], dy = b[2] - a[2], d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d, px = -uy, py = ux;
        var mx = (a[1] + b[1]) / 2, my = (a[2] + b[2]) / 2;
        el("line", { x1: a[1], y1: a[2], x2: b[1], y2: b[2], stroke: "#C9C0F0", "stroke-width": 6, "stroke-linecap": "round" }, lig);
        for (var k = 0; k < L[2]; k++) {
          var off = (k - (L[2] - 1) / 2) * 30;
          for (var s = -1; s <= 1; s += 2) {
            var x0 = mx + px * (off + s * 9), y0 = my + py * (off + s * 9), dono;
            if (L[3] === -1) dono = s < 0 ? a : b; else dono = m.at[L[3]];
            var outro = dono === a ? b : a, vx = outro[1] - dono[1], vy = outro[2] - dono[2], vd = Math.hypot(vx, vy);
            var x1 = dono[1] + vx / vd * (dono[3] + 12) + px * (off + s * 9) * .9, y1 = dono[2] + vy / vd * (dono[3] + 12) + py * (off + s * 9) * .9;
            var c = el("circle", { cx: x0, cy: y0, r: 7.5, fill: "#FFD10C", stroke: "#8A6A00", "stroke-width": 2 }, els);
            S.e.push({ c: c, x0: x0, y0: y0, x1: x1, y1: y1, f: S.e.length });
          }
        }
      });
      m.at.forEach(function (a) {
        el("circle", { cx: a[1], cy: a[2], r: a[3], fill: "url(#" + id + a[0] + ")", stroke: COR[a[0]][1], "stroke-width": 2 }, ats);
        txt(ats, a[1], a[2] + a[3] * .36, a[0], { "font-size": a[3] * .95, fill: COR[a[0]][2] });
        var y = a[2] - a[3] - 16;
        var b = pilula(cart, a[1], y + 6, a[4], a[4] === "0" ? "0" : a[4].charAt(0));
        S.cart.push(b);
      });
      box.innerHTML = ""; box.appendChild(svg); box._S = S;
      return S;
    }
    function quadro(S, t) {
      var k = suave((t - T1) / (T2 - T1));
      S.e.forEach(function (e) {
        var tremor = k < 1 ? Math.sin(t * 6 + e.f) * 1.5 * (1 - k) : 0;
        e.c.setAttribute("cx", (e.x0 + (e.x1 - e.x0) * k + tremor).toFixed(1));
        e.c.setAttribute("cy", (e.y0 + (e.y1 - e.y0) * k).toFixed(1));
      });
      var o = suave((t - T2) / (T3 - T2));
      S.cart.forEach(function (b) { b.setAttribute("opacity", o.toFixed(2)); });
    }
    window.QuarksAnimacoes["nx-ruptura"] = {
      inicia: function (box) { monta(box); quadro(box._S, 0); },
      zera: function (box) { box._vez = (box._vez || 0) + 1; monta(box); quadro(box._S, 0); },
      roda: function (box) {
        if (!box._S) monta(box);
        if (parado()) { box._vez = (box._vez || 0) + 1; quadro(box._S, T3); return; }
        var S = box._S; S.t = 0;
        laco(box, function (dt) { S.t += dt; if (S.t > CICLO) S.t = 0; quadro(S, S.t); });
      }
    };
  })();

  /* ================= nx-soma ================= */
  window.QuarksAnimacoes["nx-soma"] = (function () {
    function num(s) { return +String(s).replace("−", "-").replace("+", ""); }
    function sinal(v) { return v > 0 ? "+" + v : v < 0 ? "−" + (-v) : "0"; }
    function monta(box) {
      var itens = JSON.parse(box.dataset.itens || "[]"), q = num(box.dataset.q || "0");
      box.innerHTML = "";
      var linha = document.createElement("div"); linha.className = "nx-soma-linha"; box.appendChild(linha);
      var fichas = itens.map(function (it) {
        var f = document.createElement("div"); f.className = "nx-ficha";
        f.innerHTML = "<b>" + it[0] + "</b><span>" + it[1] + "</span>";
        linha.appendChild(f); return { el: f, v: num(it[1]) };
      });
      var tot = document.createElement("div"); tot.className = "nx-total";
      tot.innerHTML = "Σ Nox = <span>0</span>"; box.appendChild(tot);
      box._S = { fichas: fichas, tot: tot, q: q, t: 0 };
      return box._S;
    }
    function quadro(S, t) {
      var n = S.fichas.length, soma = 0, dt = 0.9;
      S.fichas.forEach(function (f, i) {
        var dentro = t > 0.6 + i * dt;
        f.el.classList.toggle("entrou", dentro);
        if (dentro) soma += f.v;
      });
      S.tot.querySelector("span").textContent = sinal(soma) + (t > 0.6 + n * dt ? (soma === S.q ? "  ✓" : "") : "");
      S.tot.classList.toggle("fecha", t > 0.6 + n * dt);
    }
    return {
      inicia: function (box) { monta(box); },
      zera: function (box) { box._vez = (box._vez || 0) + 1; monta(box); },
      roda: function (box) {
        if (!box._S) monta(box);
        var S = box._S;
        if (parado()) { box._vez = (box._vez || 0) + 1; quadro(S, 99); return; }
        var t = 0, fim = 0.6 + S.fichas.length * 0.9;
        laco(box, function (dt) { t += dt; quadro(S, Math.min(t, fim + 1)); });
      }
    };
  })();

  /* ================= nx-escala ================= */
  anima("nx-escala", {
    vb: [780, 260], fim: 6, ciclo: 14,
    monta: function (svg, box, id) {
      var X = function (n) { return 70 + (n + 2) * 80; };
      el("line", { x1: X(-2) - 30, y1: 130, x2: X(6) + 30, y2: 130, stroke: "#8C84B8", "stroke-width": 4, "stroke-linecap": "round" }, svg);
      for (var n = -2; n <= 6; n++) {
        el("line", { x1: X(n), y1: 120, x2: X(n), y2: 140, stroke: "#8C84B8", "stroke-width": 3 }, svg);
        txt(svg, X(n), 170, n > 0 ? "+" + n : n < 0 ? "−" + (-n) : "0", { "font-size": 22, fill: "#5E5A70" });
      }
      [["H₂S", -2], ["S", 0], ["SO₂", 4], ["H₂SO₄", 6]].forEach(function (p) {
        el("circle", { cx: X(p[1]), cy: 130, r: 9, fill: "#FFEB85", stroke: "#D1A800", "stroke-width": 2.5 }, svg);
        txt(svg, X(p[1]), 92, p[0], { "font-size": 25, fill: "#3A2196" });
      });
      var marc = el("g", {}, svg);
      el("circle", { cx: 0, cy: 0, r: 22, fill: "url(#" + id + "S)", stroke: "#8A6A00", "stroke-width": 2 }, marc);
      txt(marc, 0, 8, "S", { "font-size": 22, fill: "#4A3B00" });
      var ox = el("g", {}, svg), rd = el("g", {}, svg);
      el("line", { x1: X(0) + 40, y1: 215, x2: X(6) - 40, y2: 215, stroke: "#C63C28", "stroke-width": 5 }, ox);
      el("polygon", { points: (X(6) - 40) + ",203 " + (X(6) - 18) + ",215 " + (X(6) - 40) + ",227", fill: "#C63C28" }, ox);
      txt(ox, X(3), 248, "oxidação: Nox sobe, perde e⁻", { "font-size": 22, fill: "#C63C28" });
      el("line", { x1: X(-2) + 40, y1: 215, x2: X(0) + 10, y2: 215, stroke: "#1F6FB3", "stroke-width": 5 }, rd);
      el("polygon", { points: (X(-2) + 40) + ",203 " + (X(-2) + 18) + ",215 " + (X(-2) + 40) + ",227", fill: "#1F6FB3" }, rd);
      txt(rd, X(-1) + 20, 248, "redução", { "font-size": 22, fill: "#1F6FB3" });
      return { marc: marc, ox: ox, rd: rd, X: X };
    },
    quadro: function (S, t) {
      var n;
      if (t < 1) n = -2; else if (t < 5) n = -2 + 8 * suave((t - 1) / 4); else if (t < 7) n = 6; else if (t < 11) n = 6 - 8 * suave((t - 7) / 4); else n = -2;
      S.marc.setAttribute("transform", "translate(" + S.X(n).toFixed(1) + " " + (130 + Math.sin(t * 3) * 1.5).toFixed(1) + ")");
      var indo = t >= 1 && t < 7, voltando = t >= 7 && t < 13;
      S.ox.setAttribute("opacity", indo ? 1 : .3); S.rd.setAttribute("opacity", voltando ? 1 : .3);
    }
  });

  /* ================= nx-lamina ================= */
  anima("nx-lamina", {
    vb: [480, 380], fim: 13,
    monta: function (svg, box, id) {
      var r = sorte(8), Y0 = 110, Y1 = 340;
      var sol = el("rect", { x: 72, y: Y0, width: 336, height: Y1 - Y0, fill: "#2F86D6", opacity: .5 }, svg);
      el("rect", { x: 212, y: 34, width: 56, height: 280, rx: 6, fill: "url(#" + id + "Zn)", stroke: "#6E7684", "stroke-width": 2 }, svg);
      txt(svg, 240, 70, "Zn", { "font-size": 26, fill: "#2E3440" });
      var dep = el("g", {}, svg), dps = [];
      for (var i = 0; i < 70; i++) {
        var lado = i % 2 ? 1 : -1, x = 240 + lado * (31 + r() * 6), y = Y0 + 14 + r() * 186;
        dps.push({ c: el("circle", { cx: x, cy: y, r: 4 + r() * 3, fill: "url(#" + id + "Cu)", opacity: 0 }, dep), t: 1 + r() * 9.5 });
      }
      var ions = [];
      for (var j = 0; j < 9; j++) {
        var lado2 = j % 2 ? 1 : -1;
        var g = el("g", {}, svg);
        el("circle", { r: 11, fill: "#BFE0FF", stroke: "#1F6FB3", "stroke-width": 2 }, g);
        txt(g, 0, 5, "Cu", { "font-size": 10, fill: "#1F4E7A" });
        ions.push({ g: g, cu: true, x0: lado2 > 0 ? 300 + r() * 95 : 85 + r() * 95, y0: Y0 + 25 + r() * 190, x1: 240 + lado2 * 36, y1: Y0 + 30 + r() * 170, t0: 1 + j * 1.05, f: r() * 6 });
      }
      for (var k = 0; k < 6; k++) {
        var lado3 = k % 2 ? 1 : -1;
        var g2 = el("g", {}, svg);
        el("circle", { r: 11, fill: "#EEF0F4", stroke: "#6E7684", "stroke-width": 2 }, g2);
        txt(g2, 0, 5, "Zn", { "font-size": 10, fill: "#2E3440" });
        ions.push({ g: g2, cu: false, x0: 240 + lado3 * 34, y0: Y0 + 40 + r() * 150, x1: lado3 > 0 ? 310 + r() * 85 : 95 + r() * 85, y1: Y0 + 30 + r() * 180, t0: 1.6 + k * 1.5, f: r() * 6 });
      }
      el("path", { d: "M72 40 V330 Q72 350 92 350 H388 Q408 350 408 330 V40", fill: "none", stroke: "#8C84B8", "stroke-width": 4 }, svg);
      var leg = el("g", { opacity: 0 }, svg);
      txt(leg, 240, 374, "cobre (avermelhado) sobre o zinco", { "font-size": 20, fill: "#B8582A" });
      return { sol: sol, dps: dps, ions: ions, leg: leg };
    },
    quadro: function (S, t) {
      S.sol.setAttribute("opacity", (.5 - .32 * suave((t - 1) / 10)).toFixed(2));
      S.dps.forEach(function (d) { d.c.setAttribute("opacity", suave((t - d.t) / .8).toFixed(2)); });
      S.ions.forEach(function (o) {
        var k = suave((t - o.t0) / 2.2), vib = Math.sin(t * 2.5 + o.f) * 2, vib2 = Math.cos(t * 2.1 + o.f) * 2;
        var x = o.x0 + (o.x1 - o.x0) * k + vib, y = o.y0 + (o.y1 - o.y0) * k + vib2;
        var op = o.cu ? 1 - suave((k - .85) / .15) : suave(k / .15);
        o.g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")");
        o.g.setAttribute("opacity", op.toFixed(2));
      });
      S.leg.setAttribute("opacity", suave((t - 8) / 1).toFixed(2));
    }
  });

  document.addEventListener("DOMContentLoaded", function () {
    ["nx-transfere", "nx-ruptura", "nx-soma", "nx-escala", "nx-lamina"].forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
