/* Animações de Modelo atômico de Bohr e de Número atômico e de massa (Química, PISM I).
   Regra: só se movem na tela aberta e depois que a figura aparece (data-anima-passo); respeitam prefers-reduced-motion.
   - quic-atomo: núcleo (prótons e nêutrons vibrando) e elétrons girando nas camadas; data-acao="perde" ou "ganha" mostra
     o elétron saindo (cátion) ou chegando (ânion); sem data-camadas, só o núcleo.
   - quic-espiral: o problema do modelo de Rutherford. O elétron perderia energia e cairia no núcleo.
   - quic-bohr-salto: o elétron recebe energia, salta para uma camada mais externa e, ao voltar, libera a energia como luz.
   - quic-niveis: níveis de energia do hidrogênio. O elétron absorve 12,1 eV (1 → 3), volta emitindo 1,9 eV de luz
     vermelha (3 → 2) e depois 10,2 eV de ultravioleta (2 → 1).
   - quic-balanca: a unidade de massa atômica. Um átomo de flúor é equilibrado por 19 "fatias" de 1 u, que chegam uma a uma. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) { var t = el("text", Object.assign({ x: x, y: y }, at || {}), pai); t.textContent = s; return t; }
  function parado() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function suave(f) { f = Math.max(0, Math.min(1, f)); return f * f * (3 - 2 * f); }
  function lin(a, b, f) { return a + (b - a) * f; }
  function svgBase(box, W, H) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + W + " " + H, width: W, height: H, "aria-hidden": "true", style: "display:block;overflow:visible;font-family:Figtree,'Segoe UI',sans-serif" }, box);
  }
  function laco(box, desenha, fim) {
    box._vez = (box._vez || 0) + 1;
    var vez = box._vez, t0 = null, ultimo = 0;
    if (parado()) { desenha(fim === undefined ? 0 : fim); return; }
    function quadro(agora) {
      if (box._vez !== vez) return;
      if (t0 === null) t0 = agora;
      if (agora - ultimo > 33) { ultimo = agora; desenha((agora - t0) / 1000); }
      requestAnimationFrame(quadro);
    }
    requestAnimationFrame(quadro);
  }
  function para(box) { box._vez = (box._vez || 0) + 1; }
  function anima(nome, obj) { window.QuarksAnimacoes[nome] = obj; }
  function onda(x, y, dx, dy, L, A, lam) {
    var px = -dy, py = dx, d = "";
    for (var s = 0; s <= L; s += 4) {
      var o = A * Math.sin(2 * Math.PI * s / lam) * Math.sin(Math.PI * s / L);
      d += (s ? "L" : "M") + (x + dx * s + px * o).toFixed(1) + " " + (y + dy * s + py * o).toFixed(1);
    }
    return d;
  }
  function eletron(pai, r) {
    var g = el("g", {}, pai);
    el("circle", { r: r, fill: "#3F2FA0", stroke: "#fff", "stroke-width": 2.5 }, g);
    el("path", { d: "M" + (-r * .5) + " 0H" + (r * .5), stroke: "#fff", "stroke-width": Math.max(2, r * .28), "stroke-linecap": "round" }, g);
    return g;
  }
  function nucleo(pai, x, y, r, sinal) {
    var g = el("g", { transform: "translate(" + x + " " + y + ")" }, pai);
    el("circle", { r: r, fill: "#FFD10C", stroke: "#B88A00", "stroke-width": 2 }, g);
    if (sinal) txt(g, 0, r * .36, "+", { "text-anchor": "middle", "font-size": r * 1.1, "font-weight": 800, fill: "#8A6A00" });
    return g;
  }

  /* ---------------- quic-atomo (núcleo + camadas; íons) ---------------- */
  anima("quic-atomo", (function () {
    function monta(box) {
      var d = box.dataset, W = +d.w || 500, H = +d.h || 500, cx = +(d.cx || W / 2), cy = +(d.cy || H / 2);
      var p = +(d.p || 0), n = +(d.n || 0), N = p + n, rn = +(d.rn || 11), re = +(d.re || 11);
      var cam = (d.camadas || "").split(",").filter(Boolean).map(Number), r0 = +(d.r0 || 80), dr = +(d.dr || 52);
      var letras = d.letras ? d.letras.split(",") : null;
      var s = svgBase(box, W, H);
      var R = cam.map(function (_, i) { return r0 + i * dr; });
      R.forEach(function (r, i) {
        el("circle", { cx: cx, cy: cy, r: r, fill: "none", stroke: "#BFB6E6", "stroke-width": 3, "stroke-dasharray": "7 9" }, s);
        if (letras) txt(s, cx + r * .7 + 4, cy - r * .7 - 2, letras[i], { "font-size": 24, "font-weight": 800, fill: "#5340B8" });
      });
      var nuc = [], gN = el("g", {}, s);
      for (var i = N - 1; i >= 0; i--) {
        var rr = rn * 1.02 * Math.sqrt(i + .3), a = i * 2.39996, eP = Math.floor((i + 1) * p / N) > Math.floor(i * p / N);
        var g = el("g", {}, gN);
        el("circle", { r: rn, fill: eP ? "#FFD10C" : "#C9C0F0", stroke: eP ? "#B88A00" : "#8C7BEA", "stroke-width": 2 }, g);
        if (eP && rn >= 9) txt(g, 0, rn * .38, "+", { "text-anchor": "middle", "font-size": rn * 1.15, "font-weight": 800, fill: "#8A6A00" });
        nuc.push({ g: g, x: cx + rr * Math.cos(a), y: cy + rr * Math.sin(a), f: i * 1.7 });
      }
      var els = [];
      cam.forEach(function (q, k) {
        for (var j = 0; j < q; j++) els.push({ g: eletron(s, re), k: k, a0: -Math.PI / 2 + 2 * Math.PI * j / q + k * .6, w: 2 * Math.PI / (20 + 4 * k), ult: k === cam.length - 1 && j === q - 1 });
      });
      box._e = { cx: cx, cy: cy, R: R, nuc: nuc, els: els, acao: d.acao || "", voo: +(d.voo || 240) };
      desenha(box, 0, 0);
    }
    function desenha(box, t, fAcao, tIni) {
      var o = box._e;
      if (tIni === undefined) tIni = 1.2;
      o.nuc.forEach(function (q) {
        q.g.setAttribute("transform", "translate(" + (q.x + 1.4 * Math.sin(t * 5.3 + q.f)).toFixed(1) + " " + (q.y + 1.4 * Math.cos(t * 4.7 + q.f * 1.3)).toFixed(1) + ")");
      });
      o.els.forEach(function (e) {
        var r = o.R[e.k], op = 1, a = e.a0 + e.w * t;
        if (e.ult && o.acao === "perde") a = e.a0 + e.w * Math.min(t, tIni);
        if (e.ult && o.acao === "ganha") a = e.a0 + e.w * Math.max(t, tIni + 2.4);
        if (e.ult && o.acao === "perde") { r += o.voo * suave(fAcao); op = 1 - .85 * suave(fAcao); }
        if (e.ult && o.acao === "ganha") { r += o.voo * (1 - suave(fAcao)); op = .15 + .85 * suave(fAcao); }
        e.g.setAttribute("transform", "translate(" + (o.cx + r * Math.cos(a)).toFixed(1) + " " + (o.cy + r * Math.sin(a)).toFixed(1) + ")");
        e.g.setAttribute("opacity", op.toFixed(2));
      });
    }
    return {
      inicia: monta, zera: function (b) { para(b); monta(b); },
      roda: function (b, direto) {
        if (!b._e) monta(b);
        var ini = direto ? -10 : 0;
        laco(b, function (t) { desenha(b, t, Math.max(0, Math.min(1, (t - ini - 1.2) / 2.4)), ini + 1.2); }, 12);
      }
    };
  })());

  /* ---------------- quic-espiral (o problema do modelo de Rutherford) ---------------- */
  anima("quic-espiral", (function () {
    var C = 230, R0 = 170, CICLO = 7;
    function monta(box) {
      var s = svgBase(box, 460, 460);
      el("circle", { cx: C, cy: C, r: R0, fill: "none", stroke: "#BFB6E6", "stroke-width": 3, "stroke-dasharray": "8 9" }, s);
      var rastro = el("path", { fill: "none", stroke: "#E5533D", "stroke-width": 3, "stroke-opacity": .55 }, s);
      var luz = el("g", {}, s);
      var flash = el("circle", { cx: C, cy: C, r: 20, fill: "#FFD10C", opacity: 0 }, s);
      nucleo(s, C, C, 22, true);
      var e = eletron(s, 14);
      box._e = { rastro: rastro, luz: luz, flash: flash, e: e };
      desenha(box, 0);
    }
    function ponto(f) { var r = R0 * Math.pow(1 - f, .7) + 22 * f, a = -Math.PI / 2 + 2 * Math.PI * (2.2 * f + 1.6 * f * f); return [C + r * Math.cos(a), C + r * Math.sin(a), a]; }
    function desenha(box, t) {
      var o = box._e, c = t % CICLO, f = c < .8 ? 0 : Math.min(1, (c - .8) / 4), p = ponto(f), d = "", l = "";
      for (var k = 0; k <= 60; k++) { var q = ponto(f * k / 60); d += (k ? "L" : "M") + q[0].toFixed(1) + " " + q[1].toFixed(1); }
      o.rastro.setAttribute("d", f > 0 ? d : "");
      if (f > 0 && f < 1) for (var m = 1; m <= 3; m++) {
        var fm = Math.max(0, f - m * .07), q2 = ponto(fm), dx = Math.cos(q2[2]), dy = Math.sin(q2[2]), sai = ((c * 2 + m * .33) % 1) * 30;
        l += '<path d="' + onda(q2[0] + dx * (18 + sai), q2[1] + dy * (18 + sai), dx, dy, 30, 6, 12) + '" fill="none" stroke="#E5A800" stroke-width="3" stroke-linecap="round" opacity="' + (1 - sai / 30).toFixed(2) + '"/>';
      }
      o.luz.innerHTML = l;
      o.e.setAttribute("transform", "translate(" + p[0].toFixed(1) + " " + p[1].toFixed(1) + ")");
      o.e.setAttribute("opacity", c > 4.8 ? 0 : 1);
      var fl = c > 4.8 && c < 5.6 ? 1 - (c - 4.8) / .8 : 0;
      o.flash.setAttribute("opacity", (fl * .8).toFixed(2)); o.flash.setAttribute("r", (22 + (1 - fl) * 40).toFixed(1));
    }
    return {
      inicia: monta, zera: function (b) { para(b); monta(b); },
      roda: function (b) { if (!b._e) monta(b); laco(b, function (t) { desenha(b, t); }, 4); }
    };
  })());

  /* ---------------- quic-bohr-salto (o elétron muda de camada) ---------------- */
  anima("quic-bohr-salto", (function () {
    var W = 700, H = 480, C = [260, 250], RS = [70, 115, 160, 205], CICLO = 9;
    var FASES = ["estado fundamental", "recebe energia", "salta para fora", "estado excitado", "volta", "libera luz"];
    function monta(box) {
      var s = svgBase(box, W, H), cor = box.dataset.cor || "#E5533D";
      ["K", "L", "M", "N"].forEach(function (l, i) {
        el("circle", { cx: C[0], cy: C[1], r: RS[i], fill: "none", stroke: "#BFB6E6", "stroke-width": 3, "stroke-dasharray": "8 9" }, s);
        txt(s, C[0] + RS[i] * .72 + 6, C[1] - RS[i] * .72 - 4, l, { "font-size": 28, "font-weight": 800, fill: "#5340B8" });
      });
      nucleo(s, C[0], C[1], 24, true);
      var energia = el("path", { fill: "none", stroke: "#FFB000", "stroke-width": 5, "stroke-linecap": "round" }, s);
      var foton = el("path", { fill: "none", stroke: cor, "stroke-width": 5, "stroke-linecap": "round" }, s);
      var brilho = el("circle", { r: 26, fill: "#FFD10C", opacity: 0 }, s);
      var e = eletron(s, 15);
      var rot = txt(s, W - 10, 40, "", { "text-anchor": "end", "font-size": 30, "font-weight": 800, fill: "#3F2FA0" });
      box._e = { energia: energia, foton: foton, brilho: brilho, e: e, rot: rot };
      desenha(box, 0);
    }
    function ang(t) { return -2.4 + t * 2 * Math.PI / 18; }
    function lugar(t) {
      var c = t % CICLO, r;
      if (c < 2.2) r = RS[0]; else if (c < 2.8) r = lin(RS[0], RS[2], suave((c - 2.2) / .6));
      else if (c < 5) r = RS[2]; else if (c < 5.6) r = lin(RS[2], RS[0], suave((c - 5) / .6)); else r = RS[0];
      var a = ang(t);
      return [C[0] + r * Math.cos(a), C[1] + r * Math.sin(a), a];
    }
    function desenha(box, t) {
      var o = box._e, c = t % CICLO, p = lugar(t), fase = 0;
      o.e.setAttribute("transform", "translate(" + p[0].toFixed(1) + " " + p[1].toFixed(1) + ")");
      if (c > 1 && c < 2.2) {
        var alvo = lugar(t - c + 2.2), f = (c - 1) / 1.2, L = 110, dist = 150 * (1 - f);
        o.energia.setAttribute("d", onda(alvo[0] - dist - L, alvo[1], 1, 0, L, 12, 30)); o.energia.setAttribute("opacity", 1); fase = 1;
      } else o.energia.setAttribute("opacity", 0);
      if (c >= 2.2 && c < 2.8) fase = 2; else if (c >= 2.8 && c < 5) fase = 3; else if (c >= 5 && c < 5.6) fase = 4;
      o.brilho.setAttribute("opacity", fase === 3 ? (.25 + .1 * Math.sin(c * 4)).toFixed(2) : 0);
      o.brilho.setAttribute("cx", p[0].toFixed(1)); o.brilho.setAttribute("cy", p[1].toFixed(1));
      if (c >= 5.6 && c < 7.6) {
        var q = lugar(t - c + 5.6), g = (c - 5.6) / 2, dx = Math.cos(q[2] + .5), dy = Math.sin(q[2] + .5);
        o.foton.setAttribute("d", onda(q[0] + dx * (20 + 170 * g), q[1] + dy * (20 + 170 * g), dx, dy, 120, 12, 30));
        o.foton.setAttribute("opacity", (1 - g * .7).toFixed(2)); fase = 5;
      } else o.foton.setAttribute("opacity", 0);
      o.rot.textContent = FASES[fase];
    }
    return {
      inicia: monta, zera: function (b) { para(b); monta(b); },
      roda: function (b) { if (!b._e) monta(b); laco(b, function (t) { desenha(b, t); }, 3.5); }
    };
  })());

  /* ---------------- quic-niveis (os níveis do hidrogênio) ---------------- */
  anima("quic-niveis", (function () {
    var W = 760, H = 520, XE = 470, CICLO = 12;
    var NIV = [[1, -13.6], [2, -3.4], [3, -1.5], [4, -0.85]];
    function yE(E) { return 40 + (-E) / 13.6 * 440; }
    function monta(box) {
      var s = svgBase(box, W, H);
      el("path", { d: "M250 " + yE(0) + "H700", stroke: "#BFB6E6", "stroke-width": 3, "stroke-dasharray": "8 8" }, s);
      txt(s, 236, yE(0) + 9, "0 (elétron livre)", { "text-anchor": "end", "font-size": 24, "font-weight": 700, fill: "#5E5A70" });
      NIV.forEach(function (n) {
        el("path", { d: "M250 " + yE(n[1]).toFixed(1) + "H700", stroke: "#9C8CF0", "stroke-width": 5, "stroke-linecap": "round" }, s);
        if (n[0] !== 4) txt(s, 236, yE(n[1]) + 9, "n = " + n[0] + "   " + String(n[1]).replace(".", ",") + " eV", { "text-anchor": "end", "font-size": 25, "font-weight": 800, fill: "#3F2FA0" });
      });
      txt(s, 712, yE(-0.85) + 8, "n = 4", { "font-size": 20, "font-weight": 700, fill: "#5E5A70" });
      var seta = el("path", { fill: "none", stroke: "#FFB000", "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, s);
      var luz = el("path", { fill: "none", stroke: "#E5533D", "stroke-width": 5, "stroke-linecap": "round" }, s);
      var e = eletron(s, 15);
      var rot = txt(s, 700, H - 6, "", { "text-anchor": "end", "font-size": 28, "font-weight": 800, fill: "#3F2FA0" });
      box._e = { seta: seta, luz: luz, e: e, rot: rot };
      desenha(box, 0);
    }
    function desenha(box, t) {
      var o = box._e, c = t % CICLO, y, rot = "estado fundamental (n = 1)", sd = "", ld = "", cor = "#E5533D";
      var y1 = yE(-13.6), y2 = yE(-3.4), y3 = yE(-1.5);
      if (c < 1.5) y = y1;
      else if (c < 2.4) { y = y1; sd = onda(XE - 200 + (c - 1.5) / .9 * 120, y1, 1, 0, 80, 10, 26); rot = "chega energia"; }
      else if (c < 3.2) { y = lin(y1, y3, suave((c - 2.4) / .8)); sd = "M" + XE + " " + (y1 - 20) + "V" + (y + 22); rot = "absorve 12,1 eV (1 → 3)"; }
      else if (c < 4.8) { y = y3; sd = "M" + XE + " " + (y1 - 20) + "V" + (y3 + 22); rot = "excitado (n = 3)"; }
      else if (c < 5.4) { y = lin(y3, y2, suave((c - 4.8) / .6)); rot = "volta 3 → 2"; }
      else if (c < 7.4) { y = y2; var g = (c - 5.4) / 2; ld = onda(XE + 30 + 150 * g, (y3 + y2) / 2, 1, 0, 90, 10, 30); rot = "emite 1,9 eV: luz vermelha"; }
      else if (c < 8.2) { y = lin(y2, y1, suave((c - 7.4) / .8)); rot = "volta 2 → 1"; }
      else if (c < 10.4) { y = y1; var h = (c - 8.2) / 2.2; ld = onda(XE + 30 + 150 * h, (y2 + y1) / 2, 1, 0, 90, 10, 14); cor = "#7B2CFF"; rot = "emite 10,2 eV: ultravioleta"; }
      else y = y1;
      if (sd && sd.charAt(0) === "M" && sd.indexOf("V") > 0) sd += "M" + (XE - 14) + " " + (y + 40) + "L" + XE + " " + (y + 22) + "L" + (XE + 14) + " " + (y + 40);
      o.seta.setAttribute("d", sd);
      o.luz.setAttribute("d", ld); o.luz.setAttribute("stroke", cor);
      o.e.setAttribute("transform", "translate(" + XE + " " + y.toFixed(1) + ")");
      o.rot.textContent = rot;
    }
    return {
      inicia: monta, zera: function (b) { para(b); monta(b); },
      roda: function (b) { if (!b._e) monta(b); laco(b, function (t) { desenha(b, t); }, 6); }
    };
  })());

  /* ---------------- quic-balanca (unidade de massa atômica) ---------------- */
  anima("quic-balanca", (function () {
    var W = 720, H = 470, PX = 360, PY = 120, L = 230, CICLO = 13, N = 19;
    function monta(box) {
      var s = svgBase(box, W, H);
      el("path", { d: "M" + PX + " " + PY + "V420M300 430H420", stroke: "#5E5A70", "stroke-width": 10, "stroke-linecap": "round" }, s);
      var trav = el("g", {}, s);
      el("rect", { x: PX - L, y: PY - 6, width: 2 * L, height: 12, rx: 6, fill: "#3F2FA0" }, trav);
      el("circle", { cx: PX, cy: PY, r: 12, fill: "#FFD10C", stroke: "#B88A00", "stroke-width": 2 }, s);
      function prato() {
        var g = el("g", {}, s);
        el("path", { d: "M0 0L-70 120M0 0L70 120", stroke: "#9C98A8", "stroke-width": 2.5 }, g);
        el("path", { d: "M-90 120H90Q80 146 0 146Q-80 146 -90 120Z", fill: "#E4DEFB", stroke: "#8C7BEA", "stroke-width": 3 }, g);
        return g;
      }
      var pe = prato(), pd = prato();
      var f = el("g", { transform: "translate(0 92)" }, pe);
      el("circle", { r: 28, fill: "#7BD86A", stroke: "#2F7A1E", "stroke-width": 2.5 }, f);
      txt(f, 0, 9, "F", { "text-anchor": "middle", "font-size": 26, "font-weight": 800, fill: "#fff" });
      var fatias = [];
      for (var i = 0; i < N; i++) {
        var col = i % 7, lin_ = Math.floor(i / 7);
        fatias.push(el("rect", { x: -66 + col * 19, y: 102 - lin_ * 17, width: 16, height: 14, rx: 3, fill: "#6551D1", stroke: "#3F2FA0", "stroke-width": 1.5, opacity: 0 }, pd));
      }
      txt(s, PX - L, 330, "1 átomo de flúor", { "text-anchor": "middle", "font-size": 24, "font-weight": 800, fill: "#2F7A1E" });
      var cont = txt(s, PX + L, 330, "0 u", { "text-anchor": "middle", "font-size": 28, "font-weight": 800, fill: "#3F2FA0" });
      txt(s, PX + L, 362, "fatias de 1/12 do C-12", { "text-anchor": "middle", "font-size": 22, "font-weight": 700, fill: "#5E5A70" });
      box._e = { trav: trav, pe: pe, pd: pd, fatias: fatias, cont: cont };
      desenha(box, 0);
    }
    function desenha(box, t) {
      var o = box._e, c = t % CICLO, n = c < 1 ? 0 : Math.min(N, Math.floor((c - 1) / .4) + 1);
      if (c > CICLO - .6) n = 0;
      var ang = (N - n) / N * 14 * Math.PI / 180, cs = Math.cos(ang), sn = Math.sin(ang);
      o.trav.setAttribute("transform", "rotate(" + (-(N - n) / N * 14).toFixed(2) + " " + PX + " " + PY + ")");
      o.pe.setAttribute("transform", "translate(" + (PX - L * cs).toFixed(1) + " " + (PY + L * sn).toFixed(1) + ")");
      o.pd.setAttribute("transform", "translate(" + (PX + L * cs).toFixed(1) + " " + (PY - L * sn).toFixed(1) + ")");
      o.fatias.forEach(function (r, i) { r.setAttribute("opacity", i < n ? 1 : 0); });
      o.cont.textContent = n + " u";
    }
    return {
      inicia: monta, zera: function (b) { para(b); monta(b); },
      roda: function (b) { if (!b._e) monta(b); laco(b, function (t) { desenha(b, t); }, 11); }
    };
  })());

  document.addEventListener("DOMContentLoaded", function () {
    ["quic-atomo", "quic-espiral", "quic-bohr-salto", "quic-niveis", "quic-balanca"].forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
