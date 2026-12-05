/* Animações das partes de Dinâmica (Física, PISM I): Leis de Newton, Atrito e Força elástica.
   Todas começam por "din-". Formato do motor: window.QuarksAnimacoes[nome] = {inicia, roda, zera}.
   Cores das forças (iguais em todas as figuras do capítulo): peso roxo, normal verde-azulado, tração amarelo-escuro,
   força aplicada carvão, atrito vermelho e força elástica verde-azulado escuro. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { P: "#6551D1", N: "#0F8B8D", T: "#C99700", F: "#292B2C", at: "#D64545", el: "#0B6B6D", txt: "#3F2FA0", cinza: "#5E5A70" };

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function reduz() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function fmt(n, casas) { return n.toFixed(casas || 0).replace(".", ","); }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }

  /* Seta que pode mudar de lugar e de tamanho a cada quadro. */
  function seta(pai, cor, larg) {
    larg = larg || 7;
    var g = el("g", {}, pai);
    var l = el("line", { stroke: cor, "stroke-width": larg, "stroke-linecap": "round" }, g);
    var p = el("path", { fill: cor }, g);
    var rot = null;
    return {
      g: g,
      poe: function (x1, y1, x2, y2) {
        var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy);
        if (L < 4) { g.setAttribute("display", "none"); return; }
        g.setAttribute("display", "inline");
        var c = dx / L, s = dy / L, h = Math.min(22, L * 0.6);
        l.setAttribute("x1", x1); l.setAttribute("y1", y1);
        l.setAttribute("x2", x2 - h * 0.8 * c); l.setAttribute("y2", y2 - h * 0.8 * s);
        p.setAttribute("d", "M" + x2 + " " + y2 + " L" + (x2 - h * c + h * 0.5 * s) + " " + (y2 - h * s - h * 0.5 * c) + " L" + (x2 - h * c - h * 0.5 * s) + " " + (y2 - h * s + h * 0.5 * c) + " Z");
      },
      rotulo: function (s, x, y, at) {
        if (!rot) rot = txt(g, 0, 0, "", Object.assign({ "font-size": 28, "font-weight": 800, fill: cor }, at || {}));
        rot.setAttribute("x", x); rot.setAttribute("y", y); rot.textContent = s;
      }
    };
  }

  /* desenha(estado, t) com t em segundos de tela; PAUSA > 0 recomeça depois de parar um pouco no fim. */
  function anima(monta, desenha, DUR, PAUSA) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, DUR); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var t = (agora - t0) / 1000;
          if (PAUSA && t > DUR + PAUSA) { t0 = agora; t = 0; e = box._estado = monta(box); }
          desenha(e, Math.min(DUR, t));
          if (PAUSA || t < DUR) requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 0); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0); }
    };
  }

  function pessoa(pai, cor) {
    var g = el("g", {}, pai);
    el("circle", { cx: 0, cy: -118, r: 17, fill: cor }, g);
    el("rect", { x: -16, y: -98, width: 32, height: 56, rx: 14, fill: cor }, g);
    el("rect", { x: -14, y: -50, width: 11, height: 50, rx: 5, fill: cor }, g);
    el("rect", { x: 3, y: -50, width: 11, height: 50, rx: 5, fill: cor }, g);
    return g;
  }
  function bloco(pai, w, h, cor, rotulo, fs) {
    var g = el("g", {}, pai);
    el("rect", { x: -w / 2, y: -h, width: w, height: h, rx: 14, fill: cor }, g);
    if (rotulo) txt(g, 0, -h / 2 + 10, rotulo, { "text-anchor": "middle", "font-size": fs || 28, "font-weight": 800, fill: "#fff" });
    return g;
  }
  function chao(pai, x1, x2, y) {
    el("line", { x1: x1, y1: y, x2: x2, y2: y, stroke: "#292B2C", "stroke-width": 5, "stroke-linecap": "round" }, pai);
  }
  function eixos(pai, x0, y0, w, h, nomeX, nomeY) {
    el("path", { d: "M" + x0 + " " + (y0 - h - 20) + " L" + x0 + " " + y0 + " L" + (x0 + w + 20) + " " + y0, fill: "none", stroke: "#292B2C", "stroke-width": 4, "stroke-linecap": "round" }, pai);
    el("path", { d: "M" + (x0 - 9) + " " + (y0 - h - 6) + " L" + x0 + " " + (y0 - h - 24) + " L" + (x0 + 9) + " " + (y0 - h - 6) + " M" + (x0 + w + 6) + " " + (y0 - 9) + " L" + (x0 + w + 24) + " " + y0 + " L" + (x0 + w + 6) + " " + (y0 + 9), fill: "none", stroke: "#292B2C", "stroke-width": 4, "stroke-linecap": "round", "stroke-linejoin": "round" }, pai);
    txt(pai, x0 + 16, y0 - h - 12, nomeY, { "font-size": 26, "font-weight": 800, fill: "#292B2C" });
    txt(pai, x0 + w + 30, y0 + 34, nomeX, { "text-anchor": "end", "font-size": 26, "font-weight": 800, fill: "#292B2C" });
  }

  /* 1. Inércia: o ônibus freia e a passageira, solta, continua com a velocidade que tinha até encostar no banco da frente. */
  window.QuarksAnimacoes["din-inercia"] = (function () {
    var V = 300, T1 = 1.6, TF = 1.4, DUR = 4.4; // px/s; freia de T1 a T1+TF
    var X0 = 20, W = 560, PX0 = 200, FRENTE = 470;
    function xOnibus(t) {
      if (t <= T1) return X0 + V * t;
      var u = Math.min(t - T1, TF);
      return X0 + V * T1 + V * u - V / (2 * TF) * u * u;
    }
    function monta(box) {
      var svg = svgBase(box, 1760, 420);
      chao(svg, 0, 1760, 380);
      var faixas = el("g", {}, svg);
      for (var i = 0; i < 11; i++) el("rect", { x: i * 160 + 20, y: 396, width: 80, height: 8, rx: 4, fill: "#C9C1EC" }, faixas);
      var bus = el("g", {}, svg);
      el("rect", { x: 0, y: 70, width: W, height: 270, rx: 34, fill: "#E0F4F4", stroke: "#0F8B8D", "stroke-width": 6 }, bus);
      for (i = 0; i < 4; i++) el("rect", { x: 40 + i * 125, y: 100, width: 100, height: 80, rx: 14, fill: "#fff", stroke: "#7CC4C5", "stroke-width": 3 }, bus);
      el("rect", { x: FRENTE + 8, y: 200, width: 18, height: 130, rx: 8, fill: "#0B6B6D" }, bus);
      txt(bus, FRENTE + 17, 196, "banco", { "text-anchor": "middle", "font-size": 22, "font-weight": 700, fill: "#0B6B6D" });
      el("circle", { cx: 110, cy: 350, r: 30, fill: "#292B2C" }, bus); el("circle", { cx: W - 110, cy: 350, r: 30, fill: "#292B2C" }, bus);
      el("circle", { cx: 110, cy: 350, r: 11, fill: "#fff" }, bus); el("circle", { cx: W - 110, cy: 350, r: 11, fill: "#fff" }, bus);
      var gente = pessoa(svg, "#6551D1");
      var vOn = seta(svg, "#0B6B6D"), vPa = seta(svg, "#6551D1");
      var aviso = txt(svg, 1740, 46, "", { "text-anchor": "end", "font-size": 34, "font-weight": 800, fill: COR.txt });
      return { faixas: faixas, bus: bus, gente: gente, vOn: vOn, vPa: vPa, aviso: aviso };
    }
    function desenha(e, t) {
      var xb = xOnibus(t);
      e.bus.setAttribute("transform", "translate(" + xb + " 0)");
      var xp = X0 + PX0 + V * t; // ela continua a V
      var limite = xb + FRENTE - 20;
      var encostou = xp >= limite;
      if (encostou) xp = limite;
      e.gente.setAttribute("transform", "translate(" + xp + " 334)");
      var vb = t <= T1 ? V : Math.max(0, V - V / TF * (t - T1));
      e.vOn.poe(xb + W + 20, 150, xb + W + 20 + vb * 0.45, 150);
      e.vPa.poe(xp - 20, 160, xp - 20 + (encostou ? vb : V) * 0.45, 160);
      e.aviso.textContent = t < T1 ? "Os dois andam juntos" : (encostou ? "Só o banco a fez parar" : "O ônibus freia; ela continua");
    }
    return anima(monta, desenha, DUR, 2);
  })();

  /* 2. Segunda lei: a mesma força puxa o carrinho vazio (m) e o cheio (2m); o vazio ganha velocidade duas vezes mais depressa. */
  window.QuarksAnimacoes["din-fma"] = (function () {
    var A = 190, DUR = 3.5, X0 = 140; // px/s² do vazio
    function carrinho(pai, cheio) {
      var g = el("g", {}, pai);
      el("path", { d: "M-80 -110 L80 -110 L66 -30 L-66 -30 Z", fill: "#fff", stroke: "#0F8B8D", "stroke-width": 6, "stroke-linejoin": "round" }, g);
      if (cheio) for (var i = 0; i < 4; i++) el("rect", { x: -66 + i * 34, y: -150 + (i % 2) * 14, width: 30, height: 40 + (i % 2) * -14, rx: 6, fill: ["#FFD10C", "#8C7BEA", "#0F8B8D", "#F4A3C0"][i] }, g);
      el("circle", { cx: -46, cy: -14, r: 14, fill: "#292B2C" }, g); el("circle", { cx: 46, cy: -14, r: 14, fill: "#292B2C" }, g);
      return g;
    }
    function monta(box) {
      var svg = svgBase(box, 1760, 470);
      var linhas = [{ y: 190, a: A, cheio: false, nome: "vazio: massa m" }, { y: 430, a: A / 2, cheio: true, nome: "cheio: massa 2m" }];
      linhas.forEach(function (L) {
        chao(svg, 40, 1740, L.y);
        txt(svg, 40, L.y - 150, L.nome, { "font-size": 30, "font-weight": 800, fill: "#0B6B6D" });
        L.marcas = el("g", {}, svg);
        L.c = carrinho(svg, L.cheio);
        L.f = seta(svg, COR.F, 8);
        L.feitas = 0;
      });
      var rel = txt(svg, 1740, 40, "", { "text-anchor": "end", "font-size": 34, "font-weight": 800, fill: COR.txt, style: "font-variant-numeric:tabular-nums" });
      return { linhas: linhas, rel: rel };
    }
    function desenha(e, t) {
      e.linhas.forEach(function (L) {
        var x = X0 + L.a * t * t / 2;
        while (L.feitas <= Math.floor(t + 1e-6)) {
          var xm = X0 + L.a * L.feitas * L.feitas / 2;
          el("line", { x1: xm, y1: L.y - 12, x2: xm, y2: L.y + 12, stroke: "#0F8B8D", "stroke-width": 4 }, L.marcas);
          if (L.feitas) txt(L.marcas, xm, L.y + 40, L.feitas + " s", { "text-anchor": "middle", "font-size": 22, "font-weight": 700, fill: COR.cinza });
          L.feitas++;
        }
        L.c.setAttribute("transform", "translate(" + x + " " + L.y + ")");
        L.f.poe(x + 84, L.y - 70, x + 84 + 130, L.y - 70);
        L.f.rotulo("F", x + 140, L.y - 86);
      });
      e.rel.textContent = "t = " + fmt(Math.floor(t + 1e-6)) + " s";
    }
    return anima(monta, desenha, DUR, 2.5);
  })();

  /* 3. Ação e reação: dois patinadores se empurram. As forças têm o mesmo módulo; o mais leve ganha mais velocidade. */
  window.QuarksAnimacoes["din-patins"] = (function () {
    var EMP = 0.9, DUR = 4.6, XC = 880, VL = 240, VP = 120; // o leve tem metade da massa
    function patinador(pai, cor, esc) {
      var g = el("g", {}, pai);
      var s = el("g", { transform: "scale(" + esc + ")" }, g);
      el("circle", { cx: 0, cy: -150, r: 22, fill: cor }, s);
      el("rect", { x: -22, y: -124, width: 44, height: 72, rx: 18, fill: cor }, s);
      el("rect", { x: -18, y: -58, width: 14, height: 50, rx: 6, fill: cor }, s);
      el("rect", { x: 4, y: -58, width: 14, height: 50, rx: 6, fill: cor }, s);
      el("rect", { x: -30, y: -8, width: 60, height: 8, rx: 4, fill: "#292B2C" }, s);
      return g;
    }
    function monta(box) {
      var svg = svgBase(box, 1760, 400);
      el("rect", { x: 0, y: 330, width: 1760, height: 50, rx: 20, fill: "#E8F6F7" }, svg);
      txt(svg, 20, 368, "gelo liso", { "font-size": 24, "font-weight": 700, fill: "#5E8E90" });
      var pes = patinador(svg, "#6551D1", 1.25), lev = patinador(svg, "#0F8B8D", 0.95);
      var mPes = txt(svg, 0, 0, "massa maior", { "text-anchor": "middle", "font-size": 26, "font-weight": 800, fill: "#6551D1" });
      var mLev = txt(svg, 0, 0, "massa menor", { "text-anchor": "middle", "font-size": 26, "font-weight": 800, fill: "#0B6B6D" });
      var f1 = seta(svg, COR.F, 8), f2 = seta(svg, COR.F, 8);
      var aviso = txt(svg, 1740, 40, "", { "text-anchor": "end", "font-size": 34, "font-weight": 800, fill: COR.txt });
      return { pes: pes, lev: lev, mPes: mPes, mLev: mLev, f1: f1, f2: f2, aviso: aviso };
    }
    function desenha(e, t) {
      var u = Math.max(0, t - EMP);
      var xp = XC - 70 - VP * u, xl = XC + 60 + VL * u;
      e.pes.setAttribute("transform", "translate(" + xp + " 330)");
      e.lev.setAttribute("transform", "translate(" + xl + " 330)");
      e.mPes.setAttribute("x", xp); e.mPes.setAttribute("y", 110);
      e.mLev.setAttribute("x", xl); e.mLev.setAttribute("y", 150);
      if (t < EMP) {
        e.f1.poe(XC - 10, 230, XC - 150, 230); e.f1.rotulo("F", XC - 100, 210);
        e.f2.poe(XC + 10, 260, XC + 150, 260); e.f2.rotulo("F", XC + 90, 300);
        e.aviso.textContent = "Empurrão: forças iguais e opostas";
      } else {
        e.f1.poe(0, 0, 0, 0); e.f2.poe(0, 0, 0, 0);
        e.aviso.textContent = "O mais leve sai mais depressa";
      }
    }
    return anima(monta, desenha, DUR, 2);
  })();

  /* 4. Blocos ligados: F = 30 N puxa A (4 kg), que puxa B (2 kg) pelo fio. Os dois aceleram juntos a 5 m/s²; T = 10 N. */
  window.QuarksAnimacoes["din-blocos"] = (function () {
    var A = 56, DUR = 3.6, X0 = 160, ESC = 7; // px/s² na tela; 7 px por newton nas setas
    function monta(box) {
      var svg = svgBase(box, 1760, 330);
      chao(svg, 20, 1740, 290);
      var g = el("g", {}, svg);
      var fio = el("line", { x1: 0, y1: 240, x2: 120, y2: 240, stroke: "#292B2C", "stroke-width": 5 }, g);
      var bB = bloco(g, 150, 120, "#8C7BEA", "B · 2 kg");
      var bA = bloco(g, 200, 150, "#6551D1", "A · 4 kg");
      var sF = seta(svg, COR.F, 8), sTA = seta(svg, COR.T, 8), sTB = seta(svg, COR.T, 8);
      var rel = txt(svg, 1740, 40, "", { "text-anchor": "end", "font-size": 32, "font-weight": 800, fill: COR.txt });
      return { fio: fio, bA: bA, bB: bB, sF: sF, sTA: sTA, sTB: sTB, rel: rel };
    }
    function desenha(e, t) {
      var x = X0 + A * t * t / 2; // centro de B
      var xA = x + 75 + 260 + 100;
      e.bB.setAttribute("transform", "translate(" + x + " 290)");
      e.bA.setAttribute("transform", "translate(" + xA + " 290)");
      e.fio.setAttribute("x1", x + 75); e.fio.setAttribute("x2", xA - 100);
      e.sF.poe(xA + 100, 215, xA + 100 + 30 * ESC, 215); e.sF.rotulo("F = 30 N", xA + 110, 190);
      e.sTA.poe(xA - 100, 200, xA - 100 - 10 * ESC, 200); e.sTA.rotulo("T = 10 N", xA - 210, 180);
      e.sTB.poe(x + 75, 200, x + 75 + 10 * ESC, 200); e.sTB.rotulo("T = 10 N", x + 80, 180);
      e.rel.textContent = "a = 5 m/s² nos dois";
    }
    return anima(monta, desenha, DUR, 2);
  })();

  /* 5. Elevador: Lúcia (60 kg) na balança. Parado, sobe acelerando (a = 2 m/s² para cima), sobe com v constante,
     sobe freando (a = 2 m/s² para baixo) e para. A balança marca a normal: 600, 720, 600, 480, 600 N. */
  window.QuarksAnimacoes["din-elevador"] = (function () {
    var fases = [
      { d: 1.2, a: 0, nome: "parado", N: 600 },
      { d: 2.0, a: 1, nome: "sobe acelerando", N: 720 },
      { d: 1.6, a: 0, nome: "sobe com v constante", N: 600 },
      { d: 2.0, a: -1, nome: "sobe freando", N: 480 },
      { d: 1.2, a: 0, nome: "parado", N: 600 }
    ];
    var DUR = 0; fases.forEach(function (f) { DUR += f.d; });
    var AP = 26, POÇO_Y0 = 560, ESC = 0.18; // px/s² na tela; base do elevador quando parado; px por newton
    function estadoEm(t) {
      var y = 0, v = 0, tt = t;
      for (var i = 0; i < fases.length; i++) {
        var f = fases[i], u = Math.min(tt, f.d);
        y += v * u + f.a * AP * u * u / 2; v += f.a * AP * u;
        if (tt <= f.d) return { y: y, f: f };
        tt -= f.d;
      }
      return { y: y, f: fases[fases.length - 1] };
    }
    function monta(box) {
      var svg = svgBase(box, 820, 600);
      el("rect", { x: 40, y: 0, width: 330, height: 600, rx: 16, fill: "#F3F1FB" }, svg);
      el("line", { x1: 205, y1: 0, x2: 205, y2: 600, stroke: "#C9C1EC", "stroke-width": 3, "stroke-dasharray": "10 10" }, svg);
      var cab = el("g", {}, svg);
      var cabo = el("line", { x1: 205, y1: 0, x2: 205, y2: 0, stroke: "#292B2C", "stroke-width": 5 }, svg);
      el("rect", { x: 70, y: -300, width: 270, height: 300, rx: 18, fill: "#fff", stroke: "#0F8B8D", "stroke-width": 6 }, cab);
      el("rect", { x: 150, y: -34, width: 110, height: 22, rx: 8, fill: "#8C7BEA" }, cab);
      var gente = pessoa(cab, "#6551D1"); gente.setAttribute("transform", "translate(205 -34)");
      var sN = seta(cab, COR.N, 7), sP = seta(cab, COR.P, 7);
      var sA = seta(svg, "#E0A800", 9);
      var painel = el("g", {}, svg);
      el("rect", { x: 430, y: 150, width: 370, height: 210, rx: 26, fill: "#fff", stroke: "#DCD6F3", "stroke-width": 3 }, painel);
      txt(painel, 615, 196, "balança", { "text-anchor": "middle", "font-size": 26, "font-weight": 800, fill: "#5E5A70" });
      var leitura = txt(painel, 615, 270, "", { "text-anchor": "middle", "font-size": 64, "font-weight": 800, fill: COR.txt, style: "font-variant-numeric:tabular-nums" });
      var fase = txt(painel, 615, 330, "", { "text-anchor": "middle", "font-size": 28, "font-weight": 800, fill: "#0B6B6D" });
      var aTxt = txt(svg, 615, 430, "", { "text-anchor": "middle", "font-size": 28, "font-weight": 800, fill: "#8A6A00" });
      return { cab: cab, cabo: cabo, sN: sN, sP: sP, sA: sA, leitura: leitura, fase: fase, aTxt: aTxt };
    }
    function desenha(e, t) {
      var s = estadoEm(t), base = POÇO_Y0 - s.y;
      e.cab.setAttribute("transform", "translate(0 " + base + ")");
      e.cabo.setAttribute("y2", base - 300);
      e.sP.poe(160, -110, 160, -110 + 600 * ESC); e.sP.rotulo("P", 118, -10);
      e.sN.poe(250, -40, 250, -40 - s.f.N * ESC); e.sN.rotulo("N", 268, -100);
      if (s.f.a) {
        var yA = base - 150;
        e.sA.poe(395, yA + 45 * s.f.a, 395, yA - 45 * s.f.a);
        e.aTxt.textContent = "a = 2 m/s² para " + (s.f.a > 0 ? "cima" : "baixo");
      } else { e.sA.poe(0, 0, 0, 0); e.aTxt.textContent = "a = 0"; }
      e.leitura.textContent = s.f.N + " N";
      e.fase.textContent = s.f.nome;
    }
    return anima(monta, desenha, DUR, 1.5);
  })();

  /* 6. Polia fixa: A (3 kg) desce e B (2 kg) sobe com a = 2 m/s²; a tração vale 24 N dos dois lados. */
  window.QuarksAnimacoes["din-polia"] = (function () {
    var A = 34, DUR = 2.6, ESC = 3.2; // px/s² na tela; px por newton
    var PX = 330, PY = 70, R = 70;
    function monta(box) {
      var svg = svgBase(box, 720, 600);
      el("rect", { x: 180, y: 0, width: 300, height: 14, rx: 6, fill: "#292B2C" }, svg);
      el("line", { x1: PX, y1: 14, x2: PX, y2: PY, stroke: "#292B2C", "stroke-width": 6 }, svg);
      var roda = el("g", {}, svg);
      el("circle", { cx: 0, cy: 0, r: R, fill: "#fff", stroke: "#0F8B8D", "stroke-width": 8 }, roda);
      el("line", { x1: -R + 8, y1: 0, x2: R - 8, y2: 0, stroke: "#7CC4C5", "stroke-width": 4 }, roda);
      el("line", { x1: 0, y1: -R + 8, x2: 0, y2: R - 8, stroke: "#7CC4C5", "stroke-width": 4 }, roda);
      el("circle", { cx: 0, cy: 0, r: 10, fill: "#0F8B8D" }, roda);
      el("path", { d: "M" + (PX - R) + " " + PY + " A" + R + " " + R + " 0 0 1 " + (PX + R) + " " + PY, fill: "none", stroke: "#292B2C", "stroke-width": 5 }, svg);
      var fA = el("line", { x1: PX - R, y1: PY, x2: PX - R, y2: 0, stroke: "#292B2C", "stroke-width": 5 }, svg);
      var fB = el("line", { x1: PX + R, y1: PY, x2: PX + R, y2: 0, stroke: "#292B2C", "stroke-width": 5 }, svg);
      var bA = bloco(svg, 110, 110, "#6551D1", "A · 3 kg", 24), bB = bloco(svg, 96, 90, "#8C7BEA", "B · 2 kg", 22);
      var tA = seta(svg, COR.T, 6), tB = seta(svg, COR.T, 6), pA = seta(svg, COR.P, 6), pB = seta(svg, COR.P, 6);
      var rel = txt(svg, 700, 560, "", { "text-anchor": "end", "font-size": 28, "font-weight": 800, fill: COR.txt });
      return { roda: roda, fA: fA, fB: fB, bA: bA, bB: bB, tA: tA, tB: tB, pA: pA, pB: pB, rel: rel };
    }
    function desenha(e, t) {
      var d = A * t * t / 2;
      var yA = 300 + d, yB = 330 - d; // topo de cada bloco
      e.roda.setAttribute("transform", "translate(" + PX + " " + PY + ") rotate(" + (-d / R * 57.3) + ")");
      e.fA.setAttribute("y2", yA); e.fB.setAttribute("y2", yB);
      e.bA.setAttribute("transform", "translate(" + (PX - R) + " " + (yA + 110) + ")");
      e.bB.setAttribute("transform", "translate(" + (PX + R) + " " + (yB + 90) + ")");
      e.tA.poe(PX - R - 70, yA + 30, PX - R - 70, yA + 30 - 24 * ESC); e.tA.rotulo("T = 24 N", PX - R - 80, yA - 60, { "text-anchor": "end", "font-size": 24 });
      e.pA.poe(PX - R - 70, yA + 80, PX - R - 70, yA + 80 + 30 * ESC); e.pA.rotulo("P = 30 N", PX - R - 80, yA + 160, { "text-anchor": "end", "font-size": 24 });
      e.tB.poe(PX + R + 64, yB + 30, PX + R + 64, yB + 30 - 24 * ESC); e.tB.rotulo("T = 24 N", PX + R + 76, yB - 30, { "font-size": 24 });
      e.pB.poe(PX + R + 64, yB + 70, PX + R + 64, yB + 70 + 20 * ESC); e.pB.rotulo("P = 20 N", PX + R + 76, yB + 130, { "font-size": 24 });
      e.rel.textContent = "a = 2 m/s²";
    }
    return anima(monta, desenha, DUR, 2);
  })();

  /* 7. Atrito: a força aplicada na caixa (20 kg) cresce aos poucos. O atrito estático acompanha até 100 N;
     a caixa escorrega e o atrito cai para o cinético, 80 N. À direita, o gráfico Fat × F nasce junto. */
  window.QuarksAnimacoes["din-atrito"] = (function () {
    var DUR = 6.5, FMAX = 140, ESC = 1.3; // F vai de 0 a 140 N; px por newton nas setas
    var GX0 = 960, GY0 = 520, GPF = 5, GPA = 3.4; // gráfico: 5 px por newton em F, 3,4 px por newton em Fat
    function F(t) { return FMAX * Math.min(1, t / (DUR - 0.8)); }
    function monta(box) {
      var svg = svgBase(box, 1760, 600);
      chao(svg, 10, 820, 470);
      el("g", {}, svg);
      for (var i = 0; i < 20; i++) el("line", { x1: 20 + i * 40, y1: 474, x2: 4 + i * 40, y2: 494, stroke: "#9C93C4", "stroke-width": 3 }, svg);
      var cx = bloco(svg, 170, 130, "#6551D1", "20 kg");
      var sF = seta(svg, COR.F, 8), sAt = seta(svg, COR.at, 8);
      eixos(svg, GX0, GY0, 150 * GPF, 120 * GPA, "F (N)", "Fat (N)");
      var grade = el("g", { stroke: "#E4DEFB", "stroke-width": 2 }, svg);
      [50, 100].forEach(function (f) { el("line", { x1: GX0 + f * GPF, y1: GY0, x2: GX0 + f * GPF, y2: GY0 - 115 * GPA }, grade); });
      [80, 100].forEach(function (f) { el("line", { x1: GX0, y1: GY0 - f * GPA, x2: GX0 + 150 * GPF, y2: GY0 - f * GPA }, grade); });
      [50, 100].forEach(function (f) { txt(svg, GX0 + f * GPF, GY0 + 34, f, { "text-anchor": "middle", "font-size": 24, "font-weight": 700, fill: COR.cinza }); });
      [80, 100].forEach(function (f) { txt(svg, GX0 - 12, GY0 - f * GPA + 8, f, { "text-anchor": "end", "font-size": 24, "font-weight": 700, fill: COR.cinza }); });
      var curva = el("path", { d: "", fill: "none", stroke: COR.at, "stroke-width": 7, "stroke-linecap": "round", "stroke-linejoin": "round" }, svg);
      var ponto = el("circle", { r: 11, fill: "#FFD10C", stroke: "#3F2FA0", "stroke-width": 4 }, svg);
      var estado = txt(svg, 20, 60, "", { "font-size": 34, "font-weight": 800, fill: COR.txt });
      var nums = txt(svg, 20, 108, "", { "font-size": 30, "font-weight": 800, fill: COR.cinza, style: "font-variant-numeric:tabular-nums" });
      return { cx: cx, sF: sF, sAt: sAt, curva: curva, ponto: ponto, estado: estado, nums: nums, desliza: false, x: 0, v: 0, tAnt: 0 };
    }
    function desenha(e, t) {
      var f = F(t), fat;
      if (!e.desliza && f > 100) e.desliza = true;
      fat = e.desliza ? 80 : f;
      if (e.desliza) { var dt = t - e.tAnt, a = (f - 80) / 20 * 9; e.v += a * dt; e.x += e.v * dt; }
      e.tAnt = t;
      var xc = 260 + Math.min(e.x, 380);
      e.cx.setAttribute("transform", "translate(" + xc + " 470)");
      e.sF.poe(xc + 85, 380, xc + 85 + f * ESC, 380); e.sF.rotulo("F", xc + 95 + f * ESC, 372);
      e.sAt.poe(xc - 85, 450, xc - 85 - fat * ESC, 450); e.sAt.rotulo("Fat", xc - 150 - fat * ESC, 442, { "text-anchor": "end" });
      var d = "M" + GX0 + " " + GY0 + " L" + (GX0 + Math.min(f, 100) * GPF) + " " + (GY0 - Math.min(f, 100) * GPA);
      if (e.desliza) d += " L" + (GX0 + 100 * GPF) + " " + (GY0 - 80 * GPA) + " L" + (GX0 + f * GPF) + " " + (GY0 - 80 * GPA);
      e.curva.setAttribute("d", d);
      e.ponto.setAttribute("cx", GX0 + f * GPF); e.ponto.setAttribute("cy", GY0 - fat * GPA);
      e.estado.textContent = e.desliza ? "Escorregou: atrito cinético" : (f > 97 ? "Iminência de movimento" : "Parada: atrito estático");
      e.nums.textContent = "F = " + fmt(f) + " N · Fat = " + fmt(fat) + " N";
    }
    return anima(monta, desenha, DUR, 2);
  })();

  /* 8. Freada com as rodas travadas, a 20 m/s: no seco (a = 8 m/s²) o carro para em 25 m; no molhado (a = 2,5 m/s²), em 80 m. */
  window.QuarksAnimacoes["din-freada"] = (function () {
    var ESC = 0.7, PX = 17, X0 = 140, V0 = 20; // 1 s = 0,7 s de tela; 17 px por metro
    var pistas = [{ y: 150, a: 8, nome: "asfalto seco · μc = 0,80", cor: "#0F8B8D" }, { y: 340, a: 2.5, nome: "asfalto molhado · μc = 0,25", cor: "#6551D1" }];
    var TF = V0 / 2.5, DUR = TF * ESC;
    function carro(pai, cor) {
      var g = el("g", {}, pai);
      el("rect", { x: -96, y: -52, width: 96, height: 34, rx: 14, fill: cor }, g);
      el("path", { d: "M-78 -52 Q-70 -76 -48 -76 L-34 -76 Q-18 -76 -12 -52 Z", fill: cor }, g);
      el("circle", { cx: -74, cy: -16, r: 12, fill: "#292B2C" }, g); el("circle", { cx: -22, cy: -16, r: 12, fill: "#292B2C" }, g);
      return g;
    }
    function monta(box) {
      var svg = svgBase(box, 1760, 400);
      pistas.forEach(function (p) {
        el("line", { x1: X0 - 120, y1: p.y, x2: X0 + 85 * PX, y2: p.y, stroke: "#DCD6F3", "stroke-width": 10, "stroke-linecap": "round" }, svg);
        txt(svg, X0 - 110, p.y - 90, p.nome, { "font-size": 28, "font-weight": 800, fill: p.cor });
        [0, 25, 50, 80].forEach(function (m) {
          el("line", { x1: X0 + m * PX, y1: p.y - 10, x2: X0 + m * PX, y2: p.y + 10, stroke: "#9C93C4", "stroke-width": 3 }, svg);
          txt(svg, X0 + m * PX, p.y + 38, m + " m", { "text-anchor": "middle", "font-size": 22, "font-weight": 700, fill: COR.cinza });
        });
        p.marca = el("path", { d: "", stroke: "#292B2C", "stroke-opacity": ".35", "stroke-width": 6, fill: "none" }, svg);
        p.c = carro(svg, p.cor);
        p.fim = txt(svg, 0, p.y - 92, "", { "text-anchor": "middle", "font-size": 28, "font-weight": 800, fill: COR.txt });
      });
      var rel = txt(svg, 1740, 40, "", { "text-anchor": "end", "font-size": 32, "font-weight": 800, fill: COR.txt, style: "font-variant-numeric:tabular-nums" });
      return { rel: rel };
    }
    function desenha(e, tt) {
      var t = Math.min(TF, tt / ESC);
      pistas.forEach(function (p) {
        var tp = Math.min(t, V0 / p.a), s = V0 * tp - p.a * tp * tp / 2, x = X0 + s * PX;
        p.c.setAttribute("transform", "translate(" + (x + 48) + " " + p.y + ")");
        p.marca.setAttribute("d", "M" + X0 + " " + (p.y - 4) + " L" + x + " " + (p.y - 4));
        p.fim.setAttribute("x", x); p.fim.textContent = t >= V0 / p.a ? "parou: " + fmt(V0 * V0 / (2 * p.a)) + " m" : "";
      });
      e.rel.textContent = "t = " + fmt(t, 1) + " s";
    }
    return anima(monta, desenha, DUR, 2.5);
  })();

  /* 9. Velocidade limite: na queda no ar, a resistência R cresce com a velocidade até igualar o peso.
     A curva v × t nasce junto e encosta na velocidade limite; o tracejado é a queda no vácuo. */
  window.QuarksAnimacoes["din-vlimite"] = (function () {
    var DUR = 5.5, VL = 1, TS = 4.5; // unidades do desenho: v tende a VL; 4,5 unidades de tempo
    var GX0 = 520, GY0 = 520, GW = 780, GH = 420;
    function v(tu) { var x = Math.exp(-2 * 1.4 * tu); return VL * (1 - x) / (1 + x); } // tanh(1,4 t)
    function monta(box) {
      var svg = svgBase(box, 1400, 560);
      var homem = el("g", {}, svg);
      el("path", { d: "M-120 -60 Q0 -150 120 -60 Z", fill: "#FFD10C", stroke: "#C99700", "stroke-width": 4 }, homem);
      el("line", { x1: -110, y1: -62, x2: -10, y2: 40, stroke: "#5E5A70", "stroke-width": 2 }, homem);
      el("line", { x1: 110, y1: -62, x2: 10, y2: 40, stroke: "#5E5A70", "stroke-width": 2 }, homem);
      el("circle", { cx: 0, cy: 52, r: 16, fill: "#6551D1" }, homem);
      el("rect", { x: -15, y: 70, width: 30, height: 56, rx: 12, fill: "#6551D1" }, homem);
      var sP = seta(svg, COR.P, 8), sR = seta(svg, COR.at, 8);
      eixos(svg, GX0, GY0, GW, GH, "t", "v");
      el("line", { x1: GX0, y1: GY0 - VL * GH * 0.8, x2: GX0 + GW, y2: GY0 - VL * GH * 0.8, stroke: "#8C7BEA", "stroke-width": 3, "stroke-dasharray": "10 8" }, svg);
      txt(svg, GX0 + GW, GY0 - VL * GH * 0.8 - 14, "velocidade limite", { "text-anchor": "end", "font-size": 26, "font-weight": 800, fill: "#6551D1" });
      el("line", { x1: GX0, y1: GY0, x2: GX0 + GH * 0.8 / 1.4, y2: GY0 - GH * 0.8 * 1.0, stroke: "#9C93C4", "stroke-width": 3, "stroke-dasharray": "4 8" }, svg);
      txt(svg, GX0 + GH * 0.8 / 1.4 + 10, GY0 - GH * 0.8 - 20, "no vácuo", { "font-size": 24, "font-weight": 700, fill: COR.cinza });
      var curva = el("path", { d: "", fill: "none", stroke: "#0F8B8D", "stroke-width": 7, "stroke-linecap": "round" }, svg);
      var aviso = txt(svg, 20, 40, "", { "font-size": 30, "font-weight": 800, fill: COR.txt });
      return { homem: homem, sP: sP, sR: sR, curva: curva, aviso: aviso };
    }
    function desenha(e, t) {
      var tu = TS * t / DUR, vv = v(tu);
      e.homem.setAttribute("transform", "translate(220 " + (190 + 4 * Math.sin(t * 2)) + ")");
      e.sP.poe(250, 300, 250, 450); e.sP.rotulo("P", 268, 430);
      e.sR.poe(190, 300, 190, 300 - 150 * vv * vv); e.sR.rotulo(vv > 0.2 ? "R" : "", 170, 300 - 150 * vv * vv + 20, { "text-anchor": "end" });
      var d = "", n = 60;
      for (var i = 0; i <= n; i++) { var u = tu * i / n; d += (i ? " L" : "M") + (GX0 + u / TS * GW) + " " + (GY0 - v(u) * GH * 0.8); }
      e.curva.setAttribute("d", d);
      e.aviso.textContent = vv > 0.97 ? "R = P: resultante nula, v constante" : "R < P: ainda acelera";
    }
    return anima(monta, desenha, DUR, 2.5);
  })();

  /* 10. Lei de Hooke: uma mola de k = 200 N/m sem carga, com 1 kg (10 N, estica 5 cm) e com 2 kg (20 N, estica 10 cm).
     À direita, cada situação vira um ponto do gráfico F × x, e os pontos ficam numa reta pela origem. */
  window.QuarksAnimacoes["din-mola"] = (function () {
    var DUR = 7.5, PXCM = 16, L0 = 160, MX = 260, TOPO = 40;
    var etapas = [{ t: 0, x: 0, n: 0 }, { t: 1.5, x: 5, n: 1 }, { t: 4.5, x: 10, n: 2 }];
    var GX0 = 760, GY0 = 520, GPX = 50, GPF = 18;
    function xEm(t) {
      var x = 0;
      for (var i = 1; i < etapas.length; i++) if (t >= etapas[i].t) x = etapas[i - 1].x + (etapas[i].x - etapas[i - 1].x) * suave((t - etapas[i].t) / 1.2);
      return x;
    }
    function nEm(t) { var n = 0; etapas.forEach(function (e) { if (t >= e.t) n = e.n; }); return n; }
    function zigue(L) {
      var d = "M" + MX + " " + TOPO + " L" + MX + " " + (TOPO + 20), voltas = 12, passo = (L - 40) / voltas;
      for (var i = 0; i < voltas; i++) d += " L" + (MX + (i % 2 ? -26 : 26)) + " " + (TOPO + 20 + passo * (i + 0.5));
      return d + " L" + MX + " " + (TOPO + L - 20) + " L" + MX + " " + (TOPO + L);
    }
    function monta(box) {
      var svg = svgBase(box, 1560, 580);
      el("rect", { x: MX - 120, y: TOPO - 22, width: 240, height: 22, rx: 6, fill: "#292B2C" }, svg);
      var regua = el("g", {}, svg);
      el("rect", { x: 30, y: TOPO + L0 - 10, width: 70, height: 12 * PXCM + 20, rx: 8, fill: "#FFF8D6", stroke: "#E0C341", "stroke-width": 2 }, regua);
      for (var c = 0; c <= 12; c++) {
        var y = TOPO + L0 + c * PXCM;
        el("line", { x1: 100, y1: y, x2: c % 5 ? 82 : 66, y2: y, stroke: "#8A6A00", "stroke-width": 2 }, regua);
        if (c % 5 === 0) txt(regua, 60, y + 8, c, { "text-anchor": "end", "font-size": 22, "font-weight": 700, fill: "#8A6A00" });
      }
      txt(regua, 64, TOPO + L0 - 22, "x (cm)", { "text-anchor": "middle", "font-size": 22, "font-weight": 800, fill: "#8A6A00" });
      el("line", { x1: 110, y1: TOPO + L0, x2: MX + 60, y2: TOPO + L0, stroke: "#8C7BEA", "stroke-width": 3, "stroke-dasharray": "8 8" }, svg);
      txt(svg, MX + 70, TOPO + L0 + 8, "comprimento natural", { "font-size": 22, "font-weight": 700, fill: "#6551D1" });
      var mola = el("path", { d: "", fill: "none", stroke: "#0F8B8D", "stroke-width": 6, "stroke-linejoin": "round" }, svg);
      var carga = el("g", {}, svg);
      var b1 = bloco(carga, 110, 60, "#6551D1", "1 kg", 24), b2 = bloco(carga, 110, 60, "#8C7BEA", "1 kg", 24);
      var sEl = seta(svg, COR.el, 7);
      eixos(svg, GX0, GY0, 12 * GPX, 24 * GPF, "x (cm)", "F (N)");
      var grade = el("g", { stroke: "#E4DEFB", "stroke-width": 2 }, svg);
      [5, 10].forEach(function (x) { el("line", { x1: GX0 + x * GPX, y1: GY0, x2: GX0 + x * GPX, y2: GY0 - 23 * GPF }, grade); txt(svg, GX0 + x * GPX, GY0 + 34, x, { "text-anchor": "middle", "font-size": 24, "font-weight": 700, fill: COR.cinza }); });
      [10, 20].forEach(function (f) { el("line", { x1: GX0, y1: GY0 - f * GPF, x2: GX0 + 12 * GPX, y2: GY0 - f * GPF }, grade); txt(svg, GX0 - 12, GY0 - f * GPF + 8, f, { "text-anchor": "end", "font-size": 24, "font-weight": 700, fill: COR.cinza }); });
      var reta = el("line", { x1: GX0, y1: GY0, x2: GX0, y2: GY0, stroke: "#0F8B8D", "stroke-width": 6, "stroke-linecap": "round" }, svg);
      var pontos = el("g", {}, svg);
      var placa = txt(svg, GX0 + 12 * GPX, 40, "", { "text-anchor": "end", "font-size": 32, "font-weight": 800, fill: COR.txt, style: "font-variant-numeric:tabular-nums" });
      return { mola: mola, carga: carga, b1: b1, b2: b2, sEl: sEl, reta: reta, pontos: pontos, placa: placa, marcados: 0 };
    }
    function desenha(e, t) {
      var x = xEm(t), n = nEm(t), L = L0 + x * PXCM, fim = TOPO + L;
      e.mola.setAttribute("d", zigue(L));
      e.b1.setAttribute("transform", "translate(" + MX + " " + (fim + 60) + ")");
      e.b2.setAttribute("transform", "translate(" + MX + " " + (fim + 128) + ")");
      e.b1.setAttribute("display", n >= 1 ? "inline" : "none");
      e.b2.setAttribute("display", n >= 2 ? "inline" : "none");
      var F = 200 * x / 100;
      e.sEl.poe(MX + 90, fim + 30, MX + 90, fim + 30 - F * 6); if (F > 0.5) e.sEl.rotulo("Fel = " + fmt(F) + " N", MX + 108, fim - 10); else e.sEl.rotulo("", 0, 0);
      var parado = [0, 5, 10].indexOf(Math.round(x * 100) / 100) >= 0;
      while (e.marcados < 3 && parado && Math.round(x) === [0, 5, 10][e.marcados]) {
        var xx = [0, 5, 10][e.marcados], ff = 200 * xx / 100;
        el("circle", { cx: GX0 + xx * GPX, cy: GY0 - ff * GPF, r: 11, fill: "#FFD10C", stroke: "#3F2FA0", "stroke-width": 4 }, e.pontos);
        if (xx) txt(e.pontos, GX0 + xx * GPX + 16, GY0 - ff * GPF + 34, "(" + xx + "; " + ff + ")", { "font-size": 24, "font-weight": 800, fill: COR.txt });
        e.marcados++;
      }
      if (e.marcados === 3) { e.reta.setAttribute("x2", GX0 + 12 * GPX); e.reta.setAttribute("y2", GY0 - 24 * GPF); }
      e.placa.textContent = "x = " + fmt(x, 1) + " cm · F = " + fmt(F, 1) + " N";
    }
    return anima(monta, desenha, DUR, 2.5);
  })();

  document.addEventListener("DOMContentLoaded", function () {
    ["din-inercia", "din-fma", "din-patins", "din-blocos", "din-elevador", "din-polia", "din-atrito", "din-freada", "din-vlimite", "din-mola"].forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
