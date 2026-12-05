/* Animações de Geometria plana do PISM I, terceira parte (Matemática): circunferência e círculo, áreas.
   Base: aulas/matematica/if/animacoes-geometria-b.js (mesma fábrica "laco"); nomes com o prefixo gpc- para não colidir.
   Regra: só se movem na tela aberta e depois que a figura aparece (data-anima-passo); ao sair da tela, o motor chama zera.
   Com prefers-reduced-motion, cada figura fica parada no quadro que mostra o conteúdo.
   - gpc-corda: a corda sobe e desce; a perpendicular do centro sempre a corta no meio; no centro, vira o diâmetro.
   - gpc-ponto: o ponto P se afasta do centro e passa por interior, pertence e exterior (OP comparado com r).
   - gpc-reta: a reta passa de secante a tangente e a exterior, conforme a distância d do centro.
   - gpc-tangentes: o ponto P anda; os dois segmentos tangentes PA e PB continuam iguais, com ângulo reto em A e em B.
   - gpc-duas: a circunferência menor se aproxima da maior e passa pelas seis posições.
   - gpc-inscrito: o vértice V anda pela circunferência; o ângulo inscrito continua metade do central (modo "semi": reto).
   - gpc-pi: a roda desenrola; uma volta mede um pouco mais de 3 diâmetros.
   - gpc-arco: o ângulo central cresce de 60° em 60°; o arco é a mesma fração da volta (α/360°).
   - gpc-unidades: o decímetro quadrado se enche, fileira por fileira, de 100 centímetros quadrados.
   - gpc-paralelogramo: o triângulo cortado de um lado desliza e completa o retângulo do outro.
   - gpc-triangulo: uma cópia do triângulo gira e fecha um paralelogramo de mesma base e altura.
   - gpc-hexagono: os seis triângulos equiláteros do hexágono aparecem um a um em volta do centro.
   - gpc-poligono: o polígono inscrito ganha lados (6, 8, 12, 24, 48) e quase vira o círculo.
   - gpc-pizza: as fatias da pizza se rearrumam num "quase retângulo" de base πr e altura r.
   - gpc-setor: o setor abre de 90° em 90° e mostra a fração do círculo; depois o disco do meio sai e fica a coroa.
   - gpc-k2: a figura cresce com k = 2 e k = 3; cabem k² cópias dela dentro. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#2F6BFF", forte: "#1E4FD8", clara: "#E8F0FF", roxo: "#6551D1", titulo: "#3F2FA0", lilas: "#F1EEFD",
              lilas2: "#E4DEFB", linha: "#BFB6E6", amarelo: "#FFD10C", creme: "#FFF4C2", carvao: "#292B2C", cinza: "#5E5A70",
              rosa: "#F59BB4", vermelho: "#C2384F" };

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
  function reduz() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function suave(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function pt(cx, cy, r, a) { return [cx + r * Math.cos(a * Math.PI / 180), cy - r * Math.sin(a * Math.PI / 180)]; }
  function arco(cx, cy, r, a1, a2) { // ângulos em graus, anti-horário na tela (y para cima)
    var p1 = pt(cx, cy, r, a1), p2 = pt(cx, cy, r, a2);
    var grande = ((a2 - a1) % 360 + 360) % 360 > 180 ? 1 : 0;
    return "M" + p1[0].toFixed(1) + " " + p1[1].toFixed(1) + " A" + r + " " + r + " 0 " + grande + " 0 " + p2[0].toFixed(1) + " " + p2[1].toFixed(1);
  }
  function setor(cx, cy, r, a1, a2) {
    if (a2 - a1 >= 359.9) return "M" + (cx - r) + " " + cy + " A" + r + " " + r + " 0 1 0 " + (cx + r) + " " + cy + " A" + r + " " + r + " 0 1 0 " + (cx - r) + " " + cy + " Z";
    if (a2 - a1 <= 0.1) return "";
    return "M" + cx + " " + cy + " L" + arco(cx, cy, r, a1, a2).slice(1) + " Z";
  }
  function linha(e, P, Q) { e.setAttribute("x1", P[0].toFixed(1)); e.setAttribute("y1", P[1].toFixed(1)); e.setAttribute("x2", Q[0].toFixed(1)); e.setAttribute("y2", Q[1].toFixed(1)); }
  function num(v, d) { return v.toFixed(d || 0).replace(".", ","); }

  /* Fábrica: monta(box) devolve o estado; desenha(estado, t em segundos); fim = instante mostrado parado. */
  function laco(nome, monta, desenha, fim) {
    window.QuarksAnimacoes[nome] = {
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0); },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 0); },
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
    document.addEventListener("DOMContentLoaded", function () {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  }
  function tela(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: w, height: h, style: "display:block;overflow:visible;" + FONTE, "aria-hidden": "true" }, box);
  }

  /* 1. Corda que sobe e desce (do IF). */
  laco("gpc-corda", function (box) {
    var svg = tela(box, 560, 560), cx = 280, cy = 260, R = 210;
    el("circle", { cx: cx, cy: cy, r: R, fill: "#fff", stroke: COR.d, "stroke-width": "6" }, svg);
    var tri = el("path", { fill: COR.creme, stroke: "none" }, svg);
    var corda = el("line", { stroke: COR.titulo, "stroke-width": "7", "stroke-linecap": "round" }, svg);
    var perp = el("line", { stroke: COR.cinza, "stroke-width": "4", "stroke-dasharray": "10 8" }, svg);
    var raio = el("line", { stroke: COR.forte, "stroke-width": "5" }, svg);
    var reto = el("path", { fill: "none", stroke: COR.cinza, "stroke-width": "3" }, svg);
    var meio = el("circle", { r: "8", fill: COR.amarelo, stroke: "#fff", "stroke-width": "3" }, svg);
    el("circle", { cx: cx, cy: cy, r: "8", fill: COR.carvao }, svg);
    txt(svg, cx - 24, cy + 10, "O", { "font-size": "28", fill: COR.carvao, "text-anchor": "end" });
    var lr = txt(svg, 0, 0, "r", { "font-size": "34", fill: COR.forte, "font-style": "italic" });
    var lm = txt(svg, 0, 0, "M", { "font-size": "26", fill: COR.carvao, "text-anchor": "middle" });
    var diam = txt(svg, cx, cy + R + 48, "", { "font-size": "28", fill: COR.forte, "text-anchor": "middle" });
    return { cx: cx, cy: cy, R: R, tri: tri, corda: corda, perp: perp, raio: raio, reto: reto, meio: meio, lr: lr, lm: lm, diam: diam };
  }, function (e, t) {
    var d = 150 * Math.cos(2 * Math.PI * t / 9), y = e.cy - d, h = Math.sqrt(e.R * e.R - d * d);
    var x1 = e.cx - h, x2 = e.cx + h;
    linha(e.corda, [x1, y], [x2, y]); linha(e.perp, [e.cx, e.cy], [e.cx, y]); linha(e.raio, [e.cx, e.cy], [x2, y]);
    e.tri.setAttribute("d", "M" + e.cx + " " + e.cy + " L" + e.cx + " " + y + " L" + x2 + " " + y + " Z");
    e.meio.setAttribute("cx", e.cx); e.meio.setAttribute("cy", y);
    var s = d > 0 ? 1 : -1, q = 18, perto = Math.abs(d) < 14;
    e.reto.setAttribute("d", Math.abs(d) > 30 ? "M" + (e.cx + q) + " " + y + " V" + (y + s * q) + " H" + e.cx : "");
    e.lr.setAttribute("x", (e.cx + x2) / 2 + 6); e.lr.setAttribute("y", (e.cy + y) / 2 + (d > 0 ? 34 : -14));
    e.lm.setAttribute("x", e.cx - 22); e.lm.setAttribute("y", y + (d > 0 ? -12 : 32)); e.lm.setAttribute("opacity", perto ? 0 : 1);
    e.diam.textContent = perto ? "passou pelo centro: diâmetro, a maior corda" : "";
    e.tri.setAttribute("opacity", perto ? 0 : 1);
  }, 1.1);

  /* 2. Ponto P: interior, pertence, exterior. */
  var PARADAS_P = [{ d: 90, n: "OP < r · interior" }, { d: 170, n: "OP = r · pertence" }, { d: 245, n: "OP > r · exterior" }];
  laco("gpc-ponto", function (box) {
    var svg = tela(box, 560, 460), cx = 200, cy = 220, R = 170;
    el("circle", { cx: cx, cy: cy, r: R, fill: COR.clara, stroke: COR.d, "stroke-width": "6" }, svg);
    var seg = el("line", { stroke: COR.cinza, "stroke-width": "4", "stroke-dasharray": "10 8" }, svg);
    el("circle", { cx: cx, cy: cy, r: "8", fill: COR.carvao }, svg);
    txt(svg, cx - 16, cy + 10, "O", { "font-size": "28", fill: COR.carvao, "text-anchor": "end" });
    var P = el("circle", { r: "12", fill: COR.amarelo, stroke: COR.carvao, "stroke-width": "3" }, svg);
    var lp = txt(svg, 0, 0, "P", { "font-size": "28", fill: COR.carvao, "text-anchor": "middle" });
    var est = txt(svg, cx + 40, 448, "", { "font-size": "30", "text-anchor": "middle", fill: COR.titulo });
    return { cx: cx, cy: cy, seg: seg, P: P, lp: lp, est: est };
  }, function (e, t) {
    var ciclo = 3 * 3, u = t % ciclo, k = Math.floor(u / 3), f = u - k * 3;
    var a = PARADAS_P[k].d, b = PARADAS_P[(k + 1) % 3].d;
    var d = f < 2.1 ? a : a + (b - a) * suave((f - 2.1) / 0.9);
    var Q = pt(e.cx, e.cy, d, 25);
    linha(e.seg, [e.cx, e.cy], Q);
    e.P.setAttribute("cx", Q[0]); e.P.setAttribute("cy", Q[1]);
    e.lp.setAttribute("x", Q[0] + 4); e.lp.setAttribute("y", Q[1] - 22);
    e.est.textContent = f < 2.1 ? PARADAS_P[k].n : "";
  }, 3 + 0.5);

  /* 3. Reta e circunferência (do IF). */
  var PARADAS_R = [{ d: 70, n: "d < r · secante · 2 pontos" }, { d: 160, n: "d = r · tangente · 1 ponto" }, { d: 225, n: "d > r · exterior · nenhum ponto" }];
  laco("gpc-reta", function (box) {
    var svg = tela(box, 640, 520), cx = 300, cy = 290, R = 160;
    el("circle", { cx: cx, cy: cy, r: R, fill: COR.clara, stroke: COR.d, "stroke-width": "6" }, svg);
    var dl = el("line", { x1: cx, y1: cy, stroke: COR.cinza, "stroke-width": "4", "stroke-dasharray": "10 8" }, svg);
    var reta = el("line", { x1: 20, x2: 620, stroke: COR.titulo, "stroke-width": "6", "stroke-linecap": "round" }, svg);
    var p1 = el("circle", { r: "11", fill: COR.amarelo, stroke: COR.carvao, "stroke-width": "3" }, svg);
    var p2 = el("circle", { r: "11", fill: COR.amarelo, stroke: COR.carvao, "stroke-width": "3" }, svg);
    el("circle", { cx: cx, cy: cy, r: "8", fill: COR.carvao }, svg);
    el("line", { x1: cx, y1: cy, x2: cx + R * 0.71, y2: cy + R * 0.71, stroke: COR.forte, "stroke-width": "4" }, svg);
    txt(svg, cx + R * 0.42, cy + R * 0.32, "r", { "font-size": "32", fill: COR.forte, "font-style": "italic" });
    var ld = txt(svg, cx + 14, cy, "d", { "font-size": "32", fill: COR.cinza, "font-style": "italic" });
    var est = txt(svg, 300, 510, "", { "font-size": "32", "text-anchor": "middle", fill: COR.titulo });
    return { cx: cx, cy: cy, R: R, dl: dl, reta: reta, p1: p1, p2: p2, ld: ld, est: est };
  }, function (e, t) {
    var ciclo = 3 * 3.2, u = t % ciclo, k = Math.floor(u / 3.2), f = u - k * 3.2;
    var a = PARADAS_R[k].d, b = PARADAS_R[(k + 1) % 3].d;
    var d = f < 2.2 ? a : a + (b - a) * suave((f - 2.2) / 1);
    var y = e.cy - d;
    e.reta.setAttribute("y1", y); e.reta.setAttribute("y2", y);
    e.dl.setAttribute("x2", e.cx); e.dl.setAttribute("y2", y);
    e.ld.setAttribute("y", e.cy - d / 2 + 10);
    var h2 = e.R * e.R - d * d;
    if (Math.abs(d - e.R) < 3) { e.p1.setAttribute("cx", e.cx); e.p1.setAttribute("cy", y); e.p1.setAttribute("opacity", 1); e.p2.setAttribute("opacity", 0); }
    else if (h2 > 0) { var h = Math.sqrt(h2); e.p1.setAttribute("cx", e.cx - h); e.p2.setAttribute("cx", e.cx + h); e.p1.setAttribute("cy", y); e.p2.setAttribute("cy", y); e.p1.setAttribute("opacity", 1); e.p2.setAttribute("opacity", 1); }
    else { e.p1.setAttribute("opacity", 0); e.p2.setAttribute("opacity", 0); }
    e.est.textContent = f < 2.2 ? PARADAS_R[k].n : "";
  }, 3.2 + 0.5);

  /* 4. Segmentos tangentes de um ponto exterior: PA = PB, com ângulo reto em A e em B. */
  laco("gpc-tangentes", function (box) {
    var svg = tela(box, 720, 460), cx = 220, cy = 230, R = 130;
    el("circle", { cx: cx, cy: cy, r: R, fill: "#fff", stroke: COR.d, "stroke-width": "6" }, svg);
    var tri = el("path", { fill: COR.creme, stroke: "none" }, svg);
    var po = el("line", { stroke: COR.cinza, "stroke-width": "3", "stroke-dasharray": "10 8" }, svg);
    var ra = el("line", { stroke: COR.roxo, "stroke-width": "5" }, svg), rb = el("line", { stroke: COR.roxo, "stroke-width": "5" }, svg);
    var ta = el("line", { stroke: COR.forte, "stroke-width": "6", "stroke-linecap": "round" }, svg), tb = el("line", { stroke: COR.forte, "stroke-width": "6", "stroke-linecap": "round" }, svg);
    var qa = el("path", { fill: "none", stroke: COR.carvao, "stroke-width": "3" }, svg), qb = el("path", { fill: "none", stroke: COR.carvao, "stroke-width": "3" }, svg);
    el("circle", { cx: cx, cy: cy, r: "8", fill: COR.carvao }, svg);
    txt(svg, cx - 16, cy + 10, "O", { "font-size": "28", fill: COR.carvao, "text-anchor": "end" });
    var P = el("circle", { r: "11", fill: COR.amarelo, stroke: COR.carvao, "stroke-width": "3" }, svg);
    var A = el("circle", { r: "8", fill: COR.carvao }, svg), B = el("circle", { r: "8", fill: COR.carvao }, svg);
    var lP = txt(svg, 0, 0, "P", { "font-size": "28", fill: COR.carvao }), lA = txt(svg, 0, 0, "A", { "font-size": "28", fill: COR.carvao, "text-anchor": "middle" }), lB = txt(svg, 0, 0, "B", { "font-size": "28", fill: COR.carvao, "text-anchor": "middle" });
    var va = txt(svg, 0, 0, "", { "font-size": "26", fill: COR.forte, "text-anchor": "middle" }), vb = txt(svg, 0, 0, "", { "font-size": "26", fill: COR.forte, "text-anchor": "middle" });
    return { cx: cx, cy: cy, R: R, tri: tri, po: po, ra: ra, rb: rb, ta: ta, tb: tb, qa: qa, qb: qb, P: P, A: A, B: B, lP: lP, lA: lA, lB: lB, va: va, vb: vb };
  }, function (e, t) {
    var dist = 330 + 110 * Math.sin(2 * Math.PI * t / 10), ang = 12 * Math.sin(2 * Math.PI * t / 14);
    var Pp = pt(e.cx, e.cy, dist, ang), beta = Math.acos(e.R / dist) * 180 / Math.PI;
    var Ap = pt(e.cx, e.cy, e.R, ang + beta), Bp = pt(e.cx, e.cy, e.R, ang - beta);
    linha(e.po, [e.cx, e.cy], Pp); linha(e.ra, [e.cx, e.cy], Ap); linha(e.rb, [e.cx, e.cy], Bp); linha(e.ta, Pp, Ap); linha(e.tb, Pp, Bp);
    e.tri.setAttribute("d", "M" + e.cx + " " + e.cy + " L" + Ap + " L" + Pp + " L" + Bp + " Z");
    function quina(Q, path) {
      var u = [(e.cx - Q[0]) / e.R, (e.cy - Q[1]) / e.R], L = Math.hypot(Pp[0] - Q[0], Pp[1] - Q[1]), v = [(Pp[0] - Q[0]) / L, (Pp[1] - Q[1]) / L], s = 20;
      path.setAttribute("d", "M" + (Q[0] + u[0] * s) + " " + (Q[1] + u[1] * s) + " L" + (Q[0] + u[0] * s + v[0] * s) + " " + (Q[1] + u[1] * s + v[1] * s) + " L" + (Q[0] + v[0] * s) + " " + (Q[1] + v[1] * s));
    }
    quina(Ap, e.qa); quina(Bp, e.qb);
    e.P.setAttribute("cx", Pp[0]); e.P.setAttribute("cy", Pp[1]);
    e.A.setAttribute("cx", Ap[0]); e.A.setAttribute("cy", Ap[1]); e.B.setAttribute("cx", Bp[0]); e.B.setAttribute("cy", Bp[1]);
    e.lP.setAttribute("x", Pp[0] + 18); e.lP.setAttribute("y", Pp[1] + 10);
    var oA = pt(e.cx, e.cy, e.R + 30, ang + beta), oB = pt(e.cx, e.cy, e.R + 30, ang - beta);
    e.lA.setAttribute("x", oA[0]); e.lA.setAttribute("y", oA[1] + 8); e.lB.setAttribute("x", oB[0]); e.lB.setAttribute("y", oB[1] + 14);
    var L = Math.sqrt(dist * dist - e.R * e.R) / 40; // 40 px = 1 unidade
    e.va.textContent = num(L, 1); e.vb.textContent = num(L, 1);
    var ma = [(Pp[0] + Ap[0]) / 2, (Pp[1] + Ap[1]) / 2 - 16], mb = [(Pp[0] + Bp[0]) / 2, (Pp[1] + Bp[1]) / 2 + 34];
    e.va.setAttribute("x", ma[0]); e.va.setAttribute("y", ma[1]); e.vb.setAttribute("x", mb[0]); e.vb.setAttribute("y", mb[1]);
  }, 0);

  /* 5. Duas circunferências (do IF). */
  var PARADAS_C = [{ d: 330, n: "d > R + r · exteriores" }, { d: 220, n: "d = R + r · tangentes exteriores" }, { d: 140, n: "R − r < d < R + r · secantes" },
                   { d: 60, n: "d = R − r · tangentes interiores" }, { d: 28, n: "d < R − r · interiores" }, { d: 0, n: "d = 0 · concêntricas" }];
  laco("gpc-duas", function (box) {
    var svg = tela(box, 860, 400), cx = 300, cy = 220, R = 140, r = 80;
    el("circle", { cx: cx, cy: cy, r: R, fill: "none", stroke: COR.d, "stroke-width": "6" }, svg);
    el("circle", { cx: cx, cy: cy, r: "7", fill: COR.d }, svg);
    var g = el("g", {}, svg);
    el("circle", { cx: 0, cy: 0, r: r, fill: "rgba(101,81,209,.12)", stroke: COR.roxo, "stroke-width": "6" }, g);
    el("circle", { cx: 0, cy: 0, r: "7", fill: COR.roxo }, g);
    var dl = el("line", { y1: cy + 10, y2: cy + 10, x1: cx, stroke: COR.carvao, "stroke-width": "3" }, svg);
    var est = txt(svg, 430, 30, "", { "font-size": "30", "text-anchor": "middle", fill: COR.titulo });
    return { cx: cx, cy: cy, g: g, dl: dl, est: est };
  }, function (e, t) {
    var P = PARADAS_C, ciclo = P.length * 3, u = t % ciclo, k = Math.floor(u / 3), f = u - k * 3;
    var a = P[k].d, b = P[(k + 1) % P.length].d;
    var d = f < 2.1 ? a : a + (b - a) * suave((f - 2.1) / 0.9);
    e.g.setAttribute("transform", "translate(" + (e.cx + d) + " " + e.cy + ")");
    e.dl.setAttribute("x2", e.cx + d); e.dl.setAttribute("opacity", d > 4 ? 1 : 0);
    e.est.textContent = f < 2.1 ? P[k].n : "";
  }, 1 * 3 + 0.5);

  /* 6. Ângulo inscrito (do IF): o vértice V anda e o ângulo continua metade do central. Modo "semi": AB diâmetro, ângulo reto. */
  laco("gpc-inscrito", function (box) {
    var semi = box.dataset.modo === "semi";
    var svg = tela(box, 560, 600), cx = 280, cy = 280, R = 220;
    var aA = semi ? 180 : 220, aB = semi ? 0 : 320;
    el("circle", { cx: cx, cy: cy, r: R, fill: "#fff", stroke: COR.linha, "stroke-width": "5" }, svg);
    el("path", { d: arco(cx, cy, R, aA, aB), fill: "none", stroke: COR.d, "stroke-width": "10", "stroke-linecap": "round" }, svg);
    var A = pt(cx, cy, R, aA), B = pt(cx, cy, R, aB);
    if (!semi) {
      el("path", { d: "M" + A + " L" + cx + " " + cy + " L" + B, fill: "none", stroke: COR.roxo, "stroke-width": "4", "stroke-dasharray": "10 8" }, svg);
      el("path", { d: arco(cx, cy, 46, 220, 320), fill: "none", stroke: COR.roxo, "stroke-width": "4" }, svg);
      txt(svg, cx, cy + 92, "100°", { "text-anchor": "middle", "font-size": "28", fill: COR.roxo });
      txt(svg, cx, cy + R + 52, "central e arco AB: 100°", { "text-anchor": "middle", "font-size": "28", fill: COR.forte });
    } else {
      el("line", { x1: A[0], y1: A[1], x2: B[0], y2: B[1], stroke: COR.d, "stroke-width": "5" }, svg);
      txt(svg, cx, cy + 40, "diâmetro: arco de 180°", { "text-anchor": "middle", "font-size": "26", fill: COR.forte });
    }
    el("circle", { cx: cx, cy: cy, r: "7", fill: COR.carvao }, svg);
    var lados = el("path", { fill: "rgba(255,209,12,.22)", stroke: COR.titulo, "stroke-width": "5", "stroke-linejoin": "round" }, svg);
    var marca = el("path", { fill: "none", stroke: COR.amarelo, "stroke-width": "6" }, svg);
    var P = el("circle", { r: "11", fill: COR.amarelo, stroke: COR.carvao, "stroke-width": "3" }, svg);
    var lv = txt(svg, 0, 0, "V", { "text-anchor": "middle", "font-size": "28", fill: COR.carvao });
    var val = txt(svg, 0, 0, semi ? "90°" : "50°", { "text-anchor": "middle", "font-size": "30", fill: COR.carvao });
    [[A, "A"], [B, "B"]].forEach(function (q) { txt(svg, q[0][0] + (q[0][0] < cx ? -22 : 22), q[0][1] + 34, q[1], { "text-anchor": "middle", "font-size": "28", fill: COR.carvao }); });
    el("circle", { cx: A[0], cy: A[1], r: "8", fill: COR.carvao }, svg); el("circle", { cx: B[0], cy: B[1], r: "8", fill: COR.carvao }, svg);
    return { semi: semi, cx: cx, cy: cy, R: R, A: A, B: B, lados: lados, marca: marca, P: P, lv: lv, val: val };
  }, function (e, t) {
    var ap = e.semi ? 90 + 60 * Math.sin(2 * Math.PI * t / 12) : 90 + 65 * Math.sin(2 * Math.PI * t / 12);
    var P = pt(e.cx, e.cy, e.R, ap);
    e.P.setAttribute("cx", P[0]); e.P.setAttribute("cy", P[1]);
    var fora = pt(e.cx, e.cy, e.R + 30, ap); e.lv.setAttribute("x", fora[0]); e.lv.setAttribute("y", fora[1] + 8);
    e.lados.setAttribute("d", "M" + e.A + " L" + P + " L" + e.B);
    var ua = Math.atan2(e.A[1] - P[1], e.A[0] - P[0]), ub = Math.atan2(e.B[1] - P[1], e.B[0] - P[0]), m = 40;
    if (e.semi) {
      var q1 = [P[0] + m * 0.7 * Math.cos(ua), P[1] + m * 0.7 * Math.sin(ua)], q2 = [P[0] + m * 0.7 * Math.cos(ub), P[1] + m * 0.7 * Math.sin(ub)];
      e.marca.setAttribute("d", "M" + q1 + " L" + (q1[0] + q2[0] - P[0]) + " " + (q1[1] + q2[1] - P[1]) + " L" + q2);
    } else {
      var dif = Math.atan2(Math.sin(ub - ua), Math.cos(ub - ua));
      e.marca.setAttribute("d", "M" + (P[0] + m * Math.cos(ua)) + " " + (P[1] + m * Math.sin(ua)) + " A" + m + " " + m + " 0 0 " + (dif > 0 ? 1 : 0) + " " + (P[0] + m * Math.cos(ub)) + " " + (P[1] + m * Math.sin(ub)));
    }
    var mx = Math.cos(ua) + Math.cos(ub), my = Math.sin(ua) + Math.sin(ub), mn = Math.hypot(mx, my) || 1;
    e.val.setAttribute("x", P[0] + 84 * mx / mn); e.val.setAttribute("y", P[1] + 84 * my / mn + 10);
  }, 0);

  /* 7. A roda desenrola (do IF): uma volta = π · d. */
  laco("gpc-pi", function (box) {
    var svg = tela(box, 1100, 330), r = 70, x0 = 110, chao = 250, C = 2 * Math.PI * r;
    el("line", { x1: 20, y1: chao, x2: 1080, y2: chao, stroke: COR.linha, "stroke-width": "5", "stroke-linecap": "round" }, svg);
    var trilho = el("line", { x1: x0, y1: chao, x2: x0, y2: chao, stroke: COR.d, "stroke-width": "10", "stroke-linecap": "round" }, svg);
    var diams = el("g", { opacity: "0" }, svg);
    for (var i = 0; i < 3; i++) {
      el("rect", { x: x0 + i * 2 * r + 3, y: chao + 18, width: 2 * r - 6, height: 18, rx: 9, fill: i % 2 ? COR.roxo : COR.amarelo }, diams);
      txt(diams, x0 + i * 2 * r + r, chao + 68, "2r", { "text-anchor": "middle", "font-size": "28", "font-style": "italic", fill: COR.titulo });
    }
    el("rect", { x: x0 + 6 * r + 3, y: chao + 18, width: C - 6 * r - 6, height: 18, rx: 6, fill: COR.rosa }, diams);
    txt(diams, 20, 40, "3 diâmetros e mais um pouquinho: C = π · 2r ≈ 3,14 · 2r", { "font-size": "30", fill: COR.forte });
    var roda = el("g", {}, svg);
    el("circle", { cx: 0, cy: 0, r: r, fill: COR.clara, stroke: COR.d, "stroke-width": "8" }, roda);
    el("line", { x1: -r, y1: 0, x2: r, y2: 0, stroke: COR.titulo, "stroke-width": "4" }, roda);
    el("circle", { cx: 0, cy: 0, r: "7", fill: COR.carvao }, roda);
    el("circle", { cx: 0, cy: r, r: "11", fill: COR.amarelo, stroke: COR.carvao, "stroke-width": "3" }, roda);
    return { r: r, x0: x0, chao: chao, C: C, trilho: trilho, diams: diams, roda: roda };
  }, function (e, t) {
    var u = t % 10, f = suave((u - 0.6) / 5.6), sai = u > 9.2 ? suave((u - 9.2) / 0.6) : 0;
    var x = e.x0 + e.C * f, ang = 360 * f;
    e.roda.setAttribute("transform", "translate(" + x + " " + (e.chao - e.r) + ") rotate(" + ang + ")");
    e.roda.setAttribute("opacity", 1 - sai);
    e.trilho.setAttribute("x2", x); e.trilho.setAttribute("opacity", 1 - sai);
    e.diams.setAttribute("opacity", suave((u - 6.4) / 0.6) * (1 - sai));
  }, 7.4);

  /* 8. Arco como fração da volta: α = 60°, 120°, 180°, 240°, 300°, 360°. */
  laco("gpc-arco", function (box) {
    var svg = tela(box, 560, 560), cx = 280, cy = 250, R = 190;
    el("circle", { cx: cx, cy: cy, r: R, fill: "#fff", stroke: COR.linha, "stroke-width": "5" }, svg);
    for (var i = 0; i < 6; i++) { var q = pt(cx, cy, R, 60 * i); el("line", { x1: cx, y1: cy, x2: q[0], y2: q[1], stroke: COR.lilas2, "stroke-width": "3" }, svg); }
    var fatia = el("path", { fill: "rgba(101,81,209,.12)" }, svg);
    var arc = el("path", { fill: "none", stroke: COR.d, "stroke-width": "12", "stroke-linecap": "round" }, svg);
    var r1 = el("line", { x1: cx, y1: cy, stroke: COR.roxo, "stroke-width": "5" }, svg), r2 = el("line", { x1: cx, y1: cy, x2: cx + R, y2: cy, stroke: COR.roxo, "stroke-width": "5" }, svg);
    el("circle", { cx: cx, cy: cy, r: "8", fill: COR.carvao }, svg);
    var la = txt(svg, cx, cy + R + 56, "", { "text-anchor": "middle", "font-size": "30", fill: COR.forte });
    return { cx: cx, cy: cy, R: R, fatia: fatia, arc: arc, r1: r1, la: la };
  }, function (e, t) {
    var u = t % 18, k = Math.min(6, Math.floor(u / 2.6) + 1), f = suave((u - (k - 1) * 2.6) / 1.2);
    var a = (k - 1) * 60 + 60 * f;
    if (u > 17) a = 360 * (1 - suave((u - 17) / 1));
    var q = pt(e.cx, e.cy, e.R, a);
    e.arc.setAttribute("d", a >= 359.9 ? "M" + (e.cx + e.R) + " " + e.cy + " A" + e.R + " " + e.R + " 0 1 0 " + (e.cx - e.R) + " " + e.cy + " A" + e.R + " " + e.R + " 0 1 0 " + (e.cx + e.R) + " " + e.cy : (a > 0.5 ? arco(e.cx, e.cy, e.R, 0, a) : ""));
    e.fatia.setAttribute("d", setor(e.cx, e.cy, e.R, 0, a));
    linha(e.r1, [e.cx, e.cy], q);
    var n = Math.round(a / 60), frac = ["0", "1/6", "2/6 = 1/3", "3/6 = 1/2", "4/6 = 2/3", "5/6", "a volta toda"][n];
    e.la.textContent = Math.abs(a - n * 60) < 1 && n > 0 ? "α = " + (n * 60) + "° · ℓ = " + frac + (n < 6 ? " de 2πr" : ": 2πr") : "";
  }, 2 * 2.6 + 1.3);

  /* 9. O decímetro quadrado se enche de 100 centímetros quadrados. */
  laco("gpc-unidades", function (box) {
    var svg = tela(box, 560, 560), x0 = 60, y0 = 40, L = 420, s = L / 10;
    var cel = [];
    for (var i = 0; i < 10; i++) for (var j = 0; j < 10; j++)
      cel.push(el("rect", { x: x0 + j * s + 2, y: y0 + i * s + 2, width: s - 4, height: s - 4, rx: 4, fill: (i + j) % 2 ? COR.clara : "#CFE0FF", opacity: "0" }, svg));
    el("rect", { x: x0, y: y0, width: L, height: L, fill: "none", stroke: COR.d, "stroke-width": "6" }, svg);
    txt(svg, x0 + L / 2, y0 + L + 44, "1 dm = 10 cm", { "text-anchor": "middle", "font-size": "28", fill: COR.forte });
    txt(svg, x0 - 14, y0 + L / 2, "10 cm", { "text-anchor": "middle", "font-size": "26", fill: COR.forte, transform: "rotate(-90 " + (x0 - 18) + " " + (y0 + L / 2) + ")" });
    var cont = txt(svg, x0 + L / 2, y0 + L + 90, "", { "text-anchor": "middle", "font-size": "32", fill: COR.titulo });
    return { cel: cel, cont: cont };
  }, function (e, t) {
    var u = t % 12, n = u > 10.5 ? 0 : Math.min(100, Math.floor(u / 0.08));
    e.cel.forEach(function (c, i) { c.setAttribute("opacity", i < n ? 1 : 0); });
    e.cont.textContent = n ? (n < 100 ? n + " cm²" : "1 dm² = 100 cm²") : "";
  }, 9);

  /* 10. Paralelogramo: o triângulo da ponta esquerda desliza e completa o retângulo. */
  laco("gpc-paralelogramo", function (box) {
    var svg = tela(box, 760, 380), x0 = 60, y0 = 70, b = 440, h = 220, k = 160;
    el("rect", { x: x0 + k, y: y0, width: b, height: h, fill: "none", stroke: COR.linha, "stroke-width": "3", "stroke-dasharray": "10 8" }, svg);
    el("path", { d: "M" + (x0 + k) + " " + y0 + " H" + (x0 + b) + " L" + (x0 + b + k) + " " + (y0 + h) + " H" + (x0 + k) + " Z", fill: COR.clara, stroke: "none" }, svg);
    var tri = el("path", { d: "M" + (x0 + k) + " " + y0 + " L" + (x0 + k) + " " + (y0 + h) + " L" + x0 + " " + (y0 + h) + " Z", fill: COR.creme, stroke: COR.amarelo, "stroke-width": "4", "stroke-linejoin": "round" }, svg);
    el("path", { d: "M" + x0 + " " + (y0 + h) + " L" + (x0 + k) + " " + y0 + " H" + (x0 + b + k) + " L" + (x0 + b) + " " + (y0 + h) + " Z", fill: "none", stroke: COR.d, "stroke-width": "6", "stroke-linejoin": "round" }, svg);
    el("line", { x1: x0 + k, y1: y0, x2: x0 + k, y2: y0 + h, stroke: COR.cinza, "stroke-width": "4", "stroke-dasharray": "10 8" }, svg);
    el("path", { d: "M" + (x0 + k) + " " + (y0 + h - 22) + " h22 v22", fill: "none", stroke: COR.cinza, "stroke-width": "3" }, svg);
    txt(svg, x0 + k + 14, y0 + h / 2 + 10, "h", { "font-size": "34", "font-style": "italic", fill: COR.cinza });
    el("line", { x1: x0, y1: y0 + h + 30, x2: x0 + b, y2: y0 + h + 30, stroke: COR.forte, "stroke-width": "4" }, svg);
    txt(svg, x0 + b / 2, y0 + h + 72, "b", { "font-size": "34", "font-style": "italic", fill: COR.forte, "text-anchor": "middle" });
    var est = txt(svg, x0 + (b + k) / 2, 34, "", { "font-size": "30", fill: COR.titulo, "text-anchor": "middle" });
    return { tri: tri, b: b, est: est };
  }, function (e, t) {
    var u = t % 8, f = u < 1.5 ? 0 : u < 4 ? suave((u - 1.5) / 2.5) : u < 6.8 ? 1 : 1 - suave((u - 6.8) / 1.2);
    e.tri.setAttribute("transform", "translate(" + (e.b * f).toFixed(1) + " 0)");
    e.est.textContent = f > 0.98 ? "virou retângulo: A = b · h" : "";
  }, 5);

  /* 11. Triângulo: uma cópia gira 180° e fecha um paralelogramo de mesma base e altura. */
  laco("gpc-triangulo", function (box) {
    var svg = tela(box, 760, 380), x0 = 60, y0 = 70, b = 420, h = 220, k = 150;
    var A = [x0, y0 + h], B = [x0 + b, y0 + h], C = [x0 + k, y0];
    el("path", { d: "M" + A + " L" + B + " L" + C + " Z", fill: COR.clara, stroke: COR.d, "stroke-width": "6", "stroke-linejoin": "round" }, svg);
    var M = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2];
    var copia = el("path", { d: "M" + A + " L" + B + " L" + C + " Z", fill: COR.creme, stroke: COR.amarelo, "stroke-width": "5", "stroke-linejoin": "round", opacity: "0" }, svg);
    el("line", { x1: C[0], y1: C[1], x2: C[0], y2: A[1], stroke: COR.cinza, "stroke-width": "4", "stroke-dasharray": "10 8" }, svg);
    el("path", { d: "M" + C[0] + " " + (A[1] - 22) + " h22 v22", fill: "none", stroke: COR.cinza, "stroke-width": "3" }, svg);
    txt(svg, C[0] - 34, y0 + h / 2 + 10, "h", { "font-size": "34", "font-style": "italic", fill: COR.cinza });
    el("line", { x1: A[0], y1: A[1] + 30, x2: B[0], y2: B[1] + 30, stroke: COR.forte, "stroke-width": "4" }, svg);
    txt(svg, x0 + b / 2, A[1] + 72, "b", { "font-size": "34", "font-style": "italic", fill: COR.forte, "text-anchor": "middle" });
    var est = txt(svg, x0 + (b + k) / 2, 34, "", { "font-size": "30", fill: COR.titulo, "text-anchor": "middle" });
    return { copia: copia, M: M, est: est };
  }, function (e, t) {
    var u = t % 8, f = u < 1.2 ? 0 : u < 4 ? suave((u - 1.2) / 2.8) : u < 6.8 ? 1 : 1 - suave((u - 6.8) / 1.2);
    e.copia.setAttribute("opacity", u < 1.2 ? suave(u / 0.6) : (u > 7.6 ? 1 - suave((u - 7.6) / 0.4) : 1));
    e.copia.setAttribute("transform", "rotate(" + (180 * f).toFixed(1) + " " + e.M[0].toFixed(1) + " " + e.M[1].toFixed(1) + ")");
    e.est.textContent = f > 0.98 ? "dois triângulos = paralelogramo b · h" : "";
  }, 5);

  /* 12. Hexágono regular: seis triângulos equiláteros em volta do centro. */
  laco("gpc-hexagono", function (box) {
    var svg = tela(box, 520, 520), cx = 260, cy = 250, R = 200, vs = [];
    for (var i = 0; i < 6; i++) vs.push(pt(cx, cy, R, 60 * i));
    var tris = [];
    for (i = 0; i < 6; i++) tris.push(el("path", { d: "M" + cx + " " + cy + " L" + vs[i] + " L" + vs[(i + 1) % 6] + " Z", fill: i % 2 ? COR.clara : COR.creme, stroke: COR.roxo, "stroke-width": "3", opacity: "0" }, svg));
    el("path", { d: "M" + vs.join(" L") + " Z", fill: "none", stroke: COR.d, "stroke-width": "6", "stroke-linejoin": "round" }, svg);
    var mid = [(vs[4][0] + vs[5][0]) / 2, (vs[4][1] + vs[5][1]) / 2];
    var ap = el("line", { x1: cx, y1: cy, x2: mid[0], y2: mid[1], stroke: COR.vermelho, "stroke-width": "5", opacity: "0" }, svg);
    var lap = txt(svg, cx + 14, (cy + mid[1]) / 2 + 10, "a", { "font-size": "34", "font-style": "italic", fill: COR.vermelho, opacity: "0" });
    el("circle", { cx: cx, cy: cy, r: "8", fill: COR.carvao }, svg);
    var cont = txt(svg, cx, cy + R + 48, "", { "font-size": "30", fill: COR.titulo, "text-anchor": "middle" });
    return { tris: tris, ap: ap, lap: lap, cont: cont };
  }, function (e, t) {
    var u = t % 11, n = 0;
    e.tris.forEach(function (tr, i) { var o = u > 10 ? 1 - suave((u - 10) / 0.8) : suave((u - 0.6 - i * 0.9) / 0.6); tr.setAttribute("opacity", o); if (o > 0.5) n++; });
    var oa = u > 10 ? 0 : suave((u - 6.4) / 0.6);
    e.ap.setAttribute("opacity", oa); e.lap.setAttribute("opacity", oa);
    e.cont.textContent = n ? n + (n > 1 ? " triângulos equiláteros" : " triângulo equilátero") + (oa > 0.5 ? " · a = apótema" : "") : "";
  }, 8);

  /* 13. Polígono inscrito com cada vez mais lados: a área se aproxima de πr². */
  var NS_P = [6, 8, 12, 24, 48];
  laco("gpc-poligono", function (box) {
    var svg = tela(box, 520, 560), cx = 260, cy = 250, R = 210;
    el("circle", { cx: cx, cy: cy, r: R, fill: "none", stroke: COR.linha, "stroke-width": "4", "stroke-dasharray": "10 8" }, svg);
    var pol = el("path", { fill: COR.clara, stroke: COR.d, "stroke-width": "5", "stroke-linejoin": "round" }, svg);
    var ap = el("line", { stroke: COR.vermelho, "stroke-width": "4" }, svg);
    el("circle", { cx: cx, cy: cy, r: "7", fill: COR.carvao }, svg);
    var lab = txt(svg, cx, cy + R + 50, "", { "font-size": "30", fill: COR.titulo, "text-anchor": "middle" });
    return { cx: cx, cy: cy, R: R, pol: pol, ap: ap, lab: lab, n: 0 };
  }, function (e, t) {
    var k = Math.floor(t / 2.6) % NS_P.length, n = NS_P[k];
    if (n !== e.n) {
      e.n = n;
      var vs = [];
      for (var i = 0; i < n; i++) vs.push(pt(e.cx, e.cy, e.R, 90 + 360 * i / n));
      e.pol.setAttribute("d", "M" + vs.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" L") + " Z");
      var m = [(vs[0][0] + vs[1][0]) / 2, (vs[0][1] + vs[1][1]) / 2];
      linha(e.ap, [e.cx, e.cy], m);
      var frac = n * Math.sin(2 * Math.PI / n) / 2 / Math.PI * 100;
      e.lab.textContent = n + " lados · " + num(frac, 1) + "% do círculo";
    }
  }, 4 * 2.6 + 0.2);

  /* 14. Pizza que vira um "quase retângulo" (do IF). */
  var FATIAS = 16;
  laco("gpc-pizza", function (box) {
    var svg = tela(box, 1060, 420), r = 150, th = 360 / FATIAS, w = 2 * Math.PI * r / FATIAS;
    var sx = r * Math.sin(th / 2 * Math.PI / 180), sy = r * Math.cos(th / 2 * Math.PI / 180);
    var lado = "M0 0 L" + sx.toFixed(2) + " " + sy.toFixed(2) + " A" + r + " " + r + " 0 0 1 " + (-sx).toFixed(2) + " " + sy.toFixed(2) + " Z";
    var fs = [];
    for (var i = 0; i < FATIAS; i++) fs.push(el("path", { d: lado, fill: i % 2 ? "#FFE58A" : "#FFC94D", stroke: "#E8A33A", "stroke-width": "2", "stroke-linejoin": "round" }, svg));
    var cotas = el("g", { opacity: "0" }, svg);
    var xs = 380, ys = 110, base = Math.PI * r;
    el("path", { d: "M" + (xs - w / 2) + " " + (ys + r + 30) + " H" + (xs + base), stroke: COR.forte, "stroke-width": "4", fill: "none" }, cotas);
    txt(cotas, xs + base / 2, ys + r + 72, "base ≈ meia circunferência = π · r", { "text-anchor": "middle", "font-size": "28", fill: COR.forte });
    el("path", { d: "M" + (xs + base + 30) + " " + ys + " V" + (ys + r), stroke: COR.forte, "stroke-width": "4", fill: "none" }, cotas);
    txt(cotas, xs + base + 44, ys + r / 2 + 10, "altura = r", { "font-size": "28", fill: COR.forte });
    return { fs: fs, r: r, th: th, w: w, xs: xs, ys: ys, cx: 180, cy: 210, cotas: cotas };
  }, function (e, t) {
    var u = t % 9, f = u < 1.5 ? 0 : u < 4.5 ? suave((u - 1.5) / 3) : u < 7.5 ? 1 : 1 - suave((u - 7.5) / 1.5);
    e.fs.forEach(function (p, i) {
      var a0 = i * e.th, cima = i % 2 === 0, a1 = cima ? 0 : 180;
      var x1 = e.xs + i * e.w / 2, y1 = cima ? e.ys : e.ys + e.r;
      var da = ((a1 - a0) % 360 + 540) % 360 - 180;
      var a = a0 + da * f, x = e.cx + (x1 - e.cx) * f, y = e.cy + (y1 - e.cy) * f;
      p.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + a.toFixed(1) + ")");
    });
    e.cotas.setAttribute("opacity", u > 4.5 && u < 7.5 ? suave((u - 4.5) / 0.6) : 0);
  }, 6);

  /* 15. Setor que abre (90°, 180°, 270°) e coroa: o disco do meio sai. */
  laco("gpc-setor", function (box) {
    var svg = tela(box, 520, 540), cx = 260, cy = 240, R = 200, r = 110;
    el("circle", { cx: cx, cy: cy, r: R, fill: "#fff", stroke: COR.linha, "stroke-width": "5" }, svg);
    var set = el("path", { fill: COR.clara, stroke: COR.d, "stroke-width": "5", "stroke-linejoin": "round" }, svg);
    var coroa = el("path", { fill: COR.clara, "fill-rule": "evenodd", stroke: COR.d, "stroke-width": "5", opacity: "0",
      d: "M" + (cx - R) + " " + cy + " A" + R + " " + R + " 0 1 0 " + (cx + R) + " " + cy + " A" + R + " " + R + " 0 1 0 " + (cx - R) + " " + cy + " Z M" + (cx - r) + " " + cy + " A" + r + " " + r + " 0 1 0 " + (cx + r) + " " + cy + " A" + r + " " + r + " 0 1 0 " + (cx - r) + " " + cy + " Z" }, svg);
    var disco = el("circle", { cx: cx, cy: cy, r: r, fill: COR.creme, stroke: COR.amarelo, "stroke-width": "4", opacity: "0" }, svg);
    el("circle", { cx: cx, cy: cy, r: "7", fill: COR.carvao }, svg);
    var lab = txt(svg, cx, cy + R + 52, "", { "font-size": "30", fill: COR.titulo, "text-anchor": "middle" });
    return { cx: cx, cy: cy, R: R, set: set, coroa: coroa, disco: disco, lab: lab };
  }, function (e, t) {
    var u = t % 16;
    if (u < 9) {
      var k = Math.min(3, Math.floor(u / 2.8) + 1), f = suave((u - (k - 1) * 2.8) / 1.2), a = (k - 1) * 90 + 90 * f;
      e.set.setAttribute("d", setor(e.cx, e.cy, e.R, 0, a)); e.set.setAttribute("opacity", 1);
      e.coroa.setAttribute("opacity", 0); e.disco.setAttribute("opacity", 0);
      e.lab.textContent = f > 0.98 ? "α = " + (k * 90) + "° · " + ["1/4", "1/2", "3/4"][k - 1] + " de πr²" : "";
    } else {
      var g = suave((u - 9) / 0.8), sai = suave((u - 11) / 2.2);
      e.set.setAttribute("opacity", 0);
      e.coroa.setAttribute("opacity", g);
      e.disco.setAttribute("opacity", g * (1 - sai));
      e.lab.textContent = sai > 0.95 ? "coroa = πR² − πr²" : (g > 0.9 ? "círculo grande e disco do meio" : "");
    }
  }, 15);

  /* 16. Figuras semelhantes: lado × k, área × k² (cabem k² cópias). */
  laco("gpc-k2", function (box) {
    var svg = tela(box, 760, 500), x0 = 40, y0 = 440, s = 120;
    var g = el("g", {}, svg);
    var lab = txt(svg, 520, 60, "", { "font-size": "32", fill: COR.titulo });
    var lab2 = txt(svg, 520, 110, "", { "font-size": "30", fill: COR.forte });
    return { g: g, x0: x0, y0: y0, s: s, lab: lab, lab2: lab2, k: 0 };
  }, function (e, t) {
    var k = [1, 2, 3][Math.floor(t / 3.4) % 3];
    if (k === e.k) return;
    e.k = k; e.g.innerHTML = "";
    var s = e.s, x0 = e.x0, y0 = e.y0;
    for (var i = 0; i < k; i++) for (var j = 0; j < k - i; j++) {
      var bx = x0 + (j + i / 2) * s, by = y0 - i * s * 0.866;
      el("path", { d: "M" + bx + " " + by + " L" + (bx + s) + " " + by + " L" + (bx + s / 2) + " " + (by - s * 0.866) + " Z", fill: (i + j) % 2 ? COR.creme : COR.clara, stroke: COR.roxo, "stroke-width": "3" }, e.g);
      if (j < k - i - 1) el("path", { d: "M" + (bx + s) + " " + by + " L" + (bx + s / 2) + " " + (by - s * 0.866) + " L" + (bx + 1.5 * s) + " " + (by - s * 0.866) + " Z", fill: COR.creme, stroke: COR.roxo, "stroke-width": "3" }, e.g);
    }
    el("path", { d: "M" + x0 + " " + y0 + " L" + (x0 + k * s) + " " + y0 + " L" + (x0 + k * s / 2) + " " + (y0 - k * s * 0.866) + " Z", fill: "none", stroke: COR.d, "stroke-width": "6", "stroke-linejoin": "round" }, e.g);
    e.lab.textContent = "k = " + k + " · lado × " + k;
    e.lab2.textContent = "área × " + (k * k) + " (" + (k * k) + (k > 1 ? " cópias)" : " cópia)");
  }, 2 * 3.4 + 0.2);
})();
