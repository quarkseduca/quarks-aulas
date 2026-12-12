/* Animações de Português do IF: Norma-padrão no texto (5.2 Ortografia, 5.3 Pontuação e 5.4 Concordância).
   Em Português, a "figura que se move" mostra a regra acontecendo no próprio texto: a letra que passa de uma palavra
   para a família inteira, a vírgula que cai na frase e muda o sentido, o verbo que acompanha o sujeito.
   Regra: só se movem na tela aberta e depois que a figura aparece; ao sair da tela, o motor chama zera.
   Cada figura se monta uma vez e fica parada no quadro final (nada de piscar em laço).
   Com prefers-reduced-motion, cada figura aparece direto no quadro final.
   Nomes com o prefixo nm- para não colidir com as outras animações.
   - nm-marca: cópia do lt-marca do piloto (animacoes-leitura.js). Os elementos com data-marca="1", "2"... acendem
       em ordem (marca-texto rosa); depois aparecem os com data-surge (a conclusão).
   - nm-familia: a família da palavra. A palavra-mãe no alto e as derivadas embaixo, ligadas por linhas que se
       desenham; a letra que se mantém (s de "pesquisa", j de "laranja") acende em rosa em todas.
   - nm-virgula: a vírgula que muda o sentido. A frase aparece sem vírgula com o sentido embaixo; depois a vírgula
       cai no lugar e o sentido troca. data-modo="criancas" ("Vamos comer crianças!") ou "nao" ("Não quero café.").
   - nm-concorda: o verbo acompanha o sujeito. data-modo="plural": "O menino chegou" vira "Os meninos chegaram",
       com a seta do sujeito ao verbo e as terminações que acendem. data-modo="haver": "Havia muitas pessoas":
       a seta do termo para o verbo é cortada (haver = existir não tem sujeito) e o verbo fica no singular.
   - nm-meio: "meio" e "bastante". A seta liga "meia" a "hora" (substantivo: varia) e "meio" a "cansada"
       (adjetivo: não varia), com os rótulos que entram um a um. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#E8408A", forte: "#CC2A72", escura: "#4A0F2B", clara: "#FFE8F1", media: "#F7B8D2",
              roxo: "#6551D1", titulo: "#3F2FA0", lilas: "#F1EEFD", linha: "#BFB6E6", amarelo: "#FFD10C",
              carvao: "#292B2C", cinza: "#5E5A70", verde: "#1F9D62", branco: "#FFFFFF" };

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function reduz() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function suave(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function faixa(t, a, b) { return suave((t - a) / (b - a)); }
  function tela(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE, "aria-hidden": "true" }, box);
  }
  /* texto em pedaços (tspans), para acender uma parte da palavra */
  function partes(pai, x, y, pedacos, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-size": "40", "font-weight": "700", fill: COR.carvao, "text-anchor": "middle" }, at || {}), pai);
    var spans = pedacos.map(function (p) {
      var s = el("tspan", {}, t);
      s.textContent = p;
      return s;
    });
    return { t: t, s: spans };
  }

  /* Fábrica: monta(box) devolve o estado; desenha(estado, t em segundos); fim = instante mostrado parado. */
  function laco(nome, monta, desenha, fim) {
    window.QuarksAnimacoes[nome] = {
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, fim); },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, fim); },
      roda: function (box) {
        var e = box._estado = monta(box);
        if (reduz()) { desenha(e, fim); return; }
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

  /* ---------- 1. Marca-texto (cópia do lt-marca do piloto, com o prefixo nm-) ---------- */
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
    window.QuarksAnimacoes["nm-marca"] = {
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 99); },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 99); },
      roda: function (box) {
        var e = box._estado = monta(box);
        var fim = e.n * PASSO + 0.2 + e.surgem.length * 0.7 + 0.8;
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
  })();

  /* ---------- 2. A família da palavra ---------- */
  laco("nm-familia", function (box) {
    var s = tela(box, 1000, 460);
    var familias = [
      { cx: 250, mae: ["pesqui", "s", "a"], filhas: [["pesqui", "s", "ar"], ["pesqui", "s", "ador"]] },
      { cx: 750, mae: ["laran", "j", "a"], filhas: [["laran", "j", "eira"], ["laran", "j", "ada"]] }
    ];
    var e = { fam: [] };
    familias.forEach(function (f) {
      var g = el("g", {}, s);
      var caixa = el("rect", { x: f.cx - 150, y: 20, width: 300, height: 90, rx: 24, fill: COR.branco, stroke: COR.linha, "stroke-width": 3 }, g);
      var mae = partes(g, f.cx, 80, f.mae, { "font-size": "46", "font-weight": "800", fill: COR.titulo });
      var linhas = [], filhas = [];
      f.filhas.forEach(function (p, i) {
        var x = f.cx + (i === 0 ? -120 : 120);
        var ln = el("line", { x1: f.cx, y1: 110, x2: x, y2: 250, stroke: COR.roxo, "stroke-width": 4, "stroke-linecap": "round" }, g);
        var c = el("rect", { x: x - 115, y: 250, width: 230, height: 80, rx: 22, fill: COR.lilas, stroke: COR.linha, "stroke-width": 3 }, g);
        var w = partes(g, x, 303, p, { "font-size": "36" });
        linhas.push(ln);
        filhas.push({ c: c, w: w });
      });
      e.fam.push({ caixa: caixa, mae: mae, linhas: linhas, filhas: filhas });
    });
    e.nota = el("text", { x: 500, y: 410, "text-anchor": "middle", "font-size": "30", "font-weight": "700", fill: COR.forte }, s);
    e.nota.textContent = "A letra da família se mantém.";
    return e;
  }, function (e, t) {
    e.fam.forEach(function (f, k) {
      var t0 = k * 2.2;
      var a = faixa(t, t0, t0 + 0.5);
      f.mae.t.setAttribute("opacity", a);
      f.caixa.setAttribute("opacity", a);
      var acende = faixa(t, t0 + 0.6, t0 + 1.0);
      f.mae.s[1].setAttribute("fill", acende > 0.5 ? COR.d : COR.titulo);
      f.linhas.forEach(function (ln, i) {
        var b = faixa(t, t0 + 0.9 + i * 0.35, t0 + 1.4 + i * 0.35);
        ln.setAttribute("stroke-dasharray", "200");
        ln.setAttribute("stroke-dashoffset", (200 * (1 - b)).toFixed(1));
        f.filhas[i].c.setAttribute("opacity", b);
        f.filhas[i].w.t.setAttribute("opacity", b);
        f.filhas[i].w.s[1].setAttribute("fill", b > 0.9 ? COR.d : COR.carvao);
      });
    });
    e.nota.setAttribute("opacity", faixa(t, 4.6, 5.2));
  }, 5.4);

  /* ---------- 3. A vírgula que muda o sentido ---------- */
  laco("nm-virgula", function (box) {
    var modo = box.getAttribute("data-modo") || "criancas";
    var M = modo === "nao"
      ? { a: "Não", b: " quero café.", sem: "Recusa o café.", com: "Recusa outra coisa e pede café." }
      : { a: "Vamos comer", b: " crianças!", sem: "As crianças seriam a comida!", com: "Um convite: as crianças vão comer." };
    var s = tela(box, 1000, 360);
    var e = { M: M };
    e.fundo = el("rect", { x: 20, y: 30, width: 960, height: 120, rx: 26, fill: COR.branco, stroke: COR.linha, "stroke-width": 3 }, s);
    e.frase = el("text", { x: 500, y: 110, "text-anchor": "middle", "font-size": "56", "font-weight": "800", fill: COR.titulo }, s);
    e.ta = el("tspan", {}, e.frase); e.ta.textContent = M.a;
    e.tv = el("tspan", { fill: COR.d }, e.frase); e.tv.textContent = "";
    e.tb = el("tspan", {}, e.frase); e.tb.textContent = M.b;
    e.queda = el("text", { "text-anchor": "middle", "font-size": "72", "font-weight": "900", fill: COR.d }, s);
    e.queda.textContent = ",";
    e.rotulo = el("text", { x: 500, y: 230, "text-anchor": "middle", "font-size": "26", "font-weight": "800", fill: COR.cinza, "letter-spacing": "3" }, s);
    e.sentido = el("text", { x: 500, y: 290, "text-anchor": "middle", "font-size": "38", "font-weight": "700", fill: COR.carvao }, s);
    return e;
  }, function (e, t) {
    var com = t >= 3.0;
    e.tv.textContent = com ? "," : "";
    e.rotulo.textContent = com ? "COM A VÍRGULA" : "SEM A VÍRGULA";
    e.sentido.textContent = com ? e.M.com : e.M.sem;
    var a1 = faixa(t, 0.2, 0.8), a2 = faixa(t, 3.0, 3.6);
    e.sentido.setAttribute("opacity", com ? a2 : a1);
    e.rotulo.setAttribute("opacity", com ? a2 : a1);
    /* a vírgula cai do alto até o lugar, entre 1.8 e 3.0 s */
    var q = faixa(t, 1.8, 3.0);
    var bb = e.ta.getComputedTextLength ? e.ta.getComputedTextLength() : 0;
    var total = e.frase.getComputedTextLength ? e.frase.getComputedTextLength() : 0;
    var x = 500 - total / 2 + bb + 8;
    e.queda.setAttribute("x", x.toFixed(1));
    e.queda.setAttribute("y", (-20 + 130 * q).toFixed(1));
    e.queda.setAttribute("opacity", t >= 1.8 && !com ? 1 : 0);
    e.fundo.setAttribute("stroke", com ? COR.d : COR.linha);
  }, 4.0);

  /* ---------- 4. O verbo acompanha o sujeito ---------- */
  laco("nm-concorda", function (box) {
    var modo = box.getAttribute("data-modo") || "plural";
    var s = tela(box, 1000, 380);
    var e = { modo: modo };
    function cartao(x, y, w, rot) {
      var g = el("g", {}, s);
      el("rect", { x: x, y: y, width: w, height: 110, rx: 26, fill: COR.branco, stroke: COR.linha, "stroke-width": 3 }, g);
      var r = el("text", { x: x + w / 2, y: y - 14, "text-anchor": "middle", "font-size": "28", "font-weight": "800", fill: COR.cinza, "letter-spacing": "2" }, g);
      r.textContent = rot;
      return g;
    }
    if (modo === "haver") {
      e.c1 = cartao(40, 70, 380, "VERBO");
      e.c2 = cartao(560, 70, 400, "O QUE EXISTE");
      e.v = partes(s, 230, 142, ["Havia"], { "font-size": "52", "font-weight": "800", fill: COR.titulo });
      e.n = partes(s, 760, 142, ["muitas pessoas"], { "font-size": "44" });
      e.seta = el("path", { d: "M 720 200 C 650 300, 320 300, 240 200", fill: "none", stroke: COR.roxo, "stroke-width": 5, "stroke-linecap": "round" }, s);
      e.corte = el("g", {}, s);
      el("line", { x1: 455, y1: 250, x2: 515, y2: 310, stroke: COR.d, "stroke-width": 9, "stroke-linecap": "round" }, e.corte);
      el("line", { x1: 515, y1: 250, x2: 455, y2: 310, stroke: COR.d, "stroke-width": 9, "stroke-linecap": "round" }, e.corte);
      e.nota = el("text", { x: 500, y: 360, "text-anchor": "middle", "font-size": "30", "font-weight": "700", fill: COR.forte }, s);
      e.nota.textContent = "Haver = existir: sem sujeito, sempre no singular.";
    } else {
      e.c1 = cartao(40, 70, 420, "SUJEITO");
      e.c2 = cartao(560, 70, 400, "VERBO");
      e.su = partes(s, 250, 142, ["O", "s", " menino", "s"], { "font-size": "48", "font-weight": "800", fill: COR.titulo });
      e.ve = partes(s, 760, 142, ["cheg", "ou"], { "font-size": "48", "font-weight": "800", fill: COR.titulo });
      e.seta = el("path", { d: "M 250 200 C 330 300, 680 300, 760 200", fill: "none", stroke: COR.roxo, "stroke-width": 5, "stroke-linecap": "round" }, s);
      e.ponta = el("path", { d: "M 744 214 L 762 196 L 770 222", fill: "none", stroke: COR.roxo, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, s);
      e.nota = el("text", { x: 500, y: 360, "text-anchor": "middle", "font-size": "30", "font-weight": "700", fill: COR.forte }, s);
      e.nota.textContent = "Sujeito no plural, verbo no plural.";
    }
    return e;
  }, function (e, t) {
    var a = faixa(t, 0.6, 1.6);
    e.seta.setAttribute("stroke-dasharray", "800");
    e.seta.setAttribute("stroke-dashoffset", (800 * (1 - a)).toFixed(1));
    if (e.modo === "haver") {
      e.corte.setAttribute("opacity", faixa(t, 1.8, 2.3));
      e.nota.setAttribute("opacity", faixa(t, 2.6, 3.2));
      return;
    }
    e.ponta.setAttribute("opacity", a > 0.95 ? 1 : 0);
    var p = t >= 2.4;
    e.su.s[1].textContent = p ? "s" : "";
    e.su.s[3].textContent = p ? "s" : "";
    e.su.s[1].setAttribute("fill", COR.d);
    e.su.s[3].setAttribute("fill", COR.d);
    e.ve.s[1].textContent = t >= 3.4 ? "aram" : "ou";
    e.ve.s[1].setAttribute("fill", t >= 3.4 ? COR.d : COR.titulo);
    e.nota.setAttribute("opacity", faixa(t, 3.8, 4.4));
  }, 4.6);

  /* ---------- 5. Meio e bastante: varia ou não varia ---------- */
  laco("nm-meio", function (box) {
    var s = tela(box, 1000, 400);
    var e = {};
    function linha(y, p1, p2, rot, cor) {
      var g = el("g", {}, s);
      el("rect", { x: 20, y: y, width: 960, height: 160, rx: 26, fill: COR.branco, stroke: COR.linha, "stroke-width": 3 }, g);
      var a = partes(g, 320, y + 112, p1, { "font-size": "48", "font-weight": "800", fill: COR.titulo });
      var b = partes(g, 540, y + 112, p2, { "font-size": "48", "font-weight": "700", "text-anchor": "start" });
      var r = el("text", { x: 950, y: y + 146, "text-anchor": "end", "font-size": "28", "font-weight": "800", fill: cor }, g);
      r.textContent = rot;
      var arco = el("path", { d: "M 360 " + (y + 64) + " C 420 " + (y + 22) + ", 520 " + (y + 22) + ", 580 " + (y + 64), fill: "none", stroke: cor, "stroke-width": 5, "stroke-linecap": "round" }, g);
      return { g: g, a: a, b: b, r: r, arco: arco };
    }
    e.l1 = linha(40, ["mei", "a"], ["hora"], "com substantivo: varia", COR.d);
    e.l2 = linha(220, ["mei", "o"], ["cansada"], "com adjetivo: não varia", COR.roxo);
    return e;
  }, function (e, t) {
    [e.l1, e.l2].forEach(function (l, k) {
      var t0 = k * 2.2;
      l.g.setAttribute("opacity", faixa(t, t0, t0 + 0.5));
      var a = faixa(t, t0 + 0.6, t0 + 1.3);
      l.arco.setAttribute("stroke-dasharray", "260");
      l.arco.setAttribute("stroke-dashoffset", (260 * (1 - a)).toFixed(1));
      l.a.s[1].setAttribute("fill", a > 0.9 ? (k === 0 ? COR.d : COR.roxo) : COR.titulo);
      l.r.setAttribute("opacity", faixa(t, t0 + 1.4, t0 + 1.9));
    });
  }, 4.6);
})();
