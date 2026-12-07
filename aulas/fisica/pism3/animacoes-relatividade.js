/* Animações de Relatividade restrita (Física, PISM III): referenciais de Galileu, interferômetro de Michelson,
   farol da nave, simultaneidade, relógio de luz, fator de Lorentz, contração do comprimento, massa que vira energia
   e energia cinética relativística.
   Todas as animações deste arquivo começam por "rl-". Só rodam na tela aberta, depois do clique que mostra a figura,
   tocam uma vez (ou repetem um ciclo suave, sem saltos) e mostram o quadro final parado quando o sistema pede menos
   movimento (prefers-reduced-motion). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var D = "#0F8B8D", DF = "#0B6B6D", DC = "#E0F4F4", ROXO = "#6551D1", RT = "#3F2FA0", AM = "#FFD10C",
      CAR = "#292B2C", CINZA = "#5E5A70", LIN = "#DCD6F3", LILAS = "#F1EEFD";
  var TAU = Math.PI * 2;

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": 800, "font-size": 24, fill: CAR }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function reduz() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function fmt(n, casas) { return n.toFixed(casas === undefined ? 0 : casas).replace(".", ","); }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  function seta(pai, x1, y1, x2, y2, cor, larg) {
    var g = el("g", {}, pai), a = Math.atan2(y2 - y1, x2 - x1), s = 14;
    el("line", { x1: x1, y1: y1, x2: x2 - Math.cos(a) * 6, y2: y2 - Math.sin(a) * 6, stroke: cor, "stroke-width": larg || 4, "stroke-linecap": "round" }, g);
    el("path", { d: "M" + x2 + " " + y2 + " L" + (x2 - s * Math.cos(a - 0.45)) + " " + (y2 - s * Math.sin(a - 0.45)) + " L" + (x2 - s * Math.cos(a + 0.45)) + " " + (y2 - s * Math.sin(a + 0.45)) + " Z", fill: cor }, g);
    return g;
  }
  function caminho(fn, x0, x1, passo) {
    var d = "";
    for (var x = x0; x <= x1 + 0.01; x += passo) d += (d ? " L" : "M") + x.toFixed(1) + " " + fn(x).toFixed(1);
    return d;
  }
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
  /* Laço: desenha(estado, t) com t em segundos; parado em tFixo quando pedem menos movimento (ou ao voltar). */
  function laco(monta, desenha, tFixo) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, tFixo); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          desenha(e, (agora - t0) / 1000);
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = null; box.innerHTML = ""; },
      inicia: function (box) { box.innerHTML = ""; }
    };
  }
  /* vagão de trem com rodas, canto esquerdo em (x, y), largura w */
  function vagao(pai, w, cor) {
    var g = el("g", {}, pai);
    el("rect", { x: 0, y: 0, width: w, height: 90, rx: 16, fill: cor || DC, stroke: DF, "stroke-width": 4 }, g);
    el("circle", { cx: 40, cy: 100, r: 13, fill: CAR }, g);
    el("circle", { cx: w - 40, cy: 100, r: 13, fill: CAR }, g);
    return g;
  }

  /* ---------- rl-referenciais: o vagão (R') anda com velocidade constante u. O ponto P fica parado dentro do vagão
     (x' fixo); medida no solo, a posição dele é x = u t + x'. Toca uma vez e para. */
  window.QuarksAnimacoes["rl-referenciais"] = laco(function (box) {
    var svg = svgBase(box, 880, 420), e = {};
    el("line", { x1: 20, y1: 300, x2: 860, y2: 300, stroke: CAR, "stroke-width": 4 }, svg);
    el("line", { x1: 60, y1: 300, x2: 60, y2: 60, stroke: CAR, "stroke-width": 3 }, svg);
    txt(svg, 30, 330, "O", { "font-size": 26 });
    txt(svg, 70, 70, "R (solo)", { fill: CINZA, "font-size": 22 });
    e.vag = el("g", {}, svg);
    var v = vagao(e.vag, 360);
    v.setAttribute("transform", "translate(0 190)");
    el("line", { x1: 0, y1: 280, x2: 0, y2: 150, stroke: DF, "stroke-width": 3 }, e.vag);
    txt(e.vag, -10, 140, "O'", { fill: DF, "font-size": 26 });
    txt(e.vag, 250, 225, "R' (vagão)", { fill: DF, "font-size": 20 });
    el("circle", { cx: 200, cy: 255, r: 13, fill: AM, stroke: CAR, "stroke-width": 3 }, e.vag);
    txt(e.vag, 216, 262, "P", { "font-size": 24 });
    seta(e.vag, 110, 160, 190, 160, ROXO, 5);
    txt(e.vag, 120, 150, "u", { fill: RT, "font-style": "italic", "font-size": 26 });
    e.ut = el("g", {}, svg);
    e.xl = el("g", {}, svg);
    e.xs = el("g", {}, svg);
    e.rot = txt(svg, 470, 400, "", { "text-anchor": "middle", fill: RT, "font-size": 26 });
    return e;
  }, function (e, t) {
    var T = 5, u = Math.min(t === undefined ? 99 : t, T) / T, desl = 380 * u, x0 = 60 + desl;
    e.vag.setAttribute("transform", "translate(" + x0.toFixed(1) + " 0)");
    e.ut.innerHTML = ""; e.xl.innerHTML = ""; e.xs.innerHTML = "";
    if (desl > 20) {
      seta(e.ut, 60, 340, x0, 340, ROXO, 3);
      txt(e.ut, 60 + desl / 2, 370, "u t", { "text-anchor": "middle", fill: RT, "font-size": 22, "font-style": "italic" });
    }
    seta(e.xl, x0, 340, x0 + 200, 340, D, 3);
    txt(e.xl, x0 + 100, 370, "x'", { "text-anchor": "middle", fill: DF, "font-size": 22, "font-style": "italic" });
    seta(e.xs, 60, 40, x0 + 200, 40, CAR, 3);
    txt(e.xs, (60 + x0 + 200) / 2, 30, "x", { "text-anchor": "middle", "font-size": 24, "font-style": "italic" });
    e.rot.textContent = u >= 1 ? "x = u t + x'   e   t' = t" : "";
  }, undefined);

  /* ---------- rl-michelson: interferômetro. A lâmina divide o feixe em dois braços iguais; pulsos vão e voltam.
     O aparelho gira devagar (como na experiência) e as franjas no anteparo não saem do lugar. */
  window.QuarksAnimacoes["rl-michelson"] = laco(function (box) {
    var svg = svgBase(box, 760, 600), e = {};
    e.ap = el("g", {}, svg);
    var g = e.ap;
    /* centro da lâmina em (300, 300) */
    el("rect", { x: 40, y: 280, width: 70, height: 40, rx: 8, fill: CINZA }, g);
    txt(g, 75, 345, "fonte", { "text-anchor": "middle", fill: CINZA, "font-size": 20 });
    el("line", { x1: 110, y1: 300, x2: 560, y2: 300, stroke: AM, "stroke-width": 5, "stroke-opacity": 0.7 }, g);
    el("line", { x1: 300, y1: 300, x2: 300, y2: 70, stroke: AM, "stroke-width": 5, "stroke-opacity": 0.7 }, g);
    el("line", { x1: 300, y1: 300, x2: 300, y2: 500, stroke: AM, "stroke-width": 5, "stroke-opacity": 0.7 }, g);
    el("line", { x1: 275, y1: 325, x2: 325, y2: 275, stroke: DF, "stroke-width": 6 }, g);
    el("rect", { x: 560, y: 260, width: 14, height: 80, fill: DF }, g);
    el("rect", { x: 260, y: 56, width: 80, height: 14, fill: DF }, g);
    txt(g, 590, 250, "espelho", { fill: DF, "font-size": 20 });
    txt(g, 350, 66, "espelho", { fill: DF, "font-size": 20 });
    txt(g, 440, 290, "I", { fill: RT, "font-size": 26 });
    txt(g, 312, 190, "II", { fill: RT, "font-size": 26 });
    el("rect", { x: 250, y: 500, width: 100, height: 60, rx: 8, fill: "#fff", stroke: CAR, "stroke-width": 3 }, g);
    for (var i = 0; i < 5; i++) el("rect", { x: 262 + i * 17, y: 508, width: 8, height: 44, rx: 3, fill: ROXO }, g);
    txt(g, 300, 590, "franjas", { "text-anchor": "middle", fill: RT, "font-size": 20 });
    e.p1 = el("circle", { r: 9, fill: "#fff", stroke: AM, "stroke-width": 4 }, g);
    e.p2 = el("circle", { r: 9, fill: "#fff", stroke: AM, "stroke-width": 4 }, g);
    e.rot = txt(svg, 690, 560, "", { "text-anchor": "middle", fill: RT, "font-size": 22 });
    return e;
  }, function (e, t) {
    if (t === undefined) t = 12;
    var giro = 22 * Math.sin(TAU * t / 26);
    e.ap.setAttribute("transform", "rotate(" + giro.toFixed(2) + " 300 300)");
    var u = (t % 3) / 3;
    /* braço I: 300 → 560 → 300 → franjas; braço II: 300 → 70 → 300 → franjas */
    function pos(ida) { return u < 0.5 ? ida * (u * 2) : ida * (2 - u * 2); }
    e.p1.setAttribute("cx", (300 + pos(260)).toFixed(1)); e.p1.setAttribute("cy", 300);
    e.p2.setAttribute("cx", 300); e.p2.setAttribute("cy", (300 - pos(230)).toFixed(1));
    e.rot.textContent = "as franjas não se mexem";
  }, 12);

  /* ---------- rl-farol: a nave anda a 0,5c e acende o farol. A luz se afasta da nave a c e, para quem está na
     estação, também anda a c (não 1,5c). Toca uma vez e para. */
  window.QuarksAnimacoes["rl-farol"] = laco(function (box) {
    var svg = svgBase(box, 900, 300), e = {};
    el("rect", { x: 10, y: 150, width: 70, height: 110, rx: 10, fill: LIN, stroke: CINZA, "stroke-width": 3 }, svg);
    txt(svg, 45, 285, "estação", { "text-anchor": "middle", fill: CINZA, "font-size": 20 });
    el("circle", { cx: 45, cy: 135, r: 14, fill: ROXO }, svg);
    txt(svg, 70, 125, "Kauã", { fill: RT, "font-size": 20 });
    e.nave = el("g", {}, svg);
    el("path", { d: "M0 0 L90 0 L125 25 L90 50 L0 50 Z", fill: DC, stroke: DF, "stroke-width": 4 }, e.nave);
    el("circle", { cx: 125, cy: 25, r: 7, fill: AM, stroke: CAR, "stroke-width": 2 }, e.nave);
    txt(e.nave, 45, 80, "0,5c", { "text-anchor": "middle", fill: DF, "font-size": 22 });
    e.luz = el("g", {}, svg);
    el("path", { d: caminho(function (x) { return 6 * Math.sin(x / 5); }, -60, 0, 3), fill: "none", stroke: AM, "stroke-width": 5 }, e.luz);
    el("circle", { cx: 0, cy: 0, r: 8, fill: AM, stroke: CAR, "stroke-width": 2 }, e.luz);
    e.r1 = txt(svg, 450, 40, "", { "text-anchor": "middle", fill: RT, "font-size": 24 });
    return e;
  }, function (e, t) {
    if (t === undefined) t = 99;
    var T = 4, u = Math.min(t, T), xn = 120 + 55 * u, xl = u < 0.6 ? xn + 125 : xn + 125 + 110 * (u - 0.6);
    e.nave.setAttribute("transform", "translate(" + xn.toFixed(1) + " 175)");
    e.luz.style.display = u < 0.6 ? "none" : "";
    e.luz.setAttribute("transform", "translate(" + Math.min(xl, 880).toFixed(1) + " 200)");
    e.r1.textContent = u >= T ? "para a nave e para Kauã: a luz anda a c" : "";
  }, undefined);

  /* ---------- rl-simult: a lâmpada pisca no meio do vagão. Em cima, para Ana (dentro do vagão), a luz chega às duas
     portas juntas. Embaixo, para Davi (na plataforma), o vagão anda: a porta de trás encontra a luz antes. */
  window.QuarksAnimacoes["rl-simult"] = laco(function (box) {
    var svg = svgBase(box, 1000, 560), e = { pa: [], pd: [] };
    txt(svg, 10, 34, "Para Ana, no vagão", { fill: RT, "font-size": 24 });
    txt(svg, 10, 304, "Para Davi, na plataforma", { fill: RT, "font-size": 24 });
    el("line", { x1: 0, y1: 520, x2: 1000, y2: 520, stroke: CAR, "stroke-width": 3 }, svg);
    e.vA = vagao(svg, 520); e.vA.setAttribute("transform", "translate(240 60)");
    e.vD = vagao(svg, 520);
    e.ondaA = el("g", {}, svg); e.ondaD = el("g", {}, svg);
    e.lampA = el("circle", { r: 12, fill: AM, stroke: CAR, "stroke-width": 3 }, svg);
    e.lampD = el("circle", { r: 12, fill: AM, stroke: CAR, "stroke-width": 3 }, svg);
    e.portas = [];
    for (var i = 0; i < 4; i++) e.portas.push(el("rect", { width: 14, height: 70, rx: 4, fill: CINZA }, svg));
    e.setaV = el("g", {}, svg);
    seta(e.setaV, 0, 0, 80, 0, ROXO, 5);
    txt(e.setaV, 30, -12, "v", { fill: RT, "font-style": "italic", "font-size": 24 });
    e.rA = txt(svg, 500, 220, "", { "text-anchor": "middle", fill: DF, "font-size": 22 });
    e.rD = txt(svg, 500, 556, "", { "text-anchor": "middle", fill: DF, "font-size": 22 });
    return e;
  }, function (e, t) {
    if (t === undefined) t = 99;
    var T = 6, u = Math.min(t, T) / T;
    /* Ana: vagão parado de 240 a 760; lâmpada em 500. A luz anda 260 até cada porta. */
    var cA = 500, rA = 450 * u;
    e.lampA.setAttribute("cx", cA); e.lampA.setAttribute("cy", 95);
    /* Davi: vagão anda; no instante do clarão o meio está em 500 (flash fixo no solo) */
    var vel = 0.4, desl = vel * 450 * u, x0 = 240 + desl, rD = 450 * u;
    e.vD.setAttribute("transform", "translate(" + x0.toFixed(1) + " 330)");
    e.lampD.setAttribute("cx", (x0 + 260).toFixed(1)); e.lampD.setAttribute("cy", 365);
    e.setaV.setAttribute("transform", "translate(" + (x0 + 220).toFixed(1) + " 470)");
    var trA = Math.min(rA, 260), frA = Math.min(rA, 260);
    var trasD = x0 + 7, frenD = x0 + 513;
    var alcT = 500 - rD <= trasD, alcF = 500 + rD >= frenD;
    e.ondaA.innerHTML = ""; e.ondaD.innerHTML = "";
    if (u > 0) {
      el("line", { x1: cA - trA, y1: 95, x2: cA + frA, y2: 95, stroke: AM, "stroke-width": 6, "stroke-opacity": 0.8 }, e.ondaA);
      var lT = alcT ? trasD : 500 - rD, lF = alcF ? frenD : 500 + rD;
      el("line", { x1: lT, y1: 365, x2: lF, y2: 365, stroke: AM, "stroke-width": 6, "stroke-opacity": 0.8 }, e.ondaD);
    }
    var chegouA = rA >= 260;
    var pos = [[247, 60, chegouA], [747, 60, chegouA], [x0 + 7, 330, alcT], [x0 + 499, 330, alcF]];
    e.portas.forEach(function (p, i) {
      p.setAttribute("x", (pos[i][0]).toFixed(1)); p.setAttribute("y", pos[i][1] + 10);
      p.setAttribute("fill", pos[i][2] ? AM : CINZA);
    });
    e.rA.textContent = chegouA ? "a luz chega às duas portas ao mesmo tempo" : "";
    e.rD.textContent = alcT && !alcF ? "a porta de trás recebe a luz primeiro" : (alcT && alcF ? "a porta de trás recebeu a luz antes da porta da frente" : "");
  }, undefined);

  /* ---------- rl-relogio: relógio de luz. À esquerda, dentro da nave, o pulso sobe e desce na vertical (tique Δt0).
     À direita, visto da Terra, a nave anda e o pulso faz uma diagonal mais longa, com a mesma velocidade c:
     o tique dura mais (Δt). O triângulo c Δt, v Δt e c Δt0 aparece no fim. */
  window.QuarksAnimacoes["rl-relogio"] = laco(function (box) {
    var svg = svgBase(box, 1000, 470), e = {};
    txt(svg, 110, 30, "Na nave (Bia)", { "text-anchor": "middle", fill: RT, "font-size": 22 });
    txt(svg, 640, 30, "Visto da Terra (Kauã)", { "text-anchor": "middle", fill: RT, "font-size": 22 });
    el("rect", { x: 50, y: 70, width: 120, height: 12, fill: DF }, svg);
    el("rect", { x: 50, y: 370, width: 120, height: 12, fill: DF }, svg);
    el("line", { x1: 110, y1: 82, x2: 110, y2: 370, stroke: AM, "stroke-width": 3, "stroke-dasharray": "6 8" }, svg);
    e.pE = el("circle", { cx: 110, r: 11, fill: AM, stroke: CAR, "stroke-width": 2 }, svg);
    txt(svg, 110, 420, "d = c Δt₀", { "text-anchor": "middle", fill: DF, "font-size": 22 });
    e.trilha = el("path", { fill: "none", stroke: AM, "stroke-width": 4 }, svg);
    e.esp1 = el("rect", { y: 70, width: 120, height: 12, fill: DF }, svg);
    e.esp2 = el("rect", { y: 370, width: 120, height: 12, fill: DF }, svg);
    e.pD = el("circle", { r: 11, fill: AM, stroke: CAR, "stroke-width": 2 }, svg);
    e.tri = el("g", {}, svg);
    e.vseta = el("g", {}, svg);
    seta(e.vseta, 0, 0, 70, 0, ROXO, 4);
    txt(e.vseta, 20, -10, "v", { fill: RT, "font-style": "italic", "font-size": 22 });
    return e;
  }, function (e, t) {
    if (t === undefined) t = 99;
    /* esquerda: bate-volta contínuo, 1,6 s por subida */
    var s = (t % 3.2) / 1.6, y = s < 1 ? 370 - 288 * s : 82 + 288 * (s - 1);
    e.pE.setAttribute("cy", y.toFixed(1));
    /* direita: a nave vai de x = 300 a x = 900 em 2 subidas (6 s) e para */
    var T = 6, u = Math.min(t, T) / T, xc = 330 + 480 * u;
    e.esp1.setAttribute("x", (xc - 60).toFixed(1)); e.esp2.setAttribute("x", (xc - 60).toFixed(1));
    e.vseta.setAttribute("transform", "translate(" + (xc - 35).toFixed(1) + " 420)");
    var fase = u * 2, yb = fase < 1 ? 370 - 288 * fase : 82 + 288 * (fase - 1);
    var d = "M330 370 ";
    if (fase <= 1) d += "L" + xc.toFixed(1) + " " + yb.toFixed(1);
    else d += "L570 82 L" + xc.toFixed(1) + " " + yb.toFixed(1);
    e.trilha.setAttribute("d", d);
    e.pD.setAttribute("cx", xc.toFixed(1)); e.pD.setAttribute("cy", yb.toFixed(1));
    e.tri.innerHTML = "";
    if (u >= 1) {
      el("line", { x1: 330, y1: 370, x2: 570, y2: 370, stroke: ROXO, "stroke-width": 4 }, e.tri);
      el("line", { x1: 570, y1: 370, x2: 570, y2: 82, stroke: D, "stroke-width": 4, "stroke-dasharray": "8 6" }, e.tri);
      txt(e.tri, 450, 402, "v Δt", { "text-anchor": "middle", fill: RT, "font-size": 22 });
      txt(e.tri, 580, 240, "c Δt₀", { fill: DF, "font-size": 22 });
      txt(e.tri, 400, 210, "c Δt", { "text-anchor": "end", fill: CAR, "font-size": 22 });
    }
  }, undefined);

  /* ---------- rl-gama: o fator de Lorentz em função de v/c. A curva se desenha uma vez, marca 0,6c e 0,8c e fica. */
  window.QuarksAnimacoes["rl-gama"] = laco(function (box) {
    var svg = svgBase(box, 640, 460), e = {};
    var X = function (b) { return 80 + 500 * b; }, Y = function (g) { return 400 - 55 * (g - 1); };
    e.X = X; e.Y = Y;
    for (var g = 1; g <= 7; g++) el("line", { x1: 80, y1: Y(g), x2: 580, y2: Y(g), stroke: LIN, "stroke-width": 2 }, svg);
    el("line", { x1: 80, y1: 400, x2: 600, y2: 400, stroke: CAR, "stroke-width": 3 }, svg);
    el("line", { x1: 80, y1: 400, x2: 80, y2: 40, stroke: CAR, "stroke-width": 3 }, svg);
    el("line", { x1: 580, y1: 400, x2: 580, y2: 40, stroke: ROXO, "stroke-width": 2, "stroke-dasharray": "6 6" }, svg);
    [0, 0.2, 0.4, 0.6, 0.8, 1].forEach(function (b) { txt(svg, X(b), 430, fmt(b, b === 0 || b === 1 ? 0 : 1), { "text-anchor": "middle", fill: CINZA, "font-size": 20 }); });
    [1, 3, 5, 7].forEach(function (gg) { txt(svg, 68, Y(gg) + 7, String(gg), { "text-anchor": "end", fill: CINZA, "font-size": 20 }); });
    txt(svg, 600, 455, "v/c", { "text-anchor": "end", "font-size": 22, "font-style": "italic" });
    txt(svg, 92, 34, "γ", { "font-size": 26, "font-style": "italic" });
    e.curva = el("path", { fill: "none", stroke: D, "stroke-width": 5 }, svg);
    e.marcas = el("g", {}, svg);
    return e;
  }, function (e, t) {
    if (t === undefined) t = 99;
    var u = Math.min(t, 3) / 3, bmax = 0.99 * u;
    var d = "", passo = 0.005;
    for (var b = 0; b <= bmax + 1e-9; b += passo) { var g = Math.min(1 / Math.sqrt(1 - b * b), 7.6); d += (d ? " L" : "M") + e.X(b).toFixed(1) + " " + e.Y(g).toFixed(1); }
    e.curva.setAttribute("d", d || "M80 400");
    e.marcas.innerHTML = "";
    if (u >= 1) {
      [[0.6, 1.25, "1,25"], [0.8, 5 / 3, "5/3"]].forEach(function (m) {
        el("line", { x1: e.X(m[0]), y1: 400, x2: e.X(m[0]), y2: e.Y(m[1]), stroke: ROXO, "stroke-width": 2, "stroke-dasharray": "5 5" }, e.marcas);
        el("circle", { cx: e.X(m[0]), cy: e.Y(m[1]), r: 8, fill: AM, stroke: CAR, "stroke-width": 2 }, e.marcas);
        txt(e.marcas, e.X(m[0]) - 12, e.Y(m[1]) - 14, m[2], { "text-anchor": "end", fill: RT, "font-size": 22 });
      });
    }
  }, undefined);

  /* ---------- rl-contracao: um cubo passa cada vez mais rápido. Só o lado paralelo à velocidade encolhe
     (a 0,6c fica 0,8 do tamanho); altura e profundidade não mudam. Toca uma vez e para em 0,6c. */
  window.QuarksAnimacoes["rl-contracao"] = laco(function (box) {
    var svg = svgBase(box, 900, 400), e = {};
    function cubo(pai, w) {
      var g = el("g", {}, pai), s = 160, p = 50;
      el("path", { d: "M0 " + p + " L" + p + " 0 L" + (w + p) + " 0 L" + w + " " + p + " Z", fill: "#BFE6E6", stroke: DF, "stroke-width": 3 }, g);
      el("path", { d: "M" + w + " " + p + " L" + (w + p) + " 0 L" + (w + p) + " " + s + " L" + w + " " + (s + p) + " Z", fill: "#9FD6D6", stroke: DF, "stroke-width": 3 }, g);
      el("rect", { x: 0, y: p, width: w, height: s, fill: DC, stroke: DF, "stroke-width": 3 }, g);
      return g;
    }
    txt(svg, 125, 30, "em repouso", { "text-anchor": "middle", fill: CINZA, "font-size": 22 });
    var c0 = cubo(svg, 160); c0.setAttribute("transform", "translate(40 80)");
    txt(svg, 120, 330, "L₀", { "text-anchor": "middle", fill: DF, "font-size": 26, "font-style": "italic" });
    e.g = el("g", {}, svg);
    e.vel = txt(svg, 620, 30, "", { "text-anchor": "middle", fill: RT, "font-size": 24 });
    e.l = txt(svg, 0, 330, "", { "text-anchor": "middle", fill: DF, "font-size": 26, "font-style": "italic" });
    e.cubo = cubo; e.svg = svg;
    var vs = el("g", {}, svg); seta(vs, 560, 370, 700, 370, ROXO, 5);
    return e;
  }, function (e, t) {
    if (t === undefined) t = 99;
    var u = suave(Math.min(t, 4) / 4), b = 0.6 * u, f = Math.sqrt(1 - b * b), w = 160 * f;
    e.g.innerHTML = "";
    var c = e.cubo(e.g, w); c.setAttribute("transform", "translate(" + (600 - w / 2).toFixed(1) + " 80)");
    e.vel.textContent = "v = " + fmt(b, 2) + "c";
    e.l.setAttribute("x", 600); e.l.textContent = "L = " + fmt(f, 2) + " L₀";
  }, undefined);

  /* ---------- rl-massa: os reagentes viram produtos com um pouco menos de massa; a diferença sai como radiação
     (ΔE = Δm c²). As ondinhas amarelas seguem saindo, num ciclo suave. */
  window.QuarksAnimacoes["rl-massa"] = laco(function (box) {
    var svg = svgBase(box, 860, 380), e = { ondas: [] };
    el("line", { x1: 40, y1: 300, x2: 820, y2: 300, stroke: CAR, "stroke-width": 3 }, svg);
    el("rect", { x: 100, y: 100, width: 120, height: 200, rx: 10, fill: D }, svg);
    txt(svg, 160, 335, "reagentes", { "text-anchor": "middle", fill: DF, "font-size": 22 });
    txt(svg, 160, 90, "m", { "text-anchor": "middle", "font-size": 24, "font-style": "italic" });
    seta(svg, 250, 200, 360, 200, CAR, 4);
    e.prod = el("rect", { x: 390, width: 120, rx: 10, fill: D }, svg);
    e.falta = el("rect", { x: 390, y: 100, width: 120, rx: 10, fill: "none", stroke: ROXO, "stroke-width": 3, "stroke-dasharray": "7 6" }, svg);
    txt(svg, 450, 335, "produtos", { "text-anchor": "middle", fill: DF, "font-size": 22 });
    e.dm = txt(svg, 530, 112, "", { fill: RT, "font-size": 24 });
    for (var i = 0; i < 3; i++) e.ondas.push(el("path", { fill: "none", stroke: AM, "stroke-width": 5, "stroke-linecap": "round" }, svg));
    e.rot = txt(svg, 690, 360, "", { "text-anchor": "middle", fill: RT, "font-size": 24 });
    return e;
  }, function (e, t) {
    if (t === undefined) t = 99;
    var u = suave(Math.min(t, 2) / 2), h = 200 - 22 * u;
    e.prod.setAttribute("y", (300 - h).toFixed(1)); e.prod.setAttribute("height", h.toFixed(1));
    e.falta.setAttribute("height", (22 * u).toFixed(1));
    e.dm.textContent = u >= 1 ? "Δm" : "";
    e.ondas.forEach(function (o, i) {
      if (u < 1) { o.setAttribute("d", ""); return; }
      var k = ((t - 2) / 2.4 + i / 3) % 1, x0 = 560 + 230 * k, y0 = 150 - 60 * k;
      o.setAttribute("d", caminho(function (x) { return y0 + 8 * Math.sin((x - x0) / 7); }, x0, x0 + 60, 3));
      o.setAttribute("stroke-opacity", (1 - k).toFixed(2));
    });
    e.rot.textContent = u >= 1 ? "ΔE = Δm c²" : "";
  }, 3.2);

  /* ---------- rl-ec: energia cinética (em unidades de m c²) em função de v/c, pela relatividade e por Newton.
     As duas curvas se desenham uma vez; juntas em baixa velocidade, separadas perto de c. Marca 0,8c. */
  window.QuarksAnimacoes["rl-ec"] = laco(function (box) {
    var svg = svgBase(box, 680, 480), e = {};
    var X = function (b) { return 90 + 500 * b; }, Y = function (k) { return 410 - 120 * k; };
    e.X = X; e.Y = Y;
    for (var k = 1; k <= 3; k++) el("line", { x1: 90, y1: Y(k), x2: 590, y2: Y(k), stroke: LIN, "stroke-width": 2 }, svg);
    el("line", { x1: 90, y1: 410, x2: 620, y2: 410, stroke: CAR, "stroke-width": 3 }, svg);
    el("line", { x1: 90, y1: 410, x2: 90, y2: 30, stroke: CAR, "stroke-width": 3 }, svg);
    el("line", { x1: 590, y1: 410, x2: 590, y2: 30, stroke: ROXO, "stroke-width": 2, "stroke-dasharray": "6 6" }, svg);
    [0, 0.2, 0.4, 0.6, 0.8, 1].forEach(function (b) { txt(svg, X(b), 440, fmt(b, b === 0 || b === 1 ? 0 : 1), { "text-anchor": "middle", fill: CINZA, "font-size": 20 }); });
    [0, 1, 2, 3].forEach(function (kk) { txt(svg, 78, Y(kk) + 7, String(kk), { "text-anchor": "end", fill: CINZA, "font-size": 20 }); });
    txt(svg, 620, 470, "v/c", { "text-anchor": "end", "font-size": 22, "font-style": "italic" });
    txt(svg, 100, 24, "Ec (em m c²)", { "font-size": 22 });
    e.rel = el("path", { fill: "none", stroke: D, "stroke-width": 5 }, svg);
    e.newt = el("path", { fill: "none", stroke: ROXO, "stroke-width": 4, "stroke-dasharray": "10 7" }, svg);
    e.leg = el("g", {}, svg);
    return e;
  }, function (e, t) {
    if (t === undefined) t = 99;
    var u = Math.min(t, 3.5) / 3.5, bmax = 0.97 * u, d1 = "", d2 = "";
    for (var b = 0; b <= bmax + 1e-9; b += 0.005) {
      var g = 1 / Math.sqrt(1 - b * b);
      d1 += (d1 ? " L" : "M") + e.X(b).toFixed(1) + " " + e.Y(Math.min(g - 1, 3.2)).toFixed(1);
      d2 += (d2 ? " L" : "M") + e.X(b).toFixed(1) + " " + e.Y(b * b / 2).toFixed(1);
    }
    e.rel.setAttribute("d", d1 || "M90 410"); e.newt.setAttribute("d", d2 || "M90 410");
    e.leg.innerHTML = "";
    if (u >= 1) {
      txt(e.leg, 110, 110, "relatividade: (γ − 1) m c²", { fill: DF, "font-size": 22 });
      txt(e.leg, 110, 145, "Newton: m v²/2 (tracejado)", { fill: RT, "font-size": 22 });
      el("circle", { cx: e.X(0.8), cy: e.Y(2 / 3), r: 8, fill: AM, stroke: CAR, "stroke-width": 2 }, e.leg);
      el("circle", { cx: e.X(0.8), cy: e.Y(0.32), r: 8, fill: AM, stroke: CAR, "stroke-width": 2 }, e.leg);
      txt(e.leg, e.X(0.8) - 14, e.Y(2 / 3) - 10, "0,67", { "text-anchor": "end", fill: DF, "font-size": 20 });
      txt(e.leg, e.X(0.8) + 14, e.Y(0.32) + 26, "0,32", { fill: RT, "font-size": 20 });
    }
  }, undefined);
})();
