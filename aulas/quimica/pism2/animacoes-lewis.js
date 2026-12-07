/* Animações de Propriedades periódicas e de Regra do octeto e fórmula de Lewis, Química do PISM II.
   Regra: só se movem na tela aberta e depois que a figura aparece (data-anima-passo); respeitam prefers-reduced-motion
   (com o movimento reduzido, cada figura vai direto para o estado final, parada). Nomes com o prefixo "lw-".
   - lw-cabo, lw-barras, lw-serra: as mesmas figuras da eletronegatividade do PISM I (qd-cabo, qd-barras, qd-serra),
     copiadas aqui com o prefixo deste arquivo.
   - lw-transfere: os símbolos de Lewis de um metal e de um ametal; os elétrons de valência do metal (amarelos) voam um a um
     para os lugares vazios do ametal; no fim, colchetes e cargas (data-metal, data-em, data-nm, data-ametal, data-ev, data-na).
   - lw-lewis: uma fórmula de Lewis montada a partir de data-mol (JSON com átomos, ligações e pares não ligantes): os átomos
     aparecem, os pares ligantes se formam entre eles (um elétron de cada lado; na dativa, os dois do mesmo átomo, em amarelo),
     os pares não ligantes aparecem e, com data-octeto, cada átomo ganha o anel com a conta dos elétrons em volta (8, 2, 6, 10…).
     Um átomo com "de": [dx, dy] chega deslizando (ex.: o H⁺ da dativa). Os elétrons vibram 1 px. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) { var t = el("text", Object.assign({ x: x, y: y }, at || {}), pai); t.textContent = s; return t; }
  function parado() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function suave(f) { f = Math.max(0, Math.min(1, f)); return f * f * (3 - 2 * f); }
  function svgBase(box, W, H) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + W + " " + H, width: W, height: H, "aria-hidden": "true",
      style: "display:block;overflow:visible;font-family:Figtree,'Segoe UI',sans-serif" }, box);
  }
  /* laço: chama desenha(t) a ~30 quadros por segundo até zerar ou trocar de tela; fim (s) para o laço quando dado */
  function laco(box, desenha, fim, final) {
    box._vez = (box._vez || 0) + 1;
    var vez = box._vez, t0 = null, ultimo = 0;
    if (parado()) { desenha(final === undefined ? 1000 : final); return; }
    function quadro(agora) {
      if (box._vez !== vez) return;
      if (t0 === null) t0 = agora;
      var t = (agora - t0) / 1000;
      if (agora - ultimo > 33) { ultimo = agora; desenha(t); }
      if (fim !== undefined && t > fim) return;
      requestAnimationFrame(quadro);
    }
    requestAnimationFrame(quadro);
  }
  function para(box) { box._vez = (box._vez || 0) + 1; }
  function anima(nome, obj) { window.QuarksAnimacoes[nome] = obj; }
  function eletron(pai, r) {
    var g = el("g", {}, pai);
    el("circle", { r: r, fill: "#3F2FA0", stroke: "#fff", "stroke-width": 2.5 }, g);
    el("path", { d: "M" + (-r * .5) + " 0H" + (r * .5), stroke: "#fff", "stroke-width": Math.max(2, r * .28), "stroke-linecap": "round" }, g);
    return g;
  }

  /* ---------------- lw-barras (eletronegatividade em barras) ---------------- */
  // escala de Pauling usada na apostila (valores arredondados); gases nobres fora
  var EN = [
    [["H", 2.1, 1]],
    [["Li", 1.0, 1], ["Be", 1.5, 2], ["B", 2.0, 13], ["C", 2.5, 14], ["N", 3.0, 15], ["O", 3.5, 16], ["F", 4.0, 17]],
    [["Na", 0.9, 1], ["Mg", 1.2, 2], ["Al", 1.5, 13], ["Si", 1.8, 14], ["P", 2.1, 15], ["S", 2.5, 16], ["Cl", 3.0, 17]],
    [["K", 0.8, 1], ["Ca", 1.0, 2], ["Ga", 1.6, 13], ["Ge", 1.8, 14], ["As", 2.0, 15], ["Se", 2.4, 16], ["Br", 2.8, 17]]
  ];
  var COL = { 1: 0, 2: 1, 13: 2, 14: 3, 15: 4, 16: 5, 17: 6 };
  function virgula(v) { return v.toFixed(1).replace(".", ","); }
  anima("lw-barras", (function () {
    function monta(box) {
      var W = 7 * 118 + 70, H = 4 * 124 + 50, s = svgBase(box, W, H), barras = [];
      [1, 2, 13, 14, 15, 16, 17].forEach(function (g, i) { txt(s, 70 + i * 118 + 54, 24, String(g), { "text-anchor": "middle", "font-size": 20, "font-weight": 800, fill: "#5340B8" }); });
      EN.forEach(function (lin, p) {
        txt(s, 24, 50 + p * 124 + 70, String(p + 1), { "text-anchor": "middle", "font-size": 20, "font-weight": 800, fill: "#5340B8" });
        lin.forEach(function (e) {
          var x = 70 + COL[e[2]] * 118, y = 40 + p * 124, g = el("g", { transform: "translate(" + x + " " + y + ")" }, s);
          el("rect", { x: 0, y: 0, width: 108, height: 114, rx: 14, fill: "#fff", stroke: "#DCD6F3", "stroke-width": 2 }, g);
          var cor = e[1] >= 3.5 ? "#3F2FA0" : e[1] >= 2.5 ? "#6551D1" : e[1] >= 1.8 ? "#8C7BEA" : "#C9C0F0";
          var b = el("rect", { x: 62, y: 104, width: 32, height: 0, rx: 6, fill: cor }, g);
          txt(g, 12, 34, e[0], { "font-size": 28, "font-weight": 800, fill: "#292B2C" });
          var v = txt(g, 12, 100, virgula(e[1]), { "font-size": 22, "font-weight": 700, fill: "#5E5A70" });
          barras.push({ b: b, h: e[1] / 4 * 90, v: v });
        });
      });
      box._e = { barras: barras };
      desenha(box, 1000);
    }
    function desenha(box, t) {
      var f = suave((t - .3) / 2.6);
      box._e.barras.forEach(function (o) {
        var h = o.h * f;
        o.b.setAttribute("y", (104 - h).toFixed(1)); o.b.setAttribute("height", h.toFixed(1));
        o.v.setAttribute("opacity", f > .9 ? 1 : .35);
      });
    }
    return {
      inicia: monta,
      zera: function (b) { para(b); monta(b); },
      roda: function (b) { if (!b._e) monta(b); laco(b, function (t) { desenha(b, t); }, 3.5); }
    };
  })());

  /* ---------------- lw-cabo (o par de elétrons da ligação) ---------------- */
  anima("lw-cabo", (function () {
    function monta(box) {
      var lig = (box.dataset.ligacoes || "").split(";").filter(Boolean).map(function (l) { var x = l.split(","); return [x[0], x[1], +x[2], +x[3]]; });
      var W = +box.dataset.w || 700, DY = 150, H = lig.length * DY, s = svgBase(box, W, H), linhas = [];
      lig.forEach(function (l, i) {
        var y = i * DY + 70, xa = 150, xb = W - 150, g = el("g", {}, s);
        var nuvem = el("ellipse", { cx: (xa + xb) / 2, cy: y, rx: (xb - xa) / 2 + 30, ry: 52, fill: "#EFEBFF", stroke: "#C9C0F0", "stroke-width": 2 }, g);
        [[xa, l[0], l[2]], [xb, l[1], l[3]]].forEach(function (a) {
          el("circle", { cx: a[0], cy: y, r: 44, fill: "#FFD10C", stroke: "#B88A00", "stroke-width": 2.5 }, g);
          txt(g, a[0], y + 11, a[1], { "text-anchor": "middle", "font-size": 32, "font-weight": 800, fill: "#5A4300" });
          txt(g, a[0], y + 72, virgula(a[2]), { "text-anchor": "middle", "font-size": 22, "font-weight": 700, fill: "#5E5A70" });
        });
        var par = el("g", {}, g);
        eletron(par, 11).setAttribute("transform", "translate(0 -13)");
        eletron(par, 11).setAttribute("transform", "translate(0 13)");
        var alvo = (l[3] - l[2]) / 3 * ((xb - xa) / 2 - 64);
        linhas.push({ par: par, nuvem: nuvem, y: y, cx: (xa + xb) / 2, alvo: alvo, fase: i * 1.3 });
      });
      box._e = { linhas: linhas };
      desenha(box, 0, 0);
    }
    function desenha(box, t, f) {
      box._e.linhas.forEach(function (o) {
        var dx = o.alvo * suave(f), vib = 1.5 * Math.sin(t * 3.1 + o.fase);
        o.par.setAttribute("transform", "translate(" + (o.cx + dx + vib).toFixed(1) + " " + o.y + ")");
        o.nuvem.setAttribute("cx", (o.cx + dx * .55).toFixed(1));
      });
    }
    return {
      inicia: monta,
      zera: function (b) { para(b); monta(b); },
      roda: function (b) { if (!b._e) monta(b); laco(b, function (t) { desenha(b, t, (t - .8) / 2.4); }); }
    };
  })());

  /* ---------------- lw-serra (eletronegatividade × número atômico) ---------------- */
  // valores de Pauling (os mesmos da escala da apostila), do H (Z = 1) ao Ba (Z = 56); null = gás nobre, sem valor
  var SERRA = [2.1, null, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0, null, 0.9, 1.2, 1.5, 1.8, 2.1, 2.5, 3.0, null,
    0.8, 1.0, 1.3, 1.5, 1.6, 1.6, 1.5, 1.8, 1.8, 1.8, 1.9, 1.6, 1.6, 1.8, 2.0, 2.4, 2.8, null,
    0.8, 1.0, 1.2, 1.4, 1.6, 1.8, 1.9, 2.2, 2.2, 2.2, 1.9, 1.7, 1.7, 1.8, 1.9, 2.1, 2.5, null, 0.7, 0.9];
  anima("lw-serra", (function () {
    function monta(box) {
      var W = +box.dataset.w || 980, H = +box.dataset.h || 420, s = svgBase(box, W, H), x0 = 70, y0 = H - 50, sx = (W - x0 - 20) / 56, sy = (H - 90) / 4;
      function X(z) { return x0 + (z - .5) * sx; }
      function Y(v) { return y0 - v * sy; }
      for (var v = 1; v <= 4; v++) {
        el("line", { x1: x0, y1: Y(v), x2: W - 10, y2: Y(v), stroke: "#E4DEFB", "stroke-width": 2 }, s);
        txt(s, x0 - 12, Y(v) + 7, virgula(v), { "text-anchor": "end", "font-size": 20, fill: "#5E5A70" });
      }
      el("line", { x1: x0, y1: y0, x2: W - 10, y2: y0, stroke: "#292B2C", "stroke-width": 3 }, s);
      el("line", { x1: x0, y1: y0, x2: x0, y2: 20, stroke: "#292B2C", "stroke-width": 3 }, s);
      [10, 20, 30, 40, 50].forEach(function (z) { txt(s, X(z), y0 + 30, String(z), { "text-anchor": "middle", "font-size": 20, fill: "#5E5A70" }); });
      txt(s, W - 10, y0 + 30, "Z", { "text-anchor": "end", "font-size": 22, "font-weight": 800, fill: "#292B2C" });
      // trechos entre gases nobres
      var tre = [], atual = [];
      SERRA.forEach(function (v, i) { if (v === null) { if (atual.length) tre.push(atual); atual = []; } else atual.push([X(i + 1), Y(v)]); });
      if (atual.length) tre.push(atual);
      var cam = tre.map(function (p) {
        var d = p.map(function (q, i) { return (i ? "L" : "M") + q[0].toFixed(1) + " " + q[1].toFixed(1); }).join("");
        var pa = el("path", { d: d, fill: "none", stroke: "#6551D1", "stroke-width": 5, "stroke-linejoin": "round", "stroke-linecap": "round" }, s);
        var len = pa.getTotalLength ? pa.getTotalLength() : 600;
        pa.setAttribute("stroke-dasharray", len);
        return { pa: pa, len: len, x0: p[0][0], x1: p[p.length - 1][0] };
      });
      var marcas = [];
      [[9, "F"], [17, "Cl"], [35, "Br"], [53, "I"]].forEach(function (m) {
        var g = el("g", {}, s); el("circle", { cx: X(m[0]), cy: Y(SERRA[m[0] - 1]), r: 7, fill: "#FFD10C", stroke: "#B88A00", "stroke-width": 2 }, g);
        txt(g, X(m[0]), Y(SERRA[m[0] - 1]) - 16, m[1], { "text-anchor": "middle", "font-size": 22, "font-weight": 800, fill: "#3F2FA0" }); marcas.push({ g: g, x: X(m[0]) });
      });
      [[3, "Li"], [11, "Na"], [19, "K"], [37, "Rb"], [55, "Cs"]].forEach(function (m) {
        var g = el("g", {}, s); el("circle", { cx: X(m[0]), cy: Y(SERRA[m[0] - 1]), r: 6, fill: "#fff", stroke: "#6551D1", "stroke-width": 3 }, g);
        txt(g, X(m[0]), Y(SERRA[m[0] - 1]) + 32, m[1], { "text-anchor": "middle", "font-size": 20, "font-weight": 800, fill: "#5E5A70" }); marcas.push({ g: g, x: X(m[0]) });
      });
      box._e = { cam: cam, marcas: marcas, x0: x0, W: W };
      desenha(box, 1000);
    }
    function desenha(box, t) {
      var o = box._e, xr = o.x0 + (o.W - o.x0) * Math.max(0, Math.min(1, (t - .3) / 7));
      o.cam.forEach(function (c) {
        var f = Math.max(0, Math.min(1, (xr - c.x0) / Math.max(1, c.x1 - c.x0)));
        c.pa.setAttribute("stroke-dashoffset", (c.len * (1 - f)).toFixed(1));
      });
      o.marcas.forEach(function (m) { m.g.setAttribute("opacity", xr >= m.x ? 1 : 0); });
    }
    return {
      inicia: monta,
      zera: function (b) { para(b); monta(b); },
      roda: function (b) { if (!b._e) monta(b); laco(b, function (t) { desenha(b, t); }, 8); }
    };
  })());

  /* ---------------- Lewis: lugares dos pontos ---------------- */
  // 8 lugares em volta do símbolo: lados cima, direita, baixo, esquerda; cada lado com 2 lugares.
  // Ordem de preenchimento: um em cada lado e, a partir do quinto, os pares.
  var LADOS = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  function lugar(k, cx, cy, dx, dy, sep) {
    var lado = k % 4, seg = k < 4 ? 0 : 1, v = LADOS[lado];
    var p = seg === 0 ? -1 : 1; // o primeiro fica de um lado, o segundo do outro
    return [cx + v[0] * dx + (v[1] !== 0 ? p * sep : 0), cy + v[1] * dy + (v[0] !== 0 ? p * sep : 0)];
  }
  function largura(sim, fs) { return fs * (sim.length > 1 ? .86 : .6); } // meia largura até os pontos laterais
  function ponto(pai, x, y, r, cor) {
    return el("circle", { cx: x, cy: y, r: r, fill: cor || "#3F2FA0" }, pai);
  }
  var AMARELO = "#E0A800";

  /* ---------------- lw-transfere ---------------- */
  anima("lw-transfere", (function () {
    function monta(box) {
      var d = box.dataset, W = +d.w || 1000, H = +d.h || 300;
      var nm = +(d.nm || 1), na = +(d.na || 1), em = +(d.em || 1), ev = +(d.ev || 7);
      var s = svgBase(box, W, H), n = nm + na, passo = W / n, cy = H * .48, fs = +(d.fs || 64), dd = fs * .62, sep = fs * .16;
      var ions = [], voo = [], vagas = [];
      for (var i = 0; i < n; i++) {
        var metal = i < nm, cx = passo * (i + .5), g = el("g", {}, s);
        var sim = metal ? d.metal : d.ametal, dx = largura(sim, fs);
        txt(g, cx, cy + fs * .35, sim, { "text-anchor": "middle", "font-size": fs, "font-weight": 800, fill: "#292B2C", "font-family": "Bricolage Grotesque,Figtree,sans-serif" });
        var colA = el("path", { d: "M" + (cx - dx - 18) + " " + (cy - dd - 16) + "h-12v" + (2 * dd + 32) + "h12", fill: "none", stroke: "#5340B8", "stroke-width": 5, "stroke-linejoin": "round", opacity: 0 }, g);
        var colB = el("path", { d: "M" + (cx + dx + 18) + " " + (cy - dd - 16) + "h12v" + (2 * dd + 32) + "h-12", fill: "none", stroke: "#5340B8", "stroke-width": 5, "stroke-linejoin": "round", opacity: 0 }, g);
        var q = metal ? (na * (8 - ev)) / nm : (8 - ev);
        var carga = txt(g, cx + dx + 34, cy - dd - 6, (q > 1 ? q : "") + (metal ? "+" : "−"), { "font-size": fs * .5, "font-weight": 800, fill: "#5340B8", opacity: 0 });
        ions.push({ col: [colA, colB, carga] });
        if (metal) {
          for (var k = 0; k < em; k++) { var p = lugar(k, cx, cy, dx, dd, sep); voo.push({ c: ponto(s, p[0], p[1], 7, AMARELO), x0: p[0], y0: p[1] }); }
        } else {
          for (var k2 = 0; k2 < 8; k2++) {
            var p2 = lugar(k2, cx, cy, dx, dd, sep);
            if (k2 < ev) ponto(g, p2[0], p2[1], 7);
            else vagas.push({ x: p2[0], y: p2[1] });
          }
        }
      }
      voo.forEach(function (v, i) { var a = vagas[i] || vagas[vagas.length - 1]; v.x1 = a.x; v.y1 = a.y; });
      box._e = { ions: ions, voo: voo, fim: true };
      desenha(box, 1000);
    }
    function desenha(box, t) {
      var o = box._e, nv = o.voo.length, dur = 1.1, gap = .45, tf = .6 + nv * gap + dur;
      o.voo.forEach(function (v, i) {
        var f = o.fim ? 1 : suave((t - .6 - i * gap) / dur);
        var x = v.x0 + (v.x1 - v.x0) * f, y = v.y0 + (v.y1 - v.y0) * f - Math.sin(Math.PI * f) * 90;
        var vib = f >= 1 ? 1.2 * Math.sin(t * 3 + i) : 0;
        v.c.setAttribute("cx", (x + vib).toFixed(1)); v.c.setAttribute("cy", y.toFixed(1));
      });
      var fc = o.fim ? 1 : suave((t - tf) / .8);
      o.ions.forEach(function (io) { io.col.forEach(function (c) { c.setAttribute("opacity", fc.toFixed(2)); }); });
    }
    return {
      inicia: monta,
      zera: function (b) { para(b); monta(b); },
      roda: function (b) { if (!b._e) monta(b); b._e.fim = false; laco(b, function (t) { desenha(b, t); }); }
    };
  })());

  /* ---------------- lw-lewis ---------------- */
  // data-mol = {"a":[["N",x,y],["H",x,y,{"de":[dx,dy],"cor":"amarelo"}]], "l":[[i,j,n,"d"?]] (d = dativa, doador i),
  //             "p":[[i,ângulo em graus], ...] (pares não ligantes; [i,ângulo,"um"] = elétron desemparelhado; "amarelo" = par em destaque), "o":[índices que ganham o anel do octeto], "c":"texto da carga"}
  anima("lw-lewis", (function () {
    function monta(box) {
      var d = box.dataset, W = +d.w || 700, H = +d.h || 400, m = JSON.parse(d.mol), E = +(d.esc || 1), fs = +(d.fs || 54) * E;
      var s = svgBase(box, W, H), dl = fs * .62;
      var at = m.a.map(function (a) {
        var op = a[3] || {}, g = el("g", {}, s);
        var t = txt(g, 0, fs * .35, a[0], { "text-anchor": "middle", "font-size": fs, "font-weight": 800, fill: op.cor === "amarelo" ? "#B88A00" : "#292B2C", "font-family": "Bricolage Grotesque,Figtree,sans-serif" });
        return { g: g, x: a[1] * E, y: a[2] * E, de: (op.de || [0, 0]).map(function (v) { return v * E; }), s: a[0], e: 0 };
      });
      var anel = el("g", {}, s), eletrons = [];
      (m.l || []).forEach(function (l, k) {
        var A = at[l[0]], B = at[l[1]], n = l[2], dat = l[3] === "d";
        var dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, px = -uy, py = ux;
        for (var j = 0; j < n; j++) {
          var off = (j - (n - 1) / 2) * 20 * E, mx = (A.x + B.x) / 2 + ux * off, my = (A.y + B.y) / 2 + uy * off;
          var ultimo = dat && j === n - 1;
          [-1, 1].forEach(function (sgn) {
            var orig = (ultimo || sgn < 0) ? A : B;
            var c = ponto(s, 0, 0, 6.5 * Math.sqrt(E), ultimo ? AMARELO : "#3F2FA0");
            eletrons.push({ c: c, x1: mx + px * 7 * E * sgn, y1: my + py * 7 * E * sgn, de: orig, ox: (orig === A ? ux : -ux) * dl * .9, oy: (orig === A ? uy : -uy) * dl * .9,
              fase: k * .9 + j * .4 + (sgn > 0 ? 1.7 : 0), ordem: k, tipo: "l" });
          });
        }
        A.e += 2 * n; B.e += 2 * n;
      });
      (m.p || []).forEach(function (p, k) {
        var A = at[p[0]], a = p[1] * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a);
        var rx = largura(A.s, fs) * 1.05, ry = dl * 1.05, r = Math.hypot(ux * rx, uy * ry) || dl;
        var um = p[2] === "um";
        (um ? [0] : [-1, 1]).forEach(function (sgn) {
          var c = ponto(s, 0, 0, 6.5 * Math.sqrt(E), p[2] === "amarelo" || um ? AMARELO : "#3F2FA0");
          eletrons.push({ c: c, x1: A.x + ux * r - uy * 8 * E * sgn, y1: A.y + uy * r + ux * 8 * E * sgn, de: A, ox: 0, oy: 0, fase: k * 1.1 + (sgn > 0 ? 2 : 0), ordem: 0, tipo: "p" });
        });
        A.e += um ? 1 : 2;
      });
      var aneis = (m.o || []).map(function (i, k) {
        var A = at[i], g = el("g", { opacity: 0 }, anel), R = dl * 1.55;
        el("circle", { cx: A.x, cy: A.y, r: R, fill: "none", stroke: "#8C7BEA", "stroke-width": 3, "stroke-dasharray": "8 8" }, g);
        var bx = A.x + (m.q && m.q[k] ? m.q[k][0] * E : R * .86), by = A.y + (m.q && m.q[k] ? m.q[k][1] * E : -R * .86);
        el("circle", { cx: bx, cy: by, r: 22, fill: A.e > 8 ? "#5340B8" : A.e < 8 && A.s !== "H" ? "#FFD10C" : "#fff", stroke: "#5340B8", "stroke-width": 2.5 }, g);
        txt(g, bx, by + 8, String(A.e), { "text-anchor": "middle", "font-size": 22, "font-weight": 800, fill: A.e > 8 ? "#fff" : "#3F2FA0" });
        return g;
      });
      var carga = m.c ? txt(s, m.c[1] * E, m.c[2] * E, m.c[0], { "font-size": 34, "font-weight": 800, fill: "#5340B8", opacity: 0 }) : null;
      if (m.col) m.col = m.col.map(function (v) { return v * E; });
      var col = m.col ? [el("path", { d: "M" + (m.col[0] + 14) + " " + m.col[1] + "h-14v" + (m.col[3] - m.col[1]) + "h14", fill: "none", stroke: "#5340B8", "stroke-width": 5, opacity: 0 }, s),
        el("path", { d: "M" + (m.col[2] - 14) + " " + m.col[1] + "h14v" + (m.col[3] - m.col[1]) + "h-14", fill: "none", stroke: "#5340B8", "stroke-width": 5, opacity: 0 }, s)] : [];
      var nl = (m.l || []).length;
      box._e = { at: at, el: eletrons, aneis: aneis, carga: carga, col: col, nl: nl, fim: true };
      desenha(box, 1000);
    }
    function desenha(box, t) {
      var o = box._e, F = o.fim;
      var tChega = 1.6, tLig = F ? 0 : tChega, dL = .7, tPar = tLig + o.nl * dL + .6, tAnel = tPar + 1;
      o.at.forEach(function (A) {
        var f = F ? 1 : suave(t / tChega), x = A.x + A.de[0] * (1 - f), y = A.y + A.de[1] * (1 - f);
        A.cx = x; A.cy = y;
        A.g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")");
        A.g.setAttribute("opacity", F ? 1 : Math.min(1, t / .5).toFixed(2));
      });
      o.el.forEach(function (e) {
        var f, op;
        if (e.tipo === "l") { f = F ? 1 : suave((t - tLig - e.ordem * dL) / dL); op = F ? 1 : (t > tLig + e.ordem * dL - .3 ? 1 : 0); }
        else { f = 1; op = F ? 1 : suave((t - tPar) / .6); }
        var x0 = e.de.cx + e.ox, y0 = e.de.cy + e.oy;
        var x = x0 + (e.x1 - x0) * f, y = y0 + (e.y1 - y0) * f, v = Math.sin(t * 2.6 + e.fase);
        e.c.setAttribute("cx", (x + v).toFixed(1)); e.c.setAttribute("cy", (y + .6 * Math.cos(t * 2.1 + e.fase)).toFixed(1));
        e.c.setAttribute("opacity", (+op).toFixed(2));
      });
      o.aneis.forEach(function (g, i) { g.setAttribute("opacity", F ? 1 : suave((t - tAnel - i * .5) / .5).toFixed(2)); });
      var fc = F ? 1 : suave((t - tPar) / .8);
      if (o.carga) o.carga.setAttribute("opacity", fc.toFixed(2));
      o.col.forEach(function (c) { c.setAttribute("opacity", fc.toFixed(2)); });
    }
    return {
      inicia: monta,
      zera: function (b) { para(b); monta(b); },
      roda: function (b) { if (!b._e) monta(b); b._e.fim = false; laco(b, function (t) { desenha(b, t); }); }
    };
  })());

  document.addEventListener("DOMContentLoaded", function () {
    ["lw-barras", "lw-cabo", "lw-serra", "lw-transfere", "lw-lewis"].forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
