/* Animações de Corrente alternada e transformadores (Física, PISM III): espira girando no campo com o fluxo
   e a força eletromotriz, alternador × dínamo, valor eficaz, transformador e transmissão de energia.
   Todas as animações deste arquivo começam por "ca-". Só rodam na tela aberta, depois do clique que mostra a figura,
   e ficam paradas quando o sistema pede menos movimento (prefers-reduced-motion). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var D = "#0F8B8D", DF = "#0B6B6D", ROXO = "#6551D1", RT = "#3F2FA0", AM = "#FFD10C", CAR = "#292B2C", CINZA = "#5E5A70", LIN = "#DCD6F3", LIL = "#F1EEFD";
  var CAMPO = "#3F2FA0"; /* campo magnético: roxo escuro, como no resto do curso */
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
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  function seta(pai, x1, y1, x2, y2, cor, larg) {
    var g = el("g", {}, pai), a = Math.atan2(y2 - y1, x2 - x1), s = 13;
    el("line", { x1: x1, y1: y1, x2: x2 - Math.cos(a) * 6, y2: y2 - Math.sin(a) * 6, stroke: cor, "stroke-width": larg || 4, "stroke-linecap": "round" }, g);
    el("path", { d: "M" + x2 + " " + y2 + " L" + (x2 - s * Math.cos(a - 0.45)) + " " + (y2 - s * Math.sin(a - 0.45)) + " L" + (x2 - s * Math.cos(a + 0.45)) + " " + (y2 - s * Math.sin(a + 0.45)) + " Z", fill: cor }, g);
    return g;
  }
  function caminho(fn, x0, x1, passo) {
    var d = "";
    for (var x = x0; x <= x1 + 0.01; x += passo) d += (d ? " L" : "M") + x.toFixed(1) + " " + fn(x).toFixed(1);
    return d;
  }
  /* Laço contínuo: desenha(estado, t) com t em segundos; parado em tFixo quando pedem menos movimento. */
  function laco(monta, desenha, tFixo) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, tFixo || 0); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          desenha(e, (agora - t0) / 1000);
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, tFixo || 0); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, tFixo || 0); }
    };
  }
  function eixos(svg, x0, y0, larg, alt, rotY, rotX, cor) {
    el("line", { x1: x0, y1: y0, x2: x0 + larg, y2: y0, stroke: CAR, "stroke-width": 2.5 }, svg);
    el("line", { x1: x0, y1: y0 + alt, x2: x0, y2: y0 - alt - 6, stroke: CAR, "stroke-width": 2.5 }, svg);
    txt(svg, x0 - 12, y0 - alt + 4, rotY, { "text-anchor": "end", fill: cor || CAR, "font-size": 24 });
    txt(svg, x0 + larg + 12, y0 + 8, rotX, { fill: CINZA, "font-size": 22 });
  }

  /* ---------- ca-espira: a espira gira entre os polos (vista de cima: ela parece encolher e crescer); ao lado,
     os gráficos do fluxo (cosseno) e da fem (seno) se desenham juntos. Um ponto marca o instante nos dois. */
  var PER = 6; /* segundos por volta */
  window.QuarksAnimacoes["ca-espira"] = laco(function (box) {
    var svg = svgBase(box, 900, 520), e = {};
    /* polos e campo */
    el("rect", { x: 10, y: 120, width: 70, height: 220, rx: 14, fill: "#E5484D" }, svg);
    txt(svg, 45, 242, "N", { "text-anchor": "middle", fill: "#fff", "font-size": 40 });
    el("rect", { x: 300, y: 120, width: 70, height: 220, rx: 14, fill: "#4A6FD9" }, svg);
    txt(svg, 335, 242, "S", { "text-anchor": "middle", fill: "#fff", "font-size": 40 });
    for (var k = 0; k < 4; k++) seta(svg, 92, 150 + k * 52, 288, 150 + k * 52, CAMPO, 2.5).setAttribute("opacity", ".55");
    txt(svg, 190, 110, "B", { "text-anchor": "middle", fill: CAMPO, "font-size": 26 });
    el("line", { x1: 190, y1: 90 + 270, x2: 190, y2: 370, stroke: CINZA, "stroke-width": 2, "stroke-dasharray": "5 5" }, svg);
    e.espira = el("rect", { x: 140, y: 140, width: 100, height: 180, rx: 6, fill: "rgba(15,139,141,.14)", stroke: D, "stroke-width": 7 }, svg);
    el("line", { x1: 190, y1: 120, x2: 190, y2: 340, stroke: CAR, "stroke-width": 3, "stroke-dasharray": "8 6" }, svg);
    txt(svg, 190, 400, "vista de frente: a espira gira", { "text-anchor": "middle", fill: CINZA, "font-size": 20 });
    txt(svg, 190, 426, "em torno do eixo tracejado", { "text-anchor": "middle", fill: CINZA, "font-size": 20 });
    /* gráficos */
    var gx = 460, gw = 400;
    e.gx = gx; e.gw = gw;
    eixos(svg, gx, 120, gw, 75, "Φ", "t", D);
    eixos(svg, gx, 360, gw, 75, "ε", "t", ROXO);
    e.fi = el("path", { fill: "none", stroke: D, "stroke-width": 5, "stroke-linecap": "round" }, svg);
    e.eps = el("path", { fill: "none", stroke: ROXO, "stroke-width": 5, "stroke-linecap": "round" }, svg);
    e.p1 = el("circle", { r: 9, fill: AM, stroke: CAR, "stroke-width": 2.5 }, svg);
    e.p2 = el("circle", { r: 9, fill: AM, stroke: CAR, "stroke-width": 2.5 }, svg);
    e.rot = txt(svg, gx + gw / 2, 488, "", { "text-anchor": "middle", fill: RT, "font-size": 22 });
    return e;
  }, function (e, t) {
    var ciclos = 2, tTot = ciclos * PER, tt = Math.min(t, tTot - 0.02);
    var fase = TAU * tt / PER, c = Math.cos(fase);
    /* a espira vista de frente: largura aparente = 100·|cos| */
    var w = Math.max(4, 100 * Math.abs(c));
    e.espira.setAttribute("x", 190 - w / 2); e.espira.setAttribute("width", w);
    var X = function (s) { return e.gx + e.gw * s / tTot; };
    e.fi.setAttribute("d", caminho(function (x) { return 120 - 65 * Math.cos(TAU * ((x - e.gx) / e.gw * tTot) / PER); }, e.gx, X(tt), 3));
    e.eps.setAttribute("d", caminho(function (x) { return 360 - 65 * Math.sin(TAU * ((x - e.gx) / e.gw * tTot) / PER); }, e.gx, X(tt), 3));
    e.p1.setAttribute("cx", X(tt)); e.p1.setAttribute("cy", 120 - 65 * c);
    e.p2.setAttribute("cx", X(tt)); e.p2.setAttribute("cy", 360 - 65 * Math.sin(fase));
    var r = Math.abs(c) > 0.93 ? "de frente: fluxo máximo, fem zero" : Math.abs(c) < 0.2 ? "de lado: fluxo zero, fem máxima" : "";
    e.rot.textContent = r;
  }, 2 * PER - 0.02);

  /* ---------- ca-comutador: a mesma tensão com anéis (alternada) e com comutador (pulsante, num sentido só).
     Os dois gráficos se desenham uma vez e ficam. */
  window.QuarksAnimacoes["ca-comutador"] = laco(function (box) {
    var svg = svgBase(box, 820, 470), e = {};
    eixos(svg, 70, 120, 700, 80, "i", "t", D);
    eixos(svg, 70, 370, 700, 80, "i", "t", ROXO);
    txt(svg, 780, 40, "anéis: corrente alternada", { "text-anchor": "end", fill: DF, "font-size": 23 });
    txt(svg, 780, 280, "comutador: corrente pulsante", { "text-anchor": "end", fill: RT, "font-size": 23 });
    e.a = el("path", { fill: "none", stroke: D, "stroke-width": 5, "stroke-linecap": "round" }, svg);
    e.b = el("path", { fill: "none", stroke: ROXO, "stroke-width": 5, "stroke-linecap": "round" }, svg);
    return e;
  }, function (e, t) {
    var fim = 70 + 700 * Math.min(1, t / 5);
    e.a.setAttribute("d", caminho(function (x) { return 120 - 70 * Math.sin(TAU * (x - 70) / 350); }, 70, fim, 3));
    e.b.setAttribute("d", caminho(function (x) { return 370 - 70 * Math.abs(Math.sin(TAU * (x - 70) / 350)); }, 70, fim, 3));
  }, 5);

  /* ---------- ca-eficaz: a tensão da tomada (127 V eficazes) sobe e desce até uns 180 V; a linha do eficaz fica
     abaixo do pico. Desenha uma vez e fica. */
  window.QuarksAnimacoes["ca-eficaz"] = laco(function (box) {
    var svg = svgBase(box, 820, 430), e = {};
    eixos(svg, 90, 215, 690, 192, "U", "t", ROXO);
    var y = function (v) { return 215 - v * 165 / 180; };
    el("line", { x1: 90, y1: y(180), x2: 780, y2: y(180), stroke: LIN, "stroke-width": 2, "stroke-dasharray": "6 6" }, svg);
    el("line", { x1: 90, y1: y(-180), x2: 780, y2: y(-180), stroke: LIN, "stroke-width": 2, "stroke-dasharray": "6 6" }, svg);
    txt(svg, 80, y(180) + 8, "≈ 180 V", { "text-anchor": "end", fill: CINZA, "font-size": 20 });
    txt(svg, 80, y(-180) + 8, "≈ −180 V", { "text-anchor": "end", fill: CINZA, "font-size": 20 });
    e.ef = el("line", { x1: 90, y1: y(127), x2: 90, y2: y(127), stroke: AM, "stroke-width": 6, "stroke-linecap": "round" }, svg);
    e.efT = txt(svg, 80, y(127) + 8, "127 V", { "text-anchor": "end", fill: RT, "font-size": 22, opacity: 0 });
    e.c = el("path", { fill: "none", stroke: ROXO, "stroke-width": 5, "stroke-linecap": "round" }, svg);
    e.y = y;
    return e;
  }, function (e, t) {
    var fim = 90 + 690 * Math.min(1, t / 4);
    e.c.setAttribute("d", caminho(function (x) { return e.y(180 * Math.sin(TAU * (x - 90) / 345)); }, 90, fim, 3));
    var f = Math.max(0, Math.min(1, (t - 4) / 1.5));
    e.ef.setAttribute("x2", 90 + 690 * f);
    e.efT.setAttribute("opacity", f > 0 ? 1 : 0);
  }, 6);

  /* ---------- ca-transformador: o fluxo variável (bolinhas) circula pelo núcleo de ferro e liga as duas bobinas.
     A seta do fluxo troca de sentido junto com a corrente alternada do primário; o secundário tem mais espiras
     (elevador) ou menos (abaixador), conforme data-tipo. */
  window.QuarksAnimacoes["ca-transformador"] = laco(function (box) {
    var abaixa = box.getAttribute("data-tipo") === "abaixador";
    var svg = svgBase(box, 820, 470), e = {};
    /* núcleo */
    el("path", { d: "M220 70 H600 V400 H220 Z M290 140 V330 H530 V140 Z", fill: "#C9C3DD", "fill-rule": "evenodd", stroke: CINZA, "stroke-width": 3 }, svg);
    for (var k = 0; k < 6; k++) el("line", { x1: 220 + k * 3, y1: 70, x2: 220 + k * 3, y2: 70, stroke: "none" }, svg);
    /* bolinhas do fluxo no caminho central do núcleo */
    e.bol = [];
    for (var i = 0; i < 14; i++) e.bol.push(el("circle", { r: 7, fill: CAMPO, opacity: 0.75 }, svg));
    /* bobinas */
    var n1 = abaixa ? 9 : 4, n2 = abaixa ? 4 : 9;
    function bobina(x, n, cor) {
      var h = 230, y0 = 120;
      for (var j = 0; j < n; j++) {
        var yy = y0 + (j + 0.5) * h / n;
        el("ellipse", { cx: x, cy: yy, rx: 52, ry: 10, fill: "none", stroke: cor, "stroke-width": 6 }, svg);
      }
    }
    bobina(255, n1, D);
    bobina(565, n2, ROXO);
    /* fios */
    el("path", { d: "M203 132 H110 M203 338 H110", stroke: D, "stroke-width": 5, fill: "none" }, svg);
    el("path", { d: "M617 132 H710 M617 338 H710", stroke: ROXO, "stroke-width": 5, fill: "none" }, svg);
    el("circle", { cx: 80, cy: 235, r: 40, fill: "#fff", stroke: D, "stroke-width": 5 }, svg);
    txt(svg, 80, 248, "~", { "text-anchor": "middle", fill: D, "font-size": 46 });
    el("path", { d: "M110 132 H80 V195 M80 275 V338 H110", stroke: D, "stroke-width": 5, fill: "none" }, svg);
    el("rect", { x: 712, y: 190, width: 50, height: 90, rx: 10, fill: LIL, stroke: ROXO, "stroke-width": 4 }, svg);
    el("path", { d: "M710 132 H737 V190 M737 280 V338 H710", stroke: ROXO, "stroke-width": 5, fill: "none" }, svg);
    txt(svg, 255, 445, "primário: N₁ = " + n1 + " espiras", { "text-anchor": "middle", fill: DF, "font-size": 22 });
    txt(svg, 565, 445, "secundário: N₂ = " + n2, { "text-anchor": "middle", fill: RT, "font-size": 22 });
    txt(svg, 410, 50, "núcleo de ferro: leva o fluxo variável", { "text-anchor": "middle", fill: CINZA, "font-size": 21 });
    txt(svg, 737, 395, abaixa ? "U₂ < U₁" : "U₂ > U₁", { "text-anchor": "middle", fill: RT, "font-size": 22 });
    e.lamp = el("circle", { cx: 737, cy: 235, r: 18, fill: AM, opacity: 0.2 }, svg);
    return e;
  }, function (e, t) {
    /* caminho retangular pelo meio do núcleo: perímetro de (255,105)-(565,105)-(565,365)-(255,365) */
    var pts = [[255, 105], [565, 105], [565, 365], [255, 365]], lados = [310, 260, 310, 260], tot = 1140;
    var fase = TAU * t / 4, desl = 120 * Math.sin(fase) * 0.9; /* vai e volta: corrente alternada */
    for (var i = 0; i < e.bol.length; i++) {
      var s = ((i * tot / e.bol.length + desl) % tot + tot) % tot, k = 0;
      while (s > lados[k]) { s -= lados[k]; k++; }
      var a = pts[k], b = pts[(k + 1) % 4], f = s / lados[k];
      e.bol[i].setAttribute("cx", a[0] + (b[0] - a[0]) * f);
      e.bol[i].setAttribute("cy", a[1] + (b[1] - a[1]) * f);
    }
    e.lamp.setAttribute("opacity", (0.25 + 0.6 * Math.abs(Math.cos(fase))).toFixed(2));
  }, 0.5);

  /* ---------- ca-transmissao: usina → elevador → linha → abaixador (subestação e poste) → casa.
     A tensão de cada trecho aparece; pulsos de energia correm pela linha. */
  window.QuarksAnimacoes["ca-transmissao"] = laco(function (box) {
    var svg = svgBase(box, 1060, 330), e = {};
    var Y = 150;
    function caixa(x, w, rot1, rot2, cor) {
      el("rect", { x: x, y: Y - 45, width: w, height: 90, rx: 18, fill: "#fff", stroke: cor, "stroke-width": 4 }, svg);
      txt(svg, x + w / 2, Y - 6, rot1, { "text-anchor": "middle", fill: cor, "font-size": 20 });
      txt(svg, x + w / 2, Y + 22, rot2, { "text-anchor": "middle", fill: CINZA, "font-size": 18 });
    }
    caixa(0, 130, "usina", "gerador", D);
    caixa(190, 130, "elevador", "transformador", ROXO);
    caixa(610, 140, "subestação", "abaixa", ROXO);
    caixa(800, 110, "poste", "abaixa", ROXO);
    caixa(950, 110, "casa", "tomada", D);
    el("line", { x1: 130, y1: Y, x2: 190, y2: Y, stroke: CAR, "stroke-width": 4 }, svg);
    el("line", { x1: 320, y1: Y, x2: 610, y2: Y, stroke: CAR, "stroke-width": 6 }, svg);
    el("line", { x1: 750, y1: Y, x2: 800, y2: Y, stroke: CAR, "stroke-width": 4 }, svg);
    el("line", { x1: 910, y1: Y, x2: 950, y2: Y, stroke: CAR, "stroke-width": 4 }, svg);
    /* torres */
    [380, 465, 550].forEach(function (x) {
      el("path", { d: "M" + (x - 18) + " " + (Y + 110) + " L" + x + " " + (Y - 4) + " L" + (x + 18) + " " + (Y + 110), fill: "none", stroke: CINZA, "stroke-width": 3 }, svg);
    });
    txt(svg, 160, Y + 90, "≈ 13,8 kV", { "text-anchor": "middle", fill: DF, "font-size": 20 });
    txt(svg, 465, Y - 24, "linha: centenas de kV", { "text-anchor": "middle", fill: RT, "font-size": 22 });
    txt(svg, 465, Y + 150, "corrente pequena, perda R·i² pequena", { "text-anchor": "middle", fill: CINZA, "font-size": 19 });
    txt(svg, 775, Y + 90, "≈ 13,8 kV", { "text-anchor": "middle", fill: DF, "font-size": 20 });
    txt(svg, 1005, Y + 90, "127 V ou 220 V", { "text-anchor": "middle", fill: DF, "font-size": 20 });
    e.p = [];
    for (var i = 0; i < 6; i++) e.p.push(el("circle", { r: 8, cy: Y, fill: AM, stroke: CAR, "stroke-width": 2 }, svg));
    return e;
  }, function (e, t) {
    for (var i = 0; i < e.p.length; i++) {
      var s = ((t * 0.35 + i / e.p.length) % 1), x = 70 + s * 930;
      e.p[i].setAttribute("cx", x);
      /* só aparece nos fios, entre as caixas */
      var fio = (x > 130 && x < 190) || (x > 320 && x < 610) || (x > 750 && x < 800) || (x > 910 && x < 950);
      e.p[i].setAttribute("opacity", fio ? 1 : 0);
    }
  }, 0.3);
})();
