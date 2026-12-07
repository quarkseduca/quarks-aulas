/* Animações das partes de Associação de resistores (Física, PISM III).
   Todas começam por "ci-as-" (circuitos, associação). Só rodam na tela aberta, depois do clique que mostra a figura,
   e ficam paradas quando o sistema pede menos movimento (prefers-reduced-motion).
   As bolinhas amarelas mostram o sentido convencional da corrente (saem do polo +); a velocidade delas é
   proporcional à corrente de cada trecho, com o mesmo espaçamento (mais corrente, mais bolinhas passando por segundo).
   Os números são os dos exemplos da apostila (cap. 9.7): série 2, 4 e 6 Ω em 24 V (2 A); paralelo 6 Ω e 3 Ω em 12 V
   (2 A, 4 A e 6 A); lâmpada de 20 Ω com reostato em 12 V; misto 4 Ω + (12 Ω // 6 Ω) em 24 V (3 A, 1 A e 2 A);
   três lâmpadas de 4 Ω em 12 V com a do meio em curto (1 A para 1,5 A; 4 W para 9 W);
   lâmpadas de 60 W e 15 W (120 V) em série e em paralelo. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var ROXO = "#6551D1", AM = "#FFD10C", CAR = "#292B2C", CINZA = "#5E5A70", LILAS = "#F1EEFD";
  var D = "#0F8B8D", DF = "#0B6B6D", BAT = "#052E30";

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": 800, "font-size": 28, fill: CAR }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function reduz() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function fmt(n, casas) { return n.toFixed(casas || 0).replace(".", ","); }
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  function fio(g, pts, at) {
    return el("polyline", Object.assign({ points: pts.map(function (q) { return q.join(","); }).join(" "), fill: "none", stroke: CAR, "stroke-width": 5, "stroke-linejoin": "round", "stroke-linecap": "round" }, at || {}), g);
  }
  /* resistor em zigue-zague: horizontal (de x até x + L) ou vertical (de y até y + L) */
  function resH(g, x, y, L) {
    var n = 6, p = "M" + x + " " + y, d = L / (2 * n);
    for (var i = 0; i < 2 * n; i++) p += " L" + (x + d * (i + 0.5)) + " " + (y + (i % 2 ? 13 : -13));
    return el("path", { d: p + " L" + (x + L) + " " + y, fill: "none", stroke: DF, "stroke-width": 5, "stroke-linejoin": "round" }, g);
  }
  function resV(g, x, y, L) {
    var n = 6, p = "M" + x + " " + y, d = L / (2 * n);
    for (var i = 0; i < 2 * n; i++) p += " L" + (x + (i % 2 ? 13 : -13)) + " " + (y + d * (i + 0.5));
    return el("path", { d: p + " L" + x + " " + (y + L), fill: "none", stroke: DF, "stroke-width": 5, "stroke-linejoin": "round" }, g);
  }
  /* gerador na vertical, polo + em cima (traço longo e fino), polo − embaixo (traço curto e grosso) */
  function bateria(g, x, y, rot) {
    el("rect", { x: x - 40, y: y - 26, width: 80, height: 52, fill: "#fff" }, g);
    el("line", { x1: x - 34, y1: y - 9, x2: x + 34, y2: y - 9, stroke: BAT, "stroke-width": 5 }, g);
    el("rect", { x: x - 18, y: y + 4, width: 36, height: 12, fill: BAT }, g);
    txt(g, x + 46, y - 18, "+", { "font-size": 26 });
    txt(g, x + 46, y + 32, "−", { "font-size": 26 });
    if (rot) txt(g, x - 52, y + 10, rot, { "font-size": 28, "text-anchor": "end" });
  }
  /* lâmpada: brilho (círculo amarelo atrás) e o símbolo de círculo com X */
  function lampada(g, x, y, rot, rotAcima) {
    var brilho = el("circle", { cx: x, cy: y, r: 30, fill: AM, opacity: 0 }, g);
    el("circle", { cx: x, cy: y, r: 26, fill: "#fff", "fill-opacity": 0.55, stroke: DF, "stroke-width": 5 }, g);
    el("path", { d: "M" + (x - 18) + " " + (y - 18) + " L" + (x + 18) + " " + (y + 18) + " M" + (x + 18) + " " + (y - 18) + " L" + (x - 18) + " " + (y + 18), stroke: DF, "stroke-width": 4 }, g);
    if (rot) txt(g, x, rotAcima === false ? y + 64 : y - 42, rot, { "text-anchor": "middle", "font-size": 28 });
    return brilho;
  }
  function luz(b, P, Pmax) {
    var f = Math.max(0, Math.min(1, P / Pmax));
    b.setAttribute("r", (28 + 40 * Math.sqrt(f)).toFixed(1));
    b.setAttribute("opacity", (0.15 + 0.75 * f).toFixed(2));
  }
  function no(g, x, y) { el("circle", { cx: x, cy: y, r: 9, fill: CAR }, g); }
  /* bolinhas da corrente ao longo de uma polilinha; vel em px/s (proporcional à corrente) */
  function trecho(g, pts, vel) {
    var seg = [], tot = 0;
    for (var i = 1; i < pts.length; i++) {
      var l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      seg.push([pts[i - 1], pts[i], l]); tot += l;
    }
    var GAP = 56, n = Math.max(1, Math.round(tot / GAP)), bol = [];
    for (var k = 0; k < n; k++) bol.push(el("circle", { r: 7, fill: AM, stroke: CAR, "stroke-width": 2 }, g));
    return {
      vel: vel,
      poe: function (t) {
        var self = this;
        bol.forEach(function (c, k) {
          var s = ((k * tot / n + self.vel * t) % tot + tot) % tot;
          for (var j = 0; j < seg.length; j++) {
            if (s <= seg[j][2] || j === seg.length - 1) {
              var a = seg[j][0], b = seg[j][1], q = seg[j][2] ? Math.min(1, s / seg[j][2]) : 0;
              c.setAttribute("cx", (a[0] + (b[0] - a[0]) * q).toFixed(1));
              c.setAttribute("cy", (a[1] + (b[1] - a[1]) * q).toFixed(1));
              return;
            }
            s -= seg[j][2];
          }
        });
      },
      some: function (v) { bol.forEach(function (c) { c.setAttribute("opacity", v); }); }
    };
  }
  /* corrente contínua: desenha(estado, t) o tempo todo */
  function continua(monta, desenha) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, 0.4); return; }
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
  }
  /* ida e volta lenta entre dois estados (u de 0 a DUR, parado PAUSA nas pontas) e t contínuo */
  function vaiVolta(monta, desenha, DUR, PAUSA) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, DUR, 0.4); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var t = (agora - t0) / 1000, ciclo = 2 * (DUR + PAUSA), c = t % ciclo;
          var u = c < DUR + PAUSA ? Math.min(DUR, c) : Math.max(0, DUR - (c - DUR - PAUSA));
          desenha(e, u, t);
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); }
    };
  }
  var V1 = 26; /* px/s para 1 A */

  /* ---------- ci-as-serie: 2 Ω, 4 Ω e 6 Ω em série com 24 V. Um caminho só: as bolinhas passam com a mesma
     velocidade em todos os resistores (2 A); embaixo de cada um, a tensão que ele recebe (4, 8 e 12 V). */
  window.QuarksAnimacoes["ci-as-serie"] = (function () {
    function monta(box) {
      var svg = svgBase(box, 820, 440), e = {};
      var X0 = 90, X1 = 770, Y0 = 90, Y1 = 330;
      fio(svg, [[X0, 210], [X0, Y0], [150, Y0]]);
      resH(svg, 150, Y0, 130); fio(svg, [[280, Y0], [350, Y0]]);
      resH(svg, 350, Y0, 130); fio(svg, [[480, Y0], [550, Y0]]);
      resH(svg, 550, Y0, 130); fio(svg, [[680, Y0], [X1, Y0], [X1, Y1], [X0, Y1], [X0, 210]]);
      bateria(svg, X0, 210, "24 V");
      [["2 Ω", 215], ["4 Ω", 415], ["6 Ω", 615]].forEach(function (q) { txt(svg, q[1], Y0 - 32, q[0], { "text-anchor": "middle" }); });
      e.u = [["4 V", 215], ["8 V", 415], ["12 V", 615]].map(function (q) { return txt(svg, q[1], Y0 + 58, q[0], { "text-anchor": "middle", fill: ROXO, "font-size": 30 }); });
      txt(svg, 430, Y1 + 60, "i = 2 A em todos", { "text-anchor": "middle", fill: DF });
      e.c = trecho(svg, [[X0, 180], [X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1], [X0, 240]], 2 * V1);
      return e;
    }
    function desenha(e, t) { e.c.poe(t); }
    return continua(monta, desenha);
  })();

  /* ---------- ci-as-reostato: lâmpada de 20 Ω em série com um reostato de cursor (de 0 a 20 Ω), em 12 V.
     O cursor desliza devagar: mais fio usado, mais resistência, menos corrente, lâmpada mais fraca. */
  window.QuarksAnimacoes["ci-as-reostato"] = (function () {
    var XR = 330, LR = 300, YR = 110;
    function monta(box) {
      var svg = svgBase(box, 820, 460), e = {};
      fio(svg, [[90, 230], [90, YR], [XR, YR]]);
      /* reostato: fio enrolado (zigue-zague) com o cursor */
      resH(svg, XR, YR, LR);
      e.cursor = el("path", { d: "", fill: "none", stroke: ROXO, "stroke-width": 5, "stroke-linejoin": "round" }, svg);
      e.seta = el("path", { d: "", fill: ROXO }, svg);
      fio(svg, [[XR + LR, YR], [XR + LR + 40, YR]], { stroke: "#B8B3CC" });
      fio(svg, [[740, 40], [740, 234]]);
      e.lamp = lampada(svg, 740, 260, "", false);
      fio(svg, [[740, 286], [740, 360], [90, 360], [90, 230]]);
      txt(svg, 780, 268, "20 Ω", { "font-size": 26 });
      bateria(svg, 90, 230, "12 V");
      txt(svg, XR + LR / 2, YR + 62, "reostato", { "text-anchor": "middle", fill: CINZA, "font-size": 24 });
      e.rot = txt(svg, 200, 430, "", { "font-size": 30, fill: ROXO });
      return e;
    }
    function desenha(e, u) {
      var f = suave(u / 5), R = 20 * f, x = XR + LR * f, i = 12 / (20 + R);
      /* o cursor liga o ponto x do fio ao circuito de cima */
      e.cursor.setAttribute("d", "M" + x + " " + (YR - 18) + " L" + x + " 40 L740 40");
      e.seta.setAttribute("d", "M" + x + " " + (YR - 14) + " l-9 -16 h18 z");
      luz(e.lamp, 20 * i * i, 7.2);
      e.rot.textContent = "R do reostato = " + fmt(R, 0) + " Ω  ·  i = " + fmt(i, 2) + " A";
    }
    return vaiVolta(monta, desenha, 5, 1.5);
  })();

  /* ---------- ci-as-paralelo: 6 Ω e 3 Ω em paralelo com 12 V. A corrente de 6 A chega ao nó e se divide:
     2 A no ramo de 6 Ω e 4 A no de 3 Ω (o dobro de bolinhas por segundo no caminho mais fácil). */
  window.QuarksAnimacoes["ci-as-paralelo"] = (function () {
    function monta(box) {
      var svg = svgBase(box, 820, 440), e = {};
      var X0 = 90, XA = 450, XB = 700, Y0 = 70, Y1 = 350;
      fio(svg, [[X0, 210], [X0, Y0], [XB, Y0], [XB, 140]]);
      fio(svg, [[XA, Y0], [XA, 140]]);
      resV(svg, XA, 140, 140); resV(svg, XB, 140, 140);
      fio(svg, [[XA, 280], [XA, Y1]]); fio(svg, [[XB, 280], [XB, Y1], [X0, Y1], [X0, 210]]);
      no(svg, XA, Y0); no(svg, XA, Y1);
      bateria(svg, X0, 210, "12 V");
      txt(svg, XA + 30, 220, "6 Ω", {}); txt(svg, XB + 30, 220, "3 Ω", {});
      txt(svg, XA - 22, 120, "2 A", { "text-anchor": "end", fill: ROXO });
      txt(svg, XB - 22, 120, "4 A", { "text-anchor": "end", fill: ROXO });
      txt(svg, 270, Y0 - 22, "6 A", { "text-anchor": "middle", fill: ROXO });
      txt(svg, 270, Y1 + 50, "6 A", { "text-anchor": "middle", fill: ROXO });
      e.c = [
        trecho(svg, [[X0, 180], [X0, Y0], [XA, Y0]], 6 * V1),
        trecho(svg, [[XA, Y0], [XA, Y1]], 2 * V1),
        trecho(svg, [[XA, Y0], [XB, Y0], [XB, Y1], [XA, Y1]], 4 * V1),
        trecho(svg, [[XA, Y1], [X0, Y1], [X0, 240]], 6 * V1)
      ];
      return e;
    }
    function desenha(e, t) { e.c.forEach(function (c) { c.poe(t); }); }
    return continua(monta, desenha);
  })();

  /* ---------- ci-as-brilho: lâmpadas de 60 W e 15 W (120 V) ligadas a 120 V, em série (2,4 W e 9,6 W) e em
     paralelo (60 W e 15 W). Acendem uma vez, devagar, até o brilho certo, e ficam. */
  window.QuarksAnimacoes["ci-as-brilho"] = (function () {
    function circ(svg, x0, paralelo) {
      fio(svg, [[x0, 200], [x0, 70], [x0 + 330, 70], [x0 + 330, 330], [x0, 330], [x0, 200]]);
      bateria(svg, x0, 200, "");
      var a, b;
      if (paralelo) {
        fio(svg, [[x0 + 170, 70], [x0 + 170, 330]]);
        no(svg, x0 + 170, 70); no(svg, x0 + 170, 330);
        el("rect", { x: x0 + 140, y: 170, width: 60, height: 60, fill: "#fff" }, svg);
        el("rect", { x: x0 + 300, y: 170, width: 60, height: 60, fill: "#fff" }, svg);
        fio(svg, [[x0 + 170, 160], [x0 + 170, 240]]); fio(svg, [[x0 + 330, 160], [x0 + 330, 240]]);
        a = lampada(svg, x0 + 170, 200, ""); b = lampada(svg, x0 + 330, 200, "");
        txt(svg, x0 + 128, 210, "60 W", { "text-anchor": "end", "font-size": 24, fill: CINZA });
        txt(svg, x0 + 372, 210, "15 W", { "font-size": 24, fill: CINZA });
      } else {
        el("rect", { x: x0 + 100, y: 40, width: 60, height: 60, fill: "#fff" }, svg);
        el("rect", { x: x0 + 220, y: 40, width: 60, height: 60, fill: "#fff" }, svg);
        fio(svg, [[x0 + 90, 70], [x0 + 290, 70]]);
        a = lampada(svg, x0 + 130, 70, "60 W"); b = lampada(svg, x0 + 250, 70, "15 W");
      }
      return [a, b];
    }
    function monta(box) {
      var svg = svgBase(box, 840, 450), e = {};
      e.s = circ(svg, 40, false); e.p = circ(svg, 470, true);
      txt(svg, 205, 400, "em série", { "text-anchor": "middle", fill: ROXO });
      txt(svg, 635, 400, "em paralelo", { "text-anchor": "middle", fill: ROXO });
      e.ps = txt(svg, 205, 440, "", { "text-anchor": "middle", "font-size": 24, fill: CINZA });
      e.pp = txt(svg, 635, 440, "", { "text-anchor": "middle", "font-size": 24, fill: CINZA });
      return e;
    }
    function desenha(e, u) {
      var f = suave(u);
      luz(e.s[0], 2.4 * f, 60); luz(e.s[1], 9.6 * f, 60);
      luz(e.p[0], 60 * f, 60); luz(e.p[1], 15 * f, 60);
      e.ps.textContent = u >= 1 ? "2,4 W e 9,6 W" : "";
      e.pp.textContent = u >= 1 ? "60 W e 15 W" : "";
    }
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, 1); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var u = Math.min(1, (agora - t0) / 2500);
          desenha(e, u);
          if (u < 1) requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 0); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0); }
    };
  })();

  /* ---------- ci-as-mista: 4 Ω em série com 12 Ω // 6 Ω, em 24 V. Os 3 A passam pelo de 4 Ω e se dividem em X:
     1 A no de 12 Ω e 2 A no de 6 Ω. */
  window.QuarksAnimacoes["ci-as-mista"] = (function () {
    function monta(box) {
      var svg = svgBase(box, 820, 440), e = {};
      var X0 = 90, XA = 470, XB = 700, Y0 = 70, Y1 = 350;
      fio(svg, [[X0, 210], [X0, Y0], [170, Y0]]); resH(svg, 170, Y0, 140);
      fio(svg, [[310, Y0], [XB, Y0], [XB, 140]]); fio(svg, [[XA, Y0], [XA, 140]]);
      resV(svg, XA, 140, 140); resV(svg, XB, 140, 140);
      fio(svg, [[XA, 280], [XA, Y1]]); fio(svg, [[XB, 280], [XB, Y1], [X0, Y1], [X0, 210]]);
      no(svg, XA, Y0); no(svg, XA, Y1);
      bateria(svg, X0, 210, "24 V");
      txt(svg, 240, Y0 - 30, "4 Ω", { "text-anchor": "middle" });
      txt(svg, XA + 28, 220, "12 Ω", {}); txt(svg, XB + 28, 220, "6 Ω", {});
      txt(svg, XA, Y0 - 22, "X", { "text-anchor": "middle", "font-size": 26 });
      txt(svg, XA, Y1 + 40, "Y", { "text-anchor": "middle", "font-size": 26 });
      txt(svg, XA - 20, 120, "1 A", { "text-anchor": "end", fill: ROXO });
      txt(svg, XB - 20, 120, "2 A", { "text-anchor": "end", fill: ROXO });
      txt(svg, 240, Y0 + 56, "3 A", { "text-anchor": "middle", fill: ROXO });
      e.c = [
        trecho(svg, [[X0, 180], [X0, Y0], [XA, Y0]], 3 * V1),
        trecho(svg, [[XA, Y0], [XA, Y1]], 1 * V1),
        trecho(svg, [[XA, Y0], [XB, Y0], [XB, Y1], [XA, Y1]], 2 * V1),
        trecho(svg, [[XA, Y1], [X0, Y1], [X0, 240]], 3 * V1)
      ];
      return e;
    }
    function desenha(e, t) { e.c.forEach(function (c) { c.poe(t); }); }
    return continua(monta, desenha);
  })();

  /* ---------- ci-as-curto: três lâmpadas iguais (4 Ω) em série com 12 V. Um fio aparece devagar nos terminais de L2:
     a corrente pega o atalho, L2 apaga e L1 e L3 brilham mais (1 A para 1,5 A; 4 W para 9 W). Depois o fio sai. */
  window.QuarksAnimacoes["ci-as-curto"] = (function () {
    var X0 = 90, X1 = 760, Y0 = 110, Y1 = 350, XL = [230, 425, 620];
    function monta(box) {
      var svg = svgBase(box, 820, 460), e = {};
      fio(svg, [[X0, 230], [X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1], [X0, 230]]);
      bateria(svg, X0, 230, "12 V");
      e.l = XL.map(function (x, k) {
        el("rect", { x: x - 32, y: Y0 - 32, width: 64, height: 64, fill: "#fff" }, svg);
        return lampada(svg, x, Y0, "L" + (k + 1));
      });
      no(svg, XL[1] - 70, Y0); no(svg, XL[1] + 70, Y0);
      e.fio = el("polyline", { points: (XL[1] - 70) + "," + Y0 + " " + (XL[1] - 70) + ",30 " + (XL[1] + 70) + ",30 " + (XL[1] + 70) + "," + Y0, fill: "none", stroke: D, "stroke-width": 7, "stroke-linejoin": "round", opacity: 0 }, svg);
      e.fioT = txt(svg, XL[1] + 84, 38, "fio", { "font-size": 26, fill: DF, opacity: 0 });
      e.cAntes = trecho(svg, [[X0, 200], [X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1], [X0, 260]], V1);
      e.cDepois = trecho(svg, [[X0, 200], [X0, Y0], [XL[1] - 70, Y0], [XL[1] - 70, 30], [XL[1] + 70, 30], [XL[1] + 70, Y0], [X1, Y0], [X1, Y1], [X0, Y1], [X0, 260]], 1.5 * V1);
      e.rot = txt(svg, 425, Y1 + 66, "", { "text-anchor": "middle", "font-size": 30, fill: ROXO });
      return e;
    }
    function desenha(e, u, t) {
      var w = suave(u / 1.5);
      e.fio.setAttribute("opacity", w); e.fioT.setAttribute("opacity", w);
      var curto = w > 0.5;
      e.cAntes.some(curto ? 0 : 1); e.cDepois.some(curto ? 1 : 0);
      (curto ? e.cDepois : e.cAntes).poe(t);
      var P = 4 + 5 * w; /* 4 W antes, 9 W depois */
      luz(e.l[0], P, 9); luz(e.l[2], P, 9); luz(e.l[1], 4 * (1 - w), 9);
      e.rot.textContent = curto ? "L2 em curto: i = 1,5 A · L1 e L3 com 9 W" : "Sem o fio: i = 1 A · cada lâmpada com 4 W";
    }
    return vaiVolta(monta, desenha, 1.5, 4);
  })();

  document.addEventListener("DOMContentLoaded", function () {
    ["ci-as-serie", "ci-as-reostato", "ci-as-paralelo", "ci-as-brilho", "ci-as-mista", "ci-as-curto"].forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
