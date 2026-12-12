/* Animações de Literatura do PISM I: Elementos da narrativa (1.4 da apostila).
   A figura que se move mostra uma relação da narrativa: quem conta e de onde olha, o caminho para classificar
   o narrador, a ordem dos fatos × a ordem do relato, a tensão que sobe até a situação crítica.
   Regra: só se movem na tela aberta; ao sair da tela, o motor chama zera. Cada figura toca uma vez e fica parada
   no quadro final. Com prefers-reduced-motion, quadro final direto. Cores da Literatura; marca-texto creme.
   Prefixo li- e nomes só deste arquivo.
   - li-nmarca: os elementos data-marca="1", "2"... acendem em ordem (marca-texto creme); depois aparecem os data-surge.
   - li-olhar: a mesma briga e três narradores: quem brigou (de dentro), a amiga que assistiu (de perto) e quem só
       ouviu falar (de longe); a linha de cada olhar se desenha e aparece o que cada um pode contar.
   - li-foco: as três perguntas que classificam o narrador se desenham uma a uma (há um "eu"? de quem é a história?
       entra na cabeça das personagens?) e chegam aos quatro tipos.
   - li-ordem: a ordem da história (20 h → 3 h) e a ordem do relato (começa às 3 h e volta à véspera): o flashback.
   - li-enredo: a curva da tensão sobe da situação inicial à situação crítica e desce até o desfecho; um ponto
       percorre a curva. data-modo="bia": as quatro etapas do conto de Bia aparecem embaixo de cada ponto. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#D62839", forte: "#B81D2D", escura: "#4D0F17", clara: "#FDE7E9", creme: "#FFF4C2", ouro: "#C99A00",
              roxo: "#6551D1", titulo: "#3F2FA0", lilas: "#F1EEFD", linha: "#BFB6E6", amarelo: "#FFD10C",
              carvao: "#292B2C", cinza: "#5E5A70", branco: "#FFFFFF" };

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": "800", "font-size": "30", fill: COR.titulo, "text-anchor": "middle" }, at || {}), pai);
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
  /* caixa de texto com várias linhas (rótulo de um nó) */
  function rotulo(pai, x, y, w, h, linhas, at) {
    at = at || {};
    var g = el("g", {}, pai);
    el("rect", { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 22, fill: at.fundo || COR.branco, stroke: at.borda || COR.linha, "stroke-width": "4" }, g);
    var fs = at.fs || 26, y0 = y - (linhas.length - 1) * fs * 0.6 + fs * 0.35;
    linhas.forEach(function (l, i) {
      txt(g, x, y0 + i * fs * 1.2, l, { "font-size": String(fs), fill: at.cor || COR.titulo, "font-weight": at.peso || "800" });
    });
    return g;
  }
  function pessoa(pai, x, y, cor) {
    var g = el("g", {}, pai);
    el("circle", { cx: x, cy: y - 34, r: 20, fill: cor, stroke: COR.branco, "stroke-width": "3" }, g);
    el("path", { d: "M" + (x - 28) + " " + (y + 26) + " Q" + x + " " + (y - 26) + " " + (x + 28) + " " + (y + 26) + " Z", fill: cor, stroke: COR.branco, "stroke-width": "3" }, g);
    return g;
  }

  /* ---------- li-nmarca: marca-texto creme ---------- */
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
        m.style.backgroundColor = "rgba(255,236,150," + (0.95 * a).toFixed(3) + ")";
        m.style.boxShadow = a > 0 ? "0 3px 0 0 rgba(201,154,0," + (0.9 * a).toFixed(3) + ")" : "none";
      });
      var t1 = e.n * PASSO + 0.2;
      e.surgem.forEach(function (s, i) {
        var a = faixa(t, t1 + i * 0.7, t1 + i * 0.7 + 0.7);
        s.style.opacity = a.toFixed(3);
        s.style.transform = "translateY(" + (12 * (1 - a)).toFixed(1) + "px)";
      });
    }
    registra("li-nmarca", monta, desenha, function (e) { return e.n * PASSO + 0.2 + e.surgem.length * 0.7 + 0.8; });
  })();

  /* ---------- li-olhar: a mesma briga contada por três ---------- */
  (function () {
    function monta(box) {
      var s = tela(box, 1000, 560);
      /* a cena: duas pessoas e o choque entre elas */
      el("ellipse", { cx: 260, cy: 270, rx: 190, ry: 130, fill: COR.clara, stroke: COR.d, "stroke-width": "4" }, s);
      pessoa(s, 190, 290, COR.forte);
      pessoa(s, 330, 290, COR.titulo);
      el("path", { d: "M245 220 L262 196 L270 222 L292 204 L284 232", fill: "none", stroke: COR.amarelo, "stroke-width": "7", "stroke-linejoin": "round", "stroke-linecap": "round" }, s);
      txt(s, 260, 128, "a briga", { "font-size": "28", fill: COR.forte });
      /* 1: quem brigou (a pessoa da esquerda, de dentro) */
      var n1 = el("g", { opacity: 0 }, s);
      el("circle", { cx: 190, cy: 256, r: 30, fill: "none", stroke: COR.amarelo, "stroke-width": "6" }, n1);
      rotulo(n1, 190, 480, 300, 96, ["quem brigou:", "conta o que sentiu"], { fs: 26, borda: COR.d });
      el("path", { d: "M190 300 L190 430", stroke: COR.d, "stroke-width": "4", "stroke-dasharray": "6 8" }, n1);
      /* 2: a amiga que assistiu (perto) */
      var g2 = el("g", { opacity: 0 }, s);
      pessoa(g2, 600, 200, COR.roxo);
      var l2 = el("path", { d: "M570 190 L420 240", stroke: COR.roxo, "stroke-width": "5", "stroke-linecap": "round", "stroke-dasharray": "170", "stroke-dashoffset": "170" }, s);
      rotulo(g2, 690, 90, 330, 96, ["a amiga que assistiu:", "conta o que viu"], { fs: 26 });
      /* 3: quem só ouviu falar (longe) */
      var g3 = el("g", { opacity: 0 }, s);
      pessoa(g3, 880, 400, COR.cinza);
      /* de longe, a notícia chega aos pedaços: a linha tracejada vai se formando, traço por traço */
      var l3 = el("g", {}, s);
      var tracos = [];
      for (var i = 0; i < 9; i++) {
        var k0 = i / 9, k1 = k0 + 0.06;
        function pt(k) { var x = (1 - k) * (1 - k) * 850 + 2 * (1 - k) * k * 760 + k * k * 450, y = (1 - k) * (1 - k) * 390 + 2 * (1 - k) * k * 340 + k * k * 270; return x.toFixed(1) + " " + y.toFixed(1); }
        tracos.push(el("path", { d: "M" + pt(k0) + " L" + pt(k1), stroke: COR.cinza, "stroke-width": "5", "stroke-linecap": "round", opacity: 0 }, l3));
      }
      rotulo(g3, 760, 500, 380, 96, ["quem ouviu falar:", "conta o que lhe contaram"], { fs: 26, borda: COR.linha });
      return { n1: n1, g2: g2, l2: l2, g3: g3, tracos: tracos };
    }
    function desenha(e, t) {
      e.n1.setAttribute("opacity", faixa(t, 0.4, 1.0).toFixed(3));
      e.g2.setAttribute("opacity", faixa(t, 1.8, 2.4).toFixed(3));
      var a2 = faixa(t, 2.2, 3.0);
      e.l2.setAttribute("stroke-dashoffset", (170 * (1 - a2)).toFixed(1));
      e.l2.setAttribute("opacity", a2 > 0.01 ? 1 : 0);
      e.g3.setAttribute("opacity", faixa(t, 3.6, 4.2).toFixed(3));
      e.tracos.forEach(function (p, i) { p.setAttribute("opacity", faixa(t, 4.0 + i * 0.14, 4.2 + i * 0.14).toFixed(3)); });
    }
    registra("li-olhar", monta, desenha, function () { return 5.6; });
  })();

  /* ---------- li-foco: as três perguntas que classificam o narrador ---------- */
  (function () {
    function monta(box) {
      var s = tela(box, 1100, 640);
      var partes = [];
      function liga(d, rot, rx, ry) {
        var g = el("g", {}, s);
        el("path", { d: d, fill: "none", stroke: COR.titulo, "stroke-width": "4", "stroke-linecap": "round" }, g);
        if (rot) txt(g, rx, ry, rot, { "font-size": "24", fill: COR.forte });
        return g;
      }
      partes.push(rotulo(s, 550, 50, 640, 80, ["Há um “eu” que participa da história?"], { fs: 28, fundo: COR.clara, borda: COR.d }));
      partes.push(liga("M400 90 L260 190", "sim", 300, 135));
      partes.push(liga("M700 90 L840 190", "não", 800, 135));
      partes.push(rotulo(s, 260, 230, 440, 76, ["De quem é a história?"], { fs: 27, fundo: COR.lilas }));
      partes.push(rotulo(s, 840, 230, 460, 96, ["Entra na cabeça", "das personagens?"], { fs: 27, fundo: COR.lilas }));
      partes.push(liga("M180 268 L130 360", "dele", 120, 315));
      partes.push(liga("M340 268 L390 360", "de outro", 418, 315));
      partes.push(liga("M760 278 L710 360", "sim", 704, 320));
      partes.push(liga("M920 278 L970 360", "não", 980, 320));
      var fim = [
        rotulo(s, 130, 440, 250, 140, ["protagonista", "1ª pessoa"], { fs: 26, borda: COR.d }),
        rotulo(s, 390, 440, 250, 140, ["testemunha", "1ª pessoa"], { fs: 26, borda: COR.d }),
        rotulo(s, 710, 440, 250, 140, ["onisciente", "3ª pessoa"], { fs: 26, borda: COR.d }),
        rotulo(s, 970, 440, 250, 140, ["observador", "3ª pessoa"], { fs: 26, borda: COR.d })
      ];
      var notas = [
        txt(s, 130, 556, "a própria história", { "font-size": "23", fill: COR.cinza, "font-weight": "700" }),
        txt(s, 390, 556, "o que viu de perto", { "font-size": "23", fill: COR.cinza, "font-weight": "700" }),
        txt(s, 710, 556, "sabe o que pensam", { "font-size": "23", fill: COR.cinza, "font-weight": "700" }),
        txt(s, 970, 556, "só o que se vê", { "font-size": "23", fill: COR.cinza, "font-weight": "700" })
      ];
      return { partes: partes.concat(fim), notas: notas };
    }
    function desenha(e, t) {
      e.partes.forEach(function (g, i) {
        var a = faixa(t, 0.2 + i * 0.42, 0.6 + i * 0.42);
        g.setAttribute("opacity", a.toFixed(3));
      });
      e.notas.forEach(function (n, i) { n.setAttribute("opacity", faixa(t, 5.8 + i * 0.2, 6.2 + i * 0.2).toFixed(3)); });
    }
    registra("li-foco", monta, desenha, function () { return 6.8; });
  })();

  /* ---------- li-ordem: ordem da história × ordem do relato ---------- */
  (function () {
    function monta(box) {
      var s = tela(box, 1100, 430);
      txt(s, 20, 50, "Na história", { "font-size": "28", "text-anchor": "start", fill: COR.cinza });
      txt(s, 20, 250, "No relato", { "font-size": "28", "text-anchor": "start", fill: COR.cinza });
      el("path", { d: "M200 110 H1060", stroke: COR.linha, "stroke-width": "6", "stroke-linecap": "round" }, s);
      el("path", { d: "M1046 98 L1064 110 L1046 122", fill: "none", stroke: COR.linha, "stroke-width": "6", "stroke-linecap": "round" }, s);
      var h = [
        rotulo(s, 345, 110, 290, 96, ["20 h da véspera:", "a ambulância chega"], { fs: 24 }),
        rotulo(s, 650, 110, 290, 96, ["os dez minutos:", "o apito descompassado"], { fs: 24 }),
        rotulo(s, 955, 110, 290, 96, ["3 h:", "o ritmo certo volta"], { fs: 24, borda: COR.d })
      ];
      var r1 = rotulo(s, 345, 300, 290, 90, ["começa às 3 h"], { fs: 26, fundo: COR.clara, borda: COR.d });
      var volta = el("path", { d: "M495 300 Q650 390 805 310", fill: "none", stroke: COR.d, "stroke-width": "5", "stroke-linecap": "round", "stroke-dasharray": "420", "stroke-dashoffset": "420" }, s);
      var r2 = rotulo(s, 955, 300, 290, 90, ["volta à véspera:", "\u201CTudo começara\u2026\u201D"], { fs: 24, fundo: COR.creme, borda: COR.ouro });
      var leg = txt(s, 650, 412, "flashback: o relato começa adiantado e volta", { "font-size": "26", fill: COR.carvao, "font-weight": "700" });
      return { h: h, r1: r1, volta: volta, r2: r2, leg: leg };
    }
    function desenha(e, t) {
      e.h.forEach(function (g, i) { g.setAttribute("opacity", faixa(t, 0.3 + i * 0.6, 0.8 + i * 0.6).toFixed(3)); });
      e.r1.setAttribute("opacity", faixa(t, 2.4, 2.9).toFixed(3));
      var av = faixa(t, 3.0, 4.0);
      e.volta.setAttribute("stroke-dashoffset", (420 * (1 - av)).toFixed(1));
      e.volta.setAttribute("opacity", av > 0.01 ? 1 : 0);
      e.r2.setAttribute("opacity", faixa(t, 3.9, 4.4).toFixed(3));
      e.leg.setAttribute("opacity", faixa(t, 4.6, 5.2).toFixed(3));
    }
    registra("li-ordem", monta, desenha, function () { return 5.4; });
  })();

  /* ---------- li-enredo: a curva da tensão ---------- */
  (function () {
    var PONTOS = [[110, 360], [370, 250], [650, 90], [930, 330]];
    var NOMES = [["situação", "inicial"], ["complicação"], ["clímax:", "situação crítica"], ["desfecho"]];
    var BIA = [["vende bolo para", "o curso de inglês"], ["o fiscal: não", "pode ficar ali"], ["desiste ou", "arrisca?"], ["vende tudo na", "porta da escola"]];
    function monta(box) {
      var bia = box.getAttribute("data-modo") === "bia";
      var s = tela(box, 1040, bia ? 560 : 470);
      el("path", { d: "M60 420 H1000", stroke: COR.linha, "stroke-width": "4" }, s);
      txt(s, 30, 60, "tensão", { "font-size": "24", "text-anchor": "start", fill: COR.cinza, "font-weight": "700" });
      el("path", { d: "M60 420 V80", stroke: COR.linha, "stroke-width": "4" }, s);
      var d = "M110 360 C220 340 300 290 370 250 S560 100 650 90 S860 260 930 330";
      var curva = el("path", { d: d, fill: "none", stroke: COR.d, "stroke-width": "7", "stroke-linecap": "round" }, s);
      var L = curva.getTotalLength ? curva.getTotalLength() : 1200;
      curva.setAttribute("stroke-dasharray", L); curva.setAttribute("stroke-dashoffset", L);
      var bola = el("circle", { r: 13, fill: COR.amarelo, stroke: COR.forte, "stroke-width": "4" }, s);
      var marcas = PONTOS.map(function (p, i) {
        var g = el("g", { opacity: 0 }, s);
        el("circle", { cx: p[0], cy: p[1], r: 10, fill: COR.forte }, g);
        var y = i === 2 ? p[1] - 66 : p[1] - 58;
        NOMES[i].forEach(function (n, k) { txt(g, p[0], y + k * 30, n, { "font-size": "26", fill: i === 2 ? COR.forte : COR.titulo }); });
        if (bia) {
          var ry = 470;
          rotulo(g, p[0], ry + 30, 230, 84, BIA[i], { fs: 22, fundo: COR.creme, borda: COR.ouro, peso: "700", cor: COR.carvao });
          el("path", { d: "M" + p[0] + " " + (p[1] + 14) + " V" + (ry - 16), stroke: COR.ouro, "stroke-width": "3", "stroke-dasharray": "5 7" }, g);
        }
        return g;
      });
      return { curva: curva, L: L, bola: bola, marcas: marcas };
    }
    function desenha(e, t) {
      var a = faixa(t, 0.3, 4.8);
      e.curva.setAttribute("stroke-dashoffset", (e.L * (1 - a)).toFixed(1));
      e.curva.setAttribute("opacity", a > 0.01 ? 1 : 0);
      var p = e.curva.getPointAtLength ? e.curva.getPointAtLength(e.L * a) : { x: 110, y: 360 };
      e.bola.setAttribute("cx", p.x.toFixed(1)); e.bola.setAttribute("cy", p.y.toFixed(1));
      var marcos = [0.0, 0.27, 0.6, 1.0];
      e.marcas.forEach(function (g, i) { g.setAttribute("opacity", (a >= marcos[i] - 0.001 ? faixa(t, 0.3 + 4.5 * marcos[i], 0.8 + 4.5 * marcos[i]) : 0).toFixed(3)); });
    }
    registra("li-enredo", monta, desenha, function () { return 5.4; });
  })();
})();
