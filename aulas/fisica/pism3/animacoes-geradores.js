/* Animações das partes de Instrumentos de medida e de Geradores e receptores (Física, PISM III).
   Todas começam por "gr-". Só rodam na tela aberta, depois do clique que mostra a figura,
   e ficam paradas num quadro que já mostra o conteúdo quando o sistema pede menos movimento (prefers-reduced-motion).
   Os números escritos são os dos exemplos da apostila (cap. 9, 9.8 e 9.9): galvanômetro de 50 mA; shunt de 2 Ω
   para 18 Ω e 2 mA; série de 2 Ω e 4 Ω com 12 V (2 A e 8 V); ponte com 8, 6 e 12 Ω (R1 = 16 Ω); gerador de 20 V e 1 Ω
   a 4 A (80, 64 e 16 W); 12 V, 1 Ω e 5 Ω (2 A); curva de 30 V e 10 A; 4 pilhas de 1,5 V; motor de 80 V e 4 Ω;
   gerador de 24 V e 1 Ω, resistor de 3 Ω e motor de 12 V e 2 Ω (2 A girando, 4 A travado).
   Símbolos dos esquemas iguais aos da apostila: resistor em zigue-zague, gerador com traço longo (+) e curto e grosso (−),
   medidores em círculo com A, V ou G. As bolinhas amarelas andam no sentido convencional da corrente. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var ROXO = "#6551D1", RT = "#3F2FA0", AM = "#FFD10C", CAR = "#292B2C", CINZA = "#5E5A70", LIN = "#DCD6F3", LILAS = "#F1EEFD";
  var D = "#0F8B8D", DF = "#0B6B6D", QUENTE = "#E4572E";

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
  function fmt(n, c) { return n.toFixed(c || 0).replace(".", ","); }
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  /* Laço contínuo: desenha(estado, t) com t em segundos desde o início; com menos movimento, desenha(estado, TFIXO) uma vez. */
  function laco(monta, desenha, TFIXO) {
    return {
      roda: function (box) {
        var e = box._estado = monta(box);
        if (reduz()) { desenha(e, TFIXO); return; }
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

  /* ---------- símbolos de circuito ---------- */
  function fio(g, pts, at) {
    var d = "M" + pts.map(function (p) { return p[0] + " " + p[1]; }).join(" L");
    return el("path", Object.assign({ d: d, fill: "none", stroke: CAR, "stroke-width": 4, "stroke-linejoin": "round", "stroke-linecap": "round" }, at || {}), g);
  }
  /* resistor em zigue-zague de (x1,y1) a (x2,y2), horizontal ou vertical, com 6 dentes */
  function resistor(g, x1, y1, x2, y2, cor) {
    var hor = y1 === y2, L = hor ? x2 - x1 : y2 - y1, n = 6, a = 14, d = "M" + x1 + " " + y1;
    for (var k = 0; k < n; k++) {
      var s1 = (k + 0.25) / n * L, s2 = (k + 0.75) / n * L, sg = k % 2 ? -1 : 1;
      d += hor ? " L" + (x1 + s1) + " " + (y1 - a * sg) + " L" + (x1 + s2) + " " + (y1 + a * sg)
               : " L" + (x1 + a * sg) + " " + (y1 + s1) + " L" + (x1 - a * sg) + " " + (y1 + s2);
    }
    d += " L" + x2 + " " + y2;
    return el("path", { d: d, fill: "none", stroke: cor || DF, "stroke-width": 4.5, "stroke-linejoin": "round" }, g);
  }
  /* gerador vertical: + em cima (traço longo e fino), − embaixo (traço curto e grosso), centro em (x,y) */
  function bateria(g, x, y, mais) {
    el("line", { x1: x - 30, y1: y - 8, x2: x + 30, y2: y - 8, stroke: CAR, "stroke-width": 4 }, g);
    el("rect", { x: x - 16, y: y + 4, width: 32, height: 10, fill: CAR }, g);
    if (mais !== false) {
      txt(g, x + 40, y - 12, "+", { "font-size": 26, fill: CAR });
      txt(g, x + 40, y + 22, "−", { "font-size": 26, fill: CAR });
    }
  }
  function medidor(g, x, y, letra, cor) {
    el("circle", { cx: x, cy: y, r: 26, fill: "#fff", stroke: cor || ROXO, "stroke-width": 4 }, g);
    txt(g, x, y + 10, letra, { "font-size": 28, "text-anchor": "middle", fill: cor || ROXO });
  }
  function no(g, x, y) { el("circle", { cx: x, cy: y, r: 7, fill: CAR }, g); }
  /* bolinhas de corrente num caminho (lista de pontos): devolve função que as posiciona para um deslocamento s (px) */
  function caminho(pts) {
    var seg = [], tot = 0;
    for (var k = 0; k < pts.length - 1; k++) {
      var dx = pts[k + 1][0] - pts[k][0], dy = pts[k + 1][1] - pts[k][1], l = Math.sqrt(dx * dx + dy * dy);
      seg.push({ a: pts[k], dx: dx, dy: dy, l: l, ini: tot }); tot += l;
    }
    return {
      L: tot,
      em: function (s) {
        s = ((s % tot) + tot) % tot;
        for (var k = 0; k < seg.length; k++) if (s <= seg[k].ini + seg[k].l) { var u = (s - seg[k].ini) / seg[k].l; return [seg[k].a[0] + u * seg[k].dx, seg[k].a[1] + u * seg[k].dy]; }
        return pts[pts.length - 1];
      }
    };
  }
  function bolinhas(g, cam, passo) {
    var n = Math.max(1, Math.round(cam.L / passo)), l = [];
    for (var k = 0; k < n; k++) l.push(el("circle", { r: 7, fill: AM, stroke: CAR, "stroke-width": 1.5 }, g));
    return {
      move: function (s) {
        for (var k = 0; k < n; k++) { var p = cam.em(s + k * cam.L / n); l[k].setAttribute("cx", p[0]); l[k].setAttribute("cy", p[1]); }
      }
    };
  }
  function painel(g, x, y, w, rot, cor) {
    el("rect", { x: x, y: y, width: w, height: 56, rx: 16, fill: "#fff", stroke: cor || ROXO, "stroke-width": 3 }, g);
    txt(g, x + 16, y + 38, rot, { "font-size": 26, fill: cor || ROXO });
    return txt(g, x + w - 16, y + 38, "", { "font-size": 28, "text-anchor": "end", fill: CAR });
  }

  /* ---------- gr-galvanometro: escala de 0 a 50 mA; a corrente sobe devagar até o fundo de escala e volta.
     O ponteiro desvia junto, e o visor mostra a corrente: o desvio mede a corrente. ---------- */
  window.QuarksAnimacoes["gr-galvanometro"] = laco(function (box) {
    var svg = svgBase(box, 640, 460), e = {}, cx = 320, cy = 360, R = 250;
    el("path", { d: "M70 360 A250 250 0 0 1 570 360 Z", fill: LILAS, stroke: LIN, "stroke-width": 3 }, svg);
    for (var k = 0; k <= 50; k += 5) {
      var a = Math.PI - k / 50 * Math.PI * 0.8 - Math.PI * 0.1, c = Math.cos(a), s = Math.sin(a);
      el("line", { x1: cx + (R - 30) * c, y1: cy - (R - 30) * s, x2: cx + (R - (k % 10 ? 12 : 4)) * c, y2: cy - (R - (k % 10 ? 12 : 4)) * s, stroke: CAR, "stroke-width": k % 10 ? 2.5 : 4 }, svg);
      if (k % 10 === 0) txt(svg, cx + (R - 58) * c, cy - (R - 58) * s + 9, String(k), { "font-size": 24, "text-anchor": "middle", fill: CINZA });
    }
    txt(svg, cx, cy - 70, "mA", { "font-size": 26, "text-anchor": "middle", fill: CINZA });
    e.pont = el("line", { x1: cx, y1: cy, x2: cx, y2: cy - R + 20, stroke: QUENTE, "stroke-width": 6, "stroke-linecap": "round" }, svg);
    el("circle", { cx: cx, cy: cy, r: 16, fill: CAR }, svg);
    e.vis = painel(svg, 180, 390, 280, "i =", ROXO);
    e.cx = cx; e.cy = cy; e.R = R;
    return e;
  }, function (e, t) {
    var u = 0.5 - 0.5 * Math.cos(t / 7 * 2 * Math.PI); /* ciclo de 7 s */
    var i = 50 * u, a = Math.PI - u * Math.PI * 0.8 - Math.PI * 0.1;
    e.pont.setAttribute("x2", e.cx + (e.R - 24) * Math.cos(a)); e.pont.setAttribute("y2", e.cy - (e.R - 24) * Math.sin(a));
    e.vis.textContent = fmt(i, 0) + " mA" + (i > 49.5 ? " (fundo)" : "");
  }, 3.5);

  /* ---------- gr-shunt: 20 mA chegam; 2 mA passam pelo galvanômetro (18 Ω) e 18 mA pelo shunt (2 Ω).
     De cada 10 bolinhas, 1 vai pelo galvanômetro: a mesma tensão nos dois ramos. ---------- */
  window.QuarksAnimacoes["gr-shunt"] = laco(function (box) {
    var svg = svgBase(box, 820, 420), e = {};
    var g = el("g", {}, svg);
    fio(g, [[30, 200], [200, 200]]); fio(g, [[620, 200], [790, 200]]);
    fio(g, [[200, 200], [200, 90], [620, 90], [620, 200]]);
    fio(g, [[200, 200], [200, 310], [620, 310], [620, 200]]);
    el("rect", { x: 330, y: 64, width: 160, height: 52, style: "fill:var(--lilas-fundo,#F7F5FE)" }, g);
    medidor(g, 410, 90, "G", ROXO);
    el("rect", { x: 320, y: 290, width: 180, height: 40, style: "fill:var(--lilas-fundo,#F7F5FE)" }, g);
    resistor(g, 330, 310, 490, 310);
    no(g, 200, 200); no(g, 620, 200);
    txt(g, 410, 48, "galvanômetro: 18 Ω", { "font-size": 24, "text-anchor": "middle", fill: ROXO });
    txt(g, 410, 372, "shunt: 2 Ω", { "font-size": 24, "text-anchor": "middle", fill: DF });
    e.c1 = caminho([[200, 200], [200, 90], [620, 90], [620, 200]]);
    e.c2 = caminho([[200, 200], [200, 310], [620, 310], [620, 200]]);
    e.ce = caminho([[30, 200], [200, 200]]); e.cs = caminho([[620, 200], [790, 200]]);
    e.d1 = []; for (var k = 0; k < 2; k++) e.d1.push(el("circle", { r: 7, fill: AM, stroke: CAR, "stroke-width": 1.5 }, svg));
    e.d2 = []; for (k = 0; k < 18; k++) e.d2.push(el("circle", { r: 7, fill: AM, stroke: CAR, "stroke-width": 1.5 }, svg));
    e.de = []; for (k = 0; k < 6; k++) e.de.push(el("circle", { r: 7, fill: AM, stroke: CAR, "stroke-width": 1.5 }, svg));
    e.ds = []; for (k = 0; k < 6; k++) e.ds.push(el("circle", { r: 7, fill: AM, stroke: CAR, "stroke-width": 1.5 }, svg));
    txt(svg, 40, 180, "20 mA", { "font-size": 26, fill: CAR });
    txt(svg, 780, 180, "20 mA", { "font-size": 26, "text-anchor": "end", fill: CAR });
    txt(svg, 600, 76, "2 mA", { "font-size": 24, "text-anchor": "end", fill: ROXO });
    txt(svg, 600, 296, "18 mA", { "font-size": 24, "text-anchor": "end", fill: DF });
    return e;
  }, function (e, t) {
    /* o tempo de travessia é o mesmo nos dois ramos (mesma tensão); muda o número de cargas por segundo */
    var v = 60, T1 = e.c1.L / v;
    function poe(l, c, desl) { for (var k = 0; k < l.length; k++) { var s = ((t * v + k * c.L / l.length + desl) % c.L); var p = c.em(s); l[k].setAttribute("cx", p[0]); l[k].setAttribute("cy", p[1]); } }
    poe(e.d1, e.c1, 0); poe(e.d2, e.c2, 0); poe(e.de, e.ce, 0); poe(e.ds, e.cs, 0);
  }, 1.3);

  /* ---------- gr-medidores: gerador de 12 V com 2 Ω e 4 Ω em série; amperímetro na linha, voltímetro sobre o 4 Ω.
     A corrente passa pelo amperímetro e não pelo voltímetro (ideais): 2 A e 8 V. ---------- */
  window.QuarksAnimacoes["gr-medidores"] = laco(function (box) {
    var svg = svgBase(box, 820, 520), e = {}, g = el("g", {}, svg);
    var loop = [[120, 300], [120, 90], [700, 90], [700, 420], [120, 420], [120, 300]];
    fio(g, loop);
    var gb = el("g", {}, svg); g = el("g", {}, svg);
    el("rect", { x: 84, y: 250, width: 72, height: 80, style: "fill:var(--lilas-fundo,#F7F5FE)" }, g);
    bateria(g, 120, 300);
    txt(g, 40, 312, "12 V", { "font-size": 26, "text-anchor": "middle", fill: CAR });
    el("rect", { x: 250, y: 70, width: 60, height: 40, style: "fill:var(--lilas-fundo,#F7F5FE)" }, g); medidor(g, 280, 90, "A", ROXO);
    el("rect", { x: 400, y: 70, width: 180, height: 40, style: "fill:var(--lilas-fundo,#F7F5FE)" }, g); resistor(g, 410, 90, 570, 90);
    txt(g, 490, 54, "2 Ω", { "font-size": 26, "text-anchor": "middle" });
    el("rect", { x: 680, y: 170, width: 40, height: 180, style: "fill:var(--lilas-fundo,#F7F5FE)" }, g); resistor(g, 700, 180, 700, 340);
    txt(g, 650, 270, "4 Ω", { "font-size": 26, "text-anchor": "end" });
    fio(g, [[700, 150], [790, 150], [790, 370], [700, 370]], { "stroke-width": 3 });
    no(g, 700, 150); no(g, 700, 370);
    el("rect", { x: 770, y: 236, width: 40, height: 68, style: "fill:var(--lilas-fundo,#F7F5FE)" }, g); medidor(g, 790, 270, "V", QUENTE);
    var cam = caminho(loop.slice(0, 5).concat([[120, 300]]));
    e.b = bolinhas(gb, cam, 70);
    e.la = painel(svg, 210, 150, 220, "A:", ROXO);
    e.lv = painel(svg, 420, 450, 230, "V:", QUENTE);
    return e;
  }, function (e, t) {
    e.b.move(t * 55);
    var u = suave(Math.min(1, t / 3));
    e.la.textContent = fmt(2 * u, 1) + " A";
    e.lv.textContent = fmt(8 * u, 1) + " V";
  }, 4);

  /* ---------- gr-ponte: ponte de Wheatstone com R2 = 8 Ω, R3 = 6 Ω e R4 = 12 Ω; o reostato R1 é ajustado de 10 Ω até 16 Ω.
     O ponteiro do galvanômetro mostra V_B − V_D e chega a zero em R1 = 16 Ω (R1·R3 = R2·R4 = 96). ---------- */
  window.QuarksAnimacoes["gr-ponte"] = laco(function (box) {
    var svg = svgBase(box, 760, 600), e = {}, g = el("g", {}, svg);
    var A = [140, 280], B = [380, 80], C = [620, 280], Dp = [380, 480];
    fio(g, [A, B]); fio(g, [B, C]); fio(g, [A, Dp]); fio(g, [Dp, C]);
    function ladoR(p, q, nome, val) {
      var mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, ang = Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI;
      var gg = el("g", { transform: "translate(" + mx + " " + my + ") rotate(" + ang + ")" }, g);
      el("rect", { x: -62, y: -20, width: 124, height: 40, style: "fill:var(--lilas-fundo,#F7F5FE)" }, gg);
      resistor(gg, -56, 0, 56, 0);
      var ox = (q[1] - p[1]) > 0 ? 1 : -1;
      return txt(g, mx + (mx < 380 ? -46 : 46), my + (my < 280 ? -34 : 50), nome + " = " + val, { "font-size": 25, "text-anchor": mx < 380 ? "end" : "start" });
    }
    e.l1 = ladoR(A, B, "R1", "10 Ω"); ladoR(B, C, "R2", "8 Ω"); ladoR(Dp, C, "R3", "6 Ω"); ladoR(A, Dp, "R4", "12 Ω");
    fio(g, [B, [380, 240]]); fio(g, [[380, 320], Dp]);
    el("circle", { cx: 380, cy: 280, r: 40, fill: "#fff", stroke: ROXO, "stroke-width": 4 }, g);
    txt(g, 380, 314, "G", { "font-size": 18, "text-anchor": "middle", fill: ROXO });
    e.pont = el("line", { x1: 380, y1: 300, x2: 380, y2: 256, stroke: QUENTE, "stroke-width": 4, "stroke-linecap": "round" }, g);
    [A, B, C, Dp].forEach(function (p) { no(g, p[0], p[1]); });
    txt(g, A[0] - 18, A[1] + 8, "A", { "font-size": 28, "text-anchor": "end" });
    txt(g, B[0], B[1] - 22, "B", { "font-size": 28, "text-anchor": "middle" });
    txt(g, C[0] + 18, C[1] + 8, "C", { "font-size": 28 });
    txt(g, Dp[0], Dp[1] + 42, "D", { "font-size": 28, "text-anchor": "middle" });
    e.vis = painel(svg, 470, 500, 290, "R1·R3:", DF);
    e.ok = txt(svg, 615, 590, "", { "font-size": 24, "text-anchor": "middle", fill: DF });
    return e;
  }, function (e, t) {
    var u = suave(Math.min(1, (t % 12) / 8)); /* 8 s ajustando, 4 s parado em equilíbrio */
    var R1 = 10 + 6 * u, VB = 12 * 8 / (R1 + 8), VD = 12 * 6 / 18, d = VB - VD; /* em volts: VB − VD */
    var ang = Math.max(-1, Math.min(1, d / 1.3)) * 55 * Math.PI / 180;
    e.pont.setAttribute("x2", 380 + 44 * Math.sin(ang)); e.pont.setAttribute("y2", 300 - 44 * Math.cos(ang));
    e.l1.textContent = "R1 = " + fmt(R1, 1) + " Ω";
    e.vis.textContent = fmt(R1 * 6, 0) + "  ·  R2·R4: 96";
    e.ok.textContent = Math.abs(R1 - 16) < 0.05 ? "equilíbrio: corrente nula em G" : "";
  }, 11);

  /* ---------- gr-potencias: gerador de 20 V e 1 Ω a 4 A. A faixa da potência total (80 W) se divide:
     64 W seguem para o circuito (útil) e 16 W viram calor dentro do gerador. As partículas mostram o fluxo de energia. ---------- */
  window.QuarksAnimacoes["gr-potencias"] = laco(function (box) {
    var svg = svgBase(box, 820, 460), e = {};
    var g = el("g", {}, svg);
    /* faixa total: 160 px de altura = 80 W; útil 128 px (64 W) segue reta; dissipada 32 px (16 W) desce e vira calor */
    el("rect", { x: 20, y: 140, width: 320, height: 160, fill: D, opacity: .28 }, g);
    el("rect", { x: 340, y: 140, width: 460, height: 128, fill: "#E0F4F4" }, g);
    el("path", { d: "M340 268 L380 268 C470 268 500 330 560 410 L530 430 C470 350 440 300 380 300 L340 300 Z", fill: "#FBD9CF" }, g);
    txt(g, 30, 110, "total: ε · i = 20 · 4 = 80 W", { "font-size": 26, fill: DF });
    txt(g, 800, 110, "útil: U · i = 16 · 4 = 64 W", { "font-size": 26, "text-anchor": "end", fill: DF });
    txt(g, 800, 440, "dissipada: r · i² = 16 W", { "font-size": 26, "text-anchor": "end", fill: QUENTE });
    e.p = [];
    for (var k = 0; k < 20; k++) e.p.push(el("circle", { r: 6, fill: k % 5 === 4 ? QUENTE : D }, svg));
    return e;
  }, function (e, t) {
    for (var k = 0; k < e.p.length; k++) {
      var s = ((t * 0.18 + k / e.p.length) % 1), x, y, faixa = (k * 7) % 4;
      if (k % 5 === 4) { /* 1 em 5 partículas (16 de 80 W) vai para o calor */
        if (s < 0.45) { x = 20 + s / 0.45 * 340; y = 284; }
        else { var u = (s - 0.45) / 0.55; x = 360 + 180 * u; y = 284 + 136 * u * u; }
      } else { x = 20 + s * 780; y = 158 + faixa * 30; }
      e.p[k].setAttribute("cx", x); e.p[k].setAttribute("cy", y);
    }
  }, 2);

  /* ---------- gr-escada: a carga dá a volta num circuito de 12 V, 1 Ω (interna) e 5 Ω, com 2 A.
     O potencial sobe 12 V no gerador, cai 2 V na resistência interna e 10 V no resistor: volta ao começo. ---------- */
  window.QuarksAnimacoes["gr-escada"] = laco(function (box) {
    var svg = svgBase(box, 820, 500), e = {}, g = el("g", {}, svg);
    var X0 = 90, Y0 = 430, H = 30; /* 1 V = 30 px */
    el("line", { x1: X0, y1: Y0, x2: 790, y2: Y0, stroke: CAR, "stroke-width": 3 }, g);
    el("line", { x1: X0, y1: Y0, x2: X0, y2: 40, stroke: CAR, "stroke-width": 3 }, g);
    txt(g, X0 - 12, 50, "V", { "font-size": 28, "text-anchor": "end", fill: CINZA });
    [0, 10, 12].forEach(function (v) {
      txt(g, X0 - 12, Y0 - v * H + 9, String(v), { "font-size": 24, "text-anchor": "end", fill: CINZA });
      el("line", { x1: X0, y1: Y0 - v * H, x2: 790, y2: Y0 - v * H, stroke: LIN, "stroke-width": 2, "stroke-dasharray": "6 6" }, g);
    });
    /* trechos: fem (x 120→200 sobe), r (200→320 desce 2), fio, R (440→680 desce 10), fio de volta */
    var pts = [[X0, Y0], [130, Y0], [200, Y0 - 12 * H], [320, Y0 - 10 * H], [440, Y0 - 10 * H], [680, Y0], [790, Y0]];
    e.linha = el("path", { d: "M" + pts.map(function (p) { return p[0] + " " + p[1]; }).join(" L"), fill: "none", stroke: ROXO, "stroke-width": 5, "stroke-linejoin": "round" }, g);
    e.L = e.linha.getTotalLength ? e.linha.getTotalLength() : 1200;
    e.linha.setAttribute("stroke-dasharray", e.L); e.linha.setAttribute("stroke-dashoffset", e.L);
    txt(g, 165, Y0 + 34, "ε", { "font-size": 26, "text-anchor": "middle", fill: DF, "font-style": "italic" });
    txt(g, 260, Y0 + 34, "r", { "font-size": 26, "text-anchor": "middle", fill: DF, "font-style": "italic" });
    txt(g, 560, Y0 + 34, "R", { "font-size": 26, "text-anchor": "middle", fill: DF, "font-style": "italic" });
    e.r1 = txt(g, 182, Y0 - 6 * H, "+12 V", { "font-size": 24, fill: DF });
    e.r2 = txt(g, 270, Y0 - 12 * H - 12, "−2 V", { "font-size": 24, "text-anchor": "middle", fill: QUENTE });
    e.r3 = txt(g, 600, Y0 - 6 * H, "−10 V", { "font-size": 24, fill: QUENTE });
    e.bola = el("circle", { r: 11, fill: AM, stroke: CAR, "stroke-width": 2 }, svg);
    [e.r1, e.r2, e.r3].forEach(function (r) { r.setAttribute("opacity", 0); });
    return e;
  }, function (e, t) {
    var u = Math.min(1, t / 6); /* desenha uma vez em 6 s e fica */
    e.linha.setAttribute("stroke-dashoffset", e.L * (1 - u));
    var p = e.linha.getPointAtLength ? e.linha.getPointAtLength(e.L * u) : { x: 0, y: 0 };
    e.bola.setAttribute("cx", p.x); e.bola.setAttribute("cy", p.y);
    e.r1.setAttribute("opacity", u > 0.12 ? 1 : 0); e.r2.setAttribute("opacity", u > 0.3 ? 1 : 0); e.r3.setAttribute("opacity", u > 0.75 ? 1 : 0);
  }, 6);

  /* ---------- gr-curva: curva característica U × i. Gerador (padrão): ε = 30 V, i_cc = 10 A; o ponto anda na reta e o
     retângulo U·i (potência útil) cresce e diminui. Com data-modo="receptor": ε' = 80 V, r' = 4 Ω, reta que sobe. ---------- */
  window.QuarksAnimacoes["gr-curva"] = laco(function (box) {
    var rec = box.getAttribute("data-modo") === "receptor";
    var svg = svgBase(box, 720, 540), e = { rec: rec }, g = el("g", {}, svg);
    var X0 = 110, Y0 = 480, W = 520, Hh = 370;
    e.X0 = X0; e.Y0 = Y0;
    if (rec) { e.sx = W / 10; e.sy = Hh / 130; } else { e.sx = W / 11; e.sy = Hh / 34; }
    el("line", { x1: X0, y1: Y0, x2: X0 + W + 20, y2: Y0, stroke: CAR, "stroke-width": 3 }, g);
    el("line", { x1: X0, y1: Y0, x2: X0, y2: Y0 - Hh - 10, stroke: CAR, "stroke-width": 3 }, g);
    txt(g, X0 + W + 30, Y0 - 12, "i (A)", { "font-size": 24, "text-anchor": "end", fill: CINZA });
    txt(g, X0 + 12, Y0 - Hh, rec ? "U' (V)" : "U (V)", { "font-size": 24, fill: CINZA });
    e.ret = el("rect", { x: X0, y: Y0, width: 0, height: 0, fill: D, opacity: .22 }, g);
    if (rec) {
      el("line", { x1: X0, y1: Y0 - 80 * e.sy, x2: X0 + 10 * e.sx, y2: Y0 - 120 * e.sy, stroke: ROXO, "stroke-width": 5 }, g);
      txt(g, X0 - 10, Y0 - 80 * e.sy + 9, "80", { "font-size": 24, "text-anchor": "end", fill: CINZA });
      txt(g, X0 - 10, Y0 - 100 * e.sy + 9, "100", { "font-size": 24, "text-anchor": "end", fill: CINZA });
      txt(g, X0 + 5 * e.sx, Y0 + 32, "5", { "font-size": 24, "text-anchor": "middle", fill: CINZA });
      el("line", { x1: X0, y1: Y0 - 100 * e.sy, x2: X0 + 5 * e.sx, y2: Y0 - 100 * e.sy, stroke: LIN, "stroke-width": 2, "stroke-dasharray": "6 6" }, g);
      el("line", { x1: X0 + 5 * e.sx, y1: Y0, x2: X0 + 5 * e.sx, y2: Y0 - 100 * e.sy, stroke: LIN, "stroke-width": 2, "stroke-dasharray": "6 6" }, g);
      txt(g, X0 + 18, Y0 - 80 * e.sy + 34, "ε' = 80 V (sem corrente)", { "font-size": 22, fill: DF });
    } else {
      el("line", { x1: X0, y1: Y0 - 30 * e.sy, x2: X0 + 10 * e.sx, y2: Y0, stroke: ROXO, "stroke-width": 5 }, g);
      txt(g, X0 - 10, Y0 - 30 * e.sy + 9, "30", { "font-size": 24, "text-anchor": "end", fill: CINZA });
      var t10 = txt(g, X0 + 10 * e.sx, Y0 + 32, "10 = i", { "font-size": 24, "text-anchor": "middle", fill: CINZA });
      var s10 = el("tspan", { "baseline-shift": "sub", "font-size": 16 }, t10); s10.textContent = "cc";
      txt(g, X0 + 16, Y0 - 30 * e.sy - 12, "ε (circuito aberto)", { "font-size": 22, fill: DF });
    }
    e.pt = el("circle", { r: 11, fill: AM, stroke: CAR, "stroke-width": 2.5 }, g);
    e.vis = painel(svg, 150, 0, 570, "", DF);
    return e;
  }, function (e, t) {
    var u = 0.5 - 0.5 * Math.cos(t / 9 * 2 * Math.PI), i, U;
    if (e.rec) { i = Math.round(100 * u) / 10; U = 80 + 4 * i; } else { i = Math.round(3 + 94 * u) / 10; U = 30 - 3 * i; }
    var x = e.X0 + i * e.sx, y = e.Y0 - U * e.sy;
    e.pt.setAttribute("cx", x); e.pt.setAttribute("cy", y);
    e.ret.setAttribute("y", y); e.ret.setAttribute("width", i * e.sx); e.ret.setAttribute("height", e.Y0 - y);
    e.vis.textContent = (e.rec ? "i = " + fmt(i, 1) + " A · U' = " : "i = " + fmt(i, 1) + " A · U = ") + fmt(U, 1) + (e.rec ? " V · U'·i = " : " V · U·i = ") + fmt(U * i, 0) + " W";
  }, 3.3);

  /* ---------- gr-pilhas: quatro pilhas de 1,5 V entram em série, uma a uma; a fem da associação sobe 1,5 V a cada pilha
     (1,5; 3,0; 4,5; 6,0 V) e a resistência interna também soma (0,2 Ω cada). ---------- */
  window.QuarksAnimacoes["gr-pilhas"] = laco(function (box) {
    var svg = svgBase(box, 820, 420), e = {};
    e.p = [];
    for (var k = 0; k < 4; k++) {
      var gg = el("g", {}, svg);
      el("rect", { x: 0, y: 0, width: 150, height: 70, rx: 14, fill: "#fff", stroke: DF, "stroke-width": 4 }, gg);
      el("rect", { x: 150, y: 22, width: 14, height: 26, rx: 4, fill: DF }, gg);
      txt(gg, 75, 46, "1,5 V", { "font-size": 26, "text-anchor": "middle", fill: DF });
      txt(gg, 140, 28, "+", { "font-size": 22, "text-anchor": "end", fill: CAR });
      txt(gg, 14, 28, "−", { "font-size": 22, fill: CAR });
      e.p.push(gg);
    }
    e.vis = painel(svg, 150, 250, 520, "", ROXO);
    e.vis2 = txt(svg, 410, 360, "", { "font-size": 26, "text-anchor": "middle", fill: CINZA });
    return e;
  }, function (e, t) {
    var c = t % 12, n = Math.min(4, Math.floor(c / 2) + 1);
    for (var k = 0; k < 4; k++) {
      var chega = suave(Math.min(1, Math.max(0, (c - 2 * k) / 1.2)));
      var x = 30 + k * 190, y = 100 - (1 - chega) * 80;
      e.p[k].setAttribute("transform", "translate(" + x + " " + y + ")");
      e.p[k].setAttribute("opacity", chega);
    }
    e.vis.textContent = "ε(série) = " + n + " · 1,5 = " + fmt(1.5 * n, 1) + " V";
    e.vis2.textContent = "r(série) = " + n + " · 0,2 = " + fmt(0.2 * n, 1) + " Ω";
  }, 11);

  /* ---------- gr-motor: gerador de 24 V e 1 Ω, resistor de 3 Ω e motor de 12 V e 2 Ω em série.
     Girando, a corrente é 2 A; quando o eixo trava (fcem some), a corrente vai a 4 A: as bolinhas andam no dobro da
     velocidade e o resistor esquenta (12 W → 48 W). Ciclo de 7 s girando e 5 s travado. ---------- */
  window.QuarksAnimacoes["gr-motor"] = laco(function (box) {
    var svg = svgBase(box, 820, 520), e = {}, g = el("g", {}, svg);
    var loop = [[120, 300], [120, 90], [700, 90], [700, 420], [120, 420], [120, 300]];
    fio(g, loop);
    var gb = el("g", {}, svg); g = el("g", {}, svg);
    el("rect", { x: 84, y: 250, width: 72, height: 80, style: "fill:var(--lilas-fundo,#F7F5FE)" }, g); bateria(g, 120, 300);
    txt(g, 40, 260, "24 V", { "font-size": 24, "text-anchor": "middle" }); txt(g, 40, 350, "1 Ω", { "font-size": 24, "text-anchor": "middle" });
    el("rect", { x: 320, y: 66, width: 180, height: 48, style: "fill:var(--lilas-fundo,#F7F5FE)" }, g);
    e.res = resistor(g, 330, 90, 490, 90);
    txt(g, 410, 52, "3 Ω", { "font-size": 26, "text-anchor": "middle" });
    el("circle", { cx: 700, cy: 255, r: 62, fill: "#fff", stroke: CAR, "stroke-width": 4 }, g);
    txt(g, 790, 220, "motor", { "font-size": 24, "text-anchor": "middle", fill: CINZA });
    txt(g, 790, 250, "12 V", { "font-size": 22, "text-anchor": "middle" }); txt(g, 790, 278, "2 Ω", { "font-size": 22, "text-anchor": "middle" });
    e.rotor = el("g", {}, g);
    for (var k = 0; k < 3; k++) el("path", { d: "M0 0 L44 -12 L44 12 Z", fill: D, transform: "rotate(" + k * 120 + ")" }, e.rotor);
    el("circle", { cx: 0, cy: 0, r: 9, fill: CAR }, e.rotor);
    e.b = bolinhas(gb, caminho(loop.slice(0, 5).concat([[120, 300]])), 70);
    e.vis = painel(svg, 230, 250, 360, "", ROXO);
    e.est = txt(svg, 410, 370, "", { "font-size": 26, "text-anchor": "middle", fill: DF });
    e.s = 0; e.ang = 0; e.tant = 0;
    return e;
  }, function (e, t) {
    var c = t % 12, trav = c > 7, i = trav ? 4 : 2, dt = Math.max(0, Math.min(0.1, t - e.tant)); e.tant = t;
    e.s += i * 28 * dt; if (!trav) e.ang += 160 * dt;
    e.b.move(e.s);
    e.rotor.setAttribute("transform", "translate(700 255) rotate(" + e.ang + ")");
    e.res.setAttribute("stroke", trav ? QUENTE : DF);
    e.vis.textContent = "i = " + i + " A · no 3 Ω: " + (trav ? 48 : 12) + " W";
    e.est.textContent = trav ? "eixo travado: ε' = 0" : "motor girando: ε' = 12 V";
    e.est.setAttribute("fill", trav ? QUENTE : DF);
  }, 3);

  /* desenha o quadro inicial de cada figura assim que a página abre */
  document.addEventListener("DOMContentLoaded", function () {
    ["gr-galvanometro", "gr-shunt", "gr-medidores", "gr-ponte", "gr-potencias", "gr-escada", "gr-curva", "gr-pilhas", "gr-motor"].forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
