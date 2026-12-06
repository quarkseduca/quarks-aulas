/* Animações de Esfera do PISM II (Matemática). Prefixo ef-. Mesmo ajudante 3D de animacoes-cone.js.
   Regra: só se movem na tela aberta e depois que a figura aparece; ao sair da tela, o motor chama zera.
   Com prefers-reduced-motion, cada figura fica parada no quadro que mostra o conteúdo.
   Parte 1: ef-gira (a esfera gira devagar, 24 s por volta, com centro, raio e diâmetro);
            ef-seccao (o plano sobe e desce; a secção é um círculo e o triângulo OO'P mostra R² = d² + r², com os valores).
   Parte 2: ef-cavalieri (o mesmo plano corta a esfera num círculo e o cilindro sem os dois cones num anel de mesma área);
            ef-area (quatro círculos máximos aparecem ao lado da esfera que gira: A = 4πR²). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#2F6BFF", forte: "#1E4FD8", clara: "#E8F0FF", media: "#CFE0FF", roxo: "#6551D1", titulo: "#3F2FA0",
              lilas: "#F1EEFD", linha: "#BFB6E6", amarelo: "#FFD10C", ouro: "#C9A400", creme: "#FFF4C2", carvao: "#292B2C",
              contorno: "#0A1F52", cinza: "#5E5A70", vermelho: "#C2384F", verde: "#1F9D62", verdeC: "#D9F2E3", rosaC: "#F9DDE3",
              agua: "#7FB2FF", aguaC: "#CFE2FF" };
  var RAD = Math.PI / 180, PI = Math.PI;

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
  function muda(t, s) { if (t.textContent !== s) t.textContent = s; }
  function pos(e, x, y) { e.setAttribute("x", x.toFixed(1)); e.setAttribute("y", y.toFixed(1)); }
  function linha(e, p, q) { e.setAttribute("x1", p[0].toFixed(1)); e.setAttribute("y1", p[1].toFixed(1)); e.setAttribute("x2", q[0].toFixed(1)); e.setAttribute("y2", q[1].toFixed(1)); }
  function reduz() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function suave(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function faixa(t, a, b) { return suave((t - a) / (b - a)); }
  function num(v, c) { return v.toFixed(c === undefined ? 1 : c).replace(".", ","); }
  function tela(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE, "aria-hidden": "true" }, box);
  }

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

  /* Ajudante 3D: projeção ortográfica vista um pouco de cima (elev graus), com giro fi em torno do eixo vertical.
     Ponto [x, y, z] com y para cima; devolve [X, Y na tela, profundidade (maior = mais perto de quem olha)]. */
  function cam(cx, cy, s, elev, fi) {
    return { cx: cx, cy: cy, s: s, ce: Math.cos(elev * RAD), se: Math.sin(elev * RAD), fi: fi || 0 };
  }
  function P3(c, p) {
    var cf = Math.cos(c.fi * RAD), sf = Math.sin(c.fi * RAD);
    var x = p[0] * cf - p[2] * sf, z = p[0] * sf + p[2] * cf, y = p[1];
    return [c.cx + c.s * x, c.cy - c.s * (y * c.ce - z * c.se), z * c.ce + y * c.se];
  }
  function caminho(pts, fecha) {
    if (!pts.length) return "";
    var d = "M" + pts[0][0].toFixed(1) + " " + pts[0][1].toFixed(1);
    for (var i = 1; i < pts.length; i++) d += " L" + pts[i][0].toFixed(1) + " " + pts[i][1].toFixed(1);
    return d + (fecha ? " Z" : "");
  }
  /* Circunferência horizontal de raio r na altura y (centro no eixo), de a0 a a1 graus. */
  function anel(c, r, y, a0, a1, n) {
    n = n || 72; var pts = [];
    if (a0 === undefined) { a0 = 0; a1 = 360; }
    for (var i = 0; i <= n; i++) { var a = (a0 + (a1 - a0) * i / n) * RAD; pts.push(P3(c, [r * Math.cos(a), y, r * Math.sin(a)])); }
    return pts;
  }
  /* Separa uma curva em trechos da frente (profundidade >= lim) e de trás. */
  function divide(pts, lim) {
    var fr = "", tr = "", ant = null;
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i], f = p[2] >= lim, ponto = p[0].toFixed(1) + " " + p[1].toFixed(1);
      if (f) fr += (ant === true ? " L" : " M") + ponto; else tr += (ant === false ? " L" : " M") + ponto;
      if (ant !== null && ant !== f) { if (f) tr += " L" + ponto; else fr += " L" + ponto; }
      ant = f;
    }
    return { frente: fr, tras: tr };
  }
  /* Elipse de tela de uma circunferência horizontal: centro, rx, ry. */
  function elipse(c, r, y) { var o = P3(c, [0, y, 0]); return { X: o[0], Y: o[1], rx: c.s * r, ry: c.s * r * c.se }; }
  function arcoElipse(E, t0, t1, n) {
    n = n || 60; var pts = [];
    for (var i = 0; i <= n; i++) { var t = t0 + (t1 - t0) * i / n; pts.push([E.X + E.rx * Math.cos(t), E.Y + E.ry * Math.sin(t)]); }
    return pts;
  }

  /* Cone reto de raio r e altura h, base no plano y = yb. ponta = +1 (vértice para cima) ou -1 (vértice para baixo).
     Devolve os caminhos: corpo (preenchido), frente da base, trás da base, as duas geratrizes do contorno e o vértice. */
  function cone(c, r, h, yb, ponta) {
    ponta = ponta || 1;
    var E = elipse(c, r, yb), V = P3(c, [0, yb + ponta * h, 0]);
    var d = Math.abs(E.Y - V[1]), t1;
    if (ponta > 0) {
      if (d <= E.ry) return { corpo: caminho(arcoElipse(E, 0, 2 * PI), true), frente: caminho(arcoElipse(E, 0, 2 * PI)), tras: "", g1: "", g2: "", V: V, E: E };
      t1 = Math.asin(-E.ry / d);
      var fr = arcoElipse(E, t1, PI - t1), tr = arcoElipse(E, PI - t1, 2 * PI + t1);
      return { corpo: caminho([[V[0], V[1]]].concat(fr), true), frente: caminho(fr), tras: caminho(tr),
               g1: "M" + V[0].toFixed(1) + " " + V[1].toFixed(1) + " L" + fr[0][0].toFixed(1) + " " + fr[0][1].toFixed(1),
               g2: "M" + V[0].toFixed(1) + " " + V[1].toFixed(1) + " L" + fr[fr.length - 1][0].toFixed(1) + " " + fr[fr.length - 1][1].toFixed(1), V: V, E: E };
    }
    /* vértice para baixo: a borda de cima aparece inteira; o contorno toca a elipse um pouco abaixo das pontas. */
    t1 = d > E.ry ? Math.asin(E.ry / d) : PI / 2;
    var baixo = arcoElipse(E, t1, PI - t1);
    return { corpo: caminho([[V[0], V[1]]].concat(arcoElipse(E, PI - t1, 2 * PI + t1)), true), frente: caminho(arcoElipse(E, 0, 2 * PI)), tras: "",
             borda: caminho(arcoElipse(E, 0, 2 * PI), true), baixo: caminho(baixo),
             g1: "M" + V[0].toFixed(1) + " " + V[1].toFixed(1) + " L" + baixo[0][0].toFixed(1) + " " + baixo[0][1].toFixed(1),
             g2: "M" + V[0].toFixed(1) + " " + V[1].toFixed(1) + " L" + baixo[baixo.length - 1][0].toFixed(1) + " " + baixo[baixo.length - 1][1].toFixed(1), V: V, E: E };
  }
  /* Cilindro reto de raio r, da altura y0 a y1. */
  function cilindro(c, r, y0, y1) {
    var A = elipse(c, r, y0), B = elipse(c, r, y1);
    return { A: A, B: B,
      corpo: caminho([[A.X - A.rx, B.Y]].concat([[A.X - A.rx, A.Y]], arcoElipse(A, PI, 0), [[A.X + A.rx, B.Y]]), true),
      frente: caminho(arcoElipse(A, 0, PI)), tras: caminho(arcoElipse(A, PI, 2 * PI)),
      topo: caminho(arcoElipse(B, 0, 2 * PI), true),
      l1: "M" + (A.X - A.rx).toFixed(1) + " " + A.Y.toFixed(1) + " L" + (B.X - B.rx).toFixed(1) + " " + B.Y.toFixed(1),
      l2: "M" + (A.X + A.rx).toFixed(1) + " " + A.Y.toFixed(1) + " L" + (B.X + B.rx).toFixed(1) + " " + B.Y.toFixed(1) };
  }
  /* Meridiano da esfera de raio R (centro na origem) na longitude lon, já dividido em frente e trás. */
  function meridiano(c, R, lon, cy) {
    var pts = [];
    for (var i = 0; i <= 72; i++) { var a = (-90 + 180 * i / 72) * RAD; pts.push(P3(c, [R * Math.cos(a) * Math.cos(lon * RAD), cy + R * Math.sin(a), R * Math.cos(a) * Math.sin(lon * RAD)])); }
    return divide(pts, P3(c, [0, cy, 0])[2]);
  }
  function traco(pai, cor, larg, tracejado) {
    var at = { fill: "none", stroke: cor, "stroke-width": larg, "stroke-linecap": "round", "stroke-linejoin": "round" };
    if (tracejado) at["stroke-dasharray"] = tracejado;
    return el("path", at, pai);
  }
  function ponto(pai, cor, r) { return el("circle", { r: r || 7, fill: cor || COR.amarelo, stroke: COR.carvao, "stroke-width": "2.5" }, pai); }
  function centro(e, p) { e.setAttribute("cx", p[0].toFixed(1)); e.setAttribute("cy", p[1].toFixed(1)); }

  /* Esfera de raio R (unidades) desenhada com contorno, equador e meridianos que giram com a câmera. */
  function esferaMonta(svg, nm) {
    var e = { mt: [], mf: [] };
    e.fundo = el("circle", { fill: COR.clara, stroke: "none" }, svg);
    for (var i = 0; i < nm; i++) e.mt.push(traco(svg, COR.linha, 2, "6 7"));
    e.eqt = traco(svg, COR.contorno, 2.5, "8 7");
    for (var j = 0; j < nm; j++) e.mf.push(traco(svg, COR.d, 2.5));
    e.eqf = traco(svg, COR.contorno, 3.5);
    e.cont = el("circle", { fill: "none", stroke: COR.contorno, "stroke-width": "5" }, svg);
    return e;
  }
  function esferaDesenha(e, c, R, nm) {
    var O = P3(c, [0, 0, 0]);
    e.fundo.setAttribute("cx", O[0]); e.fundo.setAttribute("cy", O[1]); e.fundo.setAttribute("r", c.s * R);
    e.cont.setAttribute("cx", O[0]); e.cont.setAttribute("cy", O[1]); e.cont.setAttribute("r", c.s * R);
    for (var i = 0; i < nm; i++) { var m = meridiano(c, R, i * 180 / nm, 0); e.mf[i].setAttribute("d", m.frente); e.mt[i].setAttribute("d", m.tras); }
    var q = divide(anel(c, R, 0), O[2]); e.eqf.setAttribute("d", q.frente); e.eqt.setAttribute("d", q.tras);
    return O;
  }

  /* 1. ef-gira: a esfera gira devagar (meridianos), com o centro O, um raio R e um diâmetro 2R. */
  laco("ef-gira", function (box) {
    var svg = tela(box, 560, 520), e = esferaMonta(svg, 6);
    e.diam = traco(svg, COR.verde, 4, "10 7");
    e.raio = traco(svg, COR.vermelho, 5);
    e.O = ponto(svg, COR.carvao, 6); e.P = ponto(svg, COR.amarelo, 8);
    e.tO = txt(svg, 0, 0, "O", { "font-size": "28", fill: COR.carvao });
    e.tR = txt(svg, 0, 0, "R", { "font-size": "32", fill: COR.vermelho, "font-style": "italic" });
    e.tD = txt(svg, 280, 505, "diâmetro: 2R", { "font-size": "26", fill: COR.verde, "text-anchor": "middle" });
    return e;
  }, function (e, t) {
    var R = 2.6, c = cam(280, 250, 82, 16, t * 15); /* 24 s por volta */
    var O = esferaDesenha(e, c, R, 6);
    var a = 35 * RAD, P = [O[0] + c.s * R * Math.cos(a), O[1] - c.s * R * Math.sin(a)];
    e.raio.setAttribute("d", caminho([O, P])); centro(e.O, O); centro(e.P, P);
    e.diam.setAttribute("d", caminho([[O[0] - c.s * R * Math.cos(a), O[1] + c.s * R * Math.sin(a)], O]));
    pos(e.tO, O[0] - 34, O[1] + 10); pos(e.tR, (O[0] + P[0]) / 2 - 6, (O[1] + P[1]) / 2 - 16);
  }, 4);

  /* 2. ef-seccao: o plano sobe e desce; a secção é um círculo de raio r, com R² = d² + r² no triângulo OO'P. */
  laco("ef-seccao", function (box) {
    var svg = tela(box, 640, 540), e = esferaMonta(svg, 0);
    e.plano = el("path", { fill: COR.roxo, "fill-opacity": ".10", stroke: COR.roxo, "stroke-width": "2" }, svg);
    e.sec = el("path", { fill: COR.amarelo, "fill-opacity": ".7", stroke: COR.ouro, "stroke-width": "3" }, svg);
    e.tri = el("path", { fill: "none", stroke: COR.carvao, "stroke-width": "4", "stroke-linejoin": "round" }, svg);
    e.dl = traco(svg, COR.verde, 5); e.rl = traco(svg, COR.vermelho, 5); e.Rl = traco(svg, COR.d, 5);
    e.reto = traco(svg, COR.carvao, 2.5);
    e.O = ponto(svg, COR.carvao, 6); e.O2 = ponto(svg, COR.carvao, 5); e.P = ponto(svg, COR.amarelo, 7);
    e.td = txt(svg, 0, 0, "d", { "font-size": "30", fill: COR.verde, "font-style": "italic" });
    e.tr = txt(svg, 0, 0, "r", { "font-size": "30", fill: COR.vermelho, "font-style": "italic" });
    e.tR = txt(svg, 0, 0, "R", { "font-size": "30", fill: COR.d, "font-style": "italic" });
    e.tO = txt(svg, 0, 0, "O", { "font-size": "26", fill: COR.carvao }); e.tO2 = txt(svg, 0, 0, "O'", { "font-size": "26", fill: COR.carvao });
    e.val = txt(svg, 320, 530, "", { "font-size": "28", fill: COR.titulo, "text-anchor": "middle" });
    return e;
  }, function (e, t) {
    var R = 10, c = cam(300, 265, 21, 14, 0);
    var O = esferaDesenha(e, c, R, 0);
    var d = 4.5 - 4.5 * Math.cos(2 * PI * t / 7) + 0.0; /* de 0 a 9 e de volta, em 7 s */
    var r = Math.sqrt(R * R - d * d), W = 13.5;
    e.plano.setAttribute("d", caminho([P3(c, [-W, d, -W * 0.7]), P3(c, [W, d, -W * 0.7]), P3(c, [W, d, W * 0.7]), P3(c, [-W, d, W * 0.7])], true));
    e.sec.setAttribute("d", caminho(anel(c, r, d), true));
    var O2 = P3(c, [0, d, 0]), P = P3(c, [r, d, 0]);
    e.dl.setAttribute("d", caminho([O, O2])); e.rl.setAttribute("d", caminho([O2, P])); e.Rl.setAttribute("d", caminho([O, P]));
    e.reto.setAttribute("d", d > 1 ? "M" + (O2[0] + 14) + " " + O2[1] + " L" + (O2[0] + 14) + " " + (O2[1] + 14) + " L" + O2[0] + " " + (O2[1] + 14) : "");
    centro(e.O, O); centro(e.O2, O2); centro(e.P, P);
    pos(e.td, O[0] - 30, (O[1] + O2[1]) / 2 + 10); pos(e.tr, (O2[0] + P[0]) / 2 - 8, O2[1] - 12);
    pos(e.tR, (O[0] + P[0]) / 2 + 14, (O[1] + P[1]) / 2 + 28);
    pos(e.tO, O[0] - 34, O[1] + 30); pos(e.tO2, O2[0] - 46, O2[1] - 6);
    e.td.setAttribute("opacity", d > 1.2 ? 1 : 0); e.tO2.setAttribute("opacity", d > 1.2 ? 1 : 0);
    muda(e.val, "R = 10   d = " + num(d) + "   r = " + num(r));
  }, 2.1285); /* quadro parado: d = 6 e r = 8, o exemplo da apostila */

  /* 3. ef-cavalieri: o mesmo plano corta a esfera (círculo) e o cilindro sem os dois cones (anel): as áreas são iguais. */
  laco("ef-cavalieri", function (box) {
    var svg = tela(box, 1000, 500), e = esferaMonta(svg, 0);
    e.plano = el("path", { fill: COR.roxo, "fill-opacity": ".08", stroke: COR.roxo, "stroke-width": "2" }, svg);
    e.circ = el("path", { fill: COR.amarelo, "fill-opacity": ".8", stroke: COR.ouro, "stroke-width": "3" }, svg);
    e.cilC = el("path", { fill: COR.clara }, svg);
    e.cones = el("path", { fill: COR.rosaC, stroke: COR.vermelho, "stroke-width": "3", "stroke-linejoin": "round" }, svg);
    e.anel = el("path", { fill: COR.amarelo, "fill-opacity": ".8", stroke: COR.ouro, "stroke-width": "3", "fill-rule": "evenodd" }, svg);
    e.ytras = traco(svg, COR.contorno, 3, "9 8"); e.yfr = traco(svg, COR.contorno, 5);
    e.yl1 = traco(svg, COR.contorno, 5); e.yl2 = traco(svg, COR.contorno, 5); e.ytopo = traco(svg, COR.contorno, 5);
    e.t1 = txt(svg, 250, 490, "π(R² − d²)", { "font-size": "30", fill: COR.ouro, "text-anchor": "middle" });
    e.t2 = txt(svg, 740, 490, "πR² − πd²", { "font-size": "30", fill: COR.ouro, "text-anchor": "middle" });
    e.td = txt(svg, 500, 30, "", { "font-size": "26", fill: COR.roxo, "text-anchor": "middle" });
    return e;
  }, function (e, t) {
    var R = 2.5, s = 66, c1 = cam(250, 245, s, 14, 0), c2 = cam(740, 245, s, 14, 0);
    esferaDesenha(e, c1, R, 0);
    var d = 2.2 * Math.sin(2 * PI * t / 7); /* o plano passeia de baixo a cima */
    var ad = Math.abs(d);
    /* plano largo nos dois sólidos */
    e.plano.setAttribute("d", caminho([P3(c1, [-3.4, d, -2.6]), P3(c2, [3.4, d, -2.6]), P3(c2, [3.4, d, 2.6]), P3(c1, [-3.4, d, 2.6])], true));
    e.circ.setAttribute("d", caminho(anel(c1, Math.sqrt(R * R - d * d), d), true));
    var Y = cilindro(c2, R, -R, R);
    e.cilC.setAttribute("d", Y.corpo + " " + Y.topo);
    e.ytras.setAttribute("d", Y.tras); e.yfr.setAttribute("d", Y.frente); e.yl1.setAttribute("d", Y.l1); e.yl2.setAttribute("d", Y.l2); e.ytopo.setAttribute("d", Y.topo);
    var Vc = P3(c2, [0, 0, 0]), a = P3(c2, [-R, R, 0]), b = P3(c2, [R, R, 0]), a2 = P3(c2, [-R, -R, 0]), b2 = P3(c2, [R, -R, 0]);
    e.cones.setAttribute("d", caminho([a, b, Vc], true) + " " + caminho([a2, b2, Vc], true));
    e.anel.setAttribute("d", caminho(anel(c2, R, d), true) + " " + caminho(anel(c2, Math.max(ad, 0.02), d), true));
    muda(e.td, "plano a d = " + num(ad) + " do centro");
  }, 0.64); /* quadro parado: plano a d = 1,2 */

  /* 4. ef-area: os meridianos giram e quatro círculos máximos aparecem ao lado: A = 4πR². */
  laco("ef-area", function (box) {
    var svg = tela(box, 900, 460), e = esferaMonta(svg, 6);
    e.max = el("path", { fill: COR.amarelo, "fill-opacity": ".55", stroke: COR.ouro, "stroke-width": "3" }, svg);
    e.disc = [];
    for (var i = 0; i < 4; i++) {
      var g = el("g", { opacity: 0 }, svg);
      el("circle", { cx: 470 + (i % 2) * 190, cy: 120 + Math.floor(i / 2) * 190, r: 82, fill: COR.amarelo, "fill-opacity": ".75", stroke: COR.ouro, "stroke-width": "3" }, g);
      txt(g, 470 + (i % 2) * 190, 132 + Math.floor(i / 2) * 190, "πR²", { "font-size": "30", fill: COR.titulo, "text-anchor": "middle" });
      e.disc.push(g);
    }
    e.tot = txt(svg, 565, 445, "A = 4πR²", { "font-size": "34", fill: COR.vermelho, "text-anchor": "middle", opacity: 0 });
    return e;
  }, function (e, t) {
    var R = 2.2, c = cam(170, 220, 70, 16, t * 15);
    var O = esferaDesenha(e, c, R, 6);
    e.max.setAttribute("d", caminho(anel(c, R, 0), true));
    for (var i = 0; i < 4; i++) e.disc[i].setAttribute("opacity", faixa(t, 0.8 + i * 0.9, 1.4 + i * 0.9));
    e.tot.setAttribute("opacity", faixa(t, 4.6, 5.2));
  }, 6);

})();
