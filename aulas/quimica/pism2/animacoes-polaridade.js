/* Animações de Polaridade e Forças intermoleculares (Química, PISM II).
   Regra: só se movem na tela aberta e depois que a figura aparece (data-anima-passo); com
   prefers-reduced-motion, cada uma mostra direto o quadro final, parado.
   - po-campo: moléculas entre duas placas eletrizadas. data-modo="polar" (HCl: giram e se alinham,
     o Cl, polo δ−, para a placa +) ou "apolar" (H2: continuam em qualquer direção).
   - po-vetores: os vetores das ligações crescem, apontando para o átomo mais eletronegativo, e aparece
     a resultante (ou "μ = 0"). data-mol: HCl, CO2, H2O, BF3, CCl4, NH3, CHCl3.
   - po-mistura: um tubo. data-modo: agua-oleo (as gotas de óleo sobem e formam a camada de cima),
     agua-etanol (as partículas se espalham numa fase só), iodo (o I2 sai da água e vai para o CCl4, que fica violeta).
   - po-proveta: teste da proveta: o etanol sai da gasolina e a camada de água sobe de 50 para 65 mL.
   - po-dipolos: moléculas de HCl em fila, o δ+ de uma atraído pelo δ− da vizinha (dipolo permanente).
   - po-ligh: moléculas de água presas por ligações de hidrogênio (tracejado), vibrando de leve.
   - po-induzido: a nuvem de elétrons de uma molécula apolar se desloca (dipolo instantâneo) e desloca a da vizinha (dipolo induzido).
   - po-ebulicao: o termômetro sobe; CH4, H2S e H2O fervem cada um na sua temperatura (−162, −60 e 100 °C).
   - po-dissolve: a água tira os íons do cristal de NaCl, um a um, e cerca cada um (O para o Na+, H para o Cl−).
   - po-micela: as moléculas de sabão envolvem a gota de gordura com a cadeia apolar e deixam a ponta com carga para fora. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "Figtree,'Segoe UI',sans-serif";
  var parado = function () { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; };
  function el(nome, at, pai) { var e = document.createElementNS(NS, nome); for (var k in at) e.setAttribute(k, at[k]); if (pai) pai.appendChild(e); return e; }
  function txt(pai, x, y, s, at) { var t = el("text", Object.assign({ x: x, y: y, "font-family": FONTE, "font-weight": 800, "text-anchor": "middle" }, at || {}), pai); t.textContent = s; return t; }
  function sorte(semente) { var s = semente || 7; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function suave(k) { return k < 0 ? 0 : k > 1 ? 1 : k * k * (3 - 2 * k); }
  function lim(k) { return k < 0 ? 0 : k > 1 ? 1 : k; }
  var conta = 0;

  /* cores dos átomos: [claro, escuro, cor do símbolo] */
  var COR = {
    H: ["#FFFFFF", "#B9B3D3", "#3F2FA0"], O: ["#FF8A7A", "#C8301F", "#fff"], Cl: ["#9BE8AE", "#22964A", "#fff"],
    C: ["#8A8A96", "#2E2E36", "#fff"], N: ["#7FA8FF", "#2A5BD0", "#fff"], F: ["#F2F59A", "#A7AE1E", "#3B3B10"],
    B: ["#FFC2C2", "#C25B5B", "#fff"], S: ["#FFEB85", "#D1A800", "#4A3B00"], Na: ["#CBBFFF", "#5B45C9", "#fff"],
    I: ["#D7B6FF", "#7B2FBF", "#fff"], Br: ["#F2A07B", "#A8431E", "#fff"]
  };
  function defs(svg) {
    var id = "po" + (++conta), d = el("defs", {}, svg);
    Object.keys(COR).forEach(function (k) {
      var g = el("radialGradient", { id: id + k, cx: ".35", cy: ".3", r: ".8" }, d);
      el("stop", { offset: "0", "stop-color": COR[k][0] }, g); el("stop", { offset: "1", "stop-color": COR[k][1] }, g);
    });
    return id;
  }
  function atomo(pai, id, s, x, y, r, rotulo) {
    var g = el("g", { transform: "translate(" + x + " " + y + ")" }, pai);
    el("circle", { r: r, fill: "url(#" + id + s + ")", stroke: COR[s][1], "stroke-width": 1.6 }, g);
    if (rotulo !== false) txt(g, 0, r * .36, s, { "font-size": Math.max(10, r * (s.length > 1 ? .8 : .95)), fill: COR[s][2] });
    return g;
  }
  function seta(pai, at) {
    var g = el("g", {}, pai);
    var l = el("line", { stroke: at.cor, "stroke-width": at.w || 6, "stroke-linecap": "round" }, g);
    var p = el("polygon", { fill: at.cor }, g);
    g._poe = function (x1, y1, x2, y2) {
      var dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d, c = at.ponta || 16;
      if (d < 2) { g.setAttribute("opacity", 0); return; }
      g.setAttribute("opacity", 1);
      var bx = x2 - ux * c, by = y2 - uy * c;
      l.setAttribute("x1", x1); l.setAttribute("y1", y1); l.setAttribute("x2", bx); l.setAttribute("y2", by);
      p.setAttribute("points", [x2, y2, bx - uy * c * .55, by + ux * c * .55, bx + uy * c * .55, by - ux * c * .55].map(function (v) { return v.toFixed(1); }).join(" "));
    };
    return g;
  }

  /* laço de quadros comum */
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
  /* def: {vb:[w,h], monta(svg, box, id) -> S, quadro(S, t), fim, ciclo} */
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

  /* ================= po-campo ================= */
  anima("po-campo", {
    vb: [600, 330], fim: 12,
    monta: function (svg, box, id) {
      var polar = (box.dataset.modo || "polar") === "polar", r = sorte(polar ? 11 : 23);
      var placas = [];
      [[18, "+", "#C63C28", "#FFE3DD"], [560, "−", "#1F6FB3", "#DDEBFA"]].forEach(function (p) {
        var g = el("g", {}, svg);
        var ret = el("rect", { x: p[0], y: 18, width: 22, height: 294, rx: 8, fill: "#E6E2F5", stroke: "#B7AEDB", "stroke-width": 2 }, g);
        var c = el("g", { opacity: 0 }, g);
        el("circle", { cx: p[0] + 11, cy: 165, r: 19, fill: p[3], stroke: p[2], "stroke-width": 2.5 }, c);
        txt(c, p[0] + 11, 176, p[1], { "font-size": 30, fill: p[2] });
        placas.push({ ret: ret, c: c, cor: p[2], claro: p[3] });
      });
      var mols = [];
      for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) {
        var x = 150 + j * 150 + (r() - .5) * 30, y = 70 + i * 95 + (r() - .5) * 20;
        var g = el("g", {}, svg);
        if (polar) { atomo(g, id, "H", -20, 0, 13); atomo(g, id, "Cl", 15, 0, 21); }
        else { atomo(g, id, "H", -12, 0, 14); atomo(g, id, "H", 12, 0, 14); }
        var a0 = r() * 360 - 180;
        mols.push({ g: g, x: x, y: y, a0: a0, f: r() * 6 });
      }
      return { mols: mols, placas: placas, polar: polar };
    },
    quadro: function (S, t) {
      var k = suave((t - 1) / 3), liga = suave((t - .4) / .6);
      S.placas.forEach(function (p) { p.c.setAttribute("opacity", liga.toFixed(2)); p.ret.setAttribute("fill", liga > .5 ? p.claro : "#E6E2F5"); p.ret.setAttribute("stroke", liga > .5 ? p.cor : "#B7AEDB"); });
      S.mols.forEach(function (m) {
        var a;
        if (S.polar) {
          var d = 180 - m.a0; d = ((d + 540) % 360) - 180;
          a = m.a0 + d * k + Math.sin(t * 1.3 + m.f) * (4 + 10 * (1 - k));
        } else a = m.a0 + Math.sin(t * .35 + m.f) * 40;
        var dx = Math.sin(t * 2.1 + m.f) * 1.5, dy = Math.cos(t * 1.7 + m.f) * 1.5;
        m.g.setAttribute("transform", "translate(" + (m.x + dx).toFixed(1) + " " + (m.y + dy).toFixed(1) + ") rotate(" + a.toFixed(1) + ")");
      });
    }
  });

  /* ================= po-vetores ================= */
  (function () {
    var R = 92;
    // ligantes: [símbolo, dx, dy (unitário), raio]; para: 1 = o vetor aponta para o ligante, -1 = para o central; dE
    var MOL = {
      HCl: { c: ["H", 14], lig: [["Cl", 1, 0, 26, 1, .9]], cx: 150 },
      CO2: { c: ["C", 22], lig: [["O", -1, 0, 24, 1, 1.0], ["O", 1, 0, 24, 1, 1.0]], dupla: true },
      H2O: { c: ["O", 26], lig: [["H", -.79, .62, 15, -1, 1.4], ["H", .79, .62, 15, -1, 1.4]], pares: [[-.45, -.9], [.45, -.9]] },
      BF3: { c: ["B", 20], lig: [["F", 0, -1, 22, 1, 2.0], ["F", -.866, .5, 22, 1, 2.0], ["F", .866, .5, 22, 1, 2.0]] },
      CCl4: { c: ["C", 21], lig: [["Cl", 0, -1, 24, 1, .5], ["Cl", -1, 0, 24, 1, .5], ["Cl", 1, 0, 24, 1, .5], ["Cl", 0, 1, 24, 1, .5]] },
      NH3: { c: ["N", 24], lig: [["H", -.88, .48, 15, -1, .9], ["H", .88, .48, 15, -1, .9], ["H", 0, .78, 15, -1, .9]], pares: [[0, -1]] },
      CHCl3: { c: ["C", 21], lig: [["H", 0, -1, 15, -1, .4], ["Cl", -.88, .48, 24, 1, .5], ["Cl", .88, .48, 24, 1, .5], ["Cl", 0, .78, 24, 1, .5]] }
    };
    anima("po-vetores", {
      vb: [400, 330], fim: 9,
      monta: function (svg, box, id) {
        var m = MOL[box.dataset.mol || "H2O"], cx = m.cx || 200, cy = 170;
        var gl = el("g", {}, svg), ga = el("g", {}, svg), gs = el("g", {}, svg);
        var max = Math.max.apply(null, m.lig.map(function (L) { return L[5]; }));
        var setas = [], sx = 0, sy = 0;
        m.lig.forEach(function (L) {
          var px = cx + L[1] * R, py = cy + L[2] * R;
          el("line", { x1: cx, y1: cy, x2: px, y2: py, stroke: "#C9C0F0", "stroke-width": m.dupla ? 14 : 7, "stroke-linecap": "round" }, gl);
          if (m.dupla) el("line", { x1: cx, y1: cy, x2: px, y2: py, stroke: "#fff", "stroke-width": 4 }, gl);
          atomo(ga, id, L[0], px, py, L[3]);
          var comp = 22 + 46 * L[5] / max, n = Math.hypot(L[1], L[2]);
          var ux = L[1] / n * L[4], uy = L[2] / n * L[4];
          // a seta corre ao lado da ligação, deslocada para um lado
          var ox = -L[2] / n * 26, oy = L[1] / n * 26;
          var mx = (cx + px) / 2 + ox, my = (cy + py) / 2 + oy;
          setas.push({ s: seta(gs, { cor: "#6551D1", w: 5, ponta: 13 }), mx: mx, my: my, ux: ux, uy: uy, comp: comp });
          sx += ux * L[5] / max; sy += uy * L[5] / max;
        });
        if (m.pares) m.pares.forEach(function (p) {
          var x = cx + p[0] * 40, y = cy + p[1] * 40;
          el("circle", { cx: x - 5, cy: y, r: 4.2, fill: "#292B2C" }, ga); el("circle", { cx: x + 5, cy: y, r: 4.2, fill: "#292B2C" }, ga);
        });
        atomo(ga, id, m.c[0], cx, cy, m.c[1]);
        var res = Math.hypot(sx, sy) > 0.05;
        var rs = seta(svg, { cor: "#E0A400", w: 9, ponta: 22 });
        var rot = el("g", { opacity: 0 }, svg);
        var tx = res ? (m.cx ? 330 : 200) : 200, ty = res ? 318 : 318;
        el("rect", { x: tx - 78, y: ty - 30, width: 156, height: 40, rx: 20, fill: res ? "#FFF3C4" : "#EFEBFF", stroke: res ? "#E0A400" : "#6551D1", "stroke-width": 2.5 }, rot);
        txt(rot, tx, ty - 2, res ? "μ ≠ 0 · polar" : "μ = 0 · apolar", { "font-size": 22, fill: "#292B2C" });
        return { setas: setas, rs: rs, rot: rot, res: res, cx: cx, cy: cy, sx: sx, sy: sy };
      },
      quadro: function (S, t) {
        var k = suave((t - .5) / 1.5), puxa = 1 + Math.sin(t * 2.4) * .04 * suave(t - 2);
        S.setas.forEach(function (a) {
          var c = a.comp * k * puxa / 2;
          a.s._poe(a.mx - a.ux * c, a.my - a.uy * c, a.mx + a.ux * c, a.my + a.uy * c);
        });
        var kr = suave((t - 2.8) / 1.4);
        if (S.res) {
          // a resultante fica ao lado da molécula (não cobre os átomos)
          var n = Math.hypot(S.sx, S.sy), L = (70 + 30 * Math.min(1, n)) * kr, ux = S.sx / n, uy = S.sy / n;
          var ox = Math.abs(uy) > Math.abs(ux) ? S.cx + 150 : S.cx + 46, oy = Math.abs(uy) > Math.abs(ux) ? S.cy : S.cy + 78;
          S.rs._poe(ox - ux * L / 2, oy - uy * L / 2, ox + ux * L / 2, oy + uy * L / 2);
          S.rs.setAttribute("opacity", kr > .02 ? 1 : 0);
        } else S.rs.setAttribute("opacity", 0);
        S.rot.setAttribute("opacity", suave((t - 3.6) / .8).toFixed(2));
      }
    });
  })();

  /* ================= po-mistura ================= */
  anima("po-mistura", {
    vb: [240, 400], fim: 9,
    monta: function (svg, box, id) {
      var modo = box.dataset.modo || "agua-oleo", r = sorte(modo.length * 13);
      var X0 = 70, X1 = 170, Y0 = 70, Y1 = 350;
      var clip = "pc" + (++conta);
      var cp = el("clipPath", { id: clip }, svg);
      el("path", { d: "M" + X0 + " 30 V" + (Y1 - 50) + " A50 50 0 0 0 " + X1 + " " + (Y1 - 50) + " V30 Z" }, cp);
      var g = el("g", { "clip-path": "url(#" + clip + ")" }, svg);
      var S = { modo: modo, p: [] };
      var meio = (Y0 + Y1) / 2;
      if (modo === "agua-oleo") {
        el("rect", { x: X0, y: Y0, width: 100, height: Y1 - Y0, fill: "#DCEDFB" }, g);
        S.camada = el("rect", { x: X0, y: Y0, width: 100, height: 80, fill: "#FFE07A", opacity: 0 }, g);
        for (var i = 0; i < 22; i++) {
          var c = el("circle", { r: 5 + r() * 5, fill: "#FFD84A", stroke: "#C9A100", "stroke-width": 1.5 }, g);
          S.p.push({ c: c, x0: X0 + 12 + r() * 76, y0: Y0 + 90 + r() * 180, x1: X0 + 12 + r() * 76, y1: Y0 + 10 + r() * 60, f: r() * 6 });
        }
        S.rot = [["óleo", Y0 + 45], ["água", Y0 + 190]];
      } else if (modo === "agua-etanol") {
        el("rect", { x: X0, y: Y0, width: 100, height: Y1 - Y0, fill: "#EEF6FD" }, g);
        for (var j = 0; j < 36; j++) {
          var ag = j % 2 === 0;
          var c2 = el("circle", { r: 5.5, fill: ag ? "#4C9BE0" : "#F08A3C" }, g);
          var yi = ag ? meio + 10 + r() * (Y1 - meio - 25) : Y0 + 10 + r() * (meio - Y0 - 20);
          S.p.push({ c: c2, x0: X0 + 10 + r() * 80, y0: yi, x1: X0 + 10 + r() * 80, y1: Y0 + 10 + r() * (Y1 - Y0 - 25), f: r() * 6 });
        }
        S.rot = [["uma fase só", meio]];
      } else {
        el("rect", { x: X0, y: Y0, width: 100, height: meio - Y0, fill: "#EEF6FD" }, g);
        S.baixo = el("rect", { x: X0, y: meio, width: 100, height: Y1 - meio, fill: "#ECEAF0" }, g);
        S.cimaTom = el("rect", { x: X0, y: Y0, width: 100, height: meio - Y0, fill: "#B5651D", opacity: .25 }, g);
        S.baixoTom = el("rect", { x: X0, y: meio, width: 100, height: Y1 - meio, fill: "#8E3FC9", opacity: 0 }, g);
        el("line", { x1: X0, y1: meio, x2: X1, y2: meio, stroke: "#9C93C7", "stroke-width": 2, "stroke-dasharray": "6 5" }, g);
        for (var q = 0; q < 16; q++) {
          var cg = el("g", {}, g);
          el("circle", { cx: -4, cy: 0, r: 5, fill: "#7B2FBF" }, cg); el("circle", { cx: 4, cy: 0, r: 5, fill: "#7B2FBF" }, cg);
          S.p.push({ c: cg, x0: X0 + 12 + r() * 76, y0: Y0 + 12 + r() * (meio - Y0 - 24), x1: X0 + 12 + r() * 76, y1: meio + 14 + r() * (Y1 - meio - 50), f: r() * 6, grupo: true });
        }
        S.rot = [["água", Y0 + 55], ["CCl₄", meio + 70]];
      }
      el("path", { d: "M" + X0 + " 30 V" + (Y1 - 50) + " A50 50 0 0 0 " + X1 + " " + (Y1 - 50) + " V30", fill: "none", stroke: "#8C84B8", "stroke-width": 4, "stroke-linecap": "round" }, svg);
      el("ellipse", { cx: 120, cy: 30, rx: 54, ry: 7, fill: "none", stroke: "#8C84B8", "stroke-width": 3 }, svg);
      S.rotG = el("g", { opacity: 0 }, svg);
      S.rot.forEach(function (rr) { txt(S.rotG, 205, rr[1] + 7, rr[0], { "font-size": rr[0].length > 6 ? 17 : 21, fill: "#292B2C", "text-anchor": "middle" }); });
      return S;
    },
    quadro: function (S, t) {
      var k = suave((t - .6) / 5);
      S.p.forEach(function (p) {
        var vib = Math.sin(t * 2.3 + p.f) * 1.6, vib2 = Math.cos(t * 1.9 + p.f) * 1.6;
        var x = p.x0 + (p.x1 - p.x0) * k + vib, y = p.y0 + (p.y1 - p.y0) * k + vib2;
        if (p.grupo) p.c.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + ((t * 20 + p.f * 50) % 360).toFixed(0) + ")");
        else { p.c.setAttribute("cx", x.toFixed(1)); p.c.setAttribute("cy", y.toFixed(1)); }
        if (S.modo === "agua-oleo") p.c.setAttribute("opacity", (1 - .75 * suave((t - 4.5) / 1.5)).toFixed(2));
      });
      if (S.camada) S.camada.setAttribute("opacity", suave((t - 4) / 2).toFixed(2));
      if (S.cimaTom) { S.cimaTom.setAttribute("opacity", (.25 * (1 - k)).toFixed(2)); S.baixoTom.setAttribute("opacity", (.35 * k).toFixed(2)); }
      S.rotG.setAttribute("opacity", suave((t - 5.5) / 1).toFixed(2));
    }
  });

  /* ================= po-proveta ================= */
  anima("po-proveta", {
    vb: [320, 430], fim: 9,
    monta: function (svg, box, id) {
      var r = sorte(5), X0 = 120, X1 = 210, YB = 380, mL = 3.2; // 0 mL em YB; 100 mL em YB - 320
      var y = function (v) { return YB - v * mL; };
      var g = el("g", {}, svg);
      var agua = el("rect", { x: X0, width: X1 - X0, fill: "#CFE6FA" }, g);
      var gas = el("rect", { x: X0, y: y(100), width: X1 - X0, fill: "#FFE9A6" }, g);
      var linha = el("line", { x1: X0, x2: X1, stroke: "#B08A00", "stroke-width": 2.5 }, g);
      el("rect", { x: X0, y: y(108), width: X1 - X0, height: 108 * mL, rx: 6, fill: "none", stroke: "#8C84B8", "stroke-width": 4 }, svg);
      el("rect", { x: X0 - 22, y: YB, width: X1 - X0 + 44, height: 12, rx: 6, fill: "#B7AEDB" }, svg);
      for (var v = 0; v <= 100; v += 10) {
        el("line", { x1: X0, y1: y(v), x2: X0 + (v % 50 === 0 ? 22 : 13), y2: y(v), stroke: "#6B6490", "stroke-width": 2 }, svg);
        if (v % 20 === 0 || v === 50) txt(svg, X0 - 14, y(v) + 7, String(v), { "font-size": 19, "text-anchor": "end", fill: "#5E5A70", "font-weight": 700 });
      }
      txt(svg, X0 - 14, y(100) - 22, "mL", { "font-size": 18, "text-anchor": "end", fill: "#5E5A70", "font-weight": 700 });
      var ps = [];
      for (var i = 0; i < 15; i++) {
        var c = el("circle", { r: 5.5, fill: "#F08A3C" }, g);
        ps.push({ c: c, x0: X0 + 10 + r() * 70, y0: y(57 + r() * 38), x1: X0 + 10 + r() * 70, y1: y(5 + r() * 52), f: r() * 6 });
      }
      var marca = el("g", { opacity: 0 }, svg);
      el("line", { x1: X1 + 6, y1: y(65), x2: X1 + 34, y2: y(65), stroke: "#6551D1", "stroke-width": 3 }, marca);
      el("rect", { x: X1 + 36, y: y(65) - 20, width: 74, height: 38, rx: 19, fill: "#EFEBFF", stroke: "#6551D1", "stroke-width": 2.5 }, marca);
      txt(marca, X1 + 73, y(65) + 7, "65 mL", { "font-size": 19, fill: "#3A2196" });
      var rot = el("g", {}, svg);
      txt(rot, X1 + 58, y(88), "gasolina", { "font-size": 18, fill: "#8A6A00" });
      txt(rot, X1 + 58, y(25), "água", { "font-size": 18, fill: "#1F6FB3" });
      return { agua: agua, gas: gas, linha: linha, ps: ps, y: y, marca: marca };
    },
    quadro: function (S, t) {
      var k = suave((t - .8) / 5), nivel = 50 + 15 * k, yi = S.y(nivel);
      S.agua.setAttribute("y", yi); S.agua.setAttribute("height", S.y(0) - yi);
      S.gas.setAttribute("height", yi - S.y(100));
      S.linha.setAttribute("y1", yi); S.linha.setAttribute("y2", yi);
      S.ps.forEach(function (p) {
        p.c.setAttribute("cx", (p.x0 + (p.x1 - p.x0) * k + Math.sin(t * 2 + p.f) * 1.5).toFixed(1));
        p.c.setAttribute("cy", (p.y0 + (p.y1 - p.y0) * k + Math.cos(t * 1.7 + p.f) * 1.5).toFixed(1));
      });
      S.marca.setAttribute("opacity", suave((t - 6) / .8).toFixed(2));
    }
  });

  /* ================= po-dipolos ================= */
  anima("po-dipolos", {
    vb: [560, 300], fim: 3,
    monta: function (svg, box, id) {
      var r = sorte(3), linhas = el("g", {}, svg), mols = [];
      for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) {
        var x = 95 + j * 175 + (i % 2) * 40, y = 60 + i * 92;
        var g = el("g", {}, svg);
        atomo(g, id, "H", -20, 0, 13); atomo(g, id, "Cl", 15, 0, 21);
        txt(g, -22, -22, "δ+", { "font-size": 17, fill: "#C63C28" }); txt(g, 15, -28, "δ−", { "font-size": 17, fill: "#1F6FB3" });
        mols.push({ g: g, x: x, y: y, f: r() * 6, i: i, j: j });
      }
      var tr = [];
      mols.forEach(function (m) {
        var viz = mols.filter(function (n) { return n.i === m.i && n.j === m.j + 1; })[0];
        if (viz) tr.push({ a: m, b: viz, l: el("line", { stroke: "#6551D1", "stroke-width": 3, "stroke-dasharray": "5 6", "stroke-linecap": "round" }, linhas) });
      });
      return { mols: mols, tr: tr };
    },
    quadro: function (S, t) {
      S.mols.forEach(function (m) {
        m.dx = Math.sin(t * 2.2 + m.f) * 2; m.dy = Math.cos(t * 1.8 + m.f) * 2; m.a = Math.sin(t * 1.1 + m.f) * 5;
        m.g.setAttribute("transform", "translate(" + (m.x + m.dx).toFixed(1) + " " + (m.y + m.dy).toFixed(1) + ") rotate(" + m.a.toFixed(1) + ")");
      });
      S.tr.forEach(function (p) {
        p.l.setAttribute("x1", (p.a.x + p.a.dx + 38).toFixed(1)); p.l.setAttribute("y1", (p.a.y + p.a.dy).toFixed(1));
        p.l.setAttribute("x2", (p.b.x + p.b.dx - 35).toFixed(1)); p.l.setAttribute("y2", (p.b.y + p.b.dy).toFixed(1));
      });
    }
  });

  /* ================= po-ligh ================= */
  anima("po-ligh", {
    vb: [560, 360], fim: 3,
    monta: function (svg, box, id) {
      var D = 30, ANG = 52 * Math.PI / 180, B = 92;
      var linhas = el("g", {}, svg), mols = [];
      function agua(x, y, th) { // th: direção da bissetriz para o lado dos H
        var g = el("g", {}, svg);
        var h1 = [Math.cos(th - ANG) * D, Math.sin(th - ANG) * D], h2 = [Math.cos(th + ANG) * D, Math.sin(th + ANG) * D];
        el("line", { x1: 0, y1: 0, x2: h1[0], y2: h1[1], stroke: "#C9C0F0", "stroke-width": 6 }, g);
        el("line", { x1: 0, y1: 0, x2: h2[0], y2: h2[1], stroke: "#C9C0F0", "stroke-width": 6 }, g);
        atomo(g, id, "H", h1[0], h1[1], 11); atomo(g, id, "H", h2[0], h2[1], 11); atomo(g, id, "O", 0, 0, 19);
        var m = { g: g, x: x, y: y, th: th, h: [h1, h2], f: mols.length * 1.7 };
        mols.push(m); return m;
      }
      var c = agua(280, 175, Math.PI / 2);
      var lig = [];
      // aceitadores: recebem os H da central
      c.h.forEach(function (h) {
        var n = Math.hypot(h[0], h[1]), ux = h[0] / n, uy = h[1] / n;
        var ox = c.x + ux * (D + B), oy = c.y + uy * (D + B);
        var o = agua(ox, oy, Math.atan2(uy, ux) + (ux < 0 ? .7 : -.7));
        lig.push({ de: c, k: c.h.indexOf(h), para: o });
      });
      // doadores: dão um H ao O da central, pelos lados dos pares (para cima)
      [-1, 1].forEach(function (s) {
        var a = -Math.PI / 2 + s * 0.95, ux = Math.cos(a), uy = Math.sin(a);
        var hx = c.x + ux * B, hy = c.y + uy * B; // posição do H doador
        var dirH = Math.atan2(-uy, -ux); // do O doador para o H aponta para a central
        var ox = hx - Math.cos(dirH) * D, oy = hy - Math.sin(dirH) * D;
        var d = agua(ox, oy, dirH + ANG);
        lig.push({ de: d, k: 0, para: c });
      });
      lig.forEach(function (L) { L.l = el("line", { stroke: "#6551D1", "stroke-width": 3.5, "stroke-dasharray": "6 6", "stroke-linecap": "round" }, linhas); });
      return { mols: mols, lig: lig };
    },
    quadro: function (S, t) {
      S.mols.forEach(function (m) {
        m.dx = Math.sin(t * 1.9 + m.f) * 2; m.dy = Math.cos(t * 1.6 + m.f) * 2;
        m.g.setAttribute("transform", "translate(" + (m.x + m.dx).toFixed(1) + " " + (m.y + m.dy).toFixed(1) + ")");
      });
      S.lig.forEach(function (L) {
        var h = L.de.h[L.k], hx = L.de.x + L.de.dx + h[0], hy = L.de.y + L.de.dy + h[1];
        var ox = L.para.x + L.para.dx, oy = L.para.y + L.para.dy;
        var dx = ox - hx, dy = oy - hy, d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d;
        L.l.setAttribute("x1", (hx + ux * 15).toFixed(1)); L.l.setAttribute("y1", (hy + uy * 15).toFixed(1));
        L.l.setAttribute("x2", (ox - ux * 23).toFixed(1)); L.l.setAttribute("y2", (oy - uy * 23).toFixed(1));
      });
    }
  });

  /* ================= po-induzido ================= */
  anima("po-induzido", {
    vb: [560, 270], fim: 1.75,
    monta: function (svg, box, id) {
      var traco = el("line", { x1: 0, y1: 120, x2: 0, y2: 120, stroke: "#6551D1", "stroke-width": 4, "stroke-dasharray": "7 7", "stroke-linecap": "round", opacity: 0 }, svg);
      var ms = [170, 390].map(function (cx, i) {
        var g = el("g", {}, svg);
        var nuvem = el("ellipse", { cx: cx, cy: 120, rx: 92, ry: 62, fill: "#E7E0FF", stroke: "#B7AEDB", "stroke-width": 2 }, g);
        var ele = [];
        var r = sorte(9 + i);
        for (var k = 0; k < 10; k++) ele.push({ c: el("circle", { r: 4, fill: "#FFD10C", stroke: "#8A6A00", "stroke-width": 1.2 }, g), a: r() * 6.28, rr: .3 + r() * .55, f: r() * 6 });
        atomo(g, id, "Br", cx - 24, 120, 17, false); atomo(g, id, "Br", cx + 24, 120, 17, false);
        var dm = txt(g, cx, 0, "δ−", { "font-size": 24, fill: "#1F6FB3", opacity: 0 }), dp = txt(g, cx, 0, "δ+", { "font-size": 24, fill: "#C63C28", opacity: 0 });
        txt(g, cx, 228, i === 0 ? "dipolo instantâneo" : "dipolo induzido", { "font-size": 21, fill: "#3A2196" });
        return { cx: cx, nuvem: nuvem, ele: ele, dm: dm, dp: dp };
      });
      return { ms: ms, traco: traco };
    },
    quadro: function (S, t) {
      var sA = Math.sin(2 * Math.PI * t / 7), sB = Math.sin(2 * Math.PI * (t - .35) / 7);
      [sA, sB].forEach(function (s, i) {
        var m = S.ms[i], off = s * (i === 0 ? 16 : 12), c = m.cx + off;
        m.nuvem.setAttribute("cx", c.toFixed(1));
        m.ele.forEach(function (e) {
          var a = e.a + t * .8;
          e.c.setAttribute("cx", (c + Math.cos(a) * 80 * e.rr + off * .8).toFixed(1));
          e.c.setAttribute("cy", (120 + Math.sin(a) * 50 * e.rr).toFixed(1));
        });
        var o = Math.min(1, Math.abs(s) * 1.6), lado = s >= 0 ? 1 : -1;
        m.dm.setAttribute("x", m.cx + lado * 70); m.dm.setAttribute("y", 44); m.dm.setAttribute("opacity", o.toFixed(2));
        m.dp.setAttribute("x", m.cx - lado * 70); m.dp.setAttribute("y", 44); m.dp.setAttribute("opacity", o.toFixed(2));
      });
      var o2 = Math.max(0, Math.min(1, sA * sB * 2.2));
      var x1 = sA >= 0 ? S.ms[0].cx + 96 : S.ms[0].cx + 96, x2 = S.ms[1].cx - 96;
      S.traco.setAttribute("x1", x1 + sA * 14); S.traco.setAttribute("x2", x2 + sB * 10); S.traco.setAttribute("opacity", o2.toFixed(2));
    }
  });

  /* ================= po-ebulicao ================= */
  anima("po-ebulicao", {
    vb: [660, 360], fim: 16,
    monta: function (svg, box, id) {
      var Tm = -180, TM = 110, ya = 300, yb = 50;
      var yT = function (T) { return ya + (T - Tm) / (TM - Tm) * (yb - ya); };
      el("rect", { x: 36, y: yb - 10, width: 24, height: ya - yb + 22, rx: 12, fill: "#fff", stroke: "#8C84B8", "stroke-width": 3 }, svg);
      el("circle", { cx: 48, cy: ya + 22, r: 20, fill: "#E5533D", stroke: "#8C84B8", "stroke-width": 3 }, svg);
      var col = el("rect", { x: 42, width: 12, rx: 6, fill: "#E5533D" }, svg);
      var leit = txt(svg, 48, 28, "", { "font-size": 20, fill: "#292B2C" });
      var B = [["CH₄", -162, 175, "C"], ["H₂S", -60, 345, "S"], ["H₂O", 100, 515, "O"]];
      var r = sorte(4), bq = [];
      B.forEach(function (b) {
        var x = b[2];
        el("line", { x1: 64, y1: yT(b[1]), x2: x - 70, y2: yT(b[1]), stroke: "#C9C0F0", "stroke-width": 2, "stroke-dasharray": "4 6" }, svg);
        var liq = el("rect", { x: x - 55, width: 110, fill: "#E3F0FC" }, svg);
        el("path", { d: "M" + (x - 60) + " 190 V300 Q" + (x - 60) + " 312 " + (x - 48) + " 312 H" + (x + 48) + " Q" + (x + 60) + " 312 " + (x + 60) + " 300 V190", fill: "none", stroke: "#8C84B8", "stroke-width": 3.5 }, svg);
        txt(svg, x, 338, b[0] + " · " + (b[1] > 0 ? b[1] : "−" + (-b[1])) + " °C", { "font-size": 21, fill: "#292B2C" });
        var ps = [];
        for (var i = 0; i < 12; i++) {
          var c = el("circle", { r: 8, fill: "url(#" + id + b[3] + ")", stroke: COR[b[3]][1], "stroke-width": 1.2 }, svg);
          ps.push({ c: c, x0: x - 44 + (i % 6) * 17.5, y0: 300 - Math.floor(i / 6) * 17 - 4, xv: x - 50 + r() * 100, yv: 70 + r() * 90, f: r() * 6, sai: 0 });
        }
        bq.push({ T: b[1], ps: ps, liq: liq, ini: null });
      });
      return { col: col, leit: leit, yT: yT, bq: bq, Tm: Tm, TM: TM };
    },
    quadro: function (S, t) {
      var T = S.Tm + (S.TM - S.Tm) * lim((t - .5) / 10);
      var y = S.yT(T);
      S.col.setAttribute("y", y.toFixed(1)); S.col.setAttribute("height", (312 - y).toFixed(1));
      S.leit.textContent = (T < 0 ? "−" + Math.round(-T) : Math.round(T)) + " °C";
      S.bq.forEach(function (b) {
        var tf = .5 + (b.T - S.Tm) / (S.TM - S.Tm) * 10; // instante em que ferve
        var fora = 0;
        b.ps.forEach(function (p, i) {
          var k = suave((t - tf - i * .22) / 1.4);
          if (k > .5) fora++;
          var vib = Math.sin(t * 6 + p.f) * (1.2 + (t > tf ? 1 : 0)), vib2 = Math.cos(t * 5 + p.f) * 1.2;
          var wx = k >= 1 ? Math.sin(t * .9 + p.f) * 8 : 0, wy = k >= 1 ? Math.cos(t * .7 + p.f) * 6 : 0;
          p.c.setAttribute("cx", (p.x0 + (p.xv - p.x0) * k + vib + wx).toFixed(1));
          p.c.setAttribute("cy", (p.y0 + (p.yv - p.y0) * k + vib2 + wy).toFixed(1));
          p.c.setAttribute("opacity", (1 - .35 * k).toFixed(2));
        });
        var h = 44 * (1 - fora / 12);
        b.liq.setAttribute("y", (312 - h).toFixed(1)); b.liq.setAttribute("height", h.toFixed(1));
      });
    }
  });

  /* ================= po-dissolve ================= */
  anima("po-dissolve", {
    vb: [620, 340], fim: 12,
    monta: function (svg, box, id) {
      var r = sorte(12), livres = [], ions = [];
      function aguaG(pai) {
        var g = el("g", {}, pai);
        el("circle", { cx: 9, cy: -6, r: 4.5, fill: "url(#" + id + "H)", stroke: "#B9B3D3" }, g);
        el("circle", { cx: 9, cy: 6, r: 4.5, fill: "url(#" + id + "H)", stroke: "#B9B3D3" }, g);
        el("circle", { cx: 0, cy: 0, r: 7.5, fill: "url(#" + id + "O)", stroke: "#8E2115" }, g);
        return g; // O na origem, H para +x
      }
      var fundo = el("g", {}, svg);
      for (var i = 0; i < 14; i++) { var w = aguaG(fundo); livres.push({ g: w, x: 260 + r() * 340, y: 25 + r() * 290, a: r() * 360, f: r() * 6 }); }
      var tira = [[3, 0], [3, 2], [2, 0], [3, 1], [0, 0], [2, 2]];
      var alvos = [[330, 80], [470, 90], [560, 200], [380, 240], [500, 290], [300, 170]];
      for (var c = 0; c < 4; c++) for (var l = 0; l < 3; l++) {
        var na = (c + l) % 2 === 0, g = el("g", {}, svg);
        var casca = el("g", { opacity: 0 }, g);
        for (var k = 0; k < 4; k++) {
          var ang = 45 + 90 * k, rad = ang * Math.PI / 180, dist = na ? 30 : 34;
          var w2 = aguaG(casca);
          // Na+: O voltado para o íon (H para fora); Cl−: um H voltado para o íon
          var rot = na ? ang : ang + 180;
          w2.setAttribute("transform", "translate(" + (Math.cos(rad) * (na ? dist : dist + 8)).toFixed(1) + " " + (Math.sin(rad) * (na ? dist : dist + 8)).toFixed(1) + ") rotate(" + rot + ")");
        }
        atomo(g, id, na ? "Na" : "Cl", 0, 0, na ? 13 : 18, false);
        txt(g, 0, 6, na ? "+" : "−", { "font-size": 18, fill: "#fff" });
        var idx = -1;
        tira.forEach(function (p, q) { if (p[0] === c && p[1] === l) idx = q; });
        ions.push({ g: g, casca: casca, x0: 70 + c * 40, y0: 130 + l * 40, alvo: idx >= 0 ? alvos[idx] : null, ord: idx, f: r() * 6 });
      }
      return { ions: ions, livres: livres };
    },
    quadro: function (S, t) {
      S.livres.forEach(function (w) {
        w.g.setAttribute("transform", "translate(" + (w.x + Math.sin(t * .6 + w.f) * 10).toFixed(1) + " " + (w.y + Math.cos(t * .5 + w.f) * 8).toFixed(1) + ") rotate(" + (w.a + t * 12).toFixed(0) + ")");
      });
      S.ions.forEach(function (o) {
        var x = o.x0, y = o.y0, k = 0;
        if (o.alvo) { k = suave((t - .8 - o.ord * 1.5) / 1.8); x += (o.alvo[0] - o.x0) * k; y += (o.alvo[1] - o.y0) * k; }
        var vib = 1.2 + 1.5 * k;
        x += Math.sin(t * 3 + o.f) * vib; y += Math.cos(t * 2.6 + o.f) * vib;
        o.g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")");
        o.casca.setAttribute("opacity", suave((k - .25) / .5).toFixed(2));
      });
    }
  });

  /* ================= po-micela ================= */
  anima("po-micela", {
    vb: [560, 360], fim: 9,
    monta: function (svg, box, id) {
      var r = sorte(21), cx = 280, cy = 180, N = 14;
      var gm = el("g", {}, svg);
      var gota = el("circle", { cx: cx, cy: cy, r: 48, fill: "#FFE07A", stroke: "#C9A100", "stroke-width": 2 }, gm);
      var ss = [];
      for (var i = 0; i < N; i++) {
        var g = el("g", {}, svg);
        var pts = []; for (var k = 0; k <= 8; k++) pts.push((k * 7.5) + "," + (k % 2 ? 5 : -5));
        el("polyline", { points: pts.join(" "), fill: "none", stroke: "#4A4A55", "stroke-width": 3.5, "stroke-linejoin": "round", "stroke-linecap": "round" }, g);
        el("circle", { cx: 68, cy: 0, r: 10, fill: "#6551D1" }, g);
        txt(g, 68, 6, "−", { "font-size": 18, fill: "#fff" });
        var phi = 2 * Math.PI * i / N;
        ss.push({ g: g, x0: 40 + r() * 480, y0: 30 + r() * 300, a0: r() * 360, phi: phi, f: r() * 6 });
      }
      var na = [];
      for (var j = 0; j < 7; j++) {
        var gn = el("g", {}, svg); atomo(gn, id, "Na", 0, 0, 10, false); txt(gn, 0, 5, "+", { "font-size": 14, fill: "#fff" });
        na.push({ g: gn, x: 30 + r() * 500, y: 25 + r() * 310, f: r() * 6 });
      }
      return { ss: ss, na: na, cx: cx, cy: cy, gota: gota };
    },
    quadro: function (S, t) {
      var k = suave((t - .6) / 4.5), giro = t > 5 ? (t - 5) * 4 : 0;
      S.gota.setAttribute("r", (48 + Math.sin(t * 1.4) * 1.2).toFixed(1));
      S.ss.forEach(function (s) {
        var ph = s.phi + giro * Math.PI / 180;
        // posição final: começo da cadeia dentro da gota (r = 24), cabeça para fora
        var xf = S.cx + Math.cos(ph) * 24, yf = S.cy + Math.sin(ph) * 24, af = ph * 180 / Math.PI;
        var x0 = s.x0 + Math.sin(t * .8 + s.f) * 6, y0 = s.y0 + Math.cos(t * .7 + s.f) * 6;
        var da = ((af - s.a0) % 360 + 540) % 360 - 180;
        var x = x0 + (xf - x0) * k, y = y0 + (yf - y0) * k, a = s.a0 + da * k + Math.sin(t * 1.5 + s.f) * 3;
        s.g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + a.toFixed(1) + ")");
      });
      S.na.forEach(function (n) { n.g.setAttribute("transform", "translate(" + (n.x + Math.sin(t * .5 + n.f) * 12).toFixed(1) + " " + (n.y + Math.cos(t * .45 + n.f) * 10).toFixed(1) + ")"); });
    }
  });

  document.addEventListener("DOMContentLoaded", function () {
    ["po-campo", "po-vetores", "po-mistura", "po-proveta", "po-dipolos", "po-ligh", "po-induzido", "po-ebulicao", "po-dissolve", "po-micela"].forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
