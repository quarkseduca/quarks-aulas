/* Animações de Lei dos senos e dos cossenos do PISM II (Matemática).
   Mesma fábrica "laco" de animacoes-medidas.js; nomes com o prefixo le- para não colidir.
   Regra: só se movem na tela aberta e depois que a figura aparece (data-anima-passo); ao sair da tela, o motor chama zera.
   Com prefers-reduced-motion, cada figura fica parada no quadro que mostra o conteúdo.
   Parte 1 (Lei dos cossenos):
   - le-suplementar: α e 180° − α no semicírculo de raio 1: as alturas (senos) são iguais e as sombras horizontais (cossenos) são opostas.
   - le-altura: a altura CH desce e divide o triângulo em dois triângulos retângulos, HBC e HAC, que se acendem um de cada vez.
   - le-altura-obtuso: o mesmo com A obtuso: H cai fora, no prolongamento de AB, e a base de HBC passa a ser c + m.
   - le-cossenos: b = 5 e c = 8 fixos; o ângulo A abre de 35° a 145° e o lado a cresce; em 90° vira Pitágoras e acima de 90°
     o termo −2bc·cos A passa a somar (a² > b² + c²).
   Parte 2 (Lei dos senos e área):
   - le-senos: B e C fixos na circunferência; o vértice A anda pelo arco e o ângulo A não muda (60°); depois aparece o diâmetro BD:
     o triângulo BCD é retângulo em C e D = A, de onde sai a/sen A = 2R.
   - le-area: b = 5 e c = 8 fixos; A abre de 30° a 150°; a altura h = b·sen A desce e a área ½·b·c·sen A se pinta (máxima em 90°,
     igual para A e 180° − A). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#2F6BFF", forte: "#1E4FD8", clara: "#E8F0FF", media: "#CFE0FF", roxo: "#6551D1", titulo: "#3F2FA0",
              lilas: "#F1EEFD", linha: "#BFB6E6", amarelo: "#FFD10C", ouro: "#C9A400", creme: "#FFF4C2", carvao: "#292B2C",
              cinza: "#5E5A70", vermelho: "#C2384F", verde: "#1F9D62", verdeC: "#D9F2E3", rosaC: "#F9DDE3" };
  var RAD = Math.PI / 180;

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": "800", "font-size": "30", fill: COR.titulo }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function pos(e, x, y) { e.setAttribute("x", x.toFixed(1)); e.setAttribute("y", y.toFixed(1)); }
  function linha(e, p, q) { e.setAttribute("x1", p[0].toFixed(1)); e.setAttribute("y1", p[1].toFixed(1)); e.setAttribute("x2", q[0].toFixed(1)); e.setAttribute("y2", q[1].toFixed(1)); }
  function poli(pts) { return "M" + pts.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" L") + " Z"; }
  function reduz() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function suave(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function num(v, c) { return v.toFixed(c === undefined ? 1 : c).replace(".", ","); }
  function tela(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE, "aria-hidden": "true" }, box);
  }
  /* Arco de ângulo no vértice V, de a1 a a2 graus (sentido anti-horário, y para cima). */
  function arco(V, r, a1, a2) {
    var p1 = [V[0] + r * Math.cos(a1 * RAD), V[1] - r * Math.sin(a1 * RAD)], p2 = [V[0] + r * Math.cos(a2 * RAD), V[1] - r * Math.sin(a2 * RAD)];
    var grande = (a2 - a1) > 180 ? 1 : 0;
    return "M" + p1[0].toFixed(1) + " " + p1[1].toFixed(1) + " A" + r + " " + r + " 0 " + grande + " 0 " + p2[0].toFixed(1) + " " + p2[1].toFixed(1);
  }
  /* Marca de ângulo reto em V, com as direções u e w (vetores unitários em tela). */
  function reto(V, u, w, s) {
    return "M" + (V[0] + u[0] * s).toFixed(1) + " " + (V[1] + u[1] * s).toFixed(1) + " L" + (V[0] + (u[0] + w[0]) * s).toFixed(1) + " " +
      (V[1] + (u[1] + w[1]) * s).toFixed(1) + " L" + (V[0] + w[0] * s).toFixed(1) + " " + (V[1] + w[1] * s).toFixed(1);
  }
  function direc(V, P) { var g = Math.atan2(V[1] - P[1], P[0] - V[0]) / RAD; return g < 0 ? g + 360 : g; }
  /* Arco do ângulo interno em V, entre as direções de P e de Q (ângulo menor que 180°). */
  function arcoEntre(V, P, Q, r) {
    var a = direc(V, P), b = direc(V, Q), lo = Math.min(a, b), hi = Math.max(a, b);
    return hi - lo <= 180 ? arco(V, r, lo, hi) : arco(V, r, hi, lo + 360);
  }
  function meio(V, P, Q) {
    var a = direc(V, P), b = direc(V, Q), lo = Math.min(a, b), hi = Math.max(a, b);
    return hi - lo <= 180 ? (lo + hi) / 2 : (hi + lo + 360) / 2;
  }
  function unit(p, q) { var dx = q[0] - p[0], dy = q[1] - p[1], n = Math.hypot(dx, dy) || 1; return [dx / n, dy / n]; }

  /* Fábrica: monta(box) devolve o estado; desenha(estado, t em segundos); fim = instante mostrado parado. */
  function laco(nome, monta, desenha, fim) {
    window.QuarksAnimacoes[nome] = {
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, fim); },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, fim); },
      roda: function (box) {
        var e = box._estado = monta(box);
        if (reduz()) { desenha(e, fim); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          desenha(e, (agora - t0) / 1000);
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      }
    };
  }
  /* Ângulo que vai e volta entre a e b, com período T (começa em a). */
  function vaiVolta(t, a, b, T) { return a + (b - a) * (0.5 - 0.5 * Math.cos(2 * Math.PI * (t % T) / T)); }
  function tempoDe(ang, a, b, T) { return T * Math.acos(1 - 2 * (ang - a) / (b - a)) / (2 * Math.PI); }

  /* 1. Suplementares: mesmo seno, cossenos opostos. */
  laco("le-suplementar", function (box) {
    var svg = tela(box, 640, 420), O = [320, 330], R = 230;
    el("line", { x1: 40, y1: O[1], x2: 600, y2: O[1], stroke: COR.cinza, "stroke-width": "3" }, svg);
    el("path", { d: "M" + (O[0] - R) + " " + O[1] + " A" + R + " " + R + " 0 0 1 " + (O[0] + R) + " " + O[1], fill: "none", stroke: COR.linha, "stroke-width": "4" }, svg);
    el("circle", { cx: O[0], cy: O[1], r: 6, fill: COR.carvao }, svg);
    var arcA = el("path", { fill: "none", stroke: COR.d, "stroke-width": "5" }, svg);
    var arcB = el("path", { fill: "none", stroke: COR.vermelho, "stroke-width": "5" }, svg);
    var rA = el("line", { stroke: COR.d, "stroke-width": "5" }, svg), rB = el("line", { stroke: COR.vermelho, "stroke-width": "5" }, svg);
    var hA = el("line", { stroke: COR.ouro, "stroke-width": "6", "stroke-dasharray": "10 7" }, svg), hB = el("line", { stroke: COR.ouro, "stroke-width": "6", "stroke-dasharray": "10 7" }, svg);
    var cA = el("line", { stroke: COR.verde, "stroke-width": "10", "stroke-linecap": "round" }, svg), cB = el("line", { stroke: COR.vermelho, "stroke-width": "10", "stroke-linecap": "round", opacity: ".7" }, svg);
    var pA = el("circle", { r: 10, fill: COR.d }, svg), pB = el("circle", { r: 10, fill: COR.vermelho }, svg);
    var tA = txt(svg, 0, 0, "", { "font-size": "26", fill: COR.forte, "text-anchor": "middle" });
    var tB = txt(svg, 0, 0, "", { "font-size": "26", fill: COR.vermelho, "text-anchor": "middle" });
    txt(svg, 20, 40, "mesmo seno (altura)", { "font-size": "26", fill: COR.ouro });
    txt(svg, 620, 40, "cossenos opostos", { "font-size": "26", fill: COR.verde, "text-anchor": "end" });
    var leg = txt(svg, 320, 400, "", { "font-size": "26", fill: COR.titulo, "text-anchor": "middle" });
    return { O: O, R: R, arcA: arcA, arcB: arcB, rA: rA, rB: rB, hA: hA, hB: hB, cA: cA, cB: cB, pA: pA, pB: pB, tA: tA, tB: tB, leg: leg };
  }, function (e, t) {
    var a = vaiVolta(t, 25, 65, 9), b = 180 - a, O = e.O, R = e.R;
    var P = [O[0] + R * Math.cos(a * RAD), O[1] - R * Math.sin(a * RAD)], Q = [O[0] + R * Math.cos(b * RAD), O[1] - R * Math.sin(b * RAD)];
    e.arcA.setAttribute("d", arco(O, 60, 0, a)); e.arcB.setAttribute("d", arco(O, 90, 0, b));
    linha(e.rA, O, P); linha(e.rB, O, Q); linha(e.hA, P, [P[0], O[1]]); linha(e.hB, Q, [Q[0], O[1]]);
    linha(e.cA, O, [P[0], O[1]]); linha(e.cB, O, [Q[0], O[1]]);
    e.pA.setAttribute("cx", P[0]); e.pA.setAttribute("cy", P[1]); e.pB.setAttribute("cx", Q[0]); e.pB.setAttribute("cy", Q[1]);
    e.tA.textContent = Math.round(a) + "°"; pos(e.tA, O[0] + 128 * Math.cos(a / 2 * RAD), O[1] - 128 * Math.sin(a / 2 * RAD) + 8);
    e.tB.textContent = Math.round(b) + "°"; pos(e.tB, Q[0] - 10, Q[1] - 22);
    e.leg.textContent = "sen " + Math.round(b) + "° = sen " + Math.round(a) + "°  ·  cos " + Math.round(b) + "° = −cos " + Math.round(a) + "°";
  }, tempoDe(60, 25, 65, 9));

  /* 2 e 3. A altura que divide o triângulo em dois triângulos retângulos (A agudo ou obtuso). */
  function alturaFab(nome, obtuso) {
    laco(nome, function (box) {
      var svg = tela(box, 760, 470);
      var A = obtuso ? [300, 380] : [60, 380], B = obtuso ? [700, 380] : [640, 380], C = obtuso ? [130, 120] : [250, 110], H = [C[0], A[1]];
      el("line", { x1: obtuso ? 90 : 40, y1: A[1], x2: 730, y2: A[1], stroke: COR.linha, "stroke-width": "3", "stroke-dasharray": obtuso ? "10 8" : "0" }, svg);
      var tBC = el("path", { d: poli([H, B, C]), fill: COR.creme, opacity: "0" }, svg);
      var tAC = el("path", { d: poli([H, A, C]), fill: COR.media, opacity: "0" }, svg);
      el("path", { d: poli([A, B, C]), fill: "none", stroke: COR.carvao, "stroke-width": "5", "stroke-linejoin": "round" }, svg);
      var alt = el("line", { x1: C[0], y1: C[1], x2: C[0], y2: C[1], stroke: COR.vermelho, "stroke-width": "5", "stroke-dasharray": "12 8" }, svg);
      var mk = el("path", { d: reto(H, [obtuso ? 1 : 1, 0], [0, -1], 22), fill: "none", stroke: COR.vermelho, "stroke-width": "3", opacity: "0" }, svg);
      if (obtuso) el("line", { x1: H[0], y1: H[1], x2: A[0], y2: A[1], stroke: COR.d, "stroke-width": "7" }, svg);
      var G = { "font-size": "30", "text-anchor": "middle", fill: COR.carvao };
      txt(svg, A[0] + (obtuso ? 18 : -10), A[1] + 42, "A", G); txt(svg, B[0] + 10, B[1] + 42, "B", G); txt(svg, C[0], C[1] - 18, "C", G);
      var tH = txt(svg, H[0], H[1] + 42, "H", Object.assign({}, G, { fill: COR.vermelho, opacity: "0" }));
      var th = txt(svg, C[0] + (obtuso ? -26 : 26), (C[1] + H[1]) / 2, "h", Object.assign({}, G, { fill: COR.vermelho, opacity: "0" }));
      var B2 = { "font-size": "28", "text-anchor": "middle", fill: COR.forte };
      txt(svg, (B[0] + C[0]) / 2 + 26, (B[1] + C[1]) / 2 - 12, "a", B2);
      txt(svg, (A[0] + C[0]) / 2 + (obtuso ? 26 : -26), (A[1] + C[1]) / 2, "b", B2);
      if (obtuso) {
        txt(svg, (A[0] + B[0]) / 2, A[1] - 16, "c", B2);
        var tm = txt(svg, (H[0] + A[0]) / 2, A[1] - 16, "m", Object.assign({}, B2, { opacity: "0" }));
        var tc = txt(svg, (H[0] + B[0]) / 2, A[1] + 80, "c + m", Object.assign({}, B2, { fill: COR.ouro, opacity: "0" }));
        var ang = el("path", { d: arco(A, 46, 0, Math.atan2(A[1] - C[1], C[0] - A[0]) / RAD), fill: "none", stroke: COR.d, "stroke-width": "4" }, svg);
        var ang2 = el("path", { d: arco(A, 34, Math.atan2(A[1] - C[1], C[0] - A[0]) / RAD, 180), fill: "none", stroke: COR.vermelho, "stroke-width": "4", opacity: "0" }, svg);
        var t180 = txt(svg, A[0] - 80, A[1] + 44, "180° − A", { "font-size": "24", fill: COR.vermelho, opacity: "0", "text-anchor": "middle" });
        return { C: C, H: H, alt: alt, mk: mk, tBC: tBC, tAC: tAC, tH: tH, th: th, extra: [tm, tc, ang2, t180] };
      }
      var tm2 = txt(svg, (A[0] + H[0]) / 2, A[1] + 42, "m", Object.assign({}, B2, { opacity: "0" }));
      var tc2 = txt(svg, (H[0] + B[0]) / 2, A[1] + 42, "c − m", Object.assign({}, B2, { opacity: "0" }));
      el("path", { d: arco(A, 46, 0, Math.atan2(A[1] - C[1], C[0] - A[0]) / RAD), fill: "none", stroke: COR.d, "stroke-width": "4" }, svg);
      return { C: C, H: H, alt: alt, mk: mk, tBC: tBC, tAC: tAC, tH: tH, th: th, extra: [tm2, tc2] };
    }, function (e, t) {
      var u = t % 10, f = suave(u / 1.4);
      e.alt.setAttribute("y2", (e.C[1] + (e.H[1] - e.C[1]) * f).toFixed(1));
      var ok = f >= 1 ? 1 : 0;
      [e.mk, e.tH, e.th].concat(e.extra).forEach(function (x) { x.setAttribute("opacity", ok); });
      // depois da altura: acende HBC (1,6 a 5,5 s), depois HAC (5,5 a 9,5 s); parado, os dois
      var fase = u < 1.6 ? 0 : (u < 5.5 ? 1 : 2);
      if (t === 9.99) fase = 3;
      e.tBC.setAttribute("opacity", fase === 1 || fase === 3 ? 0.9 : 0);
      e.tAC.setAttribute("opacity", fase === 2 || fase === 3 ? 0.9 : 0);
    }, 9.99);
  }
  alturaFab("le-altura", false);
  alturaFab("le-altura-obtuso", true);

  /* Triângulo com b = 5 e c = 8 e ângulo A variável (usado em le-cossenos e le-area). */
  var ESC = 52, BB = 5, CC = 8;
  function triangulo(A0, ang) {
    var B = [A0[0] + CC * ESC, A0[1]], C = [A0[0] + BB * ESC * Math.cos(ang * RAD), A0[1] - BB * ESC * Math.sin(ang * RAD)];
    return { A: A0, B: B, C: C };
  }

  /* 4. Lei dos cossenos: o ângulo A abre, o lado a cresce. */
  laco("le-cossenos", function (box) {
    var svg = tela(box, 760, 470), A0 = [300, 400];
    el("line", { x1: 40, y1: A0[1], x2: 740, y2: A0[1], stroke: COR.linha, "stroke-width": "3" }, svg);
    var tri = el("path", { fill: COR.clara, stroke: "none" }, svg);
    var lb = el("line", { stroke: COR.d, "stroke-width": "6", "stroke-linecap": "round" }, svg);
    var lc = el("line", { stroke: COR.d, "stroke-width": "6", "stroke-linecap": "round" }, svg);
    var la = el("line", { stroke: COR.vermelho, "stroke-width": "7", "stroke-linecap": "round" }, svg);
    var arc = el("path", { fill: "none", stroke: COR.forte, "stroke-width": "4" }, svg);
    var mk = el("path", { fill: "none", stroke: COR.forte, "stroke-width": "4" }, svg);
    var G = { "font-size": "28", "text-anchor": "middle", fill: COR.carvao };
    var tA = txt(svg, A0[0], A0[1] + 40, "A", G), tB = txt(svg, 0, 0, "B", G), tC = txt(svg, 0, 0, "C", G);
    var tb = txt(svg, 0, 0, "b = 5", { "font-size": "26", fill: COR.forte, "text-anchor": "end" });
    txt(svg, A0[0] + CC * ESC / 2, A0[1] + 40, "c = 8", { "font-size": "26", fill: COR.forte, "text-anchor": "middle" });
    var ta = txt(svg, 0, 0, "", { "font-size": "28", fill: COR.vermelho });
    var tAng = txt(svg, 0, 0, "", { "font-size": "24", fill: COR.forte, "text-anchor": "middle" });
    var l1 = txt(svg, 20, 44, "", { "font-size": "28", fill: COR.titulo });
    var l2 = txt(svg, 20, 88, "", { "font-size": "28", fill: COR.titulo });
    return { A0: A0, tri: tri, lb: lb, lc: lc, la: la, arc: arc, mk: mk, tB: tB, tC: tC, tb: tb, ta: ta, tAng: tAng, l1: l1, l2: l2 };
  }, function (e, t) {
    var ang = vaiVolta(t, 35, 145, 10);
    if (Math.abs(ang - 90) < 2.5) ang = 90;
    var T = triangulo(e.A0, ang), A = T.A, B = T.B, C = T.C;
    e.tri.setAttribute("d", poli([A, B, C]));
    linha(e.lb, A, C); linha(e.lc, A, B); linha(e.la, B, C);
    e.arc.setAttribute("d", ang === 90 ? "" : arco(A, 44, 0, ang));
    e.mk.setAttribute("d", ang === 90 ? reto(A, [1, 0], [0, -1], 30) : "");
    pos(e.tB, B[0] + 6, B[1] + 40); pos(e.tC, C[0], C[1] - 18);
    pos(e.tb, (A[0] + C[0]) / 2 - 18, (A[1] + C[1]) / 2);
    var a2 = BB * BB + CC * CC - 2 * BB * CC * Math.cos(ang * RAD), a = Math.sqrt(a2);
    e.ta.textContent = "a = " + num(a); pos(e.ta, (B[0] + C[0]) / 2 + 16, (B[1] + C[1]) / 2 - 10);
    e.tAng.textContent = Math.round(ang) + "°"; pos(e.tAng, A[0] + 74 * Math.cos(ang / 2 * RAD), A[1] - 74 * Math.sin(ang / 2 * RAD) + 8);
    var cs = Math.cos(ang * RAD);
    e.l1.textContent = "cos A = " + (Math.abs(cs) < 0.005 ? "0" : num(cs, 2)) + "   a² = " + num(a2, 0);
    if (ang === 90) { e.l2.textContent = "a² = b² + c² = 89: Pitágoras"; e.l2.setAttribute("fill", COR.verde); }
    else if (ang < 90) { e.l2.textContent = "agudo: a² < b² + c² = 89"; e.l2.setAttribute("fill", COR.forte); }
    else { e.l2.textContent = "obtuso: a² > b² + c² = 89"; e.l2.setAttribute("fill", COR.vermelho); }
  }, tempoDe(120, 35, 145, 10));

  /* 5. Lei dos senos: o ângulo inscrito não muda; o diâmetro BD dá o triângulo retângulo BCD. */
  laco("le-senos", function (box) {
    var svg = tela(box, 760, 470), O = [300, 240], R = 200;
    function P(g) { return [O[0] + R * Math.cos(g * RAD), O[1] - R * Math.sin(g * RAD)]; }
    var B = P(210), C = P(330), D = P(30);
    el("circle", { cx: O[0], cy: O[1], r: R, fill: "none", stroke: COR.linha, "stroke-width": "4" }, svg);
    var gD = el("g", { opacity: "0" }, svg);
    el("path", { d: poli([B, C, D]), fill: COR.creme, stroke: COR.ouro, "stroke-width": "4", "stroke-dasharray": "12 8" }, gD);
    el("path", { d: reto(C, unit(C, B), unit(C, D), 22), fill: "none", stroke: COR.ouro, "stroke-width": "3" }, gD);
    el("path", { d: arcoEntre(D, C, B, 40), fill: "none", stroke: COR.ouro, "stroke-width": "4" }, gD);
    txt(gD, D[0] + 18, D[1] - 6, "D", { "font-size": "28", fill: COR.ouro });
    txt(gD, D[0] - 26, D[1] + 64, "60°", { "font-size": "22", fill: COR.ouro, "text-anchor": "middle" });
    txt(gD, 372, 176, "2R", { "font-size": "26", fill: COR.ouro, "text-anchor": "middle", transform: "rotate(-30 372 176)" });
    var tri = el("path", { fill: COR.clara, stroke: COR.d, "stroke-width": "5", "stroke-linejoin": "round" }, svg);
    el("line", { x1: B[0], y1: B[1], x2: C[0], y2: C[1], stroke: COR.vermelho, "stroke-width": "7", "stroke-linecap": "round" }, svg);
    el("circle", { cx: O[0], cy: O[1], r: 6, fill: COR.carvao }, svg);
    txt(svg, O[0] - 26, O[1] + 8, "O", { "font-size": "24", fill: COR.carvao });
    var arc = el("path", { fill: "none", stroke: COR.forte, "stroke-width": "4" }, svg);
    var G = { "font-size": "28", fill: COR.carvao, "text-anchor": "middle" };
    txt(svg, B[0] - 22, B[1] + 18, "B", G); txt(svg, C[0] + 22, C[1] + 18, "C", G);
    txt(svg, O[0], C[1] + 40, "a", { "font-size": "28", fill: COR.vermelho, "text-anchor": "middle" });
    var tA = txt(svg, 0, 0, "A", G), tAng = txt(svg, 0, 0, "60°", { "font-size": "22", fill: COR.forte, "text-anchor": "middle" });
    txt(svg, 530, 60, "A = 60° sempre", { "font-size": "26", fill: COR.forte });
    var l2 = txt(svg, 560, 300, "", { "font-size": "26", fill: COR.ouro });
    var l3 = txt(svg, 560, 340, "", { "font-size": "26", fill: COR.ouro });
    return { P: P, B: B, C: C, gD: gD, tri: tri, arc: arc, tA: tA, tAng: tAng, l2: l2, l3: l3 };
  }, function (e, t) {
    var g = vaiVolta(t, 150, 60, 8), A = e.P(g), B = e.B, C = e.C;
    e.tri.setAttribute("d", poli([A, B, C]));
    e.arc.setAttribute("d", arcoEntre(A, B, C, 40));
    var m = meio(A, B, C);
    pos(e.tAng, A[0] + 64 * Math.cos(m * RAD), A[1] - 64 * Math.sin(m * RAD) + 8);
    var dirA = [A[0] - 300, A[1] - 240], n = Math.hypot(dirA[0], dirA[1]);
    pos(e.tA, A[0] + dirA[0] / n * 26, A[1] + dirA[1] / n * 26 + 10);
    var f = suave((t - 3) / 1.5);
    e.gD.setAttribute("opacity", f.toFixed(2));
    e.l2.textContent = f > 0.5 ? "BCD: reto em C" : "";
    e.l3.textContent = f > 0.5 ? "D = A = 60°" : "";
  }, 6);

  /* 6. Área por seno: a altura h = b·sen A e a área que se pinta. */
  laco("le-area", function (box) {
    var svg = tela(box, 760, 470), A0 = [300, 400];
    el("line", { x1: 40, y1: A0[1], x2: 740, y2: A0[1], stroke: COR.linha, "stroke-width": "3" }, svg);
    var tri = el("path", { fill: COR.creme, stroke: COR.carvao, "stroke-width": "5", "stroke-linejoin": "round" }, svg);
    var prol = el("line", { stroke: COR.carvao, "stroke-width": "3", "stroke-dasharray": "10 8" }, svg);
    var alt = el("line", { stroke: COR.vermelho, "stroke-width": "5", "stroke-dasharray": "12 8" }, svg);
    var mk = el("path", { fill: "none", stroke: COR.vermelho, "stroke-width": "3" }, svg);
    var arc = el("path", { fill: "none", stroke: COR.forte, "stroke-width": "4" }, svg);
    var G = { "font-size": "28", "text-anchor": "middle", fill: COR.carvao };
    txt(svg, A0[0] + 6, A0[1] + 40, "A", G);
    txt(svg, A0[0] + CC * ESC, A0[1] + 40, "B", G);
    var tC = txt(svg, 0, 0, "C", G);
    var tb = txt(svg, 0, 0, "b = 5", { "font-size": "26", fill: COR.forte, "text-anchor": "end" });
    txt(svg, A0[0] + CC * ESC / 2 + 40, A0[1] + 40, "c = 8", { "font-size": "26", fill: COR.forte, "text-anchor": "middle" });
    var th = txt(svg, 0, 0, "h", { "font-size": "28", fill: COR.vermelho });
    var tAng = txt(svg, 0, 0, "", { "font-size": "24", fill: COR.forte, "text-anchor": "middle" });
    var l1 = txt(svg, 20, 44, "", { "font-size": "28", fill: COR.vermelho });
    var l2 = txt(svg, 20, 88, "", { "font-size": "28", fill: COR.titulo });
    return { A0: A0, tri: tri, prol: prol, alt: alt, mk: mk, arc: arc, tC: tC, tb: tb, th: th, tAng: tAng, l1: l1, l2: l2 };
  }, function (e, t) {
    var ang = vaiVolta(t, 30, 150, 12);
    if (Math.abs(ang - 90) < 2) ang = 90;
    var T = triangulo(e.A0, ang), A = T.A, B = T.B, C = T.C, H = [C[0], A[1]];
    e.tri.setAttribute("d", poli([A, B, C]));
    linha(e.alt, C, H);
    linha(e.prol, ang > 92 ? H : A, A);
    e.mk.setAttribute("d", ang === 90 ? "" : reto(H, [ang > 90 ? 1 : 1, 0], [0, -1], 18));
    e.arc.setAttribute("d", ang === 90 ? reto(A, [1, 0], [0, -1], 30) : arco(A, 44, 0, ang));
    pos(e.tC, C[0], C[1] - 18);
    if (ang > 90) { e.tb.setAttribute("text-anchor", "start"); pos(e.tb, (A[0] + C[0]) / 2 + 16, (A[1] + C[1]) / 2 + 6); }
    else { e.tb.setAttribute("text-anchor", "end"); pos(e.tb, (A[0] + C[0]) / 2 - 18, (A[1] + C[1]) / 2); }
    pos(e.th, H[0] + (ang > 90 ? -30 : 12), (C[1] + H[1]) / 2 + 10);
    e.th.setAttribute("opacity", ang === 90 ? 0 : 1);
    e.tAng.textContent = Math.round(ang) + "°"; pos(e.tAng, A[0] + 74 * Math.cos(ang / 2 * RAD), A[1] - 74 * Math.sin(ang / 2 * RAD) + 8);
    var s = Math.sin(ang * RAD), h = BB * s, S = BB * CC * s / 2;
    e.l1.textContent = "h = 5 · sen " + Math.round(ang) + "° = " + num(h);
    e.l2.textContent = "S = ½ · 5 · 8 · sen A = " + num(S) + (ang === 90 ? " (a maior)" : "");
  }, tempoDe(60, 30, 150, 12));
})();
