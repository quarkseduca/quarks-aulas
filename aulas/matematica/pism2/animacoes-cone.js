/* Animações de Cone do PISM II (Matemática). Prefixo cn-. Ajudante 3D próprio (projeção vista um pouco de cima,
   parte de trás tracejada), igual ao de animacoes-esfera.js e animacoes-solidos.js, copiado para cada arquivo ficar independente.
   Regra: só se movem na tela aberta e depois que a figura aparece; ao sair da tela, o motor chama zera.
   Com prefers-reduced-motion, cada figura fica parada no quadro que mostra o conteúdo.
   Parte 1: cn-gira (o triângulo retângulo h, r, g dá uma volta em torno do cateto h e desenha o cone, que continua girando devagar);
            cn-seccoes (o plano paralelo à base sobe e desce: a secção transversal é sempre um círculo; a meridiana, um triângulo isósceles);
            cn-planifica (a borda da base, 2πr, se desenrola no arco do setor de raio g, que se abre até 216°).
   Parte 2: cn-terco (três casquinhas cheias enchem o copo cilíndrico de mesma base e altura). */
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

  /* 1. cn-gira: o triângulo retângulo (h, r, g) dá uma volta em torno do cateto h e desenha o cone; depois o cone continua girando devagar. */
  laco("cn-gira", function (box) {
    var svg = tela(box, 600, 520), e = { svg: svg };
    e.corpo = el("path", { fill: COR.clara, stroke: "none" }, svg);
    e.tras = traco(svg, COR.contorno, 3, "9 8");
    e.rastro = traco(svg, COR.d, 5);
    e.frente = traco(svg, COR.contorno, 5);
    e.g1 = traco(svg, COR.contorno, 5); e.g2 = traco(svg, COR.contorno, 5);
    e.eixo = traco(svg, COR.cinza, 3, "6 7");
    e.tri = el("path", { fill: COR.amarelo, "fill-opacity": ".55", stroke: COR.ouro, "stroke-width": "4", "stroke-linejoin": "round" }, svg);
    e.reto = traco(svg, COR.carvao, 3);
    e.V = ponto(svg, COR.amarelo, 7); e.O = ponto(svg, COR.carvao, 5);
    e.rh = txt(svg, 0, 0, "h", { "font-size": "32", fill: COR.vermelho, "font-style": "italic" });
    e.rr = txt(svg, 0, 0, "r", { "font-size": "32", fill: COR.vermelho, "font-style": "italic", "text-anchor": "middle" });
    e.rg = txt(svg, 0, 0, "g", { "font-size": "32", fill: COR.vermelho, "font-style": "italic" });
    e.rV = txt(svg, 0, 0, "V", { "font-size": "28", fill: COR.carvao }); e.rO = txt(svg, 0, 0, "O", { "font-size": "26", fill: COR.carvao });
    return e;
  }, function (e, t) {
    var r = 2.2, h = 3.7, c = cam(300, 430, 78, 18, 0);
    var giro = t < 6 ? 360 * suave(t / 6) : 360 + (t - 6) * 15; /* depois da volta: 24 s por volta */
    var mostra = faixa(t, 4.5, 6);
    var K = cone(c, r, h, 0, 1);
    e.corpo.setAttribute("d", K.corpo); e.corpo.setAttribute("opacity", mostra);
    e.frente.setAttribute("d", K.frente); e.tras.setAttribute("d", K.tras);
    e.frente.setAttribute("opacity", mostra); e.tras.setAttribute("opacity", mostra);
    e.g1.setAttribute("d", K.g1); e.g2.setAttribute("d", K.g2);
    e.g1.setAttribute("opacity", mostra); e.g2.setAttribute("opacity", mostra);
    var ar = t < 6 ? anel(c, r, 0, 0, giro, 90) : [];
    e.rastro.setAttribute("d", caminho(ar)); e.rastro.setAttribute("opacity", 1 - mostra);
    var O = P3(c, [0, 0, 0]), V = K.V, a = giro % 360, B = P3(c, [r * Math.cos(a * RAD), 0, r * Math.sin(a * RAD)]);
    e.eixo.setAttribute("d", "M" + V[0] + " " + (V[1] - 30) + " L" + O[0] + " " + (O[1] + 30));
    e.tri.setAttribute("d", caminho([O, V, B], true));
    var u = [B[0] - O[0], B[1] - O[1]], n = Math.hypot(u[0], u[1]) || 1; u = [u[0] / n * 18, u[1] / n * 18];
    e.reto.setAttribute("d", "M" + (O[0] + u[0]) + " " + (O[1] + u[1]) + " L" + (O[0] + u[0]) + " " + (O[1] + u[1] - 18) + " L" + O[0] + " " + (O[1] - 18));
    centro(e.V, V); centro(e.O, O);
    pos(e.rh, O[0] - 34, (O[1] + V[1]) / 2 + 10);
    pos(e.rr, (O[0] + B[0]) / 2, (O[1] + B[1]) / 2 + 34);
    var lado = B[0] >= O[0] ? 1 : -1;
    pos(e.rg, (V[0] + B[0]) / 2 + 16 * lado - (lado < 0 ? 18 : 0), (V[1] + B[1]) / 2);
    pos(e.rV, V[0] + 14, V[1] - 10); pos(e.rO, O[0] + 10, O[1] + 30);
  }, 9);

  /* 2. cn-seccoes: um plano paralelo à base sobe e desce: a secção transversal é sempre um círculo; a secção meridiana fica marcada. */
  laco("cn-seccoes", function (box) {
    var svg = tela(box, 640, 520), e = {};
    e.corpo = el("path", { fill: COR.clara }, svg);
    e.mer = el("path", { fill: COR.rosaC, "fill-opacity": ".45", stroke: COR.vermelho, "stroke-width": "3", "stroke-dasharray": "8 6", "stroke-linejoin": "round" }, svg);
    e.tras = traco(svg, COR.contorno, 3, "9 8");
    e.plano = el("path", { fill: COR.roxo, "fill-opacity": ".10", stroke: COR.roxo, "stroke-width": "2" }, svg);
    e.sec = el("path", { fill: COR.amarelo, "fill-opacity": ".75", stroke: COR.ouro, "stroke-width": "3" }, svg);
    e.frente = traco(svg, COR.contorno, 5); e.g1 = traco(svg, COR.contorno, 5); e.g2 = traco(svg, COR.contorno, 5);
    e.t1 = txt(svg, 520, 60, "secção transversal:", { "font-size": "24", fill: COR.ouro, "text-anchor": "middle" });
    e.t1b = txt(svg, 520, 92, "círculo", { "font-size": "28", fill: COR.ouro, "text-anchor": "middle" });
    txt(svg, 520, 440, "secção meridiana:", { "font-size": "24", fill: COR.vermelho, "text-anchor": "middle" });
    txt(svg, 520, 472, "triângulo isósceles", { "font-size": "26", fill: COR.vermelho, "text-anchor": "middle" });
    return e;
  }, function (e, t) {
    var r = 2.4, h = 4, c = cam(225, 430, 72, 20, 25), K = cone(c, r, h, 0, 1);
    e.corpo.setAttribute("d", K.corpo); e.frente.setAttribute("d", K.frente); e.tras.setAttribute("d", K.tras);
    e.g1.setAttribute("d", K.g1); e.g2.setAttribute("d", K.g2);
    var mc = cam(c.cx, c.cy, c.s, 20, 0), A = P3(mc, [-r, 0, 0]), B = P3(mc, [r, 0, 0]);
    e.mer.setAttribute("d", caminho([A, B, K.V], true));
    var y = h * (0.5 + 0.32 * Math.sin(2 * PI * t / 7 - PI / 2) * -1); /* sobe e desce em 7 s */
    var rs = r * (1 - y / h), W = 3.3;
    e.plano.setAttribute("d", caminho([P3(c, [-W, y, -W * 0.8]), P3(c, [W, y, -W * 0.8]), P3(c, [W, y, W * 0.8]), P3(c, [-W, y, W * 0.8])], true));
    e.sec.setAttribute("d", caminho(anel(c, rs, y), true));
  }, 1.75);

  /* 3. cn-planifica: a borda da base (2πr) se desenrola no arco do setor de raio g; o setor de 216° se abre. */
  laco("cn-planifica", function (box) {
    var svg = tela(box, 900, 480), e = {};
    e.corpo = el("path", { fill: COR.clara }, svg);
    e.tras = traco(svg, COR.contorno, 3, "9 8"); e.frente = traco(svg, COR.contorno, 5);
    e.g1 = traco(svg, COR.contorno, 5); e.g2 = traco(svg, COR.contorno, 5);
    e.borda = traco(svg, COR.amarelo, 9);
    e.gm = traco(svg, COR.vermelho, 5);
    txt(svg, 200, 470, "r = 3, h = 4, g = 5", { "font-size": "26", fill: COR.cinza, "text-anchor": "middle" });
    e.setor = el("path", { fill: COR.clara, stroke: COR.contorno, "stroke-width": "4", "stroke-linejoin": "round" }, svg);
    e.arco = traco(svg, COR.amarelo, 9);
    e.raio = traco(svg, COR.vermelho, 5);
    e.ang = traco(svg, COR.roxo, 3);
    e.tg = txt(svg, 0, 0, "g = 5", { "font-size": "28", fill: COR.vermelho });
    e.tarc = txt(svg, 650, 380, "arco = 2πr = 6π", { "font-size": "28", fill: COR.ouro, "text-anchor": "middle" });
    e.tth = txt(svg, 0, 0, "", { "font-size": "28", fill: COR.roxo, "text-anchor": "middle" });
    return e;
  }, function (e, t) {
    var r = 3, h = 4, g = 5, c = cam(200, 400, 50, 16, 0), K = cone(c, r, h, 0, 1);
    e.corpo.setAttribute("d", K.corpo); e.frente.setAttribute("d", K.frente); e.tras.setAttribute("d", K.tras);
    e.g1.setAttribute("d", K.g1); e.g2.setAttribute("d", K.g2);
    var p = faixa(t, 0.6, 5);
    var B = P3(c, [r * Math.cos(55 * RAD), 0, r * Math.sin(55 * RAD)]);
    e.gm.setAttribute("d", caminho([K.V, B]));
    e.borda.setAttribute("d", caminho(anel(c, r, 0, 55, 55 + 360 * p, 90)));
    /* setor: centro C, raio g·s2, simétrico em torno da vertical, abrindo para baixo */
    var C = [650, 120], R = g * 40, th = 216 * p, ini = 90 - th / 2, pts = [C];
    for (var i = 0; i <= 80; i++) { var a = (ini + th * i / 80) * RAD; pts.push([C[0] + R * Math.cos(a), C[1] + R * Math.sin(a)]); }
    e.setor.setAttribute("d", p > 0.002 ? caminho(pts, true) : "");
    e.arco.setAttribute("d", p > 0.002 ? caminho(pts.slice(1)) : "");
    var a0 = ini * RAD;
    e.raio.setAttribute("d", caminho([C, [C[0] + R * Math.cos(a0), C[1] + R * Math.sin(a0)]]));
    pos(e.tg, C[0] + R * 0.55 * Math.cos(a0) - 10, C[1] + R * 0.55 * Math.sin(a0) + 40);
    var ap = []; for (var j = 0; j <= 40; j++) { var b = (ini + th * j / 40) * RAD; ap.push([C[0] + 46 * Math.cos(b), C[1] + 46 * Math.sin(b)]); }
    e.ang.setAttribute("d", p > 0.002 ? caminho(ap) : "");
    muda(e.tth, "θ = " + Math.round(216 * p) + "°"); pos(e.tth, C[0], C[1] + 86);
    e.tarc.setAttribute("opacity", faixa(t, 4.4, 5.2));
  }, 6);

  /* 4. cn-terco: uma casquinha cheia é despejada três vezes no copo cilíndrico de mesma base e altura; depois o copo esvazia. */
  laco("cn-terco", function (box) {
    var svg = tela(box, 820, 480), e = {};
    e.cAgua = el("path", { fill: COR.agua, "fill-opacity": ".85" }, svg);
    e.cSup = el("path", { fill: COR.aguaC, stroke: COR.d, "stroke-width": "2" }, svg);
    e.cg1 = traco(svg, COR.contorno, 5); e.cg2 = traco(svg, COR.contorno, 5); e.cb = traco(svg, COR.contorno, 5);
    e.yAgua = el("path", { fill: COR.agua, "fill-opacity": ".85" }, svg);
    e.ySup = el("path", { fill: COR.aguaC, stroke: COR.d, "stroke-width": "2" }, svg);
    e.ytras = traco(svg, COR.contorno, 3, "9 8"); e.yfr = traco(svg, COR.contorno, 5);
    e.yl1 = traco(svg, COR.contorno, 5); e.yl2 = traco(svg, COR.contorno, 5); e.ytopo = traco(svg, COR.contorno, 5);
    e.marcas = traco(svg, COR.vermelho, 3, "8 6");
    e.cont = txt(svg, 590, 472, "", { "font-size": "26", fill: COR.titulo, "text-anchor": "middle" });
    txt(svg, 200, 470, "mesma base, mesma altura", { "font-size": "24", fill: COR.cinza, "text-anchor": "middle" });
    return e;
  }, function (e, t) {
    var r = 1.7, h = 3.6, s = 80;
    var c1 = cam(200, 392, s, 16, 0), c2 = cam(590, 392, s, 16, 0);
    var T = 9.6; t = t % T;
    /* fases: três despejos de 2,3 s, espera e esvaziamento suave */
    var k = Math.min(3, Math.floor(t / 2.3)), dentro = t < 6.9 ? (t - k * 2.3) / 2.3 : 1;
    var nivelCone, nivelCil;
    if (t < 6.9) { var q = suave((dentro - 0.15) / 0.7); nivelCone = 1 - q; nivelCil = (k + q) / 3; }
    else if (t < 8.4) { nivelCone = 0; nivelCil = 1; }
    else { nivelCone = 0; nivelCil = 1 - suave((t - 8.4) / 1.1); }
    if (t > 9.5) nivelCone = 0;
    if (t >= 8.4) nivelCone = suave((t - 8.6) / 0.9);
    /* casquinha: vértice para baixo, borda na altura h */
    var K = cone(c1, r, h, h, -1);
    e.cg1.setAttribute("d", K.g1); e.cg2.setAttribute("d", K.g2); e.cb.setAttribute("d", K.borda);
    var L = h * Math.cbrt(Math.max(nivelCone, 0)); /* volume ∝ L³ */
    if (L > 0.02) {
      var W = cone(c1, r * L / h, L, L, -1);
      e.cAgua.setAttribute("d", W.corpo); e.cSup.setAttribute("d", W.borda);
    } else { e.cAgua.setAttribute("d", ""); e.cSup.setAttribute("d", ""); }
    /* copo cilíndrico */
    var Y = cilindro(c2, r, 0, h);
    e.ytras.setAttribute("d", Y.tras); e.yfr.setAttribute("d", Y.frente); e.yl1.setAttribute("d", Y.l1); e.yl2.setAttribute("d", Y.l2); e.ytopo.setAttribute("d", Y.topo);
    var hy = h * nivelCil;
    if (hy > 0.02) { var Wc = cilindro(c2, r * 0.985, 0, hy); e.yAgua.setAttribute("d", Wc.corpo); e.ySup.setAttribute("d", Wc.topo); }
    else { e.yAgua.setAttribute("d", ""); e.ySup.setAttribute("d", ""); }
    var m = "";
    for (var i = 1; i <= 2; i++) { var a = P3(c2, [-r, h * i / 3, 0]), b = P3(c2, [r, h * i / 3, 0]); m += " M" + (a[0] + 6) + " " + a[1] + " L" + (b[0] - 6) + " " + b[1]; }
    e.marcas.setAttribute("d", m);
    var n = t < 6.9 ? k + (dentro > 0.85 ? 1 : 0) : 3;
    muda(e.cont, t >= 8.4 ? "3 casquinhas = 1 copo" : (n === 0 ? "" : n + (n === 1 ? " casquinha" : " casquinhas")));
  }, 7.6);

})();
