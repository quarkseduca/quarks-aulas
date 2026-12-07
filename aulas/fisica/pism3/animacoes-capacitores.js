/* Animações das partes de Capacitores (Física, PISM III).
   Todas começam por "cp-cap-" (o prefixo cp- é das partes de Capacitores; "cp-cap-" evita nome igual ao de outras partes).
   Só rodam na tela aberta, depois do clique que mostra a figura; com prefers-reduced-motion ficam paradas no quadro final.
   Cores de todo o curso: carga positiva vermelho-alaranjado, carga negativa roxo, campo elétrico na cor da Física.
   Os números escritos são os dos exemplos da apostila (cap. 9, seção 9.4). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var ROXO = "#6551D1", CAR = "#292B2C", CINZA = "#5E5A70", LIN = "#DCD6F3", LILAS = "#F1EEFD", AM = "#FFD10C";
  var D = "#0F8B8D", DF = "#0B6B6D", DC = "#E0F4F4", POS = "#E4572E", NEG = "#6551D1", METAL = "#8F8AA6";

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": 800, "font-size": 26, fill: CAR, "text-anchor": "middle" }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function reduz() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function fmt(n, c) { return n.toFixed(c || 0).replace(".", ","); }
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  function sinal(pai, x, y, pos, r) {
    r = r || 11;
    var g = el("g", {}, pai);
    el("circle", { cx: x, cy: y, r: r, fill: pos ? POS : NEG }, g);
    el("line", { x1: x - r * 0.55, y1: y, x2: x + r * 0.55, y2: y, stroke: "#fff", "stroke-width": 3, "stroke-linecap": "round" }, g);
    if (pos) el("line", { x1: x, y1: y - r * 0.55, x2: x, y2: y + r * 0.55, stroke: "#fff", "stroke-width": 3, "stroke-linecap": "round" }, g);
    return g;
  }
  function seta(pai, x1, y1, x2, y2, cor, w) {
    var g = el("g", {}, pai), a = Math.atan2(y2 - y1, x2 - x1), c = 12;
    el("line", { x1: x1, y1: y1, x2: x2 - c * Math.cos(a) * 0.8, y2: y2 - c * Math.sin(a) * 0.8, stroke: cor, "stroke-width": w || 3 }, g);
    el("path", { d: "M" + x2 + " " + y2 + " L" + (x2 - c * Math.cos(a - 0.45)) + " " + (y2 - c * Math.sin(a - 0.45)) + " L" + (x2 - c * Math.cos(a + 0.45)) + " " + (y2 - c * Math.sin(a + 0.45)) + " Z", fill: cor }, g);
    return g;
  }
  /* Toca uma vez (de 0 a DUR s) e fica no quadro final. desenha(estado, u em s, t contínuo). */
  function umaVez(monta, desenha, DUR, segue) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, DUR, DUR); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var t = (agora - t0) / 1000;
          desenha(e, Math.min(DUR, t), t);
          if (t < DUR || segue) requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); }
    };
  }
  /* Vai e volta devagar: u de 0 a DUR, parado PAUSA nas duas pontas. */
  function vaiVolta(monta, desenha, DUR, PAUSA) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, DUR, 0); return; }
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
  /* ponto ao longo de uma poligonal fechada ou aberta (s de 0 a 1) */
  function caminho(pts) {
    var seg = [], tot = 0;
    for (var i = 0; i < pts.length - 1; i++) {
      var l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
      seg.push(l); tot += l;
    }
    return function (s) {
      s = ((s % 1) + 1) % 1;
      var d = s * tot;
      for (var i = 0; i < seg.length; i++) {
        if (d <= seg[i]) { var f = d / seg[i]; return [pts[i][0] + f * (pts[i + 1][0] - pts[i][0]), pts[i][1] + f * (pts[i + 1][1] - pts[i][1])]; }
        d -= seg[i];
      }
      return pts[pts.length - 1];
    };
  }
  function bateria(g, x, y, rot) {
    /* pilha vertical: traço longo (+) em cima, curto (−) embaixo */
    el("line", { x1: x - 34, y1: y - 9, x2: x + 34, y2: y - 9, stroke: CAR, "stroke-width": 5 }, g);
    el("rect", { x: x - 18, y: y + 2, width: 36, height: 12, fill: CAR }, g);
    txt(g, x + 50, y - 12, "+", { "font-size": 26, fill: POS });
    txt(g, x + 50, y + 22, "−", { "font-size": 26, fill: NEG });
    if (rot) txt(g, x - 52, y + 10, rot, { "font-size": 24, "text-anchor": "end", fill: CINZA });
  }

  /* ---------- cp-cap-esferas: esfera A (R = 10 cm, +8 nC) ligada por um fio à esfera B (R = 30 cm, neutra).
     As cargas se repartem até o potencial ficar igual: 2 nC e 6 nC, 180 V nas duas (A estava a 720 V). ---------- */
  window.QuarksAnimacoes["cp-cap-esferas"] = (function () {
    var AX = 150, AY = 250, AR = 50, BX = 560, BY = 250, BR = 150, N = 8;
    function posA(i, n) { var a = -Math.PI / 2 + i * 2 * Math.PI / n; return [AX + (AR - 15) * Math.cos(a), AY + (AR - 15) * Math.sin(a)]; }
    function posB(i, n) { var a = Math.PI + 0.35 + i * 2 * Math.PI / n; return [BX + (BR - 18) * Math.cos(a), BY + (BR - 18) * Math.sin(a)]; }
    function monta(box) {
      var s = svgBase(box, 820, 520), e = {};
      el("line", { x1: AX + AR, y1: AY, x2: BX - BR, y2: BY, stroke: METAL, "stroke-width": 6, "stroke-linecap": "round" }, s);
      el("circle", { cx: AX, cy: AY, r: AR, fill: "#EEF0F4", stroke: METAL, "stroke-width": 4 }, s);
      el("circle", { cx: BX, cy: BY, r: BR, fill: "#EEF0F4", stroke: METAL, "stroke-width": 4 }, s);
      txt(s, AX, AY + AR + 40, "A (R)", { fill: CINZA });
      txt(s, BX, BY + BR + 40, "B (3R)", { fill: CINZA });
      e.cargas = [];
      for (var i = 0; i < N; i++) e.cargas.push(sinal(s, 0, 0, true, 10));
      e.qa = txt(s, AX, 70, "", { "font-size": 28 });
      e.va = txt(s, AX, 104, "", { "font-size": 28, fill: D });
      e.qb = txt(s, BX + 40, 50, "", { "font-size": 28 });
      e.vb = txt(s, BX + 40, 84, "", { "font-size": 28, fill: D });
      return e;
    }
    function desenha(e, u) {
      var f = suave((u - 0.6) / 4);
      /* as 6 cargas que mudam de esfera passam pelo fio uma depois da outra */
      for (var i = 0; i < N; i++) {
        var p;
        if (i < 2) p = posA(i * 4, N); /* ficam em A: ocupam pontos opostos no fim */
        else {
          var k = i - 2, g = suave(f * 1.6 - k * 0.12);
          var a = posA(i, N), b = posB(k, 6);
          if (g <= 0) p = a;
          else if (g >= 1) p = b;
          else {
            var meio1 = [AX + AR, AY], meio2 = [BX - BR, BY];
            if (g < 0.2) { var h = g / 0.2; p = [a[0] + h * (meio1[0] - a[0]), a[1] + h * (meio1[1] - a[1])]; }
            else if (g < 0.8) { var h2 = (g - 0.2) / 0.6; p = [meio1[0] + h2 * (meio2[0] - meio1[0]), meio1[1]]; }
            else { var h3 = (g - 0.8) / 0.2; p = [meio2[0] + h3 * (b[0] - meio2[0]), meio2[1] + h3 * (b[1] - meio2[1])]; }
          }
        }
        if (i < 2 && f < 0.5) p = posA(i, N);
        e.cargas[i].setAttribute("transform", "translate(" + p[0] + "," + p[1] + ")");
      }
      var qa = 8 - 6 * f, qb = 6 * f;
      e.qa.textContent = "Q = " + fmt(qa, 0) + " nC";
      e.qb.textContent = "Q = " + fmt(qb, 0) + " nC";
      e.va.textContent = "V = " + fmt(9e9 * qa * 1e-9 / 0.1, 0) + " V";
      e.vb.textContent = "V = " + fmt(9e9 * qb * 1e-9 / 0.3, 0) + " V";
    }
    return umaVez(monta, desenha, 5.5);
  })();

  /* ---------- cp-cap-carga: capacitor ligado a uma bateria (carga) ou a uma lâmpada (descarga, data-modo="descarga").
     Elétrons andam pelo fio, depressa no começo e cada vez mais devagar; o gráfico Q × t se desenha junto. ---------- */
  window.QuarksAnimacoes["cp-cap-carga"] = (function () {
    var T = 7, TAU = 1.4, NE = 10, NM = 6;
    var circ = [[300, 110], [300, 60], [60, 60], [60, 420], [300, 420], [300, 370]]; /* da placa de cima, pela fonte, até a de baixo */
    function monta(box) {
      var s = svgBase(box, 900, 500), e = { desc: box.dataset.modo === "descarga" }, g = el("g", {}, s);
      el("polyline", { points: circ.map(function (p) { return p.join(","); }).join(" "), fill: "none", stroke: CAR, "stroke-width": 4 }, g);
      el("rect", { x: 30, y: 200, width: 60, height: 80, fill: "#fff" }, g);
      if (e.desc) {
        e.luz = el("circle", { cx: 60, cy: 240, r: 34, fill: AM, opacity: 0 }, g);
        el("circle", { cx: 60, cy: 240, r: 22, fill: "#fff", stroke: CAR, "stroke-width": 4 }, g);
        el("path", { d: "M48 252 Q60 220 72 252", fill: "none", stroke: CAR, "stroke-width": 3 }, g);
        el("line", { x1: 60, y1: 200, x2: 60, y2: 218, stroke: CAR, "stroke-width": 4 }, g);
        el("line", { x1: 60, y1: 262, x2: 60, y2: 280, stroke: CAR, "stroke-width": 4 }, g);
      } else {
        el("line", { x1: 60, y1: 200, x2: 60, y2: 231, stroke: CAR, "stroke-width": 4 }, g);
        el("line", { x1: 60, y1: 245, x2: 60, y2: 280, stroke: CAR, "stroke-width": 4 }, g);
        bateria(g, 60, 240, "");
      }
      /* armaduras */
      el("rect", { x: 210, y: 110, width: 180, height: 14, rx: 4, fill: METAL }, g);
      el("rect", { x: 210, y: 356, width: 180, height: 14, rx: 4, fill: METAL }, g);
      txt(g, 410, 124, "A", { "text-anchor": "start", fill: CINZA });
      txt(g, 410, 370, "B", { "text-anchor": "start", fill: CINZA });
      e.pos = []; e.neg = []; e.linhas = [];
      for (var i = 0; i < NM; i++) {
        var x = 226 + i * 30;
        e.linhas.push(seta(g, x, 140, x, 340, D, 2.5));
        e.pos.push(sinal(g, x, 98, true, 10));
        e.neg.push(sinal(g, x, 382, false, 10));
      }
      e.el = [];
      for (var j = 0; j < NE; j++) e.el.push(el("circle", { r: 7, fill: NEG, stroke: "#fff", "stroke-width": 2 }, g));
      e.cam = caminho(circ);
      /* gráfico Q × t */
      var gx = 500, gy = 420, gw = 360, gh = 300;
      el("line", { x1: gx, y1: gy, x2: gx + gw, y2: gy, stroke: CAR, "stroke-width": 3 }, s);
      el("line", { x1: gx, y1: gy, x2: gx, y2: gy - gh - 10, stroke: CAR, "stroke-width": 3 }, s);
      txt(s, gx + gw, gy + 32, "t", { "font-size": 26, fill: CINZA });
      txt(s, gx - 14, gy - gh - 14, "Q", { "font-size": 26, fill: CINZA });
      el("line", { x1: gx, y1: gy - 260, x2: gx + gw, y2: gy - 260, stroke: LIN, "stroke-width": 2, "stroke-dasharray": "8 6" }, s);
      txt(s, gx + gw, gy - 270, e.desc ? "carga inicial" : "Q = C · U", { "font-size": 22, "text-anchor": "end", fill: CINZA });
      e.curva = el("polyline", { fill: "none", stroke: D, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, s);
      e.gx = gx; e.gy = gy; e.gw = gw;
      return e;
    }
    function frac(e, t) { var c = 1 - Math.exp(-t / TAU); return e.desc ? 1 - c : c; }
    function desenha(e, u) {
      var q = frac(e, u), fl = 1 - Math.exp(-u / TAU); /* fl: quanto de carga já passou pelo fio */
      var k = Math.round(q * NM);
      for (var i = 0; i < NM; i++) {
        var on = i < k;
        e.pos[i].setAttribute("opacity", on ? 1 : 0.08);
        e.neg[i].setAttribute("opacity", on ? 1 : 0.08);
        e.linhas[i].setAttribute("opacity", on ? 1 : 0);
      }
      for (var j = 0; j < NE; j++) {
        var s = j / NE + (e.desc ? -1 : 1) * fl * 1.6;
        var p = e.cam(s);
        e.el[j].setAttribute("cx", p[0]); e.el[j].setAttribute("cy", p[1]);
        e.el[j].setAttribute("opacity", Math.exp(-u / TAU) > 0.03 ? 1 : 0.25);
      }
      if (e.luz) e.luz.setAttribute("opacity", 0.9 * Math.exp(-u / TAU));
      var pts = [], n = 60;
      for (var m = 0; m <= n; m++) {
        var tt = u * m / n;
        pts.push((e.gx + tt / T * e.gw).toFixed(1) + "," + (e.gy - 260 * frac(e, tt)).toFixed(1));
      }
      e.curva.setAttribute("points", pts.join(" "));
    }
    return umaVez(monta, desenha, T);
  })();

  /* ---------- cp-cap-plano: as placas se afastam até a distância dobrar e voltam.
     data-modo="ligado": U fica 12 V, C e Q caem à metade (metade das linhas de campo), E cai à metade.
     data-modo="isolado": Q fica, U dobra, E não muda (as linhas continuam as mesmas). ---------- */
  window.QuarksAnimacoes["cp-cap-plano"] = (function () {
    var D0 = 120, N = 8;
    function monta(box) {
      var s = svgBase(box, 900, 520), e = { lig: box.dataset.modo !== "isolado" };
      e.g = el("g", {}, s);
      e.esq = el("rect", { x: 150, y: 80, width: 14, height: 300, rx: 4, fill: METAL }, s);
      e.dir = el("rect", { y: 80, width: 14, height: 300, rx: 4, fill: METAL }, s);
      e.fio = el("polyline", { fill: "none", stroke: CAR, "stroke-width": 4 }, s);
      if (e.lig) {
        e.bat = el("g", {}, s);
      }
      e.lin = []; e.pos = []; e.neg = [];
      for (var i = 0; i < N; i++) {
        e.lin.push(seta(s, 0, 0, 10, 0, D, 2.5));
        e.pos.push(sinal(s, 0, 0, true, 9));
        e.neg.push(sinal(s, 0, 0, false, 9));
      }
      var rx = 560;
      el("rect", { x: rx - 20, y: 60, width: 340, height: 300, rx: 22, fill: LILAS }, s);
      txt(s, rx + 150, 100, e.lig ? "Ligado à bateria" : "Isolado", { "font-size": 26, fill: ROXO });
      e.v = {};
      ["d", "C", "Q", "U", "E"].forEach(function (k, j) {
        txt(s, rx + 10, 148 + j * 46, k, { "font-size": 28, "text-anchor": "start", fill: CINZA });
        e.v[k] = txt(s, rx + 300, 148 + j * 46, "", { "font-size": 28, "text-anchor": "end" });
      });
      txt(s, rx + 150, 410, e.lig ? "a ddp fica" : "a carga fica", { "font-size": 26, fill: D });
      return e;
    }
    function desenha(e, u) {
      var f = suave(u / 4), d = D0 * (1 + f), x2 = 164 + d;
      e.dir.setAttribute("x", x2);
      if (e.lig) {
        e.fio.setAttribute("points", "157,80 157,30 " + (x2 + 7) + ",30 " + (x2 + 7) + ",80");
        e.bat.innerHTML = "";
        el("rect", { x: (157 + x2 + 7) / 2 - 30, y: 15, width: 60, height: 30, fill: "#fff" }, e.bat);
        var bx = (157 + x2 + 7) / 2;
        el("line", { x1: bx - 8, y1: 8, x2: bx - 8, y2: 52, stroke: CAR, "stroke-width": 5 }, e.bat);
        el("rect", { x: bx + 4, y: 18, width: 10, height: 24, fill: CAR }, e.bat);
        txt(e.bat, bx, 80, "12 V", { "font-size": 22, fill: CINZA });
      } else e.fio.setAttribute("points", "");
      var q = e.lig ? 1 / (1 + f) : 1; /* fração da carga inicial: ligado, cai até a metade */
      for (var i = 0; i < N; i++) {
        var y = 100 + i * 37;
        /* ligado: as linhas ímpares (metade da carga) somem aos poucos; isolado: todas ficam */
        var op = (i % 2 === 0 || !e.lig) ? 1 : Math.max(0.06, (q - 0.5) * 2);
        var ln = e.lin[i];
        ln.innerHTML = "";
        seta(ln, 172, y, x2 - 8, y, D, 2.5);
        ln.setAttribute("opacity", op);
        e.pos[i].setAttribute("transform", "translate(140," + y + ")");
        e.neg[i].setAttribute("transform", "translate(" + (x2 + 26) + "," + y + ")");
        e.pos[i].setAttribute("opacity", op);
        e.neg[i].setAttribute("opacity", op);
      }
      e.v.d.textContent = fmt(1 + f, 1).replace(",0", "") + " · d";
      e.v.C.textContent = (f > 0.98 ? "C/2" : fmt(1 / (1 + f), 2) + " · C");
      if (e.lig) {
        e.v.Q.textContent = (f > 0.98 ? "Q/2" : fmt(q, 2) + " · Q");
        e.v.U.textContent = "12 V";
        e.v.E.textContent = (f > 0.98 ? "E/2" : fmt(1 / (1 + f), 2) + " · E");
      } else {
        e.v.Q.textContent = "Q";
        e.v.U.textContent = fmt(12 * (1 + f), 0) + " V";
        e.v.E.textContent = "E";
      }
    }
    return vaiVolta(monta, desenha, 4, 2.5);
  })();

  /* ---------- cp-cap-polariza: moléculas do dielétrico entre as placas. Sem campo, apontam para todo lado;
     com as placas carregadas, giram e se alinham, e sobram cargas de polarização nas faces. ---------- */
  window.QuarksAnimacoes["cp-cap-polariza"] = (function () {
    var COL = 7, LIN2 = 4;
    function monta(box) {
      var s = svgBase(box, 900, 520), e = { mol: [] };
      el("rect", { x: 120, y: 60, width: 520, height: 14, rx: 4, fill: METAL }, s);
      el("rect", { x: 120, y: 426, width: 520, height: 14, rx: 4, fill: METAL }, s);
      e.pp = []; e.pn = [];
      for (var i = 0; i < 8; i++) { e.pp.push(sinal(s, 150 + i * 66, 42, true, 10)); e.pn.push(sinal(s, 150 + i * 66, 458, false, 10)); }
      el("rect", { x: 120, y: 100, width: 520, height: 300, rx: 16, fill: DC, opacity: 0.6 }, s);
      var r = 7;
      for (var a = 0; a < LIN2; a++) for (var b = 0; b < COL; b++) {
        var g = el("g", {}, s), x = 165 + b * 72, y = 140 + a * 74;
        el("ellipse", { cx: 0, cy: 0, rx: 28, ry: 15, fill: "#fff", stroke: CINZA, "stroke-width": 2 }, g);
        el("path", { d: "M0 -15 A28 15 0 0 1 0 15 Z", fill: POS, opacity: 0.85 }, g);
        el("path", { d: "M0 -15 A28 15 0 0 0 0 15 Z", fill: NEG, opacity: 0.85 }, g);
        e.mol.push({ g: g, x: x, y: y, a0: ((a * 7 + b * 13) % 12) * 30 + 10 });
      }
      e.face1 = el("rect", { x: 130, y: 104, width: 500, height: 10, rx: 5, fill: NEG, opacity: 0 }, s);
      e.face2 = el("rect", { x: 130, y: 386, width: 500, height: 10, rx: 5, fill: POS, opacity: 0 }, s);
      /* campos à direita */
      e.e0 = seta(s, 720, 110, 720, 400, D, 6);
      txt(s, 760, 260, "E₀", { "font-size": 30, fill: D, "text-anchor": "start" });
      e.ep = el("g", {}, s);
      seta(e.ep, 810, 330, 810, 170, ROXO, 5);
      txt(e.ep, 830, 260, "Eₚ", { "font-size": 28, fill: ROXO, "text-anchor": "start" });
      return e;
    }
    function desenha(e, u) {
      var f = suave(u / 3.5);
      e.mol.forEach(function (m) {
        /* alinhada: lado + embaixo (perto da placa −): ângulo 90° põe o lado da direita (+) para baixo */
        var ang = m.a0 + (90 - m.a0) * f;
        m.g.setAttribute("transform", "translate(" + m.x + "," + m.y + ") rotate(" + ang + ")");
      });
      e.face1.setAttribute("opacity", 0.75 * f);
      e.face2.setAttribute("opacity", 0.75 * f);
      e.ep.setAttribute("opacity", f);
    }
    return vaiVolta(monta, desenha, 3.5, 2.5);
  })();

  /* ---------- cp-cap-energia: gráfico U × Q. A reta sobe até (Q, U); faixas finas enchem a área, uma a uma,
     e a soma vira o triângulo de área Q·U/2. ---------- */
  window.QuarksAnimacoes["cp-cap-energia"] = (function () {
    var X0 = 90, Y0 = 440, W = 520, H = 340, N = 10;
    function monta(box) {
      var s = svgBase(box, 820, 520), e = { f: [] };
      el("line", { x1: X0, y1: Y0, x2: X0 + W + 50, y2: Y0, stroke: CAR, "stroke-width": 3 }, s);
      el("line", { x1: X0, y1: Y0, x2: X0, y2: Y0 - H - 50, stroke: CAR, "stroke-width": 3 }, s);
      txt(s, X0 + W + 50, Y0 - 14, "carga", { "font-size": 24, fill: CINZA, "text-anchor": "end" });
      txt(s, X0 + 10, Y0 - H - 60, "ddp", { "font-size": 24, fill: CINZA, "text-anchor": "start" });
      for (var i = 0; i < N; i++) e.f.push(el("rect", { x: X0 + i * W / N, width: W / N - 2, fill: D, opacity: 0 }, s));
      e.tri = el("path", { d: "M" + X0 + " " + Y0 + " L" + (X0 + W) + " " + (Y0 - H) + " L" + (X0 + W) + " " + Y0 + " Z", fill: AM, opacity: 0 }, s);
      e.reta = el("line", { x1: X0, y1: Y0, x2: X0, y2: Y0, stroke: ROXO, "stroke-width": 6, "stroke-linecap": "round" }, s);
      el("line", { x1: X0 + W, y1: Y0, x2: X0 + W, y2: Y0 - H, stroke: LIN, "stroke-width": 2, "stroke-dasharray": "8 6" }, s);
      txt(s, X0 + W, Y0 + 34, "Q", { "font-size": 28 });
      txt(s, X0 - 20, Y0 - H + 8, "U", { "font-size": 28, "text-anchor": "end" });
      e.rot = txt(s, X0 + W * 0.62, Y0 - 70, "Eₚ = Q·U/2", { "font-size": 34, fill: CAR, opacity: 0 });
      return e;
    }
    function desenha(e, u) {
      var fr = suave(u / 1.6);
      e.reta.setAttribute("x2", X0 + W * fr); e.reta.setAttribute("y2", Y0 - H * fr);
      for (var i = 0; i < N; i++) {
        var on = suave((u - 1.8 - i * 0.28) / 0.3), h = H * (i + 0.5) / N;
        e.f[i].setAttribute("y", Y0 - h); e.f[i].setAttribute("height", h);
        e.f[i].setAttribute("opacity", 0.55 * on * (1 - suave((u - 5.2) / 0.8)));
      }
      var tr = suave((u - 5.2) / 0.8);
      e.tri.setAttribute("opacity", 0.75 * tr);
      e.rot.setAttribute("opacity", tr);
    }
    return umaVez(monta, desenha, 6.2);
  })();

  /* ---------- cp-cap-associa: três capacitores (2 μF, 3 μF e 6 μF) numa bateria de 12 V.
     data-modo="serie": a carga aparece igual em todos (12 μC), com as armaduras do meio carregadas por indução; ddp 6, 4 e 2 V.
     data-modo="paralelo": todos com 12 V; cargas 24, 36 e 72 μC (2, 3 e 6 marcas: proporção 2 : 3 : 6). ---------- */
  window.QuarksAnimacoes["cp-cap-associa"] = (function () {
    var C = [2, 3, 6];
    function monta(box) {
      var s = svgBase(box, 900, 520), e = { serie: box.dataset.modo !== "paralelo", m: [] };
      if (e.serie) {
        el("polyline", { points: "100,300 100,120 230,120", fill: "none", stroke: CAR, "stroke-width": 4 }, s);
        el("line", { x1: 254, y1: 120, x2: 430, y2: 120, stroke: CAR, "stroke-width": 4 }, s);
        el("line", { x1: 454, y1: 120, x2: 630, y2: 120, stroke: CAR, "stroke-width": 4 }, s);
        el("polyline", { points: "654,120 800,120 800,420 100,420 100,340", fill: "none", stroke: CAR, "stroke-width": 4 }, s);
        el("rect", { x: 70, y: 300, width: 60, height: 40, fill: "#fff" }, s);
        el("line", { x1: 100, y1: 296, x2: 100, y2: 311, stroke: CAR, "stroke-width": 4 }, s);
        el("line", { x1: 100, y1: 325, x2: 100, y2: 344, stroke: CAR, "stroke-width": 4 }, s);
        bateria(s, 100, 320, "12 V");
        [230, 430, 630].forEach(function (x, i) {
          el("rect", { x: x, y: 60, width: 10, height: 120, fill: METAL }, s);
          el("rect", { x: x + 14, y: 60, width: 10, height: 120, fill: METAL }, s);
          txt(s, x + 12, 44, C[i] + " μF", { "font-size": 24, fill: CINZA });
          var ps = [], ns = [];
          for (var k = 0; k < 3; k++) { ps.push(sinal(s, x - 12, 82 + k * 38, true, 9)); ns.push(sinal(s, x + 36, 82 + k * 38, false, 9)); }
          e.m.push({ p: ps, n: ns, rq: txt(s, x + 12, 222, "", { "font-size": 24 }), ru: txt(s, x + 12, 254, "", { "font-size": 24, fill: D }) });
        });
      } else {
        el("polyline", { points: "100,300 100,90 760,90", fill: "none", stroke: CAR, "stroke-width": 4 }, s);
        el("polyline", { points: "100,340 100,450 760,450", fill: "none", stroke: CAR, "stroke-width": 4 }, s);
        el("rect", { x: 70, y: 300, width: 60, height: 40, fill: "#fff" }, s);
        el("line", { x1: 100, y1: 296, x2: 100, y2: 311, stroke: CAR, "stroke-width": 4 }, s);
        el("line", { x1: 100, y1: 325, x2: 100, y2: 344, stroke: CAR, "stroke-width": 4 }, s);
        bateria(s, 100, 320, "12 V");
        [300, 530, 760].forEach(function (x, i) {
          el("line", { x1: x, y1: 90, x2: x, y2: 254, stroke: CAR, "stroke-width": 4 }, s);
          el("line", { x1: x, y1: 286, x2: x, y2: 450, stroke: CAR, "stroke-width": 4 }, s);
          el("rect", { x: x - 70, y: 248, width: 140, height: 10, fill: METAL }, s);
          el("rect", { x: x - 70, y: 282, width: 140, height: 10, fill: METAL }, s);
          txt(s, x - 84, 278, C[i] + " μF", { "font-size": 24, fill: CINZA, "text-anchor": "end" });
          var ps = [], ns = [], n = C[i];
          for (var k = 0; k < n; k++) {
            var xx = n === 1 ? x : x - 50 + k * (100 / (n - 1));
            ps.push(sinal(s, xx, 234, true, 8)); ns.push(sinal(s, xx, 306, false, 8));
          }
          e.m.push({ p: ps, n: ns, rq: txt(s, x + 12, 150, "", { "font-size": 24, "text-anchor": "start" }), ru: txt(s, x + 12, 182, "", { "font-size": 24, fill: D, "text-anchor": "start" }) });
        });
      }
      return e;
    }
    function desenha(e, u) {
      e.m.forEach(function (c, i) {
        var f = e.serie ? suave((u - 0.3 - i * 0.6) / 1.2) : suave((u - 0.3) / 2);
        var n = c.p.length, k = Math.round(f * n);
        for (var j = 0; j < n; j++) { c.p[j].setAttribute("opacity", j < k ? 1 : 0.07); c.n[j].setAttribute("opacity", j < k ? 1 : 0.07); }
        var Q = e.serie ? 12 : C[i] * 12, U = e.serie ? 12 / C[i] : 12;
        c.rq.textContent = f > 0.98 ? "Q = " + Q + " μC" : "";
        c.ru.textContent = f > 0.98 ? "U = " + U + " V" : "";
      });
    }
    return umaVez(monta, desenha, 3.6);
  })();

  document.addEventListener("DOMContentLoaded", function () {
    ["cp-cap-esferas", "cp-cap-carga", "cp-cap-plano", "cp-cap-polariza", "cp-cap-energia", "cp-cap-associa"].forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
