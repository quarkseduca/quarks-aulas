/* Animações de Literatura do PISM II: Realismo e Naturalismo (capítulo 7 da apostila do PISM II).
   A figura que se move mostra uma relação do texto ou da época, nunca enfeite: a balança que pende da idealização
   para a análise, os marcos do Realismo caindo no seu ano, a vida contada a partir da morte (e os desvios da
   digressão), a conta de "Das negativas", as duas pontas da vida que Bento não consegue atar, a mesma cena vista
   por duas lentes, a "câmera" de Eça que vai da casa ao cuco, a cidade cheia de máquinas contra as serras, o cortiço
   que acorda abrindo portas e janelas e o meio que vai mudando Jerônimo.
   Regras do repositório: só se movem na tela aberta e depois que a figura aparece; ao sair da tela, o motor chama
   zera. Cada figura toca uma vez e fica parada no quadro final (nada de piscar em laço). Com prefers-reduced-motion,
   cada figura aparece direto no quadro final.
   Cores da Literatura (#D62839): o vermelho é quase igual ao "errado" do motor, por isso aqui ele fica só em detalhes;
   destaques fortes em vinho (#4D0F17) e marca-texto creme com risco âmbar. Prefixo rz- (Realismo e Naturalismo),
   nomes só deste arquivo.
   - rz-marca: os elementos data-marca="1", "2"... acendem em ordem (marca-texto creme); depois aparecem os data-surge.
   - rz-balanca: a balança da idealização × análise; os pesos da análise caem no prato da direita e ela pende.
   - rz-linha: a linha do tempo do Realismo (1857 a 1899); cada marco cai no seu ano, com a cor do país.
   - rz-avessas: a vida de Brás Cubas contada a partir do óbito: o livro começa no fim, a memória volta ao
       nascimento e o relato segue com três desvios (as digressões).
   - rz-saldo: a conta de "Das negativas": faltas e vantagens se anulam, e sobra o "pequeno saldo".
   - rz-pontas: a casa da infância (Mata-cavalos) e a cópia da velhice (Engenho Novo); as duas pontas da vida se
       aproximam e não se atam: no meio, a dúvida.
   - rz-lentes: a mesma cena (Ezequiel cresce) vista pela lente de Bento e pelo que o texto garante.
   - rz-camera: a "câmera" de Eça: da casa à sala de jantar, da sala ao cuco, do cuco às onze horas.
   - rz-serras: a cidade (máquinas e livros que se empilham, e o tédio) contra as serras (a terra, e a alegria).
   - rz-cortico: o cortiço acorda: portas e janelas se abrem em fila, como olhos, e o coletivo vira personagem.
   - rz-meio: o meio (o calor, o pátio, a música de Rita) cerca Jerônimo, e ele muda de cor aos poucos. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#D62839", forte: "#B81D2D", escura: "#4D0F17", clara: "#FDE7E9",
              creme: "#FFEBA0", cremeClaro: "#FFF6D6", ambar: "#C99A00", ambarEsc: "#7A5B00",
              roxo: "#6551D1", titulo: "#3F2FA0", lilas: "#F1EEFD", lilas2: "#E4DEFB", linha: "#BFB6E6",
              carvao: "#292B2C", cinza: "#5E5A70", cinzaClaro: "#D9D6E3", teal: "#0F8B8D", tealClaro: "#DDF4F4",
              verde: "#1F9D62", verdeClaro: "#DFF5EA", branco: "#FFFFFF" };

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
  function mix(a, b, k) { return a + (b - a) * k; }
  function op(n, a) { n.setAttribute("opacity", Math.max(0, Math.min(1, a)).toFixed(3)); }
  function mexe(n, dx, dy) { n.setAttribute("transform", "translate(" + dx.toFixed(1) + " " + dy.toFixed(1) + ")"); }
  function tela(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE, "aria-hidden": "true" }, box);
  }
  function corMix(c1, c2, k) {
    function rgb(c) { return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]; }
    var a = rgb(c1), b = rgb(c2);
    return "rgb(" + [0, 1, 2].map(function (i) { return Math.round(mix(a[i], b[i], k)); }).join(",") + ")";
  }
  /* traço que se desenha: esconde enquanto o comprimento é zero (a ponta redonda viraria um ponto solto) */
  function traco(p, k) {
    var L = p._L || (p._L = (p.getTotalLength ? p.getTotalLength() : 1000) || 1000);
    p.setAttribute("stroke-dasharray", L.toFixed(1) + " " + L.toFixed(1));
    p.setAttribute("stroke-dashoffset", (L * (1 - k)).toFixed(1));
    p.setAttribute("opacity", k > 0.001 ? "1" : "0");
  }
  function pilula(pai, x, y, s, cor, fundo, fs, anc) {
    var g = el("g", {}, pai);
    fs = fs || 24;
    var w = Math.max(60, s.length * fs * 0.54 + 34);
    var x0 = anc === "middle" ? x - w / 2 : (anc === "end" ? x - w : x);
    el("rect", { x: x0, y: y - fs * 0.95, width: w, height: fs * 1.55, rx: fs * 0.77, fill: fundo, stroke: cor, "stroke-width": 3 }, g);
    txt(g, x0 + w / 2, y + fs * 0.12, s, { "font-size": fs, fill: cor, "text-anchor": "middle", "font-weight": "800" });
    g._w = w;
    return g;
  }

  /* Fábrica: monta(box) devolve o estado; desenha(estado, t em segundos); fim = instante mostrado parado
     (número ou função do estado). */
  function laco(nome, monta, desenha, fim) {
    function F(e) { return typeof fim === "function" ? fim(e) : fim; }
    window.QuarksAnimacoes[nome] = {
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, F(box._estado)); },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, F(box._estado)); },
      roda: function (box) {
        var e = box._estado = monta(box), f = F(e);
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

  /* ---------- 1. Marca-texto creme: as pistas acendem no próprio texto ---------- */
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
        m.style.boxDecorationBreak = "clone";
        m.style.webkitBoxDecorationBreak = "clone";
      });
      surgem.forEach(function (s) { s.style.transition = "none"; });
      return { marcas: marcas, surgem: surgem, n: n };
    }
    function desenha(e, t) {
      e.marcas.forEach(function (m) {
        var k = +m.getAttribute("data-marca");
        var a = faixa(t, (k - 1) * PASSO, (k - 1) * PASSO + 0.6);
        m.style.backgroundColor = "rgba(255,235,160," + (0.98 * a).toFixed(3) + ")";
        m.style.boxShadow = a > 0 ? "0 3px 0 0 rgba(201,154,0," + (0.95 * a).toFixed(3) + ")" : "none";
      });
      var t1 = e.n * PASSO + 0.2;
      e.surgem.forEach(function (s, i) {
        var a = faixa(t, t1 + i * 0.7, t1 + i * 0.7 + 0.7);
        s.style.opacity = a.toFixed(3);
        s.style.transform = "translateY(" + (12 * (1 - a)).toFixed(1) + "px)";
      });
    }
    laco("rz-marca", monta, desenha, function (e) { return e.n * PASSO + 0.2 + e.surgem.length * 0.7 + 0.8; });
  })();

  /* ---------- 2. A balança: da idealização para a análise ---------- */
  (function () {
    var W = 1160, H = 520, CX = 580, CY = 120, R = 360;
    function prato(pai, titulo, cor, fundo) {
      var g = el("g", {}, pai);
      g._fios = el("path", { d: "", fill: "none", stroke: COR.cinza, "stroke-width": 3 }, g);
      g._caixa = el("rect", { x: -190, y: 120, width: 380, height: 220, rx: 28, fill: fundo, stroke: cor, "stroke-width": 4 }, g);
      txt(g, 0, 166, titulo, { "font-size": 28, fill: cor, "text-anchor": "middle", "letter-spacing": "2" });
      return g;
    }
    function monta(box) {
      var s = tela(box, W, H), e = { s: s };
      el("path", { d: "M" + (CX - 70) + " " + (H - 10) + " L" + CX + " " + (CY + 10) + " L" + (CX + 70) + " " + (H - 10) + " Z", fill: COR.lilas2, stroke: COR.linha, "stroke-width": 3 }, s);
      e.braco = el("line", { x1: CX - R, y1: CY, x2: CX + R, y2: CY, stroke: COR.carvao, "stroke-width": 10, "stroke-linecap": "round" }, s);
      el("circle", { cx: CX, cy: CY, r: 16, fill: COR.carvao }, s);
      e.pe = prato(s, "IDEALIZAÇÃO", COR.forte, COR.clara);
      e.pd = prato(s, "ANÁLISE", COR.titulo, COR.lilas);
      e.ve = ["herói puro", "amor perfeito", "fuga ao sonho"].map(function (w, i) { return txt(e.pe, 0, 214 + i * 40, w, { "font-size": 26, fill: COR.escura, "text-anchor": "middle", "font-weight": "700" }); });
      e.vd = ["gente comum", "interesse e dinheiro", "o presente, a cidade"].map(function (w, i) { return txt(e.pd, 0, 214 + i * 40, w, { "font-size": 26, fill: COR.titulo, "text-anchor": "middle", "font-weight": "700" }); });
      e.rotE = txt(s, 0, 30, "Romantismo", { "font-size": 26, fill: COR.forte, "font-weight": "800" });
      e.rotD = txt(s, W, 30, "Realismo", { "font-size": 26, fill: COR.titulo, "font-weight": "800", "text-anchor": "end" });
      return e;
    }
    function posiciona(e, ang) {
      var c = Math.cos(ang), sn = Math.sin(ang);
      var xe = CX - R * c, ye = CY - R * sn, xd = CX + R * c, yd = CY + R * sn;
      e.braco.setAttribute("x1", xe.toFixed(1)); e.braco.setAttribute("y1", ye.toFixed(1));
      e.braco.setAttribute("x2", xd.toFixed(1)); e.braco.setAttribute("y2", yd.toFixed(1));
      [[e.pe, xe, ye], [e.pd, xd, yd]].forEach(function (p) {
        p[0].setAttribute("transform", "translate(" + p[1].toFixed(1) + " " + p[2].toFixed(1) + ")");
        p[0]._fios.setAttribute("d", "M0 0 L-170 120 M0 0 L170 120");
      });
    }
    function desenha(e, t) {
      /* começa pendendo para a idealização; os pesos da análise entram e ela vira */
      e.ve.forEach(function (v) { op(v, 1); });
      var n = 0;
      e.vd.forEach(function (v, i) {
        var a = faixa(t, 0.8 + i * 0.9, 1.4 + i * 0.9);
        op(v, a); v.setAttribute("transform", "translate(0 " + (-30 * (1 - a)).toFixed(1) + ")");
        n += a;
      });
      var ang = mix(-0.11, 0.13, n / 3);
      posiciona(e, ang);
      op(e.rotE, mix(1, 0.55, n / 3));
      op(e.rotD, mix(0.55, 1, n / 3));
    }
    laco("rz-balanca", monta, desenha, 4.3);
  })();

  /* ---------- 3. A linha do tempo do Realismo ---------- */
  (function () {
    var W = 1760, H = 470, X0 = 50, X1 = 1700, A0 = 1852, A1 = 1904, EIXO = 230;
    function x(ano) { return X0 + (ano - A0) * (X1 - X0) / (A1 - A0); }
    var PAIS = { "França": [COR.cinza, "#ECEAF2"], "Portugal": [COR.teal, COR.tealClaro], "Brasil": [COR.titulo, COR.lilas] };
    var M = [
      [1857, "1857", "Madame Bovary", "França", -1],
      [1865, "1865", "Questão Coimbrã", "Portugal", -2],
      [1871, "1871", "Conferências do Cassino", "Portugal", -1],
      [1878, "1878", "O primo Basílio", "Portugal", -2],
      [1881, "1881", "Memórias póstumas · O mulato", "Brasil", 1],
      [1888.5, "1888-1889", "Abolição · República", "Brasil", 2],
      [1899, "1899", "Dom Casmurro", "Brasil", 1]
    ];
    function monta(box) {
      var s = tela(box, W, H), e = { s: s };
      e.eixo = el("line", { x1: X0, y1: EIXO, x2: X0, y2: EIXO, stroke: COR.carvao, "stroke-width": 5, "stroke-linecap": "round" }, s);
      e.leg = el("g", {}, s);
      var lx = W - 560;
      Object.keys(PAIS).forEach(function (p, i) {
        el("circle", { cx: lx + i * 190, cy: 40, r: 11, fill: PAIS[p][0] }, e.leg);
        txt(e.leg, lx + 20 + i * 190, 49, p, { "font-size": 24, fill: PAIS[p][0] });
      });
      e.m = M.map(function (m) {
        var g = el("g", {}, s), cor = PAIS[m[3]][0], fundo = PAIS[m[3]][1], xx = x(m[0]);
        var nivel = m[4], y = nivel < 0 ? (nivel === -1 ? 120 : 30) : (nivel === 1 ? 300 : 390);
        var yLinha = nivel < 0 ? y + 52 : y - 10;
        el("line", { x1: xx, y1: EIXO, x2: xx, y2: yLinha, stroke: cor, "stroke-width": 3, "stroke-dasharray": "6 7" }, g);
        var w = Math.max(m[2].length * 25 * 0.53 + 40, 150);
        var x0 = Math.max(0, Math.min(W - w, xx - w / 2));
        el("rect", { x: x0, y: y - 4, width: w, height: 70, rx: 18, fill: fundo, stroke: cor, "stroke-width": 3 }, g);
        txt(g, x0 + w / 2, y + 24, m[1], { "font-size": 24, fill: cor, "text-anchor": "middle" });
        txt(g, x0 + w / 2, y + 54, m[2], { "font-size": 25, fill: COR.carvao, "text-anchor": "middle", "font-weight": "700" });
        el("circle", { cx: xx, cy: EIXO, r: 12, fill: cor, stroke: COR.branco, "stroke-width": 4 }, g);
        g._y = nivel < 0 ? -1 : 1;
        return g;
      });
      return e;
    }
    function desenha(e, t) {
      var a = faixa(t, 0, 1.0);
      e.eixo.setAttribute("x2", (X0 + (X1 - X0) * a).toFixed(1));
      op(e.leg, faixa(t, 0.6, 1.2));
      e.m.forEach(function (g, i) {
        var k = faixa(t, 1.0 + i * 0.75, 1.7 + i * 0.75);
        op(g, Math.min(1, k * 1.5));
        g.setAttribute("transform", "translate(0 " + (-24 * g._y * (1 - k)).toFixed(1) + ")");
      });
    }
    laco("rz-linha", monta, desenha, 6.6);
  })();

  /* ---------- 4. A vida às avessas: o livro começa no óbito; a digressão desvia e volta ---------- */
  (function () {
    var W = 1760, H = 470, XA = 260, XB = 1500, Y = 230;
    var LACOS = [[560, "conversa com o leitor"], [880, "comenta o próprio livro"], [1200, "pula de assunto"]];
    function caminho() {
      var d = "M" + XA + " " + Y;
      LACOS.forEach(function (l) {
        var cx = l[0];
        d += " L" + (cx - 60) + " " + Y + " C" + (cx - 70) + " " + (Y - 150) + " " + (cx + 70) + " " + (Y - 150) + " " + (cx + 60) + " " + Y;
      });
      return d + " L" + XB + " " + Y;
    }
    function cruz(pai, x, y, cor) {
      var g = el("g", {}, pai);
      el("rect", { x: x - 6, y: y - 34, width: 12, height: 62, rx: 4, fill: cor }, g);
      el("rect", { x: x - 22, y: y - 20, width: 44, height: 12, rx: 4, fill: cor }, g);
      return g;
    }
    function monta(box) {
      var s = tela(box, W, H), e = { s: s };
      e.base = el("line", { x1: XA, y1: Y, x2: XB, y2: Y, stroke: COR.cinzaClaro, "stroke-width": 10, "stroke-linecap": "round" }, s);
      e.nasc = txt(s, XA - 26, Y + 9, "nascimento", { "font-size": 26, fill: COR.cinza, "text-anchor": "end" });
      e.morte = txt(s, XB + 26, Y + 9, "morte", { "font-size": 26, fill: COR.cinza });
      /* o livro começa aqui */
      e.inicio = el("g", {}, s);
      cruz(e.inicio, XB, Y - 64, COR.escura);
      txt(e.inicio, XB + 30, Y - 92, "1º capítulo:", { "font-size": 24, fill: COR.escura });
      txt(e.inicio, XB + 30, Y - 62, "o óbito", { "font-size": 24, fill: COR.escura });
      /* a memória volta ao começo */
      e.volta = el("path", { d: "M" + XB + " " + (Y + 18) + " Q" + ((XA + XB) / 2) + " " + (Y + 260) + " " + XA + " " + (Y + 18), fill: "none", stroke: COR.ambar, "stroke-width": 5, "stroke-dasharray": "2 12", "stroke-linecap": "round" }, s);
      e.voltaPonta = el("path", { d: "M" + (XA + 4) + " " + (Y + 20) + " l14 30 l-34 -4 z", fill: COR.ambar }, s);
      e.voltaTxt = txt(s, (XA + XB) / 2, Y + 186, "a memória volta ao começo", { "font-size": 26, fill: COR.ambarEsc, "text-anchor": "middle" });
      /* o relato, com os desvios */
      e.rel = el("path", { d: caminho(), fill: "none", stroke: COR.roxo, "stroke-width": 8, "stroke-linecap": "round", "stroke-linejoin": "round" }, s);
      e.rot = LACOS.map(function (l) { return txt(s, l[0], Y - 142, l[1], { "font-size": 24, fill: COR.titulo, "text-anchor": "middle" }); });
      e.ponto = el("circle", { cx: XA, cy: Y, r: 15, fill: COR.roxo, stroke: COR.branco, "stroke-width": 4 }, s);
      return e;
    }
    function desenha(e, t) {
      op(e.base, faixa(t, 0, 0.5)); op(e.nasc, faixa(t, 0.2, 0.7)); op(e.morte, faixa(t, 0.2, 0.7));
      var a = faixa(t, 0.8, 1.5);
      op(e.inicio, a); e.inicio.setAttribute("transform", "translate(0 " + (-20 * (1 - a)).toFixed(1) + ")");
      var v = faixa(t, 1.7, 3.0);
      /* o tracejado aparece da direita (o óbito) para a esquerda (o nascimento) */
      e.volta.setAttribute("opacity", v > 0.01 ? "1" : "0");
      e.volta.style.clipPath = "inset(0 0 0 " + ((1 - v) * 100).toFixed(1) + "%)";
      op(e.voltaPonta, faixa(t, 2.8, 3.1));
      op(e.voltaTxt, faixa(t, 2.2, 2.8));
      var r = faixa(t, 3.2, 7.4);
      traco(e.rel, r);
      var L = e.rel._L, p = e.rel.getPointAtLength ? e.rel.getPointAtLength(L * r) : { x: XA, y: Y };
      e.ponto.setAttribute("cx", p.x.toFixed(1)); e.ponto.setAttribute("cy", p.y.toFixed(1));
      op(e.ponto, r > 0.001 && r < 0.999 ? 1 : 0);
      e.rot.forEach(function (n, i) {
        var tx = (LACOS[i][0] - XA) / (XB - XA);
        op(n, faixa(r, tx - 0.06, tx + 0.02));
      });
    }
    laco("rz-avessas", monta, desenha, 7.6);
  })();

  /* ---------- 5. A conta de "Das negativas" ---------- */
  (function () {
    var W = 1000, H = 600;
    function monta(box) {
      var s = tela(box, W, H), e = { s: s };
      el("rect", { x: 0, y: 0, width: W, height: H, rx: 28, fill: COR.branco, stroke: COR.lilas2, "stroke-width": 3 }, s);
      el("line", { x1: W / 2, y1: 30, x2: W / 2, y2: 370, stroke: COR.lilas2, "stroke-width": 3 }, s);
      txt(s, W / 4, 60, "FALTAS", { "font-size": 26, fill: COR.forte, "text-anchor": "middle", "letter-spacing": "3" });
      txt(s, 3 * W / 4, 60, "VANTAGENS", { "font-size": 26, fill: COR.teal, "text-anchor": "middle", "letter-spacing": "3" });
      e.f = ["− a celebridade do emplasto", "− ministro, califa", "− o casamento"].map(function (w, i) { return txt(s, 30, 120 + i * 56, w, { "font-size": 25, fill: COR.carvao, "font-weight": "700" }); });
      e.v = [["+ não comprar o pão", 0], ["com o suor do rosto", 26], ["+ não padecer como", 0], ["D. Plácida e Quincas", 26]].map(function (w, i) { return txt(s, W / 2 + 30 + w[1], 120 + i * 56, w[0], { "font-size": 25, fill: COR.carvao, "font-weight": "700" }); });
      e.linha = el("line", { x1: 30, y1: 380, x2: W - 30, y2: 380, stroke: COR.carvao, "stroke-width": 4 }, s);
      e.quite = el("g", {}, s);
      txt(e.quite, W / 2, 432, "= 0? \"saí quite com a vida\"", { "font-size": 27, fill: COR.cinza, "text-anchor": "middle" });
      e.risco = el("line", { x1: 230, y1: 422, x2: 230, y2: 422, stroke: COR.forte, "stroke-width": 5, "stroke-linecap": "round" }, s);
      e.saldo = el("g", {}, s);
      el("rect", { x: 60, y: 462, width: W - 120, height: 112, rx: 22, fill: COR.cremeClaro, stroke: COR.ambar, "stroke-width": 3 }, e.saldo);
      txt(e.saldo, W / 2, 506, "pequeno saldo: não tive filhos", { "font-size": 28, fill: COR.escura, "text-anchor": "middle" });
      txt(e.saldo, W / 2, 548, "não passei adiante \"a nossa miséria\"", { "font-size": 25, fill: COR.ambarEsc, "text-anchor": "middle", "font-weight": "700" });
      return e;
    }
    function desenha(e, t) {
      e.f.forEach(function (n, i) { op(n, faixa(t, 0.3 + i * 0.6, 0.8 + i * 0.6)); });
      e.v.forEach(function (n, i) { var j = Math.floor(i / 2); op(n, faixa(t, 2.2 + j * 0.8, 2.7 + j * 0.8)); });
      op(e.linha, faixa(t, 3.8, 4.2));
      op(e.quite, faixa(t, 4.2, 4.7));
      var r = faixa(t, 5.1, 5.6);
      e.risco.setAttribute("x2", mix(230, 770, r).toFixed(1));
      op(e.risco, r > 0.01 ? 1 : 0);
      var k = faixa(t, 5.8, 6.5);
      op(e.saldo, k); e.saldo.setAttribute("transform", "translate(0 " + (20 * (1 - k)).toFixed(1) + ")");
    }
    laco("rz-saldo", monta, desenha, 6.8);
  })();

  /* ---------- 6. As duas pontas da vida ---------- */
  (function () {
    var W = 1760, H = 420;
    function casa(pai, x, cor, fundo) {
      var g = el("g", {}, pai);
      var d = "M" + (x - 150) + " 260 L" + (x - 150) + " 140 L" + x + " 40 L" + (x + 150) + " 140 L" + (x + 150) + " 260 Z";
      g._p = el("path", { d: d, fill: "none", stroke: cor, "stroke-width": 6, "stroke-linejoin": "round" }, g);
      g._f = el("path", { d: d, fill: fundo, stroke: "none" }, g);
      g.insertBefore(g._f, g._p);
      g._det = el("g", {}, g);
      el("rect", { x: x - 30, y: 180, width: 60, height: 80, rx: 6, fill: cor }, g._det);
      el("rect", { x: x - 120, y: 160, width: 56, height: 50, rx: 6, fill: COR.branco, stroke: cor, "stroke-width": 4 }, g._det);
      el("rect", { x: x + 64, y: 160, width: 56, height: 50, rx: 6, fill: COR.branco, stroke: cor, "stroke-width": 4 }, g._det);
      return g;
    }
    function monta(box) {
      var s = tela(box, W, H), e = { s: s };
      e.c1 = casa(s, 220, COR.teal, COR.tealClaro);
      e.t1 = el("g", {}, s);
      txt(e.t1, 220, 304, "Mata-cavalos", { "font-size": 27, fill: COR.teal, "text-anchor": "middle" });
      txt(e.t1, 220, 338, "a infância", { "font-size": 24, fill: COR.cinza, "text-anchor": "middle", "font-weight": "700" });
      e.c2 = casa(s, 1540, COR.titulo, COR.lilas);
      e.t2 = el("g", {}, s);
      txt(e.t2, 1540, 304, "Engenho Novo", { "font-size": 27, fill: COR.titulo, "text-anchor": "middle" });
      txt(e.t2, 1540, 338, "a velhice: uma cópia", { "font-size": 24, fill: COR.cinza, "text-anchor": "middle", "font-weight": "700" });
      e.copia = el("path", { d: "M400 110 Q880 10 1360 110", fill: "none", stroke: COR.linha, "stroke-width": 4, "stroke-dasharray": "10 10" }, s);
      e.copiaTxt = txt(s, 880, 52, "a casa nova imita a antiga", { "font-size": 24, fill: COR.cinza, "text-anchor": "middle", "font-weight": "700" });
      e.fio1 = el("path", { d: "M380 210 C 520 160, 620 260, 790 210", fill: "none", stroke: COR.teal, "stroke-width": 8, "stroke-linecap": "round" }, s);
      e.fio2 = el("path", { d: "M1380 210 C 1240 160, 1140 260, 970 210", fill: "none", stroke: COR.titulo, "stroke-width": 8, "stroke-linecap": "round" }, s);
      e.vao = el("g", {}, s);
      el("circle", { cx: 880, cy: 210, r: 52, fill: COR.cremeClaro, stroke: COR.ambar, "stroke-width": 4, "stroke-dasharray": "8 8" }, e.vao);
      txt(e.vao, 880, 228, "?", { "font-size": 52, fill: COR.ambarEsc, "text-anchor": "middle" });
      txt(e.vao, 880, 310, "as pontas não se atam:", { "font-size": 25, fill: COR.escura, "text-anchor": "middle" });
      txt(e.vao, 880, 344, "fica a dúvida", { "font-size": 25, fill: COR.escura, "text-anchor": "middle" });
      return e;
    }
    function desenha(e, t) {
      traco(e.c1._p, faixa(t, 0, 1.0)); op(e.c1._f, faixa(t, 0.8, 1.2)); op(e.c1._det, faixa(t, 0.9, 1.3)); op(e.t1, faixa(t, 1.0, 1.4));
      traco(e.copia, faixa(t, 1.4, 2.2)); op(e.copiaTxt, faixa(t, 1.8, 2.3));
      traco(e.c2._p, faixa(t, 2.0, 3.0)); op(e.c2._f, faixa(t, 2.8, 3.2)); op(e.c2._det, faixa(t, 2.9, 3.3)); op(e.t2, faixa(t, 3.0, 3.4));
      var f = faixa(t, 3.6, 5.0);
      traco(e.fio1, f); traco(e.fio2, f);
      var v = faixa(t, 5.0, 5.6);
      op(e.vao, v);
    }
    laco("rz-pontas", monta, desenha, 5.8);
  })();

  /* ---------- 7. Duas lentes sobre a mesma cena ---------- */
  (function () {
    var W = 1760, H = 470;
    function lente(pai, x, y, cor) {
      var g = el("g", {}, pai);
      el("circle", { cx: x, cy: y, r: 34, fill: COR.branco, stroke: cor, "stroke-width": 8 }, g);
      el("line", { x1: x + 25, y1: y + 25, x2: x + 52, y2: y + 52, stroke: cor, "stroke-width": 12, "stroke-linecap": "round" }, g);
      return g;
    }
    function monta(box) {
      var s = tela(box, W, H), e = { s: s };
      e.cena = el("g", {}, s);
      el("rect", { x: 620, y: 10, width: 520, height: 90, rx: 24, fill: COR.cremeClaro, stroke: COR.ambar, "stroke-width": 4 }, e.cena);
      txt(e.cena, 880, 50, "A CENA", { "font-size": 22, fill: COR.ambarEsc, "text-anchor": "middle", "letter-spacing": "3" });
      txt(e.cena, 880, 84, "Ezequiel cresce", { "font-size": 28, fill: COR.carvao, "text-anchor": "middle" });
      e.l1 = el("g", {}, s);
      el("rect", { x: 0, y: 150, width: 840, height: 310, rx: 28, fill: COR.clara, stroke: COR.forte, "stroke-width": 3 }, e.l1);
      lente(e.l1, 60, 205, COR.escura);
      txt(e.l1, 120, 216, "PELA LENTE DE BENTO", { "font-size": 25, fill: COR.escura, "letter-spacing": "2" });
      e.i1 = ["o filho é a cara de Escobar", "\"olhos de cigana oblíqua", "e dissimulada\"", "logo, Capitu traiu"].map(function (w, i) { return txt(e.l1, 40, 290 + i * 46, w, { "font-size": 27, fill: COR.carvao, "font-weight": "700" }); });
      e.l2 = el("g", {}, s);
      el("rect", { x: 920, y: 150, width: 840, height: 310, rx: 28, fill: COR.lilas, stroke: COR.titulo, "stroke-width": 3 }, e.l2);
      lente(e.l2, 980, 205, COR.titulo);
      txt(e.l2, 1040, 216, "PELO QUE O TEXTO GARANTE", { "font-size": 25, fill: COR.titulo, "letter-spacing": "2" });
      e.i2 = ["a semelhança só existe nos", "olhos de Bento", "a única prova é a palavra", "de um narrador ciumento"].map(function (w, i) { return txt(e.l2, 960, 290 + i * 46, w, { "font-size": 27, fill: COR.carvao, "font-weight": "700" }); });
      e.s1 = el("path", { d: "M760 100 C 700 120, 600 130, 520 150", fill: "none", stroke: COR.forte, "stroke-width": 4 }, s);
      e.s2 = el("path", { d: "M1000 100 C 1060 120, 1160 130, 1240 150", fill: "none", stroke: COR.titulo, "stroke-width": 4 }, s);
      return e;
    }
    function desenha(e, t) {
      var a = faixa(t, 0, 0.6); op(e.cena, a);
      traco(e.s1, faixa(t, 0.7, 1.2)); op(e.l1, faixa(t, 1.0, 1.5));
      [0, 1, 1, 2].forEach(function (j, i) { op(e.i1[i], faixa(t, 1.5 + j * 0.7, 2.0 + j * 0.7)); });
      traco(e.s2, faixa(t, 3.6, 4.1)); op(e.l2, faixa(t, 3.9, 4.4));
      e.i2.forEach(function (n, i) { var j = Math.floor(i / 2); op(n, faixa(t, 4.4 + j * 0.8, 4.9 + j * 0.8)); });
    }
    laco("rz-lentes", monta, desenha, 6.3);
  })();

  /* ---------- 8. A câmera de Eça: da casa ao cuco, do cuco às onze horas ---------- */
  (function () {
    var W = 900, H = 640, ALVO = [450, 262], VIS = 520;
    function monta(box) {
      var s = tela(box, W, H), e = { s: s };
      var defs = el("defs", {}, s);
      var cp = el("clipPath", { id: "rz-cam-" + Math.random().toString(36).slice(2) }, defs);
      el("rect", { x: 0, y: 0, width: W, height: VIS, rx: 26 }, cp);
      el("rect", { x: 0, y: 0, width: W, height: VIS, rx: 26, fill: "#EAF3F7" }, s);
      var vis = el("g", { "clip-path": "url(#" + cp.id + ")" }, s);
      e.cena = el("g", {}, vis);
      /* a casa e a sala somem quando a câmera chega ao cuco; o corpo do cuco some quando chega ao mostrador */
      e.casa = el("g", {}, e.cena);
      e.corpoCuco = el("g", {}, e.cena);
      e.mostrador = el("g", {}, e.cena);
      var g = e.casa;
      /* a casa */
      el("rect", { x: 0, y: 470, width: W, height: 60, fill: "#C9C3DD" }, g);
      el("path", { d: "M130 170 L450 40 L770 170 Z", fill: COR.forte }, g);
      el("rect", { x: 150, y: 170, width: 600, height: 300, fill: "#F4EFE6", stroke: COR.carvao, "stroke-width": 4 }, g);
      el("rect", { x: 190, y: 380, width: 70, height: 90, fill: COR.escura }, g);
      /* a janela da sala de jantar: dentro, a mesa e o cuco */
      el("rect", { x: 300, y: 200, width: 300, height: 200, fill: "#FFF7E8", stroke: COR.carvao, "stroke-width": 4 }, g);
      el("rect", { x: 300, y: 200, width: 300, height: 200, fill: "none", stroke: COR.ambarEsc, "stroke-width": 2 }, g);
      el("rect", { x: 330, y: 340, width: 240, height: 16, rx: 6, fill: "#8A5A2B" }, g);
      el("rect", { x: 350, y: 356, width: 10, height: 40, fill: "#8A5A2B" }, g);
      el("rect", { x: 540, y: 356, width: 10, height: 40, fill: "#8A5A2B" }, g);
      el("circle", { cx: 410, cy: 330, r: 9, fill: COR.branco, stroke: COR.cinza, "stroke-width": 2 }, g);
      el("circle", { cx: 490, cy: 330, r: 9, fill: COR.branco, stroke: COR.cinza, "stroke-width": 2 }, g);
      /* o cuco */
      g = e.corpoCuco;
      el("path", { d: "M424 244 L450 226 L476 244 Z", fill: "#8A5A2B" }, g);
      el("rect", { x: 428, y: 244, width: 44, height: 40, rx: 4, fill: "#B07A3E" }, g);
      el("line", { x1: 446, y1: 284, x2: 446, y2: 300, stroke: "#8A5A2B", "stroke-width": 1.5 }, g);
      el("line", { x1: 454, y1: 284, x2: 454, y2: 304, stroke: "#8A5A2B", "stroke-width": 1.5 }, g);
      g = e.mostrador;
      el("circle", { cx: ALVO[0], cy: ALVO[1], r: 15, fill: COR.branco, stroke: COR.carvao, "stroke-width": 1.5 }, g);
      for (var h = 0; h < 12; h++) {
        var a = h * Math.PI / 6;
        el("line", { x1: ALVO[0] + 12 * Math.sin(a), y1: ALVO[1] - 12 * Math.cos(a), x2: ALVO[0] + 14 * Math.sin(a), y2: ALVO[1] - 14 * Math.cos(a), stroke: COR.carvao, "stroke-width": 1 }, g);
      }
      var a11 = -Math.PI / 6;
      e.ph = el("line", { x1: ALVO[0], y1: ALVO[1], x2: ALVO[0] + 8 * Math.sin(a11), y2: ALVO[1] - 8 * Math.cos(a11), stroke: COR.escura, "stroke-width": 2, "stroke-linecap": "round" }, g);
      e.pm = el("line", { x1: ALVO[0], y1: ALVO[1], x2: ALVO[0], y2: ALVO[1] - 12, stroke: COR.escura, "stroke-width": 1.4, "stroke-linecap": "round" }, g);
      /* o visor da câmera */
      e.visor = el("g", {}, s);
      [[24, 24, 1, 1], [W - 24, 24, -1, 1], [24, VIS - 24, 1, -1], [W - 24, VIS - 24, -1, -1]].forEach(function (c) {
        el("path", { d: "M" + c[0] + " " + (c[1] + 50 * c[3]) + " L" + c[0] + " " + c[1] + " L" + (c[0] + 50 * c[2]) + " " + c[1], fill: "none", stroke: COR.titulo, "stroke-width": 6, "stroke-linecap": "round" }, e.visor);
      });
      /* as etapas */
      e.et = ["a casa", "a sala de jantar", "o cuco", "onze horas"].map(function (w, i) {
        var x = 112 + i * 225;
        var gg = el("g", {}, s);
        gg._r = el("rect", { x: x - 104, y: 548, width: 208, height: 62, rx: 31, fill: COR.branco, stroke: COR.lilas2, "stroke-width": 3 }, gg);
        gg._t = txt(gg, x, 589, w, { "font-size": 25, fill: COR.cinza, "text-anchor": "middle" });
        return gg;
      });
      return e;
    }
    function zoom(e, k) {
      var sx = k, tx = ALVO[0] - ALVO[0] * sx, ty = ALVO[1] - ALVO[1] * sx;
      /* mantém o alvo no centro do visor */
      var cx = W / 2, cy = VIS / 2;
      var dx = mix(0, cx - ALVO[0], Math.min(1, (k - 1) / 2)), dy = mix(0, cy - ALVO[1], Math.min(1, (k - 1) / 2));
      e.cena.setAttribute("transform", "translate(" + (tx + dx).toFixed(2) + " " + (ty + dy).toFixed(2) + ") scale(" + sx.toFixed(4) + ")");
    }
    function desenha(e, t) {
      var z1 = faixa(t, 1.0, 2.2), z2 = faixa(t, 2.8, 4.2), z3 = faixa(t, 4.8, 6.0);
      var k = 1 * Math.pow(1.6, z1) * Math.pow(3.2, z2) * Math.pow(2.9, z3);
      zoom(e, k);
      op(e.casa, 1 - faixa(t, 4.9, 5.7));
      op(e.corpoCuco, 1 - faixa(t, 5.3, 6.0));
      var etapa = t < 1.0 ? 0 : (t < 2.8 ? 1 : (t < 4.8 ? 2 : 3));
      if (t >= 6.0) etapa = 3;
      e.et.forEach(function (g, i) {
        var on = i <= etapa;
        var agora = i === etapa;
        g._r.setAttribute("fill", agora ? COR.creme : (on ? COR.lilas : COR.branco));
        g._r.setAttribute("stroke", agora ? COR.ambar : (on ? COR.linha : COR.lilas2));
        g._t.setAttribute("fill", agora ? COR.escura : (on ? COR.titulo : COR.cinza));
      });
    }
    laco("rz-camera", monta, desenha, 6.4);
  })();

  /* ---------- 9. A cidade e as serras ---------- */
  (function () {
    var W = 1760, H = 470;
    function medidor(pai, x, y, cor) {
      var g = el("g", {}, pai);
      txt(g, x, y - 14, "alegria", { "font-size": 24, fill: COR.cinza, "font-weight": "700" });
      el("rect", { x: x, y: y, width: 300, height: 26, rx: 13, fill: COR.branco, stroke: COR.linha, "stroke-width": 3 }, g);
      g._b = el("rect", { x: x + 3, y: y + 3, width: 0, height: 20, rx: 10, fill: cor }, g);
      return g;
    }
    function monta(box) {
      var s = tela(box, W, H), e = { s: s };
      e.p1 = el("g", {}, s);
      el("rect", { x: 0, y: 0, width: 800, height: H, rx: 28, fill: "#F2F0F7", stroke: COR.linha, "stroke-width": 3 }, e.p1);
      txt(e.p1, 34, 52, "A CIDADE · Paris, o palácio", { "font-size": 25, fill: COR.carvao, "letter-spacing": "1" });
      e.obj = ["livros", "máquinas", "invenções", "luxo"].map(function (w, i) {
        var g = pilula(e.p1, 60 + (i % 2) * 230, 140 + Math.floor(i / 2) * 76, w, COR.cinza, COR.branco, 26);
        return g;
      });
      e.m1 = medidor(e.p1, 470, 160, COR.forte);
      e.tedio = txt(e.p1, 470, 250, "o tédio", { "font-size": 28, fill: COR.forte });
      e.p2 = el("g", {}, s);
      el("rect", { x: 960, y: 0, width: 800, height: H, rx: 28, fill: COR.verdeClaro, stroke: COR.verde, "stroke-width": 3 }, e.p2);
      txt(e.p2, 994, 52, "AS SERRAS · Tormes", { "font-size": 25, fill: COR.verde, "letter-spacing": "1" });
      e.serra = el("path", { d: "M990 440 L1130 260 L1230 350 L1390 190 L1560 360 L1640 300 L1730 440", fill: "none", stroke: COR.verde, "stroke-width": 7, "stroke-linejoin": "round" }, s);
      e.vida = ["a terra", "a vida simples"].map(function (w, i) { return pilula(e.p2, 1000 + i * 150, 120, w, COR.verde, COR.branco, 26); });
      e.m2 = medidor(e.p2, 1420, 100, COR.verde);
      e.seta = el("path", { d: "M600 404 C 740 370, 860 370, 975 404", fill: "none", stroke: COR.ambar, "stroke-width": 6, "stroke-linecap": "round" }, s);
      e.setaP = el("path", { d: "M978 405 l-36 -4 l16 -26 z", fill: COR.ambar }, s);
      e.setaT = txt(s, 300, 414, "Jacinto troca a cidade pelas serras", { "font-size": 26, fill: COR.ambarEsc, "text-anchor": "middle" });
      return e;
    }
    function desenha(e, t) {
      op(e.p1, faixa(t, 0, 0.5));
      e.obj.forEach(function (g, i) { var a = faixa(t, 0.5 + i * 0.5, 1.0 + i * 0.5); op(g, a); g.setAttribute("transform", "translate(0 " + (-20 * (1 - a)).toFixed(1) + ")"); });
      e.m1._b.setAttribute("width", (mix(240, 30, faixa(t, 0.6, 2.8))).toFixed(1));
      op(e.tedio, faixa(t, 2.6, 3.1));
      traco(e.seta, faixa(t, 3.2, 3.9)); op(e.setaP, faixa(t, 3.8, 4.0)); op(e.setaT, faixa(t, 3.4, 4.0));
      op(e.p2, faixa(t, 4.0, 4.5));
      traco(e.serra, faixa(t, 4.4, 5.6));
      e.vida.forEach(function (g, i) { op(g, faixa(t, 5.2 + i * 0.4, 5.6 + i * 0.4)); });
      e.m2._b.setAttribute("width", (mix(20, 294, faixa(t, 5.6, 6.8))).toFixed(1));
    }
    laco("rz-serras", monta, desenha, 7.0);
  })();

  /* ---------- 10. O cortiço que acorda ---------- */
  (function () {
    var W = 1760, H = 380, N = 11, LG = 150, X0 = 55, Y0 = 120;
    function monta(box) {
      var s = tela(box, W, H), e = { s: s };
      el("rect", { x: 0, y: Y0 + 196, width: W, height: 40, rx: 12, fill: "#CFC7B8" }, s);
      el("path", { d: "M" + (X0 - 20) + " " + Y0 + " L" + (X0 + N * LG + 20) + " " + Y0 + " L" + (X0 + N * LG) + " " + (Y0 - 40) + " L" + X0 + " " + (Y0 - 40) + " Z", fill: "#9C5B45" }, s);
      e.portas = [];
      for (var i = 0; i < N; i++) {
        var x = X0 + i * LG;
        el("rect", { x: x, y: Y0, width: LG, height: 196, fill: "#EFE6D3", stroke: "#B9A98A", "stroke-width": 3 }, s);
        /* o lado de dentro aceso */
        el("rect", { x: x + 22, y: Y0 + 36, width: 46, height: 52, rx: 4, fill: COR.creme }, s);
        el("rect", { x: x + 84, y: Y0 + 70, width: 46, height: 126, rx: 4, fill: COR.creme }, s);
        /* as folhas fechadas */
        var jan = el("rect", { x: x + 22, y: Y0 + 36, width: 46, height: 52, rx: 4, fill: "#5E6B4E", stroke: "#3E4834", "stroke-width": 2 }, s);
        var por = el("rect", { x: x + 84, y: Y0 + 70, width: 46, height: 126, rx: 4, fill: "#6B4F3A", stroke: "#4A3626", "stroke-width": 2 }, s);
        e.portas.push([jan, por, x]);
      }
      e.sol = el("circle", { cx: W - 70, cy: 40, r: 30, fill: COR.creme, stroke: COR.ambar, "stroke-width": 4 }, s);
      e.hora = txt(s, W - 120, 50, "5 h", { "font-size": 30, fill: COR.ambarEsc, "text-anchor": "end" });
      e.rot = txt(s, W / 2, H - 4, "o cortiço abre os \"olhos\": portas e janelas, em fila", { "font-size": 27, fill: COR.escura, "text-anchor": "middle" });
      return e;
    }
    function desenha(e, t) {
      var sol = faixa(t, 0, 1.0);
      e.sol.setAttribute("cy", mix(110, 40, sol).toFixed(1)); op(e.sol, sol); op(e.hora, faixa(t, 0.4, 1.0));
      e.portas.forEach(function (p, i) {
        var a = faixa(t, 1.0 + i * 0.32, 1.6 + i * 0.32);
        var b = faixa(t, 1.2 + i * 0.32, 1.8 + i * 0.32);
        /* a janela abre de cima para baixo, como uma pálpebra; a porta abre de lado */
        p[0].setAttribute("height", (52 * (1 - a)).toFixed(1));
        p[1].setAttribute("width", (46 * (1 - b)).toFixed(1));
        p[1].setAttribute("x", (p[2] + 84 + 46 * b).toFixed(1));
      });
      op(e.rot, faixa(t, 1.0 + N * 0.32 + 0.4, 1.0 + N * 0.32 + 1.0));
    }
    laco("rz-cortico", monta, desenha, 1.0 + 11 * 0.32 + 1.2);
  })();

  /* ---------- 11. O meio que muda Jerônimo ---------- */
  (function () {
    var W = 1760, H = 470, PX = 560, PY = 250;
    function monta(box) {
      var s = tela(box, W, H), e = { s: s };
      e.halo = el("circle", { cx: PX, cy: PY, r: 210, fill: "#FFF1E6", stroke: COR.ambar, "stroke-width": 3, "stroke-dasharray": "10 10" }, s);
      e.pessoa = el("g", {}, s);
      e.cab = el("circle", { cx: PX, cy: PY - 70, r: 42 }, e.pessoa);
      e.corpo = el("path", { d: "M" + (PX - 70) + " " + (PY + 100) + " a70 70 0 0 1 140 0 L" + (PX + 70) + " " + (PY + 120) + " L" + (PX - 70) + " " + (PY + 120) + " Z" }, e.pessoa);
      e.nome = txt(s, PX, PY + 166, "Jerônimo", { "font-size": 27, fill: COR.carvao, "text-anchor": "middle" });
      e.forcas = [["o calor", PX - 330, 70], ["o pátio do cortiço", PX + 50, 30], ["a música e Rita", PX - 410, 400]].map(function (f) {
        return pilula(s, f[1], f[2], f[0], COR.ambarEsc, COR.cremeClaro, 25);
      });
      e.setas = [[PX - 230, 90, PX - 90, 170], [PX + 20, 50, PX + 10, 130], [PX - 260, 380, PX - 110, 320]].map(function (c) {
        return el("path", { d: "M" + c[0] + " " + c[1] + " L" + c[2] + " " + c[3], fill: "none", stroke: COR.ambar, "stroke-width": 5, "stroke-linecap": "round", "stroke-dasharray": "4 10" }, s);
      });
      e.lista = el("g", {}, s);
      txt(e.lista, 900, 110, "AOS POUCOS, ELE...", { "font-size": 24, fill: COR.forte, "letter-spacing": "2" });
      e.itens = ["abandona a mulher", "deixa o trabalho duro", "troca os costumes da terra natal"].map(function (w, i) { return txt(e.lista, 900, 175 + i * 62, "• " + w, { "font-size": 28, fill: COR.carvao, "font-weight": "700" }); });
      e.conc = txt(s, 900, 400, "Para o narrador, é o meio que o transforma.", { "font-size": 28, fill: COR.escura });
      return e;
    }
    function desenha(e, t) {
      var c = faixa(t, 1.6, 5.0);
      var cor = corMix(COR.teal, COR.forte, c);
      e.cab.setAttribute("fill", cor); e.corpo.setAttribute("fill", cor);
      op(e.halo, faixa(t, 0.2, 0.9));
      e.forcas.forEach(function (g, i) { op(g, faixa(t, 0.6 + i * 0.5, 1.1 + i * 0.5)); });
      e.setas.forEach(function (p, i) { op(p, faixa(t, 1.0 + i * 0.5, 1.5 + i * 0.5)); });
      op(e.lista, faixa(t, 1.8, 2.2));
      e.itens.forEach(function (n, i) { op(n, faixa(t, 2.4 + i * 0.9, 2.9 + i * 0.9)); });
      op(e.conc, faixa(t, 5.1, 5.6));
    }
    laco("rz-meio", monta, desenha, 5.8);
  })();
})();
