/* Animações de Português do IF: Relação entre textos (3.2 Texto, imagem e dados) e Coerência e coesão
   (4.1 Tese e argumentação e 4.2 Coesão e coerência). Prefixo cs-.
   Em Português, a "figura que se move" mostra o conteúdo: a palavra que acende como pista, a seta que liga a
   retomada ao termo retomado, a barra do gráfico que cresce até o valor e mostra o exagero do eixo cortado.
   Regra: só se move a tela aberta e depois que a figura aparece; ao sair, o motor chama zera.
   Cada figura anda uma vez e fica parada no quadro final (nada de piscar em laço).
   Com prefers-reduced-motion, cada figura aparece direto no quadro final.
   - cs-marca: cópia do lt-marca do piloto. Elementos com data-marca="1", "2"... acendem em ordem (marca-texto rosa);
       depois aparecem os elementos com data-surge (a conclusão).
   - cs-retoma: setas de retomada (coesão referencial). Quando a retomada está numa linha abaixo do termo, a seta sobe pelo vão
       entre as linhas e chega por baixo dele (não risca o texto; mesma lógica do cc-retoma do PISM I). Em volta de um texto, cada termo retomado leva data-alvo="k" (ou "k1 k2", se é retomado mais de uma vez)
       e cada retomada (pronome, sinônimo) leva data-ref="k". Em ordem, a retomada acende, uma seta curva sai dela e
       volta até o termo que ela retoma, e o termo acende também. Elementos data-surge aparecem no fim.
   - cs-graficos: os dois gráficos das bicicletas (apostila 3.2): mesmos números (1.000 e 1.050), eixo começando em 990
       (A) e em 0 (B). As barras sobem juntas; no A a de 2024 parece enorme, no B a diferença aparece do tamanho real.
   - cs-agua: o gráfico de barras do consumo de água na casa de Ana (apostila 3.2): as barras crescem uma a uma
       até 200, 120, 80, 60 e 40 litros, com as porcentagens; o banho em rosa; o total e a observação entram no fim.
   - cs-celulares: a figura da questão de 2016 descrita em desenho simples: uma fila de pessoas curvadas, cada uma
       olhando para a tela acesa do celular; as telas acendem uma a uma (o desligamento do mundo em volta). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#E8408A", forte: "#CC2A72", escura: "#4A0F2B", clara: "#FFE8F1", media: "#F7B8D2",
              roxo: "#6551D1", titulo: "#3F2FA0", lilas: "#F1EEFD", linha: "#BFB6E6", amarelo: "#FFD10C",
              carvao: "#292B2C", cinza: "#5E5A70", barra: "#8B8898", branco: "#FFFFFF" };

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": "700", "font-size": "24", fill: COR.carvao }, at || {}), pai);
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
  function milhar(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "."); }

  /* Fábrica: monta(box) devolve o estado; desenha(estado, t em segundos); fim = instante mostrado parado. */
  function laco(nome, monta, desenha, fim) {
    window.QuarksAnimacoes[nome] = {
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, fim); },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, fim); },
      roda: function (box) {
        var e = box._estado = monta(box);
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

  /* ---------- 1. Marca-texto (cópia do lt-marca) ---------- */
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
    window.QuarksAnimacoes["cs-marca"] = {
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

  /* ---------- 2. Setas de retomada ---------- */
  (function () {
    var PASSO = 1.6;
    function pinta(m, a, forte) {
      m.style.backgroundColor = "rgba(" + (forte ? "247,184,210" : "241,238,253") + "," + (0.95 * a).toFixed(3) + ")";
      m.style.boxShadow = a > 0 ? "0 3px 0 0 rgba(" + (forte ? "204,42,114" : "101,81,209") + "," + (0.9 * a).toFixed(3) + ")" : "none";
    }
    function monta(box) {
      var refs = [].slice.call(box.querySelectorAll("[data-ref]"));
      var alvos = [].slice.call(box.querySelectorAll("[data-alvo]"));
      var surgem = [].slice.call(box.querySelectorAll("[data-surge]"));
      if (getComputedStyle(box).position === "static") box.style.position = "relative";
      var velho = box.querySelector(":scope > svg.cs-setas");
      if (velho) velho.remove();
      var svg = el("svg", { "class": "cs-setas", "aria-hidden": "true", style: "position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;pointer-events:none" });
      box.appendChild(svg);
      [].concat(refs, alvos).forEach(function (m) { m.style.borderRadius = "8px"; m.style.padding = "0 4px"; });
      var n = 0;
      refs.forEach(function (r) { n = Math.max(n, +r.getAttribute("data-ref")); });
      return { box: box, svg: svg, refs: refs, alvos: alvos, surgem: surgem, n: n, setas: null };
    }
    function medeSetas(e) {
      /* posições medidas na tela já montada; o palco pode estar em escala, por isso divide pela escala */
      var caixa = e.box.getBoundingClientRect();
      var esc = e.box.offsetWidth ? caixa.width / e.box.offsetWidth : 1;
      if (!esc) esc = 1;
      e.svg.innerHTML = "";
      var defs = el("defs", {}, e.svg);
      var mk = el("marker", { id: "cs-ponta-" + Math.random().toString(36).slice(2, 7), viewBox: "0 0 10 10", refX: "8", refY: "5", markerWidth: "7", markerHeight: "7", orient: "auto-start-reverse" }, defs);
      el("path", { d: "M0 0 L10 5 L0 10 z", fill: COR.forte }, mk);
      var idm = mk.getAttribute("id");
      e.setas = e.refs.map(function (r) {
        var k = r.getAttribute("data-ref");
        var alvo = e.alvos.filter(function (a) { return a.getAttribute("data-alvo").split(/\s+/).indexOf(k) >= 0; })[0];
        if (!alvo) return null;
        var rr = r.getBoundingClientRect(), ra = alvo.getBoundingClientRect();
        var x1 = (rr.left + rr.width / 2 - caixa.left) / esc, y1 = (rr.top - caixa.top) / esc - 2;
        var x2 = (ra.left + ra.width / 2 - caixa.left) / esc, y2 = (ra.top - caixa.top) / esc - 2;
        var mesmo = Math.abs(y1 - y2) < 8;
        var d;
        if (mesmo || y1 < y2) {
          var alto = Math.min(y1, y2) - (mesmo ? 40 : 30) - 22 * ((+k - 1) % 4);
          d = "M" + x1.toFixed(1) + " " + y1.toFixed(1) + " C" + x1.toFixed(1) + " " + alto.toFixed(1) + " " + x2.toFixed(1) + " " + alto.toFixed(1) + " " + x2.toFixed(1) + " " + y2.toFixed(1);
        } else {
          /* retomada numa linha de baixo: a seta sobe pelo vão entre as linhas e chega por baixo do termo (não risca o texto) */
          var yb = (ra.bottom - caixa.top) / esc + 4, meio = (y1 + yb) / 2;
          d = "M" + x1.toFixed(1) + " " + y1.toFixed(1) + " C" + x1.toFixed(1) + " " + meio.toFixed(1) + " " + x2.toFixed(1) + " " + meio.toFixed(1) + " " + x2.toFixed(1) + " " + yb.toFixed(1);
        }
        var p = el("path", { d: d, fill: "none", stroke: COR.forte, "stroke-width": "4", "stroke-linecap": "round", "marker-end": "url(#" + idm + ")" }, e.svg);
        var L = p.getTotalLength ? p.getTotalLength() : 400;
        p.setAttribute("stroke-dasharray", L.toFixed(1));
        p.setAttribute("stroke-dashoffset", L.toFixed(1));
        return { k: +k, ref: r, alvo: alvo, p: p, L: L };
      });
    }
    function desenha(e, t) {
      if (!e.setas) medeSetas(e);
      e.setas.forEach(function (s) {
        if (!s) return;
        var t0 = (s.k - 1) * PASSO;
        var a1 = faixa(t, t0, t0 + 0.4);
        var a2 = faixa(t, t0 + 0.4, t0 + 1.1);
        var a3 = faixa(t, t0 + 1.0, t0 + 1.4);
        pinta(s.ref, a1, true);
        s.p.setAttribute("stroke-dashoffset", (s.L * (1 - a2)).toFixed(1));
        s.p.style.opacity = a2 > 0 ? 1 : 0;
        pinta(s.alvo, a3, false);
      });
      var t1 = e.n * PASSO + 0.2;
      e.surgem.forEach(function (s, i) {
        var a = faixa(t, t1 + i * 0.7, t1 + i * 0.7 + 0.7);
        s.style.opacity = a.toFixed(3);
        s.style.transform = "translateY(" + (12 * (1 - a)).toFixed(1) + "px)";
      });
    }
    function fimDe(e) { return e.n * PASSO + 0.2 + e.surgem.length * 0.7 + 0.8; }
    window.QuarksAnimacoes["cs-retoma"] = {
      inicia: function (box) { var e = box._estado = monta(box); requestAnimationFrame(function () { if (box._estado === e) desenha(e, 99); }); },
      zera: function (box) { var e = box._estado = monta(box); requestAnimationFrame(function () { if (box._estado === e) desenha(e, 99); }); },
      roda: function (box) {
        var e = box._estado = monta(box);
        var fim = fimDe(e);
        requestAnimationFrame(function () {
          if (box._estado !== e) return;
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
        });
      }
    };
  })();

  /* ---------- 3. Os dois gráficos das bicicletas ---------- */
  laco("cs-graficos", function (box) {
    var s = tela(box, 1160, 470);
    function grafico(ox, titulo, base, topo, passos, rotulos) {
      var g = el("g", { transform: "translate(" + ox + " 0)" }, s);
      var x0 = 120, y0 = 400, alt = 320, larg = 380;
      txt(g, x0 + larg / 2, 34, titulo, { "text-anchor": "middle", "font-size": "26", "font-weight": "800", fill: COR.escura });
      el("line", { x1: x0, y1: y0, x2: x0 + larg, y2: y0, stroke: COR.carvao, "stroke-width": 3 }, g);
      el("line", { x1: x0, y1: y0, x2: x0, y2: y0 - alt - 10, stroke: COR.carvao, "stroke-width": 3 }, g);
      rotulos.forEach(function (v) {
        var y = y0 - (v - base) / (topo - base) * alt;
        el("line", { x1: x0 - 8, y1: y, x2: x0, y2: y, stroke: COR.carvao, "stroke-width": 2 }, g);
        txt(g, x0 - 14, y + 8, milhar(v), { "text-anchor": "end", "font-size": "24", "font-weight": "600" });
      });
      var barras = [{ ano: "2023", v: 1000, cor: COR.barra, x: x0 + 40 }, { ano: "2024", v: 1050, cor: COR.d, x: x0 + 220 }];
      var objs = barras.map(function (b) {
        var r = el("rect", { x: b.x, width: 120, y: y0, height: 0, fill: b.cor, rx: 4 }, g);
        var l = txt(g, b.x + 60, y0, milhar(b.v), { "text-anchor": "middle", "font-size": "24", "font-weight": "800", fill: COR.carvao });
        txt(g, b.x + 60, y0 + 36, b.ano, { "text-anchor": "middle", "font-size": "24", "font-weight": "700" });
        return { r: r, l: l, h: (b.v - base) / (topo - base) * alt, y0: y0 };
      });
      return objs;
    }
    var a = grafico(0, "Gráfico A: eixo começa em 990", 990, 1070, null, [990, 1010, 1030, 1050, 1070]);
    var b = grafico(580, "Gráfico B: eixo começa em 0", 0, 1200, null, [0, 300, 600, 900, 1200]);
    return { barras: a.concat(b) };
  }, function (e, t) {
    var k = faixa(t, 0.3, 2.6);
    e.barras.forEach(function (o) {
      var h = o.h * k;
      o.r.setAttribute("y", (o.y0 - h).toFixed(1));
      o.r.setAttribute("height", h.toFixed(1));
      o.l.setAttribute("y", (o.y0 - h - 12).toFixed(1));
      o.l.style.opacity = faixa(t, 2.2, 2.8).toFixed(3);
    });
  }, 3.0);

  /* ---------- 4. O consumo de água na casa de Ana ---------- */
  laco("cs-agua", function (box) {
    var s = tela(box, 1100, 600);
    txt(s, 0, 36, "Para onde vai a água da casa de Ana (litros por dia)", { "font-size": "30", "font-weight": "800", fill: COR.escura });
    var dados = [["Banho", 200, 40], ["Descarga", 120, 24], ["Lavar roupa", 80, 16], ["Cozinhar e lavar louça", 60, 12], ["Outros usos", 40, 8]];
    var x0 = 360, esc = 2.6;
    var barras = dados.map(function (d, i) {
      var y = 80 + i * 92;
      txt(s, x0 - 16, y + 42, d[0], { "text-anchor": "end", "font-size": "26", "font-weight": "600" });
      var r = el("rect", { x: x0, y: y + 8, height: 56, width: 0, fill: i === 0 ? COR.d : COR.barra, rx: 4 }, s);
      var l = txt(s, x0, y + 46, d[1] + " L  (" + d[2] + "%)", { "font-size": "26", "font-weight": "700" });
      return { r: r, l: l, w: d[1] * esc, i: i };
    });
    var obs = txt(s, 0, 580, "Dados inventados para o exemplo.", { "font-size": "22", "font-weight": "500", fill: COR.cinza });
    var tot = txt(s, 1100, 580, "Total por dia: 500 litros", { "text-anchor": "end", "font-size": "30", "font-weight": "800", fill: COR.forte });
    return { barras: barras, obs: obs, tot: tot };
  }, function (e, t) {
    e.barras.forEach(function (b) {
      var a = faixa(t, 0.3 + b.i * 0.5, 1.1 + b.i * 0.5);
      b.r.setAttribute("width", (b.w * a).toFixed(1));
      b.l.setAttribute("x", (360 + b.w * a + 14).toFixed(1));
      b.l.style.opacity = faixa(t, 0.8 + b.i * 0.5, 1.2 + b.i * 0.5).toFixed(3);
    });
    var f = faixa(t, 3.2, 3.8);
    e.obs.style.opacity = f.toFixed(3);
    e.tot.style.opacity = f.toFixed(3);
  }, 4.0);

  /* ---------- 5. As pessoas presas à tela do celular (descrição da figura de 2016) ---------- */
  laco("cs-celulares", function (box) {
    var s = tela(box, 760, 360);
    el("rect", { x: 0, y: 300, width: 760, height: 8, rx: 4, fill: COR.linha }, s);
    var telas = [];
    for (var i = 0; i < 5; i++) {
      var x = 70 + i * 150, h = i % 2 ? 0 : 10;
      var g = el("g", { transform: "translate(" + x + " " + h + ")" }, s);
      /* corpo curvado para a frente */
      el("path", { d: "M0 290 L14 190 Q18 150 48 120", stroke: COR.cinza, "stroke-width": 16, "stroke-linecap": "round", fill: "none" }, g);
      el("path", { d: "M14 200 L-6 290 M14 200 L30 290", stroke: COR.cinza, "stroke-width": 12, "stroke-linecap": "round", fill: "none" }, g);
      el("circle", { cx: 62, cy: 104, r: 22, fill: COR.cinza }, g);
      el("path", { d: "M40 140 Q66 160 82 150", stroke: COR.cinza, "stroke-width": 10, "stroke-linecap": "round", fill: "none" }, g);
      var tl = el("rect", { x: 78, y: 132, width: 22, height: 34, rx: 4, fill: COR.carvao, transform: "rotate(-25 89 149)" }, g);
      telas.push({ tl: tl, i: i });
    }
    return { telas: telas };
  }, function (e, t) {
    e.telas.forEach(function (o) {
      var a = faixa(t, 0.3 + o.i * 0.45, 0.8 + o.i * 0.45);
      o.tl.setAttribute("fill", a > 0.5 ? COR.d : COR.carvao);
    });
  }, 3.0);
})();
