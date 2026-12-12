/* Animações da Literatura do PISM II: Terceira fase (contos de Clarice Lispector e Lygia Fagundes Telles), partes 1 a 3.
   A figura que se move mostra o que o conto faz (a rotina que se rompe, o pensamento que corre, o estranho que se abre no
   dia comum), nunca enfeite. Cores da Literatura no COR; marca-texto creme com risco âmbar; vinho só nos destaques fortes.
   Regra: só se movem na tela aberta e depois que a figura aparece; ao sair da tela, o motor chama zera.
   Cada figura se monta uma vez e fica parada no quadro final. Com prefers-reduced-motion, aparece direto no quadro final.
   Nomes com o prefixo cl- (contos). O prefixo também aparece na Matemática do PISM II (animacoes-cilindro.js), mas com
   outros nomes; cada parte só carrega os próprios arquivos.
   - cl-marca: os elementos com data-marca="1", "2"... acendem em ordem (marca-texto creme; data-tom="lilas" ou "rosa"
       troca a cor); depois aparecem os com data-surge (que começam com style="opacity:0").
   - cl-epifania: a epifania em quatro tempos. Uma linha plana (a ordem), um ponto que acende (o gatilho), o pico em que um
       olho se abre (a revelação) e a linha que volta, mas num nível novo, com a antiga tracejada (o depois: o olhar mudou).
       data-rotulos="ordem|gatilho|revelação|depois" e data-legendas="...|...|...|..." (opcional: o caso de um conto).
   - cl-fluxo: o fluxo de consciência como um rio: as palavras de data-palavras entram uma a uma numa faixa ondulada, sem
       pontuação; depois as marcas de data-tipos (p = presente, l = lembrança) acendem por cima.
   - cl-casa: o lar de duas faces: a casa se desenha; a metade esquerda se aquece (abrigo) e a direita ganha grades (prisão).
   - cl-sisifo: o trabalho que se desfaz: a pedra sobe o morro e rola de volta duas vezes (as tarefas de todo dia); na
       terceira, um clarão no alto (a epifania rompe a repetição) e a pedra rola de novo, agora em outra cor.
   - cl-vozes: A hora da estrela: duas faixas, o narrador que escreve e duvida (a pena e as perguntas) e a personagem quase
       sem voz (um ponto pequeno); as setas descem de uma faixa à outra: é ele quem conta a vida dela.
   - cl-tensao: a tensão do conto de Lygia: a curva sobe passando pelas pistas (data-pistas), chega ao clímax (data-fim) e é
       cortada ali: o conto termina sem mostrar o depois (final aberto).
   - cl-insolito: o insólito que se abre no cotidiano: os dias iguais em fila; num deles, uma fenda com o que não deveria
       acontecer; embaixo, um pêndulo entre a explicação natural e a sobrenatural que não se decide (a hesitação).
   - cl-caca: "A caçada": o homem olha a tapeçaria de fora; a cena cresce, ele passa para dentro dela, a seta do caçador
       aponta para a moita onde ele está, e a pergunta "caçador?" vira a resposta "caça". */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#D62839", forte: "#B81D2D", escura: "#4D0F17", clara: "#FDE7E9", media: "#F2A7AF",
              creme: "#FFEBA0", cremeClaro: "#FFF6D6", ambar: "#C99A00", ambarEsc: "#7A5B00",
              roxo: "#6551D1", titulo: "#3F2FA0", lilas: "#F1EEFD", lilas2: "#E4DEFB", linha: "#BFB6E6",
              carvao: "#292B2C", cinza: "#5E5A70", cinzaClaro: "#A9A6B8", teal: "#0F8B8D", verde: "#1F9D62", branco: "#FFFFFF" };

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
  function op(n, a) { n.setAttribute("opacity", Math.max(0, Math.min(1, a)).toFixed(3)); }
  function tela(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE, "aria-hidden": "true" }, box);
  }
  function lista(box, nome) { return (box.getAttribute(nome) || "").split("|").filter(function (s) { return s !== ""; }); }
  /* traço que se desenha: escondido enquanto o comprimento é zero (senão a ponta redonda vira um ponto solto) */
  function traca(p, a) {
    var L = p._L || (p._L = p.getTotalLength ? p.getTotalLength() : 1000);
    p.setAttribute("stroke-dasharray", L + " " + L);
    p.setAttribute("stroke-dashoffset", (L * (1 - a)).toFixed(1));
    p.setAttribute("opacity", a > 0.001 ? 1 : 0);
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

  /* ---------- 1. Marca-texto: as pistas acendem no próprio texto da tela ---------- */
  (function () {
    var PASSO = 1.1;
    var TOM = { creme: ["255,235,160", "201,154,0"], lilas: ["228,222,251", "101,81,209"], rosa: ["253,231,233", "184,29,45"] };
    laco("cl-marca", function (box) {
      var marcas = [].slice.call(box.querySelectorAll("[data-marca]"));
      var surgem = [].slice.call(box.querySelectorAll("[data-surge]"));
      var n = 0;
      marcas.forEach(function (m) {
        n = Math.max(n, +m.getAttribute("data-marca"));
        m.style.borderRadius = "8px";
        m.style.padding = "0 4px";
        m.style.transition = "none";
        m.style.boxDecorationBreak = "clone";
        m.style.webkitBoxDecorationBreak = "clone";
      });
      surgem.forEach(function (s) { s.style.transition = "none"; });
      return { marcas: marcas, surgem: surgem, n: n, fim: n * PASSO + 0.2 + surgem.length * 0.7 + 0.8 };
    }, function (e, t) {
      e.marcas.forEach(function (m) {
        var k = +m.getAttribute("data-marca"), c = TOM[m.getAttribute("data-tom")] || TOM.creme;
        var a = faixa(t, (k - 1) * PASSO, (k - 1) * PASSO + 0.6);
        m.style.backgroundColor = "rgba(" + c[0] + "," + (0.98 * a).toFixed(3) + ")";
        m.style.boxShadow = a > 0 ? "0 3px 0 0 rgba(" + c[1] + "," + (0.95 * a).toFixed(3) + ")" : "none";
      });
      var t1 = e.n * PASSO + 0.2;
      e.surgem.forEach(function (s, i) {
        var a = faixa(t, t1 + i * 0.7, t1 + i * 0.7 + 0.7);
        s.style.opacity = a.toFixed(3);
        s.style.transform = "translateY(" + (12 * (1 - a)).toFixed(1) + "px)";
      });
    });
  })();

  /* ---------- 2. A epifania em quatro tempos: antes e depois ---------- */
  (function () {
    var W = 1600, H = 430, BASE = 250, NOVO = 196, PICO = 70;
    var X = [60, 470, 640, 900, 1100, 1540]; // ordem: 60-470; gatilho: 470; subida: 470-640; pico: 640-900; descida: 900-1100; depois: 1100-1540
    laco("cl-epifania", function (box) {
      var rot = lista(box, "data-rotulos"), leg = lista(box, "data-legendas");
      if (rot.length < 4) rot = ["ordem", "gatilho", "revelação", "depois"];
      var s = tela(box, W, H), e = { fim: 7.2 };
      /* a linha da rotina antiga, que continua tracejada no depois */
      e.fantasma = el("path", { d: "M" + X[4] + " " + BASE + " H" + X[5], stroke: COR.cinzaClaro, "stroke-width": 5, "stroke-dasharray": "10 12", fill: "none", "stroke-linecap": "round" }, s);
      e.ordem = el("path", { d: "M" + X[0] + " " + BASE + " H" + X[1], stroke: COR.roxo, "stroke-width": 8, fill: "none", "stroke-linecap": "round" }, s);
      e.sobe = el("path", { d: "M" + X[1] + " " + BASE + " C" + (X[1] + 90) + " " + BASE + " " + (X[2] - 80) + " " + PICO + " " + X[2] + " " + PICO +
        " H" + X[3] + " C" + (X[3] + 90) + " " + PICO + " " + (X[4] - 90) + " " + NOVO + " " + X[4] + " " + NOVO, stroke: COR.escura, "stroke-width": 8, fill: "none", "stroke-linecap": "round" }, s);
      e.depois = el("path", { d: "M" + X[4] + " " + NOVO + " H" + X[5], stroke: COR.d, "stroke-width": 8, fill: "none", "stroke-linecap": "round" }, s);
      /* o gatilho: um ponto que acende */
      e.gat = el("g", {}, s);
      el("circle", { cx: X[1], cy: BASE, r: 30, fill: COR.creme, opacity: 0.7 }, e.gat);
      el("circle", { cx: X[1], cy: BASE, r: 14, fill: COR.ambar }, e.gat);
      /* o olho que se abre no pico */
      var cx = (X[2] + X[3]) / 2;
      e.olho = el("g", {}, s);
      e.palp = el("path", { d: "", fill: COR.branco, stroke: COR.escura, "stroke-width": 5 }, e.olho);
      e.iris = el("circle", { cx: cx, cy: PICO + 2, r: 0, fill: COR.d }, e.olho);
      e.raios = el("g", { stroke: COR.ambar, "stroke-width": 5, "stroke-linecap": "round" }, s);
      [[-120, -10], [120, -10], [-95, -45], [95, -45], [0, -58]].forEach(function (v) {
        var a = Math.atan2(v[1], v[0]), r1 = Math.hypot(v[0], v[1]), r0 = r1 - 26;
        el("line", { x1: (cx + Math.cos(a) * r0).toFixed(1), y1: (PICO + Math.sin(a) * r0).toFixed(1), x2: (cx + v[0]).toFixed(1), y2: (PICO + v[1]).toFixed(1) }, e.raios);
      });
      e.cx = cx;
      /* rótulos e legendas */
      var pos = [X[0], X[1] + 20, cx, (X[4] + X[5]) / 2];
      var anc = ["start", "start", "middle", "middle"];
      var ys = [BASE + 70, BASE + 70, PICO + 92, NOVO - 46];
      e.rot = rot.slice(0, 4).map(function (r, i) {
        var g = el("g", {}, s);
        txt(g, pos[i], ys[i], r, { "text-anchor": anc[i], "font-size": 32, fill: i === 2 ? COR.escura : (i === 3 ? COR.forte : COR.titulo) });
        if (leg[i]) txt(g, pos[i], ys[i] + 38, leg[i], { "text-anchor": anc[i], "font-size": 24, fill: COR.cinza, "font-weight": "700" });
        return g;
      });
      e.rotAntiga = txt(s, X[5] - 6, BASE + 40, "a rotina de antes", { "text-anchor": "end", "font-size": 22, fill: COR.cinza, "font-weight": "700" });
      return e;
    }, function (e, t) {
      traca(e.ordem, faixa(t, 0, 1.2));
      op(e.rot[0], faixa(t, 0.6, 1.2));
      var g = faixa(t, 1.4, 1.9);
      op(e.gat, g);
      e.gat.setAttribute("transform", "translate(" + X[1] + " " + BASE + ") scale(" + (0.4 + 0.6 * g).toFixed(3) + ") translate(" + (-X[1]) + " " + (-BASE) + ")");
      op(e.rot[1], faixa(t, 1.6, 2.1));
      traca(e.sobe, faixa(t, 2.2, 4.4));
      /* o olho abre no pico */
      var o = faixa(t, 3.0, 3.8), cx = e.cx, y = PICO;
      op(e.olho, o > 0.01 ? 1 : 0);
      var hgt = 34 * o;
      e.palp.setAttribute("d", "M" + (cx - 70) + " " + y + " Q" + cx + " " + (y - hgt * 1.6) + " " + (cx + 70) + " " + y + " Q" + cx + " " + (y + hgt * 1.6) + " " + (cx - 70) + " " + y + " Z");
      e.iris.setAttribute("r", (20 * o).toFixed(1));
      op(e.raios, faixa(t, 3.6, 4.1));
      op(e.rot[2], faixa(t, 3.6, 4.2));
      traca(e.depois, faixa(t, 4.6, 5.8));
      op(e.fantasma, faixa(t, 5.6, 6.2));
      op(e.rotAntiga, faixa(t, 6.0, 6.5));
      op(e.rot[3], faixa(t, 5.2, 5.8));
    });
  })();

  /* ---------- 3. O fluxo de consciência: o pensamento como um rio ---------- */
  (function () {
    var W = 1600, H = 330;
    function onda(x) { return 175 + 24 * Math.sin((x - 40) / 1520 * Math.PI * 3); }
    laco("cl-fluxo", function (box) {
      var pal = lista(box, "data-palavras"), tip = (box.getAttribute("data-tipos") || "").split("|");
      var s = tela(box, W, H), e = { pal: [], tags: [] };
      var d = "M40 " + onda(40).toFixed(1);
      for (var x = 60; x <= 1560; x += 20) d += " L" + x + " " + onda(x).toFixed(1);
      e.rio = el("path", { d: d, stroke: COR.lilas2, "stroke-width": 92, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, s);
      e.corrente = el("path", { d: d, stroke: COR.linha, "stroke-width": 3, fill: "none", "stroke-dasharray": "14 18" }, s);
      /* mede as palavras para espalhar no rio */
      var fs = 34, tam = pal.map(function (p) { return p.length * fs * 0.52 + 28; });
      var soma = tam.reduce(function (a, b) { return a + b; }, 0), esc = Math.min(1, 1440 / soma);
      var xx = 80;
      pal.forEach(function (p, i) {
        var w = tam[i] * esc, xc = xx + w / 2; xx += w;
        var tp = tip[i] || "";
        var cor = tp === "l" ? COR.forte : (tp === "p" ? COR.titulo : COR.carvao);
        var t = txt(s, xc, onda(xc) + 12, p, { "text-anchor": "middle", "font-size": fs, fill: cor, "font-weight": "800" });
        e.pal.push({ n: t, x: xc });
        if (tp) {
          var g = el("g", {}, s), y = onda(xc) - 66;
          var rot = tp === "l" ? "lembrança" : "presente";
          var lw = rot.length * 13 + 28;
          el("rect", { x: xc - lw / 2, y: y - 26, width: lw, height: 36, rx: 18, fill: tp === "l" ? COR.clara : COR.lilas, stroke: tp === "l" ? COR.forte : COR.roxo, "stroke-width": 2 }, g);
          txt(g, xc, y - 1, rot, { "text-anchor": "middle", "font-size": 22, fill: tp === "l" ? COR.forte : COR.titulo });
          e.tags.push(g);
        }
      });
      e.leg = txt(s, 1000, 318, "sem ponto, sem vírgula, sem “pensou”: a mente sem filtro", { "text-anchor": "middle", "font-size": 26, fill: COR.cinza, "font-weight": "700" });
      e.fim = 1.0 + pal.length * 0.55 + 0.6 + e.tags.length * 0.25 + 1.0;
      return e;
    }, function (e, t) {
      traca(e.rio, faixa(t, 0, 0.9));
      op(e.corrente, faixa(t, 0.4, 1.0));
      e.corrente.setAttribute("stroke-dashoffset", (-t * 40).toFixed(1));
      e.pal.forEach(function (p, i) {
        var a = faixa(t, 1.0 + i * 0.55, 1.6 + i * 0.55);
        op(p.n, a);
        p.n.setAttribute("transform", "translate(" + (-60 * (1 - a)).toFixed(1) + " 0)");
      });
      var t1 = 1.0 + e.pal.length * 0.55 + 0.4;
      e.tags.forEach(function (g, i) { op(g, faixa(t, t1 + i * 0.25, t1 + i * 0.25 + 0.5)); });
      op(e.leg, faixa(t, t1 + e.tags.length * 0.25 + 0.3, t1 + e.tags.length * 0.25 + 0.9));
    });
  })();

  /* ---------- 4. O lar de duas faces: abrigo e prisão ---------- */
  (function () {
    var W = 760, H = 560;
    laco("cl-casa", function (box) {
      var s = tela(box, W, H), e = { fim: 6.0 };
      var casa = "M120 250 L380 70 L640 250 V500 H120 Z";
      e.calor = el("path", { d: "M380 92 L140 258 V490 H380 Z", fill: COR.creme }, s);
      e.frio = el("path", { d: "M380 92 L620 258 V490 H380 Z", fill: COR.lilas2 }, s);
      e.contorno = el("path", { d: casa, fill: "none", stroke: COR.titulo, "stroke-width": 10, "stroke-linejoin": "round" }, s);
      e.meio = el("line", { x1: 380, y1: 78, x2: 380, y2: 500, stroke: COR.titulo, "stroke-width": 4, "stroke-dasharray": "10 10" }, s);
      /* abrigo: a mesa com a família (três pontos) e a raiz */
      e.abrigo = el("g", {}, s);
      [180, 240, 300].forEach(function (x, i) {
        el("circle", { cx: x, cy: 330 - (i === 1 ? 12 : 0), r: 18, fill: COR.ambar }, e.abrigo);
        el("path", { d: "M" + (x - 22) + " " + (380 - (i === 1 ? 12 : 0)) + " Q" + x + " " + (338 - (i === 1 ? 12 : 0)) + " " + (x + 22) + " " + (380 - (i === 1 ? 12 : 0)) + " Z", fill: COR.ambar }, e.abrigo);
      });
      el("rect", { x: 160, y: 392, width: 170, height: 14, rx: 7, fill: COR.ambarEsc }, e.abrigo);
      el("path", { d: "M250 500 C250 520 220 530 200 548 M250 500 C252 524 270 534 292 550 M250 500 V552", stroke: COR.ambarEsc, "stroke-width": 5, fill: "none", "stroke-linecap": "round" }, e.abrigo);
      /* prisão: a janela com grades e a mulher sozinha */
      e.grade = el("g", {}, s);
      el("rect", { x: 430, y: 290, width: 150, height: 150, rx: 12, fill: COR.branco, stroke: COR.titulo, "stroke-width": 6 }, e.grade);
      el("circle", { cx: 505, cy: 352, r: 18, fill: COR.forte }, e.grade);
      el("path", { d: "M483 404 Q505 362 527 404 Z", fill: COR.forte }, e.grade);
      e.barras = [];
      [455, 480, 505, 530, 555].forEach(function (x) {
        e.barras.push(el("line", { x1: x, y1: 292, x2: x, y2: 292, stroke: COR.carvao, "stroke-width": 7, "stroke-linecap": "round" }, e.grade));
      });
      e.r1 = txt(s, 250, 40, "abrigo", { "text-anchor": "middle", "font-size": 34, fill: COR.ambarEsc });
      e.r2 = txt(s, 520, 40, "prisão", { "text-anchor": "middle", "font-size": 34, fill: COR.titulo });
      return e;
    }, function (e, t) {
      traca(e.contorno, faixa(t, 0, 1.4));
      op(e.meio, faixa(t, 1.2, 1.6));
      op(e.calor, faixa(t, 1.6, 2.4));
      op(e.abrigo, faixa(t, 2.0, 2.6));
      op(e.r1, faixa(t, 2.2, 2.8));
      op(e.frio, faixa(t, 3.0, 3.6));
      var g = faixa(t, 3.2, 3.6);
      op(e.grade, g);
      e.barras.forEach(function (b, i) {
        var a = faixa(t, 3.6 + i * 0.25, 4.2 + i * 0.25);
        b.setAttribute("y2", (292 + 146 * a).toFixed(1));
        op(b, a > 0.01 ? 1 : 0);
      });
      op(e.r2, faixa(t, 4.6, 5.2));
    });
  })();

  /* ---------- 5. Sísifo: a tarefa que se desfaz e o clarão que rompe a repetição ---------- */
  (function () {
    var W = 1100, H = 470;
    function morro(x) { return x < 150 ? 420 : (x > 820 ? 120 : 420 - (x - 150) / 670 * 300); }
    laco("cl-sisifo", function (box) {
      var s = tela(box, W, H), e = { fim: 10.2 };
      el("path", { d: "M60 420 H150 L820 120 H900 V440 H60 Z", fill: COR.lilas, stroke: COR.linha, "stroke-width": 4, "stroke-linejoin": "round" }, s);
      e.pedra = el("circle", { cx: 200, cy: 386, r: 30, fill: COR.cinza }, s);
      e.voltas = [txt(s, 300, 470, "1º dia", { "font-size": 24, fill: COR.cinza }), txt(s, 420, 470, "2º dia", { "font-size": 24, fill: COR.cinza }), txt(s, 540, 470, "3º dia", { "font-size": 24, fill: COR.cinza })];
      e.clarao = el("g", {}, s);
      el("circle", { cx: 860, cy: 80, r: 46, fill: COR.creme, stroke: COR.ambar, "stroke-width": 4 }, e.clarao);
      var r = el("g", { stroke: COR.ambar, "stroke-width": 6, "stroke-linecap": "round" }, e.clarao);
      [[0, -1], [0.87, -0.5], [-0.87, -0.5], [1, 0.2], [-1, 0.2]].forEach(function (v) {
        el("line", { x1: 860 + v[0] * 60, y1: 80 + v[1] * 60, x2: 860 + v[0] * 90, y2: 80 + v[1] * 90 }, r);
      });
      e.rotClarao = txt(s, 860, 210, "a epifania", { "text-anchor": "middle", "font-size": 30, fill: COR.escura });
      e.rotA = txt(s, 60, 40, "as tarefas da casa: feitas, desfeitas, refeitas", { "font-size": 28, fill: COR.titulo });
      e.rotB = txt(s, 60, 80, "a rotina volta, mas a pedra já não é a mesma", { "font-size": 26, fill: COR.forte, "font-weight": "700" });
      return e;
    }, function (e, t) {
      /* três subidas: 0-2.4, 2.6-5.0, 5.2-7.6; a terceira chega ao alto e o clarão acende */
      var x = 200, cor = COR.cinza;
      function ciclo(t0) {
        var up = faixa(t, t0, t0 + 1.5), down = faixa(t, t0 + 1.7, t0 + 2.4);
        return 200 + (760 - 200) * up - (760 - 200) * down;
      }
      if (t < 2.5) x = ciclo(0.2);
      else if (t < 4.9) x = ciclo(2.6);
      else if (t < 7.6) { x = 200 + (800 - 200) * faixa(t, 5.0, 6.6); }
      else { x = 800 - (800 - 200) * faixa(t, 8.0, 9.2); cor = COR.d; }
      e.pedra.setAttribute("cx", x.toFixed(1));
      e.pedra.setAttribute("cy", (morro(x) - 32).toFixed(1));
      e.pedra.setAttribute("fill", cor);
      op(e.voltas[0], faixa(t, 0.2, 0.6)); op(e.voltas[1], faixa(t, 2.6, 3.0)); op(e.voltas[2], faixa(t, 5.0, 5.4));
      op(e.rotA, faixa(t, 0, 0.6));
      var c = faixa(t, 6.6, 7.3);
      op(e.clarao, c);
      e.clarao.setAttribute("transform", "translate(860 80) scale(" + (0.5 + 0.5 * c).toFixed(3) + ") translate(-860 -80)");
      op(e.rotClarao, faixa(t, 7.0, 7.6));
      op(e.rotB, faixa(t, 9.2, 9.8));
    });
  })();

  /* ---------- 6. A hora da estrela: o narrador que escreve e a personagem quase sem voz ---------- */
  (function () {
    var W = 1600, H = 400, Y1 = 110, Y2 = 300;
    laco("cl-vozes", function (box) {
      var s = tela(box, W, H), e = { fim: 7.0 };
      e.f1 = el("rect", { x: 40, y: Y1 - 46, width: 1520, height: 92, rx: 46, fill: COR.lilas, stroke: COR.roxo, "stroke-width": 3 }, s);
      e.f2 = el("rect", { x: 40, y: Y2 - 26, width: 1520, height: 52, rx: 26, fill: COR.clara, stroke: COR.media, "stroke-width": 3 }, s);
      e.r1 = txt(s, 60, Y1 - 62, "Rodrigo S. M., o narrador: escreve, comenta, duvida", { "font-size": 26, fill: COR.titulo });
      e.r2 = txt(s, 60, Y2 + 62, "Macabéa, a personagem: quase não fala de si", { "font-size": 26, fill: COR.forte });
      /* a pena que escreve na faixa de cima, deixando perguntas */
      e.pena = el("g", {}, s);
      el("path", { d: "M0 0 L36 -36 L46 -26 L10 10 Z", fill: COR.titulo }, e.pena);
      el("path", { d: "M0 0 L-6 16 L10 10 Z", fill: COR.carvao }, e.pena);
      e.marcas = [];
      for (var i = 0; i < 7; i++) {
        var x = 200 + i * 190;
        var g = el("g", {}, s);
        el("path", { d: "M" + (x - 70) + " " + (Y1 + 8) + " q20 -14 40 0 t40 0 t40 0", stroke: COR.roxo, "stroke-width": 4, fill: "none", "stroke-linecap": "round" }, g);
        if (i % 2 === 0) txt(g, x + 46, Y1 + 18, "?", { "font-size": 40, fill: COR.forte });
        e.marcas.push(g);
      }
      /* a personagem: um ponto pequeno que anda na faixa de baixo */
      e.mac = el("circle", { cx: 200, cy: Y2, r: 10, fill: COR.forte }, s);
      /* as setas que descem: é ele quem conta a vida dela */
      e.setas = [];
      [420, 800, 1180].forEach(function (x) {
        var p = el("path", { d: "M" + x + " " + (Y1 + 50) + " V" + (Y2 - 34), stroke: COR.ambar, "stroke-width": 5, fill: "none", "stroke-linecap": "round" }, s);
        var h = el("path", { d: "M" + (x - 12) + " " + (Y2 - 46) + " L" + x + " " + (Y2 - 30) + " L" + (x + 12) + " " + (Y2 - 46), stroke: COR.ambar, "stroke-width": 5, fill: "none", "stroke-linecap": "round" }, s);
        e.setas.push([p, h]);
      });
      return e;
    }, function (e, t) {
      op(e.f1, faixa(t, 0, 0.5)); op(e.r1, faixa(t, 0.2, 0.7));
      op(e.f2, faixa(t, 0.4, 0.9)); op(e.r2, faixa(t, 0.6, 1.1));
      var a = faixa(t, 1.0, 5.2), px = 160 + a * 1300;
      op(e.pena, faixa(t, 0.9, 1.1) * (1 - faixa(t, 5.3, 5.8)));
      e.pena.setAttribute("transform", "translate(" + px.toFixed(1) + " " + (Y1 + 2) + ")");
      e.marcas.forEach(function (g, i) { op(g, px > 200 + i * 190 - 40 ? faixa(px, 200 + i * 190 - 40, 200 + i * 190 + 20) : 0); });
      e.mac.setAttribute("cx", (200 + faixa(t, 1.0, 5.2) * 520).toFixed(1));
      op(e.mac, faixa(t, 0.8, 1.2));
      e.setas.forEach(function (sh, i) { var b = faixa(t, 2.0 + i * 1.2, 2.6 + i * 1.2); traca(sh[0], b); op(sh[1], faixa(t, 2.5 + i * 1.2, 2.7 + i * 1.2)); });
    });
  })();

  /* ---------- 7. A tensão em Lygia: a curva que sobe pelas pistas e é cortada no clímax ---------- */
  (function () {
    var W = 1600, H = 440;
    laco("cl-tensao", function (box) {
      var pistas = lista(box, "data-pistas"), fim = box.getAttribute("data-fim") || "o clímax";
      var s = tela(box, W, H), e = { pts: [] };
      var n = pistas.length, X0 = 70, XC = 1180, Y0 = 380, YC = 70;
      function y(x) { var k = (x - X0) / (XC - X0); return Y0 - (Y0 - YC) * Math.pow(k, 1.6); }
      var d = "M" + X0 + " " + Y0;
      for (var x = X0 + 10; x <= XC; x += 10) d += " L" + x + " " + y(x).toFixed(1);
      el("line", { x1: X0, y1: Y0 + 6, x2: 1540, y2: Y0 + 6, stroke: COR.linha, "stroke-width": 3 }, s);
      e.eixo = txt(s, X0, Y0 + 44, "o conto avança", { "font-size": 22, fill: COR.cinza, "font-weight": "700" });
      e.eixoY = txt(s, X0, 40, "tensão", { "font-size": 24, fill: COR.cinza, "font-weight": "700" });
      e.curva = el("path", { d: d, stroke: COR.titulo, "stroke-width": 8, fill: "none", "stroke-linecap": "round" }, s);
      pistas.forEach(function (p, i) {
        var xi = X0 + (XC - X0 - 120) * (i + 1) / (n + 0.4), yi = y(xi), g = el("g", {}, s);
        el("circle", { cx: xi, cy: yi, r: 12, fill: COR.ambar, stroke: COR.branco, "stroke-width": 3 }, g);
        txt(g, xi - 14, yi - 22, p, { "text-anchor": "end", "font-size": 24, fill: COR.carvao, "font-weight": "700" });
        e.pts.push({ g: g, k: (xi - X0) / (XC - X0) });
      });
      e.pico = el("g", {}, s);
      el("circle", { cx: XC, cy: YC, r: 18, fill: COR.escura }, e.pico);
      txt(e.pico, XC - 24, YC - 30, fim, { "text-anchor": "end", "font-size": 26, fill: COR.escura });
      e.corte = el("line", { x1: XC + 30, y1: 30, x2: XC + 30, y2: Y0 + 6, stroke: COR.forte, "stroke-width": 5, "stroke-dasharray": "12 10" }, s);
      e.vazio = el("g", {}, s);
      txt(e.vazio, 1370, 190, "?", { "text-anchor": "middle", "font-size": 120, fill: COR.media });
      txt(e.vazio, 1370, 270, "o conto termina aqui:", { "text-anchor": "middle", "font-size": 24, fill: COR.forte });
      txt(e.vazio, 1370, 302, "o depois fica com o leitor", { "text-anchor": "middle", "font-size": 24, fill: COR.forte });
      e.fim = 1.0 + 3.6 + 2.4;
      return e;
    }, function (e, t) {
      op(e.eixo, faixa(t, 0, 0.5)); op(e.eixoY, faixa(t, 0, 0.5));
      var a = faixa(t, 0.6, 4.4);
      traca(e.curva, a);
      e.pts.forEach(function (p) { op(p.g, faixa(a, p.k - 0.02, p.k + 0.06)); });
      op(e.pico, faixa(t, 4.3, 4.8));
      op(e.corte, faixa(t, 5.0, 5.4));
      op(e.vazio, faixa(t, 5.6, 6.4));
    });
  })();

  /* ---------- 8. O insólito que se abre no cotidiano e a hesitação ---------- */
  (function () {
    var W = 1600, H = 460, DIAS = ["seg", "ter", "qua", "qui", "sex"];
    laco("cl-insolito", function (box) {
      var s = tela(box, W, H), e = { dias: [], fim: 8.6 };
      DIAS.forEach(function (d, i) {
        var x = 120 + i * 280, g = el("g", {}, s);
        el("rect", { x: x, y: 30, width: 220, height: 150, rx: 22, fill: COR.branco, stroke: COR.linha, "stroke-width": 4 }, g);
        txt(g, x + 110, 88, d, { "text-anchor": "middle", "font-size": 30, fill: COR.cinza });
        el("path", { d: "M" + (x + 50) + " 130 H" + (x + 170), stroke: COR.lilas2, "stroke-width": 10, "stroke-linecap": "round" }, g);
        e.dias.push(g);
      });
      /* a fenda na quinta */
      var fx = 120 + 3 * 280;
      e.fenda = el("g", {}, s);
      el("rect", { x: fx, y: 30, width: 220, height: 150, rx: 22, fill: COR.escura }, e.fenda);
      el("path", { d: "M" + (fx + 100) + " 40 L" + (fx + 125) + " 80 L" + (fx + 95) + " 110 L" + (fx + 120) + " 170", stroke: COR.creme, "stroke-width": 5, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, e.fenda);
      txt(e.fenda, fx + 165, 130, "?", { "text-anchor": "middle", "font-size": 64, fill: COR.creme });
      e.rotF = txt(s, fx + 110, 222, "o que não deveria acontecer", { "text-anchor": "middle", "font-size": 24, fill: COR.forte });
      /* o pêndulo da hesitação */
      e.pivo = { x: 800, y: 250 };
      e.prato1 = el("g", {}, s);
      el("rect", { x: 250, y: 360, width: 360, height: 70, rx: 35, fill: COR.lilas, stroke: COR.roxo, "stroke-width": 3 }, e.prato1);
      txt(e.prato1, 430, 404, "explicação natural?", { "text-anchor": "middle", "font-size": 26, fill: COR.titulo });
      e.prato2 = el("g", {}, s);
      el("rect", { x: 990, y: 360, width: 360, height: 70, rx: 35, fill: COR.clara, stroke: COR.forte, "stroke-width": 3 }, e.prato2);
      txt(e.prato2, 1170, 404, "sobrenatural?", { "text-anchor": "middle", "font-size": 26, fill: COR.forte });
      e.haste = el("g", {}, s);
      el("line", { x1: 800, y1: 250, x2: 800, y2: 400, stroke: COR.carvao, "stroke-width": 6, "stroke-linecap": "round" }, e.haste);
      el("circle", { cx: 800, cy: 410, r: 22, fill: COR.ambar, stroke: COR.ambarEsc, "stroke-width": 3 }, e.haste);
      e.pino = el("circle", { cx: 800, cy: 250, r: 9, fill: COR.carvao }, s);
      e.rotH = txt(s, 800, 458, "hesitação: o conto não decide", { "text-anchor": "middle", "font-size": 26, fill: COR.escura });
      return e;
    }, function (e, t) {
      e.dias.forEach(function (g, i) { op(g, faixa(t, i * 0.35, i * 0.35 + 0.4)); });
      var f = faixa(t, 2.2, 2.9);
      op(e.fenda, f);
      op(e.rotF, faixa(t, 2.7, 3.2));
      var h = faixa(t, 3.4, 3.8);
      op(e.prato1, h); op(e.prato2, h); op(e.haste, h); op(e.pino, h);
      /* o pêndulo vai e volta, sem parar num lado: termina no meio */
      var tt = Math.max(0, t - 3.8), amp = 38 * Math.max(0, 1 - tt / 4.2);
      var ang = t >= 8.0 ? 0 : amp * Math.sin(tt * 2.6);
      e.haste.setAttribute("transform", "rotate(" + ang.toFixed(2) + " 800 250)");
      op(e.rotH, faixa(t, 7.6, 8.4));
    });
  })();

  /* ---------- 9. A caçada: o homem que olha a tapeçaria e acaba dentro dela ---------- */
  (function () {
    var W = 1600, H = 460;
    function arvore(g, x, y, k) {
      el("rect", { x: x - 6 * k, y: y, width: 12 * k, height: 60 * k, fill: "#2F6B4F" }, g);
      el("circle", { cx: x, cy: y - 10 * k, r: 40 * k, fill: "#5E9C76" }, g);
    }
    function pessoa(g, x, y, cor, k) {
      el("circle", { cx: x, cy: y, r: 20 * k, fill: cor }, g);
      el("path", { d: "M" + (x - 30 * k) + " " + (y + 72 * k) + " Q" + x + " " + (y + 8 * k) + " " + (x + 30 * k) + " " + (y + 72 * k) + " Z", fill: cor }, g);
    }
    laco("cl-caca", function (box) {
      var s = tela(box, W, H), e = { fim: 8.4 };
      /* a tapeçaria: moldura, bosque, caçador e moita */
      e.tap = el("g", {}, s);
      e.moldura = el("rect", { x: 160, y: 60, width: 760, height: 340, rx: 18, fill: "#EEF3E6", stroke: COR.ambarEsc, "stroke-width": 8 }, e.tap);
      arvore(e.tap, 300, 170, 1.2); arvore(e.tap, 560, 150, 1.0); arvore(e.tap, 820, 180, 1.1);
      /* caçador à esquerda, de arco */
      pessoa(e.tap, 250, 250, COR.cinza, 1);
      el("path", { d: "M282 232 Q312 272 282 312", stroke: COR.ambarEsc, "stroke-width": 5, fill: "none" }, e.tap);
      /* a moita à direita */
      e.moita = el("path", { d: "M690 360 q20 -60 60 -40 q20 -50 60 -10 q40 -10 40 50 Z", fill: "#4E8A64" }, e.tap);
      e.rotTap = txt(s, 540, 40, "a tapeçaria: um caçador aponta para uma moita", { "text-anchor": "middle", "font-size": 24, fill: COR.cinza, "font-weight": "700" });
      /* o homem: primeiro fora, olhando; depois dentro, na moita */
      e.homem = el("g", {}, s);
      pessoa(e.homem, 0, 0, COR.titulo, 1.1);
      e.olhar = el("path", { d: "M1120 230 H960", stroke: COR.roxo, "stroke-width": 4, "stroke-dasharray": "6 10", fill: "none" }, s);
      e.balao = el("g", {}, s);
      el("rect", { x: 1060, y: 70, width: 260, height: 64, rx: 32, fill: COR.lilas, stroke: COR.roxo, "stroke-width": 3 }, e.balao);
      e.rotPapel = txt(e.balao, 1190, 112, "o caçador?", { "text-anchor": "middle", "font-size": 30, fill: COR.titulo });
      /* a seta */
      e.seta = el("g", {}, s);
      el("line", { x1: 0, y1: 0, x2: 70, y2: 0, stroke: COR.escura, "stroke-width": 6, "stroke-linecap": "round" }, e.seta);
      el("path", { d: "M70 -12 L92 0 L70 12 Z", fill: COR.escura }, e.seta);
      e.resp = el("g", {}, s);
      el("rect", { x: 1060, y: 70, width: 260, height: 64, rx: 32, fill: COR.clara, stroke: COR.forte, "stroke-width": 3 }, e.resp);
      txt(e.resp, 1190, 112, "a caça", { "text-anchor": "middle", "font-size": 32, fill: COR.forte });
      e.rotFim = txt(s, 1370, 330, "o conto não explica como", { "text-anchor": "middle", "font-size": 26, fill: COR.forte });
      return e;
    }, function (e, t) {
      op(e.tap, faixa(t, 0, 0.6)); op(e.rotTap, faixa(t, 0.3, 0.9));
      /* o homem: de fora (x 1180) para dentro (na moita, x 770) */
      var dentro = faixa(t, 3.0, 4.6);
      var hx = mix(1180, 770, dentro), hy = mix(210, 270, dentro), k = mix(1, 0.7, dentro);
      e.homem.setAttribute("transform", "translate(" + hx.toFixed(1) + " " + hy.toFixed(1) + ") scale(" + k.toFixed(3) + ")");
      op(e.homem, faixa(t, 0.6, 1.1));
      op(e.olhar, faixa(t, 1.0, 1.5) * (1 - faixa(t, 2.6, 3.0)));
      op(e.balao, faixa(t, 1.6, 2.1) * (1 - faixa(t, 6.4, 6.8)));
      /* a tapeçaria "se alastra": a moldura engrossa e some, como se o homem entrasse */
      e.moldura.setAttribute("stroke-opacity", (1 - 0.8 * dentro).toFixed(3));
      /* a seta voa do arco até a moita */
      var v = faixa(t, 5.0, 6.2);
      op(e.seta, t > 4.9 ? 1 : 0);
      e.seta.setAttribute("transform", "translate(" + mix(300, 690, v).toFixed(1) + " " + mix(272, 300, v).toFixed(1) + ")");
      op(e.resp, faixa(t, 6.6, 7.2));
      op(e.rotFim, faixa(t, 7.4, 8.0));
    });
  })();
})();
