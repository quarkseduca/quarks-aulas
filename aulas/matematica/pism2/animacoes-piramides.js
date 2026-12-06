/* Animações de Pirâmides do PISM II (Matemática).
   Mesma fábrica "laco" de animacoes-leis.js; nomes com o prefixo pm- para não colidir.
   Regra: só se movem na tela aberta e depois que a figura aparece (data-anima-passo); ao sair da tela, o motor chama zera.
   Com prefers-reduced-motion, cada figura fica parada no quadro que mostra o conteúdo.
   Ajudante 3D: projeção com giro em torno do eixo vertical e inclinação fixa (olhando de cima); face com a normal voltada
   para quem olha é visível; aresta só de faces escondidas fica tracejada.
   Parte 1 (Elementos e apótemas):
   - pm-elementos: pirâmide pentagonal girando devagar; vértice V, base, uma face lateral, uma aresta da base, uma aresta
     lateral e a altura h marcados.
   - pm-nomes: pirâmides triangular, quadrangular, pentagonal e hexagonal girando lado a lado.
   - pm-apotemas: pirâmide quadrangular regular; a altura h, o apótema da base m e o apótema g aparecem, e o triângulo
     retângulo VOM acende (h² + m² = g²).
   - pm-triangulos: os três triângulos retângulos da pirâmide regular acendem um de cada vez (VOM, VMB e VOB), com a relação.
   Parte 2 (Área e volume):
   - pm-planifica: as faces laterais da pirâmide quadrangular se abrem até ficarem deitadas em volta da base, e fecham.
   - pm-areia: a pirâmide cheia de areia é despejada no prisma de mesma base e mesma altura; com três despejos ele enche.
   - pm-cubo: o cubo se divide em três pirâmides iguais com o mesmo vértice V; elas se afastam e voltam. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#2F6BFF", forte: "#1E4FD8", clara: "#E8F0FF", media: "#CFE0FF", roxo: "#6551D1", titulo: "#3F2FA0",
              lilas: "#F1EEFD", linha: "#BFB6E6", amarelo: "#FFD10C", ouro: "#C9A400", creme: "#FFF4C2", carvao: "#292B2C",
              cinza: "#5E5A70", vermelho: "#C2384F", verde: "#1F9D62", verdeC: "#D9F2E3", rosaC: "#F9DDE3", areia: "#E9C46A",
              laranja: "#E07A1F" };

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": "800", "font-size": "28", fill: COR.titulo }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function pos(e, x, y) { e.setAttribute("x", x.toFixed(1)); e.setAttribute("y", y.toFixed(1)); }
  function linha(e, p, q) { e.setAttribute("x1", p[0].toFixed(1)); e.setAttribute("y1", p[1].toFixed(1)); e.setAttribute("x2", q[0].toFixed(1)); e.setAttribute("y2", q[1].toFixed(1)); }
  function poli(pts) { return "M" + pts.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" L") + " Z"; }
  function reduz() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function suave(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function tela(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE, "aria-hidden": "true" }, box);
  }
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

  /* ---------- Ajudante 3D ---------- */
  function vista(cx, cy, s, incl) { return { cx: cx, cy: cy, s: s, c: Math.cos(incl), sn: Math.sin(incl) }; }
  function gira(v, p, th) {
    var c = Math.cos(th), s = Math.sin(th), x = p[0] * c + p[2] * s, z = -p[0] * s + p[2] * c;
    return [x, p[1] * v.c - z * v.sn, z * v.c + p[1] * v.sn];
  }
  function proj(v, p, th) { var q = gira(v, p, th); return [v.cx + v.s * q[0], v.cy - v.s * q[1], q[2]]; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function soma(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function esc(a, k) { return [a[0] * k, a[1] * k, a[2] * k]; }
  function vet(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function pesc(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function medio(pts) { var m = [0, 0, 0]; pts.forEach(function (p) { m = soma(m, p); }); return esc(m, 1 / pts.length); }

  /* Sólido convexo: V (vértices 3D), F (faces, listas de índices). cores: cor de cada face (opcional). */
  function solido(pai, V, F, op) {
    op = op || {};
    var g = el("g", {}, pai), E = {}, lista = [];
    var fp = F.map(function (f, i) { return el("path", { fill: (op.cores && op.cores[i]) || op.fill || COR.clara, "fill-opacity": op.opac === undefined ? 0.75 : op.opac, stroke: "none" }, g); });
    F.forEach(function (f, i) {
      for (var k = 0; k < f.length; k++) {
        var a = f[k], b = f[(k + 1) % f.length], ch = Math.min(a, b) + "-" + Math.max(a, b);
        if (!E[ch]) { E[ch] = { a: Math.min(a, b), b: Math.max(a, b), f: [] }; lista.push(E[ch]); }
        E[ch].f.push(i);
      }
    });
    lista.forEach(function (e) { e.l = el("line", { stroke: op.traco || COR.carvao, "stroke-linecap": "round" }, g); });
    return { g: g, V: V, F: F, fp: fp, E: lista, op: op };
  }
  function desenhaSolido(o, v, th, alfa) {
    var P = o.V.map(function (p) { return proj(v, p, th); }), c = medio(o.V), vis = [];
    o.F.forEach(function (f, i) {
      var a = o.V[f[0]], b = o.V[f[1]], d = o.V[f[2]], n = vet(sub(b, a), sub(d, a)), fc = medio(f.map(function (k) { return o.V[k]; }));
      if (pesc(n, sub(fc, c)) < 0) n = esc(n, -1);
      var z = gira(v, n, th)[2];
      vis[i] = z > 1e-6;
      o.fp[i].setAttribute("d", poli(f.map(function (k) { return P[k]; })));
      o.fp[i].setAttribute("visibility", vis[i] || (o.op.sempre && o.op.sempre.indexOf(i) >= 0) ? "visible" : "hidden");
    });
    o.E.forEach(function (e) {
      var ve = e.f.some(function (i) { return vis[i]; });
      linha(e.l, P[e.a], P[e.b]);
      e.l.setAttribute("stroke-width", ve ? (o.op.larg || 4) : 2.5);
      e.l.setAttribute("stroke-dasharray", ve ? "0" : "9 7");
      e.l.setAttribute("opacity", ve ? 1 : 0.6);
    });
    if (alfa !== undefined) o.g.setAttribute("opacity", alfa);
    o.P = P; o.vis = vis;
    return P;
  }
  /* Pirâmide regular: base de n lados com raio R no plano y = 0, vértice em (0, H, 0). */
  function piramide(n, R, H, fase) {
    var V = [], F = [], base = [];
    for (var i = 0; i < n; i++) { var a = (fase || 0) + 2 * Math.PI * i / n; V.push([R * Math.sin(a), 0, R * Math.cos(a)]); base.push(i); }
    V.push([0, H, 0]);
    F.push(base);
    for (i = 0; i < n; i++) F.push([i, (i + 1) % n, n]);
    return { V: V, F: F };
  }
  /* Marca de ângulo reto em 3D, no canto C, com as direções de C para P e de C para Q. */
  function reto3(v, th, C, P, Q, s) {
    function u(X) { var d = sub(X, C), n = Math.hypot(d[0], d[1], d[2]) || 1; return esc(d, s / n); }
    var a = soma(C, u(P)), b = soma(soma(C, u(P)), u(Q)), d = soma(C, u(Q));
    var A = proj(v, a, th), B = proj(v, b, th), D = proj(v, d, th);
    return "M" + A[0].toFixed(1) + " " + A[1].toFixed(1) + " L" + B[0].toFixed(1) + " " + B[1].toFixed(1) + " L" + D[0].toFixed(1) + " " + D[1].toFixed(1);
  }
  function rotulo(e, p, dx, dy) { pos(e, p[0] + (dx || 0), p[1] + (dy || 0)); }

  /* 1. Elementos: pirâmide pentagonal girando. */
  laco("pm-elementos", function (box) {
    var svg = tela(box, 640, 520), v = vista(320, 420, 165, 0.36);
    var pr = piramide(5, 1, 1.55, 0.3);
    var cores = [COR.media, COR.clara, COR.creme, COR.clara, COR.clara, COR.clara];
    var o = solido(svg, pr.V, pr.F, { cores: cores, opac: 0.8, sempre: [0] });
    var alt = el("line", { stroke: COR.vermelho, "stroke-width": "5", "stroke-dasharray": "12 8" }, svg);
    var arL = el("line", { stroke: COR.ouro, "stroke-width": "8", "stroke-linecap": "round" }, svg);
    var arB = el("line", { stroke: COR.verde, "stroke-width": "8", "stroke-linecap": "round" }, svg);
    var O = el("circle", { r: 6, fill: COR.vermelho }, svg), Vp = el("circle", { r: 8, fill: COR.carvao }, svg);
    var tV = txt(svg, 0, 0, "V", { "font-size": "32", fill: COR.carvao, "text-anchor": "middle" });
    var th = txt(svg, 0, 0, "h", { "font-size": "30", fill: COR.vermelho });
    var tL = txt(svg, 0, 0, "aresta lateral", { "font-size": "24", fill: COR.ouro, "text-anchor": "middle", stroke: "#fff", "stroke-width": "6", "paint-order": "stroke" });
    var tB = txt(svg, 0, 0, "aresta da base", { "font-size": "24", fill: COR.verde, "text-anchor": "middle", stroke: "#fff", "stroke-width": "6", "paint-order": "stroke" });
    var tF = txt(svg, 0, 0, "face lateral", { "font-size": "24", fill: COR.ouro, "text-anchor": "middle", stroke: "#fff", "stroke-width": "6", "paint-order": "stroke" });
    var tBa = txt(svg, 0, 0, "base", { "font-size": "26", fill: COR.forte, "text-anchor": "middle", stroke: "#fff", "stroke-width": "6", "paint-order": "stroke" });
    return { v: v, o: o, alt: alt, arL: arL, arB: arB, O: O, Vp: Vp, tV: tV, th: th, tL: tL, tB: tB, tF: tF, tBa: tBa };
  }, function (e, t) {
    var a = 0.5 + 2 * Math.PI * t / 28, P = desenhaSolido(e.o, e.v, a), Pv = P[5], Po = proj(e.v, [0, 0, 0], a);
    linha(e.alt, Pv, Po); linha(e.arL, P[1], Pv); linha(e.arB, P[1], P[2]);
    var vL = e.o.vis[1] || e.o.vis[2], vB = e.o.vis[2];
    e.arL.setAttribute("stroke-dasharray", vL ? "0" : "12 9"); e.arB.setAttribute("stroke-dasharray", vB ? "0" : "12 9");
    e.O.setAttribute("cx", Po[0]); e.O.setAttribute("cy", Po[1]); e.Vp.setAttribute("cx", Pv[0]); e.Vp.setAttribute("cy", Pv[1]);
    rotulo(e.tV, Pv, 0, -18); rotulo(e.th, [(Pv[0] + Po[0]) / 2, (Pv[1] + Po[1]) / 2], 12, 0);
    var mL = [(P[1][0] + Pv[0]) / 2, (P[1][1] + Pv[1]) / 2], mB = [(P[1][0] + P[2][0]) / 2, (P[1][1] + P[2][1]) / 2];
    rotulo(e.tL, mL, mL[0] < 320 ? -90 : 90, 0); rotulo(e.tB, mB, mB[0] < 320 ? -70 : 70, mB[1] > Po[1] ? 42 : -16);
    var fc = [(P[1][0] + P[2][0] + Pv[0]) / 3, (P[1][1] + P[2][1] + Pv[1]) / 3];
    rotulo(e.tF, fc, 0, 8); e.tF.setAttribute("opacity", e.o.vis[2] ? 1 : 0);
    rotulo(e.tBa, Po, mB[0] < 320 ? 70 : -70, 18);
  }, 1.4);

  /* 2. Nomes pela base: n = 3, 4, 5 e 6. */
  laco("pm-nomes", function (box) {
    var svg = tela(box, 1600, 330), it = [];
    ["triangular", "quadrangular", "pentagonal", "hexagonal"].forEach(function (nome, i) {
      var n = i + 3, v = vista(200 + 400 * i, 230, 118, 0.36), pr = piramide(n, 1, 1.45, 0);
      var o = solido(svg, pr.V, pr.F, { cores: [COR.media].concat(pr.F.slice(1).map(function () { return COR.clara; })), opac: 0.8 });
      txt(svg, 200 + 400 * i, 318, nome + " (" + n + ")", { "font-size": "28", fill: COR.titulo, "text-anchor": "middle" });
      it.push({ v: v, o: o, f: i * 0.4 });
    });
    return it;
  }, function (it, t) {
    it.forEach(function (x) { desenhaSolido(x.o, x.v, 0.35 + x.f + 2 * Math.PI * t / 30); });
  }, 0);

  /* 3 e 4. Apótemas e os três triângulos retângulos da pirâmide quadrangular regular. */
  function apotemaFab(nome, modo) {
    laco(nome, function (box) {
      var svg = tela(box, 680, 540), v = vista(330, 385, 140, 0.42);
      var pr = piramide(4, Math.SQRT2, 1.75, Math.PI / 4);
      var o = solido(svg, pr.V, pr.F, { fill: COR.clara, opac: 0.55, larg: 4 });
      var tri = el("path", { fill: COR.amarelo, "fill-opacity": "0.55", stroke: "none", opacity: "0" }, svg);
      var mk = el("path", { fill: "none", stroke: COR.carvao, "stroke-width": "3", opacity: "0" }, svg);
      var seg = {}, cor = { h: COR.vermelho, m: COR.verde, g: COR.d, R: COR.laranja, a: COR.roxo, l: COR.ouro };
      ["l", "R", "a", "m", "h", "g"].forEach(function (k) { seg[k] = el("line", { stroke: cor[k], "stroke-width": "7", "stroke-linecap": "round", opacity: "0" }, svg); });
      var lab = {};
      Object.keys(cor).forEach(function (k) {
        lab[k] = txt(svg, 0, 0, k === "l" ? "ℓ/2" : k, { "font-size": "30", fill: cor[k], "text-anchor": "middle", stroke: "#fff", "stroke-width": "7", "paint-order": "stroke", opacity: "0" });
      });
      var pt = {};
      ["V", "O", "M", "B"].forEach(function (k) {
        pt[k] = { c: el("circle", { r: 7, fill: COR.carvao }, svg), t: txt(svg, 0, 0, k, { "font-size": "28", fill: COR.carvao, "text-anchor": "middle", stroke: "#fff", "stroke-width": "6", "paint-order": "stroke" }) };
      });
      var leg = txt(svg, 340, 528, "", { "font-size": "32", fill: COR.titulo, "text-anchor": "middle" });
      return { v: v, o: o, tri: tri, mk: mk, seg: seg, lab: lab, pt: pt, leg: leg };
    }, function (e, t) {
      var a = 0.55 + 0.22 * Math.sin(2 * Math.PI * t / 16);
      desenhaSolido(e.o, e.v, a);
      var X = { V: [0, 1.75, 0], O: [0, 0, 0], M: [0, 0, 1], B: [1, 0, 1] }, P = {};
      Object.keys(X).forEach(function (k) { P[k] = proj(e.v, X[k], a); });
      Object.keys(e.pt).forEach(function (k) {
        e.pt[k].c.setAttribute("cx", P[k][0]); e.pt[k].c.setAttribute("cy", P[k][1]);
        var d = { V: [0, -20], O: [-26, -8], M: [0, 38], B: [26, 30] }[k]; rotulo(e.pt[k].t, P[k], d[0], d[1]);
      });
      var pares = { h: ["V", "O"], m: ["O", "M"], g: ["V", "M"], R: ["O", "B"], a: ["V", "B"], l: ["M", "B"] };
      var desl = { h: [-22, 0], m: [-18, 28], g: [24, -6], R: [14, -14], a: [28, 0], l: [0, 34] };
      Object.keys(pares).forEach(function (k) {
        var p = P[pares[k][0]], q = P[pares[k][1]];
        linha(e.seg[k], p, q); rotulo(e.lab[k], [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], desl[k][0], desl[k][1] + 10);
      });
      var op = {}, triang, canto, leg;
      if (modo === "apo") {
        var s1 = suave((t - 0.5) / 0.8), s2 = suave((t - 1.6) / 0.8), s3 = suave((t - 2.7) / 0.8), s4 = suave((t - 3.8) / 0.8);
        op = { h: s1, m: s2, g: s3, R: 0, a: 0, l: 0 };
        triang = ["V", "O", "M"]; canto = ["O", "V", "M"];
        e.tri.setAttribute("opacity", s4); e.mk.setAttribute("opacity", s4); e.leg.setAttribute("opacity", s4);
        leg = "h² + m² = g²";
      } else {
        var D = 4.4, k = Math.floor(t / D) % 3, fase = (t % D) / D;
        var al = Math.min(suave(fase / 0.12), suave((1 - fase) / 0.12));
        var conj = [["h", "m", "g"], ["g", "l", "a"], ["h", "R", "a"]][k];
        op = { h: 0.25, m: 0.25, g: 0.25, R: 0.25, a: 0.25, l: 0.25 };
        conj.forEach(function (s) { op[s] = 1; });
        triang = [["V", "O", "M"], ["V", "M", "B"], ["V", "O", "B"]][k];
        canto = [["O", "V", "M"], ["M", "V", "B"], ["O", "V", "B"]][k];
        leg = ["triângulo VOM:  h² + m² = g²", "triângulo VMB:  g² + (ℓ/2)² = a²", "triângulo VOB:  h² + R² = a²"][k];
        e.tri.setAttribute("opacity", al); e.mk.setAttribute("opacity", al); e.leg.setAttribute("opacity", al);
        if (reduz()) { e.tri.setAttribute("opacity", 1); e.mk.setAttribute("opacity", 1); e.leg.setAttribute("opacity", 1); }
      }
      Object.keys(op).forEach(function (s) { e.seg[s].setAttribute("opacity", op[s]); e.lab[s].setAttribute("opacity", op[s] > 0.5 ? op[s] : 0); });
      e.tri.setAttribute("d", poli(triang.map(function (k) { return P[k]; })));
      e.mk.setAttribute("d", reto3(e.v, a, X[canto[0]], X[canto[1]], X[canto[2]], 0.17));
      e.leg.textContent = leg;
    }, modo === "apo" ? 6 : 1.5);
  }
  apotemaFab("pm-apotemas", "apo");
  apotemaFab("pm-triangulos", "tri");

  /* 5. Planificação: as faces laterais abrem até deitar em volta da base. */
  laco("pm-planifica", function (box) {
    var svg = tela(box, 720, 520), v = vista(360, 270, 92, 0.78), g = el("g", {}, svg);
    var faces = [];
    for (var i = 0; i < 5; i++) faces.push(el("path", { fill: i ? COR.clara : COR.media, "fill-opacity": "0.9", stroke: COR.carvao, "stroke-width": "4", "stroke-linejoin": "round" }, g));
    var ap = el("line", { stroke: COR.d, "stroke-width": "5", "stroke-dasharray": "10 7" }, svg);
    var tg = txt(svg, 0, 0, "g", { "font-size": "32", fill: COR.d, stroke: "#fff", "stroke-width": "6", "paint-order": "stroke" });
    var tl = txt(svg, 0, 0, "ℓ", { "font-size": "32", fill: COR.ouro, "text-anchor": "middle", stroke: "#fff", "stroke-width": "6", "paint-order": "stroke" });
    var leg = txt(svg, 360, 505, "4 triângulos de base ℓ e altura g", { "font-size": "30", fill: COR.titulo, "text-anchor": "middle" });
    return { v: v, g: g, faces: faces, ap: ap, tg: tg, tl: tl, leg: leg };
  }, function (e, t) {
    var T = 12, x = t % T, ab = suave((x - 1.5) / 3) * (1 - suave((x - 8) / 3)), th = 0.62 + 0.08 * Math.sin(2 * Math.PI * t / 20);
    var h = 1.6, m = 1, gg = Math.hypot(h, m), psi0 = Math.atan2(h, m), psi = psi0 * (1 - ab);
    var B = [[1, 0, 1], [-1, 0, 1], [-1, 0, -1], [1, 0, -1]], out = [[0, 0, 1], [-1, 0, 0], [0, 0, -1], [1, 0, 0]];
    var lst = [{ d: poli(B.map(function (p) { return proj(e.v, p, th); })), z: -99, el: e.faces[0] }], apice0;
    for (var i = 0; i < 4; i++) {
      var p = B[i], q = B[(i + 1) % 4], M = esc(soma(p, q), 0.5), A = soma(M, soma(esc(out[i], gg * Math.cos(psi)), [0, gg * Math.sin(psi), 0]));
      if (i === 0) apice0 = { A: A, M: M };
      var pts = [p, q, A], zc = medio(pts.map(function (k) { return proj(e.v, k, th); }).map(function (k) { return [k[2], 0, 0]; }))[0];
      lst.push({ d: poli(pts.map(function (k) { return proj(e.v, k, th); })), z: zc, el: e.faces[i + 1] });
    }
    lst.sort(function (a, b) { return a.z - b.z; });
    lst.forEach(function (f) { f.el.setAttribute("d", f.d); e.g.appendChild(f.el); });
    var PA = proj(e.v, apice0.A, th), PM = proj(e.v, apice0.M, th);
    linha(e.ap, PA, PM); rotulo(e.tg, [(PA[0] + PM[0]) / 2, (PA[1] + PM[1]) / 2], 14, 8);
    var Pq = proj(e.v, [0, 0, 0.72], th); rotulo(e.tl, Pq, 0, 10);
    var vis = Math.max(0, (ab - 0.85) / 0.15);
    e.ap.setAttribute("opacity", vis); e.tg.setAttribute("opacity", vis); e.tl.setAttribute("opacity", vis); e.leg.setAttribute("opacity", vis);
  }, 6);

  /* 6. Areia: três pirâmides enchem o prisma de mesma base e mesma altura. */
  function caixa(base, y0, y1) {
    var V = base.map(function (p) { return [p[0], y0, p[2]]; }).concat(base.map(function (p) { return [p[0], y1, p[2]]; }));
    return { V: V, F: [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]] };
  }
  laco("pm-areia", function (box) {
    var svg = tela(box, 780, 490), th = 0.55, H = 2.4;
    var vP = vista(190, 400, 78, 0.36), vQ = vista(560, 400, 78, 0.36);
    var base = [[1, 0, 1], [-1, 0, 1], [-1, 0, -1], [1, 0, -1]];
    var pr = piramide(4, Math.SQRT2, H, Math.PI / 4);
    var cheioP = solido(svg, pr.V, pr.F, { fill: COR.areia, opac: 0.9, traco: COR.ouro, larg: 2 });
    var nivel = solido(svg, caixa(base, 0, 0.01).V, caixa(base, 0, 1).F, { fill: COR.areia, opac: 0.9, traco: COR.ouro, larg: 2 });
    var pir = solido(svg, pr.V, pr.F, { fill: COR.clara, opac: 0.25 });
    var cx = caixa(base, 0, H), pri = solido(svg, cx.V, cx.F, { fill: COR.clara, opac: 0.25 });
    var jato = el("path", { fill: "none", stroke: COR.areia, "stroke-width": "10", "stroke-linecap": "round", opacity: "0" }, svg);
    var cont = txt(svg, 560, 44, "", { "font-size": "34", fill: COR.titulo, "text-anchor": "middle" });
    txt(svg, 190, 470, "pirâmide", { "font-size": "26", fill: COR.cinza, "text-anchor": "middle" });
    txt(svg, 560, 470, "prisma (mesma base e altura)", { "font-size": "26", fill: COR.cinza, "text-anchor": "middle" });
    return { th: th, H: H, vP: vP, vQ: vQ, base: base, pr: pr, cheioP: cheioP, nivel: nivel, pir: pir, pri: pri, jato: jato, cont: cont };
  }, function (e, t) {
    var T = 15, x = t % T, nivel = 0, cheio = 0, jato = 0, n = 0;
    for (var k = 0; k < 3; k++) {
      var t0 = 0.6 + k * 3;
      if (x >= t0) { n = k + 1; }
      var enche = suave((x - t0) / 1), despeja = suave((x - t0 - 1.2) / 1.4);
      if (x >= t0 && x < t0 + 3) { cheio = enche * (1 - despeja); jato = (despeja > 0 && despeja < 1) ? 1 : 0; }
      nivel += despeja / 3;
    }
    if (x > 13.5) nivel *= 1 - suave((x - 13.5) / 1.2);
    var cx = caixa(e.base, 0, Math.max(0.01, nivel * e.H));
    e.nivel.V = cx.V;
    desenhaSolido(e.nivel, e.vQ, e.th, nivel > 0.005 ? 1 : 0);
    var pc = e.pr.V.map(function (p) { return [p[0], p[1], p[2]]; });
    e.cheioP.V = pc; desenhaSolido(e.cheioP, e.vP, e.th, cheio);
    desenhaSolido(e.pir, e.vP, e.th); desenhaSolido(e.pri, e.vQ, e.th);
    var A = proj(e.vP, [0, e.H + 0.2, 0], e.th), B = proj(e.vQ, [0, e.H + 0.1, 0], e.th);
    e.jato.setAttribute("d", "M" + A[0] + " " + A[1] + " Q" + ((A[0] + B[0]) / 2) + " " + (A[1] - 110) + " " + B[0] + " " + (B[1] + 20));
    e.jato.setAttribute("opacity", jato * 0.9);
    e.cont.textContent = nivel > 0.99 ? "3 pirâmides enchem o prisma" : (n ? n + "º despejo" : "");
  }, 12.5);

  /* 7. O cubo dividido em três pirâmides iguais, todas com vértice V. */
  laco("pm-cubo", function (box) {
    var svg = tela(box, 700, 520), v = vista(350, 270, 118, 0.42);
    var C = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]];
    var cubo = solido(svg, C, [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [3, 2, 6, 7], [0, 3, 7, 4], [1, 2, 6, 5]], { fill: "none", opac: 0, traco: COR.linha, larg: 2 });
    var Vt = [-1, 1, 1];
    var bases = [[[1, -1, -1], [1, 1, -1], [1, 1, 1], [1, -1, 1]], [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1]], [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1]]];
    var normais = [[1, 0, 0], [0, -1, 0], [0, 0, -1]], cores = [COR.media, COR.creme, COR.verdeC], tracos = [COR.d, COR.ouro, COR.verde];
    var camada = el("g", {}, svg), pir = bases.map(function (b, i) {
      return { o: solido(camada, b.concat([Vt]), [[0, 1, 2, 3], [0, 1, 4], [1, 2, 4], [2, 3, 4], [3, 0, 4]], { fill: cores[i], opac: 0.85, traco: tracos[i], larg: 3.5 }), b: b, n: normais[i] };
    });
    var tV = txt(svg, 0, 0, "V", { "font-size": "34", fill: COR.vermelho, "text-anchor": "middle", stroke: "#fff", "stroke-width": "6", "paint-order": "stroke" });
    var cV = el("circle", { r: 8, fill: COR.vermelho }, svg);
    var leg = txt(svg, 350, 510, "3 pirâmides iguais:  V = a³/3", { "font-size": "32", fill: COR.titulo, "text-anchor": "middle" });
    return { v: v, cubo: cubo, camada: camada, pir: pir, Vt: Vt, tV: tV, cV: cV, leg: leg };
  }, function (e, t) {
    var th = 0.62 + 2 * Math.PI * t / 40, T = 14, x = t % T;
    var sep = suave((x - 4.5) / 1.5) * (1 - suave((x - 9) / 1.5)) * 0.55;
    desenhaSolido(e.cubo, e.v, th);
    var ord = [];
    e.pir.forEach(function (p, i) {
      var d = esc(p.n, sep), al = suave((Math.min(t, 3.2) - 0.3 - i * 0.9) / 0.7);
      p.o.V = p.b.concat([e.Vt]).map(function (q) { return soma(q, d); });
      desenhaSolido(p.o, e.v, th, al);
      ord.push({ g: p.o.g, z: proj(e.v, medio(p.o.V), th)[2] });
    });
    ord.sort(function (a, b) { return a.z - b.z; }).forEach(function (o) { e.camada.appendChild(o.g); });
    var PV = proj(e.v, e.Vt, th);
    e.cV.setAttribute("cx", PV[0]); e.cV.setAttribute("cy", PV[1]); rotulo(e.tV, PV, -22, -14);
    e.cV.setAttribute("opacity", sep > 0.05 ? 0 : 1); e.tV.setAttribute("opacity", sep > 0.05 ? 0 : 1);
    e.leg.setAttribute("opacity", suave((Math.min(t, 4) - 3) / 0.6));
  }, 3.5);
})();
