/* Animações do Português do PISM I: Funções da linguagem (Leitura e interpretação, 1.7). Prefixo fu-.
   Em Português, a "figura que se move" mostra o conteúdo: o elemento da comunicação que entra na cena, o elemento
   que fica em destaque e dá nome à função, a marca que acende no texto.
   Regra: só se movem na tela aberta e depois que a figura aparece; ao sair, o motor chama zera.
   Cada figura se monta uma vez e fica parada no quadro final (nada de piscar em laço).
   Com prefers-reduced-motion, cada figura aparece direto no quadro final.
   - fu-marca: (cópia da gn-marca do Português do IF) elementos com data-marca="1", "2"... acendem em ordem
       (marca-texto rosa); depois aparecem os com data-surge.
   - fu-funcoes: os seis elementos da comunicação (base: gn-funcoes do IF). Com data-modo="elementos", eles entram
       um a um na cena, cada um com o que é (quem produz, quem recebe...), ligados pela seta emissor → mensagem →
       receptor. Sem data-modo (ou "funcoes"), os seis já estão na cena e o destaque (anel rosa) passa por cada um
       enquanto o nome da função aparece; termina com os seis acesos. */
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
    laco("fu-marca", function (box) {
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

  /* ---------- 2. Os seis elementos e as seis funções ---------- */
  (function () {
    var W = 1180, H = 600;
    /* posição de cada elemento; d = o que é; f = a função que ele põe em destaque */
    var EL = [
      { n: "Emissor", d: "quem produz", f: "Emotiva", x: 150, y: 260 },
      { n: "Mensagem", d: "o texto, a forma", f: "Poética", x: 590, y: 260 },
      { n: "Receptor", d: "quem recebe", f: "Conativa", x: 1030, y: 260 },
      { n: "Canal", d: "voz, papel, tela", f: "Fática", x: 380, y: 480 },
      { n: "Código", d: "a língua", f: "Metalinguística", x: 800, y: 480 },
      { n: "Referente", d: "o assunto", f: "Referencial", x: 590, y: 60 }
    ];
    /* ordem dos destaques no modo "funcoes": a da apostila (referencial, emotiva, conativa, fática, metalinguística, poética) */
    var ORDEM_F = [5, 0, 2, 3, 4, 1];
    var ORDEM_E = [0, 1, 2, 3, 4, 5];
    laco("fu-funcoes", function (box) {
      var modo = box.getAttribute("data-modo") === "elementos" ? "elementos" : "funcoes";
      var svg = tela(box, W, H);
      var setas = el("g", {}, svg);
      el("line", { x1: 262, y1: 260, x2: 458, y2: 260, stroke: COR.linha, "stroke-width": 6 }, setas);
      el("line", { x1: 722, y1: 260, x2: 918, y2: 260, stroke: COR.linha, "stroke-width": 6 }, setas);
      el("path", { d: "M462 260 l-22 -13 v26 z M922 260 l-22 -13 v26 z", fill: COR.linha }, setas);
      var nos = [];
      EL.forEach(function (o, i) {
        var g = el("g", {}, svg);
        var w = Math.max(o.n.length * 18 + 64, 210);
        var anel = el("rect", { x: o.x - w / 2 - 9, y: o.y - 41, width: w + 18, height: 82, rx: 41, fill: "none", stroke: COR.d, "stroke-width": 7, opacity: 0 }, g);
        el("rect", { x: o.x - w / 2, y: o.y - 32, width: w, height: 64, rx: 32, fill: COR.branco, stroke: COR.linha, "stroke-width": 3 }, g);
        txt(g, o.x, o.y + 11, o.n, { "text-anchor": "middle", "font-size": "30" });
        var dy = (i === 5) ? 0 : 66;
        var desc = txt(g, o.x, o.y + dy + 14, o.d, { "text-anchor": "middle", "font-size": "25", "font-weight": "600", fill: COR.cinza });
        var fn = txt(g, o.x, o.y + dy + 14, o.f, { "text-anchor": "middle", "font-size": "27", fill: COR.forte, opacity: 0 });
        if (i === 5) { desc.setAttribute("x", o.x + w / 2 + 24); desc.setAttribute("text-anchor", "start"); desc.setAttribute("y", o.y + 9);
                       fn.setAttribute("x", o.x + w / 2 + 24); fn.setAttribute("text-anchor", "start"); fn.setAttribute("y", o.y + 9); }
        nos.push({ g: g, anel: anel, desc: desc, fn: fn });
      });
      var n = EL.length;
      return { modo: modo, nos: nos, setas: setas, fim: modo === "elementos" ? 0.4 + n * 0.9 + 0.6 : 0.9 + n * 1.1 + 0.6 };
    }, function (e, t) {
      if (e.modo === "elementos") {
        ORDEM_E.forEach(function (i, k) {
          var a = faixa(t, 0.4 + k * 0.9, 0.9 + k * 0.9);
          e.nos[i].g.setAttribute("opacity", a.toFixed(3));
          e.nos[i].g.setAttribute("transform", "translate(0 " + (14 * (1 - a)).toFixed(1) + ")");
        });
        e.setas.setAttribute("opacity", faixa(t, 1.6, 2.4).toFixed(3));
        return;
      }
      var n = ORDEM_F.length;
      var todos = faixa(t, 0.4 + n * 1.1, 0.9 + n * 1.1);
      ORDEM_F.forEach(function (i, k) {
        var a = faixa(t, 0.4 + k * 1.1, 0.9 + k * 1.1);
        var sai = k < n - 1 ? faixa(t, 1.3 + k * 1.1, 1.6 + k * 1.1) : 0;
        e.nos[i].anel.setAttribute("opacity", Math.max(a * (1 - sai), todos * 0.55).toFixed(3));
        e.nos[i].fn.setAttribute("opacity", a.toFixed(3));
        e.nos[i].desc.setAttribute("opacity", (1 - a).toFixed(3));
      });
    });
  })();
})();
