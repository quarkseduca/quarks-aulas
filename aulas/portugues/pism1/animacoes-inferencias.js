/* Animações do Português do PISM I: Inferências e implícitos (Partes 1 a 4).
   Em Português, a "figura que se move" é a própria leitura: a pista que acende, a alternativa que sai da moldura
   do texto, o pressuposto que continua aceso quando a frase vira negação, a ideia principal que se abre sobre as
   secundárias, a chuva lá fora enquanto alguém elogia o dia, a expectativa que sobe e quebra, a imagem que desmente
   o cartaz, a folha do último quadro da tirinha.
   Regra: só se movem na tela aberta e depois que a figura aparece; ao sair da tela, o motor chama zera.
   Cada figura toca uma vez e fica parada no quadro final (nada de piscar em laço).
   Com prefers-reduced-motion, cada figura aparece direto no quadro final.
   Prefixo inf- em todos os nomes (o lt-marca e o fg-chuva do Português do IF foram copiados para cá com o prefixo novo).
   - inf-marca: anima um trecho de HTML já escrito na tela. Os elementos data-marca="1", "2"... acendem em ordem
       (marca-texto rosa, como quem grifa a pista no texto); depois aparecem, um a um, os data-surge (a conclusão).
   - inf-cena: linha do tempo de um trecho de HTML (o texto fica no HTML, do tamanho certo). Cada elemento diz quando age:
       data-surge-t="s" aparece; data-marca-t="s" acende em rosa; data-risca-t="s" é riscado e perde a cor;
       data-move-t="s" com data-dx/data-dy (px) desliza para fora ou para dentro; data-alt="s:px,s:px" cresce de altura
       (a chave do pressuposto que vai cobrindo as frases). Serve à alternativa que sai da moldura do texto (Parte 1),
       ao "voltou a" que resiste à negação e ao ponto comum de dois textos (Parte 2) e às duas legendas da mesma foto (Parte 4).
   - inf-guarda: a ideia principal se abre como um guarda-chuva sobre as três secundárias (a biblioteca do bairro).
   - inf-chuva: a janela com o temporal lá fora e o balão "Que belo dia para esquecer o guarda-chuva!"; depois
       o carimbo "= o contrário" (cópia do fg-chuva do IF, com a frase da apostila do PISM I).
   - inf-expectativa: a linha da expectativa sobe com o elogio ("Parabéns... pela pontualidade") e quebra no fato
       ("chegou 7h55"): a quebra é o humor, e a crítica vem com ela.
   - inf-preserva: o cartaz "Área de preservação ambiental" e, atrás dele, os tocos das árvores cortadas surgindo;
       a imagem desmente o texto (contradição, ironia e crítica).
   - inf-tira: a tirinha do plano de estudos: os quadros entram em ordem e, no último, a folha se enche de "amanhã",
       um dia por vez; a mãe fica de boca aberta (a virada está na imagem, não na fala). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#E8408A", forte: "#CC2A72", escura: "#4A0F2B", clara: "#FFE8F1", media: "#F7B8D2",
              roxo: "#6551D1", titulo: "#3F2FA0", lilas: "#F1EEFD", lilas2: "#E4DEFA", linha: "#BFB6E6",
              amarelo: "#FFD10C", carvao: "#292B2C", cinza: "#5E5A70", erro: "#C2384F", verde: "#1F9D62",
              agua: "#4BA3C7", nuvem: "#8C88A3", terra: "#B98B5E", tronco: "#8A5A35", folha: "#3E9B5B", branco: "#FFFFFF" };

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": "800", "font-size": "28", fill: COR.titulo, "text-anchor": "middle" }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function reduz() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function suave(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function faixa(t, a, b) { return suave((t - a) / (b - a)); }
  function tela(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE, "aria-hidden": "true" }, box);
  }

  /* Fábrica: monta(box) devolve o estado; desenha(estado, t em segundos); fimDe(estado) = instante mostrado parado.
     O quadro final aparece em inicia e em zera (a tela fechada mostra a figura pronta). */
  function registra(nome, monta, desenha, fimDe) {
    window.QuarksAnimacoes[nome] = {
      inicia: function (box) { var e = box._estado = monta(box); desenha(e, fimDe(e)); },
      zera: function (box) { var e = box._estado = monta(box); desenha(e, fimDe(e)); },
      roda: function (box) {
        var e = box._estado = monta(box);
        var fim = fimDe(e);
        if (reduz()) { desenha(e, fim); return; }
        desenha(e, 0);
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var t = (agora - t0) / 1000;
          desenha(e, Math.min(t, fim));
          if (t < fim) requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      }
    };
  }

  /* ---------- inf-marca: pistas que acendem (cópia do lt-marca do IF) ---------- */
  (function () {
    var PASSO = 1.1;
    function monta(box) {
      var marcas = [].slice.call(box.querySelectorAll("[data-marca]"));
      var surgem = [].slice.call(box.querySelectorAll("[data-surge]"));
      var n = 0;
      marcas.forEach(function (m) {
        n = Math.max(n, +m.getAttribute("data-marca"));
        m.style.borderRadius = "8px";
        m.style.padding = "0 4px";
        m.style.transition = "none";
        m.style.webkitBoxDecorationBreak = "clone";
        m.style.boxDecorationBreak = "clone";
      });
      surgem.forEach(function (s) { s.style.transition = "none"; });
      return { marcas: marcas, surgem: surgem, n: n };
    }
    function desenha(e, t) {
      e.marcas.forEach(function (m) {
        var k = +m.getAttribute("data-marca");
        var a = faixa(t, (k - 1) * PASSO, (k - 1) * PASSO + 0.6);
        m.style.backgroundColor = "rgba(247,184,210," + (0.95 * a).toFixed(3) + ")";
        m.style.boxShadow = a > 0 ? "0 3px 0 0 rgba(204,42,114," + (0.9 * a).toFixed(3) + ")" : "none";
      });
      var t1 = e.n * PASSO + 0.2;
      e.surgem.forEach(function (s, i) {
        var a = faixa(t, t1 + i * 0.7, t1 + i * 0.7 + 0.7);
        s.style.opacity = a.toFixed(3);
        s.style.transform = "translateY(" + (12 * (1 - a)).toFixed(1) + "px)";
      });
    }
    registra("inf-marca", monta, desenha, function (e) { return e.n * PASSO + 0.2 + e.surgem.length * 0.7 + 0.8; });
  })();

  /* ---------- inf-cena: linha do tempo de um trecho de HTML ---------- */
  (function () {
    function num(x) { return parseFloat(x) || 0; }
    function monta(box) {
      var itens = [], fim = 0;
      [].slice.call(box.querySelectorAll("[data-surge-t],[data-marca-t],[data-risca-t],[data-move-t],[data-alt]")).forEach(function (n) {
        var it = { n: n };
        if (n.hasAttribute("data-surge-t")) { it.s = num(n.getAttribute("data-surge-t")); fim = Math.max(fim, it.s + 0.6); }
        if (n.hasAttribute("data-marca-t")) {
          it.k = num(n.getAttribute("data-marca-t")); fim = Math.max(fim, it.k + 0.5);
          n.style.borderRadius = "8px"; n.style.padding = n.style.padding || "0 4px";
          n.style.webkitBoxDecorationBreak = "clone"; n.style.boxDecorationBreak = "clone";
        }
        if (n.hasAttribute("data-risca-t")) { it.r = num(n.getAttribute("data-risca-t")); fim = Math.max(fim, it.r + 0.5); }
        if (n.hasAttribute("data-move-t")) {
          it.m = num(n.getAttribute("data-move-t")); it.dx = num(n.getAttribute("data-dx")); it.dy = num(n.getAttribute("data-dy"));
          fim = Math.max(fim, it.m + 0.9);
        }
        if (n.hasAttribute("data-alt")) {
          it.alt = n.getAttribute("data-alt").split(",").map(function (p) { var q = p.split(":"); return [num(q[0]), num(q[1])]; });
          it.alt.forEach(function (q) { fim = Math.max(fim, q[0] + 0.6); });
        }
        n.style.transition = "none";
        itens.push(it);
      });
      return { itens: itens, fim: fim + 0.4 };
    }
    function desenha(e, t) {
      e.itens.forEach(function (it) {
        var n = it.n, op = 1, tx = 0, ty = 0;
        if (it.s !== undefined) { var a = faixa(t, it.s, it.s + 0.6); op *= a; ty += 12 * (1 - a); }
        if (it.m !== undefined) { var m = faixa(t, it.m, it.m + 0.9); tx += it.dx * m; ty += it.dy * m; }
        if (it.k !== undefined) {
          var k = faixa(t, it.k, it.k + 0.5);
          n.style.backgroundColor = "rgba(247,184,210," + (0.95 * k).toFixed(3) + ")";
          n.style.boxShadow = k > 0 ? "0 3px 0 0 rgba(204,42,114," + (0.9 * k).toFixed(3) + ")" : "none";
        }
        if (it.r !== undefined) {
          var r = faixa(t, it.r, it.r + 0.5);
          n.style.textDecoration = r > 0.3 ? "line-through" : "none";
          n.style.textDecorationColor = COR.erro;
          n.style.textDecorationThickness = "3px";
          op *= 1 - 0.35 * r;
        }
        if (it.alt) {
          var h = 0, prev = 0;
          it.alt.forEach(function (q) { var b = faixa(t, q[0], q[0] + 0.6); h = prev + (q[1] - prev) * b; if (b >= 1) prev = q[1]; else prev = h; });
          n.style.height = h.toFixed(1) + "px";
          n.style.opacity = h > 2 ? "1" : "0";
        }
        if (it.s !== undefined || it.r !== undefined) n.style.opacity = op.toFixed(3);
        if (it.s !== undefined || it.m !== undefined) n.style.transform = "translate(" + tx.toFixed(1) + "px," + ty.toFixed(1) + "px)";
      });
    }
    registra("inf-cena", monta, desenha, function (e) { return e.fim; });
  })();

  /* ---------- inf-guarda: a ideia principal cobre as secundárias ---------- */
  (function () {
    var W = 1600, H = 470;
    var SEC = [["Estudantes sem internet", "fazem pesquisas."], ["Idosos vão às", "oficinas de leitura."], ["Aos sábados, crianças", "ouvem histórias."]];
    function monta(box) {
      var s = tela(box, W, H), cards = [];
      SEC.forEach(function (c, i) {
        var g = el("g", {}, s), x = 140 + i * 460;
        el("rect", { x: x, y: 300, width: 400, height: 120, rx: 22, fill: COR.branco, stroke: COR.linha, "stroke-width": 3 }, g);
        txt(g, x + 200, 350, c[0], { "font-size": "28", "font-weight": "700", fill: COR.carvao });
        txt(g, x + 200, 390, c[1], { "font-size": "28", "font-weight": "700", fill: COR.carvao });
        cards.push(g);
      });
      var rotSec = txt(s, 800, 462, "ideias secundárias: exemplos, dados, explicações", { "font-size": "26", fill: COR.cinza, "font-weight": "700" });
      /* o guarda-chuva: copa em arco, cabo até o chão das secundárias */
      var copa = el("g", {}, s);
      el("path", { d: "M120 250 Q800 -40 1480 250 Q1366 214 1253 250 Q1140 214 1027 250 Q913 214 800 250 Q687 214 573 250 Q460 214 347 250 Q233 214 120 250 Z",
        fill: COR.clara, stroke: COR.forte, "stroke-width": 5, "stroke-linejoin": "round" }, copa);
      var cabo = el("line", { x1: 800, y1: 236, x2: 800, y2: 292, stroke: COR.forte, "stroke-width": 6, "stroke-linecap": "round" }, s);
      var princ = el("g", {}, s);
      txt(princ, 800, 168, "A biblioteca do bairro é mais", { "font-size": "34", fill: COR.titulo });
      txt(princ, 800, 210, "do que um depósito de livros.", { "font-size": "34", fill: COR.titulo });
      var rotP = txt(s, 800, 40, "ideia principal: o que o texto diz sobre o tema", { "font-size": "26", fill: COR.forte });
      return { cards: cards, copa: copa, cabo: cabo, princ: princ, rotP: rotP, rotSec: rotSec };
    }
    function desenha(e, t) {
      e.cards.forEach(function (g, i) {
        var a = faixa(t, 0.2 + i * 0.6, 0.8 + i * 0.6);
        g.setAttribute("opacity", a.toFixed(3));
        g.setAttribute("transform", "translate(0 " + (-30 * (1 - a)).toFixed(1) + ")");
      });
      e.rotSec.setAttribute("opacity", faixa(t, 2.0, 2.5).toFixed(3));
      var c = faixa(t, 2.7, 3.7);
      e.copa.setAttribute("transform", "translate(800 250) scale(" + Math.max(0.001, c).toFixed(3) + " " + Math.max(0.001, 0.3 + 0.7 * c).toFixed(3) + ") translate(-800 -250)");
      e.copa.setAttribute("opacity", c > 0 ? "1" : "0");
      e.cabo.setAttribute("opacity", faixa(t, 2.5, 2.8).toFixed(3));
      e.princ.setAttribute("opacity", faixa(t, 3.7, 4.3).toFixed(3));
      e.rotP.setAttribute("opacity", faixa(t, 4.4, 4.9).toFixed(3));
    }
    registra("inf-guarda", monta, desenha, function () { return 5.2; });
  })();

  /* ---------- inf-chuva: o temporal e o "belo dia" (cópia do fg-chuva do IF) ---------- */
  (function () {
    function monta(box) {
      var s = tela(box, 900, 520);
      el("rect", { x: 40, y: 40, width: 420, height: 440, rx: 22, fill: "#E7E3F4", stroke: COR.titulo, "stroke-width": "8" }, s);
      el("rect", { x: 48, y: 48, width: 404, height: 424, rx: 16, fill: "#CFCBE0" }, s);
      var nuvens = el("g", {}, s);
      [[150, 120, 70], [260, 100, 85], [360, 135, 65]].forEach(function (n) {
        el("circle", { cx: n[0], cy: n[1], r: n[2], fill: COR.nuvem }, nuvens);
      });
      var raio = el("path", { d: "M270 170 L240 250 L275 250 L250 330", stroke: COR.amarelo, "stroke-width": "10", fill: "none", "stroke-linejoin": "round", opacity: 0 }, s);
      var gotas = el("g", { stroke: COR.agua, "stroke-width": "5", "stroke-linecap": "round" }, s);
      var lista = [];
      for (var i = 0; i < 22; i++) {
        lista.push({ x: 70 + (i * 53) % 370, y0: 190 + (i * 37) % 260, l: el("line", { x1: 0, y1: 0, x2: -8, y2: 26 }, gotas) });
      }
      el("line", { x1: 250, y1: 44, x2: 250, y2: 476, stroke: COR.titulo, "stroke-width": "8" }, s);
      el("line", { x1: 44, y1: 260, x2: 456, y2: 260, stroke: COR.titulo, "stroke-width": "8" }, s);
      var balao = el("g", { opacity: 0 }, s);
      el("rect", { x: 490, y: 70, width: 400, height: 190, rx: 36, fill: COR.branco, stroke: COR.forte, "stroke-width": "5" }, balao);
      el("path", { d: "M560 258 L540 320 L610 258 Z", fill: COR.branco, stroke: COR.forte, "stroke-width": "5", "stroke-linejoin": "round" }, balao);
      el("rect", { x: 556, y: 252, width: 60, height: 12, fill: COR.branco }, balao);
      txt(balao, 690, 128, "Que belo dia", { "font-size": "38" });
      txt(balao, 690, 174, "para esquecer", { "font-size": "34", "font-weight": "700", fill: COR.carvao });
      txt(balao, 690, 218, "o guarda-chuva!", { "font-size": "34", "font-weight": "700", fill: COR.carvao });
      var carimbo = el("g", { opacity: 0 }, s);
      el("rect", { x: 560, y: 360, width: 270, height: 74, rx: 16, fill: COR.clara, stroke: COR.forte, "stroke-width": "4" }, carimbo);
      txt(carimbo, 695, 410, "= o contrário", { "font-size": "36", fill: COR.forte });
      return { gotas: lista, raio: raio, balao: balao, carimbo: carimbo };
    }
    function desenha(e, t) {
      var chuva = faixa(t, 0, 0.6), tc = Math.min(t, 5.6);
      e.gotas.forEach(function (g, i) {
        var y = 60 + ((g.y0 + tc * 260 + i * 11) % 380);
        g.l.setAttribute("transform", "translate(" + g.x + "," + y.toFixed(1) + ")");
        g.l.setAttribute("opacity", (0.9 * chuva).toFixed(3));
      });
      e.raio.setAttribute("opacity", faixa(t, 1.2, 1.7).toFixed(3));
      e.balao.setAttribute("opacity", faixa(t, 2.0, 2.6).toFixed(3));
      e.carimbo.setAttribute("opacity", faixa(t, 4.2, 4.8).toFixed(3));
    }
    registra("inf-chuva", monta, desenha, function () { return 5.6; });
  })();

  /* ---------- inf-expectativa: a linha sobe com o elogio e quebra no fato ---------- */
  (function () {
    var W = 1180, H = 470;
    function monta(box) {
      var s = tela(box, W, H);
      el("line", { x1: 40, y1: 400, x2: 1140, y2: 400, stroke: COR.linha, "stroke-width": 3 }, s);
      txt(s, 50, 445, "o que o leitor espera", { "font-size": "24", fill: COR.cinza, "font-weight": "700", "text-anchor": "start" });
      var sobe = el("path", { d: "M60 380 L300 300 L560 170", fill: "none", stroke: COR.roxo, "stroke-width": 8, "stroke-linecap": "round", "stroke-linejoin": "round" }, s);
      var cai = el("path", { d: "M560 170 L640 150 L620 210 L700 190 L760 390", fill: "none", stroke: COR.forte, "stroke-width": 8, "stroke-linecap": "round", "stroke-linejoin": "round" }, s);
      var p1 = txt(s, 170, 262, "“Parabéns à linha 207", { "font-size": "28", fill: COR.titulo });
      var p2 = txt(s, 430, 135, "pela pontualidade:", { "font-size": "28", fill: COR.titulo });
      var p3 = el("g", {}, s);
      el("rect", { x: 780, y: 250, width: 380, height: 120, rx: 20, fill: COR.clara, stroke: COR.forte, "stroke-width": 4 }, p3);
      txt(p3, 970, 300, "o horário marcava 7h10,", { "font-size": "28", fill: COR.carvao, "font-weight": "700" });
      txt(p3, 970, 344, "o ônibus chegou 7h55.”", { "font-size": "28", fill: COR.forte });
      var rot = txt(s, 900, 60, "quebra de expectativa: humor com crítica", { "font-size": "28", fill: COR.forte });
      return { sobe: sobe, cai: cai, p1: p1, p2: p2, p3: p3, rot: rot };
    }
    function traco(p, a, total) {
      p.setAttribute("stroke-dasharray", total + " " + total);
      p.setAttribute("stroke-dashoffset", (total * (1 - a)).toFixed(1));
      p.setAttribute("opacity", a > 0.01 ? "1" : "0");
    }
    function desenha(e, t) {
      traco(e.sobe, faixa(t, 0.2, 2.4), 560);
      e.p1.setAttribute("opacity", faixa(t, 0.4, 0.9).toFixed(3));
      e.p2.setAttribute("opacity", faixa(t, 1.6, 2.1).toFixed(3));
      traco(e.cai, faixa(t, 2.9, 3.6), 520);
      e.p3.setAttribute("opacity", faixa(t, 3.4, 3.9).toFixed(3));
      e.rot.setAttribute("opacity", faixa(t, 4.4, 4.9).toFixed(3));
    }
    registra("inf-expectativa", monta, desenha, function () { return 5.2; });
  })();

  /* ---------- inf-preserva: o cartaz e os tocos atrás dele ---------- */
  (function () {
    var W = 960, H = 560;
    var TOCOS = [[110, 0.9], [250, 1.1], [600, 1.0], [740, 1.2], [870, 0.85], [420, 0.8]];
    function monta(box) {
      var s = tela(box, W, H);
      el("rect", { x: 0, y: 0, width: W, height: 380, rx: 26, fill: "#EEF3EA" }, s);
      el("rect", { x: 0, y: 360, width: W, height: 200, rx: 26, fill: "#D9C6A5" }, s);
      el("rect", { x: 0, y: 360, width: W, height: 30, fill: "#D9C6A5" }, s);
      /* as árvores que existiam: copas que somem quando os tocos aparecem */
      var copas = [], tocos = [];
      TOCOS.forEach(function (c, i) {
        var x = c[0], k = c[1];
        var g = el("g", {}, s);
        el("rect", { x: x - 12 * k, y: 380 - 170 * k, width: 24 * k, height: 170 * k, fill: COR.tronco }, g);
        el("circle", { cx: x, cy: 380 - 190 * k, r: 70 * k, fill: COR.folha }, g);
        copas.push(g);
        var tg = el("g", {}, s);
        el("rect", { x: x - 18 * k, y: 380 - 46 * k, width: 36 * k, height: 46 * k, fill: COR.tronco }, tg);
        el("ellipse", { cx: x, cy: 380 - 46 * k, rx: 18 * k, ry: 7 * k, fill: "#D7A878" }, tg);
        tocos.push(tg);
      });
      /* o cartaz, na frente */
      var cartaz = el("g", {}, s);
      el("rect", { x: 330, y: 250, width: 16, height: 220, fill: "#6E4A2B" }, cartaz);
      el("rect", { x: 614, y: 250, width: 16, height: 220, fill: "#6E4A2B" }, cartaz);
      el("rect", { x: 240, y: 100, width: 480, height: 170, rx: 18, fill: COR.branco, stroke: COR.verde, "stroke-width": 7 }, cartaz);
      txt(cartaz, 480, 168, "ÁREA DE PRESERVAÇÃO", { "font-size": "34", fill: COR.verde });
      txt(cartaz, 480, 218, "AMBIENTAL", { "font-size": "34", fill: COR.verde });
      var carimbo = el("g", {}, s);
      el("rect", { x: 230, y: 470, width: 500, height: 70, rx: 18, fill: COR.clara, stroke: COR.forte, "stroke-width": 4 }, carimbo);
      txt(carimbo, 480, 516, "a imagem desmente o cartaz", { "font-size": "30", fill: COR.forte });
      return { cartaz: cartaz, copas: copas, tocos: tocos, carimbo: carimbo };
    }
    function desenha(e, t) {
      e.cartaz.setAttribute("opacity", faixa(t, 0, 0.6).toFixed(3));
      e.copas.forEach(function (g, i) {
        var a = faixa(t, 1.0 + i * 0.35, 1.5 + i * 0.35);
        g.setAttribute("opacity", (1 - a).toFixed(3));
        e.tocos[i].setAttribute("opacity", a.toFixed(3));
      });
      e.carimbo.setAttribute("opacity", faixa(t, 3.8, 4.4).toFixed(3));
    }
    registra("inf-preserva", monta, desenha, function () { return 4.8; });
  })();

  /* ---------- inf-tira: a tirinha do plano de estudos ---------- */
  (function () {
    /* desenhada em 1600 x 580 para caber em 1220 px de largura (escala 0,76): letras de 29 e 30, que viram 22 e 23 px na tela */
    var W = 1600, H = 580;
    var DIAS = ["SEG", "TER", "QUA", "QUI", "SEX", "SÁB", "DOM"];
    function boneco(g, x, y, mae) {
      /* boneco de traço: cabeça em y, corpo até y+230 */
      el("circle", { cx: x, cy: y, r: 40, fill: COR.branco, stroke: COR.carvao, "stroke-width": 5 }, g);
      if (mae) el("circle", { cx: x, cy: y - 48, r: 20, fill: COR.carvao }, g);
      else [-24, -12, 0, 12, 24].forEach(function (d) { el("line", { x1: x + d, y1: y - 40, x2: x + d * 1.2, y2: y - 72, stroke: COR.carvao, "stroke-width": 5, "stroke-linecap": "round" }, g); });
      el("line", { x1: x, y1: y + 40, x2: x, y2: y + 150, stroke: COR.carvao, "stroke-width": 5 }, g);
      el("line", { x1: x, y1: y + 150, x2: x - 40, y2: y + 230, stroke: COR.carvao, "stroke-width": 5 }, g);
      el("line", { x1: x, y1: y + 150, x2: x + 40, y2: y + 230, stroke: COR.carvao, "stroke-width": 5 }, g);
      el("circle", { cx: x - 14, cy: y - 6, r: 4, fill: COR.carvao }, g);
      el("circle", { cx: x + 14, cy: y - 6, r: 4, fill: COR.carvao }, g);
    }
    function boca(g, x, y) { return el("path", { d: "M" + (x - 16) + " " + (y + 14) + " Q" + x + " " + (y + 30) + " " + (x + 16) + " " + (y + 14), fill: "none", stroke: COR.carvao, "stroke-width": 4, "stroke-linecap": "round" }, g); }
    function balao(g, x, y, w, linhas, bx) {
      var h = 30 + linhas.length * 38;
      el("rect", { x: x, y: y, width: w, height: h, rx: 26, fill: COR.branco, stroke: COR.carvao, "stroke-width": 4 }, g);
      el("path", { d: "M" + (bx - 16) + " " + (y + h - 2) + " L" + bx + " " + (y + h + 24) + " L" + (bx + 16) + " " + (y + h - 2) + " Z", fill: COR.branco, stroke: COR.carvao, "stroke-width": 4, "stroke-linejoin": "round" }, g);
      el("rect", { x: bx - 14, y: y + h - 6, width: 28, height: 8, fill: COR.branco }, g);
      linhas.forEach(function (l, i) { txt(g, x + w / 2, y + 44 + i * 38, l, { "font-size": "30", "font-weight": "700", fill: COR.carvao }); });
    }
    function monta(box) {
      var s = tela(box, W, H), q = [];
      var X = [0, 380, 760], L = [360, 360, 840];
      X.forEach(function (x, i) {
        var g = el("g", {}, s);
        el("rect", { x: x + 3, y: 3, width: L[i] - 6, height: H - 6, rx: 10, fill: COR.lilas, stroke: COR.carvao, "stroke-width": 5 }, g);
        q.push(g);
      });
      /* quadro 1: o filho promete */
      boneco(q[0], 100, 342, false); boca(q[0], 100, 342);
      boneco(q[0], 270, 342, true); boca(q[0], 270, 342);
      balao(q[0], 12, 14, 336, ["Mãe, pode ficar", "tranquila: já fiz", "meu plano de", "estudos para", "o PISM!"], 100);
      /* quadro 2: a mãe quer ver */
      boneco(q[1], 470, 342, false); boca(q[1], 470, 342);
      boneco(q[1], 650, 342, true); boca(q[1], 650, 342);
      balao(q[1], 392, 80, 336, ["Que orgulho, filho!", "Posso ver?"], 650);
      /* quadro 3: a folha */
      var folha = el("g", {}, q[2]);
      el("rect", { x: 780, y: 16, width: 800, height: 236, rx: 8, fill: COR.branco, stroke: COR.carvao, "stroke-width": 4 }, folha);
      txt(folha, 1180, 54, "PLANO DE ESTUDOS", { "font-size": "30", fill: COR.carvao });
      var dias = [], cw = 800 / 7;
      DIAS.forEach(function (d, i) {
        var x = 780 + i * cw;
        el("rect", { x: x, y: 70, width: cw, height: 46, fill: COR.lilas2, stroke: COR.carvao, "stroke-width": 2 }, folha);
        el("rect", { x: x, y: 116, width: cw, height: 136, fill: "none", stroke: COR.carvao, "stroke-width": 2 }, folha);
        txt(folha, x + cw / 2, 103, d, { "font-size": "29", fill: COR.carvao });
        dias.push(txt(folha, x + cw / 2, 194, "amanhã", { "font-size": "29", "font-weight": "600", fill: COR.forte }));
      });
      /* os dois bonecos do quadro 3 vão em escala 0,78 (x e y abaixo são de antes da escala) */
      var filho3 = el("g", { transform: "translate(0 80) scale(0.78)" }, q[2]);
      boneco(filho3, 1103, 360, false); boca(filho3, 1103, 360);
      el("line", { x1: 1103, y1: 450, x2: 1180, y2: 330, stroke: COR.carvao, "stroke-width": 5, "stroke-linecap": "round" }, filho3);
      var mae3 = el("g", { transform: "translate(0 80) scale(0.78)" }, q[2]);
      boneco(mae3, 1949, 360, true);
      var sorri = boca(mae3, 1949, 360);
      var espanto = el("ellipse", { cx: 1949, cy: 384, rx: 9, ry: 13, fill: "none", stroke: COR.carvao, "stroke-width": 4 }, mae3);
      return { q: q, dias: dias, sorri: sorri, espanto: espanto };
    }
    function desenha(e, t) {
      e.q.forEach(function (g, i) { g.setAttribute("opacity", faixa(t, i * 1.3, i * 1.3 + 0.6).toFixed(3)); });
      e.dias.forEach(function (d, i) { d.setAttribute("opacity", faixa(t, 3.2 + i * 0.4, 3.5 + i * 0.4).toFixed(3)); });
      var b = faixa(t, 6.2, 6.5);
      e.sorri.setAttribute("opacity", (1 - b).toFixed(3));
      e.espanto.setAttribute("opacity", b.toFixed(3));
    }
    registra("inf-tira", monta, desenha, function () { return 6.8; });
  })();
})();
