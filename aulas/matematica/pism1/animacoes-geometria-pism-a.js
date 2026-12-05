/* Animações de Geometria plana do PISM I, primeira metade (Matemática): ângulos e paralelismo, triângulos, semelhança e Tales.
   Base: aulas/matematica/if/animacoes-geometria-a.js (mesma fábrica "registra"); nomes com o prefixo gpa- para não colidir.
   Regra: só se movem na tela aberta (.slide.ativo) e depois que a figura aparece (data-anima-passo).
   Com prefers-reduced-motion, cada figura fica parada no quadro que mostra o conteúdo.
   - gpa-relogio: o ponteiro das horas passa por 3 h, 6 h, 2 h, 5 h e 4 h; o ângulo e o nome mudam (reto, raso, agudo, obtuso).
   - gpa-opostos: uma reta gira em torno do cruzamento; os opostos pelo vértice ficam sempre iguais e os vizinhos somam 180°.
   - gpa-transversal: a transversal balança; os oito ângulos (a até h, como na apostila) têm só dois valores.
     Acende o par do último cartão mostrado no slide ([data-par="a,e"]).
   - gpa-bico: o vértice P do bico desliza entre as paralelas; x é sempre a soma das duas partes (alternos internos).
   - gpa-triangulo-180: as pontas A e B viajam até C e formam, com C, um ângulo raso.
   - gpa-varetas: o lado x varia entre as varetas de 5 e 9; o triângulo só fecha entre 4 e 14.
   - gpa-rigidez: o quadrado de varetas se deforma num losango; o triângulo (LLL) não muda.
   - gpa-pontos: o vértice C anda; medianas, bissetrizes, mediatrizes ou alturas (data-tipo) sempre se cruzam num ponto.
   - gpa-mediana-hip: o vértice A anda pela semicircunferência de diâmetro BC; o ângulo em A é reto e MA = MB = MC.
   - gpa-tales-feixe: a segunda transversal inclina; os segmentos mudam, a razão não muda.
   - gpa-paralela: a paralela DE desliza no triângulo ABC; AD/AB e DE/BC são sempre iguais.
   - gpa-sombra: o sol baixa; as sombras crescem, mas altura ÷ sombra é igual para a pessoa e o prédio.
   - gpa-semelhanca-k: o triângulo cresce com k = 1, 2, 3; perímetro × k e área × k² (k² cópias cabem dentro). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "Figtree,'Segoe UI',sans-serif";
  var AZUL = "#2F6BFF", AZUL_F = "#1E4FD8", ROXO = "#6551D1", ROXO_T = "#3F2FA0", LILAS = "#8C7BEA", CINZA = "#5E5A70",
      LINHA = "#292B2C", AMARELO = "#FFD10C", VERDE = "#1F9D62", VERMELHO = "#C2384F";
  var nomes = [];

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-family": FONTE }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function svg(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: w, height: h, style: "overflow:visible;display:block", "aria-hidden": "true" }, box);
  }
  function reduz() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function ativo(box) { var s = box.closest(".slide"); return !!(s && s.classList.contains("ativo")); }
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
  function rad(g) { return g * Math.PI / 180; }
  function grau(r) { return r * 180 / Math.PI; }
  function num(v, d) { return v.toFixed(d === undefined ? 0 : d).replace(".", ","); }
  function pol(cx, cy, r, g) { return [cx + r * Math.cos(rad(g)), cy - r * Math.sin(rad(g))]; }
  function dirg(P, Q) { return grau(Math.atan2(P[1] - Q[1], Q[0] - P[0])); } // direção de P para Q, em graus (y para cima)
  function arco(cx, cy, r, g1, g2) {
    var a = pol(cx, cy, r, g1), b = pol(cx, cy, r, g2), grande = (((g2 - g1) % 360) + 360) % 360 > 180 ? 1 : 0;
    return "M" + a[0].toFixed(1) + " " + a[1].toFixed(1) + " A" + r + " " + r + " 0 " + grande + " 0 " + b[0].toFixed(1) + " " + b[1].toFixed(1);
  }
  function setor(cx, cy, r, g1, g2) { return "M" + cx.toFixed(1) + " " + cy.toFixed(1) + " L" + arco(cx, cy, r, g1, g2).slice(1) + " Z"; }
  function pts(l) { return l.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" "); }
  function linha(e, P, Q) { e.setAttribute("x1", P[0].toFixed(1)); e.setAttribute("y1", P[1].toFixed(1)); e.setAttribute("x2", Q[0].toFixed(1)); e.setAttribute("y2", Q[1].toFixed(1)); }
  function poe(e, x, y) { e.setAttribute("x", x.toFixed(1)); e.setAttribute("y", y.toFixed(1)); }
  function dist(P, Q) { return Math.hypot(P[0] - Q[0], P[1] - Q[1]); }
  function mix(P, Q, u) { return [P[0] + (Q[0] - P[0]) * u, P[1] + (Q[1] - P[1]) * u]; }
  function chave(lista, t) {
    var T = lista[lista.length - 1][0];
    t = t % T;
    for (var i = 1; i < lista.length; i++) {
      if (t <= lista[i][0]) {
        var a = lista[i - 1], b = lista[i];
        return a[1] + (b[1] - a[1]) * suave((t - a[0]) / (b[0] - a[0] || 1));
      }
    }
    return lista[lista.length - 1][1];
  }
  function registra(nome, monta, desenha, t0, tParado) {
    nomes.push(nome);
    window.QuarksAnimacoes[nome] = {
      inicia: function (box) { box._e = monta(box); desenha(box._e, t0); },
      roda: function (box) {
        if (!box._e) box._e = monta(box);
        var id = (box._id || 0) + 1;
        box._id = id;
        if (reduz()) { desenha(box._e, tParado); return; }
        var ini = null;
        function quadro(agora) {
          if (box._id !== id) return;
          if (!ativo(box)) { box._id++; return; }
          if (ini === null) ini = agora;
          desenha(box._e, t0 + (agora - ini) / 1000);
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._id = (box._id || 0) + 1; if (box._e) desenha(box._e, t0); }
    };
  }
  function nomeAngulo(g) { return g >= 179.5 ? "raso" : Math.abs(g - 90) < .6 ? "reto" : g < 90 ? "agudo" : "obtuso"; }

  /* ---------- 1. O relógio: o ângulo entre os ponteiros ---------- */
  registra("gpa-relogio", function (box) {
    var s = svg(box, 560, 600), O = [280, 300], R = 230;
    el("circle", { cx: O[0], cy: O[1], r: R, fill: "#fff", stroke: LINHA, "stroke-width": 6 }, s);
    for (var h = 0; h < 12; h++) {
      var p1 = pol(O[0], O[1], R - 12, 90 - 30 * h), p2 = pol(O[0], O[1], R - 34, 90 - 30 * h);
      el("line", { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], stroke: LINHA, "stroke-width": 5, "stroke-linecap": "round" }, s);
      var pn = pol(O[0], O[1], R - 64, 90 - 30 * h);
      txt(s, pn[0], pn[1] + 11, String(h || 12), { "text-anchor": "middle", "font-size": 30, "font-weight": 700, fill: CINZA });
    }
    var set = el("path", { fill: "rgba(47,107,255,.18)", stroke: AZUL, "stroke-width": 4 }, s);
    el("line", { x1: O[0], y1: O[1], x2: O[0], y2: O[1] - R + 105, stroke: ROXO, "stroke-width": 9, "stroke-linecap": "round" }, s);
    var hora = el("line", { x1: O[0], y1: O[1], stroke: LINHA, "stroke-width": 13, "stroke-linecap": "round" }, s);
    el("circle", { cx: O[0], cy: O[1], r: 12, fill: AMARELO, stroke: LINHA, "stroke-width": 3 }, s);
    var med = txt(s, 280, -10, "", { "text-anchor": "middle", "font-size": 44, "font-weight": 800, fill: ROXO_T, style: "font-variant-numeric:tabular-nums" });
    var hr = txt(s, 280, 590, "", { "text-anchor": "middle", "font-size": 34, "font-weight": 800, fill: AZUL_F });
    return { O: O, R: R, set: set, hora: hora, med: med, hr: hr };
  }, function (e, t) {
    var h = chave([[0, 3], [2.6, 3], [4.2, 6], [6.8, 6], [8.6, 2], [11.2, 2], [13, 5], [15.6, 5], [17.2, 4], [20.4, 4], [22, 3]], t);
    var g = 30 * h, menor = Math.min(g, 360 - g), P = pol(e.O[0], e.O[1], e.R - 90, 90 - g);
    linha(e.hora, e.O, P);
    e.set.setAttribute("d", setor(e.O[0], e.O[1], 70, 90 - Math.max(g, .1), 90));
    var parado = Math.abs(h - Math.round(h)) < .02;
    e.med.textContent = num(menor) + "° · " + nomeAngulo(menor);
    e.hr.textContent = parado ? Math.round(h) + " h: " + Math.round(h) + " × 30° = " + Math.round(menor) + "°" : "";
  }, 0, 17.5);

  /* ---------- 2. Opostos pelo vértice ---------- */
  registra("gpa-opostos", function (box) {
    var s = svg(box, 720, 460), O = [360, 220];
    var sA = el("path", { fill: "rgba(47,107,255,.2)", stroke: AZUL, "stroke-width": 4 }, s);
    var sB = el("path", { fill: "rgba(47,107,255,.2)", stroke: AZUL, "stroke-width": 4 }, s);
    var sC = el("path", { fill: "rgba(140,123,234,.18)", stroke: LILAS, "stroke-width": 4 }, s);
    el("line", { x1: 20, y1: O[1], x2: 700, y2: O[1], stroke: LINHA, "stroke-width": 6, "stroke-linecap": "round" }, s);
    var r2 = el("line", { stroke: ROXO, "stroke-width": 6, "stroke-linecap": "round" }, s);
    el("circle", { cx: O[0], cy: O[1], r: 9, fill: AMARELO, stroke: LINHA, "stroke-width": 3 }, s);
    var la = txt(s, 0, 0, "α", { "text-anchor": "middle", "font-size": 36, "font-weight": 800, "font-style": "italic", fill: AZUL_F });
    var lb = txt(s, 0, 0, "β", { "text-anchor": "middle", "font-size": 36, "font-weight": 800, "font-style": "italic", fill: AZUL_F });
    var lc = txt(s, 0, 0, "γ", { "text-anchor": "middle", "font-size": 36, "font-weight": 800, "font-style": "italic", fill: ROXO });
    var placa = txt(s, 360, 450, "", { "text-anchor": "middle", "font-size": 34, "font-weight": 800, fill: ROXO_T, style: "font-variant-numeric:tabular-nums" });
    return { O: O, sA: sA, sB: sB, sC: sC, r2: r2, la: la, lb: lb, lc: lc, placa: placa };
  }, function (e, t) {
    var a = chave([[0, 50], [2.5, 50], [6, 75], [8.5, 75], [12, 35], [14.5, 35], [18, 50]], t), O = e.O;
    linha(e.r2, pol(O[0], O[1], 215, a), pol(O[0], O[1], -215, a));
    e.sA.setAttribute("d", setor(O[0], O[1], 70, 0, a));
    e.sB.setAttribute("d", setor(O[0], O[1], 70, 180, 180 + a));
    e.sC.setAttribute("d", setor(O[0], O[1], 56, a, 180));
    var m;
    m = pol(O[0], O[1], 100, a / 2); poe(e.la, m[0], m[1] + 12);
    m = pol(O[0], O[1], 100, 180 + a / 2); poe(e.lb, m[0], m[1] + 12);
    m = pol(O[0], O[1], 90, (a + 180) / 2); poe(e.lc, m[0], m[1] + 12);
    var ag = Math.round(a);
    e.placa.textContent = "α = β = " + ag + "°   ·   γ = " + (180 - ag) + "°   ·   α + γ = 180°";
  }, 0, 0);

  /* ---------- 3. Paralelas e transversal: a até h, só dois valores ---------- */
  registra("gpa-transversal", function (box) {
    var s = svg(box, 860, 500), Y1 = 120, Y2 = 340;
    [Y1, Y2].forEach(function (y, i) {
      el("line", { x1: 20, y1: y, x2: 800, y2: y, stroke: LINHA, "stroke-width": 6, "stroke-linecap": "round" }, s);
      txt(s, 816, y + 13, i ? "s" : "r", { "font-size": 40, "font-style": "italic", "font-weight": 700, fill: LINHA });
    });
    var reta = el("line", { stroke: ROXO, "stroke-width": 6, "stroke-linecap": "round" }, s);
    var tl = txt(s, 0, 0, "t", { "font-size": 40, "font-style": "italic", "font-weight": 700, fill: ROXO });
    var arcos = [], rot = [];
    for (var i = 0; i < 8; i++) {
      arcos.push(el("path", { "stroke-width": 4 }, s));
      rot.push(txt(s, 0, 0, "", { "text-anchor": "middle", "dominant-baseline": "central", "font-size": 32, "font-weight": 800 }));
    }
    var placa = txt(s, 430, 492, "", { "text-anchor": "middle", "font-size": 30, "font-weight": 800, fill: ROXO_T, style: "font-variant-numeric:tabular-nums" });
    return { box: box, reta: reta, tl: tl, arcos: arcos, rot: rot, placa: placa, Y: [Y1, Y2] };
  }, function (e, t) {
    var a = 60 + 9 * Math.sin(2 * Math.PI * t / 8), c = [430, 230];
    var p1 = pol(c[0], c[1], 215, a), p2 = pol(c[0], c[1], -215, a);
    linha(e.reta, p1, p2);
    poe(e.tl, p1[0] + 14, p1[1] + 26);
    var sl = e.box.closest(".slide"), acesos = [];
    if (sl) {
      var vis = sl.querySelectorAll("[data-par].mostra");
      if (vis.length) acesos = vis[vis.length - 1].dataset.par.split(",");
    }
    var letras = "abcdefgh", k = 0, cot = Math.cos(rad(a)) / Math.sin(rad(a));
    e.Y.forEach(function (y) {
      var x = c[0] - (y - c[1]) * cot;
      [[0, a], [a, 180], [180, 180 + a], [180 + a, 360]].forEach(function (par, j) {
        var agudo = j % 2 === 0, letra = letras[k], aceso = acesos.indexOf(letra) >= 0, apaga = acesos.length && !aceso;
        e.arcos[k].setAttribute("d", setor(x, y, agudo ? 54 : 42, par[0], par[1]));
        e.arcos[k].setAttribute("fill", aceso ? "rgba(255,209,12,.55)" : agudo ? "rgba(47,107,255,.16)" : "rgba(140,123,234,.16)");
        e.arcos[k].setAttribute("stroke", aceso ? "#B58F00" : agudo ? AZUL : LILAS);
        e.arcos[k].style.opacity = apaga ? .35 : 1;
        var m = pol(x, y, agudo ? 84 : 72, (par[0] + par[1]) / 2);
        poe(e.rot[k], m[0], m[1]);
        e.rot[k].setAttribute("fill", agudo ? AZUL_F : ROXO);
        e.rot[k].style.opacity = apaga ? .35 : 1;
        e.rot[k].textContent = letra;
        k++;
      });
    });
    var ag = Math.round(a);
    e.placa.textContent = ("agudos: " + ag + "° · obtusos: " + (180 - ag) + "° · soma 180°").replace(/ /g, " ");
  }, 0, 0);

  /* ---------- 4. O bico entre as paralelas ---------- */
  registra("gpa-bico", function (box) {
    var s = svg(box, 760, 470), Y1 = 60, Y2 = 400, A = [130, Y1], B = [190, Y2];
    [Y1, Y2].forEach(function (y, i) {
      el("line", { x1: 10, y1: y, x2: 720, y2: y, stroke: LINHA, "stroke-width": 6, "stroke-linecap": "round" }, s);
      txt(s, 732, y + 12, i ? "s" : "r", { "font-size": 38, "font-style": "italic", "font-weight": 700, fill: LINHA });
    });
    var par = el("line", { stroke: CINZA, "stroke-width": 4, "stroke-dasharray": "14 11" }, s);
    var sA = el("path", { fill: "rgba(47,107,255,.22)", stroke: AZUL, "stroke-width": 4 }, s);
    var sB = el("path", { fill: "rgba(140,123,234,.24)", stroke: LILAS, "stroke-width": 4 }, s);
    var pA = el("path", { fill: "rgba(47,107,255,.22)", stroke: AZUL, "stroke-width": 4 }, s);
    var pB = el("path", { fill: "rgba(140,123,234,.24)", stroke: LILAS, "stroke-width": 4 }, s);
    var caminho = el("polyline", { fill: "none", stroke: ROXO, "stroke-width": 7, "stroke-linejoin": "round", "stroke-linecap": "round" }, s);
    var P = el("circle", { r: 10, fill: AMARELO, stroke: LINHA, "stroke-width": 3 }, s);
    var Pt = txt(s, 0, 0, "P", { "font-size": 34, "font-weight": 800, fill: ROXO_T });
    var tA = txt(s, 0, 0, "", { "font-size": 28, "font-weight": 800, fill: AZUL_F });
    var tB = txt(s, 0, 0, "", { "font-size": 28, "font-weight": 800, fill: ROXO });
    var placa = txt(s, 740, 462, "", { "text-anchor": "end", "font-size": 36, "font-weight": 800, fill: ROXO_T, style: "font-variant-numeric:tabular-nums" });
    return { A: A, B: B, par: par, sA: sA, sB: sB, pA: pA, pB: pB, caminho: caminho, P: P, Pt: Pt, tA: tA, tB: tB, placa: placa };
  }, function (e, t) {
    var px = chave([[0, 470], [3, 470], [6.5, 380], [9.5, 380], [13, 520], [16, 520], [18.5, 470]], t);
    var py = chave([[0, 220], [3, 220], [6.5, 190], [9.5, 190], [13, 250], [16, 250], [18.5, 220]], t);
    var P = [px, py], A = e.A, B = e.B;
    e.caminho.setAttribute("points", pts([A, P, B]));
    e.P.setAttribute("cx", px); e.P.setAttribute("cy", py);
    poe(e.Pt, px + 18, py + 8);
    linha(e.par, [px - 300, py], [px + 180, py]);
    var gA = dirg(A, P), gB = dirg(B, P); // gA < 0 (desce), gB > 0 (sobe)
    var alfa = -gA, beta = gB;
    e.sA.setAttribute("d", setor(A[0], A[1], 64, gA, 0));
    e.sB.setAttribute("d", setor(B[0], B[1], 64, 0, gB));
    e.pA.setAttribute("d", setor(px, py, 58, 180, 180 + alfa));
    e.pB.setAttribute("d", setor(px, py, 58, 180 - beta, 180));
    poe(e.tA, A[0] + 70, A[1] + 34); e.tA.textContent = num(alfa) + "°";
    poe(e.tB, B[0] + 72, B[1] - 12); e.tB.textContent = num(beta) + "°";
    e.placa.textContent = "x = " + num(alfa) + "° + " + num(beta) + "° = " + num(Math.round(alfa) + Math.round(beta)) + "°";
  }, 0, 0);

  /* ---------- 5. Soma dos ângulos do triângulo ---------- */
  registra("gpa-triangulo-180", function (box) {
    var s = svg(box, 820, 470), A = [110, 420], B = [720, 420], C = [470, 140];
    var dAC = dirg(A, C), dBC = dirg(B, C), dCA = dAC + 180, dCB = dBC + 180;
    var par = el("line", { x1: C[0] - 380, y1: C[1], x2: C[0] + 330, y2: C[1], stroke: CINZA, "stroke-width": 4, "stroke-dasharray": "14 12" }, s);
    el("polygon", { points: pts([A, B, C]), fill: "rgba(47,107,255,.06)", stroke: LINHA, "stroke-width": 5, "stroke-linejoin": "round" }, s);
    function cunha(cor, g1, g2, letra) {
      var g = el("g", {}, s);
      el("path", { d: setor(0, 0, 70, g1, g2), fill: cor, "fill-opacity": .85, stroke: "#fff", "stroke-width": 3 }, g);
      var m = pol(0, 0, 46, (g1 + g2) / 2);
      txt(g, m[0], m[1] + 10, letra, { "text-anchor": "middle", "font-size": 28, "font-weight": 800, "font-style": "italic", fill: cor === AMARELO ? LINHA : "#fff" });
      return g;
    }
    var wC = cunha(AMARELO, dCA, dCB, "γ"); wC.setAttribute("transform", "translate(" + C + ")");
    var wA = cunha(AZUL, 0, dAC, "α"), wB = cunha(LILAS, dBC, 180, "β");
    [["A", A, -34, 22], ["B", B, 30, 22], ["C", C, 0, -26]].forEach(function (v) {
      txt(s, v[1][0] + v[2], v[1][1] + v[3] + 12, v[0], { "text-anchor": "middle", "font-size": 40, "font-weight": 800, fill: ROXO_T });
    });
    var raso = txt(s, C[0], C[1] - 76, "α + β + γ = 180°", { "text-anchor": "middle", "font-size": 40, "font-weight": 800, fill: ROXO_T });
    return { A: A, B: B, C: C, wA: wA, wB: wB, par: par, raso: raso };
  }, function (e, t) {
    var u = chave([[0, 0], [1.8, 0], [4.6, 1], [8.6, 1], [11.2, 0]], t);
    function leva(w, V) {
      var x = V[0] + (e.C[0] - V[0]) * u, y = V[1] + (e.C[1] - V[1]) * u;
      w.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + (180 * u).toFixed(1) + ")");
    }
    leva(e.wA, e.A); leva(e.wB, e.B);
    e.par.style.opacity = u; e.raso.style.opacity = Math.max(0, (u - .85) / .15);
  }, 0, 6);

  /* ---------- 6. Condição de existência: varetas de 5 e 9 ---------- */
  registra("gpa-varetas", function (box) {
    var s = svg(box, 820, 470), u = 40, A = [130, 380];
    var base = el("line", { stroke: LINHA, "stroke-width": 9, "stroke-linecap": "round" }, s);
    var v5 = el("line", { stroke: AZUL, "stroke-width": 9, "stroke-linecap": "round" }, s);
    var v9 = el("line", { stroke: ROXO, "stroke-width": 9, "stroke-linecap": "round" }, s);
    var t5 = txt(s, 0, 0, "5", { "text-anchor": "middle", "font-size": 32, "font-weight": 800, fill: AZUL_F });
    var t9 = txt(s, 0, 0, "9", { "text-anchor": "middle", "font-size": 32, "font-weight": 800, fill: ROXO });
    var tx = txt(s, 0, 0, "", { "text-anchor": "middle", "font-size": 32, "font-weight": 800, fill: LINHA, style: "font-variant-numeric:tabular-nums" });
    var placa = txt(s, 410, 40, "", { "text-anchor": "middle", "font-size": 36, "font-weight": 800, style: "font-variant-numeric:tabular-nums" });
    var C = el("circle", { r: 9, fill: AMARELO, stroke: LINHA, "stroke-width": 3 }, s);
    return { u: u, A: A, base: base, v5: v5, v9: v9, t5: t5, t9: t9, tx: tx, placa: placa, C: C };
  }, function (e, t) {
    var x = chave([[0, 8], [2.4, 8], [5, 4], [7.4, 4], [8.6, 3], [11, 3], [14, 11], [16.4, 11], [18.6, 14], [21, 14], [22.2, 15], [24.6, 15], [27.4, 8]], t);
    var u = e.u, A = e.A, B = [A[0] + x * u, A[1]], C, P5, P9, fecha = x > 4.02 && x < 13.98;
    linha(e.base, A, B);
    if (x > 3.98 && x < 14.02) {
      var cx = (x * x + 25 - 81) / (2 * x), cy = Math.sqrt(Math.max(0, 25 - cx * cx));
      C = [A[0] + cx * u, A[1] - cy * u]; P5 = C; P9 = C;
    } else if (x <= 3.98) { // as duas varetas deitadas para cima não se encontram: 5 + x < 9
      P5 = pol(A[0], A[1], 5 * u, 100); P9 = pol(B[0], B[1], 9 * u, 104);
    } else { // 5 + 9 < x: deitadas sobre a base, não alcançam
      P5 = [A[0] + 5 * u, A[1] - 6]; P9 = [B[0] - 9 * u, B[1] - 6];
    }
    linha(e.v5, A, P5); linha(e.v9, B, P9);
    var m5 = mix(A, P5, .5), m9 = mix(B, P9, .5);
    poe(e.t5, m5[0] - 22, m5[1] - 8); poe(e.t9, m9[0] + 26, m9[1] - 8);
    poe(e.tx, (A[0] + B[0]) / 2, A[1] + 50); e.tx.textContent = "x = " + num(x, 1);
    e.C.style.display = C && fecha ? "" : "none";
    if (C) { e.C.setAttribute("cx", C[0].toFixed(1)); e.C.setAttribute("cy", C[1].toFixed(1)); }
    var deita = Math.abs(x - 4) < .02 || Math.abs(x - 14) < .02;
    e.placa.textContent = fecha ? "4 < x < 14: fecha o triângulo" : deita ? "x = " + num(x) + ": as varetas ficam deitadas" : "não fecha";
    e.placa.setAttribute("fill", fecha ? VERDE : VERMELHO);
  }, 0, 0);

  /* ---------- 7. Rigidez: o triângulo não muda, o quadrado vira losango ---------- */
  registra("gpa-rigidez", function (box) {
    var s = svg(box, 820, 380), L = 220;
    var quad = el("polygon", { fill: "rgba(140,123,234,.14)", stroke: ROXO, "stroke-width": 8, "stroke-linejoin": "round" }, s);
    var tri = el("polygon", { fill: "rgba(47,107,255,.14)", stroke: AZUL, "stroke-width": 8, "stroke-linejoin": "round" }, s);
    var nos = [];
    for (var i = 0; i < 7; i++) nos.push(el("circle", { r: 10, fill: "#fff", stroke: LINHA, "stroke-width": 4 }, s));
    txt(s, 170, 372, "quadrado de varetas: deforma", { "text-anchor": "middle", "font-size": 26, "font-weight": 800, fill: ROXO });
    txt(s, 630, 372, "triângulo (LLL): rígido", { "text-anchor": "middle", "font-size": 26, "font-weight": 800, fill: AZUL_F });
    return { L: L, quad: quad, tri: tri, nos: nos };
  }, function (e, t) {
    var g = 90 - 28 * (1 - Math.cos(2 * Math.PI * t / 6)) / 2, L = e.L, P0 = [60, 320], P1 = [60 + L, 320];
    var d = pol(0, 0, L, g), P2 = [P1[0] + d[0], P1[1] + d[1]], P3 = [P0[0] + d[0], P0[1] + d[1]];
    e.quad.setAttribute("points", pts([P0, P1, P2, P3]));
    var T = [[520, 320], [740, 320], [630, 130]];
    var sacode = Math.sin(2 * Math.PI * t / 6) * 1.2; // só um tremor: o triângulo não muda de forma
    T = T.map(function (p) { return [p[0], p[1] + sacode * (p[1] < 300 ? 1 : 0)]; });
    e.tri.setAttribute("points", pts(T));
    [P0, P1, P2, P3].concat(T).forEach(function (p, i) { e.nos[i].setAttribute("cx", p[0].toFixed(1)); e.nos[i].setAttribute("cy", p[1].toFixed(1)); });
  }, 0, 1.5);

  /* ---------- 8. Pontos notáveis: as três linhas sempre se cruzam ---------- */
  function intersecao(P1, d1, P2, d2) {
    var den = d1[0] * d2[1] - d1[1] * d2[0];
    var u = ((P2[0] - P1[0]) * d2[1] - (P2[1] - P1[1]) * d2[0]) / den;
    return [P1[0] + u * d1[0], P1[1] + u * d1[1]];
  }
  function pe(P, Q, R) { // pé da perpendicular de P sobre a reta QR
    var d = [R[0] - Q[0], R[1] - Q[1]], u = ((P[0] - Q[0]) * d[0] + (P[1] - Q[1]) * d[1]) / (d[0] * d[0] + d[1] * d[1]);
    return [Q[0] + u * d[0], Q[1] + u * d[1]];
  }
  function recorta(P, d, W, H) { // trecho da reta P + t·d dentro do retângulo [0, W] × [0, H]
    var lo = -1e4, hi = 1e4;
    [[d[0], P[0], W], [d[1], P[1], H]].forEach(function (c) {
      if (Math.abs(c[0]) < 1e-9) return;
      var t1 = (0 - c[1]) / c[0], t2 = (c[2] - c[1]) / c[0];
      lo = Math.max(lo, Math.min(t1, t2)); hi = Math.min(hi, Math.max(t1, t2));
    });
    return hi > lo ? [lo, hi] : [0, 0];
  }
  registra("gpa-pontos", function (box) {
    var tipo = box.dataset.tipo || "medianas", s = svg(box, 720, 520);
    var corte = el("clipPath", { id: "gpa-corte-" + tipo }, s);
    el("rect", { x: 0, y: 0, width: 720, height: 470 }, corte);
    var g = el("g", { "clip-path": "url(#gpa-corte-" + tipo + ")" }, s);
    var circ = el("circle", { fill: "rgba(255,209,12,.12)", stroke: "#C9A300", "stroke-width": 4, "stroke-dasharray": "10 8" }, g);
    var extras = [];
    for (var i = 0; i < 6; i++) extras.push(el("line", { stroke: CINZA, "stroke-width": 3, "stroke-dasharray": "8 8" }, g));
    var tri = el("polygon", { fill: "rgba(47,107,255,.07)", stroke: LINHA, "stroke-width": 5, "stroke-linejoin": "round" }, g);
    var ls = [], marcas = [];
    for (i = 0; i < 3; i++) ls.push(el("line", { stroke: tipo === "mediatrizes" ? VERMELHO : ROXO, "stroke-width": 4, "stroke-linecap": "round" }, g));
    for (i = 0; i < 3; i++) marcas.push(el("circle", { r: 7, fill: "#fff", stroke: ROXO, "stroke-width": 3 }, g));
    var P = el("circle", { r: 12, fill: AMARELO, stroke: LINHA, "stroke-width": 3 }, g);
    var Pt = txt(g, 0, 0, { medianas: "G", bissetrizes: "I", mediatrizes: "O", alturas: "H" }[tipo], { "font-size": 36, "font-weight": 800, fill: ROXO_T });
    var vt = ["A", "B", "C"].map(function (l) { return txt(g, 0, 0, l, { "text-anchor": "middle", "font-size": 34, "font-weight": 800, fill: LINHA }); });
    var placa = txt(s, 360, 515, "", { "text-anchor": "middle", "font-size": 28, "font-weight": 800, fill: ROXO_T });
    return { tipo: tipo, circ: circ, extras: extras, tri: tri, ls: ls, marcas: marcas, P: P, Pt: Pt, vt: vt, placa: placa };
  }, function (e, t) {
    var cx = chave([[0, 300], [3, 300], [7, 520], [10, 520], [14, 110], [17, 110], [20, 300]], t);
    if (e.tipo === "alturas") cx = chave([[0, 300], [3, 300], [7, 500], [10, 500], [14, 60], [17, 60], [20, 300]], t);
    var A = [cx, 110], B = [90, 430], C = [630, 430], V = [A, B, C];
    e.tri.setAttribute("points", pts(V));
    poe(e.vt[0], A[0], A[1] - 18); poe(e.vt[1], B[0] - 26, B[1] + 34); poe(e.vt[2], C[0] + 26, C[1] + 34);
    var a = dist(B, C), b = dist(C, A), c = dist(A, B), X, j, q, mostraCirc = false, raio = 0, i;
    e.extras.forEach(function (x) { x.style.display = "none"; });
    e.marcas.forEach(function (m) { m.style.display = "none"; });
    if (e.tipo === "medianas") {
      X = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
      for (i = 0; i < 3; i++) {
        q = mix(V[(i + 1) % 3], V[(i + 2) % 3], .5);
        linha(e.ls[i], V[i], q);
        e.marcas[i].style.display = ""; e.marcas[i].setAttribute("cx", q[0].toFixed(1)); e.marcas[i].setAttribute("cy", q[1].toFixed(1));
      }
      e.placa.textContent = "AG = 2 · GM: o baricentro divide cada mediana em 2 para 1";
    } else if (e.tipo === "bissetrizes") {
      var lados = [a, b, c], soma = a + b + c;
      X = [(a * A[0] + b * B[0] + c * C[0]) / soma, (a * A[1] + b * B[1] + c * C[1]) / soma];
      for (i = 0; i < 3; i++) {
        var P1 = V[(i + 1) % 3], P2 = V[(i + 2) % 3], l1 = lados[(i + 2) % 3], l2 = lados[(i + 1) % 3]; // pé divide o lado oposto na razão dos lados vizinhos
        q = mix(P1, P2, l1 / (l1 + l2));
        linha(e.ls[i], V[i], q);
      }
      var sp = soma / 2, area = Math.sqrt(Math.max(0, sp * (sp - a) * (sp - b) * (sp - c)));
      mostraCirc = true; raio = area / sp;
      e.placa.textContent = "o incentro fica à mesma distância dos três lados";
    } else if (e.tipo === "mediatrizes") {
      var M1 = mix(A, B, .5), M2 = mix(B, C, .5), M3 = mix(C, A, .5);
      X = intersecao(M1, [-(B[1] - A[1]), B[0] - A[0]], M2, [-(C[1] - B[1]), C[0] - B[0]]);
      [[M1, A, B], [M2, B, C], [M3, C, A]].forEach(function (m, k) {
        var d = [-(m[2][1] - m[1][1]), m[2][0] - m[1][0]], n = Math.hypot(d[0], d[1]);
        d = [d[0] / n, d[1] / n];
        var ts = recorta(m[0], d, 720, 470);
        linha(e.ls[k], [m[0][0] + ts[0] * d[0], m[0][1] + ts[0] * d[1]], [m[0][0] + ts[1] * d[0], m[0][1] + ts[1] * d[1]]);
        e.marcas[k].style.display = ""; e.marcas[k].setAttribute("cx", m[0][0].toFixed(1)); e.marcas[k].setAttribute("cy", m[0][1].toFixed(1));
      });
      mostraCirc = true; raio = dist(X, A);
      e.placa.textContent = "o circuncentro fica à mesma distância dos três vértices";
    } else {
      // BC é horizontal: a altura por A é vertical; a por B é perpendicular a AC
      X = [A[0], B[1] - (A[0] - B[0]) * (C[0] - A[0]) / (B[1] - A[1])];
      var obtuso = (B[0] - A[0]) * (C[0] - A[0]) + (B[1] - A[1]) * (C[1] - A[1]) < 0 || A[0] < B[0] || A[0] > C[0];
      for (i = 0; i < 3; i++) {
        var Q1 = V[(i + 1) % 3], Q2 = V[(i + 2) % 3], fb = pe(V[i], Q1, Q2);
        linha(e.ls[i], V[i], fb);
        // altura fora do lado: tracejado do lado até o pé; e até o ortocentro quando ele fica fora
        var foraDoLado = ((fb[0] - Q1[0]) * (fb[0] - Q2[0]) + (fb[1] - Q1[1]) * (fb[1] - Q2[1])) > 0;
        if (dist(V[i], X) > dist(V[i], fb)) { e.extras[i].style.display = ""; linha(e.extras[i], fb, X); }
        if (foraDoLado) { e.extras[i + 3].style.display = ""; linha(e.extras[i + 3], dist(fb, Q1) < dist(fb, Q2) ? Q1 : Q2, fb); }
      }
      e.placa.textContent = obtuso ? "obtusângulo: o ortocentro fica fora do triângulo" : "acutângulo: o ortocentro fica dentro";
    }
    e.circ.style.display = mostraCirc ? "" : "none";
    if (mostraCirc) { e.circ.setAttribute("cx", X[0].toFixed(1)); e.circ.setAttribute("cy", X[1].toFixed(1)); e.circ.setAttribute("r", raio.toFixed(1)); }
    e.P.setAttribute("cx", X[0].toFixed(1)); e.P.setAttribute("cy", X[1].toFixed(1));
    poe(e.Pt, X[0] + 16, X[1] - 14);
  }, 0, 0);

  /* ---------- 9. Mediana relativa à hipotenusa ---------- */
  registra("gpa-mediana-hip", function (box) {
    var s = svg(box, 760, 430), B = [80, 380], C = [680, 380], M = [380, 380], R = 300;
    el("path", { d: "M" + B[0] + " " + B[1] + " A" + R + " " + R + " 0 0 1 " + C[0] + " " + C[1], fill: "none", stroke: "#C9A300", "stroke-width": 4, "stroke-dasharray": "10 9" }, s);
    var tri = el("polygon", { fill: "rgba(47,107,255,.08)", stroke: LINHA, "stroke-width": 5, "stroke-linejoin": "round" }, s);
    var med = el("line", { stroke: VERMELHO, "stroke-width": 6, "stroke-linecap": "round" }, s);
    el("line", { x1: B[0], y1: B[1], x2: M[0], y2: M[1], stroke: VERMELHO, "stroke-width": 6, "stroke-linecap": "round", "stroke-opacity": .55 }, s);
    el("line", { x1: M[0], y1: M[1], x2: C[0], y2: C[1], stroke: VERMELHO, "stroke-width": 6, "stroke-linecap": "round", "stroke-opacity": .55 }, s);
    var reto = el("path", { fill: "none", stroke: ROXO, "stroke-width": 4 }, s);
    el("circle", { cx: M[0], cy: M[1], r: 9, fill: AMARELO, stroke: LINHA, "stroke-width": 3 }, s);
    txt(s, M[0], M[1] + 42, "M", { "text-anchor": "middle", "font-size": 34, "font-weight": 800, fill: ROXO_T });
    txt(s, B[0] - 30, B[1] + 12, "B", { "text-anchor": "middle", "font-size": 34, "font-weight": 800, fill: ROXO_T });
    txt(s, C[0] + 30, C[1] + 12, "C", { "text-anchor": "middle", "font-size": 34, "font-weight": 800, fill: ROXO_T });
    var At = txt(s, 0, 0, "A", { "text-anchor": "middle", "font-size": 34, "font-weight": 800, fill: ROXO_T });
    txt(s, 230, 418, "5", { "text-anchor": "middle", "font-size": 28, "font-weight": 800, fill: VERMELHO });
    txt(s, 530, 418, "5", { "text-anchor": "middle", "font-size": 28, "font-weight": 800, fill: VERMELHO });
    var tm = txt(s, 0, 0, "5", { "text-anchor": "middle", "font-size": 28, "font-weight": 800, fill: VERMELHO });
    return { B: B, C: C, M: M, R: R, tri: tri, med: med, reto: reto, At: At, tm: tm };
  }, function (e, t) {
    var g = chave([[0, 120], [2.5, 120], [6.5, 55], [9, 55], [13, 150], [15.5, 150], [18, 120]], t);
    var A = pol(e.M[0], e.M[1], e.R, g);
    e.tri.setAttribute("points", pts([A, e.B, e.C]));
    linha(e.med, e.M, A);
    var dB = dirg(A, e.B), dC = dirg(A, e.C), r = 30, p1 = pol(A[0], A[1], r, dB), p2 = pol(A[0], A[1], r, dC), p3 = [p1[0] + p2[0] - A[0], p1[1] + p2[1] - A[1]];
    e.reto.setAttribute("d", "M" + p1[0].toFixed(1) + " " + p1[1].toFixed(1) + " L" + p3[0].toFixed(1) + " " + p3[1].toFixed(1) + " L" + p2[0].toFixed(1) + " " + p2[1].toFixed(1));
    var fora = pol(e.M[0], e.M[1], e.R + 34, g);
    poe(e.At, fora[0], fora[1] + 10);
    var mm = pol(e.M[0], e.M[1], e.R / 2, g), lado = g < 90 ? -1 : 1;
    poe(e.tm, mm[0] + 26 * lado * Math.sin(rad(g)) - 0, mm[1] - 18);
  }, 0, 0);

  /* ---------- 10. Tales: a razão que não muda ---------- */
  registra("gpa-tales-feixe", function (box) {
    var s = svg(box, 880, 440), Ys = [60, 190, 385], esc = 32.5; // 130 px = 4 unidades; 195 px = 6 unidades
    Ys.forEach(function (y, i) {
      el("line", { x1: 20, y1: y, x2: 840, y2: y, stroke: LINHA, "stroke-width": 5, "stroke-linecap": "round" }, s);
      txt(s, 852, y + 12, ["a", "b", "c"][i], { "font-size": 36, "font-style": "italic", "font-weight": 700, fill: LINHA });
    });
    el("line", { x1: 150, y1: 15, x2: 150, y2: 425, stroke: AZUL, "stroke-width": 6, "stroke-linecap": "round" }, s);
    var t2 = el("line", { stroke: ROXO, "stroke-width": 6, "stroke-linecap": "round" }, s);
    Ys.forEach(function (y) { el("circle", { cx: 150, cy: y, r: 9, fill: LINHA }, s); });
    txt(s, 108, 137, "4", { "text-anchor": "middle", "font-size": 36, "font-weight": 800, fill: AZUL_F });
    txt(s, 108, 300, "6", { "text-anchor": "middle", "font-size": 36, "font-weight": 800, fill: AZUL_F });
    var pontos = [];
    for (var i = 0; i < 3; i++) pontos.push(el("circle", { r: 9, fill: LINHA }, s));
    var de = txt(s, 0, 0, "", { "font-size": 32, "font-weight": 800, fill: ROXO, style: "font-variant-numeric:tabular-nums" });
    var ef = txt(s, 0, 0, "", { "font-size": 32, "font-weight": 800, fill: ROXO, style: "font-variant-numeric:tabular-nums" });
    return { t2: t2, pontos: pontos, de: de, ef: ef, Ys: Ys, esc: esc, box: box };
  }, function (e, t) {
    var topo = [420, 15], baixo = [640 + 170 * Math.sin(2 * Math.PI * t / 9), 425];
    linha(e.t2, topo, baixo);
    var P = e.Ys.map(function (y) { return [topo[0] + (baixo[0] - topo[0]) * (y - topo[1]) / (baixo[1] - topo[1]), y]; });
    P.forEach(function (p, i) { e.pontos[i].setAttribute("cx", p[0].toFixed(1)); e.pontos[i].setAttribute("cy", p[1]); });
    var DE = Math.hypot(P[1][0] - P[0][0], 130) / e.esc, EF = Math.hypot(P[2][0] - P[1][0], 195) / e.esc;
    e.de.textContent = num(DE, 1); e.ef.textContent = num(EF, 1);
    poe(e.de, (P[0][0] + P[1][0]) / 2 + 22, 137);
    poe(e.ef, (P[1][0] + P[2][0]) / 2 + 26, 300);
    var sl = e.box.closest(".slide"), r = sl && sl.querySelector("[data-razao]");
    if (r) r.textContent = num(DE, 1) + " ÷ " + num(EF, 1) + " = " + num(DE / EF, 2);
  }, 0, 0);

  /* ---------- 11. A paralela a um lado ---------- */
  registra("gpa-paralela", function (box) {
    var s = svg(box, 760, 520), A = [260, 40], B = [60, 460], C = [700, 460];
    el("polygon", { points: pts([A, B, C]), fill: "rgba(47,107,255,.06)", stroke: LINHA, "stroke-width": 5, "stroke-linejoin": "round" }, s);
    var peq = el("polygon", { fill: "rgba(255,209,12,.35)", stroke: "#B58F00", "stroke-width": 4, "stroke-linejoin": "round" }, s);
    var de = el("line", { stroke: ROXO, "stroke-width": 7, "stroke-linecap": "round" }, s);
    var Dt = txt(s, 0, 0, "D", { "text-anchor": "end", "font-size": 32, "font-weight": 800, fill: ROXO_T });
    var Et = txt(s, 0, 0, "E", { "font-size": 32, "font-weight": 800, fill: ROXO_T });
    txt(s, A[0], A[1] - 14, "A", { "text-anchor": "middle", "font-size": 34, "font-weight": 800, fill: ROXO_T });
    txt(s, B[0] - 24, B[1] + 14, "B", { "text-anchor": "middle", "font-size": 34, "font-weight": 800, fill: ROXO_T });
    txt(s, C[0] + 24, C[1] + 14, "C", { "text-anchor": "middle", "font-size": 34, "font-weight": 800, fill: ROXO_T });
    var placa = txt(s, 740, 150, "", { "text-anchor": "end", "font-size": 32, "font-weight": 800, fill: ROXO_T, style: "font-variant-numeric:tabular-nums" });
    var placa2 = txt(s, 740, 196, "", { "text-anchor": "end", "font-size": 32, "font-weight": 800, fill: ROXO, style: "font-variant-numeric:tabular-nums" });
    return { A: A, B: B, C: C, peq: peq, de: de, Dt: Dt, Et: Et, placa: placa, placa2: placa2 };
  }, function (e, t) {
    var k = chave([[0, .4], [3, .4], [6, .75], [8.5, .75], [11.5, .25], [14, .25], [17, .4]], t);
    var D = mix(e.A, e.B, k), E = mix(e.A, e.C, k);
    e.peq.setAttribute("points", pts([e.A, D, E]));
    linha(e.de, D, E);
    poe(e.Dt, D[0] - 14, D[1] + 10); poe(e.Et, E[0] + 14, E[1] + 10);
    e.placa.textContent = "AD = " + num(10 * k, 1) + " de AB = 10";
    e.placa2.textContent = "DE = " + num(15 * k, 1) + " de BC = 15";
  }, 0, 0);

  /* ---------- 12. A altura pela sombra ---------- */
  registra("gpa-sombra", function (box) {
    var s = svg(box, 880, 460), chao = 410, u = 22;
    el("line", { x1: 0, y1: chao, x2: 880, y2: chao, stroke: LINHA, "stroke-width": 5, "stroke-linecap": "round" }, s);
    var Px = 120, Bx = 470;
    var sp = el("line", { stroke: CINZA, "stroke-width": 10, "stroke-linecap": "round", "stroke-opacity": .55 }, s);
    var sb = el("line", { stroke: CINZA, "stroke-width": 10, "stroke-linecap": "round", "stroke-opacity": .55 }, s);
    var rp = el("line", { stroke: "#E0A800", "stroke-width": 3, "stroke-dasharray": "9 7" }, s);
    var rb = el("line", { stroke: "#E0A800", "stroke-width": 3, "stroke-dasharray": "9 7" }, s);
    el("rect", { x: Px - 7, y: chao - 1.6 * u, width: 14, height: 1.6 * u, rx: 7, fill: AZUL }, s);
    el("circle", { cx: Px, cy: chao - 1.6 * u - 10, r: 10, fill: AZUL }, s);
    el("rect", { x: Bx - 60, y: chao - 12 * u, width: 60, height: 12 * u, rx: 6, fill: ROXO, "fill-opacity": .85 }, s);
    var sol = el("circle", { r: 26, fill: AMARELO, stroke: "#E0A800", "stroke-width": 3 }, s);
    var t1 = txt(s, 0, 0, "", { "text-anchor": "middle", "font-size": 26, "font-weight": 800, fill: LINHA, style: "font-variant-numeric:tabular-nums" });
    var t2 = txt(s, 0, 0, "", { "text-anchor": "middle", "font-size": 26, "font-weight": 800, fill: LINHA, style: "font-variant-numeric:tabular-nums" });
    var placa = txt(s, 440, 30, "", { "text-anchor": "middle", "font-size": 30, "font-weight": 800, fill: ROXO_T, style: "font-variant-numeric:tabular-nums" });
    return { chao: chao, u: u, Px: Px, Bx: Bx, sp: sp, sb: sb, rp: rp, rb: rb, sol: sol, t1: t1, t2: t2, placa: placa };
  }, function (e, t) {
    var r = chave([[0, 1.25], [3, 1.25], [7, .8], [10, .8], [14, 1.25]], t); // sombra ÷ altura
    var u = e.u, c = e.chao, hp = 1.6, hb = 12;
    var fp = e.Px + hp * r * u, fb = e.Bx + hb * r * u;
    linha(e.sp, [e.Px, c], [fp, c]); linha(e.sb, [e.Bx, c], [fb, c]);
    linha(e.rp, [e.Px, c - hp * u], [fp, c]); linha(e.rb, [e.Bx, c - hb * u], [fb, c]);
    var ang = Math.atan2(1, r);
    e.sol.setAttribute("cx", (e.Bx - 40 - 130 * Math.cos(ang) / Math.sin(ang) * .3).toFixed(1)); e.sol.setAttribute("cy", (70 + 60 * (r - .8)).toFixed(1));
    poe(e.t1, (e.Px + fp) / 2, c + 34); e.t1.textContent = num(hp * r, 1) + " m";
    poe(e.t2, (e.Bx + fb) / 2, c + 34); e.t2.textContent = num(hb * r, 1) + " m";
    e.placa.textContent = "1,6 ÷ " + num(hp * r, 2) + " = 12 ÷ " + num(hb * r, 2) + " = " + num(1 / r, 2);
  }, 0, 0);

  /* ---------- 13. Razão de semelhança: perímetro × k, área × k² ---------- */
  registra("gpa-semelhanca-k", function (box) {
    var s = svg(box, 700, 520), O = [40, 490], u = 38; // triângulo retângulo de catetos 4 e 3
    var grade = el("g", { stroke: "#fff", "stroke-width": 3 }, s);
    var tri = el("polygon", { fill: "rgba(47,107,255,.22)", stroke: AZUL_F, "stroke-width": 5, "stroke-linejoin": "round" }, s);
    el("polygon", { points: pts([O, [O[0] + 4 * u, O[1]], [O[0], O[1] - 3 * u]]), fill: "none", stroke: AMARELO, "stroke-width": 5, "stroke-linejoin": "round" }, s);
    var kT = txt(s, 690, 60, "", { "text-anchor": "end", "font-size": 52, "font-weight": 800, fill: ROXO_T, style: "font-variant-numeric:tabular-nums" });
    return { O: O, u: u, grade: grade, tri: tri, kT: kT, box: box };
  }, function (e, t) {
    var k = chave([[0, 1], [2, 1], [4, 2], [7, 2], [9, 3], [12, 3], [14.5, 1]], t), O = e.O, u = e.u;
    e.tri.setAttribute("points", pts([O, [O[0] + 4 * u * k, O[1]], [O[0], O[1] - 3 * u * k]]));
    e.kT.textContent = "k = " + num(k, 1);
    var n = Math.round(k), perto = Math.abs(k - n) < .03 && n > 1;
    e.grade.innerHTML = "";
    if (perto) {
      for (var i = 1; i < n; i++) {
        var f = i / n;
        el("line", { x1: O[0] + 4 * u * k * f, y1: O[1], x2: O[0] + 4 * u * k * f, y2: O[1] - 3 * u * k * (1 - f) }, e.grade);
        el("line", { x1: O[0], y1: O[1] - 3 * u * k * f, x2: O[0] + 4 * u * k * (1 - f), y2: O[1] - 3 * u * k * f }, e.grade);
        el("line", { x1: O[0] + 4 * u * k * f, y1: O[1], x2: O[0], y2: O[1] - 3 * u * k * f }, e.grade);
      }
    }
    var sl = e.box.closest(".slide"), p = sl && sl.querySelector("[data-perimetro]"), a = sl && sl.querySelector("[data-area]");
    if (p) p.textContent = num(12 * k, 1).replace(",0", "");
    if (a) a.textContent = num(6 * k * k, 1).replace(",0", "");
  }, 0, 5);

  document.addEventListener("DOMContentLoaded", function () {
    nomes.forEach(function (n) {
      document.querySelectorAll('[data-anima="' + n + '"]').forEach(function (b) { window.QuarksAnimacoes[n].inicia(b); });
    });
  });
})();
