/* Animações de Razão e proporção (Matemática, PISM I). Cada uma mostra o conteúdo:
   rz-torneira: o balde que enche; litros e minutos crescem juntos e a razão fica em 4,5 L/min.
   rz-boia:     a bolinha de ferro afunda e o navio oco boia (densidade = massa / volume).
   rz-escala:   a régua mede o mapa centímetro a centímetro e a distância real cresce na escala 1 : 250 000.
   rz-multidao: a praça de 6 000 m² se enche de 50 m² em 50 m², com 150 pessoas em cada pedaço.
   rz-barra:    a barra da divisão proporcional: o total vira partes iguais e cada um leva as suas (data-b, JSON).
   rz-carrinho: o carrinho a 2 m/s marca os pontos da tabela e eles caem numa reta que passa pela origem.
   rz-inversa:  o ponto anda pela hipérbole n · t = 24; o retângulo muda de forma e a área não muda.
   rz-corrida:  dois trens no mesmo trajeto, a 80 e a 90 km/h: o mais rápido chega antes.
   rz-produto:  o retângulo de lados a e b muda; a grandeza acompanha o produto a · b (data-p, JSON).
   Regras do Quarks: só a tela aberta se move, devagar, nada na zona da câmera; com prefers-reduced-motion
   (ou ao voltar um clique) a figura aparece pronta. Cada animação: window.QuarksAnimacoes[nome] = {inicia, roda, zera}. */
