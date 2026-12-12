/* Animações do Português do PISM I: Argumentação (Leitura e interpretação, 1.9). Prefixo ar-.
   Em Português, a "figura que se move" mostra o conteúdo: o argumento que sustenta a tese, o peso de cada razão,
   a marca de opinião que acende no texto.
   Regra: só se movem na tela aberta e depois que a figura aparece; ao sair, o motor chama zera.
   Cada figura se monta uma vez e fica parada no quadro final (nada de piscar em laço).
   Com prefers-reduced-motion, cada figura aparece direto no quadro final.
   - ar-marca: (cópia da gn-marca do Português do IF) elementos com data-marca="1", "2"... acendem em ordem
       (marca-texto rosa); depois aparecem os com data-surge.
   - ar-pilares: a tese como o telhado que os argumentos sustentam. Primeiro o chão (o tema), depois sobem os
       pilares (os argumentos, data-a1, data-a2) e por fim o telhado (a tese, data-tese) desce e se apoia neles.
       Textos: data-tema, data-a1, data-a2, data-tese.
   - ar-balanca: a força dos argumentos. A tese (data-tese) fica num prato; os argumentos (data-args="texto|peso;...")
       caem um a um no outro prato, e a balança só sobe o quanto eles pesam. Peso 0 vira um balão que nem encosta
       no prato ("Todo mundo sabe"). No fim aparece o veredito (data-veredito). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#E8408A", forte: "#CC2A72", escura: "#4A0F2B", clara: "#FFE8F1", media: "#F7B8D2",
              roxo: "#6551D1", titulo: "#3F2FA0", lilas: "#F1EEFD", linha: "#BFB6E6", amarelo: "#FFD10C",
              carvao: "#292B2C", cinza: "#5E5A70", branco: "#FFFFFF" };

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
  /* quebra o texto em linhas de até n letras */
  function quebra(s, n) {
    var linhas = [], atual = "";
    String(s || "").split(/\s+/).forEach(function (p) {
      if (!p) return;
      if (atual && (atual + " " + p).length > n) { linhas.push(atual); atual = p; }
      else atual = atual ? atual + " " + p : p;
    });
    if (atual) linhas.push(atual);
    return linhas;
  }
  /* várias linhas centradas em (x, yMeio) */
  function bloco(pai, x, yMeio, s, n, tam, at) {
    var ls = quebra(s, n), alt = tam * 1.25;
    var y0 = yMeio - (ls.length - 1) * alt / 2 + tam * 0.35;
    var g = el("g", {}, pai);
    ls.forEach(function (l, i) { txt(g, x, y0 + i * alt, l, Object.assign({ "text-anchor": "middle", "font-size": String(tam) }, at || {})); });
    return g;
  }
  function reduz() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function suave(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function faixa(t, a, b) { return suave((t - a) / (b - a)); }
  function tela(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE, "aria-hidden": "true" }, box);
  }

  /* Fábrica: monta(box) devolve o estado (com fim = duração); desenha(estado, t em segundos). */
  function laco(nome, monta, desenha) {
    window.QuarksAnimacoes[nome] = {
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 999); },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 999); },
      roda: function (box) {
        var e = box._estado = monta(box);
        if (reduz()) { desenha(e, 999); return; }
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

  /* ---------- 1. Marca-texto (cópia da gn-marca) ---------- */
  (function () {
    var PASSO = 1.1;
    laco("ar-marca", function (box) {
      var marcas = [].slice.call(box.querySelectorAll("[data-marca]"));
      var surgem = [].slice.call(box.querySelectorAll("[data-surge]"));
      var n = 0;
      marcas.forEach(function (m) {
        n = Math.max(n, +m.getAttribute("data-marca"));
        m.style.borderRadius = "8px"; m.style.padding = "0 4px"; m.style.transition = "none";
      });
      surgem.forEach(function (s) { s.style.transition = "none"; });
      return { marcas: marcas, surgem: surgem, n: n, fim: n * PASSO + 0.2 + surgem.length * 0.7 + 0.8 };
    }, function (e, t) {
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
    });
  })();

  /* ---------- 2. A tese sustentada pelos argumentos ---------- */
  (function () {
    var W = 1180, H = 560;
    var PIL = [{ x: 330 }, { x: 850 }], PW = 340, PTOPO = 230, PBASE = 470;
    laco("ar-pilares", function (box) {
      var svg = tela(box, W, H);
      var chao = el("g", {}, svg);
      el("rect", { x: 70, y: PBASE, width: W - 140, height: 76, rx: 18, fill: COR.lilas, stroke: COR.linha, "stroke-width": 3 }, chao);
      bloco(chao, W / 2, PBASE + 38, box.getAttribute("data-tema") || "", 70, 26, { fill: COR.titulo });
      var pilares = [];
      PIL.forEach(function (p, i) {
        var g = el("g", {}, svg);
        var corpo = el("rect", { x: p.x - PW / 2, y: PTOPO, width: PW, height: PBASE - PTOPO, rx: 14, fill: COR.branco, stroke: COR.d, "stroke-width": 5 }, g);
        var rot = el("g", {}, g);
        txt(rot, p.x, PTOPO + 42, "Argumento " + (i + 1), { "text-anchor": "middle", "font-size": "24", fill: COR.forte });
        bloco(rot, p.x, PTOPO + 140, box.getAttribute("data-a" + (i + 1)) || "", 22, 25, { fill: COR.carvao, "font-weight": "700" });
        pilares.push({ g: g, corpo: corpo, rot: rot });
      });
      var teto = el("g", {}, svg);
      el("path", { d: "M50 " + PTOPO + " L" + (W / 2) + " 30 L" + (W - 50) + " " + PTOPO + " Z", fill: COR.clara, stroke: COR.d, "stroke-width": 5, "stroke-linejoin": "round" }, teto);
      txt(teto, W / 2, 118, "TESE", { "text-anchor": "middle", "font-size": "26", fill: COR.forte });
      bloco(teto, W / 2, 178, box.getAttribute("data-tese") || "", 48, 26, { fill: COR.escura });
      return { chao: chao, pilares: pilares, teto: teto, fim: 4.6 };
    }, function (e, t) {
      e.chao.setAttribute("opacity", faixa(t, 0.2, 0.8).toFixed(3));
      e.pilares.forEach(function (p, i) {
        var a = faixa(t, 1.0 + i * 0.8, 1.8 + i * 0.8);
        var h = (PBASE - PTOPO) * a;
        p.corpo.setAttribute("y", (PBASE - h).toFixed(1));
        p.corpo.setAttribute("height", Math.max(h, 0.01).toFixed(1));
        p.g.setAttribute("opacity", a > 0 ? "1" : "0");
        p.rot.setAttribute("opacity", faixa(t, 1.6 + i * 0.8, 2.1 + i * 0.8).toFixed(3));
      });
      var b = faixa(t, 3.0, 4.0);
      e.teto.setAttribute("opacity", faixa(t, 3.0, 3.4).toFixed(3));
      e.teto.setAttribute("transform", "translate(0 " + (-60 * (1 - b)).toFixed(1) + ")");
    });
  })();

  /* ---------- 3. A balança: quanto pesa cada argumento ---------- */
  (function () {
    var W = 1180, H = 600;
    var P = { x: 590, y: 250 }, L = 360, PEND = 140, MAX = 14 * Math.PI / 180, TESE = 1;
    function angulo(soma) { var d = (soma - TESE) * 0.9; return Math.max(-MAX, Math.min(MAX, d * MAX)); }
    laco("ar-balanca", function (box) {
      var svg = tela(box, W, H);
      var args = (box.getAttribute("data-args") || "").split(";").filter(Boolean).map(function (s) {
        var p = s.split("|"); return { t: p[0], w: +(p[1] || 0) };
      });
      /* base */
      el("path", { d: "M" + (P.x - 90) + " " + (H - 10) + " L" + P.x + " " + (P.y + 10) + " L" + (P.x + 90) + " " + (H - 10) + " Z", fill: COR.lilas, stroke: COR.linha, "stroke-width": 4, "stroke-linejoin": "round" }, svg);
      var braco = el("line", { stroke: COR.titulo, "stroke-width": 10, "stroke-linecap": "round" }, svg);
      el("circle", { cx: P.x, cy: P.y, r: 14, fill: COR.amarelo, stroke: COR.titulo, "stroke-width": 4 }, svg);
      function prato(cor) {
        var g = el("g", {}, svg);
        var fio1 = el("line", { stroke: COR.linha, "stroke-width": 3 }, g), fio2 = el("line", { stroke: COR.linha, "stroke-width": 3 }, g);
        var pr = el("path", { fill: cor, stroke: COR.titulo, "stroke-width": 4 }, g);
        var cont = el("g", {}, g);
        return { g: g, fio1: fio1, fio2: fio2, pr: pr, cont: cont };
      }
      var esq = prato(COR.clara), dir = prato(COR.lilas);
      /* a tese, no prato da esquerda */
      var tb = el("g", {}, esq.cont);
      el("rect", { x: -150, y: -118, width: 300, height: 112, rx: 14, fill: COR.branco, stroke: COR.d, "stroke-width": 5 }, tb);
      bloco(tb, 0, -62, box.getAttribute("data-tese") || "", 20, 24, { fill: COR.escura });
      /* os argumentos, no prato da direita */
      var blocos = args.map(function (a, i) {
        var g = el("g", {}, dir.cont);
        var balao = a.w <= 0;
        el("rect", { x: -150, y: -58, width: 300, height: 52, rx: balao ? 26 : 10, fill: COR.branco, stroke: balao ? COR.cinza : COR.titulo, "stroke-width": 3, "stroke-dasharray": balao ? "8 7" : "none" }, g);
        txt(g, 0, -24, a.t, { "text-anchor": "middle", "font-size": "23", fill: balao ? COR.cinza : COR.titulo });
        if (balao) el("line", { x1: 0, y1: -6, x2: 0, y2: 30, stroke: COR.cinza, "stroke-width": 2, "stroke-dasharray": "4 5" }, g);
        return { g: g, a: a, alvo: balao ? -(i * 60) - 70 : -(i * 60) };
      });
      var ver = txt(svg, P.x, 40, box.getAttribute("data-veredito") || "", { "text-anchor": "middle", "font-size": "28", fill: COR.forte, opacity: 0 });
      var n = args.length;
      return { braco: braco, esq: esq, dir: dir, blocos: blocos, ver: ver, fim: 1.0 + n * 1.4 + 1.2 };
    }, function (e, t) {
      var soma = 0;
      e.blocos.forEach(function (b, i) {
        var a = faixa(t, 1.0 + i * 1.4, 1.8 + i * 1.4);
        soma += b.a.w * a;
        b.g.setAttribute("opacity", faixa(t, 1.0 + i * 1.4, 1.3 + i * 1.4).toFixed(3));
        b.g.setAttribute("transform", "translate(0 " + (b.alvo - 160 * (1 - a)).toFixed(1) + ")");
      });
      var th = angulo(soma);
      var cx = L * Math.cos(th), cy = L * Math.sin(th);
      var xe = P.x - cx, ye = P.y - cy, xd = P.x + cx, yd = P.y + cy;
      e.braco.setAttribute("x1", xe.toFixed(1)); e.braco.setAttribute("y1", ye.toFixed(1));
      e.braco.setAttribute("x2", xd.toFixed(1)); e.braco.setAttribute("y2", yd.toFixed(1));
      [[e.esq, xe, ye], [e.dir, xd, yd]].forEach(function (q) {
        var p = q[0], x = q[1], y = q[2], yp = y + PEND;
        p.fio1.setAttribute("x1", x); p.fio1.setAttribute("y1", y); p.fio1.setAttribute("x2", x - 150); p.fio1.setAttribute("y2", yp);
        p.fio2.setAttribute("x1", x); p.fio2.setAttribute("y1", y); p.fio2.setAttribute("x2", x + 150); p.fio2.setAttribute("y2", yp);
        p.pr.setAttribute("d", "M" + (x - 165) + " " + yp + " Q" + x + " " + (yp + 50) + " " + (x + 165) + " " + yp + " Z");
        p.cont.setAttribute("transform", "translate(" + x.toFixed(1) + " " + yp.toFixed(1) + ")");
      });
      e.ver.setAttribute("opacity", faixa(t, e.fim - 1.0, e.fim - 0.4).toFixed(3));
    });
  })();
})();
