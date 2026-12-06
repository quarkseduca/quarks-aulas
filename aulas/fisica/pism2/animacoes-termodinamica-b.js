/* Animações das Partes 4 a 6 de Termodinâmica (Física, PISM II): ciclos, máquinas térmicas, motor de quatro tempos,
   geladeira, ciclo de Carnot, expansão livre e entropia. Todas começam por "gt-termo-b-". Só rodam na tela aberta,
   depois do clique que mostra a figura, e mostram a figura parada quando o sistema pede menos movimento. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var D = "#0F8B8D", DF = "#0B6B6D", DC = "#DDF1F1", ROXO = "#6551D1", RT = "#3F2FA0", LIL = "#F1EEFD",
      AM = "#FFD10C", CAR = "#292B2C", CINZA = "#5E5A70", LIN = "#DCD6F3", QUENTE = "#E8590C", QF = "#A8431B", FRIO = "#2F7FD8";

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": 800, "font-size": 26 }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  /* texto com subscrito: partes [["Q", ""], ["1", "sub"], [" = 5", ""]] */
  function txtSub(pai, x, y, partes, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": 800, "font-size": 26 }, at || {}), pai);
    partes.forEach(function (p) {
      var s = el("tspan", p[1] === "sub" ? { "baseline-shift": "sub", "font-size": "70%" } : {}, t);
      s.textContent = p[0];
    });
    return t;
  }
  function reduz() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
  function lerp(a, b, u) { return a + (b - a) * u; }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  function seta(pai, x1, y1, x2, y2, cor, larg) {
    var g = el("g", {}, pai), a = Math.atan2(y2 - y1, x2 - x1), c = larg * 1.6 + 8;
    el("line", { x1: x1, y1: y1, x2: x2 - c * Math.cos(a) * 0.8, y2: y2 - c * Math.sin(a) * 0.8, stroke: cor, "stroke-width": larg, "stroke-linecap": "round" }, g);
    el("path", { d: "M" + x2 + " " + y2 + " L" + (x2 - c * Math.cos(a) + c * 0.6 * Math.sin(a)) + " " + (y2 - c * Math.sin(a) - c * 0.6 * Math.cos(a)) +
      " L" + (x2 - c * Math.cos(a) - c * 0.6 * Math.sin(a)) + " " + (y2 - c * Math.sin(a) + c * 0.6 * Math.cos(a)) + " Z", fill: cor }, g);
    return g;
  }
  /* Laço padrão (igual ao de Fluidos): desenha(estado, t, tt); com PAUSA > 0 recomeça depois de parar no fim. */
  function anima(monta, desenha, DUR, PAUSA) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, DUR, DUR); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var t = (agora - t0) / 1000;
          if (PAUSA && t > DUR + PAUSA) { t0 = agora; t = 0; }
          desenha(e, Math.min(DUR, t), t);
          if (PAUSA || t < DUR) requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); }
    };
  }
  var SEMPRE = 1e6; // pausa enorme: a figura fica no fim, e o fluxo (tt) continua

  /* Eixos de um gráfico p × V. Devolve a função que leva (V, p) ao ponto da tela. */
  function eixosPV(svg, x0, y0, w, h, vMax, pMax, rotV, rotP) {
    seta(svg, x0, y0, x0 + w + 30, y0, CAR, 3);
    seta(svg, x0, y0, x0, y0 - h - 30, CAR, 3);
    txt(svg, x0 + w + 38, y0 + 8, rotV || "V", { fill: CAR, "font-size": 26 });
    txt(svg, x0 - 12, y0 - h - 40, rotP || "p", { fill: CAR, "font-size": 26, "text-anchor": "end" });
    return function (V, p) { return [x0 + V / vMax * w, y0 - p / pMax * h]; };
  }

  /* ---------- gt-termo-b-ciclo: o ciclo ABCDA do exemplo da apostila (A 2 L e 1·10⁵ Pa, B 2 L e 3·10⁵ Pa,
     C 6 L e 3·10⁵ Pa, D 6 L e 1·10⁵ Pa), sentido horário. Na expansão BC aparece a área sob a curva (+1200 J);
     na compressão DA, a área sob ela (−400 J); no fim, sobra a área de dentro: τ = 800 J. */
  window.QuarksAnimacoes["gt-termo-b-ciclo"] = (function () {
    var PT = { A: [2, 1], B: [2, 3], C: [6, 3], D: [6, 1] };
    function monta(box) {
      var svg = svgBase(box, 760, 470), e = {};
      var P = e.P = eixosPV(svg, 80, 400, 560, 320, 7, 4, "V (L)", "p (10⁵ Pa)");
      [1, 3].forEach(function (p) {
        var a = P(0, p), b = P(6, p);
        el("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: LIN, "stroke-width": 2, "stroke-dasharray": "6 6" }, svg);
        txt(svg, a[0] - 14, a[1] + 9, String(p), { "text-anchor": "end", fill: CINZA, "font-size": 22 });
      });
      [2, 6].forEach(function (V) {
        var a = P(V, 0);
        txt(svg, a[0], a[1] + 32, String(V), { "text-anchor": "middle", fill: CINZA, "font-size": 22 });
      });
      e.pos = el("path", { d: "", fill: DC, stroke: "none" }, svg);
      e.neg = el("path", { d: "", fill: "#FBE3D6", stroke: "none" }, svg);
      e.dentro = el("path", { d: "", fill: "#C9ECEC", stroke: "none", opacity: 0 }, svg);
      var d = "";
      ["A", "B", "C", "D", "A"].forEach(function (k, i) { var q = P(PT[k][0], PT[k][1]); d += (i ? " L" : "M") + q[0] + " " + q[1]; });
      el("path", { d: d, fill: "none", stroke: DF, "stroke-width": 5, "stroke-linejoin": "round" }, svg);
      ["A", "B", "C", "D"].forEach(function (k) {
        var q = P(PT[k][0], PT[k][1]);
        el("circle", { cx: q[0], cy: q[1], r: 8, fill: DF }, svg);
        txt(svg, q[0] + (k === "A" || k === "B" ? -16 : 16), q[1] + (k === "B" || k === "C" ? -14 : 30), k, { fill: CAR, "text-anchor": k === "A" || k === "B" ? "end" : "start" });
      });
      e.bola = el("circle", { r: 13, fill: AM, stroke: CAR, "stroke-width": 3 }, svg);
      e.rot = txt(svg, 380, 40, "", { "text-anchor": "middle", fill: DF, "font-size": 28 });
      e.rot2 = txt(svg, 380, 76, "", { "text-anchor": "middle", fill: QF, "font-size": 26 });
      return e;
    }
    function caminho(e, t) {
      var etapas = [["A", "B", 0, 1.2], ["B", "C", 1.2, 3.6], ["C", "D", 3.6, 4.8], ["D", "A", 4.8, 7.2]];
      for (var i = 0; i < etapas.length; i++) {
        var s = etapas[i];
        if (t <= s[3] || i === etapas.length - 1) {
          var u = suave((t - s[2]) / (s[3] - s[2]));
          return { k: i, u: u, V: lerp(PT[s[0]][0], PT[s[1]][0], u), p: lerp(PT[s[0]][1], PT[s[1]][1], u) };
        }
      }
    }
    function ret(P, v1, v2, p) { var a = P(v1, 0), b = P(v2, p); return "M" + a[0] + " " + a[1] + " L" + a[0] + " " + b[1] + " L" + b[0] + " " + b[1] + " L" + b[0] + " " + a[1] + " Z"; }
    function desenha(e, t) {
      var c = caminho(e, Math.min(t, 7.2)), P = e.P, q = P(c.V, c.p);
      e.bola.setAttribute("cx", q[0]); e.bola.setAttribute("cy", q[1]);
      var vb = c.k === 1 ? c.V : (c.k > 1 ? 6 : 2);
      e.pos.setAttribute("d", c.k >= 1 ? ret(P, 2, vb, 3) : "");
      var vd = c.k === 3 ? c.V : 6;
      e.neg.setAttribute("d", c.k === 3 ? ret(P, vd, 6, 1) : "");
      var fim = suave((t - 7.4) / 0.8);
      e.dentro.setAttribute("opacity", fim);
      e.dentro.setAttribute("d", "M" + P(2, 1).join(" ") + " L" + P(2, 3).join(" ") + " L" + P(6, 3).join(" ") + " L" + P(6, 1).join(" ") + " Z");
      if (fim > 0) { e.pos.setAttribute("opacity", 1 - fim); e.neg.setAttribute("d", ""); } else e.pos.setAttribute("opacity", 1);
      if (c.k === 0) { e.rot.textContent = "AB: volume constante, τ = 0"; e.rot2.textContent = ""; }
      else if (c.k <= 2) { e.rot.textContent = "BC: expansão, τ = +1200 J (área sob BC)"; e.rot2.textContent = c.k === 2 ? "CD: volume constante, τ = 0" : ""; }
      else if (fim <= 0) { e.rot.textContent = "BC: τ = +1200 J"; e.rot2.textContent = "DA: compressão, τ = −400 J (área sob DA)"; }
      else { e.rot.textContent = "τ do ciclo = 1200 − 400 = 800 J"; e.rot2.textContent = "a área de dentro da figura"; }
    }
    return anima(monta, desenha, 8.4, 3);
  })();

  /* Diagrama de fontes: caixa quente em cima, máquina no meio, caixa fria embaixo, com o fluxo de energia em bolinhas.
     A largura de cada seta é proporcional à energia (valores dos exemplos da apostila). inverte = geladeira. */
  function diagrama(cfg) {
    function monta(box) {
      var svg = svgBase(box, 760, 520), e = { svg: svg, fluxos: [] };
      el("rect", { x: 170, y: 10, width: 420, height: 90, rx: 22, fill: "#FCE5D8", stroke: QUENTE, "stroke-width": 4 }, svg);
      txt(svg, 380, 50, cfg.quente, { "text-anchor": "middle", fill: QF, "font-size": 27 });
      txtSub(svg, 380, 84, [["temperatura T", ""], ["1", "sub"]], { "text-anchor": "middle", fill: QF, "font-size": 22, "font-weight": 700 });
      el("rect", { x: 170, y: 420, width: 420, height: 90, rx: 22, fill: "#DCEBFA", stroke: FRIO, "stroke-width": 4 }, svg);
      txt(svg, 380, 460, cfg.fria, { "text-anchor": "middle", fill: "#1F5FA8", "font-size": 27 });
      txtSub(svg, 380, 494, [["temperatura T", ""], ["2", "sub"]], { "text-anchor": "middle", fill: "#1F5FA8", "font-size": 22, "font-weight": 700 });
      el("circle", { cx: 380, cy: 260, r: 70, fill: LIL, stroke: ROXO, "stroke-width": 5 }, svg);
      txt(svg, 380, 268, cfg.maquina, { "text-anchor": "middle", fill: RT, "font-size": 24 });
      var esc = cfg.escala;
      cfg.setas.forEach(function (s) {
        var larg = Math.max(6, s.valor * esc), g = el("g", { opacity: 0 }, svg);
        el("path", { d: s.d, fill: "none", stroke: s.cor, "stroke-width": larg, "stroke-opacity": .25, "stroke-linecap": "round" }, g);
        var fim = s.ponta;
        el("path", { d: "M" + fim[0] + " " + fim[1] + " l" + (-larg * .9 * fim[2] - larg * .9 * fim[3]) + " " + (-larg * .9 * fim[3] + larg * .9 * fim[2]) +
          " l" + (larg * 1.8 * fim[3]) + " " + (-larg * 1.8 * fim[2]) + " Z", fill: s.cor, "fill-opacity": .55 }, g);
        var guia = el("path", { d: s.d, fill: "none", stroke: "none" }, g), L = guia.getTotalLength ? guia.getTotalLength() : 200, bolas = [];
        var nb = Math.max(2, Math.round(s.valor * 1.2));
        for (var i = 0; i < nb; i++) bolas.push(el("circle", { r: Math.min(9, 3 + larg * 0.12), fill: s.cor }, g));
        txtSub(g, s.rot[0], s.rot[1], s.texto, { fill: s.corTexto || s.cor, "font-size": 26, "text-anchor": s.rot[2] || "start" });
        e.fluxos.push({ g: g, guia: guia, L: L, bolas: bolas, atraso: s.atraso, nb: nb });
      });
      return e;
    }
    function desenha(e, t, tt) {
      e.fluxos.forEach(function (f) {
        var op = suave((t - f.atraso) / 0.6);
        f.g.setAttribute("opacity", op);
        f.bolas.forEach(function (b, i) {
          var u = (((tt || 0) * 0.35 + i / f.nb) % 1 + 1) % 1, p = f.guia.getPointAtLength ? f.guia.getPointAtLength(u * f.L * 0.9) : { x: 0, y: 0 };
          b.setAttribute("cx", p.x); b.setAttribute("cy", p.y);
        });
      });
    }
    return anima(monta, desenha, 2.4, SEMPRE);
  }

  /* ---------- gt-termo-b-maquina: usina do exemplo da apostila, por segundo: Q1 = 5,0·10⁶ J entra, τ = 1,5·10⁶ J sai como trabalho,
     Q2 = 3,5·10⁶ J vai para a fonte fria. */
  window.QuarksAnimacoes["gt-termo-b-maquina"] = diagrama({
    quente: "Fonte quente (caldeira)", fria: "Fonte fria (condensador)", maquina: "máquina", escala: 6,
    setas: [
      { d: "M380 104 L380 186", ponta: [380, 190, 0, 1], valor: 5.0, cor: QUENTE, texto: [["Q", ""], ["1", "sub"], [" = 5,0·10⁶ J", ""]], rot: [420, 160], atraso: 0 },
      { d: "M454 260 L640 260", ponta: [650, 260, 1, 0], valor: 1.5, cor: ROXO, corTexto: RT, texto: [["τ = 1,5·10⁶ J", ""]], rot: [560, 236, "middle"], atraso: 0.6 },
      { d: "M380 334 L380 410", ponta: [380, 416, 0, 1], valor: 3.5, cor: FRIO, corTexto: "#1F5FA8", texto: [["Q", ""], ["2", "sub"], [" = 3,5·10⁶ J", ""]], rot: [420, 386], atraso: 1.2 }
    ]
  });

  /* ---------- gt-termo-b-geladeira: exemplo da apostila, por ciclo: Q2 = 600 J sai do interior, τ = 200 J do compressor,
     Q1 = 800 J vai para a cozinha. As setas são as da máquina térmica, invertidas. */
  window.QuarksAnimacoes["gt-termo-b-geladeira"] = diagrama({
    quente: "Fonte quente (cozinha)", fria: "Fonte fria (interior)", maquina: "geladeira", escala: 0.03,
    setas: [
      { d: "M380 416 L380 336", ponta: [380, 332, 0, -1], valor: 600, cor: FRIO, corTexto: "#1F5FA8", texto: [["Q", ""], ["2", "sub"], [" = 600 J", ""]], rot: [420, 390], atraso: 0 },
      { d: "M640 260 L456 260", ponta: [452, 260, -1, 0], valor: 200, cor: ROXO, corTexto: RT, texto: [["τ = 200 J", ""]], rot: [560, 236, "middle"], atraso: 0.6 },
      { d: "M380 188 L380 108", ponta: [380, 104, 0, -1], valor: 800, cor: QUENTE, texto: [["Q", ""], ["1", "sub"], [" = 800 J", ""]], rot: [420, 160], atraso: 1.2 }
    ]
  });

  /* ---------- gt-termo-b-tempos: motor de quatro tempos. O virabrequim dá duas voltas por ciclo; o pistão desce na admissão,
     sobe na compressão, desce empurrado na explosão (o único tempo com trabalho útil) e sobe no escape. */
  window.QuarksAnimacoes["gt-termo-b-tempos"] = (function () {
    var CX = 220, TOPO = 110, R = 55, BIELA = 175, CY = TOPO + 70 + BIELA + R; // centro do virabrequim
    var FASES = [
      ["1. Admissão", "o pistão desce e puxa a mistura de ar e combustível", "#CFE3F7"],
      ["2. Compressão", "o pistão sobe e comprime a mistura, que esquenta", "#A9CBEF"],
      ["3. Explosão", "a faísca queima a mistura e os gases empurram o pistão: trabalho útil", "#F9C9A8"],
      ["4. Escape", "o pistão sobe e expulsa os gases queimados (calor rejeitado)", "#D9D6E3"]
    ];
    function monta(box) {
      var svg = svgBase(box, 760, 520), e = {};
      el("rect", { x: CX - 95, y: TOPO - 10, width: 190, height: 250, rx: 10, fill: "#fff", stroke: CAR, "stroke-width": 5 }, svg);
      e.gas = el("rect", { x: CX - 88, y: TOPO, width: 176, height: 60, fill: FASES[0][2] }, svg);
      e.valvA = el("rect", { x: CX - 70, y: TOPO - 14, width: 40, height: 10, rx: 3, fill: D }, svg);
      e.valvE = el("rect", { x: CX + 30, y: TOPO - 14, width: 40, height: 10, rx: 3, fill: CINZA }, svg);
      el("path", { d: "M" + (CX - 75) + " " + (TOPO - 14) + " L" + (CX - 110) + " " + (TOPO - 60), stroke: D, "stroke-width": 16, "stroke-linecap": "round", fill: "none" }, svg);
      el("path", { d: "M" + (CX + 75) + " " + (TOPO - 14) + " L" + (CX + 110) + " " + (TOPO - 60), stroke: CINZA, "stroke-width": 16, "stroke-linecap": "round", fill: "none" }, svg);
      txt(svg, CX - 118, TOPO - 70, "entrada", { "text-anchor": "middle", fill: DF, "font-size": 20 });
      txt(svg, CX + 118, TOPO - 70, "escape", { "text-anchor": "middle", fill: CINZA, "font-size": 20 });
      el("rect", { x: CX - 8, y: TOPO - 34, width: 16, height: 26, rx: 4, fill: CAR }, svg);
      e.faisca = el("path", { d: "M" + CX + " " + (TOPO + 2) + " l-14 18 l12 0 l-10 20 l26 -26 l-12 0 l10 -12 Z", fill: AM, stroke: QUENTE, "stroke-width": 2, opacity: 0 }, svg);
      e.bolas = [];
      for (var i = 0; i < 14; i++) e.bolas.push(el("circle", { r: 6, fill: CAR, "fill-opacity": .55 }, svg));
      e.pistao = el("rect", { x: CX - 86, y: TOPO + 60, width: 172, height: 56, rx: 8, fill: "#B9B4CC", stroke: CAR, "stroke-width": 4 }, svg);
      e.biela = el("line", { stroke: CINZA, "stroke-width": 14, "stroke-linecap": "round" }, svg);
      el("circle", { cx: CX, cy: CY, r: R + 18, fill: "none", stroke: LIN, "stroke-width": 4 }, svg);
      e.pino = el("circle", { r: 11, fill: CAR }, svg);
      el("circle", { cx: CX, cy: CY, r: 8, fill: CAR }, svg);
      e.fase = txt(svg, 400, 150, "", { fill: RT, "font-size": 34 });
      e.desc = el("foreignObject", { x: 400, y: 170, width: 350, height: 160 }, svg);
      e.descTxt = document.createElement("div");
      e.descTxt.setAttribute("style", "font:700 25px Figtree,'Segoe UI',sans-serif;color:#292B2C;line-height:1.3");
      e.desc.appendChild(e.descTxt);
      e.marcas = FASES.map(function (f, k) {
        return el("rect", { x: 400 + k * 84, y: 360, width: 72, height: 14, rx: 7, fill: LIN }, svg);
      });
      txt(svg, 400, 410, "2 voltas do virabrequim por ciclo", { fill: CINZA, "font-size": 21, "font-weight": 700 });
      return e;
    }
    function desenha(e, t) {
      var th = (t / 8) * 4 * Math.PI, k = Math.min(3, Math.floor(th / Math.PI + 1e-9));
      var px = CX + R * Math.sin(th), py = CY - R * Math.cos(th);
      var topo = py - Math.sqrt(BIELA * BIELA - (px - CX) * (px - CX)) - 56; // topo do pistão
      var alt = topo - TOPO; // altura da câmara
      e.pistao.setAttribute("y", topo);
      e.biela.setAttribute("x1", CX); e.biela.setAttribute("y1", topo + 40); e.biela.setAttribute("x2", px); e.biela.setAttribute("y2", py);
      e.pino.setAttribute("cx", px); e.pino.setAttribute("cy", py);
      e.gas.setAttribute("height", Math.max(0, alt)); e.gas.setAttribute("fill", FASES[k][2]);
      e.valvA.setAttribute("y", TOPO - 14 + (k === 0 ? 12 : 0));
      e.valvE.setAttribute("y", TOPO - 14 + (k === 3 ? 12 : 0));
      var u = th / Math.PI - k;
      e.faisca.setAttribute("opacity", k === 2 && u < 0.25 ? 1 - u * 4 : 0);
      e.bolas.forEach(function (b, i) {
        var bx = CX - 76 + ((i * 37) % 152), by = TOPO + 8 + ((i * 53) % 100) / 100 * Math.max(10, alt - 16);
        var vis = 1;
        if (k === 0) vis = i / e.bolas.length < u ? 1 : 0;           // a mistura entra
        if (k === 3) vis = i / e.bolas.length < 1 - u ? 1 : 0;       // os gases saem
        b.setAttribute("cx", bx + 1.5 * Math.sin(t * 9 + i)); b.setAttribute("cy", by + 1.5 * Math.cos(t * 7 + i));
        b.setAttribute("opacity", vis);
        b.setAttribute("fill", k >= 2 ? (k === 2 ? QUENTE : CINZA) : FRIO);
      });
      e.fase.textContent = FASES[k][0];
      e.descTxt.textContent = FASES[k][1];
      e.marcas.forEach(function (m, j) { m.setAttribute("fill", j === k ? (j === 2 ? QUENTE : ROXO) : LIN); });
    }
    return anima(monta, desenha, 8, 0.0001);
  })();

  /* ---------- gt-termo-b-carnot: o ciclo de Carnot no p × V, desenhado com duas isotermas (pV constante) e duas adiabáticas
     (pV^γ constante, γ = 5/3). Valores arbitrários: só a forma importa. O ponto percorre AB, BC, CD e DA, e a etapa acende ao lado. */
  window.QuarksAnimacoes["gt-termo-b-carnot"] = (function () {
    var G = 5 / 3, K1 = 10, K2 = 7.5, VA = 1, VB = 2, cB = K1 / VB * Math.pow(VB, G), VC = Math.pow(cB / K2, 1 / (G - 1)),
        cA = K1 / VA * Math.pow(VA, G), VD = Math.pow(cA / K2, 1 / (G - 1));
    var ETAPAS = [
      { de: VA, ate: VB, f: function (V) { return K1 / V; }, nome: "AB: expansão isotérmica a T₁", obs: "recebe Q₁ da fonte quente" },
      { de: VB, ate: VC, f: function (V) { return cB / Math.pow(V, G); }, nome: "BC: expansão adiabática", obs: "esfria de T₁ até T₂, Q = 0" },
      { de: VC, ate: VD, f: function (V) { return K2 / V; }, nome: "CD: compressão isotérmica a T₂", obs: "rejeita Q₂ para a fonte fria" },
      { de: VD, ate: VA, f: function (V) { return cA / Math.pow(V, G); }, nome: "DA: compressão adiabática", obs: "esquenta de T₂ até T₁, Q = 0" }
    ];
    function monta(box) {
      var svg = svgBase(box, 820, 470), e = {};
      var P = e.P = eixosPV(svg, 60, 420, 380, 360, 3.6, 11);
      [[K1, "T₁"], [K2, "T₂"]].forEach(function (k) {
        var d = "";
        for (var V = k[0] / 10.8; V <= 3.6; V += 0.03) { var q = P(V, k[0] / V); d += (d ? " L" : "M") + q[0].toFixed(1) + " " + q[1].toFixed(1); }
        el("path", { d: d, fill: "none", stroke: "#9C93C4", "stroke-width": 2.5, "stroke-dasharray": "8 7" }, svg);
        var f = P(3.6, k[0] / 3.6);
        txt(svg, f[0] + 10, f[1] + 8, k[1], { fill: CINZA, "font-size": 24 });
      });
      var dTudo = "";
      ETAPAS.forEach(function (s, i) {
        for (var j = 0; j <= 40; j++) { var V = lerp(s.de, s.ate, j / 40), q = P(V, s.f(V)); dTudo += (dTudo ? " L" : "M") + q[0].toFixed(1) + " " + q[1].toFixed(1); }
      });
      e.dentro = el("path", { d: dTudo + " Z", fill: DC, opacity: 0 }, svg);
      el("path", { d: dTudo, fill: "none", stroke: DF, "stroke-width": 5, "stroke-linejoin": "round" }, svg);
      [["A", VA, K1 / VA, -16, -8], ["B", VB, K1 / VB, 14, -10], ["C", VC, K2 / VC, 12, 28], ["D", VD, K2 / VD, -18, 30]].forEach(function (p) {
        var q = P(p[1], p[2]);
        el("circle", { cx: q[0], cy: q[1], r: 7, fill: DF }, svg);
        txt(svg, q[0] + p[3], q[1] + p[4], p[0], { fill: CAR, "text-anchor": p[3] < 0 ? "end" : "start" });
      });
      e.bola = el("circle", { r: 12, fill: AM, stroke: CAR, "stroke-width": 3 }, svg);
      e.linhas = ETAPAS.map(function (s, i) {
        var g = el("g", {}, svg), y = 60 + i * 92;
        var r = el("rect", { x: 470, y: y - 34, width: 345, height: 80, rx: 16, fill: "#fff", stroke: LIN, "stroke-width": 3 }, g);
        txt(g, 486, y, s.nome, { fill: CAR, "font-size": 21 });
        txt(g, 486, y + 30, s.obs, { fill: CINZA, "font-size": 20, "font-weight": 700 });
        return r;
      });
      return e;
    }
    function desenha(e, t) {
      var k = Math.min(3, Math.floor(t / 2)), u = suave(t / 2 - k), s = ETAPAS[k];
      if (t >= 8) { k = 3; u = 1; s = ETAPAS[3]; }
      var V = lerp(s.de, s.ate, u), q = e.P(V, s.f(V));
      e.bola.setAttribute("cx", q[0]); e.bola.setAttribute("cy", q[1]);
      e.linhas.forEach(function (r, j) {
        r.setAttribute("fill", j === k && t < 8 ? (j === 0 ? "#FCE5D8" : j === 2 ? "#DCEBFA" : LIL) : "#fff");
        r.setAttribute("stroke", j === k && t < 8 ? ROXO : LIN);
      });
      e.dentro.setAttribute("opacity", suave((t - 8) / 0.8));
    }
    return anima(monta, desenha, 9, 3);
  })();

  /* ---------- gt-termo-b-expansao: expansão livre. O gás está todo na metade esquerda; a divisória sai e as partículas
     se espalham pelo recipiente inteiro. Elas continuam se movendo, mas nunca voltam todas para a esquerda. */
  window.QuarksAnimacoes["gt-termo-b-expansao"] = (function () {
    var X0 = 40, Y0 = 60, W = 680, H = 300, N = 36;
    function rnd(i) { var x = Math.sin(i * 127.1 + 31.7) * 43758.5453; return x - Math.floor(x); }
    function monta(box) {
      var svg = svgBase(box, 760, 470), e = { p: [] };
      el("rect", { x: X0, y: Y0, width: W, height: H, rx: 16, fill: "#fff", stroke: CAR, "stroke-width": 5 }, svg);
      e.div = el("rect", { x: X0 + W / 2 - 5, y: Y0, width: 10, height: H, fill: ROXO }, svg);
      for (var i = 0; i < N; i++) {
        e.p.push({ x0: X0 + 20 + rnd(i) * (W / 2 - 40), y0: Y0 + 20 + rnd(i + 99) * (H - 40), vx: (rnd(i + 7) - .5) * 220, vy: (rnd(i + 13) - .5) * 220,
          c: el("circle", { r: 9, fill: D }, svg) });
      }
      e.cont = txt(svg, 380, 410, "", { "text-anchor": "middle", fill: RT, "font-size": 26 });
      e.obs = txt(svg, 380, 446, "", { "text-anchor": "middle", fill: CINZA, "font-size": 22, "font-weight": 700 });
      txt(svg, 380, 40, "recipiente isolado: Q = 0, τ = 0, ΔU = 0", { "text-anchor": "middle", fill: CINZA, "font-size": 22, "font-weight": 700 });
      return e;
    }
    /* posição refletida nas paredes: largura útil [a, b] */
    function reflete(x, a, b) { var L = b - a, u = ((x - a) % (2 * L) + 2 * L) % (2 * L); return a + (u <= L ? u : 2 * L - u); }
    function desenha(e, t, tt) {
      var abre = 2, tempo = tt || 0, esq = 0;
      e.div.setAttribute("y", Y0 - Math.min(1, Math.max(0, (Math.min(t, 3) - abre))) * (H + 10));
      e.div.setAttribute("opacity", t < abre + 1 ? 1 : 0);
      e.p.forEach(function (p) {
        var x, y = reflete(p.y0 + p.vy * tempo, Y0 + 12, Y0 + H - 12);
        if (tempo < abre) x = reflete(p.x0 + p.vx * tempo, X0 + 12, X0 + W / 2 - 14);
        else { var xa = reflete(p.x0 + p.vx * abre, X0 + 12, X0 + W / 2 - 14); x = reflete(xa + p.vx * (tempo - abre), X0 + 12, X0 + W - 12); }
        if (t >= 9 && tempo === t) { x = X0 + 20 + rnd(p.x0) * (W - 40); }
        p.c.setAttribute("cx", x); p.c.setAttribute("cy", y);
        if (x < X0 + W / 2) esq++;
      });
      e.cont.textContent = "na metade esquerda: " + esq + " de " + N;
      e.obs.textContent = tempo < abre ? "antes: tudo de um lado" : "depois: espalhado, e não volta sozinho";
    }
    return anima(monta, desenha, 9, SEMPRE);
  })();

  /* ---------- gt-termo-b-entropia: o exemplo da apostila. O corpo a 400 K cede 1200 J ao corpo a 300 K; as barras mostram
     ΔS = −1200/400 = −3 J/K, ΔS = +1200/300 = +4 J/K e o total, +1 J/K. */
  window.QuarksAnimacoes["gt-termo-b-entropia"] = (function () {
    function monta(box) {
      var svg = svgBase(box, 760, 470), e = { bolas: [] };
      el("rect", { x: 30, y: 40, width: 220, height: 120, rx: 20, fill: "#FCE5D8", stroke: QUENTE, "stroke-width": 4 }, svg);
      txt(svg, 140, 95, "400 K", { "text-anchor": "middle", fill: QF, "font-size": 32 });
      txt(svg, 140, 135, "quente", { "text-anchor": "middle", fill: QF, "font-size": 22, "font-weight": 700 });
      el("rect", { x: 510, y: 40, width: 220, height: 120, rx: 20, fill: "#DCEBFA", stroke: FRIO, "stroke-width": 4 }, svg);
      txt(svg, 620, 95, "300 K", { "text-anchor": "middle", fill: "#1F5FA8", "font-size": 32 });
      txt(svg, 620, 135, "frio", { "text-anchor": "middle", fill: "#1F5FA8", "font-size": 22, "font-weight": 700 });
      for (var i = 0; i < 6; i++) e.bolas.push(el("circle", { r: 9, fill: QUENTE, opacity: 0 }, svg));
      e.q = txt(svg, 380, 90, "", { "text-anchor": "middle", fill: QF, "font-size": 26 });
      var base = 300, esc = 28;
      e.base = base; e.esc = esc;
      el("line", { x1: 40, y1: base, x2: 720, y2: base, stroke: CAR, "stroke-width": 3 }, svg);
      e.barras = [[140, QUENTE, "ΔS quente"], [380, ROXO, "ΔS total"], [620, FRIO, "ΔS frio"]].map(function (b) {
        var r = el("rect", { x: b[0] - 45, y: base, width: 90, height: 0, rx: 8, fill: b[1] }, svg);
        var v = txt(svg, b[0], base, "", { "text-anchor": "middle", fill: CAR, "font-size": 24 });
        txt(svg, b[0], 462, b[2], { "text-anchor": "middle", fill: CINZA, "font-size": 21, "font-weight": 700 });
        return { r: r, v: v, x: b[0] };
      });
      return e;
    }
    function desenha(e, t, tt) {
      var u = suave(t / 3), Q = 1200 * u;
      e.q.textContent = "Q = " + Math.round(Q) + " J";
      e.bolas.forEach(function (b, i) {
        var f = (((tt || 0) * 0.5 + i / 6) % 1);
        b.setAttribute("cx", 260 + f * 240); b.setAttribute("cy", 120 + 10 * Math.sin(f * 6.28));
        b.setAttribute("opacity", t < 3 ? 0.9 : 0);
      });
      var vals = [-Q / 400, -Q / 400 + Q / 300, Q / 300];
      e.barras.forEach(function (b, i) {
        var v = vals[i], h = Math.abs(v) * e.esc;
        b.r.setAttribute("height", h); b.r.setAttribute("y", v >= 0 ? e.base - h : e.base);
        b.v.setAttribute("y", v >= 0 ? e.base - h - 10 : e.base + h + 28);
        b.v.textContent = (v > 0.005 ? "+" : v < -0.005 ? "−" : "") + Math.abs(v).toFixed(1).replace(".", ",") + " J/K";
      });
    }
    return anima(monta, desenha, 3.4, 3);
  })();

  document.addEventListener("DOMContentLoaded", function () {
    Object.keys(window.QuarksAnimacoes).forEach(function (nome) {
      if (nome.indexOf("gt-termo-b-") !== 0) return;
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
