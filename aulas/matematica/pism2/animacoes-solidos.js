/* Animações de Sólidos inscritos e circunscritos do PISM II (Matemática). Prefixo sl-. Mesmo ajudante 3D de animacoes-cone.js.
   Regra: só se movem na tela aberta e depois que a figura aparece; ao sair da tela, o motor chama zera.
   Com prefers-reduced-motion, cada figura fica parada no quadro que mostra o conteúdo.
   sl-inscritos (esfera no cubo, cilindro no cubo e cone no cilindro, revezando devagar); sl-casquinha (a meia bola encaixa na casquinha);
   sl-furo (a broca atravessa o cubo e deixa o furo); sl-nivel (a bola afunda e o nível sobe 1 cm);
   sl-silo (o telhado cônico desce e acendem só as superfícies expostas). */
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

  /* Cubo de aresta 2a centrado em [0, yc, 0]: arestas da frente e de trás (as que chegam ao vértice escondido). */
  function cubo(c, a, yc) {
    var V = [], k = 0;
    for (var i = 0; i < 8; i++) V.push(P3(c, [(i & 1 ? a : -a), yc + (i & 2 ? a : -a), (i & 4 ? a : -a)]));
    var esc = 0; for (k = 1; k < 8; k++) if (V[k][2] < V[esc][2]) esc = k;
    var fr = "", tr = "";
    for (i = 0; i < 8; i++) for (var b = 1; b < 8; b <<= 1) {
      var j = i ^ b; if (j < i) continue;
      var seg = " M" + V[i][0].toFixed(1) + " " + V[i][1].toFixed(1) + " L" + V[j][0].toFixed(1) + " " + V[j][1].toFixed(1);
      if (i === esc || j === esc) tr += seg; else fr += seg;
    }
    /* contorno (hexágono) para pintar o fundo: fecho convexo dos 8 vértices */
    var pts = V.map(function (p) { return [p[0], p[1]]; }).sort(function (p, q) { return p[0] - q[0] || p[1] - q[1]; });
    function cr(o, a2, b2) { return (a2[0] - o[0]) * (b2[1] - o[1]) - (a2[1] - o[1]) * (b2[0] - o[0]); }
    var lo = [], up = [];
    pts.forEach(function (p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); });
    pts.slice().reverse().forEach(function (p) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); });
    return { frente: fr, tras: tr, casca: caminho(lo.slice(0, -1).concat(up.slice(0, -1)), true) };
  }
  function grupoCubo(svg) {
    return { casca: el("path", { fill: COR.lilas, "fill-opacity": ".55" }, svg), tras: traco(svg, COR.contorno, 3, "9 8") };
  }

  /* 1. sl-inscritos: três cenas que se revezam devagar: esfera inscrita no cubo, cilindro inscrito no cubo, cone inscrito no cilindro. */
  laco("sl-inscritos", function (box) {
    var svg = tela(box, 600, 500), e = { cenas: [] };
    var c = cam(300, 250, 72, 20, 28);
    for (var k = 0; k < 3; k++) {
      var g = el("g", { opacity: 0 }, svg), a = 2.2, C;
      if (k < 2) {
        C = cubo(c, a, 0);
        el("path", { d: C.casca, fill: COR.lilas, "fill-opacity": ".5" }, g);
        el("path", { d: C.tras, fill: "none", stroke: COR.contorno, "stroke-width": "3", "stroke-dasharray": "9 8" }, g);
      }
      if (k === 0) {
        var O = P3(c, [0, 0, 0]);
        el("circle", { cx: O[0], cy: O[1], r: c.s * a, fill: COR.amarelo, "fill-opacity": ".55", stroke: COR.ouro, "stroke-width": "4" }, g);
        var q = divide(anel(c, a, 0), O[2]);
        el("path", { d: q.tras, fill: "none", stroke: COR.ouro, "stroke-width": "2.5", "stroke-dasharray": "7 6" }, g);
        el("path", { d: q.frente, fill: "none", stroke: COR.ouro, "stroke-width": "3" }, g);
      } else if (k === 1) {
        var Y = cilindro(c, a, -a, a);
        el("path", { d: Y.corpo, fill: COR.amarelo, "fill-opacity": ".5" }, g);
        el("path", { d: Y.topo, fill: COR.amarelo, "fill-opacity": ".35", stroke: COR.ouro, "stroke-width": "4" }, g);
        el("path", { d: Y.tras, fill: "none", stroke: COR.ouro, "stroke-width": "3", "stroke-dasharray": "7 6" }, g);
        el("path", { d: Y.frente + " " + Y.l1 + " " + Y.l2, fill: "none", stroke: COR.ouro, "stroke-width": "4" }, g);
      } else {
        var Z = cilindro(c, a, -a, a), K = cone(c, a, 2 * a, -a, 1);
        el("path", { d: Z.corpo, fill: COR.lilas, "fill-opacity": ".55" }, g);
        el("path", { d: Z.tras, fill: "none", stroke: COR.contorno, "stroke-width": "3", "stroke-dasharray": "9 8" }, g);
        el("path", { d: K.corpo, fill: COR.amarelo, "fill-opacity": ".6" }, g);
        el("path", { d: K.g1 + " " + K.g2, fill: "none", stroke: COR.ouro, "stroke-width": "4" }, g);
        el("path", { d: Z.frente + " " + Z.l1 + " " + Z.l2 + " " + Z.topo, fill: "none", stroke: COR.contorno, "stroke-width": "5" }, g);
      }
      if (k < 2) el("path", { d: C.frente, fill: "none", stroke: COR.contorno, "stroke-width": "5", "stroke-linejoin": "round" }, g);
      txt(g, 300, 488, ["esfera inscrita no cubo", "cilindro inscrito no cubo", "cone inscrito no cilindro"][k], { "font-size": "28", fill: COR.titulo, "text-anchor": "middle" });
      e.cenas.push(g);
    }
    return e;
  }, function (e, t) {
    var T = 18, u = t % T;
    for (var k = 0; k < 3; k++) {
      var ini = k * 6, op = faixa(u, ini - 0.8, ini) * (1 - faixa(u, ini + 5.2, ini + 6));
      if (k === 0) op = Math.max(op, faixa(u, T - 0.8, T)); /* a última cena passa a vez para a primeira, sem piscar */
      e.cenas[k].setAttribute("opacity", op);
    }
  }, 3);

  /* 2. sl-casquinha: a meia bola de sorvete desce e encaixa na casquinha cheia: 30π + 18π = 48π. */
  laco("sl-casquinha", function (box) {
    var svg = tela(box, 520, 520), e = {};
    e.cone = el("path", { fill: COR.creme, stroke: "none" }, svg);
    e.g = traco(svg, COR.ouro, 5); e.bordaT = traco(svg, COR.ouro, 3, "8 6");
    e.bola = el("path", { fill: COR.rosaC, stroke: COR.vermelho, "stroke-width": "4", "stroke-linejoin": "round" }, svg);
    e.bordaF = traco(svg, COR.vermelho, 4);
    e.t1 = txt(svg, 440, 360, "cone: 30π", { "font-size": "26", fill: COR.ouro, "text-anchor": "middle" });
    e.t2 = txt(svg, 440, 110, "meia bola: 18π", { "font-size": "26", fill: COR.vermelho, "text-anchor": "middle" });
    e.t3 = txt(svg, 260, 510, "total: 48π ≈ 144 cm³", { "font-size": "28", fill: COR.titulo, "text-anchor": "middle" });
    return e;
  }, function (e, t) {
    var r = 3, h = 10, c = cam(220, 470, 33, 16, 0);
    var K = cone(c, r, h, h, -1);
    e.cone.setAttribute("d", K.corpo); e.g.setAttribute("d", K.g1 + " " + K.g2);
    var desce = 4.5 * (1 - faixa(t, 0.6, 2.6)), yb = h + desce;
    /* meia esfera: semicírculo de cima + metade da frente da elipse */
    var O = P3(c, [0, yb, 0]), E = elipse(c, r, yb), R = c.s * r, pts = [];
    for (var i = 0; i <= 60; i++) { var a = PI + PI * i / 60; pts.push([O[0] + R * Math.cos(a), O[1] + R * Math.sin(a)]); }
    pts = pts.concat(arcoElipse(E, 0, PI).reverse().slice(1));
    e.bola.setAttribute("d", caminho(pts, true));
    e.bordaF.setAttribute("d", caminho(arcoElipse(E, 0, PI)));
    var Eb = elipse(c, r, h);
    e.bordaT.setAttribute("d", caminho(arcoElipse(Eb, PI, 2 * PI)));
    e.bordaT.setAttribute("opacity", 1 - faixa(t, 2.2, 2.6));
    e.t1.setAttribute("opacity", faixa(t, 2.8, 3.3)); e.t2.setAttribute("opacity", faixa(t, 3.3, 3.8)); e.t3.setAttribute("opacity", faixa(t, 4, 4.6));
  }, 5);

  /* 3. sl-furo: a broca cilíndrica atravessa o cubo de cima a baixo e sai, deixando o furo: 1000 − 40π. */
  laco("sl-furo", function (box) {
    var svg = tela(box, 560, 540), e = {};
    var c = cam(280, 290, 30, 22, 30);
    var C = cubo(c, 5, 0);
    e.casca = el("path", { d: C.casca, fill: COR.creme }, svg);
    e.tras = el("path", { d: C.tras, fill: "none", stroke: COR.contorno, "stroke-width": "3", "stroke-dasharray": "9 8" }, svg);
    var Fb = elipse(c, 2, -5), Ft = elipse(c, 2, 5);
    e.furoB = el("path", { d: caminho(arcoElipse(Fb, 0, 2 * PI), true), fill: "none", stroke: COR.cinza, "stroke-width": "2.5", "stroke-dasharray": "7 6" }, svg);
    e.furoL = el("path", { d: "M" + (Ft.X - Ft.rx) + " " + Ft.Y + " L" + (Fb.X - Fb.rx) + " " + Fb.Y + " M" + (Ft.X + Ft.rx) + " " + Ft.Y + " L" + (Fb.X + Fb.rx) + " " + Fb.Y, fill: "none", stroke: COR.cinza, "stroke-width": "2.5", "stroke-dasharray": "7 6" }, svg);
    e.broca = el("path", { fill: COR.media, stroke: COR.d, "stroke-width": "3" }, svg);
    e.brocaT = el("path", { fill: COR.clara, stroke: COR.d, "stroke-width": "3" }, svg);
    e.frente = el("path", { d: C.frente, fill: "none", stroke: COR.contorno, "stroke-width": "5", "stroke-linejoin": "round" }, svg);
    e.buraco = el("path", { d: caminho(arcoElipse(Ft, 0, 2 * PI), true), fill: COR.carvao, "fill-opacity": ".75", stroke: COR.contorno, "stroke-width": "3" }, svg);
    e.t = txt(svg, 280, 530, "1000 − 40π ≈ 880 cm³", { "font-size": "28", fill: COR.titulo, "text-anchor": "middle" });
    return e;
  }, function (e, t) {
    var c = cam(280, 290, 30, 22, 30);
    var p = faixa(t, 0.5, 3.5), sai = faixa(t, 3.8, 4.8);
    /* a broca tem 10 de comprimento; desce até ocupar o furo (do topo 5 à base −5) e depois some */
    var topo = 15 - 10 * p, base = topo - 10;
    var Y = cilindro(c, 2, base, topo);
    e.broca.setAttribute("d", Y.corpo); e.brocaT.setAttribute("d", Y.topo);
    e.broca.setAttribute("opacity", 0.8 * (1 - sai)); e.brocaT.setAttribute("opacity", 0.8 * (1 - sai));
    e.buraco.setAttribute("opacity", sai); e.furoB.setAttribute("opacity", sai); e.furoL.setAttribute("opacity", sai);
    e.t.setAttribute("opacity", faixa(t, 4.6, 5.2));
  }, 5.5);

  /* 4. sl-nivel: a bola de raio 3 afunda no copo de raio 6 e o nível da água sobe 1 cm. */
  laco("sl-nivel", function (box) {
    var svg = tela(box, 560, 540), e = {};
    e.agua = el("path", { fill: COR.agua, "fill-opacity": ".7" }, svg);
    e.bola = el("circle", { fill: COR.amarelo, stroke: COR.ouro, "stroke-width": "4" }, svg);
    e.sup = el("path", { fill: COR.aguaC, "fill-opacity": ".8", stroke: COR.d, "stroke-width": "2.5" }, svg);
    e.tras = traco(svg, COR.contorno, 3, "9 8"); e.fr = traco(svg, COR.contorno, 5);
    e.l1 = traco(svg, COR.contorno, 5); e.l2 = traco(svg, COR.contorno, 5); e.topo = traco(svg, COR.contorno, 5);
    e.marca = traco(svg, COR.vermelho, 3, "8 6"); e.seta = traco(svg, COR.vermelho, 4);
    e.th = txt(svg, 0, 0, "h = 1 cm", { "font-size": "28", fill: COR.vermelho });
    return e;
  }, function (e, t) {
    var c = cam(250, 470, 26, 16, 0), r = 6, H = 14, n0 = 7;
    var cai = faixa(t, 0.5, 2.0), sobe = faixa(t, 1.6, 3.0);
    var yb = 17.5 - (17.5 - 3.4) * cai, nivel = n0 + sobe;
    var Y = cilindro(c, r, 0, H);
    e.tras.setAttribute("d", Y.tras); e.fr.setAttribute("d", Y.frente); e.l1.setAttribute("d", Y.l1); e.l2.setAttribute("d", Y.l2); e.topo.setAttribute("d", Y.topo);
    var W = cilindro(c, r * 0.985, 0, nivel);
    e.agua.setAttribute("d", W.corpo); e.sup.setAttribute("d", W.topo);
    var B = P3(c, [0, yb, 0]); e.bola.setAttribute("cx", B[0]); e.bola.setAttribute("cy", B[1]); e.bola.setAttribute("r", c.s * 3);
    e.bola.setAttribute("fill-opacity", yb < nivel + 3 ? ".75" : "1");
    var m0 = P3(c, [r, n0, 0]), m1 = P3(c, [r, nivel, 0]);
    e.marca.setAttribute("d", "M" + (m0[0] + 8) + " " + m0[1] + " L" + (m0[0] + 70) + " " + m0[1]);
    e.seta.setAttribute("d", sobe > 0.05 ? "M" + (m0[0] + 50) + " " + m0[1] + " L" + (m1[0] + 50) + " " + m1[1] + " M" + (m1[0] + 42) + " " + (m1[1] + 9) + " L" + (m1[0] + 50) + " " + m1[1] + " L" + (m1[0] + 58) + " " + (m1[1] + 9) : "");
    pos(e.th, m0[0] + 66, m0[1] - 2); e.th.setAttribute("opacity", faixa(t, 2.8, 3.3));
  }, 3.6);

  /* 5. sl-silo: o telhado cônico desce sobre o cilindro; acendem só as superfícies expostas (lateral do cilindro e do cone). */
  laco("sl-silo", function (box) {
    var svg = tela(box, 560, 540), e = {};
    e.cil = el("path", { fill: COR.clara }, svg);
    e.cTras = traco(svg, COR.contorno, 3, "9 8");
    e.tampa = el("path", { fill: COR.lilas, stroke: COR.contorno, "stroke-width": "3" }, svg);
    e.cone = el("path", { fill: COR.creme }, svg);
    e.kTras = traco(svg, COR.contorno, 3, "9 8");
    e.cFr = traco(svg, COR.contorno, 5); e.cl = traco(svg, COR.contorno, 5);
    e.kFr = traco(svg, COR.contorno, 5); e.kg = traco(svg, COR.contorno, 5);
    e.t1 = txt(svg, 470, 380, "60π", { "font-size": "30", fill: COR.d, "text-anchor": "middle" });
    e.t2 = txt(svg, 470, 120, "15π", { "font-size": "30", fill: COR.ouro, "text-anchor": "middle" });
    e.t3 = txt(svg, 270, 530, "pintar: 60π + 15π = 75π ≈ 225 m²", { "font-size": "26", fill: COR.titulo, "text-anchor": "middle" });
    return e;
  }, function (e, t) {
    var c = cam(270, 480, 26, 16, 0), r = 3, H = 10, hc = 4;
    var desce = 6 * (1 - faixa(t, 0.4, 2.2)), acende = faixa(t, 2.6, 3.6);
    var Y = cilindro(c, r, 0, H), K = cone(c, r, hc, H + desce, 1);
    e.cil.setAttribute("d", Y.corpo); e.cTras.setAttribute("d", Y.tras);
    e.cil.setAttribute("fill", acende > 0.5 ? COR.media : COR.clara);
    e.tampa.setAttribute("d", Y.topo); e.tampa.setAttribute("opacity", 1 - faixa(t, 1.8, 2.4));
    e.cone.setAttribute("d", K.corpo); e.cone.setAttribute("fill", acende > 0.5 ? COR.amarelo : COR.creme);
    e.kTras.setAttribute("d", desce > 0.2 ? K.tras : ""); e.kFr.setAttribute("d", K.frente);
    e.cFr.setAttribute("d", Y.frente); e.cl.setAttribute("d", Y.l1 + " " + Y.l2);
    e.kg.setAttribute("d", K.g1 + " " + K.g2);
    e.t1.setAttribute("opacity", acende); e.t2.setAttribute("opacity", acende); e.t3.setAttribute("opacity", faixa(t, 3.8, 4.4));
  }, 4.6);

})();
