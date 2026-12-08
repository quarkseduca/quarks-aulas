/* Animações de Oxirredução e Pilhas (Química, PISM III).
   Regra: só se movem na tela aberta e depois que a figura aparece (data-anima-passo); com
   prefers-reduced-motion, cada uma mostra direto o quadro final, parado.
   - pl-agentes: o Zn entrega 2 elétrons ao Cu2+; aparecem "agente redutor, se oxida" e "agente oxidante, se reduz".
   - pl-balanca: elétrons cedidos e recebidos caem nos pratos de uma balança, que termina equilibrada.
     data-e="15" (elétrons de cada lado), data-esq="3 P · 5" e data-dir="5 N · 3" (as contas).
   - pl-destinos: os 8 HNO3 do ataque ao cobre se separam: 6 ficam como nitrato (N +5) e 2 viram NO (N +2).
   - pl-daniell: a pilha de Daniell funcionando: elétrons no fio do zinco ao cobre, a lâmpada acesa, a placa
     de zinco afinando, a de cobre engrossando, o azul enfraquecendo e os íons andando na ponte salina.
   - pl-hidrogenio: um metal ligado ao eletrodo padrão de hidrogênio; o voltímetro sobe até a ddp.
     data-metal="Zn" (0,76 V; o zinco é o polo negativo) ou "Cu" (0,34 V; o cobre é o polo positivo).
   - pl-escala: escala vertical de potenciais; os pontos aparecem e a seta da ddp liga o menor ao maior.
     data-pts='[["Cu²⁺/Cu",0.34],["Zn²⁺/Zn",-0.76]]', data-ddp="1,10 V", data-min, data-max.
   - pl-lamina: placas metálicas numa solução azul de Cu2+; onde a reação é espontânea, o cobre se deposita.
     data-placas='["Fe","Ag"]' (Zn ou Fe recebem cobre; Ag não muda).
   - pl-serie: pilhas de 2 V entram em série, uma a uma, e o mostrador soma até 12 V.
   - pl-litio: na descarga, os íons Li+ saem do grafite para o óxido e os elétrons vão pelo fio; na recarga, voltam.
   - pl-seca: a pilha seca em corte: os elétrons saem do invólucro de zinco, passam pela lâmpada e chegam ao grafite. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "Figtree,'Segoe UI',sans-serif";
  var parado = function () { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; };
  function el(nome, at, pai) { var e = document.createElementNS(NS, nome); for (var k in at) e.setAttribute(k, at[k]); if (pai) pai.appendChild(e); return e; }
  function txt(pai, x, y, s, at) { var t = el("text", Object.assign({ x: x, y: y, "font-family": FONTE, "font-weight": 800, "text-anchor": "middle" }, at || {}), pai); t.textContent = s; return t; }
  function sorte(semente) { var s = semente || 7; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function suave(k) { return k < 0 ? 0 : k > 1 ? 1 : k * k * (3 - 2 * k); }
  function mov(g, x, y) { g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")"); }
  function op(g, v) { g.setAttribute("opacity", (v < 0 ? 0 : v > 1 ? 1 : v).toFixed(2)); }
  var conta = 0;
  var COR = {
    Zn: ["#EEF0F4", "#8E96A3", "#2E3440"], Cu: ["#F5B08A", "#B8582A", "#fff"], Fe: ["#C9CDD6", "#5E6573", "#fff"],
    Ag: ["#FFFFFF", "#A9AEBA", "#2E3440"], Pt: ["#F1F1F4", "#9C9CAA", "#2E3440"], Li: ["#D9CCFF", "#6551D1", "#fff"]
  };
  function defs(svg) {
    var id = "pl" + (++conta), d = el("defs", {}, svg);
    Object.keys(COR).forEach(function (k) {
      var g = el("linearGradient", { id: id + k, x1: "0", y1: "0", x2: "1", y2: "0" }, d);
      el("stop", { offset: "0", "stop-color": COR[k][1] }, g); el("stop", { offset: ".45", "stop-color": COR[k][0] }, g); el("stop", { offset: "1", "stop-color": COR[k][1] }, g);
      var r = el("radialGradient", { id: id + k + "r", cx: ".35", cy: ".3", r: ".8" }, d);
      el("stop", { offset: "0", "stop-color": COR[k][0] }, r); el("stop", { offset: "1", "stop-color": COR[k][1] }, r);
    });
    return id;
  }
  function laco(box, passo) {
    box._vez = (box._vez || 0) + 1;
    var vez = box._vez, antes = null;
    function quadro(agora) {
      if (box._vez !== vez) return;
      if (antes === null) antes = agora;
      var dt = Math.min(0.05, (agora - antes) / 1000); antes = agora;
      passo(dt);
      requestAnimationFrame(quadro);
    }
    requestAnimationFrame(quadro);
  }
  function anima(nome, def) {
    function monta(box) {
      var vb = typeof def.vb === "function" ? def.vb(box) : def.vb;
      var svg = el("svg", { viewBox: "0 0 " + vb[0] + " " + vb[1], width: "100%", height: "100%", "aria-hidden": "true", style: "display:block;overflow:visible" });
      var id = defs(svg);
      box.innerHTML = ""; box.appendChild(svg);
      box._S = def.monta(svg, box, id) || {};
      return box._S;
    }
    window.QuarksAnimacoes[nome] = {
      inicia: function (box) { monta(box); def.quadro(box._S, 0); },
      zera: function (box) { box._vez = (box._vez || 0) + 1; monta(box); def.quadro(box._S, 0); },
      roda: function (box) {
        var S = box._S || monta(box);
        if (parado()) { box._vez = (box._vez || 0) + 1; def.quadro(S, def.fim); return; }
        var t = 0;
        laco(box, function (dt) { t += dt; if (def.ciclo && t > def.ciclo) t -= def.ciclo; def.quadro(S, t); });
      }
    };
  }
  function eletron(pai) { return el("circle", { r: 8, fill: "#FFD10C", stroke: "#8A6A00", "stroke-width": 2 }, pai); }
  function ion(pai, rot, cor) {
    var g = el("g", {}, pai);
    el("circle", { r: 15, fill: cor[0], stroke: cor[1], "stroke-width": 2 }, g);
    txt(g, 0, 5, rot, { "font-size": 13, fill: cor[2] });
    return g;
  }
  /* ponto ao longo de uma poligonal [[x,y],...], k de 0 a 1 */
  function aoLongo(P, k) {
    var L = [], tot = 0;
    for (var i = 1; i < P.length; i++) { var d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); L.push(d); tot += d; }
    var alvo = k * tot;
    for (var j = 0; j < L.length; j++) {
      if (alvo <= L[j] || j === L.length - 1) { var f = L[j] ? Math.min(1, alvo / L[j]) : 0; return [P[j][0] + (P[j + 1][0] - P[j][0]) * f, P[j][1] + (P[j + 1][1] - P[j][1]) * f]; }
      alvo -= L[j];
    }
    return P[P.length - 1];
  }
  function bequer(pai, x, y, w, h) { el("path", { d: "M" + x + " " + y + " V" + (y + h - 18) + " Q" + x + " " + (y + h) + " " + (x + 18) + " " + (y + h) + " H" + (x + w - 18) + " Q" + (x + w) + " " + (y + h) + " " + (x + w) + " " + (y + h - 18) + " V" + y, fill: "none", stroke: "#8C84B8", "stroke-width": 4 }, pai); }

  /* ================= pl-agentes ================= */
  anima("pl-agentes", {
    vb: [640, 320], fim: 7,
    monta: function (svg, box, id) {
      var zn = el("circle", { cx: 170, cy: 150, r: 66, fill: "url(#" + id + "Znr)", stroke: "#8E96A3", "stroke-width": 2 }, svg);
      var tZn = txt(svg, 170, 164, "Zn", { "font-size": 42, fill: "#2E3440" });
      var cu = el("circle", { cx: 470, cy: 150, r: 52, fill: "#BFE0FF", stroke: "#1F6FB3", "stroke-width": 3 }, svg);
      var tCu = txt(svg, 470, 162, "Cu²⁺", { "font-size": 34, fill: "#1F4E7A" });
      var e1 = eletron(svg), e2 = eletron(svg);
      var lz = el("g", { opacity: 0 }, svg), lc = el("g", { opacity: 0 }, svg);
      txt(lz, 170, 262, "perde 2 e⁻: se oxida", { "font-size": 22, fill: "#C63C28" });
      txt(lz, 170, 294, "agente redutor", { "font-size": 26, fill: "#3A2196" });
      txt(lc, 470, 262, "ganha 2 e⁻: se reduz", { "font-size": 22, fill: "#1F6FB3" });
      txt(lc, 470, 294, "agente oxidante", { "font-size": 26, fill: "#3A2196" });
      return { zn: zn, tZn: tZn, cu: cu, tCu: tCu, e1: e1, e2: e2, lz: lz, lc: lc, id: id };
    },
    quadro: function (S, t) {
      [[S.e1, 0, -1], [S.e2, .6, 1]].forEach(function (a) {
        var k = suave((t - 1 - a[1]) / 2), x = 240 + (398 - 240) * k, y = 150 + a[2] * 26 - Math.sin(Math.PI * k) * 60;
        a[0].setAttribute("cx", x.toFixed(1)); a[0].setAttribute("cy", y.toFixed(1));
        op(a[0], 1 - suave((k - .9) / .1));
      });
      var f = suave((t - 3.4) / 1);
      S.zn.setAttribute("r", (66 - 18 * f).toFixed(1));
      S.tZn.textContent = f > .5 ? "Zn²⁺" : "Zn"; S.tZn.setAttribute("font-size", f > .5 ? 30 : 42);
      S.cu.setAttribute("fill", f > .5 ? "url(#" + S.id + "Cur)" : "#BFE0FF"); S.cu.setAttribute("stroke", f > .5 ? "#B8582A" : "#1F6FB3");
      S.cu.setAttribute("r", (52 + 12 * f).toFixed(1));
      S.tCu.textContent = f > .5 ? "Cu" : "Cu²⁺"; S.tCu.setAttribute("fill", f > .5 ? "#fff" : "#1F4E7A");
      op(S.lz, suave((t - 4.6) / .8)); op(S.lc, suave((t - 5.2) / .8));
    }
  });

  /* ================= pl-balanca ================= */
  anima("pl-balanca", {
    vb: [720, 380], fim: 12,
    monta: function (svg, box) {
      var n = +(box.dataset.e || 12);
      el("path", { d: "M330 360 L360 170 L390 360 Z", fill: "#DCD6F7", stroke: "#8C84B8", "stroke-width": 3 }, svg);
      el("rect", { x: 270, y: 352, width: 180, height: 16, rx: 8, fill: "#C9C0F0" }, svg);
      var braco = el("g", {}, svg);
      el("rect", { x: 100, y: 162, width: 520, height: 14, rx: 7, fill: "#6551D1" }, braco);
      el("circle", { cx: 360, cy: 169, r: 12, fill: "#3A2196" }, braco);
      var pe = el("g", {}, svg), pd = el("g", {}, svg);
      [pe, pd].forEach(function (p) {
        el("line", { x1: -70, y1: 92, x2: 0, y2: 0, stroke: "#8C84B8", "stroke-width": 3 }, p);
        el("line", { x1: 70, y1: 92, x2: 0, y2: 0, stroke: "#8C84B8", "stroke-width": 3 }, p);
        el("path", { d: "M-92 92 H92 Q80 128 0 128 Q-80 128 -92 92 Z", fill: "#F1EEFD", stroke: "#8C84B8", "stroke-width": 3 }, p);
      });
      txt(svg, 130, 40, "cedidos", { "font-size": 26, fill: "#C63C28" });
      txt(svg, 590, 40, "recebidos", { "font-size": 26, fill: "#1F6FB3" });
      var ce = txt(svg, 130, 72, box.dataset.esq || "", { "font-size": 22, fill: "#292B2C" });
      var cd = txt(svg, 590, 72, box.dataset.dir || "", { "font-size": 22, fill: "#292B2C" });
      var tot = el("g", { opacity: 0 }, svg);
      txt(tot, 360, 140, n + " = " + n, { "font-size": 30, fill: "#3A2196" });
      var es = [], ed = [];
      for (var i = 0; i < n; i++) { es.push(eletron(pe)); ed.push(eletron(pd)); }
      [es, ed].forEach(function (L) { L.forEach(function (e, i) { var c = i % 8, r = Math.floor(i / 8); e._x = -63 + c * 18; e._y = 112 - r * 17; e.setAttribute("r", 7.5); }); });
      return { n: n, braco: braco, pe: pe, pd: pd, es: es, ed: ed, tot: tot, ce: ce, cd: cd };
    },
    quadro: function (S, t) {
      var dur = 7, ne = 0, nd = 0;
      function cai(L, t0, lado) {
        var cont = 0;
        L.forEach(function (e, i) {
          var ti = t0 + i * dur / S.n, k = suave((t - ti) / .6);
          if (t >= ti + .6) cont++;
          var y = e._y - 160 * (1 - k);
          e.setAttribute("cx", e._x); e.setAttribute("cy", y.toFixed(1)); op(e, k > 0 ? 1 : 0);
        });
        return cont;
      }
      ne = cai(S.es, .6); nd = cai(S.ed, 1.4);
      var ang = Math.max(-9, Math.min(9, (nd - ne) * 1.6));
      if (t > 1.4 + dur + .8) ang = 0;
      var a = ang * Math.PI / 180;
      S.braco.setAttribute("transform", "rotate(" + ang.toFixed(2) + " 360 169)");
      var xl = 360 - 230 * Math.cos(a), yl = 169 - 230 * Math.sin(a), xr = 360 + 230 * Math.cos(a), yr = 169 + 230 * Math.sin(a);
      mov(S.pe, xl, yl); mov(S.pd, xr, yr);
      op(S.tot, suave((t - (1.4 + dur + .8)) / .8));
    }
  });

  /* ================= pl-destinos ================= */
  anima("pl-destinos", {
    vb: [800, 360], fim: 9,
    monta: function (svg) {
      var cx = el("g", {}, svg);
      el("rect", { x: 20, y: 214, width: 470, height: 128, rx: 22, fill: "#F1EEFD", stroke: "#8C84B8", "stroke-width": 2.5 }, cx);
      txt(cx, 255, 246, "ficam como nitrato no Cu(NO₃)₂", { "font-size": 22, fill: "#3A2196" });
      txt(cx, 255, 332, "N continua +5", { "font-size": 20, fill: "#5E5A70" });
      el("rect", { x: 530, y: 214, width: 250, height: 128, rx: 22, fill: "#E3EEFB", stroke: "#1F6FB3", "stroke-width": 2.5 }, cx);
      txt(cx, 655, 246, "viram NO", { "font-size": 22, fill: "#1F6FB3" });
      txt(cx, 655, 332, "N: +5 → +2 (reduz)", { "font-size": 20, fill: "#1F6FB3" });
      var tok = [], nf = 0;
      for (var i = 0; i < 8; i++) {
        var g = el("g", {}, svg);
        el("rect", { x: -35, y: -22, width: 70, height: 44, rx: 14, fill: "#fff", stroke: "#6551D1", "stroke-width": 2.5 }, g);
        txt(g, 0, 7, "HNO₃", { "font-size": 18, fill: "#3A2196" });
        var vai = i === 2 || i === 6;
        var idx = vai ? (i === 2 ? 0 : 1) : nf++;
        tok.push({ g: g, x0: 60 + i * 97, y0: 60, x1: vai ? 605 + idx * 100 : 66 + idx * 75, y1: 290, vai: vai, t0: 1 + i * .45 });
      }
      var res = el("g", { opacity: 0 }, svg);
      txt(res, 255, 140, "6", { "font-size": 38, fill: "#3A2196" });
      txt(res, 655, 140, "2: o agente oxidante", { "font-size": 26, fill: "#1F6FB3" });
      return { tok: tok, res: res };
    },
    quadro: function (S, t) {
      S.tok.forEach(function (o) {
        var k = suave((t - o.t0) / 1.6);
        var x = o.x0 + (o.x1 - o.x0) * k, y = o.y0 + (o.y1 - o.y0) * k - Math.sin(Math.PI * k) * 30;
        mov(o.g, x, y);
      });
      op(S.res, suave((t - 6.6) / .8));
    }
  });

  /* ================= pl-daniell ================= */
  anima("pl-daniell", {
    vb: [900, 540], fim: 22,
    monta: function (svg, box, id) {
      var r = sorte(5);
      var solZ = el("rect", { x: 62, y: 262, width: 256, height: 238, fill: "#E7ECF3", opacity: .9 }, svg);
      var solC = el("rect", { x: 582, y: 262, width: 256, height: 238, fill: "#2F86D6", opacity: .55 }, svg);
      bequer(svg, 60, 230, 260, 290); bequer(svg, 580, 230, 260, 290);
      /* ponte salina */
      var ponte = [[275, 400], [275, 200], [625, 200], [625, 400]];
      el("path", { d: "M275 400 V200 H625 V400", fill: "none", stroke: "#DCD6F7", "stroke-width": 34, "stroke-linejoin": "round" }, svg);
      el("path", { d: "M275 400 V200 H625 V400", fill: "none", stroke: "#FFFFFF", "stroke-width": 20, "stroke-linejoin": "round", opacity: .7 }, svg);
      txt(svg, 450, 190, "ponte salina (KCl)", { "font-size": 20, fill: "#5E5A70" });
      /* placas */
      var pz = el("rect", { x: 150, y: 120, width: 40, height: 330, rx: 6, fill: "url(#" + id + "Zn)", stroke: "#6E7684", "stroke-width": 2 }, svg);
      var pc = el("rect", { x: 710, y: 120, width: 40, height: 330, rx: 6, fill: "url(#" + id + "Cu)", stroke: "#8E4520", "stroke-width": 2 }, svg);
      /* fio e lâmpada */
      var fio = [[170, 120], [170, 40], [450, 40], [730, 40], [730, 120]];
      el("polyline", { points: fio.map(function (p) { return p.join(","); }).join(" "), fill: "none", stroke: "#292B2C", "stroke-width": 4 }, svg);
      var luz = el("circle", { cx: 450, cy: 40, r: 34, fill: "#FFD10C", opacity: 0 }, svg);
      el("circle", { cx: 450, cy: 40, r: 20, fill: "#FFFBE6", stroke: "#292B2C", "stroke-width": 3 }, svg);
      el("path", { d: "M440 48 q5 -14 10 0 q5 -14 10 0", fill: "none", stroke: "#B58900", "stroke-width": 2.5 }, svg);
      var es = []; for (var i = 0; i < 9; i++) es.push(eletron(svg));
      /* íons da ponte */
      var cl = [], k = [];
      for (var j = 0; j < 4; j++) { cl.push(ion(svg, "Cl⁻", ["#D7F5DF", "#22964A", "#11592B"])); k.push(ion(svg, "K⁺", ["#E9E3FF", "#6551D1", "#3A2196"])); }
      /* íons nas soluções */
      var zn2 = [], cu2 = [];
      for (var a = 0; a < 6; a++) zn2.push({ g: ion(svg, "Zn²⁺", ["#F4F5F8", "#8E96A3", "#2E3440"]), x: 90 + r() * 200, y: 300 + r() * 170, f: r() * 6, t0: 2 + a * 2.6 });
      for (var b = 0; b < 6; b++) cu2.push({ g: ion(svg, "Cu²⁺", ["#BFE0FF", "#1F6FB3", "#1F4E7A"]), x: 610 + r() * 200, y: 300 + r() * 170, f: r() * 6, t0: 2 + b * 2.6 });
      txt(svg, 170, 532, "Zn · ânodo (−)", { "font-size": 24, fill: "#2E3440" });
      txt(svg, 730, 532, "Cu · cátodo (+)", { "font-size": 24, fill: "#B8582A" });
      return { solC: solC, pz: pz, pc: pc, fio: fio, luz: luz, es: es, cl: cl, k: k, ponte: ponte, zn2: zn2, cu2: cu2 };
    },
    quadro: function (S, t) {
      var p = suave(t / 18);
      S.pz.setAttribute("x", (150 + 9 * p).toFixed(1)); S.pz.setAttribute("width", (40 - 18 * p).toFixed(1));
      S.pc.setAttribute("x", (710 - 7 * p).toFixed(1)); S.pc.setAttribute("width", (40 + 14 * p).toFixed(1));
      S.solC.setAttribute("opacity", (.55 - .3 * p).toFixed(2));
      var on = suave((t - .5) / 1);
      op(S.luz, on * (.45 + .1 * Math.sin(t * 6)));
      S.es.forEach(function (e, i) { var k = ((t * .09 + i / S.es.length) % 1); var q = aoLongo(S.fio, k); e.setAttribute("cx", q[0].toFixed(1)); e.setAttribute("cy", q[1].toFixed(1)); op(e, on); });
      /* Cl- vai para o lado do zinco (esquerda); K+ para o lado do cobre (direita) */
      S.cl.forEach(function (g, i) { var k = 1 - ((t * .05 + i / 4) % 1); var q = aoLongo(S.ponte, k); mov(g, q[0], q[1]); op(g, on); });
      S.k.forEach(function (g, i) { var k = ((t * .05 + i / 4 + .12) % 1); var q = aoLongo(S.ponte, k); mov(g, q[0], q[1]); op(g, on); });
      S.zn2.forEach(function (o) { var a = suave((t - o.t0) / 1.4); mov(o.g, o.x + Math.sin(t * 1.7 + o.f) * 3 + (1 - a) * (170 - o.x), o.y + Math.cos(t * 1.4 + o.f) * 3); op(o.g, a); });
      S.cu2.forEach(function (o) { var a = suave((t - o.t0) / 1.4); mov(o.g, o.x + Math.sin(t * 1.7 + o.f) * 3 + a * (730 - o.x), o.y + Math.cos(t * 1.4 + o.f) * 3); op(o.g, 1 - a); });
    }
  });

  /* ================= pl-hidrogenio ================= */
  anima("pl-hidrogenio", {
    vb: [900, 540], fim: 9,
    monta: function (svg, box, id) {
      var met = box.dataset.metal || "Zn", r = sorte(3);
      var cu = met === "Cu";
      el("rect", { x: 62, y: 262, width: 256, height: 238, fill: cu ? "#2F86D6" : "#E7ECF3", opacity: cu ? .5 : .9 }, svg);
      el("rect", { x: 582, y: 262, width: 256, height: 238, fill: "#F3E9FF", opacity: .9 }, svg);
      bequer(svg, 60, 230, 260, 290); bequer(svg, 580, 230, 260, 290);
      el("path", { d: "M275 400 V200 H625 V400", fill: "none", stroke: "#DCD6F7", "stroke-width": 34, "stroke-linejoin": "round" }, svg);
      el("rect", { x: 150, y: 120, width: 40, height: 330, rx: 6, fill: "url(#" + id + met + ")", stroke: "#6E7684", "stroke-width": 2 }, svg);
      /* eletrodo de hidrogênio: tubo de vidro com a placa de platina */
      el("rect", { x: 690, y: 110, width: 80, height: 330, rx: 18, fill: "#FFFFFF", "fill-opacity": .5, stroke: "#8C84B8", "stroke-width": 3 }, svg);
      el("rect", { x: 712, y: 360, width: 36, height: 70, rx: 4, fill: "url(#" + id + "Pt)", stroke: "#9C9CAA", "stroke-width": 2 }, svg);
      el("line", { x1: 770, y1: 150, x2: 850, y2: 150, stroke: "#8C84B8", "stroke-width": 6 }, svg);
      txt(svg, 860, 140, "H₂ (1 atm)", { "font-size": 18, fill: "#5E5A70", "text-anchor": "end" });
      var bol = [];
      for (var i = 0; i < 10; i++) bol.push({ c: el("circle", { r: 4 + r() * 4, fill: "#fff", stroke: "#8C84B8", "stroke-width": 1.5, opacity: 0 }, svg), x: 712 + r() * 36, f: r() });
      var fio = [[170, 120], [170, 40], [450, 40], [730, 40], [730, 110]];
      el("polyline", { points: fio.map(function (p) { return p.join(","); }).join(" "), fill: "none", stroke: "#292B2C", "stroke-width": 4 }, svg);
      el("rect", { x: 380, y: 6, width: 140, height: 68, rx: 14, fill: "#292B2C" }, svg);
      var vis = txt(svg, 450, 52, "0,00 V", { "font-size": 30, fill: "#FFD10C" });
      var es = []; for (var j = 0; j < 7; j++) es.push(eletron(svg));
      txt(svg, 170, 532, cu ? "Cu · cátodo (+)" : "Zn · ânodo (−)", { "font-size": 24, fill: cu ? "#B8582A" : "#2E3440" });
      txt(svg, 730, 532, "H₂ · E° = 0,00 V", { "font-size": 24, fill: "#3A2196" });
      return { cu: cu, fio: fio, es: es, vis: vis, bol: bol, alvo: cu ? .34 : .76 };
    },
    quadro: function (S, t) {
      var on = suave((t - .5) / 1);
      var v = S.alvo * suave((t - .5) / 3);
      S.vis.textContent = v.toFixed(2).replace(".", ",") + " V";
      S.es.forEach(function (e, i) {
        var k = (t * .08 + i / S.es.length) % 1; if (S.cu) k = 1 - k;
        var q = aoLongo(S.fio, k); e.setAttribute("cx", q[0].toFixed(1)); e.setAttribute("cy", q[1].toFixed(1)); op(e, on);
      });
      S.bol.forEach(function (b, i) { var k = (t * .25 + b.f) % 1; b.c.setAttribute("cx", (b.x + Math.sin(t * 3 + i) * 3).toFixed(1)); b.c.setAttribute("cy", (430 - k * 290).toFixed(1)); op(b.c, on * (1 - k)); });
    }
  });

  /* ================= pl-escala ================= */
  anima("pl-escala", {
    vb: [560, 600], fim: 6,
    monta: function (svg, box) {
      var pts = JSON.parse(box.dataset.pts || '[["Cu²⁺/Cu",0.34],["Zn²⁺/Zn",-0.76]]');
      var mn = +(box.dataset.min || -1), mx = +(box.dataset.max || 1);
      var Y = function (v) { return 560 - (v - mn) / (mx - mn) * 520; };
      el("line", { x1: 200, y1: 30, x2: 200, y2: 570, stroke: "#8C84B8", "stroke-width": 4 }, svg);
      el("path", { d: "M188 44 L200 20 L212 44 Z", fill: "#8C84B8" }, svg);
      txt(svg, 200, 12, "E° (V)", { "font-size": 20, fill: "#5E5A70" });
      for (var v = Math.ceil(mn * 2) / 2; v <= mx + 1e-9; v += .5) {
        el("line", { x1: 190, y1: Y(v), x2: 210, y2: Y(v), stroke: "#8C84B8", "stroke-width": 3 }, svg);
        txt(svg, 180, Y(v) + 7, (v > 0 ? "+" : "") + v.toFixed(1).replace(".", ","), { "font-size": 19, fill: "#5E5A70", "text-anchor": "end" });
      }
      var P = pts.map(function (p, i) {
        var g = el("g", { opacity: 0 }, svg), y = Y(p[1]);
        el("circle", { cx: 200, cy: y, r: 11, fill: i === 0 ? "#B8582A" : "#6E7684" }, g);
        txt(g, 230, y - 4, p[0], { "font-size": 24, fill: "#292B2C", "text-anchor": "start" });
        txt(g, 230, y + 24, (p[1] > 0 ? "+" : "") + p[1].toFixed(2).replace(".", ",") + " V", { "font-size": 20, fill: "#5E5A70", "text-anchor": "start" });
        return { g: g, y: y };
      });
      var ys = P.map(function (p) { return p.y; }), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
      var seta = el("g", { opacity: 0 }, svg);
      var linha = el("line", { x1: 110, y1: y1, x2: 110, y2: y1, stroke: "#6551D1", "stroke-width": 5 }, seta);
      el("path", { d: "M98 " + (y0 + 18) + " L110 " + y0 + " L122 " + (y0 + 18) + " Z", fill: "#6551D1" }, seta);
      var rot = el("g", { opacity: 0 }, svg);
      el("rect", { x: 0, y: (y0 + y1) / 2 - 26, width: 100, height: 52, rx: 14, fill: "#F1EEFD", stroke: "#6551D1", "stroke-width": 2 }, rot);
      txt(rot, 50, (y0 + y1) / 2 + 9, box.dataset.ddp || "", { "font-size": 22, fill: "#3A2196" });
      return { P: P, seta: seta, linha: linha, y0: y0, y1: y1, rot: rot };
    },
    quadro: function (S, t) {
      S.P.forEach(function (p, i) { op(p.g, suave((t - .4 - i * 1.1) / .6)); });
      var k = suave((t - 2.8) / 1.4);
      op(S.seta, k > 0 ? 1 : 0);
      S.linha.setAttribute("y2", (S.y1 - (S.y1 - S.y0 - 16) * k).toFixed(1));
      op(S.rot, suave((t - 4.2) / .6));
    }
  });

  /* ================= pl-lamina ================= */
  anima("pl-lamina", {
    vb: function (box) { var n = JSON.parse(box.dataset.placas || '["Zn"]').length; return [n > 1 ? 640 : 420, 420]; },
    fim: 12,
    monta: function (svg, box, id) {
      var placas = JSON.parse(box.dataset.placas || '["Zn"]'), r = sorte(9), W = placas.length > 1 ? 640 : 420;
      var sol = el("rect", { x: 42, y: 120, width: W - 84, height: 240, fill: "#2F86D6", opacity: .5 }, svg);
      var deps = [], ions = [];
      placas.forEach(function (m, i) {
        var x = placas.length > 1 ? 210 + i * 220 : W / 2;
        el("rect", { x: x - 22, y: 30, width: 44, height: 300, rx: 6, fill: "url(#" + id + m + ")", stroke: "#6E7684", "stroke-width": 2 }, svg);
        txt(svg, x, 66, m, { "font-size": 26, fill: COR[m][2] === "#fff" ? "#2E3440" : COR[m][2] });
        var reage = m !== "Ag" && m !== "Cu";
        if (reage) for (var j = 0; j < 46; j++) {
          var lado = j % 2 ? 1 : -1;
          deps.push({ c: el("circle", { cx: x + lado * (24 + r() * 5), cy: 136 + r() * 180, r: 4 + r() * 3, fill: "url(#" + id + "Cur)", opacity: 0 }, svg), t: 1 + r() * 9 });
        }
        var leg = el("g", { opacity: 0 }, svg);
        txt(leg, x, 404, reage ? "cobre se deposita" : "nada acontece", { "font-size": 21, fill: reage ? "#B8582A" : "#5E5A70" });
        ions.push(leg);
      });
      el("path", { d: "M42 40 V340 Q42 360 62 360 H" + (W - 62) + " Q" + (W - 42) + " 360 " + (W - 42) + " 340 V40", fill: "none", stroke: "#8C84B8", "stroke-width": 4 }, svg);
      var reag = placas.filter(function (m) { return m !== "Ag" && m !== "Cu"; }).length;
      return { sol: sol, deps: deps, legs: ions, reag: reag };
    },
    quadro: function (S, t) {
      if (S.reag) S.sol.setAttribute("opacity", (.5 - .25 * suave((t - 1) / 10) * (S.reag > 1 ? 1 : .8)).toFixed(2));
      S.deps.forEach(function (d) { op(d.c, suave((t - d.t) / .8)); });
      S.legs.forEach(function (g) { op(g, suave((t - 8.5) / .8)); });
    }
  });

  /* ================= pl-serie ================= */
  anima("pl-serie", {
    vb: [820, 300], fim: 9,
    monta: function (svg) {
      var cel = [];
      for (var i = 0; i < 6; i++) {
        var g = el("g", { opacity: 0 }, svg), x = 30 + i * 128;
        el("rect", { x: x, y: 110, width: 104, height: 120, rx: 14, fill: "#3A3C46", stroke: "#292B2C", "stroke-width": 2 }, g);
        el("rect", { x: x + 40, y: 98, width: 24, height: 14, rx: 3, fill: "#B8BCC6" }, g);
        txt(g, x + 52, 168, "2 V", { "font-size": 30, fill: "#FFD10C" });
        txt(g, x + 20, 210, "−", { "font-size": 30, fill: "#9CC3E6" });
        txt(g, x + 84, 210, "+", { "font-size": 30, fill: "#FF9E8A" });
        if (i < 5) el("path", { d: "M" + (x + 96) + " 132 C" + (x + 120) + " 80 " + (x + 132) + " 80 " + (x + 148) + " 132", fill: "none", stroke: "#B8582A", "stroke-width": 5 }, g);
        cel.push(g);
      }
      el("rect", { x: 300, y: 10, width: 220, height: 70, rx: 16, fill: "#292B2C" }, svg);
      var vis = txt(svg, 410, 58, "0 V", { "font-size": 38, fill: "#FFD10C" });
      var leg = el("g", { opacity: 0 }, svg);
      txt(leg, 410, 280, "em série: as ddp se somam", { "font-size": 24, fill: "#3A2196" });
      return { cel: cel, vis: vis, leg: leg };
    },
    quadro: function (S, t) {
      var n = 0;
      S.cel.forEach(function (g, i) { var k = suave((t - .5 - i * 1) / .6); op(g, k); mov(g, 0, (1 - k) * -30); if (k > .5) n++; });
      S.vis.textContent = (2 * n) + " V";
      op(S.leg, suave((t - 7) / .8));
    }
  });

  /* ================= pl-litio ================= */
  anima("pl-litio", {
    vb: [800, 400], ciclo: 14, fim: 6.5,
    monta: function (svg, box, id) {
      el("rect", { x: 60, y: 120, width: 200, height: 230, rx: 16, fill: "#5E5A70" }, svg);
      for (var i = 0; i < 6; i++) el("rect", { x: 72, y: 136 + i * 36, width: 176, height: 10, rx: 4, fill: "#8A8796" }, svg);
      el("rect", { x: 540, y: 120, width: 200, height: 230, rx: 16, fill: "#8E4C3A" }, svg);
      for (var j = 0; j < 5; j++) for (var k = 0; k < 4; k++) el("circle", { cx: 570 + k * 46, cy: 146 + j * 44, r: 9, fill: "#C98A6E" }, svg);
      el("rect", { x: 260, y: 140, width: 280, height: 190, fill: "#EAF3FB", opacity: .8 }, svg);
      txt(svg, 400, 372, "eletrólito", { "font-size": 22, fill: "#5E5A70" });
      txt(svg, 160, 385, "grafite", { "font-size": 22, fill: "#292B2C" });
      txt(svg, 640, 385, "óxido metálico", { "font-size": 22, fill: "#292B2C" });
      var fio = [[160, 120], [160, 50], [640, 50], [640, 120]];
      el("polyline", { points: fio.map(function (p) { return p.join(","); }).join(" "), fill: "none", stroke: "#292B2C", "stroke-width": 4 }, svg);
      var es = []; for (var a = 0; a < 6; a++) es.push(eletron(svg));
      var li = [];
      var r = sorte(4);
      for (var b = 0; b < 7; b++) li.push({ g: ion(svg, "Li⁺", ["#E9E3FF", "#6551D1", "#3A2196"]), y: 160 + b * 26, xa: 110 + r() * 110, xb: 580 + r() * 110, d: r() * .25 });
      var rot = txt(svg, 400, 30, "", { "font-size": 26, fill: "#3A2196" });
      return { fio: fio, es: es, li: li, rot: rot };
    },
    quadro: function (S, t) {
      var desc = t < 7, tt = desc ? t : t - 7;
      S.rot.textContent = desc ? "descarga: o celular funciona" : "recarga: o carregador força a volta";
      S.rot.setAttribute("fill", desc ? "#3A2196" : "#C63C28");
      var p = suave((tt - .5) / 4.5);
      S.li.forEach(function (o) {
        var k = suave((p - o.d) / .75), a = desc ? o.xa : o.xb, b = desc ? o.xb : o.xa;
        mov(o.g, a + (b - a) * k, o.y + Math.sin(t * 2 + o.y) * 3);
      });
      S.es.forEach(function (e, i) {
        var k = (tt * .2 + i / S.es.length) % 1; if (!desc) k = 1 - k;
        var q = aoLongo(S.fio, k); e.setAttribute("cx", q[0].toFixed(1)); e.setAttribute("cy", q[1].toFixed(1)); op(e, tt > .3 && tt < 5.8 ? 1 : 0);
      });
    }
  });

  /* ================= pl-seca ================= */
  anima("pl-seca", {
    vb: [600, 560], fim: 6,
    monta: function (svg, box, id) {
      el("rect", { x: 120, y: 120, width: 220, height: 400, rx: 26, fill: "url(#" + id + "Zn)", stroke: "#6E7684", "stroke-width": 3 }, svg);
      el("rect", { x: 140, y: 140, width: 180, height: 360, rx: 18, fill: "#4A3A33" }, svg);
      el("rect", { x: 214, y: 90, width: 32, height: 390, rx: 10, fill: "#1F2024" }, svg);
      el("rect", { x: 200, y: 70, width: 60, height: 26, rx: 8, fill: "#B8BCC6", stroke: "#6E7684", "stroke-width": 2 }, svg);
      txt(svg, 230, 60, "+", { "font-size": 34, fill: "#C63C28" });
      txt(svg, 230, 550, "−", { "font-size": 38, fill: "#1F6FB3" });
      txt(svg, 170, 340, "pasta", { "font-size": 18, fill: "#E8D9CF" });
      txt(svg, 170, 362, "MnO₂", { "font-size": 18, fill: "#E8D9CF" });
      var fio = [[230, 70], [230, 30], [470, 30], [470, 535], [230, 535], [230, 520]];
      el("polyline", { points: fio.map(function (p) { return p.join(","); }).join(" "), fill: "none", stroke: "#292B2C", "stroke-width": 4 }, svg);
      var luz = el("circle", { cx: 470, cy: 270, r: 36, fill: "#FFD10C", opacity: 0 }, svg);
      el("circle", { cx: 470, cy: 270, r: 22, fill: "#FFFBE6", stroke: "#292B2C", "stroke-width": 3 }, svg);
      txt(svg, 540, 140, "grafite", { "font-size": 20, fill: "#292B2C" });
      el("line", { x1: 500, y1: 146, x2: 250, y2: 200, stroke: "#8C84B8", "stroke-width": 2 }, svg);
      txt(svg, 66, 470, "zinco", { "font-size": 20, fill: "#292B2C" });
      var es = []; for (var i = 0; i < 9; i++) es.push(eletron(svg));
      /* os elétrons saem do zinco (polo negativo, embaixo), passam pela lâmpada e chegam ao grafite (polo positivo) */
      var cam = fio.slice().reverse();
      return { cam: cam, es: es, luz: luz };
    },
    quadro: function (S, t) {
      var on = suave((t - .5) / 1);
      op(S.luz, on * (.45 + .1 * Math.sin(t * 6)));
      S.es.forEach(function (e, i) { var k = (t * .07 + i / S.es.length) % 1; var q = aoLongo(S.cam, k); e.setAttribute("cx", q[0].toFixed(1)); e.setAttribute("cy", q[1].toFixed(1)); op(e, on); });
    }
  });

  document.addEventListener("DOMContentLoaded", function () {
    ["pl-agentes", "pl-balanca", "pl-destinos", "pl-daniell", "pl-hidrogenio", "pl-escala", "pl-lamina", "pl-serie", "pl-litio", "pl-seca"].forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
