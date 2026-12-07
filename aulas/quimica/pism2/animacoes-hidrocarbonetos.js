/* Animações de Hidrocarbonetos (Química, PISM II). Prefixo "hc-".
   Regra: só se movem na tela aberta e depois que a figura aparece (o motor chama roda/zera pelo data-anima-passo).
   Motor de moléculas (window.QuarksMolHc, usado também por animacoes-funcoes.js): cada animação é uma lista de
   estados (átomos com posição, ligações com ordem 1, 2 ou 3); a molécula passa de um estado para o outro devagar,
   os átomos que somem flutuam para cima e os que chegam aparecem no lugar; os átomos vibram de leve (1 px).
   - "hc-alcano":    metano → etano → propano → butano: a cadeia cresce e o rótulo conta os H (2n + 2).
   - "hc-insatura":  etano → eteno → etino: cada par de elétrons a mais entre os C expulsa 2 H (C₂H₆, C₂H₄, C₂H₂).
   - "hc-anel":      a cadeia do hexano se curva e fecha o anel; os 2 H das pontas saem (C₆H₁₄ → C₆H₁₂).
   - "hc-benzeno":   as duplas do anel trocam de lugar e depois viram o círculo: seis ligações iguais.
   - "hc-combustao": C₃H₈ + 5 O₂: as ligações se rompem e os átomos se juntam em 3 CO₂ e 4 H₂O.
   - "hc-torre":     destilação fracionada: cadeias curtas sobem até o alto da torre, as longas saem embaixo.
   - "hc-carvao":    barras do teor de carbono (turfa, linhito, hulha, antracito) crescendo uma a uma.
   Com prefers-reduced-motion, cada uma mostra direto o quadro final, parado. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

window.QuarksMolHc = window.QuarksMolHc || (function () {
  var NS = "http://www.w3.org/2000/svg";
  function reduz() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function el(tag, at, pai) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); if (pai) pai.appendChild(e); return e; }
  function suave(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function lerp(a, b, f) { return a + (b - a) * f; }
  var COR = {
    C: { f: "#292B2C", s: "#292B2C", t: "#fff", r: 25 },
    H: { f: "#fff", s: "#6551D1", t: "#3F2FA0", r: 17 },
    O: { f: "#D62839", s: "#A81E2C", t: "#fff", r: 24 },
    N: { f: "#14864E", s: "#0E6038", t: "#fff", r: 24 },
    Cl: { f: "#2FA36B", s: "#14864E", t: "#fff", r: 26 },
    R: { f: "#E4DEFB", s: "#6551D1", t: "#3F2FA0", r: 28 }
  };
  function tipo(s) { return COR[s] || (s.charAt(0) === "R" ? COR.R : COR.C); }

  /* cadeia aberta na horizontal: ordens = [ordem C1–C2, C2–C3, ...]; H completam 4 ligações.
     ids: Ci; Hi_a, Hi_b (cima, baixo), H1_c (ponta esquerda), Hn_r (ponta direita) */
  function cadeia(n, ordens, cx, cy, dx, prefixo) {
    var p = prefixo || "", A = {}, L = [], i, x0 = cx - (n - 1) * dx / 2, d = 68, dg = 50;
    ordens = ordens || [];
    for (i = 1; i <= n; i++) A[p + "C" + i] = ["C", x0 + (i - 1) * dx, cy];
    for (i = 1; i < n; i++) L.push([p + "C" + i, p + "C" + (i + 1), ordens[i - 1] || 1]);
    for (i = 1; i <= n; i++) {
      var x = x0 + (i - 1) * dx, usadas = (i > 1 ? (ordens[i - 2] || 1) : 0) + (i < n ? (ordens[i - 1] || 1) : 0);
      var k = 4 - usadas, ids, pos;
      if (n === 1) { ids = ["a", "b", "c", "r"]; pos = [[0, -d], [0, d], [-d, 0], [d, 0]]; }
      else if (i === 1) {
        ids = ["a", "b", "c"];
        pos = k === 3 ? [[0, -d], [0, d], [-d, 0]] : k === 2 ? [[-dg, -dg], [-dg, dg]] : [[-d, 0]];
      } else if (i === n) {
        ids = ["a", "b", "r"];
        pos = k === 3 ? [[0, -d], [0, d], [d, 0]] : k === 2 ? [[dg, -dg], [dg, dg]] : [[d, 0]];
      } else { ids = ["a", "b"]; pos = [[0, -d], [0, d]]; }
      for (var j = 0; j < k; j++) { var id = p + "H" + i + "_" + ids[j]; A[id] = ["H", x + pos[j][0], cy + pos[j][1]]; L.push([p + "C" + i, id, 1]); }
    }
    return { a: A, l: L };
  }
  /* anel de n carbonos (só simples), com 2 H por carbono apontando para fora; mesmos ids da cadeia */
  function anel(n, cx, cy, R, prefixo, comH) {
    var p = prefixo || "", A = {}, L = [], i;
    for (i = 1; i <= n; i++) {
      var ang = -Math.PI / 2 - Math.PI / n + (i - 1) * 2 * Math.PI / n;
      A[p + "C" + i] = ["C", cx + R * Math.cos(ang), cy + R * Math.sin(ang)];
      if (comH !== false) {
        var r2 = R + 66;
        A[p + "H" + i + "_a"] = ["H", cx + r2 * Math.cos(ang - .32), cy + r2 * Math.sin(ang - .32)];
        A[p + "H" + i + "_b"] = ["H", cx + r2 * Math.cos(ang + .32), cy + r2 * Math.sin(ang + .32)];
        L.push([p + "C" + i, p + "H" + i + "_a", 1], [p + "C" + i, p + "H" + i + "_b", 1]);
      }
      L.push([p + "C" + i, p + "C" + (i % n + 1), 1]);
    }
    return { a: A, l: L };
  }
  /* cadeia de n carbonos que se curva: cada ligação gira phi (graus) em relação à anterior; phi = 60 com n = 6
     dá o hexágono aberto. Os H giram para fora conforme a curva (s de 0 a 1). Mesmos ids da cadeia. */
  function curva(n, phi, cx, cy, L, s, fechado) {
    var P = [[0, 0]], dx = 1, dy = 0, i, A = {}, Lg = [], f = phi * Math.PI / 180;
    for (i = 1; i < n; i++) {
      P.push([P[i - 1][0] + L * dx, P[i - 1][1] + L * dy]);
      var nx = dx * Math.cos(f) - dy * Math.sin(f), ny = dx * Math.sin(f) + dy * Math.cos(f); dx = nx; dy = ny;
    }
    var x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, gx = 0, gy = 0;
    P.forEach(function (q) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); gx += q[0] / n; gy += q[1] / n; });
    var ox0 = (x0 + x1) / 2, oy0 = (y0 + y1) / 2, k = Math.min(1, 560 / Math.max(1, x1 - x0), 220 / Math.max(1, y1 - y0));
    P = P.map(function (q) { return [(q[0] - ox0) * k + cx, (q[1] - oy0) * k + cy]; });
    gx = (gx - ox0) * k + cx; gy = (gy - oy0) * k + cy;
    var d = 68, ab = 35 * Math.PI / 180;
    for (i = 0; i < n; i++) {
      var a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)], tx = b[0] - a[0], ty = b[1] - a[1], tt = Math.sqrt(tx * tx + ty * ty);
      tx /= tt; ty /= tt;
      var nx = ty, ny = -tx;                                   /* normal "para cima" */
      if (s > 0 && (P[i][0] - gx) * nx + (P[i][1] - gy) * ny < 0) { nx = -nx; ny = -ny; } /* para fora da curva */
      var base = Math.atan2(ny, nx), id = "C" + (i + 1);
      var sa = Math.min(1, s * 2.5), angA = base - ab * sa, angB = base + Math.PI - (Math.PI - ab) * sa;
      A[id] = ["C", P[i][0], P[i][1]];
      A["H" + (i + 1) + "_a"] = ["H", P[i][0] + d * Math.cos(angA), P[i][1] + d * Math.sin(angA)];
      A["H" + (i + 1) + "_b"] = ["H", P[i][0] + d * Math.cos(angB), P[i][1] + d * Math.sin(angB)];
      Lg.push([id, "H" + (i + 1) + "_a", 1], [id, "H" + (i + 1) + "_b", 1]);
      if (i < n - 1) Lg.push([id, "C" + (i + 2), 1]);
    }
    if (fechado) Lg.push(["C1", "C" + n, 1]);
    else {
      var t0x = P[1][0] - P[0][0], t0y = P[1][1] - P[0][1], t0 = Math.sqrt(t0x * t0x + t0y * t0y);
      var t1x = P[n - 1][0] - P[n - 2][0], t1y = P[n - 1][1] - P[n - 2][1], t1 = Math.sqrt(t1x * t1x + t1y * t1y);
      A.H1_c = ["H", P[0][0] - d * t0x / t0, P[0][1] - d * t0y / t0]; Lg.push(["C1", "H1_c", 1]);
      A["H" + n + "_r"] = ["H", P[n - 1][0] + d * t1x / t1, P[n - 1][1] + d * t1y / t1]; Lg.push(["C" + n, "H" + n + "_r", 1]);
    }
    return { a: A, l: Lg };
  }
  function junta() { var A = {}, L = []; for (var i = 0; i < arguments.length; i++) { var m = arguments[i]; for (var k in m.a) A[k] = m.a[k]; L = L.concat(m.l); } return { a: A, l: L }; }

  /* config das três linhas de uma ligação para uma ordem inteira: [opacidade, deslocamento] de meio, cima, baixo */
  var CFG = [[[0, 0], [0, 0], [0, 0]], [[1, 0], [0, 0], [0, 0]], [[0, 0], [1, 8], [1, 8]], [[1, 0], [1, 12], [1, 12]]];
  function cfg(o) {
    o = Math.max(0, Math.min(3, o)); var a = Math.floor(o), b = Math.min(3, a + 1), f = o - a;
    return [0, 1, 2].map(function (k) { return [lerp(CFG[a][k][0], CFG[b][k][0], f), lerp(CFG[a][k][1], CFG[b][k][1], f)]; });
  }

  function monta(box, spec) {
    if (box._m) return box._m;
    var w = spec.w, h = spec.h;
    box.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", "aria-hidden": "true" }, box);
    var gL = el("g", {}, svg), gA = el("g", {}, svg), gT = el("g", {}, svg);
    var ids = {}, chaves = {};
    spec.est.forEach(function (e) {
      for (var k in e.a) ids[k] = e.a[k][0];
      e.l.forEach(function (l) { chaves[[l[0], l[1]].sort().join("|")] = 1; });
    });
    var M = { spec: spec, at: {}, lig: {}, svg: svg };
    if (spec.circ) M.circ = el("circle", { cx: spec.circ[0], cy: spec.circ[1], r: spec.circ[2], fill: "none", stroke: "#292B2C", "stroke-width": 5, opacity: 0 }, gL);
    if (spec.halo) M.halo = el("circle", { r: 40, fill: "#FFD10C", "fill-opacity": .55, stroke: "#E0B400", "stroke-width": 3, opacity: 0 }, gL);
    Object.keys(chaves).forEach(function (c) {
      M.lig[c] = [0, 1, 2].map(function () { return el("line", { stroke: "#292B2C", "stroke-width": 5, "stroke-linecap": "round", opacity: 0 }, gL); });
    });
    Object.keys(ids).forEach(function (id, n) {
      var s = ids[id], T = tipo(s), g = el("g", {}, gA);
      if (s !== "" && s !== "·") {
        if (s.charAt(0) === "R") el("rect", { x: -T.r - 8, y: -T.r, width: 2 * T.r + 16, height: 2 * T.r, rx: T.r, fill: T.f, stroke: T.s, "stroke-width": 3 }, g);
        else el("circle", { r: T.r, fill: T.f, stroke: T.s, "stroke-width": 3 }, g);
        var t = el("text", { y: s === "H" ? 7 : 10, "text-anchor": "middle", "font-family": "Bricolage Grotesque,sans-serif", "font-weight": 800, "font-size": s === "H" ? 21 : (s.length > 1 ? 24 : 28), fill: T.t }, g);
        t.textContent = s;
      }
      M.at[id] = { g: g, s: s, fase: n * 1.7 };
    });
    M.rot = [0, 1].map(function () {
      return el("text", { x: spec.rx != null ? spec.rx : w / 2, y: spec.ry != null ? spec.ry : h - 24, "text-anchor": "middle", "font-family": "Figtree,sans-serif", "font-weight": 700, "font-size": spec.rf || 32, fill: "#3F2FA0", opacity: 0 }, gT);
    });
    box._m = M;
    return M;
  }

  /* posição de um átomo no estado e (ou herdada do vizinho, com opacidade 0 e um pouco acima) */
  function lugar(spec, i, id) {
    var e = spec.est[i].a[id];
    if (e) return [e[1], e[2], e[3] == null ? 1 : e[3]];
    for (var d = 1; d < spec.est.length; d++) {
      var j = [i - d, i + d];
      for (var q = 0; q < 2; q++) {
        var k = (j[q] + spec.est.length) % spec.est.length, o = spec.est[k].a[id];
        if (o) return [o[1], o[2] - (spec.sobe == null ? 60 : spec.sobe), 0];
      }
    }
    return [0, 0, 0];
  }
  function ordem(spec, i, c) {
    var L = spec.est[i].l;
    for (var k = 0; k < L.length; k++) if ([L[k][0], L[k][1]].sort().join("|") === c) return L[k][2];
    return 0;
  }

  /* desenha no tempo t (s); devolve nada. f = fração da transição do estado i para o i+1 */
  function desenha(M, i, j, f, t) {
    var spec = M.spec, P = {}, vib = spec.vib == null ? 1.2 : spec.vib;
    for (var id in M.at) {
      var a = lugar(spec, i, id), b = lugar(spec, j, id), A = M.at[id];
      var x = lerp(a[0], b[0], f) + vib * Math.sin(t * 2.3 + A.fase), y = lerp(a[1], b[1], f) + vib * Math.cos(t * 1.9 + A.fase * 1.3), op = lerp(a[2], b[2], f);
      P[id] = [x, y, op];
      A.g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")");
      A.g.setAttribute("opacity", op.toFixed(2));
    }
    for (var c in M.lig) {
      var par = c.split("|"), p = P[par[0]], q = P[par[1]];
      var o = lerp(ordem(spec, i, c), ordem(spec, j, c), f), cf = cfg(o);
      var dx = q[0] - p[0], dy = q[1] - p[1], dd = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / dd, uy = dy / dd;
      var rp = M.at[par[0]].s === "" || M.at[par[0]].s === "·" ? 0 : 14, rq = M.at[par[1]].s === "" || M.at[par[1]].s === "·" ? 0 : 14;
      var vis = Math.min(p[2], q[2]);
      M.lig[c].forEach(function (ln, k) {
        var off = k === 0 ? 0 : (k === 1 ? -cf[k][1] : cf[k][1]);
        ln.setAttribute("x1", (p[0] + ux * rp - uy * off).toFixed(1)); ln.setAttribute("y1", (p[1] + uy * rp + ux * off).toFixed(1));
        ln.setAttribute("x2", (q[0] - ux * rq - uy * off).toFixed(1)); ln.setAttribute("y2", (q[1] - uy * rq + ux * off).toFixed(1));
        ln.setAttribute("opacity", (cf[k][0] * vis).toFixed(2));
      });
    }
    if (M.circ) M.circ.setAttribute("opacity", lerp(spec.est[i].c || 0, spec.est[j].c || 0, f).toFixed(2));
    if (M.halo) {
      var hi = spec.est[i].hl, hj = spec.est[j].hl, pa = hi ? P[hi] : null, pb = hj ? P[hj] : null;
      var pp = pa && pb ? [lerp(pa[0], pb[0], f), lerp(pa[1], pb[1], f)] : (pa || pb);
      if (pp) { M.halo.setAttribute("cx", pp[0].toFixed(1)); M.halo.setAttribute("cy", pp[1].toFixed(1)); }
      M.halo.setAttribute("opacity", lerp(hi ? 1 : 0, hj ? 1 : 0, f).toFixed(2));
    }
    var ri = spec.est[i].r || "", rj = spec.est[j].r || "";
    if (M.rot[0].textContent !== ri) M.rot[0].textContent = ri;
    if (M.rot[1].textContent !== rj) M.rot[1].textContent = rj;
    M.rot[0].setAttribute("opacity", ri === rj ? 1 : (1 - Math.min(1, f * 2)).toFixed(2));
    M.rot[1].setAttribute("opacity", ri === rj ? 0 : Math.max(0, f * 2 - 1).toFixed(2));
  }

  /* linha do tempo: cada estado fica "pausa" s (ou o seu p) e passa ao seguinte em "trans" s (ou o seu t);
     com ciclo, o último volta ao primeiro */
  function quadro(M, t) {
    var s = M.spec, n = s.est.length, P = s.pausa || 2.6, TR = s.trans || 1.8, k, total = 0;
    var dur = s.est.map(function (e) { return [e.p == null ? P : e.p, e.t == null ? TR : e.t]; });
    var m = s.ciclo ? n : n - 1;
    for (k = 0; k < m; k++) total += dur[k][0] + dur[k][1];
    var u = s.ciclo ? t % total : t;
    if (!s.ciclo && u >= total) { desenha(M, n - 1, n - 1, 0, t); return; }
    for (k = 0; k < m; k++) {
      var d = dur[k][0] + dur[k][1];
      if (u < d) { var r = u; desenha(M, k, (k + 1) % n, r < dur[k][0] ? 0 : (s.est[k].lin ? (r - dur[k][0]) / dur[k][1] : suave((r - dur[k][0]) / dur[k][1])), t); return; }
      u -= d;
    }
    desenha(M, n - 1, n - 1, 0, t);
  }

  function registra(nome, fazSpec) {
    function prep(box) { var M = monta(box, fazSpec(box)); box._vez = (box._vez || 0) + 1; return M; }
    window.QuarksAnimacoes[nome] = {
      inicia: function (box) { var M = prep(box); desenha(M, 0, 0, 0, 0); },
      zera: function (box) { var M = prep(box); desenha(M, 0, 0, 0, 0); },
      roda: function (box) {
        var M = prep(box), s = M.spec;
        if (reduz()) { var k = s.parado == null ? s.est.length - 1 : s.parado; desenha(M, k, k, 0, 0); return; }
        var vez = box._vez, t0 = null, ult = 0;
        function q(agora) {
          if (box._vez !== vez) return;
          if (t0 === null) t0 = agora;
          if (agora - ult > 33) { ult = agora; quadro(M, (agora - t0) / 1000); }
          requestAnimationFrame(q);
        }
        requestAnimationFrame(q);
      }
    };
    document.addEventListener("DOMContentLoaded", function () {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  }
  return { registra: registra, cadeia: cadeia, anel: anel, curva: curva, junta: junta, reduz: reduz, el: el, suave: suave };
})();

