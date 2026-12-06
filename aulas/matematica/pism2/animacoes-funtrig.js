/* Animações de Funções trigonométricas do PISM II (Matemática).
   Mesma fábrica "laco" de animacoes-pg.js; nomes com o prefixo ft- para não colidir.
   Regra: só se movem na tela aberta e depois que a figura aparece (data-anima-passo); ao sair da tela, o motor chama zera.
   Com prefers-reduced-motion, cada figura fica parada no quadro que mostra o conteúdo.
   O desenhador de gráficos (plano, curva, ticks em múltiplos de π) é próprio deste arquivo.
   - ft-seno-ciclo: o ponto P gira no ciclo e a altura dele (o seno) desenha a senoide à direita, na mesma escala.
   - ft-cosseno-ciclo: igual, com a sombra horizontal (o cosseno) levada para o gráfico como altura.
   - ft-senoide: y = sen x de −π a 3π, com os pontos da tabela e o período 2π marcado.
   - ft-sen-cos: a senoide do seno desliza π/2 para a esquerda e cai sobre a do cosseno.
   - ft-ab: em y = a + b sen x, o b estica a onda (1, 2, −2) e o a ergue a onda inteira; a reta do centro acompanha.
   - ft-b: sen x, 2 sen x e −2 sen x desenhadas uma depois da outra.
   - ft-1mais2cos: y = 1 + 2 cos x com os cinco pontos da tabela e a faixa da imagem [−1, 3].
   - ft-periodo: em y = sen(cx), o c vai de 1 a 2 e a 1/2; a chave do período encolhe e estica.
   - ft-arco: y = 1 + sen(2x − π/2) com os cinco pontos da tabela de três colunas.
   - ft-mcu: P gira na circunferência de raio r; as sombras nos eixos são r cos α e r sen α.
   - ft-vaivem: a sombra de P no eixo horizontal empurra um pistão, que só vai e volta.
   - ft-mare: o barco sobe e desce com a maré enquanto a curva h(t) = 3 + 2 sen(πt/6) se desenha, hora a hora.
   - ft-temp: o modelo de temperatura do dia, com a mínima às 3 h e a máxima às 15 h.
   - ft-roda: a roda-gigante gira e a altura da cadeira, h(t) = 10 − 8 cos(πt/2), se desenha ao lado. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var PI = Math.PI;
  var COR = { d: "#2F6BFF", forte: "#1E4FD8", clara: "#E8F0FF", media: "#CFE0FF", roxo: "#6551D1", titulo: "#3F2FA0",
              lilas: "#F1EEFD", linha: "#BFB6E6", amarelo: "#FFD10C", creme: "#FFF4C2", carvao: "#292B2C", cinza: "#5E5A70",
              vermelho: "#C2384F", verde: "#1F9D62", eixo: "#7F7A99", grade: "#ECE8FB", agua: "#9CC3FF" };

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
  function mistura(a, b, p) { return a + (b - a) * p; }
  function tela(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE, "aria-hidden": "true" }, box);
  }
  function br(x, casas) {
    var s = (casas === undefined ? String(x) : x.toFixed(casas)).replace(".", ",");
    return s.replace("-", "−");
  }
  /* rótulo de múltiplo de π/2 (k meios de π) */
  function rotPi(k) {
    if (k === 0) return "0";
    var s = k < 0 ? "−" : "", a = Math.abs(k);
    if (a % 2 === 0) { var n = a / 2; return s + (n === 1 ? "" : n) + "π"; }
    return s + (a === 1 ? "" : a) + "π/2";
  }
  function ticksPi(k0, k1) { var r = []; for (var k = k0; k <= k1; k++) if (k !== 0) r.push([k * PI / 2, rotPi(k)]); return r; }

  /* Plano cartesiano: o = {x0, y0, larg, alt (px), xa, xb, ya, yb, tx: [[v, rot]], ty: [[v, rot]], nomeX, nomeY} */
  function plano(svg, o) {
    var P = {
      X: function (v) { return o.x0 + (v - o.xa) / (o.xb - o.xa) * o.larg; },
      Y: function (v) { return o.y0 + (o.yb - v) / (o.yb - o.ya) * o.alt; }
    };
    var ox = P.X(Math.max(o.xa, Math.min(o.xb, 0))), oy = P.Y(Math.max(o.ya, Math.min(o.yb, 0)));
    (o.ty || []).forEach(function (t) {
      el("line", { x1: o.x0, y1: P.Y(t[0]), x2: o.x0 + o.larg, y2: P.Y(t[0]), stroke: COR.grade, "stroke-width": "2" }, svg);
    });
    (o.tx || []).forEach(function (t) {
      el("line", { x1: P.X(t[0]), y1: o.y0, x2: P.X(t[0]), y2: o.y0 + o.alt, stroke: COR.grade, "stroke-width": "2" }, svg);
    });
    el("line", { x1: o.x0 - 10, y1: oy, x2: o.x0 + o.larg + 18, y2: oy, stroke: COR.eixo, "stroke-width": "3" }, svg);
    el("line", { x1: ox, y1: o.y0 + o.alt + 10, x2: ox, y2: o.y0 - 18, stroke: COR.eixo, "stroke-width": "3" }, svg);
    var fs = o.fonte || 22;
    (o.tx || []).forEach(function (t) {
      el("line", { x1: P.X(t[0]), y1: oy - 6, x2: P.X(t[0]), y2: oy + 6, stroke: COR.eixo, "stroke-width": "3" }, svg);
      txt(svg, P.X(t[0]), oy + fs + 12, t[1], { "text-anchor": "middle", "font-size": fs, fill: COR.cinza, "font-weight": "700", "paint-order": "stroke", stroke: "#fff", "stroke-width": "6", "stroke-linejoin": "round" });
    });
    (o.ty || []).forEach(function (t) {
      txt(svg, ox - 12, P.Y(t[0]) + 8, t[1], { "text-anchor": "end", "font-size": fs, fill: COR.cinza, "font-weight": "700" });
    });
    if (o.nomeX) txt(svg, o.x0 + o.larg + 22, oy + 8, o.nomeX, { "font-size": fs + 2, fill: COR.cinza, "font-style": "italic" });
    if (o.nomeY) txt(svg, ox + 12, o.y0 - 10, o.nomeY, { "font-size": fs + 2, fill: COR.cinza, "font-style": "italic" });
    return P;
  }
  function caminho(P, f, a, b, n) {
    n = n || 160;
    var d = "";
    for (var i = 0; i <= n; i++) { var x = a + (b - a) * i / n; d += (i ? "L" : "M") + P.X(x).toFixed(1) + " " + P.Y(f(x)).toFixed(1) + " "; }
    return d;
  }
  function desenhaTraco(path, p) {
    var L = path.getTotalLength();
    if (p >= 1) { path.removeAttribute("stroke-dasharray"); path.removeAttribute("stroke-dashoffset"); return; }
    path.setAttribute("stroke-dasharray", L);
    path.setAttribute("stroke-dashoffset", L * (1 - p));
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

  /* Gráfico estático que se desenha: curvas uma depois da outra, depois pontos e retas.
     cfg = {w, h, plano, curvas: [{f, a, b, cor, larg, tracejo, rot: [x, y, texto]}], pontos: [[x, y, rot, dx, dy]], retas: [{y, cor, rot}], ciclo} */
  function grafico(nome, cfg) {
    var ciclo = cfg.ciclo || 10, dur = cfg.dur || 1.8;
    laco(nome, function (box) {
      var svg = tela(box, cfg.w, cfg.h), P = plano(svg, cfg.plano), e = { curvas: [], rots: [], pts: [], retas: [] };
      (cfg.retas || []).forEach(function (r) {
        var g = el("g", { opacity: 0 }, svg);
        el("line", { x1: cfg.plano.x0, y1: P.Y(r.y), x2: cfg.plano.x0 + cfg.plano.larg, y2: P.Y(r.y), stroke: r.cor || COR.vermelho, "stroke-width": "3", "stroke-dasharray": "10 8" }, g);
        if (r.rot) txt(svg === null ? g : g, cfg.plano.x0 + cfg.plano.larg - 6, P.Y(r.y) - 12, r.rot, { "text-anchor": "end", "font-size": "24", fill: r.cor || COR.vermelho });
        e.retas.push(g);
      });
      cfg.curvas.forEach(function (c) {
        var a = c.a === undefined ? cfg.plano.xa : c.a, b = c.b === undefined ? cfg.plano.xb : c.b;
        e.curvas.push(el("path", { d: caminho(P, c.f, a, b), fill: "none", stroke: c.cor || COR.d, "stroke-width": c.larg || 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, svg));
        e.rots.push(c.rot ? txt(svg, P.X(c.rot[0]), P.Y(c.rot[1]), c.rot[2], { "font-size": c.rot[3] || "26", fill: c.cor || COR.d, opacity: 0, "text-anchor": c.rot[4] || "start" }) : null);
      });
      (cfg.pontos || []).forEach(function (p) {
        var g = el("g", { opacity: 0 }, svg);
        el("circle", { cx: P.X(p[0]), cy: P.Y(p[1]), r: 9, fill: p[5] || COR.amarelo, stroke: COR.carvao, "stroke-width": "2.5" }, g);
        if (p[2]) txt(g, P.X(p[0]) + (p[3] || 0), P.Y(p[1]) + (p[4] === undefined ? -16 : p[4]), p[2], { "text-anchor": "middle", "font-size": "22", fill: COR.carvao });
        e.pts.push(g);
      });
      e.tracejos = cfg.curvas.map(function (c) { return c.tracejo || null; });
      return e;
    }, function (e, t) {
      t = Math.min(t, ciclo - 0.5); /* desenha uma vez e fica: refazer o traço a cada volta piscava */
      var t0 = 0.4;
      e.curvas.forEach(function (c, i) {
        var p = suave((t - t0 - i * (dur + 0.4)) / dur);
        desenhaTraco(c, p);
        if (p >= 1 && e.tracejos[i]) c.setAttribute("stroke-dasharray", e.tracejos[i]);
        if (e.rots[i]) e.rots[i].setAttribute("opacity", suave((t - t0 - i * (dur + 0.4) - dur * 0.7) / 0.5));
      });
      var tp = t0 + e.curvas.length * (dur + 0.4);
      e.pts.forEach(function (g, i) { g.setAttribute("opacity", suave((t - tp - i * 0.35) / 0.4)); });
      var tr = tp + e.pts.length * 0.35 + 0.2;
      e.retas.forEach(function (g, i) { g.setAttribute("opacity", suave((t - tr - i * 0.5) / 0.5)); });
    }, ciclo - 0.5);
  }

  /* 1 e 2. Ciclo ao lado do gráfico: o seno (altura) ou o cosseno (sombra horizontal) desenha a curva. */
  function cicloGrafico(nome, modo) {
    laco(nome, function (box) {
      var svg = tela(box, 1700, 460), cx = 220, cy = 230, r = 170;
      var P = plano(svg, { x0: 500, y0: cy - r, larg: 1080, alt: 2 * r, xa: 0, xb: 2 * PI, ya: -1, yb: 1,
                            tx: ticksPi(1, 4), ty: [[1, "1"], [-1, "−1"]], nomeX: "x", nomeY: "y", fonte: 24 });
      el("line", { x1: cx - r - 24, y1: cy, x2: cx + r + 24, y2: cy, stroke: COR.eixo, "stroke-width": "3" }, svg);
      el("line", { x1: cx, y1: cy + r + 24, x2: cx, y2: cy - r - 24, stroke: COR.eixo, "stroke-width": "3" }, svg);
      el("circle", { cx: cx, cy: cy, r: r, fill: COR.clara, "fill-opacity": "0.5", stroke: COR.carvao, "stroke-width": "4" }, svg);
      txt(svg, cx + r + 6, cy + 30, "A", { "font-size": "24", fill: COR.carvao });
      var e = { cx: cx, cy: cy, r: r, P: P, modo: modo };
      e.arco = el("path", { fill: "none", stroke: COR.vermelho, "stroke-width": "6", "stroke-linecap": "round" }, svg);
      e.raio = el("line", { stroke: COR.carvao, "stroke-width": "3" }, svg);
      e.guia = el("line", { stroke: COR.cinza, "stroke-width": "2", "stroke-dasharray": "6 6" }, svg);
      e.seg = el("line", { stroke: modo === "sen" ? COR.d : COR.roxo, "stroke-width": "7", "stroke-linecap": "round" }, svg);
      e.segG = el("line", { stroke: modo === "sen" ? COR.d : COR.roxo, "stroke-width": "7", "stroke-linecap": "round" }, svg);
      e.curva = el("path", { fill: "none", stroke: modo === "sen" ? COR.d : COR.roxo, "stroke-width": "5", "stroke-linecap": "round" }, svg);
      e.pc = el("circle", { r: 12, fill: COR.amarelo, stroke: COR.carvao, "stroke-width": "3" }, svg);
      e.pg = el("circle", { r: 10, fill: COR.amarelo, stroke: COR.carvao, "stroke-width": "3" }, svg);
      e.rotP = txt(svg, 0, 0, "P", { "font-size": "26", fill: COR.carvao });
      e.rotV = txt(svg, 0, 0, "", { "font-size": "24", fill: modo === "sen" ? COR.forte : COR.roxo });
      return e;
    }, function (e, t) {
      t = t % 9.5;
      var th = 2 * PI * suave(t / 7.5) * 0.999 + 0.0005;
      if (t > 7.5) th = 2 * PI;
      var px = e.cx + e.r * Math.cos(th), py = e.cy - e.r * Math.sin(th);
      var big = th > PI ? 1 : 0;
      e.arco.setAttribute("d", "M" + (e.cx + e.r) + " " + e.cy + " A" + e.r + " " + e.r + " 0 " + big + " 0 " + px.toFixed(1) + " " + py.toFixed(1));
      e.raio.setAttribute("x1", e.cx); e.raio.setAttribute("y1", e.cy); e.raio.setAttribute("x2", px); e.raio.setAttribute("y2", py);
      var f = e.modo === "sen" ? Math.sin : Math.cos, v = f(th), gx = e.P.X(th), gy = e.P.Y(v);
      if (e.modo === "sen") {
        e.seg.setAttribute("x1", px); e.seg.setAttribute("y1", e.cy); e.seg.setAttribute("x2", px); e.seg.setAttribute("y2", py);
        e.guia.setAttribute("x1", px); e.guia.setAttribute("y1", py); e.guia.setAttribute("x2", gx); e.guia.setAttribute("y2", gy);
      } else {
        e.seg.setAttribute("x1", e.cx); e.seg.setAttribute("y1", e.cy); e.seg.setAttribute("x2", px); e.seg.setAttribute("y2", e.cy);
        e.guia.setAttribute("x1", px); e.guia.setAttribute("y1", py); e.guia.setAttribute("x2", px); e.guia.setAttribute("y2", e.cy);
      }
      e.segG.setAttribute("x1", gx); e.segG.setAttribute("y1", e.P.Y(0)); e.segG.setAttribute("x2", gx); e.segG.setAttribute("y2", gy);
      e.curva.setAttribute("d", caminho(e.P, f, 0, th, Math.max(2, Math.round(th * 30))));
      e.pc.setAttribute("cx", px); e.pc.setAttribute("cy", py);
      e.pg.setAttribute("cx", gx); e.pg.setAttribute("cy", gy);
      e.rotP.setAttribute("x", px + 14 * Math.cos(th) + (Math.cos(th) < 0 ? -26 : 4)); e.rotP.setAttribute("y", py - 16 * Math.sin(th) + 8);
      e.rotV.textContent = (e.modo === "sen" ? "sen x = " : "cos x = ") + br(v, 2);
      e.rotV.setAttribute("x", 1360); e.rotV.setAttribute("y", 40);
    }, 9);
  }
  cicloGrafico("ft-seno-ciclo", "sen");
  cicloGrafico("ft-cosseno-ciclo", "cos");

  /* 3. A senoide de −π a 3π, com os pontos da tabela. */
  var notaveis = [[0, 0], [PI / 6, 0.5], [PI / 2, 1], [5 * PI / 6, 0.5], [PI, 0], [7 * PI / 6, -0.5], [3 * PI / 2, -1], [11 * PI / 6, -0.5], [2 * PI, 0]];
  grafico("ft-senoide", {
    w: 1000, h: 400, ciclo: 11, dur: 2.4,
    plano: { x0: 60, y0: 70, larg: 860, alt: 260, xa: -PI, xb: 3 * PI, ya: -1.2, yb: 1.2, tx: ticksPi(-2, 6), ty: [[1, "1"], [-1, "−1"]], nomeX: "x", nomeY: "y" },
    curvas: [{ f: Math.sin, cor: COR.d, rot: [2.6 * PI, 1.12, "y = sen x"] }],
    pontos: notaveis.map(function (p) { return [p[0], p[1], ""]; })
  });

  /* 4. O seno desliza π/2 para a esquerda e vira o cosseno. */
  laco("ft-sen-cos", function (box) {
    var svg = tela(box, 1000, 400);
    var P = plano(svg, { x0: 60, y0: 70, larg: 860, alt: 260, xa: -PI, xb: 3 * PI, ya: -1.2, yb: 1.2, tx: ticksPi(-2, 6), ty: [[1, "1"], [-1, "−1"]], nomeX: "x", nomeY: "y" });
    var e = { P: P };
    e.cos = el("path", { d: caminho(P, Math.cos, -PI, 3 * PI), fill: "none", stroke: COR.roxo, "stroke-width": "5", "stroke-dasharray": "12 9", opacity: 0.85 }, svg);
    txt(svg, P.X(-0.95 * PI), 52, "y = cos x", { "font-size": "26", fill: COR.roxo });
    e.sen = el("path", { fill: "none", stroke: COR.d, "stroke-width": "5", "stroke-linecap": "round" }, svg);
    e.seta = txt(svg, P.X(PI / 2), P.Y(1) - 18, "", { "text-anchor": "middle", "font-size": "26", fill: COR.vermelho });
    e.rot = txt(svg, P.X(2.2 * PI), 52, "", { "font-size": "26", fill: COR.d });
    return e;
  }, function (e, t) {
    t = t % 9;
    var d = (PI / 2) * suave((t - 1.5) / 3);
    e.sen.setAttribute("d", caminho(e.P, function (x) { return Math.sin(x + d); }, -PI, 3 * PI));
    e.rot.textContent = d < 0.01 ? "y = sen x" : (d > PI / 2 - 0.01 ? "y = sen(x + π/2)" : "deslizando…");
    e.seta.textContent = d > 0.01 && d < PI / 2 - 0.01 ? "← π/2" : "";
    e.seta.setAttribute("x", e.P.X(PI / 2 - d));
  }, 8.5);

  /* 5. Os parâmetros a e b: a onda estica, inverte e sobe. */
  laco("ft-ab", function (box) {
    var svg = tela(box, 1000, 470);
    var P = plano(svg, { x0: 70, y0: 50, larg: 840, alt: 360, xa: 0, xb: 2 * PI, ya: -3, yb: 4, tx: ticksPi(1, 4), ty: [[-2, "−2"], [-1, "−1"], [1, "1"], [2, "2"], [3, "3"]], nomeX: "x", nomeY: "y" });
    var e = { P: P };
    el("path", { d: caminho(P, Math.sin, 0, 2 * PI), fill: "none", stroke: COR.linha, "stroke-width": "4", "stroke-dasharray": "10 8" }, svg);
    e.centro = el("line", { x1: 70, x2: 910, stroke: COR.vermelho, "stroke-width": "3", "stroke-dasharray": "8 8" }, svg);
    e.onda = el("path", { fill: "none", stroke: COR.d, "stroke-width": "6", "stroke-linecap": "round" }, svg);
    e.lei = txt(svg, 600, 34, "", { "font-size": "32", fill: COR.forte });
    e.amp = el("line", { stroke: COR.verde, "stroke-width": "5" }, svg);
    e.rotAmp = txt(svg, 0, 0, "", { "font-size": "24", fill: COR.verde });
    return e;
  }, function (e, t) {
    t = t % 14;
    // etapas: b 1 → 2 (1 a 2,5 s); b 2 → −2 (4 a 6 s); a 0 → 1 (7,5 a 9 s); depois volta ao começo (12 a 13,5 s)
    var b = 1 + suave((t - 1) / 1.5) - 4 * suave((t - 4) / 2), a = suave((t - 7.5) / 1.5);
    var volta = suave((t - 12) / 1.5);
    b = mistura(b, 1, volta); a = mistura(a, 0, volta);
    var P = e.P;
    e.onda.setAttribute("d", caminho(P, function (x) { return a + b * Math.sin(x); }, 0, 2 * PI));
    e.centro.setAttribute("y1", P.Y(a)); e.centro.setAttribute("y2", P.Y(a));
    var xm = PI / 2;
    e.amp.setAttribute("x1", P.X(xm)); e.amp.setAttribute("x2", P.X(xm));
    e.amp.setAttribute("y1", P.Y(a)); e.amp.setAttribute("y2", P.Y(a + b));
    e.rotAmp.textContent = "|b| = " + br(Math.abs(Math.round(b * 10) / 10));
    e.rotAmp.setAttribute("x", P.X(xm) + 14); e.rotAmp.setAttribute("y", P.Y(a + b / 2) + 8);
    var bs = Math.round(b * 10) / 10, as = Math.round(a * 10) / 10;
    e.lei.textContent = "y = " + (as ? br(as) + " + " : "") + (bs === 1 ? "" : (bs === -1 ? "−" : br(bs) + " ")) + "sen x";
  }, 10);

  /* 6. O fator b: sen x, 2 sen x, −2 sen x. */
  grafico("ft-b", {
    w: 1000, h: 420, ciclo: 10,
    plano: { x0: 60, y0: 40, larg: 860, alt: 340, xa: 0, xb: 2 * PI, ya: -2.5, yb: 2.5, tx: ticksPi(1, 4), ty: [[-2, "−2"], [-1, "−1"], [1, "1"], [2, "2"]], nomeX: "x", nomeY: "y" },
    curvas: [
      { f: Math.sin, cor: COR.linha, rot: [0.62 * PI, 1.12, "sen x", "24"], tracejo: "10 8" },
      { f: function (x) { return 2 * Math.sin(x); }, cor: COR.d, rot: [0.62 * PI, 2.12, "2 sen x", "24"] },
      { f: function (x) { return -2 * Math.sin(x); }, cor: COR.vermelho, rot: [1.62 * PI, 2.12, "−2 sen x", "24"] }
    ]
  });

  /* 7. y = 1 + 2 cos x: a faixa da imagem e os cinco pontos. */
  grafico("ft-1mais2cos", {
    w: 900, h: 440, ciclo: 9,
    plano: { x0: 70, y0: 40, larg: 740, alt: 340, xa: 0, xb: 2 * PI, ya: -1.5, yb: 3.5, tx: ticksPi(1, 4), ty: [[-1, "−1"], [1, "1"], [2, "2"], [3, "3"]], nomeX: "x", nomeY: "y" },
    curvas: [{ f: function (x) { return 1 + 2 * Math.cos(x); }, cor: COR.d, rot: [0.42 * PI, 3.1, "y = 1 + 2 cos x", "26"] }],
    pontos: [[0, 3, "(0, 3)", 40, 6], [PI / 2, 1, ""], [PI, -1, "(π, −1)", 0, 34], [3 * PI / 2, 1, ""], [2 * PI, 3, "(2π, 3)", -40, 6]],
    retas: [{ y: 1, cor: COR.vermelho, rot: "centro y = 1" }]
  });

  /* 8. O parâmetro c: o período encolhe e estica. */
  laco("ft-periodo", function (box) {
    var svg = tela(box, 1000, 430);
    var P = plano(svg, { x0: 60, y0: 90, larg: 860, alt: 260, xa: 0, xb: 4 * PI, ya: -1.2, yb: 1.2, tx: ticksPi(1, 8), ty: [[1, "1"], [-1, "−1"]], nomeX: "x", nomeY: "y" });
    var e = { P: P };
    el("path", { d: caminho(P, Math.sin, 0, 4 * PI), fill: "none", stroke: COR.linha, "stroke-width": "4", "stroke-dasharray": "10 8" }, svg);
    e.onda = el("path", { fill: "none", stroke: COR.d, "stroke-width": "6", "stroke-linecap": "round" }, svg);
    e.chave = el("path", { fill: "none", stroke: COR.vermelho, "stroke-width": "4" }, svg);
    e.rotP = txt(svg, 0, 0, "", { "text-anchor": "middle", "font-size": "26", fill: COR.vermelho });
    e.lei = txt(svg, 60, 30, "", { "font-size": "30", fill: COR.forte });
    return e;
  }, function (e, t) {
    t = t % 15;
    // c: 1 → 2 (1 a 2,5 s), 2 → 1/2 (5 a 7 s), 1/2 → 1 (11 a 12,5 s)
    var c = 1 + suave((t - 1) / 1.5) - 1.5 * suave((t - 5) / 2) + 0.5 * suave((t - 11) / 1.5);
    var P = e.P, p = 2 * PI / c;
    e.onda.setAttribute("d", caminho(P, function (x) { return Math.sin(c * x); }, 0, 4 * PI, 260));
    var y = P.Y(-1.2) + 6;
    e.chave.setAttribute("d", "M" + P.X(0) + " " + (y - 10) + " L" + P.X(0) + " " + y + " L" + P.X(p) + " " + y + " L" + P.X(p) + " " + (y - 10));
    e.rotP.setAttribute("x", P.X(p / 2)); e.rotP.setAttribute("y", y + 32);
    var cs = Math.abs(c - 2) < 0.02 ? "2" : (Math.abs(c - 0.5) < 0.02 ? "1/2" : (Math.abs(c - 1) < 0.02 ? "1" : br(Math.round(c * 100) / 100)));
    var ps = cs === "2" ? "π" : (cs === "1/2" ? "4π" : (cs === "1" ? "2π" : br(Math.round(p / PI * 100) / 100) + "π"));
    e.rotP.textContent = "p = " + ps;
    e.lei.textContent = "y = sen(" + (cs === "1" ? "" : cs + "·") + "x)    c = " + cs + "    p = 2π/c = " + ps;
  }, 3);

  /* 9. y = 1 + sen(2x − π/2): pontos da tabela de três colunas. */
  grafico("ft-arco", {
    w: 900, h: 400, ciclo: 9,
    plano: { x0: 70, y0: 40, larg: 740, alt: 300, xa: 0, xb: 3 * PI / 2, ya: -0.5, yb: 2.5, tx: [[PI / 4, "π/4"], [PI / 2, "π/2"], [3 * PI / 4, "3π/4"], [PI, "π"], [5 * PI / 4, "5π/4"]], ty: [[1, "1"], [2, "2"]], nomeX: "x", nomeY: "y" },
    curvas: [{ f: function (x) { return 1 + Math.sin(2 * x - PI / 2); }, cor: COR.d, rot: [0.02 * PI, 2.3, "y = 1 + sen(2x − π/2)", "26"] }],
    pontos: [[PI / 4, 1, ""], [PI / 2, 2, "máx", 0, -16], [3 * PI / 4, 1, ""], [PI, 0, "mín", 0, 34], [5 * PI / 4, 1, ""]]
  });

  /* 10 e 11. O ponto que gira; a sombra dele vira um vaivém. */
  function giro(nome, comPistao) {
    laco(nome, function (box) {
      var w = comPistao ? 760 : 620, svg = tela(box, w, comPistao ? 560 : 460), cx = comPistao ? 380 : 300, cy = 230, r = 170;
      el("line", { x1: cx - r - 40, y1: cy, x2: cx + r + 40, y2: cy, stroke: COR.eixo, "stroke-width": "3" }, svg);
      el("line", { x1: cx, y1: cy + r + 30, x2: cx, y2: cy - r - 30, stroke: COR.eixo, "stroke-width": "3" }, svg);
      el("circle", { cx: cx, cy: cy, r: r, fill: COR.clara, "fill-opacity": "0.5", stroke: COR.carvao, "stroke-width": "4" }, svg);
      txt(svg, cx + r + 8, cy + 30, "A", { "font-size": "24", fill: COR.carvao });
      var e = { cx: cx, cy: cy, r: r, pistao: comPistao };
      e.ang = el("path", { fill: "none", stroke: COR.vermelho, "stroke-width": "4" }, svg);
      e.rotA = txt(svg, cx + 46, cy - 14, "α", { "font-size": "26", fill: COR.vermelho, "font-style": "italic", "paint-order": "stroke", stroke: "#fff", "stroke-width": "6", "stroke-linejoin": "round" });
      e.sx = el("line", { stroke: COR.roxo, "stroke-width": "7", "stroke-linecap": "round" }, svg);
      e.sy = el("line", { stroke: COR.d, "stroke-width": "7", "stroke-linecap": "round", opacity: comPistao ? 0 : 1 }, svg);
      e.gv = el("line", { stroke: COR.cinza, "stroke-width": "2", "stroke-dasharray": "6 6" }, svg);
      e.raio = el("line", { stroke: COR.carvao, "stroke-width": "3" }, svg);
      e.p = el("circle", { r: 12, fill: COR.amarelo, stroke: COR.carvao, "stroke-width": "3" }, svg);
      e.rotP = txt(svg, 0, 0, "P", { "font-size": "26", fill: COR.carvao });
      if (!comPistao) {
        e.rx = txt(svg, 0, 0, "r cos α", { "font-size": "22", fill: COR.roxo, "text-anchor": "middle", "paint-order": "stroke", stroke: "#fff", "stroke-width": "6", "stroke-linejoin": "round" });
        e.ry = txt(svg, 0, 0, "r sen α", { "font-size": "22", fill: COR.forte, "paint-order": "stroke", stroke: "#fff", "stroke-width": "6", "stroke-linejoin": "round" });
      } else {
        var yc = cy + r + 70;
        el("rect", { x: cx - r - 60, y: yc - 34, width: 2 * r + 120, height: 68, rx: 14, fill: COR.lilas, stroke: COR.linha, "stroke-width": "3" }, svg);
        e.bloco = el("rect", { y: yc - 28, width: 56, height: 56, rx: 10, fill: COR.roxo, stroke: COR.carvao, "stroke-width": "3" }, svg);
        e.haste = el("line", { y1: yc, y2: yc, stroke: COR.carvao, "stroke-width": "8", "stroke-linecap": "round" }, svg);
        e.yc = yc;
        txt(svg, cx - r, yc + 70, "−r", { "font-size": "24", fill: COR.cinza, "text-anchor": "middle" });
        txt(svg, cx + r, yc + 70, "r", { "font-size": "24", fill: COR.cinza, "text-anchor": "middle" });
        txt(svg, cx, yc + 70, "0", { "font-size": "24", fill: COR.cinza, "text-anchor": "middle" });
      }
      return e;
    }, function (e, t) {
      var a = 2 * PI * (t % 6) / 6 + 0.9;
      var px = e.cx + e.r * Math.cos(a), py = e.cy - e.r * Math.sin(a), ar = 40;
      var am = ((a % (2 * PI)) + 2 * PI) % (2 * PI);
      e.ang.setAttribute("d", "M" + (e.cx + ar) + " " + e.cy + " A" + ar + " " + ar + " 0 " + (am > PI ? 1 : 0) + " 0 " + (e.cx + ar * Math.cos(a)).toFixed(1) + " " + (e.cy - ar * Math.sin(a)).toFixed(1));
      e.rotA.setAttribute("x", e.cx + 56 * Math.cos(am / 2) - 6); e.rotA.setAttribute("y", e.cy - 56 * Math.sin(am / 2) + 8);
      e.raio.setAttribute("x1", e.cx); e.raio.setAttribute("y1", e.cy); e.raio.setAttribute("x2", px); e.raio.setAttribute("y2", py);
      e.sx.setAttribute("x1", e.cx); e.sx.setAttribute("y1", e.cy); e.sx.setAttribute("x2", px); e.sx.setAttribute("y2", e.cy);
      e.sy.setAttribute("x1", px); e.sy.setAttribute("y1", e.cy); e.sy.setAttribute("x2", px); e.sy.setAttribute("y2", py);
      e.p.setAttribute("cx", px); e.p.setAttribute("cy", py);
      e.rotP.setAttribute("x", px + (Math.cos(a) < 0 ? -34 : 16)); e.rotP.setAttribute("y", py + (Math.sin(a) > 0 ? -12 : 30));
      if (!e.pistao) {
        e.gv.setAttribute("x1", px); e.gv.setAttribute("y1", py); e.gv.setAttribute("x2", px); e.gv.setAttribute("y2", e.cy);
        e.rx.setAttribute("x", (e.cx + px) / 2); e.rx.setAttribute("y", e.cy + (Math.sin(a) > 0 ? 32 : -50));
        e.ry.setAttribute("x", px + (Math.cos(a) < 0 ? -100 : 12)); e.ry.setAttribute("y", (e.cy + py) / 2 + 8);
      } else {
        e.gv.setAttribute("x1", px); e.gv.setAttribute("y1", py); e.gv.setAttribute("x2", px); e.gv.setAttribute("y2", e.yc - 30);
        e.bloco.setAttribute("x", px - 28);
        e.haste.setAttribute("x1", e.cx - e.r - 56); e.haste.setAttribute("x2", px - 28);
      }
    }, 0.6);
  }
  giro("ft-mcu", false);
  giro("ft-vaivem", true);

  /* 12. A maré: o barco acompanha h(t) = 3 + 2 sen(πt/6), e a curva se desenha hora a hora. */
  laco("ft-mare", function (box) {
    var svg = tela(box, 1700, 440);
    // porto à esquerda: régua de 0 a 6 m
    var x0 = 40, base = 390, esc = 52;
    el("rect", { x: x0, y: base - 6 * esc - 10, width: 300, height: 6 * esc + 10, fill: "#fff", stroke: COR.linha, "stroke-width": "2", rx: 10 }, svg);
    var e = { base: base, esc: esc };
    e.agua = el("rect", { x: x0 + 2, width: 296, fill: COR.agua, "fill-opacity": "0.75" }, svg);
    for (var m = 0; m <= 6; m++) {
      el("line", { x1: x0 + 250, y1: base - m * esc, x2: x0 + 296, y2: base - m * esc, stroke: COR.carvao, "stroke-width": "2" }, svg);
      txt(svg, x0 + 244, base - m * esc + 8, m + " m", { "text-anchor": "end", "font-size": "20", fill: COR.cinza, "font-weight": "700" });
    }
    e.barco = el("g", {}, svg);
    el("path", { d: "M-60 0 L60 0 L42 26 L-42 26 Z", fill: COR.roxo, stroke: COR.carvao, "stroke-width": "3" }, e.barco);
    el("line", { x1: 0, y1: 0, x2: 0, y2: -60, stroke: COR.carvao, "stroke-width": "4" }, e.barco);
    el("path", { d: "M4 -58 L44 -14 L4 -14 Z", fill: COR.amarelo, stroke: COR.carvao, "stroke-width": "2" }, e.barco);
    var P = plano(svg, { x0: 470, y0: base - 6 * esc, larg: 1120, alt: 6 * esc, xa: 0, xb: 24, ya: 0, yb: 6,
                          tx: [[3, "3 h"], [6, "6 h"], [9, "9 h"], [12, "12 h"], [15, "15 h"], [18, "18 h"], [21, "21 h"], [24, "24 h"]],
                          ty: [[1, "1"], [3, "3"], [5, "5"]], nomeX: "t", nomeY: "h (m)" });
    e.P = P;
    el("line", { x1: P.X(0), y1: P.Y(3), x2: P.X(24), y2: P.Y(3), stroke: COR.vermelho, "stroke-width": "2", "stroke-dasharray": "8 8" }, svg);
    e.curva = el("path", { fill: "none", stroke: COR.d, "stroke-width": "5", "stroke-linecap": "round" }, svg);
    e.pt = el("circle", { r: 10, fill: COR.amarelo, stroke: COR.carvao, "stroke-width": "3" }, svg);
    e.relogio = txt(svg, P.X(12), 26, "", { "text-anchor": "middle", "font-size": "28", fill: COR.forte });
    return e;
  }, function (e, t) {
    t = t % 12;
    var hora = 24 * suave(t / 10), f = function (x) { return 3 + 2 * Math.sin(PI * x / 6); }, h = f(hora);
    var nivel = e.base - h * e.esc;
    e.agua.setAttribute("y", nivel); e.agua.setAttribute("height", e.base - nivel);
    e.barco.setAttribute("transform", "translate(150 " + (nivel - 14).toFixed(1) + ")");
    e.curva.setAttribute("d", caminho(e.P, f, 0, Math.max(0.01, hora), Math.max(2, Math.round(hora * 8))));
    e.pt.setAttribute("cx", e.P.X(hora)); e.pt.setAttribute("cy", e.P.Y(h));
    var hh = Math.floor(hora), mm = Math.floor((hora - hh) * 60);
    e.relogio.textContent = (hh < 10 ? "0" : "") + hh + ":" + (mm < 10 ? "0" : "") + mm + "   h = " + br(h, 1) + " m";
  }, 11);

  /* 13. Temperatura do dia: T(t) = 20 + 5 sen(π(t − 9)/12). */
  grafico("ft-temp", {
    w: 1000, h: 420, ciclo: 9,
    plano: { x0: 80, y0: 30, larg: 840, alt: 320, xa: 0, xb: 24, ya: 12, yb: 27,
             tx: [[3, "3"], [6, "6"], [9, "9"], [12, "12"], [15, "15"], [18, "18"], [21, "21"], [24, "24"]],
             ty: [[15, "15"], [20, "20"], [25, "25"]], nomeX: "t (h)", nomeY: "T (°C)" },
    curvas: [{ f: function (x) { return 20 + 5 * Math.sin(PI * (x - 9) / 12); }, cor: COR.d }],
    pontos: [[3, 15, "mínima 15 °C às 3 h", 30, 36], [15, 25, "máxima 25 °C às 15 h", 0, -18, COR.vermelho]],
    retas: [{ y: 20, cor: COR.cinza, rot: "centro 20 °C" }]
  });

  /* 14. A roda-gigante: centro a 10 m, raio 8 m, volta em 4 min; a altura da cadeira se desenha ao lado. */
  laco("ft-roda", function (box) {
    var svg = tela(box, 1700, 460), esc = 20, chao = 430, cx = 230, cy = chao - 10 * esc, r = 8 * esc;
    el("line", { x1: 20, y1: chao, x2: 450, y2: chao, stroke: COR.carvao, "stroke-width": "4" }, svg);
    el("path", { d: "M" + (cx - 90) + " " + chao + " L" + cx + " " + cy + " L" + (cx + 90) + " " + chao, fill: "none", stroke: COR.cinza, "stroke-width": "6" }, svg);
    var e = { cx: cx, cy: cy, r: r, esc: esc, chao: chao };
    e.roda = el("g", {}, svg);
    el("circle", { cx: 0, cy: 0, r: r, fill: "none", stroke: COR.roxo, "stroke-width": "6" }, e.roda);
    for (var k = 0; k < 8; k++) {
      var a = k * PI / 4;
      el("line", { x1: 0, y1: 0, x2: r * Math.cos(a), y2: r * Math.sin(a), stroke: COR.linha, "stroke-width": "3" }, e.roda);
    }
    e.roda.setAttribute("transform", "translate(" + cx + " " + cy + ")");
    e.cad = el("rect", { width: 34, height: 28, rx: 6, fill: COR.amarelo, stroke: COR.carvao, "stroke-width": "3" }, svg);
    e.alt = el("line", { stroke: COR.d, "stroke-width": "4", "stroke-dasharray": "8 6" }, svg);
    var P = plano(svg, { x0: 560, y0: chao - 20 * esc, larg: 1040, alt: 20 * esc, xa: 0, xb: 8, ya: 0, yb: 20,
                          tx: [[1, "1"], [2, "2"], [3, "3"], [4, "4"], [5, "5"], [6, "6"], [7, "7"], [8, "8"]],
                          ty: [[2, "2"], [10, "10"], [18, "18"]], nomeX: "t (min)", nomeY: "h (m)" });
    e.P = P;
    el("line", { x1: P.X(0), y1: P.Y(10), x2: P.X(8), y2: P.Y(10), stroke: COR.vermelho, "stroke-width": "2", "stroke-dasharray": "8 8" }, svg);
    e.curva = el("path", { fill: "none", stroke: COR.d, "stroke-width": "5", "stroke-linecap": "round" }, svg);
    e.pt = el("circle", { r: 10, fill: COR.amarelo, stroke: COR.carvao, "stroke-width": "3" }, svg);
    e.rot = txt(svg, P.X(5.4), P.Y(19.2), "", { "font-size": "26", fill: COR.forte });
    return e;
  }, function (e, t) {
    t = t % 13;
    var m = 8 * Math.min(1, t / 12);  // minutos de roda; 12 s de animação para 2 voltas (6 s por volta)
    var ang = PI * m / 2, f = function (x) { return 10 - 8 * Math.cos(PI * x / 2); }, h = f(m);
    e.roda.setAttribute("transform", "translate(" + e.cx + " " + e.cy + ") rotate(" + (-ang * 180 / PI) + ")");
    // cadeira parte do ponto mais baixo e gira no sentido anti-horário
    var x = e.cx + e.r * Math.sin(ang), y = e.cy + e.r * Math.cos(ang);
    e.cad.setAttribute("x", x - 17); e.cad.setAttribute("y", y - 14);
    e.alt.setAttribute("x1", x + 26); e.alt.setAttribute("x2", x + 26); e.alt.setAttribute("y1", e.chao); e.alt.setAttribute("y2", y);
    e.curva.setAttribute("d", caminho(e.P, f, 0, Math.max(0.01, m), Math.max(2, Math.round(m * 30))));
    e.pt.setAttribute("cx", e.P.X(m)); e.pt.setAttribute("cy", e.P.Y(h));
    e.rot.textContent = "t = " + br(m, 1) + " min   h = " + br(h, 1) + " m";
  }, 12.5);
})();
