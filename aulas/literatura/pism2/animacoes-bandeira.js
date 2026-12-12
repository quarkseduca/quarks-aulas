/* Animações de Literatura do PISM II: Primeira fase do Modernismo (10.1), Manuel Bandeira.
   Em Literatura, a figura que se move mostra uma relação do texto (forma, tempo, gesto), nunca enfeite:
   a linha do tempo que leva Bandeira do soneto ao verso livre, a grade da métrica que se solta,
   os chapéus tirados no automático e o único gesto demorado de "Momento num café", a noite de São João
   de "Profundamente" que, anos depois, tem os mesmos lugares vazios.
   Regras do repositório: só se movem na tela aberta e depois que a figura aparece; ao sair da tela, o motor
   chama zera. Cada figura roda uma vez e fica parada no quadro final (nada de piscar em laço).
   Com prefers-reduced-motion, cada figura aparece direto no quadro final.
   Os poemas de Bandeira são protegidos: nenhuma figura escreve verso dele; só descrevem a cena.
   Nomes com o prefixo mb- (Modernismo, Bandeira). O SVG usa a medida da própria caixa (1 unidade = 1 px do palco),
   e nenhuma letra fica abaixo de 22 px.
   - mb-marca: os elementos com data-marca="1", "2"... acendem em ordem (marca-texto creme); depois aparecem os
       data-surge (com style="opacity:0" no HTML).
   - mb-linha: data-itens="1917|Título|descrição;1919|..." (ano, título e descrição de cada marco), data-faixa="i;j;rótulo"
       (faixa sobre os marcos i a j, contados de 0), data-destaque="k" (marco que acende em creme no fim).
   - mb-grade: oito versos (barras) de mesma medida, com o número de sílabas e a letra da rima; a rima sai
       (verso branco) e depois a medida (verso livre). A legenda acende a etapa.
   - mb-chapeus: "Momento num café": o enterro passa; na 1ª estrofe, cinco chapéus sobem e descem depressa, no
       automático; na 2ª, depois da conjunção adversativa, um só homem tira o chapéu devagar e fica com ele erguido.
   - mb-saojoao: "Profundamente": à esquerda, a noite de São João (fogueira, balões, gente em volta, o menino que
       dorme); a seta do tempo; à direita, os mesmos lugares anos depois, só contornos, e o adulto acordado. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#D62839", forte: "#B81D2D", escura: "#4D0F17", clara: "#FDE7E9",
              creme: "#FFEBA0", cremeClaro: "#FFF6D6", ambar: "#C99A00", ambarEsc: "#7A5B00",
              roxo: "#6551D1", titulo: "#3F2FA0", lilas: "#F1EEFD", lilas2: "#E4DEFB", linha: "#BFB6E6",
              carvao: "#292B2C", cinza: "#5E5A70", teal: "#0F8B8D", verde: "#1F9D62", branco: "#FFFFFF" };
  var RIMA = { A: ["#6551D1", "#ECE8FC"], B: ["#0F8B8D", "#DDF4F4"] };

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": "800", "font-size": "26", fill: COR.titulo }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function reduz() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function suave(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function faixa(t, a, b) { return suave((t - a) / (b - a)); }
  function mix(a, b, k) { return a + (b - a) * k; }
  function medida(box) { return { w: box.clientWidth || 1200, h: box.clientHeight || 400 }; }
  function tela(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE, "aria-hidden": "true" }, box);
  }
  var regua = null;
  function largura(s, fs, peso) {
    try {
      if (!regua) regua = document.createElement("canvas").getContext("2d");
      regua.font = (peso || 700) + " " + fs + "px Figtree, 'Segoe UI', sans-serif";
      return regua.measureText(s).width;
    } catch (e) { return s.length * fs * 0.56; }
  }
  function quebra(s, fs, peso, max) {
    var pal = s.split(" "), linhas = [], at = "";
    pal.forEach(function (p) {
      var t = at ? at + " " + p : p;
      if (at && largura(t, fs, peso) > max) { linhas.push(at); at = p; } else at = t;
    });
    if (at) linhas.push(at);
    return linhas;
  }

  /* Fábrica: monta(box) devolve o estado (com e.fim, a duração); desenha(estado, t em segundos). */
  function laco(nome, monta, desenha) {
    window.QuarksAnimacoes[nome] = {
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, box._estado.fim); },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, box._estado.fim); },
      roda: function (box) {
        var e = box._estado = monta(box);
        if (reduz()) { desenha(e, e.fim); return; }
        desenha(e, 0);
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var t = (agora - t0) / 1000;
          desenha(e, Math.min(t, e.fim));
          if (t < e.fim) requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      }
    };
  }

  /* ---------- 1. Marca-texto creme ---------- */
  (function () {
    var PASSO = 1.1;
    laco("mb-marca", function (box) {
      var marcas = [].slice.call(box.querySelectorAll("[data-marca]"));
      var surgem = [].slice.call(box.querySelectorAll("[data-surge]"));
      var n = 0;
      marcas.forEach(function (m) {
        n = Math.max(n, +m.getAttribute("data-marca"));
        m.style.borderRadius = "8px"; m.style.padding = "0 4px"; m.style.transition = "none";
        m.style.boxDecorationBreak = "clone"; m.style.webkitBoxDecorationBreak = "clone";
      });
      surgem.forEach(function (s) { s.style.transition = "none"; });
      return { marcas: marcas, surgem: surgem, n: n, fim: n * PASSO + 0.2 + surgem.length * 0.7 + 0.8 };
    }, function (e, t) {
      e.marcas.forEach(function (m) {
        var k = +m.getAttribute("data-marca");
        var a = faixa(t, (k - 1) * PASSO, (k - 1) * PASSO + 0.6);
        m.style.backgroundColor = "rgba(255,235,160," + (0.98 * a).toFixed(3) + ")";
        m.style.boxShadow = a > 0 ? "0 3px 0 0 rgba(201,154,0," + (0.95 * a).toFixed(3) + ")" : "none";
      });
      var t1 = e.n * PASSO + 0.2;
      e.surgem.forEach(function (s, i) {
        var a = faixa(t, t1 + i * 0.7, t1 + i * 0.7 + 0.7);
        s.style.opacity = a.toFixed(3);
        s.style.transform = "translateY(" + (12 * (1 - a)).toFixed(1) + "px)";
      });
    });
  })();

  /* ---------- 2. Linha do tempo: do soneto ao verso livre ---------- */
  laco("mb-linha", function (box) {
    var m = medida(box), W = m.w, H = m.h;
    var itens = (box.getAttribute("data-itens") || "").split(";").map(function (s) { return s.split("|"); });
    var fx = (box.getAttribute("data-faixa") || "").split(";");
    var dest = box.hasAttribute("data-destaque") ? +box.getAttribute("data-destaque") : -1;
    var svg = tela(box, W, H);
    var n = itens.length, mx = 30, passo = (W - 2 * mx) / n;
    var y = 150;
    var xs = itens.map(function (x, i) { return mx + passo * (i + 0.5); });
    var e = { itens: [], fim: 0 };
    /* faixa (ex.: fase heroica) */
    if (fx.length === 3) {
      var a = +fx[0], b = +fx[1];
      var x0 = xs[a] - passo * 0.46, x1 = xs[b] + passo * 0.46;
      e.faixa = el("g", {}, svg);
      el("rect", { x: x0, y: 20, width: x1 - x0, height: 44, rx: 22, fill: COR.lilas2 }, e.faixa);
      txt(e.faixa, (x0 + x1) / 2, 51, fx[2], { "text-anchor": "middle", "font-size": "24", fill: COR.titulo });
    }
    e.eixo = el("line", { x1: mx, y1: y, x2: mx, y2: y, stroke: COR.linha, "stroke-width": 6, "stroke-linecap": "round" }, svg);
    e.eixoFim = W - mx;
    e.x0 = mx;
    itens.forEach(function (it, i) {
      var g = el("g", {}, svg);
      var x = xs[i];
      var fundo = null;
      if (i === dest) fundo = el("rect", { x: x - passo * 0.46, y: y + 26, width: passo * 0.92, height: H - y - 30, rx: 18, fill: COR.creme, stroke: COR.ambar, "stroke-width": 3 }, g);
      txt(g, x, y - 30, it[0], { "text-anchor": "middle", "font-size": "36", fill: COR.forte, style: "font-family:'Bricolage Grotesque',Figtree,sans-serif" });
      el("circle", { cx: x, cy: y, r: 13, fill: i === dest ? COR.escura : COR.roxo, stroke: COR.branco, "stroke-width": 4 }, g);
      var yy = y + 66;
      quebra(it[1] || "", 27, 800, passo * 0.86).forEach(function (l) { txt(g, x, yy, l, { "text-anchor": "middle", "font-size": "27", fill: COR.titulo }); yy += 33; });
      yy += 4;
      quebra(it[2] || "", 24, 600, passo * 0.86).forEach(function (l) { txt(g, x, yy, l, { "text-anchor": "middle", "font-size": "24", "font-weight": "600", fill: COR.carvao }); yy += 30; });
      e.itens.push({ g: g, fundo: fundo });
    });
    e.fim = 1.0 + n * 0.9 + 1.6;
    return e;
  }, function (e, t) {
    var a = faixa(t, 0, 1.0);
    e.eixo.setAttribute("x2", mix(e.x0, e.eixoFim, a));
    e.eixo.style.opacity = a > 0.01 ? 1 : 0;
    e.itens.forEach(function (it, i) {
      var k = faixa(t, 0.6 + i * 0.9, 1.2 + i * 0.9);
      it.g.style.opacity = k.toFixed(3);
      it.g.setAttribute("transform", "translate(0," + (14 * (1 - k)).toFixed(1) + ")");
      if (it.fundo) it.fundo.style.opacity = faixa(t, e.fim - 1.0, e.fim - 0.3).toFixed(3);
    });
    if (e.faixa) e.faixa.style.opacity = faixa(t, e.fim - 1.6, e.fim - 0.9).toFixed(3);
  });

  /* ---------- 3. A grade da métrica que se solta ---------- */
  laco("mb-grade", function (box) {
    var m = medida(box), W = m.w, H = m.h;
    var svg = tela(box, W, H);
    var rimas = "ABBAABBA".split("");
    var livre = [0.92, 0.34, 0.7, 0.18, 0.5, 0.86, 0.12, 0.58];
    var L = Math.min(560, W * 0.5), bx = 10, bh = 26, gap = 13;
    var e = { barras: [], nums: [], letras: [], L: L, livre: livre };
    var y = 14;
    rimas.forEach(function (r, i) {
      if (i === 4) y += 22;
      var barra = el("rect", { x: bx, y: y, width: L, height: bh, rx: 13, fill: COR.lilas2, stroke: COR.linha, "stroke-width": 2 }, svg);
      var num = txt(svg, bx + L + 18, y + 22, "10", { "font-size": "24", fill: COR.cinza });
      var gl = el("g", {}, svg);
      el("rect", { x: bx + L + 66, y: y - 2, width: 34, height: 30, rx: 9, fill: RIMA[r][1], stroke: RIMA[r][0], "stroke-width": 2 }, gl);
      txt(gl, bx + L + 83, y + 22, r, { "text-anchor": "middle", "font-size": "24", fill: RIMA[r][0] });
      e.barras.push(barra); e.nums.push(num); e.letras.push(gl);
      y += bh + gap;
    });
    /* legenda: as três etapas */
    var lx = bx + L + 150, ly = 40;
    var etapas = [["Forma fixa", "medida e rima"], ["Verso branco", "só a medida, sem rima"], ["Verso livre", "nem medida nem rima"]];
    e.leg = etapas.map(function (s, i) {
      var g = el("g", {}, svg);
      var fundo = el("rect", { x: lx - 18, y: ly + i * 112 - 36, width: W - lx + 10, height: 96, rx: 20, fill: COR.branco, stroke: COR.lilas2, "stroke-width": 2 }, g);
      txt(g, lx, ly + i * 112, (i + 1) + ". " + s[0], { "font-size": "28", fill: COR.titulo });
      txt(g, lx, ly + i * 112 + 36, s[1], { "font-size": "25", "font-weight": "600", fill: COR.carvao });
      return { g: g, fundo: fundo };
    });
    e.fim = 7.2;
    return e;
  }, function (e, t) {
    var entra = function (i) { return faixa(t, i * 0.12, i * 0.12 + 0.5); };
    var semRima = faixa(t, 2.2, 3.0);
    var solta = faixa(t, 4.0, 5.6);
    e.barras.forEach(function (b, i) {
      var k = entra(i);
      b.style.opacity = k.toFixed(3);
      b.setAttribute("width", Math.max(10, mix(e.L, e.L * e.livre[i], solta)).toFixed(1));
      b.setAttribute("fill", solta > 0.5 ? COR.creme : COR.lilas2);
      b.setAttribute("stroke", solta > 0.5 ? COR.ambar : COR.linha);
      e.nums[i].style.opacity = (k * (1 - solta)).toFixed(3);
      e.letras[i].style.opacity = (k * (1 - semRima)).toFixed(3);
    });
    var at = [faixa(t, 0.6, 1.2) * (1 - 0.45 * semRima), semRima * (1 - 0.45 * solta), solta];
    e.leg.forEach(function (l, i) {
      l.g.style.opacity = Math.max(0.12, at[i]).toFixed(3);
      var forte = (i === 0 && semRima < 0.5) || (i === 1 && semRima >= 0.5 && solta < 0.5) || (i === 2 && solta >= 0.5);
      l.fundo.setAttribute("fill", forte ? COR.cremeClaro : COR.branco);
      l.fundo.setAttribute("stroke", forte ? COR.ambar : COR.lilas2);
    });
  });

  /* ---------- 4. Momento num café: o gesto no automático e o gesto demorado ---------- */
  laco("mb-chapeus", function (box) {
    var m = medida(box), W = m.w, H = m.h;
    var svg = tela(box, W, H);
    var chao = H - 70, e = { hats: [], fim: 9.5 };
    function pessoa(x, cor) {
      var g = el("g", {}, svg);
      el("rect", { x: x - 30, y: chao - 120, width: 60, height: 120, rx: 26, fill: cor }, g);
      el("circle", { cx: x, cy: chao - 150, r: 26, fill: cor }, g);
      var h = el("g", {}, svg);
      el("rect", { x: x - 36, y: chao - 178, width: 72, height: 9, rx: 4, fill: COR.carvao }, h);
      el("rect", { x: x - 21, y: chao - 206, width: 42, height: 30, rx: 8, fill: COR.carvao }, h);
      return h;
    }
    var div = W * 0.68;
    txt(svg, div / 2, 34, "1ª estrofe: maquinalmente", { "text-anchor": "middle", "font-size": "28", fill: COR.titulo });
    txt(svg, (div + W) / 2, 34, "2ª estrofe: devagar", { "text-anchor": "middle", "font-size": "28", fill: COR.forte });
    el("line", { x1: div, y1: 56, x2: div, y2: chao, stroke: COR.linha, "stroke-width": 4, "stroke-dasharray": "10 10" }, svg);
    for (var i = 0; i < 5; i++) e.hats.push({ h: pessoa(60 + i * ((div - 120) / 4), "#B8AEE8"), t: 1.4 + i * 0.22, lento: false });
    var xl = (div + W) / 2;
    e.braco = el("line", { x1: xl + 22, y1: chao - 100, x2: xl + 22, y2: chao - 60, stroke: COR.roxo, "stroke-width": 14, "stroke-linecap": "round" }, svg);
    e.xl = xl; e.chao = chao;
    e.hats.push({ h: pessoa(xl, COR.roxo), t: 4.4, lento: true });
    el("line", { x1: 0, y1: chao + 4, x2: W, y2: chao + 4, stroke: COR.linha, "stroke-width": 4 }, svg);
    /* o enterro passa na rua */
    e.caixao = el("g", {}, svg);
    el("rect", { x: 0, y: chao + 18, width: 130, height: 36, rx: 12, fill: COR.escura }, e.caixao);
    el("rect", { x: 52, y: chao + 26, width: 26, height: 20, rx: 4, fill: COR.branco, "fill-opacity": ".35" }, e.caixao);
    e.W = W;
    return e;
  }, function (e, t) {
    var x = mix(-140, e.W - 150, faixa(t, 0.2, 8.8));
    e.caixao.setAttribute("transform", "translate(" + x.toFixed(1) + ",0)");
    e.hats.forEach(function (o) {
      var up;
      if (!o.lento) {
        up = faixa(t, o.t, o.t + 0.22) * (1 - faixa(t, o.t + 0.32, o.t + 0.56));
      } else {
        up = faixa(t, o.t, o.t + 2.6);
      }
      var dy = -46 * up, dx = o.lento ? 54 * up : 18 * up;
      o.h.setAttribute("transform", "translate(" + dx.toFixed(1) + "," + dy.toFixed(1) + ")");
      if (o.lento) {
        /* o braço sobe junto com o chapéu: o gesto de quem tira o chapéu e o segura */
        e.braco.setAttribute("x2", (e.xl + 22 + 28 * up).toFixed(1));
        e.braco.setAttribute("y2", (e.chao - 60 - 140 * up).toFixed(1));
      }
    });
  });

  /* ---------- 5. Profundamente: a festa e os lugares vazios ---------- */
  laco("mb-saojoao", function (box) {
    var m = medida(box), W = m.w, H = m.h;
    var svg = tela(box, W, H);
    var pw = W * 0.42, gx = W - pw;
    var e = { fim: 7.4 };
    function cena(x0, viva) {
      var g = el("g", {}, svg);
      el("rect", { x: x0, y: 50, width: pw, height: H - 50, rx: 26, fill: viva ? COR.cremeClaro : COR.lilas, stroke: viva ? COR.ambar : COR.linha, "stroke-width": 3 }, g);
      var cx = x0 + pw / 2, cy = H - 90;
      /* fogueira */
      var fogo = el("g", {}, g);
      el("path", { d: "M" + (cx - 40) + " " + (cy + 26) + " L" + (cx + 40) + " " + (cy + 26), stroke: viva ? COR.ambarEsc : COR.cinza, "stroke-width": 10, "stroke-linecap": "round" }, fogo);
      if (viva) {
        el("path", { d: "M" + cx + " " + (cy - 70) + " C" + (cx + 34) + " " + (cy - 20) + " " + (cx + 30) + " " + (cy + 18) + " " + cx + " " + (cy + 18) + " C" + (cx - 30) + " " + (cy + 18) + " " + (cx - 34) + " " + (cy - 20) + " " + cx + " " + (cy - 70) + "Z", fill: "#F2A516" }, fogo);
        el("path", { d: "M" + cx + " " + (cy - 30) + " C" + (cx + 16) + " " + (cy - 6) + " " + (cx + 14) + " " + (cy + 16) + " " + cx + " " + (cy + 16) + " C" + (cx - 14) + " " + (cy + 16) + " " + (cx - 16) + " " + (cy - 6) + " " + cx + " " + (cy - 30) + "Z", fill: COR.creme }, fogo);
      } else {
        el("ellipse", { cx: cx, cy: cy + 16, rx: 34, ry: 10, fill: COR.linha }, fogo);
      }
      /* gente em volta */
      var gente = [];
      [-150, -95, 95, 150].forEach(function (d, i) {
        var px = cx + d, py = cy - 10 - (i % 2) * 20;
        var p = el("g", {}, g);
        if (viva) {
          el("circle", { cx: px, cy: py - 56, r: 17, fill: COR.roxo }, p);
          el("rect", { x: px - 20, y: py - 36, width: 40, height: 62, rx: 18, fill: COR.roxo }, p);
        } else {
          el("circle", { cx: px, cy: py - 56, r: 17, fill: "none", stroke: COR.linha, "stroke-width": 3, "stroke-dasharray": "6 6" }, p);
          el("rect", { x: px - 20, y: py - 36, width: 40, height: 62, rx: 18, fill: "none", stroke: COR.linha, "stroke-width": 3, "stroke-dasharray": "6 6" }, p);
        }
        gente.push(p);
      });
      /* balões */
      var baloes = [];
      if (viva) {
        [[-110, 150], [20, 120], [120, 160]].forEach(function (b) {
          var bg = el("g", {}, g);
          el("path", { d: "M" + (cx + b[0]) + " " + (b[1] - 26) + " L" + (cx + b[0] + 18) + " " + b[1] + " L" + (cx + b[0]) + " " + (b[1] + 26) + " L" + (cx + b[0] - 18) + " " + b[1] + "Z", fill: COR.d, "fill-opacity": ".75" }, bg);
          baloes.push(bg);
        });
      }
      return { g: g, fogo: fogo, gente: gente, baloes: baloes };
    }
    e.ontem = cena(0, true);
    txt(e.ontem.g, pw / 2, 36, "Menino: a noite de São João", { "text-anchor": "middle", "font-size": "26", fill: COR.ambarEsc });
    /* o menino que dorme, num canto */
    var dorme = el("g", {}, e.ontem.g);
    el("rect", { x: 30, y: H - 66, width: 96, height: 30, rx: 15, fill: "#B8AEE8" }, dorme);
    el("circle", { cx: 40, cy: H - 74, r: 15, fill: "#B8AEE8" }, dorme);
    txt(dorme, 66, H - 92, "z z", { "font-size": "24", fill: COR.cinza });
    e.depois = cena(gx, false);
    txt(e.depois.g, gx + pw / 2, 36, "Adulto: os mesmos lugares", { "text-anchor": "middle", "font-size": "26", fill: COR.titulo });
    /* o adulto, acordado, olhando a cena */
    var adulto = el("g", {}, e.depois.g);
    el("circle", { cx: gx + 50, cy: H - 132, r: 19, fill: COR.escura }, adulto);
    el("rect", { x: gx + 28, y: H - 108, width: 44, height: 78, rx: 18, fill: COR.escura }, adulto);
    e.adulto = adulto;
    /* a seta do tempo */
    e.seta = el("g", {}, svg);
    var sx0 = pw + 16, sx1 = gx - 16, sy = H / 2 + 10;
    el("line", { x1: sx0, y1: sy, x2: sx1 - 14, y2: sy, stroke: COR.forte, "stroke-width": 6, "stroke-linecap": "round" }, e.seta);
    el("path", { d: "M" + (sx1 - 22) + " " + (sy - 14) + " L" + sx1 + " " + sy + " L" + (sx1 - 22) + " " + (sy + 14) + "Z", fill: COR.forte }, e.seta);
    txt(e.seta, (sx0 + sx1) / 2, sy - 22, "o tempo", { "text-anchor": "middle", "font-size": "24", fill: COR.forte });
    return e;
  }, function (e, t) {
    e.ontem.g.style.opacity = faixa(t, 0, 0.8).toFixed(3);
    e.ontem.baloes.forEach(function (b, i) {
      var k = faixa(t, 0.4 + i * 0.3, 3.4);
      b.setAttribute("transform", "translate(0," + (24 * (1 - k)).toFixed(1) + ")");
    });
    e.ontem.gente.forEach(function (p, i) { p.style.opacity = faixa(t, 0.5 + i * 0.25, 1.0 + i * 0.25).toFixed(3); });
    e.seta.style.opacity = faixa(t, 3.2, 4.0).toFixed(3);
    e.depois.g.style.opacity = faixa(t, 4.0, 4.9).toFixed(3);
    e.depois.gente.forEach(function (p, i) { p.style.opacity = faixa(t, 4.6 + i * 0.3, 5.2 + i * 0.3).toFixed(3); });
    e.adulto.style.opacity = faixa(t, 6.2, 7.0).toFixed(3);
  });
})();
