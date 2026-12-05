/* Animações de Movimento uniformemente variado e de Queda livre e lançamento vertical (Física, PISM I).
   Regra: só se movem na tela aberta e depois que a figura aparece (data-anima-passo); cada animação roda uma vez,
   devagar (1 s do movimento = 1 a 1,3 s na tela), e para no fim. Com prefers-reduced-motion, mostram a figura pronta.
   - muv-pista (data-modo):
       "acelera": carro sai do repouso com a = 3 m/s² (s = 1,5 t², 5 s); as marcas de cada segundo ficam cada vez mais longe.
       "freia":   carro a 20 m/s freia com a = -5 m/s² e para em 4 s, 40 m depois; as marcas ficam cada vez mais perto.
       "inverte": carrinho a 9 m/s com a = -3 m/s²: freia, para em 3 s e volta acelerando (marcas da volta acima da pista).
       "parada":  carro a 20 m/s: 0,8 s de reação em MU (16 m) e depois a freada de 40 m (a = -5 m/s²); total 56 m.
       "encontro": carro sai do repouso com 3 m/s² e moto passa a 12 m/s; o carro alcança a moto em 8 s, a 96 m.
   - muv-graficos: o corpo de s = 5 + 8t - 2t² anda na pista enquanto os gráficos s × t (parábola) e v × t (reta) se desenham;
       no vértice (t = 2 s, s = 13 m) a velocidade é zero e o corpo volta.
   - queda-estrobo: pedra solta do repouso; marcas a cada 1 s (0, 5, 20, 45, 80 m) e os trechos 5, 15, 25, 35 m (1 : 3 : 5 : 7).
   - lanca-bola (data-v0, padrão 20): bola lançada para cima; marcas a cada 1 s, subida à esquerda e descida à direita,
       com a seta da velocidade: mesma altura, mesma rapidez, sentido trocado.
   - queda-encontro: pedra A lançada do chão a 25 m/s e pedra B solta de 50 m, na mesma vertical; encontro em 2 s, a 30 m. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var TEAL = "#0F8B8D", TEAL_F = "#0B6B6D", ROXO = "#6551D1", ROXO_T = "#3F2FA0", CINZA = "#5E5A70", LINHA = "#DCD6F3", AMAR = "#E0A800";

  function parado() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) { var t = el("text", Object.assign({ x: x, y: y }, at || {}), pai); t.textContent = s; return t; }
  function num(x) { // 13.5 -> "13,5"; 12 -> "12"
    var r = Math.round(x * 10) / 10;
    return (Object.is(r, -0) ? 0 : r).toString().replace("-", "−").replace(".", ",");
  }
  function aparece(g) { g.setAttribute("opacity", "0"); requestAnimationFrame(function () { g.style.transition = "opacity .5s"; g.setAttribute("opacity", "1"); }); }
  function seta(pai, x1, y1, x2, y2, cor, larg) {
    var g = el("g", {}, pai), dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / L, uy = dy / L, a = 18, b = 9;
    if (L < 4) return g;
    el("path", { d: "M" + x1 + " " + y1 + " L" + (x2 - ux * a * .7) + " " + (y2 - uy * a * .7), stroke: cor, "stroke-width": larg || 5, "stroke-linecap": "round", fill: "none" }, g);
    el("polygon", { points: x2 + "," + y2 + " " + (x2 - ux * a - uy * b) + "," + (y2 - uy * a + ux * b) + " " + (x2 - ux * a + uy * b) + "," + (y2 - uy * a - ux * b), fill: cor }, g);
    return g;
  }
  function carro(pai, cor) {
    var g = el("g", {}, pai), c = el("g", {}, g);
    el("rect", { x: -96, y: -52, width: 96, height: 34, rx: 14, fill: cor }, c);
    el("path", { d: "M-78 -52 Q-70 -76 -48 -76 L-34 -76 Q-18 -76 -12 -52 Z", fill: cor }, c);
    el("path", { d: "M-68 -54 Q-63 -70 -50 -70 L-44 -70 L-44 -54 Z M-38 -54 L-38 -70 L-34 -70 Q-24 -70 -20 -54 Z", fill: "#fff", opacity: ".85" }, c);
    el("circle", { cx: -74, cy: -16, r: 12, fill: "#292B2C" }, c);
    el("circle", { cx: -22, cy: -16, r: 12, fill: "#292B2C" }, c);
    el("circle", { cx: -74, cy: -16, r: 4.5, fill: "#fff" }, c);
    el("circle", { cx: -22, cy: -16, r: 4.5, fill: "#fff" }, c);
    g._corpo = c;
    return g;
  }
  function moto(pai, cor) {
    var g = el("g", {}, pai), c = el("g", {}, g);
    el("circle", { cx: -78, cy: -16, r: 15, fill: "none", stroke: "#292B2C", "stroke-width": 7 }, c);
    el("circle", { cx: -18, cy: -16, r: 15, fill: "none", stroke: "#292B2C", "stroke-width": 7 }, c);
    el("path", { d: "M-78 -16 L-56 -44 L-30 -44 L-18 -16 M-56 -44 L-46 -24 L-30 -24", fill: "none", stroke: cor, "stroke-width": 9, "stroke-linecap": "round", "stroke-linejoin": "round" }, c);
    el("path", { d: "M-34 -46 L-22 -60", stroke: "#292B2C", "stroke-width": 6, "stroke-linecap": "round" }, c);
    el("circle", { cx: -50, cy: -70, r: 11, fill: cor }, c);
    el("path", { d: "M-50 -60 L-42 -44", stroke: cor, "stroke-width": 9, "stroke-linecap": "round" }, c);
    g._corpo = c;
    return g;
  }
  /* Laço que roda uma vez: cada animação dá { monta(box) -> estado, desenha(estado, t), dur, seg } */
  function unica(def) {
    return {
      roda: function (box, direto) {
        var e = box._estado = def.monta(box);
        if (direto || parado()) { def.desenha(e, e.dur); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var t = Math.min(e.dur, (agora - t0) / 1000 / e.seg);
          def.desenha(e, t);
          if (t < e.dur) requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = def.monta(box); def.desenha(box._estado, 0); },
      inicia: function (box) { box._estado = def.monta(box); def.desenha(box._estado, 0); }
    };
  }

  /* ---------------- muv-pista ---------------- */
  var MODOS = {
    acelera: { dur: 5, seg: 1.2, max: 38, veic: [{ nome: "carro", pos: function (t) { return 1.5 * t * t; }, vel: function (t) { return 3 * t; }, cor: TEAL, txt: TEAL_F, difs: true }] },
    freia: { dur: 4, seg: 1.3, max: 40, veic: [{ nome: "carro", pos: function (t) { return 20 * t - 2.5 * t * t; }, vel: function (t) { return 20 - 5 * t; }, cor: TEAL, txt: TEAL_F, difs: true }] },
    inverte: { dur: 5, seg: 1.3, max: 14, veic: [{ nome: "carro", pos: function (t) { return 9 * t - 1.5 * t * t; }, vel: function (t) { return 9 - 3 * t; }, cor: TEAL, txt: TEAL_F, difs: false }] },
    parada: { dur: 4.8, seg: 1.25, max: 56, marcas: [0, 0.8, 1.8, 2.8, 3.8, 4.8], veic: [{ nome: "carro",
      pos: function (t) { return t <= 0.8 ? 20 * t : 16 + 20 * (t - 0.8) - 2.5 * (t - 0.8) * (t - 0.8); },
      vel: function (t) { return t <= 0.8 ? 20 : 20 - 5 * (t - 0.8); }, cor: TEAL, txt: TEAL_F, difs: false }] },
    encontro: { dur: 8, seg: 0.85, max: 100, marcas: [0, 2, 4, 6, 8], veic: [
      { nome: "moto", pos: function (t) { return 12 * t; }, vel: function () { return 12; }, cor: ROXO, txt: ROXO_T, difs: false, rotulo: "Moto: 12 m/s constante" },
      { nome: "carro", pos: function (t) { return 1.5 * t * t; }, vel: function (t) { return 3 * t; }, cor: TEAL, txt: TEAL_F, difs: false, rotulo: "Carro: do repouso, 3 m/s²" }] }
  };

  window.QuarksAnimacoes["muv-pista"] = unica({
    monta: function (box) {
      var m = MODOS[box.getAttribute("data-modo")] || MODOS.acelera;
      var W = +(box.getAttribute("data-w") || 1760), n = m.veic.length;
      var H = n > 1 ? 480 : 300;
      box.innerHTML = "";
      var svg = el("svg", { viewBox: "0 0 " + W + " " + H, width: W, height: H, style: "overflow:visible;" + FONTE }, box);
      var X0 = 150, PX = (W - X0 - 120) / m.max;
      var e = { m: m, dur: m.dur, seg: m.seg, X0: X0, PX: PX, linhas: [] };
      e.relogio = txt(svg, W - 10, 40, "t = 0 s", { "text-anchor": "end", "font-size": "40", "font-weight": "800", fill: ROXO_T, style: "font-variant-numeric:tabular-nums" });
      m.veic.forEach(function (v, i) {
        var y = n > 1 ? 170 + i * 230 : 170;
        var g = el("g", {}, svg);
        if (v.rotulo) txt(g, X0 - 60, y - 130, v.rotulo, { "font-size": "28", "font-weight": "700", fill: v.txt });
        el("line", { x1: X0 - 60, y1: y, x2: W - 40, y2: y, stroke: LINHA, "stroke-width": "8", "stroke-linecap": "round" }, g);
        var marcas = el("g", {}, g);
        var veiculo = v.nome === "moto" ? moto(g, v.cor) : carro(g, v.cor);
        var vel = txt(g, 0, y - 96, "", { "text-anchor": "middle", "font-size": "28", "font-weight": "800", fill: v.txt, style: "font-variant-numeric:tabular-nums" });
        e.linhas.push({ v: v, y: y, marcas: marcas, veiculo: veiculo, vel: vel, feitas: 0 });
      });
      e.tempos = m.marcas || (function () { var a = []; for (var k = 0; k <= m.dur; k++) a.push(k); return a; })();
      return e;
    },
    desenha: function (e, t) {
      var m = e.m;
      e.relogio.textContent = "t = " + num(Math.floor(t * 10 + 1e-6) / 10) + " s";
      e.linhas.forEach(function (L) {
        while (L.feitas < e.tempos.length && e.tempos[L.feitas] <= t + 1e-6) {
          var tk = e.tempos[L.feitas], s = L.v.pos(tk), x = e.X0 + s * e.PX;
          var volta = L.v.vel(tk) < -1e-9, reacao = m === MODOS.parada && tk <= 0.8 + 1e-9;
          var cor = volta ? ROXO : (reacao ? AMAR : L.v.cor);
          var g = el("g", {}, L.marcas);
          if (volta) {
            el("line", { x1: x, y1: L.y - 20, x2: x, y2: L.y - 44, stroke: cor, "stroke-width": "5", "stroke-linecap": "round" }, g);
          } else {
            el("line", { x1: x, y1: L.y - 18, x2: x, y2: L.y + 18, stroke: cor, "stroke-width": "5", "stroke-linecap": "round" }, g);
            txt(g, x, L.y + 50, num(tk) + " s", { "text-anchor": "middle", "font-size": "26", "font-weight": "700", fill: CINZA });
          }
          if (volta) txt(g, x, L.y - 56, num(tk) + " s", { "text-anchor": "middle", "font-size": "26", "font-weight": "700", fill: ROXO });
          if (L.v.difs && L.feitas > 0) {
            var sa = L.v.pos(e.tempos[L.feitas - 1]), xa = e.X0 + sa * e.PX;
            var gd = el("g", {}, L.marcas);
            el("path", { d: "M" + (xa + 6) + " " + (L.y + 70) + " L" + (x - 6) + " " + (L.y + 70), stroke: L.v.cor, "stroke-width": "3", fill: "none" }, gd);
            txt(gd, (xa + x) / 2, L.y + 104, num(s - sa) + " m", { "text-anchor": "middle", "font-size": "26", "font-weight": "800", fill: L.v.txt });
            aparece(gd);
          }
          if (m === MODOS.parada && L.feitas === 1) {
            var gr = el("g", {}, L.marcas);
            el("rect", { x: e.X0, y: L.y + 62, width: x - e.X0, height: 12, rx: 6, fill: AMAR, opacity: ".8" }, gr);
            txt(gr, (e.X0 + x) / 2, L.y + 104, "reação (MU): 16 m", { "text-anchor": "middle", "font-size": "26", "font-weight": "800", fill: "#8A6500" });
            aparece(gr);
          }
          if (m === MODOS.parada && L.feitas === e.tempos.length - 1) {
            var x1 = e.X0 + 16 * e.PX, gf = el("g", {}, L.marcas);
            el("rect", { x: x1, y: L.y + 62, width: x - x1, height: 12, rx: 6, fill: TEAL, opacity: ".8" }, gf);
            txt(gf, (x1 + x) / 2, L.y + 104, "frenagem (MUV): 40 m", { "text-anchor": "middle", "font-size": "26", "font-weight": "800", fill: TEAL_F });
            aparece(gf);
          }
          if (m === MODOS.encontro && L.feitas === e.tempos.length - 1 && L.v.nome === "carro") {
            var ge = el("g", {}, L.marcas);
            el("line", { x1: x, y1: 40, x2: x, y2: L.y + 20, stroke: AMAR, "stroke-width": "4", "stroke-dasharray": "10 8" }, ge);
            txt(ge, x - 14, L.y + 96, "encontro: 96 m", { "text-anchor": "end", "font-size": "28", "font-weight": "800", fill: "#8A6500" });
            aparece(ge);
          }
          L.feitas++;
        }
        var sx = e.X0 + L.v.pos(t) * e.PX, vv = L.v.vel(t);
        var vira = vv < -1e-9;
        L.veiculo.setAttribute("transform", "translate(" + (vira ? sx - 48 : sx + 48) + " " + L.y + ")");
        L.veiculo._corpo.setAttribute("transform", vira ? "scale(-1 1) translate(96 0)" : "");
        L.vel.setAttribute("x", sx);
        L.vel.textContent = "v = " + num(vv) + " m/s";
      });
    }
  });

  /* ---------------- muv-graficos: s = 5 + 8t - 2t² ---------------- */
  window.QuarksAnimacoes["muv-graficos"] = unica({
    monta: function (box) {
      box.innerHTML = "";
      var svg = el("svg", { viewBox: "0 0 1180 640", width: 1180, height: 640, style: "overflow:visible;" + FONTE }, box);
      var e = { dur: 4, seg: 1.4 };
      e.relogio = txt(svg, 1170, 36, "t = 0 s", { "text-anchor": "end", "font-size": "36", "font-weight": "800", fill: ROXO_T, style: "font-variant-numeric:tabular-nums" });
      // pista: 0 a 15 m
      var PX = 60, X0 = 140, Y = 110;
      el("line", { x1: X0 - 40, y1: Y, x2: X0 + 15 * PX + 30, y2: Y, stroke: LINHA, "stroke-width": "8", "stroke-linecap": "round" }, svg);
      [0, 5, 10, 13, 15].forEach(function (s) {
        el("line", { x1: X0 + s * PX, y1: Y + 8, x2: X0 + s * PX, y2: Y + 24, stroke: "#BFB6E6", "stroke-width": "4" }, svg);
        txt(svg, X0 + s * PX, Y + 52, s + " m", { "text-anchor": "middle", "font-size": "24", "font-weight": "700", fill: s === 13 ? ROXO_T : CINZA });
      });
      e.car = carro(svg, TEAL);
      e.pista = { X0: X0, PX: PX, Y: Y };
      // gráfico s × t
      function eixos(ox, oy, w, h, ty, tx) {
        var g = el("g", {}, svg);
        el("path", { d: "M" + ox + " " + (oy - h) + " L" + ox + " " + oy + " L" + (ox + w) + " " + oy, stroke: "#292B2C", "stroke-width": "3", fill: "none" }, g);
        txt(g, ox + 10, oy - h - 6, ty, { "font-size": "26", "font-weight": "800", fill: "#292B2C" });
        txt(g, ox + w, oy - 14, tx, { "text-anchor": "end", "font-size": "24", "font-weight": "700", fill: "#292B2C" });
        return g;
      }
      // s: 0..14 m em 300 px; t: 0..4 s em 440 px
      var G1 = { ox: 60, oy: 600, sx: 110, sy: 300 / 14 };
      var g1 = eixos(G1.ox, G1.oy, 480, 330, "s (m)", "t (s)");
      [1, 2, 3, 4].forEach(function (k) { txt(g1, G1.ox + k * G1.sx, G1.oy + 30, k, { "text-anchor": "middle", "font-size": "22", fill: CINZA }); });
      [5, 13].forEach(function (s) {
        el("line", { x1: G1.ox - 6, y1: G1.oy - s * G1.sy, x2: G1.ox + 2 * G1.sx, y2: G1.oy - s * G1.sy, stroke: "#C9C1EC", "stroke-width": "2", "stroke-dasharray": "6 6" }, g1);
        txt(g1, G1.ox - 12, G1.oy - s * G1.sy + 8, s, { "text-anchor": "end", "font-size": "22", fill: CINZA });
      });
      el("line", { x1: G1.ox + 2 * G1.sx, y1: G1.oy, x2: G1.ox + 2 * G1.sx, y2: G1.oy - 13 * G1.sy, stroke: "#C9C1EC", "stroke-width": "2", "stroke-dasharray": "6 6" }, g1);
      e.curva1 = el("path", { d: "", stroke: TEAL, "stroke-width": "6", fill: "none", "stroke-linecap": "round" }, g1);
      e.ponto1 = el("circle", { r: 10, fill: TEAL, stroke: "#fff", "stroke-width": "3" }, g1);
      // gráfico v × t: v de -8 a 8
      var G2 = { ox: 680, oy: 460, sx: 110, sy: 140 / 8 };
      var g2 = el("g", {}, svg);
      el("path", { d: "M" + G2.ox + " " + (G2.oy - 170) + " L" + G2.ox + " " + (G2.oy + 170), stroke: "#292B2C", "stroke-width": "3", fill: "none" }, g2);
      el("path", { d: "M" + G2.ox + " " + G2.oy + " L" + (G2.ox + 480) + " " + G2.oy, stroke: "#292B2C", "stroke-width": "3", fill: "none" }, g2);
      txt(g2, G2.ox + 10, G2.oy - 176, "v (m/s)", { "font-size": "26", "font-weight": "800", fill: "#292B2C" });
      txt(g2, G2.ox + 480, G2.oy - 14, "t (s)", { "text-anchor": "end", "font-size": "24", "font-weight": "700", fill: "#292B2C" });
      [1, 3, 4].forEach(function (k) { txt(g2, G2.ox + k * G2.sx, G2.oy + 30, k, { "text-anchor": "middle", "font-size": "22", fill: CINZA }); });
      txt(g2, G2.ox + 2 * G2.sx, G2.oy - 14, "2", { "text-anchor": "middle", "font-size": "22", "font-weight": "800", fill: ROXO_T });
      [8, -8].forEach(function (v) { txt(g2, G2.ox - 12, G2.oy - v * G2.sy + 8, num(v), { "text-anchor": "end", "font-size": "22", fill: CINZA }); });
      e.curva2 = el("path", { d: "", stroke: ROXO, "stroke-width": "6", fill: "none", "stroke-linecap": "round" }, g2);
      e.ponto2 = el("circle", { r: 10, fill: ROXO, stroke: "#fff", "stroke-width": "3" }, g2);
      e.G1 = G1; e.G2 = G2;
      e.vertice = el("g", { opacity: "0" }, svg);
      el("circle", { cx: G1.ox + 2 * G1.sx, cy: G1.oy - 13 * G1.sy, r: 13, fill: "#FFD10C", stroke: "#fff", "stroke-width": "3" }, e.vertice);
      txt(e.vertice, G1.ox + 2 * G1.sx, G1.oy - 13 * G1.sy - 24, "vértice (2; 13)", { "text-anchor": "middle", "font-size": "24", "font-weight": "800", fill: ROXO_T });
      el("circle", { cx: G2.ox + 2 * G2.sx, cy: G2.oy, r: 13, fill: "#FFD10C", stroke: "#fff", "stroke-width": "3" }, e.vertice);
      txt(e.vertice, G2.ox + 2 * G2.sx + 22, G2.oy - 22, "v = 0", { "font-size": "24", "font-weight": "800", fill: ROXO_T });
      return e;
    },
    desenha: function (e, t) {
      function s(t) { return 5 + 8 * t - 2 * t * t; }
      function v(t) { return 8 - 4 * t; }
      e.relogio.textContent = "t = " + num(Math.floor(t * 10 + 1e-6) / 10) + " s";
      var P = e.pista, x = P.X0 + s(t) * P.PX, vira = v(t) < -1e-9;
      e.car.setAttribute("transform", "translate(" + (vira ? x - 48 : x + 48) + " " + P.Y + ")");
      e.car._corpo.setAttribute("transform", vira ? "scale(-1 1) translate(96 0)" : "");
      var d1 = "", d2 = "", n = Math.max(1, Math.round(t * 30));
      for (var k = 0; k <= n; k++) {
        var tk = t * k / n;
        d1 += (k ? " L" : "M") + (e.G1.ox + tk * e.G1.sx).toFixed(1) + " " + (e.G1.oy - s(tk) * e.G1.sy).toFixed(1);
        d2 += (k ? " L" : "M") + (e.G2.ox + tk * e.G2.sx).toFixed(1) + " " + (e.G2.oy - v(tk) * e.G2.sy).toFixed(1);
      }
      e.curva1.setAttribute("d", d1); e.curva2.setAttribute("d", d2);
      e.ponto1.setAttribute("cx", e.G1.ox + t * e.G1.sx); e.ponto1.setAttribute("cy", e.G1.oy - s(t) * e.G1.sy);
      e.ponto2.setAttribute("cx", e.G2.ox + t * e.G2.sx); e.ponto2.setAttribute("cy", e.G2.oy - v(t) * e.G2.sy);
      if (t >= 2 && e.vertice.getAttribute("opacity") === "0") aparece(e.vertice);
      if (t < 2) e.vertice.setAttribute("opacity", "0");
    }
  });

  /* ---------------- queda-estrobo ---------------- */
  window.QuarksAnimacoes["queda-estrobo"] = unica({
    monta: function (box) {
      box.innerHTML = "";
      var svg = el("svg", { viewBox: "0 0 560 640", width: 560, height: 640, style: "overflow:visible;" + FONTE }, box);
      var e = { dur: 4, seg: 1.3, Y0: 40, PY: 6.8, X: 170, feitas: 0 };
      e.relogio = txt(svg, 550, 40, "t = 0 s", { "text-anchor": "end", "font-size": "34", "font-weight": "800", fill: ROXO_T, style: "font-variant-numeric:tabular-nums" });
      el("line", { x1: e.X, y1: e.Y0 - 10, x2: e.X, y2: e.Y0 + 80 * e.PY + 20, stroke: LINHA, "stroke-width": "6", "stroke-dasharray": "4 10", "stroke-linecap": "round" }, svg);
      e.marcas = el("g", {}, svg);
      e.pedra = el("ellipse", { cx: e.X, cy: e.Y0, rx: 20, ry: 17, fill: CINZA, stroke: "#292B2C", "stroke-width": "3" }, svg);
      e.svg = svg;
      return e;
    },
    desenha: function (e, t) {
      e.relogio.textContent = "t = " + num(Math.floor(t * 10 + 1e-6) / 10) + " s";
      while (e.feitas <= 4 && e.feitas <= t + 1e-6) {
        var k = e.feitas, h = 5 * k * k, y = e.Y0 + h * e.PY, g = el("g", {}, e.marcas);
        el("ellipse", { cx: e.X, cy: y, rx: 20, ry: 17, fill: "#BFB6E6", opacity: ".8" }, g);
        el("line", { x1: e.X - 40, y1: y, x2: e.X - 70, y2: y, stroke: CINZA, "stroke-width": "3" }, g);
        txt(g, e.X - 80, y + 9, k + " s", { "text-anchor": "end", "font-size": "26", "font-weight": "700", fill: CINZA });
        if (k > 0) {
          var ya = e.Y0 + 5 * (k - 1) * (k - 1) * e.PY, gd = el("g", {}, e.marcas);
          el("path", { d: "M" + (e.X + 44) + " " + (ya + 4) + " Q" + (e.X + 60) + " " + ((ya + y) / 2) + " " + (e.X + 44) + " " + (y - 4), stroke: TEAL, "stroke-width": "4", fill: "none" }, gd);
          txt(gd, e.X + 70, (ya + y) / 2 + 9, (10 * k - 5) + " m", { "font-size": "28", "font-weight": "800", fill: TEAL_F });
          txt(gd, e.X + 190, (ya + y) / 2 + 9, "(" + (2 * k - 1) + ")", { "font-size": "26", "font-weight": "800", fill: ROXO_T });
          aparece(gd);
        }
        e.feitas++;
      }
      e.pedra.setAttribute("cy", e.Y0 + 5 * t * t * e.PY);
    }
  });

  /* ---------------- lanca-bola ---------------- */
  window.QuarksAnimacoes["lanca-bola"] = unica({
    monta: function (box) {
      var v0 = +(box.getAttribute("data-v0") || 20), ts = v0 / 10, H = v0 * v0 / 20;
      box.innerHTML = "";
      var svg = el("svg", { viewBox: "0 0 640 600", width: 640, height: 600, style: "overflow:visible;" + FONTE }, box);
      var e = { dur: 2 * ts, seg: 1.25, v0: v0, ts: ts, H: H, Y0: 560, PY: 480 / H, XS: 210, XD: 420, feitas: 0 };
      e.relogio = txt(svg, 630, 34, "t = 0 s", { "text-anchor": "end", "font-size": "34", "font-weight": "800", fill: ROXO_T, style: "font-variant-numeric:tabular-nums" });
      el("line", { x1: 110, y1: e.Y0 + 14, x2: 530, y2: e.Y0 + 14, stroke: "#BFB6E6", "stroke-width": "6", "stroke-linecap": "round" }, svg);
      txt(svg, e.XS, 34, "subida", { "text-anchor": "middle", "font-size": "24", "font-weight": "800", fill: TEAL_F });
      txt(svg, e.XD, 34, "descida", { "text-anchor": "middle", "font-size": "24", "font-weight": "800", fill: ROXO });
      el("line", { x1: 110, y1: e.Y0 - H * e.PY, x2: 530, y2: e.Y0 - H * e.PY, stroke: "#C9C1EC", "stroke-width": "2", "stroke-dasharray": "6 8" }, svg);
      txt(svg, 104, e.Y0 - H * e.PY + 8, "H = " + num(H) + " m", { "text-anchor": "end", "font-size": "24", "font-weight": "800", fill: ROXO_T });
      e.marcas = el("g", {}, svg);
      e.bola = el("circle", { cx: e.XS, cy: e.Y0, r: 18, fill: "#FFD10C", stroke: "#B08600", "stroke-width": "3" }, svg);
      e.vel = txt(svg, 0, 0, "", { "font-size": "26", "font-weight": "800", fill: ROXO_T, style: "font-variant-numeric:tabular-nums" });
      return e;
    },
    desenha: function (e, t) {
      function h(t) { return e.v0 * t - 5 * t * t; }
      e.relogio.textContent = "t = " + num(Math.floor(t * 10 + 1e-6) / 10) + " s";
      while (e.feitas <= 2 * e.ts + 1e-6 && e.feitas <= t + 1e-6) {
        var k = e.feitas, v = e.v0 - 10 * k, desce = k > e.ts + 1e-9, topo = Math.abs(k - e.ts) < 1e-9;
        var x = topo ? (e.XS + e.XD) / 2 : (desce ? e.XD : e.XS), y = e.Y0 - h(k) * e.PY, g = el("g", {}, e.marcas);
        el("circle", { cx: x, cy: y, r: 15, fill: "#FFF1B0", stroke: "#E0A800", "stroke-width": "2" }, g);
        if (!topo) seta(g, x + (desce ? 30 : -30), y, x + (desce ? 30 : -30), y - v * 3.2, desce ? ROXO : TEAL, 5);
        var lado = desce ? x + 52 : x - 52;
        txt(g, lado, y + 9, (v > 0 ? "+" : "") + num(v) + " m/s", { "text-anchor": desce ? "start" : "end", "font-size": "24", "font-weight": "800", fill: topo ? ROXO_T : (desce ? ROXO : TEAL_F) });
        txt(g, x, y + (topo ? -26 : 40), k + " s", { "text-anchor": "middle", "font-size": "22", "font-weight": "700", fill: CINZA });
        e.feitas++;
      }
      var desc = t > e.ts, tt = Math.min(t, 2 * e.ts), frac = desc ? Math.min(1, (tt - e.ts) / 0.4) : 0;
      var x = e.XS + (e.XD - e.XS) * (desc ? frac : 0);
      if (!desc && t > e.ts - 0.4) x = e.XS + (e.XD - e.XS) * 0.5 * (t - (e.ts - 0.4)) / 0.4;
      if (desc && frac < 1) x = (e.XS + e.XD) / 2 + (e.XD - e.XS) * 0.5 * frac;
      e.bola.setAttribute("cx", x);
      e.bola.setAttribute("cy", e.Y0 - h(tt) * e.PY);
    }
  });

  /* ---------------- queda-encontro: A = 25t - 5t², B = 50 - 5t² ---------------- */
  window.QuarksAnimacoes["queda-encontro"] = unica({
    monta: function (box) {
      box.innerHTML = "";
      var svg = el("svg", { viewBox: "0 0 560 640", width: 560, height: 640, style: "overflow:visible;" + FONTE }, box);
      var e = { dur: 2, seg: 2.2, Y0: 600, PY: 10.4, X: 260 };
      e.relogio = txt(svg, 550, 34, "t = 0 s", { "text-anchor": "end", "font-size": "34", "font-weight": "800", fill: ROXO_T, style: "font-variant-numeric:tabular-nums" });
      el("line", { x1: 60, y1: e.Y0 + 16, x2: 460, y2: e.Y0 + 16, stroke: "#BFB6E6", "stroke-width": "6", "stroke-linecap": "round" }, svg);
      el("line", { x1: 120, y1: e.Y0, x2: 120, y2: e.Y0 - 52 * e.PY, stroke: "#292B2C", "stroke-width": "3" }, svg);
      [0, 10, 20, 30, 40, 50].forEach(function (hh) {
        el("line", { x1: 112, y1: e.Y0 - hh * e.PY, x2: 128, y2: e.Y0 - hh * e.PY, stroke: "#292B2C", "stroke-width": "3" }, svg);
        txt(svg, 104, e.Y0 - hh * e.PY + 8, hh + " m", { "text-anchor": "end", "font-size": "22", "font-weight": "700", fill: CINZA });
      });
      el("line", { x1: e.X, y1: e.Y0 - 52 * e.PY, x2: e.X, y2: e.Y0, stroke: LINHA, "stroke-width": "4", "stroke-dasharray": "4 10" }, svg);
      e.A = el("circle", { cx: e.X, cy: e.Y0, r: 17, fill: TEAL, stroke: "#fff", "stroke-width": "3" }, svg);
      e.B = el("circle", { cx: e.X, cy: e.Y0 - 50 * e.PY, r: 17, fill: ROXO, stroke: "#fff", "stroke-width": "3" }, svg);
      e.tA = txt(svg, 0, 0, "A", { "font-size": "28", "font-weight": "800", fill: TEAL_F });
      e.tB = txt(svg, 0, 0, "B", { "font-size": "28", "font-weight": "800", fill: ROXO });
      e.fim = el("g", { opacity: "0" }, svg);
      el("line", { x1: 128, y1: e.Y0 - 30 * e.PY, x2: e.X + 200, y2: e.Y0 - 30 * e.PY, stroke: "#E0A800", "stroke-width": "4", "stroke-dasharray": "10 8" }, e.fim);
      txt(e.fim, e.X + 40, e.Y0 - 30 * e.PY + 50, "encontro: 30 m, t = 2 s", { "font-size": "26", "font-weight": "800", fill: "#8A6500" });
      return e;
    },
    desenha: function (e, t) {
      var hA = 25 * t - 5 * t * t, hB = 50 - 5 * t * t;
      e.relogio.textContent = "t = " + num(Math.floor(t * 10 + 1e-6) / 10) + " s";
      e.A.setAttribute("cy", e.Y0 - hA * e.PY); e.B.setAttribute("cy", e.Y0 - hB * e.PY);
      e.A.setAttribute("cx", e.X - (t >= 2 ? 16 : 0)); e.B.setAttribute("cx", e.X + (t >= 2 ? 16 : 0));
      e.tA.setAttribute("x", e.X - 66); e.tA.setAttribute("y", e.Y0 - hA * e.PY + 10);
      e.tB.setAttribute("x", e.X + 44); e.tB.setAttribute("y", e.Y0 - hB * e.PY + 10);
      if (t >= 2 && e.fim.getAttribute("opacity") === "0") aparece(e.fim);
      if (t < 2) e.fim.setAttribute("opacity", "0");
    }
  });

  document.addEventListener("DOMContentLoaded", function () {
    ["muv-pista", "muv-graficos", "queda-estrobo", "lanca-bola", "queda-encontro"].forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
