/* Animações de Geometria de posição do PISM II (Matemática), prefixo gp2-.
   Mesma fábrica "laco" de animacoes-leis.js. Regra: só se movem na tela aberta e depois que a figura aparece
   (data-anima-passo); ao sair da tela, o motor chama zera. Com prefers-reduced-motion, cada figura fica parada
   no quadro que mostra o conteúdo.
   Ajudante 3D (solido3d): vértices e faces de um poliedro convexo, rotação lenta em torno do eixo vertical,
   inclinação fixa para ver de cima; faces da frente pintadas, arestas da frente cheias e as de trás tracejadas.
   Ajudante de dobradura (dobra3d): as faces de uma planificação, cada uma presa à mãe por uma aresta (dobradiça);
   em s = 0 tudo está no plano, em s = 1 o sólido está fechado.
   - gp2-poliedros: dado de 20 faces (icosaedro), octaedro e tetraedro girando devagar, com o nome de cada um.
   - gp2-convexo: prisma convexo e prisma em L (não convexo) girando; o plano de uma face do L corta o sólido.
   - gp2-cubo: a planificação em cruz se dobra e fecha o cubo; depois se abre de novo.
   - gp2-planificacoes: prisma triangular e pirâmide quadrangular se fechando a partir das planificações.
   - gp2-dado: a cruz do dado; os pares de faces opostas (2 e 5, 3 e 4, 1 e 6) se acendem, separados por uma face.
   - gp2-cilindro: a borda da base, 2πr, vira o lado do retângulo da lateral.
   - gp2-cone: a borda da base, 2πr, vira o arco do setor de raio g.
   - gp2-euler: o prisma pentagonal gira e são contados os vértices (10), as arestas (15) e as faces (7): 10 − 15 + 7 = 2. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#2F6BFF", forte: "#1E4FD8", clara: "#E8F0FF", media: "#CFE0FF", roxo: "#6551D1", titulo: "#3F2FA0",
              lilas: "#F1EEFD", linha: "#BFB6E6", amarelo: "#FFD10C", ouro: "#C9A400", creme: "#FFF4C2", carvao: "#292B2C",
              cinza: "#5E5A70", vermelho: "#C2384F", verde: "#1F9D62", verdeC: "#D9F2E3", rosaC: "#F9DDE3", contorno: "#0A1F52" };
  var PI = Math.PI;

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": "800", "font-size": "28", fill: COR.titulo, "text-anchor": "middle" }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function reduz() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function suave(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function tela(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE, "aria-hidden": "true" }, box);
  }
  function caminho(pts, fecha) {
    return "M" + pts.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" L") + (fecha === false ? "" : " Z");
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

  /* ---------- 3D ---------- */
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function cruz(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function esc(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function centro(ps) { var c = [0, 0, 0]; ps.forEach(function (p) { c[0] += p[0]; c[1] += p[1]; c[2] += p[2]; }); return [c[0] / ps.length, c[1] / ps.length, c[2] / ps.length]; }
  /* Vista: gira "giro" em torno do eixo vertical (y) e inclina "inc" (vê de cima). Tela: x para a direita, y para cima, z para quem olha. */
  function vista(p, giro, inc) {
    var c = Math.cos(giro), s = Math.sin(giro);
    var x = c * p[0] + s * p[2], z = -s * p[0] + c * p[2], y = p[1];
    var ci = Math.cos(inc), si = Math.sin(inc);
    return [x, ci * y - si * z, si * y + ci * z];
  }
  function arestasDe(faces) {
    var mapa = {}, lista = [];
    faces.forEach(function (f, i) {
      f.forEach(function (a, k) {
        var b = f[(k + 1) % f.length], ch = Math.min(a, b) + "-" + Math.max(a, b);
        if (!mapa[ch]) { mapa[ch] = { a: a, b: b, f: [] }; lista.push(mapa[ch]); }
        mapa[ch].f.push(i);
      });
    });
    return lista;
  }
  /* Faces de um deltaedro (tetraedro, octaedro, icosaedro): trios de vértices a uma aresta de distância um do outro. */
  function facesTriangulares(V) {
    var n = V.length, dist = function (i, j) { var d = sub(V[i], V[j]); return Math.sqrt(esc(d, d)); }, m = 1e9, F = [];
    for (var i = 0; i < n; i++) for (var j = i + 1; j < n; j++) m = Math.min(m, dist(i, j));
    var ok = function (i, j) { return Math.abs(dist(i, j) - m) < 1e-6; };
    for (i = 0; i < n; i++) for (j = i + 1; j < n; j++) for (var k = j + 1; k < n; k++) if (ok(i, j) && ok(j, k) && ok(i, k)) F.push([i, j, k]);
    return F;
  }
  var PHI = (1 + Math.sqrt(5)) / 2;
  var SOLIDOS = {
    tetra: function () { var V = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]]; return { V: V, F: facesTriangulares(V) }; },
    octa: function () { var V = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]; return { V: V, F: facesTriangulares(V) }; },
    icosa: function () {
      var V = [];
      [-1, 1].forEach(function (a) { [-PHI, PHI].forEach(function (b) { V.push([0, a, b]); V.push([a, b, 0]); V.push([b, 0, a]); }); });
      V = V.map(function (p) { return [p[0] / PHI, p[1] / PHI, p[2] / PHI]; });
      return { V: V, F: facesTriangulares(V) };
    },
    /* prisma reto de base regular com n lados, raio r e altura h; desloc empurra a base de cima (prisma oblíquo) */
    prisma: function (n, r, h, desloc, fase) {
      var V = [], F = [], i, base = [], topo = [], lat;
      fase = fase === undefined ? PI / 2 : fase;
      for (i = 0; i < n; i++) { var a = fase + 2 * PI * i / n; V.push([r * Math.cos(a), -h / 2, r * Math.sin(a)]); }
      for (i = 0; i < n; i++) { var p = V[i]; V.push([p[0] + (desloc || 0), h / 2, p[2]]); }
      for (i = 0; i < n; i++) { base.push(i); topo.push(n + i); lat = [i, (i + 1) % n, n + (i + 1) % n, n + i]; F.push(lat); }
      F.push(base); F.push(topo);
      return { V: V, F: F };
    }
  };
  /* Solido convexo: polígonos das faces e linhas das arestas, redesenhados a cada quadro. */
  function solido3d(svg, S, op) {
    op = op || {};
    var g = el("g", {}, svg), gF = el("g", {}, g), gA = el("g", {}, g), c = centro(S.V);
    var normais = S.F.map(function (f) {
      var p = f.map(function (i) { return S.V[i]; }), n = cruz(sub(p[1], p[0]), sub(p[2], p[0]));
      if (esc(n, sub(centro(p), c)) < 0) n = [-n[0], -n[1], -n[2]];
      return n;
    });
    var A = arestasDe(S.F);
    var polis = S.F.map(function () { return el("path", { fill: op.fill || COR.clara, "fill-opacity": op.opac || 0.9, stroke: "none" }, gF); });
    var linhas = A.map(function () { return el("line", { stroke: op.cor || COR.contorno, "stroke-width": op.larg || 4, "stroke-linecap": "round" }, gA); });
    return {
      g: g, A: A, polis: polis, linhas: linhas, S: S,
      desenha: function (giro, inc, k, cx, cy, extra) {
        var P = S.V.map(function (p) { return vista(p, giro, inc); });
        var vis = normais.map(function (n) { return vista(n, giro, inc)[2] > 1e-9; });
        this.P = P.map(function (p) { return [cx + k * p[0], cy - k * p[1], p[2]]; });
        var T = this.P;
        S.F.forEach(function (f, i) {
          polis[i].setAttribute("d", caminho(f.map(function (j) { return T[j]; })));
          polis[i].setAttribute("visibility", vis[i] ? "visible" : "hidden");
        });
        A.forEach(function (a, i) {
          var frente = a.f.some(function (fi) { return vis[fi]; }), L = linhas[i];
          L.setAttribute("x1", T[a.a][0].toFixed(1)); L.setAttribute("y1", T[a.a][1].toFixed(1));
          L.setAttribute("x2", T[a.b][0].toFixed(1)); L.setAttribute("y2", T[a.b][1].toFixed(1));
          L.setAttribute("stroke-dasharray", frente ? "none" : "9 9");
          L.setAttribute("stroke-opacity", frente ? 1 : 0.55);
        });
        this.vis = vis;
        if (extra) extra(T, vis);
      }
    };
  }
  /* Dobradura: faces = [{pts: [[x, y], ...], pai, eixo: [i, j] (índices dos pontos da face que formam a dobradiça), ang (graus), cor}].
     Os pontos estão no plano da planificação (y para baixo, em unidades). O sólido se fecha para cima. */
  function giraEixo(p, A, u, a) {
    var v = sub(p, A), c = Math.cos(a), s = Math.sin(a), d = esc(u, v), w = cruz(u, v);
    return [A[0] + v[0] * c + w[0] * s + u[0] * d * (1 - c), A[1] + v[1] * c + w[1] * s + u[1] * d * (1 - c), A[2] + v[2] * c + w[2] * s + u[2] * d * (1 - c)];
  }
  function dobra3d(svg, faces, op) {
    op = op || {};
    var g = el("g", {}, svg);
    faces.forEach(function (f) {
      f.P = f.pts.map(function (p) { return [p[0], p[1], 0]; });
      if (f.pai >= 0) {
        var A = f.P[f.eixo[0]], B = f.P[f.eixo[1]], u = sub(B, A), n = Math.sqrt(esc(u, u));
        f.A = A; f.u = [u[0] / n, u[1] / n, u[2] / n];
        var c = centro(f.P), teste = giraEixo(c, f.A, f.u, 0.3);
        f.sinal = teste[2] > 0 ? 1 : -1;
      }
      f.el = el("path", { fill: f.cor || COR.clara, "fill-opacity": op.opac || 0.92, stroke: op.cor || COR.contorno, "stroke-width": op.larg || 4, "stroke-linejoin": "round" }, g);
      if (f.rot) { f.tx = txt(g, 0, 0, f.rot, { "font-size": op.fs || 34, fill: COR.contorno }); }
    });
    var todos = [];
    faces.forEach(function (f) { f.P.forEach(function (p) { todos.push(p); }); });
    var c0 = centro(todos);
    return {
      desenha: function (s, giro, inc, k, cx, cy) {
        var lista = faces.map(function (f, i) {
          var q = f.P.map(function (p) {
            var r = p, j = i;
            while (faces[j].pai >= 0) { var F = faces[j]; r = giraEixo(r, F.A, F.u, F.sinal * F.ang * PI / 180 * s); j = F.pai; }
            /* plano da planificação vira o chão: (x, y, z) -> (x, z, y) no mundo */
            return vista([r[0] - c0[0], r[2] - (op.altura || 0) * s, r[1] - c0[1]], giro, inc);
          });
          var cz = q.reduce(function (m, p) { return m + p[2]; }, 0) / q.length;
          return { f: f, q: q, z: cz };
        });
        lista.sort(function (a, b) { return a.z - b.z; });
        lista.forEach(function (o) {
          o.f.el.parentNode.appendChild(o.f.el);
          var T = o.q.map(function (p) { return [cx + k * p[0], cy - k * p[1]]; });
          o.f.el.setAttribute("d", caminho(T));
          if (o.f.tx) {
            /* rótulo só do lado que se vê: no plano, o de cima; fechado, o de fora (o sinal da área projetada se inverte) */
            var area = 0; for (var a = 0; a < T.length; a++) { var b = T[(a + 1) % T.length]; area += T[a][0] * b[1] - b[0] * T[a][1]; }
            var lado = area > 0 ? 1 : -1;
            if (o.f.lado0 === undefined && s === 0) o.f.lado0 = lado;
            var l0 = o.f.lado0 === undefined ? -1 : o.f.lado0;
            o.f.tx.setAttribute("opacity", (s < 0.5 ? lado === l0 : lado !== l0) ? 1 : 0);
            o.f.tx.parentNode.appendChild(o.f.tx);
            var m = T.reduce(function (a, p) { return [a[0] + p[0] / T.length, a[1] + p[1] / T.length]; }, [0, 0]);
            o.f.tx.setAttribute("x", m[0].toFixed(1)); o.f.tx.setAttribute("y", (m[1] + 12).toFixed(1));
          }
        });
      }
    };
  }
  function quadrado(x, y) { return [[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]]; }
  /* ida e volta: 0 (plano) por ta s, dobra em td s, fica fechado tf s, abre em td s; ciclo total */
  function vaiVolta(t, ta, td, tf) {
    var T = ta + 2 * td + tf, u = t % T;
    if (u < ta) return 0;
    if (u < ta + td) return suave((u - ta) / td);
    if (u < ta + td + tf) return 1;
    return 1 - suave((u - ta - td - tf) / td);
  }

  /* 1. Poliedros girando */
  laco("gp2-poliedros", function (box) {
    var svg = tela(box, 1000, 420), e = { s: [] };
    [["icosa", "icosaedro", "20 faces", 190], ["octa", "octaedro", "8 faces", 520], ["tetra", "tetraedro", "4 faces", 830]].forEach(function (d) {
      var S = SOLIDOS[d[0]](), o = solido3d(svg, S, { fill: COR.creme, opac: 0.92, larg: 3.5 });
      o.cx = d[3]; o.k = d[0] === "tetra" ? 92 : d[0] === "octa" ? 140 : 128;
      txt(svg, d[3], 375, d[1], { "font-size": 32 });
      txt(svg, d[3], 410, d[2], { "font-size": 24, fill: COR.cinza, "font-weight": "700" });
      e.s.push(o);
    });
    return e;
  }, function (e, t) {
    e.s.forEach(function (o, i) { o.desenha(0.4 + t * 2 * PI / 26 + i * 0.7, 0.42, o.k, o.cx, 175); });
  }, 3);

  /* 2. Convexo e não convexo */
  laco("gp2-convexo", function (box) {
    var svg = tela(box, 900, 440), e = {};
    e.a = solido3d(svg, SOLIDOS.prisma(5, 1, 1.6), { fill: COR.verdeC, opac: 0.9, larg: 3.5 });
    /* prisma em L: base em L no plano xz, altura em y */
    var L = [[-1, -1], [1, -1], [1, -0.2], [-0.2, -0.2], [-0.2, 1], [-1, 1]], V = [], F = [], n = L.length, i;
    for (i = 0; i < n; i++) V.push([L[i][0], -0.6, L[i][1]]);
    for (i = 0; i < n; i++) V.push([L[i][0], 0.6, L[i][1]]);
    for (i = 0; i < n; i++) F.push([i, (i + 1) % n, n + (i + 1) % n, n + i]);
    var b = [], tp = [];
    for (i = 0; i < n; i++) { b.push(i); tp.push(n + i); }
    /* as bases em L não são convexas: divididas em dois retângulos para a visibilidade */
    F.push([0, 1, 2, 3]); F.push([0, 3, 4, 5]); F.push([n, n + 1, n + 2, n + 3]); F.push([n, n + 3, n + 4, n + 5]);
    e.L = { V: V, F: F, borda: [b, tp] };
    e.gL = el("g", {}, svg);
    e.plano = el("path", { fill: COR.vermelho, "fill-opacity": 0.16, stroke: COR.vermelho, "stroke-width": 3, "stroke-dasharray": "10 8" }, e.gL);
    e.faces = F.map(function () { return el("path", { fill: COR.rosaC, "fill-opacity": 0.92, stroke: COR.contorno, "stroke-width": 3.5, "stroke-linejoin": "round" }, e.gL); });
    txt(svg, 220, 420, "convexo", { "font-size": 30, fill: COR.verde });
    txt(svg, 680, 420, "não convexo", { "font-size": 30, fill: COR.vermelho });
    return e;
  }, function (e, t) {
    var giro = 0.5 + t * 2 * PI / 28;
    e.a.desenha(giro, 0.4, 120, 220, 200);
    var k = 130, cx = 680, cy = 205, V = e.L.V, F = e.L.F;
    var P = V.map(function (p) { var q = vista(p, giro + 0.6, 0.4); return [cx + k * q[0], cy - k * q[1], q[2]]; });
    /* painter: faces ordenadas pela profundidade média */
    var ordem = F.map(function (f, i) { return { i: i, z: f.reduce(function (m, j) { return m + P[j][2]; }, 0) / f.length }; }).sort(function (a, b) { return a.z - b.z; });
    ordem.forEach(function (o) { var p = e.faces[o.i]; p.parentNode.appendChild(p); p.setAttribute("d", caminho(F[o.i].map(function (j) { return P[j]; }))); });
    /* plano da face interna do L (x = −0,2, entre z = −0,2 e z = 1), prolongado: corta o sólido */
    var mostra = suave((t % 12 - 4) / 1) * (1 - suave((t % 12 - 10) / 1));
    if (t === 3) mostra = 1;
    var pl = [[-0.2, -0.9, -1.5], [-0.2, -0.9, 1.4], [-0.2, 0.9, 1.4], [-0.2, 0.9, -1.5]].map(function (p) { var q = vista(p, giro + 0.6, 0.4); return [cx + k * q[0], cy - k * q[1]]; });
    e.plano.setAttribute("d", caminho(pl));
    e.plano.parentNode.appendChild(e.plano);
    e.plano.setAttribute("opacity", mostra);
  }, 3);

  /* 3. Cubo: a cruz se dobra */
  function facesCruz(cores, rotulos) {
    /* cruz do dado da apostila: 1 em cima do 3; fileira 2, 3, 5, 4; 6 embaixo do 3 */
    var f = [
      { pts: quadrado(1, 1), pai: -1 },                    /* 0: 3 (fundo) */
      { pts: quadrado(0, 1), pai: 0, eixo: [1, 2] },       /* 1: 2 */
      { pts: quadrado(2, 1), pai: 0, eixo: [3, 0] },       /* 2: 5 */
      { pts: quadrado(3, 1), pai: 2, eixo: [3, 0] },       /* 3: 4 */
      { pts: quadrado(1, 0), pai: 0, eixo: [3, 2] },       /* 4: 1 */
      { pts: quadrado(1, 2), pai: 0, eixo: [0, 1] }        /* 5: 6 */
    ];
    f.forEach(function (x, i) { x.ang = 90; x.cor = cores ? cores[i] : COR.clara; if (rotulos) x.rot = rotulos[i]; });
    return f;
  }
  laco("gp2-cubo", function (box) {
    var svg = tela(box, 820, 470);
    var d = dobra3d(svg, facesCruz([COR.media, COR.clara, COR.clara, COR.creme, COR.clara, COR.clara], ["3", "2", "5", "4", "1", "6"]), { fs: 40 });
    d.desenha(0, 0.5, 0.75, 150, 410, 240);
    return { d: d };
  }, function (e, t) {
    var s = t === 2 ? 0.55 : vaiVolta(t, 1.2, 3, 2.5);
    e.d.desenha(s, 0.5 + t * 2 * PI / 30, 0.75, 150, 410, 240);
  }, 2);

  /* 4. Prisma triangular e pirâmide quadrangular */
  function facesPrismaTri() {
    var h3 = Math.sqrt(3) / 2, L = 1.6;
    /* faixa de 3 retângulos (largura 1, comprimento L) e um triângulo em cada ponta do do meio */
    var f = [
      { pts: [[0, 0], [1, 0], [1, L], [0, L]], pai: -1, cor: COR.media },
      { pts: [[-1, 0], [0, 0], [0, L], [-1, L]], pai: 0, eixo: [1, 2], ang: 120, cor: COR.clara },
      { pts: [[1, 0], [2, 0], [2, L], [1, L]], pai: 0, eixo: [3, 0], ang: 120, cor: COR.clara },
      { pts: [[0, 0], [1, 0], [0.5, -h3]], pai: 0, eixo: [0, 1], ang: 90, cor: COR.creme },
      { pts: [[0, L], [1, L], [0.5, L + h3]], pai: 0, eixo: [0, 1], ang: 90, cor: COR.creme }
    ];
    return f;
  }
  function facesPiramide() {
    var a = 1.6, ap = 1.35; /* aresta da base e apótema da face */
    var dih = Math.acos((a / 2) / ap) * 180 / PI; /* ângulo entre a face lateral e a base */
    var f = [
      { pts: [[0, 0], [a, 0], [a, a], [0, a]], pai: -1, cor: COR.media },
      { pts: [[0, 0], [a, 0], [a / 2, -ap]], pai: 0, eixo: [0, 1], ang: 180 - dih, cor: COR.creme },
      { pts: [[a, 0], [a, a], [a + ap, a / 2]], pai: 0, eixo: [0, 1], ang: 180 - dih, cor: COR.creme },
      { pts: [[a, a], [0, a], [a / 2, a + ap]], pai: 0, eixo: [0, 1], ang: 180 - dih, cor: COR.creme },
      { pts: [[0, a], [0, 0], [-ap, a / 2]], pai: 0, eixo: [0, 1], ang: 180 - dih, cor: COR.creme }
    ];
    return f;
  }
  laco("gp2-planificacoes", function (box) {
    var svg = tela(box, 1000, 460), e = {};
    e.a = dobra3d(svg, facesPrismaTri(), { larg: 3.5 });
    e.b = dobra3d(svg, facesPiramide(), { larg: 3.5 });
    txt(svg, 250, 445, "prisma triangular", { "font-size": 28 });
    txt(svg, 750, 445, "pirâmide quadrangular", { "font-size": 28 });
    return e;
  }, function (e, t) {
    var s = t === 2 ? 0.6 : vaiVolta(t, 1.2, 3, 2.5);
    e.a.desenha(s, 0.6 + t * 2 * PI / 30, 0.8, 120, 250, 220);
    e.b.desenha(s, 0.3 + t * 2 * PI / 30, 0.8, 100, 750, 220);
  }, 2);

  /* 5. O dado: pares de faces opostas */
  laco("gp2-dado", function (box) {
    var svg = tela(box, 640, 500), e = { q: {} }, L = 140, x0 = 30, y0 = 40;
    var pos = { 1: [1, 0], 2: [0, 1], 3: [1, 1], 5: [2, 1], 4: [3, 1], 6: [1, 2] };
    Object.keys(pos).forEach(function (n) {
      var p = pos[n], g = el("g", {}, svg);
      e.q[n] = el("rect", { x: x0 + p[0] * L, y: y0 + p[1] * L, width: L, height: L, fill: COR.clara, stroke: COR.contorno, "stroke-width": 4 }, g);
      txt(g, x0 + p[0] * L + L / 2, y0 + p[1] * L + L / 2 + 16, n, { "font-size": 48, fill: COR.contorno });
    });
    e.leg = txt(svg, 330, 492, "", { "font-size": 30 });
    e.pares = [[2, 5, "2 + 5 = 7"], [3, 4, "3 + 4 = 7"], [1, 6, "1 + 6 = 7"]];
    e.cores = [COR.amarelo, "#9ED8B8", "#F4B6C2"];
    return e;
  }, function (e, t) {
    var u = t % 9, k = Math.min(2, Math.floor(u / 3)), f = suave((u % 3) / 0.6);
    if (t === 8.5) { k = 3; }
    Object.keys(e.q).forEach(function (n) { e.q[n].setAttribute("fill", COR.clara); });
    var acesos = k === 3 ? [0, 1, 2] : [k];
    acesos.forEach(function (j) {
      var p = e.pares[j];
      e.q[p[0]].setAttribute("fill", e.cores[j]); e.q[p[1]].setAttribute("fill", e.cores[j]);
    });
    e.leg.textContent = k === 3 ? "2 + 5, 3 + 4 e 1 + 6: todos dão 7" : e.pares[k][2];
    e.leg.setAttribute("opacity", k === 3 ? 1 : f);
  }, 8.5);

  /* 6 e 7. Cilindro e cone: a borda da base vira a borda da lateral */
  function elipse(cx, cy, rx, ry, a0, a1, n) {
    var pts = [];
    n = n || 60;
    for (var i = 0; i <= n; i++) { var a = a0 + (a1 - a0) * i / n; pts.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]); }
    return pts;
  }
  laco("gp2-cilindro", function (box) {
    var svg = tela(box, 1000, 440), e = {}, r = 80, ry = 26, h = 220, cx = 140, ct = 90;
    /* cilindro */
    el("path", { d: caminho(elipse(cx, ct + h, r, ry, 0, PI).concat(elipse(cx, ct, r, ry, PI, 0)), false) + " Z", fill: COR.clara, stroke: "none" }, svg);
    el("path", { d: caminho(elipse(cx, ct + h, r, ry, PI, 2 * PI), false), fill: "none", stroke: COR.contorno, "stroke-width": 3, "stroke-dasharray": "8 8", "stroke-opacity": 0.6 }, svg);
    el("path", { d: caminho(elipse(cx, ct + h, r, ry, 0, PI), false), fill: "none", stroke: COR.contorno, "stroke-width": 4 }, svg);
    el("path", { d: caminho(elipse(cx, ct, r, ry, 0, 2 * PI)), fill: COR.media, stroke: COR.contorno, "stroke-width": 4 }, svg);
    el("line", { x1: cx - r, y1: ct, x2: cx - r, y2: ct + h, stroke: COR.contorno, "stroke-width": 4 }, svg);
    el("line", { x1: cx + r, y1: ct, x2: cx + r, y2: ct + h, stroke: COR.contorno, "stroke-width": 4 }, svg);
    e.borda = el("path", { d: caminho(elipse(cx, ct, r, ry, PI / 2, PI / 2 + 2 * PI)), fill: "none", stroke: COR.amarelo, "stroke-width": 9, "stroke-linecap": "round" }, svg);
    el("line", { x1: cx, y1: ct, x2: cx + r, y2: ct, stroke: COR.vermelho, "stroke-width": 3 }, svg);
    txt(svg, cx + r / 2, ct - 8, "r", { "font-size": 26, fill: COR.vermelho, "font-style": "italic" });
    txt(svg, cx - r - 22, ct + h / 2 + 8, "h", { "font-size": 28, "font-style": "italic" });
    /* planificação: retângulo 2πr × h e dois círculos */
    var x0 = 360, W = 2 * PI * r * 0.6, rr = r * 0.6, y0 = 120, H = h * 0.82;
    e.ret = el("rect", { x: x0, y: y0, width: W, height: H, fill: COR.clara, stroke: COR.contorno, "stroke-width": 4 }, svg);
    e.topo = el("line", { x1: x0, y1: y0, x2: x0, y2: y0, stroke: COR.amarelo, "stroke-width": 9, "stroke-linecap": "round" }, svg);
    e.c1 = el("circle", { cx: x0 + W / 2, cy: y0 - rr, r: rr, fill: COR.media, stroke: COR.contorno, "stroke-width": 4 }, svg);
    e.c2 = el("circle", { cx: x0 + W / 2, cy: y0 + H + rr, r: rr, fill: COR.media, stroke: COR.contorno, "stroke-width": 4 }, svg);
    e.rot = txt(svg, x0 + W / 2, y0 + H / 2 + 12, "2πr", { "font-size": 34, fill: COR.ouro });
    e.rh = txt(svg, x0 + W + 28, y0 + H / 2 + 10, "h", { "font-size": 30, "font-style": "italic" });
    e.W = W; e.x0 = x0; e.y0 = y0;
    e.L = e.borda.getTotalLength ? null : 0;
    return e;
  }, function (e, t) {
    var u = t === 7 ? 9 : t % 10, p = suave((u - 0.8) / 3), q = suave((u - 4.2) / 0.8);
    var L = e.borda.getTotalLength();
    e.borda.setAttribute("stroke-dasharray", L);
    e.borda.setAttribute("stroke-dashoffset", L * (1 - p));
    e.topo.setAttribute("x2", (e.x0 + e.W * p).toFixed(1));
    e.ret.setAttribute("fill-opacity", 0.25 + 0.75 * q);
    [e.c1, e.c2, e.rot, e.rh].forEach(function (x) { x.setAttribute("opacity", q); });
  }, 7);

  laco("gp2-cone", function (box) {
    var svg = tela(box, 1000, 440), e = {}, r = 80, ry = 26, h = 230, cx = 140, cb = 330;
    var esq = [cx - r, cb], dir = [cx + r, cb], V = [cx, cb - h];
    el("path", { d: "M" + esq[0] + " " + esq[1] + " L" + V[0] + " " + V[1] + " L" + dir[0] + " " + dir[1] + " " + caminho(elipse(cx, cb, r, ry, 0, PI), false).replace("M", "L"), fill: COR.clara, stroke: "none" }, svg);
    el("path", { d: caminho(elipse(cx, cb, r, ry, PI, 2 * PI), false), fill: "none", stroke: COR.contorno, "stroke-width": 3, "stroke-dasharray": "8 8", "stroke-opacity": 0.6 }, svg);
    el("path", { d: caminho(elipse(cx, cb, r, ry, 0, PI), false), fill: "none", stroke: COR.contorno, "stroke-width": 4 }, svg);
    el("path", { d: "M" + esq[0] + " " + esq[1] + " L" + V[0] + " " + V[1] + " L" + dir[0] + " " + dir[1], fill: "none", stroke: COR.contorno, "stroke-width": 4, "stroke-linejoin": "round" }, svg);
    e.borda = el("path", { d: caminho(elipse(cx, cb, r, ry, PI / 2, PI / 2 + 2 * PI)), fill: "none", stroke: COR.amarelo, "stroke-width": 9, "stroke-linecap": "round" }, svg);
    el("line", { x1: cx, y1: cb, x2: cx + r, y2: cb, stroke: COR.vermelho, "stroke-width": 3 }, svg);
    txt(svg, cx + r / 2, cb - 8, "r", { "font-size": 26, fill: COR.vermelho, "font-style": "italic" });
    txt(svg, cx + r / 2 + 30, cb - h / 2, "g", { "font-size": 30, "font-style": "italic" });
    /* setor de raio g = 1,8 r (θ = 200°) e círculo da base */
    var k = 0.62, g = Math.hypot(r, h) * k, rr = r * k, th = 360 * rr / g, O = [600, 90];
    var a0 = PI / 2 - th / 2 * PI / 180, a1 = PI / 2 + th / 2 * PI / 180;
    var arcoPts = []; for (var i = 0; i <= 80; i++) { var a = a0 + (a1 - a0) * i / 80; arcoPts.push([O[0] + g * Math.cos(a), O[1] + g * Math.sin(a)]); }
    e.setor = el("path", { d: "M" + O[0] + " " + O[1] + " " + caminho(arcoPts, false).replace("M", "L") + " Z", fill: COR.clara, stroke: COR.contorno, "stroke-width": 4, "stroke-linejoin": "round" }, svg);
    e.arco = el("path", { d: caminho(arcoPts, false), fill: "none", stroke: COR.amarelo, "stroke-width": 9, "stroke-linecap": "round" }, svg);
    var fim = arcoPts[40];
    e.c = el("circle", { cx: fim[0], cy: fim[1] + rr, r: rr, fill: COR.media, stroke: COR.contorno, "stroke-width": 4 }, svg);
    e.rot = txt(svg, O[0], O[1] + g * 0.62, "arco 2πr", { "font-size": 30, fill: COR.ouro });
    e.rg = txt(svg, O[0] + g * 0.5 * Math.cos(a0) + 30, O[1] + g * 0.5 * Math.sin(a0), "g", { "font-size": 30, "font-style": "italic" });
    return e;
  }, function (e, t) {
    var u = t === 7 ? 9 : t % 10, p = suave((u - 0.8) / 3), q = suave((u - 4.2) / 0.8);
    var L = e.borda.getTotalLength(), M = e.arco.getTotalLength();
    e.borda.setAttribute("stroke-dasharray", L); e.borda.setAttribute("stroke-dashoffset", L * (1 - p));
    e.arco.setAttribute("stroke-dasharray", M); e.arco.setAttribute("stroke-dashoffset", M * (1 - p));
    e.setor.setAttribute("fill-opacity", 0.25 + 0.75 * q);
    [e.c, e.rot, e.rg].forEach(function (x) { x.setAttribute("opacity", q); });
  }, 7);

  /* 8. Euler no prisma pentagonal */
  laco("gp2-euler", function (box) {
    var svg = tela(box, 820, 470), e = {};
    e.o = solido3d(svg, SOLIDOS.prisma(5, 1, 1.5), { fill: COR.clara, opac: 0.9, larg: 4 });
    e.pts = e.o.S.V.map(function () { return el("circle", { r: 0, fill: COR.vermelho, stroke: "#fff", "stroke-width": 2 }, svg); });
    e.cont = txt(svg, 410, 455, "", { "font-size": 38 });
    e.n = { V: e.o.S.V.length, A: e.o.A.length, F: e.o.S.F.length };
    return e;
  }, function (e, t) {
    var giro = 0.4 + t * 2 * PI / 30, cV = Math.min(e.n.V, Math.floor(Math.max(0, t - 0.5) / 0.3)),
      cA = Math.min(e.n.A, Math.floor(Math.max(0, t - 4) / 0.22)), cF = Math.min(e.n.F, Math.floor(Math.max(0, t - 8) / 0.45));
    var o = e.o;
    o.desenha(giro, 0.45, 150, 410, 215, function (T) {
      e.pts.forEach(function (c, i) { c.setAttribute("cx", T[i][0].toFixed(1)); c.setAttribute("cy", T[i][1].toFixed(1)); c.setAttribute("r", i < cV ? 9 : 0); c.parentNode.appendChild(c); });
      o.linhas.forEach(function (L, i) { L.setAttribute("stroke", i < cA ? COR.forte : COR.contorno); L.setAttribute("stroke-width", i < cA ? 6 : 4); });
      o.polis.forEach(function (p, i) { p.setAttribute("fill", i < cF ? COR.creme : COR.clara); });
    });
    var s = "V = " + cV;
    if (t >= 4) s += " · A = " + cA;
    if (t >= 8) s += " · F = " + cF;
    if (t >= 12) s = e.n.V + " − " + e.n.A + " + " + e.n.F + " = 2";
    e.cont.textContent = s;
  }, 13);
})();
