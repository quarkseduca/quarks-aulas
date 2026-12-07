/* Animações das partes de Corrente elétrica e resistores (Física, PISM III). Todas começam por "co-".
   Só rodam na tela aberta, depois do clique que mostra a figura, e ficam paradas no estado final
   quando o sistema pede menos movimento (prefers-reduced-motion).
   Cores do curso: carga negativa (elétron) em roxo, carga positiva e sentido convencional em vermelho-alaranjado,
   campo elétrico em verde-azulado (a cor da Física).
   - co-eletrons: elétrons livres num fio de cobre. data-modo="caos" (sem ddp, cada um para um lado)
     ou "ordem" (com ddp: o campo E aponta para a direita e os elétrons avançam devagar para a esquerda;
     a seta da corrente convencional aponta para a direita). Uma seção do fio conta os elétrons que passam.
   - co-circuito: pilha, chave e lâmpada. A chave fecha, todos os elétrons do circuito andam ao mesmo tempo
     (do polo negativo para o positivo, por fora) e a lâmpada acende; a seta da corrente convencional vai ao contrário.
   - co-grafico-it: o gráfico i × t do exemplo da apostila (3 A até 2 s, caindo até zero em 6 s) se desenha
     e a área embaixo se pinta: I = 6 C e II = 6 C. Desenha uma vez e fica.
   - co-ohm: o ponto anda sobre a reta U × i do resistor ôhmico (30 Ω) e sobre a curva da lâmpada,
     com a razão U/i de cada ponto: constante na reta, crescendo na curva.
   - co-fio: um fio do mesmo material fica mais comprido e depois mais grosso; a resistência acompanha (R = ρL/A).
   - co-reostato: o cursor do reostato desliza; mais fio no caminho, mais resistência, menos corrente
     e a lâmpada fica mais fraca. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var ROXO = "#6551D1", RT = "#3F2FA0", AM = "#FFD10C", CAR = "#292B2C", CINZA = "#5E5A70", LIN = "#DCD6F3", LILAS = "#F1EEFD";
  var D = "#0F8B8D", DF = "#0B6B6D", POS = "#E4572E", ELE = "#8B7FE8", COBRE = "#E8B48A", COBRE2 = "#B8743F";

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
  function sorteio(sem) { var x = sem; return function () { x = (x * 16807) % 2147483647; return (x % 10000) / 10000; }; }
  function seta(pai, x1, y1, x2, y2, cor, larg) {
    var g = el("g", {}, pai), a = Math.atan2(y2 - y1, x2 - x1), c = 18;
    el("line", { x1: x1, y1: y1, x2: x2 - Math.cos(a) * 10, y2: y2 - Math.sin(a) * 10, stroke: cor, "stroke-width": larg || 5, "stroke-linecap": "round" }, g);
    el("path", { d: "M" + x2 + " " + y2 + " L" + (x2 - c * Math.cos(a - 0.4)) + " " + (y2 - c * Math.sin(a - 0.4)) + " L" + (x2 - c * Math.cos(a + 0.4)) + " " + (y2 - c * Math.sin(a + 0.4)) + " Z", fill: cor }, g);
    return g;
  }
  function eletron(pai, r) {
    var g = el("g", {}, pai);
    el("circle", { r: r || 10, fill: ELE, stroke: RT, "stroke-width": 2.5 }, g);
    el("line", { x1: -(r || 10) * 0.5, y1: 0, x2: (r || 10) * 0.5, y2: 0, stroke: "#fff", "stroke-width": 3, "stroke-linecap": "round" }, g);
    return g;
  }
  /* Laço contínuo: desenha(estado, t) com t em segundos; no modo reduzido, desenha um quadro só (t = tfix). */
  function continuo(monta, desenha, tfix) {
    return {
      roda: function (box) {
        var e = box._estado = monta(box);
        desenha(e, tfix || 0);
        if (reduz()) return;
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
  /* Uma vez só: u vai de 0 a DUR e para no fim (sem piscar). */
  function umaVez(monta, desenha, DUR) {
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
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); }
    };
  }
  /* Ida e volta: u de 0 a DUR, parado PAUSA no fim e no começo. */
  function idaVolta(monta, desenha, DUR, PAUSA) {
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

  /* ---------- co-eletrons ---------- */
  window.QuarksAnimacoes["co-eletrons"] = (function () {
    var W = 760, H = 380, Y0 = 70, HF = 170, N = 24;
    function monta(box) {
      var ordem = box.dataset.modo === "ordem";
      var svg = svgBase(box, W, ordem ? H : 320), e = { ordem: ordem, es: [] };
      el("rect", { x: 0, y: Y0, width: W, height: HF, rx: 85, fill: COBRE, stroke: COBRE2, "stroke-width": 4 }, svg);
      var ions = el("g", {}, svg);
      for (var i = 0; i < 12; i++) for (var j = 0; j < 3; j++) {
        el("circle", { cx: 50 + i * 60 + (j % 2) * 30, cy: Y0 + 38 + j * 47, r: 8, fill: "#D99A6C", stroke: COBRE2, "stroke-width": 2 }, ions);
      }
      if (ordem) {
        e.secao = el("rect", { x: W / 2 - 4, y: Y0 - 14, width: 8, height: HF + 28, rx: 4, fill: AM }, svg);
        e.cont = txt(svg, W / 2, Y0 + HF + 112, "", { "text-anchor": "middle", "font-size": 26, fill: RT, style: "font-variant-numeric:tabular-nums" });
        seta(svg, 220, 34, 540, 34, D, 6);
        txt(svg, 560, 44, "E", { "font-size": 32, fill: DF, "font-style": "italic" });
        seta(svg, 560, Y0 + HF + 46, 740, Y0 + HF + 46, POS, 6);
        txt(svg, 540, Y0 + HF + 55, "i (convencional)", { "text-anchor": "end", "font-size": 22, fill: POS });
        seta(svg, 200, Y0 + HF + 46, 20, Y0 + HF + 46, ELE, 6);
        txt(svg, 220, Y0 + HF + 55, "elétrons", { "font-size": 22, fill: RT });
      } else {
        txt(svg, W / 2, Y0 + HF + 58, "sem ddp: tantos para um lado quanto para o outro", { "text-anchor": "middle", "font-size": 24, fill: CINZA });
      }
      var r = sorteio(ordem ? 23 : 11);
      for (var k = 0; k < N; k++) {
        var a = r() * 6.283;
        var q = { x: 30 + r() * (W - 60), y: Y0 + 26 + r() * (HF - 52), vx: Math.cos(a) * 70, vy: Math.sin(a) * 70, passou: 0 };
        q.g = eletron(svg, 10);
        e.es.push(q);
      }
      e.ultimo = 0; e.conta = 0; e.rnd = sorteio(ordem ? 97 : 61);
      return e;
    }
    function desenha(e, t) {
      var dt = Math.max(0, Math.min(0.05, t - e.ultimo)); e.ultimo = t;
      var r = e.rnd;
      e.es.forEach(function (q) {
        q.vx += (r() - 0.5) * 60; q.vy += (r() - 0.5) * 60;
        var v = Math.sqrt(q.vx * q.vx + q.vy * q.vy); if (v > 90) { q.vx *= 90 / v; q.vy *= 90 / v; }
        var xa = q.x;
        q.x += (q.vx - (e.ordem ? 38 : 0)) * dt; q.y += q.vy * dt;
        if (q.y < Y0 + 22) { q.y = Y0 + 22; q.vy = Math.abs(q.vy); }
        if (q.y > Y0 + HF - 22) { q.y = Y0 + HF - 22; q.vy = -Math.abs(q.vy); }
        if (q.x < 22) { if (e.ordem) q.x = W - 22; else { q.x = 22; q.vx = Math.abs(q.vx); } }
        if (q.x > W - 22) { if (e.ordem) { q.x = W - 22; q.vx = -Math.abs(q.vx); } else { q.x = W - 22; q.vx = -Math.abs(q.vx); } }
        if (e.ordem && xa >= W / 2 && q.x < W / 2) e.conta++;
        if (e.ordem && xa < W / 2 && q.x >= W / 2) e.conta--;
        q.g.setAttribute("transform", "translate(" + q.x.toFixed(1) + " " + q.y.toFixed(1) + ")");
      });
      if (e.cont) e.cont.textContent = "passaram pela seção amarela: " + Math.max(0, e.conta);
    }
    return continuo(monta, desenha, 0);
  })();

  /* ---------- co-circuito ---------- */
  window.QuarksAnimacoes["co-circuito"] = (function () {
    var W = 700, H = 440;
    /* contorno do circuito: retângulo de (90,80) a (610,360); pilha no lado esquerdo, lâmpada no direito, chave em cima */
    var X1 = 90, Y1 = 80, X2 = 610, Y2 = 360, PER = 2 * ((X2 - X1) + (Y2 - Y1));
    function ponto(s) { /* s de 0 a PER, sentido horário a partir do canto de cima à esquerda */
      s = ((s % PER) + PER) % PER;
      var a = X2 - X1, b = Y2 - Y1;
      if (s < a) return [X1 + s, Y1];
      if (s < a + b) return [X2, Y1 + (s - a)];
      if (s < 2 * a + b) return [X2 - (s - a - b), Y2];
      return [X1, Y2 - (s - 2 * a - b)];
    }
    function monta(box) {
      var svg = svgBase(box, W, H), e = {};
      el("rect", { x: X1, y: Y1, width: X2 - X1, height: Y2 - Y1, fill: "none", stroke: CAR, "stroke-width": 6 }, svg);
      /* elétrons espalhados no fio */
      e.es = [];
      for (var k = 0; k < 22; k++) { var g = eletron(svg, 9); e.es.push({ s: k * PER / 22, g: g }); }
      /* pilha (lado esquerdo): traço longo em cima = polo positivo */
      el("rect", { x: X1 - 40, y: 196, width: 80, height: 48, fill: "#fff" }, svg);
      el("line", { x1: X1 - 40, y1: 204, x2: X1 + 40, y2: 204, stroke: CAR, "stroke-width": 6 }, svg);
      el("line", { x1: X1 - 22, y1: 236, x2: X1 + 22, y2: 236, stroke: CAR, "stroke-width": 10 }, svg);
      txt(svg, X1 - 50, 200, "+", { "text-anchor": "end", "font-size": 40, fill: POS });
      txt(svg, X1 - 50, 252, "−", { "text-anchor": "end", "font-size": 40, fill: ELE });
      /* lâmpada (lado direito) */
      e.brilho = el("circle", { cx: X2, cy: 220, r: 70, fill: AM, opacity: 0 }, svg);
      el("circle", { cx: X2, cy: 220, r: 36, fill: "#fff", stroke: CAR, "stroke-width": 5 }, svg);
      el("path", { d: "M" + (X2 - 24) + " 196 L" + (X2 + 24) + " 244 M" + (X2 + 24) + " 196 L" + (X2 - 24) + " 244", stroke: CAR, "stroke-width": 5 }, svg);
      /* chave (em cima, no meio) */
      el("rect", { x: 300, y: Y1 - 10, width: 100, height: 20, fill: "#fff" }, svg);
      el("circle", { cx: 300, cy: Y1, r: 7, fill: CAR }, svg);
      el("circle", { cx: 400, cy: Y1, r: 7, fill: CAR }, svg);
      e.alav = el("line", { x1: 300, y1: Y1, x2: 395, y2: Y1 - 50, stroke: CAR, "stroke-width": 6, "stroke-linecap": "round" }, svg);
      e.rot = txt(svg, 350, Y1 - 62, "aberta", { "text-anchor": "middle", "font-size": 24, fill: CINZA });
      e.conv = el("g", { opacity: 0 }, svg);
      seta(e.conv, 200, Y1 + 40, 280, Y1 + 40, POS, 5);
      txt(e.conv, 240, Y1 + 76, "i", { "text-anchor": "middle", "font-size": 30, fill: POS, "font-style": "italic" });
      seta(e.conv, 300, Y1 + 120, 200, Y1 + 120, ELE, 5);
      txt(e.conv, 310, Y1 + 129, "elétrons", { "font-size": 24, fill: RT });
      txt(e.conv, 290, Y1 + 49, "corrente convencional", { "font-size": 24, fill: POS });
      e.leg = txt(svg, W / 2, H - 20, "", { "text-anchor": "middle", "font-size": 22, fill: RT });
      return e;
    }
    function desenha(e, u, t) {
      var fecha = suave((u - 0.6) / 0.8);
      var ang = (1 - fecha) * -27;
      var c = Math.cos(ang * Math.PI / 180), s = Math.sin(ang * Math.PI / 180);
      e.alav.setAttribute("x2", (300 + 100 * c).toFixed(1)); e.alav.setAttribute("y2", (Y1 + 100 * s).toFixed(1));
      e.rot.textContent = fecha > 0.99 ? "fechada" : "aberta";
      var anda = fecha > 0.99 ? (u - 1.4) : 0;
      /* elétrons: por fora da pilha, do polo negativo para o positivo = sentido anti-horário aqui */
      e.es.forEach(function (q) {
        var p = ponto(q.s - Math.max(0, anda) * 34);
        q.g.setAttribute("transform", "translate(" + p[0].toFixed(1) + " " + p[1].toFixed(1) + ")");
      });
      e.brilho.setAttribute("opacity", fecha > 0.99 ? 0.55 + 0.1 * Math.sin(t * 3) : 0);
      e.conv.setAttribute("opacity", fecha > 0.99 ? 1 : 0);
      e.leg.textContent = fecha > 0.99 ? "todos os elétrons andam juntos; a corrente convencional, ao contrário" : "chave aberta: nenhuma corrente";
    }
    return {
      roda: function (box) {
        var e = box._estado = monta(box);
        if (reduz()) { desenha(e, 3, 0); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var t = (agora - t0) / 1000;
          desenha(e, t, t);
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); }
    };
  })();

  /* ---------- co-grafico-it ---------- */
  window.QuarksAnimacoes["co-grafico-it"] = (function () {
    var W = 720, H = 440, X0 = 90, Y0 = 370, SX = 90, SY = 90; /* 1 s = 90 px; 1 A = 90 px */
    function monta(box) {
      var svg = svgBase(box, W, H), e = {};
      for (var k = 1; k <= 3; k++) el("line", { x1: X0, y1: Y0 - k * SY, x2: X0 + 6.6 * SX, y2: Y0 - k * SY, stroke: LIN, "stroke-width": 2 }, svg);
      e.areaI = el("rect", { x: X0, y: Y0 - 3 * SY, width: 0, height: 3 * SY, fill: ROXO, opacity: 0.25 }, svg);
      e.areaII = el("path", { d: "", fill: D, opacity: 0.25 }, svg);
      el("line", { x1: X0, y1: Y0, x2: X0 + 6.9 * SX, y2: Y0, stroke: CAR, "stroke-width": 4 }, svg);
      el("line", { x1: X0, y1: Y0, x2: X0, y2: Y0 - 3.7 * SY, stroke: CAR, "stroke-width": 4 }, svg);
      el("path", { d: "M" + (X0 + 6.9 * SX + 14) + " " + Y0 + " l-16 -8 v16 z", fill: CAR }, svg);
      el("path", { d: "M" + X0 + " " + (Y0 - 3.7 * SY - 14) + " l-8 16 h16 z", fill: CAR }, svg);
      for (var s = 0; s <= 6; s++) txt(svg, X0 + s * SX, Y0 + 36, String(s), { "text-anchor": "middle", "font-size": 24, fill: CINZA });
      for (var a = 1; a <= 3; a++) txt(svg, X0 - 14, Y0 - a * SY + 9, String(a), { "text-anchor": "end", "font-size": 24, fill: CINZA });
      txt(svg, X0 + 6.9 * SX, Y0 - 16, "t (s)", { "text-anchor": "end", "font-size": 24, fill: CINZA });
      txt(svg, X0 + 14, Y0 - 3.7 * SY + 8, "i (A)", { "font-size": 24, fill: CINZA });
      e.linha = el("polyline", { points: "", fill: "none", stroke: RT, "stroke-width": 6, "stroke-linejoin": "round", "stroke-linecap": "round" }, svg);
      e.rI = txt(svg, X0 + SX, Y0 - 1.3 * SY, "I = 6 C", { "text-anchor": "middle", "font-size": 30, fill: RT, opacity: 0 });
      e.rII = txt(svg, X0 + 3.2 * SX, Y0 - 0.6 * SY, "II = 6 C", { "text-anchor": "middle", "font-size": 30, fill: DF, opacity: 0 });
      return e;
    }
    function i(t) { return t <= 2 ? 3 : Math.max(0, 3 * (6 - t) / 4); }
    function desenha(e, u) {
      var tf = Math.min(6, u * 1.5); /* 4 s na tela para os 6 s do gráfico */
      var pts = [];
      var ts = [0, Math.min(tf, 2)]; if (tf > 2) ts.push(tf);
      ts.forEach(function (tt) { pts.push((X0 + tt * SX).toFixed(1) + "," + (Y0 - i(tt) * SY).toFixed(1)); });
      e.linha.setAttribute("points", pts.join(" "));
      e.areaI.setAttribute("width", (Math.min(2, tf) * SX).toFixed(1));
      if (tf > 2) {
        var x2 = X0 + tf * SX, y2 = Y0 - i(tf) * SY;
        e.areaII.setAttribute("d", "M" + (X0 + 2 * SX) + " " + Y0 + " L" + (X0 + 2 * SX) + " " + (Y0 - 3 * SY) + " L" + x2.toFixed(1) + " " + y2.toFixed(1) + " L" + x2.toFixed(1) + " " + Y0 + " Z");
      } else e.areaII.setAttribute("d", "");
      e.rI.setAttribute("opacity", tf >= 2 ? 1 : 0);
      e.rII.setAttribute("opacity", tf >= 6 ? 1 : 0);
    }
    return umaVez(monta, desenha, 4.2);
  })();

  /* ---------- co-ohm ---------- */
  window.QuarksAnimacoes["co-ohm"] = (function () {
    var W = 820, H = 480;
    function grafico(svg, x0, y0, nome, cor, f, umax) {
      var g = { x0: x0, y0: y0, f: f, umax: umax };
      var w = 300, h = 300;
      for (var k = 1; k <= 3; k++) el("line", { x1: x0, y1: y0 - k * 100, x2: x0 + w, y2: y0 - k * 100, stroke: LIN, "stroke-width": 2 }, svg);
      el("line", { x1: x0, y1: y0, x2: x0 + w + 20, y2: y0, stroke: CAR, "stroke-width": 4 }, svg);
      el("line", { x1: x0, y1: y0, x2: x0, y2: y0 - h - 20, stroke: CAR, "stroke-width": 4 }, svg);
      txt(svg, x0 + w + 24, y0 - 12, "i (A)", { "text-anchor": "end", "font-size": 22, fill: CINZA });
      txt(svg, x0 + 10, y0 - h - 26, "U (V)", { "font-size": 22, fill: CINZA });
      for (var a = 1; a <= 3; a++) {
        txt(svg, x0 - 10, y0 - a * 100 + 8, String(a * 4), { "text-anchor": "end", "font-size": 22, fill: CINZA });
        txt(svg, x0 + a * 100, y0 + 30, fmt(a * 0.2, 1), { "text-anchor": "middle", "font-size": 22, fill: CINZA });
      }
      txt(svg, x0 + w / 2, 26, nome, { "text-anchor": "middle", "font-size": 28, fill: cor });
      var pts = [];
      for (var s = 0; s <= 40; s++) { var ii = 0.6 * s / 40; var uu = f(ii); if (uu > 12.4) break; pts.push((x0 + ii * 500).toFixed(1) + "," + (y0 - uu * 25).toFixed(1)); }
      el("polyline", { points: pts.join(" "), fill: "none", stroke: cor, "stroke-width": 5 }, svg);
      g.lu = el("line", { stroke: CINZA, "stroke-width": 2, "stroke-dasharray": "6 6" }, svg);
      g.li = el("line", { stroke: CINZA, "stroke-width": 2, "stroke-dasharray": "6 6" }, svg);
      g.p = el("circle", { r: 10, fill: AM, stroke: CAR, "stroke-width": 3 }, svg);
      g.r = txt(svg, x0 + w / 2, y0 + 80, "", { "text-anchor": "middle", "font-size": 26, fill: cor, style: "font-variant-numeric:tabular-nums" });
      return g;
    }
    function monta(box) {
      var svg = svgBase(box, W, H), e = {};
      e.a = grafico(svg, 70, 380, "resistor ôhmico", RT, function (i) { return 30 * i; });
      /* lâmpada da apostila: 2 V com 0,2 A e 12 V com 0,6 A (U = 5 i + 25 i²) */
      e.b = grafico(svg, 490, 380, "lâmpada", DF, function (i) { return 5 * i + 25 * i * i; });
      return e;
    }
    function ponto(g, ii) {
      var uu = g.f(ii), x = g.x0 + ii * 500, y = g.y0 - uu * 25;
      g.p.setAttribute("cx", x.toFixed(1)); g.p.setAttribute("cy", y.toFixed(1));
      g.lu.setAttribute("x1", g.x0); g.lu.setAttribute("y1", y.toFixed(1)); g.lu.setAttribute("x2", x.toFixed(1)); g.lu.setAttribute("y2", y.toFixed(1));
      g.li.setAttribute("x1", x.toFixed(1)); g.li.setAttribute("y1", g.y0); g.li.setAttribute("x2", x.toFixed(1)); g.li.setAttribute("y2", y.toFixed(1));
      g.r.textContent = ii < 0.05 ? "U/i = ?" : "U/i = " + fmt(uu / ii, 1) + " Ω";
    }
    function desenha(e, u) {
      var ii = 0.05 + 0.55 * suave(u / 4);
      ponto(e.a, Math.min(ii, 0.4));
      ponto(e.b, ii);
    }
    return idaVolta(monta, desenha, 4, 1.5);
  })();

  /* ---------- co-fio ---------- */
  window.QuarksAnimacoes["co-fio"] = (function () {
    var W = 820, H = 420;
    function monta(box) {
      var svg = svgBase(box, W, H), e = {};
      e.ref = el("rect", { x: 60, y: 70, width: 300, height: 40, rx: 20, fill: COBRE, stroke: COBRE2, "stroke-width": 3 }, svg);
      txt(svg, 60, 50, "fio de referência: R", { "font-size": 24, fill: CINZA });
      e.fio = el("rect", { x: 60, y: 230, width: 300, height: 40, rx: 20, fill: COBRE, stroke: COBRE2, "stroke-width": 3 }, svg);
      e.leg = txt(svg, 60, 200, "", { "font-size": 26, fill: RT });
      e.r = txt(svg, 60, 360, "", { "font-size": 34, fill: DF, style: "font-variant-numeric:tabular-nums" });
      return e;
    }
    function desenha(e, u) {
      /* 0–2: comprimento de 1 a 2 (área 1); 2,6–4,6: volta a comprimento 1 e a área vai de 1 a 2 */
      var kL, kA;
      if (u < 2.6) { kL = 1 + suave(u / 2); kA = 1; }
      else { var v = suave((u - 2.6) / 2); kL = 2 - v; kA = 1 + v; }
      var w = 300 * kL, h = 40 * Math.sqrt(kA); /* fio redondo: área dobrada, diâmetro × 1,41 */
      e.fio.setAttribute("width", w.toFixed(1)); e.fio.setAttribute("height", h.toFixed(1));
      e.fio.setAttribute("y", (250 - h / 2).toFixed(1)); e.fio.setAttribute("rx", (h / 2).toFixed(1));
      e.leg.textContent = "comprimento × " + fmt(kL, 2) + "   ·   área × " + fmt(kA, 2);
      e.r.textContent = "R' = " + fmt(kL / kA, 2) + " · R";
    }
    return idaVolta(monta, desenha, 4.6, 1.5);
  })();

  /* ---------- co-reostato ---------- */
  window.QuarksAnimacoes["co-reostato"] = (function () {
    var W = 820, H = 480, XA = 120, XB = 620, YR = 120;
    function monta(box) {
      var svg = svgBase(box, W, H), e = {};
      /* suporte e espiras */
      el("rect", { x: XA - 10, y: YR - 30, width: XB - XA + 20, height: 60, rx: 14, fill: LILAS, stroke: CINZA, "stroke-width": 3 }, svg);
      for (var x = XA; x < XB; x += 16) el("ellipse", { cx: x + 8, cy: YR, rx: 6, ry: 28, fill: "none", stroke: COBRE2, "stroke-width": 4 }, svg);
      e.trecho = el("rect", { x: XA - 6, y: YR - 34, width: 0, height: 68, rx: 12, fill: POS, opacity: 0.18 }, svg);
      txt(svg, XA + 4, YR - 44, "A", { "text-anchor": "middle", "font-size": 30, fill: CAR });
      /* cursor */
      e.cur = el("g", {}, svg);
      el("path", { d: "M0 -40 l-14 -26 h28 z", fill: RT }, e.cur);
      el("line", { x1: 0, y1: -66, x2: 0, y2: -88, stroke: CAR, "stroke-width": 5 }, e.cur);
      txt(e.cur, 22, -48, "C", { "font-size": 30, fill: RT });
      /* circuito: de A desce, passa pela pilha e pela lâmpada e volta ao cursor */
      e.fioC = el("polyline", { points: "", fill: "none", stroke: CAR, "stroke-width": 5 }, svg);
      el("polyline", { points: (XA - 6) + "," + YR + " 70," + YR + " 70,330 400,330", fill: "none", stroke: CAR, "stroke-width": 5 }, svg);
      el("rect", { x: 190, y: 306, width: 60, height: 48, fill: "#fff" }, svg);
      el("line", { x1: 200, y1: 304, x2: 200, y2: 356, stroke: CAR, "stroke-width": 6 }, svg);
      el("line", { x1: 232, y1: 316, x2: 232, y2: 344, stroke: CAR, "stroke-width": 10 }, svg);
      e.brilho = el("circle", { cx: 440, cy: 330, r: 64, fill: AM, opacity: 0.6 }, svg);
      el("circle", { cx: 440, cy: 330, r: 32, fill: "#fff", stroke: CAR, "stroke-width": 5 }, svg);
      el("path", { d: "M418 308 L462 352 M462 308 L418 352", stroke: CAR, "stroke-width": 5 }, svg);
      e.r = txt(svg, 420, 430, "", { "text-anchor": "middle", "font-size": 28, fill: RT, style: "font-variant-numeric:tabular-nums" });
      e.i = txt(svg, 420, 468, "", { "text-anchor": "middle", "font-size": 28, fill: DF, style: "font-variant-numeric:tabular-nums" });
      return e;
    }
    function desenha(e, u) {
      var f = 0.15 + 0.8 * suave(u / 4), x = XA + f * (XB - XA);
      e.cur.setAttribute("transform", "translate(" + x.toFixed(1) + " " + YR + ")");
      e.trecho.setAttribute("width", (x - XA + 12).toFixed(1));
      e.fioC.setAttribute("points", x.toFixed(1) + "," + (YR - 88) + " " + x.toFixed(1) + "," + (YR - 100) + " 760," + (YR - 100) + " 760,330 472,330");
      var R = 2 + 18 * f; /* ohms do trecho AC, só para a ideia */
      e.r.textContent = "trecho AC: " + fmt(R, 0) + " Ω";
      e.i.textContent = "corrente " + (R < 8 ? "grande" : R < 14 ? "média" : "pequena");
      e.r.textContent = e.r.textContent + "  ·  " + e.i.textContent; e.i.textContent = "";
      e.brilho.setAttribute("opacity", (0.75 * (1 - (R - 2) / 20) + 0.05).toFixed(2));
    }
    return idaVolta(monta, desenha, 4, 1.5);
  })();

  document.addEventListener("DOMContentLoaded", function () {
    ["co-eletrons", "co-circuito", "co-grafico-it", "co-ohm", "co-fio", "co-reostato"].forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
