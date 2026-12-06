/* Animações de Cilindro do PISM II (Matemática).
   Mesma fábrica "laco" de animacoes-leis.js; nomes com o prefixo cl- para não colidir (ci- é do Ciclo trigonométrico).
   Regra: só se movem na tela aberta e depois que a figura aparece (data-anima-passo); ao sair da tela, o motor chama zera.
   Com prefers-reduced-motion, cada figura fica parada no quadro que mostra o conteúdo.
   Ajudante 3D: eixo vertical, olhando um pouco de cima; a metade de trás da base de baixo fica tracejada.
   Parte 1 (Elementos e área):
   - cl-elementos: cilindro reto com bases, eixo OO', raio r, altura h e uma geratriz que dá a volta (tracejada quando passa atrás).
   - cl-inclina: as geratrizes se inclinam: no reto g = h; no oblíquo g fica maior que a altura h, que não muda.
   - cl-revolucao: o retângulo gira 360° em torno de um lado e desenha o cilindro de revolução.
   - cl-seccoes: um plano paralelo às bases sobe e desce (o corte é sempre um círculo igual à base); depois o plano pelo eixo
     mostra a secção meridiana, o retângulo 2r × h.
   - cl-desenrola: a lateral se desenrola num retângulo de largura 2πr e altura h, com as duas bases ao lado, e se enrola de novo.
   Parte 2 (Volume):
   - cl-pilha: moedas iguais empilhadas formam um cilindro; cartas iguais, um prisma: volume = área da fatia × altura.
   - cl-cavalieri: cilindro e prisma de mesma altura e bases de mesma área; o plano β sobe e desce e corta nos dois secções de área πr².
   - cl-dobra: o copo de raio r despeja quatro vezes no copo de raio 2r e mesma altura: dobrar o raio quadruplica o volume. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#2F6BFF", forte: "#1E4FD8", clara: "#E8F0FF", media: "#CFE0FF", roxo: "#6551D1", titulo: "#3F2FA0",
              lilas: "#F1EEFD", linha: "#BFB6E6", amarelo: "#FFD10C", ouro: "#C9A400", creme: "#FFF4C2", carvao: "#292B2C",
              cinza: "#5E5A70", vermelho: "#C2384F", verde: "#1F9D62", verdeC: "#D9F2E3", rosaC: "#F9DDE3", agua: "#7FB2FF",
              moeda: "#E9C46A" };

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": "800", "font-size": "28", fill: COR.titulo, stroke: "#fff", "stroke-width": "6", "paint-order": "stroke" }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function pos(e, x, y) { e.setAttribute("x", x.toFixed(1)); e.setAttribute("y", y.toFixed(1)); }
  function linha(e, p, q) { e.setAttribute("x1", p[0].toFixed(1)); e.setAttribute("y1", p[1].toFixed(1)); e.setAttribute("x2", q[0].toFixed(1)); e.setAttribute("y2", q[1].toFixed(1)); }
  function poli(pts, aberto) { return "M" + pts.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" L") + (aberto ? "" : " Z"); }
  function reduz() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function suave(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function vaiVolta(t, a, b, T) { return a + (b - a) * (0.5 - 0.5 * Math.cos(2 * Math.PI * (t % T) / T)); }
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
  function proj(v, p) { return [v.cx + v.s * p[0], v.cy - v.s * (p[1] * v.c - p[2] * v.sn), p[2] * v.c + p[1] * v.sn]; }
  function circ(c, r, y, a) { return [c[0] + r * Math.cos(a), y, c[2] + r * Math.sin(a)]; }
  /* Arco da circunferência horizontal de centro c (3D), raio r, de a1 a a2 (radianos; a = π/2 é a frente). */
  function arco(v, c, r, a1, a2, n) {
    var pts = [];
    n = n || 48;
    for (var i = 0; i <= n; i++) pts.push(proj(v, circ(c, r, c[1], a1 + (a2 - a1) * i / n)));
    return pts;
  }
  /* Cilindro de base com centro b (3D), raio r, altura h e topo deslocado de dx (oblíquo). Devolve os caminhos. */
  function cilindro(v, b, r, h, dx) {
    dx = dx || 0;
    var t = [b[0] + dx, b[1] + h, b[2]];
    var frente = arco(v, b, r, 0, Math.PI), tras = arco(v, b, r, Math.PI, 2 * Math.PI);
    var topoT = arco(v, t, r, Math.PI, 0), topo = arco(v, t, r, 0, 2 * Math.PI);
    return {
      corpo: poli(frente.concat(topoT)),
      frente: poli(frente, true), tras: poli(tras, true), topo: poli(topo), topoF: poli(topo.slice(0, 25), true),
      esq: [proj(v, [b[0] - r, b[1], b[2]]), proj(v, [t[0] - r, t[1], t[2]])],
      dir: [proj(v, [b[0] + r, b[1], b[2]]), proj(v, [t[0] + r, t[1], t[2]])],
      tampa: poli(topo)
    };
  }
  function pecaCil(pai, op) {
    op = op || {};
    var g = el("g", {}, pai);
    return {
      g: g,
      corpo: el("path", { fill: op.fill || COR.clara, "fill-opacity": op.opac === undefined ? 0.8 : op.opac, stroke: "none" }, g),
      tampa: el("path", { fill: op.tampa || op.fill || COR.media, "fill-opacity": op.opac === undefined ? 0.9 : op.opac, stroke: "none" }, g),
      tras: el("path", { fill: "none", stroke: op.traco || COR.carvao, "stroke-width": "2.5", "stroke-dasharray": "9 7", opacity: ".6" }, g),
      frente: el("path", { fill: "none", stroke: op.traco || COR.carvao, "stroke-width": op.larg || 4 }, g),
      topo: el("path", { fill: "none", stroke: op.traco || COR.carvao, "stroke-width": op.larg || 4 }, g),
      esq: el("line", { stroke: op.traco || COR.carvao, "stroke-width": op.larg || 4 }, g),
      dir: el("line", { stroke: op.traco || COR.carvao, "stroke-width": op.larg || 4 }, g)
    };
  }
  function desenhaCil(p, c) {
    p.corpo.setAttribute("d", c.corpo); p.tampa.setAttribute("d", c.tampa); p.tras.setAttribute("d", c.tras);
    p.frente.setAttribute("d", c.frente); p.topo.setAttribute("d", c.topo); linha(p.esq, c.esq[0], c.esq[1]); linha(p.dir, c.dir[0], c.dir[1]);
  }
  function rot(e, p, dx, dy) { pos(e, p[0] + (dx || 0), p[1] + (dy || 0)); }
  /* Prisma reto de base quadrada (meia aresta k), girado de a0 em torno do eixo vertical, de y0 a y1.
     Devolve o topo, as faces laterais visíveis e as arestas escondidas (tracejadas). */
  function prismaQ(v, cx, k, y0, y1, a0) {
    var R = k * Math.SQRT2, c = [];
    for (var i = 0; i < 4; i++) { var a = a0 + i * Math.PI / 2; c.push([cx + R * Math.cos(a), R * Math.sin(a)]); }
    var P = function (q, y) { return proj(v, [q[0], y, q[1]]); }, vis = [], lados = [], escondidas = "";
    for (i = 0; i < 4; i++) {
      vis[i] = Math.sin(a0 + i * Math.PI / 2 + Math.PI / 4) > 0;
      var q = c[i], w = c[(i + 1) % 4];
      if (vis[i]) lados.push(poli([P(q, y0), P(w, y0), P(w, y1), P(q, y1)]));
      else escondidas += " " + poli([P(q, y0), P(w, y0)], true);
    }
    for (i = 0; i < 4; i++) if (!vis[i] && !vis[(i + 3) % 4]) escondidas += " " + poli([P(c[i], y0), P(c[i], y1)], true);
    return { topo: poli(c.map(function (q) { return P(q, y1); })), lados: lados, esc: escondidas || "M0 0" };
  }
  function ponto(pai, cor) { return el("circle", { r: 7, fill: cor || COR.carvao }, pai); }
  function poe(c, p) { c.setAttribute("cx", p[0].toFixed(1)); c.setAttribute("cy", p[1].toFixed(1)); }

  /* 1. Elementos do cilindro reto. */
  laco("cl-elementos", function (box) {
    var svg = tela(box, 640, 520), v = vista(290, 440, 125, 0.4), r = 1.15, h = 2.3;
    var p = pecaCil(svg, {});
    var eixo = el("line", { stroke: COR.vermelho, "stroke-width": "4", "stroke-dasharray": "12 8" }, svg);
    var raio = el("line", { stroke: COR.verde, "stroke-width": "7", "stroke-linecap": "round" }, svg);
    var cota = el("line", { stroke: COR.roxo, "stroke-width": "3" }, svg), ct1 = el("line", { stroke: COR.roxo, "stroke-width": "3" }, svg), ct2 = el("line", { stroke: COR.roxo, "stroke-width": "3" }, svg);
    var ger = el("line", { stroke: COR.ouro, "stroke-width": "8", "stroke-linecap": "round" }, svg);
    var O = ponto(svg, COR.vermelho), O2 = ponto(svg, COR.vermelho);
    var tO = txt(svg, 0, 0, "O", { fill: COR.vermelho }), tO2 = txt(svg, 0, 0, "O'", { fill: COR.vermelho });
    var tr = txt(svg, 0, 0, "r", { fill: COR.verde, "font-size": "32" }), th = txt(svg, 0, 0, "h", { fill: COR.roxo, "font-size": "32" });
    var tg = txt(svg, 0, 0, "geratriz", { fill: COR.ouro, "font-size": "26", "text-anchor": "middle" });
    var te = txt(svg, 0, 0, "eixo", { fill: COR.vermelho, "font-size": "24", "text-anchor": "middle" });
    var tb = txt(svg, 0, 0, "bases", { fill: COR.forte, "font-size": "26", "text-anchor": "start" });
    return { v: v, r: r, h: h, p: p, eixo: eixo, raio: raio, cota: cota, ct1: ct1, ct2: ct2, ger: ger, O: O, O2: O2, tO: tO, tO2: tO2, tr: tr, th: th, tg: tg, te: te, tb: tb };
  }, function (e, t) {
    var v = e.v, r = e.r, h = e.h, c = cilindro(v, [0, 0, 0], r, h);
    desenhaCil(e.p, c);
    var Po = proj(v, [0, 0, 0]), Pt = proj(v, [0, h, 0]), Pe1 = proj(v, [0, -0.35, 0]), Pe2 = proj(v, [0, h + 0.4, 0]);
    linha(e.eixo, Pe1, Pe2); poe(e.O, Po); poe(e.O2, Pt);
    rot(e.tO, Po, -36, 10); rot(e.tO2, Pt, -42, -8); rot(e.te, Pe2, 0, -12);
    var Pr = proj(v, [r * Math.cos(-0.5), h, r * Math.sin(-0.5)]);
    linha(e.raio, Pt, Pr); rot(e.tr, [(Pt[0] + Pr[0]) / 2, (Pt[1] + Pr[1]) / 2], 4, -12);
    var x = r + 0.38, A = proj(v, [x, 0, 0]), B = proj(v, [x, h, 0]);
    linha(e.cota, A, B); linha(e.ct1, [A[0] - 12, A[1]], [A[0] + 12, A[1]]); linha(e.ct2, [B[0] - 12, B[1]], [B[0] + 12, B[1]]);
    rot(e.th, [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], 14, 10);
    var a = Math.PI / 2 + 2 * Math.PI * t / 16, G1 = proj(v, circ([0, 0, 0], r, 0, a)), G2 = proj(v, circ([0, 0, 0], r, h, a));
    var frente = Math.sin(a) > 0;
    linha(e.ger, G1, G2); e.ger.setAttribute("stroke-dasharray", frente ? "0" : "12 9"); e.ger.setAttribute("opacity", frente ? 1 : 0.55);
    rot(e.tg, [(G1[0] + G2[0]) / 2, (G1[1] + G2[1]) / 2], 0, 70);
    e.tg.setAttribute("opacity", frente ? 1 : 0.5);
    rot(e.tb, proj(v, [r, h, 0]), 54, -38);
  }, 0.6);

  /* 2. Reto e oblíquo: a geratriz se inclina e a altura fica. */
  laco("cl-inclina", function (box) {
    var svg = tela(box, 680, 500), v = vista(250, 395, 115, 0.4);
    var p = pecaCil(svg, {});
    var alt = el("line", { stroke: COR.vermelho, "stroke-width": "5", "stroke-dasharray": "12 8" }, svg);
    var ger = el("line", { stroke: COR.ouro, "stroke-width": "8", "stroke-linecap": "round" }, svg);
    var th = txt(svg, 0, 0, "h", { fill: COR.vermelho, "font-size": "32" }), tg = txt(svg, 0, 0, "g", { fill: COR.ouro, "font-size": "32" });
    var leg = txt(svg, 340, 486, "", { "font-size": "32", "text-anchor": "middle" });
    return { v: v, p: p, alt: alt, ger: ger, th: th, tg: tg, leg: leg };
  }, function (e, t) {
    var T = 10, x = t % T, d = 1.2 * suave((x - 1.5) / 2.5) * (1 - suave((x - 7) / 2.5)), r = 1, h = 2.4, v = e.v;
    desenhaCil(e.p, cilindro(v, [0, 0, 0], r, h, d));
    var T1 = proj(v, [d, h, 0]), T0 = proj(v, [d, 0, 0]);
    linha(e.alt, T1, T0); rot(e.th, [(T1[0] + T0[0]) / 2, (T1[1] + T0[1]) / 2], 12, 10);
    var G1 = proj(v, [0, 0, r]), G2 = proj(v, [d, h, r]);
    linha(e.ger, G1, G2); rot(e.tg, [(G1[0] + G2[0]) / 2, (G1[1] + G2[1]) / 2], -34, 10);
    e.leg.textContent = d < 0.05 ? "reto: g = h" : "oblíquo: g > h  (a altura h não muda)";
    e.leg.setAttribute("fill", d < 0.05 ? COR.verde : COR.vermelho);
  }, 0.5);

  /* 3. Cilindro de revolução: o retângulo gira em torno de um lado. */
  laco("cl-revolucao", function (box) {
    var svg = tela(box, 640, 520), v = vista(320, 430, 130, 0.42);
    var sup = pecaCil(svg, { opac: 0, traco: COR.linha, larg: 2 });
    var arcB = el("path", { fill: "none", stroke: COR.ouro, "stroke-width": "4" }, svg), arcT = el("path", { fill: "none", stroke: COR.ouro, "stroke-width": "4" }, svg);
    var eixo = el("line", { stroke: COR.vermelho, "stroke-width": "4", "stroke-dasharray": "12 8" }, svg);
    var ret = el("path", { fill: COR.amarelo, "fill-opacity": "0.55", stroke: COR.carvao, "stroke-width": "4", "stroke-linejoin": "round" }, svg);
    var ang = txt(svg, 320, 40, "", { "font-size": "30", "text-anchor": "middle" });
    var te = txt(svg, 0, 0, "eixo", { "font-size": "24", fill: COR.vermelho, "text-anchor": "middle" });
    return { v: v, sup: sup, arcB: arcB, arcT: arcT, eixo: eixo, ret: ret, ang: ang, te: te };
  }, function (e, t) {
    var v = e.v, r = 1.25, h = 2.3, a = Math.min(1, t / 6) * 2 * Math.PI, b = 2 * Math.PI * t / 6;
    var c = cilindro(v, [0, 0, 0], r, h);
    desenhaCil(e.sup, c);
    e.sup.g.setAttribute("opacity", suave((t - 5.5) / 1));
    var a0 = Math.PI / 6;
    e.arcB.setAttribute("d", poli(arco(v, [0, 0, 0], r, a0, a0 + a, 64), true));
    e.arcT.setAttribute("d", poli(arco(v, [0, h, 0], r, a0, a0 + a, 64), true));
    var ab = a0 + (t < 6 ? a : b);
    var P = [proj(v, [0, 0, 0]), proj(v, [0, h, 0]), proj(v, circ([0, 0, 0], r, h, ab)), proj(v, circ([0, 0, 0], r, 0, ab))];
    e.ret.setAttribute("d", poli(P));
    var E1 = proj(v, [0, -0.4, 0]), E2 = proj(v, [0, h + 0.45, 0]);
    linha(e.eixo, E1, E2); rot(e.te, E2, 0, -10);
    e.ang.textContent = t < 6 ? "giro de " + Math.round(a * 180 / Math.PI) + "°" : "360°: cilindro de revolução";
  }, 7);

  /* 4. Secções: transversal (círculo) e meridiana (retângulo 2r × h). */
  laco("cl-seccoes", function (box) {
    var svg = tela(box, 700, 520), v = vista(350, 400, 115, 0.42);
    var p = pecaCil(svg, { opac: 0.55 });
    var plano = el("path", { fill: COR.lilas, "fill-opacity": "0.55", stroke: COR.roxo, "stroke-width": "2.5" }, svg);
    var corte = el("path", { fill: COR.verde, "fill-opacity": "0.75", stroke: COR.verde, "stroke-width": "4" }, svg);
    var leg = txt(svg, 350, 506, "", { "font-size": "30", "text-anchor": "middle" });
    var t2r = txt(svg, 0, 0, "2r", { "font-size": "30", fill: COR.vermelho, "text-anchor": "middle" }), thh = txt(svg, 0, 0, "h", { "font-size": "30", fill: COR.vermelho });
    return { v: v, p: p, plano: plano, corte: corte, leg: leg, t2r: t2r, thh: thh };
  }, function (e, t) {
    var v = e.v, r = 1.2, h = 2.5, T = 14, x = t % T, fase = x < 7 ? 0 : 1;
    desenhaCil(e.p, cilindro(v, [0, 0, 0], r, h));
    var al = fase === 0 ? Math.min(suave(x / 0.6), suave((7 - x) / 0.6)) : Math.min(suave((x - 7) / 0.6), suave((T - x) / 0.6));
    if (reduz()) al = 1;
    if (fase === 0) {
      var y = vaiVolta(x, h * 0.25, h * 0.8, 7), L = 2;
      e.plano.setAttribute("d", poli([[-L, y, -L], [L, y, -L], [L, y, L], [-L, y, L]].map(function (q) { return proj(v, q); })));
      e.corte.setAttribute("d", poli(arco(v, [0, y, 0], r, 0, 2 * Math.PI, 64)));
      e.leg.textContent = "secção transversal: círculo igual à base";
      e.t2r.setAttribute("opacity", 0); e.thh.setAttribute("opacity", 0);
    } else {
      e.plano.setAttribute("d", poli([[-1.9, -0.35, 0], [1.9, -0.35, 0], [1.9, h + 0.35, 0], [-1.9, h + 0.35, 0]].map(function (q) { return proj(v, q); })));
      e.corte.setAttribute("d", poli([[-r, 0, 0], [r, 0, 0], [r, h, 0], [-r, h, 0]].map(function (q) { return proj(v, q); })));
      e.leg.textContent = "secção meridiana: retângulo 2r × h";
      var A = proj(v, [0, 0, 0]), B = proj(v, [r, h / 2, 0]);
      rot(e.t2r, A, 0, 34); rot(e.thh, B, 14, 10);
      e.t2r.setAttribute("opacity", al); e.thh.setAttribute("opacity", al);
    }
    e.plano.setAttribute("opacity", al); e.corte.setAttribute("opacity", al); e.leg.setAttribute("opacity", al);
  }, 3.5);

  /* 5. Planificação: a lateral se desenrola num retângulo 2πr × h. */
  laco("cl-desenrola", function (box) {
    var svg = tela(box, 760, 560);
    var bases = [el("circle", { fill: COR.media, "fill-opacity": "0.9", stroke: COR.carvao, "stroke-width": "4" }, svg), el("circle", { fill: COR.media, "fill-opacity": "0.9", stroke: COR.carvao, "stroke-width": "4" }, svg)];
    var fundo = el("path", { fill: COR.clara, "fill-opacity": "0.85", stroke: "none" }, svg);
    var tras = el("path", { fill: "none", stroke: COR.carvao, "stroke-width": "2.5", "stroke-dasharray": "9 7", opacity: ".6" }, svg);
    var borda = el("path", { fill: "none", stroke: COR.carvao, "stroke-width": "4", "stroke-linejoin": "round" }, svg);
    var tw = txt(svg, 0, 0, "2πr", { "font-size": "32", fill: COR.vermelho, "text-anchor": "middle" }), th = txt(svg, 0, 0, "h", { "font-size": "32", fill: COR.vermelho });
    var tr1 = txt(svg, 0, 0, "r", { "font-size": "28", fill: COR.verde }), tr2 = txt(svg, 0, 0, "r", { "font-size": "28", fill: COR.verde });
    var cota = el("path", { fill: "none", stroke: COR.vermelho, "stroke-width": "3" }, svg);
    return { bases: bases, fundo: fundo, tras: tras, borda: borda, tw: tw, th: th, tr1: tr1, tr2: tr2, cota: cota };
  }, function (e, t) {
    var T = 13, x = t % T, u = suave((x - 1.5) / 3.5) * (1 - suave((x - 9.5) / 3)), r = 0.75, h = 1.75, L = 2 * Math.PI * r;
    var v = vista(380, 380, 100, 0.4 * (1 - u)), n = 72, rho = u > 0.999 ? 1e6 : r / (1 - u);
    function P(s, y) { var a = s / rho, X = u > 0.999 ? s : rho * Math.sin(a), Z = u > 0.999 ? r : r - rho * (1 - Math.cos(a)); return proj(v, [X, y, Z]); }
    var bx = [], tp = [], dentro = [];
    for (var i = 0; i <= n; i++) { var s = -L / 2 + L * i / n; bx.push(P(s, 0)); tp.push(P(s, h)); }
    e.fundo.setAttribute("d", poli(bx.concat(tp.slice().reverse())));
    var d = "", tr = "", ant = null;
    bx.forEach(function (q, i) {
      var atras = q[2] < -0.02;
      if (atras) tr += (ant === "t" ? " L" : " M") + q[0].toFixed(1) + " " + q[1].toFixed(1);
      else d += (ant === "f" ? " L" : " M") + q[0].toFixed(1) + " " + q[1].toFixed(1);
      ant = atras ? "t" : "f";
    });
    d += " " + poli(tp, true) + " M" + bx[0][0].toFixed(1) + " " + bx[0][1].toFixed(1) + " L" + tp[0][0].toFixed(1) + " " + tp[0][1].toFixed(1) +
      " M" + bx[n][0].toFixed(1) + " " + bx[n][1].toFixed(1) + " L" + tp[n][0].toFixed(1) + " " + tp[n][1].toFixed(1);
    e.borda.setAttribute("d", d); e.tras.setAttribute("d", tr || "M0 0");
    var vis = suave((u - 0.9) / 0.1);
    var c1 = proj(v, [0, h + r, r]), c2 = proj(v, [0, -r, r]);
    e.bases[0].setAttribute("cx", c1[0]); e.bases[0].setAttribute("cy", c1[1]); e.bases[1].setAttribute("cx", c2[0]); e.bases[1].setAttribute("cy", c2[1]);
    e.bases.forEach(function (b) { b.setAttribute("r", r * v.s); b.setAttribute("opacity", vis); });
    var A = bx[0], B = bx[n], yC = tp[0][1] - 22;
    e.cota.setAttribute("d", "M" + A[0] + " " + yC + " L" + B[0] + " " + yC + " M" + A[0] + " " + (yC - 10) + " L" + A[0] + " " + (yC + 10) + " M" + B[0] + " " + (yC - 10) + " L" + B[0] + " " + (yC + 10));
    rot(e.tw, [A[0] + 0.8 * (B[0] - A[0]), yC - 12]); rot(e.th, [B[0], (bx[n][1] + tp[n][1]) / 2], 14, 10);
    rot(e.tr1, c1, 10, -8); rot(e.tr2, c2, 10, -8);
    [e.cota, e.tw, e.th, e.tr1, e.tr2].forEach(function (k) { k.setAttribute("opacity", vis); });
  }, 6.5);

  /* 6. Pilhas: moedas formam um cilindro; cartas, um prisma. */
  laco("cl-pilha", function (box) {
    var svg = tela(box, 760, 500), vC = vista(200, 400, 105, 0.42), vP = vista(560, 400, 105, 0.42);
    var N = 11, esp = 0.2, moedas = [], cartas = [];
    for (var i = 0; i < N; i++) {
      moedas.push(pecaCil(svg, { fill: COR.moeda, tampa: "#F4DC97", traco: COR.ouro, larg: 2.5, opac: 1 }));
      var g = el("g", {}, svg);
      cartas.push({ g: g, f: [el("path", { fill: "#fff", stroke: COR.d, "stroke-width": "2.5" }, g), el("path", { fill: COR.clara, stroke: COR.d, "stroke-width": "2.5" }, g), el("path", { fill: COR.media, stroke: COR.d, "stroke-width": "2.5" }, g)] });
    }
    var leg = txt(svg, 380, 40, "volume = área da fatia × altura", { "font-size": "32", "text-anchor": "middle" });
    txt(svg, 200, 488, "moedas: cilindro", { "font-size": "26", fill: COR.cinza, "text-anchor": "middle" });
    txt(svg, 560, 488, "cartas: prisma", { "font-size": "26", fill: COR.cinza, "text-anchor": "middle" });
    return { vC: vC, vP: vP, N: N, esp: esp, moedas: moedas, cartas: cartas, leg: leg };
  }, function (e, t) {
    var T = 11, x = t % T, fade = 1 - suave((x - 10.2) / 0.7);
    e.moedas.forEach(function (m, i) {
      var t0 = 0.4 + i * 0.5, q = suave((x - t0) / 0.45), y = i * e.esp + (1 - q) * 2.2;
      desenhaCil(m, cilindro(e.vC, [0, y, 0], 1.1, e.esp * 0.92));
      m.g.setAttribute("opacity", (x >= t0 ? Math.min(1, (x - t0) / 0.15) : 0) * fade);
      var c = e.cartas[i], pq = prismaQ(e.vP, 0, 0.95, y, y + e.esp * 0.9, 0.5);
      c.f[0].setAttribute("d", pq.topo); c.f[1].setAttribute("d", pq.lados[0] || ""); c.f[2].setAttribute("d", pq.lados[1] || "");
      c.g.setAttribute("opacity", (x >= t0 ? Math.min(1, (x - t0) / 0.15) : 0) * fade);
    });
    e.leg.setAttribute("opacity", suave((x - 6.2) / 0.6) * fade);
  }, 9);

  /* 7. Cavalieri: cilindro e prisma de mesma altura e bases de mesma área. */
  laco("cl-cavalieri", function (box) {
    var svg = tela(box, 780, 480), vC = vista(210, 410, 100, 0.42), vP = vista(570, 410, 100, 0.42), H = 2.6, k = Math.sqrt(Math.PI) / 2;
    var chao = el("path", { fill: COR.lilas, stroke: COR.linha, "stroke-width": "2" }, svg);
    var cil = pecaCil(svg, { opac: 0.5 });
    var pri = [0, 1, 2].map(function (i) { return el("path", { fill: [COR.media, COR.clara, COR.clara][i], "fill-opacity": "0.6", stroke: COR.carvao, "stroke-width": "4", "stroke-linejoin": "round" }, svg); });
    var priT = el("path", { fill: "none", stroke: COR.carvao, "stroke-width": "2.5", "stroke-dasharray": "9 7", opacity: ".6" }, svg);
    var plano = el("path", { fill: COR.roxo, "fill-opacity": "0.12", stroke: COR.roxo, "stroke-width": "2.5" }, svg);
    var sC = el("path", { fill: COR.verde, "fill-opacity": "0.8", stroke: COR.verde, "stroke-width": "3" }, svg);
    var sP = el("path", { fill: COR.verde, "fill-opacity": "0.8", stroke: COR.verde, "stroke-width": "3" }, svg);
    var tC = txt(svg, 0, 0, "πr²", { "font-size": "30", fill: COR.verde, "text-anchor": "middle" }), tP = txt(svg, 0, 0, "πr²", { "font-size": "30", fill: COR.verde, "text-anchor": "middle" });
    var tb = txt(svg, 0, 0, "β", { "font-size": "34", fill: COR.roxo }), ta = txt(svg, 30, 452, "α", { "font-size": "34", fill: COR.roxo });
    return { vC: vC, vP: vP, H: H, k: k, chao: chao, cil: cil, pri: pri, priT: priT, plano: plano, sC: sC, sP: sP, tC: tC, tP: tP, tb: tb };
  }, function (e, t) {
    var H = e.H, k = e.k, vC = e.vC, vP = e.vP, y = vaiVolta(t, H * 0.2, H * 0.85, 9);
    function Q(v, p) { return proj(v, p); }
    e.chao.setAttribute("d", poli([[-2.1, 0, -1.6], [5.6, 0, -1.6], [5.6, 0, 1.6], [-2.1, 0, 1.6]].map(function (p) { return Q(vC, p); })));
    desenhaCil(e.cil, cilindro(vC, [0, 0, 0], 1, H));
    var a = function (X, Y, Z) { return Q(vP, [X, Y, Z]); }, pq = prismaQ(vP, 0, k, 0, H, 0.5), ps = prismaQ(vP, 0, k, y, y, 0.5);
    e.pri[0].setAttribute("d", pq.topo); e.pri[1].setAttribute("d", pq.lados[0] || ""); e.pri[2].setAttribute("d", pq.lados[1] || "");
    e.priT.setAttribute("d", pq.esc);
    e.plano.setAttribute("d", poli([[-2.1, y, -1.6], [5.6, y, -1.6], [5.6, y, 1.6], [-2.1, y, 1.6]].map(function (p) { return Q(vC, p); })));
    e.sC.setAttribute("d", poli(arco(vC, [0, y, 0], 1, 0, 2 * Math.PI, 60)));
    e.sP.setAttribute("d", ps.topo);
    rot(e.tC, Q(vC, [0, y, 0]), 0, 10); rot(e.tP, a(0, y, 0), 0, 10); rot(e.tb, Q(vC, [5.4, y, 1.6]), -6, -8);
  }, 2.2);

  /* 8. Dobrar o raio: quatro copos de raio r enchem o copo de raio 2r. */
  laco("cl-dobra", function (box) {
    var svg = tela(box, 780, 500), vA = vista(170, 400, 95, 0.42), vB = vista(520, 400, 95, 0.42), h = 2.2;
    var aguaA = pecaCil(svg, { fill: COR.agua, tampa: "#A9CCFF", traco: COR.d, larg: 1.5, opac: 0.85 });
    var aguaB = pecaCil(svg, { fill: COR.agua, tampa: "#A9CCFF", traco: COR.d, larg: 1.5, opac: 0.85 });
    var A = pecaCil(svg, { opac: 0.18 }), B = pecaCil(svg, { opac: 0.18 });
    var jato = el("path", { fill: "none", stroke: COR.agua, "stroke-width": "9", "stroke-linecap": "round", opacity: "0" }, svg);
    var cont = txt(svg, 520, 44, "", { "font-size": "32", "text-anchor": "middle" });
    txt(svg, 170, 488, "raio r", { "font-size": "26", fill: COR.cinza, "text-anchor": "middle" });
    txt(svg, 520, 488, "raio 2r, mesma altura", { "font-size": "26", fill: COR.cinza, "text-anchor": "middle" });
    return { vA: vA, vB: vB, h: h, aguaA: aguaA, aguaB: aguaB, A: A, B: B, jato: jato, cont: cont };
  }, function (e, t) {
    var T = 16, x = t % T, nA = 0, nB = 0, jato = 0, n = 0;
    for (var k = 0; k < 4; k++) {
      var t0 = 0.5 + k * 2.6, enche = suave((x - t0) / 0.8), vaza = suave((x - t0 - 1) / 1.3);
      if (x >= t0) n = k + 1;
      if (x >= t0 && x < t0 + 2.6) { nA = enche * (1 - vaza); jato = vaza > 0 && vaza < 1 ? 1 : 0; }
      nB += vaza / 4;
    }
    if (x > 14.6) nB *= 1 - suave((x - 14.6) / 1.1);
    var r = 0.75, h = e.h;
    desenhaCil(e.A, cilindro(e.vA, [0, 0, 0], r, h)); desenhaCil(e.B, cilindro(e.vB, [0, 0, 0], 2 * r, h));
    desenhaCil(e.aguaA, cilindro(e.vA, [0, 0, 0], r * 0.98, Math.max(0.001, nA * h))); e.aguaA.g.setAttribute("opacity", nA > 0.01 ? 1 : 0);
    desenhaCil(e.aguaB, cilindro(e.vB, [0, 0, 0], 2 * r * 0.99, Math.max(0.001, nB * h))); e.aguaB.g.setAttribute("opacity", nB > 0.01 ? 1 : 0);
    var P = proj(e.vA, [r, h, 0]), Q = proj(e.vB, [0, h * 0.95, 0]);
    e.jato.setAttribute("d", "M" + P[0] + " " + P[1] + " Q" + ((P[0] + Q[0]) / 2) + " " + (P[1] - 90) + " " + Q[0] + " " + (Q[1] + 30));
    e.jato.setAttribute("opacity", jato * 0.9);
    e.cont.textContent = nB > 0.99 ? "4 copos de raio r enchem o de raio 2r" : (n ? n + "º copo" : "");
  }, 12.5);
})();
