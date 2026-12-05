/* Animações de Ligações químicas (Química, PISM I).
   Regra: só se movem na tela aberta e depois que a figura aparece (data-anima-passo); o motor chama roda/zera.
   Com prefers-reduced-motion, cada uma mostra o quadro final, parado. Sorteios fixos (iguais em toda gravação).
   - qe-transfere: o metal passa o(s) elétron(s) da camada de valência para o ametal; os dois ficam com a camada
     de um gás nobre, viram íons (aparecem as cargas) e se aproximam. data-m="Na|2,8,1" data-a="Cl|2,8,7"
     data-k (quantos átomos do ametal) data-s (escala) data-w data-h.
   - qe-reticulo: o retículo cristalino do NaCl em 3D, girando devagar (uma volta em 30 s), íons vibrando no lugar.
   - qe-quebra: uma camada do cristal é empurrada. data-tipo="ionico": cargas iguais ficam frente a frente,
     se repelem e o cristal racha. data-tipo="metal": as camadas de cátions deslizam no mar de elétrons e nada racha.
   - qe-lampada: teste da lâmpada. data-modo="solido": íons presos no retículo, lâmpada apagada.
     data-modo="agua": íons livres andam até os eletrodos (cátion para o polo −, ânion para o +), lâmpada acesa.
   - qe-par: dois átomos de um ametal se aproximam e cada um põe elétrons em pares compartilhados entre os núcleos.
     data-s (símbolo) data-ev (elétrons de valência) data-pares (1, 2 ou 3) data-f (fórmula estrutural mostrada no fim).
   - qe-ferve: água fervendo; as moléculas saem do líquido inteiras (H–O–H), só se afastam umas das outras.
   - qe-mar: cátions do metal num retículo, vibrando, e o mar de elétrons livres circulando entre eles.
     data-corrente="1": o metal ligado a uma pilha; os elétrons andam, em média, para o polo +.
   - qe-liga: dois metais fundidos juntos se misturam; os cátions dos dois ficam no mesmo retículo, no mesmo mar.
   - qe-quilates: 24 partes de uma liga; 18 viram ouro, uma a uma (ouro 18 quilates), e o resto, cobre e prata. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var parado = function () { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; };
  function el(nome, at, pai) { var e = document.createElementNS(NS, nome); for (var k in at) e.setAttribute(k, at[k]); if (pai) pai.appendChild(e); return e; }
  function txt(pai, s, at) { var t = el("text", at, pai); t.textContent = s; return t; }
  function sorteio(i) { var x = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return x - Math.floor(x); }
  var suave = function (x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  function laco(box, f) { // ~30 quadros por segundo; para quando box._vez muda (zera ou nova rodada)
    var vez = box._vez, t0 = null, ultimo = 0;
    function q(agora) {
      if (box._vez !== vez) return;
      if (t0 === null) t0 = agora;
      if (agora - ultimo > 33) { ultimo = agora; f((agora - t0) / 1000); }
      requestAnimationFrame(q);
    }
    requestAnimationFrame(q);
  }
  var FONTE = "Figtree, 'Segoe UI', sans-serif", TITULO = "'Bricolage Grotesque', Figtree, sans-serif";
  var nGrad = 0;
  function gradientes(svg) { // cada svg com os seus (ids únicos)
    var n = ++nGrad, d = el("defs", {}, svg), ids = {};
    [["na", "#C9BEFA", "#5340B8"], ["cl", "#8FE3B5", "#14864E"], ["cu", "#F6C39A", "#B5632A"], ["zn", "#E4E7EE", "#8A93A6"],
     ["o", "#FF8A7A", "#C8301F"], ["h", "#FFFFFF", "#C9C4DC"], ["au", "#FFE680", "#D49A00"]].forEach(function (c) {
      var g = el("radialGradient", { id: "qe" + c[0] + n, cx: ".35", cy: ".3", r: ".8" }, d);
      el("stop", { offset: "0", "stop-color": c[1] }, g); el("stop", { offset: "1", "stop-color": c[2] }, g);
      ids[c[0]] = "url(#qe" + c[0] + n + ")";
    });
    return ids;
  }
  function registra(nome, monta, quadro, fimParado) {
    window.QuarksAnimacoes[nome] = {
      inicia: function (box) { monta(box); quadro(box._S, 0); },
      zera: function (box) { box._vez = (box._vez || 0) + 1; monta(box); quadro(box._S, 0); },
      roda: function (box) {
        box._vez = (box._vez || 0) + 1;
        if (!box._S) monta(box);
        if (parado()) { quadro(box._S, fimParado); return; }
        laco(box, function (t) { quadro(box._S, t); });
      }
    };
  }

  /* ---------------- qe-transfere ---------------- */
  var COR = { Na: "#8C7BEA", K: "#8C7BEA", Ca: "#8C7BEA", Mg: "#8C7BEA", Al: "#8C7BEA", Cl: "#14A863", F: "#14A863", O: "#E5533D", N: "#3F7FE0", S: "#D9A400" };
  function atomo(txt) { var p = txt.split("|"); return { s: p[0], c: p[1].split(",").map(Number) }; }
  function montaT(box) {
    var W = +box.dataset.w || 900, H = +box.dataset.h || 360, k = +(box.dataset.k || 1);
    var m = atomo(box.dataset.m), a = atomo(box.dataset.a), esc = +(box.dataset.s || 1);
    box.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, width: W, height: H, "aria-hidden": "true" }, box);
    svg.style.display = "block"; svg.style.overflow = "visible";
    var R0 = 30 * esc, DR = 20 * esc;
    function raio(i) { return R0 + DR * (i + 1); }
    function desenha(at, x, y, cor) {
      var g = el("g", { transform: "translate(" + x + " " + y + ")" }, svg), n = at.c.length;
      for (var i = 0; i < n - 1; i++) el("circle", { r: raio(i), fill: "none", stroke: "#D6CFF3", "stroke-width": 2.5 }, g);
      var ext = el("circle", { r: raio(n - 1), fill: "none", stroke: "#B9B0E6", "stroke-width": 3, "stroke-dasharray": "6 6" }, g);
      el("circle", { r: R0 - 2, fill: cor, stroke: "#fff", "stroke-width": 3 }, g);
      txt(g, at.s, { y: 11 * esc, "text-anchor": "middle", "font-family": TITULO, "font-weight": 800, "font-size": 30 * esc, fill: "#fff" });
      var carga = txt(g, "", { x: raio(n - 1) * .78, y: -raio(n - 1) * .78, "font-family": FONTE, "font-weight": 800, "font-size": 36 * esc, fill: "#292B2C", opacity: 0 });
      var rot = txt(g, at.c.join(", "), { y: raio(n - 1) + 36 * esc, "text-anchor": "middle", "font-family": FONTE, "font-weight": 700, "font-size": 25 * esc, fill: "#5E5A70" });
      return { g: g, x: x, y: y, ext: ext, carga: carga, rot: rot, rExt: raio(n - 1) };
    }
    var S = { svg: svg, W: W, H: H };
    var xm = W * .25, xa = W * .72, ym = H * .46;
    S.M = desenha(m, xm, ym, COR[m.s] || "#8C7BEA");
    S.A = [];
    for (var j = 0; j < k; j++) {
      var ya = k === 1 ? ym : ym + (j - (k - 1) / 2) * (H * 1.0 / k);
      S.A.push(desenha(a, xa, ya, COR[a.s] || "#14A863"));
    }
    var nv = m.c[m.c.length - 1], falta = 8 - a.c[a.c.length - 1];
    S.eM = [];
    for (var i = 0; i < nv; i++) {
      var ang = (i - (nv - 1) / 2) * 0.55;
      var e = el("circle", { r: 9 * esc, fill: "#FFD10C", stroke: "#292B2C", "stroke-width": 2 }, svg);
      S.eM.push({ c: e, x0: xm + S.M.rExt * Math.cos(ang), y0: ym + S.M.rExt * Math.sin(ang) });
    }
    S.vagas = [];
    S.A.forEach(function (A) {
      var nA = a.c[a.c.length - 1];
      var ang0 = Math.atan2(ym - A.y, xm - A.x);
      for (var s = 0; s < 8; s++) {
        var an = ang0 + s * Math.PI / 4;
        var dx = A.rExt * Math.cos(an), dy = A.rExt * Math.sin(an);
        if (s < 8 - nA) S.vagas.push({ x: A.x + dx, y: A.y + dy, A: A });
        else el("circle", { cx: dx.toFixed(1), cy: dy.toFixed(1), r: 8 * esc, fill: COR[a.s] || "#14A863", stroke: "#fff", "stroke-width": 2 }, A.g);
      }
    });
    function sobre(n, sinal) { return (n > 1 ? n : "") + sinal; }
    S.nv = nv; S.cargaM = sobre(nv, "+"); S.cargaA = sobre(falta, "−");
    S.rotM = m.c.slice(0, -1).join(", "); S.rotA = a.c.slice(0, -1).concat([8]).join(", ");
    S.rotM0 = m.c.join(", "); S.rotA0 = a.c.join(", ");
    box._S = S;
  }
  var T_CICLO = 10;
  function quadroT(S, t) {
    var tc = Math.min(t, 1e9) % T_CICLO, dur = 1.3, ini = 0.8;
    function fase() { return suave((tc - (ini + S.nv * dur + 0.5)) / 1.2); }
    S.eM.forEach(function (e, i) {
      var v = S.vagas[i], f = suave((tc - ini - i * dur) / dur);
      var ax = v.x - 30 * fase(), ay = v.y;
      var mx = (e.x0 + ax) / 2, my = Math.min(e.y0, ay) - 80;
      var x = (1 - f) * (1 - f) * e.x0 + 2 * (1 - f) * f * mx + f * f * ax;
      var y = (1 - f) * (1 - f) * e.y0 + 2 * (1 - f) * f * my + f * f * ay;
      e.c.setAttribute("cx", x.toFixed(1)); e.c.setAttribute("cy", y.toFixed(1));
    });
    var ions = suave((tc - (ini + S.nv * dur)) / 0.7);
    S.M.ext.setAttribute("opacity", (1 - .85 * ions).toFixed(2));
    S.M.carga.setAttribute("opacity", ions.toFixed(2)); S.M.carga.textContent = S.cargaM;
    S.M.rot.textContent = ions > .5 ? S.rotM : S.rotM0;
    S.M.g.setAttribute("transform", "translate(" + (S.M.x + 30 * fase()).toFixed(1) + " " + S.M.y + ")");
    S.A.forEach(function (A) {
      A.carga.setAttribute("opacity", ions.toFixed(2)); A.carga.textContent = S.cargaA;
      A.rot.textContent = ions > .5 ? S.rotA : S.rotA0;
      A.g.setAttribute("transform", "translate(" + (A.x - 30 * fase()).toFixed(1) + " " + A.y + ")");
    });
    var some = tc > T_CICLO - .5 ? 1 - (tc - (T_CICLO - .5)) / .5 : tc < .3 ? tc / .3 : 1;
    S.svg.style.opacity = t === 0 ? 1 : some.toFixed(2);
  }
  registra("qe-transfere", montaT, quadroT, T_CICLO - 1);

  /* ---------------- qe-reticulo ---------------- */
  function montaR(box) {
    var L = +(box.dataset.w || 420);
    box.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 " + L + " " + L, width: L, height: L, "aria-hidden": "true" }, box);
    svg.style.display = "block";
    var G = gradientes(svg), corpo = el("g", {}, svg);
    var p = [], n = 4, c = (n - 1) / 2, s = 0;
    for (var x = 0; x < n; x++) for (var y = 0; y < n; y++) for (var z = 0; z < n; z++) {
      s++; p.push({ q: [x - c, y - c, z - c], na: (x + y + z) % 2 === 0, f: sorteio(s) * 6.3, f2: sorteio(s + 70) * 6.3 });
    }
    var lig = [];
    for (var i = 0; i < p.length; i++) for (var j = i + 1; j < p.length; j++) {
      var d = Math.abs(p[i].q[0] - p[j].q[0]) + Math.abs(p[i].q[1] - p[j].q[1]) + Math.abs(p[i].q[2] - p[j].q[2]);
      if (d === 1) lig.push([i, j]);
    }
    box._S = { corpo: corpo, p: p, lig: lig, L: L, E: L / 6.2, G: G };
  }
  function gira(q, ax, ay) {
    var x = q[0], y = q[1], z = q[2], c = Math.cos(ay), s = Math.sin(ay);
    var x2 = c * x + s * z, z2 = -s * x + c * z;
    c = Math.cos(ax); s = Math.sin(ax);
    return [x2, c * y - s * z2, s * y + c * z2];
  }
  function quadroR(R, t) {
    var ay = .6 + t * 2 * Math.PI / 30, ax = -.42, E = R.E, m = R.L / 2, amp = .03;
    var P = R.p.map(function (o) {
      return gira([o.q[0] + amp * Math.sin(t * 3.1 + o.f), o.q[1] + amp * Math.sin(t * 2.7 + o.f2), o.q[2] + amp * Math.cos(t * 2.9 + o.f)], ax, ay);
    });
    var zs = P.map(function (q) { return q[2]; }), zmin = Math.min.apply(null, zs), zmax = Math.max.apply(null, zs);
    var itens = [];
    R.lig.forEach(function (e) { itens.push([(P[e[0]][2] + P[e[1]][2]) / 2 - .01, 0, e[0], e[1]]); });
    P.forEach(function (q, i) { itens.push([q[2], 1, i]); });
    itens.sort(function (a, b) { return a[0] - b[0]; });
    var h = "";
    itens.forEach(function (it) {
      var f = (it[0] - zmin) / (zmax - zmin + 1e-9), op = (.45 + .55 * f).toFixed(2);
      if (it[1] === 0) {
        var a = P[it[2]], b = P[it[3]];
        h += '<line x1="' + (m + a[0] * E).toFixed(1) + '" y1="' + (m + a[1] * E).toFixed(1) + '" x2="' + (m + b[0] * E).toFixed(1) + '" y2="' + (m + b[1] * E).toFixed(1) + '" stroke="#B9B0E6" stroke-opacity="' + op + '" stroke-width="2.5"/>';
      } else {
        var q = P[it[2]], na = R.p[it[2]].na, r = (na ? 10 : 17) * (.8 + .25 * f);
        h += '<circle cx="' + (m + q[0] * E).toFixed(1) + '" cy="' + (m + q[1] * E).toFixed(1) + '" r="' + r.toFixed(1) + '" fill="' + (na ? R.G.na : R.G.cl) + '" opacity="' + op + '"/>';
      }
    });
    R.corpo.innerHTML = h;
  }
  registra("qe-reticulo", montaR, quadroR, 0);

  /* ---------------- qe-quebra ---------------- */
  var Q_CICLO = 11;
  function montaQ(box) {
    var W = +box.dataset.w || 520, H = +box.dataset.h || 360, tipo = box.dataset.tipo || "ionico";
    box.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, width: W, height: H, "aria-hidden": "true" }, box);
    svg.style.display = "block"; svg.style.overflow = "visible";
    var G = gradientes(svg);
    var cols = 6, lin = 3, esp = Math.min((W - 120) / cols, (H - 120) / lin), r = esp * .36;
    var x0 = (W - (cols - 1) * esp) / 2 - esp / 2, y0 = 70 + r;
    var S = { svg: svg, tipo: tipo, esp: esp, r: r, part: [], el: [], W: W, H: H };
    if (tipo === "metal") { // os elétrons ficam atrás dos cátions
      S.mar = el("g", {}, svg);
      for (var e = 0; e < 26; e++) S.el.push({ c: el("circle", { r: r * .22, fill: "#FFD10C", stroke: "#8A6A00", "stroke-width": 1.2 }, S.mar), x: sorteio(e + 3), y: sorteio(e + 40), a: sorteio(e + 80) * 6.3, b: sorteio(e + 120) * 6.3 });
    }
    for (var j = 0; j < lin; j++) for (var c = 0; c < cols + 1; c++) {
      var pos = (c + j) % 2 === 0, g = el("g", {}, svg);
      var fill = tipo === "metal" ? G.na : (pos ? G.na : G.cl), rr = tipo === "metal" ? r : (pos ? r * .85 : r * 1.08);
      el("circle", { r: rr.toFixed(1), fill: fill, stroke: "#fff", "stroke-width": 2 }, g);
      txt(g, tipo === "metal" || pos ? "+" : "−", { y: (r * .36).toFixed(1), "text-anchor": "middle", "font-family": FONTE, "font-weight": 800, "font-size": (r * 1.05).toFixed(1), fill: "#fff" });
      S.part.push({ g: g, j: j, x: x0 + c * esp, y: y0 + j * esp, f: sorteio(j * 9 + c) * 6.3 });
    }
    S.seta = el("g", { opacity: 0 }, svg);
    el("path", { d: "M" + (x0 - 10) + " " + (y0 - r - 26) + " h" + (esp * 1.6), stroke: "#292B2C", "stroke-width": 5, "stroke-linecap": "round" }, S.seta);
    el("path", { d: "M" + (x0 - 10 + esp * 1.6) + " " + (y0 - r - 38) + " l18 12 -18 12z", fill: "#292B2C" }, S.seta);
    S.rep = el("g", { opacity: 0 }, svg);
    if (tipo === "ionico") for (var k = 1; k < cols; k++) {
      var xx = x0 + k * esp + esp, yy = y0 + esp / 2;
      el("path", { d: "M" + xx + " " + (yy - 9) + " v-12 m-7 7 l7 -9 7 9 M" + xx + " " + (yy + 9) + " v12 m-7 -7 l7 9 7 -9", fill: "none", stroke: "#C63C28", "stroke-width": 3.5, "stroke-linecap": "round", "stroke-linejoin": "round" }, S.rep);
    }
    S.leg = txt(svg, tipo === "metal" ? "deslizou e continua unido" : "cargas iguais frente a frente: racha", { x: W / 2, y: H - 14, "text-anchor": "middle", "font-family": FONTE, "font-weight": 800, "font-size": 26, fill: tipo === "metal" ? "#3F2FA0" : "#C63C28", opacity: 0 });
    S.x0 = x0; S.y0 = y0; S.cols = cols; S.lin = lin;
    box._S = S;
  }
  function quadroQ(S, t) {
    var tc = t % Q_CICLO, desl = suave((tc - 1.8) / 2) * S.esp, rach = S.tipo === "ionico" ? suave((tc - 4.2) / 1.4) : 0;
    var amp = 1.6, xmin = S.x0 + S.esp * .5 - S.r * 1.2, xmax = S.x0 + (S.cols + .5) * S.esp + S.r * 1.2;
    S.part.forEach(function (p) {
      var dx = p.j === 0 ? desl : 0, dy = p.j === 0 ? -46 * rach : 0, rot = 0;
      var x = p.x + dx + amp * Math.sin(t * 3 + p.f), y = p.y + dy + amp * Math.cos(t * 2.6 + p.f);
      // só mostra o que está dentro da janela do recorte (a camada de cima entra pela esquerda)
      var vis = Math.max(0, Math.min(1, (x - xmin) / S.r, (xmax - x) / S.r));
      p.g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + rot + ")");
      p.g.setAttribute("opacity", vis);
    });
    S.seta.setAttribute("opacity", (tc > 1.2 && tc < 4 ? 1 : 0));
    S.rep.setAttribute("opacity", S.tipo === "ionico" ? suave((tc - 3.7) / .5).toFixed(2) : 0);
    S.rep.setAttribute("transform", "translate(0 " + (-23 * rach).toFixed(1) + ")");
    S.leg.setAttribute("opacity", suave((tc - 4.4) / .6).toFixed(2));
    if (S.mar) {
      var w = xmax - xmin, h = S.lin * S.esp, yt = S.y0 - S.esp / 2;
      S.el.forEach(function (e, i) {
        var x = xmin + ((e.x * w + 26 * t * Math.cos(e.a) + 14 * Math.sin(t * .9 + e.b)) % w + w) % w;
        var y = yt + ((e.y * h + 18 * t * Math.sin(e.a) + 12 * Math.cos(t * 1.1 + e.b)) % h + h) % h;
        e.c.setAttribute("cx", x.toFixed(1)); e.c.setAttribute("cy", y.toFixed(1));
      });
    }
    var some = tc > Q_CICLO - .5 ? 1 - (tc - (Q_CICLO - .5)) / .5 : 1;
    S.svg.style.opacity = some.toFixed(2);
  }
  registra("qe-quebra", montaQ, quadroQ, 7);

  /* ---------------- qe-lampada ---------------- */
  function montaL(box) {
    var modo = box.dataset.modo || "agua", W = 380, H = 420;
    box.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, width: +(box.dataset.w || W), height: +(box.dataset.w || W) * H / W, "aria-hidden": "true" }, box);
    svg.style.display = "block";
    var G = gradientes(svg), S = { svg: svg, modo: modo, ions: [] };
    S.halo = el("circle", { cx: 190, cy: 52, r: 46, fill: "#FFD10C", opacity: 0 }, svg);
    S.bulbo = el("circle", { cx: 190, cy: 52, r: 27, fill: "#E4E1EE", stroke: "#7F7A99", "stroke-width": 4 }, svg);
    el("rect", { x: 178, y: 77, width: 24, height: 16, rx: 3, fill: "#9A95AD" }, svg);
    el("path", { d: "M178 85 H112 V205 M202 85 H268 V205", fill: "none", stroke: "#5E5A70", "stroke-width": 4 }, svg);
    if (modo === "agua") el("rect", { x: 63, y: 236, width: 254, height: 141, rx: 20, fill: "#CFE6FA" }, svg);
    el("path", { d: "M60 178 v176 a24 24 0 0 0 24 24 h212 a24 24 0 0 0 24 -24 v-176", fill: "none", stroke: "#7F7A99", "stroke-width": 5, "stroke-linecap": "round" }, svg);
    S.camIons = el("g", {}, svg);
    el("rect", { x: 100, y: 200, width: 20, height: 150, rx: 6, fill: "#6B6680" }, svg);
    el("rect", { x: 260, y: 200, width: 20, height: 150, rx: 6, fill: "#6B6680" }, svg);
    txt(svg, "−", { x: 82, y: 228, "text-anchor": "middle", "font-family": FONTE, "font-weight": 800, "font-size": 32, fill: "#292B2C" });
    txt(svg, "+", { x: 298, y: 228, "text-anchor": "middle", "font-family": FONTE, "font-weight": 800, "font-size": 32, fill: "#292B2C" });
    function ion(cat) {
      var g = el("g", {}, S.camIons);
      el("circle", { r: cat ? 11 : 15, fill: cat ? G.na : G.cl }, g);
      txt(g, cat ? "+" : "−", { y: 7, "text-anchor": "middle", "font-family": FONTE, "font-weight": 800, "font-size": 20, fill: "#fff" });
      return g;
    }
    if (modo === "solido") { // cristal no fundo: os íons só vibram no lugar
      for (var j = 0; j < 2; j++) for (var c = 0; c < 4; c++) {
        var cat = (c + j) % 2 === 0;
        S.ions.push({ g: ion(cat), x: 157 + c * 22, y: 352 - j * 22, f: sorteio(j * 5 + c) * 6.3 });
      }
    } else {
      for (var i = 0; i < 8; i++) {
        var catI = i % 2 === 0;
        S.ions.push({ g: ion(catI), cat: catI, y: 258 + sorteio(i + 7) * 100, fase: sorteio(i + 20), f: sorteio(i + 50) * 6.3 });
      }
    }
    box._S = S;
  }
  function quadroL(S, t) {
    if (S.modo === "solido") {
      S.ions.forEach(function (p) {
        p.g.setAttribute("transform", "translate(" + (p.x + 1.5 * Math.sin(t * 3.2 + p.f)).toFixed(1) + " " + (p.y + 1.5 * Math.cos(t * 2.8 + p.f)).toFixed(1) + ")");
      });
      return;
    }
    var aceso = suave(t / 1.2);
    S.halo.setAttribute("opacity", (aceso * (.55 + .2 * Math.sin(t * 1.4))).toFixed(2));
    S.bulbo.setAttribute("fill", aceso > .5 ? "#FFE566" : "#E4E1EE");
    S.ions.forEach(function (p) {
      var u = (p.fase + t / 7) % 1; // cada íon atravessa de um lado ao outro em 7 s
      var x = p.cat ? 245 - u * 115 : 135 + u * 115; // cátion para o polo − (esquerda), ânion para o + (direita)
      var op = u < .12 ? u / .12 : u > .88 ? (1 - u) / .12 : 1;
      p.g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + (p.y + 6 * Math.sin(t * 1.3 + p.f)).toFixed(1) + ")");
      p.g.setAttribute("opacity", op.toFixed(2));
    });
  }
  registra("qe-lampada", montaL, quadroL, 3);

  /* ---------------- qe-par ---------------- */
  var P_CICLO = 11;
  function montaP(box) {
    var W = +box.dataset.w || 620, H = +box.dataset.h || 320, s = box.dataset.s || "H", ev = +(box.dataset.ev || 1), np = +(box.dataset.pares || 1);
    box.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, width: W, height: H, "aria-hidden": "true" }, box);
    svg.style.display = "block"; svg.style.overflow = "visible";
    var R = s === "H" ? 52 : 74, cor = COR[s] || (s === "H" ? "#9A95AD" : "#14A863"), cy = H * .42;
    var S = { svg: svg, R: R, cy: cy, W: W, np: np, at: [], el: [] };
    S.dLonge = Math.min(W * .62, 4.2 * R); S.dPerto = 1.3 * R;
    S.nuvem = el("ellipse", { cx: W / 2, cy: cy, rx: R * .55, ry: R * .75, fill: "#FFD10C", opacity: 0 }, svg);
    [0, 1].forEach(function (lado) {
      var g = el("g", {}, svg);
      el("circle", { r: R, fill: "none", stroke: "#B9B0E6", "stroke-width": 3, "stroke-dasharray": "6 6" }, g);
      el("circle", { r: s === "H" ? 22 : 30, fill: cor, stroke: "#fff", "stroke-width": 3 }, g);
      txt(g, s, { y: s === "H" ? 9 : 11, "text-anchor": "middle", "font-family": TITULO, "font-weight": 800, "font-size": s === "H" ? 26 : 32, fill: "#fff" });
      var fora = lado === 0 ? Math.PI : 0, livres = ev - np; // elétrons que não entram em par compartilhado
      for (var i = 0; i < livres; i++) { // em pares, do lado de fora
        var par = Math.floor(i / 2), q = i % 2, npar = Math.ceil(livres / 2);
        var ang = fora + (par - (npar - 1) / 2) * 0.95 + (q ? .17 : -.17);
        el("circle", { cx: (R * Math.cos(ang)).toFixed(1), cy: (R * Math.sin(ang)).toFixed(1), r: 7.5, fill: lado ? "#B9AEF5" : "#FFD10C", stroke: "#292B2C", "stroke-width": 1.5 }, g);
      }
      S.at.push({ g: g, lado: lado });
      for (var k = 0; k < np; k++) { // os que vão para o meio
        var a0 = (lado === 0 ? 0 : Math.PI) + (k - (np - 1) / 2) * 0.5;
        S.el.push({ c: el("circle", { r: 8.5, fill: lado ? "#B9AEF5" : "#FFD10C", stroke: "#292B2C", "stroke-width": 1.8 }, svg), lado: lado, k: k, a0: a0 });
      }
    });
    S.form = txt(svg, box.dataset.f || "", { x: W / 2, y: H - 12, "text-anchor": "middle", "font-family": TITULO, "font-weight": 800, "font-size": 44, fill: "#3F2FA0", opacity: 0 });
    box._S = S;
  }
  function quadroP(S, t) {
    var tc = t % P_CICLO, ap = suave((tc - .8) / 2.4), junta = suave((tc - 3.4) / 1.6);
    var d = S.dLonge + (S.dPerto - S.dLonge) * ap, cx = S.W / 2;
    var xs = [cx - d / 2, cx + d / 2];
    S.at.forEach(function (a, i) {
      var vib = 1.3 * Math.sin(t * 3 + i * 2);
      a.g.setAttribute("transform", "translate(" + (xs[i] + vib).toFixed(1) + " " + (S.cy + 1.2 * Math.cos(t * 2.6 + i)).toFixed(1) + ")");
    });
    S.el.forEach(function (e) {
      var xa = xs[e.lado] + S.R * Math.cos(e.a0), ya = S.cy + S.R * Math.sin(e.a0);
      var gap = 26, yb = S.cy + (e.k - (S.np - 1) / 2) * gap, xb = cx + (e.lado ? 8 : -8);
      // o par fica entre os núcleos e balança de leve
      xb += 3 * Math.sin(t * 1.7 + e.k); yb += 2.5 * Math.cos(t * 1.3 + e.k);
      var x = xa + (xb - xa) * junta, y = ya + (yb - ya) * junta;
      e.c.setAttribute("cx", x.toFixed(1)); e.c.setAttribute("cy", y.toFixed(1));
    });
    S.nuvem.setAttribute("opacity", (.22 * junta).toFixed(2));
    S.nuvem.setAttribute("ry", (S.R * (.32 + .22 * S.np)).toFixed(1));
    S.form.setAttribute("opacity", suave((tc - 5.2) / .8).toFixed(2));
    var some = tc > P_CICLO - .5 ? 1 - (tc - (P_CICLO - .5)) / .5 : tc < .3 && t > 1 ? tc / .3 : 1;
    S.svg.style.opacity = some.toFixed(2);
  }
  registra("qe-par", montaP, quadroP, 7);

  /* ---------------- qe-ferve ---------------- */
  function montaF(box) {
    var W = +box.dataset.w || 560, H = +box.dataset.h || 480;
    box.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, width: W, height: H, "aria-hidden": "true" }, box);
    svg.style.display = "block";
    var G = gradientes(svg), S = { svg: svg, W: W, H: H, liq: [], vap: [] };
    var x0 = 60, x1 = W - 60, nivel = H * .58, fundo = H - 70;
    el("rect", { x: x0, y: nivel, width: x1 - x0, height: fundo - nivel, rx: 18, fill: "#CFE6FA" }, svg);
    el("path", { d: "M" + (x0 - 4) + " " + (H * .12) + " V" + (fundo) + " a20 20 0 0 0 20 20 H" + (x1 - 16) + " a20 20 0 0 0 20 -20 V" + (H * .12), fill: "none", stroke: "#7F7A99", "stroke-width": 5, "stroke-linecap": "round" }, svg);
    // chama embaixo
    S.chama = el("g", {}, svg);
    [0, 1, 2].forEach(function (i) {
      var x = W / 2 + (i - 1) * 60;
      el("path", { d: "M" + x + " " + (H - 4) + " c-16 -10 -14 -26 0 -40 c14 14 16 30 0 40z", fill: "#FFB02E", stroke: "#E5533D", "stroke-width": 2 }, S.chama);
    });
    var camada = el("g", {}, svg);
    function mol() {
      var g = el("g", {}, camada), r = 11;
      el("circle", { cx: -r * .9, cy: r * .7, r: r * .62, fill: G.h, stroke: "#8C84B8", "stroke-width": 1.2 }, g);
      el("circle", { cx: r * .9, cy: r * .7, r: r * .62, fill: G.h, stroke: "#8C84B8", "stroke-width": 1.2 }, g);
      el("circle", { r: r, fill: G.o, stroke: "#8E2115", "stroke-width": 1.2 }, g);
      return g;
    }
    var cols = 9, lin = 4, ex = (x1 - x0 - 40) / (cols - 1), ey = (fundo - nivel - 34) / (lin - 1), n = 0;
    for (var j = 0; j < lin; j++) for (var c = 0; c < cols; c++) {
      n++; S.liq.push({ g: mol(), x: x0 + 20 + c * ex + (j % 2 ? ex / 2 - 6 : 0), y: nivel + 17 + j * ey, f: sorteio(n) * 6.3, a: sorteio(n + 30) * 360 });
    }
    for (var v = 0; v < 9; v++) S.vap.push({ g: mol(), x: x0 + 40 + sorteio(v + 60) * (x1 - x0 - 80), fase: v / 9, a: sorteio(v + 90) * 360, f: sorteio(v + 9) * 6.3 });
    S.nivel = nivel; S.topo = H * .14;
    box._S = S;
  }
  function quadroF(S, t) {
    S.liq.forEach(function (p) {
      var x = p.x + 2 * Math.sin(t * 2.4 + p.f), y = p.y + 2 * Math.cos(t * 2.1 + p.f), a = p.a + 18 * Math.sin(t * .8 + p.f);
      p.g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + a.toFixed(1) + ")");
    });
    S.vap.forEach(function (p) { // sai da superfície, sobe girando devagar e some lá em cima
      var u = (p.fase + t / 9) % 1, y = S.nivel - 10 - u * (S.nivel - 10 - S.topo);
      var x = p.x + 40 * Math.sin(u * 5 + p.f), a = p.a + u * 260;
      var op = u < .1 ? u / .1 : u > .85 ? (1 - u) / .15 : 1;
      p.g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + a.toFixed(1) + ")");
      p.g.setAttribute("opacity", t === 0 ? 0 : op.toFixed(2));
    });
    S.chama.setAttribute("transform", "translate(0 " + (1.5 * Math.sin(t * 5)).toFixed(1) + ")");
  }
  registra("qe-ferve", montaF, quadroF, 4);

  /* ---------------- qe-mar ---------------- */
  function montaM(box) {
    var W = +box.dataset.w || 620, H = +box.dataset.h || 380, corrente = box.dataset.corrente === "1";
    box.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, width: W, height: H, "aria-hidden": "true" }, box);
    svg.style.display = "block";
    var G = gradientes(svg), S = { svg: svg, W: W, H: H, cat: [], el: [], corrente: corrente };
    var mx = corrente ? 70 : 20, my = 20;
    el("rect", { x: mx - 10, y: my - 6, width: W - 2 * mx + 20, height: H - 2 * my + 12, rx: 28, fill: "#FFF8D6", stroke: "#F5DD6B", "stroke-width": 2 }, svg);
    if (corrente) {
      [["−", mx - 44], ["+", W - mx + 44]].forEach(function (p) {
        el("rect", { x: p[1] - 22, y: H / 2 - 60, width: 44, height: 120, rx: 10, fill: p[0] === "+" ? "#E5533D" : "#5E5A70" }, svg);
        txt(svg, p[0], { x: p[1], y: H / 2 + 14, "text-anchor": "middle", "font-family": FONTE, "font-weight": 800, "font-size": 40, fill: "#fff" });
      });
    }
    S.mar = el("g", {}, svg);
    var cols = 6, lin = 4, ex = (W - 2 * mx - 40) / (cols - 1), ey = (H - 2 * my - 50) / (lin - 1), n = 0;
    for (var e = 0; e < 34; e++) S.el.push({ c: el("circle", { r: 6.5, fill: "#FFD10C", stroke: "#8A6A00", "stroke-width": 1.2 }, S.mar), x: sorteio(e + 5), y: sorteio(e + 55), a: sorteio(e + 105) * 6.3, b: sorteio(e + 155) * 6.3, v: .6 + sorteio(e + 205) * .8 });
    for (var j = 0; j < lin; j++) for (var c = 0; c < cols; c++) {
      n++; var g = el("g", {}, svg);
      el("circle", { r: 19, fill: G.na, stroke: "#fff", "stroke-width": 2 }, g);
      txt(g, "+", { y: 8, "text-anchor": "middle", "font-family": FONTE, "font-weight": 800, "font-size": 24, fill: "#fff" });
      S.cat.push({ g: g, x: mx + 20 + c * ex, y: my + 25 + j * ey, f: sorteio(n + 300) * 6.3 });
    }
    S.mx = mx; S.my = my;
    box._S = S;
  }
  function quadroM(S, t) {
    S.cat.forEach(function (p) {
      p.g.setAttribute("transform", "translate(" + (p.x + 1.6 * Math.sin(t * 3 + p.f)).toFixed(1) + " " + (p.y + 1.6 * Math.cos(t * 2.7 + p.f)).toFixed(1) + ")");
    });
    var w = S.W - 2 * S.mx, h = S.H - 2 * S.my, deriva = S.corrente ? 34 : 0; // px/s para o polo +
    S.el.forEach(function (e) {
      var x = S.mx + ((e.x * w + (22 * Math.cos(e.a) * e.v + deriva) * t + 16 * Math.sin(t * .9 + e.b)) % w + w) % w;
      var y = S.my + ((e.y * h + 22 * Math.sin(e.a) * e.v * t + 14 * Math.cos(t * 1.1 + e.b)) % h + h) % h;
      e.c.setAttribute("cx", x.toFixed(1)); e.c.setAttribute("cy", y.toFixed(1));
    });
  }
  registra("qe-mar", montaM, quadroM, 2);

  /* ---------------- qe-liga ---------------- */
  function montaG(box) {
    var W = +box.dataset.w || 620, H = +box.dataset.h || 380;
    box.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, width: W, height: H, "aria-hidden": "true" }, box);
    svg.style.display = "block";
    var G = gradientes(svg), S = { svg: svg, W: W, H: H, at: [], el: [] };
    var mx = 20, my = 20;
    el("rect", { x: mx - 10, y: my - 6, width: W - 2 * mx + 20, height: H - 2 * my + 12, rx: 28, fill: "#FFF8D6", stroke: "#F5DD6B", "stroke-width": 2 }, svg);
    S.mar = el("g", {}, svg);
    for (var e = 0; e < 30; e++) S.el.push({ c: el("circle", { r: 6, fill: "#FFD10C", stroke: "#8A6A00", "stroke-width": 1.2 }, S.mar), x: sorteio(e + 15), y: sorteio(e + 65), a: sorteio(e + 115) * 6.3, b: sorteio(e + 165) * 6.3 });
    var cols = 7, lin = 4, ex = (W - 2 * mx - 40) / (cols - 1), ey = (H - 2 * my - 50) / (lin - 1);
    var lugares = [];
    for (var j = 0; j < lin; j++) for (var c = 0; c < cols; c++) lugares.push({ x: mx + 20 + c * ex, y: my + 25 + j * ey, c: c });
    // 28 lugares: 20 de cobre e 8 de zinco. Antes: zinco todo à direita. Depois: espalhado (mistura).
    var final = lugares.map(function (l, i) { return { l: l, s: sorteio(i + 400) }; }).sort(function (a, b) { return a.s - b.s; }).map(function (o) { return o.l; });
    var ini = lugares.slice().sort(function (a, b) { return a.c - b.c || a.y - b.y; });
    for (var i = 0; i < lugares.length; i++) {
      var zn = i >= 20, g = el("g", {}, svg);
      el("circle", { r: zn ? 22 : 19, fill: zn ? G.zn : G.cu, stroke: "#fff", "stroke-width": 2 }, g);
      txt(g, "+", { y: 8, "text-anchor": "middle", "font-family": FONTE, "font-weight": 800, "font-size": 24, fill: zn ? "#4E566A" : "#fff" });
      S.at.push({ g: g, a: ini[i], b: final[i], f: sorteio(i + 500) * 6.3, atraso: sorteio(i + 600) * .8 });
    }
    S.mx = mx; S.my = my;
    box._S = S;
  }
  function quadroG(S, t) {
    S.at.forEach(function (p) {
      var u = suave((t - 1 - p.atraso) / 2.6), liq = Math.sin(Math.PI * u); // no meio da mistura, mexe mais (fundido)
      var x = p.a.x + (p.b.x - p.a.x) * u + (1.6 + 10 * liq) * Math.sin(t * 3 + p.f);
      var y = p.a.y + (p.b.y - p.a.y) * u + (1.6 + 10 * liq) * Math.cos(t * 2.7 + p.f);
      p.g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")");
    });
    var w = S.W - 2 * S.mx, h = S.H - 2 * S.my;
    S.el.forEach(function (e) {
      var x = S.mx + ((e.x * w + 22 * Math.cos(e.a) * t + 16 * Math.sin(t * .9 + e.b)) % w + w) % w;
      var y = S.my + ((e.y * h + 22 * Math.sin(e.a) * t + 14 * Math.cos(t * 1.1 + e.b)) % h + h) % h;
      e.c.setAttribute("cx", x.toFixed(1)); e.c.setAttribute("cy", y.toFixed(1));
    });
  }
  registra("qe-liga", montaG, quadroG, 6);

  /* ---------------- qe-quilates ---------------- */
  function montaK(box) {
    var W = +box.dataset.w || 560, H = +box.dataset.h || 300;
    box.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, width: W, height: H, "aria-hidden": "true" }, box);
    svg.style.display = "block";
    var G = gradientes(svg), S = { svg: svg, q: [] };
    var cols = 8, lin = 3, lado = Math.min((W - 40) / cols, (H - 70) / lin) - 8;
    var x0 = (W - cols * (lado + 8)) / 2, y0 = 6;
    for (var i = 0; i < 24; i++) {
      var r = el("rect", { x: x0 + (i % cols) * (lado + 8), y: y0 + Math.floor(i / cols) * (lado + 8), width: lado, height: lado, rx: 10, fill: "#F1EEFD", stroke: "#C9C0F0", "stroke-width": 2 }, svg);
      S.q.push(r);
    }
    S.G = G;
    S.leg = txt(svg, "", { x: W / 2, y: H - 14, "text-anchor": "middle", "font-family": FONTE, "font-weight": 800, "font-size": 30, fill: "#3F2FA0" });
    box._S = S;
  }
  function quadroK(S, t) {
    var n = Math.floor((t - .4) / .22) + 1; // um quadrinho a cada 0,22 s
    S.q.forEach(function (r, i) {
      var cheio = i < n, ouro = i < 18;
      r.setAttribute("fill", !cheio ? "#F1EEFD" : ouro ? S.G.au : S.G.cu);
      r.setAttribute("stroke", !cheio ? "#C9C0F0" : ouro ? "#B88A00" : "#8C4A1E");
    });
    var k = Math.max(0, Math.min(18, n));
    S.leg.textContent = n <= 0 ? "" : n < 24 ? k + " de 24 partes de ouro" : "18 de 24 partes de ouro: 18/24 = 0,75";
  }
  registra("qe-quilates", montaK, quadroK, 9);

  document.addEventListener("DOMContentLoaded", function () {
    ["qe-transfere", "qe-reticulo", "qe-quebra", "qe-lampada", "qe-par", "qe-ferve", "qe-mar", "qe-liga", "qe-quilates"].forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
