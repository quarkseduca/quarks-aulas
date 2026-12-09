/* Animações de Português do IF: Acentuação gráfica (5.1) e os blocos de Coerência e coesão.
   Em Português, a "figura que se move" mostra o conteúdo: a sílaba tônica que acende, a palavra que se parte
   em sílabas, o acento antigo que cai com o Novo Acordo, a pista que se grifa no texto.
   Regra: só se movem na tela aberta e depois que a figura aparece; ao sair da tela, o motor chama zera.
   Cada figura se monta uma vez e fica parada no quadro final (nada de piscar em laço).
   Com prefers-reduced-motion, cada figura aparece direto no quadro final.
   Nomes com o prefixo ac- (cópia da fábrica e do marca-texto de animacoes-leitura.js, sem editar aquele arquivo).
   - ac-marca: os elementos com data-marca="1", "2"... de um trecho de HTML acendem em ordem (marca-texto rosa);
       depois aparecem os com data-surge (a conclusão, com opacity:0 no início).
   - ac-tonica: "sábia", "sabia" e "sabiá" em caixas de sílaba; em cada linha a sílaba tônica acende e sobe,
       e entram o nome (proparoxítona, paroxítona, oxítona) e o sentido da palavra.
   - ac-divide: palavras que se partem em sílabas. data-palavras="pás-sa-ro;chu-vei-ro;sa-í-da;ex-ce-ção";
       cada palavra entra inteira e depois as sílabas se afastam em caixas; data-tonica="1;2;2;3" (opcional,
       posição da tônica contada do começo) acende a tônica.
   - ac-acordo: o Novo Acordo: "idéia", "vôo" e "lingüiça" perdem o acento (o sinal sobe e some) e viram
       "ideia", "voo" e "linguiça"; "papéis" e "herói" ficam como estão. */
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

  /* Fábrica: monta(box) devolve o estado; desenha(estado, t em segundos); fim = instante mostrado parado. */
  function laco(nome, monta, desenha, fimDe) {
    function fim(e) { return typeof fimDe === "function" ? fimDe(e) : fimDe; }
    window.QuarksAnimacoes[nome] = {
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, fim(box._estado)); },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, fim(box._estado)); },
      roda: function (box) {
        var e = box._estado = monta(box);
        var f = fim(e);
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
  }

  /* ---------- 1. Marca-texto: pistas que acendem no próprio texto da tela ---------- */
  (function () {
    var PASSO = 1.1;
    function monta(box) {
      var marcas = [].slice.call(box.querySelectorAll("[data-marca]"));
      var surgem = [].slice.call(box.querySelectorAll("[data-surge]"));
      var n = 0;
      marcas.forEach(function (m) {
        n = Math.max(n, +m.getAttribute("data-marca"));
        var curto = (m.textContent || "").trim().length <= 3;
        m.style.borderRadius = curto ? "5px" : "8px";
        m.style.padding = curto ? "0 1px" : "0 4px";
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
    laco("ac-marca", monta, desenha, function (e) { return e.n * PASSO + 0.2 + e.surgem.length * 0.7 + 0.8; });
  })();

  /* caixa de sílaba (retângulo arredondado + texto), devolve {g, r, t} */
  function caixa(pai, x, y, w, h, s, tam) {
    var g = el("g", {}, pai);
    var r = el("rect", { x: x, y: y, width: w, height: h, rx: 14, fill: COR.clara, stroke: COR.forte, "stroke-width": 3 }, g);
    var t = txt(g, x + w / 2, y + h / 2 + tam * 0.36, s, { "text-anchor": "middle", "font-size": tam, "font-weight": "600", fill: COR.carvao });
    return { g: g, r: r, t: t };
  }

  /* ---------- 2. A sílaba tônica muda a palavra: sábia, sabia, sabiá ---------- */
  (function () {
    var LINHAS = [
      { s: ["sá", "bi", "a"], k: 0, nome: "Proparoxítona", onde: "tônica na antepenúltima", sentido: "sábia: que tem sabedoria" },
      { s: ["sa", "bi", "a"], k: 1, nome: "Paroxítona", onde: "tônica na penúltima", sentido: "sabia: verbo saber" },
      { s: ["sa", "bi", "á"], k: 2, nome: "Oxítona", onde: "tônica na última", sentido: "sabiá: o pássaro" }
    ];
    var T = 2.2;
    function monta(box) {
      var svg = tela(box, 1240, 470);
      var rows = LINHAS.map(function (L, i) {
        var y = 20 + i * 150;
        var g = el("g", {}, svg);
        var cx = L.s.map(function (s, j) { return caixa(g, j * 120, y, 104, 96, s, 38); });
        var nome = txt(g, 400, y + 40, L.nome, { "font-size": 34, fill: COR.escura });
        var onde = txt(g, 400, y + 80, L.onde, { "font-size": 26, "font-weight": "500", fill: COR.cinza });
        var sent = txt(g, 800, y + 58, L.sentido, { "font-size": 30, "font-weight": "500", fill: COR.carvao });
        return { g: g, cx: cx, nome: nome, onde: onde, sent: sent, k: L.k };
      });
      return { rows: rows };
    }
    function desenha(e, t) {
      e.rows.forEach(function (R, i) {
        var t0 = i * T;
        var ent = faixa(t, t0, t0 + 0.5);
        R.g.setAttribute("opacity", ent.toFixed(3));
        var acende = faixa(t, t0 + 0.6, t0 + 1.1);
        var pulo = Math.sin(Math.PI * Math.max(0, Math.min(1, (t - t0 - 0.6) / 0.7)));
        R.cx.forEach(function (c, j) {
          if (j === R.k) {
            c.r.setAttribute("fill", acende > 0.5 ? COR.d : COR.clara);
            c.r.setAttribute("fill-opacity", "1");
            c.t.setAttribute("fill", acende > 0.5 ? COR.branco : COR.carvao);
            c.t.setAttribute("font-weight", acende > 0.5 ? "800" : "600");
            c.g.setAttribute("transform", "translate(0," + (-10 * pulo).toFixed(1) + ")");
          }
        });
        var rot = faixa(t, t0 + 1.0, t0 + 1.6);
        R.nome.setAttribute("opacity", rot.toFixed(3));
        R.onde.setAttribute("opacity", rot.toFixed(3));
        R.sent.setAttribute("opacity", faixa(t, t0 + 1.4, t0 + 2.0).toFixed(3));
      });
    }
    laco("ac-tonica", monta, desenha, 3 * T + 0.4);
  })();

  /* ---------- 3. A palavra se parte em sílabas ---------- */
  (function () {
    var T = 1.8;
    function monta(box) {
      var pal = (box.getAttribute("data-palavras") || "pás-sa-ro").split(";");
      var ton = (box.getAttribute("data-tonica") || "").split(";").map(function (x) { return +x || 0; });
      var svg = tela(box, 420, pal.length * 120 + 10);
      var rows = pal.map(function (p, i) {
        var sil = p.split("-");
        var y = 10 + i * 120;
        var g = el("g", {}, svg);
        var inteira = txt(g, 0, y + 62, sil.join(""), { "font-size": 44, fill: COR.titulo });
        var cxs = sil.map(function (s, j) {
          var c = caixa(g, 0, y, 100 + Math.max(0, s.length - 3) * 22, 86, s, 36);
          return { c: c, w: 100 + Math.max(0, s.length - 3) * 22 };
        });
        var x = 0;
        cxs.forEach(function (o) { o.x = x; x += o.w + 16; });
        return { g: g, inteira: inteira, cxs: cxs, ton: ton[i] || 0 };
      });
      return { rows: rows };
    }
    function desenha(e, t) {
      e.rows.forEach(function (R, i) {
        var t0 = i * T;
        R.g.setAttribute("opacity", faixa(t, t0, t0 + 0.4).toFixed(3));
        var a = faixa(t, t0 + 0.5, t0 + 1.2);
        R.inteira.setAttribute("opacity", (1 - a).toFixed(3));
        R.cxs.forEach(function (o, j) {
          o.c.g.setAttribute("opacity", a.toFixed(3));
          var dx = o.x * a + (1 - a) * (o.x * 0.4);
          o.c.g.setAttribute("transform", "translate(" + dx.toFixed(1) + ",0)");
          if (R.ton && j === R.ton - 1) {
            var b = faixa(t, t0 + 1.2, t0 + 1.6);
            o.c.r.setAttribute("fill", b > 0.5 ? COR.d : COR.clara);
            o.c.t.setAttribute("fill", b > 0.5 ? COR.branco : COR.carvao);
          }
        });
      });
    }
    laco("ac-divide", monta, desenha, function (e) { return e.rows.length * T + 0.3; });
  })();

  /* ---------- 4. O Novo Acordo: o acento que caiu ---------- */
  (function () {
    var PAL = [
      { antes: "idéia", depois: "ideia", i: 2, sinal: "´", cai: true },
      { antes: "vôo", depois: "voo", i: 1, sinal: "^", cai: true },
      { antes: "lingüiça", depois: "linguiça", i: 4, sinal: "¨", cai: true },
      { antes: "papéis", depois: "papéis", cai: false },
      { antes: "herói", depois: "herói", cai: false }
    ];
    var T = 1.3;
    function monta(box) {
      var svg = tela(box, 900, PAL.length * 96);
      var rows = PAL.map(function (P, k) {
        var y = 60 + k * 96;
        var g = el("g", {}, svg);
        var a = txt(g, 0, y, P.antes, { "font-size": 44, "font-weight": "600", fill: COR.cinza });
        var seta = txt(g, 300, y, "→", { "font-size": 44, fill: COR.d });
        var d = txt(g, 380, y, P.depois, { "font-size": 44, fill: COR.titulo });
        var obs = txt(g, 640, y - 6, P.cai ? "perdeu o sinal" : "continua", { "font-size": 26, "font-weight": "600", fill: P.cai ? COR.forte : COR.verde });
        return { g: g, a: a, seta: seta, d: d, obs: obs, cai: P.cai };
      });
      return { rows: rows };
    }
    function desenha(e, t) {
      e.rows.forEach(function (R, k) {
        var t0 = k * T;
        R.g.setAttribute("opacity", faixa(t, t0, t0 + 0.4).toFixed(3));
        var b = faixa(t, t0 + 0.5, t0 + 1.1);
        R.seta.setAttribute("opacity", b.toFixed(3));
        R.d.setAttribute("opacity", b.toFixed(3));
        R.d.setAttribute("transform", "translate(0," + (10 * (1 - b)).toFixed(1) + ")");
        R.a.setAttribute("fill", R.cai && b > 0.5 ? "#9C97AE" : COR.cinza);
        R.a.setAttribute("text-decoration", R.cai && b > 0.9 ? "line-through" : "none");
        R.obs.setAttribute("opacity", faixa(t, t0 + 0.9, t0 + 1.3).toFixed(3));
      });
    }
    laco("ac-acordo", monta, desenha, PAL.length * T + 0.4);
  })();
})();
