/* Animações do capítulo Fundamentos (Física, PISM I).
   Regra: só se movem na tela aberta e depois que a figura aparece (data-anima-passo); lentas e pequenas;
   com prefers-reduced-motion, mostram a figura parada no estado final.
   - fu-medir: o metro é encostado na mesa e "cabe 2 vezes" (medir é comparar com a unidade).
   - fu-quadradinhos: o quadrado de 1 m de lado se enche com 10 fileiras de 10 quadradinhos de 1 dm² (contador até 100).
   - fu-dimensao: o lado (m) varre um quadrado (m²) e, no modo 3, o quadrado sobe e vira cubo (m³).
   - fu-virgula: a vírgula anda casa por casa e o expoente conta (+1 para a esquerda, −1 para a direita).
   - fu-ordem: numa régua de potências de 10, cada valor salta para a potência mais próxima (o meio é 3,16).
   - fu-bia: Bia anda 4 m para leste e 3 m para norte; o deslocamento cresce até 5 m enquanto a distância andada chega a 7 m.
   - fu-angulo: 4 m fixo e 3 m girando de 0° a 180°: a resultante vai de 7 m a 1 m, sempre entre |a − b| e a + b.
   - fu-produto: n·v com n = 1, 2, 3, −0,5, −1,5 e 0: o módulo muda |n| vezes e o sentido vira quando n é negativo.
   - fu-decompoe: o vetor de 20 N gira devagar entre 15° e 75°; vₓ = v cos θ encolhe e v_y = v sen θ cresce. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "Figtree,'Segoe UI',sans-serif";
  function parado() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function el(nome, at, pai) {
    var e = document.createElementNS(NS, nome);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) { var t = el("text", Object.assign({ x: x, y: y }, at || {}), pai); t.textContent = s; return t; }
  function svgNa(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: w, height: h, style: "overflow:visible;font-family:" + FONTE, "aria-hidden": "true" }, box);
  }
  /* seta de (x1,y1) até (x2,y2); devolve {g, muda(x1,y1,x2,y2)} */
  function seta(pai, cor, larg, ponta) {
    var g = el("g", {}, pai), a = ponta || 26, b = (ponta || 26) * .5;
    var p = el("path", { stroke: cor, "stroke-width": larg || 8, "stroke-linecap": "round", fill: "none" }, g);
    var t = el("polygon", { fill: cor }, g);
    function muda(x1, y1, x2, y2) {
      var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy);
      if (L < 2) { g.setAttribute("opacity", "0"); return; }
      g.setAttribute("opacity", "1");
      var ux = dx / L, uy = dy / L, aa = Math.min(a, L * .6), bb = Math.min(b, L * .3);
      p.setAttribute("d", "M" + x1 + " " + y1 + " L" + (x2 - ux * aa * .8) + " " + (y2 - uy * aa * .8));
      t.setAttribute("points", x2 + "," + y2 + " " + (x2 - ux * aa - uy * bb) + "," + (y2 - uy * aa + ux * bb) + " " + (x2 - ux * aa + uy * bb) + "," + (y2 - uy * aa - ux * bb));
    }
    return { g: g, muda: muda };
  }
  function virgula(n, casas) { return n.toFixed(casas).replace(".", ","); }
  function suave(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }

  /* Laço genérico: desenha(estado, t) com t em segundos; ciclo em segundos (0 = sem repetir). */
  function laco(monta, desenha, ciclo, final) {
    function para(box) { box._vivo = null; }
    return {
      inicia: function (box) { para(box); box._est = monta(box); desenha(box._est, 0); },
      zera: function (box) { para(box); box._est = monta(box); desenha(box._est, 0); },
      roda: function (box, voltando) {
        para(box);
        var e = box._est = monta(box);
        if (voltando || parado()) { desenha(e, final); return; }
        var marca = {}; box._vivo = marca;
        var t0 = null;
        function quadro(agora) {
          if (box._vivo !== marca) return;
          if (t0 === null) t0 = agora;
          var t = (agora - t0) / 1000;
          if (ciclo) t = t % ciclo;
          desenha(e, t);
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      }
    };
  }

  /* ---------- fu-medir ---------- */
  window.QuarksAnimacoes["fu-medir"] = laco(function (box) {
    var s = svgNa(box, 820, 360);
    el("rect", { x: 40, y: 200, width: 740, height: 26, rx: 8, fill: "#C9C0F0" }, s);
    el("rect", { x: 80, y: 226, width: 22, height: 120, rx: 6, fill: "#C9C0F0" }, s);
    el("rect", { x: 718, y: 226, width: 22, height: 120, rx: 6, fill: "#C9C0F0" }, s);
    el("path", { d: "M40 80 L780 80 M40 66 L40 94 M780 66 L780 94", stroke: "#3F2FA0", "stroke-width": 4, fill: "none" }, s);
    txt(s, 410, 60, "mesa de 2 m: o metro cabe 2 vezes", { "text-anchor": "middle", "font-size": 36, "font-weight": 800, fill: "#3F2FA0" });
    function barra(cor) {
      var g = el("g", {}, s);
      el("rect", { x: 0, y: 128, width: 370, height: 46, rx: 10, fill: cor }, g);
      [92, 185, 277].forEach(function (x) { el("line", { x1: x, y1: 128, x2: x, y2: 148, stroke: "#fff", "stroke-width": 3, opacity: .7 }, g); });
      txt(g, 185, 163, "1 m", { "text-anchor": "middle", "font-size": 28, "font-weight": 800, fill: "#fff" });
      return g;
    }
    var marca1 = barra("var(--d)"), movel = barra("var(--d-forte)");
    var conta = txt(s, 410, 300, "", { "text-anchor": "middle", "font-size": 40, "font-weight": 800, fill: "var(--d-forte)" });
    return { marca1: marca1, movel: movel, conta: conta };
  }, function (e, t) {
    // 0–1 s: o metro desce até a mesa; 1,4–3 s: desliza para a segunda posição; fica até 6,5 s
    var desce = suave(t / 1), anda = suave((t - 1.4) / 1.6);
    e.marca1.setAttribute("opacity", t >= 1.4 ? "1" : "0");
    e.marca1.setAttribute("transform", "translate(40 0)");
    e.movel.setAttribute("transform", "translate(" + (40 + 370 * anda) + " " + (-60 * (1 - desce)) + ")");
    e.movel.setAttribute("opacity", String(.25 + .75 * desce));
    e.conta.textContent = t < 1 ? "" : (anda < 1 ? "1 vez" : "2 vezes: 2 m");
  }, 6.5, 6);

  /* ---------- fu-quadradinhos ---------- */
  window.QuarksAnimacoes["fu-quadradinhos"] = laco(function (box) {
    var s = svgNa(box, 480, 460), cel = [], C = 36, X = 60, Y = 50;
    var conta = txt(s, X + 180, 32, "", { "text-anchor": "middle", "font-size": 30, "font-weight": 800, fill: "var(--d-forte)", style: "font-variant-numeric:tabular-nums" });
    el("rect", { x: X, y: Y, width: 10 * C, height: 10 * C, fill: "var(--d-clara)", stroke: "var(--d-forte)", "stroke-width": 4 }, s);
    for (var i = 0; i < 10; i++) for (var j = 0; j < 10; j++) {
      cel.push(el("rect", { x: X + j * C + 2, y: Y + i * C + 2, width: C - 4, height: C - 4, rx: 3, fill: (i === 0 && j === 0) ? "#FFD10C" : "var(--d)", opacity: 0 }, s));
    }
    var grade = el("g", { stroke: "var(--d)", "stroke-width": 1.6, opacity: .8 }, s);
    for (var k = 1; k < 10; k++) {
      el("line", { x1: X + C * k, y1: Y, x2: X + C * k, y2: Y + 10 * C }, grade);
      el("line", { x1: X, y1: Y + C * k, x2: X + 10 * C, y2: Y + C * k }, grade);
    }
    txt(s, X + 180, Y + 10 * C + 40, "1 m = 10 dm", { "text-anchor": "middle", "font-size": 28, "font-weight": 800, fill: "#3F2FA0" });
    txt(s, X - 22, Y + 180, "1 m = 10 dm", { "text-anchor": "middle", "font-size": 28, "font-weight": 800, fill: "#3F2FA0", transform: "rotate(-90 " + (X - 22) + " " + (Y + 180) + ")" });
    return { cel: cel, conta: conta };
  }, function (e, t) {
    var n = Math.min(100, Math.floor(t / 4.5 * 100));
    e.cel.forEach(function (c, k) { c.setAttribute("opacity", k < n ? (k === 0 ? "1" : ".45") : "0"); });
    e.conta.textContent = n === 0 ? "" : n + (n === 1 ? " quadradinho de 1 dm²" : " quadradinhos de 1 dm²");
  }, 7, 6);

  /* ---------- fu-dimensao (data-dim="2" ou "3") ---------- */
  window.QuarksAnimacoes["fu-dimensao"] = (function () {
    var L = 140, OX = 30, OY = 230, DX = 60, DY = -50;
    var base = laco(function (box) {
      var s = svgNa(box, 300, 280), dim = +(box.dataset.dim || 3);
      var quad = el("polygon", { fill: "var(--d-clara)", stroke: "var(--d)", "stroke-width": 3 }, s);
      var topo = el("polygon", { fill: "#E9E5F7", stroke: "var(--d)", "stroke-width": 3 }, s);
      var lado = el("polygon", { fill: "#CFEDEE", stroke: "var(--d)", "stroke-width": 3 }, s);
      var seg = el("line", { stroke: "var(--d-forte)", "stroke-width": 7, "stroke-linecap": "round" }, s);
      var rot = txt(s, 150, 274, "", { "text-anchor": "middle", "font-size": 34, "font-weight": 800, fill: "#3F2FA0" });
      return { dim: dim, quad: quad, topo: topo, lado: lado, seg: seg, rot: rot };
    }, function (e, t) {
      var a = suave(t / 1.2), b = suave((t - 1.5) / 1.4), c = e.dim === 3 ? suave((t - 3.3) / 1.4) : 0;
      var h = L * b, dx = DX * c, dy = DY * c;
      e.seg.setAttribute("x1", OX); e.seg.setAttribute("y1", OY);
      e.seg.setAttribute("x2", OX + L * a); e.seg.setAttribute("y2", OY);
      e.quad.setAttribute("points", [OX, OY, OX + L, OY, OX + L, OY - h, OX, OY - h].join(" "));
      e.quad.setAttribute("opacity", b > 0 ? "1" : "0");
      e.topo.setAttribute("points", [OX, OY - h, OX + L, OY - h, OX + L + dx, OY - h + dy, OX + dx, OY - h + dy].join(" "));
      e.lado.setAttribute("points", [OX + L, OY, OX + L + dx, OY + dy, OX + L + dx, OY - h + dy, OX + L, OY - h].join(" "));
      e.topo.setAttribute("opacity", c > 0 ? "1" : "0");
      e.lado.setAttribute("opacity", c > 0 ? "1" : "0");
      e.rot.textContent = c > .5 ? "m · m · m = m³" : (b > .5 ? "m · m = m²" : (a > .3 ? "m" : ""));
    }, 7, 6.5);
    return base;
  })();

  /* ---------- fu-virgula (data-num="72000" ou "000052"; data-de = posição inicial; data-ate = posição final) ---------- */
  window.QuarksAnimacoes["fu-virgula"] = (function () {
    function px(k) { return 75 + 90 * k; } // x da vírgula depois de k algarismos
    return laco(function (box) {
      var s = svgNa(box, 820, 180), num = box.dataset.num, de = +box.dataset.de, ate = +box.dataset.ate;
      var dig = [];
      for (var i = 0; i < num.length; i++) dig.push(txt(s, 120 + 90 * i, 150, num[i], { "text-anchor": "middle", "font-size": 88, "font-weight": 800, fill: "#292B2C" }));
      txt(s, px(de), 160, ",", { "text-anchor": "middle", "font-size": 88, "font-weight": 800, fill: "#BFB6E6" });
      var arcos = el("g", { fill: "none", stroke: "var(--d)", "stroke-width": 5, "stroke-linecap": "round" }, s);
      var rotulos = el("g", { "font-size": 28, "font-weight": 800, fill: "var(--d-forte)", "text-anchor": "middle" }, s);
      var v = txt(s, px(de), 160, ",", { "text-anchor": "middle", "font-size": 88, "font-weight": 800, fill: "#E0A800" });
      var cont = txt(s, Math.max(px(de), px(ate)) + 110, 130, "", { "font-size": 34, "font-weight": 800, fill: "#3F2FA0" });
      return { s: s, num: num, de: de, ate: ate, dig: dig, arcos: arcos, rotulos: rotulos, v: v, cont: cont, feitos: 0 };
    }, function (e, t) {
      var n = Math.abs(e.ate - e.de), sinal = e.ate < e.de ? 1 : -1, passo = (e.ate - e.de) / n;
      var T0 = .6, H = .9, k = Math.max(0, Math.min(n, (t - T0) / H)), inteiro = Math.floor(k), frac = suave((k - inteiro) / .6);
      if (k >= n) { inteiro = n; frac = 0; }
      while (e.feitos > inteiro) { e.arcos.removeChild(e.arcos.lastChild); e.rotulos.removeChild(e.rotulos.lastChild); e.feitos--; }
      while (e.feitos < inteiro) {
        var a = px(e.de + passo * e.feitos), b = px(e.de + passo * (e.feitos + 1));
        el("path", { d: "M" + a + " 66 Q" + (a + b) / 2 + " 10 " + b + " 66" }, e.arcos);
        txt(e.rotulos, (a + b) / 2, 22, sinal > 0 ? "+1" : "−1");
        e.feitos++;
      }
      var pos = e.de + passo * (inteiro + frac);
      var x = px(pos), y = 160 - 125 * Math.sin(Math.PI * frac); // pula por cima dos algarismos
      e.v.setAttribute("x", x); e.v.setAttribute("y", y);
      var final = e.de + passo * inteiro;
      e.dig.forEach(function (d, i) {
        var apaga = inteiro === n && e.num[i] === "0" && (sinal > 0 ? i >= final : i < final - 1);
        d.setAttribute("fill", apaga ? "#C9C0F0" : "#292B2C");
      });
      e.cont.textContent = inteiro === 0 ? "" : (sinal > 0 ? "+" : "−") + inteiro + (inteiro === 1 ? " casa" : " casas");
    }, 6.6, 6);
  })();

  /* ---------- fu-ordem ---------- */
  window.QuarksAnimacoes["fu-ordem"] = (function () {
    var X0 = 70, W = 500; // 10^4 em X0, 10^5 em X0 + W, 10^6 em X0 + 2W
    var valores = [
      { a: 8.64, n: 4, nome: "segundos num dia" },
      { a: 1.008, n: 5, nome: "batimentos num dia" },
      { a: 3.84, n: 5, nome: "distância Terra–Lua, em km" }
    ];
    var POR = 4;
    function x(a, n) { return X0 + (Math.log(a) / Math.LN10 + n - 4) * W; }
    return laco(function (box) {
      var s = svgNa(box, 1200, 210);
      el("line", { x1: X0 - 40, y1: 120, x2: X0 + 2 * W + 40, y2: 120, stroke: "#BFB6E6", "stroke-width": 8, "stroke-linecap": "round" }, s);
      [0, 1, 2].forEach(function (i) {
        el("line", { x1: X0 + i * W, y1: 98, x2: X0 + i * W, y2: 142, stroke: "#5E5A70", "stroke-width": 5 }, s);
        txt(s, X0 + i * W, 186, "10" + ["⁴", "⁵", "⁶"][i], { "text-anchor": "middle", "font-size": 40, "font-weight": 800, fill: "#3F2FA0" });
      });
      [0, 1].forEach(function (i) {
        var xm = x(Math.sqrt(10), 4 + i);
        el("line", { x1: xm, y1: 100, x2: xm, y2: 140, stroke: "#E0A800", "stroke-width": 4, "stroke-dasharray": "6 5" }, s);
        txt(s, xm, 176, "3,16 · 10" + ["⁴", "⁵"][i], { "text-anchor": "middle", "font-size": 24, "font-weight": 700, fill: "#8A6A00" });
      });
      var arco = el("path", { fill: "none", stroke: "var(--d)", "stroke-width": 5, "stroke-linecap": "round", "stroke-dasharray": "1", pathLength: 1 }, s);
      var alvo = el("circle", { r: 26, fill: "none", stroke: "var(--d)", "stroke-width": 6, cy: 120 }, s);
      var bola = el("circle", { r: 16, fill: "#FFD10C", stroke: "#fff", "stroke-width": 4, cy: 120 }, s);
      var nome = txt(s, 0, 40, "", { "text-anchor": "middle", "font-size": 30, "font-weight": 800, fill: "#3F2FA0" });
      return { arco: arco, alvo: alvo, bola: bola, nome: nome };
    }, function (e, t) {
      var i = Math.floor(t / POR) % valores.length, u = t - Math.floor(t / POR) * POR, v = valores[i];
      var xv = x(v.a, v.n), sobe = v.a >= Math.sqrt(10), xa = X0 + (v.n - 4 + (sobe ? 1 : 0)) * W;
      var cai = suave(u / .6), vai = suave((u - 1.4) / .9);
      e.bola.setAttribute("cx", xv); e.bola.setAttribute("cy", 120 - 50 * (1 - cai)); e.bola.setAttribute("opacity", String(cai));
      e.nome.setAttribute("x", Math.max(250, Math.min(950, xv)));
      e.nome.textContent = virgula(v.a, v.a === 1.008 ? 3 : 2) + " · 10" + (v.n === 4 ? "⁴" : "⁵") + ": " + v.nome;
      var meio = (xv + xa) / 2;
      e.arco.setAttribute("d", "M" + xv + " 96 Q" + meio + " 30 " + xa + " 96");
      e.arco.setAttribute("stroke-dashoffset", String(1 - vai));
      e.arco.setAttribute("opacity", u > 1.4 ? "1" : "0");
      e.alvo.setAttribute("cx", xa); e.alvo.setAttribute("opacity", vai >= 1 ? "1" : "0");
    }, POR * valores.length, POR * 1 - .01);
  })();

  /* ---------- fu-bia ---------- */
  window.QuarksAnimacoes["fu-bia"] = (function () {
    var M = 60, OX = 40, OY = 220;
    return laco(function (box) {
      var s = svgNa(box, 720, 260);
      var g = el("g", { stroke: "#E2DCF7", "stroke-width": 2 }, s);
      for (var i = 0; i <= 6; i++) el("line", { x1: OX - 20 + i * M, y1: 20, x2: OX - 20 + i * M, y2: 250 }, g);
      for (var j = 0; j <= 4; j++) el("line", { x1: OX - 40, y1: OY - j * M, x2: OX + 5 * M, y2: OY - j * M }, g);
      el("circle", { cx: OX, cy: OY, r: 9, fill: "#3F2FA0" }, s);
      var trilha = el("polyline", { fill: "none", stroke: "var(--d)", "stroke-width": 6, "stroke-dasharray": "2 12", "stroke-linecap": "round" }, s);
      var d = seta(s, "#6551D1", 8, 28);
      var bia = el("circle", { r: 13, fill: "#FFD10C", stroke: "#3F2FA0", "stroke-width": 4 }, s);
      var andou = txt(s, 400, 110, "", { "font-size": 32, "font-weight": 800, fill: "var(--d-forte)", style: "font-variant-numeric:tabular-nums" });
      var dist = txt(s, 400, 160, "", { "font-size": 32, "font-weight": 800, fill: "#3F2FA0", style: "font-variant-numeric:tabular-nums" });
      return { trilha: trilha, d: d, bia: bia, andou: andou, dist: dist };
    }, function (e, t) {
      var V = 1 / .55, s = Math.max(0, Math.min(7, (t - .5) * V)); // metros andados
      var px = s <= 4 ? s : 4, py = s <= 4 ? 0 : s - 4;
      var bx = OX + px * M, by = OY - py * M;
      e.bia.setAttribute("cx", bx); e.bia.setAttribute("cy", by);
      e.trilha.setAttribute("points", s <= 4 ? OX + "," + OY + " " + bx + "," + by : OX + "," + OY + " " + (OX + 4 * M) + "," + OY + " " + bx + "," + by);
      e.d.muda(OX, OY, bx, by);
      e.andou.textContent = "andou: " + virgula(s, 1) + " m";
      e.dist.textContent = "deslocamento: " + virgula(Math.sqrt(px * px + py * py), 1) + " m";
    }, 7.4, 7);
  })();

  /* ---------- fu-angulo (a = 4 m para a direita; b = 3 m girando na ponta de a) ---------- */
  window.QuarksAnimacoes["fu-angulo"] = (function () {
    var M = 70, OX = 60, OY = 270, A = 4, B = 3, CICLO = 20;
    return laco(function (box) {
      var s = svgNa(box, 1120, 300);
      el("circle", { cx: OX + A * M, cy: OY, r: B * M, fill: "none", stroke: "#E2DCF7", "stroke-width": 3, "stroke-dasharray": "8 10" }, s);
      var r = seta(s, "#6551D1", 9, 30), a = seta(s, "var(--d)", 8), b = seta(s, "#E0A800", 8);
      a.muda(OX, OY, OX + A * M, OY);
      el("circle", { cx: OX, cy: OY, r: 9, fill: "#3F2FA0" }, s);
      var ang = txt(s, 640, 60, "", { "font-size": 32, "font-weight": 800, fill: "#5E5A70", style: "font-variant-numeric:tabular-nums" });
      var val = txt(s, 640, 112, "", { "font-size": 40, "font-weight": 800, fill: "#3F2FA0", style: "font-variant-numeric:tabular-nums" });
      var X1 = 640, K = 55; // régua de 0 a 8 m
      el("line", { x1: X1, y1: 200, x2: X1 + 8 * K, y2: 200, stroke: "#BFB6E6", "stroke-width": 8, "stroke-linecap": "round" }, s);
      [1, 7].forEach(function (m) {
        el("line", { x1: X1 + m * K, y1: 180, x2: X1 + m * K, y2: 220, stroke: "#5E5A70", "stroke-width": 4 }, s);
        txt(s, X1 + m * K, 256, m === 1 ? "|a − b| = 1" : "a + b = 7", { "text-anchor": "middle", "font-size": 26, "font-weight": 800, fill: "#5E5A70" });
      });
      var marca = el("circle", { cy: 200, r: 14, fill: "#6551D1", stroke: "#fff", "stroke-width": 4 }, s);
      return { r: r, b: b, ang: ang, val: val, marca: marca, X1: X1, K: K };
    }, function (e, t) {
      var u = (t % CICLO) / CICLO, th = 180 * (u < .5 ? suave(u * 2) : suave(2 - u * 2)), rad = th * Math.PI / 180;
      var bx = OX + A * M + B * M * Math.cos(rad), by = OY - B * M * Math.sin(rad);
      e.b.muda(OX + A * M, OY, bx, by);
      e.r.muda(OX, OY, bx, by);
      var R = Math.sqrt(A * A + B * B + 2 * A * B * Math.cos(rad));
      e.ang.textContent = "ângulo entre a e b: " + Math.round(th) + "°";
      e.val.textContent = "R = " + virgula(R, 1) + " m";
      e.marca.setAttribute("cx", e.X1 + R * e.K);
    }, 0, CICLO / 4);
  })();

  /* ---------- fu-produto ---------- */
  window.QuarksAnimacoes["fu-produto"] = (function () {
    var U = 110, OX = 320, OY = 120, ns = [1, 2, 3, -0.5, -1.5, 0], POR = 2.2;
    function nome(n) { return n === 1 ? "v" : (n === 0 ? "0 · v" : virgula(n, n % 1 ? 1 : 0).replace("-", "−") + " v"); }
    return laco(function (box) {
      var s = svgNa(box, 820, 230);
      el("line", { x1: 40, y1: OY, x2: 780, y2: OY, stroke: "#E2DCF7", "stroke-width": 4, "stroke-dasharray": "10 10" }, s);
      var base = seta(s, "#C9C0F0", 7);
      base.muda(OX, OY + 70, OX + U, OY + 70);
      txt(s, OX + U / 2, OY + 106, "v = 4 m/s", { "text-anchor": "middle", "font-size": 24, "font-weight": 700, fill: "#5E5A70" });
      var p = seta(s, "#6551D1", 10, 30);
      el("circle", { cx: OX, cy: OY, r: 9, fill: "#3F2FA0" }, s);
      var rot = txt(s, 410, 44, "", { "text-anchor": "middle", "font-size": 34, "font-weight": 800, fill: "#3F2FA0", style: "font-variant-numeric:tabular-nums" });
      return { p: p, rot: rot };
    }, function (e, t) {
      var i = Math.floor(t / POR) % ns.length, u = t - Math.floor(t / POR) * POR;
      var n0 = ns[(i + ns.length - 1) % ns.length], n1 = ns[i], n = n0 + (n1 - n0) * suave(u / .7);
      e.p.muda(OX, OY, OX + n * U, OY);
      var mod = Math.abs(n1) * 4;
      e.rot.textContent = u < .7 ? "" : nome(n1) + ": " + virgula(mod, mod % 1 ? 1 : 0) + " m/s" + (n1 > 0 ? ", mesmo sentido" : (n1 < 0 ? ", sentido oposto" : ": vetor nulo"));
    }, POR * ns.length, POR * 3 - .01);
  })();

  /* ---------- fu-decompoe ---------- */
  window.QuarksAnimacoes["fu-decompoe"] = (function () {
    var OX = 70, OY = 320, L = 280, V = 20, CICLO = 12;
    return laco(function (box) {
      var s = svgNa(box, 800, 380);
      var ex = seta(s, "#5E5A70", 4, 18), ey = seta(s, "#5E5A70", 4, 18);
      ex.muda(OX, OY, OX + 340, OY); ey.muda(OX, OY, OX, OY - 310);
      txt(s, OX + 352, OY + 10, "x", { "font-size": 28, "font-weight": 800, fill: "#5E5A70" });
      txt(s, OX - 14, OY - 296, "y", { "text-anchor": "end", "font-size": 28, "font-weight": 800, fill: "#5E5A70" });
      var tr = el("path", { stroke: "#8C7BEA", "stroke-width": 3, "stroke-dasharray": "8 8", fill: "none" }, s);
      var vx = seta(s, "var(--d)", 9), vy = seta(s, "#E0A800", 9), v = seta(s, "#6551D1", 9, 30);
      var arco = el("path", { fill: "none", stroke: "#5E5A70", "stroke-width": 3 }, s);
      var th = txt(s, 0, 0, "θ", { "font-size": 28, "font-weight": 800, fill: "#5E5A70" });
      var g = { "font-size": 32, "font-weight": 800, style: "font-variant-numeric:tabular-nums" };
      var t1 = txt(s, 470, 120, "", Object.assign({ fill: "#5E5A70" }, g));
      function comp(y, cor, letra) { /* "v" + índice abaixo + resto */
        var t = txt(s, 470, y, "v", Object.assign({ fill: cor }, g));
        var sub = el("tspan", { "baseline-shift": "sub", "font-size": 22 }, t); sub.textContent = letra;
        var resto = el("tspan", {}, t); return resto;
      }
      var t2 = comp(180, "var(--d-forte)", "x");
      var t3 = comp(240, "#8A6A00", "y");
      txt(s, 470, 60, "v = 20 N", Object.assign({ fill: "#3F2FA0" }, g));
      return { tr: tr, vx: vx, vy: vy, v: v, arco: arco, th: th, t1: t1, t2: t2, t3: t3 };
    }, function (e, t) {
      var u = (t % CICLO) / CICLO, ang = 15 + 60 * (u < .5 ? suave(u * 2) : suave(2 - u * 2)), r = ang * Math.PI / 180;
      var px = OX + L * Math.cos(r), py = OY - L * Math.sin(r);
      e.v.muda(OX, OY, px, py); e.vx.muda(OX, OY, px, OY); e.vy.muda(OX, OY, OX, py);
      e.tr.setAttribute("d", "M" + px + " " + py + " L" + px + " " + OY + " M" + px + " " + py + " L" + OX + " " + py);
      var R = 70;
      e.arco.setAttribute("d", "M" + (OX + R) + " " + OY + " A" + R + " " + R + " 0 0 0 " + (OX + R * Math.cos(r)) + " " + (OY - R * Math.sin(r)));
      e.th.setAttribute("x", OX + 88 * Math.cos(r / 2)); e.th.setAttribute("y", OY - 88 * Math.sin(r / 2) + 10);
      e.t1.textContent = "θ = " + Math.round(ang) + "°";
      e.t2.textContent = " = v cos θ ≈ " + virgula(V * Math.cos(r), 1) + " N";
      e.t3.textContent = " = v sen θ ≈ " + virgula(V * Math.sin(r), 1) + " N";
    }, 0, CICLO / 4);
  })();

  document.addEventListener("DOMContentLoaded", function () {
    Object.keys(window.QuarksAnimacoes).forEach(function (nome) {
      if (nome.indexOf("fu-") !== 0) return;
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
