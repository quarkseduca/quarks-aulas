/* Animações de Força magnética · Partes 3 e 4 (Física, PISM III): força sobre fio, fios paralelos, espira com binário,
   motor com comutador e domínios magnéticos. Todos os nomes começam por "fm-". Só rodam na tela aberta, depois do clique
   que mostra a figura, e ficam paradas no quadro final quando o sistema pede menos movimento (prefers-reduced-motion).
   Cores: campo B em verde-água, corrente em laranja, força magnética em roxo; polo norte vermelho e polo sul azul. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var CB = "#0F8B8D", CBC = "#BFE6E6", CI = "#E0701B", CF = "#6551D1", CAR = "#292B2C", CINZA = "#5E5A70";
  var NORTE = "#D9483B", SUL = "#3F6FD1", LIN = "#DCD6F3";

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": 800, "font-size": 26, fill: CAR }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function reduz() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function lim(u) { return Math.max(0, Math.min(1, u)); }
  function suave(u) { u = lim(u); return u * u * (3 - 2 * u); }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  /* Seta em qualquer direção, redesenhada por seta.poe(x, y, dx, dy). */
  function seta(pai, cor, larg) {
    var g = el("g", {}, pai);
    var l = el("line", { stroke: cor, "stroke-width": larg || 6, "stroke-linecap": "round" }, g);
    var p = el("path", { fill: cor }, g);
    return {
      g: g,
      poe: function (x, y, dx, dy) {
        var c = Math.sqrt(dx * dx + dy * dy);
        if (c < 4) { g.setAttribute("opacity", 0); return; }
        g.setAttribute("opacity", 1);
        var ux = dx / c, uy = dy / c, ph = Math.min(20, c * 0.6), w = ph * 0.6;
        var bx = x + dx - ux * ph, by = y + dy - uy * ph;
        l.setAttribute("x1", x); l.setAttribute("y1", y); l.setAttribute("x2", bx); l.setAttribute("y2", by);
        p.setAttribute("d", "M" + (x + dx) + " " + (y + dy) + " L" + (bx - uy * w) + " " + (by + ux * w) + " L" + (bx + uy * w) + " " + (by - ux * w) + " Z");
      }
    };
  }
  /* Símbolo de corrente ou campo perpendicular ao papel: ⊙ (saindo) ou ⊗ (entrando), sempre desenhado. */
  function simbolo(pai, r, cor) {
    var g = el("g", {}, pai);
    el("circle", { cx: 0, cy: 0, r: r, fill: "#fff", stroke: cor, "stroke-width": 4 }, g);
    var ponto = el("circle", { cx: 0, cy: 0, r: r * 0.28, fill: cor }, g);
    var d = r * 0.62;
    var x = el("path", { d: "M" + (-d) + " " + (-d) + " L" + d + " " + d + " M" + d + " " + (-d) + " L" + (-d) + " " + d, stroke: cor, "stroke-width": 4 }, g);
    return {
      g: g,
      poe: function (cx, cy, saindo) {
        g.setAttribute("transform", "translate(" + cx + " " + cy + ")");
        ponto.setAttribute("opacity", saindo ? 1 : 0);
        x.setAttribute("opacity", saindo ? 0 : 1);
      }
    };
  }
  /* Laço padrão: desenha(estado, t) com t em segundos; com PAUSA > 0, recomeça depois de parar no fim do ciclo. */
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
          if (PAUSA && t > DUR + PAUSA) { t0 = agora; t = 0; }
          desenha(e, Math.min(DUR, t));
          if (PAUSA || t < DUR) requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 0); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0); }
    };
  }

  /* ---------- fm-fio-empurra: fio horizontal num campo que entra no papel (⊗). Liga a corrente para a direita: a força
     sobe e o fio é empurrado para cima. Depois a corrente se inverte: a força desce. Mostra F = B i L e a mão direita. */
  window.QuarksAnimacoes["fm-fio-empurra"] = anima(function (box) {
    var s = svgBase(box, 760, 520), e = { s: s };
    el("rect", { x: 20, y: 40, width: 720, height: 400, rx: 26, fill: "#F2FAFA", stroke: CBC, "stroke-width": 3 }, s);
    [80, 150, 330, 400].forEach(function (y) {
      for (var i = 0; i < 7; i++) { var k = simbolo(s, 11, CB); k.poe(80 + i * 100, y, false); k.g.setAttribute("opacity", 0.55); }
    });
    txt(s, 740, 26, "B entrando no papel", { "text-anchor": "end", fill: CB, "font-size": 24 });
    e.fio = el("g", {}, s);
    el("line", { x1: 40, y1: 0, x2: 720, y2: 0, stroke: "#B87333", "stroke-width": 12, "stroke-linecap": "round" }, e.fio);
    e.marcas = [];
    for (var m = 0; m < 6; m++) e.marcas.push(el("path", { fill: CI }, e.fio));
    e.ri = txt(e.fio, 120, -22, "i", { "text-anchor": "middle", fill: CI, "font-size": 30, "font-style": "italic" });
    e.f = seta(s, CF, 9);
    e.rf = txt(s, 410, 0, "F", { fill: CF, "font-size": 32, "font-style": "italic" });
    e.leg = txt(s, 380, 490, "", { "text-anchor": "middle", "font-size": 26 });
    return e;
  }, function (e, t) {
    /* 0–1 s: sem corrente; 1–5 s: corrente para a direita, fio sobe; 5–6 s: desliga; 6–10 s: corrente para a esquerda, fio desce. */
    var sent = t < 1 ? 0 : t < 5 ? 1 : t < 6 ? 0 : -1;
    var liga = t < 1 ? 0 : t < 5 ? suave((t - 1) / 0.8) : t < 6 ? 1 - suave((t - 5) / 0.6) : suave((t - 6) / 0.8);
    var dir = t < 5.5 ? 1 : -1;
    var y = 240 - dir * 34 * liga;
    e.fio.setAttribute("transform", "translate(0 " + y + ")");
    var fase = t * 60;
    e.marcas.forEach(function (p, i) {
      var x = 80 + (((i * 100 + dir * fase) % 600) + 600) % 600;
      var d = dir;
      p.setAttribute("d", "M" + (x + 14 * d) + " 0 L" + (x - 10 * d) + " -11 L" + (x - 10 * d) + " 11 Z");
      p.setAttribute("opacity", sent === 0 ? 0 : liga);
    });
    e.ri.setAttribute("opacity", sent === 0 ? 0 : 1);
    e.f.poe(380, y - dir * 10, 0, -dir * 120 * liga);
    e.f.g.setAttribute("opacity", sent === 0 && liga < 0.05 ? 0 : 1);
    e.rf.setAttribute("y", y - dir * 100 * liga + (dir > 0 ? -10 : 30));
    e.rf.setAttribute("opacity", liga > 0.3 ? 1 : 0);
    e.leg.textContent = sent === 0 && t < 1 ? "Sem corrente: nenhuma força"
      : dir > 0 ? "Corrente para a direita: a força sobe" : "Corrente invertida: a força desce";
  }, 10, 1.5);

  /* ---------- fm-fios-paralelos: dois fios vistos de cima (correntes perpendiculares ao papel). O campo de cada um chega
     ao outro e faz força. Mesmo sentido: atraem; sentidos opostos: repelem. */
  window.QuarksAnimacoes["fm-fios-paralelos"] = anima(function (box) {
    var s = svgBase(box, 760, 520), e = { s: s };
    e.aneis = el("g", {}, s);
    e.c1 = []; e.c2 = [];
    for (var r = 60; r <= 150; r += 45) {
      e.c1.push(el("circle", { r: r, fill: "none", stroke: CB, "stroke-width": 2.5, "stroke-dasharray": "10 10", opacity: 0.5 }, e.aneis));
      e.c2.push(el("circle", { r: r, fill: "none", stroke: CB, "stroke-width": 2.5, "stroke-dasharray": "10 10", opacity: 0.5 }, e.aneis));
    }
    e.b1 = seta(s, CB, 6); e.b2 = seta(s, CB, 6);
    e.f1 = seta(s, CF, 9); e.f2 = seta(s, CF, 9);
    e.s1 = simbolo(s, 26, CI); e.s2 = simbolo(s, 26, CI);
    e.r1 = txt(s, 0, 0, "1", { "text-anchor": "middle", "font-size": 26 });
    e.r2 = txt(s, 0, 0, "2", { "text-anchor": "middle", "font-size": 26 });
    e.rb1 = txt(s, 0, 0, "B₂", { fill: CB, "font-size": 26, "font-style": "italic" });
    e.rb2 = txt(s, 0, 0, "B₁", { fill: CB, "font-size": 26, "font-style": "italic" });
    e.leg = txt(s, 380, 500, "", { "text-anchor": "middle", "font-size": 28 });
    return e;
  }, function (e, t) {
    /* ciclo: 0–6 s mesmo sentido (⊙ ⊙); 6–12 s sentidos opostos (⊙ ⊗). */
    var oposto = t >= 6, u = oposto ? t - 6 : t;
    var mov = suave((u - 1.2) / 2.5) * (u < 5.4 ? 1 : 1 - suave((u - 5.4) / 0.6));
    var d = oposto ? 1 : -1; /* +1: afastam; −1: aproximam */
    var x1 = 220 - d * 18 * mov, x2 = 540 + d * 18 * mov, y = 240;
    e.c1.forEach(function (c) { c.setAttribute("cx", x1); c.setAttribute("cy", y); });
    e.c2.forEach(function (c) { c.setAttribute("cx", x2); c.setAttribute("cy", y); });
    e.s1.poe(x1, y, true); e.s2.poe(x2, y, !oposto);
    e.r1.setAttribute("x", x1); e.r1.setAttribute("y", y + 62);
    e.r2.setAttribute("x", x2); e.r2.setAttribute("y", y + 62);
    var vis = suave(u / 1);
    /* campo do fio 1 (⊙, anti-horário) no fio 2: para cima. Campo do fio 2 no fio 1: para baixo (⊙) ou para cima (⊗). */
    e.b2.poe(x2 + 44, y + 40, 0, -80 * vis); e.rb2.setAttribute("x", x2 + 54); e.rb2.setAttribute("y", y - 30);
    var sobe1 = oposto;
    e.b1.poe(x1 - 44, sobe1 ? y + 40 : y - 40, 0, (sobe1 ? -80 : 80) * vis);
    e.rb1.setAttribute("x", x1 - 96); e.rb1.setAttribute("y", sobe1 ? y - 30 : y + 50);
    var fv = suave((u - 0.8) / 0.8) * 64;
    e.f1.poe(x1 + (oposto ? -32 : 32), y, (oposto ? -1 : 1) * fv, 0);
    e.f2.poe(x2 + (oposto ? 32 : -32), y, (oposto ? 1 : -1) * fv, 0);
    e.leg.textContent = oposto ? "Sentidos opostos: os fios se repelem" : "Mesmo sentido: os fios se atraem";
    e.leg.setAttribute("fill", CF);
  }, 12, 0.6);

  /* ---------- fm-espira-binario: espira vista ao longo do eixo, entre os polos (B para a esquerda). Lado da esquerda ⊙
     (força para baixo), lado da direita ⊗ (força para cima): o binário gira a espira no sentido anti-horário até o plano
     ficar perpendicular ao campo, onde as forças caem na mesma reta e o momento se anula (equilíbrio). */
  window.QuarksAnimacoes["fm-espira-binario"] = anima(function (box) {
    var s = svgBase(box, 760, 520), e = { s: s };
    el("rect", { x: 10, y: 40, width: 90, height: 400, rx: 14, fill: SUL }, s);
    el("rect", { x: 660, y: 40, width: 90, height: 400, rx: 14, fill: NORTE }, s);
    txt(s, 55, 255, "S", { "text-anchor": "middle", fill: "#fff", "font-size": 40 });
    txt(s, 705, 255, "N", { "text-anchor": "middle", fill: "#fff", "font-size": 40 });
    [90, 170, 310, 390].forEach(function (y) { var b = seta(s, CB, 3); b.poe(650, y, -540, 0); b.g.setAttribute("opacity", 0.55); });
    txt(s, 600, 78, "B", { fill: CB, "font-size": 28, "font-style": "italic" });
    e.lr1 = el("line", { stroke: CF, "stroke-width": 2, "stroke-dasharray": "8 8", opacity: 0.6 }, s);
    e.lr2 = el("line", { stroke: CF, "stroke-width": 2, "stroke-dasharray": "8 8", opacity: 0.6 }, s);
    e.esp = el("line", { stroke: CAR, "stroke-width": 8, "stroke-linecap": "round" }, s);
    el("circle", { cx: 380, cy: 240, r: 8, fill: CAR }, s);
    e.fe = seta(s, CF, 8); e.fd = seta(s, CF, 8);
    e.se = simbolo(s, 20, CI); e.sd = simbolo(s, 20, CI);
    e.dl = el("line", { stroke: CAR, "stroke-width": 3 }, s);
    e.rd = txt(s, 0, 0, "d", { "text-anchor": "middle", "font-style": "italic", "font-size": 28 });
    e.leg = txt(s, 380, 518, "", { "text-anchor": "middle", "font-size": 26 });
    return e;
  }, function (e, t) {
    /* ângulo φ (graus, anti-horário) entre o plano da espira e o campo: parte de 0 e amortece em torno de 90. */
    var k = 0.55, w = 2.1;
    var phi = t < 0.8 ? 0 : 90 * (1 - Math.exp(-k * (t - 0.8)) * (Math.cos(w * (t - 0.8)) + (k / w) * Math.sin(w * (t - 0.8))));
    var a = 150, r = phi * Math.PI / 180, cx = 380, cy = 240;
    var xd = cx + a * Math.cos(r), yd = cy - a * Math.sin(r), xe = cx - a * Math.cos(r), ye = cy + a * Math.sin(r);
    e.esp.setAttribute("x1", xe); e.esp.setAttribute("y1", ye); e.esp.setAttribute("x2", xd); e.esp.setAttribute("y2", yd);
    e.se.poe(xe, ye, true); e.sd.poe(xd, yd, false);
    var F = 70;
    e.fe.poe(xe, ye + 24, 0, F); e.fd.poe(xd, yd - 24, 0, -F);
    e.lr1.setAttribute("x1", xe); e.lr1.setAttribute("x2", xe); e.lr1.setAttribute("y1", 60); e.lr1.setAttribute("y2", 430);
    e.lr2.setAttribute("x1", xd); e.lr2.setAttribute("x2", xd); e.lr2.setAttribute("y1", 60); e.lr2.setAttribute("y2", 430);
    var dd = Math.abs(xd - xe);
    e.dl.setAttribute("x1", xe); e.dl.setAttribute("x2", xd); e.dl.setAttribute("y1", 448); e.dl.setAttribute("y2", 448);
    e.dl.setAttribute("opacity", dd > 12 ? 1 : 0);
    e.rd.setAttribute("x", cx); e.rd.setAttribute("y", 440); e.rd.setAttribute("opacity", dd > 40 ? 1 : 0);
    var ang = Math.round(phi);
    e.leg.textContent = phi < 3 ? "Plano paralelo ao campo: binário máximo"
      : Math.abs(phi - 90) < 4 ? "Plano perpendicular ao campo: momento nulo (equilíbrio)"
      : "As forças continuam verticais; a distância d diminui";
  }, 9, 1.5);

  /* ---------- fm-motor-comutador: a mesma espira, agora com comutador. A cada meia volta a corrente se inverte: o lado que
     está à direita tem sempre corrente entrando (força para cima) e o da esquerda, saindo (força para baixo). O giro continua. */
  window.QuarksAnimacoes["fm-motor-comutador"] = anima(function (box) {
    var s = svgBase(box, 760, 520), e = { s: s };
    el("rect", { x: 10, y: 40, width: 90, height: 400, rx: 14, fill: SUL }, s);
    el("rect", { x: 660, y: 40, width: 90, height: 400, rx: 14, fill: NORTE }, s);
    txt(s, 55, 255, "S", { "text-anchor": "middle", fill: "#fff", "font-size": 40 });
    txt(s, 705, 255, "N", { "text-anchor": "middle", fill: "#fff", "font-size": 40 });
    [90, 390].forEach(function (y) { var b = seta(s, CB, 3); b.poe(650, y, -540, 0); b.g.setAttribute("opacity", 0.55); });
    txt(s, 600, 78, "B", { fill: CB, "font-size": 28, "font-style": "italic" });
    e.esp = el("line", { stroke: CAR, "stroke-width": 8, "stroke-linecap": "round" }, s);
    /* comutador: anel partido em duas metades, que gira com a espira; escovas fixas à esquerda e à direita. */
    e.m1 = el("path", { fill: "#E9C46A", stroke: CAR, "stroke-width": 3 }, s);
    e.m2 = el("path", { fill: "#C9A0DC", stroke: CAR, "stroke-width": 3 }, s);
    el("rect", { x: 316, y: 228, width: 26, height: 24, rx: 4, fill: CINZA }, s);
    el("rect", { x: 418, y: 228, width: 26, height: 24, rx: 4, fill: CINZA }, s);
    txt(s, 380, 462, "no centro: o comutador e as escovas", { "text-anchor": "middle", "font-size": 20, fill: CINZA });
    e.fe = seta(s, CF, 8); e.fd = seta(s, CF, 8);
    e.sa = simbolo(s, 20, CI); e.sb = simbolo(s, 20, CI);
    e.leg = txt(s, 380, 500, "", { "text-anchor": "middle", "font-size": 26 });
    return e;
  }, function (e, t) {
    var phi = 36 * t; /* graus: uma volta a cada 10 s, sentido anti-horário */
    var r = phi * Math.PI / 180, a = 150, cx = 380, cy = 240;
    var xa = cx + a * Math.cos(r), ya = cy - a * Math.sin(r), xb = cx - a * Math.cos(r), yb = cy + a * Math.sin(r);
    e.esp.setAttribute("x1", xb); e.esp.setAttribute("y1", yb); e.esp.setAttribute("x2", xa); e.esp.setAttribute("y2", ya);
    /* o lado à direita (x > centro) tem corrente entrando (⊗) e força para cima; o da esquerda, saindo (⊙) e força para baixo */
    var aDir = xa >= cx;
    e.sa.poe(xa, ya, !aDir); e.sb.poe(xb, yb, aDir);
    var F = 80 * Math.min(1, Math.abs(Math.cos(r)) * 4);
    e.fe.poe(aDir ? xb : xa, (aDir ? yb : ya) + 24, 0, F);
    e.fd.poe(aDir ? xa : xb, (aDir ? ya : yb) - 24, 0, -F);
    /* metades do anel: o corte fica perpendicular à espira, e passa pelas escovas quando a espira está na vertical */
    var R = 26;
    function meia(p, ini) {
      var a1 = (ini + 6) * Math.PI / 180, a2 = (ini + 174) * Math.PI / 180;
      p.setAttribute("d", "M" + (cx + R * Math.cos(a1)) + " " + (cy - R * Math.sin(a1)) + " A" + R + " " + R + " 0 0 0 " +
        (cx + R * Math.cos(a2)) + " " + (cy - R * Math.sin(a2)) + " Z");
    }
    meia(e.m1, phi - 90); meia(e.m2, phi + 90);
    var resto = ((phi % 180) + 180) % 180;
    e.leg.textContent = Math.abs(resto - 90) < 10 ? "Meia volta: o comutador inverte a corrente" : "O binário gira a espira sempre no mesmo sentido";
  }, 20, 0);

  /* ---------- fm-dominios: um pedaço de ferro dividido em domínios, cada um com os ímãs elementares alinhados entre si.
     Sem campo, cada domínio aponta para um lado; com o campo externo, os domínios giram e se alinham; tirando o campo
     (ferro doce), voltam a se desarrumar. */
  window.QuarksAnimacoes["fm-dominios"] = anima(function (box) {
    var s = svgBase(box, 760, 520), e = { s: s, dom: [] };
    var ang0 = [130, 250, 20, 300, 80, 200, 340, 160, 60, 230, 290, 10];
    el("rect", { x: 70, y: 70, width: 620, height: 330, rx: 18, fill: "#ECEAF2", stroke: CINZA, "stroke-width": 4 }, s);
    for (var i = 0; i < 4; i++) for (var j = 0; j < 3; j++) {
      var x = 70 + i * 155, y = 70 + j * 110, n = e.dom.length;
      el("rect", { x: x + 2, y: y + 2, width: 151, height: 106, fill: "none", stroke: "#C9C4D8", "stroke-width": 2, "stroke-dasharray": "6 6" }, s);
      var g = el("g", {}, s), setas = [];
      for (var a = 0; a < 2; a++) for (var b = 0; b < 2; b++) setas.push({ s: seta(g, NORTE, 5), x: x + 50 + a * 55, y: y + 34 + b * 40 });
      e.dom.push({ setas: setas, a0: ang0[n] });
    }
    e.campo = seta(s, CB, 8);
    e.rc = txt(s, 380, 40, "", { "text-anchor": "middle", fill: CB, "font-size": 26 });
    e.leg = txt(s, 380, 495, "", { "text-anchor": "middle", "font-size": 27 });
    return e;
  }, function (e, t) {
    /* 0–2 s sem campo; 2–5 s campo liga e os domínios giram; 5–7 s alinhados; 7–9 s campo desliga e voltam (ferro doce). */
    var al = t < 2 ? 0 : t < 5 ? suave((t - 2) / 3) : t < 7 ? 1 : 1 - suave((t - 7) / 2);
    var liga = t >= 2 && t < 7;
    e.dom.forEach(function (d) {
      var a0 = d.a0 > 180 ? d.a0 - 360 : d.a0;
      var ang = a0 * (1 - al) * Math.PI / 180;
      d.setas.forEach(function (q) { q.s.poe(q.x - 20 * Math.cos(ang), q.y + 20 * Math.sin(ang), 40 * Math.cos(ang), -40 * Math.sin(ang)); });
    });
    e.campo.poe(240, 436, 280 * (liga ? 1 : 0), 0);
    e.campo.g.setAttribute("opacity", liga ? 1 : 0);
    e.rc.textContent = liga ? "campo externo ligado →" : "sem campo externo";
    e.leg.textContent = t < 2 ? "Domínios apontando para lados diferentes: efeito nulo"
      : t < 7 ? "Com campo, os domínios se alinham: o ferro vira ímã"
      : "Ferro doce: sem campo, perde a imantação";
  }, 9, 1.5);
})();
