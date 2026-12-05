/* Animações de Estequiometria e ambiente (Química, PISM I): Leis ponderais e Química ambiental.
   Regra: só se movem na tela aberta (.slide.ativo) e depois que a figura aparece (data-anima-passo);
   com prefers-reduced-motion, cada uma mostra o quadro final, parado.
   - qh-sobra     frasco fechado na balança: 5 H2 + 1 O2 -> 2 H2O + 3 H2 que sobram; a balança marca 42 g o tempo todo
                  (exemplo "Sobrou hidrogênio": 10 g de H2 e 32 g de O2, sobram 6 g de H2).
   - qh-balancas  comprimido efervescente em frasco aberto (o gás escapa, o ponteiro desce) e fechado (o gás fica, o ponteiro não se move).
   - qh-dalton    data-reacao="carbono" (C + O2 -> CO2) ou "agua" (2 H2 + O2 -> 2 H2O): os mesmos átomos mudam de arranjo.
   - qh-ar        o ar seco como mistura de gases: 78 moléculas de N2, 21 de O2 e 1 átomo de Ar em movimento.
   - qh-ciclo     ciclo da água: vapor sobe do mar e da árvore, condensa na nuvem, chove, escoa e infiltra até o lençol freático.
   - qh-escoa     a mesma chuva no gramado (a maior parte infiltra) e no asfalto (quase tudo escorre). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "Figtree,'Segoe UI',sans-serif";
  var COR = { H: ["#FFFFFF", "#D9D4EE", "#8C84B8"], O: ["#FF9A8A", "#D9402B", "#8E2115"], C: ["#8A8A96", "#2E2E36", "#1E1E24"],
              N: ["#A99BF5", "#6551D1", "#3F2FA0"], Ar: ["#FFF0A0", "#FFD10C", "#B88A00"] };
  var RAIO = { H: 16, O: 24, C: 24 };

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-family": FONTE }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function parado() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; }
  function sorteio(i) { var x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); }
  function gradientes() {
    if (document.getElementById("qh-defs")) return;
    var svg = el("svg", { id: "qh-defs", width: 0, height: 0, "aria-hidden": "true" });
    svg.style.position = "absolute";
    var defs = el("defs", {}, svg);
    Object.keys(COR).forEach(function (k) {
      var g = el("radialGradient", { id: "qh-" + k, cx: ".35", cy: ".3", r: ".8" }, defs);
      el("stop", { offset: "0", "stop-color": COR[k][0] }, g);
      el("stop", { offset: "1", "stop-color": COR[k][1] }, g);
    });
    document.body.appendChild(svg);
  }
  function atomo(pai, elem, r, rotulo) {
    var g = el("g", {}, pai);
    el("circle", { r: r, fill: "url(#qh-" + elem + ")", stroke: COR[elem][2], "stroke-width": 2 }, g);
    if (rotulo) txt(g, 0, r > 20 ? 9 : 7, elem, { "text-anchor": "middle", "font-weight": 800, "font-size": r > 20 ? 25 : 19, fill: elem === "H" ? "#4B39B3" : "#fff" });
    return g;
  }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 " + w + " " + h, "aria-hidden": "true" }, box);
    svg.style.cssText = "display:block;width:100%;height:100%;overflow:visible";
    return svg;
  }
  function seta(svg, x0, x1, y) {
    el("path", { d: "M" + x0 + " " + y + " H" + (x1 - 4), stroke: "#6551D1", "stroke-width": 7, "stroke-linecap": "round", fill: "none" }, svg);
    el("path", { d: "M" + (x1 - 20) + " " + (y - 16) + " L" + x1 + " " + y + " L" + (x1 - 20) + " " + (y + 16), stroke: "#6551D1", "stroke-width": 7,
                 "stroke-linecap": "round", "stroke-linejoin": "round", fill: "none" }, svg);
  }
  function pos(g, x, y) { g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")"); }

  /* Motor comum: monta(box) devolve o estado; desenha(E, t, final) põe o quadro do instante t (s). */
  function cria(nome, monta, desenha) {
    function prepara(box) { gradientes(); var E = box._qh = monta(box); E.vez = 0; desenha(E, 0, false); return E; }
    window.QuarksAnimacoes[nome] = {
      inicia: prepara,
      zera: function (box) { if (box._qh) box._qh.vez = -1; prepara(box); },
      roda: function (box) {
        if (box._qh) box._qh.vez = -1;
        var E = prepara(box), slide = box.closest(".slide");
        if (parado()) { desenha(E, 0, true); return; }
        var t0 = null, ultimo = 0, pausa = 0;
        function quadro(agora) {
          if (box._qh !== E || E.vez !== 0) return;
          if (slide && !slide.classList.contains("ativo")) { t0 = null; requestAnimationFrame(quadro); return; }
          if (t0 === null) t0 = agora - pausa;
          if (agora - ultimo > 33) { ultimo = agora; pausa = agora - t0; desenha(E, pausa / 1000, false); }
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      }
    };
  }

  /* ---------- qh-sobra ---------- */
  cria("qh-sobra", function (box) {
    var svg = svgBase(box, 700, 470);
    // balança
    el("rect", { x: 130, y: 392, width: 440, height: 18, rx: 9, fill: "#C9C0F0" }, svg);
    el("rect", { x: 170, y: 410, width: 360, height: 56, rx: 16, fill: "#3F2FA0" }, svg);
    el("rect", { x: 280, y: 420, width: 140, height: 36, rx: 8, fill: "#1E1650" }, svg);
    txt(svg, 350, 448, "42 g", { "text-anchor": "middle", "font-weight": 800, "font-size": 28, fill: "#FFD10C" });
    // frasco fechado
    el("rect", { x: 190, y: 92, width: 320, height: 298, rx: 46, fill: "#F6F4FF", stroke: "#8C7BEA", "stroke-width": 5 }, svg);
    el("rect", { x: 300, y: 46, width: 100, height: 56, rx: 12, fill: "#8C7BEA" }, svg);
    var leg = txt(svg, 350, 30, "antes: H₂ e O₂", { "text-anchor": "middle", "font-weight": 800, "font-size": 26, fill: "#3F2FA0" });
    var camada = el("g", {}, svg);
    // [elemento, x0, y0, x1, y1]
    var A = [
      ["H", 242, 165, 242, 165], ["H", 268, 165, 268, 165],         // sobra 1
      ["H", 442, 340, 442, 340], ["H", 468, 340, 468, 340],         // sobra 2
      ["H", 252, 335, 252, 335], ["H", 278, 335, 278, 335],         // sobra 3
      ["H", 417, 160, 372, 183], ["H", 443, 160, 328, 183],         // vão para a água 1
      ["H", 287, 250, 358, 300], ["H", 313, 250, 402, 300],         // vão para a água 2
      ["O", 361, 245, 350, 165], ["O", 399, 245, 380, 282]
    ];
    var lista = A.map(function (a, i) {
      return { g: atomo(camada, a[0], a[0] === "H" ? 16 : 24, false), a: a, fase: i * 1.37, arco: (i % 2 ? -1 : 1) * (22 + (i % 3) * 10), move: a[1] !== a[3] || a[2] !== a[4] };
    });
    var r1 = txt(svg, 350, 30, "depois: água e a sobra de H₂", { "text-anchor": "middle", "font-weight": 800, "font-size": 26, fill: "#3F2FA0", opacity: 0 });
    return { lista: lista, leg: leg, r1: r1 };
  }, function (E, t, final) {
    var T = 9, c = final ? 6 : t % T, u = c < 2 ? 0 : c < 4.4 ? suave((c - 2) / 2.4) : 1;
    var op = c > 8.4 ? Math.max(0, 1 - (c - 8.4) / .5) : (t >= T && c < .4 ? c / .4 : 1);
    E.lista.forEach(function (o) {
      var a = o.a, uu = o.move ? u : 0;
      var x = a[1] + (a[3] - a[1]) * uu, y = a[2] + (a[4] - a[2]) * uu + (o.move ? Math.sin(Math.PI * uu) * o.arco : 0);
      if (!final && (uu === 0 || uu === 1)) { x += 1.5 * Math.sin(t * 4.7 + o.fase); y += 1.5 * Math.cos(t * 4.1 + o.fase * 1.7); }
      pos(o.g, x, y);
      o.g.setAttribute("opacity", op.toFixed(2));
    });
    E.leg.setAttribute("opacity", (1 - u).toFixed(2));
    E.r1.setAttribute("opacity", u.toFixed(2));
  });

  /* ---------- qh-balancas ---------- */
  cria("qh-balancas", function (box) {
    var svg = svgBase(box, 1000, 450), lados = [];
    [["aberto", 250], ["fechado", 750]].forEach(function (p) {
      var cx = p[1], fechado = p[0] === "fechado";
      txt(svg, cx, 34, "frasco " + p[0], { "text-anchor": "middle", "font-weight": 800, "font-size": 30, fill: "#3F2FA0" });
      el("rect", { x: cx - 160, y: 362, width: 320, height: 16, rx: 8, fill: "#C9C0F0" }, svg);
      el("rect", { x: cx - 130, y: 378, width: 260, height: 66, rx: 16, fill: "#3F2FA0" }, svg);
      el("path", { d: "M" + (cx - 42) + " 432 A42 42 0 0 1 " + (cx + 42) + " 432 Z", fill: "#F1EEFD" }, svg);
      var pont = el("line", { x1: cx, y1: 432, x2: cx, y2: 398, stroke: "#D9402B", "stroke-width": 5, "stroke-linecap": "round" }, svg);
      el("circle", { cx: cx, cy: 432, r: 6, fill: "#292B2C" }, svg);
      // erlenmeyer
      var corpo = "M" + (cx - 26) + " 110 V196 L" + (cx - 112) + " 340 Q" + (cx - 118) + " 360 " + (cx - 96) + " 360 H" + (cx + 96) +
                  " Q" + (cx + 118) + " 360 " + (cx + 112) + " 340 L" + (cx + 26) + " 196 V110";
      el("path", { d: "M" + (cx - 72) + " 268 H" + (cx + 72) + " L" + (cx + 112) + " 340 Q" + (cx + 118) + " 360 " + (cx + 96) + " 360 H" + (cx - 96) +
                   " Q" + (cx - 118) + " 360 " + (cx - 112) + " 340 Z", fill: "#DCEBFA" }, svg);
      var comp = el("rect", { x: cx - 22, y: 344, width: 44, height: 14, rx: 6, fill: "#FFFFFF", stroke: "#8C84B8", "stroke-width": 2 }, svg);
      var bolhas = el("g", {}, svg), lb = [];
      for (var i = 0; i < 14; i++) lb.push(el("circle", { r: 5 + (i % 3) * 1.5, fill: "#FFFFFF", stroke: "#8C84B8", "stroke-width": 1.5, opacity: 0 }, bolhas));
      el("path", { d: corpo, fill: "none", stroke: "#8C7BEA", "stroke-width": 5, "stroke-linejoin": "round" }, svg);
      if (fechado) el("rect", { x: cx - 34, y: 88, width: 68, height: 30, rx: 8, fill: "#8C7BEA" }, svg);
      lados.push({ cx: cx, fechado: fechado, pont: pont, comp: comp, lb: lb });
    });
    return { lados: lados };
  }, function (E, t, final) {
    var T = 11, c = final ? 9 : t % T, u = c < 1 ? 0 : c < 8 ? (c - 1) / 7 : 1;
    E.lados.forEach(function (L) {
      var cx = L.cx, esc = 1 - .8 * suave(u);
      L.comp.setAttribute("transform", "translate(" + cx + " 358) scale(" + esc.toFixed(3) + ") translate(" + (-cx) + " -358)");
      var ang = L.fechado ? 0 : -42 * suave(u);
      if (c > 10.2 && !final) ang *= Math.max(0, 1 - (c - 10.2) / .8);
      var a = ang * Math.PI / 180;
      L.pont.setAttribute("x2", (cx + 34 * Math.sin(a)).toFixed(1));
      L.pont.setAttribute("y2", (432 - 34 * Math.cos(a)).toFixed(1));
      L.lb.forEach(function (b, i) {
        var x, y, op = 0;
        if (L.fechado) {
          var ini = 1 + i * .45, k = (c - ini) / 1.4;
          var px = cx + (sorteio(i + 3) - .5) * 36, py = 136 + sorteio(i + 7) * 120; // lugar no alto do frasco, sob a tampa
          if (final) k = 9;
          if (k > 0) {
            op = .95;
            if (k < 1) { x = cx + (sorteio(i) - .5) * 30 + (px - cx) * k; y = 344 - (344 - py) * k; }
            else { x = px + 2 * Math.sin(t * 3 + i); y = py + 2 * Math.cos(t * 2.6 + i); }
          }
          if (!final && c > 10.2) op *= Math.max(0, 1 - (c - 10.2) / .8);
        } else {
          var per = 2.6, fase = (c - 1 - i * .37);
          if (c >= 1 && c < 8.6 && fase >= 0 || final) {
            var s = final ? (i / 14) : (fase % per) / per;
            x = cx + (sorteio(i) - .5) * 30 + 8 * Math.sin(s * 9 + i);
            y = 344 - s * 330;
            op = s < .85 ? .95 : .95 * (1 - (s - .85) / .15);
          }
        }
        b.setAttribute("opacity", op.toFixed(2));
        if (op > 0) { b.setAttribute("cx", x.toFixed(1)); b.setAttribute("cy", y.toFixed(1)); }
      });
    });
  });

  /* ---------- qh-dalton ---------- */
  var REACOES = {
    carbono: { w: 820, h: 300, seta: [380, 480], y: 130, at: [
      ["C", 140, 130, 650, 130], ["O", 262, 130, 612, 130], ["O", 300, 130, 688, 130]],
      rot: [[180, "12 u + 2 · 16 u = 44 u"], [650, "44 u"]] },
    agua: { w: 860, h: 330, seta: [360, 460], y: 150, at: [
      ["O", 250, 150, 680, 92], ["O", 288, 150, 680, 208],
      ["H", 80, 92, 658, 114], ["H", 106, 92, 702, 114], ["H", 80, 208, 658, 230], ["H", 106, 208, 702, 230]],
      rot: [[190, "3 moléculas"], [680, "2 moléculas"]] }
  };
  cria("qh-dalton", function (box) {
    var R = REACOES[box.dataset.reacao] || REACOES.carbono, svg = svgBase(box, R.w, R.h);
    seta(svg, R.seta[0], R.seta[1], R.y);
    var camada = el("g", {}, svg);
    var lista = R.at.map(function (a, i) {
      return { g: atomo(camada, a[0], RAIO[a[0]], true), a: a, fase: i * 1.37, arco: (i % 2 ? -1 : 1) * (26 + (i % 3) * 12) };
    });
    R.rot.forEach(function (r) { txt(svg, r[0], R.h - 18, r[1], { "text-anchor": "middle", "font-weight": 800, "font-size": 30, fill: "#3F2FA0" }); });
    return { lista: lista, camada: camada };
  }, function (E, t, final) {
    var T = 8, c = final ? 5 : t % T, u = c < 2 ? 0 : c < 4.2 ? suave((c - 2) / 2.2) : 1, op = 1;
    if (c >= 7) op = c < 7.5 ? 1 - (c - 7) / .5 : 0;
    if (c < .5 && t >= T) op = c / .5;
    E.lista.forEach(function (o) {
      var a = o.a, x = a[1] + (a[3] - a[1]) * u, y = a[2] + (a[4] - a[2]) * u + Math.sin(Math.PI * u) * o.arco;
      if (!final && (u === 0 || u === 1)) { x += 1.5 * Math.sin(t * 5.1 + o.fase); y += 1.5 * Math.cos(t * 4.3 + o.fase * 1.7); }
      pos(o.g, x, y);
    });
    E.camada.setAttribute("opacity", op.toFixed(2));
  });

  /* ---------- qh-ar ---------- */
  cria("qh-ar", function (box) {
    var W = 640, H = 420, svg = svgBase(box, W, H);
    el("rect", { x: 4, y: 4, width: W - 8, height: H - 8, rx: 30, fill: "#F6F4FF", stroke: "#C9C0F0", "stroke-width": 4 }, svg);
    var g = el("g", {}, svg), lista = [];
    for (var i = 0; i < 100; i++) {
      var tipo = i < 78 ? "N" : i < 99 ? "O" : "Ar", m = el("g", {}, g), r = tipo === "Ar" ? 9 : 7;
      if (tipo === "Ar") el("circle", { r: r, fill: "url(#qh-Ar)", stroke: COR.Ar[2], "stroke-width": 1.5 }, m);
      else { el("circle", { cx: -5.5, r: r, fill: "url(#qh-" + tipo + ")", stroke: COR[tipo][2], "stroke-width": 1.5 }, m);
             el("circle", { cx: 5.5, r: r, fill: "url(#qh-" + tipo + ")", stroke: COR[tipo][2], "stroke-width": 1.5 }, m); }
      var ang = sorteio(i + 500) * Math.PI * 2, v = 22 + sorteio(i + 900) * 22;
      lista.push({ m: m, x: 30 + sorteio(i) * (W - 60), y: 30 + sorteio(i + 200) * (H - 60), vx: v * Math.cos(ang), vy: v * Math.sin(ang),
                   rot: sorteio(i + 300) * 360, vr: (sorteio(i + 400) - .5) * 40 });
    }
    lista.forEach(function (p) { p.m.setAttribute("transform", "translate(" + p.x.toFixed(1) + " " + p.y.toFixed(1) + ") rotate(" + p.rot.toFixed(0) + ")"); });
    return { lista: lista, W: W, H: H, tAnt: 0 };
  }, function (E, t, final) {
    var dt = Math.min(.1, Math.max(0, t - E.tAnt)); E.tAnt = t;
    if (final || dt === 0) return;
    E.lista.forEach(function (p) {
      p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
      if (p.x < 22 || p.x > E.W - 22) { p.vx = -p.vx; p.x = Math.max(22, Math.min(E.W - 22, p.x)); }
      if (p.y < 22 || p.y > E.H - 22) { p.vy = -p.vy; p.y = Math.max(22, Math.min(E.H - 22, p.y)); }
      p.m.setAttribute("transform", "translate(" + p.x.toFixed(1) + " " + p.y.toFixed(1) + ") rotate(" + p.rot.toFixed(0) + ")");
    });
  });

  /* ---------- qh-ciclo ---------- */
  var SOLO = [[330, 430], [520, 404], [690, 372], [800, 262], [900, 200], [1000, 250]];
  function alturaSolo(x) {
    for (var i = 1; i < SOLO.length; i++) if (x <= SOLO[i][0]) {
      var a = SOLO[i - 1], b = SOLO[i];
      return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]);
    }
    return SOLO[SOLO.length - 1][1];
  }
  cria("qh-ciclo", function (box) {
    var svg = svgBase(box, 1000, 560);
    el("circle", { cx: 90, cy: 84, r: 50, fill: "#FFD10C" }, svg);
    el("rect", { x: 0, y: 430, width: 340, height: 130, fill: "#CFE3F7" }, svg);
    txt(svg, 150, 500, "mar", { "text-anchor": "middle", "font-weight": 800, "font-size": 28, fill: "#2B4C7E" });
    el("polygon", { points: SOLO.map(function (p) { return p.join(","); }).join(" ") + " 1000,500 330,500", fill: "#E3D3B8", stroke: "#B79B7A", "stroke-width": 3 }, svg);
    el("rect", { x: 330, y: 500, width: 670, height: 60, fill: "#A9C4E4" }, svg);
    txt(svg, 830, 540, "lençol freático", { "text-anchor": "middle", "font-weight": 800, "font-size": 26, fill: "#2B4C7E" });
    // árvore
    el("rect", { x: 510, y: 340, width: 18, height: 66, fill: "#8A6A44" }, svg);
    el("circle", { cx: 519, cy: 318, r: 44, fill: "#5FAE72" }, svg);
    // nuvem
    var nuvem = el("g", { fill: "#DCD8EA" }, svg);
    [[700, 110, 70, 44], [770, 88, 66, 52], [840, 112, 70, 42], [770, 126, 120, 34]].forEach(function (e) { el("ellipse", { cx: e[0], cy: e[1], rx: e[2], ry: e[3] }, nuvem); });
    // escoamento: caminho sobre o solo, do alto do morro até o mar
    var d = "M" + SOLO.slice(0, 5).reverse().map(function (p) { return p[0] + " " + (p[1] - 6); }).join(" L");
    var esc = el("path", { d: d, fill: "none", stroke: "#3E7BD6", "stroke-width": 6, "stroke-linecap": "round", "stroke-dasharray": "18 16" }, svg);
    // infiltração
    el("path", { d: "M760 330 V488", stroke: "#2B4C7E", "stroke-width": 3, "stroke-dasharray": "6 8" }, svg);
    var inf = el("g", {}, svg), gotasI = [];
    for (var i = 0; i < 4; i++) gotasI.push(el("circle", { r: 6, fill: "#3E7BD6" }, inf));
    // vapor
    var vap = el("g", {}, svg), vapor = [];
    for (i = 0; i < 16; i++) vapor.push(el("circle", { r: 5, fill: "#FFFFFF", stroke: "#8DB4E6", "stroke-width": 2 }, vap));
    // chuva
    var chu = el("g", {}, svg), chuva = [];
    for (i = 0; i < 12; i++) chuva.push(el("line", { stroke: "#3E7BD6", "stroke-width": 4, "stroke-linecap": "round" }, chu));
    // rótulos
    var R = { "font-weight": 700, "font-size": 24, fill: "#292B2C" };
    txt(svg, 150, 300, "evaporação", Object.assign({ "text-anchor": "middle" }, R));
    txt(svg, 420, 232, "transpiração", Object.assign({ "text-anchor": "middle" }, R));
    txt(svg, 520, 52, "condensação", Object.assign({ "text-anchor": "middle" }, R));
    txt(svg, 935, 170, "precipitação", Object.assign({ "text-anchor": "end" }, R));
    txt(svg, 600, 452, "escoamento", Object.assign({ "text-anchor": "middle" }, R));
    txt(svg, 772, 420, "infiltração", Object.assign({ "text-anchor": "start" }, R));
    return { esc: esc, vapor: vapor, chuva: chuva, gotasI: gotasI };
  }, function (E, t, final) {
    var tt = final ? 3.3 : t;
    E.esc.setAttribute("stroke-dashoffset", (-tt * 40).toFixed(1));
    E.vapor.forEach(function (c, i) {
      var arvore = i >= 11, per = 6, s = ((tt + i * per / (arvore ? 5 : 11)) % per) / per;
      var x0 = arvore ? 500 + (i - 11) * 9 : 40 + (i * 23) % 270, y0 = arvore ? 280 : 430;
      var x, y;
      if (s < .6) { var k = s / .6; x = x0 + 6 * Math.sin(k * 10 + i); y = y0 - k * (y0 - 170); }
      else { var k2 = (s - .6) / .4; x = x0 + (660 + (i % 4) * 40 - x0) * k2; y = 170 - k2 * 60; }
      c.setAttribute("cx", x.toFixed(1)); c.setAttribute("cy", y.toFixed(1));
      c.setAttribute("opacity", (s > .9 ? (1 - s) * 10 : s < .06 ? s / .06 : 1).toFixed(2));
    });
    E.chuva.forEach(function (l, i) {
      var x = 720 + (i * 37) % 170, per = 1.6, s = ((tt + i * .29) % per) / per, chao = alturaSolo(x);
      var y = 150 + s * (chao - 162);
      l.setAttribute("x1", x - 3); l.setAttribute("x2", x + 3); l.setAttribute("y1", (y - 12).toFixed(1)); l.setAttribute("y2", (y + 4).toFixed(1));
    });
    E.gotasI.forEach(function (c, i) {
      var s = ((tt + i * .9) % 3.6) / 3.6;
      c.setAttribute("cx", 760); c.setAttribute("cy", (336 + s * 150).toFixed(1));
      c.setAttribute("opacity", (s > .85 ? (1 - s) / .15 : 1).toFixed(2));
    });
  });

  /* ---------- qh-escoa ---------- */
  cria("qh-escoa", function (box) {
    var svg = svgBase(box, 820, 380), lados = [];
    [["gramado", 20, .2], ["asfalto", 430, .9]].forEach(function (p) {
      var x0 = p[1], w = 370, asf = p[0] === "asfalto";
      txt(svg, x0 + w / 2, 30, p[0] + ": " + Math.round(p[2] * 100) + "% escorre", { "text-anchor": "middle", "font-weight": 800, "font-size": 28, fill: "#3F2FA0" });
      el("rect", { x: x0, y: 250, width: w, height: 120, rx: 14, fill: "#E3D3B8" }, svg);
      el("rect", { x: x0, y: 236, width: w, height: 22, rx: 8, fill: asf ? "#4A4A55" : "#5FAE72" }, svg);
      if (!asf) for (var k = 0; k < 18; k++) el("path", { d: "M" + (x0 + 10 + k * 20) + " 238 l4 -12 l4 12", fill: "#4E9A61" }, svg);
      el("path", { d: "M" + (x0 + w - 4) + " 300 h10", stroke: "#3E7BD6", "stroke-width": 0 }, svg);
      var g = el("g", {}, svg), gotas = [];
      for (var i = 0; i < 20; i++) gotas.push(el("ellipse", { rx: 5, ry: 8, fill: "#3E7BD6" }, g));
      lados.push({ x0: x0, w: w, f: p[2], gotas: gotas });
    });
    return { lados: lados };
  }, function (E, t, final) {
    var tt = final ? 1.7 : t;
    E.lados.forEach(function (L) {
      L.gotas.forEach(function (g, i) {
        var per = 3.2, s = ((tt + i * per / 20) % per) / per, x = L.x0 + 20 + ((i * 73) % (L.w - 60)), y, op = 1;
        var escorre = (i % 10) < Math.round(L.f * 10);
        if (s < .45) { y = 60 + (s / .45) * 172; }
        else if (escorre) { var k = (s - .45) / .55; y = 230; x = x + (L.x0 + L.w - x) * k; op = k > .85 ? (1 - k) / .15 : 1; }
        else { var k2 = (s - .45) / .55; y = 240 + k2 * 110; op = .9 * (1 - k2); }
        g.setAttribute("cx", x.toFixed(1)); g.setAttribute("cy", y.toFixed(1)); g.setAttribute("opacity", op.toFixed(2));
      });
    });
  });
})();

document.addEventListener("DOMContentLoaded", function () {
  ["qh-sobra", "qh-balancas", "qh-dalton", "qh-ar", "qh-ciclo", "qh-escoa"].forEach(function (n) {
    document.querySelectorAll('[data-anima="' + n + '"]').forEach(function (b) { window.QuarksAnimacoes[n].inicia(b); });
  });
});
