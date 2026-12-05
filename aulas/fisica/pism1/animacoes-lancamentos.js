/* Animações das partes de Lançamento horizontal e oblíquo (Física, PISM I).
   "lanc": a bola (ou as bolas) voa em parábola; quando pedido, as componentes da velocidade aparecem na bola
   (horizontal em verde-azulado, que não muda; vertical em amarelo, que muda 10 m/s a cada segundo) e
   ficam fotos nos instantes marcados. O caso vem de data-caso; os números são os da apostila (cap. 2, 2.5). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "Figtree,'Segoe UI',sans-serif";
  var G = 10;
  var COR = { d: "#0F8B8D", dForte: "#0B6B6D", roxo: "#6551D1", roxoT: "#3F2FA0", cinza: "#5E5A70", ouro: "#E0A800", ouroT: "#8A6A00", lilas: "#8C7BEA", chao: "#C9C0F0" };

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
  function num(x, d) {
    if (Math.abs(x) < 0.5 * Math.pow(10, -d)) x = 0;
    return x.toFixed(d).replace(".", ",").replace("-", "−");
  }
  function reduz() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }

  var R3 = Math.sqrt(3), R2 = Math.sqrt(2);
  var CASOS = {
    /* Duas bolas saem de 20 m no mesmo instante: uma solta, outra lançada a 15 m/s. Foto a cada 0,5 s. */
    "duas-bolas": {
      W: 1100, H: 600, x: [-6, 36], y: [0, 22], seg: 2.4,
      predio: 20, estrobo: 0.5, liga: true,
      bolas: [{ x0: 0, y0: 20, vx: 0, vy: 0, cor: COR.lilas, nome: "solta" }, { x0: 0, y0: 20, vx: 15, vy: 0, cor: COR.d, nome: "lançada a 15 m/s" }],
      leit: "t"
    },
    /* Bola que sai do telhado (20 m) a 15 m/s: fotos em 0, 1 s e 2 s, com as componentes. */
    horizontal: {
      W: 1100, H: 600, x: [-6, 36], y: [0, 22], seg: 2.2, k: 5.2,
      predio: 20, vetores: true, fotos: [0, 1, 2], modulo: true,
      bolas: [{ x0: 0, y0: 20, vx: 15, vy: 0, cor: COR.roxo }],
      leit: "vel"
    },
    /* Avião a 180 m e 50 m/s solta o pacote: o pacote fica sempre logo abaixo do avião. */
    pacote: {
      W: 1160, H: 600, x: [-20, 360], y: [0, 200], seg: 1.1,
      aviao: { v: 50, y: 180 }, alvo: 300, estrobo: 1, fio: true,
      bolas: [{ x0: 0, y0: 180, vx: 50, vy: 0, cor: COR.ouro, pacote: true }],
      leit: "pacote"
    },
    /* Chute a 20 m/s e 60°: componentes 10 m/s e 10√3 ≈ 17 m/s; topo em t = √3 ≈ 1,7 s. */
    obliquo: {
      W: 1200, H: 560, x: [-3, 38], y: [0, 17], seg: 1.7, k: 5.2,
      vetores: true, fotos: [0, R3 / 2, R3, 1.5 * R3, 2 * R3], rotFotos: true,
      bolas: [{ x0: 0, y0: 0, vx: 10, vy: 10 * R3, cor: COR.roxo }],
      leit: "vel"
    },
    /* Três chutes a 20 m/s: 30°, 45° e 60°. 30° e 60° caem no mesmo ponto; 45° vai mais longe. */
    angulos: {
      W: 1200, H: 520, x: [-2, 44], y: [0, 16.5], seg: 1.6,
      bolas: [
        { x0: 0, y0: 0, vx: 10 * R3, vy: 10, cor: COR.ouro, nome: "30°" },
        { x0: 0, y0: 0, vx: 10 * R2, vy: 10 * R2, cor: COR.roxo, nome: "45°" },
        { x0: 0, y0: 0, vx: 10, vy: 10 * R3, cor: COR.d, nome: "60°" }
      ],
      leit: "angulos"
    }
  };

  function pos(b, t) { return { x: b.x0 + b.vx * t, y: b.y0 + b.vy * t - G * t * t / 2, vx: b.vx, vy: b.vy - G * t }; }
  function tChao(b) { return (b.vy + Math.sqrt(b.vy * b.vy + 2 * G * b.y0)) / G; }

  function seta(pai, x, y, dx, dy, cor, larg, op) {
    var L = Math.sqrt(dx * dx + dy * dy), g = el("g", { opacity: op || 1 }, pai);
    if (L < 4) return g;
    var ux = dx / L, uy = dy / L, p = 16;
    el("line", { x1: x, y1: y, x2: x + dx - ux * p, y2: y + dy - uy * p, stroke: cor, "stroke-width": larg || 6, "stroke-linecap": "round" }, g);
    el("polygon", { points: [x + dx, y + dy, x + dx - ux * p * 1.4 - uy * 9, y + dy - uy * p * 1.4 + ux * 9, x + dx - ux * p * 1.4 + uy * 9, y + dy - uy * p * 1.4 - ux * 9].map(function (v) { return v.toFixed(1); }).join(" "), fill: cor }, g);
    return g;
  }

  function monta(box) {
    var C = CASOS[box.dataset.caso];
    box.innerHTML = "";
    var W = C.W, H = C.H, ml = 40, mr = 40, mt = 70, mb = 50;
    var esc = Math.min((W - ml - mr) / (C.x[1] - C.x[0]), (H - mt - mb) / (C.y[1] - C.y[0]));
    var X = function (x) { return ml + (x - C.x[0]) * esc; }, Y = function (y) { return H - mb - (y - C.y[0]) * esc; };
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, width: W, height: H, style: "overflow:visible;font-family:" + FONTE }, box);
    var e = { C: C, svg: svg, X: X, Y: Y, esc: esc, feitas: {}, est: 0 };
    el("line", { x1: X(C.x[0]), y1: Y(0), x2: X(C.x[1]), y2: Y(0), stroke: COR.chao, "stroke-width": 6, "stroke-linecap": "round" }, svg);
    if (C.predio) {
      el("rect", { x: X(C.x[0]) + 10, y: Y(C.predio), width: X(0) - X(C.x[0]) - 10, height: Y(0) - Y(C.predio), rx: 10, fill: "#EAE6FA", stroke: COR.chao, "stroke-width": 3 }, svg);
      txt(svg, X(C.x[0]) + 26, Y(C.predio / 2), C.predio + " m", { "font-size": 28, "font-weight": 800, fill: COR.roxoT });
      var mx = [0, 10, 20, 30];
      mx.forEach(function (m) { el("line", { x1: X(m), y1: Y(0) - 8, x2: X(m), y2: Y(0) + 8, stroke: COR.chao, "stroke-width": 4 }, svg); txt(svg, X(m), Y(0) + 38, m + " m", { "text-anchor": "middle", "font-size": 24, "font-weight": 700, fill: COR.cinza }); });
    }
    if (C.alvo !== undefined) {
      var hx = X(C.alvo);
      el("path", { d: "M" + (hx - 34) + " " + Y(0) + " V" + (Y(0) - 40) + " L" + hx + " " + (Y(0) - 70) + " L" + (hx + 34) + " " + (Y(0) - 40) + " V" + Y(0) + " Z", fill: "#EAE6FA", stroke: COR.lilas, "stroke-width": 4 }, svg);
      txt(svg, hx, Y(0) + 38, "comunidade (300 m)", { "text-anchor": "middle", "font-size": 24, "font-weight": 800, fill: COR.roxoT });
      txt(svg, X(0), Y(0) + 38, "0", { "text-anchor": "middle", "font-size": 24, "font-weight": 700, fill: COR.cinza });
    }
    if (C.leit === "angulos") {
      [10, 20, 30, 40].forEach(function (m) { el("line", { x1: X(m), y1: Y(0) - 8, x2: X(m), y2: Y(0) + 8, stroke: COR.chao, "stroke-width": 4 }, svg); txt(svg, X(m), Y(0) + 38, m + " m", { "text-anchor": "middle", "font-size": 24, "font-weight": 700, fill: COR.cinza }); });
    }
    e.fundo = el("g", {}, svg);
    e.trilhas = C.bolas.map(function (b) { return el("path", { fill: "none", stroke: b.cor, "stroke-width": 4, "stroke-dasharray": "2 10", "stroke-linecap": "round" }, svg); });
    if (C.aviao) {
      e.fio = el("line", { stroke: COR.lilas, "stroke-width": 3, "stroke-dasharray": "8 8" }, svg);
      e.aviao = el("g", {}, svg);
      el("path", { d: "M-70 -6 Q-60 -18 10 -16 Q40 -14 48 -2 Q40 10 10 10 L-60 10 Q-74 8 -70 -6 Z", fill: COR.roxo }, e.aviao);
      el("path", { d: "M-10 -14 L-34 -44 L-18 -44 L16 -14 Z M-6 8 L-30 34 L-14 34 L18 8 Z M-62 -6 L-74 -32 L-62 -32 L-46 -8 Z", fill: "#4B39B3" }, e.aviao);
      el("circle", { cx: 30, cy: -4, r: 5, fill: "#fff", opacity: ".85" }, e.aviao);
    }
    e.vet = el("g", {}, svg);
    e.bolas = C.bolas.map(function (b) {
      if (b.pacote) return el("rect", { width: 26, height: 22, x: -13, y: -11, rx: 4, fill: b.cor, stroke: "#fff", "stroke-width": 3 }, svg);
      return el("circle", { r: 15, fill: b.cor, stroke: "#fff", "stroke-width": 4 }, svg);
    });
    e.leit = txt(svg, W - 10, 32, "", { "text-anchor": "end", "font-size": 30, "font-weight": 800, fill: COR.roxoT, style: "font-variant-numeric:tabular-nums" });
    if (C.leit === "angulos") {
      e.leg = C.bolas.map(function (b, i) {
        var g = el("g", { transform: "translate(" + (W - 560) + " " + (20 + i * 44) + ")" }, svg);
        el("circle", { cx: 0, cy: 0, r: 12, fill: b.cor }, g);
        return txt(g, 26, 10, b.nome, { "font-size": 26, "font-weight": 800, fill: COR.roxoT, style: "font-variant-numeric:tabular-nums" });
      });
      e.leit.textContent = "";
    }
    if (C.bolas.length === 2 && C.bolas[0].nome) {
      C.bolas.forEach(function (b, i) {
        var g = el("g", { transform: "translate(" + (W - 380) + " " + (20 + i * 44) + ")" }, svg);
        el("circle", { cx: 0, cy: 0, r: 12, fill: b.cor }, g);
        txt(g, 24, 10, b.nome, { "font-size": 28, "font-weight": 800, fill: COR.roxoT });
      });
    }
    e.T = Math.max.apply(null, C.bolas.map(tChao));
    desenha(e, 0);
    return e;
  }

  function vetores(e, pai, b, t, op) {
    var p = pos(b, t), k = e.C.k, x = e.X(p.x), y = e.Y(p.y);
    seta(pai, x, y, p.vx * k, 0, COR.d, 6, op);
    seta(pai, x, y, 0, -p.vy * k, COR.ouro, 6, op);
    if (Math.abs(p.vy) > 0.3) seta(pai, x, y, p.vx * k, -p.vy * k, COR.roxo, 4, op * 0.9);
  }

  function desenha(e, t) {
    var C = e.C;
    C.bolas.forEach(function (b, i) {
      var tf = Math.min(t, tChao(b)), d = "", N = 80;
      for (var j = 0; j <= N; j++) { var p = pos(b, tf * j / N); d += (j ? "L" : "M") + e.X(p.x).toFixed(1) + " " + e.Y(p.y).toFixed(1) + " "; }
      e.trilhas[i].setAttribute("d", d);
      var q = pos(b, tf), bx = e.X(q.x), by = e.Y(q.y);
      if (b.pacote) e.bolas[i].setAttribute("transform", "translate(" + bx + " " + by + ")");
      else { e.bolas[i].setAttribute("cx", bx); e.bolas[i].setAttribute("cy", by); }
    });
    /* fotos estroboscópicas */
    if (C.estrobo) {
      while (e.est * C.estrobo <= t + 1e-6 && e.est * C.estrobo <= e.T + 1e-6) {
        var te = e.est * C.estrobo, ys = [];
        C.bolas.forEach(function (b) {
          var p = pos(b, Math.min(te, tChao(b)));
          if (b.pacote) el("rect", { x: e.X(p.x) - 10, y: e.Y(p.y) - 9, width: 20, height: 18, rx: 3, fill: b.cor, opacity: ".35" }, e.fundo);
          else el("circle", { cx: e.X(p.x), cy: e.Y(p.y), r: 13, fill: b.cor, opacity: ".35" }, e.fundo);
          ys.push(p);
        });
        if (C.liga && ys.length === 2) el("line", { x1: e.X(ys[0].x) + 16, y1: e.Y(ys[0].y), x2: e.X(ys[1].x) - 16, y2: e.Y(ys[1].y), stroke: COR.lilas, "stroke-width": 2, "stroke-dasharray": "6 8" }, e.fundo);
        if (C.aviao) el("line", { x1: e.X(C.aviao.v * te), y1: e.Y(C.aviao.y) + 16, x2: e.X(C.aviao.v * te), y2: e.Y(0), stroke: "#E4DEFB", "stroke-width": 2 }, e.fundo);
        e.est++;
      }
    }
    /* fotos com os vetores */
    if (C.fotos) C.fotos.forEach(function (tf, i) {
      if (t + 1e-6 >= tf && !e.feitas[i]) {
        e.feitas[i] = true;
        var b = C.bolas[0], p = pos(b, tf);
        el("circle", { cx: e.X(p.x), cy: e.Y(p.y), r: 13, fill: b.cor, opacity: ".35" }, e.fundo);
        vetores(e, e.fundo, b, tf, 0.4);
        if (C.rotFotos || i > 0) txt(e.fundo, e.X(p.x) + 14, e.Y(p.y) + (p.vy > 0.3 ? 46 : -26) + (Math.abs(p.vy) <= 0.3 ? -10 : 0), "vy = " + num(C.modulo ? Math.abs(p.vy) : p.vy, 0) + " m/s", { "font-size": 24, "font-weight": 800, fill: COR.ouroT, opacity: ".9" });
      }
    });
    e.vet.innerHTML = "";
    if (C.vetores) vetores(e, e.vet, C.bolas[0], Math.min(t, tChao(C.bolas[0])), 1);
    if (C.aviao) {
      var xa = e.X(C.aviao.v * t), ya = e.Y(C.aviao.y);
      e.aviao.setAttribute("transform", "translate(" + xa + " " + (ya - 6) + ")");
      var pb = pos(C.bolas[0], Math.min(t, tChao(C.bolas[0])));
      e.fio.setAttribute("x1", xa); e.fio.setAttribute("y1", ya + 12); e.fio.setAttribute("x2", e.X(pb.x)); e.fio.setAttribute("y2", e.Y(pb.y) - 12);
    }
    var b0 = C.bolas[0], tt = Math.min(t, tChao(b0)), q0 = pos(b0, tt);
    if (C.leit === "t") e.leit.textContent = "t = " + num(tt, 1) + " s";
    else if (C.leit === "vel") e.leit.textContent = "t = " + num(tt, 1) + " s · vx = " + num(q0.vx, 0) + " m/s · vy = " + num(C.modulo ? Math.abs(q0.vy) : q0.vy, 0) + " m/s · v = " + num(Math.sqrt(q0.vx * q0.vx + q0.vy * q0.vy), 0) + " m/s";
    else if (C.leit === "pacote") e.leit.textContent = "t = " + num(tt, 1) + " s · queda = " + num(180 - q0.y, 0) + " m · avançou = " + num(q0.x, 0) + " m";
    else if (C.leit === "angulos") C.bolas.forEach(function (b, i) {
      var tc = tChao(b), tb = Math.min(t, tc), p = pos(b, tb), H = b.vy * b.vy / (2 * G);
      e.leg[i].textContent = b.nome + (t >= tc - 1e-6 ? " · H = " + num(H, 0) + " m · A ≈ " + num(b.vx * tc, 1) + " m · " + num(tc, 1) + " s no ar" : " · t = " + num(tb, 1) + " s");
    });
  }

  window.QuarksAnimacoes.lanc = {
    roda: function (box, direto) {
      var e = box._estado = monta(box);
      if (direto || reduz()) { desenha(e, e.T); return; }
      var t0 = null;
      function quadro(agora) {
        if (box._estado !== e) return;
        if (t0 === null) t0 = agora;
        var t = Math.min(e.T, (agora - t0) / 1000 / e.C.seg);
        desenha(e, t);
        if (t < e.T) requestAnimationFrame(quadro);
      }
      requestAnimationFrame(quadro);
    },
    zera: function (box) { box._estado = monta(box); },
    inicia: function (box) { box._estado = monta(box); }
  };
})();

document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll('[data-anima="lanc"]').forEach(function (b) { window.QuarksAnimacoes.lanc.inicia(b); });
});
