/* Animações das partes de Estática (Física, PISM I): equilíbrio do ponto material e do corpo extenso.
   Todas as animações deste arquivo começam por "est-". Só rodam na tela aberta, depois do clique que mostra a figura,
   e mostram a figura parada quando o sistema pede menos movimento (prefers-reduced-motion). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var D = "#0F8B8D", DF = "#0B6B6D", ROXO = "#6551D1", RT = "#3F2FA0", AM = "#FFD10C", CAR = "#292B2C", CINZA = "#5E5A70", LIN = "#DCD6F3";

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": 800, "font-size": 28 }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function reduz() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function fmt(n, casas) { return n.toFixed(casas || 0).replace(".", ","); }
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
  function rad(g) { return g * Math.PI / 180; }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  /* Seta: um path com a haste e a ponta; muda com muda(x1, y1, x2, y2). */
  function seta(pai, cor, larg) {
    var g = el("g", {}, pai);
    var haste = el("line", { stroke: cor, "stroke-width": larg || 7, "stroke-linecap": "round" }, g);
    var ponta = el("path", { fill: cor }, g);
    g.muda = function (x1, y1, x2, y2) {
      var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / L, uy = dy / L;
      var c = Math.min(26, L * 0.5), w = Math.min(13, L * 0.3);
      var bx = x2 - ux * c, by = y2 - uy * c;
      haste.setAttribute("x1", x1); haste.setAttribute("y1", y1); haste.setAttribute("x2", bx); haste.setAttribute("y2", by);
      ponta.setAttribute("d", "M" + x2 + " " + y2 + " L" + (bx - uy * w) + " " + (by + ux * w) + " L" + (bx + uy * w) + " " + (by - ux * w) + " Z");
      g.setAttribute("display", L < 2 ? "none" : "inline");
    };
    return g;
  }
  /* Laço padrão: desenha(estado, t) com t em segundos de tela; PAUSA > 0 recomeça depois de parar no fim.
     IDA_VOLTA: t vai de 0 a DUR e volta (para movimentos que oscilam). */
  function anima(monta, desenha, DUR, PAUSA, idaVolta) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, DUR); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var t = (agora - t0) / 1000, ciclo = idaVolta ? 2 * (DUR + PAUSA) : DUR + PAUSA;
          if (PAUSA && t > ciclo) { t0 = agora; t = 0; if (!idaVolta) { e = box._estado = monta(box); } }
          var u = t;
          if (idaVolta) u = t < DUR + PAUSA ? Math.min(DUR, t) : Math.max(0, DUR - (t - DUR - PAUSA));
          desenha(e, Math.min(DUR, u));
          if (PAUSA || t < DUR) requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 0); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0); }
    };
  }
  function num(box, nome, padrao) { var v = box.getAttribute("data-" + nome); return v === null ? padrao : +v; }

  /* ---------- est-poligono: as forças saem do ponto e, uma de cada vez, vão para a ponta da anterior;
     em equilíbrio, a última termina na origem da primeira e o polígono fecha.
     data-forcas="módulo:ângulo:nome;…" (ângulo em graus, a partir do eixo x, anti-horário), data-esc (px por N),
     data-w, data-h, data-cx, data-cy (o ponto), data-px, data-py (onde o polígono começa). */
  window.QuarksAnimacoes["est-poligono"] = (function () {
    function dados(box) {
      return {
        f: (box.getAttribute("data-forcas") || "").split(";").filter(Boolean).map(function (s) {
          var p = s.split(":"); return { m: +p[0], a: rad(+p[1]), nome: p[2] || "" };
        }),
        esc: num(box, "esc", 4), w: num(box, "w", 900), h: num(box, "h", 520),
        cx: num(box, "cx", 220), cy: num(box, "cy", 260), px: num(box, "px", 560), py: num(box, "py", 360)
      };
    }
    var cores = [D, ROXO, "#C08A00", "#C2384F"];
    function monta(box) {
      var d = dados(box), svg = svgBase(box, d.w, d.h);
      var fantasma = el("g", { opacity: ".22" }, svg);
      var e = { d: d, setas: [], rot: [], fant: [] };
      d.f.forEach(function (f, i) {
        var s = seta(fantasma, cores[i % 4], 6); e.fant.push(s);
      });
      el("circle", { cx: d.cx, cy: d.cy, r: 13, fill: CAR }, svg);
      e.fecha = el("circle", { cx: d.px, cy: d.py, r: 22, fill: "none", stroke: AM, "stroke-width": 7, opacity: 0 }, svg);
      e.aviso = txt(svg, num(box, "ax", d.px), num(box, "ay", d.py + 62), "fechou: resultante nula", { "text-anchor": box.getAttribute("data-aa") || "middle", fill: RT, "font-size": 30, opacity: 0 });
      d.f.forEach(function (f, i) {
        e.setas.push(seta(svg, cores[i % 4], 8));
        e.rot.push(txt(svg, 0, 0, f.nome, { fill: cores[i % 4], "font-size": 32, "text-anchor": "middle" }));
      });
      return e;
    }
    function desenha(e, t) {
      var d = e.d, n = d.f.length, ox = d.px, oy = d.py;
      d.f.forEach(function (f, i) {
        var vx = f.m * d.esc * Math.cos(f.a), vy = -f.m * d.esc * Math.sin(f.a);
        var cresce = suave(t / 1.4);
        var u = suave((t - 2.2 - i * 1.1) / 1.0);
        var x1 = d.cx + (ox - d.cx) * u, y1 = d.cy + (oy - d.cy) * u;
        var k = u > 0 ? 1 : cresce;
        e.setas[i].muda(x1, y1, x1 + vx * k, y1 + vy * k);
        e.fant[i].muda(d.cx, d.cy, d.cx + vx, d.cy + vy);
        e.fant[i].setAttribute("opacity", u > 0 ? 1 : 0);
        var nx = -vy, ny = vx, L = Math.sqrt(nx * nx + ny * ny) || 1;
        e.rot[i].setAttribute("x", x1 + vx * k / 2 + nx / L * 30);
        e.rot[i].setAttribute("y", y1 + vy * k / 2 + ny / L * 30 + 10);
        ox += vx; oy += vy;
      });
      var fim = suave((t - 2.2 - n * 1.1 - 0.2) / 0.6);
      e.fecha.setAttribute("opacity", fim);
      e.aviso.setAttribute("opacity", fim);
    }
    return anima(monta, desenha, 7.6, 2.4);
  })();

  /* ---------- est-no: um peso pendurado num nó por dois fios. O nó oscila um pouco e para:
     no equilíbrio, as duas trações e o peso aparecem com os módulos. data-a1, data-a2 (ângulos dos fios com a horizontal,
     à esquerda e à direita), data-p (peso em N), data-w, data-h, data-esc (px por N), data-nomes="T_A,T_B". */
  window.QuarksAnimacoes["est-no"] = (function () {
    function monta(box) {
      var w = num(box, "w", 760), h = num(box, "h", 560), a1 = rad(num(box, "a1", 30)), a2 = rad(num(box, "a2", 60));
      var P = num(box, "p", 100), esc = num(box, "esc", 1.6);
      var nomes = (box.getAttribute("data-nomes") || "T_A,T_B").split(",");
      var svg = svgBase(box, w, h);
      var NX = w / 2, NY = 250, TETO = 40;
      var xa = NX - (NY - TETO) / Math.tan(a1), xb = NX + (NY - TETO) / Math.tan(a2);
      el("line", { x1: Math.min(xa, 40) - 20, y1: TETO, x2: Math.max(xb, w - 40) + 20, y2: TETO, stroke: CAR, "stroke-width": 6, "stroke-linecap": "round" }, svg);
      var hach = "";
      for (var x = Math.min(xa, 40) - 10; x < Math.max(xb, w - 40) + 20; x += 26) hach += "M" + x + " " + TETO + " l18 -18 ";
      el("path", { d: hach, stroke: CINZA, "stroke-width": 3 }, svg);
      var e = { NX: NX, NY: NY, xa: xa, xb: xb, TETO: TETO, a1: a1, a2: a2, P: P, esc: esc, svg: svg };
      e.fa = el("line", { x1: xa, y1: TETO, stroke: CAR, "stroke-width": 5 }, svg);
      e.fb = el("line", { x1: xb, y1: TETO, stroke: CAR, "stroke-width": 5 }, svg);
      e.fc = el("line", { stroke: CAR, "stroke-width": 5 }, svg);
      e.corpo = el("rect", { width: 110, height: 76, rx: 14, fill: "#E0F4F4", stroke: DF, "stroke-width": 4 }, svg);
      e.no = el("circle", { r: 11, fill: CAR }, svg);
      var sen = Math.sin(a1 + a2);
      e.TA = P * Math.cos(a2) / sen; e.TB = P * Math.cos(a1) / sen;
      e.forcas = el("g", { opacity: 0 }, svg);
      var sa = seta(e.forcas, ROXO, 8), sb = seta(e.forcas, ROXO, 8), sp = seta(e.forcas, D, 8);
      sa.muda(NX, NY, NX - e.TA * esc * Math.cos(a1), NY - e.TA * esc * Math.sin(a1));
      sb.muda(NX, NY, NX + e.TB * esc * Math.cos(a2), NY - e.TB * esc * Math.sin(a2));
      sp.muda(NX, NY, NX, NY + P * esc);
      function rotulo(x, y, nome, valor, cor, anc) {
        var t = txt(e.forcas, x, y, "", { fill: cor, "font-size": 30, "text-anchor": anc || "middle", stroke: "#fff", "stroke-width": 8, "paint-order": "stroke" });
        var p = nome.split("_");
        el("tspan", {}, t).textContent = p[0];
        if (p[1]) { var sub = el("tspan", { "font-size": 21, dy: 7 }, t); sub.textContent = p[1]; el("tspan", { dy: -7 }, t).textContent = ""; }
        el("tspan", {}, t).textContent = valor;
      }
      var apro = function (v) { return Math.abs(v - Math.round(v)) < 0.05 ? " = " + fmt(Math.round(v)) + " N" : " ≈ " + fmt(Math.round(v)) + " N"; };
      rotulo(NX - e.TA * esc * Math.cos(a1) - 10, NY - e.TA * esc * Math.sin(a1) + 44, nomes[0], apro(e.TA), ROXO, "end");
      rotulo(NX + e.TB * esc * Math.cos(a2) + 10, NY - e.TB * esc * Math.sin(a2) + 44, nomes[1], apro(e.TB), ROXO, "start");
      rotulo(NX + 26, NY + P * esc - 6, "P", " = " + fmt(P) + " N", D, "start");
      return e;
    }
    function desenha(e, t) {
      var dy = 26 * Math.exp(-t / 1.1) * Math.cos(2 * Math.PI * t / 1.7) * (t < 4 ? 1 : 0);
      var x = e.NX, y = e.NY + dy;
      e.fa.setAttribute("x2", x); e.fa.setAttribute("y2", y);
      e.fb.setAttribute("x2", x); e.fb.setAttribute("y2", y);
      e.fc.setAttribute("x1", x); e.fc.setAttribute("y1", y); e.fc.setAttribute("x2", x); e.fc.setAttribute("y2", y + 90);
      e.corpo.setAttribute("x", x - 55); e.corpo.setAttribute("y", y + 90);
      e.no.setAttribute("cx", x); e.no.setAttribute("cy", y);
      var f = suave((t - 3.6) / 0.8);
      e.forcas.setAttribute("opacity", f);
      e.corpo.setAttribute("opacity", 1 - 0.75 * f);
      e.fc.setAttribute("opacity", 1 - 0.75 * f);
    }
    return anima(monta, desenha, 5, 4);
  })();

  /* ---------- est-varal: corpo de 40 N em dois fios iguais; o ângulo com a horizontal vai de 75° a 10° e volta.
     Quanto mais deitado o fio, maior a tração: T = P / (2 sen θ). */
  window.QuarksAnimacoes["est-varal"] = (function () {
    var P = 40, ESC = 2.2, A0 = 75, A1 = 10;
    function monta(box) {
      var svg = svgBase(box, 900, 560);
      var e = { XA: 90, XB: 810, Y: 70 };
      [e.XA, e.XB].forEach(function (x) {
        el("rect", { x: x - 14, y: e.Y - 30, width: 28, height: 520, rx: 8, fill: "#C9C1EC" }, svg);
      });
      e.fa = el("line", { x1: e.XA, y1: e.Y, stroke: CAR, "stroke-width": 5 }, svg);
      e.fb = el("line", { x1: e.XB, y1: e.Y, stroke: CAR, "stroke-width": 5 }, svg);
      e.arco = el("path", { fill: "none", stroke: AM, "stroke-width": 5 }, svg);
      e.ang = txt(svg, 0, 0, "", { fill: "#8A6A00", "font-size": 28 });
      e.sa = seta(svg, ROXO, 7); e.sb = seta(svg, ROXO, 7);
      e.corpo = el("rect", { width: 90, height: 64, rx: 12, fill: "#E0F4F4", stroke: DF, "stroke-width": 4 }, svg);
      e.no = el("circle", { r: 10, fill: CAR }, svg);
      e.sp = seta(svg, D, 7);
      txt(svg, 450, 548, "P = 40 N", { "text-anchor": "middle", fill: D, "font-size": 30 });
      e.valor = txt(svg, 450, 40, "", { "text-anchor": "middle", fill: RT, "font-size": 36, style: "font-variant-numeric:tabular-nums" });
      return e;
    }
    function desenha(e, t) {
      var th = A0 + (A1 - A0) * suave(t / 6), r = rad(th);
      var NX = 450, NY = e.Y + (NX - e.XA) * Math.tan(r);
      if (NY > 400) NY = 400;
      var xa = NX - (NY - e.Y) / Math.tan(r), xb = NX + (NY - e.Y) / Math.tan(r);
      e.fa.setAttribute("x1", xa); e.fa.setAttribute("x2", NX); e.fa.setAttribute("y2", NY);
      e.fb.setAttribute("x1", xb); e.fb.setAttribute("x2", NX); e.fb.setAttribute("y2", NY);
      e.no.setAttribute("cx", NX); e.no.setAttribute("cy", NY);
      e.corpo.setAttribute("x", NX - 45); e.corpo.setAttribute("y", NY + 40);
      var T = P / (2 * Math.sin(r)), L = Math.min(T * ESC, 330);
      e.sa.muda(NX, NY, NX - L * Math.cos(r), NY - L * Math.sin(r));
      e.sb.muda(NX, NY, NX + L * Math.cos(r), NY - L * Math.sin(r));
      e.sp.muda(NX, NY + 104, NX, NY + 104 + P * ESC * 0.9);
      var R = 70;
      e.arco.setAttribute("d", "M" + (NX + R) + " " + NY + " A" + R + " " + R + " 0 0 0 " + (NX + R * Math.cos(r)) + " " + (NY - R * Math.sin(r)));
      e.ang.setAttribute("x", NX + R + 12); e.ang.setAttribute("y", NY + 4);
      e.ang.textContent = fmt(th) + "°";
      e.valor.textContent = "θ = " + fmt(th) + "°   →   T = " + fmt(T) + " N";
    }
    return anima(monta, desenha, 6, 1.6, true);
  })();

  /* ---------- est-gangorra: Ana (300 N) a 2 m; Davi (400 N) começa a 2 m e vem para perto do apoio.
     A tábua só fica horizontal com Davi a 1,5 m: 400 · 1,5 = 300 · 2. */
  window.QuarksAnimacoes["est-gangorra"] = (function () {
    var PX = 170, CX = 450, CY = 300;
    function pessoa(pai, cor, nome, peso) {
      var g = el("g", {}, pai);
      el("circle", { cx: 0, cy: -118, r: 22, fill: cor }, g);
      el("path", { d: "M-26 -92 Q0 -100 26 -92 L22 -12 L-22 -12 Z", fill: cor }, g);
      txt(g, 0, -152, nome, { "text-anchor": "middle", fill: cor, "font-size": 28 });
      var s = seta(g, cor, 6); s.muda(0, 0, 0, peso === 400 ? 78 : 60);
      txt(g, 14, 70, peso + " N", { fill: cor, "font-size": 24 });
      return g;
    }
    function monta(box) {
      var svg = svgBase(box, 900, 520);
      el("path", { d: "M" + (CX - 50) + " 420 L" + CX + " " + (CY + 8) + " L" + (CX + 50) + " 420 Z", fill: "#C9C1EC" }, svg);
      el("line", { x1: 40, y1: 420, x2: 860, y2: 420, stroke: LIN, "stroke-width": 6 }, svg);
      var e = {};
      e.tabua = el("g", {}, svg);
      el("rect", { x: -420, y: -10, width: 840, height: 20, rx: 10, fill: "#8C7BEA" }, e.tabua);
      e.ana = pessoa(e.tabua, ROXO, "Ana", 300);
      e.ana.setAttribute("transform", "translate(" + (-2 * PX) + " -10)");
      e.davi = pessoa(e.tabua, D, "Davi", 400);
      e.cota = el("g", {}, svg);
      e.texto = txt(svg, 450, 500, "", { "text-anchor": "middle", fill: RT, "font-size": 32, style: "font-variant-numeric:tabular-nums" });
      el("circle", { cx: CX, cy: CY, r: 9, fill: CAR }, svg);
      return e;
    }
    function desenha(e, t) {
      var d = 2 - 0.5 * suave((t - 1.2) / 3.4);
      var desb = (400 * d - 600) / 200; // 0 no equilíbrio; 1 com Davi a 2 m
      var ang = 9 * Math.max(-1, Math.min(1, desb));
      e.tabua.setAttribute("transform", "translate(" + CX + " " + CY + ") rotate(" + ang + ")");
      e.davi.setAttribute("transform", "translate(" + (d * PX) + " -10)");
      e.cota.innerHTML = "";
      if (Math.abs(ang) < 0.05) {
        var g = e.cota;
        el("path", { d: "M" + (CX - 2 * PX) + " 350 L" + CX + " 350 M" + CX + " 350 L" + (CX + 1.5 * PX) + " 350", stroke: CINZA, "stroke-width": 3, "stroke-dasharray": "8 6" }, g);
        txt(g, CX - PX, 342, "2 m", { "text-anchor": "middle", fill: ROXO, "font-size": 26 });
        txt(g, CX + 0.75 * PX, 342, "1,5 m", { "text-anchor": "middle", fill: D, "font-size": 26 });
        e.texto.textContent = "300 · 2 = 400 · 1,5 = 600 N·m";
      } else {
        e.texto.textContent = "Davi a " + fmt(d, 2) + " m do apoio";
      }
    }
    return anima(monta, desenha, 5, 3);
  })();

  /* ---------- est-chave: chave de roda com momento fixo de 12 N·m. O braço vai de 0,15 m a 0,30 m e volta:
     braço maior, força menor (F = M / d). */
  window.QuarksAnimacoes["est-chave"] = (function () {
    var M = 12, PXM = 1700, OX = 150, OY = 230;
    function monta(box) {
      var svg = svgBase(box, 860, 520);
      var e = {};
      el("circle", { cx: OX, cy: OY, r: 92, fill: "#ECEAF4", stroke: "#C9C1EC", "stroke-width": 4 }, svg);
      e.porca = el("path", { d: "M" + (OX + 34) + " " + OY + " L" + (OX + 17) + " " + (OY + 29) + " L" + (OX - 17) + " " + (OY + 29) + " L" + (OX - 34) + " " + OY + " L" + (OX - 17) + " " + (OY - 29) + " L" + (OX + 17) + " " + (OY - 29) + " Z", fill: "#9C93C4" }, svg);
      e.haste = el("rect", { x: OX, y: OY - 15, height: 30, rx: 15, fill: CAR }, svg);
      el("circle", { cx: OX, cy: OY, r: 24, fill: "none", stroke: CAR, "stroke-width": 14 }, svg);
      e.f = seta(svg, D, 9);
      e.cota = el("path", { stroke: CINZA, "stroke-width": 3, fill: "none" }, svg);
      e.d = txt(svg, 0, OY + 92, "", { "text-anchor": "middle", fill: CINZA, "font-size": 28 });
      e.fv = txt(svg, 0, 0, "", { fill: D, "font-size": 30 });
      e.texto = txt(svg, 430, 480, "", { "text-anchor": "middle", fill: RT, "font-size": 34, style: "font-variant-numeric:tabular-nums" });
      return e;
    }
    function desenha(e, t) {
      var d = 0.15 + 0.15 * suave(t / 5), F = M / d, L = d * PXM, xp = OX + L;
      e.haste.setAttribute("width", L + 16);
      var fl = F * 1.9;
      e.f.muda(xp, OY - 26 - fl, xp, OY - 26);
      e.fv.setAttribute("x", xp + 18); e.fv.setAttribute("y", OY - 30 - fl / 2);
      e.fv.textContent = "F = " + fmt(F) + " N";
      e.cota.setAttribute("d", "M" + OX + " " + (OY + 56) + " L" + xp + " " + (OY + 56) + " M" + OX + " " + (OY + 44) + " v24 M" + xp + " " + (OY + 44) + " v24");
      e.d.setAttribute("x", (OX + xp) / 2); e.d.textContent = "d = " + fmt(d, 2) + " m";
      e.texto.textContent = fmt(F) + " N · " + fmt(d, 2) + " m = 12 N·m";
      e.porca.setAttribute("transform", "rotate(" + (-8 * Math.sin(t * 0.9)) + " " + OX + " " + OY + ")");
    }
    return anima(monta, desenha, 5, 1.4, true);
  })();

  /* ---------- est-alavanca: carrinho de mão (alavanca inter-resistente). A areia está a 0,4 m do eixo da roda e as mãos a 1,2 m:
     a barra gira um pouco, e as mãos sobem 3 vezes o que a areia sobe. */
  window.QuarksAnimacoes["est-alavanca"] = (function () {
    var OX = 110, OY = 380, PXM = 560;
    function monta(box) {
      var svg = svgBase(box, 860, 520);
      var e = {};
      el("line", { x1: 30, y1: OY + 46, x2: 840, y2: OY + 46, stroke: LIN, "stroke-width": 6 }, svg);
      el("circle", { cx: OX, cy: OY, r: 46, fill: "none", stroke: CAR, "stroke-width": 10 }, svg);
      el("circle", { cx: OX, cy: OY, r: 8, fill: CAR }, svg);
      e.barra = el("g", {}, svg);
      el("rect", { x: 0, y: -9, width: 1.25 * PXM, height: 18, rx: 9, fill: "#8C7BEA" }, e.barra);
      el("path", { d: "M" + (0.22 * PXM) + " -9 L" + (0.58 * PXM) + " -9 L" + (0.52 * PXM) + " -92 L" + (0.28 * PXM) + " -92 Z", fill: "#E8D9A8", stroke: "#B8963A", "stroke-width": 4 }, e.barra);
      txt(e.barra, 0.4 * PXM, -40, "areia", { "text-anchor": "middle", fill: "#8A6A00", "font-size": 24 });
      el("circle", { cx: 1.2 * PXM, cy: 0, r: 16, fill: D }, e.barra);
      e.rastros = el("g", {}, svg);
      e.ha = el("line", { stroke: "#B8963A", "stroke-width": 6, "stroke-linecap": "round" }, e.rastros);
      e.hm = el("line", { stroke: D, "stroke-width": 6, "stroke-linecap": "round" }, e.rastros);
      e.ta = txt(svg, 0, 0, "", { fill: "#8A6A00", "font-size": 26, "text-anchor": "end" });
      e.tm = txt(svg, 0, 0, "", { fill: D, "font-size": 26 });
      txt(svg, OX, OY + 92, "apoio (roda)", { "text-anchor": "middle", fill: CINZA, "font-size": 24 });
      return e;
    }
    function desenha(e, t) {
      var a = 7 * suave(t / 4), r = rad(a);
      e.barra.setAttribute("transform", "translate(" + OX + " " + OY + ") rotate(" + (-a) + ")");
      var xa = OX + 0.4 * PXM * Math.cos(r), ya = OY - 0.4 * PXM * Math.sin(r);
      var xm = OX + 1.2 * PXM * Math.cos(r), ym = OY - 1.2 * PXM * Math.sin(r);
      e.ha.setAttribute("x1", OX + 0.4 * PXM + 40); e.ha.setAttribute("x2", OX + 0.4 * PXM + 40); e.ha.setAttribute("y1", OY + 20); e.ha.setAttribute("y2", OY + 20 - (OY - ya));
      e.hm.setAttribute("x1", OX + 1.2 * PXM + 40); e.hm.setAttribute("x2", OX + 1.2 * PXM + 40); e.hm.setAttribute("y1", OY + 20); e.hm.setAttribute("y2", OY + 20 - (OY - ym));
      var h = OY - ya;
      e.ta.setAttribute("x", OX + 0.4 * PXM + 30); e.ta.setAttribute("y", OY + 76); e.ta.textContent = h > 3 ? "sobe h" : "";
      e.tm.setAttribute("x", OX + 1.2 * PXM + 54); e.tm.setAttribute("y", ym + 8); e.tm.textContent = h > 3 ? "sobe 3h" : "";
    }
    return anima(monta, desenha, 4, 1.6, true);
  })();

  /* ---------- est-tomba: dois caminhões numa plataforma que se inclina. A base é a distância entre as rodas.
     O de carga alta tomba quando a vertical do centro de gravidade passa da roda de baixo (perto de 30°);
     o de carga baixa aguenta até 45° e não tomba na inclinação mostrada (36°). */
  window.QuarksAnimacoes["est-tomba"] = (function () {
    var B = 80, AMAX = 36;
    var cam = [{ px: 400, py: 436, h: 140, nome: "carga alta" }, { px: 1040, py: 436, h: 80, nome: "carga baixa" }];
    function caminhao(pai, h) {
      var g = el("g", {}, pai);
      var topo = -2 * h + 10;
      el("rect", { x: -100, y: topo, width: 200, height: -topo - 40, rx: 14, fill: h > 100 ? "#C9C1EC" : "#E0F4F4", stroke: h > 100 ? ROXO : DF, "stroke-width": 4 }, g);
      el("rect", { x: -104, y: -48, width: 208, height: 22, rx: 8, fill: CAR }, g);
      el("rect", { x: -B - 18, y: -40, width: 36, height: 40, rx: 8, fill: CAR }, g);
      el("rect", { x: B - 18, y: -40, width: 36, height: 40, rx: 8, fill: CAR }, g);
      el("circle", { cx: 0, cy: -h, r: 12, fill: AM, stroke: CAR, "stroke-width": 3 }, g);
      txt(g, 18, -h - 14, "CG", { fill: CAR, "font-size": 22 });
      return g;
    }
    function monta(box) {
      var svg = svgBase(box, 1200, 520);
      var e = { itens: [] };
      el("line", { x1: 20, y1: 474, x2: 1180, y2: 474, stroke: LIN, "stroke-width": 6 }, svg);
      cam.forEach(function (c) {
        var it = { c: c };
        it.plat = el("g", {}, svg);
        el("rect", { x: -330, y: 0, width: 340, height: 16, rx: 6, fill: "#9C93C4" }, it.plat);
        el("path", { d: "M" + (c.px - 22) + " 474 L" + c.px + " " + (c.py + 16) + " L" + (c.px + 22) + " 474 Z", fill: CAR }, svg);
        it.g = caminhao(svg, c.h);
        it.vert = el("line", { stroke: "#C2384F", "stroke-width": 4, "stroke-dasharray": "10 8" }, svg);
        it.nome = txt(svg, c.px - 160, 500, c.nome, { "text-anchor": "middle", fill: c.h > 100 ? ROXO : DF, "font-size": 28 });
        e.itens.push(it);
      });
      e.ang = txt(svg, 600, 40, "", { "text-anchor": "middle", fill: RT, "font-size": 34, style: "font-variant-numeric:tabular-nums" });
      return e;
    }
    function gira(x, y, a, cx, cy) {
      var c = Math.cos(a), s = Math.sin(a), dx = x - cx, dy = y - cy;
      return [cx + dx * c - dy * s, cy + dx * s + dy * c];
    }
    function desenha(e, t) {
      var alfa = AMAX * suave(t / 5.2);
      e.ang.textContent = "inclinação: " + fmt(alfa) + "°";
      e.itens.forEach(function (it) {
        var c = it.c, crit = Math.atan(B / c.h) * 180 / Math.PI;
        // quando passa do ângulo crítico, o caminhão gira em torno da roda de baixo (cai para a direita)
        var phi = 0;
        if (alfa >= crit - 1e-6) {
          // instante em que a inclinação chegou ao ângulo crítico (calculado, para o estado final sair certo)
          var lo = 0, hi = 5.2;
          for (var k = 0; k < 30; k++) { var md = (lo + hi) / 2; if (AMAX * suave(md / 5.2) < crit) lo = md; else hi = md; }
          var dt = Math.max(0, t - hi); phi = Math.min(62, 30 * dt * dt + 6 * dt);
        }
        // caminhão sobre a plataforma: rodas apoiadas a 4 px acima da plataforma; a roda de baixo fica perto do pivô
        var lx = c.px - 120, ly = c.py - 2; // ponto médio entre as rodas, antes de girar
        var cxR = lx + B, cyR = ly;            // roda de baixo
        it.plat.setAttribute("transform", "rotate(" + alfa + " " + c.px + " " + c.py + ") translate(" + c.px + " " + c.py + ")");
        it.g.setAttribute("transform", "rotate(" + alfa + " " + c.px + " " + c.py + ") rotate(" + phi + " " + cxR + " " + cyR + ") translate(" + lx + " " + ly + ")");
        var p = gira(lx, ly - c.h, rad(phi), cxR, cyR); p = gira(p[0], p[1], rad(alfa), c.px, c.py);
        it.vert.setAttribute("x1", p[0]); it.vert.setAttribute("y1", p[1]); it.vert.setAttribute("x2", p[0]); it.vert.setAttribute("y2", 472);
        it.vert.setAttribute("opacity", phi > 20 ? 0 : 1);
      });
    }
    var base = anima(monta, desenha, 6.4, 2.6);
    return base;
  })();

  /* ---------- est-roldanas: a mão puxa a corda com a mesma rapidez nos três casos.
     Roldana fixa: a carga sobe o mesmo que a corda (F = P). Móvel: sobe a metade (F = P/2). Talha com 2 móveis: um quarto (F = P/4). */
  window.QuarksAnimacoes["est-roldanas"] = (function () {
    var R = 30, TETO = 50, S = 200;
    function polia(pai, fixa) {
      var g = el("g", {}, pai);
      el("circle", { cx: 0, cy: 0, r: R, fill: fixa ? "#EFEBFF" : "#E0F4F4", stroke: fixa ? ROXO : DF, "stroke-width": 4 }, g);
      el("circle", { cx: 0, cy: 0, r: 6, fill: CAR }, g);
      return g;
    }
    function caixa(pai, rot) {
      var g = el("g", {}, pai);
      el("rect", { x: -44, y: 0, width: 88, height: 70, rx: 10, fill: "#E8D9A8", stroke: "#B8963A", "stroke-width": 4 }, g);
      txt(g, 0, 46, rot, { "text-anchor": "middle", fill: "#8A6A00", "font-size": 26 });
      return g;
    }
    function corda(pai) { return el("path", { fill: "none", stroke: CAR, "stroke-width": 4, "stroke-linecap": "round" }, pai); }
    function monta(box) {
      var svg = svgBase(box, 1500, 620);
      var e = {};
      el("rect", { x: 20, y: TETO - 22, width: 1460, height: 22, fill: "#C9C1EC" }, svg);
      // 1) fixa: polia em x=200
      e.f = { x: 200 };
      el("line", { x1: 200, y1: TETO, x2: 200, y2: 110, stroke: CAR, "stroke-width": 6 }, svg);
      polia(svg, true).setAttribute("transform", "translate(200 110)");
      e.f.corda = corda(svg); e.f.caixa = caixa(svg, "P");
      e.f.mao = el("circle", { r: 14, fill: ROXO }, svg);
      txt(svg, 200, 600, "fixa: F = P", { "text-anchor": "middle", fill: RT, "font-size": 30 });
      // 2) móvel: ponto preso em x=600-R, polia móvel em 600, fixa em 600+2R
      e.m = { x: 640 };
      el("line", { x1: 640 + 2 * R, y1: TETO, x2: 640 + 2 * R, y2: 110, stroke: CAR, "stroke-width": 6 }, svg);
      polia(svg, true).setAttribute("transform", "translate(" + (640 + 2 * R) + " 110)");
      e.m.corda = corda(svg); e.m.polia = polia(svg, false); e.m.gancho = corda(svg); e.m.caixa = caixa(svg, "P");
      e.m.mao = el("circle", { r: 14, fill: ROXO }, svg);
      txt(svg, 670, 600, "móvel: F = P/2", { "text-anchor": "middle", fill: RT, "font-size": 30 });
      // 3) talha: fixa em x0, M1 em x0+2R, M2 em x0+3R
      var x0 = 1100;
      e.t = { x0: x0, x1: x0 + 2 * R, x2: x0 + 3 * R };
      el("line", { x1: x0, y1: TETO, x2: x0, y2: 110, stroke: CAR, "stroke-width": 6 }, svg);
      polia(svg, true).setAttribute("transform", "translate(" + x0 + " 110)");
      e.t.c1 = corda(svg); e.t.c2 = corda(svg); e.t.p1 = polia(svg, false); e.t.p2 = polia(svg, false); e.t.gancho = corda(svg);
      e.t.caixa = caixa(svg, "P"); e.t.mao = el("circle", { r: 14, fill: ROXO }, svg);
      txt(svg, 1150, 600, "talha (2 móveis): F = P/4", { "text-anchor": "middle", fill: RT, "font-size": 30 });
      return e;
    }
    function desenha(e, t) {
      var s = S * suave(t / 5);
      // fixa
      var yC = 460 - s, yM = 300 + s;
      e.f.corda.setAttribute("d", "M" + (200 - R) + " " + yC + " L" + (200 - R) + " 110 A" + R + " " + R + " 0 0 1 " + (200 + R) + " 110 L" + (200 + R) + " " + yM);
      e.f.caixa.setAttribute("transform", "translate(" + (200 - R) + " " + yC + ")");
      e.f.mao.setAttribute("cx", 200 + R); e.f.mao.setAttribute("cy", yM);
      // móvel
      var xm = 640, xf = 640 + 2 * R, ym = 330 - s / 2, ymao = 300 + s;
      e.m.corda.setAttribute("d", "M" + (xm - R) + " " + TETO + " L" + (xm - R) + " " + ym + " A" + R + " " + R + " 0 0 0 " + (xm + R) + " " + ym +
        " L" + (xm + R) + " 110 A" + R + " " + R + " 0 0 1 " + (xf + R) + " 110 L" + (xf + R) + " " + ymao);
      e.m.polia.setAttribute("transform", "translate(" + xm + " " + ym + ")");
      e.m.gancho.setAttribute("d", "M" + xm + " " + ym + " L" + xm + " " + (ym + 90));
      e.m.caixa.setAttribute("transform", "translate(" + xm + " " + (ym + 90) + ")");
      e.m.mao.setAttribute("cx", xf + R); e.m.mao.setAttribute("cy", ymao);
      // talha
      var T = e.t, y1 = 230 - s / 2, y2 = 360 - s / 4, ytm = 300 + s;
      T.c1.setAttribute("d", "M" + (T.x0 - R) + " " + ytm + " L" + (T.x0 - R) + " 110 A" + R + " " + R + " 0 0 1 " + (T.x0 + R) + " 110 L" + (T.x1 - R) + " " + y1 +
        " A" + R + " " + R + " 0 0 0 " + (T.x1 + R) + " " + y1 + " L" + (T.x1 + R) + " " + TETO);
      T.c2.setAttribute("d", "M" + T.x1 + " " + y1 + " L" + (T.x2 - R) + " " + y2 + " A" + R + " " + R + " 0 0 0 " + (T.x2 + R) + " " + y2 + " L" + (T.x2 + R) + " " + TETO);
      T.p1.setAttribute("transform", "translate(" + T.x1 + " " + y1 + ")");
      T.p2.setAttribute("transform", "translate(" + T.x2 + " " + y2 + ")");
      T.gancho.setAttribute("d", "M" + T.x2 + " " + y2 + " L" + T.x2 + " " + (y2 + 80));
      T.caixa.setAttribute("transform", "translate(" + T.x2 + " " + (y2 + 80) + ")");
      T.mao.setAttribute("cx", T.x0 - R); T.mao.setAttribute("cy", ytm);
    }
    return anima(monta, desenha, 5, 2.2);
  })();

  document.addEventListener("DOMContentLoaded", function () {
    ["est-poligono", "est-no", "est-varal", "est-gangorra", "est-chave", "est-alavanca", "est-tomba", "est-roldanas"].forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
