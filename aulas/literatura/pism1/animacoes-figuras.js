/* Animações de Literatura do PISM I: Figuras de linguagem (1.3 da apostila; linguagem poética).
   Em Literatura, a figura que se move mostra uma RELAÇÃO do texto: o que passa de uma palavra para outra
   (metáfora e metonímia), os sentidos que se cruzam (sinestesia), o som que se repete e põe a cena em movimento.
   Regra: só se movem na tela aberta; ao sair da tela, o motor chama zera. Cada figura toca uma vez e fica parada
   no quadro final (nada de piscar em laço). Com prefers-reduced-motion, quadro final direto.
   Cores da Literatura (#D62839), com marca-texto creme: o vermelho da disciplina é quase o de "errado".
   Prefixo li- (Literatura) e nomes só deste arquivo.
   - li-fmarca: os elementos data-marca="1", "2"... acendem em ordem (marca-texto creme); depois aparecem os data-surge.
   - li-transfere: data-modo="metafora": os traços da borboleta (leveza, brilho, voo) atravessam a ponte e chegam ao luar,
       e o "como" aparece riscado (a semelhança sem conectivo). data-modo="metonimia": no mesmo quadro (proximidade real),
       o instrumento fica no lugar da atividade: enxada → trabalho na terra; lápis → estudo e escrita.
   - li-sentidos: os cinco sentidos num círculo; as linhas ligam dois sentidos de cada vez ("voz macia": audição e tato;
       "cheiro doce": olfato e paladar; "grito vermelho": audição e visão).
   - li-som: no verso "Que a brisa do Brasil beija e balança,", os "b" acendem um a um e a bandeira balança a cada "b". */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#D62839", forte: "#B81D2D", escura: "#4D0F17", clara: "#FDE7E9", creme: "#FFF4C2", ouro: "#C99A00",
              roxo: "#6551D1", titulo: "#3F2FA0", lilas: "#F1EEFD", linha: "#BFB6E6", amarelo: "#FFD10C",
              carvao: "#292B2C", cinza: "#5E5A70", branco: "#FFFFFF", verde: "#1F9D62" };

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": "800", "font-size": "34", fill: COR.titulo, "text-anchor": "middle" }, at || {}), pai);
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

  /* ---------- li-fmarca: marca-texto creme ---------- */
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
    registra("li-fmarca", monta, desenha, function (e) { return e.n * PASSO + 0.2 + e.surgem.length * 0.7 + 0.8; });
  })();

  /* ---------- li-transfere: metáfora (semelhança) e metonímia (proximidade) ---------- */
  (function () {
    function montaMetafora(s) {
      /* os dois mundos, longe um do outro */
      el("circle", { cx: 190, cy: 230, r: 150, fill: COR.lilas, stroke: COR.linha, "stroke-width": "4" }, s);
      el("circle", { cx: 810, cy: 230, r: 150, fill: COR.clara, stroke: COR.d, "stroke-width": "4" }, s);
      txt(s, 190, 120, "borboleta", { "font-size": "38", fill: COR.titulo });
      txt(s, 810, 120, "luar", { "font-size": "40", fill: COR.forte });
      /* a ponte */
      var ponte = el("path", { d: "M330 200 Q500 60 670 200", fill: "none", stroke: COR.d, "stroke-width": "6", "stroke-linecap": "round", "stroke-dasharray": "520", "stroke-dashoffset": "520" }, s);
      var como = el("g", { opacity: 0 }, s);
      txt(como, 500, 112, "como", { "font-size": "34", fill: COR.cinza, "font-weight": "700" });
      el("line", { x1: 455, y1: 102, x2: 545, y2: 102, stroke: COR.forte, "stroke-width": "5", "stroke-linecap": "round" }, como);
      var tracos = ["leveza", "brilho", "voo"].map(function (p, i) {
        var g = el("g", {}, s);
        el("rect", { x: -78, y: -26, width: 156, height: 52, rx: 26, fill: COR.branco, stroke: COR.d, "stroke-width": "3" }, g);
        txt(g, 0, 11, p, { "font-size": "28", fill: COR.forte });
        return { g: g, y0: 200 + i * 62 };
      });
      var leg = txt(s, 500, 440, "metáfora: o luar passa a ser a borboleta", { "font-size": "30", "font-weight": "700", fill: COR.carvao, opacity: 0 });
      return { modo: "metafora", ponte: ponte, como: como, tracos: tracos, leg: leg };
    }
    function desenhaMetafora(e, t) {
      var ap = faixa(t, 0.3, 1.3);
      e.ponte.setAttribute("stroke-dashoffset", (520 * (1 - ap)).toFixed(1));
      e.ponte.setAttribute("opacity", ap > 0.01 ? 1 : 0); /* sem o ponto solto da ponta redonda */
      e.tracos.forEach(function (c, i) {
        var a = faixa(t, 1.5 + i * 1.0, 2.5 + i * 1.0);
        /* da borboleta (190) ao luar (810), subindo pela ponte */
        var x = 190 + 620 * a;
        var y = c.y0 - Math.sin(Math.PI * a) * (c.y0 - 60);
        c.g.setAttribute("transform", "translate(" + x.toFixed(1) + "," + y.toFixed(1) + ")");
      });
      e.como.setAttribute("opacity", faixa(t, 4.7, 5.2).toFixed(3));
      e.leg.setAttribute("opacity", faixa(t, 5.3, 5.9).toFixed(3));
    }
    function montaMetonimia(s) {
      var quadro = el("rect", { x: 40, y: 40, width: 920, height: 330, rx: 34, fill: COR.lilas, stroke: COR.linha, "stroke-width": "4", "stroke-dasharray": "2600", "stroke-dashoffset": "2600" }, s);
      var rot = txt(s, 500, 92, "o mesmo mundo: uma coisa vem junto com a outra", { "font-size": "28", "font-weight": "700", fill: COR.cinza, opacity: 0 });
      function par(y, a, b) {
        var g = el("g", { opacity: 0 }, s);
        el("rect", { x: 90, y: y - 40, width: 270, height: 80, rx: 40, fill: COR.branco, stroke: COR.d, "stroke-width": "4" }, g);
        txt(g, 225, y + 12, a, { "font-size": "34", fill: COR.forte });
        el("path", { d: "M380 " + y + " H560", stroke: COR.titulo, "stroke-width": "5", "stroke-linecap": "round" }, g);
        el("path", { d: "M545 " + (y - 12) + " L565 " + y + " L545 " + (y + 12), stroke: COR.titulo, "stroke-width": "5", fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
        txt(g, 470, y - 16, "no lugar de", { "font-size": "26", "font-weight": "700", fill: COR.cinza });
        el("rect", { x: 585, y: y - 40, width: 330, height: 80, rx: 40, fill: COR.branco, stroke: COR.linha, "stroke-width": "4" }, g);
        txt(g, 750, y + 11, b, { "font-size": "30", fill: COR.titulo });
        return g;
      }
      var p1 = par(175, "enxada", "trabalho na terra");
      var p2 = par(290, "lápis", "estudo e escrita");
      var leg = txt(s, 500, 440, "metonímia: proximidade real, não semelhança", { "font-size": "30", "font-weight": "700", fill: COR.carvao, opacity: 0 });
      return { modo: "metonimia", quadro: quadro, rot: rot, p1: p1, p2: p2, leg: leg };
    }
    function desenhaMetonimia(e, t) {
      e.quadro.setAttribute("stroke-dashoffset", (2600 * (1 - faixa(t, 0.2, 1.4))).toFixed(1));
      e.rot.setAttribute("opacity", faixa(t, 1.2, 1.8).toFixed(3));
      [e.p1, e.p2].forEach(function (g, i) {
        var a = faixa(t, 2.0 + i * 1.4, 2.7 + i * 1.4);
        g.setAttribute("opacity", a.toFixed(3));
        g.setAttribute("transform", "translate(" + (-30 * (1 - a)).toFixed(1) + ",0)");
      });
      e.leg.setAttribute("opacity", faixa(t, 5.0, 5.6).toFixed(3));
    }
    function monta(box) {
      var s = tela(box, 1000, 470);
      return box.getAttribute("data-modo") === "metonimia" ? montaMetonimia(s) : montaMetafora(s);
    }
    function desenha(e, t) { if (e.modo === "metonimia") desenhaMetonimia(e, t); else desenhaMetafora(e, t); }
    registra("li-transfere", monta, desenha, function () { return 6.0; });
  })();

  /* ---------- li-sentidos: os sentidos que se cruzam ---------- */
  (function () {
    var NOMES = ["visão", "audição", "tato", "paladar", "olfato"];
    /* [sentido 1, sentido 2, exemplo, x e y do rótulo (fora dos círculos e perto da curva)] */
    var PARES = [[1, 2, "voz macia", 560, 345], [4, 3, "cheiro doce", 340, 345], [1, 0, "grito vermelho", 470, 205]];
    function monta(box) {
      var s = tela(box, 900, 560);
      var cx = 450, cy = 285, r = 215;
      var pos = NOMES.map(function (n, i) {
        var a = -Math.PI / 2 + i * 2 * Math.PI / 5;
        return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
      });
      var linhas = PARES.map(function (p) {
        var A = pos[p[0]], B = pos[p[1]];
        var mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2;
        /* a curva puxa para o centro */
        var qx = mx + (cx - mx) * 0.45, qy = my + (cy - my) * 0.45;
        var d = "M" + A.x.toFixed(1) + " " + A.y.toFixed(1) + " Q" + qx.toFixed(1) + " " + qy.toFixed(1) + " " + B.x.toFixed(1) + " " + B.y.toFixed(1);
        var l = el("path", { d: d, fill: "none", stroke: COR.d, "stroke-width": "6", "stroke-linecap": "round", "stroke-dasharray": "600", "stroke-dashoffset": "600" }, s);
        var lx = p[3], ly = p[4], w = 15 * (p[2].length + 2) + 24;
        var g = el("g", { opacity: 0 }, s);
        el("rect", { x: lx - w / 2, y: ly - 26, width: w, height: 50, rx: 25, fill: COR.creme, stroke: COR.ouro, "stroke-width": "2" }, g);
        txt(g, lx, ly + 10, "“" + p[2] + "”", { "font-size": "26", fill: COR.carvao, "font-weight": "800" });
        return { l: l, g: g, a: p[0], b: p[1] };
      });
      var nos = pos.map(function (p, i) {
        var g = el("g", {}, s);
        var c = el("circle", { cx: p.x, cy: p.y, r: 62, fill: COR.branco, stroke: COR.linha, "stroke-width": "4" }, g);
        txt(g, p.x, p.y + 10, NOMES[i], { "font-size": "26", fill: COR.titulo });
        return c;
      });
      return { linhas: linhas, nos: nos };
    }
    function desenha(e, t) {
      var ativos = {};
      e.linhas.forEach(function (L, i) {
        var a = faixa(t, 0.4 + i * 1.8, 1.4 + i * 1.8);
        L.l.setAttribute("stroke-dashoffset", (600 * (1 - a)).toFixed(1));
        L.l.setAttribute("opacity", a > 0.01 ? 1 : 0);
        L.g.setAttribute("opacity", faixa(t, 1.2 + i * 1.8, 1.7 + i * 1.8).toFixed(3));
        if (a > 0.05) { ativos[L.a] = true; ativos[L.b] = true; }
      });
      e.nos.forEach(function (c, i) {
        c.setAttribute("stroke", ativos[i] ? COR.d : COR.linha);
        c.setAttribute("fill", ativos[i] ? COR.clara : COR.branco);
      });
    }
    registra("li-sentidos", monta, desenha, function () { return 6.2; });
  })();

  /* ---------- li-som: os "b" que balançam a bandeira ---------- */
  (function () {
    function monta(box) {
      var bs = [].slice.call(box.querySelectorAll("[data-som]"));
      bs.forEach(function (b) { b.style.transition = "none"; b.style.borderRadius = "6px"; });
      var surgem = [].slice.call(box.querySelectorAll("[data-surge]"));
      surgem.forEach(function (s) { s.style.transition = "none"; });
      var alvo = box.querySelector(".bandeira");
      alvo.innerHTML = "";
      var s = el("svg", { viewBox: "0 0 300 260", width: "100%", height: "100%", style: "display:block;overflow:visible", "aria-hidden": "true" }, alvo);
      el("line", { x1: 60, y1: 20, x2: 60, y2: 250, stroke: COR.cinza, "stroke-width": "8", "stroke-linecap": "round" }, s);
      /* a bandeira "auriverde": pano verde, losango amarelo */
      var pano = el("path", { d: "", fill: "#1F9D62", stroke: "#146B43", "stroke-width": "4", "stroke-linejoin": "round" }, s);
      var losango = el("path", { d: "", fill: COR.amarelo }, s);
      return { bs: bs, surgem: surgem, pano: pano, losango: losango, n: bs.length };
    }
    function onda(amp, fase, x) { var k = (x - 60) / 210; return amp * k * Math.sin(fase + k * 3.2); }
    function losango(amp, fase) {
      var pts = [[82, 90], [165, 42], [248, 90], [165, 138]];
      return "M" + pts.map(function (q) { return q[0] + " " + (q[1] + onda(amp, fase, q[0])).toFixed(1); }).join(" L") + " Z";
    }
    function forma(amp, fase) {
      /* pano de 60..270 em x, 30..150 em y, com onda */
      var topo = [], base = [];
      for (var i = 0; i <= 10; i++) {
        var x = 60 + i * 21, k = i / 10;
        var dy = amp * k * Math.sin(fase + k * 3.2);
        topo.push(x.toFixed(1) + " " + (30 + dy).toFixed(1));
        base.unshift(x.toFixed(1) + " " + (150 + dy).toFixed(1));
      }
      return "M" + topo.join(" L") + " L" + base.join(" L") + " Z";
    }
    function desenha(e, t) {
      var PASSO = 1.2, amp = 0;
      e.bs.forEach(function (b, i) {
        var a = faixa(t, 0.4 + i * PASSO, 0.8 + i * PASSO);
        b.style.backgroundColor = "rgba(255,236,150," + (0.95 * a).toFixed(3) + ")";
        b.style.color = a > 0.5 ? COR.forte : "";
        /* cada "b" dá um empurrão na bandeira, que vai parando */
        var dt = t - (0.4 + i * PASSO);
        if (dt > 0 && dt < PASSO) amp = Math.max(amp, 18 * Math.sin(Math.PI * dt / PASSO));
      });
      var fim = 0.4 + e.n * PASSO;
      var fase = t * 5;
      if (t >= fim) { amp = 0; }
      e.pano.setAttribute("d", forma(amp, fase));
      e.losango.setAttribute("d", losango(amp, fase));
      e.surgem.forEach(function (s, i) {
        var a = faixa(t, fim + 0.2 + i * 0.7, fim + 0.9 + i * 0.7);
        s.style.opacity = a.toFixed(3);
        s.style.transform = "translateY(" + (12 * (1 - a)).toFixed(1) + "px)";
      });
    }
    registra("li-som", monta, desenha, function (e) { return 0.4 + e.n * 1.2 + 0.2 + e.surgem.length * 0.7 + 0.8; });
  })();
})();
