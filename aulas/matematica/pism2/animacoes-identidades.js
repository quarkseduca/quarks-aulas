/* Animações de Identidades e equações do PISM II (Matemática).
   Mesma fábrica "laco" de animacoes-medidas.js e animacoes-pg.js; nomes com o prefixo ie- para não colidir.
   Regra: só se movem na tela aberta e depois que a figura aparece (data-anima-passo); ao sair da tela, o motor chama zera.
   Com prefers-reduced-motion, cada figura fica parada no quadro que mostra o conteúdo.
   - ie-relacao: o ponto M gira devagar no ciclo; o triângulo OPM mostra os catetos |cos| e |sen|, e a barra
     sen² + cos² fica sempre cheia (= 1), em qualquer quadrante.
   - ie-eq-seno: a reta y = √3/2 sobe e corta o ciclo em π/3 e 2π/3; os mesmos dois pontos aparecem no gráfico do seno:
     duas soluções por volta.
   - ie-eq-cosseno: a reta vertical x = −√2/2; o arco auxiliar π/4 se espelha em 3π/4 e 5π/4.
   - ie-tangente: a reta pelo centro gira até passar por T = √3 no eixo das tangentes e corta o ciclo em π/3 e 4π/3;
     embaixo, na reta real, as soluções se repetem a cada π.
   - ie-segundo-grau: as retas y = 1 e y = ½ (as raízes t = 1 e t = ½) marcam os três arcos π/6, π/2 e 5π/6. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#2F6BFF", forte: "#1E4FD8", clara: "#E8F0FF", media: "#CFE0FF", roxo: "#6551D1", titulo: "#3F2FA0",
              lilas: "#F1EEFD", linha: "#BFB6E6", amarelo: "#FFD10C", creme: "#FFF4C2", carvao: "#292B2C", cinza: "#5E5A70",
              vermelho: "#C2384F", verde: "#1F9D62", eixo: "#7F7A99", grade: "#ECE8FB" };
  var PI = Math.PI;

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
  function tela(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE, "aria-hidden": "true" }, box);
  }
  function br(x, casas) { return x.toFixed(casas).replace(".", ",").replace("-", "−"); }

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

  /* Ciclo desenhado: centro (cx, cy), raio R; devolve a função que leva o arco ao ponto. */
  function ciclo(svg, cx, cy, R, rotulos) {
    el("line", { x1: cx - R - 40, y1: cy, x2: cx + R + 40, y2: cy, stroke: COR.eixo, "stroke-width": "3" }, svg);
    el("line", { x1: cx, y1: cy + R + 40, x2: cx, y2: cy - R - 40, stroke: COR.eixo, "stroke-width": "3" }, svg);
    el("circle", { cx: cx, cy: cy, r: R, fill: "none", stroke: COR.carvao, "stroke-width": "4" }, svg);
    if (rotulos) {
      txt(svg, cx + R + 46, cy + 10, "cos", { "font-size": "24", fill: COR.cinza });
      txt(svg, cx + 10, cy - R - 46, "sen", { "font-size": "24", fill: COR.cinza });
    }
    return function (a) { return [cx + R * Math.cos(a), cy - R * Math.sin(a)]; };
  }
  function ponto(svg, cor) { return el("circle", { cx: 0, cy: 0, r: 11, fill: cor || COR.vermelho, stroke: "#fff", "stroke-width": "3", opacity: 0 }, svg); }
  function poe(c, xy, op) { c.setAttribute("cx", xy[0]); c.setAttribute("cy", xy[1]); if (op !== undefined) c.setAttribute("opacity", op); }

  /* 1. Relação fundamental: o triângulo dentro do ciclo e a barra sen² + cos² sempre cheia. */
  laco("ie-relacao", function (box) {
    var svg = tela(box, 520, 560), cx = 250, cy = 230, R = 170;
    var P = ciclo(svg, cx, cy, R, true);
    var e = { P: P, cx: cx, cy: cy, R: R };
    e.raio = el("line", { stroke: COR.carvao, "stroke-width": "4" }, svg);
    e.cat_c = el("line", { stroke: COR.d, "stroke-width": "8", "stroke-linecap": "round" }, svg);
    e.cat_s = el("line", { stroke: COR.vermelho, "stroke-width": "8", "stroke-linecap": "round" }, svg);
    e.reto = el("path", { fill: "none", stroke: COR.cinza, "stroke-width": "2.5" }, svg);
    e.M = ponto(svg, COR.amarelo); e.M.setAttribute("stroke", COR.carvao); e.M.setAttribute("opacity", 1);
    e.rM = txt(svg, 0, 0, "M", { "font-size": "28", fill: COR.carvao });
    e.r1 = txt(svg, 0, 0, "1", { "font-size": "28", fill: COR.carvao, "text-anchor": "middle" });
    // barra de comprimento 1 embaixo
    var bx = 40, by = 470, bw = 440;
    el("rect", { x: bx, y: by, width: bw, height: 40, rx: 10, fill: "#fff", stroke: COR.carvao, "stroke-width": "3" }, svg);
    e.bs = el("rect", { x: bx, y: by, width: 0, height: 40, rx: 8, fill: COR.vermelho, opacity: .85 }, svg);
    e.bc = el("rect", { x: bx, y: by, width: 0, height: 40, rx: 8, fill: COR.d, opacity: .85 }, svg);
    e.bx = bx; e.bw = bw;
    e.ts = txt(svg, bx, by - 14, "", { "font-size": "24", fill: COR.vermelho });
    e.tc = txt(svg, bx + bw, by - 14, "", { "font-size": "24", fill: COR.d, "text-anchor": "end" });
    txt(svg, bx + bw / 2, by + 78, "sen² + cos² = 1", { "font-size": "30", fill: COR.titulo, "text-anchor": "middle" });
    return e;
  }, function (e, t) {
    var a = 0.9 + 2 * PI * (t / 26), m = e.P(a), c = Math.cos(a), s = Math.sin(a);
    var px = m[0], pe = e.cy;
    e.raio.setAttribute("x1", e.cx); e.raio.setAttribute("y1", e.cy); e.raio.setAttribute("x2", m[0]); e.raio.setAttribute("y2", m[1]);
    e.cat_c.setAttribute("x1", e.cx); e.cat_c.setAttribute("y1", pe); e.cat_c.setAttribute("x2", px); e.cat_c.setAttribute("y2", pe);
    e.cat_s.setAttribute("x1", px); e.cat_s.setAttribute("y1", pe); e.cat_s.setAttribute("x2", px); e.cat_s.setAttribute("y2", m[1]);
    var dx = c >= 0 ? -16 : 16, dy = s >= 0 ? -16 : 16;
    e.reto.setAttribute("d", Math.abs(c) > .1 && Math.abs(s) > .1 ? "M" + (px + dx) + " " + pe + " v" + dy + " h" + (-dx) : "");
    poe(e.M, m);
    e.rM.setAttribute("x", m[0] + (c >= 0 ? 14 : -40)); e.rM.setAttribute("y", m[1] + (s >= 0 ? -12 : 34));
    e.r1.setAttribute("x", (e.cx + m[0]) / 2 - s * 22); e.r1.setAttribute("y", (e.cy + m[1]) / 2 - c * 22 + 10);
    var ws = e.bw * s * s;
    e.bs.setAttribute("width", ws);
    e.bc.setAttribute("x", e.bx + ws); e.bc.setAttribute("width", e.bw - ws);
    e.ts.textContent = "sen² = " + br(s * s, 2);
    e.tc.textContent = "cos² = " + br(c * c, 2);
  }, 0.4);

  /* Fábrica: ciclo com retas que o cortam; cada reta traz os seus pontos (arco e rótulo). */
  function cicloRetas(nome, retas, opc) {
    opc = opc || {};
    laco(nome, function (box) {
      var W = opc.grafico ? 1060 : 520, svg = tela(box, W, 470), cx = 240, cy = 235, R = 170;
      var P = ciclo(svg, cx, cy, R, true), e = { retas: [], aux: null };
      if (opc.aux) { // arco auxiliar no 1º quadrante, tracejado
        var a = opc.aux.ang, q = P(a);
        e.aux = { linha: el("line", { x1: cx, y1: cy, x2: q[0], y2: q[1], stroke: COR.verde, "stroke-width": "4", "stroke-dasharray": "10 7", opacity: 0 }, svg),
                  rot: txt(svg, q[0] + 12, q[1] - 8, opc.aux.rot, { "font-size": "26", fill: COR.verde, opacity: 0 }) };
      }
      var g = null;
      if (opc.grafico) { // gráfico do seno em [0, 2π] à direita
        var gx = 600, gw = 430, gy = cy, gh = R;
        el("line", { x1: gx - 10, y1: gy, x2: gx + gw + 20, y2: gy, stroke: COR.eixo, "stroke-width": "3" }, svg);
        el("line", { x1: gx, y1: gy + gh + 20, x2: gx, y2: gy - gh - 30, stroke: COR.eixo, "stroke-width": "3" }, svg);
        var d = "";
        for (var i = 0; i <= 120; i++) { var x = 2 * PI * i / 120; d += (i ? "L" : "M") + (gx + gw * x / (2 * PI)).toFixed(1) + " " + (gy - gh * Math.sin(x)).toFixed(1); }
        el("path", { d: d, fill: "none", stroke: COR.d, "stroke-width": "5" }, svg);
        [["π/2", .25], ["π", .5], ["3π/2", .75], ["2π", 1]].forEach(function (r) {
          el("line", { x1: gx + gw * r[1], y1: gy - 7, x2: gx + gw * r[1], y2: gy + 7, stroke: COR.eixo, "stroke-width": "3" }, svg);
          txt(svg, gx + gw * r[1], gy + 36, r[0], { "font-size": "22", fill: COR.cinza, "text-anchor": "middle" });
        });
        g = { gx: gx, gw: gw, gy: gy, gh: gh };
      }
      retas.forEach(function (r) {
        var o = { r: r, pts: [], rots: [], gpts: [], guias: [] };
        if (r.tipo === "h") {
          var y = cy - R * r.k;
          o.linha = el("line", { x1: cx - R - 30, y1: y, x2: cx - R - 30, y2: y, stroke: r.cor || COR.vermelho, "stroke-width": "4" }, svg);
          o.x0 = cx - R - 30; o.x1 = g ? g.gx + g.gw + 10 : cx + R + 30; o.y = y;
          o.rk = g ? txt(svg, cx - R - 34, y - 10, r.rot, { "font-size": "26", fill: r.cor || COR.vermelho, "text-anchor": "end", opacity: 0 })
                   : txt(svg, o.x1 + 8, y + 9, r.rot, { "font-size": "26", fill: r.cor || COR.vermelho, opacity: 0 });
        } else {
          var x = cx + R * r.k;
          o.linha = el("line", { x1: x, y1: cy + R + 30, x2: x, y2: cy + R + 30, stroke: r.cor || COR.vermelho, "stroke-width": "4" }, svg);
          o.y0 = cy + R + 30; o.y1 = cy - R - 30; o.x = x;
          o.rk = txt(svg, x, cy + R + 62, r.rot, { "font-size": "26", fill: r.cor || COR.vermelho, "text-anchor": "middle", opacity: 0 });
        }
        r.pts.forEach(function (p) {
          var q = P(p.ang);
          o.pts.push([ponto(svg, r.cor), q]);
          o.rots.push(txt(svg, q[0] + (Math.cos(p.ang) >= 0 ? 16 : -16), q[1] + (Math.sin(p.ang) >= 0 ? -16 : 36), p.rot,
                          { "font-size": "28", fill: COR.carvao, "text-anchor": Math.cos(p.ang) >= -0.01 ? "start" : "end", opacity: 0 }));
          if (g) {
            var gq = [g.gx + g.gw * p.ang / (2 * PI), g.gy - g.gh * Math.sin(p.ang)];
            o.gpts.push([ponto(svg, r.cor), gq]);
            o.guias.push(el("line", { x1: gq[0], y1: gq[1], x2: gq[0], y2: g.gy, stroke: COR.cinza, "stroke-width": "2", "stroke-dasharray": "6 6", opacity: 0 }, svg));
          }
        });
        e.retas.push(o);
      });
      if (opc.nota) e.nota = txt(svg, opc.grafico ? 815 : 260, 462, opc.nota, { "font-size": "26", fill: COR.titulo, "text-anchor": "middle", opacity: 0 });
      return e;
    }, function (e, t) {
      t = t % 12;
      var t0 = 0.3;
      if (e.aux) { var pa = suave((t - 0.3) / 0.8); e.aux.linha.setAttribute("opacity", pa); e.aux.rot.setAttribute("opacity", pa); t0 = 1.4; }
      e.retas.forEach(function (o, j) {
        var b = t0 + j * 2.4, p = suave((t - b) / 1.2);
        if (o.r.tipo === "h") o.linha.setAttribute("x2", o.x0 + (o.x1 - o.x0) * p);
        else o.linha.setAttribute("y2", o.y0 + (o.y1 - o.y0) * p);
        o.rk.setAttribute("opacity", p);
        o.pts.forEach(function (pp, i) {
          var q = suave((t - b - 1.2 - i * 0.5) / 0.5);
          poe(pp[0], pp[1], q); o.rots[i].setAttribute("opacity", q);
          if (o.gpts[i]) { var qg = suave((t - b - 1.6 - i * 0.5) / 0.5); poe(o.gpts[i][0], o.gpts[i][1], qg); o.guias[i].setAttribute("opacity", qg); }
        });
      });
      if (e.nota) e.nota.setAttribute("opacity", suave((t - t0 - e.retas.length * 2.4 - 0.6) / 0.6));
    }, 11);
  }

  cicloRetas("ie-eq-seno", [{ tipo: "h", k: Math.sqrt(3) / 2, rot: "√3/2", pts: [{ ang: PI / 3, rot: "π/3" }, { ang: 2 * PI / 3, rot: "2π/3" }] }],
             { grafico: true, nota: "duas soluções por volta" });
  cicloRetas("ie-eq-cosseno", [{ tipo: "v", k: -Math.SQRT2 / 2, rot: "−√2/2", pts: [{ ang: 3 * PI / 4, rot: "3π/4" }, { ang: 5 * PI / 4, rot: "5π/4" }] }],
             { aux: { ang: PI / 4, rot: "π/4" } });
  cicloRetas("ie-segundo-grau", [
    { tipo: "h", k: 1, rot: "t = 1", cor: COR.roxo, pts: [{ ang: PI / 2, rot: "π/2" }] },
    { tipo: "h", k: 0.5, rot: "t = ½", pts: [{ ang: PI / 6, rot: "π/6" }, { ang: 5 * PI / 6, rot: "5π/6" }] }]);

  /* 4. Tangente: a reta pelo centro gira até T = √3; os dois pontos opostos e as soluções a cada π. */
  laco("ie-tangente", function (box) {
    var svg = tela(box, 620, 600), cx = 230, cy = 270, R = 140;
    var P = ciclo(svg, cx, cy, R, false), e = { P: P, cx: cx, cy: cy, R: R };
    // eixo das tangentes, tangente ao ciclo em A = (1, 0)
    el("line", { x1: cx + R, y1: cy + 150, x2: cx + R, y2: cy - 270, stroke: COR.verde, "stroke-width": "4" }, svg);
    txt(svg, cx + R + 14, cy + 146, "tg", { "font-size": "24", fill: COR.verde });
    e.reta = el("line", { stroke: COR.vermelho, "stroke-width": "4" }, svg);
    e.T = ponto(svg, COR.verde);
    e.rT = txt(svg, cx + R + 18, 0, "√3", { "font-size": "28", fill: COR.verde, opacity: 0 });
    e.p1 = ponto(svg); e.p2 = ponto(svg);
    var q1 = P(PI / 3), q2 = P(4 * PI / 3);
    e.r1 = txt(svg, q1[0] + 18, q1[1] + 30, "π/3", { "font-size": "28", fill: COR.carvao, opacity: 0 });
    e.r2 = txt(svg, q2[0] - 86, q2[1] + 10, "4π/3", { "font-size": "28", fill: COR.carvao, opacity: 0 });
    // reta real com as soluções a cada π
    var ly = 540, lx = 30, lw = 560;
    el("line", { x1: lx, y1: ly, x2: lx + lw, y2: ly, stroke: COR.eixo, "stroke-width": "3" }, svg);
    e.sol = [];
    var sx = function (v) { return lx + 40 + (lw - 60) * v / (3 * PI); };
    [0, PI, 2 * PI, 3 * PI].forEach(function (v, i) {
      el("line", { x1: sx(v), y1: ly - 7, x2: sx(v), y2: ly + 7, stroke: COR.eixo, "stroke-width": "3" }, svg);
      txt(svg, sx(v), ly + 34, ["0", "π", "2π", "3π"][i], { "font-size": "22", fill: COR.cinza, "text-anchor": "middle" });
    });
    [PI / 3, 4 * PI / 3, 7 * PI / 3].forEach(function (v) {
      var c = el("circle", { cx: sx(v), cy: ly, r: 10, fill: COR.vermelho, opacity: 0 }, svg);
      e.sol.push(c);
    });
    e.salto = txt(svg, lx + lw / 2, ly - 26, "a cada π: x = π/3 + kπ", { "font-size": "26", fill: COR.vermelho, "text-anchor": "middle", opacity: 0 });
    return e;
  }, function (e, t) {
    t = t % 12;
    var a = (PI / 3) * suave((t - 0.3) / 2.2), ta = Math.tan(a);
    var L = e.R * 1.9, x1 = e.cx - L * Math.cos(a), y1 = e.cy + L * Math.sin(a), yT = e.cy - e.R * ta;
    e.reta.setAttribute("x1", x1); e.reta.setAttribute("y1", y1); e.reta.setAttribute("x2", e.cx + e.R); e.reta.setAttribute("y2", yT);
    poe(e.T, [e.cx + e.R, yT], 1);
    var pT = suave((t - 2.4) / 0.5);
    e.rT.setAttribute("y", yT + 10); e.rT.setAttribute("opacity", pT);
    var p1 = suave((t - 3.0) / 0.5), p2 = suave((t - 3.6) / 0.5);
    poe(e.p1, e.P(PI / 3), p1); e.r1.setAttribute("opacity", p1);
    poe(e.p2, e.P(4 * PI / 3), p2); e.r2.setAttribute("opacity", p2);
    e.sol.forEach(function (c, i) { c.setAttribute("opacity", suave((t - 4.6 - i * 0.7) / 0.5)); });
    e.salto.setAttribute("opacity", suave((t - 6.8) / 0.6));
  }, 11);
})();
