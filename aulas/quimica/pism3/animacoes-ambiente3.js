/* Animações de Química ambiental e Descarte e reciclagem (Química, PISM III).
   Regra: só se movem na tela aberta (.slide.ativo) e depois que a figura aparece (data-anima-passo);
   com prefers-reduced-motion, cada uma mostra o quadro final, parado. Cada uma toca uma vez e fica no quadro final;
   am3-estufa e am3-aterro seguem em ciclo lento (a luz e o chorume não param), sem piscar.
   - am3-estufa   a luz do Sol desce e aquece o chão; o chão emite infravermelho; parte escapa e parte bate nos gases
                  (CO2, CH4) e volta para baixo. data-gases="mais" põe o dobro de moléculas e quase nada escapa.
   - am3-co2      gráfico da concentração de CO2 no ar (Havaí, 1958 a 2024, valores arredondados) se desenha uma vez,
                  com a linha dos 280 ppm de antes da Revolução Industrial.
   - am3-mar      moléculas de CO2 entram no mar, viram H+ e HCO3-; o coral de CaCO3 encolhe e o pH cai de 8,2 para 8,1.
   - am3-ph       escala de pH: o marcador do lago vai de 7 para 5; [H+] de 10^-7 para 10^-5: 100 vezes; linha da chuva normal em 5,6.
   - am3-ozonio   a camada de ozônio barra o ultravioleta; um CFC sobe, solta um Cl, e o Cl destrói O3 um a um sem ser consumido.
   - am3-aterro   lixão (o chorume desce para o solo e o metano sobe) × aterro sanitário (manta, chorume recolhido, metano queimado).
   - am3-pilha    data-modo="lixo": a pilha enferruja no lixo e solta Hg, Cd e Pb no solo e na água;
                  data-modo="reversa": o ciclo da logística reversa (consumidor → loja → reciclagem → fábrica).
   - am3-energia  barras de energia: 15 000 kWh da bauxita × 750 kWh da reciclagem; economia de 95%. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "Figtree,'Segoe UI',sans-serif";
  var ROXO = "#6551D1", ROXO_E = "#3F2FA0", LILAS = "#EFEBFF", AMAR = "#FFD10C", VERM = "#D9402B", AZUL = "#3A6EA5", VERDE = "#4E9F5A";

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-family": FONTE, "font-size": 24, fill: ROXO_E }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function parado() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; }
  function faixa(t, a, b) { return suave((t - a) / (b - a)); }
  function sorteio(i) { var x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); }
  function treme(t, f) { return [1.3 * Math.sin(t * 4.3 + f), 1.3 * Math.cos(t * 3.7 + f * 1.7)]; }
  function pos(g, x, y, s) { g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")" + (s !== undefined ? " scale(" + s.toFixed(3) + ")" : "")); }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 " + w + " " + h, "aria-hidden": "true" }, box);
    svg.style.cssText = "display:block;width:100%;height:100%;overflow:visible";
    return svg;
  }
  function molecula(pai, centro, lados, rc, rl) {
    var g = el("g", {}, pai);
    el("circle", { r: rc, fill: centro, stroke: "#2E2E36", "stroke-width": 1.5 }, g);
    lados.forEach(function (l) { el("circle", { cx: l[0], cy: l[1], r: rl, fill: l[2], stroke: "#8E2115", "stroke-width": 1.2 }, g); });
    return g;
  }
  function co2(pai) { return molecula(pai, "#5A5A66", [[-15, 0, "#E8574A"], [15, 0, "#E8574A"]], 9, 8); }
  function o3(pai) { return molecula(pai, "#E8574A", [[-13, 8, "#E8574A"], [13, 8, "#E8574A"]], 8, 7); }

  function cria(nome, monta, desenha) {
    function prepara(box) { var E = box._am = monta(box); E.vez = 0; desenha(E, 0, false); return E; }
    window.QuarksAnimacoes[nome] = {
      inicia: prepara,
      zera: function (box) { if (box._am) box._am.vez = -1; prepara(box); },
      roda: function (box) {
        if (box._am) box._am.vez = -1;
        var E = prepara(box), slide = box.closest(".slide");
        if (parado()) { desenha(E, 999, true); return; }
        var t0 = null, ultimo = 0, pausa = 0;
        function quadro(agora) {
          if (box._am !== E || E.vez !== 0) return;
          if (slide && !slide.classList.contains("ativo")) { t0 = null; requestAnimationFrame(quadro); return; }
          if (t0 === null) t0 = agora - pausa;
          if (agora - ultimo > 33) { ultimo = agora; pausa = agora - t0; desenha(E, pausa / 1000, false); }
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      }
    };
  }

  /* ---------- am3-estufa (ciclo) ---------- */
  cria("am3-estufa", function (box) {
    var svg = svgBase(box, 900, 460), E = { svg: svg, sol: [], ir: [], mol: [] };
    var mais = box.getAttribute("data-gases") === "mais";
    el("rect", { x: 0, y: 0, width: 900, height: 400, rx: 30, fill: "#F2F6FF" }, svg);
    el("rect", { x: 0, y: 130, width: 900, height: 140, fill: "#E3E9FA", opacity: .6 }, svg);
    txt(svg, 880, 160, "gases de efeito estufa", { "text-anchor": "end", "font-size": 20, "font-weight": 700, fill: "#5E5A70" });
    var sol = el("g", { transform: "translate(90 70)" }, svg);
    for (var r = 0; r < 8; r++) el("path", { d: "M0 -52 V-40", stroke: AMAR, "stroke-width": 6, "stroke-linecap": "round", transform: "rotate(" + r * 45 + ")" }, sol);
    el("circle", { r: 32, fill: AMAR, stroke: "#C99A00", "stroke-width": 3 }, sol);
    el("rect", { x: 0, y: 360, width: 900, height: 100, rx: 20, fill: "#C9A27A" }, svg);
    E.chao = el("rect", { x: 0, y: 360, width: 900, height: 18, fill: "#E8574A", opacity: 0 }, svg);
    txt(svg, 450, 440, "superfície", { "text-anchor": "middle", "font-weight": 800, fill: "#5B3A1E" });
    var n = mais ? 16 : 8;
    for (var i = 0; i < n; i++) { var m = co2(svg); E.mol.push({ g: m, x: 200 + sorteio(i) * 660, y: 150 + sorteio(i + 20) * 100 }); }
    for (var s = 0; s < 4; s++) E.sol.push(el("path", { d: "M0 0", stroke: "#E0B000", "stroke-width": 6, "stroke-linecap": "round", fill: "none" }, svg));
    for (var k = 0; k < 6; k++) E.ir.push(el("path", { d: "M0 0", stroke: VERM, "stroke-width": 5, "stroke-linecap": "round", fill: "none" }, svg));
    E.mais = mais;
    E.esc = txt(svg, 600, 40, "escapa", { "font-weight": 800, fill: VERM, "font-size": 22 });
    E.volta = txt(svg, 600, 320, "volta para baixo", { "font-weight": 800, fill: VERM, "font-size": 22 });
    return E;
  }, function (E, t, fim) {
    var T = fim ? 2.2 : t;
    E.chao.setAttribute("opacity", (0.5 * faixa(T, 0.5, 2.0)).toFixed(2));
    E.mol.forEach(function (o, i) { var d = treme(T, i); pos(o.g, o.x + d[0], o.y + d[1]); });
    E.sol.forEach(function (p, i) {
      var f = ((T * 0.6 + i / 4) % 1), x0 = 140 + i * 160, x = x0 + 120 * f, y = 110 + 240 * f;
      p.setAttribute("d", "M" + x.toFixed(1) + " " + y.toFixed(1) + " l18 36");
    });
    E.ir.forEach(function (p, i) {
      var f = ((T * 0.45 + i / 6) % 1), x = 250 + i * 105, sobe = E.mais ? (i % 6 === 0) : (i % 2 === 0);
      var y, dy;
      if (sobe) { y = 350 - 330 * f; dy = -26; }
      else if (f < 0.5) { y = 350 - 360 * f; dy = -26; }
      else { y = 170 + 360 * (f - 0.5); dy = 26; }
      var onda = "M" + x + " " + y.toFixed(1) + " q8 " + (dy / 4).toFixed(1) + " 0 " + (dy / 2).toFixed(1) + " q-8 " + (dy / 4).toFixed(1) + " 0 " + (dy / 2).toFixed(1);
      p.setAttribute("d", fim && !sobe ? "M" + x + " 200 q8 6 0 13 q-8 6 0 13" : onda);
      p.setAttribute("opacity", T < 1.5 ? 0 : 1);
    });
    E.esc.setAttribute("opacity", T > 2 ? 1 : 0); E.volta.setAttribute("opacity", T > 2 ? 1 : 0);
  });

  /* ---------- am3-co2 ---------- */
  cria("am3-co2", function (box) {
    var svg = svgBase(box, 900, 440), E = { svg: svg };
    var X0 = 90, X1 = 860, Y0 = 380, Y1 = 40;
    function px(a) { return X0 + (a - 1950) / (2030 - 1950) * (X1 - X0); }
    function py(v) { return Y0 - (v - 260) / (440 - 260) * (Y0 - Y1); }
    E.px = px; E.py = py;
    [280, 320, 360, 400, 440].forEach(function (v) {
      el("path", { d: "M" + X0 + " " + py(v) + " H" + X1, stroke: "#E6E1F7", "stroke-width": 2 }, svg);
      txt(svg, X0 - 12, py(v) + 8, String(v), { "text-anchor": "end", "font-size": 20 });
    });
    [1960, 1980, 2000, 2020].forEach(function (a) { txt(svg, px(a), Y0 + 32, String(a), { "text-anchor": "middle", "font-size": 20 }); });
    el("path", { d: "M" + X0 + " " + Y0 + " H" + X1 + " M" + X0 + " " + Y0 + " V" + Y1, stroke: ROXO_E, "stroke-width": 3 }, svg);
    txt(svg, X0, Y1 - 12, "CO₂ (ppm)", { "font-weight": 800, "font-size": 22 });
    el("path", { d: "M" + X0 + " " + py(280) + " H" + X1, stroke: VERDE, "stroke-width": 3, "stroke-dasharray": "10 8" }, svg);
    txt(svg, X1, py(280) - 10, "antes da Revolução Industrial: 280", { "text-anchor": "end", "font-size": 20, "font-weight": 700, fill: VERDE });
    E.dados = [[1958, 315], [1965, 320], [1970, 325], [1975, 331], [1980, 339], [1985, 346], [1990, 354], [1995, 361], [2000, 369], [2005, 380], [2010, 389], [2015, 401], [2020, 414], [2024, 422]];
    E.linha = el("path", { d: "", stroke: VERM, "stroke-width": 5, fill: "none", "stroke-linejoin": "round", "stroke-linecap": "round" }, svg);
    E.ponta = el("circle", { r: 8, fill: VERM }, svg);
    E.rot = txt(svg, px(2024) - 10, py(422) - 18, "≈ 420", { "text-anchor": "end", "font-weight": 800, fill: VERM, opacity: 0 });
    return E;
  }, function (E, t, fim) {
    var u = fim ? 1 : faixa(t, 0.3, 5.0), n = E.dados.length, k = u * (n - 1), d = "";
    for (var i = 0; i <= Math.floor(k); i++) d += (i ? " L" : "M") + E.px(E.dados[i][0]).toFixed(1) + " " + E.py(E.dados[i][1]).toFixed(1);
    var i0 = Math.min(n - 2, Math.floor(k)), f = k - i0, a = E.dados[i0], b = E.dados[i0 + 1];
    var xa = E.px(a[0] + (b[0] - a[0]) * f), ya = E.py(a[1] + (b[1] - a[1]) * f);
    if (u < 1) d += " L" + xa.toFixed(1) + " " + ya.toFixed(1);
    E.linha.setAttribute("d", d);
    E.ponta.setAttribute("cx", (u < 1 ? xa : E.px(2024)).toFixed(1)); E.ponta.setAttribute("cy", (u < 1 ? ya : E.py(422)).toFixed(1));
    E.rot.setAttribute("opacity", u >= 1 ? 1 : 0);
  });

  /* ---------- am3-mar ---------- */
  cria("am3-mar", function (box) {
    var svg = svgBase(box, 900, 420), E = { svg: svg, mol: [], h: [] };
    el("rect", { x: 0, y: 0, width: 900, height: 130, fill: "#F2F6FF", rx: 26 }, svg);
    el("rect", { x: 0, y: 130, width: 900, height: 290, fill: "#D7E7F7", rx: 26 }, svg);
    el("path", { d: "M0 130 Q75 118 150 130 T300 130 T450 130 T600 130 T750 130 T900 130", stroke: "#7FA9D6", "stroke-width": 5, fill: "none" }, svg);
    txt(svg, 30, 50, "ar", { "font-weight": 800 }); txt(svg, 30, 175, "mar", { "font-weight": 800, fill: AZUL });
    for (var i = 0; i < 6; i++) { E.mol.push({ g: co2(svg), x: 160 + i * 110 }); }
    for (var j = 0; j < 6; j++) {
      var g = el("g", {}, svg);
      el("circle", { r: 13, fill: "#FFE1DC", stroke: VERM, "stroke-width": 2 }, g);
      txt(g, 0, 7, "H⁺", { "text-anchor": "middle", "font-size": 17, "font-weight": 800, fill: VERM });
      g.setAttribute("opacity", 0);
      E.h.push({ g: g, x: 160 + j * 110 });
    }
    E.coral = el("path", { d: "", fill: "#F3C5A8", stroke: "#B06A3E", "stroke-width": 3 }, svg);
    txt(svg, 760, 405, "coral (CaCO₃)", { "text-anchor": "middle", "font-size": 20, "font-weight": 700, fill: "#8A4B24" });
    E.ph = txt(svg, 860, 50, "pH do mar 8,2", { "text-anchor": "end", "font-weight": 800, fill: AZUL });
    return E;
  }, function (E, t, fim) {
    var T = fim ? 99 : t, desce = faixa(T, 0.4, 2.6), vira = faixa(T, 2.6, 3.6), encolhe = faixa(T, 3.6, 5.4);
    E.mol.forEach(function (o, i) {
      var d = treme(T, i), y = 70 + 150 * desce;
      pos(o.g, o.x + d[0], y + d[1]); o.g.setAttribute("opacity", (1 - vira).toFixed(2));
    });
    E.h.forEach(function (o, i) {
      var d = treme(T, i + 5), y = 220 + 40 * vira + 25 * Math.sin(i);
      pos(o.g, o.x + d[0] + 30 * encolhe * (i % 2 ? 1 : 0.5), y + d[1]); o.g.setAttribute("opacity", vira.toFixed(2));
    });
    var s = 1 - 0.3 * encolhe;
    E.coral.setAttribute("d", "M" + (760 - 70 * s) + " 380 C" + (760 - 70 * s) + " " + (380 - 60 * s) + " " + (760 - 30 * s) + " " + (380 - 110 * s) + " 760 " + (380 - 70 * s) +
      " C" + (760 + 20 * s) + " " + (380 - 120 * s) + " " + (760 + 70 * s) + " " + (380 - 80 * s) + " " + (760 + 70 * s) + " 380 Z");
    E.ph.textContent = encolhe > 0.5 ? "pH do mar 8,1" : "pH do mar 8,2";
  });

  /* ---------- am3-ph ---------- */
  cria("am3-ph", function (box) {
    var svg = svgBase(box, 1000, 300), E = { svg: svg };
    var cores = ["#D9402B", "#E8674A", "#F08A3C", "#F5B13A", "#F5D23A", "#C9DB4A", "#8CCB5A", "#5BB86A", "#4BA59A", "#4A8FC4", "#4A72C4", "#5A5BC4", "#6A4AB4", "#7A3AA4"];
    E.x = function (p) { return 60 + p * 62; };
    cores.forEach(function (c, i) { el("rect", { x: E.x(i), y: 100, width: 62, height: 46, fill: c }, svg); });
    el("rect", { x: 60, y: 100, width: 868, height: 46, rx: 8, fill: "none", stroke: ROXO_E, "stroke-width": 2 }, svg);
    for (var p = 0; p <= 14; p += 1) txt(svg, E.x(p), 176, String(p), { "text-anchor": "middle", "font-size": 18 });
    el("path", { d: "M" + E.x(5.6) + " 40 V158", stroke: ROXO_E, "stroke-width": 3, "stroke-dasharray": "6 5" }, svg);
    txt(svg, E.x(5.6) - 10, 34, "chuva normal: 5,6", { "text-anchor": "end", "font-size": 18, "font-weight": 700 });
    E.marc = el("g", {}, svg);
    el("path", { d: "M0 0 L-14 -24 H14 Z", fill: ROXO_E }, E.marc);
    E.rot = txt(svg, 0, 230, "", { "text-anchor": "middle", "font-weight": 800, fill: ROXO_E });
    E.fat = txt(svg, E.x(6), 280, "[H⁺] 100 vezes maior", { "text-anchor": "middle", "font-weight": 800, fill: VERM, opacity: 0 });
    return E;
  }, function (E, t, fim) {
    var u = fim ? 1 : faixa(t, 0.6, 3.0), p = 7 - 2 * u, x = E.x(p);
    E.marc.setAttribute("transform", "translate(" + x.toFixed(1) + " 98)");
    E.rot.setAttribute("x", x.toFixed(1));
    E.rot.textContent = "lago: pH " + (u >= 1 ? "5" : (u <= 0 ? "7" : p.toFixed(1).replace(".", ","))) + (u >= 1 ? "  ·  [H⁺] = 10⁻⁵" : (u <= 0 ? "  ·  [H⁺] = 10⁻⁷" : ""));
    E.fat.setAttribute("opacity", u >= 1 ? 1 : 0);
  });

  /* ---------- am3-ozonio ---------- */
  cria("am3-ozonio", function (box) {
    var svg = svgBase(box, 900, 460), E = { svg: svg, o3: [], uv: [] };
    el("rect", { x: 0, y: 90, width: 900, height: 160, rx: 26, fill: "#EAF3FF" }, svg);
    txt(svg, 20, 120, "camada de ozônio (15 a 35 km)", { "font-weight": 800, "font-size": 20, fill: AZUL });
    for (var i = 0; i < 9; i++) { var g = o3(svg); E.o3.push({ g: g, x: 120 + i * 85, y: 175 + (i % 2) * 30, morto: 0 }); }
    for (var k = 0; k < 5; k++) E.uv.push(el("path", { d: "M0 0", stroke: "#8A5BE0", "stroke-width": 5, "stroke-linecap": "round", fill: "none" }, svg));
    txt(svg, 20, 40, "ultravioleta", { "font-weight": 800, fill: "#8A5BE0", "font-size": 20 });
    el("rect", { x: 0, y: 400, width: 900, height: 60, rx: 18, fill: "#C9DDB6" }, svg);
    txt(svg, 880, 440, "superfície", { "text-anchor": "end", "font-weight": 800, fill: "#3E6B2E" });
    E.cfc = el("g", {}, svg);
    el("circle", { r: 12, fill: "#5A5A66" }, E.cfc);
    [[-18, -12], [18, -12], [-18, 12], [18, 12]].forEach(function (p, j) { el("circle", { cx: p[0], cy: p[1], r: 10, fill: j < 2 ? "#4EB87A" : "#A6D8F0", stroke: "#2E6B4A", "stroke-width": 1 }, E.cfc); });
    E.lcfc = txt(svg, 0, 0, "CFC", { "font-weight": 800, "font-size": 20 });
    E.cl = el("g", {}, svg);
    el("circle", { r: 13, fill: "#4EB87A", stroke: "#2E6B4A", "stroke-width": 2 }, E.cl);
    txt(E.cl, 0, 6, "Cl", { "text-anchor": "middle", "font-weight": 800, "font-size": 15, fill: "#fff" });
    E.cont = txt(svg, 880, 40, "", { "text-anchor": "end", "font-weight": 800, fill: VERM });
    return E;
  }, function (E, t, fim) {
    var T = fim ? 99 : t, sobe = faixa(T, 0.5, 2.5), solta = T > 2.7;
    pos(E.cfc, 440, 380 - 150 * sobe); E.cfc.setAttribute("opacity", solta ? 0.35 : 1);
    E.lcfc.setAttribute("x", 470); E.lcfc.setAttribute("y", (385 - 150 * sobe).toFixed(1));
    /* o cloro visita 6 ozônios, um a cada 1,1 s */
    var alvo = [4, 3, 5, 2, 6, 1], fase = (T - 2.8) / 1.1, idx = Math.floor(fase), mortos = 0;
    E.o3.forEach(function (o, i) { var d = treme(T, i); var j = alvo.indexOf(i); var morto = j >= 0 && j < idx + (fase - idx > 0.55 ? 1 : 0) && fase >= 0;
      if (morto) mortos++; o.g.setAttribute("opacity", morto ? 0.12 : 1); pos(o.g, o.x + d[0], o.y + d[1]); });
    if (!solta) { E.cl.setAttribute("opacity", 0); }
    else {
      E.cl.setAttribute("opacity", 1);
      var a = Math.max(0, Math.min(alvo.length - 1, idx)), b = Math.min(alvo.length - 1, a + 1), f = Math.max(0, fase - idx);
      if (idx >= alvo.length) { a = b = alvo.length - 1; f = 0; }
      var oa = idx < 0 ? { x: 440, y: 230 } : E.o3[alvo[a]], ob = E.o3[alvo[idx < 0 ? 0 : b]];
      var u = suave(Math.min(1, f * 1.4));
      pos(E.cl, oa.x + (ob.x - oa.x) * u, oa.y - 30 + (ob.y - oa.y) * u);
    }
    E.uv.forEach(function (p, i) {
      var f = ((T * 0.5 + i / 5) % 1), x = 110 + i * 170, chega = 400 * mortos / 6 * (i % 2 ? 1 : 0.4);
      var ymax = 150 + chega; var y = 30 + (ymax - 30) * f;
      p.setAttribute("d", "M" + x + " " + y.toFixed(1) + " l10 22");
    });
    E.cont.textContent = mortos ? "O₃ destruídos: " + mortos + "  ·  o Cl continua" : "";
  });

  /* ---------- am3-aterro (ciclo) ---------- */
  cria("am3-aterro", function (box) {
    var svg = svgBase(box, 1040, 420), E = { svg: svg, gotasL: [], gotasA: [], bolL: [], bolA: [] };
    [[20, "Lixão"], [540, "Aterro sanitário"]].forEach(function (p) {
      el("rect", { x: p[0], y: 20, width: 480, height: 380, rx: 30, fill: LILAS, stroke: "#D9D2F5", "stroke-width": 2 }, svg);
      txt(svg, p[0] + 240, 60, p[1], { "text-anchor": "middle", "font-weight": 800, "font-size": 28 });
      el("rect", { x: p[0] + 20, y: 250, width: 440, height: 130, rx: 20, fill: "#D9B48A" }, svg);
      el("rect", { x: p[0] + 20, y: 340, width: 440, height: 40, rx: 14, fill: "#9CC3EA" }, svg);
      txt(svg, p[0] + 440, 368, "água subterrânea", { "text-anchor": "end", "font-size": 17, fill: AZUL, "font-weight": 700 });
      el("path", { d: "M" + (p[0] + 90) + " 250 L" + (p[0] + 160) + " 160 L" + (p[0] + 330) + " 160 L" + (p[0] + 400) + " 250 Z", fill: "#8A7F6E" }, svg);
    });
    E.agua = el("rect", { x: 40, y: 340, width: 440, height: 40, rx: 14, fill: "#4B3A2A", opacity: 0 }, svg);
    el("path", { d: "M600 252 H1000", stroke: ROXO, "stroke-width": 8 }, svg);
    txt(svg, 980, 285, "manta", { "text-anchor": "end", "font-size": 18, "font-weight": 800, fill: ROXO });
    el("path", { d: "M1000 252 V300 H1010", stroke: "#5E5A70", "stroke-width": 8, fill: "none" }, svg);
    txt(svg, 1012, 320, "tratamento", { "text-anchor": "end", "font-size": 16, "font-weight": 700 });
    el("path", { d: "M780 160 V125", stroke: "#5E5A70", "stroke-width": 8 }, svg);
    E.chama = el("path", { d: "M780 125 C768 110 773 98 780 86 C787 98 792 110 780 125 Z", fill: "#F5B800", stroke: VERM, "stroke-width": 2, opacity: 0 }, svg);
    txt(svg, 800, 118, "metano queimado", { "font-size": 17, "font-weight": 700, fill: VERM });
    for (var i = 0; i < 5; i++) {
      E.gotasL.push(el("circle", { r: 7, fill: "#4B3A2A" }, svg));
      E.gotasA.push(el("circle", { r: 7, fill: "#4B3A2A" }, svg));
      E.bolL.push(el("circle", { r: 8, fill: "none", stroke: "#7A7F8C", "stroke-width": 3 }, svg));
      E.bolA.push(el("circle", { r: 8, fill: "none", stroke: "#7A7F8C", "stroke-width": 3 }, svg));
    }
    txt(svg, 470, 140, "metano no ar", { "text-anchor": "end", "font-size": 17, "font-weight": 700, fill: "#5E5A70" });
    return E;
  }, function (E, t, fim) {
    var T = fim ? 6 : t;
    E.agua.setAttribute("opacity", (0.55 * faixa(T, 1, 6)).toFixed(2));
    E.chama.setAttribute("opacity", faixa(T, 1, 2).toFixed(2));
    for (var i = 0; i < 5; i++) {
      var f = ((T * 0.35 + i / 5) % 1), x = 150 + i * 50;
      E.gotasL[i].setAttribute("cx", x); E.gotasL[i].setAttribute("cy", (250 + 110 * f).toFixed(1));
      var xa = 670 + i * 60, ya = 230 + 18 * Math.min(1, f * 2);
      E.gotasA[i].setAttribute("cx", (xa + (f > 0.5 ? (f - 0.5) * 2 * (1000 - xa) : 0)).toFixed(1)); E.gotasA[i].setAttribute("cy", ya.toFixed(1));
      var g = ((T * 0.3 + i / 5) % 1);
      E.bolL[i].setAttribute("cx", 180 + i * 45); E.bolL[i].setAttribute("cy", (160 - 120 * g).toFixed(1)); E.bolL[i].setAttribute("opacity", (1 - g).toFixed(2));
      var xb = 700 + i * 40; E.bolA[i].setAttribute("cx", (xb + (780 - xb) * g).toFixed(1)); E.bolA[i].setAttribute("cy", (200 - 60 * g).toFixed(1)); E.bolA[i].setAttribute("opacity", (1 - g * 0.8).toFixed(2));
    }
  });

  /* ---------- am3-pilha ---------- */
  cria("am3-pilha", function (box) {
    var modo = box.getAttribute("data-modo") || "lixo";
    var svg = svgBase(box, 900, 420), E = { svg: svg, modo: modo, met: [] };
    if (modo === "reversa") {
      var cx = 450, cy = 215, R = 150, nos = ["consumidor", "ponto de coleta (loja)", "reciclagem", "fábrica"];
      el("circle", { cx: cx, cy: cy, r: R, fill: "none", stroke: "#D9D2F5", "stroke-width": 14 }, svg);
      E.arco = el("circle", { cx: cx, cy: cy, r: R, fill: "none", stroke: ROXO, "stroke-width": 14, "stroke-linecap": "round", "stroke-dasharray": "0 2000", transform: "rotate(-90 " + cx + " " + cy + ")" }, svg);
      E.nos = nos.map(function (s, i) {
        var a = -Math.PI / 2 + i * Math.PI / 2, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
        var g = el("g", {}, svg);
        el("circle", { cx: x, cy: y, r: 24, fill: AMAR, stroke: "#B88A00", "stroke-width": 3 }, g);
        var al = i === 1 ? "start" : (i === 3 ? "end" : "middle");
        txt(g, x + (i === 1 ? 36 : (i === 3 ? -36 : 0)), y + (i === 0 ? -38 : (i === 2 ? 56 : 8)), s, { "text-anchor": al, "font-weight": 800 });
        g.setAttribute("opacity", 0);
        return g;
      });
      E.pilha = el("g", {}, svg);
      el("rect", { x: -14, y: -26, width: 28, height: 52, rx: 6, fill: ROXO, stroke: ROXO_E, "stroke-width": 2 }, E.pilha);
      el("rect", { x: -6, y: -32, width: 12, height: 7, rx: 2, fill: "#9A93B8" }, E.pilha);
      E.cx = cx; E.cy = cy; E.R = R;
      return E;
    }
    el("rect", { x: 0, y: 220, width: 900, height: 200, rx: 26, fill: "#D9B48A" }, svg);
    el("rect", { x: 0, y: 360, width: 900, height: 60, rx: 18, fill: "#9CC3EA" }, svg);
    txt(svg, 880, 395, "água subterrânea", { "text-anchor": "end", "font-weight": 700, fill: AZUL });
    E.pilha = el("g", { transform: "translate(450 200)" }, svg);
    E.casca = el("rect", { x: -40, y: -80, width: 80, height: 150, rx: 14, fill: "#8C84B8", stroke: "#4B4466", "stroke-width": 3 }, E.pilha);
    el("rect", { x: -16, y: -94, width: 32, height: 16, rx: 4, fill: "#5E5A70" }, E.pilha);
    E.ferr = el("rect", { x: -40, y: -80, width: 80, height: 150, rx: 14, fill: "#B0642A", opacity: 0 }, E.pilha);
    [["Hg", "#7A7F8C"], ["Cd", "#C99A00"], ["Pb", "#4B4F5A"]].forEach(function (m, j) {
      for (var k = 0; k < 3; k++) {
        var g = el("g", {}, svg);
        el("circle", { r: 15, fill: m[1], stroke: "#2E2E36", "stroke-width": 1.5 }, g);
        txt(g, 0, 6, m[0], { "text-anchor": "middle", "font-weight": 800, "font-size": 14, fill: "#fff" });
        E.met.push({ g: g, xf: 200 + (j * 3 + k) * 60 + sorteio(j * 3 + k) * 20, yf: 260 + sorteio(j * 7 + k) * 120 });
      }
    });
    E.rot = txt(svg, 450, 40, "pilha no lixo comum", { "text-anchor": "middle", "font-weight": 800, "font-size": 26 });
    return E;
  }, function (E, t, fim) {
    var T = fim ? 99 : t;
    if (E.modo === "reversa") {
      var u = fim ? 1 : faixa(t, 0.4, 5.0), comp = 2 * Math.PI * E.R;
      E.arco.setAttribute("stroke-dasharray", (comp * u).toFixed(1) + " 2000");
      E.nos.forEach(function (g, i) { g.setAttribute("opacity", u >= i / 4 ? 1 : 0); });
      var a = -Math.PI / 2 + 2 * Math.PI * u;
      pos(E.pilha, E.cx + (E.R - 60) * Math.cos(a), E.cy + (E.R - 60) * Math.sin(a));
      return;
    }
    var corr = faixa(T, 0.6, 2.4), vaza = faixa(T, 2.6, 6.0);
    E.ferr.setAttribute("opacity", (0.85 * corr).toFixed(2));
    E.met.forEach(function (m, i) {
      var d = treme(T, i), x = 450 + (m.xf - 450) * vaza, y = 200 + (m.yf - 200) * vaza;
      pos(m.g, x + d[0], y + d[1]); m.g.setAttribute("opacity", vaza > 0.02 ? 1 : 0);
    });
    E.rot.textContent = vaza > 0.5 ? "metais pesados no solo e na água" : (corr > 0.5 ? "a carcaça enferruja e se rompe" : "pilha no lixo comum");
  });

  /* ---------- am3-energia ---------- */
  cria("am3-energia", function (box) {
    var svg = svgBase(box, 820, 380), E = { svg: svg };
    el("path", { d: "M80 320 H780", stroke: ROXO_E, "stroke-width": 3 }, svg);
    E.b1 = el("rect", { x: 140, y: 320, width: 180, height: 0, rx: 14, fill: "#8C84B8" }, svg);
    E.b2 = el("rect", { x: 500, y: 320, width: 180, height: 0, rx: 14, fill: VERDE }, svg);
    txt(svg, 230, 358, "da bauxita", { "text-anchor": "middle", "font-weight": 800, "font-size": 30 });
    txt(svg, 590, 358, "reciclando", { "text-anchor": "middle", "font-weight": 800, "font-size": 30 });
    E.v1 = txt(svg, 230, 0, "15 000 kWh", { "text-anchor": "middle", "font-weight": 800, "font-size": 30, opacity: 0 });
    E.v2 = txt(svg, 590, 0, "750 kWh", { "text-anchor": "middle", "font-weight": 800, "font-size": 30, opacity: 0 });
    E.eco = txt(svg, 590, 140, "economia de 95%", { "text-anchor": "middle", "font-weight": 800, fill: VERDE, "font-size": 36, opacity: 0 });
    return E;
  }, function (E, t, fim) {
    var u1 = fim ? 1 : faixa(t, 0.3, 2.0), u2 = fim ? 1 : faixa(t, 2.2, 3.0), H = 270;
    var h1 = H * u1, h2 = H * 0.05 * u2;
    E.b1.setAttribute("y", (320 - h1).toFixed(1)); E.b1.setAttribute("height", h1.toFixed(1));
    E.b2.setAttribute("y", (320 - h2).toFixed(1)); E.b2.setAttribute("height", h2.toFixed(1));
    E.v1.setAttribute("y", (305 - h1).toFixed(1)); E.v1.setAttribute("opacity", u1 > 0.95 ? 1 : 0);
    E.v2.setAttribute("y", (305 - h2).toFixed(1)); E.v2.setAttribute("opacity", u2 > 0.95 ? 1 : 0);
    E.eco.setAttribute("opacity", (fim || t > 3.4) ? 1 : 0);
  });
})();