(function () {
  "use strict";
  var A = window.QuarksAnimacoes = window.QuarksAnimacoes || {};
  var NS = "http://www.w3.org/2000/svg";
  var COR = { d: "var(--d)", forte: "var(--d-forte)", clara: "var(--d-clara)", roxo: "#6551D1", titulo: "#3F2FA0", cinza: "#5E5A70",
    grade: "#ECE8FB", eixo: "#7F7A99", amarelo: "#FFD10C", ouro: "#8A6A00", neg: "#C2384F", carvao: "#292B2C", lilas: "#C9C0F0", agua: "#BFD7FF" };
  var FONTE = "Figtree,'Segoe UI',sans-serif";
  var uid = 0;

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) if (at[k] !== undefined) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-family": FONTE }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function reduz() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function ativo(box) { var s = box.closest(".slide"); return !s || s.classList.contains("ativo"); }
  function ease(p) { p = Math.max(0, Math.min(1, p)); return p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; }
  function lim(p) { return Math.max(0, Math.min(1, p)); }
  /* número com vírgula e espaço nos milhares (1 500 000; 2,5) */
  function fmt(n, casas) {
    casas = casas === undefined ? 1 : casas;
    var s = (Math.round(n * Math.pow(10, casas)) / Math.pow(10, casas)).toFixed(casas);
    if (casas > 0) s = s.replace(/0+$/, "").replace(/\.$/, "");
    var p = s.split("."), i = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    return (i + (p[1] ? "," + p[1] : "")).replace("-", "−");
  }
  function svgBox(box, W, H) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + W + " " + H, width: "100%", height: "100%", preserveAspectRatio: "xMidYMid meet",
      style: "overflow:visible;font-family:" + FONTE }, box);
  }
  function laco(e, f) {
    var t0 = null;
    function q(agora) {
      if (e.box._estado !== e || !ativo(e.box)) return;
      if (t0 === null) t0 = agora;
      if (f((agora - t0) / 1000) !== false) requestAnimationFrame(q);
    }
    requestAnimationFrame(q);
  }
  function registra(nome, monta, roda) {
    function novo(box) { var e = monta(box); e.box = box; box._estado = e; if (e.inicial) e.inicial(); return e; }
    A[nome] = {
      inicia: function (box) { novo(box); },
      zera: function (box) { novo(box); },
      roda: function (box, voltando) {
        var e = novo(box);
        e.direto = !!voltando || reduz();
        if (e.direto) { if (e.fim) e.fim(); return; }
        roda(e);
      }
    };
  }
  function dado(box, nome, padrao) {
    try { return Object.assign({}, padrao, JSON.parse(box.getAttribute(nome) || "{}")); } catch (err) { return padrao; }
  }

  /* =====================================================================
     1. rz-torneira: 18 L em 4 min; o nível sobe e a razão litros/minutos não muda
     ===================================================================== */
  registra("rz-torneira", function (box) {
    var W = 700, H = 460, svg = svgBox(box, W, H), id = "rzb" + (++uid);
    /* torneira */
    el("path", { d: "M40 70 H190 Q215 70 215 95 V118", fill: "none", stroke: "#9C93C4", "stroke-width": 26, "stroke-linecap": "round" }, svg);
    el("rect", { x: 120, y: 40, width: 40, height: 20, rx: 6, fill: "#9C93C4" }, svg);
    var jato = el("rect", { x: 207, y: 128, width: 16, height: 250, rx: 8, fill: COR.agua, opacity: 0 }, svg);
    /* balde (trapézio) com a água recortada pela forma dele */
    var forma = "M110 170 L320 170 L298 420 L132 420 Z";
    var cp = el("clipPath", { id: id }, svg); el("path", { d: forma }, cp);
    var agua = el("rect", { x: 100, y: 420, width: 240, height: 0, fill: COR.agua, "clip-path": "url(#" + id + ")" }, svg);
    el("path", { d: forma, fill: "none", stroke: COR.titulo, "stroke-width": 6, "stroke-linejoin": "round" }, svg);
    el("path", { d: "M104 170 Q215 120 326 170", fill: "none", stroke: COR.titulo, "stroke-width": 4 }, svg);
    for (var i = 1; i <= 4; i++) {
      var y = 420 - i * 60;
      el("line", { x1: 300 - (420 - y) * 22 / 250 - 2, y1: y, x2: 280 - (420 - y) * 22 / 250, y2: y, stroke: COR.titulo, "stroke-width": 3 }, svg);
      txt(svg, 330, y + 9, fmt(4.5 * i) + " L", { "font-size": 22, "font-weight": 700, fill: COR.cinza });
    }
    var relogio = txt(svg, 470, 150, "", { "font-size": 40, "font-weight": 800, fill: COR.titulo });
    var litros = txt(svg, 470, 215, "", { "font-size": 40, "font-weight": 800, fill: "#1E4FD8" });
    var razao = txt(svg, 470, 300, "", { "font-size": 30, "font-weight": 800, fill: COR.ouro });
    var razao2 = txt(svg, 470, 342, "", { "font-size": 30, "font-weight": 800, fill: COR.ouro });
    function poe(m, jorra) { /* m = minutos (0 a 4) */
      var v = 4.5 * m;
      agua.setAttribute("y", (420 - v / 18 * 240).toFixed(1));
      agua.setAttribute("height", (v / 18 * 240).toFixed(1));
      jato.setAttribute("opacity", jorra ? .9 : 0);
      relogio.textContent = "t = " + fmt(m, 1) + " min";
      litros.textContent = "V = " + fmt(v, 1) + " L";
      razao.textContent = m > 0.05 ? "V : t = 4,5 L/min" : "";
      razao2.textContent = m >= 4 ? "balde cheio: 18 L" : "";
    }
    return { poe: poe, inicial: function () { poe(0, false); }, fim: function () { poe(4, false); } };
  }, function (e) {
    var CICLO = 10.5;
    laco(e, function (t) {
      var u = t % CICLO;
      if (u < .6) e.poe(0, false);
      else if (u < 7) e.poe(4 * (u - .6) / 6.4, true);
      else e.poe(4, false);
    });
  });

  /* =====================================================================
     2. rz-boia: a bolinha de ferro afunda; o navio oco boia e balança de leve
     ===================================================================== */
  registra("rz-boia", function (box) {
    var W = 760, H = 440, svg = svgBox(box, W, H), NIVEL = 170, FUNDO = 380;
    el("rect", { x: 20, y: NIVEL, width: 720, height: FUNDO - NIVEL + 20, rx: 0, fill: COR.agua, opacity: .55 }, svg);
    el("path", { d: "M20 60 V400 H740 V60", fill: "none", stroke: COR.titulo, "stroke-width": 6, "stroke-linejoin": "round" }, svg);
    el("path", { d: "M20 " + NIVEL + " H740", stroke: "#1E4FD8", "stroke-width": 3, "stroke-dasharray": "14 10" }, svg);
    txt(svg, 34, NIVEL - 12, "água: 1 g/cm³", { "font-size": 22, "font-weight": 700, fill: "#1E4FD8" });
    var ferro = el("g", {}, svg);
    el("circle", { cx: 0, cy: 0, r: 26, fill: "#6E6A80", stroke: COR.carvao, "stroke-width": 3 }, ferro);
    el("circle", { cx: -8, cy: -9, r: 7, fill: "#fff", opacity: .5 }, ferro);
    var navio = el("g", {}, svg);
    el("path", { d: "M-110 -10 H110 L80 34 H-80 Z", fill: "#6E6A80", stroke: COR.carvao, "stroke-width": 3, "stroke-linejoin": "round" }, navio);
    el("rect", { x: -60, y: -48, width: 90, height: 38, rx: 6, fill: "#fff", stroke: COR.carvao, "stroke-width": 3 }, navio);
    el("rect", { x: 40, y: -70, width: 20, height: 60, rx: 4, fill: COR.neg }, navio);
    var r1 = txt(svg, 200, 430, "ferro maciço: afunda", { "font-size": 26, "font-weight": 800, fill: COR.carvao, "text-anchor": "middle", opacity: 0 });
    var r2 = txt(svg, 540, 430, "navio oco: boia", { "font-size": 26, "font-weight": 800, fill: "#1E4FD8", "text-anchor": "middle", opacity: 0 });
    function poe(t) {
      var yF = 80 + (FUNDO - 26 - 80) * ease(lim((t - .6) / 3.4));
      ferro.setAttribute("transform", "translate(200 " + yF.toFixed(1) + ")");
      var desce = ease(lim((t - .6) / 1.6)), balanca = t > 2.2 ? 3 * Math.sin((t - 2.2) * 1.3) : 0;
      navio.setAttribute("transform", "translate(540 " + (90 + (NIVEL - 8 - 90) * desce + balanca).toFixed(1) + ") rotate(" + (balanca * .5).toFixed(2) + ")");
      var r = lim((t - 4.2) / .8);
      r1.setAttribute("opacity", r); r2.setAttribute("opacity", r);
    }
    return { poe: poe, inicial: function () { poe(0); }, fim: function () { poe(5.2); } };
  }, function (e) { laco(e, function (t) { e.poe(t); }); });

  /* =====================================================================
     3. rz-escala: a régua mede 6 cm no mapa; o real cresce 250 000 cm por centímetro
     ===================================================================== */
  registra("rz-escala", function (box) {
    var W = 860, H = 470, svg = svgBox(box, W, H), X0 = 120, CM = 100;
    el("rect", { x: 0, y: 0, width: W, height: 300, rx: 30, fill: "#fff", stroke: "#E4DEFB", "stroke-width": 3 }, svg);
    el("path", { d: "M40 230 C200 160 300 260 460 190 S700 120 820 150", fill: "none", stroke: "#DCEBFF", "stroke-width": 22, "stroke-linecap": "round" }, svg);
    el("path", { d: "M60 60 Q260 110 420 70 T820 90", fill: "none", stroke: "#EEEAFB", "stroke-width": 16, "stroke-linecap": "round" }, svg);
    txt(svg, W - 24, 42, "escala 1 : 250 000", { "font-size": 26, "font-weight": 800, fill: COR.cinza, "text-anchor": "end" });
    var traco = el("line", { x1: X0, y1: 150, x2: X0, y2: 150, stroke: COR.amarelo, "stroke-width": 10, "stroke-linecap": "round" }, svg);
    [[X0, "A"], [X0 + 6 * CM, "B"]].forEach(function (c) {
      el("circle", { cx: c[0], cy: 150, r: 14, fill: COR.d, stroke: "#fff", "stroke-width": 4 }, svg);
      txt(svg, c[0], 118, c[1], { "font-size": 30, "font-weight": 800, fill: COR.titulo, "text-anchor": "middle" });
    });
    /* régua */
    var g = el("g", { transform: "translate(" + X0 + " 250)" }, svg);
    el("rect", { x: -20, y: -26, width: 6 * CM + 40, height: 50, rx: 10, fill: "#FFF4C2", stroke: "#E7C98A", "stroke-width": 2 }, g);
    for (var i = 0; i <= 6; i++) {
      el("line", { x1: i * CM, y1: -26, x2: i * CM, y2: -2, stroke: COR.ouro, "stroke-width": 3 }, g);
      txt(g, i * CM, 18, i === 6 ? "6 cm" : String(i), { "font-size": 20, "font-weight": 800, fill: COR.ouro, "text-anchor": "middle" });
    }
    var mapa = txt(svg, 0, 362, "", { "font-size": 34, "font-weight": 800, fill: COR.titulo });
    var real = txt(svg, 0, 412, "", { "font-size": 34, "font-weight": 800, fill: "#1E4FD8" });
    var km = txt(svg, 0, 458, "", { "font-size": 34, "font-weight": 800, fill: COR.ouro });
    function poe(c) { /* c = centímetros medidos (0 a 6) */
      traco.setAttribute("x2", (X0 + c * CM).toFixed(1));
      mapa.textContent = "mapa: " + fmt(c, 1) + " cm";
      real.textContent = "real: " + fmt(c, 1) + " · 250 000 = " + fmt(c * 250000, 0) + " cm";
      km.textContent = "= " + fmt(c * 2.5, 2) + " km";
    }
    return { poe: poe, inicial: function () { poe(0); }, fim: function () { poe(6); } };
  }, function (e) {
    var CICLO = 10;
    laco(e, function (t) {
      var u = t % CICLO;
      if (u < .8) e.poe(0);
      else if (u < 6.8) { /* para em cada centímetro inteiro */
        var s = (u - .8), k = Math.floor(s), f = s - k;
        e.poe(Math.min(6, k + ease(Math.min(1, f / .6))));
      } else e.poe(6);
    });
  });

  /* =====================================================================
     4. rz-multidao: 120 pedaços de 50 m², 150 pessoas em cada um
     ===================================================================== */
  registra("rz-multidao", function (box) {
    var W = 820, H = 470, svg = svgBox(box, W, H), C = 15, L = 8, LX = 46, LY = 42, X0 = 30, Y0 = 20;
    el("rect", { x: X0 - 6, y: Y0 - 6, width: C * LX + 12, height: L * LY + 12, rx: 18, fill: "#fff", stroke: COR.titulo, "stroke-width": 4 }, svg);
    var cel = [];
    for (var r = 0; r < L; r++) for (var c = 0; c < C; c++) {
      var g = el("g", { opacity: .12 }, svg);
      el("rect", { x: X0 + c * LX + 2, y: Y0 + r * LY + 2, width: LX - 4, height: LY - 4, rx: 6, fill: r + c === 0 ? COR.amarelo : COR.agua }, g);
      for (var p = 0; p < 6; p++) el("circle", { cx: X0 + c * LX + 9 + (p % 3) * 14, cy: Y0 + r * LY + 13 + Math.floor(p / 3) * 15, r: 3.6, fill: COR.titulo }, g);
      cel.push(g);
    }
    txt(svg, X0, Y0 + L * LY + 50, "praça: 6 000 m² = 120 pedaços de 50 m²", { "font-size": 27, "font-weight": 700, fill: COR.cinza });
    var conta = txt(svg, X0, Y0 + L * LY + 98, "", { "font-size": 34, "font-weight": 800, fill: COR.titulo });
    function poe(n) {
      cel.forEach(function (g, i) { g.setAttribute("opacity", i < n ? 1 : .12); });
      conta.textContent = Math.max(1, n) + " · 150 = " + fmt(Math.max(1, n) * 150, 0) + " pessoas";
    }
    return { poe: poe, inicial: function () { poe(1); }, fim: function () { poe(120); } };
  }, function (e) {
    var CICLO = 11;
    laco(e, function (t) {
      var u = t % CICLO;
      e.poe(u < 1 ? 1 : Math.min(120, 1 + Math.floor((u - 1) / 6.5 * 119)));
    });
  });

  /* =====================================================================
     5. rz-barra: divisão proporcional. data-b = {"total", "unid", "pesos", "nomes", "cas", "inv"}
        O total vira (soma dos pesos) partes iguais de k; cada um leva as suas, uma cor por pessoa.
     ===================================================================== */
  registra("rz-barra", function (box) {
    var o = dado(box, "data-b", { total: 1300, unid: "m", pesos: [3, 4, 6], nomes: ["x", "y", "z"], cas: 0 });
    var W = 1000, H = 300, svg = svgBox(box, W, H), N = o.pesos.reduce(function (a, b) { return a + b; }, 0), k = o.total / N;
    var X0 = 20, LB = W - 40, Y = 70, AL = 70, lp = LB / N;
    var cores = ["var(--d)", "#8C7BEA", COR.amarelo, "#5BC0A8"];
    txt(svg, W / 2, 36, "total: " + fmt(o.total, o.cas) + " " + o.unid, { "font-size": 30, "font-weight": 800, fill: COR.titulo, "text-anchor": "middle" });
    var pecas = [], j = 0;
    o.pesos.forEach(function (p, gi) {
      for (var i = 0; i < p; i++, j++) {
        var g = el("g", {}, svg);
        var r = el("rect", { x: X0 + j * lp + 2, y: Y, width: lp - 4, height: AL, rx: 10, fill: COR.clara, stroke: COR.lilas, "stroke-width": 2 }, g);
        var t = txt(g, X0 + j * lp + lp / 2, Y + AL / 2 + 9, fmt(k, o.cas), { "font-size": lp > 90 ? 24 : 19, "font-weight": 800, fill: COR.titulo, "text-anchor": "middle", opacity: 0 });
        pecas.push({ r: r, t: t, gi: gi });
      }
    });
    var chaves = [], ini = 0;
    o.pesos.forEach(function (p, gi) {
      var x1 = X0 + ini * lp + 4, x2 = X0 + (ini + p) * lp - 4, g = el("g", { opacity: 0 }, svg);
      el("path", { d: "M" + x1 + " " + (Y + AL + 14) + " V" + (Y + AL + 28) + " H" + x2 + " V" + (Y + AL + 14), fill: "none", stroke: COR.titulo, "stroke-width": 3 }, g);
      var rot = (o.nomes[gi] || "") + " = " + p + " · " + fmt(k, o.cas) + " = " + fmt(p * k, o.cas);
      var longo = rot.length * 14 > (x2 - x1) + 30;
      txt(g, (x1 + x2) / 2, Y + AL + 66, longo ? (o.nomes[gi] || "") + " = " + fmt(p * k, o.cas) : rot, { "font-size": 26, "font-weight": 800, fill: COR.titulo, "text-anchor": "middle" });
      if (o.inv) txt(g, (x1 + x2) / 2, Y + AL + 102, "(" + (o.rotInv || "faltou") + " " + o.inv[gi] + ")", { "font-size": 22, "font-weight": 700, fill: COR.cinza, "text-anchor": "middle" });
      chaves.push(g); ini += p;
    });
    var nota = txt(svg, W / 2, H - 10, "", { "font-size": 26, "font-weight": 800, fill: COR.ouro, "text-anchor": "middle" });
    function poe(s) { /* s: 0 a 1 corta; 1 a 2 mostra k; 2 a 3 pinta os grupos */
      var corta = s * N;
      pecas.forEach(function (pc, i) {
        var visivel = s >= 1 || i < corta;
        pc.r.setAttribute("stroke", visivel ? COR.titulo : COR.lilas);
        pc.t.setAttribute("opacity", s >= 1 ? lim(s - 1) : 0);
        var pinta = s >= 2 && pc.gi < (s - 2) * o.pesos.length + 1e-6;
        pc.r.setAttribute("fill", pinta ? cores[pc.gi % cores.length] : COR.clara);
        pc.t.setAttribute("fill", pinta && pc.gi % cores.length !== 2 ? "#fff" : COR.titulo);
      });
      chaves.forEach(function (g, gi) { g.setAttribute("opacity", s >= 2 && gi < (s - 2) * o.pesos.length + 1e-6 ? 1 : 0); });
      nota.textContent = s >= 1 ? N + " partes iguais de " + fmt(k, o.cas) + " " + o.unid : "";
    }
    return { poe: poe, ng: o.pesos.length, inicial: function () { poe(0); }, fim: function () { poe(3); } };
  }, function (e) {
    /* corta em 2,5 s, mostra o valor de cada parte e pinta um grupo por segundo */
    laco(e, function (t) {
      var u = Math.max(0, t - .5), fimG = 4 + e.ng * 1.2;
      if (u < 2.5) e.poe(u / 2.5);
      else if (u < 4) e.poe(1 + (u - 2.5) / 1.5);
      else if (u < fimG) e.poe(2 + Math.floor((u - 4) / 1.2 + 1) / e.ng);
      else { e.poe(3); return false; }
    });
  });

  /* =====================================================================
     6. rz-carrinho: d = 2t; os pontos da tabela marcam uma reta que passa pela origem
     ===================================================================== */
  registra("rz-carrinho", function (box) {
    var W = 860, H = 560, svg = svgBox(box, W, H);
    /* trilho: 30 m em 720 px */
    var TX = 70, TL = 720, ty = 70;
    el("line", { x1: TX, y1: ty + 26, x2: TX + TL, y2: ty + 26, stroke: COR.eixo, "stroke-width": 4, "stroke-linecap": "round" }, svg);
    [0, 10, 20, 30].forEach(function (m) {
      el("line", { x1: TX + m / 30 * TL, y1: ty + 20, x2: TX + m / 30 * TL, y2: ty + 34, stroke: COR.eixo, "stroke-width": 3 }, svg);
      txt(svg, TX + m / 30 * TL, ty + 60, m + " m", { "font-size": 20, "font-weight": 700, fill: COR.cinza, "text-anchor": "middle" });
    });
    var car = el("g", {}, svg);
    el("rect", { x: -34, y: -22, width: 62, height: 30, rx: 9, fill: COR.d }, car);
    el("circle", { cx: -20, cy: 12, r: 9, fill: COR.carvao }, car); el("circle", { cx: 14, cy: 12, r: 9, fill: COR.carvao }, car);
    var rel = txt(svg, W - 10, 30, "", { "font-size": 28, "font-weight": 800, fill: COR.titulo, "text-anchor": "end" });
    /* gráfico d × t */
    var GX = 90, GY = 520, sx = 640 / 16, sy = 330 / 32;
    function X(t) { return GX + t * sx; } function Y(d) { return GY - d * sy; }
    for (var gx = 5; gx <= 15; gx += 5) el("line", { x1: X(gx), y1: Y(0), x2: X(gx), y2: Y(32), stroke: COR.grade, "stroke-width": 2 }, svg);
    for (var gy = 10; gy <= 30; gy += 10) el("line", { x1: X(0), y1: Y(gy), x2: X(16), y2: Y(gy), stroke: COR.grade, "stroke-width": 2 }, svg);
    el("path", { d: "M" + X(0) + " " + Y(33) + " V" + Y(0) + " H" + X(16.6), fill: "none", stroke: COR.eixo, "stroke-width": 4, "stroke-linecap": "round" }, svg);
    txt(svg, X(0) - 14, Y(33) + 8, "d (m)", { "font-size": 22, "font-weight": 800, fill: COR.cinza, "text-anchor": "end" });
    txt(svg, X(16.6), Y(0) + 34, "t (s)", { "font-size": 22, "font-weight": 800, fill: COR.cinza, "text-anchor": "end" });
    [5, 10, 15].forEach(function (v) { txt(svg, X(v), Y(0) + 30, String(v), { "font-size": 20, "font-weight": 700, fill: COR.cinza, "text-anchor": "middle" }); });
    [10, 20, 30].forEach(function (v) { txt(svg, X(0) - 12, Y(v) + 7, String(v), { "font-size": 20, "font-weight": 700, fill: COR.cinza, "text-anchor": "end" }); });
    var reta = el("line", { x1: X(0), y1: Y(0), x2: X(16), y2: Y(32), stroke: COR.forte, "stroke-width": 5, "stroke-linecap": "round", opacity: 0 }, svg);
    var orig = el("circle", { cx: X(0), cy: Y(0), r: 9, fill: COR.amarelo, stroke: COR.carvao, "stroke-width": 2, opacity: 0 }, svg);
    var tab = [2, 3, 5, 10, 15], pts = tab.map(function (t) {
      return el("circle", { cx: X(t), cy: Y(2 * t), r: 10, fill: "#fff", stroke: COR.forte, "stroke-width": 4, opacity: 0 }, svg);
    });
    var lei = txt(svg, X(16), Y(32) - 2, "d = 2t", { "font-size": 30, "font-weight": 800, fill: COR.forte, "text-anchor": "end", opacity: 0 });
    function poe(t, retaOp) {
      car.setAttribute("transform", "translate(" + (TX + Math.min(30, 2 * t) / 30 * TL).toFixed(1) + " " + ty + ")");
      rel.textContent = "t = " + fmt(t, 1) + " s · d = " + fmt(2 * t, 1) + " m";
      pts.forEach(function (p, i) { p.setAttribute("opacity", t >= tab[i] - 1e-6 ? 1 : 0); });
      reta.setAttribute("opacity", retaOp); orig.setAttribute("opacity", retaOp); lei.setAttribute("opacity", retaOp);
    }
    return { poe: poe, inicial: function () { poe(0, 0); }, fim: function () { poe(15, 1); } };
  }, function (e) {
    var CICLO = 13;
    laco(e, function (t) {
      var u = t % CICLO;
      if (u < .6) e.poe(0, 0);
      else if (u < 8.1) e.poe(15 * (u - .6) / 7.5, 0);
      else e.poe(15, lim((u - 8.3) / 1));
    });
  });

  /* =====================================================================
     7. rz-inversa: n · t = 24 (operários e dias); o retângulo muda de forma, a área fica
     ===================================================================== */
  registra("rz-inversa", function (box) {
    var W = 760, H = 500, svg = svgBox(box, W, H), X0 = 90, Y0 = 430, KX = 68, KY = 28;
    function px(n) { return X0 + n * KX; } function py(t) { return Y0 - t * KY; }
    var ret = el("rect", { x: X0, y: py(12), width: 2 * KX, height: 12 * KY, fill: COR.clara, stroke: COR.d, "stroke-width": 3, rx: 4 }, svg);
    el("path", { d: "M" + X0 + " " + (Y0 + 2) + " V30 M" + (X0 - 2) + " " + Y0 + " H" + (W - 20), stroke: COR.eixo, "stroke-width": 4, fill: "none", "stroke-linecap": "round" }, svg);
    txt(svg, X0 - 18, 40, "t (dias)", { "text-anchor": "end", "font-size": 24, "font-weight": 800, fill: COR.cinza });
    txt(svg, W - 10, Y0 + 70, "n (operários)", { "text-anchor": "end", "font-size": 24, "font-weight": 800, fill: COR.cinza });
    [2, 3, 4, 8].forEach(function (n) {
      el("line", { x1: px(n), y1: Y0 - 8, x2: px(n), y2: Y0 + 8, stroke: COR.eixo, "stroke-width": 3 }, svg);
      txt(svg, px(n), Y0 + 36, String(n), { "text-anchor": "middle", "font-size": 24, "font-weight": 700, fill: COR.cinza });
    });
    [3, 6, 8, 12].forEach(function (t) {
      el("line", { x1: X0 - 8, y1: py(t), x2: X0 + 8, y2: py(t), stroke: COR.eixo, "stroke-width": 3 }, svg);
      txt(svg, X0 - 16, py(t) + 8, String(t), { "text-anchor": "end", "font-size": 24, "font-weight": 700, fill: COR.cinza });
    });
    var d = "";
    for (var n = 1.75; n <= 9.6; n += .05) d += (d ? " L" : "M") + px(n).toFixed(1) + " " + py(24 / n).toFixed(1);
    el("path", { d: d, fill: "none", stroke: COR.forte, "stroke-width": 5, "stroke-linecap": "round" }, svg);
    [[2, 12], [3, 8], [4, 6], [8, 3]].forEach(function (p) { el("circle", { cx: px(p[0]), cy: py(p[1]), r: 9, fill: "#fff", stroke: COR.forte, "stroke-width": 4 }, svg); });
    var bola = el("circle", { cx: px(2), cy: py(12), r: 13, fill: COR.amarelo, stroke: "#fff", "stroke-width": 4 }, svg);
    var area = txt(svg, W - 20, 70, "", { "text-anchor": "end", "font-size": 30, "font-weight": 800, fill: COR.titulo });
    var dentro = txt(svg, X0 + 16, Y0 - 18, "", { "font-size": 24, "font-weight": 800, fill: COR.titulo });
    function poe(n, andando) {
      var t = 24 / n;
      ret.setAttribute("width", (n * KX).toFixed(1)); ret.setAttribute("y", py(t).toFixed(1)); ret.setAttribute("height", (t * KY).toFixed(1));
      bola.setAttribute("cx", px(n).toFixed(1)); bola.setAttribute("cy", py(t).toFixed(1));
      area.textContent = andando ? "n · t = 24" : fmt(n, 0) + " · " + fmt(t, 0) + " = 24 operários-dia";
      dentro.textContent = n >= 2.5 ? "área = 24" : "";
    }
    return { poe: poe, inicial: function () { poe(2); }, fim: function () { poe(4); } };
  }, function (e) {
    var paradas = [2, 3, 4, 8, 2], PARA = 2.4, ANDA = 2.8, CICLO = 4 * (PARA + ANDA);
    laco(e, function (s) {
      var c = s % CICLO, k = Math.floor(c / (PARA + ANDA)), r = c - k * (PARA + ANDA), a = paradas[k], b = paradas[k + 1];
      if (r < PARA) { e.poe(a); return; }
      e.poe(a * Math.pow(b / a, ease((r - PARA) / ANDA)), true);
    });
  });

  /* =====================================================================
     8. rz-corrida: o mesmo trajeto a 80 e a 90 km/h (2,7 h e 2,4 h)
     ===================================================================== */
  registra("rz-corrida", function (box) {
    var W = 820, H = 360, svg = svgBox(box, W, H), X0 = 60, XL = 720, TOTAL = 216;
    var trens = [{ v: 90, y: 110, cor: COR.d }, { v: 80, y: 250, cor: "#8C7BEA" }];
    var rel = txt(svg, W, 30, "", { "font-size": 30, "font-weight": 800, fill: COR.titulo, "text-anchor": "end" });
    trens.forEach(function (T) {
      el("line", { x1: X0, y1: T.y + 22, x2: X0 + XL, y2: T.y + 22, stroke: COR.eixo, "stroke-width": 4, "stroke-dasharray": "18 10" }, svg);
      el("rect", { x: X0 + XL - 6, y: T.y - 40, width: 10, height: 66, rx: 4, fill: COR.titulo }, svg);
      T.g = el("g", {}, svg);
      el("path", { d: "M-70 -22 H10 Q34 -22 34 0 V14 H-70 Z", fill: T.cor }, T.g);
      el("rect", { x: -58, y: -14, width: 22, height: 14, rx: 3, fill: "#fff" }, T.g);
      el("rect", { x: -28, y: -14, width: 22, height: 14, rx: 3, fill: "#fff" }, T.g);
      el("circle", { cx: -50, cy: 18, r: 7, fill: COR.carvao }, T.g); el("circle", { cx: 16, cy: 18, r: 7, fill: COR.carvao }, T.g);
      txt(svg, X0, T.y - 34, T.v + " km/h", { "font-size": 28, "font-weight": 800, fill: COR.titulo });
      T.fim = txt(svg, X0 + XL - 20, T.y - 34, "", { "font-size": 28, "font-weight": 800, fill: COR.ouro, "text-anchor": "end" });
    });
    function poe(h) {
      rel.textContent = "tempo: " + fmt(h, 1) + " h";
      trens.forEach(function (T) {
        var d = Math.min(TOTAL, T.v * h);
        T.g.setAttribute("transform", "translate(" + (X0 + 40 + d / TOTAL * (XL - 80)).toFixed(1) + " " + T.y + ")");
        T.fim.textContent = d >= TOTAL - 1e-6 ? "chegou: " + fmt(TOTAL / T.v, 1) + " h" : "";
      });
    }
    return { poe: poe, inicial: function () { poe(0); }, fim: function () { poe(2.7); } };
  }, function (e) {
    var CICLO = 9;
    laco(e, function (t) {
      var u = t % CICLO;
      e.poe(u < .6 ? 0 : Math.min(2.7, (u - .6) / 1.9));
    });
  });

  /* =====================================================================
     9. rz-produto: retângulo a × b que muda; a grandeza acompanha o produto.
        data-p = {"a":[6,8], "b":[10,12], "la":"largura (m)", "lb":"espessura (cm)", "g":[30,48], "lg":"t", "ex":40, "ey":22}
     ===================================================================== */
  registra("rz-produto", function (box) {
    var o = dado(box, "data-p", { a: [6, 8], b: [10, 12], la: "a", lb: "b", g: [30, 48], lg: "", ex: 40, ey: 22 });
    var W = 760, H = 420, svg = svgBox(box, W, H), X0 = 120, Y0 = 370;
    var grade = el("g", {}, svg);
    var ret = el("rect", { x: X0, y: Y0, width: 0, height: 0, fill: COR.clara, stroke: COR.d, "stroke-width": 4, rx: 4 }, svg);
    var ta = txt(svg, 0, Y0 + 40, "", { "font-size": 26, "font-weight": 800, fill: COR.titulo, "text-anchor": "middle" });
    var tb = txt(svg, X0 - 16, 0, "", { "font-size": 26, "font-weight": 800, fill: COR.titulo, "text-anchor": "end" });
    var tg = txt(svg, 0, 0, "", { "font-size": 40, "font-weight": 800, fill: COR.forte, "text-anchor": "middle" });
    var tp = txt(svg, W - 10, 40, "", { "font-size": 30, "font-weight": 800, fill: COR.ouro, "text-anchor": "end" });
    function poe(u) {
      var a = o.a[0] + (o.a[1] - o.a[0]) * u, b = o.b[0] + (o.b[1] - o.b[0]) * u, w = a * o.ex, h = b * o.ey;
      ret.setAttribute("y", (Y0 - h).toFixed(1)); ret.setAttribute("width", w.toFixed(1)); ret.setAttribute("height", h.toFixed(1));
      grade.innerHTML = "";
      for (var i = 1; i < Math.ceil(a - 1e-6); i++) el("line", { x1: X0 + i * o.ex, y1: Y0 - h, x2: X0 + i * o.ex, y2: Y0, stroke: COR.lilas, "stroke-width": 2 }, grade);
      for (var j = 1; j < Math.ceil(b - 1e-6); j++) el("line", { x1: X0, y1: Y0 - j * o.ey, x2: X0 + w, y2: Y0 - j * o.ey, stroke: COR.lilas, "stroke-width": 2 }, grade);
      ta.setAttribute("x", (X0 + w / 2).toFixed(1)); ta.textContent = fmt(a, 1) + " · " + o.la;
      tb.setAttribute("y", (Y0 - h / 2 + 9).toFixed(1)); tb.textContent = fmt(b, 1);
      tg.setAttribute("x", (X0 + w / 2).toFixed(1)); tg.setAttribute("y", (Y0 - h / 2 + 14).toFixed(1));
      var g = o.g[0] * (a * b) / (o.a[0] * o.b[0]);
      tg.textContent = fmt(g, 1) + " " + o.lg;
      tp.textContent = fmt(a, 1) + " · " + fmt(b, 1) + " = " + fmt(a * b, 1);
    }
    return { poe: poe, inicial: function () { poe(0); }, fim: function () { poe(1); } };
  }, function (e) {
    var CICLO = 12;
    laco(e, function (t) {
      var u = t % CICLO;
      if (u < 2) e.poe(0);
      else if (u < 5.5) e.poe(ease((u - 2) / 3.5));
      else if (u < 9) e.poe(1);
      else e.poe(1 - ease((u - 9) / 3));
    });
  });

  /* o script vem depois do palco: as figuras já existem e são montadas antes do motor */
  document.querySelectorAll("[data-anima^='rz-']").forEach(function (b) { var a = A[b.dataset.anima]; if (a) a.inicia(b); });
})();
