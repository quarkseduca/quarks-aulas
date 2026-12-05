/* Animações de Impulso e quantidade de movimento e de Colisões (Física, PISM I).
   Regra: só se movem na tela aberta e depois que a figura aparece (data-anima-passo); lentas;
   com prefers-reduced-motion, mostram a figura parada no estado final.
   - imp-faixas: impulso do chute como área sob F × t (triângulo de 1000 N em 0,02 s); faixas cada vez mais
       estreitas, por baixo da curva, e a soma das áreas chegando a 10 N·s.
   - imp-parede: bola de 0,5 kg que chega à parede e volta. data-ida (m/s, padrão 10) e data-volta (m/s, padrão 10).
       Mostra Q antes, Q depois e ΔQ com sinal.
   - imp-airbag: o mesmo motorista (60 kg, 20 m/s) para em 0,02 s no volante e em 0,2 s no airbag;
       embaixo, o gráfico F × t com as duas áreas (1200 N·s) se enchendo em câmera lenta.
   - imp-recuo: data-modo="canhao" (bala para a frente, canhão para trás; Q total continua zero) ou
       "patinadores" (Ana 50 kg sai a 3 m/s para a esquerda, Kauã 75 kg a 2 m/s para a direita).
   - imp-carrinhos: carrinho A acerta B. data-modo = "inelastica" (A 2 kg a 6 m/s, B 1 kg parado; seguem juntos a 4 m/s),
       "elastica" (A 2 m/s, B 8 m/s), "parcial" (e = 0,5: 3 e 6 m/s), "tres" (repete o mesmo choque com e = 1, 0,5 e 0),
       "frente" (A 1 kg a 6 m/s, B 2 kg a 3 m/s contra; e = 0,5: A volta a 3 m/s, B volta a 1,5 m/s),
       "iguais" (massas iguais, elástica: A para e B sai a 6 m/s). Mostra Q total e Ec total antes e depois.
   - imp-quique: bola solta de 80 cm com e = 0,5 (sobe 20 cm, depois 5 cm…), em câmera lenta.
   - imp-balistico: pêndulo balístico; a bala fica no bloco e o conjunto sobe até h. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var TEAL = "#0F8B8D", TEAL_F = "#0B6E70", ROXO = "#6551D1", LILAS = "#8C7BEA", ROXO_T = "#3F2FA0",
      CINZA = "#5E5A70", CARVAO = "#292B2C", OURO = "#E0A800", AMARELO = "#FFD10C", CLARO = "#EFEBFF";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  function parado() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function el(nome, at, pai) {
    var e = document.createElementNS(NS, nome);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) { var t = el("text", Object.assign({ x: x, y: y }, at || {}), pai); t.textContent = s; return t; }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: w, height: h, style: "display:block;overflow:visible;" + FONTE, "aria-hidden": "true" }, box);
  }
  function novaSeta(pai, cor, larg) {
    var g = el("g", {}, pai);
    return { g: g, linha: el("path", { stroke: cor, "stroke-width": larg || 6, "stroke-linecap": "round", fill: "none" }, g), ponta: el("polygon", { fill: cor }, g) };
  }
  function poeSeta(s, x1, y1, x2, y2) {
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy);
    if (L < 2) { s.g.setAttribute("opacity", "0"); return; }
    s.g.setAttribute("opacity", "1");
    var ux = dx / L, uy = dy / L, a = Math.min(22, L * 0.6), b = a * 0.48;
    s.linha.setAttribute("d", "M" + x1 + " " + y1 + " L" + (x2 - ux * a * 0.8) + " " + (y2 - uy * a * 0.8));
    s.ponta.setAttribute("points", x2 + "," + y2 + " " + (x2 - ux * a - uy * b) + "," + (y2 - uy * a + ux * b) + " " + (x2 - ux * a + uy * b) + "," + (y2 - uy * a - ux * b));
  }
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
  function br(x, casas) { return (casas === undefined ? String(x) : x.toFixed(casas)).replace(".", ","); }
  function milhar(x) { return String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, " "); }
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }

  /* ---------- Impulso como área: faixas sob a curva do chute ---------- */
  registra("imp-faixas", function (box) {
    var W = 760, H = 470, L = 90, B = 70, T = 40, R = 30;
    var svg = svgBase(box, W, H);
    var X = function (t) { return L + t / 0.024 * (W - L - R); };     // t em segundos (0 a 0,024)
    var Y = function (F) { return H - B - F / 1150 * (H - T - B); };   // F em newtons
    var Fc = function (t) { return t <= 0.01 ? 100000 * t : (t <= 0.02 ? 100000 * (0.02 - t) : 0); };
    var faixas = el("g", {}, svg);
    // eixos
    el("line", { x1: L, y1: Y(0), x2: W - 8, y2: Y(0), stroke: CARVAO, "stroke-width": 3 }, svg);
    el("path", { d: "M" + (W - 20) + " " + (Y(0) - 7) + " L" + (W - 6) + " " + Y(0) + " L" + (W - 20) + " " + (Y(0) + 7), fill: "none", stroke: CARVAO, "stroke-width": 3 }, svg);
    el("line", { x1: L, y1: Y(0), x2: L, y2: 10, stroke: CARVAO, "stroke-width": 3 }, svg);
    el("path", { d: "M" + (L - 7) + " 22 L" + L + " 8 L" + (L + 7) + " 22", fill: "none", stroke: CARVAO, "stroke-width": 3 }, svg);
    var g = el("g", { "font-size": 24, fill: CARVAO }, svg);
    txt(g, X(0.01), Y(0) + 32, "0,01", { "text-anchor": "middle" });
    txt(g, X(0.02), Y(0) + 32, "0,02", { "text-anchor": "middle" });
    txt(g, L - 12, Y(0) + 8, "0", { "text-anchor": "end" });
    txt(g, L - 12, Y(1000) + 8, "1000", { "text-anchor": "end" });
    txt(g, W - 8, Y(0) + 62, "t (s)", { "text-anchor": "end", "font-style": "italic", "font-weight": 700 });
    txt(g, L + 14, 28, "F (N)", { "font-style": "italic", "font-weight": 700 });
    el("line", { x1: L, y1: Y(1000), x2: X(0.01), y2: Y(1000), stroke: CINZA, "stroke-width": 2, "stroke-dasharray": "6 5" }, svg);
    el("path", { d: "M" + X(0) + " " + Y(0) + " L" + X(0.01) + " " + Y(1000) + " L" + X(0.02) + " " + Y(0), fill: "none", stroke: ROXO, "stroke-width": 5, "stroke-linejoin": "round" }, svg);
    var placa = txt(svg, W - 20, 70, "", { "text-anchor": "end", "font-size": 30, "font-weight": 800, fill: TEAL_F });
    var placa2 = txt(svg, W - 20, 108, "", { "text-anchor": "end", "font-size": 24, "font-weight": 700, fill: CINZA });
    var Ns = [4, 8, 16, 40], ultimo = -1;
    function poe(n) {
      faixas.innerHTML = "";
      var dt = 0.02 / n, soma = 0;
      for (var i = 0; i < n; i++) {
        var a = i * dt, b = a + dt, f = Math.min(Fc(a), Fc(b));
        soma += f * dt;
        el("rect", { x: X(a), y: Y(f), width: X(b) - X(a), height: Y(0) - Y(f), fill: TEAL, "fill-opacity": 0.28, stroke: TEAL, "stroke-width": n > 20 ? 1 : 2 }, faixas);
      }
      placa.textContent = n + " faixas: soma ≈ " + br(soma, 2) + " N·s";
      placa2.textContent = "área do triângulo = 10 N·s";
    }
    return function (t) {
      var k = Math.min(Ns.length - 1, Math.floor(t / 1.6) % (Ns.length + 1));
      if (Math.floor(t / 1.6) % (Ns.length + 1) === Ns.length) k = Ns.length - 1;
      if (k !== ultimo) { ultimo = k; poe(Ns[k]); }
    };
  }, function () { return 1e3; });

  /* ---------- Bola que chega à parede e volta ---------- */
  registra("imp-parede", function (box) {
    var ida = num(box, "ida", 10), volta = num(box, "volta", 10), m = 0.5;
    var W = 760, H = 320, XP = 640, R = 30, Y0 = 225;
    var svg = svgBase(box, W, H);
    el("rect", { x: XP, y: 100, width: 40, height: 170, fill: "#D9D3F2" }, svg);
    for (var i = 0; i < 5; i++) el("line", { x1: XP + 40, y1: 116 + i * 34, x2: XP + 58, y2: 100 + i * 34, stroke: "#B9B0E0", "stroke-width": 3 }, svg);
    el("line", { x1: 20, y1: Y0 + R + 2, x2: XP, y2: Y0 + R + 2, stroke: "#DCD6F3", "stroke-width": 6, "stroke-linecap": "round" }, svg);
    var bola = el("circle", { cx: 100, cy: Y0, r: R, fill: AMARELO, stroke: CARVAO, "stroke-width": 3 }, svg);
    var seta = novaSeta(svg, TEAL, 7);
    var rot = txt(svg, 0, 0, "", { "text-anchor": "middle", "font-size": 30, "font-weight": 800, fill: TEAL_F });
    var info = txt(svg, 20, 40, "", { "font-size": 28, "font-weight": 800, fill: ROXO_T });
    var info2 = txt(svg, 20, 78, "", { "font-size": 28, "font-weight": 800, fill: ROXO_T });
    var xi = 70, xc = XP - R, k = 20; // px por (m/s) de seta
    var tIda = (xc - xi) / (ida * 30), tCont = 0.35;
    return function (t) {
      var c = t % 6.5, x, v;
      if (c < tIda) { x = xi + ida * 30 * c; v = ida; }
      else if (c < tIda + tCont) { x = xc - 6 * Math.sin(Math.PI * (c - tIda) / tCont); v = ida + (-volta - ida) * (c - tIda) / tCont; }
      else { x = Math.max(xi, xc - volta * 30 * (c - tIda - tCont)); v = -volta; }
      bola.setAttribute("cx", x);
      var L = v * k;
      poeSeta(seta, x, Y0 - 62, x + L, Y0 - 62);
      rot.setAttribute("x", x + L / 2); rot.setAttribute("y", Y0 - 80);
      rot.textContent = Math.abs(v) < 0.3 ? "" : "Q = " + br(m * v, 1).replace("-", "−") + " kg·m/s";
      info.textContent = "Q₀ = +" + br(m * ida, 1) + " kg·m/s";
      info2.textContent = c >= tIda + tCont ? "Q = −" + br(m * volta, 1) + "  →  ΔQ = −" + br(m * (ida + volta), 1) + " kg·m/s" : "";
    };
  }, function () { return 6; });

  /* ---------- Airbag: mesmo impulso, tempo maior, força menor ---------- */
  registra("imp-airbag", function (box) {
    var W = 1000, H = 640;
    var svg = svgBase(box, W, H);
    var faixas = [{ y: 70, nome: "Sem airbag: para em 0,02 s", cor: LILAS, dt: 0.02, F: 60000 },
                  { y: 200, nome: "Com airbag: para em 0,2 s", cor: TEAL, dt: 0.2, F: 6000 }];
    var XC = 520, VPX = 40, TAP = 2.0, ESC = 15; // contato em x = 520; 40 px/s na tela; câmera lenta 15x
    // gráfico
    var GL = 110, GB = 610, GW = 840, GH = 230;
    var gx = function (s) { return GL + s / 0.25 * GW; }, gy = function (F) { return GB - F / 60000 * GH; };
    faixas.forEach(function (f) {
      var gr = el("g", {}, svg);
      txt(gr, 20, f.y - 30, f.nome, { "font-size": 26, "font-weight": 800, fill: f.cor === TEAL ? TEAL_F : ROXO_T });
      el("line", { x1: 20, y1: f.y + 44, x2: 700, y2: f.y + 44, stroke: "#DCD6F3", "stroke-width": 5 }, gr);
      if (f.dt < 0.1) el("rect", { x: XC + 26, y: f.y - 40, width: 18, height: 84, rx: 6, fill: CINZA }, gr);
      else f.bolsa = el("ellipse", { cx: XC + 60, cy: f.y, rx: 34, ry: 46, fill: "#FFF6CC", stroke: OURO, "stroke-width": 3 }, gr);
      f.cab = el("circle", { cx: 300, cy: f.y, r: 26, fill: f.cor, stroke: "#fff", "stroke-width": 3 }, gr);
      f.area = el("rect", { x: gx(0), y: gy(f.F), width: 0, height: gy(0) - gy(f.F), fill: f.cor, "fill-opacity": 0.45, stroke: f.cor, "stroke-width": 2 }, svg);
      f.cont = txt(svg, 740, f.y + 8, "", { "font-size": 26, "font-weight": 800, fill: CARVAO });
    });
    el("line", { x1: GL, y1: GB, x2: GL + GW + 30, y2: GB, stroke: CARVAO, "stroke-width": 3 }, svg);
    el("line", { x1: GL, y1: GB, x2: GL, y2: GB - GH - 20, stroke: CARVAO, "stroke-width": 3 }, svg);
    var g = el("g", { "font-size": 22, fill: CARVAO }, svg);
    txt(g, GL - 10, gy(60000) + 8, "60 000", { "text-anchor": "end" });
    txt(g, GL - 10, gy(6000) + 8, "6 000", { "text-anchor": "end" });
    txt(g, gx(0.02), GB + 28, "0,02", { "text-anchor": "middle" });
    txt(g, gx(0.2), GB + 28, "0,2", { "text-anchor": "middle" });
    txt(g, GL + GW + 30, GB - 10, "t (s)", { "text-anchor": "end", "font-style": "italic", "font-weight": 700 });
    txt(g, GL + 12, GB - GH - 4, "F (N)", { "font-style": "italic", "font-weight": 700 });
    return function (t) {
      var c = t % 7.5;
      faixas.forEach(function (f) {
        var Tst = f.dt * ESC, x, s;
        if (c < TAP) { x = XC - VPX * (TAP - c); s = 0; }
        else {
          var tau = Math.min(c - TAP, Tst), a = VPX / Tst;
          x = XC + VPX * tau - a * tau * tau / 2; s = tau / ESC;
        }
        f.cab.setAttribute("cx", x);
        if (f.bolsa) f.bolsa.setAttribute("rx", clamp(34 - Math.max(0, x + 26 - (XC + 26)), 8, 34));
        f.area.setAttribute("width", gx(s) - gx(0));
        f.cont.textContent = "I = " + milhar(f.F * s) + " N·s";
      });
    };
  }, function () { return 7; });

  /* ---------- Recuo: canhão ou patinadores ---------- */
  registra("imp-recuo", function (box) {
    var modo = box.getAttribute("data-modo") || "canhao";
    var W = 940, H = 330, Y = 250;
    var svg = svgBase(box, W, H);
    el("line", { x1: 10, y1: Y, x2: W - 10, y2: Y, stroke: "#DCD6F3", "stroke-width": 6, "stroke-linecap": "round" }, svg);
    var A, Bc, setaA = novaSeta(svg, LILAS, 7), setaB = novaSeta(svg, TEAL, 7);
    var rA = txt(svg, 0, 0, "", { "text-anchor": "middle", "font-size": 26, "font-weight": 800, fill: ROXO_T });
    var rB = txt(svg, 0, 0, "", { "text-anchor": "middle", "font-size": 26, "font-weight": 800, fill: TEAL_F });
    var info = txt(svg, W / 2, 40, "", { "text-anchor": "middle", "font-size": 30, "font-weight": 800, fill: ROXO_T });
    var flash = el("circle", { cx: 0, cy: 0, r: 0, fill: AMARELO, opacity: 0 }, svg);
    var X0 = 430, vA, vB, rotA, rotB, desc;
    if (modo === "patinadores") {
      // Ana (50 kg) à esquerda e Kauã (75 kg) à direita
      A = el("g", {}, svg); Bc = el("g", {}, svg);
      [[A, LILAS, 30, "Ana"], [Bc, TEAL, 36, "Kauã"]].forEach(function (p) {
        el("circle", { cx: 0, cy: -150, r: 20, fill: p[1] }, p[0]);
        el("rect", { x: -p[2] / 2, y: -128, width: p[2], height: 82, rx: 14, fill: p[1] }, p[0]);
        el("path", { d: "M-10 -48 L-14 -6 M10 -48 L14 -6", stroke: p[1], "stroke-width": 10, "stroke-linecap": "round" }, p[0]);
        el("path", { d: "M-26 -2 L4 -2 M-4 -2 L26 -2", stroke: CARVAO, "stroke-width": 4, "stroke-linecap": "round" }, p[0]);
        txt(p[0], 0, 40, p[3], { "text-anchor": "middle", "font-size": 24, "font-weight": 800, fill: CARVAO });
      });
      vA = -3; vB = 2; rotA = "Ana: 50 · 3 = 150"; rotB = "Kauã: 75 · 2 = 150"; desc = "−150 + 150 = 0";
      info.setAttribute("y", 322);
    } else {
      A = el("g", {}, svg); // canhão (recua)
      el("rect", { x: -70, y: -92, width: 150, height: 44, rx: 20, fill: LILAS }, A);
      el("rect", { x: -50, y: -60, width: 70, height: 40, rx: 10, fill: ROXO }, A);
      el("circle", { cx: -40, cy: -20, r: 18, fill: CARVAO }, A); el("circle", { cx: 12, cy: -20, r: 18, fill: CARVAO }, A);
      el("circle", { cx: -40, cy: -20, r: 6, fill: "#fff" }, A); el("circle", { cx: 12, cy: -20, r: 6, fill: "#fff" }, A);
      Bc = el("g", {}, svg); // bala
      el("circle", { cx: 0, cy: -70, r: 14, fill: CARVAO }, Bc);
      vA = -1; vB = 12; rotA = "M·V"; rotB = "m·v"; desc = "m·v − M·V = 0";
    }
    var sep = modo === "patinadores" ? 40 : 0;
    return function (t) {
      var c = t % 7, d = Math.max(0, c - 1.5), xa, xb;
      if (modo === "patinadores") {
        xa = X0 - sep - Math.min(d, 4.5) * 3 * 26; xb = X0 + sep + Math.min(d, 4.5) * 2 * 26;
      } else {
        xa = X0 + Math.min(d, 4.5) * vA * 18; xb = c < 1.5 ? X0 + 70 : Math.min(W + 40, X0 + 70 + d * vB * 26);
      }
      A.setAttribute("transform", "translate(" + xa + " " + Y + ")");
      Bc.setAttribute("transform", "translate(" + xb + " " + Y + ")");
      if (modo !== "patinadores") {
        var fl = c > 1.5 && c < 1.9 ? 1 - (c - 1.5) / 0.4 : 0;
        flash.setAttribute("cx", X0 + 92); flash.setAttribute("cy", Y - 70); flash.setAttribute("r", 30 * fl + 1); flash.setAttribute("opacity", fl);
      }
      if (c < 1.5) {
        info.textContent = "Antes: tudo parado, Q = 0";
        setaA.g.setAttribute("opacity", 0); setaB.g.setAttribute("opacity", 0); rA.textContent = ""; rB.textContent = "";
      } else {
        info.textContent = "Depois: " + desc;
        var L = 120, ya = Y - (modo === "patinadores" ? 205 : 120);
        poeSeta(setaA, xa, ya, xa - L, ya); poeSeta(setaB, Math.min(xb, W - 140), ya, Math.min(xb, W - 140) + L, ya);
        rA.setAttribute("x", xa - L / 2); rA.setAttribute("y", ya - 16); rA.textContent = rotA;
        rB.setAttribute("x", Math.min(xb, W - 140) + L / 2); rB.setAttribute("y", ya - 16); rB.textContent = rotB;
      }
    };
  }, function () { return 6.5; });

  /* ---------- Carrinhos que colidem ---------- */
  var CHOQUES = {
    inelastica: { mA: 2, mB: 1, vA: 6, vB: 0, a: 4, b: 4, nome: "Inelástica: seguem juntos" },
    elastica:   { mA: 2, mB: 1, vA: 6, vB: 0, a: 2, b: 8, nome: "Elástica (e = 1)" },
    parcial:    { mA: 2, mB: 1, vA: 6, vB: 0, a: 3, b: 6, nome: "Parcialmente elástica (e = 0,5)" },
    frente:     { mA: 1, mB: 2, vA: 6, vB: -3, a: -3, b: 1.5, nome: "De frente, e = 0,5" },
    iguais:     { mA: 1, mB: 1, vA: 6, vB: 0, a: 0, b: 6, nome: "Massas iguais, elástica: trocam de velocidade", rot: ["m", "m"] }
  };
  registra("imp-carrinhos", function (box) {
    var modo = box.getAttribute("data-modo") || "inelastica";
    var lista = modo === "tres" ? ["elastica", "parcial", "inelastica"] : [modo];
    var W = 1000, H = 330, Y = 230, K = 24, CICLO = 6;
    var svg = svgBase(box, W, H);
    el("line", { x1: 10, y1: Y + 4, x2: W - 10, y2: Y + 4, stroke: "#DCD6F3", "stroke-width": 6, "stroke-linecap": "round" }, svg);
    var titulo = txt(svg, 10, 36, "", { "font-size": 28, "font-weight": 800, fill: ROXO_T });
    var placaQ = txt(svg, 10, 300, "", { "font-size": 26, "font-weight": 800, fill: TEAL_F });
    var placaE = txt(svg, 520, 300, "", { "font-size": 26, "font-weight": 800, fill: CINZA });
    function carro(cor, larg, rot) {
      var g = el("g", {}, svg);
      el("rect", { x: 0, y: -62, width: larg, height: 50, rx: 14, fill: cor }, g);
      el("circle", { cx: 22, cy: -10, r: 11, fill: CARVAO }, g); el("circle", { cx: larg - 22, cy: -10, r: 11, fill: CARVAO }, g);
      txt(g, larg / 2, -29, rot, { "text-anchor": "middle", "font-size": 22, "font-weight": 800, fill: "#fff" });
      var v = txt(g, larg / 2, -78, "", { "text-anchor": "middle", "font-size": 24, "font-weight": 800, fill: CARVAO });
      return { g: g, v: v, w: larg };
    }
    var cA = null, cB = null, atual = null;
    function monta(n) {
      var ch = CHOQUES[n];
      if (cA) { cA.g.remove(); cB.g.remove(); }
      cA = carro(LILAS, 60 + 30 * ch.mA, (ch.rot ? ch.rot[0] : "A · " + ch.mA + " kg"));
      cB = carro(TEAL, 60 + 30 * ch.mB, (ch.rot ? ch.rot[1] : "B · " + ch.mB + " kg"));
      titulo.textContent = ch.nome;
      atual = ch;
    }
    function fmt(v) { return (v < 0 ? "← " : "") + br(Math.abs(v)) + " m/s" + (v > 0 ? " →" : ""); }
    return function (t) {
      var volta = Math.floor(t / CICLO), c = t % CICLO, n = lista[volta % lista.length];
      if (!atual || atual !== CHOQUES[n]) monta(n);
      var ch = atual, tc = 2.0; // choque em t = 2 s
      // posições no choque: A encosta em B no centro
      var xmeio = 470, xAc = xmeio - cA.w, xBc = xmeio;
      var xa, xb, va, vb;
      if (c < tc) { xa = xAc - ch.vA * K * (tc - c); xb = xBc - ch.vB * K * (tc - c); va = ch.vA; vb = ch.vB; }
      else { xa = xAc + ch.a * K * (c - tc); xb = xBc + ch.b * K * (c - tc); va = ch.a; vb = ch.b; }
      cA.g.setAttribute("transform", "translate(" + xa + " " + Y + ")");
      cB.g.setAttribute("transform", "translate(" + xb + " " + Y + ")");
      cA.v.textContent = va === 0 ? "parado" : fmt(va);
      cB.v.textContent = vb === 0 ? "parado" : fmt(vb);
      var Q = ch.mA * va + ch.mB * vb, E = ch.mA * va * va / 2 + ch.mB * vb * vb / 2;
      placaQ.textContent = (c < tc ? "Antes: " : "Depois: ") + "Q = " + br(Q) + " kg·m/s";
      placaE.textContent = "Ec = " + br(Math.round(E * 100) / 100) + " J";
    };
  }, function (box) { return 5.5; });

  /* ---------- Bola que quica (e = 0,5) ---------- */
  registra("imp-quique", function (box) {
    var W = 560, H = 560, CH = 500, PX = 520, LENTO = 4, R = 22, g = 10; // 0,8 m = 416 px
    var svg = svgBase(box, W, H);
    var y = function (h) { return CH - R - h * PX; };
    el("line", { x1: 40, y1: CH, x2: W - 10, y2: CH, stroke: CARVAO, "stroke-width": 4 }, svg);
    [[0.8, "80 cm"], [0.2, "20 cm"], [0.05, "5 cm"]].forEach(function (p) {
      el("line", { x1: 120, y1: y(p[0]) + R, x2: W - 20, y2: y(p[0]) + R, stroke: "#B9B3D6", "stroke-width": 2, "stroke-dasharray": "8 6" }, svg);
      txt(svg, 110, y(p[0]) + R + 8, p[1], { "text-anchor": "end", "font-size": 24, "font-weight": 800, fill: CINZA });
    });
    var bola = el("circle", { cx: 300, cy: y(0.8), r: R, fill: AMARELO, stroke: CARVAO, "stroke-width": 3 }, svg);
    var lab = txt(svg, 340, 0, "", { "font-size": 24, "font-weight": 800, fill: TEAL_F });
    var placa = txt(svg, W - 10, 36, "e = √(20/80) = 0,5", { "text-anchor": "end", "font-size": 28, "font-weight": 800, fill: ROXO_T });
    // fases: queda de 0,8; sobe/desce 0,2; 0,05; 0,0125
    var hs = [0.8, 0.2, 0.05, 0.0125], fases = [];
    var tq = Math.sqrt(2 * 0.8 / g);
    fases.push({ ini: 0, dur: tq, tipo: "queda", h: 0.8 });
    var acc = tq;
    for (var i = 1; i < hs.length; i++) { var tt = Math.sqrt(2 * hs[i] / g); fases.push({ ini: acc, dur: 2 * tt, tipo: "salto", h: hs[i], t1: tt }); acc += 2 * tt; }
    var TOT = acc;
    return function (t) {
      var c = (t / LENTO) % (TOT + 0.35), h = 0, txtv = "";
      if (c >= TOT) { h = 0; }
      else for (var i = 0; i < fases.length; i++) {
        var f = fases[i];
        if (c >= f.ini && c < f.ini + f.dur) {
          var s = c - f.ini;
          if (f.tipo === "queda") { h = f.h - g * s * s / 2; if (f.h - h > 0.6) txtv = "chega a 4 m/s"; }
          else { var v0 = g * f.t1; h = v0 * s - g * s * s / 2; if (i === 1 && s < 0.12) txtv = "volta a 2 m/s"; }
          break;
        }
      }
      h = Math.max(0, h);
      bola.setAttribute("cy", y(h));
      lab.setAttribute("y", y(h) + 8); lab.textContent = txtv;
    };
  }, function () { return 0; });

  /* ---------- Pêndulo balístico ---------- */
  registra("imp-balistico", function (box) {
    var W = 760, H = 460, PX0 = 470, PY0 = 40, Lf = 300, TH = 0.5; // amplitude visual 0,5 rad
    var svg = svgBase(box, W, H);
    el("rect", { x: PX0 - 120, y: PY0 - 16, width: 240, height: 16, rx: 6, fill: "#D9D3F2" }, svg);
    var fio1 = el("line", { stroke: CINZA, "stroke-width": 3 }, svg), fio2 = el("line", { stroke: CINZA, "stroke-width": 3 }, svg);
    var bloco = el("rect", { width: 110, height: 80, rx: 10, fill: "#C9A27A", stroke: "#8B6A45", "stroke-width": 3 }, svg);
    var bala = el("rect", { width: 30, height: 12, rx: 6, fill: CARVAO }, svg);
    var hL = el("line", { stroke: TEAL, "stroke-width": 3, "stroke-dasharray": "8 6" }, svg);
    var hT = txt(svg, 0, 0, "", { "font-size": 28, "font-weight": 800, fill: TEAL_F });
    var info = txt(svg, 10, 448, "", { "font-size": 26, "font-weight": 800, fill: ROXO_T });
    var yb0 = PY0 + Lf, hmax = Lf * (1 - Math.cos(TH));
    el("line", { x1: 60, y1: yb0 + 40, x2: W - 20, y2: yb0 + 40, stroke: "#B9B3D6", "stroke-width": 2, "stroke-dasharray": "6 6" }, svg);
    return function (t) {
      var c = t % 8, th = 0, xbala;
      var tImp = 1.2;
      if (c < tImp) { xbala = 20 + (PX0 - 55 - 30 - 20) * c / tImp; info.textContent = "1) Choque: só Q se conserva"; }
      else {
        xbala = null;
        var s = c - tImp; th = TH * Math.sin(Math.PI / 2 * s / 1.3);
        info.textContent = s < 1.3 ? "1) Choque: só Q se conserva" : "2) Subida: energia mecânica se conserva";
      }
      var bx = PX0 + Lf * Math.sin(th), by = PY0 + Lf * Math.cos(th);
      fio1.setAttribute("x1", PX0 - 40); fio1.setAttribute("y1", PY0); fio1.setAttribute("x2", bx - 40); fio1.setAttribute("y2", by);
      fio2.setAttribute("x1", PX0 + 40); fio2.setAttribute("y1", PY0); fio2.setAttribute("x2", bx + 40); fio2.setAttribute("y2", by);
      bloco.setAttribute("x", bx - 55); bloco.setAttribute("y", by);
      if (xbala !== null) { bala.setAttribute("opacity", 1); bala.setAttribute("x", xbala); bala.setAttribute("y", yb0 + 34); }
      else { bala.setAttribute("opacity", 1); bala.setAttribute("x", bx - 55); bala.setAttribute("y", by + 34); }
      var subiu = by < yb0 - 2;
      hL.setAttribute("opacity", subiu ? 1 : 0); hT.setAttribute("opacity", subiu ? 1 : 0);
      hL.setAttribute("x1", bx + 70); hL.setAttribute("x2", bx + 70); hL.setAttribute("y1", yb0 + 40); hL.setAttribute("y2", by + 40);
      hT.setAttribute("x", bx + 82); hT.setAttribute("y", (yb0 + by) / 2 + 50); hT.textContent = "h";
    };
  }, function () { return 2.5; });

  document.addEventListener("DOMContentLoaded", function () {
    ["imp-faixas", "imp-parede", "imp-airbag", "imp-recuo", "imp-carrinhos", "imp-quique", "imp-balistico"].forEach(function (n) {
      document.querySelectorAll('[data-anima="' + n + '"]').forEach(function (b) { window.QuarksAnimacoes[n].inicia(b); });
    });
  });
})();
