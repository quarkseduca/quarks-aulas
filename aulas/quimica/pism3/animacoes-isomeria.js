/* Animações de Funções orgânicas (funções mistas) e de Isomeria (Química, PISM III). Prefixo "is-".
   Regra: só se movem na tela aberta (.slide.ativo) e depois que a figura aparece (data-anima-passo);
   com prefers-reduced-motion, cada uma mostra o quadro final, parado.
   - is-grupos      acende, um de cada vez, os grupos funcionais marcados no desenho (elementos com data-is-grupo).
   - is-rearranja   os mesmos 2 C, 1 O e 6 H: etanol ⇄ metoximetano (a mesma fórmula, outra ordem de ligação).
   - is-pentanos    os três C₅H₁₂ e as barras do ponto de ebulição, crescendo uma a uma (toca uma vez e fica).
   - is-move        data-modo="posicao": o OH anda do C1 para o C2 do propanol; data-modo="metameria": o O anda dentro da cadeia.
   - is-tauto       etanal ⇌ etenol: o H passa do carbono para o oxigênio e a dupla troca de lugar, nos dois sentidos.
   - is-rotacao     eixo único (ligação simples) gira; dois eixos (ligação dupla) ficam travados.
   - is-vetores     1,2-dicloroeteno cis e trans: os vetores C–Cl aparecem e a soma cresce no cis e some no trans.
   - is-gordura     ácidos graxos cis (dobrados, soltos: líquido) e trans (retos, empilhados: sólido).
   - is-polariza    luz comum (vibra em todos os planos) → polarizador → luz polarizada; o 2º polarizador a 90° apaga.
   - is-polarimetro a amostra gira o plano da luz em α; o analisador gira até achar o brilho máximo (toca uma vez).
   - is-espelho     ácido lático e a imagem no espelho: a imagem gira e, quando dois grupos coincidem, os outros dois ficam trocados.
   - is-encaixe     o sítio da enzima tem três encaixes: um enantiômero encaixa; o outro, por mais que gire, não. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "Figtree,'Segoe UI',sans-serif";
  var COR = { H: ["#FFFFFF", "#D9D4EE", "#8C84B8"], O: ["#FF9A8A", "#D9402B", "#8E2115"], C: ["#8A8A96", "#2E2E36", "#1E1E24"],
              N: ["#A99BF5", "#6551D1", "#3F2FA0"], Cl: ["#9FE0B5", "#2E8B57", "#1D5E3A"], Y: ["#FFF0A0", "#FFD10C", "#B88A00"] };

  function el(tag, at, pai) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); if (pai) pai.appendChild(e); return e; }
  function txt(pai, x, y, s, at) { var t = el("text", Object.assign({ x: x, y: y, "font-family": FONTE }, at || {}), pai); t.textContent = s; return t; }
  function parado() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; }
  function lerp(a, b, f) { return a + (b - a) * f; }
  function gradientes() {
    if (document.getElementById("is-defs")) return;
    var svg = el("svg", { id: "is-defs", width: 0, height: 0, "aria-hidden": "true" });
    svg.style.position = "absolute";
    var defs = el("defs", {}, svg);
    Object.keys(COR).forEach(function (k) {
      var g = el("radialGradient", { id: "is-g" + k, cx: ".35", cy: ".3", r: ".8" }, defs);
      el("stop", { offset: "0", "stop-color": COR[k][0] }, g);
      el("stop", { offset: "1", "stop-color": COR[k][1] }, g);
    });
    var m = el("marker", { id: "is-seta", viewBox: "0 0 10 10", refX: "8", refY: "5", markerWidth: "4", markerHeight: "4", orient: "auto" }, defs);
    el("path", { d: "M0 0 L10 5 L0 10 z", fill: "#6551D1" }, m);
    var m2 = el("marker", { id: "is-setaY", viewBox: "0 0 10 10", refX: "8", refY: "5", markerWidth: "4", markerHeight: "4", orient: "auto" }, defs);
    el("path", { d: "M0 0 L10 5 L0 10 z", fill: "#D9A400" }, m2);
    document.body.appendChild(svg);
  }
  function atomo(pai, elem, r, rotulo) {
    var g = el("g", {}, pai);
    el("circle", { r: r, fill: "url(#is-g" + elem + ")", stroke: COR[elem][2], "stroke-width": 2 }, g);
    if (rotulo !== false) {
      var s = rotulo || elem;
      txt(g, 0, r * 0.36, s, { "text-anchor": "middle", "font-weight": 800, "font-size": Math.round(r * (s.length > 2 ? 0.62 : s.length > 1 ? 0.78 : 1.0)),
                              fill: elem === "H" || elem === "Y" ? "#3F2FA0" : "#fff" });
    }
    return g;
  }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 " + w + " " + h, "aria-hidden": "true" }, box);
    svg.style.cssText = "display:block;width:100%;height:100%;overflow:visible";
    return svg;
  }
  function pos(g, x, y, s) { g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")" + (s ? " scale(" + s.toFixed(3) + ")" : "")); }
  function linha(pai, at) { return el("line", Object.assign({ stroke: "#292B2C", "stroke-width": 5, "stroke-linecap": "round" }, at), pai); }
  function setL(l, x1, y1, x2, y2) { l.setAttribute("x1", x1.toFixed(1)); l.setAttribute("y1", y1.toFixed(1)); l.setAttribute("x2", x2.toFixed(1)); l.setAttribute("y2", y2.toFixed(1)); }

  /* Motor comum: monta(box) devolve o estado; desenha(E, t, final) põe o quadro do instante t (s). */
  function cria(nome, monta, desenha) {
    function prepara(box) { gradientes(); var E = box._is = monta(box); E.vez = 0; desenha(E, 0, false); return E; }
    window.QuarksAnimacoes[nome] = {
      inicia: prepara,
      zera: function (box) { if (box._is) box._is.vez = -1; prepara(box); },
      roda: function (box) {
        if (box._is) box._is.vez = -1;
        var E = prepara(box), slide = box.closest(".slide");
        if (parado()) { desenha(E, 0, true); return; }
        var t0 = null, ultimo = 0, pausa = 0;
        function quadro(agora) {
          if (box._is !== E || E.vez !== 0) return;
          if (slide && !slide.classList.contains("ativo")) { t0 = null; requestAnimationFrame(quadro); return; }
          if (t0 === null) t0 = agora - pausa;
          if (agora - ultimo > 33) { ultimo = agora; pausa = agora - t0; desenha(E, pausa / 1000, false); }
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      }
    };
  }

  /* ---------- is-grupos: o desenho já está na tela; os grupos marcados acendem um de cada vez ---------- */
  window.QuarksAnimacoes["is-grupos"] = {
    inicia: function (box) { box.querySelectorAll("[data-is-grupo]").forEach(function (g) { g.style.opacity = 0; }); },
    zera: function (box) { box._isv = (box._isv || 0) + 1; this.inicia(box); },
    roda: function (box) {
      var gs = [].slice.call(box.querySelectorAll("[data-is-grupo]")), slide = box.closest(".slide"), vez = box._isv = (box._isv || 0) + 1;
      if (parado()) { gs.forEach(function (g) { g.style.opacity = 1; }); return; }
      var t0 = null, pausa = 0;
      function quadro(agora) {
        if (box._isv !== vez) return;
        if (slide && !slide.classList.contains("ativo")) { t0 = null; requestAnimationFrame(quadro); return; }
        if (t0 === null) t0 = agora - pausa;
        pausa = agora - t0;
        var t = pausa / 1000, n = gs.length, ciclo = n * 2.4 + 3;
        var c = t % ciclo;
        gs.forEach(function (g, i) {
          var a = c - i * 2.4;
          // cada grupo acende na sua vez e fica; no fim do ciclo todos apagam juntos
          var o = a < 0 ? 0 : Math.min(1, a / .6);
          if (c > ciclo - 1) o *= 1 - (c - (ciclo - 1));
          var on = a >= 0 && a < 2.4 ? 1 : .55;
          g.style.opacity = (o * on).toFixed(2);
        });
        requestAnimationFrame(quadro);
      }
      requestAnimationFrame(quadro);
    }
  };

  /* ---------- is-rearranja: C2H6O, etanol ⇄ metoximetano ---------- */
  cria("is-rearranja", function (box) {
    var svg = svgBase(box, 900, 360), E = { svg: svg };
    // posições: [etanol, éter]; ordem dos átomos: C1, C2, O, H1..H6
    E.P = {
      C1: [[250, 180], [230, 180]], C2: [[400, 180], [630, 180]], O: [[550, 180], [430, 180]],
      Ha: [[250, 80], [230, 80]], Hb: [[250, 280], [230, 280]], Hc: [[150, 180], [130, 180]],
      Hd: [[400, 80], [630, 80]], He: [[400, 280], [630, 280]], Hf: [[640, 130], [730, 180]]
    };
    E.L = [ // [a, b, existe no etanol, existe no éter]
      ["C1", "C2", 1, 0], ["C2", "O", 1, 1], ["C1", "O", 0, 1], ["O", "Hf", 1, 0], ["C2", "Hf", 0, 1],
      ["C1", "Ha", 1, 1], ["C1", "Hb", 1, 1], ["C1", "Hc", 1, 1], ["C2", "Hd", 1, 1], ["C2", "He", 1, 1]
    ];
    E.gl = el("g", {}, svg); E.ga = el("g", {}, svg);
    E.linhas = E.L.map(function () { return linha(E.gl, { "stroke-width": 7 }); });
    E.at = {};
    Object.keys(E.P).forEach(function (k) { E.at[k] = atomo(E.ga, k.charAt(0), k.charAt(0) === "H" ? 22 : 32); });
    E.n1 = txt(svg, 450, 345, "etanol · ferve a 78,5 °C", { "text-anchor": "middle", "font-weight": 800, "font-size": 30, fill: "#3F2FA0" });
    E.n2 = txt(svg, 450, 345, "metoximetano · ferve a −24 °C", { "text-anchor": "middle", "font-weight": 800, "font-size": 30, fill: "#8E2115" });
    E.f = txt(svg, 450, 34, "C₂H₆O", { "text-anchor": "middle", "font-weight": 800, "font-size": 34, fill: "#6551D1", "font-family": "Bricolage Grotesque,sans-serif" });
    return E;
  }, function (E, t, final) {
    // ciclo de 10 s: 3 s etanol, 2 s troca, 3 s éter, 2 s volta
    var c = final ? 5 : t % 10, f;
    if (c < 3) f = 0; else if (c < 5) f = suave((c - 3) / 2); else if (c < 8) f = 1; else f = 1 - suave((c - 8) / 2);
    var Q = {};
    Object.keys(E.P).forEach(function (k, i) {
      var p = E.P[k], vib = final ? 0 : Math.sin(t * 2 + i) * 1.2;
      Q[k] = [lerp(p[0][0], p[1][0], f), lerp(p[0][1], p[1][1], f) + vib - Math.sin(f * Math.PI) * (k === "O" ? 60 : k === "Hf" ? -40 : 0)];
      pos(E.at[k], Q[k][0], Q[k][1]);
    });
    E.L.forEach(function (l, i) {
      var a = Q[l[0]], b = Q[l[1]];
      setL(E.linhas[i], a[0], a[1], b[0], b[1]);
      var op = l[2] && l[3] ? 1 : l[2] ? 1 - Math.min(1, f * 2.5) : Math.max(0, f * 2.5 - 1.5);
      E.linhas[i].setAttribute("opacity", Math.max(0, Math.min(1, op)).toFixed(2));
    });
    E.n1.setAttribute("opacity", Math.max(0, 1 - f * 2).toFixed(2));
    E.n2.setAttribute("opacity", Math.max(0, f * 2 - 1).toFixed(2));
  });

  /* ---------- is-pentanos: estruturas e barras do ponto de ebulição ---------- */
  cria("is-pentanos", function (box) {
    var svg = svgBase(box, 1000, 470), E = { svg: svg, barras: [], rot: [] };
    var M = [
      { nome: "pentano", pe: 36, c: [[0, 0], [52, -30], [104, 0], [156, -30], [208, 0]], l: [[0, 1], [1, 2], [2, 3], [3, 4]] },
      { nome: "metilbutano", pe: 28, c: [[0, 0], [52, -30], [104, 0], [156, -30], [52, -90]], l: [[0, 1], [1, 2], [2, 3], [1, 4]] },
      { nome: "dimetilpropano", pe: 9.5, c: [[0, 0], [60, 0], [120, 0], [60, -60], [60, 60]], l: [[0, 1], [1, 2], [1, 3], [1, 4]] }
    ];
    E.M = M;
    M.forEach(function (m, i) {
      var x = 70 + i * 330, y = 120, g = el("g", { transform: "translate(" + x + " " + y + ")" }, svg);
      m.l.forEach(function (l) { linha(g, { x1: m.c[l[0]][0], y1: m.c[l[0]][1], x2: m.c[l[1]][0], y2: m.c[l[1]][1], "stroke-width": 6 }); });
      m.c.forEach(function (p) { pos(atomo(g, "C", 14, false), p[0], p[1]); });
      txt(svg, x + 104, 230, m.nome, { "text-anchor": "middle", "font-weight": 800, "font-size": 28, fill: "#3F2FA0" });
      var base = 450, bx = x + 64;
      el("line", { x1: bx - 30, y1: base, x2: bx + 110, y2: base, stroke: "#C9C2EA", "stroke-width": 3 }, svg);
      E.barras.push(el("rect", { x: bx, y: base, width: 80, height: 0, rx: 10, fill: i === 0 ? "#6551D1" : i === 1 ? "#8E7FE0" : "#B9AEF0" }, svg));
      E.rot.push(txt(svg, bx + 40, base - 8, m.pe.toString().replace(".", ",") + " °C", { "text-anchor": "middle", "font-weight": 800, "font-size": 28, fill: "#292B2C" }));
    });
    return E;
  }, function (E, t, final) {
    E.M.forEach(function (m, i) {
      var f = final ? 1 : suave((t - 0.6 - i * 1.4) / 1.4), h = m.pe * 4 * f;
      E.barras[i].setAttribute("y", (450 - h).toFixed(1)); E.barras[i].setAttribute("height", h.toFixed(1));
      E.rot[i].setAttribute("y", (450 - h - 12).toFixed(1)); E.rot[i].setAttribute("opacity", f.toFixed(2));
    });
  });

  /* ---------- is-move: o grupo (ou o heteroátomo) muda de lugar ---------- */
  cria("is-move", function (box) {
    var modo = box.getAttribute("data-modo") || "posicao";
    var svg = svgBase(box, 900, 330), E = { svg: svg, modo: modo };
    E.gl = el("g", {}, svg); E.ga = el("g", {}, svg);
    if (modo === "posicao") {
      E.C = [[250, 190], [400, 150], [550, 190]];
      E.cl = [linha(E.gl, { "stroke-width": 8 }), linha(E.gl, { "stroke-width": 8 })];
      E.ca = E.C.map(function () { return atomo(E.ga, "C", 34); });
      E.lig = linha(E.gl, { "stroke-width": 8 });
      E.oh = atomo(E.ga, "O", 34, "OH");
      E.n1 = txt(svg, 450, 320, "propan-1-ol: OH no carbono 1", { "text-anchor": "middle", "font-weight": 800, "font-size": 30, fill: "#3F2FA0" });
      E.n2 = txt(svg, 450, 320, "propan-2-ol: OH no carbono 2", { "text-anchor": "middle", "font-weight": 800, "font-size": 30, fill: "#8E2115" });
      E.num = [1, 2, 3].map(function (k, i) { return txt(svg, E.C[i][0], E.C[i][1] + 62, k, { "text-anchor": "middle", "font-weight": 800, "font-size": 24, fill: "#B88A00" }); });
    } else {
      // cinco posições em zigue-zague; o O começa na posição 2 (metoxipropano) e vai para a 3 (etoxietano)
      E.P = [[130, 190], [280, 140], [430, 190], [580, 140], [730, 190]];
      E.l = [0, 1, 2, 3].map(function () { return linha(E.gl, { "stroke-width": 8 }); });
      E.c = [0, 1, 2, 3].map(function () { return atomo(E.ga, "C", 34); });
      E.o = atomo(E.ga, "O", 34);
      E.n1 = txt(svg, 450, 285, "metoxipropano: CH₃–O–CH₂–CH₂–CH₃", { "text-anchor": "middle", "font-weight": 800, "font-size": 30, fill: "#3F2FA0" });
      E.n2 = txt(svg, 450, 285, "etoxietano: CH₃–CH₂–O–CH₂–CH₃", { "text-anchor": "middle", "font-weight": 800, "font-size": 30, fill: "#8E2115" });
    }
    return E;
  }, function (E, t, final) {
    var c = final ? 5 : t % 9, f;
    if (c < 2.5) f = 0; else if (c < 4.5) f = suave((c - 2.5) / 2); else if (c < 7) f = 1; else f = 1 - suave((c - 7) / 2);
    if (final) f = 1;
    var vib = final ? 0 : Math.sin(t * 2.2) * 1.2;
    if (E.modo === "posicao") {
      E.C.forEach(function (p, i) { pos(E.ca[i], p[0], p[1] + (i === 1 ? vib : -vib)); });
      setL(E.cl[0], E.C[0][0], E.C[0][1], E.C[1][0], E.C[1][1]); setL(E.cl[1], E.C[1][0], E.C[1][1], E.C[2][0], E.C[2][1]);
      // OH: em cima do C1 → em cima do C2, passando por um arco
      var a = [E.C[0][0] - 40, E.C[0][1] - 120], b = [E.C[1][0], E.C[1][1] - 120];
      var x = lerp(a[0], b[0], f), y = lerp(a[1], b[1], f) - Math.sin(f * Math.PI) * 40;
      pos(E.oh, x, y + vib);
      var alvo = f < .5 ? E.C[0] : E.C[1], op = Math.abs(f - .5) * 2;
      setL(E.lig, alvo[0], alvo[1], x, y); E.lig.setAttribute("opacity", op.toFixed(2));
      E.n1.setAttribute("opacity", Math.max(0, 1 - f * 2).toFixed(2)); E.n2.setAttribute("opacity", Math.max(0, f * 2 - 1).toFixed(2));
    } else {
      // posições ocupadas: C, O, C, C, C → C, C, O, C, C (o O troca com o C da posição 3)
      var P = E.P, oP = [lerp(P[1][0], P[2][0], f), lerp(P[1][1], P[2][1], f) - Math.sin(f * Math.PI) * 70];
      var cm = [lerp(P[2][0], P[1][0], f), lerp(P[2][1], P[1][1], f) + Math.sin(f * Math.PI) * 70];
      var cs = [P[0], cm, P[3], P[4]];
      cs.forEach(function (p, i) { pos(E.c[i], p[0], p[1] + (i % 2 ? vib : -vib)); });
      pos(E.o, oP[0], oP[1] + vib);
      var seq = f < .5 ? [P[0], oP, cm, P[3], P[4]] : [P[0], cm, oP, P[3], P[4]];
      for (var i = 0; i < 4; i++) { setL(E.l[i], seq[i][0], seq[i][1], seq[i + 1][0], seq[i + 1][1]); E.l[i].setAttribute("opacity", (i < 3 ? Math.max(.15, Math.abs(f - .5) * 2) : 1).toFixed(2)); }
      E.n1.setAttribute("opacity", Math.max(0, 1 - f * 2).toFixed(2)); E.n2.setAttribute("opacity", Math.max(0, f * 2 - 1).toFixed(2));
    }
  });

  /* ---------- is-tauto: etanal ⇌ etenol ---------- */
  cria("is-tauto", function (box) {
    var svg = svgBase(box, 900, 330), E = { svg: svg };
    E.C1 = [300, 170]; E.C2 = [450, 170]; E.O = [560, 100];
    E.gl = el("g", {}, svg); E.ga = el("g", {}, svg);
    E.cc = [linha(E.gl, { "stroke-width": 7 }), linha(E.gl, { "stroke-width": 7 })];
    E.co = [linha(E.gl, { "stroke-width": 7 }), linha(E.gl, { "stroke-width": 7 })];
    E.fix = [[E.C1, [210, 100]], [E.C1, [210, 240]], [E.C2, [450, 280]]].map(function (p) {
      var l = linha(E.gl, { x1: p[0][0], y1: p[0][1], x2: p[1][0], y2: p[1][1], "stroke-width": 7 }); return p[1];
    });
    E.lh = linha(E.gl, { "stroke-width": 7 });
    pos(atomo(E.ga, "C", 34), E.C1[0], E.C1[1]); pos(atomo(E.ga, "C", 34), E.C2[0], E.C2[1]); pos(atomo(E.ga, "O", 34), E.O[0], E.O[1]);
    E.fix.forEach(function (p) { pos(atomo(E.ga, "H", 22), p[0], p[1]); });
    E.h = atomo(E.ga, "Y", 24, "H");
    E.n1 = txt(svg, 450, 325, "etanal (aldeído)", { "text-anchor": "middle", "font-weight": 800, "font-size": 30, fill: "#3F2FA0" });
    E.n2 = txt(svg, 450, 325, "etenol (enol)", { "text-anchor": "middle", "font-weight": 800, "font-size": 30, fill: "#8E2115" });
    E.eq = txt(svg, 450, 40, "⇌  em equilíbrio", { "text-anchor": "middle", "font-weight": 800, "font-size": 28, fill: "#6551D1" });
    return E;
  }, function (E, t, final) {
    // o H viaja do C1 (forma aldeído) até o O (forma enol) e volta; o enol só fica um instante (quase tudo é aldeído)
    var c = final ? 0 : t % 8, f;
    if (c < 3.5) f = 0; else if (c < 5) f = suave((c - 3.5) / 1.5); else if (c < 5.8) f = 1; else f = 1 - suave((c - 5.8) / 1.5);
    var hA = [300, 60], hB = [650, 60];
    var hx = lerp(hA[0], hB[0], f), hy = lerp(hA[1], hB[1], f) - Math.sin(f * Math.PI) * 30;
    pos(E.h, hx, hy);
    var dono = f < .5 ? E.C1 : E.O;
    setL(E.lh, dono[0], dono[1], hx, hy); E.lh.setAttribute("opacity", (Math.abs(f - .5) * 2).toFixed(2));
    // C1–C2: simples → dupla; C2–O: dupla → simples
    function par(ls, a, b, dupla) {
      var dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy), nx = -dy / d * 7 * dupla, ny = dx / d * 7 * dupla;
      setL(ls[0], a[0] + nx, a[1] + ny, b[0] + nx, b[1] + ny);
      setL(ls[1], a[0] - nx, a[1] - ny, b[0] - nx, b[1] - ny); ls[1].setAttribute("opacity", dupla.toFixed(2));
    }
    par(E.cc, E.C1, E.C2, f); par(E.co, E.C2, E.O, 1 - f);
    E.n1.setAttribute("opacity", Math.max(0, 1 - f * 2).toFixed(2)); E.n2.setAttribute("opacity", Math.max(0, f * 2 - 1).toFixed(2));
  });

  /* ---------- is-rotacao: eixo único gira; dois eixos travam ---------- */
  cria("is-rotacao", function (box) {
    var svg = svgBase(box, 1000, 380), E = { svg: svg, lados: [] };
    [0, 1].forEach(function (k) {
      var x0 = 70 + k * 500, g = el("g", {}, svg);
      // dois discos (rodas) vistos de lado, ligados por um eixo ou dois
      var eixos = k === 0 ? [180] : [150, 210];
      eixos.forEach(function (y) { linha(g, { x1: x0 + 70, y1: y, x2: x0 + 290, y2: y, "stroke-width": 9, stroke: "#5E5A70" }); });
      var L = { g: g, x0: x0, discos: [], marcas: [] };
      [x0 + 70, x0 + 290].forEach(function (cx, i) {
        L.discos.push(el("ellipse", { cx: cx, cy: 180, rx: 34, ry: 110, fill: i ? "#E4DEFB" : "#F1EEFD", stroke: "#6551D1", "stroke-width": 4 }, g));
        L.marcas.push(el("circle", { cx: cx, cy: 90, r: 16, fill: i ? "#2E8B57" : "#FFD10C", stroke: "#292B2C", "stroke-width": 2 }, g));
      });
      txt(svg, x0 + 180, 340, k === 0 ? "um eixo: ligação simples, gira" : "dois eixos: ligação dupla, travada", { "text-anchor": "middle", "font-weight": 800, "font-size": 27, fill: k ? "#8E2115" : "#3F2FA0" });
      E.lados.push(L);
    });
    return E;
  }, function (E, t, final) {
    E.lados.forEach(function (L, k) {
      // a roda da direita tenta girar; com um eixo ela gira, com dois só treme
      var ang = k === 0 ? (final ? 2.2 : t * 1.1) : (final ? 0 : Math.sin(t * 6) * 0.05 * (Math.sin(t * .9) > 0 ? 1 : 0));
      var cx = L.x0 + 290, y = 180 - 90 * Math.cos(ang), rx = 30 * Math.sin(ang);
      L.marcas[1].setAttribute("cy", y.toFixed(1)); L.marcas[1].setAttribute("cx", (cx + rx).toFixed(1));
      L.marcas[1].setAttribute("opacity", Math.sin(ang) < -0.2 ? .35 : 1);
    });
  });

  /* ---------- is-vetores: cis soma, trans anula ---------- */
  cria("is-vetores", function (box) {
    var svg = svgBase(box, 1000, 420), E = { svg: svg, v: [], res: [] };
    [0, 1].forEach(function (k) {
      var x0 = 250 + k * 500, y0 = 190, g = el("g", {}, svg);
      var C1 = [x0 - 70, y0], C2 = [x0 + 70, y0];
      linha(g, { x1: C1[0], y1: C1[1] - 7, x2: C2[0], y2: C2[1] - 7, "stroke-width": 6 }); linha(g, { x1: C1[0], y1: C1[1] + 7, x2: C2[0], y2: C2[1] + 7, "stroke-width": 6 });
      var cl1 = [C1[0] - 70, y0 - 110], h1 = [C1[0] - 70, y0 + 110];
      var cl2 = k === 0 ? [C2[0] + 70, y0 - 110] : [C2[0] + 70, y0 + 110], h2 = k === 0 ? [C2[0] + 70, y0 + 110] : [C2[0] + 70, y0 - 110];
      [[C1, cl1], [C1, h1], [C2, cl2], [C2, h2]].forEach(function (p) { linha(g, { x1: p[0][0], y1: p[0][1], x2: p[1][0], y2: p[1][1], "stroke-width": 6 }); });
      pos(atomo(g, "C", 28), C1[0], C1[1]); pos(atomo(g, "C", 28), C2[0], C2[1]);
      pos(atomo(g, "Cl", 30), cl1[0], cl1[1]); pos(atomo(g, "Cl", 30), cl2[0], cl2[1]);
      pos(atomo(g, "H", 20), h1[0], h1[1]); pos(atomo(g, "H", 20), h2[0], h2[1]);
      // vetores de C para Cl (desenhados ao lado da ligação)
      [[C1, cl1], [C2, cl2]].forEach(function (p) {
        var l = el("line", { stroke: "#6551D1", "stroke-width": 6, "stroke-linecap": "round", "marker-end": "url(#is-seta)" }, g);
        l._a = p[0]; l._b = p[1]; E.v.push(l);
      });
      var r = el("line", { stroke: "#D9A400", "stroke-width": 9, "stroke-linecap": "round", "marker-end": "url(#is-setaY)" }, g);
      r._x = x0; r._k = k; E.res.push(r);
      txt(svg, x0 + (k === 0 ? -150 : 150), 40, k === 0 ? "cis" : "trans", { "text-anchor": "middle", "font-weight": 800, "font-size": 40, fill: "#3F2FA0", "font-family": "Bricolage Grotesque,sans-serif" });
      E["lab" + k] = txt(svg, x0, 395, k === 0 ? "soma ≠ 0: polar · ferve a ~60 °C" : "soma = 0: apolar · ferve a ~48 °C", { "text-anchor": "middle", "font-weight": 800, "font-size": 27, fill: k ? "#5E5A70" : "#B88A00" });
    });
    return E;
  }, function (E, t, final) {
    var f = final ? 1 : suave((t - .4) / 1.6), g = final ? 1 : suave((t - 2.4) / 1.4);
    E.v.forEach(function (l) {
      var a = l._a, b = l._b, dx = b[0] - a[0], dy = b[1] - a[1];
      var ox = dx > 0 ? 26 : -26;
      setL(l, a[0] + ox + dx * .15, a[1] + dy * .15, a[0] + ox + dx * (.15 + .6 * f), a[1] + dy * (.15 + .6 * f));
      l.setAttribute("opacity", f > .02 ? 1 : 0);
    });
    E.res.forEach(function (r) {
      var len = r._k === 0 ? 95 * g : 0;
      setL(r, r._x, 190 - 30, r._x, 190 - 30 - len);
      r.setAttribute("opacity", len > 2 ? 1 : 0);
    });
    E.lab0.setAttribute("opacity", g.toFixed(2)); E.lab1.setAttribute("opacity", g.toFixed(2));
  });

  /* ---------- is-gordura: cis dobrado (solto) × trans reto (empilhado) ---------- */
  function cadeiaPts(x, y, dobra, n) {
    // zigue-zague de n carbonos; com dobra, a cadeia vira 50° no meio (a dupla cis)
    var P = [[x, y]], ang = 0, L = 26, i;
    for (i = 1; i < n; i++) {
      if (dobra && i === Math.floor(n / 2)) ang += dobra;
      var zz = (i % 2 ? -1 : 1) * 0.52;
      P.push([P[i - 1][0] + L * Math.cos(ang + zz), P[i - 1][1] + L * Math.sin(ang + zz)]);
    }
    return P;
  }
  cria("is-gordura", function (box) {
    var svg = svgBase(box, 1100, 420), E = { svg: svg, cis: [], trans: [] };
    el("rect", { x: 10, y: 10, width: 520, height: 340, rx: 30, fill: "#F1EEFD", stroke: "#C9C2EA", "stroke-width": 3 }, svg);
    el("rect", { x: 570, y: 10, width: 520, height: 340, rx: 30, fill: "#F1EEFD", stroke: "#C9C2EA", "stroke-width": 3 }, svg);
    for (var i = 0; i < 4; i++) {
      E.cis.push(el("polyline", { fill: "none", stroke: "#D9A400", "stroke-width": 7, "stroke-linejoin": "round", "stroke-linecap": "round" }, svg));
      E.trans.push(el("polyline", { fill: "none", stroke: "#6551D1", "stroke-width": 7, "stroke-linejoin": "round", "stroke-linecap": "round" }, svg));
    }
    txt(svg, 270, 395, "cis: dobra na dupla, não empilha · óleo", { "text-anchor": "middle", "font-weight": 800, "font-size": 26, fill: "#B88A00" });
    txt(svg, 830, 395, "trans: quase reta, empilha · sólida", { "text-anchor": "middle", "font-weight": 800, "font-size": 26, fill: "#3F2FA0" });
    return E;
  }, function (E, t, final) {
    var f = final ? 1 : suave((t - .8) / 3);
    E.cis.forEach(function (p, i) {
      var vib = final ? 0 : Math.sin(t * .9 + i * 1.7) * 10;
      var x = 50 + (i % 2) * 240 + vib, y = 60 + Math.floor(i / 2) * 140 + (final ? 0 : Math.cos(t * .7 + i) * 8);
      var P = cadeiaPts(x, y, 0.8 + (i % 2) * .15, 11);
      p.setAttribute("points", P.map(function (q) { return q[0].toFixed(1) + "," + q[1].toFixed(1); }).join(" "));
    });
    E.trans.forEach(function (p, i) {
      // começam espalhadas e se juntam numa pilha
      var y0 = 60 + i * 80, y1 = 110 + i * 40, x0 = 600 + (i % 2) * 60, x1 = 640;
      var vib = final ? 0 : Math.sin(t * 2 + i) * 1;
      var P = cadeiaPts(lerp(x0, x1, f), lerp(y0, y1, f) + vib, 0, 15);
      p.setAttribute("points", P.map(function (q) { return q[0].toFixed(1) + "," + q[1].toFixed(1); }).join(" "));
    });
  });

  /* ---------- is-polariza: luz comum → polarizador → luz polarizada → 2º polarizador ---------- */
  cria("is-polariza", function (box) {
    var svg = svgBase(box, 1200, 360), E = { svg: svg, comum: [] };
    linha(svg, { x1: 40, y1: 180, x2: 1160, y2: 180, stroke: "#C9C2EA", "stroke-width": 4, "stroke-dasharray": "10 10" });
    for (var i = 0; i < 6; i++) E.comum.push(el("line", { stroke: "#D9A400", "stroke-width": 6, "stroke-linecap": "round" }, svg));
    // polarizadores: placas com fenda
    E.p1 = el("g", { transform: "translate(420 180)" }, svg);
    el("rect", { x: -16, y: -130, width: 32, height: 260, rx: 10, fill: "#E4DEFB", stroke: "#6551D1", "stroke-width": 4 }, E.p1);
    el("line", { x1: 0, y1: -110, x2: 0, y2: 110, stroke: "#6551D1", "stroke-width": 3 }, E.p1);
    E.pol = el("line", { stroke: "#D9A400", "stroke-width": 7, "stroke-linecap": "round" }, svg);
    E.p2 = el("g", {}, svg);
    el("rect", { x: -16, y: -130, width: 32, height: 260, rx: 10, fill: "#E4DEFB", stroke: "#6551D1", "stroke-width": 4 }, E.p2);
    E.fenda2 = el("line", { x1: 0, y1: -110, x2: 0, y2: 110, stroke: "#6551D1", "stroke-width": 3 }, E.p2);
    E.saida = el("line", { stroke: "#D9A400", "stroke-width": 7, "stroke-linecap": "round" }, svg);
    E.olho = txt(svg, 1120, 60, "", { "text-anchor": "middle", "font-weight": 800, "font-size": 26, fill: "#3F2FA0" });
    txt(svg, 200, 340, "luz comum", { "text-anchor": "middle", "font-weight": 800, "font-size": 26, fill: "#5E5A70" });
    txt(svg, 620, 340, "um plano só", { "text-anchor": "middle", "font-weight": 800, "font-size": 26, fill: "#B88A00" });
    E.lab2 = txt(svg, 960, 340, "", { "text-anchor": "middle", "font-weight": 800, "font-size": 26, fill: "#6551D1" });
    return E;
  }, function (E, t, final) {
    // luz comum: traços em vários ângulos vibrando
    E.comum.forEach(function (l, i) {
      var a = i * Math.PI / 6 + (final ? 0 : t * .4), amp = (final ? 1 : Math.sin(t * 5 + i)) * 70, x = 200;
      setL(l, x - Math.sin(a) * amp * .4, 180 - Math.cos(a) * amp, x + Math.sin(a) * amp * .4, 180 + Math.cos(a) * amp);
    });
    var amp = (final ? 1 : Math.sin(t * 5)) * 70;
    setL(E.pol, 620, 180 - amp, 620, 180 + amp);
    // 2º polarizador: fica alinhado 4 s, gira até 90° e volta (ciclo de 12 s)
    var c = final ? 6 : t % 12, g;
    if (c < 3) g = 0; else if (c < 6) g = suave((c - 3) / 3); else if (c < 9) g = 1; else g = 1 - suave((c - 9) / 3);
    var ang = g * 90;
    E.p2.setAttribute("transform", "translate(820 180) rotate(" + (ang * 0.0).toFixed(1) + ")");
    // fenda vista de frente: a placa fica, a fenda "deita" (sen do ângulo)
    E.fenda2.setAttribute("transform", "scale(1 " + Math.cos(ang * Math.PI / 180).toFixed(3) + ")");
    var passa = Math.cos(ang * Math.PI / 180);
    setL(E.saida, 1000, 180 - amp * passa, 1000, 180 + amp * passa);
    E.saida.setAttribute("opacity", passa.toFixed(2));
    E.lab2.textContent = ang > 80 ? "2º a 90°: escuro" : "2º alinhado: passa";
  });

  /* ---------- is-polarimetro: a amostra gira o plano em α ---------- */
  cria("is-polarimetro", function (box) {
    var svg = svgBase(box, 1200, 380), E = { svg: svg };
    linha(svg, { x1: 40, y1: 180, x2: 1150, y2: 180, stroke: "#C9C2EA", "stroke-width": 4, "stroke-dasharray": "10 10" });
    el("circle", { cx: 70, cy: 180, r: 34, fill: "#FFD10C", stroke: "#B88A00", "stroke-width": 3 }, svg);
    txt(svg, 70, 260, "fonte", { "text-anchor": "middle", "font-weight": 800, "font-size": 24, fill: "#5E5A70" });
    el("rect", { x: 230, y: 70, width: 26, height: 220, rx: 9, fill: "#E4DEFB", stroke: "#6551D1", "stroke-width": 4 }, svg);
    txt(svg, 243, 330, "polarizador", { "text-anchor": "middle", "font-weight": 800, "font-size": 24, fill: "#5E5A70" });
    el("rect", { x: 420, y: 120, width: 320, height: 120, rx: 26, fill: "#DCEFE4", stroke: "#2E8B57", "stroke-width": 4 }, svg);
    txt(svg, 580, 280, "tubo com a amostra", { "text-anchor": "middle", "font-weight": 800, "font-size": 24, fill: "#1D5E3A" });
    // planos de vibração vistos de frente (círculos com o traço)
    function janela(cx) {
      var g = el("g", { transform: "translate(" + cx + " 60)" }, svg);
      el("circle", { r: 44, fill: "#fff", stroke: "#C9C2EA", "stroke-width": 3 }, g);
      var l = el("line", { x1: 0, y1: -36, x2: 0, y2: 36, stroke: "#D9A400", "stroke-width": 6, "stroke-linecap": "round" }, g);
      return l;
    }
    E.w1 = janela(340); E.w2 = janela(830);
    el("rect", { x: 930, y: 70, width: 26, height: 220, rx: 9, fill: "#E4DEFB", stroke: "#6551D1", "stroke-width": 4 }, svg);
    txt(svg, 943, 330, "analisador", { "text-anchor": "middle", "font-weight": 800, "font-size": 24, fill: "#5E5A70" });
    E.ang = el("g", { transform: "translate(1080 180)" }, svg);
    el("circle", { r: 70, fill: "#fff", stroke: "#6551D1", "stroke-width": 4 }, E.ang);
    el("line", { x1: 0, y1: -60, x2: 0, y2: 60, stroke: "#C9C2EA", "stroke-width": 3, "stroke-dasharray": "6 6" }, E.ang);
    E.ponteiro = el("line", { x1: 0, y1: -60, x2: 0, y2: 60, stroke: "#6551D1", "stroke-width": 6, "stroke-linecap": "round" }, E.ang);
    E.alfa = txt(svg, 1080, 300, "α = 0°", { "text-anchor": "middle", "font-weight": 800, "font-size": 30, fill: "#3F2FA0" });
    E.brilho = el("circle", { cx: 1080, cy: 180, r: 30, fill: "#FFD10C", opacity: 0 }, svg);
    return E;
  }, function (E, t, final) {
    var alfa = 30;
    var f = final ? 1 : suave((t - .6) / 2), g = final ? 1 : suave((t - 3) / 2.4);
    E.w2.setAttribute("transform", "rotate(" + (alfa * f).toFixed(1) + ")");
    E.ponteiro.setAttribute("transform", "rotate(" + (alfa * g).toFixed(1) + ")");
    var cos = Math.cos((alfa * f - alfa * g) * Math.PI / 180);
    E.brilho.setAttribute("opacity", (Math.pow(cos, 8) * g).toFixed(2));
    E.alfa.textContent = "α = +" + Math.round(alfa * g) + "°";
  });

  /* ---------- is-espelho: ácido lático e a imagem no espelho ---------- */
  var GRUPOS = [
    { r: "CH₃", c: "C", raio: 36 }, { r: "H", c: "H", raio: 24 }, { r: "OH", c: "O", raio: 32 }, { r: "COOH", c: "N", raio: 40 }
  ];
  // tetraedro: um grupo para cima e três para baixo
  var TET = [[0, -1, 0], [0.94, 0.33, 0], [-0.47, 0.33, 0.82], [-0.47, 0.33, -0.82]];
  function rotY(p, a) { return [p[0] * Math.cos(a) + p[2] * Math.sin(a), p[1], -p[0] * Math.sin(a) + p[2] * Math.cos(a)]; }
  function molecula(svg, E, cx, espelho) {
    var g = el("g", {}, svg), M = { g: g, cx: cx, esp: espelho, lig: [], at: [] };
    GRUPOS.forEach(function (q, i) { M.lig.push(linha(g, { "stroke-width": 8 })); });
    M.c = atomo(g, "C", 30, "C");
    GRUPOS.forEach(function (q) { M.at.push(atomo(g, q.c, q.raio, q.r)); });
    return M;
  }
  function poeMolecula(M, ang) {
    var R = 145, cx = M.cx, cy = 170, inc = -0.45, Q = TET.map(function (p) {
      var v = rotY([M.esp ? -p[0] : p[0], p[1], p[2]], ang);
      // inclina a vista (gira em torno do eixo x) para os três grupos de baixo não caírem atrás do carbono
      return [v[0], v[1] * Math.cos(inc) - v[2] * Math.sin(inc), v[1] * Math.sin(inc) + v[2] * Math.cos(inc)];
    });
    var ordem = Q.map(function (q, i) { return [q[2], i]; }).sort(function (a, b) { return a[0] - b[0]; });
    pos(M.c, cx, cy);
    Q.forEach(function (q, i) {
      var x = cx + q[0] * R, y = cy + q[1] * R, s = 1 + q[2] * 0.18;
      pos(M.at[i], x, y, s); setL(M.lig[i], cx, cy, x, y);
      M.lig[i].setAttribute("stroke-width", (8 * s).toFixed(1));
    });
    // quem está atrás fica atrás (reordena no DOM)
    ordem.forEach(function (o) { M.g.appendChild(M.lig[o[1]]); });
    M.g.appendChild(M.c);
    ordem.forEach(function (o) { M.g.appendChild(M.at[o[1]]); });
  }
  cria("is-espelho", function (box) {
    var svg = svgBase(box, 1000, 400), E = { svg: svg };
    linha(svg, { x1: 500, y1: 20, x2: 500, y2: 360, stroke: "#6551D1", "stroke-width": 5, "stroke-dasharray": "14 10" });
    txt(svg, 500, 392, "espelho", { "text-anchor": "middle", "font-weight": 800, "font-size": 26, fill: "#6551D1" });
    E.A = molecula(svg, E, 250, false); E.B = molecula(svg, E, 750, true);
    E.msg = txt(svg, 790, 392, "", { "text-anchor": "middle", "font-weight": 800, "font-size": 26, fill: "#8E2115" });
    return E;
  }, function (E, t, final) {
    poeMolecula(E.A, 0.35);
    // a imagem gira devagar (volta em 24 s) tentando coincidir com o original
    var a = final ? 0.35 + Math.PI * 2 / 3 : 0.35 + t * (Math.PI * 2 / 24);
    poeMolecula(E.B, a);
    E.msg.textContent = "gira, mas não se sobrepõe";
  });

  /* ---------- is-encaixe: só um enantiômero encaixa no sítio ---------- */
  cria("is-encaixe", function (box) {
    var svg = svgBase(box, 1000, 420), E = { svg: svg };
    // sítio da enzima: bloco com três encaixes (círculo, quadrado, triângulo)
    var s = el("g", {}, svg);
    el("path", { d: "M160 330 H840 V400 H160 Z", fill: "#E4DEFB", stroke: "#6551D1", "stroke-width": 4 }, s);
    E.enc = [[350, 330, "#D9402B"], [500, 330, "#FFD10C"], [650, 330, "#2E8B57"]];
    E.enc.forEach(function (p) { el("path", { d: "M" + (p[0] - 34) + " 330 a34 34 0 0 0 68 0", fill: "#fff", stroke: p[2], "stroke-width": 6 }, s); });
    txt(svg, 500, 395, "sítio da enzima", { "text-anchor": "middle", "font-weight": 800, "font-size": 26, fill: "#3F2FA0" });
    // molécula: carbono com três grupos para baixo (cores) e um para cima
    E.m = el("g", {}, svg);
    E.braco = [linha(E.m, { "stroke-width": 8 }), linha(E.m, { "stroke-width": 8 }), linha(E.m, { "stroke-width": 8 }), linha(E.m, { "stroke-width": 8 })];
    E.c = atomo(E.m, "C", 30, "C");
    E.b = [atomo(E.m, "O", 30, false), atomo(E.m, "Y", 30, false), atomo(E.m, "Cl", 30, false), atomo(E.m, "H", 22)];
    E.msg = txt(svg, 500, 40, "", { "text-anchor": "middle", "font-weight": 800, "font-size": 30, fill: "#3F2FA0" });
    return E;
  }, function (E, t, final) {
    // ciclo de 12 s: 0–6 o enantiômero certo desce e encaixa; 6–12 a imagem no espelho desce, gira e não encaixa
    var c = final ? 4 : t % 12, imagem = c >= 6, u = imagem ? c - 6 : c;
    var desce = suave(u / 2.2), y = lerp(110, 260, desce), cx = 500;
    var ordem = imagem ? [2, 1, 0] : [0, 1, 2];   // a imagem tem as posições de dois grupos trocadas
    var giro = imagem ? Math.sin(Math.max(0, u - 2.2) * 2) * 0.25 : 0;
    pos(E.c, cx, y);
    ordem.forEach(function (gi, k) {
      var dx = (k - 1) * 150 * Math.cos(giro), x = cx + dx, yy = y + 70;
      pos(E.b[gi], x, yy); setL(E.braco[gi], cx, y, x, yy);
    });
    pos(E.b[3], cx, y - 90); setL(E.braco[3], cx, y, cx, y - 90);
    if (u > 2.4) {
      E.msg.textContent = imagem ? "a imagem no espelho: dois grupos trocados, não encaixa" : "encaixa: os três grupos no lugar certo";
      E.msg.setAttribute("fill", imagem ? "#8E2115" : "#1D5E3A");
    } else E.msg.textContent = "";
  });
})();
