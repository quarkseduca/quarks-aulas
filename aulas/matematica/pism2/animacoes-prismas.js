/* Animações de Prismas do PISM II (Matemática), prefixo pr-.
   Mesma fábrica "laco" de animacoes-leis.js e o mesmo ajudante 3D de animacoes-posicao.js (cópia com nomes próprios,
   para cada arquivo funcionar sozinho). Regra: só se movem na tela aberta e depois que a figura aparece (data-anima-passo);
   ao sair da tela, o motor chama zera. Com prefers-reduced-motion, cada figura fica parada no quadro que mostra o conteúdo.
   Parte 1 (Elementos e classificação, Área do prisma):
   - pr-prisma: prisma pentagonal girando; as bases se acendem, depois uma aresta lateral e a altura h.
   - pr-reto-obliquo: a base de cima desliza: o prisma reto vira oblíquo; a altura h não muda e a aresta lateral cresce.
   - pr-lateral: o prisma hexagonal se abre: a faixa das 6 faces laterais tem comprimento igual ao perímetro da base.
   - pr-hexagono: o hexágono regular se divide em 6 triângulos equiláteros, um de cada vez.
   Parte 2 (Paralelepípedo e cubo, Diagonal do bloco):
   - pr-bloco: o bloco gira e os três pares de faces iguais se acendem: 2ab, 2ac e 2bc.
   - pr-diagonal: no fundo, a diagonal d (catetos a e b); depois, em pé, a diagonal D (catetos d e c).
   Parte 3 (Volume do bloco, Cavalieri e volume do prisma):
   - pr-cubinhos: o bloco 5 × 3 × 4 se enche de cubinhos de 1 cm³, camada por camada: 15 por camada, 60 no total.
   - pr-cavalieri: duas pilhas de fatias iguais; uma se inclina; o plano que sobe corta fatias de mesma área nas duas. */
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
  function linhaEm(L, p, q) { L.setAttribute("x1", p[0].toFixed(1)); L.setAttribute("y1", p[1].toFixed(1)); L.setAttribute("x2", q[0].toFixed(1)); L.setAttribute("y2", q[1].toFixed(1)); }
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

  /* ---------- 3D (cópia do ajudante de animacoes-posicao.js; normais refeitas a cada quadro) ---------- */
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function cruz(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function esc(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function centro(ps) { var c = [0, 0, 0]; ps.forEach(function (p) { c[0] += p[0]; c[1] += p[1]; c[2] += p[2]; }); return [c[0] / ps.length, c[1] / ps.length, c[2] / ps.length]; }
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
  function prisma(n, r, h, fase) {
    var V = [], F = [], i, base = [], topo = [];
    fase = fase === undefined ? PI / 2 : fase;
    for (i = 0; i < n; i++) { var a = fase + 2 * PI * i / n; V.push([r * Math.cos(a), -h / 2, r * Math.sin(a)]); }
    for (i = 0; i < n; i++) V.push([V[i][0], h / 2, V[i][2]]);
    for (i = 0; i < n; i++) { base.push(i); topo.push(n + i); F.push([i, (i + 1) % n, n + (i + 1) % n, n + i]); }
    F.push(base); F.push(topo);
    return { V: V, F: F };
  }
  function bloco(a, b, c) {
    var x = a / 2, y = c / 2, z = b / 2;
    var V = [[-x, -y, -z], [x, -y, -z], [x, -y, z], [-x, -y, z], [-x, y, -z], [x, y, -z], [x, y, z], [-x, y, z]];
    /* faces: 0 fundo, 1 tampa (ab); 2 trás, 3 frente (ac); 4 esquerda, 5 direita (bc) */
    var F = [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [3, 2, 6, 7], [0, 3, 7, 4], [1, 2, 6, 5]];
    return { V: V, F: F };
  }
  function solido3d(svg, S, op) {
    op = op || {};
    var g = el("g", {}, svg), gF = el("g", {}, g), gA = el("g", {}, g);
    var A = arestasDe(S.F);
    var polis = S.F.map(function () { return el("path", { fill: op.fill || COR.clara, "fill-opacity": op.opac || 0.9, stroke: "none" }, gF); });
    var linhas = A.map(function () { return el("line", { stroke: op.cor || COR.contorno, "stroke-width": op.larg || 4, "stroke-linecap": "round" }, gA); });
    return {
      g: g, A: A, polis: polis, linhas: linhas, S: S, gA: gA,
      desenha: function (giro, inc, k, cx, cy, extra) {
        var c = centro(S.V);
        var vis = S.F.map(function (f) {
          var p = f.map(function (i) { return S.V[i]; }), n = cruz(sub(p[1], p[0]), sub(p[2], p[0]));
          if (esc(n, sub(centro(p), c)) < 0) n = [-n[0], -n[1], -n[2]];
          return vista(n, giro, inc)[2] > 1e-9;
        });
        var T = S.V.map(function (p) { var q = vista(p, giro, inc); return [cx + k * q[0], cy - k * q[1], q[2]]; });
        S.F.forEach(function (f, i) {
          polis[i].setAttribute("d", caminho(f.map(function (j) { return T[j]; })));
          polis[i].setAttribute("visibility", vis[i] ? "visible" : "hidden");
        });
        A.forEach(function (a, i) {
          var frente = a.f.some(function (fi) { return vis[fi]; });
          linhaEm(linhas[i], T[a.a], T[a.b]);
          linhas[i].setAttribute("stroke-dasharray", frente ? "none" : "9 9");
          linhas[i].setAttribute("stroke-opacity", frente ? 1 : 0.55);
        });
        this.T = T; this.vis = vis;
        if (extra) extra(T, vis);
      }
    };
  }
  /* Dobradura (mesma de animacoes-posicao.js). */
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
        f.sinal = giraEixo(centro(f.P), f.A, f.u, 0.3)[2] > 0 ? 1 : -1;
      }
      f.el = el("path", { fill: f.cor || COR.clara, "fill-opacity": op.opac || 0.92, stroke: op.cor || COR.contorno, "stroke-width": op.larg || 4, "stroke-linejoin": "round" }, g);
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
            return vista([r[0] - c0[0], r[2], r[1] - c0[1]], giro, inc);
          });
          return { f: f, q: q, z: q.reduce(function (m, p) { return m + p[2]; }, 0) / q.length };
        });
        lista.sort(function (a, b) { return a.z - b.z; });
        lista.forEach(function (o) {
          o.f.el.parentNode.appendChild(o.f.el);
          o.f.el.setAttribute("d", caminho(o.q.map(function (p) { return [cx + k * p[0], cy - k * p[1]]; })));
        });
      }
    };
  }

  /* ===== Parte 1 ===== */
  laco("pr-prisma", function (box) {
    var svg = tela(box, 820, 470), e = {};
    e.o = solido3d(svg, prisma(5, 1, 1.7), { fill: COR.clara, opac: 0.92 });
    e.ar = el("line", { stroke: COR.vermelho, "stroke-width": 8, "stroke-linecap": "round", opacity: 0 }, svg);
    e.h = el("line", { stroke: COR.roxo, "stroke-width": 4, "stroke-dasharray": "10 7", opacity: 0 }, svg);
    e.rb = txt(svg, 0, 0, "bases", { "font-size": 28, fill: COR.ouro, opacity: 0 });
    e.ra = txt(svg, 0, 0, "aresta lateral", { "font-size": 26, fill: COR.vermelho, opacity: 0, "text-anchor": "start", stroke: "#fff", "stroke-width": 7, "paint-order": "stroke" });
    e.rh = txt(svg, 0, 0, "h", { "font-size": 32, fill: COR.roxo, "font-style": "italic", opacity: 0 });
    return e;
  }, function (e, t) {
    var u = t === 6 ? 8 : t, pb = suave((u - 0.8) / 0.8), pa = suave((u - 2.6) / 0.8), ph = suave((u - 4.4) / 0.8);
    e.o.desenha(0.3 + t * 2 * PI / 28, 0.38, 150, 410, 230, function (T, vis) {
      e.o.polis.forEach(function (p, i) { p.setAttribute("fill", i >= 5 ? (pb > 0.5 ? COR.creme : COR.clara) : COR.clara); });
      /* aresta lateral da frente: a de vértice com maior z */
      var melhor = 0; for (var i = 1; i < 5; i++) if (T[i][2] > T[melhor][2]) melhor = i;
      linhaEm(e.ar, T[melhor], T[melhor + 5]); e.ar.setAttribute("opacity", pa);
      e.ra.setAttribute("x", (T[melhor][0] + 18).toFixed(1)); e.ra.setAttribute("y", ((T[melhor][1] + T[melhor + 5][1]) / 2).toFixed(1)); e.ra.setAttribute("opacity", pa);
      var cb = [0, 1, 2, 3, 4].reduce(function (m, j) { return [m[0] + T[j][0] / 5, m[1] + T[j][1] / 5]; }, [0, 0]);
      var ct = [5, 6, 7, 8, 9].reduce(function (m, j) { return [m[0] + T[j][0] / 5, m[1] + T[j][1] / 5]; }, [0, 0]);
      linhaEm(e.h, cb, ct); e.h.setAttribute("opacity", ph);
      e.rh.setAttribute("x", (cb[0] - 22).toFixed(1)); e.rh.setAttribute("y", ((cb[1] + ct[1]) / 2 + 10).toFixed(1)); e.rh.setAttribute("opacity", ph);
      e.rb.setAttribute("x", ct[0].toFixed(1)); e.rb.setAttribute("y", (Math.min.apply(null, [5, 6, 7, 8, 9].map(function (j) { return T[j][1]; })) - 16).toFixed(1)); e.rb.setAttribute("opacity", pb);
    });
  }, 6);

  laco("pr-reto-obliquo", function (box) {
    var svg = tela(box, 820, 470), e = {};
    e.S = prisma(4, 0.95, 1.7, PI / 4);
    e.base = e.S.V.map(function (p) { return p.slice(); });
    e.o = solido3d(svg, e.S, { fill: COR.clara, opac: 0.92 });
    e.h = el("line", { stroke: COR.roxo, "stroke-width": 4, "stroke-dasharray": "10 7" }, svg);
    e.ar = el("line", { stroke: COR.vermelho, "stroke-width": 8, "stroke-linecap": "round" }, svg);
    e.rh = txt(svg, 0, 0, "h", { "font-size": 32, fill: COR.roxo, "font-style": "italic" });
    e.rot = txt(svg, 410, 455, "", { "font-size": 32 });
    return e;
  }, function (e, t) {
    var u = t === 5 ? 3.5 : t % 9, d = 0.9 * suave((u - 1.5) / 2) * (1 - suave((u - 6) / 2));
    for (var i = 0; i < 4; i++) { e.S.V[i + 4][0] = e.base[i + 4][0] + d; }
    e.o.desenha(0.25 + Math.sin(t * 2 * PI / 18) * 0.25, 0.32, 140, 380, 235, function (T) {
      /* altura: do vértice de cima mais à frente, descendo na vertical até o plano da base */
      var j = 4; for (var k = 5; k < 8; k++) if (T[k][2] > T[j][2]) j = k;
      var p = e.S.V[j], q = vista([p[0], -0.85, p[2]], 0.25 + Math.sin(t * 2 * PI / 18) * 0.25, 0.32);
      var Q = [380 + 140 * q[0], 235 - 140 * q[1]];
      linhaEm(e.h, T[j], Q);
      linhaEm(e.ar, T[j - 4], T[j]);
      e.rh.setAttribute("x", (Q[0] + 22).toFixed(1)); e.rh.setAttribute("y", ((Q[1] + T[j][1]) / 2 + 10).toFixed(1));
    });
    e.rot.textContent = d < 0.05 ? "reto: aresta lateral = h" : "oblíquo: aresta lateral > h";
    e.rot.setAttribute("fill", d < 0.05 ? COR.verde : COR.vermelho);
  }, 5);

  function facesHex(L) {
    var h3 = Math.sqrt(3) / 2, f = [], i;
    for (i = 0; i < 6; i++) f.push({ pts: [[i, 0], [i + 1, 0], [i + 1, L], [i, L]], cor: i === 2 ? COR.media : COR.clara });
    f[2].pai = -1;
    f[1].pai = 2; f[1].eixo = [1, 2]; f[0].pai = 1; f[0].eixo = [1, 2];
    f[3].pai = 2; f[3].eixo = [3, 0]; f[4].pai = 3; f[4].eixo = [3, 0]; f[5].pai = 4; f[5].eixo = [3, 0];
    for (i = 0; i < 6; i++) if (i !== 2) f[i].ang = 60;
    var x = 2;
    f.push({ pts: [[x, 0], [x + 1, 0], [x + 1.5, -h3], [x + 1, -2 * h3], [x, -2 * h3], [x - 0.5, -h3]], pai: 2, eixo: [0, 1], ang: 90, cor: COR.creme });
    f.push({ pts: [[x, L], [x + 1, L], [x + 1.5, L + h3], [x + 1, L + 2 * h3], [x, L + 2 * h3], [x - 0.5, L + h3]], pai: 2, eixo: [0, 1], ang: 90, cor: COR.creme });
    return f;
  }
  laco("pr-lateral", function (box) {
    var svg = tela(box, 1000, 470), e = {};
    e.d = dobra3d(svg, facesHex(1.7), { larg: 3.5 });
    e.cota = el("g", { opacity: 0 }, svg);
    /* cota em dois trechos, para não cruzar o hexágono de baixo */
    el("path", { d: "M188 440 L188 464 M188 452 L335 452 M590 452 L847 452 M847 440 L847 464", stroke: COR.ouro, "stroke-width": 4, fill: "none" }, e.cota);
    txt(e.cota, 722, 432, "6ℓ = perímetro da base", { "font-size": 25, fill: COR.ouro, stroke: "#fff", "stroke-width": 7, "paint-order": "stroke" });
    return e;
  }, function (e, t) {
    var u = t === 6 ? 6 : t % 12, s = 1 - (u < 1.5 ? 0 : u < 4.5 ? suave((u - 1.5) / 3) : u < 9 ? 1 : 1 - suave((u - 9) / 3));
    var giro = s * (0.5 + t * 0.05) , inc = 0.35 + (1 - s) * 1.0;
    e.d.desenha(s, giro, inc, 110, 500, 250 - (1 - s) * 10);
    e.cota.setAttribute("opacity", suave((1 - s - 0.9) / 0.1));
  }, 6);

  laco("pr-hexagono", function (box) {
    var svg = tela(box, 520, 470), e = { tri: [] }, R = 190, O = [260, 220], h3 = Math.sqrt(3) / 2;
    var P = []; for (var i = 0; i < 6; i++) { var a = PI / 3 * i; P.push([O[0] + R * Math.cos(a), O[1] - R * Math.sin(a)]); }
    for (i = 0; i < 6; i++) e.tri.push(el("path", { d: caminho([O, P[i], P[(i + 1) % 6]]), fill: i % 2 ? COR.creme : COR.media, stroke: COR.contorno, "stroke-width": 3, opacity: 0 }, svg));
    el("path", { d: caminho(P), fill: "none", stroke: COR.contorno, "stroke-width": 5, "stroke-linejoin": "round" }, svg);
    txt(svg, (P[4][0] + P[5][0]) / 2, P[4][1] + 40, "ℓ", { "font-size": 32, "font-style": "italic" });
    e.rot = txt(svg, 260, 462, "6 triângulos equiláteros de lado ℓ", { "font-size": 26, opacity: 0 });
    return e;
  }, function (e, t) {
    e.tri.forEach(function (p, i) { p.setAttribute("opacity", suave((t - 0.6 - i * 0.6) / 0.4)); });
    e.rot.setAttribute("opacity", suave((t - 4.4) / 0.5));
  }, 5);

  /* ===== Parte 2 ===== */
  laco("pr-bloco", function (box) {
    var svg = tela(box, 820, 470), e = {};
    e.o = solido3d(svg, bloco(2.4, 1.4, 1.1), { fill: COR.clara, opac: 0.95 });
    e.rot = txt(svg, 410, 455, "", { "font-size": 34 });
    e.cores = [COR.creme, COR.verdeC, COR.rosaC];
    e.nomes = ["2 · ab (fundo e tampa)", "2 · ac (frente e trás)", "2 · bc (laterais)"];
    return e;
  }, function (e, t) {
    var u = t === 7 ? 99 : t % 12, k = u < 1 ? -1 : u < 4 ? 0 : u < 7 ? 1 : u < 10 ? 2 : 3;
    e.o.desenha(0.55 + t * 2 * PI / 30, 0.45, 130, 410, 225, function () {
      e.o.polis.forEach(function (p, i) {
        var par = Math.floor(i / 2);
        p.setAttribute("fill", (k === 3 || k === par) ? e.cores[par] : COR.clara);
      });
    });
    e.rot.textContent = k < 0 ? "" : k === 3 ? "A = 2(ab + ac + bc)" : e.nomes[k];
  }, 7);

  laco("pr-diagonal", function (box) {
    var svg = tela(box, 820, 470), e = {};
    e.o = solido3d(svg, bloco(2.6, 1.3, 1.2), { fill: COR.clara, opac: 0.55, larg: 3.5 });
    e.tri1 = el("path", { fill: COR.creme, "fill-opacity": 0.8, stroke: "none" }, svg);
    e.tri2 = el("path", { fill: COR.rosaC, "fill-opacity": 0.75, stroke: "none" }, svg);
    e.d = el("line", { stroke: COR.ouro, "stroke-width": 7, "stroke-linecap": "round" }, svg);
    e.D = el("line", { stroke: COR.vermelho, "stroke-width": 7, "stroke-linecap": "round" }, svg);
    e.rd = txt(svg, 0, 0, "d", { "font-size": 32, fill: COR.ouro, "font-style": "italic" });
    e.rD = txt(svg, 0, 0, "D", { "font-size": 34, fill: COR.vermelho, "font-style": "italic" });
    e.ra = txt(svg, 0, 0, "a", { "font-size": 28, "font-style": "italic" });
    e.rb = txt(svg, 0, 0, "b", { "font-size": 28, "font-style": "italic" });
    e.rc = txt(svg, 0, 0, "c", { "font-size": 28, "font-style": "italic" });
    return e;
  }, function (e, t) {
    var u = t === 6 ? 6.5 : t % 11, p1 = suave((u - 0.8) / 1.5), p2 = suave((u - 3.6) / 1.5), f = 1 - suave((u - 9.6) / 1);
    var giro = 0.5 + Math.sin(t * 2 * PI / 20) * 0.18;
    e.o.desenha(giro, 0.42, 150, 410, 240, function (T) {
      /* fundo: 0 (−a/2, −b/2) a 2 (a/2, b/2); diagonal do bloco: 0 a 6 */
      var mix = function (p, q, s) { return [p[0] + (q[0] - p[0]) * s, p[1] + (q[1] - p[1]) * s]; };
      linhaEm(e.d, T[0], mix(T[0], T[2], p1));
      e.tri1.setAttribute("d", caminho([T[0], T[1], T[2]])); e.tri1.setAttribute("opacity", p1 * f);
      linhaEm(e.D, T[0], mix(T[0], T[6], p2));
      e.tri2.setAttribute("d", caminho([T[0], T[2], T[6]])); e.tri2.setAttribute("opacity", p2 * f);
      e.d.setAttribute("opacity", Math.max(p1 * f, 0.001)); e.D.setAttribute("opacity", Math.max(p2 * f, 0.001));
      var m = mix(T[0], T[2], 0.5); e.rd.setAttribute("x", m[0] - 4); e.rd.setAttribute("y", m[1] + 34); e.rd.setAttribute("opacity", p1 * f);
      var n = mix(T[0], T[6], 0.55); e.rD.setAttribute("x", n[0] - 26); e.rD.setAttribute("y", n[1] - 6); e.rD.setAttribute("opacity", p2 * f);
      var ma = mix(T[0], T[1], 0.5), mb = mix(T[1], T[2], 0.5), mc = mix(T[2], T[6], 0.5);
      e.ra.setAttribute("x", ma[0]); e.ra.setAttribute("y", ma[1] + 34);
      e.rb.setAttribute("x", mb[0] + 22); e.rb.setAttribute("y", mb[1] + 22);
      e.rc.setAttribute("x", mc[0] + 22); e.rc.setAttribute("y", mc[1] + 8);
      [e.tri1, e.tri2, e.d, e.D, e.rd, e.rD, e.ra, e.rb, e.rc].forEach(function (x) { x.parentNode.appendChild(x); });
    });
  }, 6);

  /* ===== Parte 3 ===== */
  laco("pr-cubinhos", function (box) {
    var svg = tela(box, 820, 480), e = { cubos: [] }, s = 64, ox = 0.55 * s, oy = 0.42 * s, x0 = 150, y0 = 425;
    /* projeção cavaleira: x para a direita, y para cima, z para trás (desloca ox, oy) */
    var P = function (x, y, z) { return [x0 + x * s + z * ox, y0 - y * s - z * oy]; };
    el("path", { d: caminho([P(0, 0, 0), P(5, 0, 0), P(5, 0, 3), P(0, 0, 3)]), fill: COR.lilas, stroke: COR.linha, "stroke-width": 2 }, svg);
    var g = el("g", {}, svg);
    for (var y = 0; y < 4; y++) for (var z = 2; z >= 0; z--) for (var x = 0; x < 5; x++) {
      var c = el("g", { opacity: 0 }, g);
      el("path", { d: caminho([P(x, y, z), P(x + 1, y, z), P(x + 1, y + 1, z), P(x, y + 1, z)]), fill: COR.media, stroke: COR.contorno, "stroke-width": 2 }, c);
      el("path", { d: caminho([P(x, y + 1, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)]), fill: COR.clara, stroke: COR.contorno, "stroke-width": 2 }, c);
      el("path", { d: caminho([P(x + 1, y, z), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x + 1, y + 1, z)]), fill: "#AFC8F5", stroke: COR.contorno, "stroke-width": 2 }, c);
      e.cubos.push({ g: c, y: y });
    }
    /* contorno do bloco */
    el("path", { d: caminho([P(0, 0, 0), P(5, 0, 0), P(5, 4, 0), P(0, 4, 0)]) + " " + caminho([P(0, 4, 0), P(0, 4, 3), P(5, 4, 3), P(5, 4, 0)], false) + " " + caminho([P(5, 0, 0), P(5, 0, 3), P(5, 4, 3)], false), fill: "none", stroke: COR.contorno, "stroke-width": 3.5, "stroke-dasharray": "8 6" }, svg);
    txt(svg, x0 + 2.5 * s, y0 + 40, "5 cm", { "font-size": 26 });
    txt(svg, x0 + 5 * s + 1.5 * ox + 40, y0 - 1.5 * oy + 8, "3 cm", { "font-size": 26 });
    txt(svg, x0 - 44, y0 - 2 * s + 8, "4 cm", { "font-size": 26 });
    e.rot = txt(svg, 560, 40, "", { "font-size": 34 });
    return e;
  }, function (e, t) {
    var u = t === 9 ? 99 : t % 14, n = Math.min(60, Math.floor(Math.max(0, u - 0.6) / 0.12));
    if (u > 12.5) n = Math.max(0, Math.round(60 * (1 - (u - 12.5) / 1.5)));
    e.cubos.forEach(function (c, i) { c.g.setAttribute("opacity", i < n ? 1 : 0); });
    var camadas = Math.floor(n / 15);
    e.rot.textContent = n === 0 ? "" : n < 60 ? camadas + " camada" + (camadas === 1 ? "" : "s") + " de 15 · " + n + " cm³" : "4 · 15 = 60 cm³";
  }, 9);

  laco("pr-cavalieri", function (box) {
    var svg = tela(box, 860, 470), e = { a: [], b: [] }, N = 12, hs = 26, w = 170, y0 = 400;
    for (var i = 0; i < N; i++) {
      e.a.push(el("rect", { x: 80, y: y0 - (i + 1) * hs, width: w, height: hs - 3, rx: 5, fill: COR.media, stroke: COR.contorno, "stroke-width": 2.5 }, svg));
      e.b.push(el("rect", { x: 470, y: y0 - (i + 1) * hs, width: w, height: hs - 3, rx: 5, fill: COR.media, stroke: COR.contorno, "stroke-width": 2.5 }, svg));
    }
    el("line", { x1: 30, y1: y0 + 2, x2: 830, y2: y0 + 2, stroke: COR.cinza, "stroke-width": 4 }, svg);
    e.plano = el("line", { x1: 30, y1: 0, x2: 830, y2: 0, stroke: COR.vermelho, "stroke-width": 3, "stroke-dasharray": "12 8" }, svg);
    e.rot = txt(svg, 430, 452, "mesma altura e fatias de mesma área: mesmo volume", { "font-size": 26 });
    e.N = N; e.hs = hs; e.y0 = y0;
    return e;
  }, function (e, t) {
    var u = t === 6 ? 6 : t % 14, d = 13 * suave((u - 1) / 3) * (1 - suave((u - 11) / 2.5));
    e.b.forEach(function (r, i) { r.setAttribute("x", (470 + i * d).toFixed(1)); });
    var nivel = (u < 5 ? 0 : u < 10 ? (u - 5) / 5 : 1) * (e.N - 0.5);
    if (t === 6) nivel = 6.5;
    var k = Math.min(e.N - 1, Math.floor(nivel));
    e.plano.setAttribute("y1", (e.y0 - nivel * e.hs).toFixed(1)); e.plano.setAttribute("y2", (e.y0 - nivel * e.hs).toFixed(1));
    e.plano.setAttribute("opacity", u < 4.5 ? 0 : 1);
    [e.a, e.b].forEach(function (pilha) { pilha.forEach(function (r, i) { r.setAttribute("fill", u >= 4.5 && i === k ? COR.amarelo : COR.media); }); });
  }, 6);
})();
