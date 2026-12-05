/* Animações de Estrutura atômica, Química do PISM I: Distribuição eletrônica, Tabela periódica e Eletronegatividade.
   Regra: só se movem na tela aberta e depois que a figura aparece (data-anima-passo); respeitam prefers-reduced-motion
   (com o movimento reduzido, cada figura vai direto para o estado final, parada). Nomes com o prefixo "qd-".
   - qd-camadas: o átomo com o núcleo e as camadas; os elétrons entram um a um, de dentro para fora (K, L, M, N),
     o contador de cada camada sobe e depois as camadas giram devagar. data-perde="k" mostra os k elétrons da camada
     mais externa saindo (cátion); data-ganha="k", os k elétrons chegando na última camada (ânion).
   - qd-enche: os elétrons entram nos subníveis na ordem do diagrama de Linus Pauling (base: IF, "enche").
   - qd-pauling: o diagrama de Linus Pauling; as diagonais se desenham uma a uma e cada subnível acende na ordem de energia.
   - qd-tabela-monta: a tabela periódica (svg.qd-tp, desenhada aqui) se monta em ordem crescente de número atômico.
   - qd-barras: a eletronegatividade dos representativos dos 4 primeiros períodos em barras que crescem até o valor.
   - qd-cabo: o par de elétrons de uma ligação; entre átomos iguais fica no meio, entre diferentes desliza para o mais eletronegativo.
   - qd-serra: a eletronegatividade contra o número atômico (H ao Ba) se desenha da esquerda para a direita: os "dentes da serra". */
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
  function svgBase(box, W, H) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + W + " " + H, width: W, height: H, "aria-hidden": "true",
      style: "display:block;overflow:visible;font-family:Figtree,'Segoe UI',sans-serif" }, box);
  }
  /* laço: chama desenha(t) a ~30 quadros por segundo até zerar ou trocar de tela; fim (s) para o laço quando dado */
  function laco(box, desenha, fim, final) {
    box._vez = (box._vez || 0) + 1;
    var vez = box._vez, t0 = null, ultimo = 0;
    if (parado()) { desenha(final === undefined ? 1000 : final); return; }
    function quadro(agora) {
      if (box._vez !== vez) return;
      if (t0 === null) t0 = agora;
      var t = (agora - t0) / 1000;
      if (agora - ultimo > 33) { ultimo = agora; desenha(t); }
      if (fim !== undefined && t > fim) return;
      requestAnimationFrame(quadro);
    }
    requestAnimationFrame(quadro);
  }
  function para(box) { box._vez = (box._vez || 0) + 1; }
  function eletron(pai, r) {
    var g = el("g", {}, pai);
    el("circle", { r: r, fill: "#3F2FA0", stroke: "#fff", "stroke-width": 2.5 }, g);
    el("path", { d: "M" + (-r * .5) + " 0H" + (r * .5), stroke: "#fff", "stroke-width": Math.max(2, r * .28), "stroke-linecap": "round" }, g);
    return g;
  }
  function anima(nome, obj) { window.QuarksAnimacoes[nome] = obj; }
  var LETRAS = ["K", "L", "M", "N", "O", "P", "Q"];

  /* ---------------- qd-camadas ---------------- */
  anima("qd-camadas", (function () {
    function monta(box) {
      var d = box.dataset, W = +d.w || 480, H = +d.h || 480, cx = +(d.cx || W / 2), cy = +(d.cy || H / 2);
      var cam = (d.camadas || "").split(",").filter(Boolean).map(Number);
      var perde = +(d.perde || 0), ganha = +(d.ganha || 0), r0 = +(d.r0 || 70), dr = +(d.dr || 46), re = +(d.re || 10);
      var s = svgBase(box, W, H), ult = cam.length - 1;
      var R = cam.map(function (_, i) { return r0 + i * dr; });
      var rot = [];
      R.forEach(function (r, i) {
        el("circle", { cx: cx, cy: cy, r: r, fill: "none", stroke: "#BFB6E6", "stroke-width": 3, "stroke-dasharray": "7 9" }, s);
      });
      el("circle", { cx: cx, cy: cy, r: r0 * .52, fill: "#FFD10C", stroke: "#B88A00", "stroke-width": 2.5 }, s);
      if (d.simbolo) txt(s, cx, cy + r0 * .2, d.simbolo, { "text-anchor": "middle", "font-size": r0 * .5, "font-weight": 800, fill: "#5A4300" });
      var els = [];
      cam.forEach(function (q, k) {
        var tot = q + (k === ult ? ganha : 0);
        for (var j = 0; j < tot; j++) {
          els.push({ g: eletron(s, re), k: k, a0: -Math.PI / 2 + 2 * Math.PI * j / tot + k * .55, w: 2 * Math.PI / (22 + 5 * k),
            sai: k === ult && perde && j >= q - perde, chega: j >= q });
        }
      });
      // rótulos das camadas por cima dos elétrons: "K 2"
      R.forEach(function (r, i) {
        var g = el("g", {}, s);
        el("rect", { x: cx + r * .71 - 4, y: cy - r * .71 - 26, width: 74, height: 32, rx: 16, fill: "#fff", stroke: "#C9C0F0", "stroke-width": 2 }, g);
        rot.push(txt(g, cx + r * .71 + 33, cy - r * .71 - 3, LETRAS[i], { "text-anchor": "middle", "font-size": 22, "font-weight": 800, fill: "#3F2FA0" }));
      });
      var fim = d.fim ? txt(s, cx, H - 6, d.fim, { "text-anchor": "middle", "font-size": 30, "font-weight": 800, fill: "#3F2FA0", opacity: 0 }) : null;
      box._e = { cx: cx, cy: cy, R: R, els: els, rot: rot, cam: cam, perde: perde, ganha: ganha, fim: fim, voo: +(d.voo || 150), cheio: true };
      desenha(box, 0);
    }
    function desenha(box, t) {
      var o = box._e, n = 0, base = o.els.filter(function (e) { return !e.chega; }).length;
      var dt = Math.min(.2, 4.5 / Math.max(1, base)), tf = .5 + base * dt + .8, f = o.cheio ? 0 : suave((t - tf) / 2.2);
      var conta = o.cam.map(function () { return 0; });
      o.els.forEach(function (e) {
        var r = o.R[e.k], op = 1, a = e.a0 + e.w * t, vis;
        if (o.cheio) vis = !e.chega;
        else if (e.chega) vis = t > tf;
        else { vis = t > .5 + n * dt; n++; }
        if (!o.cheio && e.sai) { r += o.voo * f; op = 1 - .9 * f; a = e.a0 + e.w * Math.min(t, tf); }
        if (!o.cheio && e.chega) { r += o.voo * (1 - f); op = .2 + .8 * f; }
        e.g.setAttribute("transform", "translate(" + (o.cx + r * Math.cos(a)).toFixed(1) + " " + (o.cy + r * Math.sin(a)).toFixed(1) + ")");
        e.g.setAttribute("opacity", vis ? op.toFixed(2) : 0);
        if (vis && !(e.sai && f > .5) && !(e.chega && f < .5)) conta[e.k]++;
      });
      o.rot.forEach(function (tx, i) { tx.textContent = LETRAS[i] + " " + conta[i]; });
      if (o.fim) o.fim.setAttribute("opacity", (o.perde || o.ganha) ? f.toFixed(2) : (t > tf ? 1 : 0));
    }
    return {
      inicia: monta,
      zera: function (b) { para(b); monta(b); },
      roda: function (b) { if (!b._e) monta(b); b._e.cheio = false; laco(b, function (t) { desenha(b, t); }); }
    };
  })());

  /* ---------------- qd-enche (subníveis) ---------------- */
  var ORDEM = ["1s", "2s", "2p", "3s", "3p", "4s", "3d", "4p", "5s", "4d", "5p", "6s", "4f", "5d", "6p", "7s", "5f", "6d", "7p"];
  var MAX = { s: 2, p: 6, d: 10, f: 14 };
  var enche = {
    monta: function (box, cheio) {
      var z = +box.dataset.z, h = "", r = z;
      for (var i = 0; r > 0; i++) {
        var m = Math.min(MAX[ORDEM[i][1]], r); r -= m;
        h += '<span class="sub-n" data-max="' + m + '"><b>' + ORDEM[i] + '</b><i>' + (cheio ? m : "") + "</i></span>";
      }
      box.querySelector(".fila").innerHTML = h;
      var c = box.querySelector("[data-conta]"); if (c) c.textContent = cheio ? z + " de " + z : "0 de " + z;
      box.classList.toggle("pronto", !!cheio);
      box.querySelectorAll(".sub-n").forEach(function (s) { s.classList.toggle("cheio", !!cheio); });
    },
    inicia: function (box) { enche.monta(box, true); },
    zera: function (box) { box._vez = (box._vez || 0) + 1; enche.monta(box, true); },
    roda: function (box) {
      if (parado()) { enche.monta(box, true); return; }
      var vez = box._vez = (box._vez || 0) + 1;
      enche.monta(box, false);
      var subs = box.querySelectorAll(".sub-n"), z = +box.dataset.z, c = box.querySelector("[data-conta]");
      var i = 0, n = 0, total = 0;
      function passo() {
        if (box._vez !== vez) return;
        var s = subs[i];
        n++; total++;
        s.classList.add("enchendo");
        s.querySelector("i").textContent = n;
        if (c) c.textContent = total + " de " + z;
        if (n >= +s.dataset.max) { s.classList.remove("enchendo"); s.classList.add("cheio"); i++; n = 0; }
        if (total >= z) { box.classList.add("pronto"); return; }
        setTimeout(passo, 230);
      }
      setTimeout(passo, 500);
    }
  };
  anima("qd-enche", enche);

  /* ---------------- qd-pauling (o diagrama) ---------------- */
  anima("qd-pauling", (function () {
    var LIN = [["1s"], ["2s", "2p"], ["3s", "3p", "3d"], ["4s", "4p", "4d", "4f"], ["5s", "5p", "5d", "5f"], ["6s", "6p", "6d"], ["7s", "7p"]];
    var L = { s: 0, p: 1, d: 2, f: 3 };
    function monta(box) {
      var W = 560, H = 600, s = svgBase(box, W, H), X0 = 120, Y0 = 46, DX = 112, DY = 74, pos = {}, cel = {};
      LIN.forEach(function (lin, i) {
        txt(s, 26, Y0 + i * DY + 9, LETRAS[i], { "font-size": 24, "font-weight": 800, fill: "#8C7BEA" });
        txt(s, 56, Y0 + i * DY + 9, String(i + 1), { "font-size": 20, "font-weight": 700, fill: "#B5B1C4" });
        lin.forEach(function (sub, j) { pos[sub] = [X0 + j * DX, Y0 + i * DY]; });
      });
      // diagonais: cada uma junta os subníveis de mesmo n + l, de cima à direita para baixo à esquerda
      var diag = {}, setas = [];
      ORDEM.forEach(function (sub) { var k = (+sub[0]) + L[sub[1]]; (diag[k] = diag[k] || []).push(sub); });
      Object.keys(diag).sort(function (a, b) { return a - b; }).forEach(function (k) {
        var g = diag[k], a = pos[g[0]], b = pos[g[g.length - 1]];
        var x1 = a[0] + 30, y1 = a[1] - 24, x2 = b[0] - 30, y2 = b[1] + 24;
        if (g.length === 1) { x1 = a[0] + 22; y1 = a[1] - 30; x2 = a[0] - 22; y2 = a[1] + 30; }
        var len = Math.hypot(x2 - x1, y2 - y1);
        var ln = el("path", { d: "M" + x1 + " " + y1 + "L" + x2 + " " + y2, stroke: "#FFD10C", "stroke-width": 7, "stroke-linecap": "round",
          fill: "none", "stroke-dasharray": len, "stroke-dashoffset": 0 }, s);
        var ang = Math.atan2(y2 - y1, x2 - x1), hx = x2 + 12 * Math.cos(ang), hy = y2 + 12 * Math.sin(ang);
        var ponta = el("path", { d: "M" + hx + " " + hy + "L" + (x2 - 10 * Math.cos(ang) + 9 * Math.sin(ang)) + " " + (y2 - 10 * Math.sin(ang) - 9 * Math.cos(ang)) +
          "L" + (x2 - 10 * Math.cos(ang) - 9 * Math.sin(ang)) + " " + (y2 - 10 * Math.sin(ang) + 9 * Math.cos(ang)) + "Z", fill: "#E5B800" }, s);
        setas.push({ ln: ln, ponta: ponta, len: len, primeiro: g[0] });
      });
      ORDEM.forEach(function (sub, i) {
        var p = pos[sub], g = el("g", { transform: "translate(" + p[0] + " " + p[1] + ")" }, s);
        var r = el("rect", { x: -38, y: -26, width: 76, height: 52, rx: 16, fill: "#fff", stroke: "#C9C0F0", "stroke-width": 2.5 }, g);
        var t = txt(g, 0, 10, sub, { "text-anchor": "middle", "font-size": 30, "font-weight": 800, fill: "#3F2FA0" });
        var b = el("g", { transform: "translate(34 -24)" }, g);
        el("circle", { r: 14, fill: "#6551D1" }, b);
        txt(b, 0, 6, String(i + 1), { "text-anchor": "middle", "font-size": 16, "font-weight": 800, fill: "#fff" });
        cel[sub] = { r: r, b: b, i: i };
      });
      box._e = { setas: setas, cel: cel };
      desenha(box, 1000);
    }
    function desenha(box, t) {
      var o = box._e, dt = .6;
      ORDEM.forEach(function (sub, i) {
        var c = o.cel[sub], f = suave((t - .5 - i * dt) / .35);
        c.r.setAttribute("fill", f > .5 ? "#EFEBFF" : "#fff");
        c.r.setAttribute("stroke", f > .5 ? "#6551D1" : "#C9C0F0");
        c.b.setAttribute("opacity", f.toFixed(2));
      });
      o.setas.forEach(function (sa) {
        var i0 = o.cel[sa.primeiro].i, f = suave((t - .5 - i0 * dt + .25) / .8);
        sa.ln.setAttribute("stroke-dashoffset", (sa.len * (1 - f)).toFixed(1));
        sa.ponta.setAttribute("opacity", f > .95 ? 1 : 0);
      });
    }
    return {
      inicia: monta,
      zera: function (b) { para(b); monta(b); },
      roda: function (b) { if (!b._e) monta(b); laco(b, function (t) { desenha(b, t); }, 14); }
    };
  })());

  /* ---------------- tabela periódica (svg.qd-tp) e qd-tabela-monta ---------------- */
  var SIMB = ("H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr " +
    "Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu " +
    "Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr " +
    "Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og").split(" ");
  var AMETAL = { C: 1, N: 1, O: 1, F: 1, P: 1, S: 1, Cl: 1, Se: 1, Br: 1, I: 1, B: 1, Si: 1, As: 1, Te: 1, At: 1, Ts: 1 };
  var NOBRE = { He: 1, Ne: 1, Ar: 1, Kr: 1, Xe: 1, Rn: 1, Og: 1 };
  var INICIO = [0, 1, 3, 11, 19, 37, 55, 87];
  function lugar(z) {
    var p = 1;
    while (p < 7 && z >= INICIO[p + 1]) p++;
    var i = z - INICIO[p];
    if (p === 1) return { p: 1, g: z === 1 ? 1 : 18 };
    if (p <= 3) return { p: p, g: i < 2 ? i + 1 : i + 11 };
    if (p <= 5) return { p: p, g: i + 1 };
    if (i < 2) return { p: p, g: i + 1 };
    if (i < 17) return { p: p, g: 0, f: i - 2 };
    return { p: p, g: i - 13 };
  }
  var TL = 56, TC = 52;
  function xy(o) {
    if (o.g === 0) return [(o.f + 2) * TL + 40, 7 * TL + 30 + (o.p - 6) * TL + 46];
    return [(o.g - 1) * TL + 40, (o.p - 1) * TL + 46];
  }
  function desenhaTabela(svg) {
    var h = "", rot = (svg.dataset.rotulos || "").split(" ");
    if (rot.indexOf("grupos") >= 0) for (var g = 1; g <= 18; g++)
      h += '<text class="rot-g" x="' + ((g - 1) * TL + 40 + TC / 2) + '" y="34" text-anchor="middle">' + g + "</text>";
    if (rot.indexOf("periodos") >= 0) for (var p = 1; p <= 7; p++)
      h += '<text class="rot-p" x="20" y="' + ((p - 1) * TL + 46 + TC / 2 + 8) + '" text-anchor="middle">' + p + "</text>";
    [[6, "57–71"], [7, "89–103"]].forEach(function (c) {
      var x = 2 * TL + 40, y = (c[0] - 1) * TL + 46;
      h += '<g class="el lugar-f b-f g3 p' + c[0] + '"><rect x="' + x + '" y="' + y + '" width="' + TC + '" height="' + TC + '" rx="9"/>' +
        '<text class="s" x="' + (x + TC / 2) + '" y="' + (y + 33) + '" text-anchor="middle" style="font-size:12px">' + c[1] + "</text></g>";
    });
    for (var z = 1; z <= 118; z++) {
      var s = SIMB[z - 1], o = lugar(z), q = xy(o);
      var t = s === "H" ? "t-h" : NOBRE[s] ? "t-nobre" : AMETAL[s] ? "t-ametal" : "t-metal";
      var tr = o.g === 0 ? "t-int" : (o.g >= 3 && o.g <= 12) ? "t-trans" : "t-rep";
      var cl = "el " + t + " " + tr + " p" + o.p + (o.g ? " g" + o.g : (z < 72 ? " lan" : " act")) + " e-" + s;
      h += '<g class="' + cl + '" data-z="' + z + '"><rect x="' + q[0] + '" y="' + q[1] + '" width="' + TC + '" height="' + TC + '" rx="9"/>' +
        '<text class="z" x="' + (q[0] + 6) + '" y="' + (q[1] + 15) + '">' + z + "</text>" +
        '<text class="s" x="' + (q[0] + TC / 2) + '" y="' + (q[1] + 41) + '" text-anchor="middle">' + s + "</text></g>";
    }
    if (rot.indexOf("f") >= 0) {
      var y6 = 7 * TL + 76, y7 = y6 + TL;
      h += '<text class="rot-f" x="' + (2 * TL + 30) + '" y="' + (y6 + 34) + '" text-anchor="end">lantanídios</text>' +
        '<text class="rot-f" x="' + (2 * TL + 30) + '" y="' + (y7 + 34) + '" text-anchor="end">actinídios</text>';
    }
    svg.setAttribute("viewBox", "0 0 " + (18 * TL + 44) + " " + (9 * TL + 80));
    svg.insertAdjacentHTML("afterbegin", h);
  }
  function preparaTabelas() { document.querySelectorAll("svg.qd-tp").forEach(function (s) { if (!s.querySelector(".el")) desenhaTabela(s); }); }
  preparaTabelas();
  document.addEventListener("DOMContentLoaded", preparaTabelas);

  anima("qd-tabela-monta", {
    inicia: function () {},
    zera: function (svg) {
      svg._vez = (svg._vez || 0) + 1;
      svg.querySelectorAll(".el").forEach(function (g) { g.style.opacity = ""; });
      var c = svg.parentNode.querySelector("[data-contador]"); if (c) c.textContent = "118 elementos";
    },
    roda: function (svg) {
      var els = svg.querySelectorAll(".el[data-z]"), lugares = svg.querySelectorAll(".lugar-f");
      var c = svg.parentNode.querySelector("[data-contador]");
      if (parado()) return;
      var vez = svg._vez = (svg._vez || 0) + 1;
      els.forEach(function (g) { g.style.transition = "none"; g.style.opacity = "0"; });
      lugares.forEach(function (g) { g.style.opacity = "0"; });
      var z = 0;
      function proximo() {
        if (svg._vez !== vez) return;
        z++;
        if (z > 118) { lugares.forEach(function (g) { g.style.opacity = ""; }); if (c) c.textContent = "118 elementos"; return; }
        var g = svg.querySelector('.el[data-z="' + z + '"]');
        g.style.transition = "opacity .35s"; g.style.opacity = "1";
        if (c) c.textContent = "Z = " + z + " · " + g.querySelector(".s").textContent;
        setTimeout(proximo, z < 20 ? 220 : 55);
      }
      setTimeout(proximo, 300);
    }
  });

  /* ---------------- qd-barras (eletronegatividade em barras) ---------------- */
  // escala de Pauling usada na apostila (valores arredondados); gases nobres fora
  var EN = [
    [["H", 2.1, 1]],
    [["Li", 1.0, 1], ["Be", 1.5, 2], ["B", 2.0, 13], ["C", 2.5, 14], ["N", 3.0, 15], ["O", 3.5, 16], ["F", 4.0, 17]],
    [["Na", 0.9, 1], ["Mg", 1.2, 2], ["Al", 1.5, 13], ["Si", 1.8, 14], ["P", 2.1, 15], ["S", 2.5, 16], ["Cl", 3.0, 17]],
    [["K", 0.8, 1], ["Ca", 1.0, 2], ["Ga", 1.6, 13], ["Ge", 1.8, 14], ["As", 2.0, 15], ["Se", 2.4, 16], ["Br", 2.8, 17]]
  ];
  var COL = { 1: 0, 2: 1, 13: 2, 14: 3, 15: 4, 16: 5, 17: 6 };
  function virgula(v) { return v.toFixed(1).replace(".", ","); }
  anima("qd-barras", (function () {
    function monta(box) {
      var W = 7 * 118 + 70, H = 4 * 124 + 50, s = svgBase(box, W, H), barras = [];
      [1, 2, 13, 14, 15, 16, 17].forEach(function (g, i) { txt(s, 70 + i * 118 + 54, 24, String(g), { "text-anchor": "middle", "font-size": 20, "font-weight": 800, fill: "#5340B8" }); });
      EN.forEach(function (lin, p) {
        txt(s, 24, 50 + p * 124 + 70, String(p + 1), { "text-anchor": "middle", "font-size": 20, "font-weight": 800, fill: "#5340B8" });
        lin.forEach(function (e) {
          var x = 70 + COL[e[2]] * 118, y = 40 + p * 124, g = el("g", { transform: "translate(" + x + " " + y + ")" }, s);
          el("rect", { x: 0, y: 0, width: 108, height: 114, rx: 14, fill: "#fff", stroke: "#DCD6F3", "stroke-width": 2 }, g);
          var cor = e[1] >= 3.5 ? "#3F2FA0" : e[1] >= 2.5 ? "#6551D1" : e[1] >= 1.8 ? "#8C7BEA" : "#C9C0F0";
          var b = el("rect", { x: 62, y: 104, width: 32, height: 0, rx: 6, fill: cor }, g);
          txt(g, 12, 34, e[0], { "font-size": 28, "font-weight": 800, fill: "#292B2C" });
          var v = txt(g, 12, 100, virgula(e[1]), { "font-size": 22, "font-weight": 700, fill: "#5E5A70" });
          barras.push({ b: b, h: e[1] / 4 * 90, v: v });
        });
      });
      box._e = { barras: barras };
      desenha(box, 1000);
    }
    function desenha(box, t) {
      var f = suave((t - .3) / 2.6);
      box._e.barras.forEach(function (o) {
        var h = o.h * f;
        o.b.setAttribute("y", (104 - h).toFixed(1)); o.b.setAttribute("height", h.toFixed(1));
        o.v.setAttribute("opacity", f > .9 ? 1 : .35);
      });
    }
    return {
      inicia: monta,
      zera: function (b) { para(b); monta(b); },
      roda: function (b) { if (!b._e) monta(b); laco(b, function (t) { desenha(b, t); }, 3.5); }
    };
  })());

  /* ---------------- qd-cabo (o par de elétrons da ligação) ---------------- */
  anima("qd-cabo", (function () {
    function monta(box) {
      var lig = (box.dataset.ligacoes || "").split(";").filter(Boolean).map(function (l) { var x = l.split(","); return [x[0], x[1], +x[2], +x[3]]; });
      var W = +box.dataset.w || 700, DY = 150, H = lig.length * DY, s = svgBase(box, W, H), linhas = [];
      lig.forEach(function (l, i) {
        var y = i * DY + 70, xa = 150, xb = W - 150, g = el("g", {}, s);
        var nuvem = el("ellipse", { cx: (xa + xb) / 2, cy: y, rx: (xb - xa) / 2 + 30, ry: 52, fill: "#EFEBFF", stroke: "#C9C0F0", "stroke-width": 2 }, g);
        [[xa, l[0], l[2]], [xb, l[1], l[3]]].forEach(function (a) {
          el("circle", { cx: a[0], cy: y, r: 44, fill: "#FFD10C", stroke: "#B88A00", "stroke-width": 2.5 }, g);
          txt(g, a[0], y + 11, a[1], { "text-anchor": "middle", "font-size": 32, "font-weight": 800, fill: "#5A4300" });
          txt(g, a[0], y + 72, virgula(a[2]), { "text-anchor": "middle", "font-size": 22, "font-weight": 700, fill: "#5E5A70" });
        });
        var par = el("g", {}, g);
        eletron(par, 11).setAttribute("transform", "translate(0 -13)");
        eletron(par, 11).setAttribute("transform", "translate(0 13)");
        var alvo = (l[3] - l[2]) / 3 * ((xb - xa) / 2 - 64);
        linhas.push({ par: par, nuvem: nuvem, y: y, cx: (xa + xb) / 2, alvo: alvo, fase: i * 1.3 });
      });
      box._e = { linhas: linhas };
      desenha(box, 0, 0);
    }
    function desenha(box, t, f) {
      box._e.linhas.forEach(function (o) {
        var dx = o.alvo * suave(f), vib = 1.5 * Math.sin(t * 3.1 + o.fase);
        o.par.setAttribute("transform", "translate(" + (o.cx + dx + vib).toFixed(1) + " " + o.y + ")");
        o.nuvem.setAttribute("cx", (o.cx + dx * .55).toFixed(1));
      });
    }
    return {
      inicia: monta,
      zera: function (b) { para(b); monta(b); },
      roda: function (b) { if (!b._e) monta(b); laco(b, function (t) { desenha(b, t, (t - .8) / 2.4); }); }
    };
  })());

  /* ---------------- qd-serra (eletronegatividade × número atômico) ---------------- */
  // valores de Pauling (os mesmos da escala da apostila), do H (Z = 1) ao Ba (Z = 56); null = gás nobre, sem valor
  var SERRA = [2.1, null, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0, null, 0.9, 1.2, 1.5, 1.8, 2.1, 2.5, 3.0, null,
    0.8, 1.0, 1.3, 1.5, 1.6, 1.6, 1.5, 1.8, 1.8, 1.8, 1.9, 1.6, 1.6, 1.8, 2.0, 2.4, 2.8, null,
    0.8, 1.0, 1.2, 1.4, 1.6, 1.8, 1.9, 2.2, 2.2, 2.2, 1.9, 1.7, 1.7, 1.8, 1.9, 2.1, 2.5, null, 0.7, 0.9];
  anima("qd-serra", (function () {
    function monta(box) {
      var W = +box.dataset.w || 980, H = +box.dataset.h || 420, s = svgBase(box, W, H), x0 = 70, y0 = H - 50, sx = (W - x0 - 20) / 56, sy = (H - 90) / 4;
      function X(z) { return x0 + (z - .5) * sx; }
      function Y(v) { return y0 - v * sy; }
      for (var v = 1; v <= 4; v++) {
        el("line", { x1: x0, y1: Y(v), x2: W - 10, y2: Y(v), stroke: "#E4DEFB", "stroke-width": 2 }, s);
        txt(s, x0 - 12, Y(v) + 7, virgula(v), { "text-anchor": "end", "font-size": 20, fill: "#5E5A70" });
      }
      el("line", { x1: x0, y1: y0, x2: W - 10, y2: y0, stroke: "#292B2C", "stroke-width": 3 }, s);
      el("line", { x1: x0, y1: y0, x2: x0, y2: 20, stroke: "#292B2C", "stroke-width": 3 }, s);
      [10, 20, 30, 40, 50].forEach(function (z) { txt(s, X(z), y0 + 30, String(z), { "text-anchor": "middle", "font-size": 20, fill: "#5E5A70" }); });
      txt(s, W - 10, y0 + 30, "Z", { "text-anchor": "end", "font-size": 22, "font-weight": 800, fill: "#292B2C" });
      // trechos entre gases nobres
      var tre = [], atual = [];
      SERRA.forEach(function (v, i) { if (v === null) { if (atual.length) tre.push(atual); atual = []; } else atual.push([X(i + 1), Y(v)]); });
      if (atual.length) tre.push(atual);
      var cam = tre.map(function (p) {
        var d = p.map(function (q, i) { return (i ? "L" : "M") + q[0].toFixed(1) + " " + q[1].toFixed(1); }).join("");
        var pa = el("path", { d: d, fill: "none", stroke: "#6551D1", "stroke-width": 5, "stroke-linejoin": "round", "stroke-linecap": "round" }, s);
        var len = pa.getTotalLength ? pa.getTotalLength() : 600;
        pa.setAttribute("stroke-dasharray", len);
        return { pa: pa, len: len, x0: p[0][0], x1: p[p.length - 1][0] };
      });
      var marcas = [];
      [[9, "F"], [17, "Cl"], [35, "Br"], [53, "I"]].forEach(function (m) {
        var g = el("g", {}, s); el("circle", { cx: X(m[0]), cy: Y(SERRA[m[0] - 1]), r: 7, fill: "#FFD10C", stroke: "#B88A00", "stroke-width": 2 }, g);
        txt(g, X(m[0]), Y(SERRA[m[0] - 1]) - 16, m[1], { "text-anchor": "middle", "font-size": 22, "font-weight": 800, fill: "#3F2FA0" }); marcas.push({ g: g, x: X(m[0]) });
      });
      [[3, "Li"], [11, "Na"], [19, "K"], [37, "Rb"], [55, "Cs"]].forEach(function (m) {
        var g = el("g", {}, s); el("circle", { cx: X(m[0]), cy: Y(SERRA[m[0] - 1]), r: 6, fill: "#fff", stroke: "#6551D1", "stroke-width": 3 }, g);
        txt(g, X(m[0]), Y(SERRA[m[0] - 1]) + 32, m[1], { "text-anchor": "middle", "font-size": 20, "font-weight": 800, fill: "#5E5A70" }); marcas.push({ g: g, x: X(m[0]) });
      });
      box._e = { cam: cam, marcas: marcas, x0: x0, W: W };
      desenha(box, 1000);
    }
    function desenha(box, t) {
      var o = box._e, xr = o.x0 + (o.W - o.x0) * Math.max(0, Math.min(1, (t - .3) / 7));
      o.cam.forEach(function (c) {
        var f = Math.max(0, Math.min(1, (xr - c.x0) / Math.max(1, c.x1 - c.x0)));
        c.pa.setAttribute("stroke-dashoffset", (c.len * (1 - f)).toFixed(1));
      });
      o.marcas.forEach(function (m) { m.g.setAttribute("opacity", xr >= m.x ? 1 : 0); });
    }
    return {
      inicia: monta,
      zera: function (b) { para(b); monta(b); },
      roda: function (b) { if (!b._e) monta(b); laco(b, function (t) { desenha(b, t); }, 8); }
    };
  })());

  document.addEventListener("DOMContentLoaded", function () {
    ["qd-camadas", "qd-enche", "qd-pauling", "qd-barras", "qd-cabo", "qd-serra"].forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
