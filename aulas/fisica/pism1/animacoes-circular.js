/* Animações de Movimento circular (Física, PISM I).
   Regra: só se movem na tela aberta e depois que a figura aparece (data-anima-passo); lentas;
   com prefers-reduced-motion, mostram a figura parada.
   - circ-mcu: um ponto em MCU (sentido anti-horário). Opções no elemento:
       data-w, data-h (tamanho da figura), data-r (raio), data-volta (segundos por volta),
       data-v="1" (seta da velocidade, tangente), data-a="1" (seta da aceleração centrípeta, para o centro),
       data-raio="1" (raio até o ponto), data-angulo="1" (ângulo φ a partir do raio de referência),
       data-pontos="0.5,1" (vários pontos no mesmo raio: o disco que gira; a seta v cresce com o raio),
       data-rastro="1" (arco percorrido na volta atual), data-voltas="1" (contador de voltas).
   - circ-transmissao: duas rodas. data-modo="correia" (mesmo sentido, mesma v na borda),
       "contato" (engrenagens, sentidos opostos, mesma v na borda) ou "eixo" (mesmo eixo, mesma frequência);
       data-ra, data-rb (raios), data-volta (segundos por volta da roda A).
   - circ-bike: coroa, corrente, catraca e roda traseira. A coroa (raio 3 vezes o da catraca) dá uma volta
       enquanto a roda dá três; o chão corre para trás com a velocidade da borda da roda. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var TEAL = "#0F8B8D", OURO = "#E0A800", ROXO = "#6551D1", ROXO_T = "#3F2FA0", CINZA = "#5E5A70", CARVAO = "#292B2C";
  function parado() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function el(nome, at, pai) {
    var e = document.createElementNS(NS, nome);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) { var t = el("text", Object.assign({ x: x, y: y }, at || {}), pai); t.textContent = s; return t; }
  /* seta que pode ser redesenhada a cada quadro */
  function novaSeta(pai, cor, larg) {
    var g = el("g", {}, pai);
    return { g: g, linha: el("path", { stroke: cor, "stroke-width": larg || 6, "stroke-linecap": "round", fill: "none" }, g), ponta: el("polygon", { fill: cor }, g) };
  }
  function poeSeta(s, x1, y1, x2, y2) {
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / L, uy = dy / L, a = 24, b = 11;
    s.linha.setAttribute("d", "M" + x1 + " " + y1 + " L" + (x2 - ux * a * .8) + " " + (y2 - uy * a * .8));
    s.ponta.setAttribute("points", x2 + "," + y2 + " " + (x2 - ux * a - uy * b) + "," + (y2 - uy * a + ux * b) + " " + (x2 - ux * a + uy * b) + "," + (y2 - uy * a - ux * b));
  }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: w, height: h, style: "display:block;overflow:visible;font-family:Figtree,'Segoe UI',sans-serif", "aria-hidden": "true" }, box);
  }
  /* laço de animação: quadro(t) com t em segundos desde o início; para quando box._id muda */
  function laco(box, quadro) {
    var id = box._id = (box._id || 0) + 1, t0 = null;
    function f(agora) {
      if (box._id !== id) return;
      if (t0 === null) t0 = agora;
      quadro((agora - t0) / 1000);
      requestAnimationFrame(f);
    }
    requestAnimationFrame(f);
  }
  function para(box) { box._id = (box._id || 0) + 1; }
  function registra(nome, monta, tParado) {
    window.QuarksAnimacoes[nome] = {
      inicia: function (box) { para(box); monta(box)(0); },
      zera: function (box) { para(box); monta(box)(0); },
      roda: function (box) {
        para(box);
        var desenha = monta(box);
        if (parado()) { desenha(tParado(box)); return; }
        laco(box, desenha);
      }
    };
  }
  function num(box, nome, padrao) { var v = box.getAttribute("data-" + nome); return v === null || v === "" ? padrao : +v; }
  function liga(box, nome) { return box.getAttribute("data-" + nome) === "1"; }

  /* ---------- Ponto em MCU ---------- */
  registra("circ-mcu", function (box) {
    var w = num(box, "w", 600), h = num(box, "h", 600), R = num(box, "r", 220), volta = num(box, "volta", 7);
    var cx = num(box, "cx", w / 2), cy = num(box, "cy", h / 2);
    var fr = (box.getAttribute("data-pontos") || "1").split(",").map(Number);
    var svg = svgBase(box, w, h);
    el("circle", { cx: cx, cy: cy, r: R, fill: "none", stroke: "#C9C0F0", "stroke-width": 5, "stroke-dasharray": fr.length > 1 ? "none" : "10 10" }, svg);
    if (fr.length > 1) {
      el("circle", { cx: cx, cy: cy, r: R, fill: "#EFEBFF", stroke: "#C9C0F0", "stroke-width": 4 }, svg);
      fr.forEach(function (f) { if (f < 1) el("circle", { cx: cx, cy: cy, r: R * f, fill: "none", stroke: "#DCD6F3", "stroke-width": 3, "stroke-dasharray": "8 8" }, svg); });
    }
    if (liga(box, "angulo")) el("line", { x1: cx, y1: cy, x2: cx + R + 30, y2: cy, stroke: CINZA, "stroke-width": 3, "stroke-dasharray": "8 8" }, svg);
    var rastros = liga(box, "rastro") ? fr.map(function () { return el("path", { fill: "none", stroke: OURO, "stroke-width": 10, "stroke-linecap": "round", opacity: ".75" }, svg); }) : [];
    var arcoAng = liga(box, "angulo") ? el("path", { fill: "rgba(101,81,209,.12)", stroke: ROXO, "stroke-width": 3 }, svg) : null;
    var rotAng = arcoAng ? txt(svg, 0, 0, "φ", { "font-size": 34, "font-weight": 800, fill: ROXO_T, "text-anchor": "middle" }) : null;
    var raio = (liga(box, "raio") || fr.length > 1) ? el("line", { stroke: ROXO, "stroke-width": 4, "stroke-linecap": "round" }, svg) : null;
    el("circle", { cx: cx, cy: cy, r: 7, fill: CARVAO }, svg);
    var setaA = liga(box, "a") ? novaSeta(svg, OURO, 7) : null;
    var setasV = liga(box, "v") ? fr.map(function () { return novaSeta(svg, TEAL, 7); }) : [];
    var pontos = fr.map(function (f, i) { return el("circle", { r: fr.length > 1 ? 13 : 17, fill: i === fr.length - 1 ? ROXO : TEAL, stroke: "#fff", "stroke-width": 4 }, svg); });
    var nomes = fr.length > 1 ? fr.map(function (f, i) { return txt(svg, 0, 0, String.fromCharCode(65 + i), { "font-size": 30, "font-weight": 800, fill: ROXO_T, "text-anchor": "middle" }); }) : [];
    var rotV = setasV.length === 1 ? txt(svg, 0, 0, "v", { "font-size": 36, "font-weight": 800, "font-style": "italic", fill: "#0B6B6D", "text-anchor": "middle" }) : null;
    var rotA = setaA ? el("text", { "font-size": 34, "font-weight": 800, "font-style": "italic", fill: "#8A6A00", "text-anchor": "middle" }, svg) : null;
    if (rotA) { rotA.textContent = "a"; el("tspan", { "font-size": 22, dy: 8, "font-style": "normal" }, rotA).textContent = "c"; }
    var cont = liga(box, "voltas") ? txt(svg, w - 10, 40, "", { "text-anchor": "end", "font-size": 34, "font-weight": 800, fill: ROXO_T, style: "font-variant-numeric:tabular-nums" }) : null;
    var LV = num(box, "lv", 150), LA = num(box, "la", 110);
    return function (t) {
      var th = 2 * Math.PI * t / volta, c = Math.cos(th), s = Math.sin(th);
      var ux = -s, uy = -c; // tangente no sentido anti-horário (y da tela para baixo)
      fr.forEach(function (f, i) {
        var x = cx + R * f * c, y = cy - R * f * s;
        pontos[i].setAttribute("cx", x); pontos[i].setAttribute("cy", y);
        if (setasV[i]) poeSeta(setasV[i], x, y, x + ux * LV * f, y + uy * LV * f);
        if (nomes[i]) { nomes[i].setAttribute("x", x + c * 30 - ux * 34); nomes[i].setAttribute("y", y - s * 30 - uy * 34 + 10); }
        if (rastros[i]) {
          var ang = th % (2 * Math.PI), rr = R * f;
          if (ang < 0.02) rastros[i].setAttribute("d", "");
          else rastros[i].setAttribute("d", "M" + (cx + rr) + " " + cy + " A" + rr + " " + rr + " 0 " + (ang > Math.PI ? 1 : 0) + " 0 " + (cx + rr * c) + " " + (cy - rr * s));
        }
      });
      var xp = cx + R * c, yp = cy - R * s;
      if (raio) { raio.setAttribute("x1", cx); raio.setAttribute("y1", cy); raio.setAttribute("x2", xp); raio.setAttribute("y2", yp); }
      if (setaA) poeSeta(setaA, xp, yp, xp - c * LA, yp + s * LA);
      if (rotV) { rotV.setAttribute("x", xp + ux * (LV + 30)); rotV.setAttribute("y", yp + uy * (LV + 30) + 12); }
      if (rotA) { rotA.setAttribute("x", xp - c * (LA + 34) + ux * 26); rotA.setAttribute("y", yp + s * (LA + 34) + uy * 26 + 10); }
      if (arcoAng) {
        var a2 = th % (2 * Math.PI), ra = 70;
        arcoAng.setAttribute("d", a2 < 0.02 ? "" : "M" + cx + " " + cy + " L" + (cx + ra) + " " + cy + " A" + ra + " " + ra + " 0 " + (a2 > Math.PI ? 1 : 0) + " 0 " + (cx + ra * Math.cos(a2)) + " " + (cy - ra * Math.sin(a2)) + " Z");
        rotAng.setAttribute("x", cx + 100 * Math.cos(a2 / 2)); rotAng.setAttribute("y", cy - 100 * Math.sin(a2 / 2) + 12);
        rotAng.setAttribute("opacity", a2 < 0.35 ? 0 : 1);
      }
      if (cont) cont.textContent = "voltas: " + Math.floor(t / volta + 1e-9);
    };
  }, function () { return 0.9; });

  /* ---------- Roda com raios (desenhada em volta de 0,0; gira com transform) ---------- */
  function roda(pai, r, cor, dentes) {
    var g = el("g", {}, pai);
    el("circle", { cx: 0, cy: 0, r: r, fill: "#fff", stroke: cor, "stroke-width": 6 }, g);
    if (dentes) {
      var n = Math.max(8, Math.round(2 * Math.PI * r / 24)), passo = 2 * Math.PI * (r + 7) / n;
      el("circle", { cx: 0, cy: 0, r: r + 7, fill: "none", stroke: cor, "stroke-width": 14, "stroke-dasharray": (passo / 2) + " " + (passo / 2) }, g);
    }
    for (var k = 0; k < 3; k++) {
      var a = k * 2 * Math.PI / 3;
      el("line", { x1: 0, y1: 0, x2: (r - 6) * Math.cos(a), y2: (r - 6) * Math.sin(a), stroke: cor, "stroke-width": 5, "stroke-linecap": "round", opacity: ".55" }, g);
    }
    el("circle", { cx: r - 16, cy: 0, r: 9, fill: OURO, stroke: "#fff", "stroke-width": 3 }, g);
    el("circle", { cx: 0, cy: 0, r: 8, fill: CARVAO }, g);
    return g;
  }
  /* caminho da correia aberta entre (x1,y) raio r1 e (x2,y) raio r2, percorrido no sentido horário */
  function correia(x1, r1, x2, r2, y) {
    var d = x2 - x1, mx = (r1 - r2) / d, my = Math.sqrt(1 - mx * mx);
    var p1u = [x1 + r1 * mx, y - r1 * my], p2u = [x2 + r2 * mx, y - r2 * my], p2d = [x2 + r2 * mx, y + r2 * my], p1d = [x1 + r1 * mx, y + r1 * my];
    return "M" + p1u + " L" + p2u + " A" + r2 + " " + r2 + " 0 " + (r2 > r1 ? 1 : 0) + " 1 " + p2d + " L" + p1d + " A" + r1 + " " + r1 + " 0 " + (r1 > r2 ? 1 : 0) + " 1 " + p1u + " Z";
  }

  /* ---------- Transmissão ---------- */
  registra("circ-transmissao", function (box) {
    var modo = box.getAttribute("data-modo") || "correia";
    var w = num(box, "w", 700), h = num(box, "h", 360), ra = num(box, "ra", 60), rb = num(box, "rb", 120), volta = num(box, "volta", 8);
    var svg = svgBase(box, w, h), cy = h / 2, xa, xb, belt = null, setas = [];
    if (modo === "eixo") { xa = xb = w / 2; }
    else if (modo === "contato") { xa = w / 2 - (ra + rb) / 2 - 4; xb = xa + ra + rb + 14; }
    else { xa = w / 2 - num(box, "dist", 300) / 2 + (rb - ra) / 2; xb = xa + num(box, "dist", 300); }
    var gb = roda(svg, rb, modo === "eixo" ? "#8C7BEA" : ROXO, modo === "contato");
    var ga = roda(svg, ra, TEAL, modo === "contato");
    if (modo === "correia") {
      belt = el("path", { d: correia(xa, ra, xb, rb, cy), fill: "none", stroke: CARVAO, "stroke-width": 7, "stroke-dasharray": "16 10", "stroke-linejoin": "round" }, svg);
      svg.insertBefore(belt, svg.firstChild);
    }
    if (modo === "eixo") { setas = [novaSeta(svg, TEAL, 6), novaSeta(svg, ROXO, 6)]; }
    var k = num(box, "lv", 1.2); // tamanho da seta v por unidade de raio (modo eixo)
    var ab = modo === "eixo" ? 1 : (modo === "contato" ? -ra / rb : ra / rb);
    return function (t) {
      var ang = 360 * t / volta; // A gira no sentido horário da tela
      ga.setAttribute("transform", "translate(" + xa + " " + cy + ") rotate(" + ang + ")");
      gb.setAttribute("transform", "translate(" + xb + " " + cy + ") rotate(" + (ang * ab + (modo === "contato" ? 180 / (rb / 24) : 0)) + ")");
      if (belt) belt.setAttribute("stroke-dashoffset", -(2 * Math.PI * ra / volta) * t);
      if (setas.length) {
        var th = ang * Math.PI / 180, c = Math.cos(th), s = Math.sin(th);
        [[ra - 16, setas[0]], [rb - 16, setas[1]]].forEach(function (p) {
          var x = xa + p[0] * c, y = cy + p[0] * s;
          poeSeta(p[1], x, y, x - s * p[0] * k, y + c * p[0] * k);
        });
      }
    };
  }, function () { return 1.3; });

  /* ---------- Bicicleta ---------- */
  registra("circ-bike", function (box) {
    var w = num(box, "w", 1000), h = num(box, "h", 470), volta = num(box, "volta", 12);
    var RR = 150, rc = 22, rk = 66, chao = h - 20, cy = chao - RR;
    var xr = 200, xk = 470, xf = 820;
    var svg = svgBase(box, w, h);
    var faixas = el("g", {}, svg);
    el("line", { x1: 0, y1: chao, x2: w, y2: chao, stroke: "#C9C0F0", "stroke-width": 6, "stroke-linecap": "round" }, svg);
    var marcas = [];
    for (var i = 0; i < 14; i++) marcas.push(el("line", { y1: chao + 12, y2: chao + 12, stroke: "#C9C0F0", "stroke-width": 5, "stroke-linecap": "round" }, faixas));
    // quadro
    var q = { stroke: "#8C7BEA", "stroke-width": 9, "stroke-linecap": "round", "stroke-linejoin": "round", fill: "none" };
    el("path", Object.assign({ d: "M" + xr + " " + cy + " L" + xk + " " + cy + " L" + (xk - 60) + " " + (cy - 190) + " Z M" + (xk - 60) + " " + (cy - 190) + " L" + (xf - 60) + " " + (cy - 190) + " L" + xk + " " + cy + " M" + (xf - 60) + " " + (cy - 190) + " L" + xf + " " + cy + " M" + (xk - 60) + " " + (cy - 190) + " L" + (xk - 72) + " " + (cy - 222) }, q), svg);
    el("rect", { x: xk - 112, y: cy - 236, width: 80, height: 18, rx: 9, fill: CARVAO }, svg);
    el("path", { d: "M" + (xf - 60) + " " + (cy - 190) + " L" + (xf - 70) + " " + (cy - 230) + " L" + (xf - 30) + " " + (cy - 236), stroke: CARVAO, "stroke-width": 8, "stroke-linecap": "round", fill: "none" }, svg);
    function pneu(x) {
      var g = el("g", {}, svg);
      el("circle", { cx: 0, cy: 0, r: RR, fill: "none", stroke: CARVAO, "stroke-width": 14 }, g);
      for (var k = 0; k < 8; k++) { var a = k * Math.PI / 4; el("line", { x1: 0, y1: 0, x2: (RR - 8) * Math.cos(a), y2: (RR - 8) * Math.sin(a), stroke: "#9C93C4", "stroke-width": 3 }, g); }
      el("circle", { cx: RR - 7, cy: 0, r: 8, fill: OURO }, g);
      return g;
    }
    var rodaT = pneu(xr), rodaF = pneu(xf);
    var corrente = el("path", { d: correia(xr, rc, xk, rk, cy), fill: "none", stroke: CARVAO, "stroke-width": 6, "stroke-dasharray": "9 6" }, svg);
    var cat = roda(svg, rc, TEAL, false), cor = roda(svg, rk, ROXO, false);
    var pedal = el("g", {}, svg);
    var biela = el("line", { stroke: CARVAO, "stroke-width": 10, "stroke-linecap": "round" }, pedal);
    var pe = el("rect", { width: 46, height: 14, rx: 7, fill: CARVAO }, pedal);
    var L = 2 * Math.PI * RR; // perímetro da roda
    return function (t) {
      var aCor = 360 * t / volta, aRoda = aCor * rk / rc;
      cor.setAttribute("transform", "translate(" + xk + " " + cy + ") rotate(" + aCor + ")");
      cat.setAttribute("transform", "translate(" + xr + " " + cy + ") rotate(" + aRoda + ")");
      rodaT.setAttribute("transform", "translate(" + xr + " " + cy + ") rotate(" + aRoda + ")");
      rodaF.setAttribute("transform", "translate(" + xf + " " + cy + ") rotate(" + aRoda + ")");
      corrente.setAttribute("stroke-dashoffset", -(2 * Math.PI * rk / volta) * t);
      var th = aCor * Math.PI / 180, px = xk + 90 * Math.cos(th), py = cy + 90 * Math.sin(th);
      biela.setAttribute("x1", xk); biela.setAttribute("y1", cy); biela.setAttribute("x2", px); biela.setAttribute("y2", py);
      pe.setAttribute("x", px - 23); pe.setAttribute("y", py - 7);
      var desl = (L * aRoda / 360) % 80; // o chão corre para trás com a velocidade da borda
      marcas.forEach(function (m, i) { var x = i * 80 - desl; m.setAttribute("x1", x); m.setAttribute("x2", x + 34); });
    };
  }, function () { return 2; });

  document.addEventListener("DOMContentLoaded", function () {
    ["circ-mcu", "circ-transmissao", "circ-bike"].forEach(function (n) {
      document.querySelectorAll('[data-anima="' + n + '"]').forEach(function (b) { window.QuarksAnimacoes[n].inicia(b); });
    });
  });
})();
