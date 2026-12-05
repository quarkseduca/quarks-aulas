/* Animações de Trigonometria do PISM I (Matemática): Triângulo retângulo.
   Regra: só se movem na tela aberta (.slide.ativo) e depois que a figura aparece (data-anima-passo).
   Com prefers-reduced-motion, cada figura fica parada no quadro que mostra o conteúdo.
   - tr-semelhantes: o triângulo de 30° da encosta cresce e encolhe em degraus (cateto adjacente 10, 20, 30 e 40);
     os catetos mudam, mas oposto ÷ adjacente fica sempre perto de 0,577 (adaptada de trig-semelhantes, Matemática IF).
   - tr-complementar: o ângulo α abre e fecha (de 25° a 65°) com a hipotenusa fixa; o outro agudo é sempre 90° − α,
     o cateto amarelo é oposto a α e adjacente a 90° − α, e sen α e cos (90° − α) mostram o mesmo número.
   - tr-dois-pontos: Rafael anda 20 m de A até B em direção à torre de 10√3 m; a linha de visão sobe e o ângulo de
     elevação passa de 30° a 60° (exemplo "Dois pontos de observação" da apostila). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "Figtree,'Segoe UI',sans-serif";
  var AZUL = "#2F6BFF", AZUL_F = "#1E4FD8", AZUL_C = "#E8F0FF", ROXO_T = "#3F2FA0", LILAS_2 = "#E4DEFB",
      CINZA = "#5E5A70", LINHA = "#292B2C", AMARELO = "#FFD10C", OURO = "#FFB800", OURO_T = "#8A6A00", VERDE = "#0F8B8D", VERMELHO = "#C2384F";
  var nomes = [];

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-family": FONTE, "font-weight": 800 }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function svg(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "overflow:visible;display:block", "aria-hidden": "true" }, box);
  }
  function reduz() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function ativo(box) { var s = box.closest(".slide"); return !!(s && s.classList.contains("ativo")); }
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
  function rad(g) { return g * Math.PI / 180; }
  function num(v, d) { return v.toFixed(d === undefined ? 0 : d).replace(".", ","); }
  function pol(cx, cy, r, g) { return [cx + r * Math.cos(rad(g)), cy - r * Math.sin(rad(g))]; }
  function arco(cx, cy, r, g1, g2) {
    var a = pol(cx, cy, r, g1), b = pol(cx, cy, r, g2), grande = (((g2 - g1) % 360) + 360) % 360 > 180 ? 1 : 0;
    return "M" + a[0].toFixed(1) + " " + a[1].toFixed(1) + " A" + r + " " + r + " 0 " + grande + " 0 " + b[0].toFixed(1) + " " + b[1].toFixed(1);
  }
  function linha(e, p, q) { e.setAttribute("x1", p[0].toFixed(1)); e.setAttribute("y1", p[1].toFixed(1)); e.setAttribute("x2", q[0].toFixed(1)); e.setAttribute("y2", q[1].toFixed(1)); }
  /* quadros-chave: lista [tempo, valor]; interpolação suave entre eles, em laço */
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

  /* Registra uma animação: monta(box) cria a figura; desenha(estado, t) põe o quadro do tempo t (s); tParado é o quadro sem movimento. */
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

  /* ---------- 1. Triângulos semelhantes: a razão do ângulo de 30° não muda ---------- */
  var T30 = Math.tan(rad(30));
  var DEGRAUS = [20, 30, 40, 30, 20, 10];       // cateto adjacente (cm) em cada degrau; começa no desenho da topógrafa (20 cm)
  var FICA = 1.8, MUDA = 1.6;                    // segundos parado e mudando, em cada degrau
  registra("tr-semelhantes", function (box) {
    var s = svg(box, 1100, 470), e = { AX: 40, AY: 430, U: 13 };
    e.tri = el("path", { fill: AZUL_C, stroke: AZUL_F, "stroke-width": 5, "stroke-linejoin": "round" }, s);
    e.adj = el("line", { stroke: VERDE, "stroke-width": 9, "stroke-linecap": "round" }, s);
    e.op = el("line", { stroke: OURO, "stroke-width": 9, "stroke-linecap": "round" }, s);
    e.reto = el("path", { fill: "none", stroke: LINHA, "stroke-width": 3 }, s);
    el("path", { d: arco(e.AX, e.AY, 80, 0, 30), fill: "none", stroke: ROXO_T, "stroke-width": 5 }, s);
    txt(s, e.AX + 92, e.AY - 12, "30°", { "font-size": 30, fill: ROXO_T });
    e.tOp = txt(s, 0, 0, "", { "font-size": 30, fill: OURO_T });
    e.tAdj = txt(s, 0, 0, "", { "font-size": 30, fill: VERDE, "text-anchor": "middle" });
    var g = el("g", {}, s);
    el("rect", { x: 640, y: 40, width: 440, height: 260, rx: 28, fill: "#fff", stroke: LILAS_2, "stroke-width": 2 }, g);
    txt(g, 670, 100, "cateto oposto", { "font-size": 28, "font-weight": 700, fill: OURO_T });
    txt(g, 670, 150, "cateto adjacente", { "font-size": 28, "font-weight": 700, fill: VERDE });
    e.vOp = txt(g, 1050, 100, "", { "font-size": 32, fill: LINHA, "text-anchor": "end", style: "font-variant-numeric:tabular-nums" });
    e.vAdj = txt(g, 1050, 150, "", { "font-size": 32, fill: LINHA, "text-anchor": "end", style: "font-variant-numeric:tabular-nums" });
    el("line", { x1: 670, y1: 184, x2: 1050, y2: 184, stroke: LILAS_2, "stroke-width": 2 }, g);
    txt(g, 670, 254, "oposto ÷ adjacente", { "font-size": 28, "font-weight": 700, fill: ROXO_T });
    txt(g, 1050, 256, "≈ 0,577", { "font-size": 40, fill: ROXO_T, "text-anchor": "end", "font-family": "'Bricolage Grotesque'," + FONTE });
    return e;
  }, function (e, t) {
    var ciclo = FICA + MUDA, n = DEGRAUS.length, k = Math.floor(t / ciclo), f = t - k * ciclo;
    var a = DEGRAUS[k % n], b = DEGRAUS[(k + 1) % n], x = f < FICA ? 0 : suave((f - FICA) / MUDA);
    var adj = a + (b - a) * x, rot = x < 0.5 ? a : b;
    var B = adj * e.U, H = adj * T30 * e.U, Cx = e.AX + B, Ty = e.AY - H;
    e.tri.setAttribute("d", "M" + e.AX + " " + e.AY + " L" + Cx.toFixed(1) + " " + e.AY + " L" + Cx.toFixed(1) + " " + Ty.toFixed(1) + " Z");
    linha(e.adj, [e.AX, e.AY], [Cx, e.AY]);
    linha(e.op, [Cx, e.AY], [Cx, Ty]);
    var q = Math.min(22, H / 3);
    e.reto.setAttribute("d", "M" + (Cx - q).toFixed(1) + " " + e.AY + " V" + (e.AY - q).toFixed(1) + " H" + Cx.toFixed(1));
    e.tOp.setAttribute("x", (Cx + 14).toFixed(1)); e.tOp.setAttribute("y", (e.AY - H / 2 + 10).toFixed(1));
    e.tAdj.setAttribute("x", (e.AX + B / 2).toFixed(1)); e.tAdj.setAttribute("y", e.AY + 36);
    var op = rot * T30;
    e.tOp.textContent = num(op, 1);
    e.tAdj.textContent = num(rot, 0);
    e.vOp.textContent = num(op, 1) + " cm";
    e.vAdj.textContent = num(rot, 0) + " cm";
  }, 0, 0);

  /* ---------- 2. Ângulos complementares: sen α = cos (90° − α) ---------- */
  registra("tr-complementar", function (box) {
    var s = svg(box, 1000, 480), e = { AX: 40, AY: 420, R: 440 };
    e.tri = el("path", { fill: AZUL_C, stroke: AZUL_F, "stroke-width": 5, "stroke-linejoin": "round" }, s);
    e.hip = el("line", { stroke: AZUL, "stroke-width": 8, "stroke-linecap": "round" }, s);
    e.b = el("line", { stroke: OURO, "stroke-width": 10, "stroke-linecap": "round" }, s);
    e.reto = el("path", { fill: "none", stroke: LINHA, "stroke-width": 3 }, s);
    e.arA = el("path", { fill: "none", stroke: ROXO_T, "stroke-width": 5 }, s);
    e.arB = el("path", { fill: "none", stroke: VERMELHO, "stroke-width": 5 }, s);
    e.tA = txt(s, 0, 0, "", { "font-size": 30, fill: ROXO_T });
    e.tB = txt(s, 0, 0, "", { "font-size": 30, fill: VERMELHO, "text-anchor": "end" });
    e.tb = txt(s, 0, 0, "b", { "font-size": 38, fill: OURO_T, "font-style": "italic" });
    var g = el("g", {}, s);
    el("rect", { x: 600, y: 20, width: 390, height: 210, rx: 26, fill: "#fff", stroke: LILAS_2, "stroke-width": 2 }, g);
    e.vA = txt(g, 630, 80, "", { "font-size": 30, fill: ROXO_T, style: "font-variant-numeric:tabular-nums" });
    e.vB = txt(g, 630, 130, "", { "font-size": 30, fill: VERMELHO, style: "font-variant-numeric:tabular-nums" });
    txt(g, 630, 190, "α + β = 90°", { "font-size": 30, fill: LINHA });
    var h = el("g", {}, s);
    el("rect", { x: 600, y: 250, width: 390, height: 140, rx: 26, fill: "#FFF8D6", stroke: "#F5DD6B", "stroke-width": 2 }, h);
    e.vS = txt(h, 630, 305, "", { "font-size": 30, fill: OURO_T, style: "font-variant-numeric:tabular-nums" });
    e.vC = txt(h, 630, 357, "", { "font-size": 30, fill: OURO_T, style: "font-variant-numeric:tabular-nums" });
    return e;
  }, function (e, t) {
    var al = chave([[0, 37], [2.5, 37], [6, 62], [8.5, 62], [12, 28], [14.5, 28], [18, 37]], t), be = 90 - al;
    var C = [e.AX + e.R * Math.cos(rad(al)), e.AY], B = [C[0], e.AY - e.R * Math.sin(rad(al))];
    e.tri.setAttribute("d", "M" + e.AX + " " + e.AY + " L" + C[0].toFixed(1) + " " + C[1] + " L" + B[0].toFixed(1) + " " + B[1].toFixed(1) + " Z");
    linha(e.hip, [e.AX, e.AY], B);
    linha(e.b, C, B);
    var q = 22;
    e.reto.setAttribute("d", "M" + (C[0] - q).toFixed(1) + " " + e.AY + " V" + (e.AY - q) + " H" + C[0].toFixed(1));
    e.arA.setAttribute("d", arco(e.AX, e.AY, 70, 0, al));
    e.arB.setAttribute("d", arco(B[0], B[1], 60, 180 + al, 270));
    var pa = pol(e.AX, e.AY, 96, al / 2);
    e.tA.setAttribute("x", (pa[0] - 4).toFixed(1)); e.tA.setAttribute("y", (pa[1] + 12).toFixed(1));
    e.tA.textContent = "α";
    e.tB.setAttribute("x", (B[0] - 14).toFixed(1)); e.tB.setAttribute("y", (B[1] + 96).toFixed(1));
    e.tB.textContent = "β";
    e.tb.setAttribute("x", (C[0] + 16).toFixed(1)); e.tb.setAttribute("y", ((C[1] + B[1]) / 2 + 12).toFixed(1));
    var a = Math.round(al);
    e.vA.textContent = "α = " + a + "°";
    e.vB.textContent = "β = 90° − α = " + (90 - a) + "°";
    var sv = num(Math.sin(rad(a)), 2);
    e.vS.textContent = "sen α = b ÷ a ≈ " + sv;
    e.vC.textContent = "cos β = b ÷ a ≈ " + sv;
  }, 0, 0);

  /* ---------- 3. Dois pontos de observação: de A (30°) até B (60°) ---------- */
  registra("tr-dois-pontos", function (box) {
    var s = svg(box, 1000, 470), e = { U: 22, PX: 900, CH: 420 };
    e.H = 10 * Math.sqrt(3);
    var topo = [e.PX, e.CH - e.H * e.U];
    el("line", { x1: 40, y1: e.CH, x2: 980, y2: e.CH, stroke: "#BFB6E6", "stroke-width": 6, "stroke-linecap": "round" }, s);
    el("rect", { x: e.PX, y: topo[1], width: 26, height: e.H * e.U, rx: 6, fill: "#fff", stroke: "#9C93C4", "stroke-width": 4 }, s);
    e.tri = el("path", { fill: AZUL, "fill-opacity": 0.13 }, s);
    e.vis = el("line", { stroke: AZUL, "stroke-width": 5, "stroke-dasharray": "14 10", "stroke-linecap": "round" }, s);
    el("line", { x1: e.PX, y1: e.CH, x2: e.PX, y2: topo[1], stroke: OURO, "stroke-width": 8, "stroke-linecap": "round" }, s);
    txt(s, e.PX + 40, e.CH - e.H * e.U / 2 + 12, "h", { "font-size": 40, fill: OURO_T, "font-style": "italic" });
    var xA = e.PX - 30 * e.U, xB = e.PX - 10 * e.U;
    [[xA, "A"], [xB, "B"]].forEach(function (p) {
      el("circle", { cx: p[0], cy: e.CH, r: 7, fill: CINZA }, s);
      txt(s, p[0], e.CH + 40, p[1], { "font-size": 30, fill: CINZA, "text-anchor": "middle" });
    });
    el("path", { d: "M" + xA + " " + (e.CH + 62) + " H" + xB, stroke: CINZA, "stroke-width": 3, fill: "none" }, s);
    txt(s, (xA + xB) / 2, e.CH + 50, "20 m", { "font-size": 26, fill: CINZA, "text-anchor": "middle" });
    e.arc = el("path", { fill: "none", stroke: ROXO_T, "stroke-width": 5 }, s);
    e.tAng = txt(s, 0, 0, "", { "font-size": 30, fill: ROXO_T });
    e.ob = el("circle", { r: 15, fill: AMARELO, stroke: LINHA, "stroke-width": 3 }, s);
    e.tx = txt(s, 0, 0, "", { "font-size": 26, fill: VERDE, "text-anchor": "middle" });
    e.xA = xA; e.topo = topo;
    return e;
  }, function (e, t) {
    var d = chave([[0, 30], [2.5, 30], [7, 10], [9.5, 10], [14, 30]], t);   // distância do observador até a torre (m)
    var X = e.PX - d * e.U, ang = Math.atan(e.H / d) * 180 / Math.PI;
    e.ob.setAttribute("cx", X.toFixed(1)); e.ob.setAttribute("cy", e.CH);
    linha(e.vis, [X, e.CH], e.topo);
    e.tri.setAttribute("d", "M" + X.toFixed(1) + " " + e.CH + " L" + e.PX + " " + e.CH + " L" + e.topo[0] + " " + e.topo[1].toFixed(1) + " Z");
    e.arc.setAttribute("d", arco(X, e.CH, 66, 0, ang));
    var p = pol(X, e.CH, 92, ang / 2);
    e.tAng.setAttribute("x", (p[0] - 6).toFixed(1)); e.tAng.setAttribute("y", (p[1] + 10).toFixed(1));
    e.tAng.textContent = Math.round(ang) + "°";
    e.tx.setAttribute("x", ((X + e.PX) / 2 + 20).toFixed(1)); e.tx.setAttribute("y", e.CH - 14);
    e.tx.textContent = num(d, 0) + " m";
  }, 0, 0);

  document.addEventListener("DOMContentLoaded", function () {
    nomes.forEach(function (n) {
      document.querySelectorAll('[data-anima="' + n + '"]').forEach(function (b) { window.QuarksAnimacoes[n].inicia(b); });
    });
  });
})();
