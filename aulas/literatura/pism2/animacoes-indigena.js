/* Animações de Literatura do PISM II: representações dos povos indígenas na poesia brasileira
   (Poesia romântica: Gonçalves Dias; Literatura indígena: Eliane Potiguara e outras vozes).
   Em Literatura, a figura que se move mostra uma relação do texto (quem fala, lá e cá, a metáfora decifrada); nunca é enfeite.
   Regra: só se movem na tela aberta e depois que a figura aparece; ao sair da tela, o motor chama zera.
   Cada figura se monta uma vez e fica parada no quadro final (nada de piscar em laço).
   Com prefers-reduced-motion, cada figura aparece direto no quadro final.
   Nomes com o prefixo ind- para não colidir com as outras animações.
   - ind-marca: marca-texto creme. Os elementos com data-marca="1", "2"... acendem em ordem; depois aparecem os com data-surge.
   - ind-laca: a balança da "Canção do exílio": as palavras de lá caem num prato e as de cá no outro; lá pesa mais.
   - ind-escansao: as sílabas poéticas de um verso (data-s="Mi|nha|..."), contadas até a última tônica (data-t, índice);
       data-j="3" marca a caixa em que duas vogais se juntam (elisão); data-rot é a legenda final.
   - ind-honra: a honra do guerreiro de "I-Juca-Pirama" aos olhos dos outros, etapa por etapa: cai quando ele chora e é
       amaldiçoado, sobe quando luta sozinho, chega ao alto com o "Meninos, eu vi!" do inimigo.
   - ind-caravela: a metáfora de "O canto do Piaga" decifrada: troncos sem folhas (mastros), embira (cordas), negro monstro
       (casco) e brancas asas (velas) montam, peça por peça, a caravela.
   - ind-ontem: ontem × hoje em "Deprecação": o povo numeroso, com canoas no mar; depois restam poucos, que fogem para o sertão.
   - ind-voz: quem escreve a voz do indígena. data-modo="silencio": o poeta de fora escreve o poema e os povos reais ficam em
       silêncio. data-modo="inverte": depois, a seta se inverte e a voz sai dos próprios povos (autoria indígena).
   - ind-tempo: do silêncio à autoria (anos de 1970 e 1980, 1988, 2004, 2008, hoje).
   - ind-familia: a migração forçada da família de Eliane Potiguara (Paraíba → Rio de Janeiro) e o "eu" que vira "nós".
   - ind-parente: "não é paisagem, é parente": a palavra de fora é riscada e trocada pela palavra de família.
   - ind-indio: o rótulo genérico "índio" se desfaz nos nomes dos povos. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#D62839", forte: "#B81D2D", escura: "#4D0F17", clara: "#FDE7E9", media: "#F2A3AB",
              roxo: "#6551D1", titulo: "#3F2FA0", lilas: "#F1EEFD", lilas2: "#E4DEFB", linha: "#BFB6E6",
              creme: "#FFEBA0", ambar: "#C99A00", carvao: "#292B2C", cinza: "#5E5A70", cinzac: "#B9B5C9",
              branco: "#FFFFFF", mar: "#8E86C9", teal: "#1F7A72" };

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
  function tela(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE, "aria-hidden": "true" }, box);
  }
  function op(n, a) { n.setAttribute("opacity", a.toFixed(3)); }
  function chip(pai, x, y, w, h, s, at) {
    at = at || {};
    var g = el("g", {}, pai);
    var r = el("rect", { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: h / 2, fill: at.fundo || COR.branco, stroke: at.borda || COR.linha, "stroke-width": at.traco || 3 }, g);
    var t = txt(g, x, y + (at.fs || 24) * 0.36, s, { "font-size": at.fs || 24, fill: at.cor || COR.carvao, "text-anchor": "middle", "font-weight": at.peso || "700" });
    g._r = r; g._t = t;
    return g;
  }

  /* Fábrica: monta(box) devolve o estado; desenha(estado, t em segundos); fim = instante mostrado parado. */
  function laco(nome, monta, desenha, fim) {
    window.QuarksAnimacoes[nome] = {
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, fimDe(box._estado)); },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, fimDe(box._estado)); },
      roda: function (box) {
        var e = box._estado = monta(box);
        var f = fimDe(e);
        if (reduz()) { desenha(e, f); return; }
        desenha(e, 0);
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var t = (agora - t0) / 1000;
          desenha(e, Math.min(t, f));
          if (t < f) requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      }
    };
    function fimDe(e) { return e && e.fim ? e.fim : fim; }
  }

  /* ---------- 1. Marca-texto creme ---------- */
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
      return { marcas: marcas, surgem: surgem, n: n, fim: n * PASSO + 0.2 + surgem.length * 0.7 + 0.8 };
    }
    function desenha(e, t) {
      e.marcas.forEach(function (m) {
        var k = +m.getAttribute("data-marca");
        var a = faixa(t, (k - 1) * PASSO, (k - 1) * PASSO + 0.6);
        m.style.backgroundColor = "rgba(255,235,160," + a.toFixed(3) + ")";
        m.style.boxShadow = a > 0 ? "0 3px 0 0 rgba(201,154,0," + a.toFixed(3) + ")" : "none";
      });
      var t1 = e.n * PASSO + 0.2;
      e.surgem.forEach(function (s, i) {
        var a = faixa(t, t1 + i * 0.7, t1 + i * 0.7 + 0.7);
        s.style.opacity = a.toFixed(3);
        s.style.transform = "translateY(" + (12 * (1 - a)).toFixed(1) + "px)";
      });
    }
    laco("ind-marca", monta, desenha, 3);
  })();

  /* ---------- 2. A balança de lá e cá ("Canção do exílio") ---------- */
  (function () {
    var W = 940, H = 560, PX = 470, PY = 96, BR = 330, CORDA = 196;
    var LA = ["palmeiras", "Sabiá", "mais estrelas", "mais flores", "mais vida", "mais amores"];
    function monta(box) {
      var s = tela(box, W, H), e = { s: s };
      el("path", { d: "M" + (PX - 110) + " 500 L" + (PX + 110) + " 500 L" + (PX + 70) + " 470 L" + (PX - 70) + " 470 Z", fill: COR.lilas2, stroke: COR.linha, "stroke-width": 3 }, s);
      el("line", { x1: PX, y1: PY, x2: PX, y2: 470, stroke: COR.cinza, "stroke-width": 10, "stroke-linecap": "round" }, s);
      e.travessa = el("line", { stroke: COR.carvao, "stroke-width": 10, "stroke-linecap": "round" }, s);
      el("circle", { cx: PX, cy: PY, r: 14, fill: COR.titulo, stroke: COR.branco, "stroke-width": 4 }, s);
      e.lados = [-1, 1].map(function (lado) {
        var c = { lado: lado };
        c.cordaA = el("line", { stroke: COR.cinzac, "stroke-width": 3 }, s);
        c.cordaB = el("line", { stroke: COR.cinzac, "stroke-width": 3 }, s);
        var g = c.g = el("g", {}, s);
        el("path", { d: "M-170 0 L170 0 Q 140 34 0 34 Q -140 34 -170 0 Z", fill: lado > 0 ? COR.lilas2 : COR.lilas, stroke: lado > 0 ? COR.titulo : COR.linha, "stroke-width": 4 }, g);
        txt(g, 0, 78, lado > 0 ? "lá" : "aqui · cá", { "font-size": 30, "text-anchor": "middle", fill: lado > 0 ? COR.titulo : COR.cinza });
        txt(g, 0, 110, lado > 0 ? "o Brasil, a pátria" : "Portugal, o exílio", { "font-size": 23, "text-anchor": "middle", fill: COR.cinza, "font-weight": "600" });
        return c;
      });
      e.chipsLa = LA.map(function (p, k) {
        var row = Math.floor(k / 2), col = k % 2;
        var g = chip(e.lados[1].g, col ? 79 : -79, -27 - row * 50, 154, 44, p, { fs: 22, borda: COR.titulo, cor: COR.titulo });
        return g;
      });
      e.chipCa = chip(e.lados[0].g, 0, -27, 270, 44, "não gorjeiam como lá", { fs: 23, borda: COR.linha, cor: COR.cinza });
      e.leg = txt(s, PX, 548, "Tudo o que é de lá pesa mais: a pátria idealizada pela distância.", { "font-size": 26, "text-anchor": "middle", fill: COR.escura });
      return e;
    }
    function desenha(e, t) {
      var wCa = faixa(t, 0.3, 1.0), wLa = 0;
      op(e.chipCa, wCa);
      e.chipCa.setAttribute("transform", "translate(0 " + (-60 * (1 - wCa)).toFixed(1) + ")");
      e.chipsLa.forEach(function (g, k) {
        var a = faixa(t, 1.2 + k * 0.6, 1.8 + k * 0.6);
        wLa += a;
        op(g, a);
        g.setAttribute("transform", "translate(0 " + (-70 * (1 - a)).toFixed(1) + ")");
      });
      var ang = Math.max(-3, Math.min(11, 1.9 * (wLa - wCa))) * Math.PI / 180;
      var dx = BR * Math.cos(ang), dy = BR * Math.sin(ang);
      var ex = [PX - dx, PX + dx], ey = [PY - dy, PY + dy];
      e.travessa.setAttribute("x1", ex[0].toFixed(1)); e.travessa.setAttribute("y1", ey[0].toFixed(1));
      e.travessa.setAttribute("x2", ex[1].toFixed(1)); e.travessa.setAttribute("y2", ey[1].toFixed(1));
      e.lados.forEach(function (c, i) {
        var x = ex[i], y = ey[i] + CORDA;
        c.g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")");
        c.cordaA.setAttribute("x1", ex[i].toFixed(1)); c.cordaA.setAttribute("y1", ey[i].toFixed(1));
        c.cordaA.setAttribute("x2", (x - 150).toFixed(1)); c.cordaA.setAttribute("y2", y.toFixed(1));
        c.cordaB.setAttribute("x1", ex[i].toFixed(1)); c.cordaB.setAttribute("y1", ey[i].toFixed(1));
        c.cordaB.setAttribute("x2", (x + 150).toFixed(1)); c.cordaB.setAttribute("y2", y.toFixed(1));
      });
      op(e.leg, faixa(t, 5.0, 5.8));
    }
    laco("ind-laca", monta, desenha, 6.0);
  })();

  /* ---------- 3. Escansão: as sílabas poéticas até a última tônica ---------- */
  (function () {
    var BW = 128, GAP = 14, BY = 64, BH = 84;
    function monta(box) {
      var sil = (box.getAttribute("data-s") || "").split("|");
      var ton = +box.getAttribute("data-t");
      var jun = (box.getAttribute("data-j") || "").split(",").filter(Boolean).map(Number);
      var rot = box.getAttribute("data-rot") || "";
      var W = sil.length * (BW + GAP) + 10, H = 250;
      var s = tela(box, W, H), e = { s: s, n: sil.length, ton: ton };
      e.caixas = sil.map(function (p, i) {
        var x = 5 + i * (BW + GAP), g = el("g", {}, s);
        var r = el("rect", { x: x, y: BY, width: BW, height: BH, rx: 18, fill: COR.branco, stroke: COR.linha, "stroke-width": 3 }, g);
        var tt = txt(g, x + BW / 2, BY + 54, p, { "font-size": 36, fill: COR.carvao, "text-anchor": "middle", "font-weight": "700" });
        var num = txt(s, x + BW / 2, 44, String(i + 1), { "font-size": 32, fill: COR.titulo, "text-anchor": "middle" });
        var j = null;
        if (jun.indexOf(i) >= 0) {
          j = el("g", {}, s);
          el("path", { d: "M" + (x + 30) + " " + (BY + BH + 12) + " Q " + (x + BW / 2) + " " + (BY + BH + 34) + " " + (x + BW - 30) + " " + (BY + BH + 12), fill: "none", stroke: COR.ambar, "stroke-width": 4, "stroke-linecap": "round" }, j);
          txt(j, x + BW / 2, BY + BH + 62, "elisão", { "font-size": 22, fill: COR.ambar, "text-anchor": "middle" });
        }
        var fora = null;
        if (i > ton) fora = txt(s, x + BW / 2, BY + BH + 62, "não conta", { "font-size": 22, fill: COR.cinza, "text-anchor": "middle", "font-weight": "700" });
        return { g: g, r: r, t: tt, num: num, j: j, fora: fora };
      });
      e.rot = txt(s, 5, H - 8, rot, { "font-size": 28, fill: COR.escura });
      e.fim = 0.3 * e.n + 0.45 * (ton + 1) + 2.2;
      return e;
    }
    function desenha(e, t) {
      var t1 = 0.3 * e.n + 0.2;
      e.caixas.forEach(function (c, i) {
        op(c.g, faixa(t, i * 0.3, i * 0.3 + 0.4));
        var a = i <= e.ton ? faixa(t, t1 + i * 0.45, t1 + i * 0.45 + 0.25) : 0;
        op(c.num, a);
        if (i <= e.ton) c.r.setAttribute("stroke", a > 0.5 ? COR.titulo : COR.linha);
        var tf = t1 + (e.ton + 1) * 0.45;
        if (i === e.ton) {
          var k = faixa(t, tf - 0.3, tf + 0.2);
          c.r.setAttribute("fill", k > 0.5 ? COR.creme : COR.branco);
          c.r.setAttribute("stroke", k > 0.5 ? COR.ambar : c.r.getAttribute("stroke"));
          c.t.setAttribute("fill", k > 0.5 ? COR.escura : COR.carvao);
        }
        if (i > e.ton) {
          var f = faixa(t, tf, tf + 0.6);
          c.g.setAttribute("opacity", (faixa(t, i * 0.3, i * 0.3 + 0.4) * (1 - 0.6 * f)).toFixed(3));
          c.r.setAttribute("stroke-dasharray", f > 0.5 ? "10 8" : "none");
          op(c.fora, f);
        }
        if (c.j) op(c.j, faixa(t, t1 + i * 0.45, t1 + i * 0.45 + 0.4));
      });
      op(e.rot, faixa(t, t1 + (e.ton + 1) * 0.45 + 0.6, t1 + (e.ton + 1) * 0.45 + 1.4));
    }
    laco("ind-escansao", monta, desenha, 6);
  })();

  /* ---------- 4. A honra do guerreiro de "I-Juca-Pirama" ---------- */
  (function () {
    var W = 1760, H = 440;
    var ETAPAS = [
      { y: 96, a: "prisioneiro", b: "dos timbiras" },
      { y: 96, a: "canta o seu", b: "canto de morte" },
      { y: 214, a: "chora e pede", b: "pelo pai cego" },
      { y: 288, a: "é solto", b: "como covarde" },
      { y: 322, a: "o pai o", b: "amaldiçoa" },
      { y: 128, a: "volta e luta", b: "sozinho" },
      { y: 80, a: "o pai o", b: "reconhece" },
      { y: 46, a: "“Meninos,", b: "eu vi!”" }
    ];
    function px(i) { return 120 + i * 217; }
    function monta(box) {
      var s = tela(box, W, H), e = { s: s };
      txt(s, 0, 24, "a honra aos olhos dos outros", { "font-size": 22, fill: COR.cinza, "font-weight": "700" });
      el("line", { x1: 40, y1: 350, x2: W - 30, y2: 350, stroke: COR.lilas2, "stroke-width": 3 }, s);
      var d = "M" + px(0) + " " + ETAPAS[0].y;
      for (var i = 1; i < ETAPAS.length; i++) {
        var x0 = px(i - 1), x1 = px(i), y0 = ETAPAS[i - 1].y, y1 = ETAPAS[i].y;
        d += " C " + (x0 + 90) + " " + y0 + ", " + (x1 - 90) + " " + y1 + ", " + x1 + " " + y1;
      }
      e.linha = el("path", { d: d, fill: "none", stroke: COR.titulo, "stroke-width": 6, "stroke-linecap": "round" }, s);
      e.L = e.linha.getTotalLength();
      e.linha.setAttribute("stroke-dasharray", e.L.toFixed(1));
      e.marcos = ETAPAS.map(function (q, i) {
        var g = el("g", {}, s), x = px(i);
        el("line", { x1: x, y1: q.y + 18, x2: x, y2: 350, stroke: COR.linha, "stroke-width": 2, "stroke-dasharray": "6 6" }, g);
        el("circle", { cx: x, cy: q.y, r: 13, fill: q.y > 200 ? COR.escura : COR.titulo, stroke: COR.branco, "stroke-width": 4 }, g);
        txt(g, x, 386, q.a, { "font-size": 22, fill: COR.carvao, "text-anchor": "middle", "font-weight": "700" });
        txt(g, x, 414, q.b, { "font-size": 22, fill: COR.carvao, "text-anchor": "middle", "font-weight": "700" });
        return g;
      });
      var ult = px(ETAPAS.length - 1);
      e.fecho = el("rect", { x: ult - 102, y: 362, width: 204, height: 64, rx: 14, fill: COR.creme, stroke: COR.ambar, "stroke-width": 3 }, s);
      s.insertBefore(e.fecho, e.marcos[ETAPAS.length - 1]);
      e.ponto = el("circle", { r: 15, fill: "#FFD10C", stroke: COR.titulo, "stroke-width": 4 }, s);
      return e;
    }
    function desenha(e, t) {
      var a = faixa(t, 0.3, 7.0);
      e.linha.setAttribute("stroke-dashoffset", (e.L * (1 - a)).toFixed(1));
      op(e.linha, a > 0.002 ? 1 : 0);
      var p = e.linha.getPointAtLength(e.L * a);
      e.ponto.setAttribute("cx", p.x.toFixed(1)); e.ponto.setAttribute("cy", p.y.toFixed(1));
      op(e.ponto, faixa(t, 0, 0.3) * (1 - faixa(t, 7.0, 7.4)));
      e.marcos.forEach(function (g, i) {
        var lim = px(i) - 30;
        op(g, p.x >= lim || t >= 7 ? 1 : 0.0);
      });
      op(e.fecho, faixa(t, 7.0, 7.6));
    }
    laco("ind-honra", monta, desenha, 7.8);
  })();

  /* ---------- 5. A "selva sem folhas" que vira caravela ("O canto do Piaga") ---------- */
  (function () {
    var W = 1760, H = 470, MAR = 352;
    var PARES = [
      ["“troncos” sem folhas", "mastros"],
      ["“embira” pendente", "cordas"],
      ["“negro monstro” embaixo", "casco"],
      ["“brancas asas” ao vento", "velas"]
    ];
    var MAST = [{ x: 1150, top: 110 }, { x: 1300, top: 70 }, { x: 1450, top: 120 }];
    function monta(box) {
      var s = tela(box, W, H), e = { s: s, linhas: [] };
      PARES.forEach(function (p, i) {
        var g = el("g", {}, s), y = 62 + i * 88;
        txt(g, 0, y, p[0], { "font-size": 28, fill: COR.carvao, "font-weight": "700" });
        var seta = el("g", {}, g);
        el("line", { x1: 400, y1: y - 10, x2: 470, y2: y - 10, stroke: COR.ambar, "stroke-width": 5, "stroke-linecap": "round" }, seta);
        el("path", { d: "M482 " + (y - 10) + " L466 " + (y - 19) + " L466 " + (y - 1) + " Z", fill: COR.ambar }, seta);
        var dest = txt(seta, 500, y, p[1], { "font-size": 30, fill: COR.titulo });
        e.linhas.push({ g: g, seta: seta, dest: dest });
      });
      e.leg = txt(s, 0, 420, "A “selva” é a caravela, vista por quem nunca viu uma.", { "font-size": 27, fill: COR.escura });
      e.navio = el("g", {}, s);
      e.mastros = MAST.map(function (m) {
        return el("line", { x1: m.x, y1: MAR - 30, x2: m.x, y2: MAR - 30, stroke: "#6B5A4A", "stroke-width": 12, "stroke-linecap": "round" }, e.navio);
      });
      e.cordas = el("g", { fill: "none", stroke: "#8C7A66", "stroke-width": 3 }, e.navio);
      MAST.forEach(function (m, i) {
        el("path", { d: "M" + m.x + " " + m.top + " Q " + (m.x - 70) + " " + (m.top + 120) + " " + (m.x - 150 + i * 10) + " " + (MAR - 30), "stroke-dasharray": "600", "stroke-dashoffset": "600" }, e.cordas);
        el("path", { d: "M" + m.x + " " + m.top + " Q " + (m.x + 60) + " " + (m.top + 110) + " " + (m.x + 120) + " " + (MAR - 30), "stroke-dasharray": "600", "stroke-dashoffset": "600" }, e.cordas);
      });
      e.velas = MAST.map(function (m) {
        var g = el("g", { transform: "translate(" + m.x + " 0)" }, e.navio);
        el("path", { d: "M0 " + (m.top + 18) + " Q 70 " + (m.top + 70) + " 0 " + (MAR - 80) + " Z", fill: COR.branco, stroke: COR.linha, "stroke-width": 3 }, g);
        el("path", { d: "M0 " + (m.top + 18) + " Q -64 " + (m.top + 70) + " 0 " + (MAR - 80) + " Z", fill: COR.branco, stroke: COR.linha, "stroke-width": 3 }, g);
        return g;
      });
      e.casco = el("path", { d: "M1030 " + (MAR - 34) + " L1590 " + (MAR - 34) + " L1530 " + (MAR + 30) + " L1090 " + (MAR + 30) + " Z", fill: COR.carvao }, e.navio);
      e.agua = el("rect", { x: 980, y: MAR + 6, width: 700, height: 70, fill: COR.lilas }, s);
      e.onda = el("path", { fill: "none", stroke: COR.mar, "stroke-width": 5, "stroke-linecap": "round" }, s);
      e.fim = 8.2;
      return e;
    }
    function onda(t) {
      var d = "M980 " + MAR;
      for (var x = 980; x <= 1680; x += 20) d += " L" + x + " " + (MAR + 7 * Math.sin(x / 38 + t * 1.6)).toFixed(1);
      return d;
    }
    function desenha(e, t) {
      e.onda.setAttribute("d", onda(t));
      var f1 = faixa(t, 0.2, 1.4), f2 = faixa(t, 1.6, 2.8), f3 = faixa(t, 3.0, 4.2), f4 = faixa(t, 4.4, 5.8);
      e.mastros.forEach(function (m, i) { m.setAttribute("y2", (MAR - 30 - (MAR - 30 - MAST[i].top) * f1).toFixed(1)); op(m, f1 > 0.01 ? 1 : 0); });
      [].forEach.call(e.cordas.childNodes, function (c) { c.setAttribute("stroke-dashoffset", (600 * (1 - f2)).toFixed(1)); op(c, f2 > 0.01 ? 1 : 0); });
      e.casco.setAttribute("transform", "translate(0 " + (80 * (1 - f3)).toFixed(1) + ")");
      op(e.casco, f3);
      e.velas.forEach(function (v, i) {
        var k = Math.max(0.02, f4);
        v.setAttribute("transform", "translate(" + MAST[i].x + " 0) scale(" + k.toFixed(3) + " 1)");
        op(v, f4 > 0.01 ? 1 : 0);
      });
      var lento = faixa(t, 6.0, 8.2);
      e.navio.setAttribute("transform", "translate(" + (-40 * lento).toFixed(1) + " " + (3 * Math.sin(t * 1.6)).toFixed(1) + ")");
      [f1, f2, f3, f4].forEach(function (f, i) {
        var L = e.linhas[i];
        op(L.g, faixa(t, [0, 1.4, 2.8, 4.2][i], [0.4, 1.8, 3.2, 4.6][i]));
        op(L.seta, f > 0.95 ? faixa(t, [1.4, 2.8, 4.2, 5.8][i], [1.9, 3.3, 4.7, 6.3][i]) : 0);
      });
      op(e.leg, faixa(t, 6.4, 7.2));
    }
    laco("ind-caravela", monta, desenha, 8.2);
  })();

  /* ---------- 6. Ontem × hoje ("Deprecação") ---------- */
  (function () {
    var W = 1760, H = 430, N = 15, FICAM = [3, 8, 12];
    function pessoa(pai, cor) {
      var g = el("g", {}, pai);
      el("circle", { cx: 0, cy: -46, r: 13, fill: cor }, g);
      el("rect", { x: -14, y: -30, width: 28, height: 40, rx: 12, fill: cor }, g);
      return g;
    }
    function base(i) { return { x: 70 + (i % 5) * 120 + (Math.floor(i / 5) % 2) * 40, y: 120 + Math.floor(i / 5) * 86 }; }
    function monta(box) {
      var s = tela(box, W, H), e = { s: s };
      el("rect", { x: 0, y: 0, width: 800, height: H, rx: 26, fill: COR.lilas }, s);
      el("rect", { x: 960, y: 0, width: 800, height: H, rx: 26, fill: COR.clara }, s);
      txt(s, 30, 48, "ontem", { "font-size": 32, fill: COR.titulo });
      txt(s, 990, 48, "hoje", { "font-size": 32, fill: COR.forte });
      el("path", { d: "M820 215 L930 215", stroke: COR.cinza, "stroke-width": 6, "stroke-linecap": "round" }, s);
      el("path", { d: "M944 215 L922 202 L922 228 Z", fill: COR.cinza }, s);
      e.mar = el("g", {}, s);
      el("path", { d: "M560 362 Q 610 350 660 362 T 790 362", fill: "none", stroke: COR.mar, "stroke-width": 4 }, e.mar);
      [0, 1, 2].forEach(function (k) { el("path", { d: "M" + (560 + k * 76) + " " + (296 + k * 20) + " l66 0 l-12 18 l-42 0 Z", fill: "#6B5A4A" }, e.mar); });
      txt(e.mar, 30, 400, "fortes, temidos, canoas no mar", { "font-size": 24, fill: COR.titulo, "font-weight": "700" });
      e.leg = txt(s, 990, 400, "poucos, sem caça, fugindo pelo sertão", { "font-size": 24, fill: COR.forte, "font-weight": "700" });
      e.sertao = txt(s, 1740, 90, "sertão", { "font-size": 26, fill: COR.cinza, "text-anchor": "end" });
      e.p = [];
      for (var i = 0; i < N; i++) { var b = base(i); var g = pessoa(s, COR.titulo); e.p.push({ g: g, b: b, fica: FICAM.indexOf(i) }); }
      return e;
    }
    function desenha(e, t) {
      op(e.mar, faixa(t, 0.6, 1.4));
      var sai = faixa(t, 2.2, 4.2), anda = faixa(t, 4.4, 6.4);
      e.p.forEach(function (q, i) {
        var a = faixa(t, i * 0.06, i * 0.06 + 0.5), x = q.b.x, y = q.b.y;
        if (q.fica >= 0) {
          var dx = 1060 + q.fica * 150, dy = 300 - q.fica * 60;
          x = q.b.x + (dx - q.b.x) * sai + 120 * anda * (q.fica + 1) / 3;
          y = q.b.y + (dy - q.b.y) * sai - 40 * anda;
          q.g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")");
          op(q.g, a);
          [].forEach.call(q.g.childNodes, function (c) { c.setAttribute("fill", sai > 0.5 ? COR.forte : COR.titulo); });
        } else {
          q.g.setAttribute("transform", "translate(" + x + " " + (y + 10 * sai).toFixed(1) + ")");
          op(q.g, a * (1 - 0.82 * sai));
          [].forEach.call(q.g.childNodes, function (c) { c.setAttribute("fill", sai > 0.5 ? COR.cinzac : COR.titulo); });
        }
      });
      op(e.leg, faixa(t, 4.0, 4.8));
      op(e.sertao, faixa(t, 4.6, 5.4));
    }
    laco("ind-ontem", monta, desenha, 6.6);
  })();

  /* ---------- 7. Quem escreve a voz do indígena ---------- */
  (function () {
    var W = 1760, H = 430;
    function no(pai, x, y, w, h, a, b, at) {
      var g = el("g", {}, pai);
      var r = el("rect", { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 26, fill: at.fundo, stroke: at.borda, "stroke-width": 4 }, g);
      var t1 = txt(g, x, y - 8, a, { "font-size": 30, fill: at.cor, "text-anchor": "middle" });
      var t2 = txt(g, x, y + 32, b, { "font-size": 23, fill: at.cor2 || COR.cinza, "text-anchor": "middle", "font-weight": "600" });
      return { g: g, r: r, t1: t1, t2: t2 };
    }
    function seta(pai, x0, x1, y, cor, rot) {
      var g = el("g", {}, pai);
      var dir = x1 > x0 ? 1 : -1;
      var l = el("line", { x1: x0, y1: y, x2: x1 - dir * 18, y2: y, stroke: cor, "stroke-width": 7, "stroke-linecap": "round" }, g);
      el("path", { d: "M" + x1 + " " + y + " L" + (x1 - dir * 26) + " " + (y - 15) + " L" + (x1 - dir * 26) + " " + (y + 15) + " Z", fill: cor }, g);
      txt(g, (x0 + x1) / 2, y - 22, rot, { "font-size": 24, fill: cor, "text-anchor": "middle" });
      return g;
    }
    function monta(box) {
      var modo = box.getAttribute("data-modo") || "silencio";
      var s = tela(box, W, H), e = { s: s, modo: modo };
      e.autor = no(s, 260, 150, 460, 150, "poeta não indígena", "Gonçalves Dias, século XIX", { fundo: COR.branco, borda: COR.titulo, cor: COR.titulo });
      e.poema = no(s, 880, 150, 300, 150, "o poema", "a voz do indígena", { fundo: COR.lilas, borda: COR.linha, cor: COR.carvao });
      e.povo = no(s, 1500, 150, 460, 150, "povos indígenas", "personagens, sem voz própria", { fundo: COR.branco, borda: COR.cinzac, cor: COR.cinza });
      e.povo.r.setAttribute("stroke-dasharray", "12 10");
      e.s1 = seta(s, 492, 726, 150, COR.titulo, "escreve");
      e.s2 = el("g", {}, s);
      el("line", { x1: 1034, y1: 150, x2: 1250, y2: 150, stroke: COR.cinzac, "stroke-width": 5, "stroke-dasharray": "10 10" }, e.s2);
      txt(e.s2, 1142, 128, "fala sobre", { "font-size": 24, fill: COR.cinza, "text-anchor": "middle" });
      e.s3 = seta(s, 1268, 1034, 300, COR.forte, "escrevem a própria voz");
      e.s3.setAttribute("transform", "translate(0 0)");
      e.leg1 = txt(s, 880, 300, "Quem fica em silêncio são os povos reais.", { "font-size": 28, fill: COR.escura, "text-anchor": "middle" });
      e.leg2 = txt(s, 880, 400, "Autoria indígena: o povo fala de si.", { "font-size": 28, fill: COR.escura, "text-anchor": "middle" });
      e.fim = modo === "inverte" ? 8.2 : 4.6;
      return e;
    }
    function desenha(e, t) {
      op(e.autor.g, faixa(t, 0, 0.5));
      op(e.poema.g, faixa(t, 0.6, 1.1));
      op(e.s1, faixa(t, 1.1, 1.7));
      op(e.povo.g, faixa(t, 1.8, 2.3));
      op(e.s2, faixa(t, 2.3, 2.9));
      if (e.modo !== "inverte") {
        op(e.leg1, faixa(t, 3.3, 4.1));
        op(e.s3, 0); op(e.leg2, 0);
        return;
      }
      op(e.leg1, faixa(t, 3.0, 3.6) * (1 - faixa(t, 4.6, 5.0)));
      var v = faixa(t, 4.8, 5.8);
      op(e.autor.g, faixa(t, 0, 0.5) * (1 - 0.6 * v));
      op(e.s1, faixa(t, 1.1, 1.7) * (1 - 0.75 * v));
      op(e.s2, faixa(t, 2.3, 2.9) * (1 - v));
      e.povo.r.setAttribute("stroke-dasharray", v > 0.5 ? "none" : "12 10");
      e.povo.r.setAttribute("stroke", v > 0.5 ? COR.forte : COR.cinzac);
      e.povo.r.setAttribute("fill", v > 0.5 ? COR.clara : COR.branco);
      e.povo.t1.setAttribute("fill", v > 0.5 ? COR.forte : COR.cinza);
      e.povo.t2.textContent = v > 0.5 ? "autores: Potiguara, Graúna, Kambeba" : "personagens, sem voz própria";
      e.povo.t2.setAttribute("fill", v > 0.5 ? COR.escura : COR.cinza);
      e.poema.t2.textContent = v > 0.5 ? "a voz é do próprio povo" : "a voz do indígena";
      var s3 = faixa(t, 5.8, 6.6);
      op(e.s3, s3);
      op(e.leg2, faixa(t, 6.8, 7.6));
    }
    laco("ind-voz", monta, desenha, 8.2);
  })();

  /* ---------- 8. Do silêncio à autoria (linha do tempo) ---------- */
  (function () {
    var W = 1760, H = 300, LY = 120;
    var MARCOS = [
      { x: 150, a: "anos de 1970 e 1980", b: "o movimento indígena", c: "se organiza" },
      { x: 520, a: "1988", b: "Constituição:", c: "art. 231" },
      { x: 890, a: "2004", b: "Metade cara,", c: "metade máscara" },
      { x: 1260, a: "2008", b: "lei: cultura indígena", c: "na escola" },
      { x: 1620, a: "hoje", b: "livros, saraus,", c: "internet" }
    ];
    function monta(box) {
      var s = tela(box, W, H), e = { s: s };
      el("line", { x1: 40, y1: LY, x2: W - 30, y2: LY, stroke: COR.lilas2, "stroke-width": 8, "stroke-linecap": "round" }, s);
      e.cheia = el("line", { x1: 40, y1: LY, x2: 40, y2: LY, stroke: COR.titulo, "stroke-width": 8, "stroke-linecap": "round" }, s);
      e.m = MARCOS.map(function (q, i) {
        var g = el("g", {}, s);
        el("circle", { cx: q.x, cy: LY, r: 18, fill: i === 4 ? COR.forte : COR.titulo, stroke: COR.branco, "stroke-width": 5 }, g);
        txt(g, q.x, LY - 40, q.a, { "font-size": 28, fill: i === 4 ? COR.forte : COR.titulo, "text-anchor": "middle" });
        txt(g, q.x, LY + 62, q.b, { "font-size": 24, fill: COR.carvao, "text-anchor": "middle", "font-weight": "600" });
        txt(g, q.x, LY + 94, q.c, { "font-size": 24, fill: COR.carvao, "text-anchor": "middle", "font-weight": "600" });
        return g;
      });
      e.leg = txt(s, W / 2, 284, "Do indígena falado por outros ao indígena que escreve.", { "font-size": 26, fill: COR.escura, "text-anchor": "middle" });
      return e;
    }
    function desenha(e, t) {
      var a = faixa(t, 0.2, 5.2), x = 40 + (W - 70) * a;
      e.cheia.setAttribute("x2", x.toFixed(1));
      op(e.cheia, a > 0.002 ? 1 : 0);
      e.m.forEach(function (g, i) { op(g, x >= MARCOS[i].x - 20 ? faixa(x, MARCOS[i].x - 20, MARCOS[i].x + 60) : 0); });
      op(e.leg, faixa(t, 5.3, 6.0));
    }
    laco("ind-tempo", monta, desenha, 6.2);
  })();

  /* ---------- 9. A família de Eliane Potiguara: a migração forçada e o eu que vira nós ---------- */
  (function () {
    var W = 1760, H = 470;
    var GER = [
      { a: "o bisavô, Chico Sólon", b: "desaparece por volta de 1920" },
      { a: "a avó, filha dele", b: "foge: refugiada" },
      { a: "Eliane Potiguara", b: "nasce no Rio, em 1950" }
    ];
    function monta(box) {
      var s = tela(box, W, H), e = { s: s };
      e.pb = chip(s, 170, 70, 320, 66, "Paraíba: terras potiguara", { fs: 24, borda: COR.titulo, cor: COR.titulo, peso: "800" });
      e.rj = chip(s, 1590, 70, 300, 66, "Rio de Janeiro", { fs: 24, borda: COR.forte, cor: COR.forte, peso: "800" });
      e.arco = el("path", { d: "M340 70 C 700 -10, 1060 -10, 1430 70", fill: "none", stroke: COR.ambar, "stroke-width": 6, "stroke-linecap": "round" }, s);
      e.L = e.arco.getTotalLength();
      e.arco.setAttribute("stroke-dasharray", e.L.toFixed(1));
      e.rot = txt(s, 885, 40, "migração forçada (a lavoura de algodão)", { "font-size": 24, fill: COR.ambar, "text-anchor": "middle" });
      e.ger = GER.map(function (q, i) {
        var g = el("g", {}, s), x = 300 + i * 580;
        el("rect", { x: x - 260, y: 140, width: 520, height: 100, rx: 22, fill: COR.branco, stroke: COR.lilas2, "stroke-width": 3 }, g);
        txt(g, x, 182, q.a, { "font-size": 27, fill: COR.titulo, "text-anchor": "middle" });
        txt(g, x, 220, q.b, { "font-size": 23, fill: COR.carvao, "text-anchor": "middle", "font-weight": "600" });
        if (i < 2) el("path", { d: "M" + (x + 268) + " 190 l34 0 m-12 -12 l12 12 l-12 12", fill: "none", stroke: COR.cinza, "stroke-width": 4, "stroke-linecap": "round" }, g);
        return g;
      });
      e.nos = el("g", {}, s);
      e.anel = el("ellipse", { cx: 880, cy: 384, rx: 44, ry: 44, fill: COR.clara, stroke: COR.forte, "stroke-width": 4 }, e.nos);
      e.eu = txt(e.nos, 880, 395, "eu", { "font-size": 30, fill: COR.escura, "text-anchor": "middle" });
      e.junto = [["os antepassados", 560], ["as mulheres, o povo", 1200]].map(function (p) {
        return txt(e.nos, p[1], 393, p[0], { "font-size": 26, fill: COR.forte, "text-anchor": "middle" });
      });
      e.nos2 = txt(e.nos, 1470, 395, "= nós", { "font-size": 32, fill: COR.forte });
      return e;
    }
    function desenha(e, t) {
      op(e.pb, faixa(t, 0, 0.5));
      var a = faixa(t, 0.6, 2.2);
      e.arco.setAttribute("stroke-dashoffset", (e.L * (1 - a)).toFixed(1));
      op(e.arco, a > 0.002 ? 1 : 0);
      op(e.rj, faixa(t, 2.0, 2.5));
      op(e.rot, faixa(t, 1.2, 1.9));
      e.ger.forEach(function (g, i) { op(g, faixa(t, 2.6 + i * 0.8, 3.1 + i * 0.8)); });
      var n = faixa(t, 5.2, 6.4);
      op(e.nos, faixa(t, 4.8, 5.2));
      e.anel.setAttribute("rx", (44 + 516 * n).toFixed(1));
      e.anel.setAttribute("ry", (44 + 26 * n).toFixed(1));
      e.junto.forEach(function (j, i) { op(j, faixa(t, 6.0 + i * 0.4, 6.5 + i * 0.4)); });
      op(e.nos2, faixa(t, 7.0, 7.6));
    }
    laco("ind-familia", monta, desenha, 8.0);
  })();

  /* ---------- 10. Não é paisagem, é parente ---------- */
  (function () {
    var W = 1760, H = 330;
    var LIN = [
      ["o rio", "paisagem", "o avô que ensinou a nadar"],
      ["a serra", "cenário", "o ombro largo da mãe"],
      ["a terra aberta", "buraco", "uma ferida na família"]
    ];
    function monta(box) {
      var s = tela(box, W, H), e = { s: s, l: [] };
      txt(s, 360, 30, "olhar de fora", { "font-size": 24, fill: COR.cinza, "text-anchor": "middle" });
      txt(s, 1180, 30, "olhar de dentro: parente", { "font-size": 24, fill: COR.forte, "text-anchor": "middle" });
      LIN.forEach(function (p, i) {
        var y = 96 + i * 96, g = el("g", {}, s);
        txt(g, 0, y, p[0], { "font-size": 30, fill: COR.titulo });
        var fora = el("g", {}, s);
        var w = txt(fora, 360, y, p[1], { "font-size": 30, fill: COR.cinza, "text-anchor": "middle", "font-weight": "700" });
        var risco = el("line", { x1: 280, y1: y - 10, x2: 280, y2: y - 10, stroke: COR.forte, "stroke-width": 5, "stroke-linecap": "round" }, s);
        var seta = el("g", {}, s);
        el("line", { x1: 500, y1: y - 10, x2: 640, y2: y - 10, stroke: COR.ambar, "stroke-width": 5, "stroke-linecap": "round" }, seta);
        el("path", { d: "M656 " + (y - 10) + " L638 " + (y - 20) + " L638 " + y + " Z", fill: COR.ambar }, seta);
        var dentro = el("g", {}, s);
        el("rect", { x: 700, y: y - 46, width: 960, height: 62, rx: 31, fill: COR.clara, stroke: COR.media, "stroke-width": 3 }, dentro);
        txt(dentro, 1180, y - 4, p[2], { "font-size": 30, fill: COR.escura, "text-anchor": "middle" });
        e.l.push({ g: g, fora: fora, risco: risco, seta: seta, dentro: dentro, w: w });
      });
      return e;
    }
    function desenha(e, t) {
      e.l.forEach(function (q, i) {
        var t0 = i * 2.0;
        op(q.g, faixa(t, t0, t0 + 0.4));
        op(q.fora, faixa(t, t0 + 0.3, t0 + 0.7));
        var r = faixa(t, t0 + 0.8, t0 + 1.2);
        q.risco.setAttribute("x2", (280 + 160 * r).toFixed(1));
        op(q.risco, r > 0.01 ? 1 : 0);
        op(q.seta, faixa(t, t0 + 1.1, t0 + 1.4));
        op(q.dentro, faixa(t, t0 + 1.3, t0 + 1.8));
      });
    }
    laco("ind-parente", monta, desenha, 6.2);
  })();

  /* ---------- 11. O rótulo "índio" se desfaz nos nomes dos povos ---------- */
  (function () {
    var W = 1760, H = 340, CX = 880, CY = 90;
    var POVOS = [["Potiguara", 190], ["Kambeba", 520], ["Munduruku", 880], ["Krenak", 1240], ["e mais de 300 povos", 1530]];
    function monta(box) {
      var s = tela(box, W, H), e = { s: s };
      e.rot = chip(s, CX, CY, 300, 76, "“índio”", { fs: 34, borda: COR.cinza, cor: COR.cinza, peso: "800" });
      e.sub = txt(s, CX, CY + 76, "um nome só, dado de fora", { "font-size": 24, fill: COR.cinza, "text-anchor": "middle", "font-weight": "700" });
      e.p = POVOS.map(function (p, i) {
        var g = chip(s, 0, 0, i === 4 ? 330 : 240, 66, p[0], { fs: 28, borda: COR.forte, cor: COR.escura, fundo: COR.clara, peso: "800" });
        return { g: g, x: p[1] };
      });
      e.leg = txt(s, CX, 320, "Cada autor se apresenta pelo nome do seu povo.", { "font-size": 27, fill: COR.escura, "text-anchor": "middle" });
      return e;
    }
    function desenha(e, t) {
      var some = faixa(t, 1.4, 2.2);
      op(e.rot, faixa(t, 0, 0.5) * (1 - 0.7 * some));
      op(e.sub, faixa(t, 0.5, 1.0) * (1 - some));
      e.rot._r.setAttribute("stroke-dasharray", some > 0.5 ? "10 8" : "none");
      e.p.forEach(function (q, i) {
        var a = faixa(t, 1.8 + i * 0.35, 2.6 + i * 0.35);
        var x = CX + (q.x - CX) * a, y = CY + (220 - CY) * a;
        q.g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")");
        op(q.g, a);
      });
      op(e.leg, faixa(t, 4.2, 5.0));
    }
    laco("ind-indio", monta, desenha, 5.2);
  })();
})();
