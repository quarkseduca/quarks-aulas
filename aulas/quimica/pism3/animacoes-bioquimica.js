/* Animações de Bioquímica, Partes 1 a 4 (Química, PISM III).
   Regra: só se movem na tela aberta (.slide.ativo) e depois que a figura aparece (data-anima-passo);
   com prefers-reduced-motion, cada uma mostra o quadro final, parado.
   - bq-condensa  unidades de açúcar se unem e, a cada ligação, sai uma molécula de água (toca uma vez e fica).
                  data-tipo="sacarose" (glicose + frutose) ou "amido" (quatro glicoses em fila).
   - bq-polis     os três polímeros da glicose: o amido se enrola, o glicogênio se ramifica e a celulose forma
                  cadeias retas lado a lado, presas por ligações de hidrogênio (as unidades vibram de leve).
   - bq-trig      o glicerol se esterifica com três ácidos graxos: as três águas saem e fica o triglicerídeo.
   - bq-empilha   cadeias saturadas (retas) se empilham; as cis (dobradas) ficam afastadas; data-trans="1" acrescenta
                  as trans, quase retas, que se empilham como as saturadas. Vibração de 1 a 2 px.
   - bq-peptidica glicina e alanina se aproximam; o OH de uma e o H da outra saem como água; o grupo –CO–NH– acende.
   - bq-desnatura uma cadeia de contas dobrada; o calor sobe e ela se desenrola, mas as contas continuam na mesma ordem.
   - bq-enzima    chave e fechadura: o substrato certo encaixa no sítio ativo, vira dois produtos e a enzima fica livre;
                  a peça de outra forma bate e não encaixa (ciclo de 8 s).
   - bq-curva     atividade da enzima × temperatura (pico perto de 37 °C) ou × pH (pepsina perto de 2, amilase perto de 7),
                  data-tipo="ph"; a curva se desenha uma vez e fica. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "Figtree,'Segoe UI',sans-serif";
  var TIT = "Bricolage Grotesque,sans-serif";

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
  function parado() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 " + w + " " + h, "aria-hidden": "true" }, box);
    svg.style.cssText = "display:block;width:100%;height:100%;overflow:visible";
    return svg;
  }
  function pos(g, x, y) { g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")"); }
  function poligono(pai, n, r, at) {
    var p = [];
    for (var i = 0; i < n; i++) { var a = -Math.PI / 2 + i * 2 * Math.PI / n; p.push((r * Math.cos(a)).toFixed(1) + "," + (r * Math.sin(a)).toFixed(1)); }
    return el("polygon", Object.assign({ points: p.join(" ") }, at), pai);
  }
  function agua(pai) {
    var g = el("g", {}, pai);
    el("line", { x1: 0, y1: 0, x2: -20, y2: 14, stroke: "#292B2C", "stroke-width": 3 }, g);
    el("line", { x1: 0, y1: 0, x2: 20, y2: 14, stroke: "#292B2C", "stroke-width": 3 }, g);
    el("circle", { r: 15, fill: "#D9402B" }, g);
    el("circle", { cx: -22, cy: 16, r: 9, fill: "#fff", stroke: "#8C84B8", "stroke-width": 2 }, g);
    el("circle", { cx: 22, cy: 16, r: 9, fill: "#fff", stroke: "#8C84B8", "stroke-width": 2 }, g);
    txt(g, 0, -24, "H₂O", { "text-anchor": "middle", "font-size": 22, "font-weight": 800, fill: "#8E2115" });
    return g;
  }

  function cria(nome, monta, desenha) {
    function prepara(box) { var E = box._bq = monta(box); E.vez = 0; desenha(E, 0, false); return E; }
    window.QuarksAnimacoes[nome] = {
      inicia: prepara,
      zera: function (box) { if (box._bq) box._bq.vez = -1; prepara(box); },
      roda: function (box) {
        if (box._bq) box._bq.vez = -1;
        var E = prepara(box), slide = box.closest(".slide");
        if (parado()) { desenha(E, 0, true); return; }
        var t0 = null, ultimo = 0, pausa = 0;
        function quadro(agora) {
          if (box._bq !== E || E.vez !== 0) return;
          if (slide && !slide.classList.contains("ativo")) { t0 = null; requestAnimationFrame(quadro); return; }
          if (t0 === null) t0 = agora - pausa;
          if (agora - ultimo > 33) { ultimo = agora; pausa = agora - t0; desenha(E, pausa / 1000, false); }
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      }
    };
  }

  /* ---------- bq-condensa ---------- */
  cria("bq-condensa", function (box) {
    var amido = box.getAttribute("data-tipo") === "amido";
    var W = 1100, H = 360, svg = svgBase(box, W, H), E = { svg: svg, amido: amido, un: [], aguas: [], ligs: [] };
    var n = amido ? 4 : 2, passo = amido ? 210 : 260, x0 = (W - (n - 1) * passo) / 2, y = 220;
    E.alvo = [];
    for (var i = 0; i < n; i++) {
      var g = el("g", {}, svg), fr = !amido && i === 1;
      poligono(g, fr ? 5 : 6, 62, { fill: fr ? "#FFE680" : "#C7BEF3", stroke: fr ? "#B88A00" : "#6551D1", "stroke-width": 4, "stroke-linejoin": "round" });
      txt(g, 0, 10, fr ? "frutose" : "glicose", { "text-anchor": "middle", "font-size": 24, "font-weight": 800, fill: "#292B2C", "font-family": TIT });
      E.un.push(g); E.alvo.push(x0 + i * passo);
    }
    for (var j = 0; j < n - 1; j++) {
      var xm = (E.alvo[j] + E.alvo[j + 1]) / 2;
      E.ligs.push(el("g", {}, svg));
      el("line", { x1: E.alvo[j] + 60, y1: y, x2: E.alvo[j + 1] - 60, y2: y, stroke: "#292B2C", "stroke-width": 6, "stroke-linecap": "round" }, E.ligs[j]);
      el("circle", { cx: xm, cy: y, r: 22, fill: "#fff" }, E.ligs[j]);
      txt(E.ligs[j], xm, y + 12, "O", { "text-anchor": "middle", "font-size": 34, "font-weight": 800, fill: "#D9402B" });
      var a = agua(svg); E.aguas.push({ g: a, x: xm });
    }
    E.y = y;
    E.rot = txt(svg, W / 2, 345, amido ? "4 glicoses → 3 ligações → 3 águas saem" : "glicose + frutose → sacarose + H₂O", { "text-anchor": "middle", "font-size": 28, "font-weight": 800, fill: "#3F2FA0", "font-family": TIT });
    return E;
  }, function (E, t, final) {
    var T = final ? 20 : t, n = E.un.length;
    E.un.forEach(function (g, i) {
      var afast = (i - (n - 1) / 2) * 70 * (1 - suave((T - 0.4 - 0.5 * Math.abs(i - (n - 1) / 2)) / 1.6));
      pos(g, E.alvo[i] + afast, E.y);
    });
    E.ligs.forEach(function (l, j) {
      var u = suave((T - 1.8 - j * 0.7) / 0.5);
      l.setAttribute("opacity", u);
      var w = E.aguas[j], v = suave((T - 2.0 - j * 0.7) / 1.4);
      pos(w.g, w.x, E.y - 20 - v * 110);
      w.g.setAttribute("opacity", T < 1.9 + j * 0.7 ? 0 : 1);
    });
    E.rot.setAttribute("opacity", suave((T - 2.6 - 0.7 * (n - 2)) / 0.8));
  });

  /* ---------- bq-polis ---------- */
  cria("bq-polis", function (box) {
    var W = 1500, H = 420, svg = svgBase(box, W, H), E = { svg: svg, contas: [] };
    function conta(x, y, cor, grupo) {
      var c = poligono(svg, 6, 15, { fill: cor, stroke: "#3F2FA0", "stroke-width": 2 });
      E.contas.push({ c: c, x: x, y: y, g: grupo, fase: E.contas.length * 0.7 });
    }
    // amido: hélice vista de lado (onda que se repete)
    for (var i = 0; i < 16; i++) conta(40 + i * 24, 150 + Math.sin(i * 0.9) * 55, "#C7BEF3", 0);
    // glicogênio: árvore ramificada
    var gl = [[560, 300], [600, 270], [640, 240], [680, 210], [720, 180], [760, 150], [800, 120], [680, 260], [720, 290], [760, 320], [760, 210], [800, 230], [840, 250], [800, 90], [840, 60], [840, 130], [880, 150]];
    gl.forEach(function (p) { conta(p[0], p[1], "#FFE680", 1); });
    // celulose: três cadeias retas, lado a lado
    for (var r = 0; r < 3; r++) for (var k = 0; k < 13; k++) conta(1040 + k * 32, 110 + r * 90, "#9FE0B5", 2);
    E.hb = el("g", { stroke: "#6551D1", "stroke-width": 3, "stroke-dasharray": "5 6" }, svg);
    for (var r2 = 0; r2 < 2; r2++) for (var k2 = 0; k2 < 13; k2 += 2) el("line", { x1: 1040 + k2 * 32, y1: 128 + r2 * 90, x2: 1040 + k2 * 32, y2: 182 + r2 * 90 }, E.hb);
    E.rots = [txt(svg, 220, 380, "amido: enrola", { "text-anchor": "middle", "font-size": 30, "font-weight": 800, fill: "#3F2FA0", "font-family": TIT }),
              txt(svg, 720, 380, "glicogênio: ramifica", { "text-anchor": "middle", "font-size": 30, "font-weight": 800, fill: "#B88A00", "font-family": TIT }),
              txt(svg, 1232, 380, "celulose: retas, lado a lado", { "text-anchor": "middle", "font-size": 30, "font-weight": 800, fill: "#1D5E3A", "font-family": TIT })];
    E.subs = [txt(svg, 220, 412, "α-glicose · alimento", { "text-anchor": "middle", "font-size": 22, "font-weight": 600, fill: "#5E5A70" }),
              txt(svg, 720, 412, "α-glicose · reserva animal", { "text-anchor": "middle", "font-size": 22, "font-weight": 600, fill: "#5E5A70" }),
              txt(svg, 1232, 412, "β-glicose · fibra", { "text-anchor": "middle", "font-size": 22, "font-weight": 600, fill: "#5E5A70" })];
    return E;
  }, function (E, t, final) {
    var T = final ? 20 : t;
    E.contas.forEach(function (q, i) {
      var ordem = q.g === 2 ? i - 33 : q.g === 1 ? i - 16 : i;
      var u = suave((T - q.g * 1.2 - ordem * 0.05) / 0.4);
      var vib = final ? 0 : Math.sin(T * 1.6 + q.fase) * 1.4;
      pos(q.c, q.x, q.y + vib);
      q.c.setAttribute("opacity", u);
    });
    E.hb.setAttribute("opacity", suave((T - 4.4) / 0.8) * 0.9);
    E.rots.forEach(function (r, i) { var u = suave((T - 0.8 - i * 1.2) / 0.6); r.setAttribute("opacity", u); E.subs[i].setAttribute("opacity", u); });
  });

  /* ---------- bq-trig ---------- */
  function zigue(pai, x, y, n, cor) {
    var p = [];
    for (var i = 0; i <= n; i++) p.push((x + i * 34) + "," + (y + (i % 2 ? -14 : 0)));
    return el("polyline", { points: p.join(" "), fill: "none", stroke: cor || "#292B2C", "stroke-width": 5, "stroke-linejoin": "round", "stroke-linecap": "round" }, pai);
  }
  cria("bq-trig", function (box) {
    var W = 1100, H = 400, svg = svgBase(box, W, H), E = { svg: svg, acidos: [], aguas: [], ligs: [] };
    var gli = el("g", {}, svg);
    el("rect", { x: 60, y: 60, width: 170, height: 280, rx: 30, fill: "#F1EEFD", stroke: "#6551D1", "stroke-width": 3 }, gli);
    txt(gli, 145, 46, "glicerol", { "text-anchor": "middle", "font-size": 26, "font-weight": 800, fill: "#3F2FA0", "font-family": TIT });
    [110, 200, 290].forEach(function (y, i) {
      txt(gli, 110, y + 10, i === 1 ? "CH" : "CH₂", { "text-anchor": "middle", "font-size": 30, "font-weight": 800, fill: "#292B2C" });
      if (i < 2) el("line", { x1: 110, y1: y + 22, x2: 110, y2: y + 62, stroke: "#292B2C", "stroke-width": 4 }, gli);
      E.ligs.push(txt(svg, 196, y + 10, "O", { "text-anchor": "middle", "font-size": 32, "font-weight": 800, fill: "#D9402B" }));
      var a = el("g", {}, svg);
      txt(a, 0, 10, "C", { "text-anchor": "middle", "font-size": 30, "font-weight": 800, fill: "#292B2C" });
      el("line", { x1: -5, y1: 16, x2: -5, y2: 30, stroke: "#292B2C", "stroke-width": 3.5 }, a);
      el("line", { x1: 5, y1: 16, x2: 5, y2: 30, stroke: "#292B2C", "stroke-width": 3.5 }, a);
      txt(a, 0, 52, "O", { "text-anchor": "middle", "font-size": 22, "font-weight": 800, fill: "#D9402B" });
      zigue(a, 22, 2, 15, i === 1 ? "#B88A00" : "#292B2C");
      E.acidos.push({ g: a, y: y });
      E.aguas.push(agua(svg));
    });
    E.ester = el("g", {}, svg);
    [110, 200, 290].forEach(function (y) { el("rect", { x: 170, y: y - 32, width: 110, height: 56, rx: 20, fill: "none", stroke: "#FFD10C", "stroke-width": 5 }, E.ester); });
    E.rot = txt(svg, 640, 390, "triglicerídeo (um triéster) + 3 H₂O", { "text-anchor": "middle", "font-size": 28, "font-weight": 800, fill: "#3F2FA0", "font-family": TIT });
    return E;
  }, function (E, t, final) {
    var T = final ? 20 : t;
    E.acidos.forEach(function (a, i) {
      var u = suave((T - 0.4 - i * 0.3) / 1.6);
      pos(a.g, 260 + (1 - u) * 160, a.y);
      var v = suave((T - 2.2 - i * 0.3) / 1.3);
      pos(E.aguas[i], 230 + v * 40, a.y - 10 - v * 60 + (i === 0 ? -10 : 0));
      E.aguas[i].setAttribute("opacity", T < 2.1 + i * 0.3 ? 0 : (final ? 0 : 1 - suave((T - 4.8) / 0.8)));
    });
    E.ester.setAttribute("opacity", suave((T - 3.6) / 0.8));
    E.rot.setAttribute("opacity", suave((T - 3.8) / 0.8));
  });

  /* ---------- bq-empilha ---------- */
  function cadeia(pai, tipo) {
    var p = [], x = 0, y = 0, ang = 0;
    for (var i = 0; i <= 16; i++) {
      if (tipo === "cis" && i === 8) ang = -0.52;
      if (tipo === "trans" && i === 8) ang = 0.06;
      x += 18 * Math.cos(ang); y += 18 * Math.sin(ang) + (i % 2 ? -6 : 6) * Math.cos(ang);
      p.push(x.toFixed(1) + "," + y.toFixed(1));
    }
    return el("polyline", { points: "0,0 " + p.join(" "), fill: "none", stroke: tipo === "cis" ? "#B88A00" : tipo === "trans" ? "#D9402B" : "#3F2FA0", "stroke-width": 6, "stroke-linejoin": "round", "stroke-linecap": "round" }, pai);
  }
  cria("bq-empilha", function (box) {
    var trans = box.getAttribute("data-trans") === "1";
    var tipos = trans ? ["sat", "trans", "cis"] : ["sat", "cis"];
    var W = trans ? 1500 : 1100, H = 420, svg = svgBase(box, W, H), E = { svg: svg, cad: [] };
    var nomes = { sat: ["saturada", "retas: empilham"], trans: ["trans", "quase retas: empilham"], cis: ["cis", "dobradas: afastadas"] };
    tipos.forEach(function (tp, j) {
      var x0 = 60 + j * (trans ? 500 : 560), esp = tp === "cis" ? 50 : 36;
      for (var i = 0; i < 6; i++) {
        var g = el("g", {}, svg);
        cadeia(g, tp === "sat" ? "sat" : tp);
        E.cad.push({ g: g, x: x0 + (tp === "cis" ? (i % 2) * 30 : 0), y: (tp === "cis" ? 130 : 90) + i * esp, fase: i * 1.3 + j });
      }
      txt(svg, x0 + 150, 414, nomes[tp][0] + " · " + nomes[tp][1], { "text-anchor": "middle", "font-size": 27, "font-weight": 800, fill: "#3F2FA0", "font-family": TIT });
    });
    return E;
  }, function (E, t, final) {
    var T = final ? 20 : t;
    E.cad.forEach(function (c, i) {
      var vib = final ? 0 : Math.sin(T * 1.4 + c.fase) * 1.6;
      pos(c.g, c.x, c.y + vib);
      c.g.setAttribute("opacity", suave((T - (i % 6) * 0.15 - Math.floor(i / 6) * 0.9) / 0.5));
    });
  });

  /* ---------- bq-peptidica ---------- */
  cria("bq-peptidica", function (box) {
    var W = 1200, H = 360, svg = svgBase(box, W, H), E = { svg: svg };
    var at = { "font-size": 40, "font-weight": 800, fill: "#292B2C" };
    E.A = el("g", {}, svg);
    txt(E.A, 0, 0, "H₂N–CH₂–C", at);
    el("line", { x1: 196, y1: -40, x2: 196, y2: -78, stroke: "#292B2C", "stroke-width": 4 }, E.A);
    el("line", { x1: 208, y1: -40, x2: 208, y2: -78, stroke: "#292B2C", "stroke-width": 4 }, E.A);
    txt(E.A, 202, -86, "O", { "text-anchor": "middle", "font-size": 36, "font-weight": 800, fill: "#D9402B" });
    E.OH = txt(svg, 0, 0, "–OH", { "font-size": 40, "font-weight": 800, fill: "#D9402B" });
    E.B = el("g", {}, svg);
    txt(E.B, 0, 0, "N–CH–COOH", at);
    txt(E.B, 0, 54, "H", { "font-size": 34, "font-weight": 800, fill: "#292B2C" });
    el("line", { x1: 12, y1: 10, x2: 12, y2: 24, stroke: "#292B2C", "stroke-width": 4 }, E.B);
    txt(E.B, 78, 54, "CH₃", { "font-size": 30, "font-weight": 800, fill: "#292B2C" });
    el("line", { x1: 96, y1: 10, x2: 96, y2: 24, stroke: "#292B2C", "stroke-width": 4 }, E.B);
    E.Hs = txt(svg, 0, 0, "H–", { "font-size": 40, "font-weight": 800, fill: "#2E8B57" });
    E.ag = agua(svg);
    E.bond = el("line", { stroke: "#292B2C", "stroke-width": 5, "stroke-linecap": "round" }, svg);
    E.hl = el("rect", { x: 0, y: 0, width: 130, height: 190, rx: 26, fill: "none", stroke: "#FFD10C", "stroke-width": 6 }, svg);
    E.rot = txt(svg, 600, 340, "ligação peptídica: –CO–NH– (um grupo amida)", { "text-anchor": "middle", "font-size": 30, "font-weight": 800, fill: "#3F2FA0", "font-family": TIT });
    E.nA = txt(svg, 200, 300, "glicina", { "text-anchor": "middle", "font-size": 26, "font-weight": 700, fill: "#5E5A70" });
    E.nB = txt(svg, 860, 300, "alanina", { "text-anchor": "middle", "font-size": 26, "font-weight": 700, fill: "#5E5A70" });
    return E;
  }, function (E, t, final) {
    var T = final ? 20 : t;
    var u = suave((T - 0.6) / 1.8), w = suave((T - 3.6) / 0.7);
    var xa = 80 + 90 * u, y = 190;
    var xb = 880 - 330 * u - 110 * w;   // aproxima, espera a água sair e encosta
    pos(E.A, xa, y);
    var j = suave((T - 2.4) / 1.2);
    pos(E.OH, xa + 218 + j * 40, y - j * 120);
    pos(E.Hs, xb - 60 - j * 20, y - j * 120);
    E.OH.setAttribute("opacity", 1 - suave((T - 3.4) / 0.4));
    E.Hs.setAttribute("opacity", 1 - suave((T - 3.4) / 0.4));
    pos(E.B, xb, y);
    E.bond.setAttribute("x1", xa + 234); E.bond.setAttribute("x2", xb - 4);
    E.bond.setAttribute("y1", y - 14); E.bond.setAttribute("y2", y - 14);
    E.bond.setAttribute("opacity", w >= 1 ? 1 : 0);
    pos(E.ag, (xa + 218 + xb) / 2, y - 120 - suave((T - 3.6) / 1) * 20);
    E.ag.setAttribute("opacity", suave((T - 3.4) / 0.4));
    E.hl.setAttribute("x", xa + 184); E.hl.setAttribute("y", y - 110);
    E.hl.setAttribute("opacity", suave((T - 4.4) / 0.6));
    E.rot.setAttribute("opacity", suave((T - 4.6) / 0.8));
    E.nA.setAttribute("opacity", 1 - suave((T - 2.2) / 0.6)); E.nB.setAttribute("opacity", 1 - suave((T - 2.2) / 0.6));
  });

  /* ---------- bq-desnatura ---------- */
  cria("bq-desnatura", function (box) {
    var W = 1100, H = 400, svg = svgBase(box, W, H), E = { svg: svg, contas: [] };
    var n = 22, cores = ["#6551D1", "#FFD10C", "#2E8B57", "#D9402B", "#8C84B8"];
    E.dob = []; E.esp = [];
    for (var i = 0; i < n; i++) {
      var a = i * 0.62, r = 34 + 11 * Math.sin(i * 0.9) + i * 2.2;
      E.dob.push([330 + r * Math.cos(a), 190 + r * Math.sin(a) * 0.85]);
      E.esp.push([620 + i * 20, 190 + Math.sin(i * 0.8) * 60 + Math.cos(i * 0.35) * 30]);
    }
    E.linha = el("polyline", { fill: "none", stroke: "#3F2FA0", "stroke-width": 4, "stroke-linejoin": "round" }, svg);
    for (var j = 0; j < n; j++) E.contas.push(el("circle", { r: 12, fill: cores[j % 5], stroke: "#fff", "stroke-width": 2.5 }, svg));
    E.prim = txt(svg, 0, 0, "1º", { "font-size": 22, "font-weight": 800, fill: "#3F2FA0" });
    E.ult = txt(svg, 0, 0, n + "º", { "font-size": 22, "font-weight": 800, fill: "#3F2FA0" });
    E.term = el("g", {}, svg);
    el("rect", { x: 70, y: 60, width: 26, height: 240, rx: 13, fill: "#fff", stroke: "#5E5A70", "stroke-width": 3 }, E.term);
    E.merc = el("rect", { x: 76, y: 290, width: 14, height: 4, rx: 7, fill: "#D9402B" }, E.term);
    el("circle", { cx: 83, cy: 310, r: 22, fill: "#D9402B" }, E.term);
    E.rot1 = txt(svg, 330, 380, "proteína com a sua forma", { "text-anchor": "middle", "font-size": 26, "font-weight": 800, fill: "#3F2FA0", "font-family": TIT });
    E.rot2 = txt(svg, 830, 380, "desnaturada: a mesma sequência, sem a forma", { "text-anchor": "middle", "font-size": 26, "font-weight": 800, fill: "#D9402B", "font-family": TIT });
    E.n = n;
    return E;
  }, function (E, t, final) {
    var T = final ? 20 : t;
    var calor = suave((T - 1) / 1.6), u = suave((T - 2.2) / 2.6);
    E.merc.setAttribute("y", 290 - 200 * calor); E.merc.setAttribute("height", 4 + 200 * calor);
    var pts = [];
    for (var i = 0; i < E.n; i++) {
      var vib = final ? 0 : Math.sin(T * 1.7 + i) * (1 + calor);
      var x = E.dob[i][0] + (E.esp[i][0] - E.dob[i][0]) * u, y = E.dob[i][1] + (E.esp[i][1] - E.dob[i][1]) * u + vib;
      E.contas[i].setAttribute("cx", x.toFixed(1)); E.contas[i].setAttribute("cy", y.toFixed(1));
      pts.push(x.toFixed(1) + "," + y.toFixed(1));
      if (i === 0) { E.prim.setAttribute("x", x - 34); E.prim.setAttribute("y", y - 14); }
      if (i === E.n - 1) { E.ult.setAttribute("x", x + 14); E.ult.setAttribute("y", y - 14); }
    }
    E.linha.setAttribute("points", pts.join(" "));
    E.rot1.setAttribute("opacity", 1 - u);
    E.rot2.setAttribute("opacity", suave((T - 4.6) / 0.8));
  });

  /* ---------- bq-enzima ---------- */
  cria("bq-enzima", function (box) {
    var W = 1100, H = 400, svg = svgBase(box, W, H), E = { svg: svg };
    E.enz = el("path", { d: "M300 380 L300 240 Q300 200 340 200 L470 200 L470 250 L530 250 L530 200 L660 200 Q700 200 700 240 L700 380 Z", fill: "#6551D1", stroke: "#3F2FA0", "stroke-width": 4 }, svg);
    txt(svg, 500, 330, "enzima", { "text-anchor": "middle", "font-size": 32, "font-weight": 800, fill: "#fff", "font-family": TIT });
    E.sitio = txt(svg, 500, 286, "sítio ativo", { "text-anchor": "middle", "font-size": 20, "font-weight": 700, fill: "#F1EEFD" });
    E.subA = el("g", {}, svg);
    el("path", { d: "M-60 -50 L60 -50 L60 0 L30 0 L30 50 L-30 50 L-30 0 L-60 0 Z", fill: "#FFD10C", stroke: "#B88A00", "stroke-width": 4 }, E.subA);
    E.corte = el("line", { x1: 0, y1: -54, x2: 0, y2: 54, stroke: "#B88A00", "stroke-width": 4, "stroke-dasharray": "6 6" }, E.subA);
    E.pA = el("path", { d: "M-60 -50 L0 -50 L0 50 L-30 50 L-30 0 L-60 0 Z", fill: "#FFD10C", stroke: "#B88A00", "stroke-width": 4 }, svg);
    E.pB = el("path", { d: "M0 -50 L60 -50 L60 0 L30 0 L30 50 L0 50 Z", fill: "#FFD10C", stroke: "#B88A00", "stroke-width": 4 }, svg);
    E.err = el("polygon", { points: "0,-50 50,40 -50,40", fill: "#9FE0B5", stroke: "#2E8B57", "stroke-width": 4 }, svg);
    E.rotS = txt(svg, 500, 40, "substrato", { "text-anchor": "middle", "font-size": 26, "font-weight": 800, fill: "#B88A00" });
    E.rotP = txt(svg, 500, 40, "produtos", { "text-anchor": "middle", "font-size": 26, "font-weight": 800, fill: "#B88A00" });
    E.rotE = txt(svg, 900, 34, "outra forma: não encaixa", { "text-anchor": "middle", "font-size": 24, "font-weight": 800, fill: "#2E8B57" });
    return E;
  }, function (E, t, final) {
    var c = final ? 4.2 : t % 9;
    // 0–2,4: o substrato desce e encaixa; 2,4–3,4: reação; 3,4–5: os produtos saem; 5,4–8: a peça errada bate e volta
    var desce = suave(c / 2.2), sobe = suave((c - 3.4) / 1.6);
    var yS = -60 + (225 - -60) * desce;
    pos(E.subA, 500, yS);
    var reagiu = c >= 2.8;
    E.subA.setAttribute("opacity", reagiu ? 0 : 1);
    E.corte.setAttribute("opacity", c > 2.2 ? 1 : 0);
    var sep = reagiu ? sobe : 0;
    pos(E.pA, 500 - sep * 260, 225 - sep * 150); pos(E.pB, 500 + sep * 200, 225 - sep * 160);
    E.pA.setAttribute("opacity", reagiu ? (c > 5.2 && !final ? 1 - suave((c - 5.2) / 0.6) : 1) : 0);
    E.pB.setAttribute("opacity", E.pA.getAttribute("opacity"));
    E.rotS.setAttribute("opacity", reagiu ? 0 : desce < 1 ? 1 : 1);
    E.rotP.setAttribute("opacity", reagiu ? suave((c - 3) / 0.6) * (c > 5.2 && !final ? 1 - suave((c - 5.2) / 0.6) : 1) : 0);
    var e = c < 5.6 ? 0 : c < 6.6 ? suave((c - 5.6) / 1) : c < 7.2 ? 1 : 1 - suave((c - 7.2) / 1.2);
    pos(E.err, 880 - e * 380, 120 + e * 40 - (c > 6.6 && c < 7.2 ? Math.sin((c - 6.6) * 20) * 6 : 0));
    E.err.setAttribute("opacity", final ? 0.9 : c < 5.4 ? 0 : 1);
    E.rotE.setAttribute("opacity", final ? 1 : c < 5.6 ? 0 : 1);
  });

  /* ---------- bq-curva ---------- */
  cria("bq-curva", function (box) {
    var ph = box.getAttribute("data-tipo") === "ph";
    var W = 900, H = 420, svg = svgBase(box, W, H), E = { svg: svg, ph: ph, curvas: [] };
    var x0 = 90, x1 = 840, y0 = 340, y1 = 50;
    el("line", { x1: x0, y1: y0, x2: x1 + 10, y2: y0, stroke: "#292B2C", "stroke-width": 4 }, svg);
    el("line", { x1: x0, y1: y0, x2: x0, y2: y1 - 10, stroke: "#292B2C", "stroke-width": 4 }, svg);
    txt(svg, x0 - 14, y1 + 10, "atividade", { "text-anchor": "end", "font-size": 22, "font-weight": 700, fill: "#5E5A70", transform: "rotate(-90 " + (x0 - 30) + " " + (y1 + 120) + ")" });
    txt(svg, x1, y0 + 64, ph ? "pH" : "temperatura (°C)", { "text-anchor": "end", "font-size": 24, "font-weight": 700, fill: "#5E5A70" });
    var lim = ph ? [0, 12] : [0, 70];
    function X(v) { return x0 + (v - lim[0]) / (lim[1] - lim[0]) * (x1 - x0); }
    (ph ? [0, 2, 4, 6, 8, 10, 12] : [0, 10, 20, 30, 40, 50, 60, 70]).forEach(function (v) {
      el("line", { x1: X(v), y1: y0, x2: X(v), y2: y0 + 10, stroke: "#292B2C", "stroke-width": 3 }, svg);
      txt(svg, X(v), y0 + 36, String(v), { "text-anchor": "middle", "font-size": 22, "font-weight": 700, fill: "#5E5A70" });
    });
    function curva(pico, larg, cor, nome, f) {
      var pts = [];
      for (var i = 0; i <= 140; i++) {
        var v = lim[0] + (lim[1] - lim[0]) * i / 140, a = f(v);
        pts.push([X(v), y0 - a * (y0 - y1 - 20)]);
      }
      var p = el("polyline", { fill: "none", stroke: cor, "stroke-width": 6, "stroke-linejoin": "round", "stroke-linecap": "round" }, svg);
      var lab = txt(svg, X(pico), y1 + 8, nome, { "text-anchor": "middle", "font-size": 24, "font-weight": 800, fill: cor, "font-family": TIT });
      var tr = el("line", { x1: X(pico), y1: y1 + 20, x2: X(pico), y2: y0, stroke: cor, "stroke-width": 2.5, "stroke-dasharray": "8 8" }, svg);
      E.curvas.push({ p: p, pts: pts, lab: lab, tr: tr });
    }
    if (ph) {
      curva(2, 1, "#D9402B", "pepsina (estômago)", function (v) { return Math.exp(-Math.pow((v - 2) / 1.1, 2)); });
      curva(7, 1, "#6551D1", "amilase (saliva)", function (v) { return Math.exp(-Math.pow((v - 7) / 1.2, 2)); });
    } else {
      curva(37, 1, "#6551D1", "ótima ≈ 37 °C", function (v) { return v <= 37 ? Math.pow(v / 37, 1.6) : Math.max(0, 1 - Math.pow((v - 37) / 16, 2)); });
      E.des = txt(svg, X(58), y0 - 40, "desnatura", { "text-anchor": "middle", "font-size": 24, "font-weight": 800, fill: "#D9402B" });
    }
    return E;
  }, function (E, t, final) {
    var T = final ? 20 : t;
    E.curvas.forEach(function (c, k) {
      var u = suave((T - 0.3 - k * 1.6) / 2.2), n = Math.max(2, Math.round(u * c.pts.length));
      c.p.setAttribute("points", c.pts.slice(0, n).map(function (q) { return q[0].toFixed(1) + "," + q[1].toFixed(1); }).join(" "));
      var w = suave((T - 2.2 - k * 1.6) / 0.6);
      c.lab.setAttribute("opacity", w); c.tr.setAttribute("opacity", w * 0.8);
    });
    if (E.des) E.des.setAttribute("opacity", suave((T - 2.4) / 0.6));
  });
})();
