/* Animações de Princípio de Le Chatelier e de pH e pOH (Química, PISM III). Prefixo ph3-.
   Regra: só se movem na tela aberta (.slide.ativo) e depois que a figura aparece (data-anima-passo);
   com prefers-reduced-motion, cada uma mostra o quadro final, parado.
   - ph3-perturba   N2 + 3 H2 <=> 2 NH3: entra N2 e o sistema chega a um novo equilíbrio (gráfico que se desenha uma vez e fica;
                    números da figura v-equil-perturbacao da apostila, mesmo Kc).
   - ph3-seringa    seringa com gás: o êmbolo desce, o volume cai e as partículas se juntam em pares (o lado com menos mols de gás).
   - ph3-aberto     a garrafa abre: o CO2 escapa, o equilíbrio CO2(g) <=> CO2(aq) vai para a esquerda e as bolhas sobem.
   - ph3-tubos      N2O4 <=> 2 NO2 (ΔH > 0): no banho quente a cor castanha fica mais forte; no gelo, clareia.
   - ph3-catalisador diagrama de entalpia: o caminho com catalisador baixa o topo de 140 para 110 kJ; as duas Ea caem 30 kJ.
   - ph3-lampada    HCl e CH3COOH na mesma concentração: muitos íons e lâmpada forte; poucos íons e lâmpada fraca.
   - ph3-forca      Ka de quatro ácidos em escala de potências de 10 (barras que crescem uma vez e ficam).
   - ph3-diluicao   grau de ionização do ácido acético contra a concentração (Ka = 1,8 · 10⁻⁵), curva que se desenha uma vez.
   - ph3-ioncomum   acetato de sódio no vinagre: o acetato salta, o H+ cai e o ácido não ionizado aumenta (barras).
   - ph3-kw         [H+] e [OH−] numa escala de potências de 10: quando uma barra sobe, a outra desce; o produto fica 10⁻¹⁴.
   - ph3-escala     escala de pH de 0 a 14: os materiais da apostila aparecem um a um.
   - ph3-indicador  tubo com azul de bromotimol: o pH sobe de 4 a 10 e a cor vira de amarelo para verde e azul.
   - ph3-faixas     faixas de viragem de três indicadores (alaranjado de metila, azul de bromotimol, fenolftaleína). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "Figtree,'Segoe UI',sans-serif";
  var ROXO = "#6551D1", ROXO_T = "#3F2FA0", CARVAO = "#292B2C", CINZA = "#8C84B8", LILAS = "#F1EEFD", VERDE = "#1E9E6A";
  var H_COR = "#D62839", OH_COR = "#2F6BD8", AMARELO = "#FFD10C";

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-family": FONTE }, at || {}), pai);
    t.innerHTML = s;
    return t;
  }
  function sub(s) { return s.replace(/_(\d+|[a-z])/g, '<tspan baseline-shift="sub" font-size="70%">$1</tspan>').replace(/\^([+−-]|\d[+−-]?)/g, '<tspan baseline-shift="super" font-size="70%">$1</tspan>'); }
  function parado() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function lim(u) { return Math.max(0, Math.min(1, u)); }
  function suave(u) { u = lim(u); return u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; }
  function sorteio(i) { var x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); }
  function op(e, v) { e.setAttribute("opacity", lim(v).toFixed(2)); }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 " + w + " " + h, "aria-hidden": "true" }, box);
    svg.style.cssText = "display:block;width:100%;height:100%;overflow:visible";
    return svg;
  }
  function tracoParcial(path, u) {
    var L = path.getTotalLength ? path.getTotalLength() : 1000;
    path.style.strokeDasharray = L + " " + L;
    path.style.strokeDashoffset = (L * (1 - lim(u))).toFixed(1);
  }
  function mistura(c1, c2, u) {
    var a = [1, 3, 5].map(function (i) { return parseInt(c1.substr(i, 2), 16); });
    var b = [1, 3, 5].map(function (i) { return parseInt(c2.substr(i, 2), 16); });
    return "rgb(" + a.map(function (v, i) { return Math.round(v + (b[i] - v) * lim(u)); }).join(",") + ")";
  }
  function seta(pai, x0, y0, x1, y1, cor, larg) {
    var g = el("g", {}, pai), ang = Math.atan2(y1 - y0, x1 - x0), p = 16;
    el("line", { x1: x0, y1: y0, x2: x1 - Math.cos(ang) * 5, y2: y1 - Math.sin(ang) * 5, stroke: cor, "stroke-width": larg || 5, "stroke-linecap": "round" }, g);
    el("path", { d: "M" + (x1 - p * Math.cos(ang - .45)) + " " + (y1 - p * Math.sin(ang - .45)) + " L" + x1 + " " + y1 + " L" +
                 (x1 - p * Math.cos(ang + .45)) + " " + (y1 - p * Math.sin(ang + .45)), fill: "none", stroke: cor, "stroke-width": larg || 5,
                 "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
    return g;
  }

  /* Motor comum: monta(box) devolve o estado; desenha(E, t, final) põe o quadro do instante t (s). */
  function cria(nome, monta, desenha) {
    function prepara(box) { var E = box._ph3 = monta(box); E.vez = 0; desenha(E, 0, false); return E; }
    window.QuarksAnimacoes[nome] = {
      inicia: prepara,
      zera: function (box) { if (box._ph3) box._ph3.vez = -1; prepara(box); },
      roda: function (box) {
        if (box._ph3) box._ph3.vez = -1;
        var E = prepara(box), slide = box.closest(".slide");
        if (parado()) { desenha(E, 999, true); return; }
        var t0 = null, ultimo = 0, pausa = 0;
        function quadro(agora) {
          if (box._ph3 !== E || E.vez !== 0) return;
          if (slide && !slide.classList.contains("ativo")) { t0 = null; requestAnimationFrame(quadro); return; }
          if (t0 === null) t0 = agora - pausa;
          if (agora - ultimo > 33) { ultimo = agora; pausa = agora - t0; desenha(E, pausa / 1000, false); }
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      }
    };
  }

  function eixos(svg, x0, y0, x1, y1, rotX, rotY) {
    el("path", { d: "M" + x0 + " " + y1 + " V" + y0 + " H" + x1, fill: "none", stroke: CARVAO, "stroke-width": 3 }, svg);
    el("path", { d: "M" + (x0 - 9) + " " + (y1 + 16) + " L" + x0 + " " + y1 + " L" + (x0 + 9) + " " + (y1 + 16), fill: "none", stroke: CARVAO, "stroke-width": 3 }, svg);
    el("path", { d: "M" + (x1 - 16) + " " + (y0 - 9) + " L" + x1 + " " + y0 + " L" + (x1 - 16) + " " + (y0 + 9), fill: "none", stroke: CARVAO, "stroke-width": 3 }, svg);
    if (rotX) txt(svg, x1, y0 + 34, rotX, { "font-size": 22, fill: CARVAO, "text-anchor": "end" });
    if (rotY) txt(svg, x0 + 14, y1 + 8, rotY, { "font-size": 22, "font-weight": 700, fill: CARVAO });
  }

  /* ---------- ph3-perturba ---------- */
  cria("ph3-perturba", function (box) {
    var W = 720, H = 430, svg = svgBase(box, W, H);
    var x0 = 60, y0 = 380, x1 = 600, y1 = 30;
    eixos(svg, x0, y0, x1, y1, "tempo", "[ ]");
    var tx = function (t) { return x0 + t / 11 * (x1 - x0 - 20); }, ty = function (c) { return y0 - c / 2.4 * (y0 - y1 - 20); };
    var t1 = 3, t2 = 7, tf = 10;
    el("line", { x1: tx(t1), y1: y0, x2: tx(t1), y2: ty(2.3), stroke: CINZA, "stroke-width": 2, "stroke-dasharray": "7 6" }, svg);
    el("line", { x1: tx(t2), y1: y0, x2: tx(t2), y2: ty(2.3), stroke: CINZA, "stroke-width": 2, "stroke-dasharray": "7 6" }, svg);
    var r1 = txt(svg, tx(t1), ty(2.3) - 8, "entra N" + sub("_2"), { "font-size": 20, fill: CINZA, "text-anchor": "middle", "font-weight": 700 });
    var r2 = txt(svg, tx(t2), ty(2.3) - 8, "novo equilíbrio", { "font-size": 20, fill: CINZA, "text-anchor": "middle", "font-weight": 700 });
    var dados = [["N_2", 1.0, 2.0, 1.951, ROXO, ""], ["H_2", 1.5, 1.5, 1.353, CINZA, "10 7"], ["NH_3", 0.5, 0.5, 0.598, ROXO_T, ""]];
    var curvas = dados.map(function (d) {
      var pts = [], i;
      for (i = 0; i <= 30; i++) pts.push([tx(t1 * i / 30), ty(d[1])]);
      var pre = "M" + pts.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" L");
      var pos = [];
      for (i = 0; i <= 80; i++) {
        var t = t1 + (tf - t1) * i / 80, s = lim((t - t1) / (t2 - t1)), f = 1 - Math.pow(1 - s, 3);
        pos.push([tx(t), ty(d[2] + (d[3] - d[2]) * f)]);
      }
      var dpos = (d[2] !== d[1] ? " L" + tx(t1).toFixed(1) + " " + ty(d[2]).toFixed(1) : "") + " L" + pos.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" L");
      var p = el("path", { d: pre + dpos, fill: "none", stroke: d[4], "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, svg);
      if (d[5]) p.setAttribute("stroke-dasharray", d[5]);
      var r = txt(svg, tx(tf) + 12, ty(d[3]) + (d[0] === "NH_3" ? 4 : 8), sub(d[0]), { "font-size": 24, "font-weight": 800, fill: d[4] });
      return { p: p, r: r, tracejado: !!d[5] };
    });
    return { curvas: curvas, r1: r1, r2: r2 };
  }, function (E, t) {
    var u = lim(t / 5);
    E.curvas.forEach(function (c) {
      if (c.tracejado) { c.p.style.clipPath = "inset(0 " + ((1 - u) * 100).toFixed(1) + "% 0 0)"; } else tracoParcial(c.p, u);
      op(c.r, (u - .9) * 10);
    });
    op(E.r1, (u - .3) * 6); op(E.r2, (u - .65) * 6);
  });

  /* ---------- ph3-seringa ---------- */
  cria("ph3-seringa", function (box) {
    var W = 700, H = 320, svg = svgBase(box, W, H);
    el("rect", { x: 80, y: 90, width: 520, height: 150, rx: 18, fill: "#FFFFFF", stroke: CARVAO, "stroke-width": 4 }, svg);
    el("rect", { x: 600, y: 140, width: 50, height: 50, rx: 8, fill: CINZA }, svg);
    var embolo = el("g", {}, svg);
    el("rect", { x: 0, y: 96, width: 22, height: 138, rx: 6, fill: ROXO }, embolo);
    el("rect", { x: -70, y: 152, width: 70, height: 26, rx: 8, fill: ROXO }, embolo);
    el("rect", { x: -90, y: 120, width: 22, height: 90, rx: 6, fill: ROXO }, embolo);
    var g = el("g", {}, svg), pts = [];
    for (var i = 0; i < 8; i++) pts.push({ c: el("circle", { r: 15, fill: "#C2412C" }, g), ph: sorteio(i) * 6 });
    var rot = txt(svg, 340, 290, "", { "font-size": 26, "font-weight": 800, fill: ROXO_T, "text-anchor": "middle" });
    var rot2 = txt(svg, 340, 50, "", { "font-size": 24, "font-weight": 700, fill: CARVAO, "text-anchor": "middle" });
    return { embolo: embolo, pts: pts, rot: rot, rot2: rot2 };
  }, function (E, t, fim) {
    var desce = suave((t - 1.2) / 2.2), junta = suave((t - 3.6) / 2.4);
    if (fim) { desce = 1; junta = 1; }
    var xe = 100 + 250 * desce;
    E.embolo.setAttribute("transform", "translate(" + xe + ",0)");
    var x0 = xe + 40, x1 = 585, larg = x1 - x0;
    E.pts.forEach(function (a, i) {
      /* separadas: 2 linhas x 4 colunas no espaço livre; juntas: 4 pares (2 x 2), cada par com as duas bolinhas encostadas */
      var sx = x0 + ((i % 4) + .5) * larg / 4, sy = 130 + Math.floor(i / 4) * 70;
      var k = Math.floor(i / 2), lado = i % 2 ? 1 : -1;
      var px = x0 + ((k % 2) + .5) * larg / 2 + lado * 14, py = 130 + Math.floor(k / 2) * 70;
      var cx = sx + (px - sx) * junta + Math.sin(t * 1.3 + a.ph) * 4 * (1 - junta * .5), cy = sy + (py - sy) * junta + Math.cos(t * 1.1 + a.ph) * 3;
      a.c.setAttribute("cx", cx.toFixed(1)); a.c.setAttribute("cy", cy.toFixed(1));
      a.c.setAttribute("fill", mistura("#C2412C", "#7A6CC9", junta));
    });
    E.rot.textContent = desce < .02 ? "8 partículas de gás" : junta > .98 ? "4 partículas: menos mols de gás" : "o êmbolo comprime: a pressão sobe";
    E.rot2.textContent = junta > .98 ? "o equilíbrio foi para o lado com menos mols de gás" : "";
  });

  /* ---------- ph3-aberto ---------- */
  cria("ph3-aberto", function (box) {
    var W = 420, H = 560, svg = svgBase(box, W, H);
    var corpo = "M150 150 C150 110 175 95 180 60 H240 C245 95 270 110 270 150 V500 C270 525 255 535 240 535 H180 C165 535 150 525 150 500 Z";
    el("path", { d: corpo, fill: "#E6F4EA", stroke: CARVAO, "stroke-width": 4 }, svg);
    var liq = el("path", { d: "M152 220 H268 V500 C268 523 255 533 240 533 H180 C165 533 152 523 152 500 Z", fill: "#BFE3C9" }, svg);
    var tampa = el("rect", { x: 172, y: 36, width: 76, height: 28, rx: 6, fill: "#D62839" }, svg);
    var bolhas = [], i;
    for (i = 0; i < 14; i++) bolhas.push({ c: el("circle", { r: 5 + sorteio(i) * 4, fill: "#FFFFFF", stroke: "#7BB38C", "stroke-width": 2 }, svg), x: 165 + sorteio(i + 9) * 90, f: sorteio(i + 3) });
    var gas = [];
    for (i = 0; i < 4; i++) gas.push({ c: txt(svg, 0, 0, "CO" + sub("_2"), { "font-size": 22, "font-weight": 800, fill: CINZA, "text-anchor": "middle" }), f: i / 4, x: 175 + i * 22, lado: i % 2 ? 1 : -1 });
    var rot = txt(svg, 210, 560, "", { "font-size": 24, "font-weight": 800, fill: ROXO_T, "text-anchor": "middle" });
    return { tampa: tampa, bolhas: bolhas, gas: gas, rot: rot, liq: liq };
  }, function (E, t, fim) {
    var abre = fim ? 1 : suave((t - 1) / 1.2);
    E.tampa.setAttribute("transform", "translate(" + (90 * abre).toFixed(1) + "," + (-30 * abre).toFixed(1) + ") rotate(" + (35 * abre).toFixed(1) + " 210 50)");
    op(E.tampa, 1 - abre * .2);
    E.bolhas.forEach(function (b) {
      var vel = .1 + .25 * abre, f = (b.f + t * vel) % 1, y = 500 - f * 280;
      b.c.setAttribute("cx", (b.x + Math.sin(t * 2 + b.f * 9) * 3).toFixed(1)); b.c.setAttribute("cy", y.toFixed(1));
      op(b.c, (abre * .9 + .25) * (1 - Math.max(0, f - .9) * 10));
    });
    E.gas.forEach(function (g) {
      var f = (g.f + t * .18) % 1;
      g.c.setAttribute("x", (g.x + f * 70 * g.lado).toFixed(1)); g.c.setAttribute("y", (150 - f * 150).toFixed(1));
      op(g.c, abre * (f < .8 ? 1 : (1 - f) * 5));
    });
    E.rot.textContent = abre < .5 ? "fechada: equilíbrio" : "aberta: o CO₂ escapa";
  });

  /* ---------- ph3-tubos ---------- */
  cria("ph3-tubos", function (box) {
    var W = 700, H = 460, svg = svgBase(box, W, H);
    function tubo(x, banho, nome) {
      el("rect", { x: x - 120, y: 210, width: 240, height: 200, rx: 26, fill: banho, opacity: .8 }, svg);
      var gas = el("rect", { x: x - 40, y: 70, width: 80, height: 300, rx: 40, fill: "#B5651D" }, svg);
      el("rect", { x: x - 40, y: 70, width: 80, height: 300, rx: 40, fill: "none", stroke: CARVAO, "stroke-width": 4 }, svg);
      el("rect", { x: x - 30, y: 48, width: 60, height: 26, rx: 6, fill: CINZA }, svg);
      txt(svg, x, 448, nome, { "font-size": 26, "font-weight": 800, fill: CARVAO, "text-anchor": "middle" });
      return gas;
    }
    var quente = tubo(190, "#F7C9BD", "água quente"), frio = tubo(510, "#CFE5F7", "gelo");
    var ondas = el("g", {}, svg);
    for (var i = 0; i < 3; i++) el("path", { d: "M" + (110 + i * 60) + " 200 c-12 -18 12 -30 0 -48", fill: "none", stroke: "#E2553D", "stroke-width": 4, "stroke-linecap": "round" }, ondas);
    return { quente: quente, frio: frio, ondas: ondas };
  }, function (E, t, fim) {
    var u = fim ? 1 : suave((t - .8) / 4);
    op(E.quente, .55 + .45 * u); op(E.frio, .55 - .45 * u);
    E.ondas.setAttribute("transform", "translate(0," + (Math.sin(t * 2) * 3).toFixed(1) + ")");
    op(E.ondas, u);
  });

  /* ---------- ph3-catalisador ---------- */
  cria("ph3-catalisador", function (box) {
    var W = 720, H = 440, svg = svgBase(box, W, H);
    var x0 = 70, y0 = 400, x1 = 640, y1 = 20;
    eixos(svg, x0, y0, x1, y1, "caminho da reação", "H (kJ)");
    var ty = function (v) { return y0 - v / 160 * (y0 - y1 - 10); };
    [30, 60, 110, 140].forEach(function (v) {
      el("line", { x1: x0, y1: ty(v), x2: 600, y2: ty(v), stroke: CINZA, "stroke-width": 1.5, "stroke-dasharray": "5 6" }, svg);
      txt(svg, x0 - 10, ty(v) + 8, v, { "font-size": 22, "font-weight": 700, fill: CARVAO, "text-anchor": "end" });
    });
    function perfil(topo) {
      var d = "", i;
      for (i = 0; i <= 120; i++) {
        var xs = i / 12, y = xs < 5 ? 60 + (topo - 60) * Math.exp(-Math.pow((xs - 5) / 1.25, 2)) : 30 + (topo - 30) * Math.exp(-Math.pow((xs - 5) / 1.25, 2));
        d += (i ? " L" : "M") + (x0 + 10 + xs * 50).toFixed(1) + " " + ty(y).toFixed(1);
      }
      return d;
    }
    var sem = el("path", { d: perfil(140), fill: "none", stroke: ROXO, "stroke-width": 5 }, svg);
    var com = el("path", { d: perfil(110), fill: "none", stroke: VERDE, "stroke-width": 5, "stroke-dasharray": "12 8" }, svg);
    var r1 = txt(svg, 330, ty(140) - 12, "sem catalisador", { "font-size": 22, "font-weight": 800, fill: ROXO, "text-anchor": "middle" });
    var r2 = txt(svg, 405, ty(100), "com catalisador", { "font-size": 22, "font-weight": 800, fill: VERDE });
    var ea = el("g", {}, svg);
    seta(ea, 200, ty(60), 200, ty(110), VERDE, 4);
    txt(ea, 190, ty(92), "80 → 50", { "font-size": 20, "font-weight": 700, fill: VERDE, "text-anchor": "end" });
    seta(ea, 600, ty(30), 600, ty(110), VERDE, 4);
    txt(ea, 610, ty(72), "110 → 80", { "font-size": 20, "font-weight": 700, fill: VERDE });
    txt(svg, x0 + 16, ty(60) - 10, "reagentes", { "font-size": 20, fill: CARVAO });
    txt(svg, 470, ty(30) - 10, "produtos", { "font-size": 20, fill: CARVAO });
    return { sem: sem, com: com, r1: r1, r2: r2, ea: ea };
  }, function (E, t, fim) {
    var u1 = fim ? 1 : lim(t / 2.5), u2 = fim ? 1 : lim((t - 2.8) / 2.5);
    tracoParcial(E.sem, u1); op(E.r1, (u1 - .8) * 5);
    E.com.style.clipPath = "inset(0 " + ((1 - u2) * 100).toFixed(1) + "% 0 0)";
    op(E.com, u2 > 0 ? 1 : 0); op(E.r2, (u2 - .8) * 5); op(E.ea, fim ? 1 : (t - 5.6) * 2);
  });

  /* ---------- ph3-lampada ---------- */
  cria("ph3-lampada", function (box) {
    var W = 860, H = 460, svg = svgBase(box, W, H);
    function copo(x, nome, ions, lampada) {
      var g = el("g", {}, svg);
      el("path", { d: "M" + (x - 140) + " 190 V420 H" + (x + 140) + " V190", fill: "#EEF6FD", stroke: CARVAO, "stroke-width": 4 }, g);
      el("rect", { x: x - 90, y: 150, width: 12, height: 220, fill: "#7A7A7A" }, g);
      el("rect", { x: x + 78, y: 150, width: 12, height: 220, fill: "#7A7A7A" }, g);
      el("path", { d: "M" + (x - 84) + " 150 V60 H" + (x - 30) + " M" + (x + 30) + " 60 H" + (x + 84) + " V150", fill: "none", stroke: CARVAO, "stroke-width": 4 }, g);
      var brilho = el("circle", { cx: x, cy: 60, r: 60, fill: AMARELO, opacity: 0 }, g);
      el("circle", { cx: x, cy: 60, r: 26, fill: "#FFFFFF", stroke: CARVAO, "stroke-width": 4 }, g);
      txt(g, x, 452, nome, { "font-size": 26, "font-weight": 800, fill: CARVAO, "text-anchor": "middle" });
      var ps = [];
      for (var i = 0; i < 12; i++) {
        var ion = i < ions, p = { x: x - 115 + sorteio(i + x) * 230, y: 210 + sorteio(i * 3 + x) * 190, ph: sorteio(i + 7) * 6, ion: ion };
        if (ion) {
          p.a = txt(g, 0, 0, "+", { "font-size": 30, "font-weight": 900, fill: H_COR, "text-anchor": "middle" });
          p.b = txt(g, 0, 0, "−", { "font-size": 30, "font-weight": 900, fill: OH_COR, "text-anchor": "middle" });
        } else {
          p.a = el("circle", { r: 11, fill: CINZA }, g);
          p.b = el("circle", { r: 11, fill: ROXO }, g);
        }
        ps.push(p);
      }
      return { brilho: brilho, ps: ps, forte: lampada };
    }
    return { c: [copo(220, "HCl 0,1 mol/L", 12, 1), copo(640, "CH" + sub("_3") + "COOH 0,1 mol/L", 1, .25)] };
  }, function (E, t, fim) {
    var u = fim ? 1 : suave((t - .5) / 2);
    E.c.forEach(function (c) {
      op(c.brilho, u * c.forte * (.85 + .15 * Math.sin(t * 3)));
      c.ps.forEach(function (p) {
        var dx = Math.sin(t * .9 + p.ph) * 6, dy = Math.cos(t * .7 + p.ph) * 5;
        if (p.ion) {
          p.a.setAttribute("x", (p.x - 14 + dx).toFixed(1)); p.a.setAttribute("y", (p.y + 10 + dy).toFixed(1));
          p.b.setAttribute("x", (p.x + 14 - dx).toFixed(1)); p.b.setAttribute("y", (p.y + 10 - dy).toFixed(1));
        } else {
          p.a.setAttribute("cx", (p.x - 9 + dx * .4).toFixed(1)); p.a.setAttribute("cy", (p.y + dy * .4).toFixed(1));
          p.b.setAttribute("cx", (p.x + 9 + dx * .4).toFixed(1)); p.b.setAttribute("cy", (p.y + dy * .4).toFixed(1));
        }
      });
    });
  });

  /* ---------- ph3-forca ---------- */
  cria("ph3-forca", function (box) {
    var W = 760, H = 380, svg = svgBase(box, W, H);
    var dados = [["HF", 6.8e-4], ["HCOOH", 1.8e-4], ["CH_3COOH", 1.8e-5], ["HCN", 6.2e-10]];
    var x0 = 210, x1 = 700;
    var tx = function (k) { return x0 + (Math.log10(k) + 11) / 8 * (x1 - x0); };
    el("line", { x1: x0, y1: 20, x2: x0, y2: 330, stroke: CARVAO, "stroke-width": 3 }, svg);
    for (var e = -10; e <= -3; e++) {
      if (e % 2) continue;
      el("line", { x1: tx(Math.pow(10, e)), y1: 320, x2: tx(Math.pow(10, e)), y2: 334, stroke: CARVAO, "stroke-width": 2 }, svg);
      txt(svg, tx(Math.pow(10, e)), 364, "10" + "<tspan baseline-shift='super' font-size='70%'>" + e + "</tspan>", { "font-size": 22, fill: CARVAO, "text-anchor": "middle" });
    }
    var barras = dados.map(function (d, i) {
      var y = 30 + i * 72;
      txt(svg, x0 - 14, y + 34, sub(d[0]), { "font-size": 26, "font-weight": 800, fill: ROXO_T, "text-anchor": "end" });
      var r = el("rect", { x: x0, y: y, width: 0, height: 46, rx: 10, fill: mistura("#6551D1", "#C7C1EC", i / 3) }, svg);
      return { r: r, w: tx(d[1]) - x0 };
    });
    var rot = txt(svg, x1, 24, "maior K" + sub("_a") + ", mais forte", { "font-size": 22, "font-weight": 800, fill: ROXO_T, "text-anchor": "end" });
    return { barras: barras, rot: rot };
  }, function (E, t, fim) {
    E.barras.forEach(function (b, i) { b.r.setAttribute("width", (b.w * (fim ? 1 : suave((t - i * .5) / 1.4))).toFixed(1)); });
    op(E.rot, fim ? 1 : (t - 2.8) * 2);
  });

  /* ---------- ph3-diluicao ---------- */
  cria("ph3-diluicao", function (box) {
    var W = 720, H = 420, svg = svgBase(box, W, H);
    var x0 = 80, y0 = 360, x1 = 660, y1 = 20, ka = 1.8e-5;
    eixos(svg, x0, y0, x1, y1, "", "α (%)");
    txt(svg, x1, y0 + 64, "concentração (mol/L)", { "font-size": 22, fill: CARVAO, "text-anchor": "end" });
    var tx = function (c) { return x0 + (Math.log10(c) + 5) / 5 * (x1 - x0 - 30); }, ty = function (a) { return y0 - a / 100 * (y0 - y1 - 30); };
    [1e-5, 1e-4, 1e-3, 1e-2, 1e-1, 1].forEach(function (c) {
      el("line", { x1: tx(c), y1: y0, x2: tx(c), y2: y0 + 10, stroke: CARVAO, "stroke-width": 2 }, svg);
      txt(svg, tx(c), y0 + 34, c >= .1 ? String(c).replace(".", ",") : "10<tspan baseline-shift='super' font-size='70%'>" + Math.round(Math.log10(c)) + "</tspan>", { "font-size": 20, fill: CARVAO, "text-anchor": "middle" });
    });
    [25, 50, 75, 100].forEach(function (a) {
      el("line", { x1: x0, y1: ty(a), x2: x1 - 30, y2: ty(a), stroke: CINZA, "stroke-width": 1.2, "stroke-dasharray": "5 6" }, svg);
      txt(svg, x0 - 10, ty(a) + 7, a, { "font-size": 20, fill: CARVAO, "text-anchor": "end" });
    });
    var d = "", i;
    for (i = 0; i <= 100; i++) {
      var c = Math.pow(10, -5 + 5 * i / 100), a = (-ka + Math.sqrt(ka * ka + 4 * c * ka)) / (2 * c) * 100;
      d += (i ? " L" : "M") + tx(c).toFixed(1) + " " + ty(a).toFixed(1);
    }
    var p = el("path", { d: d, fill: "none", stroke: ROXO, "stroke-width": 5, "stroke-linecap": "round" }, svg);
    var marca = el("g", {}, svg);
    el("circle", { cx: tx(0.18), cy: ty(1), r: 9, fill: AMARELO, stroke: CARVAO, "stroke-width": 2 }, marca);
    txt(marca, tx(0.18) - 6, ty(1) - 18, "0,18 mol/L: 1%", { "font-size": 20, "font-weight": 700, fill: CARVAO, "text-anchor": "end" });
    var rot = txt(svg, tx(1e-4), ty(50), "diluir aumenta o α", { "font-size": 22, "font-weight": 800, fill: ROXO_T });
    return { p: p, marca: marca, rot: rot };
  }, function (E, t, fim) {
    tracoParcial(E.p, fim ? 1 : lim(t / 3.5)); op(E.marca, fim ? 1 : (t - 3.6) * 2); op(E.rot, fim ? 1 : (t - 4.2) * 2);
  });

  /* ---------- ph3-ioncomum ---------- */
  cria("ph3-ioncomum", function (box) {
    var W = 720, H = 400, svg = svgBase(box, W, H);
    var base = 330, nomes = ["CH_3COOH", "H^+", "CH_3COO^−"], cores = [CINZA, H_COR, ROXO];
    el("line", { x1: 40, y1: base, x2: 680, y2: base, stroke: CARVAO, "stroke-width": 3 }, svg);
    var barras = nomes.map(function (n, i) {
      var x = 70 + i * 210;
      txt(svg, x + 70, base + 38, sub(n), { "font-size": 26, "font-weight": 800, fill: cores[i], "text-anchor": "middle" });
      return { r: el("rect", { x: x, y: base, width: 140, height: 0, rx: 10, fill: cores[i] }, svg) };
    });
    var rot = txt(svg, 360, 40, "", { "font-size": 24, "font-weight": 800, fill: ROXO_T, "text-anchor": "middle" });
    return { barras: barras, rot: rot, base: base };
  }, function (E, t, fim) {
    /* alturas de ilustração (sem escala): antes 200 / 60 / 60; entra acetato: 200 / 60 / 220; novo equilíbrio: 230 / 30 / 190 */
    var antes = [200, 60, 60], salto = [200, 60, 220], depois = [232, 28, 188];
    var s1 = fim ? 1 : suave((t - 1.5) / .6), s2 = fim ? 1 : suave((t - 2.8) / 2.2);
    E.barras.forEach(function (b, i) {
      var h = antes[i] + (salto[i] - antes[i]) * s1 + (depois[i] - salto[i]) * s2;
      b.r.setAttribute("y", (E.base - h).toFixed(1)); b.r.setAttribute("height", h.toFixed(1));
    });
    E.rot.textContent = s1 < .5 ? "vinagre em equilíbrio" : s2 < .95 ? "entra acetato de sódio" : "novo equilíbrio: menos H⁺";
  });

  /* ---------- ph3-kw ---------- */
  cria("ph3-kw", function (box) {
    var W = 640, H = 440, svg = svgBase(box, W, H);
    var base = 380, topo = 40;
    var ty = function (e) { return base - (e + 14) / 14 * (base - topo); };
    for (var e = -14; e <= 0; e += 2) {
      el("line", { x1: 120, y1: ty(e), x2: 520, y2: ty(e), stroke: CINZA, "stroke-width": 1, "stroke-dasharray": "4 6" }, svg);
      txt(svg, 110, ty(e) + 7, "10<tspan baseline-shift='super' font-size='70%'>" + e + "</tspan>", { "font-size": 20, fill: CARVAO, "text-anchor": "end" });
    }
    el("line", { x1: 120, y1: base, x2: 520, y2: base, stroke: CARVAO, "stroke-width": 3 }, svg);
    var bh = el("rect", { x: 170, width: 120, rx: 10, fill: H_COR }, svg), bo = el("rect", { x: 350, width: 120, rx: 10, fill: OH_COR }, svg);
    txt(svg, 230, base + 36, "[H⁺]", { "font-size": 26, "font-weight": 800, fill: H_COR, "text-anchor": "middle" });
    txt(svg, 410, base + 36, "[OH⁻]", { "font-size": 26, "font-weight": 800, fill: OH_COR, "text-anchor": "middle" });
    var ph = txt(svg, 600, 120, "", { "font-size": 30, "font-weight": 800, fill: ROXO_T, "text-anchor": "middle" });
    var prod = txt(svg, 600, 200, "produto", { "font-size": 22, fill: CARVAO, "text-anchor": "middle" });
    txt(svg, 600, 232, "10<tspan baseline-shift='super' font-size='70%'>−14</tspan>", { "font-size": 28, "font-weight": 800, fill: CARVAO, "text-anchor": "middle" });
    return { bh: bh, bo: bo, ty: ty, ph: ph, base: base, prod: prod };
  }, function (E, t, fim) {
    var p = fim ? 3 : 7 - 4 * Math.sin(t * 2 * Math.PI / 7);   /* o pH vai e volta entre 3 e 11, ciclo de 7 s */
    var yh = E.ty(-p), yo = E.ty(p - 14);
    E.bh.setAttribute("y", yh.toFixed(1)); E.bh.setAttribute("height", (E.base - yh).toFixed(1));
    E.bo.setAttribute("y", yo.toFixed(1)); E.bo.setAttribute("height", (E.base - yo).toFixed(1));
    E.ph.textContent = "pH " + p.toFixed(1).replace(".", ",");
  });

  /* ---------- ph3-escala ---------- */
  var ESCALA = ["#D62839", "#E9603A", "#F09A54", "#F6B240", "#FFD10C", "#C8CF3C", "#88C46B", "#6DBE8E", "#3EA592", "#178C8C", "#2472B8", "#3B6AD6", "#4D5CD6", "#5B52D2", "#6551D1"];
  cria("ph3-escala", function (box) {
    var W = 1500, H = 330, svg = svgBase(box, W, H);
    var x0 = 60, x1 = 1440, tx = function (v) { return x0 + v / 14 * (x1 - x0); };
    var grad = el("linearGradient", { id: "ph3grad" + Math.round(sorteio(W) * 1e6) }, el("defs", {}, svg));
    ESCALA.forEach(function (c, i) { el("stop", { offset: (i / 14 * 100).toFixed(1) + "%", "stop-color": c }, grad); });
    el("rect", { x: x0, y: 120, width: x1 - x0, height: 70, fill: "url(#" + grad.id + ")" }, svg);
    for (var v = 0; v <= 14; v++) {
      el("line", { x1: tx(v), y1: 190, x2: tx(v), y2: 204, stroke: CARVAO, "stroke-width": 3 }, svg);
      txt(svg, tx(v), 236, v, { "font-size": 28, fill: CARVAO, "text-anchor": "middle" });
    }
    txt(svg, x0, 300, "ácido", { "font-size": 28, "font-weight": 800, fill: "#D62839" });
    txt(svg, tx(7), 300, "neutro", { "font-size": 28, "font-weight": 800, fill: CARVAO, "text-anchor": "middle" });
    txt(svg, x1, 300, "básico", { "font-size": 28, "font-weight": 800, fill: ROXO, "text-anchor": "end" });
    /* valores aproximados da figura cap09-escala-ph da apostila */
    var mats = [["suco gástrico", 1.5, 0], ["vinagre", 3, 1], ["café", 5, 0], ["água pura", 7, 1], ["água do mar", 8, 0], ["leite de magnésia", 10, 1], ["água sanitária", 12.5, 0]];
    var marcas = mats.map(function (m) {
      var g = el("g", {}, svg), y = m[2] ? 30 : 76;
      el("line", { x1: tx(m[1]), y1: y + 8, x2: tx(m[1]), y2: 120, stroke: CARVAO, "stroke-width": 2.5 }, g);
      txt(g, tx(m[1]), y, m[0], { "font-size": 24, "font-weight": 700, fill: CARVAO, "text-anchor": "middle" });
      return g;
    });
    return { marcas: marcas };
  }, function (E, t, fim) {
    E.marcas.forEach(function (g, i) { op(g, fim ? 1 : (t - .4 - i * .5) * 3); });
  });

  /* ---------- ph3-indicador ---------- */
  function corBromo(p) {   /* azul de bromotimol: amarelo abaixo de 6,0; azul acima de 7,6; verde no meio */
    if (p <= 6) return "#E8D33A";
    if (p >= 7.6) return "#2F6BD8";
    var u = (p - 6) / 1.6;
    return u < .5 ? mistura("#E8D33A", "#4FAE5A", u * 2) : mistura("#4FAE5A", "#2F6BD8", (u - .5) * 2);
  }
  cria("ph3-indicador", function (box) {
    var W = 360, H = 520, svg = svgBase(box, W, H);
    var liq = el("path", { d: "M110 160 V420 C110 470 250 470 250 420 V160 Z", fill: "#E8D33A" }, svg);
    el("path", { d: "M110 60 V420 C110 470 250 470 250 420 V60", fill: "none", stroke: CARVAO, "stroke-width": 5 }, svg);
    el("path", { d: "M96 60 H264", stroke: CARVAO, "stroke-width": 6, "stroke-linecap": "round" }, svg);
    var ph = txt(svg, 180, 512, "", { "font-size": 32, "font-weight": 800, fill: ROXO_T, "text-anchor": "middle" });
    var gota = el("circle", { cx: 180, cy: 20, r: 10, fill: OH_COR }, svg);
    return { liq: liq, ph: ph, gota: gota };
  }, function (E, t, fim) {
    var u = fim ? 1 : lim((t - .6) / 6), p = 4 + 6 * suave(u);
    E.liq.setAttribute("fill", corBromo(p));
    E.ph.textContent = "pH " + p.toFixed(1).replace(".", ",");
    var f = (t * .8) % 1;
    E.gota.setAttribute("cy", (20 + f * 140).toFixed(1)); op(E.gota, fim || u >= 1 ? 0 : 1 - f);
  });

  /* ---------- ph3-faixas ---------- */
  cria("ph3-faixas", function (box) {
    var W = 1180, H = 320, svg = svgBase(box, W, H);
    var x0 = 330, x1 = 1150, tx = function (v) { return x0 + v / 14 * (x1 - x0); };
    var ind = [["alaranjado de metila", 3.1, 4.4, "#D62839", "#F6C445"], ["azul de bromotimol", 6.0, 7.6, "#E8D33A", "#2F6BD8"], ["fenolftaleína", 8.2, 10.0, "#FFFFFF", "#D63C9A"]];
    var linhas = ind.map(function (d, i) {
      var y = 20 + i * 80, g = el("g", {}, svg);
      txt(g, x0 - 16, y + 36, d[0], { "font-size": 24, "font-weight": 800, fill: CARVAO, "text-anchor": "end" });
      el("rect", { x: x0, y: y, width: tx(d[1]) - x0, height: 52, fill: d[3], stroke: CINZA, "stroke-width": 1.5 }, g);
      var gid = "ph3f" + i + Math.round(sorteio(i + W) * 1e5);
      var gr = el("linearGradient", { id: gid }, el("defs", {}, g));
      el("stop", { offset: "0%", "stop-color": d[3] }, gr); el("stop", { offset: "100%", "stop-color": d[4] }, gr);
      el("rect", { x: tx(d[1]), y: y, width: tx(d[2]) - tx(d[1]), height: 52, fill: "url(#" + gid + ")", stroke: CINZA, "stroke-width": 1.5 }, g);
      el("rect", { x: tx(d[2]), y: y, width: x1 - tx(d[2]), height: 52, fill: d[4], stroke: CINZA, "stroke-width": 1.5 }, g);
      txt(g, (tx(d[1]) + tx(d[2])) / 2, y + 34, (d[1].toFixed(1) + " a " + d[2].toFixed(1)).replace(/\./g, ","), { "font-size": 20, "font-weight": 800, fill: CARVAO, "text-anchor": "middle" });
      return g;
    });
    for (var v = 0; v <= 14; v += 2) txt(svg, tx(v), 286, v, { "font-size": 24, fill: CARVAO, "text-anchor": "middle" });
    txt(svg, x0 - 16, 286, "pH", { "font-size": 24, "font-weight": 800, fill: CARVAO, "text-anchor": "end" });
    return { linhas: linhas };
  }, function (E, t, fim) {
    E.linhas.forEach(function (g, i) { op(g, fim ? 1 : (t - i * .7) * 2); });
  });
})();
