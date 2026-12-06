/* Animações das partes do Teorema de Stevin (Física, PISM II, Fluidos): pressão com a profundidade, vasos comunicantes,
   tubo em U com dois líquidos, barômetro de Torricelli e manômetro de tubo aberto.
   Todas começam por "flu-stevin-". Só rodam na tela aberta, depois do clique que mostra a figura,
   e mostram a figura parada quando o sistema pede menos movimento (prefers-reduced-motion). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var DF = "#0B6B6D", RT = "#3F2FA0", AM = "#FFD10C", CAR = "#292B2C", CINZA = "#5E5A70", LIN = "#DCD6F3";
  var AGUA = "#BFE6E6", AGUA2 = "#8FCFCF", OLEO = "#FFE27A", HG = "#C9C9D2", GAS = "#F1EEFD";

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) { // "p_atm" vira p com "atm" subscrito
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": 800, "font-size": 26 }, at || {}), pai);
    escreve(t, s);
    return t;
  }
  function escreve(t, s) {
    t.textContent = "";
    var partes = String(s).split(/_([A-Za-zÀ-ú]+)/), baixo = false;
    partes.forEach(function (p, i) {
      if (!p) return;
      var sub = i % 2 === 1, sp = el("tspan", {}, t);
      if (sub) { sp.setAttribute("font-size", "70%"); sp.setAttribute("dy", "6"); baixo = true; }
      else if (baixo) { sp.setAttribute("dy", "-6"); baixo = false; }
      sp.textContent = p;
    });
  }
  function reduz() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function fmt(n, casas) { return n.toFixed(casas || 0).replace(".", ","); }
  function mil(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " "); }
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  function seta(pai, x1, y1, x2, y2, cor, larg) {
    var g = el("g", {}, pai), ang = Math.atan2(y2 - y1, x2 - x1), c = 12;
    el("line", { x1: x1, y1: y1, x2: x2 - Math.cos(ang) * c * 0.6, y2: y2 - Math.sin(ang) * c * 0.6, stroke: cor, "stroke-width": larg || 4, "stroke-linecap": "round" }, g);
    el("path", { d: "M" + x2 + " " + y2 + " L" + (x2 - c * Math.cos(ang - 0.45)) + " " + (y2 - c * Math.sin(ang - 0.45)) + " L" + (x2 - c * Math.cos(ang + 0.45)) + " " + (y2 - c * Math.sin(ang + 0.45)) + " Z", fill: cor }, g);
    return g;
  }
  /* Laço padrão: desenha(estado, t, tt) com t em segundos de tela; com PAUSA > 0, recomeça depois de parar no fim.
     Com idaVolta, t vai de 0 a DUR, espera PAUSA e volta. */
  function anima(monta, desenha, DUR, PAUSA, idaVolta) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, DUR, DUR); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var t = (agora - t0) / 1000, ciclo = idaVolta ? 2 * (DUR + PAUSA) : DUR + PAUSA;
          if (PAUSA && t > ciclo) { t0 = agora; t = 0; }
          var u = t;
          if (idaVolta) u = t < DUR + PAUSA ? Math.min(DUR, t) : Math.max(0, DUR - (t - DUR - PAUSA));
          desenha(e, Math.min(DUR, u), t);
          if (PAUSA || t < DUR) requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); }
    };
  }

  /* ---------- flu-stevin-mergulho: um sensor desce de 0 a 20 m num lago de água doce e volta.
     O mostrador dá a pressão total (p = p_atm + d g h, com 1 atm = 1,0 · 10⁵ Pa e 10 m de água = 1 atm),
     e um ponto anda sobre a reta p × h, que começa em 1 atm e ganha 1 atm a cada 10 m. */
  window.QuarksAnimacoes["flu-stevin-mergulho"] = (function () {
    var Y0 = 70, K = 19, XL = 30, XR = 330; // superfície em y = 70; 19 px por metro (20 m = 380 px)
    var GX = 470, GY = 450, GH = 15, GP = 120; // gráfico: 15 px por metro, 120 px por atm
    function monta(box) {
      var svg = svgBase(box, 820, 500), e = {};
      var grad = el("linearGradient", { id: "flu-stevin-fundo", x1: 0, y1: 0, x2: 0, y2: 1 }, el("defs", {}, svg));
      el("stop", { offset: "0", "stop-color": "#D9F1F1" }, grad); el("stop", { offset: "1", "stop-color": "#7CC3C4" }, grad);
      el("rect", { x: XL, y: Y0, width: XR - XL, height: 20 * K + 10, fill: "url(#flu-stevin-fundo)" }, svg);
      el("line", { x1: XL, y1: Y0, x2: XR, y2: Y0, stroke: DF, "stroke-width": 4 }, svg);
      txt(svg, XL, Y0 - 16, "superfície: 1 atm", { fill: DF, "font-size": 22 });
      for (var h = 0; h <= 20; h += 5) {
        el("line", { x1: XR, y1: Y0 + h * K, x2: XR + 12, y2: Y0 + h * K, stroke: CAR, "stroke-width": 3 }, svg);
        txt(svg, XR + 18, Y0 + h * K + 8, h + " m", { fill: CAR, "font-size": 20, "font-weight": 700 });
      }
      e.cabo = el("line", { x1: 270, y1: Y0 - 30, x2: 270, y2: Y0, stroke: CINZA, "stroke-width": 3 }, svg);
      el("rect", { x: 230, y: Y0 - 44, width: 80, height: 20, rx: 8, fill: "#6551D1" }, svg);
      e.sensor = el("g", {}, svg);
      el("circle", { cx: 0, cy: 0, r: 20, fill: AM, stroke: CAR, "stroke-width": 3 }, e.sensor);
      el("line", { x1: 0, y1: 0, x2: 9, y2: -12, stroke: CAR, "stroke-width": 3, "stroke-linecap": "round" }, e.sensor);
      e.hTxt = txt(svg, 240, 0, "", { fill: CAR, "font-size": 24, "text-anchor": "end" });
      // gráfico
      for (var a = 1; a <= 3; a++) el("line", { x1: GX, y1: GY - a * GP, x2: GX + 20 * GH + 10, y2: GY - a * GP, stroke: LIN, "stroke-width": 2 }, svg);
      for (var m = 5; m <= 20; m += 5) el("line", { x1: GX + m * GH, y1: GY, x2: GX + m * GH, y2: GY - 3 * GP - 10, stroke: LIN, "stroke-width": 2 }, svg);
      el("path", { d: "M" + GX + " " + (GY - 3 * GP - 24) + " L" + GX + " " + GY + " L" + (GX + 20 * GH + 22) + " " + GY, fill: "none", stroke: CAR, "stroke-width": 3 }, svg);
      for (a = 0; a <= 3; a++) txt(svg, GX - 10, GY - a * GP + 7, String(a), { fill: CAR, "font-size": 20, "font-weight": 700, "text-anchor": "end" });
      for (m = 0; m <= 20; m += 10) txt(svg, GX + m * GH, GY + 26, String(m), { fill: CAR, "font-size": 20, "font-weight": 700, "text-anchor": "middle" });
      txt(svg, GX + 8, GY - 3 * GP - 28, "p (atm)", { fill: CAR, "font-size": 20 });
      txt(svg, GX + 20 * GH + 24, GY - 12, "h (m)", { fill: CAR, "font-size": 20, "text-anchor": "end" });
      el("line", { x1: GX, y1: GY - GP, x2: GX + 20 * GH, y2: GY - 3 * GP, stroke: LIN, "stroke-width": 5, "stroke-dasharray": "2 8", "stroke-linecap": "round" }, svg);
      e.reta = el("line", { x1: GX, y1: GY - GP, x2: GX, y2: GY - GP, stroke: DF, "stroke-width": 5, "stroke-linecap": "round" }, svg);
      e.ponto = el("circle", { cx: GX, cy: GY - GP, r: 9, fill: AM, stroke: CAR, "stroke-width": 3 }, svg);
      e.p = txt(svg, GX, 40, "", { fill: DF, "font-size": 34, style: "font-variant-numeric:tabular-nums" });
      return e;
    }
    function desenha(e, t) {
      var h = 20 * suave((t - 0.5) / 5), y = Y0 + h * K, p = 1 + h / 10;
      e.cabo.setAttribute("y2", y - 20);
      e.sensor.setAttribute("transform", "translate(270 " + y.toFixed(1) + ")");
      e.hTxt.setAttribute("y", y + 8); e.hTxt.textContent = "h = " + fmt(h, 1) + " m";
      var px = GX + h * GH, py = GY - p * GP;
      e.reta.setAttribute("x2", px); e.reta.setAttribute("y2", py);
      e.ponto.setAttribute("cx", px); e.ponto.setAttribute("cy", py);
      e.p.textContent = "p = " + fmt(p, 2) + " atm";
    }
    return anima(monta, desenha, 6, 2, true);
  })();

  /* ---------- flu-stevin-vasos: três vasos de formas diferentes ligados pela base (reto, largo em cima e inclinado).
     Entra água pelo vaso da esquerda: ele sobe primeiro e os outros acompanham, até as três superfícies pararem
     na mesma altura. Depois uma torneira na base esvazia um pouco, e de novo os níveis se igualam. */
  window.QuarksAnimacoes["flu-stevin-vasos"] = (function () {
    var BASE = 330, FUNDO = 380, L0 = 250, L1 = 140, CICLO = 11;
    var VASOS = [
      { forma: "M90 " + BASE + " L90 60 L150 60 L150 " + BASE, atraso: 0 },
      { forma: "M330 " + BASE + " L270 60 L470 60 L410 " + BASE, atraso: 0.5 },
      { forma: "M610 " + BASE + " L700 60 L760 60 L670 " + BASE, atraso: 0.8 }
    ];
    function nivel(t) { // altura comum do líquido (y) ao longo do ciclo: enche, espera, esvazia, espera
      if (t < 3) return L0 + (L1 - L0) * suave(t / 3);
      if (t < 5.5) return L1;
      if (t < 8.5) return L1 + (L0 - L1) * suave((t - 5.5) / 3);
      return L0;
    }
    function monta(box) {
      var svg = svgBase(box, 820, 440), e = { agua: [] }, defs = el("defs", {}, svg);
      VASOS.forEach(function (v, i) {
        var cp = el("clipPath", { id: "flu-stevin-vaso" + i }, defs);
        el("path", { d: v.forma + " Z" }, cp);
        e.agua.push(el("rect", { x: 0, y: L0, width: 820, height: FUNDO, fill: AGUA, "clip-path": "url(#flu-stevin-vaso" + i + ")" }, svg));
      });
      el("rect", { x: 90, y: BASE, width: 580, height: FUNDO - BASE, fill: AGUA }, svg);
      e.linha = el("line", { x1: 60, y1: L0, x2: 790, y2: L0, stroke: DF, "stroke-width": 3, "stroke-dasharray": "10 8" }, svg);
      e.rot = txt(svg, 210, 0, "mesmo nível", { fill: DF, "font-size": 24, "text-anchor": "middle" });
      VASOS.forEach(function (v) { el("path", { d: v.forma, fill: "none", stroke: CAR, "stroke-width": 5, "stroke-linejoin": "round" }, svg); });
      el("path", { d: "M90 " + BASE + " L90 " + FUNDO + " L760 " + FUNDO + " L760 " + (BASE + 14) + " M760 " + (FUNDO - 18) + " L760 " + FUNDO, fill: "none", stroke: CAR, "stroke-width": 5 }, svg);
      el("path", { d: "M150 " + BASE + " L330 " + BASE + " M410 " + BASE + " L610 " + BASE + " M670 " + BASE + " L760 " + BASE, fill: "none", stroke: CAR, "stroke-width": 5 }, svg);
      el("rect", { x: 670, y: BASE + 3, width: 87, height: FUNDO - BASE - 6, fill: AGUA }, svg);
      el("rect", { x: 760, y: BASE + 10, width: 30, height: 18, rx: 4, fill: CINZA }, svg);
      e.jato = el("rect", { x: 112, y: 0, width: 16, height: 0, rx: 6, fill: AGUA2 }, svg);
      e.gotas = [0, 1, 2].map(function () { return el("circle", { cx: 784, cy: 0, r: 6, fill: AGUA2, opacity: 0 }, svg); });
      return e;
    }
    function desenha(e, t, tt) {
      var c = (tt || 0) % CICLO, ys = [];
      if (!tt) c = t >= 6 ? 5 : 0; // quadro parado: níveis iguais
      VASOS.forEach(function (v, i) {
        var y = nivel(Math.max(0, c - v.atraso));
        ys.push(y); e.agua[i].setAttribute("y", y.toFixed(1));
      });
      var dif = Math.max.apply(null, ys) - Math.min.apply(null, ys), ok = dif < 1.5;
      e.linha.setAttribute("y1", ys[0]); e.linha.setAttribute("y2", ys[0]);
      e.linha.setAttribute("opacity", ok ? 1 : 0);
      e.rot.setAttribute("y", ys[0] - 14); e.rot.setAttribute("opacity", ok ? 1 : 0);
      var enche = c < 3, esvazia = c > 5.5 && c < 8.8;
      e.jato.setAttribute("y", 20); e.jato.setAttribute("height", enche ? Math.max(0, ys[0] - 20) : 0);
      e.gotas.forEach(function (g, k) {
        var f = ((c * 1.6 + k / 3) % 1);
        g.setAttribute("cy", BASE + 30 + f * 60); g.setAttribute("opacity", esvazia ? 1 - f : 0);
      });
    }
    return anima(monta, desenha, CICLO, 0.01);
  })();

  /* ---------- flu-stevin-tubo-u: tubo em U com água; despeja-se óleo (0,8 g/cm³) no ramo da esquerda até 20 cm acima da separação.
     A separação desce e a água do outro ramo sobe a mesma distância. No fim: A e B na mesma horizontal, na água;
     coluna de óleo de 20 cm e de água de 16 cm (d₁h₁ = d₂h₂), com a superfície do óleo 4 cm acima. Escala: 10 px por cm. */
  window.QuarksAnimacoes["flu-stevin-tubo-u"] = (function () {
    var XE = 150, XD = 470, LG = 80, W0 = 230, BX = 470;
    function monta(box) {
      var svg = svgBase(box, 760, 520), e = {};
      e.oleo = el("rect", { x: XE, y: W0, width: LG, height: 0, fill: OLEO }, svg);
      e.aguaE = el("rect", { x: XE, y: W0, width: LG, height: BX - W0, fill: AGUA }, svg);
      e.aguaD = el("rect", { x: XD, y: W0, width: LG, height: BX - W0, fill: AGUA }, svg);
      el("rect", { x: XE, y: 400, width: XD + LG - XE, height: BX - 400, fill: AGUA }, svg);
      e.jato = el("rect", { x: XE + 32, y: 10, width: 16, height: 0, rx: 6, fill: "#F5C400" }, svg);
      el("path", { d: "M" + XE + " 30 L" + XE + " " + BX + " L" + (XD + LG) + " " + BX + " L" + (XD + LG) + " 30", fill: "none", stroke: CAR, "stroke-width": 6, "stroke-linejoin": "round" }, svg);
      el("path", { d: "M" + (XE + LG) + " 30 L" + (XE + LG) + " 400 L" + XD + " 400 L" + XD + " 30", fill: "#fff", stroke: CAR, "stroke-width": 6, "stroke-linejoin": "round" }, svg);
      e.fim = el("g", { opacity: 0 }, svg);
      el("line", { x1: XE - 40, y1: 310, x2: XD + LG + 40, y2: 310, stroke: RT, "stroke-width": 3, "stroke-dasharray": "10 8" }, e.fim);
      el("circle", { cx: XE + LG / 2, cy: 310, r: 9, fill: RT }, e.fim); txt(e.fim, XE + LG / 2 + 14, 340, "A", { fill: RT, "font-size": 28 });
      el("circle", { cx: XD + LG / 2, cy: 310, r: 9, fill: RT }, e.fim); txt(e.fim, XD + LG / 2 + 14, 340, "B", { fill: RT, "font-size": 28 });
      seta(e.fim, XE - 22, 300, XE - 22, 114, CAR, 3); seta(e.fim, XE - 22, 120, XE - 22, 306, CAR, 3);
      txt(e.fim, XE - 34, 220, "20 cm", { fill: "#8A6A00", "font-size": 24, "text-anchor": "end" });
      seta(e.fim, XD + LG + 22, 300, XD + LG + 22, 154, CAR, 3); seta(e.fim, XD + LG + 22, 160, XD + LG + 22, 306, CAR, 3);
      txt(e.fim, XD + LG + 34, 240, "16 cm", { fill: DF, "font-size": 24 });
      txt(e.fim, 310, 506, "d₁h₁ = d₂h₂: 0,8 · 20 = 1,0 · 16", { fill: CAR, "font-size": 26, "text-anchor": "middle" });
      e.rotOleo = txt(svg, XE + LG / 2, 0, "óleo", { fill: "#8A6A00", "font-size": 22, "text-anchor": "middle" });
      txt(svg, XD + LG / 2, 380, "água", { fill: DF, "font-size": 22, "text-anchor": "middle" });
      return e;
    }
    function desenha(e, t) {
      var o = 20 * suave((t - 0.4) / 4.2), s = 0.4 * o; // o: coluna de óleo (cm); s: quanto a separação desce (cm)
      var sep = W0 + 10 * s, topoO = sep - 10 * o, topoD = W0 - 10 * s;
      e.oleo.setAttribute("y", topoO); e.oleo.setAttribute("height", sep - topoO);
      e.aguaE.setAttribute("y", sep); e.aguaE.setAttribute("height", BX - sep);
      e.aguaD.setAttribute("y", topoD); e.aguaD.setAttribute("height", BX - topoD);
      var caindo = t > 0.2 && t < 4.6;
      e.jato.setAttribute("height", caindo ? Math.max(0, topoO - 10) : 0);
      e.rotOleo.setAttribute("y", (topoO + sep) / 2 + 8); e.rotOleo.setAttribute("opacity", o > 8 ? 1 : 0);
      e.fim.setAttribute("opacity", suave((t - 4.8) / 0.6));
    }
    return anima(monta, desenha, 6, 4);
  })();

  /* ---------- flu-stevin-torricelli: o tubo de cerca de 1 m cheio de mercúrio, virado na cuba, é destampado.
     O mercúrio desce e para com 76 cm acima da superfície da cuba; em cima sobra o vácuo.
     As setas amarelas são a atmosfera empurrando a superfície do mercúrio na cuba. Escala: 4 px por cm. */
  window.QuarksAnimacoes["flu-stevin-torricelli"] = (function () {
    var SUP = 470, K = 4, TOPO = SUP - 100 * K, XT = 300, LT = 44;
    function monta(box) {
      var svg = svgBase(box, 720, 560), e = {};
      el("rect", { x: 110, y: SUP, width: 420, height: 60, fill: HG }, svg);
      el("path", { d: "M110 420 L110 530 L530 530 L530 420", fill: "none", stroke: CAR, "stroke-width": 6, "stroke-linejoin": "round" }, svg);
      e.col = el("rect", { x: XT, y: TOPO, width: LT, height: SUP + 40 - TOPO, fill: HG }, svg);
      el("path", { d: "M" + XT + " " + (SUP + 40) + " L" + XT + " " + (TOPO - 8) + " Q" + (XT + LT / 2) + " " + (TOPO - 26) + " " + (XT + LT) + " " + (TOPO - 8) + " L" + (XT + LT) + " " + (SUP + 40), fill: "none", stroke: CAR, "stroke-width": 5 }, svg);
      e.vacuo = txt(svg, XT + LT + 18, TOPO + 40, "vácuo", { fill: RT, "font-size": 26, opacity: 0 });
      e.setas = el("g", { opacity: 0 }, svg);
      [160, 220, 420, 480].forEach(function (x) { seta(e.setas, x, SUP - 70, x, SUP - 6, "#E0B400", 5); });
      txt(e.setas, 190, SUP - 84, "p_atm", { fill: "#8A6A00", "font-size": 24, "text-anchor": "middle" });
      e.medida = el("g", { opacity: 0 }, svg);
      el("line", { x1: 560, y1: SUP, x2: 620, y2: SUP, stroke: CINZA, "stroke-width": 2, "stroke-dasharray": "6 5" }, e.medida);
      el("line", { x1: XT + LT, y1: SUP - 76 * K, x2: 620, y2: SUP - 76 * K, stroke: CINZA, "stroke-width": 2, "stroke-dasharray": "6 5" }, e.medida);
      seta(e.medida, 600, SUP - 8, 600, SUP - 76 * K + 2, CAR, 3); seta(e.medida, 600, SUP - 76 * K + 8, 600, SUP - 2, CAR, 3);
      txt(e.medida, 616, SUP - 38 * K + 10, "76 cm", { fill: CAR, "font-size": 28 });
      txt(svg, 320, 556, "mercúrio", { fill: CINZA, "font-size": 22, "text-anchor": "middle" });
      return e;
    }
    function desenha(e, t) {
      var u = suave((t - 0.6) / 2.2), alt = 100 - 24 * u + 2.2 * Math.sin(Math.min(1, Math.max(0, (t - 2.8) / 1.2)) * Math.PI) * (t > 2.8 && t < 4 ? 1 : 0);
      var y = SUP - alt * K;
      e.col.setAttribute("y", y); e.col.setAttribute("height", SUP + 40 - y);
      e.vacuo.setAttribute("y", Math.max(TOPO + 30, (TOPO + y) / 2 + 8)); e.vacuo.setAttribute("opacity", u > 0.5 ? 1 : 0);
      e.setas.setAttribute("opacity", suave((t - 3.6) / 0.5));
      e.medida.setAttribute("opacity", suave((t - 4.2) / 0.5));
    }
    return anima(monta, desenha, 5.5, 4);
  })();

  /* ---------- flu-stevin-manometro: manômetro de tubo aberto com água ligado a um reservatório de gás.
     A pressão do gás sobe e desce: a água desce do lado do gás e sobe do lado aberto. O desnível h mede
     a pressão manométrica, p_gás − p_atm = d g h (d = 1000 kg/m³, g = 10 m/s²). Escala: 4 px por cm. */
  window.QuarksAnimacoes["flu-stevin-manometro"] = (function () {
    var XE = 370, XD = 570, LG = 40, N0 = 320, FUNDO = 440, HMAX = 40;
    function monta(box) {
      var svg = svgBase(box, 820, 500), e = { bolinhas: [] };
      el("rect", { x: 30, y: 150, width: 220, height: 180, rx: 14, fill: GAS, stroke: CAR, "stroke-width": 5 }, svg);
      for (var i = 0; i < 18; i++) e.bolinhas.push(el("circle", { cx: 60 + (i * 53) % 170, cy: 175 + (i * 37) % 135, r: 7, fill: "#9C93C4" }, svg));
      txt(svg, 140, 360, "gás", { fill: RT, "font-size": 28, "text-anchor": "middle" });
      el("rect", { x: 250, y: 210, width: XE + LG - 250, height: 24, fill: GAS }, svg);
      e.aguaE = el("rect", { x: XE, y: N0, width: LG, height: FUNDO - N0, fill: AGUA }, svg);
      e.aguaD = el("rect", { x: XD, y: N0, width: LG, height: FUNDO - N0, fill: AGUA }, svg);
      el("rect", { x: XE, y: 400, width: XD + LG - XE, height: FUNDO - 400, fill: AGUA }, svg);
      el("path", { d: "M250 210 L" + (XE + LG) + " 210 L" + (XE + LG) + " 400 L" + XD + " 400 L" + XD + " 40", fill: "none", stroke: CAR, "stroke-width": 5, "stroke-linejoin": "round" }, svg);
      el("path", { d: "M250 234 L" + XE + " 234 L" + XE + " " + FUNDO + " L" + (XD + LG) + " " + FUNDO + " L" + (XD + LG) + " 40", fill: "none", stroke: CAR, "stroke-width": 5, "stroke-linejoin": "round" }, svg);
      txt(svg, XD + LG / 2, 30, "aberto", { fill: CINZA, "font-size": 22, "text-anchor": "middle" });
      e.linha = el("line", { x1: XE - 20, y1: N0, x2: XD + LG + 120, y2: N0, stroke: CINZA, "stroke-width": 2, "stroke-dasharray": "6 5" }, svg);
      e.linha2 = el("line", { x1: XD + LG, y1: N0, x2: XD + LG + 120, y2: N0, stroke: CINZA, "stroke-width": 2, "stroke-dasharray": "6 5" }, svg);
      e.cota = el("g", {}, svg);
      e.c1 = el("line", { x1: XD + LG + 90, y1: N0, x2: XD + LG + 90, y2: N0, stroke: CAR, "stroke-width": 3 }, e.cota);
      e.hTxt = txt(svg, XD + LG + 104, N0, "", { fill: CAR, "font-size": 26 });
      e.p = txt(svg, 30, 440, "", { fill: DF, "font-size": 30, style: "font-variant-numeric:tabular-nums" });
      txt(svg, 30, 482, "p_gás − p_atm = d g h", { fill: RT, "font-size": 24 });
      return e;
    }
    function desenha(e, t, tt) {
      var h = HMAX * suave((t - 0.3) / 3.2), ye = N0 + h * 2, yd = N0 - h * 2;
      e.aguaE.setAttribute("y", ye); e.aguaE.setAttribute("height", FUNDO - ye);
      e.aguaD.setAttribute("y", yd); e.aguaD.setAttribute("height", FUNDO - yd);
      e.linha.setAttribute("y1", ye); e.linha.setAttribute("y2", ye);
      e.linha2.setAttribute("y1", yd); e.linha2.setAttribute("y2", yd);
      e.c1.setAttribute("y1", yd); e.c1.setAttribute("y2", ye);
      e.hTxt.setAttribute("y", (ye + yd) / 2 + 9); e.hTxt.textContent = "h = " + Math.round(h) + " cm";
      escreve(e.p, "p_man = " + mil(1000 * 10 * h / 100) + " Pa");
      var agita = 1 + 2.5 * h / HMAX;
      e.bolinhas.forEach(function (b, i) {
        var f = (tt || 0) * 3 + i * 1.3;
        b.setAttribute("transform", "translate(" + (agita * Math.sin(f)).toFixed(2) + " " + (agita * Math.cos(1.4 * f)).toFixed(2) + ")");
      });
    }
    return anima(monta, desenha, 4, 1.5, true);
  })();

  document.addEventListener("DOMContentLoaded", function () {
    ["flu-stevin-mergulho", "flu-stevin-vasos", "flu-stevin-tubo-u", "flu-stevin-torricelli", "flu-stevin-manometro"].forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
