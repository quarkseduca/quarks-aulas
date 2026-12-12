/* Animações do Português do PISM I: Redação (Produção de texto, 7.1; Partes 1 e 2). Prefixo rd-.
   Em Português, a "figura que se move" mostra a operação de leitura e de escrita, nunca enfeite. Aqui: as informações
   de um texto que descem, cada uma, para o seu nível (tema, ideia principal, secundárias, detalhes); as três operações
   do resumo no próprio texto (o detalhe que se apaga, a lista que vira um termo geral, as frases que se juntam numa);
   as duas fontes comparadas linha a linha.
   Regras do repositório: só se move a tela aberta e depois que a figura aparece; ao sair, o motor chama zera.
   Cada figura roda uma vez e fica parada no quadro final (nada de piscar em laço).
   Com prefers-reduced-motion, cada figura aparece direto no quadro final.
   - rd-cena: as palavras de um trecho de HTML fazem, passo a passo, o que diz data-faz (marca, alvo, risca, some,
       encolhe, surge, cresce, seta). Detalhes abaixo.
   - rd-marca: marca-texto rosa (data-marca="1", "2"...), depois os data-surge.
   - rd-niveis: hierarquizar; data-niveis="Tema|Ideia principal|..." e data-itens="nível:texto|..." na ordem do texto. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#E8408A", forte: "#CC2A72", escura: "#4A0F2B", clara: "#FFE8F1", media: "#F7B8D2",
              roxo: "#6551D1", titulo: "#3F2FA0", lilas: "#F1EEFD", lilas2: "#E4DEFB", linha: "#BFB6E6", amarelo: "#FFD10C",
              carvao: "#292B2C", cinza: "#5E5A70", apagado: "#9A96AA", branco: "#FFFFFF", teal: "#0F8B8D", verde: "#1F9D62" };

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": "700", "font-size": "26", fill: COR.carvao }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function reduz() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function suave(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function faixa(t, a, b) { return suave((t - a) / (b - a)); }
  function mix(a, b, k) { return a + (b - a) * k; }
  function rgba(hex, a) {
    var n = parseInt(hex.slice(1), 16);
    return "rgba(" + (n >> 16) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + Math.max(0, Math.min(1, a)).toFixed(3) + ")";
  }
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

  /* ---------- Cena de texto: o que acontece com as palavras, passo a passo ----------
     Dentro do contêiner (data-anima="rd-cena"), cada elemento com data-k="n" (n = 1, 2, 3... ou 1.5) faz, no passo n,
     o que diz data-faz (uma ou mais ações, separadas por espaço):
       marca   marca-texto rosa (a pista, o pronome, a palavra que retoma);
       alvo    fundo lilás com risco roxo (o termo retomado, o antecedente);
       risca   a palavra é riscada e fica cinza (o que sai: apagamento, repetição);
       some    a palavra desaparece; com encolhe, o espaço dela fecha e o texto se junta;
       encolhe a largura vai a zero (use em trechos curtos, numa linha só);
       surge   aparece (comece o elemento com style="opacity:0"); com cresce, abre espaço no meio da frase;
       cresce  a largura vai de zero ao tamanho do elemento;
       seta    uma seta sai deste elemento e vai até o(s) elemento(s) com data-id igual a data-para (vários: separados
               por espaço); data-arco="baixo" faz a curva por baixo; data-duvida desenha a seta tracejada com "?"
               (as duas leituras de uma ambiguidade).
     Cada passo dura data-passo-s segundos (padrão 1,1). Fica parado no quadro final. */
  (function () {
    function mede(box, x, svg) {
      var rb = svg.getBoundingClientRect(), r = x.getBoundingClientRect();
      var k = box.offsetWidth ? box.getBoundingClientRect().width / box.offsetWidth : 1;
      if (!k) k = 1;
      return { x0: (r.left - rb.left) / k, y0: (r.top - rb.top) / k, x1: (r.right - rb.left) / k, y1: (r.bottom - rb.top) / k };
    }
    laco("rd-cena", function (box) {
      var velho = box.querySelector("svg.rd-setas");
      if (velho) velho.remove();
      var P = +(box.getAttribute("data-passo-s") || 1.1);
      var itens = [].slice.call(box.querySelectorAll("[data-k]")).map(function (x) {
        var faz = (x.getAttribute("data-faz") || "").split(/\s+/);
        x.style.transition = "none";
        var item = { el: x, k: +x.getAttribute("data-k"), faz: faz, w: 0 };
        if (faz.indexOf("marca") >= 0 || faz.indexOf("alvo") >= 0) { x.style.borderRadius = "8px"; x.style.boxDecorationBreak = "clone"; x.style.webkitBoxDecorationBreak = "clone"; }
        if (faz.indexOf("encolhe") >= 0 || faz.indexOf("cresce") >= 0) {
          x.style.display = "inline-block"; x.style.whiteSpace = "nowrap"; x.style.overflow = "hidden"; x.style.verticalAlign = "top";
          x.style.maxWidth = "none";
          item.w = x.scrollWidth + 2;
        }
        return item;
      });
      var n = 0;
      itens.forEach(function (i) { n = Math.max(n, i.k); });
      var svg = el("svg", { "class": "rd-setas", "aria-hidden": "true",
        style: "position:absolute;left:0;top:0;width:" + box.clientWidth + "px;height:" + box.clientHeight + "px;overflow:visible;pointer-events:none;z-index:3;" + FONTE });
      box.appendChild(svg);
      var setas = [];
      itens.forEach(function (i) {
        if (i.faz.indexOf("seta") < 0) return;
        (i.el.getAttribute("data-para") || "").split(/\s+/).forEach(function (id) {
          var alvo = box.querySelector('[data-id="' + id + '"]');
          if (!alvo) return;
          var duvida = i.el.hasAttribute("data-duvida");
          var g = el("g", {}, svg);
          var p = el("path", { fill: "none", stroke: duvida ? COR.roxo : COR.forte, "stroke-width": 4, "stroke-linecap": "round" }, g);
          var cab = el("path", { d: "M0 0 L-16 -9 L-16 9 Z", fill: duvida ? COR.roxo : COR.forte }, g);
          var q = duvida ? txt(g, 0, 0, "?", { "font-size": "34", "font-weight": "800", fill: COR.roxo, "text-anchor": "middle" }) : null;
          setas.push({ de: i.el, para: alvo, k: i.k, g: g, p: p, cab: cab, q: q, duvida: duvida, baixo: i.el.getAttribute("data-arco") === "baixo" });
        });
      });
      return { box: box, svg: svg, itens: itens, setas: setas, P: P, n: n, fim: n * P + 0.6 };
    }, function (e, t) {
      e.itens.forEach(function (i) {
        var a = faixa(t, (i.k - 1) * e.P, (i.k - 1) * e.P + 0.7);
        var s = i.el.style, f = i.faz;
        if (f.indexOf("marca") >= 0) {
          s.backgroundColor = "rgba(247,184,210," + (0.95 * a).toFixed(3) + ")";
          s.boxShadow = a > 0 ? "0 3px 0 0 rgba(204,42,114," + (0.9 * a).toFixed(3) + ")" : "none";
        }
        if (f.indexOf("alvo") >= 0) {
          s.backgroundColor = rgba("#E4DEFB", a);
          s.boxShadow = a > 0 ? "0 3px 0 0 " + rgba("#6551D1", 0.9 * a) : "none";
        }
        if (f.indexOf("risca") >= 0) {
          s.textDecorationLine = a > 0.05 ? "line-through" : "none";
          s.textDecorationColor = rgba(COR.forte, a);
          s.textDecorationThickness = "4px";
          s.color = a > 0 ? rgba("#8E8A9E", 0.4 + 0.6 * a) : "";
        }
        if (f.indexOf("some") >= 0) s.opacity = (1 - a).toFixed(3);
        if (f.indexOf("surge") >= 0) s.opacity = a.toFixed(3);
        if (f.indexOf("encolhe") >= 0) s.maxWidth = (i.w * (1 - a)).toFixed(1) + "px";
        if (f.indexOf("cresce") >= 0) s.maxWidth = (i.w * a).toFixed(1) + "px";
      });
      e.setas.forEach(function (s) {
        var t0 = (s.k - 1) * e.P + 0.25;
        var a = faixa(t, t0, t0 + 0.75);
        if (a <= 0.001) { s.g.setAttribute("opacity", "0"); return; }
        s.g.setAttribute("opacity", "1");
        var A = mede(e.box, s.de, e.svg), B = mede(e.box, s.para, e.svg);
        var xa = (A.x0 + A.x1) / 2, xb = (B.x0 + B.x1) / 2, ya, yb, yc, lift;
        lift = s.duvida ? Math.max(50, Math.min(150, 40 + 0.3 * Math.abs(xb - xa))) : Math.max(34, Math.min(110, 30 + 0.16 * Math.abs(xb - xa)));
        if (s.baixo) { ya = A.y1 + 4; yb = B.y1 + 6; yc = Math.max(ya, yb) + lift; }
        else { ya = A.y0 - 2; yb = B.y0 - 4; yc = Math.min(ya, yb) - lift; }
        var d = "M" + xa.toFixed(1) + " " + ya.toFixed(1) + " C" + xa.toFixed(1) + " " + yc.toFixed(1) + " " + xb.toFixed(1) + " " + yc.toFixed(1) + " " + xb.toFixed(1) + " " + yb.toFixed(1);
        s.p.setAttribute("d", d);
        var L = s.p.getTotalLength ? s.p.getTotalLength() : 400;
        if (s.duvida) {
          s.p.setAttribute("stroke-dasharray", "12 9");
          s.p.removeAttribute("stroke-dashoffset");
          s.g.setAttribute("opacity", a.toFixed(3));
        } else {
          s.p.setAttribute("stroke-dasharray", L.toFixed(1) + " " + (L + 10).toFixed(1));
          s.p.setAttribute("stroke-dashoffset", (L * (1 - a)).toFixed(1));
        }
        var ang = s.baixo ? -90 : 90;
        s.cab.setAttribute("transform", "translate(" + xb.toFixed(1) + " " + yb.toFixed(1) + ") rotate(" + ang + ")");
        s.cab.setAttribute("opacity", s.duvida ? "1" : faixa(a, 0.85, 1).toFixed(3));
        if (s.q) { s.q.setAttribute("x", ((xa + xb) / 2).toFixed(1)); s.q.setAttribute("y", (0.125 * ya + 0.75 * yc + 0.125 * yb + (s.baixo ? 34 : -12)).toFixed(1)); }
      });
    });
  })();

  /* ---------- Marca-texto rosa: pistas que acendem no próprio texto (como o cs-marca do Português do IF) ----------
     data-marca="1", "2"... acendem em ordem; depois aparecem os data-surge (comece-os com style="opacity:0"). */
  (function () {
    var PASSO = 1.1;
    laco("rd-marca", function (box) {
      var marcas = [].slice.call(box.querySelectorAll("[data-marca]"));
      var surge = [].slice.call(box.querySelectorAll("[data-surge]"));
      var n = 0;
      marcas.forEach(function (m) {
        n = Math.max(n, +m.getAttribute("data-marca"));
        m.style.borderRadius = "8px";
        m.style.padding = "0 4px";
        m.style.transition = "none";
        m.style.boxDecorationBreak = "clone";
        m.style.webkitBoxDecorationBreak = "clone";
      });
      surge.forEach(function (s) { s.style.transition = "none"; });
      return { marcas: marcas, surge: surge, n: n, fim: n * PASSO + 0.2 + surge.length * 0.7 + 0.8 };
    }, function (e, t) {
      e.marcas.forEach(function (m) {
        var k = +m.getAttribute("data-marca");
        var a = faixa(t, (k - 1) * PASSO, (k - 1) * PASSO + 0.6);
        m.style.backgroundColor = "rgba(247,184,210," + (0.95 * a).toFixed(3) + ")";
        m.style.boxShadow = a > 0 ? "0 3px 0 0 rgba(204,42,114," + (0.9 * a).toFixed(3) + ")" : "none";
      });
      var t1 = e.n * PASSO + 0.2;
      e.surge.forEach(function (s, i) {
        var a = faixa(t, t1 + i * 0.7, t1 + i * 0.7 + 0.7);
        s.style.opacity = a.toFixed(3);
        s.style.transform = "translateY(" + (12 * (1 - a)).toFixed(1) + "px)";
      });
    });
  })();

  /* ---------- Hierarquizar: cada informação vai para o seu nível ----------
     data-niveis="Tema|Ideia principal|Ideias secundárias|Detalhes" e data-itens="nível:texto|nível:texto|..." na ordem
     em que aparecem no texto (nível = 0, 1, 2...). No começo, as informações estão na ordem do texto, misturadas; depois,
     uma a uma, descem para o seu nível, do tema aos detalhes. Os detalhes ficam no último nível, apagados. */
  laco("rd-niveis", function (box) {
    var niveis = (box.getAttribute("data-niveis") || "Tema|Ideia principal|Ideias secundárias|Detalhes").split("|");
    var itens = (box.getAttribute("data-itens") || "").split("|").map(function (s) { var p = s.split(":"); return { n: +p[0], s: p.slice(1).join(":") }; });
    var W = 1280, FS = 27, CH = 54, GAP = 14, X0 = 290, XMAX = W;
    var cor = [[COR.titulo, COR.lilas2], [COR.branco, COR.forte], [COR.titulo, COR.branco], [COR.cinza, "#ECEAF2"]];
    /* posições no texto (topo, em ordem de leitura) */
    var x = 0, y = 44, ini = [];
    itens.forEach(function (it) {
      it.w = largura(it.s, FS, 700) + 32;
      if (x + it.w > XMAX) { x = 0; y += CH + GAP; }
      ini.push([x, y]); x += it.w + GAP;
    });
    var topoNiveis = y + CH + 50;
    /* posições nos níveis */
    var fimPos = [], linhaY = [], yy = topoNiveis;
    niveis.forEach(function (nv, k) {
      var xx = X0, y0 = yy, linhas = 1;
      itens.forEach(function (it, i) {
        if (it.n !== k) return;
        if (xx + it.w > W) { xx = X0; yy += CH + GAP; linhas++; }
        fimPos[i] = [xx, yy]; xx += it.w + GAP;
      });
      linhaY.push([y0, yy + CH]);
      yy += CH + 26;
    });
    var H = yy;
    var svg = tela(box, W, H);
    box.style.height = H + "px";
    var rotTexto = txt(svg, 0, 26, "No texto, tudo junto e na ordem em que aparece:", { "font-size": "24", "font-weight": "600", fill: COR.cinza });
    var faixas = niveis.map(function (nv, k) {
      var g = el("g", {}, svg);
      el("rect", { x: 0, y: linhaY[k][0] - 8, width: W, height: linhaY[k][1] - linhaY[k][0] + 16, rx: 18, fill: k % 2 ? "#FBFAFF" : COR.lilas, stroke: COR.lilas2, "stroke-width": 2 }, g);
      txt(g, 22, (linhaY[k][0] + linhaY[k][1]) / 2 + 9, nv, { "font-size": "26", "font-weight": "800", fill: k === 1 ? COR.forte : COR.titulo });
      return g;
    });
    var chips = itens.map(function (it, i) {
      var g = el("g", {}, svg);
      var c = cor[Math.min(it.n, 3)];
      el("rect", { x: 0, y: 0, width: it.w, height: CH, rx: 25, fill: c[1], stroke: it.n === 1 ? COR.forte : COR.linha, "stroke-width": 2 }, g);
      txt(g, it.w / 2, CH / 2 + 10, it.s, { "text-anchor": "middle", "font-size": String(FS), "font-weight": "700", fill: c[0] });
      return g;
    });
    var ordem = itens.map(function (it, i) { return i; }).sort(function (a, b) { return itens[a].n - itens[b].n || a - b; });
    var P = 0.75;
    return { itens: itens, ini: ini, fimPos: fimPos, chips: chips, faixas: faixas, ordem: ordem, rotTexto: rotTexto, P: P, fim: 1.2 + ordem.length * P + 0.8 };
  }, function (e, t) {
    var a0 = faixa(t, 0, 0.6);
    e.faixas.forEach(function (g) { g.setAttribute("opacity", a0.toFixed(3)); });
    e.rotTexto.setAttribute("opacity", a0.toFixed(3));
    e.ordem.forEach(function (i, j) {
      var a = faixa(t, 1.2 + j * e.P, 1.2 + j * e.P + 0.7);
      var x = mix(e.ini[i][0], e.fimPos[i][0], a), y = mix(e.ini[i][1], e.fimPos[i][1], a);
      e.chips[i].setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")");
      e.chips[i].setAttribute("opacity", (a0 * (e.itens[i].n >= 3 ? 1 - 0.35 * faixa(t, e.fim - 0.8, e.fim) : 1)).toFixed(3));
    });
  });
})();
