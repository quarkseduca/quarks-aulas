/* Animações de Sistemas de medidas do PISM II (Matemática).
   Mesma fábrica "laco" de aulas/matematica/pism1/animacoes-geometria-pism-c.js; nomes com o prefixo md- para não colidir.
   Regra: só se movem na tela aberta e depois que a figura aparece (data-anima-passo); ao sair da tela, o motor chama zera.
   Com prefers-reduced-motion, cada figura fica parada no quadro que mostra o conteúdo.
   - md-escada: a ficha "3,2 km" desce três degraus (× 10 a cada um) e vira 3200 m; depois "45 cm" sobe dois (÷ 10) e vira 0,45 m.
   - md-quadrado: o metro quadrado se enche, fileira por fileira, de 100 decímetros quadrados.
   - md-cubo: o metro cúbico se enche, camada por camada, de 10 camadas de 100 decímetros cúbicos.
   - md-lajotas: as lajotas de 50 cm cobrem o quarto de 4 m por 3 m, uma a uma, até 8 · 6 = 48.
   - md-litro: o cubo de 10 cm de aresta se enche de água até 1000 mL = 1 L.
   - md-balanca: 1 L de água equilibra 1 kg; 1 L de óleo sobe (menos de 1 kg) e 1 L de mel desce (mais de 1 kg).
   Parte 2 (Conversão de unidades):
   - md-chuva: chove sobre uma bandeja de 1 m por 1 m; a lâmina sobe até 1 mm (altura exagerada) e o contador chega a 1 L.
   - md-torneira: a torneira pinga 30 mL por minuto num balde; o relógio corre o dia (1440 min) e o balde junta 43 200 mL = 43,2 L. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#2F6BFF", forte: "#1E4FD8", clara: "#E8F0FF", media: "#CFE0FF", roxo: "#6551D1", titulo: "#3F2FA0",
              lilas: "#F1EEFD", linha: "#BFB6E6", amarelo: "#FFD10C", creme: "#FFF4C2", carvao: "#292B2C", cinza: "#5E5A70",
              vermelho: "#C2384F", verde: "#1F9D62", agua: "#7FB2FF", oleo: "#F2C94C", mel: "#C9852B" };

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

  /* Cubo em perspectiva cavaleira: frente quadrada de lado L, profundidade k (para cima e à direita). */
  function cuboPath(x, y, L, k) { // (x, y) = canto inferior esquerdo da frente
    return {
      frente: "M" + x + " " + y + " h" + L + " v" + (-L) + " h" + (-L) + " Z",
      topo: "M" + x + " " + (y - L) + " l" + k + " " + (-k) + " h" + L + " l" + (-k) + " " + k + " Z",
      lado: "M" + (x + L) + " " + y + " l" + k + " " + (-k) + " v" + (-L) + " l" + (-k) + " " + k + " Z"
    };
  }

  /* 1. Escada das unidades de comprimento. */
  laco("md-escada", function (box) {
    var svg = tela(box, 820, 470), un = ["km", "hm", "dam", "m", "dm", "cm", "mm"];
    var x0 = 30, w = 108, dy = 50, base = 420, deg = [];
    for (var i = 0; i < 7; i++) {
      var x = x0 + i * w, y = base - (6 - i) * dy - 60;
      el("rect", { x: x, y: y, width: w - 6, height: base - y, rx: 10, fill: i === 3 ? COR.d : COR.clara, stroke: COR.d, "stroke-width": "3" }, svg);
      txt(svg, x + (w - 6) / 2, y + 40, un[i], { "text-anchor": "middle", "font-size": "30", fill: i === 3 ? "#fff" : COR.forte });
      deg.push([x + (w - 6) / 2, y]);
    }
    var seta = txt(svg, 0, 0, "", { "text-anchor": "middle", "font-size": "28", fill: COR.vermelho });
    var g = el("g", {}, svg);
    var ficha = el("rect", { x: -80, y: -30, width: 160, height: 48, rx: 24, fill: COR.amarelo, stroke: COR.carvao, "stroke-width": "3" }, g);
    var val = txt(g, 0, 4, "", { "text-anchor": "middle", "font-size": "28", fill: COR.carvao });
    var leg = txt(svg, 410, 462, "", { "text-anchor": "middle", "font-size": "28", fill: COR.titulo });
    return { deg: deg, g: g, val: val, seta: seta, leg: leg, ficha: ficha };
  }, function (e, t) {
    var u = t % 16, A, B, k, s, rot, sg;
    // fase 1 (0 a 7 s): 3,2 km desce de km (0) até m (3); fase 2 (8 a 14 s): 45 cm sobe de cm (5) até m (3)
    var f1 = ["3,2 km", "32 hm", "320 dam", "3200 m"], f2 = ["45 cm", "4,5 dm", "0,45 m"];
    if (u < 8) { s = Math.min(3, Math.max(0, (u - 1) / 1.8)); k = Math.floor(s); A = k; B = Math.min(3, k + 1); rot = f1[Math.min(3, Math.round(s))]; sg = "× 10"; }
    else { s = Math.min(2, Math.max(0, (u - 9) / 1.8)); k = Math.floor(s); A = 5 - k; B = Math.max(3, 4 - k); rot = f2[Math.min(2, Math.round(s))]; sg = "÷ 10"; }
    var fr = suave(s - k), P = e.deg[A], Q = e.deg[B];
    var x = P[0] + (Q[0] - P[0]) * fr, y = P[1] + (Q[1] - P[1]) * fr - 40 - Math.sin(fr * Math.PI) * 30;
    e.g.setAttribute("transform", "translate(" + x.toFixed(1) + "," + y.toFixed(1) + ")");
    e.val.textContent = rot;
    var andando = fr > 0.05 && fr < 0.95;
    e.seta.textContent = andando ? sg : "";
    e.seta.setAttribute("x", ((P[0] + Q[0]) / 2).toFixed(1)); e.seta.setAttribute("y", (Math.min(P[1], Q[1]) - 110).toFixed(1));
    e.leg.textContent = u < 8 ? "descer um degrau: multiplica por 10" : "subir um degrau: divide por 10";
  }, 7);

  /* 2. O metro quadrado com 100 decímetros quadrados. */
  laco("md-quadrado", function (box) {
    var svg = tela(box, 520, 560), x0 = 60, y0 = 30, L = 400, s = L / 10, cel = [];
    for (var i = 0; i < 10; i++) for (var j = 0; j < 10; j++)
      cel.push(el("rect", { x: x0 + j * s + 2, y: y0 + i * s + 2, width: s - 4, height: s - 4, rx: 4, fill: (i + j) % 2 ? COR.clara : COR.media, opacity: "0" }, svg));
    el("rect", { x: x0, y: y0, width: L, height: L, fill: "none", stroke: COR.d, "stroke-width": "6" }, svg);
    txt(svg, x0 + L / 2, y0 + L + 40, "1 m = 10 dm", { "text-anchor": "middle", "font-size": "28", fill: COR.forte });
    txt(svg, x0 - 16, y0 + L / 2, "10 dm", { "text-anchor": "middle", "font-size": "26", fill: COR.forte, transform: "rotate(-90 " + (x0 - 20) + " " + (y0 + L / 2) + ")" });
    var cont = txt(svg, x0 + L / 2, y0 + L + 90, "", { "text-anchor": "middle", "font-size": "32", fill: COR.titulo });
    return { cel: cel, cont: cont };
  }, function (e, t) {
    var u = t % 12, n = u > 10.5 ? 0 : Math.min(10, Math.floor(u / 0.8));
    e.cel.forEach(function (c, i) { c.setAttribute("opacity", Math.floor(i / 10) < n ? 1 : 0); });
    e.cont.textContent = n ? (n < 10 ? n + " fileiras de 10: " + (n * 10) + " dm²" : "10 · 10 = 100 dm²") : "";
  }, 9);

  /* 3. O metro cúbico com 1000 decímetros cúbicos, camada por camada. */
  laco("md-cubo", function (box) {
    var svg = tela(box, 560, 560), x0 = 60, y0 = 470, L = 320, k = 120, h = L / 10, cam = [];
    var c = cuboPath(x0, y0, L, k);
    el("path", { d: c.frente + c.topo + c.lado, fill: "none", stroke: COR.linha, "stroke-width": "3", "stroke-dasharray": "10 8" }, svg);
    for (var i = 0; i < 10; i++) {
      var g = el("g", { opacity: "0" }, svg), cc = cuboPath(x0, y0 - i * h, L, k), y = y0 - i * h;
      el("path", { d: "M" + x0 + " " + y + " h" + L + " v" + (-h) + " h" + (-L) + " Z", fill: i % 2 ? COR.clara : COR.media, stroke: COR.d, "stroke-width": "2" }, g);
      el("path", { d: "M" + (x0 + L) + " " + y + " l" + k + " " + (-k) + " v" + (-h) + " l" + (-k) + " " + k + " Z", fill: i % 2 ? "#B9D0FF" : "#A9C4FF", stroke: COR.d, "stroke-width": "2" }, g);
      var tp = el("path", { d: "M" + x0 + " " + (y - h) + " l" + k + " " + (-k) + " h" + L + " l" + (-k) + " " + k + " Z", fill: COR.creme, stroke: COR.d, "stroke-width": "2" }, g);
      var grade = "";
      for (var j = 1; j < 10; j++) {
        grade += "M" + (x0 + j * L / 10) + " " + (y - h) + " l" + k + " " + (-k) + " ";
        grade += "M" + (x0 + j * k / 10) + " " + (y - h - j * k / 10) + " h" + L + " ";
        grade += "M" + (x0 + j * L / 10) + " " + y + " v" + (-h) + " ";
      }
      el("path", { d: grade, stroke: COR.linha, "stroke-width": "1.5", fill: "none" }, g);
      cam.push({ g: g, tp: tp });
    }
    el("path", { d: c.frente + c.topo + c.lado, fill: "none", stroke: COR.forte, "stroke-width": "5", "stroke-linejoin": "round" }, svg);
    txt(svg, x0 + L / 2, y0 + 42, "1 m = 10 dm", { "text-anchor": "middle", "font-size": "28", fill: COR.forte });
    var cont = txt(svg, 0, 22, "", { "font-size": "30", fill: COR.titulo });
    return { cam: cam, cont: cont };
  }, function (e, t) {
    var u = t % 14, n = u > 12.5 ? 0 : Math.min(10, Math.floor(u / 1.0));
    e.cam.forEach(function (c, i) { c.g.setAttribute("opacity", i < n ? 1 : 0); c.tp.setAttribute("opacity", i === n - 1 ? 1 : 0); });
    e.cont.textContent = n ? (n < 10 ? n + " camada" + (n > 1 ? "s" : "") + " de 100: " + (n * 100) + " dm³" : "10 · 10 · 10 = 1000 dm³") : "";
  }, 11);

  /* 4. Lajotas de 50 cm no quarto de 4 m por 3 m. */
  laco("md-lajotas", function (box) {
    var svg = tela(box, 600, 500), x0 = 40, y0 = 30, s = 64, lj = [];
    el("rect", { x: x0, y: y0, width: 8 * s, height: 6 * s, fill: "#fff", stroke: COR.carvao, "stroke-width": "6" }, svg);
    for (var i = 0; i < 6; i++) for (var j = 0; j < 8; j++)
      lj.push(el("rect", { x: x0 + j * s + 3, y: y0 + i * s + 3, width: s - 6, height: s - 6, rx: 5, fill: (i + j) % 2 ? COR.creme : "#FFE680", stroke: "#C9A400", "stroke-width": "2", opacity: "0" }, svg));
    txt(svg, x0 + 4 * s, y0 + 6 * s + 40, "4 m = 8 lajotas", { "text-anchor": "middle", "font-size": "26", fill: COR.forte });
    txt(svg, x0 + 8 * s + 24, y0 + 3 * s, "3 m = 6", { "text-anchor": "middle", "font-size": "26", fill: COR.forte, transform: "rotate(90 " + (x0 + 8 * s + 24) + " " + (y0 + 3 * s) + ")" });
    var cont = txt(svg, x0 + 4 * s, y0 + 6 * s + 84, "", { "text-anchor": "middle", "font-size": "30", fill: COR.titulo });
    return { lj: lj, cont: cont };
  }, function (e, t) {
    var u = t % 11, n = u > 9.5 ? 0 : Math.min(48, Math.floor(u / 0.15));
    e.lj.forEach(function (c, i) { c.setAttribute("opacity", i < n ? 1 : 0); });
    e.cont.textContent = n ? (n < 48 ? n + " lajotas" : "8 · 6 = 48 lajotas") : "";
  }, 8);

  /* 5. O cubo de 10 cm de aresta se enche: 1 dm³ = 1 L. */
  laco("md-litro", function (box) {
    var svg = tela(box, 520, 520), x0 = 60, y0 = 430, L = 280, k = 100;
    var c = cuboPath(x0, y0, L, k);
    el("path", { d: c.frente, fill: "#fff", stroke: "none" }, svg);
    var agF = el("path", { fill: COR.agua, opacity: ".85" }, svg);
    var agL = el("path", { fill: "#5E9BF5", opacity: ".85" }, svg);
    var agT = el("path", { fill: "#B5D3FF", opacity: ".9" }, svg);
    el("path", { d: c.frente + c.topo + c.lado, fill: "none", stroke: COR.forte, "stroke-width": "5", "stroke-linejoin": "round" }, svg);
    txt(svg, x0 + L / 2, y0 + 42, "10 cm", { "text-anchor": "middle", "font-size": "28", fill: COR.forte });
    txt(svg, x0 - 22, y0 - L / 2, "10 cm", { "text-anchor": "middle", "font-size": "26", fill: COR.forte, transform: "rotate(-90 " + (x0 - 26) + " " + (y0 - L / 2) + ")" });
    txt(svg, x0 + L + k / 2 + 14, y0 - k / 2 + 40, "10 cm", { "text-anchor": "middle", "font-size": "26", fill: COR.forte });
    var cont = txt(svg, 0, 24, "", { "font-size": "30", fill: COR.titulo });
    return { agF: agF, agL: agL, agT: agT, cont: cont, x0: x0, y0: y0, L: L, k: k };
  }, function (e, t) {
    var u = t % 10, f = u > 8.5 ? 0 : suave(u / 6), H = e.L * f, x0 = e.x0, y0 = e.y0, L = e.L, k = e.k;
    e.agF.setAttribute("d", "M" + x0 + " " + y0 + " h" + L + " v" + (-H) + " h" + (-L) + " Z");
    e.agL.setAttribute("d", "M" + (x0 + L) + " " + y0 + " l" + k + " " + (-k) + " v" + (-H) + " l" + (-k) + " " + k + " Z");
    e.agT.setAttribute("d", H > 0 ? "M" + x0 + " " + (y0 - H) + " l" + k + " " + (-k) + " h" + L + " l" + (-k) + " " + k + " Z" : "");
    var ml = Math.round(f * 1000 / 50) * 50;
    e.cont.textContent = f <= 0 ? "" : (f >= 0.999 ? "1 dm³ = 1000 mL = 1 L" : ml + " mL");
  }, 7);

  /* 6. Balança: 1 L de água, de óleo e de mel contra 1 kg. */
  laco("md-balanca", function (box) {
    var svg = tela(box, 640, 460), cx = 320, cy = 150, br = 220;
    el("path", { d: "M" + (cx - 70) + " 430 h140 l-40 -30 h-60 Z", fill: COR.linha }, svg);
    el("rect", { x: cx - 8, y: cy, width: 16, height: 250, fill: COR.cinza, rx: 4 }, svg);
    var g = el("g", {}, svg);
    el("rect", { x: cx - br, y: cy - 6, width: 2 * br, height: 12, rx: 6, fill: COR.carvao }, g);
    el("circle", { cx: cx, cy: cy, r: 12, fill: COR.amarelo, stroke: COR.carvao, "stroke-width": "3" }, svg);
    function prato(sx) {
      var p = el("g", {}, svg);
      el("path", { d: "M-60 110 L0 0 L60 110", fill: "none", stroke: COR.cinza, "stroke-width": "3" }, p);
      el("path", { d: "M-80 110 h160 a80 22 0 0 1 -160 0 Z", fill: COR.clara, stroke: COR.d, "stroke-width": "3" }, p);
      return p;
    }
    var pe = prato(), pd = prato();
    el("rect", { x: -38, y: 50, width: 76, height: 60, rx: 8, fill: COR.cinza }, pd);
    txt(pd, 0, 90, "1 kg", { "text-anchor": "middle", "font-size": "26", fill: "#fff" });
    el("path", { d: "M-34 110 v-62 a6 6 0 0 1 6 -6 h56 a6 6 0 0 1 6 6 v62 Z", fill: "#fff", stroke: COR.carvao, "stroke-width": "3" }, pe);
    var liq = el("rect", { x: -31, y: 52, width: 62, height: 56, fill: COR.agua }, pe);
    txt(pe, 0, 90, "1 L", { "text-anchor": "middle", "font-size": "26", fill: COR.carvao });
    var nome = txt(svg, cx, 40, "", { "text-anchor": "middle", "font-size": "32", fill: COR.titulo });
    return { g: g, pe: pe, pd: pd, liq: liq, nome: nome, cx: cx, cy: cy, br: br };
  }, function (e, t) {
    var u = t % 15, i = Math.min(2, Math.floor(u / 5)), v = u - i * 5;
    var dados = [["água: cerca de 1 kg", COR.agua, 0], ["óleo: menos de 1 kg", COR.oleo, 9], ["mel: mais de 1 kg", COR.mel, -12]];
    var d = dados[i], ang = d[2] * suave(v / 1.5);
    e.liq.setAttribute("fill", d[1]);
    e.nome.textContent = "1 L de " + d[0];
    var a = ang * Math.PI / 180, dx = e.br * Math.cos(a), dy = e.br * Math.sin(a);
    e.g.setAttribute("transform", "rotate(" + ang.toFixed(2) + " " + e.cx + " " + e.cy + ")");
    e.pe.setAttribute("transform", "translate(" + (e.cx - dx).toFixed(1) + "," + (e.cy - dy).toFixed(1) + ")");
    e.pd.setAttribute("transform", "translate(" + (e.cx + dx).toFixed(1) + "," + (e.cy + dy).toFixed(1) + ")");
  }, 4);
  /* 7. Chuva de 1 mm sobre 1 m²: 1 litro. */
  laco("md-chuva", function (box) {
    var svg = tela(box, 560, 470), x0 = 70, y0 = 330, L = 330, k = 120, Hmax = 60;
    var gotas = [];
    for (var i = 0; i < 14; i++) gotas.push(el("line", { x1: 0, y1: 0, x2: -8, y2: 26, stroke: COR.agua, "stroke-width": "5", "stroke-linecap": "round" }, svg));
    el("path", { d: "M" + x0 + " " + y0 + " l" + k + " " + (-k) + " h" + L + " l" + (-k) + " " + k + " Z", fill: COR.clara, stroke: COR.carvao, "stroke-width": "4", "stroke-linejoin": "round" }, svg);
    var agF = el("path", { fill: "#5E9BF5", opacity: ".85" }, svg);
    var agT = el("path", { fill: COR.agua, opacity: ".8", stroke: COR.forte, "stroke-width": "2" }, svg);
    var agL = el("path", { fill: "#4A86E8", opacity: ".85" }, svg);
    txt(svg, x0 + L / 2, y0 + 40, "1 m", { "text-anchor": "middle", "font-size": "28", fill: COR.forte });
    txt(svg, x0 + L + k / 2 + 22, y0 - k / 2 + 30, "1 m", { "text-anchor": "middle", "font-size": "28", fill: COR.forte });
    var cota = txt(svg, x0 - 14, y0, "", { "text-anchor": "end", "font-size": "26", fill: COR.vermelho });
    var cont = txt(svg, x0 + L / 2 + 40, y0 + 100, "", { "text-anchor": "middle", "font-size": "32", fill: COR.titulo });
    return { gotas: gotas, agF: agF, agT: agT, agL: agL, cota: cota, cont: cont, x0: x0, y0: y0, L: L, k: k, Hmax: Hmax };
  }, function (e, t) {
    var u = t % 11, f = u > 9.5 ? 0 : suave(u / 7), H = e.Hmax * f, x0 = e.x0, y0 = e.y0, L = e.L, k = e.k;
    var chove = u < 7.5;
    e.gotas.forEach(function (g, i) {
      var fase = ((t * 0.9 + i * 0.37) % 1), gx = x0 + 30 + ((i * 97) % (L + k - 40)), gy = 10 + fase * (y0 - 140);
      g.setAttribute("transform", "translate(" + gx.toFixed(1) + "," + gy.toFixed(1) + ")");
      g.setAttribute("opacity", chove ? 0.9 : 0);
    });
    e.agF.setAttribute("d", H > 0 ? "M" + x0 + " " + y0 + " h" + L + " v" + (-H) + " h" + (-L) + " Z" : "");
    e.agL.setAttribute("d", H > 0 ? "M" + (x0 + L) + " " + y0 + " l" + k + " " + (-k) + " v" + (-H) + " l" + (-k) + " " + k + " Z" : "");
    e.agT.setAttribute("d", H > 0 ? "M" + x0 + " " + (y0 - H) + " l" + k + " " + (-k) + " h" + L + " l" + (-k) + " " + k + " Z" : "");
    var mm = Math.round(f * 10) / 10;
    e.cota.textContent = H > 0 ? (mm >= 1 ? "1 mm" : String(mm).replace(".", ",") + " mm") : "";
    e.cota.setAttribute("y", (y0 - H / 2 + 8).toFixed(1));
    e.cont.textContent = H > 0 ? (f >= 0.999 ? "1 m² · 1 mm = 1 L" : (Math.round(f * 1000) + " mL")) : "";
  }, 8);

  /* 8. Torneira de 30 mL por minuto, durante um dia. */
  laco("md-torneira", function (box) {
    var svg = tela(box, 420, 470), bx = 110, by = 400, bw = 200, bh = 210;
    el("path", { d: "M60 40 h150 a16 16 0 0 1 16 16 v40 h-36 v-20 h-130 Z", fill: COR.cinza }, svg);
    el("rect", { x: 40, y: 20, width: 30, height: 70, rx: 6, fill: COR.carvao }, svg);
    var gota = el("path", { d: "M0 0 C -9 14 -9 22 0 24 C 9 22 9 14 0 0 Z", fill: COR.agua }, svg);
    var agua = el("rect", { x: bx + 4, width: bw - 8, fill: COR.agua, opacity: ".85" }, svg);
    el("path", { d: "M" + bx + " " + (by - bh) + " L" + (bx + 10) + " " + by + " H" + (bx + bw - 10) + " L" + (bx + bw) + " " + (by - bh), fill: "none", stroke: COR.forte, "stroke-width": "5", "stroke-linejoin": "round" }, svg);
    var rel = txt(svg, 380, 150, "", { "text-anchor": "end", "font-size": "28", fill: COR.titulo });
    var vol = txt(svg, bx + bw / 2, by + 50, "", { "text-anchor": "middle", "font-size": "30", fill: COR.forte });
    return { gota: gota, agua: agua, rel: rel, vol: vol, bx: bx, by: by, bh: bh };
  }, function (e, t) {
    var u = t % 12, f = u > 10.5 ? 0 : suave(u / 8), min = Math.round(f * 1440 / 10) * 10;
    if (f >= 0.999) min = 1440;
    var queda = (t * 1.4) % 1;
    e.gota.setAttribute("transform", "translate(208," + (100 + queda * (e.by - 130 - e.bh * 0.8 * f)).toFixed(1) + ")");
    e.gota.setAttribute("opacity", u < 8.2 ? 1 : 0);
    var h = (e.bh - 20) * f;
    e.agua.setAttribute("y", (e.by - 4 - h).toFixed(1)); e.agua.setAttribute("height", Math.max(0, h).toFixed(1));
    e.rel.textContent = min + " min";
    var ml = 30 * min;
    e.vol.textContent = ml === 0 ? "0 mL" : (min === 1440 ? "43 200 mL = 43,2 L" : ml.toLocaleString("pt-BR").replace(/\./g, " ") + " mL");
  }, 9);
})();
