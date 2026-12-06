/* Animações das partes de Dilatação térmica (Física, PISM II): partículas que se afastam, a experiência das barras,
   o gráfico L × T, a lâmina bimetálica, o furo da chapa, o cubo, o frasco com ladrão, a anomalia da água e o lago no inverno.
   Todas começam por "tc-dil-". Só rodam na tela aberta, depois do clique que mostra a figura, e mostram a figura parada
   (no estado final) quando o sistema pede menos movimento (prefers-reduced-motion).
   Valores numéricos: só os da apostila (cap. 6, 6.2). Nos desenhos, a dilatação aparece exagerada, e a figura diz isso. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var D = "#0F8B8D", DF = "#0B6B6D", DC = "#BFE6E6", ROXO = "#6551D1", RT = "#3F2FA0", LIL = "#F1EEFD", AM = "#FFD10C",
      CAR = "#292B2C", CINZA = "#5E5A70", LIN = "#DCD6F3", QUENTE = "#E76F51", METAL = "#B9B4CC", COBRE = "#E9A23B";

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": 800, "font-size": 26, fill: CAR }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function reduz() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function fmt(n, casas) { return n.toFixed(casas || 0).replace(".", ","); }
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  /* Laço padrão (o mesmo de animacoes-fluidos.js): desenha(estado, t, tt), t em segundos (0 a DUR), tt o tempo corrido.
     Com PAUSA > 0, recomeça depois de parar no fim; com idaVolta, t vai de 0 a DUR, espera PAUSA e volta. */
  function anima(monta, desenha, DUR, PAUSA, idaVolta) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, DUR, 0); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var t = (agora - t0) / 1000, ciclo = idaVolta ? 2 * (DUR + PAUSA) : DUR + PAUSA;
          if (PAUSA && t > ciclo) { t0 = agora; t = 0; }
          var u = t;
          if (idaVolta) u = t < DUR + PAUSA ? Math.min(DUR, t) : Math.max(0, DUR - (t - DUR - PAUSA));
          desenha(e, Math.min(DUR, u), (agora - (box._t00 || (box._t00 = agora))) / 1000);
          if (PAUSA || t < DUR) requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); }
    };
  }
  /* Termômetro pequeno: devolve uma função que recebe a fração de 0 (frio) a 1 (quente). */
  function termometro(pai, x, y, h, rotulo) {
    el("rect", { x: x - 12, y: y, width: 24, height: h, rx: 12, fill: "#fff", stroke: CAR, "stroke-width": 3 }, pai);
    el("circle", { cx: x, cy: y + h + 14, r: 22, fill: QUENTE, stroke: CAR, "stroke-width": 3 }, pai);
    var col = el("rect", { x: x - 6, y: y + h, width: 12, height: 0, rx: 6, fill: QUENTE }, pai);
    var t = rotulo ? txt(pai, x, y + h + 66, "", { "text-anchor": "middle", "font-size": 24, fill: CINZA }) : null;
    return function (f, s) {
      var a = 12 + (h - 24) * f;
      col.setAttribute("y", y + h + 4 - a); col.setAttribute("height", a);
      if (t && s !== undefined) t.textContent = s;
    };
  }

  /* ---------- tc-dil-particulas: um pedaço de sólido visto por dentro. Aquecido, as partículas vibram mais e ficam,
     em média, mais afastadas: o pedaço cresce. Esfriando, volta (contração térmica). */
  window.QuarksAnimacoes["tc-dil-particulas"] = (function () {
    var C = 6, L = 4, X0 = 70, Y0 = 70, PASSO = 62;
    function monta(box) {
      var svg = svgBase(box, 800, 480), e = { p: [] };
      el("rect", { x: X0 - 34, y: Y0 - 34, width: (C - 1) * PASSO + 68, height: (L - 1) * PASSO + 68, rx: 14, fill: "none", stroke: CINZA, "stroke-width": 3, "stroke-dasharray": "10 8" }, svg);
      e.contorno = el("rect", { x: X0 - 34, y: Y0 - 34, width: 0, height: 0, rx: 14, fill: LIL, stroke: ROXO, "stroke-width": 4, opacity: 0.85 }, svg);
      var g = el("g", {}, svg);
      for (var i = 0; i < L; i++) for (var j = 0; j < C; j++) e.p.push({ i: i, j: j, c: el("circle", { r: 15, fill: ROXO }, g) });
      e.termo = termometro(svg, 690, 60, 280, true);
      e.leg = txt(svg, 250, 450, "", { "text-anchor": "middle", "font-size": 28, fill: RT });
      txt(svg, 250, 30, "contorno tracejado: o tamanho a frio", { "text-anchor": "middle", "font-size": 22, fill: CINZA, "font-weight": 700 });
      return e;
    }
    function desenha(e, t, tt) {
      var u = suave(t / 4), passo = PASSO * (1 + 0.16 * u), amp = 1.5 + 4.5 * u, w = (C - 1) * passo + 68, h = (L - 1) * passo + 68;
      e.contorno.setAttribute("width", w); e.contorno.setAttribute("height", h);
      e.p.forEach(function (p, k) {
        var f = (tt || 0) * (3 + 3 * u) + k * 1.9;
        p.c.setAttribute("cx", (X0 + p.j * passo + amp * Math.sin(f)).toFixed(1));
        p.c.setAttribute("cy", (Y0 + p.i * passo + amp * Math.cos(1.4 * f + k)).toFixed(1));
      });
      e.termo(u, u < 0.05 ? "frio" : u > 0.95 ? "quente" : "");
      e.leg.textContent = u < 0.05 ? "frio: partículas mais juntas" : u > 0.95 ? "quente: vibram mais e se afastam" : "";
    }
    return anima(monta, desenha, 4, 2.5, true);
  })();

  /* ---------- tc-dil-experiencia: as barras da apostila. Ferro de 100 cm aquecido 10 °C cresce 0,012 cm; o dobro do
     comprimento, o dobro da dilatação; o dobro do aquecimento, o dobro da dilatação; alumínio, cerca do dobro. */
  window.QuarksAnimacoes["tc-dil-experiencia"] = (function () {
    var LINHAS = [
      { nome: "ferro · 100 cm · ΔT = 10 °C", L: 100, d: 0.012, cor: CINZA },
      { nome: "ferro · 200 cm · ΔT = 10 °C", L: 200, d: 0.024, cor: CINZA },
      { nome: "ferro · 100 cm · ΔT = 20 °C", L: 100, d: 0.024, cor: CINZA },
      { nome: "alumínio · 100 cm · ΔT = 10 °C", L: 100, d: 0.024, cor: "#9C93C4", texto: "cerca do dobro" }
    ];
    var X = 20, ESC = 2.6, EXT = 3000; /* px por cm do comprimento; px por cm da dilatação (exagero) */
    function monta(box) {
      var svg = svgBase(box, 860, 500), e = { l: [] };
      LINHAS.forEach(function (r, k) {
        var y = 40 + k * 112, g = el("g", { opacity: 0 }, svg);
        txt(g, X, y, r.nome, { "font-size": 24, fill: CAR });
        el("rect", { x: X, y: y + 14, width: r.L * ESC, height: 30, rx: 6, fill: r.cor }, g);
        var ext = el("rect", { x: X + r.L * ESC, y: y + 14, width: 0, height: 30, rx: 4, fill: AM, stroke: "#B38F00", "stroke-width": 2 }, g);
        var v = txt(g, X + r.L * ESC + 18, y + 38, "", { "font-size": 26, fill: DF, style: "font-variant-numeric:tabular-nums" });
        e.l.push({ g: g, ext: ext, v: v, r: r });
      });
      txt(svg, 430, 490, "a parte amarela (a dilatação) está muito exagerada", { "text-anchor": "middle", "font-size": 22, fill: CINZA, "font-weight": 700 });
      return e;
    }
    function desenha(e, t) {
      e.l.forEach(function (o, k) {
        var u = suave((t - k * 1.4) / 1.1);
        o.g.setAttribute("opacity", t >= k * 1.4 ? 1 : 0);
        o.ext.setAttribute("width", o.r.d * EXT * u);
        o.v.setAttribute("x", X + o.r.L * ESC + o.r.d * EXT * u + 14);
        o.v.textContent = o.r.texto && u > 0.98 ? "+ " + fmt(o.r.d, 3) + " cm (" + o.r.texto + ")" : "+ " + fmt(o.r.d * u, 3) + " cm";
      });
    }
    return anima(monta, desenha, 6.2, 0);
  })();

  /* ---------- tc-dil-grafico: o gráfico L × T da apostila (barras de 100 cm de alumínio e aço, de 20 °C a 120 °C).
     As duas retas se desenham juntas; o leitor mostra T e os dois comprimentos. */
  window.QuarksAnimacoes["tc-dil-grafico"] = (function () {
    var OX = 110, OY = 400, W = 420, H = 330;
    function px(T) { return OX + 40 + (T - 20) / 100 * (W - 60); }
    function py(L) { return OY - 30 - (L - 100) / 0.24 * (H - 60); }
    function monta(box) {
      var svg = svgBase(box, 800, 470), e = {};
      el("path", { d: "M" + OX + " " + OY + " L" + (OX + W + 20) + " " + OY + " M" + OX + " " + OY + " L" + OX + " " + (OY - H - 10), stroke: CAR, "stroke-width": 3, fill: "none" }, svg);
      [[100, "100"], [100.12, "100,12"], [100.24, "100,24"]].forEach(function (p) {
        el("line", { x1: OX, y1: py(p[0]), x2: px(120), y2: py(p[0]), stroke: LIN, "stroke-width": 2, "stroke-dasharray": "6 5" }, svg);
        txt(svg, OX - 10, py(p[0]) + 8, p[1], { "text-anchor": "end", "font-size": 22, "font-weight": 700 });
      });
      [20, 120].forEach(function (T) { txt(svg, px(T), OY + 30, String(T), { "text-anchor": "middle", "font-size": 22, "font-weight": 700 }); });
      txt(svg, OX + 12, OY - H, "L (cm)", { "font-size": 22 });
      txt(svg, OX + W + 10, OY - 14, "T (°C)", { "text-anchor": "end", "font-size": 22 });
      e.al = el("line", { x1: px(20), y1: py(100), x2: px(20), y2: py(100), stroke: D, "stroke-width": 6, "stroke-linecap": "round" }, svg);
      e.ac = el("line", { x1: px(20), y1: py(100), x2: px(20), y2: py(100), stroke: "#052E30", "stroke-width": 6, "stroke-linecap": "round" }, svg);
      e.pal = el("circle", { r: 9, fill: D }, svg); e.pac = el("circle", { r: 9, fill: "#052E30" }, svg);
      e.nal = txt(svg, px(120) - 6, py(100.24) - 18, "alumínio", { "text-anchor": "end", "font-size": 22, fill: DF, opacity: 0 });
      e.nac = txt(svg, px(120) - 6, py(100.12) + 34, "aço", { "text-anchor": "end", "font-size": 22, fill: "#052E30", opacity: 0 });
      e.T = txt(svg, 590, 50, "", { "font-size": 30, style: "font-variant-numeric:tabular-nums" });
      e.Lal = txt(svg, 590, 150, "", { "font-size": 26, fill: DF, style: "font-variant-numeric:tabular-nums" });
      e.Lac = txt(svg, 590, 190, "", { "font-size": 26, fill: "#052E30", style: "font-variant-numeric:tabular-nums" });
      return e;
    }
    function desenha(e, t) {
      var u = suave(t / 4.5), T = 20 + 100 * u, Lal = 100 + 0.0024 * (T - 20), Lac = 100 + 0.0012 * (T - 20);
      e.al.setAttribute("x2", px(T)); e.al.setAttribute("y2", py(Lal));
      e.ac.setAttribute("x2", px(T)); e.ac.setAttribute("y2", py(Lac));
      e.pal.setAttribute("cx", px(T)); e.pal.setAttribute("cy", py(Lal));
      e.pac.setAttribute("cx", px(T)); e.pac.setAttribute("cy", py(Lac));
      e.nal.setAttribute("opacity", u > 0.98 ? 1 : 0); e.nac.setAttribute("opacity", u > 0.98 ? 1 : 0);
      e.T.textContent = "T = " + fmt(T, 0) + " °C";
      e.Lal.textContent = "alumínio: " + fmt(Lal, 2) + " cm";
      e.Lac.textContent = "aço: " + fmt(Lac, 2) + " cm";
    }
    return anima(monta, desenha, 4.5, 3);
  })();

  /* ---------- tc-dil-bimetalica: lâmina presa à esquerda, com o metal que dilata mais em cima. Aquecida, ela se curva
     para o lado do metal que dilata menos (para baixo) e abre o contato: a corrente para. Esfriando, volta e fecha. */
  window.QuarksAnimacoes["tc-dil-bimetalica"] = (function () {
    var X0 = 120, Y0 = 170, L = 440, HM = 14;
    function curva(k, off) {
      var pts = [], n = 40;
      for (var i = 0; i <= n; i++) {
        var s = L * i / n, x, y, nx, ny;
        if (k < 1e-6) { x = X0 + s; y = Y0; nx = 0; ny = -1; }
        else { var th = s * k; x = X0 + Math.sin(th) / k; y = Y0 + (1 - Math.cos(th)) / k; nx = Math.sin(th); ny = -Math.cos(th); }
        pts.push([x + nx * off, y + ny * off]);
      }
      return pts;
    }
    function faixa(k, a, b) {
      var p = curva(k, a), q = curva(k, b).reverse();
      return "M" + p.concat(q).map(function (v) { return v[0].toFixed(1) + " " + v[1].toFixed(1); }).join(" L") + " Z";
    }
    function monta(box) {
      var svg = svgBase(box, 800, 460), e = {};
      el("rect", { x: X0 - 70, y: Y0 - 90, width: 70, height: 180, fill: "#E4E0F2", stroke: CAR, "stroke-width": 4 }, svg);
      for (var i = 0; i < 6; i++) el("line", { x1: X0 - 70, y1: Y0 - 60 + i * 30, x2: X0, y2: Y0 - 90 + i * 30, stroke: CINZA, "stroke-width": 2 }, svg);
      e.cima = el("path", { fill: COBRE, stroke: CAR, "stroke-width": 3 }, svg);
      e.baixo = el("path", { fill: DC, stroke: CAR, "stroke-width": 3 }, svg);
      /* contato fixo logo abaixo da ponta, ligado a uma lâmpada */
      el("rect", { x: X0 + L - 10, y: Y0 + HM, width: 34, height: 12, rx: 3, fill: CINZA }, svg);
      el("path", { d: "M" + (X0 + L + 24) + " " + (Y0 + HM + 6) + " L700 " + (Y0 + HM + 6) + " L700 360 L" + (X0 - 40) + " 360 L" + (X0 - 40) + " " + (Y0 + 90), stroke: CAR, "stroke-width": 3, fill: "none" }, svg);
      e.lamp = el("circle", { cx: 700, cy: 300, r: 30, fill: AM, stroke: CAR, "stroke-width": 3 }, svg);
      e.brilho = el("circle", { cx: 700, cy: 300, r: 50, fill: AM, opacity: 0.35 }, svg);
      txt(svg, X0 + 20, Y0 - 40, "dilata mais", { "font-size": 24, fill: "#8A5A00" });
      txt(svg, X0 + 20, Y0 + 62, "dilata menos", { "font-size": 24, fill: DF });
      e.estado = txt(svg, 420, 430, "", { "text-anchor": "middle", "font-size": 28, fill: RT });
      e.termo = termometro(svg, 40, 290, 100, false);
      return e;
    }
    function desenha(e, t) {
      var u = suave(t / 3.5), k = 0.0019 * u;
      e.cima.setAttribute("d", faixa(k, 0, HM));
      e.baixo.setAttribute("d", faixa(k, -HM, 0));
      var fechado = u < 0.08;
      e.lamp.setAttribute("fill", fechado ? AM : "#fff");
      e.brilho.setAttribute("opacity", fechado ? 0.35 : 0);
      e.estado.textContent = fechado ? "fria: contato fechado, a corrente passa" : u > 0.95 ? "quente: curvou e abriu o contato" : "aquecendo…";
      e.termo(u);
    }
    return anima(monta, desenha, 3.5, 2.5, true);
  })();

  /* ---------- tc-dil-furo: chapa com furo aquecida. Tudo cresce na mesma proporção, como uma foto ampliada,
     inclusive o furo. O tracejado mostra os tamanhos a frio (dilatação exagerada). */
  window.QuarksAnimacoes["tc-dil-furo"] = (function () {
    var CX = 300, CY = 220, W0 = 380, H0 = 260, R0 = 70;
    function monta(box) {
      var svg = svgBase(box, 760, 470), e = {};
      e.chapa = el("path", { fill: METAL, stroke: CAR, "stroke-width": 4, "fill-rule": "evenodd" }, svg);
      el("rect", { x: CX - W0 / 2, y: CY - H0 / 2, width: W0, height: H0, fill: "none", stroke: CINZA, "stroke-width": 3, "stroke-dasharray": "10 7" }, svg);
      el("circle", { cx: CX, cy: CY, r: R0, fill: "none", stroke: RT, "stroke-width": 3, "stroke-dasharray": "8 6" }, svg);
      e.termo = termometro(svg, 680, 80, 230, true);
      e.leg = txt(svg, CX, 440, "", { "text-anchor": "middle", "font-size": 28, fill: RT });
      return e;
    }
    function desenha(e, t) {
      var u = suave(t / 3.5), s = 1 + 0.13 * u, w = W0 * s, h = H0 * s, r = R0 * s;
      e.chapa.setAttribute("d", "M" + (CX - w / 2) + " " + (CY - h / 2) + " h" + w + " v" + h + " h" + (-w) + " Z M" + (CX + r) + " " + CY +
        " a" + r + " " + r + " 0 1 0 " + (-2 * r) + " 0 a" + r + " " + r + " 0 1 0 " + (2 * r) + " 0 Z");
      e.termo(u, u < 0.05 ? "fria" : u > 0.95 ? "quente" : "");
      e.leg.textContent = u > 0.95 ? "o furo também ficou maior" : u < 0.05 ? "tracejado: tamanhos a frio" : "";
    }
    return anima(monta, desenha, 3.5, 2.5, true);
  })();

  /* ---------- tc-dil-cubo: o cubo de alumínio da apostila (10 cm de aresta, aquecido de 20 °C a 120 °C).
     Cada aresta cresce 0,24% e o volume 0,72%, o triplo. O desenho exagera o crescimento. */
  window.QuarksAnimacoes["tc-dil-cubo"] = (function () {
    var OX = 110, OY = 380, A0 = 200, P = 0.45;
    function cubo(a) {
      var dx = a * P, dy = -a * P * 0.7;
      return {
        frente: "M" + OX + " " + OY + " h" + a + " v" + (-a) + " h" + (-a) + " Z",
        topo: "M" + OX + " " + (OY - a) + " l" + dx + " " + dy + " h" + a + " l" + (-dx) + " " + (-dy) + " Z",
        lado: "M" + (OX + a) + " " + OY + " l" + dx + " " + dy + " v" + (-a) + " l" + (-dx) + " " + (-dy) + " Z"
      };
    }
    function monta(box) {
      var svg = svgBase(box, 800, 440), e = {}, c0 = cubo(A0);
      e.f = el("path", { fill: METAL, stroke: CAR, "stroke-width": 4 }, svg);
      e.t = el("path", { fill: "#D7D3E6", stroke: CAR, "stroke-width": 4 }, svg);
      e.l = el("path", { fill: "#9C93C4", stroke: CAR, "stroke-width": 4 }, svg);
      ["frente", "topo", "lado"].forEach(function (k) { el("path", { d: c0[k], fill: "none", stroke: RT, "stroke-width": 3, "stroke-dasharray": "9 7" }, svg); });
      e.T = txt(svg, 610, 90, "", { "text-anchor": "middle", "font-size": 30, style: "font-variant-numeric:tabular-nums" });
      e.ar = txt(svg, 610, 170, "", { "text-anchor": "middle", "font-size": 26, fill: CAR, style: "font-variant-numeric:tabular-nums" });
      e.vol = txt(svg, 610, 230, "", { "text-anchor": "middle", "font-size": 30, fill: DF, style: "font-variant-numeric:tabular-nums" });
      e.tri = txt(svg, 610, 290, "o triplo", { "text-anchor": "middle", "font-size": 26, fill: RT, opacity: 0 });
      txt(svg, 300, 430, "crescimento exagerado no desenho", { "text-anchor": "middle", "font-size": 22, fill: CINZA, "font-weight": 700 });
      return e;
    }
    function desenha(e, t) {
      var u = suave(t / 4), c = cubo(A0 * (1 + 0.12 * u));
      e.f.setAttribute("d", c.frente); e.t.setAttribute("d", c.topo); e.l.setAttribute("d", c.lado);
      e.T.textContent = "T = " + fmt(20 + 100 * u, 0) + " °C";
      e.ar.textContent = "cada aresta: + " + fmt(0.24 * u, 2) + "%";
      e.vol.textContent = "volume: + " + fmt(0.72 * u, 2) + "%";
      e.tri.setAttribute("opacity", u > 0.98 ? 1 : 0);
    }
    return anima(monta, desenha, 4, 3);
  })();

  /* ---------- tc-dil-ladrao: o exemplo da apostila (frasco de vidro de 500 cm³ cheio de um líquido, de 20 °C a 60 °C;
     o líquido dilata 10 cm³, o frasco 0,6 cm³). O que sai pelo ladrão e cai na proveta é a dilatação aparente: 9,4 cm³. */
  window.QuarksAnimacoes["tc-dil-ladrao"] = (function () {
    var FX = 90, FY = 90, FW = 230, FH = 260;
    function monta(box) {
      var svg = svgBase(box, 820, 470), e = { gotas: [] };
      e.liq = el("rect", { x: FX + 4, y: FY + 40, width: FW - 8, height: FH - 44, fill: "#FFE27A" }, svg);
      e.frasco = el("path", { fill: "none", stroke: CAR, "stroke-width": 6, "stroke-linejoin": "round" }, svg);
      e.ladrao = el("path", { fill: "none", stroke: CAR, "stroke-width": 6 }, svg);
      e.filete = el("path", { fill: "none", stroke: "#E0B000", "stroke-width": 5, opacity: 0 }, svg);
      for (var i = 0; i < 3; i++) e.gotas.push(el("circle", { r: 6, fill: "#E0B000", opacity: 0 }, svg));
      /* proveta */
      el("path", { d: "M430 250 L430 420 L490 420 L490 250", fill: "none", stroke: CAR, "stroke-width": 4 }, svg);
      e.prov = el("rect", { x: 432, y: 418, width: 56, height: 0, fill: "#FFE27A" }, svg);
      /* chama */
      e.chama = el("path", { d: "M160 410 Q175 380 190 410 Q205 370 220 410 Q235 385 250 410 Z", fill: QUENTE, opacity: 0.9 }, svg);
      el("rect", { x: 130, y: 410, width: 150, height: 14, rx: 7, fill: CINZA }, svg);
      e.T = txt(svg, 680, 90, "", { "text-anchor": "middle", "font-size": 30, style: "font-variant-numeric:tabular-nums" });
      e.vl = txt(svg, 680, 160, "", { "text-anchor": "middle", "font-size": 24, fill: "#8A6A00", style: "font-variant-numeric:tabular-nums" });
      e.vf = txt(svg, 680, 205, "", { "text-anchor": "middle", "font-size": 24, fill: CINZA, style: "font-variant-numeric:tabular-nums" });
      e.vap = txt(svg, 680, 270, "", { "text-anchor": "middle", "font-size": 28, fill: DF, style: "font-variant-numeric:tabular-nums" });
      txt(svg, 680, 305, "(o que caiu na proveta)", { "text-anchor": "middle", "font-size": 22, fill: CINZA, "font-weight": 700 });
      return e;
    }
    function desenha(e, t, tt) {
      var u = suave(t / 5), g = 1 + 0.04 * u, w = FW * g, x = FX - (w - FW) / 2;
      e.frasco.setAttribute("d", "M" + x + " " + (FY + 30) + " L" + x + " " + (FY + FH) + " L" + (x + w) + " " + (FY + FH) + " L" + (x + w) + " " + (FY + 30));
      e.ladrao.setAttribute("d", "M" + (x + w) + " " + (FY + 40) + " L" + (x + w + 50) + " " + (FY + 40) + " L" + (x + w + 90) + " " + (FY + 80));
      e.liq.setAttribute("x", x + 3); e.liq.setAttribute("width", w - 6);
      var sai = u > 0.04 && u < 0.999;
      e.filete.setAttribute("d", "M" + (x + w) + " " + (FY + 43) + " L" + (x + w + 50) + " " + (FY + 43) + " L" + (x + w + 86) + " " + (FY + 84));
      e.filete.setAttribute("opacity", sai ? 1 : 0);
      e.gotas.forEach(function (gt, i) {
        var f = ((tt || 0) * 1.4 + i / 3) % 1, gx = x + w + 88 + (460 - (x + w + 88)) * f * 0.2, gy = FY + 88 + (250 - FY - 88) * f;
        gt.setAttribute("cx", gx); gt.setAttribute("cy", gy); gt.setAttribute("opacity", sai ? 1 : 0);
      });
      var ap = 9.4 * u, alt = 150 * u;
      e.prov.setAttribute("y", 418 - alt); e.prov.setAttribute("height", alt);
      e.chama.setAttribute("opacity", u < 0.999 ? 0.9 : 0.4);
      e.T.textContent = "T = " + fmt(20 + 40 * u, 0) + " °C";
      e.vl.textContent = "líquido dilatou " + fmt(10 * u, 1) + " cm³";
      e.vf.textContent = "frasco dilatou " + fmt(0.6 * u, 1) + " cm³";
      e.vap.textContent = "aparente: " + fmt(ap, 1) + " cm³";
    }
    return anima(monta, desenha, 5, 3);
  })();

  /* ---------- tc-dil-agua: o volume de uma mesma massa de água entre 0 °C e 10 °C (esquema da apostila).
     O ponto anda na curva e o nível num tubo acompanha: desce até 4 °C (volume mínimo, densidade máxima) e depois sobe. */
  window.QuarksAnimacoes["tc-dil-agua"] = (function () {
    var OX = 80, OY = 390, W = 460, H = 320;
    function V(T) { return (T - 4) * (T - 4); } /* esquema: mínimo em 4 °C, de volta ao valor inicial em 8 °C */
    function px(T) { return OX + T / 10 * (W - 30); }
    function py(T) { return OY - 40 - V(T) / 36 * (H - 70); }
    function monta(box) {
      var svg = svgBase(box, 800, 450), e = {};
      el("path", { d: "M" + OX + " " + OY + " L" + (OX + W) + " " + OY + " M" + OX + " " + OY + " L" + OX + " " + (OY - H), stroke: CAR, "stroke-width": 3, fill: "none" }, svg);
      for (var T = 0; T <= 10; T += 2) {
        el("line", { x1: px(T), y1: OY, x2: px(T), y2: OY - H + 20, stroke: LIN, "stroke-width": 2 }, svg);
        txt(svg, px(T), OY + 30, String(T), { "text-anchor": "middle", "font-size": 22, "font-weight": 700 });
      }
      txt(svg, OX + 14, OY - H + 10, "V", { "font-size": 24 });
      txt(svg, OX + W, OY - 14, "T (°C)", { "text-anchor": "end", "font-size": 22 });
      var d = "";
      for (var i = 0; i <= 100; i++) { var tt = i / 10; d += (i ? " L" : "M") + px(tt).toFixed(1) + " " + py(tt).toFixed(1); }
      el("path", { d: d, stroke: LIN, "stroke-width": 5, fill: "none" }, svg);
      e.tra = el("path", { stroke: D, "stroke-width": 6, fill: "none", "stroke-linecap": "round" }, svg);
      e.pt = el("circle", { r: 10, fill: DF }, svg);
      e.min = el("g", { opacity: 0 }, svg);
      txt(e.min, px(4), 130, "4 °C: volume mínimo,", { "text-anchor": "middle", "font-size": 22, fill: RT });
      txt(e.min, px(4), 158, "densidade máxima", { "text-anchor": "middle", "font-size": 22, fill: RT });
      el("line", { x1: px(4), y1: 168, x2: px(4), y2: py(4) - 14, stroke: RT, "stroke-width": 2, "stroke-dasharray": "5 5" }, e.min);
      /* tubo com o nível */
      el("rect", { x: 650, y: 60, width: 60, height: 300, rx: 10, fill: "#fff", stroke: CAR, "stroke-width": 4 }, svg);
      el("line", { x1: 640, y1: 200, x2: 720, y2: 200, stroke: RT, "stroke-width": 3, "stroke-dasharray": "7 5" }, svg);
      txt(svg, 730, 207, "0 °C", { "font-size": 20, fill: RT });
      e.agua = el("rect", { x: 654, y: 200, width: 52, height: 156, fill: DC }, svg);
      e.T = txt(svg, 680, 420, "", { "text-anchor": "middle", "font-size": 28, style: "font-variant-numeric:tabular-nums" });
      return e;
    }
    function desenha(e, t) {
      var T = 10 * suave(t / 6), d = "";
      for (var i = 0; i <= 100 && i / 10 <= T + 1e-9; i++) { var tt = i / 10; d += (i ? " L" : "M") + px(tt).toFixed(1) + " " + py(tt).toFixed(1); }
      e.tra.setAttribute("d", d + " L" + px(T).toFixed(1) + " " + py(T).toFixed(1));
      e.pt.setAttribute("cx", px(T)); e.pt.setAttribute("cy", py(T));
      e.min.setAttribute("opacity", T >= 3.6 ? 1 : 0);
      var nivel = 200 - (V(T) - 16) * 3.2;
      e.agua.setAttribute("y", nivel); e.agua.setAttribute("height", 356 - nivel);
      e.T.textContent = fmt(T, 1) + " °C";
    }
    return anima(monta, desenha, 6, 3);
  })();

  /* ---------- tc-dil-lago: o lago no inverno. 1) A água de cima esfria, fica mais densa e afunda, até o lago todo
     chegar a 4 °C. 2) A água que esfria abaixo de 4 °C fica em cima, menos densa, e congela na superfície.
     O fundo continua líquido, perto de 4 °C, com os peixes vivos. */
  window.QuarksAnimacoes["tc-dil-lago"] = (function () {
    var X = 60, Y = 110, W = 560, H = 280;
    function monta(box) {
      var svg = svgBase(box, 800, 440), e = { gotas: [] };
      el("path", { d: "M" + (X - 40) + " " + Y + " L" + X + " " + Y + " Q" + X + " " + (Y + H) + " " + (X + 80) + " " + (Y + H) + " L" + (X + W - 80) + " " + (Y + H) + " Q" + (X + W) + " " + (Y + H) + " " + (X + W) + " " + Y + " L" + (X + W + 40) + " " + Y, fill: "none", stroke: "#8C6A5A", "stroke-width": 8 }, svg);
      e.agua = el("path", { d: "M" + X + " " + Y + " Q" + X + " " + (Y + H) + " " + (X + 80) + " " + (Y + H) + " L" + (X + W - 80) + " " + (Y + H) + " Q" + (X + W) + " " + (Y + H) + " " + (X + W) + " " + Y + " Z", fill: "#9ED5D5" }, svg);
      e.topo = el("rect", { x: X, y: Y, width: W, height: 0, fill: "#E3F4F4" }, svg);
      e.gelo = el("rect", { x: X - 4, y: Y - 4, width: W + 8, height: 0, rx: 4, fill: "#fff", stroke: "#8FC9D9", "stroke-width": 3 }, svg);
      for (var i = 0; i < 4; i++) e.gotas.push(el("circle", { r: 10, fill: "#3FA7A9", opacity: 0 }, svg));
      e.peixe = el("path", { d: "M0 0 q20 -14 40 0 q-20 14 -40 0 Z M40 0 l14 -10 l0 20 Z", fill: ROXO }, svg);
      e.fase = txt(svg, X + W / 2, 40, "", { "text-anchor": "middle", "font-size": 28, fill: RT });
      e.tTopo = txt(svg, X + W + 20, Y + 30, "", { "font-size": 24, fill: CAR });
      e.tFundo = txt(svg, X + W + 20, Y + H - 20, "", { "font-size": 24, fill: DF });
      return e;
    }
    function desenha(e, t, tt) {
      /* fase 1 (0 a 4 s): afunda; fase 2 (4 a 8 s): gelo cresce em cima */
      var f1 = Math.min(1, t / 4), f2 = suave((t - 4) / 4);
      e.gotas.forEach(function (g, i) {
        var c = ((tt || 0) * 0.5 + i / 4) % 1;
        g.setAttribute("cx", X + 110 + i * 110); g.setAttribute("cy", Y + 20 + c * (H - 60));
        g.setAttribute("opacity", t < 4 ? 0.9 * (1 - c * 0.6) : 0);
      });
      e.topo.setAttribute("height", t >= 4 ? 40 : 0);
      e.gelo.setAttribute("height", 34 * f2);
      e.gelo.setAttribute("y", Y - 4);
      e.peixe.setAttribute("transform", "translate(" + (X + 230 + 30 * Math.sin((tt || 0) * 0.7)).toFixed(1) + " " + (Y + H - 50) + ")");
      e.fase.textContent = t < 4 ? "a água de cima esfria, fica mais densa e afunda" : "abaixo de 4 °C, a água fica em cima e congela";
      e.tTopo.textContent = t < 4 ? "esfriando" : f2 > 0.5 ? "gelo, 0 °C" : "abaixo de 4 °C";
      e.tFundo.textContent = f1 >= 1 ? "fundo: 4 °C" : "";
    }
    return anima(monta, desenha, 8, 3);
  })();

  document.addEventListener("DOMContentLoaded", function () {
    Object.keys(window.QuarksAnimacoes).forEach(function (nome) {
      if (nome.indexOf("tc-dil-") !== 0) return;
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