(function () {
  var Mol = window.QuarksMolHc, cadeia = Mol.cadeia;
  function com(m, extra) { for (var k in extra) m[k] = extra[k]; return m; }

  /* ---------- a cadeia dos alcanos cresce ---------- */
  Mol.registra("hc-alcano", function () {
    var nomes = ["metano · CH₄", "etano · C₂H₆", "propano · C₃H₈", "butano · C₄H₁₀"];
    var est = [1, 2, 3, 4].map(function (n, k) { return com(cadeia(n, [], 470, 200, 130), { r: nomes[k] + "   (2 · " + n + " + 2 = " + (2 * n + 2) + " H)" }); });
    return { w: 940, h: 400, est: est, pausa: 2.4, trans: 1.8, ciclo: true, ry: 372, rf: 30 };
  });

  /* ---------- cada dupla ou tripla tira H ---------- */
  Mol.registra("hc-insatura", function () {
    return {
      w: 760, h: 380, ciclo: true, pausa: 2.8, trans: 1.8, ry: 350, rf: 30,
      est: [
        com(cadeia(2, [1], 380, 170, 150), { r: "etano · C₂H₆ · CₙH₂ₙ₊₂" }),
        com(cadeia(2, [2], 380, 170, 150), { r: "eteno · C₂H₄ · CₙH₂ₙ" }),
        com(cadeia(2, [3], 380, 170, 150), { r: "etino · C₂H₂ · CₙH₂ₙ₋₂" })
      ]
    };
  });

  /* ---------- a cadeia fecha o anel ---------- */
  Mol.registra("hc-anel", function () {
    var est = [], k, passos = [0, .25, .5, .75, 1];
    for (k = 0; k < passos.length; k++) {
      var e = Mol.curva(6, 60 * passos[k], 400, 200, 110, passos[k]);
      e.r = "hexano · C₆H₁₄ (cadeia aberta)"; e.p = k === 0 ? 2.6 : 0; e.t = .8; e.lin = k > 0 && k < passos.length - 1;
      est.push(e);
    }
    est[0].lin = true;
    var f = Mol.curva(6, 60, 400, 200, 110, 1, true); f.r = "ciclo-hexano · C₆H₁₂ (o anel tira 2 H)"; f.p = 3; f.t = 2.2;
    est.push(f);
    return { w: 800, h: 430, ciclo: true, ry: 410, rf: 30, est: est };
  });

  /* ---------- benzeno: duplas que se espalham pelo anel ---------- */
  Mol.registra("hc-benzeno", function () {
    function benz(alt, comCirc) {
      var m = Mol.anel(6, 300, 200, 130, "", false), A = {}, L = [];
      for (var k in m.a) A[k] = ["", m.a[k][1], m.a[k][2]];
      for (var i = 1; i <= 6; i++) L.push(["C" + i, "C" + (i % 6 + 1), comCirc ? 1 : ((i + alt) % 2 ? 2 : 1)]);
      return { a: A, l: L, c: comCirc ? 1 : 0 };
    }
    var e1 = benz(0), e2 = benz(1), e3 = benz(0, true);
    e1.r = "duplas aqui…"; e2.r = "…ou ali?"; e3.r = "seis ligações iguais (0,140 nm)";
    return { w: 600, h: 420, circ: [300, 200, 80], est: [e1, e2, e1, e2, e3], pausa: 1.6, trans: 1.4, ciclo: false, ry: 400, rf: 30, vib: 0 };
  });

  /* ---------- combustão completa do propano ---------- */
  Mol.registra("hc-combustao", function () {
    var A0 = {}, L0 = [], A1 = {}, L1 = [], A2 = {}, L2 = [];
    var pr = cadeia(3, [], 230, 210, 100);
    var map = {}, hs = 0;
    for (var k in pr.a) { if (pr.a[k][0] === "H") { hs++; map[k] = "H" + hs; } else map[k] = k; }
    for (k in pr.a) A0[map[k]] = pr.a[k];
    pr.l.forEach(function (l) { L0.push([map[l[0]], map[l[1]], l[2]]); });
    var i, o = 0;
    for (i = 0; i < 5; i++) { /* 5 O2 à direita */
      var x = 560 + (i % 2) * 170, y = 70 + i * 66;
      A0["O" + (++o)] = ["O", x, y]; A0["O" + (++o)] = ["O", x + 62, y]; L0.push(["O" + (o - 1), "O" + o, 2]);
    }
    /* átomos soltos no meio */
    var ids = Object.keys(A0);
    ids.forEach(function (id, n) { var a = A0[id]; A1[id] = [a[0], 260 + (n % 6) * 90 + (Math.floor(n / 6) % 2) * 40, 70 + Math.floor(n / 6) * 80]; });
    /* produtos: 3 CO2 em cima, 4 H2O embaixo */
    var oi = 0;
    for (i = 1; i <= 3; i++) {
      var cx = 160 + (i - 1) * 230, cy = 100;
      A2["C" + i] = ["C", cx, cy]; A2["O" + (++oi)] = ["O", cx - 66, cy]; A2["O" + (++oi)] = ["O", cx + 66, cy];
      L2.push(["C" + i, "O" + (oi - 1), 2], ["C" + i, "O" + oi, 2]);
    }
    for (i = 1; i <= 4; i++) {
      var wx = 140 + (i - 1) * 180, wy = 270;
      A2["O" + (++oi)] = ["O", wx, wy]; A2["H" + (2 * i - 1)] = ["H", wx - 50, wy + 40]; A2["H" + (2 * i)] = ["H", wx + 50, wy + 40];
      L2.push(["O" + oi, "H" + (2 * i - 1), 1], ["O" + oi, "H" + (2 * i), 1]);
    }
    return {
      w: 880, h: 420, pausa: 2.4, trans: 2.0, ciclo: true, ry: 400, rf: 30,
      est: [
        { a: A0, l: L0, r: "C₃H₈ + 5 O₂" },
        { a: A1, l: L1, r: "as ligações se rompem…" },
        { a: A2, l: L2, r: "3 CO₂ + 4 H₂O: os 10 átomos de O foram usados" }
      ]
    };
  });

  /* ---------- torre de destilação fracionada ---------- */
  (function () {
    var el = Mol.el, FR = [
      { n: "gás (GLP)", c: "1 a 4 C", y: 70, k: 2 },
      { n: "gasolina e nafta", c: "5 a 10 C", y: 160, k: 3 },
      { n: "querosene", c: "10 a 16 C", y: 250, k: 4 },
      { n: "óleo diesel", c: "15 a 20 C", y: 340, k: 5 },
      { n: "resíduo", c: "acima de 20 C", y: 440, k: 7 }
    ];
    function monta(box) {
      if (box._t) return box._t;
      box.innerHTML = "";
      var svg = el("svg", { viewBox: "0 0 760 520", width: "100%", height: "100%", "aria-hidden": "true" }, box);
      var def = el("defs", {}, svg), gr = el("linearGradient", { id: "hcGrad", x1: 0, y1: 1, x2: 0, y2: 0 }, def);
      el("stop", { offset: "0", "stop-color": "#F6B8A8" }, gr); el("stop", { offset: "1", "stop-color": "#EFEBFF" }, gr);
      el("rect", { x: 210, y: 30, width: 170, height: 450, rx: 50, fill: "url(#hcGrad)", stroke: "#3A2196", "stroke-width": 4 }, svg);
      for (var k = 1; k < 5; k++) el("line", { x1: 225, x2: 365, y1: 30 + k * 90, y2: 30 + k * 90, stroke: "#6551D1", "stroke-width": 2.5, opacity: .5 }, svg);
      el("path", { d: "M30 440 H200", stroke: "#3A2196", "stroke-width": 6, "stroke-linecap": "round" }, svg);
      el("path", { d: "M200 440 l-18 -12 v24z", fill: "#3A2196" }, svg);
      var t = el("text", { x: 30, y: 420, "font-family": "Figtree,sans-serif", "font-size": 22, "font-weight": 700, fill: "#292B2C" }, svg); t.textContent = "petróleo a 400 °C";
      t = el("text", { x: 295, y: 20, "text-anchor": "middle", "font-family": "Figtree,sans-serif", "font-size": 20, fill: "#3F2FA0" }, svg); t.textContent = "mais frio";
      t = el("text", { x: 295, y: 508, "text-anchor": "middle", "font-family": "Figtree,sans-serif", "font-size": 20, fill: "#A81E2C" }, svg); t.textContent = "mais quente";
      FR.forEach(function (f) {
        el("path", { d: "M380 " + f.y + " H440", stroke: "#3A2196", "stroke-width": 5, "stroke-linecap": "round" }, svg);
        el("path", { d: "M448 " + f.y + " l-16 -11 v22z", fill: "#3A2196" }, svg);
        var a = el("text", { x: 460, y: f.y - 2, "font-family": "Figtree,sans-serif", "font-size": 24, "font-weight": 800, fill: "#3F2FA0" }, svg); a.textContent = f.n;
        var b = el("text", { x: 460, y: f.y + 24, "font-family": "Figtree,sans-serif", "font-size": 20, fill: "#292B2C" }, svg); b.textContent = f.c;
      });
      var gm = el("g", {}, svg), mol = [];
      for (var i = 0; i < 15; i++) {
        var fr = FR[i % 5], g = el("g", {}, gm);
        for (var j = 0; j < fr.k; j++) el("circle", { cx: j * 11 - (fr.k - 1) * 5.5, cy: (j % 2) * 7 - 3.5, r: 5.5, fill: "#292B2C" }, g);
        mol.push({ g: g, fr: fr, atraso: i * 1.15 + (i % 5) * .3 });
      }
      box._t = { mol: mol };
      return box._t;
    }
    function desenha(T, t) {
      T.mol.forEach(function (m) {
        var ciclo = 8.6, u = ((t - m.atraso) % ciclo + ciclo) % ciclo, x, y, op = 1;
        if (t < m.atraso) { m.g.setAttribute("opacity", 0); return; }
        var ySaida = m.fr.y, xs = 240 + (m.atraso * 37) % 110;
        if (u < 1.2) { x = 60 + u / 1.2 * 170; y = 440; }
        else if (u < 1.2 + 4) { var f = Mol.suave((u - 1.2) / 4); x = 230 + (xs - 230) * Math.min(1, f * 3); y = 440 + (ySaida - 440) * f; }
        else if (u < 7.2) { var g2 = (u - 5.2) / 2; x = xs + (470 - xs) * g2; y = ySaida + 8; op = 1 - Math.max(0, g2 - .7) / .3; }
        else { x = 470; y = ySaida; op = 0; }
        m.g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")");
        m.g.setAttribute("opacity", op.toFixed(2));
      });
    }
    function prep(box) { var T = monta(box); box._vez = (box._vez || 0) + 1; return T; }
    window.QuarksAnimacoes["hc-torre"] = {
      inicia: function (box) { desenha(prep(box), 0); },
      zera: function (box) { desenha(prep(box), 0); },
      roda: function (box) {
        var T = prep(box);
        if (Mol.reduz()) { T.mol.forEach(function (m, i) { m.atraso = 0; }); desenha(T, 4.6); return; }
        var vez = box._vez, t0 = null, ult = 0;
        function q(a) { if (box._vez !== vez) return; if (t0 === null) t0 = a; if (a - ult > 33) { ult = a; desenha(T, (a - t0) / 1000); } requestAnimationFrame(q); }
        requestAnimationFrame(q);
      }
    };
    document.addEventListener("DOMContentLoaded", function () {
      document.querySelectorAll('[data-anima="hc-torre"]').forEach(function (b) { window.QuarksAnimacoes["hc-torre"].inicia(b); });
    });
  })();

  /* ---------- teor de carbono nos carvões ---------- */
  (function () {
    var el = Mol.el, TIPOS = [["turfa", 60, 65, "#C9BFF7"], ["linhito", 65, 80, "#8F7FE6"], ["hulha", 80, 90, "#6551D1"], ["antracito", 90, 95, "#3A2196"]];
    function X(p) { return 170 + (p - 50) * 9; }
    function monta(box) {
      if (box._c) return box._c;
      box.innerHTML = "";
      var svg = el("svg", { viewBox: "0 0 760 400", width: "100%", height: "100%", "aria-hidden": "true" }, box), barras = [];
      [50, 60, 70, 80, 90, 100].forEach(function (p) {
        el("line", { x1: X(p), x2: X(p), y1: 40, y2: 330, stroke: "#E4DEFB", "stroke-width": 2 }, svg);
        var t = el("text", { x: X(p), y: 360, "text-anchor": "middle", "font-family": "Figtree,sans-serif", "font-size": 20, fill: "#5E5A70" }, svg); t.textContent = p + "%";
      });
      var t2 = el("text", { x: 465, y: 392, "text-anchor": "middle", "font-family": "Figtree,sans-serif", "font-size": 20, fill: "#292B2C" }, svg); t2.textContent = "carbono (% em massa, aproximado)";
      TIPOS.forEach(function (tp, k) {
        var y = 60 + k * 68, n = el("text", { x: 160, y: y + 30, "text-anchor": "end", "font-family": "Figtree,sans-serif", "font-size": 26, "font-weight": 700, fill: "#292B2C" }, svg);
        n.textContent = tp[0];
        var r = el("rect", { x: X(tp[1]), y: y, width: 0, height: 44, rx: 10, fill: tp[3] }, svg);
        var v = el("text", { x: X(tp[2]) + 12, y: y + 30, "font-family": "Figtree,sans-serif", "font-size": 22, fill: "#292B2C", opacity: 0 }, svg); v.textContent = tp[1] + " a " + tp[2] + "%";
        barras.push({ r: r, v: v, w: X(tp[2]) - X(tp[1]) });
      });
      box._c = barras; return barras;
    }
    function desenha(B, t) {
      B.forEach(function (b, k) { var f = Mol.suave((t - k * 1.1) / 1.2); b.r.setAttribute("width", (b.w * f).toFixed(1)); b.v.setAttribute("opacity", f.toFixed(2)); });
    }
    function prep(box) { var B = monta(box); box._vez = (box._vez || 0) + 1; return B; }
    window.QuarksAnimacoes["hc-carvao"] = {
      inicia: function (box) { desenha(prep(box), 0); },
      zera: function (box) { desenha(prep(box), 0); },
      roda: function (box) {
        var B = prep(box);
        if (Mol.reduz()) { desenha(B, 99); return; }
        var vez = box._vez, t0 = null;
        function q(a) { if (box._vez !== vez) return; if (t0 === null) t0 = a; var t = (a - t0) / 1000; desenha(B, t); if (t < 6) requestAnimationFrame(q); }
        requestAnimationFrame(q);
      }
    };
    document.addEventListener("DOMContentLoaded", function () {
      document.querySelectorAll('[data-anima="hc-carvao"]').forEach(function (b) { window.QuarksAnimacoes["hc-carvao"].inicia(b); });
    });
  })();
})();
