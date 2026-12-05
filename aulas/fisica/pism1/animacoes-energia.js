/* Animações de Energia e quantidade de movimento: 4.1 Trabalho e potência e 4.2 Energia mecânica e conservação
   (Física, PISM I). Todos os nomes começam por "en-". Números tirados dos exemplos da apostila (cap. 4). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { ec: "#0F8B8D", epg: "#6551D1", epe: "#C99700", term: "#D9480F", em: "#292B2C", titulo: "#3F2FA0", cinza: "#5E5A70", trilho: "#DCD6F3" };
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
  function fmt(n, casas) {
    var s = n.toFixed(casas || 0).replace(".", ",");
    var p = s.split(","), i = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    return p.length > 1 ? i + "," + p[1] : i;
  }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  /* desenha(estado, t) com t em segundos de tela; PAUSA > 0 recomeça depois de parar um pouco no fim */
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
  function seta(pai, x1, y1, x2, y2, cor, larg) {
    var g = el("g", {}, pai), w = larg || 7;
    var ang = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(ang), s = Math.sin(ang);
    el("line", { x1: x1, y1: y1, x2: x2 - 16 * c, y2: y2 - 16 * s, stroke: cor, "stroke-width": w, "stroke-linecap": "round" }, g);
    el("path", { d: "M" + x2 + " " + y2 + " L" + (x2 - 26 * c + 13 * s) + " " + (y2 - 26 * s - 13 * c) + " L" + (x2 - 26 * c - 13 * s) + " " + (y2 - 26 * s + 13 * c) + " Z", fill: cor }, g);
    return g;
  }
  function eixos(pai, x0, y0, w, h, nomeX, nomeY) {
    el("path", { d: "M" + x0 + " " + (y0 - h - 20) + " L" + x0 + " " + y0 + " L" + (x0 + w + 20) + " " + y0, fill: "none", stroke: COR.em, "stroke-width": 4, "stroke-linecap": "round" }, pai);
    el("path", { d: "M" + (x0 - 9) + " " + (y0 - h - 6) + " L" + x0 + " " + (y0 - h - 24) + " L" + (x0 + 9) + " " + (y0 - h - 6) + " M" + (x0 + w + 6) + " " + (y0 - 9) + " L" + (x0 + w + 24) + " " + y0 + " L" + (x0 + w + 6) + " " + (y0 + 9), fill: "none", stroke: COR.em, "stroke-width": 4, "stroke-linecap": "round", "stroke-linejoin": "round" }, pai);
    txt(pai, x0 + 16, y0 - h - 14, nomeY, { "font-size": 28, "font-weight": 800, fill: COR.em });
    txt(pai, x0 + w + 34, y0 + 10, nomeX, { "font-size": 28, "font-weight": 800, fill: COR.em });
  }
  /* barras de energia: lista de {nome, cor}; atualiza(valores) com o máximo dado */
  function barras(pai, x, yBase, alt, larg, gap, itens, max, unidade, casas) {
    var lista = itens.map(function (it, i) {
      var cx = x + i * (larg + gap);
      el("rect", { x: cx, y: yBase - alt, width: larg, height: alt, rx: 14, fill: "#F4F2FC", stroke: "#E4DEFB", "stroke-width": 2 }, pai);
      var r = el("rect", { x: cx, y: yBase, width: larg, height: 0, rx: 14, fill: it.cor }, pai);
      txt(pai, cx + larg / 2, yBase + 38, it.nome, { "text-anchor": "middle", "font-size": 30, "font-weight": 800, fill: it.cor === "none" ? COR.em : it.cor });
      var v = txt(pai, cx + larg / 2, yBase - alt - 14, "", { "text-anchor": "middle", "font-size": 26, "font-weight": 800, fill: COR.titulo, style: "font-variant-numeric:tabular-nums" });
      return { r: r, v: v };
    });
    return function (vals) {
      vals.forEach(function (val, i) {
        var h = Math.max(0, Math.min(1, val / max)) * alt;
        lista[i].r.setAttribute("y", yBase - h); lista[i].r.setAttribute("height", h);
        lista[i].v.textContent = fmt(val, casas || 0) + " " + unidade;
      });
    };
  }

  /* 1. A força de 60 N empurra a caixa por 5 m (exemplo da caixa da apostila) e, embaixo, a área do gráfico F × d se pinta:
     o retângulo de 60 N por d é o trabalho, até 300 J. A caixa e o gráfico usam a mesma escala horizontal. */
  window.QuarksAnimacoes["en-forca-area"] = (function () {
    var X0 = 220, PX = 230, Y0 = 450, PF = 3.4, F = 60, D = 5, DUR = 5, ESC = 1.2;
    function monta(box) {
      var svg = svgBase(box, 1760, 500);
      el("line", { x1: X0 - 120, y1: 120, x2: X0 + D * PX + 160, y2: 120, stroke: COR.em, "stroke-width": 5, "stroke-linecap": "round" }, svg);
      for (var i = 0; i <= D; i++) {
        el("line", { x1: X0 + i * PX, y1: 112, x2: X0 + i * PX, y2: 128, stroke: "#9C93C4", "stroke-width": 4 }, svg);
        txt(svg, X0 + i * PX, 156, i + " m", { "text-anchor": "middle", "font-size": 24, "font-weight": 700, fill: COR.cinza });
      }
      var caixa = el("g", {}, svg);
      el("rect", { x: -60, y: -96, width: 120, height: 96, rx: 14, fill: "#E0F4F4", stroke: COR.ec, "stroke-width": 5 }, caixa);
      txt(caixa, 0, -38, "caixa", { "text-anchor": "middle", "font-size": 24, "font-weight": 800, fill: "#0B6B6D" });
      seta(caixa, -180, -48, -66, -48, COR.epg, 8);
      txt(caixa, -150, -64, "F = 60 N", { "text-anchor": "middle", "font-size": 26, "font-weight": 800, fill: COR.titulo });
      eixos(svg, X0, Y0, D * PX + 60, F * PF + 30, "d (m)", "F (N)");
      for (i = 1; i <= D; i++) txt(svg, X0 + i * PX, Y0 + 34, i, { "text-anchor": "middle", "font-size": 24, "font-weight": 700, fill: COR.cinza });
      txt(svg, X0 - 14, Y0 - F * PF + 8, "60", { "text-anchor": "end", "font-size": 24, "font-weight": 800, fill: COR.cinza });
      var area = el("rect", { x: X0, y: Y0 - F * PF, width: 0, height: F * PF, fill: "#0F8B8D", "fill-opacity": ".22" }, svg);
      el("line", { x1: X0, y1: Y0 - F * PF, x2: X0 + D * PX, y2: Y0 - F * PF, stroke: COR.ec, "stroke-width": 7, "stroke-linecap": "round" }, svg);
      var guia = el("line", { x1: 0, y1: 120, x2: 0, y2: Y0, stroke: "#8C7BEA", "stroke-width": 3, "stroke-dasharray": "8 8" }, svg);
      var conta = txt(svg, 1745, 300, "", { "text-anchor": "end", "font-size": 40, "font-weight": 800, fill: COR.titulo, style: "font-variant-numeric:tabular-nums" });
      var rot = txt(svg, 0, Y0 - F * PF / 2 + 12, "área = τ", { "text-anchor": "middle", "font-size": 34, "font-weight": 800, fill: "#0B6B6D" });
      return { caixa: caixa, area: area, guia: guia, conta: conta, rot: rot };
    }
    function desenha(e, tt) {
      var d = Math.min(D, tt / ESC), x = X0 + d * PX;
      e.caixa.setAttribute("transform", "translate(" + (x + 60) + " 120)");
      e.area.setAttribute("width", d * PX);
      e.guia.setAttribute("x1", x); e.guia.setAttribute("x2", x);
      e.rot.setAttribute("x", X0 + d * PX / 2); e.rot.setAttribute("opacity", d > 1.2 ? 1 : 0);
      e.conta.textContent = "τ = 60 · " + fmt(d, 1) + " = " + fmt(F * d) + " J";
    }
    return anima(monta, desenha, D * ESC, 2.5);
  })();

  /* 2. O guindaste da apostila ergue 200 kg até 15 m em 10 s, com velocidade constante. O trabalho cresce junto com
     a altura (m g h) e a potência fica em 3000 W o tempo todo: 30 000 J em 10 s. */
  window.QuarksAnimacoes["en-elevador"] = (function () {
    var BASE = 520, PH = 26, TF = 10, ESC = 0.55; // 26 px por metro; 10 s em 5,5 s de tela
    function monta(box) {
      var svg = svgBase(box, 820, 560);
      el("line", { x1: 20, y1: BASE, x2: 420, y2: BASE, stroke: COR.em, "stroke-width": 5, "stroke-linecap": "round" }, svg);
      /* torre e braço do guindaste */
      el("rect", { x: 40, y: BASE - 470, width: 36, height: 470, fill: "none", stroke: "#8C7BEA", "stroke-width": 5 }, svg);
      for (var i = 0; i < 9; i++) el("line", { x1: 40, y1: BASE - i * 52, x2: 76, y2: BASE - (i + 1) * 52, stroke: "#B4A9EE", "stroke-width": 3 }, svg);
      el("rect", { x: 40, y: BASE - 500, width: 300, height: 30, rx: 6, fill: "#6551D1" }, svg);
      /* régua de altura */
      for (var m = 0; m <= 15; m += 5) {
        el("line", { x1: 360, y1: BASE - m * PH, x2: 380, y2: BASE - m * PH, stroke: "#9C93C4", "stroke-width": 4 }, svg);
        txt(svg, 392, BASE - m * PH + 9, m + " m", { "font-size": 24, "font-weight": 700, fill: COR.cinza });
      }
      var cabo = el("line", { x1: 280, y1: BASE - 470, x2: 280, y2: BASE - 60, stroke: COR.em, "stroke-width": 3 }, svg);
      var bloco = el("g", {}, svg);
      el("rect", { x: -60, y: -60, width: 120, height: 60, rx: 10, fill: "#E0F4F4", stroke: COR.ec, "stroke-width": 5 }, bloco);
      txt(bloco, 0, -20, "200 kg", { "text-anchor": "middle", "font-size": 26, "font-weight": 800, fill: "#0B6B6D" });
      var g = el("g", { "font-size": 34, "font-weight": 800, style: "font-variant-numeric:tabular-nums" }, svg);
      var lt = txt(g, 500, 80, "", { fill: COR.titulo });
      var lh = txt(g, 500, 140, "", { fill: COR.cinza });
      var lw = txt(g, 500, 220, "", { fill: COR.ec });
      var lp = txt(g, 500, 300, "", { fill: COR.epg });
      txt(svg, 500, 360, "Pot = τ / Δt", { "font-size": 28, "font-weight": 700, fill: COR.cinza });
      /* barra do trabalho acumulado */
      el("rect", { x: 500, y: 420, width: 300, height: 40, rx: 20, fill: "#F4F2FC", stroke: "#E4DEFB", "stroke-width": 2 }, svg);
      var barra = el("rect", { x: 500, y: 420, width: 0, height: 40, rx: 20, fill: COR.ec }, svg);
      txt(svg, 500, 500, "trabalho até 30 kJ", { "font-size": 24, "font-weight": 700, fill: COR.cinza });
      return { cabo: cabo, bloco: bloco, lt: lt, lh: lh, lw: lw, lp: lp, barra: barra };
    }
    function desenha(e, tt) {
      var t = Math.min(TF, tt / ESC), h = 1.5 * t, y = BASE - h * PH, tau = 200 * 10 * h;
      e.bloco.setAttribute("transform", "translate(280 " + y + ")");
      e.cabo.setAttribute("y2", y - 60);
      e.lt.textContent = "t = " + fmt(t, 1) + " s";
      e.lh.textContent = "h = " + fmt(h, 1) + " m";
      e.lw.textContent = "τ = " + fmt(tau) + " J";
      e.lp.textContent = "Pot = " + (t > 0.05 ? fmt(tau / t) : "3 000") + " W";
      e.barra.setAttribute("width", 300 * tau / 30000);
    }
    return anima(monta, desenha, TF * ESC, 2.5);
  })();

  /* 3. Montanha-russa da apostila: 200 kg, parte do repouso em A (20 m), passa por B (0) e C (15 m), sem atrito.
     As barras de Ec e Epg trocam o tempo todo, e a soma fica em 40 kJ. A velocidade vem da energia: v² = 2 g (20 − h). */
  window.QuarksAnimacoes["en-montanha"] = (function () {
    var PTS = [[0, 16], [4, 20], [20, 0], [38, 15], [56, 6]], XM = 18.6, YM = 17, OX = 40, GY = 420, ESC = 1.6;
    function h(X) {
      for (var i = 0; i < PTS.length - 1; i++) {
        var a = PTS[i], b = PTS[i + 1];
        if (X <= b[0]) { var u = (X - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * (1 - Math.cos(Math.PI * u)) / 2; }
      }
      return PTS[PTS.length - 1][1];
    }
    /* tabela do tempo: X(t) integrando dX/dt = v cos(inclinação) */
    var tab = (function () {
      var X = 4.02, t = 0, dt = 0.004, out = [[0, X]];
      while (X < 56 && t < 30) {
        var hh = h(X), v = Math.max(1.2, Math.sqrt(Math.max(0, 2 * 10 * (20 - hh))));
        var incl = (h(X + 0.01) - h(X - 0.01)) / 0.02, c = 1 / Math.sqrt(1 + incl * incl);
        X += v * c * dt; t += dt; out.push([t, X]);
      }
      return out;
    })();
    var TF = tab[tab.length - 1][0];
    function Xem(t) {
      var i = Math.min(tab.length - 1, Math.floor(t / 0.004));
      return tab[i][1];
    }
    function px(X) { return OX + X * XM; }
    function py(H) { return GY - H * YM; }
    function monta(box) {
      var svg = svgBase(box, 1760, 470);
      el("line", { x1: 20, y1: GY, x2: 1100, y2: GY, stroke: COR.em, "stroke-width": 4 }, svg);
      var d = "";
      for (var X = 0; X <= 56.01; X += 0.5) d += (d ? " L" : "M") + px(X).toFixed(1) + " " + py(h(X)).toFixed(1);
      el("path", { d: d, fill: "none", stroke: COR.ec, "stroke-width": 9, "stroke-linecap": "round", "stroke-linejoin": "round" }, svg);
      [["A", 4, 20, "20 m"], ["B", 20, 0, "0"], ["C", 38, 15, "15 m"]].forEach(function (p) {
        el("line", { x1: px(p[1]), y1: py(p[2]), x2: px(p[1]), y2: GY, stroke: "#B4A9EE", "stroke-width": 3, "stroke-dasharray": "8 8" }, svg);
        txt(svg, px(p[1]), p[0] === "B" ? GY + 36 : py(p[2]) - 50, p[0] + (p[0] === "B" ? "" : " · " + p[3]), { "text-anchor": "middle", "font-size": 28, "font-weight": 800, fill: COR.em });
      });
      var carro = el("g", {}, svg);
      el("rect", { x: -30, y: -40, width: 60, height: 30, rx: 10, fill: "#6551D1" }, carro);
      el("circle", { cx: -16, cy: -8, r: 9, fill: COR.em }, carro);
      el("circle", { cx: 16, cy: -8, r: 9, fill: COR.em }, carro);
      var vel = txt(svg, 1100, 40, "", { "text-anchor": "end", "font-size": 34, "font-weight": 800, fill: COR.titulo, style: "font-variant-numeric:tabular-nums" });
      var atu = barras(svg, 1230, 400, 300, 140, 40, [{ nome: "Ec", cor: COR.ec }, { nome: "Epg", cor: COR.epg }, { nome: "Em", cor: COR.em }], 40, "kJ", 0);
      return { carro: carro, vel: vel, atu: atu };
    }
    function desenha(e, tt) {
      var X = Xem(Math.min(TF, tt / ESC)), H = h(X), incl = (h(X + 0.01) - h(X - 0.01)) / 0.02;
      var ang = -Math.atan(incl * YM / XM) * 180 / Math.PI;
      e.carro.setAttribute("transform", "translate(" + px(X) + " " + (py(H) - 3) + ") rotate(" + ang + ")");
      var epg = 200 * 10 * H / 1000, ec = 40 - epg, v = Math.sqrt(Math.max(0, 2 * 10 * (20 - H)));
      e.vel.textContent = "h = " + fmt(H, 1) + " m · v = " + fmt(v, 1) + " m/s";
      e.atu([ec, epg, 40]);
    }
    return anima(monta, desenha, TF * ESC, 2.5);
  })();

  /* 4. A mola da apostila (800 N/m, comprimida 0,1 m) lança o bloco de 0,5 kg num piso liso; ele sobe a rampa lisa e para
     a 0,8 m: Epe (4 J) vira Ec e depois Epg. A compressão está exagerada no desenho para ser vista. */
  window.QuarksAnimacoes["en-mola"] = (function () {
    var PAREDE = 40, NAT = 300, COMP = 120, GY = 330, RX = 900, ANG = 25 * Math.PI / 180, RL = 520;
    var T1 = 0.9, T2 = 1.4, T3 = 1.9, TF = T1 + T2 + T3;
    function monta(box) {
      var svg = svgBase(box, 1760, 400);
      el("rect", { x: PAREDE - 24, y: GY - 150, width: 24, height: 150, fill: "#B4A9EE" }, svg);
      el("path", { d: "M10 " + GY + " L" + RX + " " + GY + " L" + (RX + RL * Math.cos(ANG) + 40) + " " + (GY - (RL + 40 / Math.cos(ANG)) * Math.sin(ANG)), fill: "none", stroke: COR.em, "stroke-width": 5, "stroke-linejoin": "round" }, svg);
      var yTopo = GY - RL * Math.sin(ANG);
      el("line", { x1: RX + RL * Math.cos(ANG), y1: yTopo - 30, x2: 1500, y2: yTopo - 30, stroke: "#B4A9EE", "stroke-width": 3, "stroke-dasharray": "8 8" }, svg);
      txt(svg, 1508, yTopo - 22, "h = 0,8 m", { "font-size": 26, "font-weight": 800, fill: COR.epg });
      var mola = el("path", { d: "", fill: "none", stroke: COR.epe, "stroke-width": 6, "stroke-linejoin": "round" }, svg);
      var bloco = el("g", {}, svg);
      el("rect", { x: 0, y: -60, width: 70, height: 60, rx: 10, fill: "#E0F4F4", stroke: COR.ec, "stroke-width": 5 }, bloco);
      txt(bloco, 35, -22, "0,5 kg", { "text-anchor": "middle", "font-size": 18, "font-weight": 800, fill: "#0B6B6D" });
      var g = el("g", {}, svg), lista = [];
      [["Epe", COR.epe], ["Ec", COR.ec], ["Epg", COR.epg]].forEach(function (b, i) {
        var y = 30 + i * 48;
        txt(g, 320, y + 26, b[0], { "font-size": 28, "font-weight": 800, fill: b[1] });
        el("rect", { x: 400, y: y, width: 400, height: 34, rx: 17, fill: "#F4F2FC", stroke: "#E4DEFB", "stroke-width": 2 }, g);
        var r = el("rect", { x: 400, y: y, width: 0, height: 34, rx: 17, fill: b[1] }, g);
        var v = txt(g, 816, y + 26, "", { "font-size": 26, "font-weight": 800, fill: COR.titulo, style: "font-variant-numeric:tabular-nums" });
        lista.push({ r: r, v: v });
      });
      return { mola: mola, bloco: bloco, lista: lista };
    }
    function zigue(x0, x1) {
      var n = 12, d = "M" + x0 + " " + (GY - 30), passo = (x1 - x0) / n;
      for (var i = 1; i < n; i++) d += " L" + (x0 + i * passo) + " " + (GY - 30 + (i % 2 ? -18 : 18));
      return d + " L" + x1 + " " + (GY - 30);
    }
    function desenha(e, t) {
      var epe = 0, ec = 0, epg = 0, cx, cy = GY, rot = 0, ponta = PAREDE + NAT;
      if (t < T1) {               /* a mola volta ao comprimento natural: x = 0,1 cos(ω t) */
        var c = Math.cos(Math.PI / 2 * t / T1);
        epe = 4 * c * c; ec = 4 - epe;
        ponta = PAREDE + NAT - COMP * c; cx = ponta + 35;
      } else if (t < T1 + T2) {    /* piso liso: 4 m/s constantes */
        ec = 4;
        cx = ponta + 35 + (RX - ponta - 35) * (t - T1) / T2;
      } else {                     /* rampa lisa: desacelera até parar a 0,8 m */
        var u = Math.min(1, (t - T1 - T2) / T3), s = 1 - (1 - u) * (1 - u);
        epg = 4 * s; ec = 4 - epg;
        cx = RX + s * RL * Math.cos(ANG); cy = GY - s * RL * Math.sin(ANG); rot = -25;
      }
      e.mola.setAttribute("d", zigue(PAREDE, ponta));
      e.bloco.setAttribute("transform", "translate(" + cx + " " + cy + ") rotate(" + rot + ") translate(-35 0)");
      [epe, ec, epg].forEach(function (v, i) { e.lista[i].r.setAttribute("width", 400 * v / 4); e.lista[i].v.textContent = fmt(v, 1) + " J"; });
    }
    return anima(monta, desenha, TF, 2.5);
  })();

  /* 5. Bloco de 2 kg a 4 m/s num piso com μ = 0,2 (exemplo da apostila): o atrito de 4 N o para em 4 m. A barra de Ec cai
     e a de energia térmica cresce na mesma medida; a soma fica em 16 J. Os pontinhos quentes ficam no piso e vibram de leve. */
  window.QuarksAnimacoes["en-atrito"] = (function () {
    var X0 = 120, PX = 220, GY = 250, T = 2, ESC = 2.2;
    function monta(box) {
      var svg = svgBase(box, 1760, 380);
      el("rect", { x: X0 - 40, y: GY, width: 4 * PX + 160, height: 18, fill: "#F4E3D9" }, svg);
      for (var i = 0; i < 40; i++) el("line", { x1: X0 - 30 + i * 26, y1: GY + 18, x2: X0 - 18 + i * 26, y2: GY + 2, stroke: "#E2B9A2", "stroke-width": 3 }, svg);
      el("line", { x1: X0 - 40, y1: GY, x2: X0 + 4 * PX + 120, y2: GY, stroke: COR.em, "stroke-width": 5 }, svg);
      for (i = 0; i <= 4; i++) {
        el("line", { x1: X0 + i * PX, y1: GY + 24, x2: X0 + i * PX, y2: GY + 40, stroke: "#9C93C4", "stroke-width": 4 }, svg);
        txt(svg, X0 + i * PX, GY + 72, i + " m", { "text-anchor": "middle", "font-size": 24, "font-weight": 700, fill: COR.cinza });
      }
      txt(svg, X0 - 40, GY + 112, "piso com μ = 0,2", { "font-size": 26, "font-weight": 700, fill: COR.term });
      var quentes = el("g", {}, svg), pontos = [];
      for (i = 0; i < 26; i++) pontos.push({ x: X0 + 20 + i * 34, c: el("circle", { cx: X0 + 20 + i * 34, cy: GY - 6, r: 6, fill: COR.term, opacity: 0 }, quentes), f: Math.random() * 6 });
      var bloco = el("g", {}, svg);
      el("rect", { x: 0, y: -90, width: 110, height: 90, rx: 12, fill: "#E0F4F4", stroke: COR.ec, "stroke-width": 5 }, bloco);
      txt(bloco, 55, -36, "2 kg", { "text-anchor": "middle", "font-size": 26, "font-weight": 800, fill: "#0B6B6D" });
      var vseta = el("g", {}, svg);
      var fat = el("g", {}, svg);
      var vel = txt(svg, X0 - 40, 50, "", { "font-size": 32, "font-weight": 800, fill: COR.titulo, style: "font-variant-numeric:tabular-nums" });
      var atu = barras(svg, 1260, 300, 240, 130, 40, [{ nome: "Ec", cor: COR.ec }, { nome: "Térmica", cor: COR.term }, { nome: "Total", cor: COR.em }], 16, "J", 1);
      return { bloco: bloco, pontos: pontos, vseta: vseta, fat: fat, vel: vel, atu: atu, t0: 0 };
    }
    function desenha(e, tt) {
      var t = Math.min(T, tt / ESC), u = t / T, x = 4 * (1 - (1 - u) * (1 - u)), v = 4 * (1 - u);
      var bx = X0 + x * PX;
      e.bloco.setAttribute("transform", "translate(" + bx + " " + GY + ")");
      e.vseta.innerHTML = ""; e.fat.innerHTML = "";
      if (v > 0.15) {
        seta(e.vseta, bx + 120, GY - 60, bx + 120 + 40 * v, GY - 60, COR.ec, 6);
        seta(e.fat, bx + 10, GY - 14, bx - 80, GY - 14, COR.term, 6);
        txt(e.fat, bx - 60, GY - 30, "Fat = 4 N", { "text-anchor": "middle", "font-size": 22, "font-weight": 800, fill: COR.term });
      }
      e.pontos.forEach(function (p) {
        var aceso = p.x < bx + 4;
        p.c.setAttribute("opacity", aceso ? 0.75 : 0);
        if (aceso && !reduz()) p.c.setAttribute("cy", GY - 6 + Math.sin(tt * 5 + p.f) * 1.5);
      });
      e.vel.textContent = "d = " + fmt(x, 1) + " m · v = " + fmt(v, 1) + " m/s";
      var term = 4 * x;
      e.atu([16 - term, term, 16]);
    }
    return anima(monta, desenha, T * ESC, 2.5);
  })();

  /* 6. Oscilador massa-mola da apostila: k = 200 N/m, extremos em ±0,2 m, Em = 4 J. Em cima a bolinha vai e volta;
     embaixo, no gráfico E × x, os pontos andam na parábola de Epe (boca para cima) e na de Ec (boca para baixo). Ciclo de 6 s. */
  window.QuarksAnimacoes["en-oscilador"] = (function () {
    var CX = 560, PA = 1500, GY0 = 470, PE = 70, A = 0.2, CICLO = 6, ESC_X = PA; // 1500 px por metro: ±0,2 m = ±300 px
    function monta(box) {
      var svg = svgBase(box, 1760, 520);
      el("rect", { x: 120, y: 10, width: 24, height: 110, fill: "#B4A9EE" }, svg);
      el("line", { x1: 120, y1: 120, x2: 1000, y2: 120, stroke: COR.em, "stroke-width": 4 }, svg);
      [-0.2, 0, 0.2].forEach(function (x) {
        el("line", { x1: CX + x * PA, y1: 124, x2: CX + x * PA, y2: 140, stroke: "#9C93C4", "stroke-width": 4 }, svg);
        txt(svg, CX + x * PA, 166, (x === 0 ? "0" : fmt(x, 1)) + (x === 0.2 ? " m" : ""), { "text-anchor": "middle", "font-size": 24, "font-weight": 700, fill: COR.cinza });
      });
      var mola = el("path", { d: "", fill: "none", stroke: COR.epe, "stroke-width": 5, "stroke-linejoin": "round" }, svg);
      var bola = el("circle", { r: 34, cy: 84, fill: "#0F8B8D", stroke: "#fff", "stroke-width": 4 }, svg);
      /* gráfico */
      el("line", { x1: CX - 340, y1: GY0, x2: CX + 360, y2: GY0, stroke: COR.em, "stroke-width": 4 }, svg);
      el("line", { x1: CX, y1: GY0 + 10, x2: CX, y2: GY0 - 4 * PE - 40, stroke: COR.em, "stroke-width": 4 }, svg);
      txt(svg, CX + 14, GY0 - 4 * PE - 30, "E (J)", { "font-size": 26, "font-weight": 800, fill: COR.em });
      txt(svg, CX + 372, GY0 + 9, "x", { "font-size": 26, "font-weight": 800, fill: COR.em });
      [-0.2, 0.2].forEach(function (x) { el("line", { x1: CX + x * PA, y1: GY0 - 4 * PE, x2: CX + x * PA, y2: GY0, stroke: "#B4A9EE", "stroke-width": 2, "stroke-dasharray": "6 6" }, svg); });
      var dp = "", dc = "";
      for (var x = -A; x <= A + 1e-9; x += 0.005) {
        var ep = 100 * x * x * 100 / 100; // k x² / 2 = 100 x²
        dp += (dp ? " L" : "M") + (CX + x * PA).toFixed(1) + " " + (GY0 - 100 * x * x * PE).toFixed(1);
        dc += (dc ? " L" : "M") + (CX + x * PA).toFixed(1) + " " + (GY0 - (4 - 100 * x * x) * PE).toFixed(1);
      }
      el("line", { x1: CX - A * PA - 20, y1: GY0 - 4 * PE, x2: CX + A * PA + 20, y2: GY0 - 4 * PE, stroke: COR.em, "stroke-width": 5 }, svg);
      el("path", { d: dp, fill: "none", stroke: COR.epe, "stroke-width": 6 }, svg);
      el("path", { d: dc, fill: "none", stroke: COR.ec, "stroke-width": 6 }, svg);
      txt(svg, CX + A * PA + 30, GY0 - 4 * PE + 8, "Em = 4 J", { "font-size": 26, "font-weight": 800, fill: COR.em });
      txt(svg, CX + A * PA + 30, GY0 - 4 * PE + 60, "Epe", { "font-size": 26, "font-weight": 800, fill: COR.epe });
      txt(svg, CX - A * PA - 30, GY0 - 4 * PE + 60, "Ec", { "text-anchor": "end", "font-size": 26, "font-weight": 800, fill: COR.ec });
      var guia = el("line", { x1: 0, y1: 120, x2: 0, y2: GY0, stroke: "#8C7BEA", "stroke-width": 2, "stroke-dasharray": "6 8" }, svg);
      var pp = el("circle", { r: 12, fill: COR.epe, stroke: "#fff", "stroke-width": 3 }, svg);
      var pc = el("circle", { r: 12, fill: COR.ec, stroke: "#fff", "stroke-width": 3 }, svg);
      var g = el("g", { "font-size": 34, "font-weight": 800, style: "font-variant-numeric:tabular-nums" }, svg);
      var lx = txt(g, 1240, 260, "", { fill: COR.titulo });
      var lp = txt(g, 1240, 320, "", { fill: COR.epe });
      var lc = txt(g, 1240, 380, "", { fill: COR.ec });
      return { mola: mola, bola: bola, guia: guia, pp: pp, pc: pc, lx: lx, lp: lp, lc: lc };
    }
    function desenha(e, t) {
      var x = A * Math.cos(2 * Math.PI * t / CICLO), X = CX + x * PA, ep = 100 * x * x, ec = 4 - ep;
      var n = 14, d = "M144 84", ini = 144, fim = X - 34, passo = (fim - ini) / n;
      for (var i = 1; i < n; i++) d += " L" + (ini + i * passo).toFixed(1) + " " + (84 + (i % 2 ? -16 : 16));
      e.mola.setAttribute("d", d + " L" + fim.toFixed(1) + " 84");
      e.bola.setAttribute("cx", X);
      e.guia.setAttribute("x1", X); e.guia.setAttribute("x2", X);
      e.pp.setAttribute("cx", X); e.pp.setAttribute("cy", GY0 - ep * PE);
      e.pc.setAttribute("cx", X); e.pc.setAttribute("cy", GY0 - ec * PE);
      e.lx.textContent = "x = " + fmt(x, 2) + " m";
      e.lp.textContent = "Epe = " + fmt(ep, 1) + " J";
      e.lc.textContent = "Ec = " + fmt(ec, 1) + " J";
    }
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, CICLO / 8); return; } // parado em x = 0,14 m
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          desenha(e, (agora - t0) / 1000);
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 0); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0); }
    };
  })();

  document.addEventListener("DOMContentLoaded", function () {
    ["en-forca-area", "en-elevador", "en-montanha", "en-mola", "en-atrito", "en-oscilador"].forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
