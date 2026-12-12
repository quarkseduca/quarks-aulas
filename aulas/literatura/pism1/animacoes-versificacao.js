/* Animações de Literatura do PISM I: Versificação (Teoria literária, 1.2) e o marca-texto de toda a Literatura.
   Em Literatura, a "figura que se move" mostra uma relação do texto (som, medida, forma), nunca enfeite:
   as sílabas que se juntam e param na última tônica, as tônicas que batem no lugar certo do verso, a frase que passa
   por cima do fim do verso, as rimas que se ligam, os blocos do soneto que se empilham.
   Regras do repositório: só se movem na tela aberta e depois que a figura aparece; ao sair da tela, o motor chama zera.
   Cada figura roda uma vez e fica parada no quadro final (nada de piscar em laço).
   Com prefers-reduced-motion, cada figura aparece direto no quadro final.
   Cores da Literatura (#D62839): o vermelho é quase igual ao vermelho de "errado" do motor, por isso aqui ele fica só
   em detalhes; a sílaba tônica e as pílulas usam o vinho escuro (#4D0F17) e o marca-texto é creme, com risco âmbar.
   Nomes com o prefixo li- (Literatura). Quem precisar do marca-texto em outra parte lista este arquivo em "scripts".
   - li-marca: os elementos com data-marca="1", "2"... de um trecho de HTML acendem em ordem (marca-texto creme);
       depois aparecem os com data-surge (a conclusão).
   - li-escansao: data-s="E|a|bro|as|ja|ne|las|pá|li|do|de|es|pan|to" (sílabas da gramática), data-j="0,2,10" (índices
       que se juntam com a sílaba seguinte: a elisão), data-t="12" (índice da última tônica), data-metro (nome do verso,
       opcional), data-fs (tamanho da letra). As caixas entram e o contador sobe (gramática); as vogais vizinhas se
       fundem (elisão); o que vem depois da tônica apaga; os números batem um a um, como palmas.
   - li-ritmo: data-s com as sílabas poéticas já juntas ("'Sta|mos|em|ple|no|mar|Dou|do|no es|pa|ço"), data-f="6,10"
       (as posições fortes), data-t (índice da última tônica), data-rot (o nome do ritmo). Um marcador percorre o verso
       e as barras sobem: baixas nas átonas, altas nas tônicas que dão o ritmo.
   - li-cavalga: data-v1 e data-v2 (dois versos), data-c (o trecho do fim do 1º verso em que a frase começa),
       data-c2 (o trecho do 2º verso em que ela termina). Marca o fim do verso e desenha a frase passando por cima dele.
   - li-rimas: os versos com data-rima="A", "B"... ganham, em ordem, a letra do esquema de rimas, e a palavra final
       (span data-fim) acende com a cor da letra.
   - li-esquemas: três quadras esquemáticas, uma ao lado da outra (AABB, ABAB, ABBA): os versos entram, as letras
       aparecem e os arcos ligam os versos que rimam.
   - li-soneto: os 14 versos entram em blocos (4 + 4 + 3 + 3), com as letras das rimas (data-esq="ABAB BABA CDC EDE",
       opcional) e o último verso acende: a chave de ouro. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#D62839", forte: "#B81D2D", escura: "#4D0F17", clara: "#FDE7E9",
              creme: "#FFEBA0", cremeClaro: "#FFF6D6", ambar: "#C99A00", ambarEsc: "#7A5B00",
              roxo: "#6551D1", titulo: "#3F2FA0", lilas: "#F1EEFD", lilas2: "#E4DEFB", linha: "#BFB6E6",
              carvao: "#292B2C", cinza: "#5E5A70", teal: "#0F8B8D", verde: "#1F9D62", branco: "#FFFFFF" };
  /* letras das rimas: nenhuma em vermelho, para não parecer correção */
  var RIMA = { A: ["#6551D1", "#ECE8FC"], B: ["#0F8B8D", "#DDF4F4"], C: ["#8A6A00", "#FFF1C4"], D: ["#1F9D62", "#DFF5EA"],
               E: ["#4D0F17", "#F6E3E6"], F: ["#5E5A70", "#ECEAF2"], G: ["#2F6BFF", "#E8F0FF"] };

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

  /* ---------- 1. Marca-texto creme: pistas que acendem no próprio texto da tela ---------- */
  (function () {
    var PASSO = 1.1;
    laco("li-marca", function (box) {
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
      return { marcas: marcas, surgem: surgem, n: n, fim: n * PASSO + 0.2 + surgem.length * 0.7 + 0.8 };
    }, function (e, t) {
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
    });
  })();

  /* ---------- 2. Escansão: da conta da gramática à conta do ouvido ---------- */
  laco("li-escansao", function (box) {
    var sil = (box.getAttribute("data-s") || "").split("|");
    var junta = (box.getAttribute("data-j") || "").split(",").filter(function (x) { return x !== ""; }).map(Number);
    var ton = +(box.getAttribute("data-t") || (sil.length - 1));
    var fs = +(box.getAttribute("data-fs") || 40);
    var metro = box.getAttribute("data-metro") || "";
    var pad = 14, gap = 12, h = fs + 30, junto = fs * 0.22;
    var grupos = [], g = [];
    sil.forEach(function (x, i) { g.push(i); if (junta.indexOf(i) < 0) { grupos.push(g); g = []; } });
    if (g.length) grupos.push(g);
    var larg = sil.map(function (x) { return Math.max(largura(x, fs), fs * 0.5); });
    var xa = [], x = 0;
    sil.forEach(function (s0, i) { xa.push(x); x += larg[i] + 2 * pad + gap; });
    var totalA = x - gap;
    var gx = [], gw = [], txb = [];
    x = 0;
    grupos.forEach(function (gr) {
      var w = 2 * pad, tx = x + pad;
      gr.forEach(function (i, k) {
        var extra = k < gr.length - 1 ? junto : 0;
        txb[i] = tx + larg[i] / 2; tx += larg[i] + extra; w += larg[i] + extra;
      });
      gx.push(x); gw.push(w);
      x += w + gap;
    });
    var totalB = x - gap;
    var W = Math.max(totalA, totalB) + 20, H = h + 160;
    var s = tela(box, W, H);
    var offA = (W - totalA) / 2, offB = (W - totalB) / 2;
    var y0 = 58;
    var gti = grupos.findIndex(function (gr) { return gr.indexOf(ton) >= 0; });
    var itens = sil.map(function (t0, i) {
      var gi = grupos.findIndex(function (gr) { return gr.indexOf(i) >= 0; });
      return { r: el("rect", { y: y0, height: h, rx: 16, fill: COR.branco, stroke: COR.linha, "stroke-width": 3 }, s), gi: gi, i: i };
    });
    itens.forEach(function (it) {
      it.tx = el("text", { y: y0 + h / 2 + fs * 0.36, "text-anchor": "middle", "font-size": fs, "font-weight": 700, fill: COR.carvao }, s);
      it.tx.textContent = sil[it.i];
    });
    var tags = [];
    grupos.forEach(function (gr, k) {
      if (gr.length < 2) return;
      var tg = txt(s, offB + gx[k] + gw[k] / 2, y0 + h + 30, "elisão", { "text-anchor": "middle", "font-size": 22, "font-weight": 700, fill: COR.ambarEsc });
      tags.push(tg);
    });
    var nums = grupos.map(function (gr, k) {
      return txt(s, offB + gx[k] + gw[k] / 2, 40, String(k + 1), { "text-anchor": "middle", "font-size": 30, fill: COR.escura });
    });
    var conta = txt(s, W / 2, y0 + h + 86, "", { "text-anchor": "middle", "font-size": 32, fill: COR.titulo });
    var e = { itens: itens, nums: nums, tags: tags, grupos: grupos, gti: gti, xa: xa, txb: txb, larg: larg, gx: gx, gw: gw,
              offA: offA, offB: offB, pad: pad, conta: conta, poet: gti + 1, n: sil.length, temJ: junta.length > 0, metro: metro };
    e.tA = 0.16 * e.n + 0.4;
    e.tB = e.tA + (e.temJ ? 0.5 : 0);
    e.tC = e.tB + (e.temJ ? 1.4 : 0.3);
    e.tD = e.tC + 0.9;
    e.fim = e.tD + 0.32 * e.poet + 1.0;
    return e;
  }, function (e, t) {
    var mor = e.temJ ? faixa(t, e.tB, e.tB + 1.1) : 0;
    var visto = 0;
    e.itens.forEach(function (it) {
      var i = it.i;
      var apar = faixa(t, i * 0.16, i * 0.16 + 0.3);
      if (apar > 0.5) visto++;
      var xA = e.offA + e.xa[i], wA = e.larg[i] + 2 * e.pad;
      var grupo = e.grupos[it.gi];
      var xB = e.offB + e.gx[it.gi], wB = e.gw[it.gi];
      var xr = mix(xA, xB, mor), wr = mix(wA, wB, mor);
      it.r.setAttribute("x", xr.toFixed(1));
      it.r.setAttribute("width", wr.toFixed(1));
      it.tx.setAttribute("x", mix(xA + wA / 2, e.offB + e.txb[i], mor).toFixed(1));
      var depois = it.gi > e.gti;
      var apaga = depois ? faixa(t, e.tC, e.tC + 0.5) : 0;
      it.r.setAttribute("opacity", (apar * (1 - 0.75 * apaga)).toFixed(3));
      it.tx.setAttribute("opacity", (apar * (1 - 0.65 * apaga)).toFixed(3));
      it.tx.setAttribute("text-decoration", apaga > 0.5 ? "line-through" : "none");
      var ac = it.gi === e.gti ? faixa(t, e.tC, e.tC + 0.5) : 0;
      var funde = grupo.length > 1 && mor > 0.3;
      it.r.setAttribute("fill", ac > 0.5 ? COR.escura : (funde ? COR.cremeClaro : COR.branco));
      it.r.setAttribute("stroke", ac > 0.5 ? COR.escura : (funde ? COR.ambar : COR.linha));
      it.tx.setAttribute("fill", ac > 0.5 ? COR.branco : COR.carvao);
    });
    e.tags.forEach(function (tg) { tg.setAttribute("opacity", faixa(t, e.tB + 0.6, e.tB + 1.1).toFixed(3)); });
    var batidas = 0;
    e.nums.forEach(function (n, k) {
      var ok = k <= e.gti;
      var a0 = e.tD + 0.32 * k;
      var a = ok ? faixa(t, a0, a0 + 0.22) : 0;
      if (ok && t >= a0 + 0.1) batidas = k + 1;
      n.setAttribute("opacity", a.toFixed(3));
      var pulo = ok ? Math.max(0, 1 - Math.abs(t - (a0 + 0.15)) / 0.18) : 0;
      n.setAttribute("transform", "translate(0," + (-8 * pulo).toFixed(1) + ")");
    });
    var txt0;
    if (t < e.tA) txt0 = "Sílabas da gramática: " + visto;
    else if (t < e.tB + (e.temJ ? 1.1 : 0)) txt0 = e.temJ ? "Vogais que se encontram viram uma sílaba só" : "Sílabas da gramática: " + e.n;
    else if (t < e.tD) txt0 = "A conta para na última sílaba tônica";
    else if (batidas < e.poet) txt0 = "Pelo ouvido: " + batidas;
    else txt0 = "Sílabas poéticas: " + e.poet + (e.metro ? " · " + e.metro : "");
    e.conta.textContent = txt0;
    e.conta.setAttribute("opacity", faixa(t, 0.1, 0.6).toFixed(3));
  });

  /* ---------- 3. Ritmo: as tônicas que batem no lugar certo ---------- */
  laco("li-ritmo", function (box) {
    var sil = (box.getAttribute("data-s") || "").split("|");
    var fortes = (box.getAttribute("data-f") || "").split(",").filter(function (x) { return x !== ""; }).map(Number);
    var ton = +(box.getAttribute("data-t") || (sil.length - 1));
    var rot = box.getAttribute("data-rot") || "";
    var fs = +(box.getAttribute("data-fs") || 34);
    var pad = 10, gap = 10, h = fs + 24;
    var larg = sil.map(function (x) { return Math.max(largura(x, fs, 600), fs * 0.9); });
    var xs = [], x = 0;
    sil.forEach(function (s0, i) { xs.push(x); x += larg[i] + 2 * pad + gap; });
    var W = x - gap + 20, H = 300;
    var s = tela(box, W, H);
    var base = 150, yb = base + 10;
    var itens = sil.map(function (s0, i) {
      var w = larg[i] + 2 * pad, cx = 10 + xs[i] + w / 2;
      var forte = fortes.indexOf(i + 1) >= 0, depois = i > ton;
      var barra = el("rect", { x: cx - 13, width: 26, rx: 8, fill: forte ? COR.escura : COR.lilas2 }, s);
      var r = el("rect", { x: 10 + xs[i], y: yb, width: w, height: h, rx: 14, fill: COR.branco, stroke: COR.linha, "stroke-width": 2.5 }, s);
      var tx = txt(s, cx, yb + h / 2 + fs * 0.36, s0, { "text-anchor": "middle", "font-size": fs, "font-weight": 600, fill: COR.carvao });
      var nu = depois ? null : txt(s, cx, yb + h + 40, String(i + 1), { "text-anchor": "middle", "font-size": 28, "font-weight": forte ? 800 : 600, fill: forte ? COR.escura : COR.cinza });
      return { barra: barra, r: r, tx: tx, nu: nu, forte: forte, depois: depois, cx: cx, alto: forte ? 104 : 26 };
    });
    var marcador = el("circle", { r: 9, cy: yb - 128, fill: COR.ambar }, s);
    var rotulo = txt(s, W - 10, 32, rot, { "text-anchor": "end", "font-size": 28, fill: COR.escura });
    return { itens: itens, marcador: marcador, rotulo: rotulo, base: base, n: sil.length, fim: 0.42 * sil.length + 1.6 };
  }, function (e, t) {
    var PASSO = 0.42;
    e.itens.forEach(function (it, i) {
      var a = faixa(t, i * PASSO, i * PASSO + 0.3);
      var alto = it.depois ? 0 : it.alto * a;
      it.barra.setAttribute("y", (e.base - alto).toFixed(1));
      it.barra.setAttribute("height", Math.max(0, alto).toFixed(1));
      it.barra.setAttribute("opacity", it.depois ? 0 : 1);
      it.r.setAttribute("opacity", it.depois ? 0.35 : 1);
      it.tx.setAttribute("opacity", it.depois ? 0.4 : 1);
      var ativo = !it.depois && it.forte && a > 0.5;
      it.r.setAttribute("stroke", ativo ? COR.escura : COR.linha);
      it.r.setAttribute("fill", ativo ? COR.cremeClaro : COR.branco);
      if (it.nu) it.nu.setAttribute("opacity", (0.25 + 0.75 * a).toFixed(3));
    });
    var k = Math.min(e.n - 1, t / PASSO);
    var i0 = Math.floor(k), fr = k - i0;
    var x = i0 + 1 < e.n ? mix(e.itens[i0].cx, e.itens[i0 + 1].cx, suave(fr)) : e.itens[e.n - 1].cx;
    e.marcador.setAttribute("cx", x.toFixed(1));
    e.marcador.setAttribute("opacity", (t < PASSO * e.n ? 1 : 1 - faixa(t, PASSO * e.n, PASSO * e.n + 0.4)).toFixed(3));
    e.rotulo.setAttribute("opacity", faixa(t, PASSO * e.n + 0.2, PASSO * e.n + 0.9).toFixed(3));
  });

  /* ---------- 4. Enjambement: a frase passa por cima do fim do verso ---------- */
  laco("li-cavalga", function (box) {
    var v1 = box.getAttribute("data-v1") || "", v2 = box.getAttribute("data-v2") || "";
    var c1 = box.getAttribute("data-c") || "", c2 = box.getAttribute("data-c2") || "";
    var fs = +(box.getAttribute("data-fs") || 44);
    var W = 1160, H = 330, x0 = 70, y1 = 120, y2 = 240;
    var s = tela(box, W, H);
    var i1 = v1.lastIndexOf(c1), i2 = v2.indexOf(c2);
    var antes1 = largura(v1.slice(0, i1), fs, 600), w1 = largura(c1, fs, 600), tot1 = largura(v1, fs, 600);
    var antes2 = largura(v2.slice(0, i2), fs, 600), w2 = largura(c2, fs, 600);
    var hl1 = el("rect", { x: x0 + antes1 - 6, y: y1 - fs * 0.86, width: w1 + 12, height: fs * 1.12, rx: 9, fill: COR.creme }, s);
    var hl2 = el("rect", { x: x0 + antes2 - 6, y: y2 - fs * 0.86, width: w2 + 12, height: fs * 1.12, rx: 9, fill: COR.creme }, s);
    var t1 = txt(s, x0, y1, v1, { "font-size": fs, "font-weight": 600, fill: COR.carvao });
    var t2 = txt(s, x0, y2, v2, { "font-size": fs, "font-weight": 600, fill: COR.carvao });
    var xf = x0 + tot1 + 26;
    var fimV = el("line", { x1: xf, y1: y1 - fs, x2: xf, y2: y1 + 14, stroke: COR.escura, "stroke-width": 5, "stroke-linecap": "round" }, s);
    var fimT = txt(s, xf, y1 - fs - 14, "fim do verso", { "text-anchor": "middle", "font-size": 24, fill: COR.escura });
    var ya = (y1 + y2) / 2 - 4;
    var d = "M" + (x0 + antes1 + w1 / 2) + " " + (y1 + 14) + " C" + (x0 + antes1 + w1 / 2) + " " + (ya + 10) + " " +
            (x0 + antes1 + w1 / 2 - 60) + " " + ya + " " + (x0 + antes1 - 120) + " " + ya + " L" + (x0 - 10) + " " + ya +
            " C" + (x0 - 40) + " " + ya + " " + (x0 - 44) + " " + (y2 - fs * 0.4) + " " + (x0 - 14) + " " + (y2 - fs * 0.4);
    var seta = el("path", { d: d, fill: "none", stroke: COR.ambar, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, s);
    var ponta = el("path", { d: "M0 -11 L16 0 L0 11 Z", fill: COR.ambar, transform: "translate(" + (x0 - 14) + " " + (y2 - fs * 0.4) + ")" }, s);
    var L = 1200;
    try { L = seta.getTotalLength(); } catch (err) { L = 1200; }
    seta.setAttribute("stroke-dasharray", L + " " + L);
    var leg = txt(s, x0, H - 14, "A frase não para no fim do verso: enjambement (cavalgamento)", { "text-anchor": "start", "font-size": 28, fill: COR.titulo });
    return { t1: t1, t2: t2, hl1: hl1, hl2: hl2, fimV: fimV, fimT: fimT, seta: seta, ponta: ponta, L: L, leg: leg, fim: 5.0 };
  }, function (e, t) {
    e.t1.setAttribute("opacity", faixa(t, 0, 0.5).toFixed(3));
    e.t2.setAttribute("opacity", faixa(t, 0.3, 0.8).toFixed(3));
    var f = faixa(t, 0.9, 1.4);
    e.fimV.setAttribute("opacity", f.toFixed(3));
    e.fimT.setAttribute("opacity", f.toFixed(3));
    e.hl1.setAttribute("opacity", faixa(t, 1.6, 2.1).toFixed(3));
    var a = faixa(t, 2.1, 3.4);
    e.seta.setAttribute("stroke-dashoffset", (e.L * (1 - a)).toFixed(1));
    e.seta.setAttribute("opacity", a > 0.001 ? 1 : 0);
    e.ponta.setAttribute("opacity", a > 0.97 ? 1 : 0);
    e.hl2.setAttribute("opacity", faixa(t, 3.4, 3.9).toFixed(3));
    e.leg.setAttribute("opacity", faixa(t, 4.0, 4.6).toFixed(3));
  });

  /* ---------- 5. Esquema de rimas no próprio texto ---------- */
  (function () {
    var PASSO = 0.7;
    laco("li-rimas", function (box) {
      var versos = [].slice.call(box.querySelectorAll("[data-rima]"));
      versos.forEach(function (v) {
        var b = v.querySelector(".li-letra");
        if (!b) {
          b = document.createElement("b");
          b.className = "li-letra";
          v.appendChild(b);
        }
        var L = v.getAttribute("data-rima"), c = RIMA[L] || RIMA.A;
        b.textContent = L;
        b.style.cssText = "display:inline-block;margin-left:14px;min-width:34px;text-align:center;border-radius:10px;font-size:0.8em;line-height:1.3;color:#fff;background:" + c[0] + ";transition:none";
        var f = v.querySelector("[data-fim]");
        if (f) { f.style.borderRadius = "8px"; f.style.padding = "0 4px"; f.style.transition = "none"; }
      });
      return { versos: versos, fim: versos.length * PASSO + 0.8 };
    }, function (e, t) {
      e.versos.forEach(function (v, i) {
        var a = faixa(t, i * PASSO, i * PASSO + 0.5);
        var L = v.getAttribute("data-rima"), c = RIMA[L] || RIMA.A;
        var b = v.querySelector(".li-letra");
        b.style.opacity = a.toFixed(3);
        var f = v.querySelector("[data-fim]");
        if (f) f.style.backgroundColor = a > 0.05 ? c[1] : "transparent";
        if (f) f.style.color = a > 0.5 ? c[0] : "";
      });
    });
  })();

  /* ---------- 6. Os três esquemas de rima, com os arcos que ligam os versos ---------- */
  laco("li-esquemas", function (box) {
    var W = 1240, H = 450;
    var s = tela(box, W, H);
    var cols = [
      { nome: "emparelhadas", esq: "AABB", pares: [[0, 1, 34], [2, 3, 34]] },
      { nome: "alternadas", esq: "ABAB", pares: [[0, 2, 34], [1, 3, 70]] },
      { nome: "interpoladas", esq: "ABBA", pares: [[0, 3, 70], [1, 2, 34]] }
    ];
    var larguras = [250, 210, 236, 200];
    var e = { cols: [], fim: 0 };
    cols.forEach(function (c, k) {
      var x0 = 20 + k * 420, g = el("g", {}, s);
      var tit = txt(g, x0, 44, c.nome, { "font-size": 32, fill: COR.titulo });
      var sub = txt(g, x0, 82, c.esq, { "font-size": 28, fill: COR.cinza, "letter-spacing": "6" });
      var linhas = [], letras = [], arcos = [];
      [0, 1, 2, 3].forEach(function (i) {
        var y = 130 + i * 76;
        var L = c.esq[i], cor = RIMA[L];
        linhas.push(el("rect", { x: x0, y: y, width: larguras[i], height: 26, rx: 13, fill: COR.lilas2 }, g));
        var cx = x0 + 280, cy = y + 13;
        var bola = el("g", {}, g);
        el("circle", { cx: cx, cy: cy, r: 22, fill: cor[0] }, bola);
        txt(bola, cx, cy + 9, L, { "text-anchor": "middle", "font-size": 26, fill: COR.branco });
        letras.push(bola);
      });
      c.pares.forEach(function (p) {
        var ya = 130 + p[0] * 76 + 13, yb = 130 + p[1] * 76 + 13, xa = x0 + 304, dx = p[2];
        var cor = RIMA[c.esq[p[0]]][0];
        var a = el("path", { d: "M" + xa + " " + ya + " C" + (xa + dx) + " " + ya + " " + (xa + dx) + " " + yb + " " + xa + " " + yb,
                              fill: "none", stroke: cor, "stroke-width": 5, "stroke-linecap": "round" }, g);
        var len = 300;
        try { len = a.getTotalLength(); } catch (err) { len = 300; }
        a.setAttribute("stroke-dasharray", len + " " + len);
        arcos.push({ p: a, L: len });
      });
      var t0 = k * 2.1;
      e.cols.push({ tit: tit, sub: sub, linhas: linhas, letras: letras, arcos: arcos, t0: t0 });
      e.fim = t0 + 2.4;
    });
    return e;
  }, function (e, t) {
    e.cols.forEach(function (c) {
      var t0 = c.t0;
      c.tit.setAttribute("opacity", faixa(t, t0, t0 + 0.3).toFixed(3));
      c.sub.setAttribute("opacity", faixa(t, t0 + 1.4, t0 + 1.8).toFixed(3));
      c.linhas.forEach(function (l, i) { l.setAttribute("opacity", faixa(t, t0 + 0.1 * i, t0 + 0.1 * i + 0.3).toFixed(3)); });
      c.letras.forEach(function (b, i) { b.setAttribute("opacity", faixa(t, t0 + 0.4 + 0.15 * i, t0 + 0.6 + 0.15 * i).toFixed(3)); });
      c.arcos.forEach(function (a, i) {
        var k = faixa(t, t0 + 1.0 + 0.35 * i, t0 + 1.6 + 0.35 * i);
        a.p.setAttribute("stroke-dashoffset", (a.L * (1 - k)).toFixed(1));
        a.p.setAttribute("opacity", k > 0.001 ? 1 : 0);
      });
    });
  });

  /* ---------- 7. O soneto: 4 + 4 + 3 + 3 e a chave de ouro ---------- */
  laco("li-soneto", function (box) {
    var esq = (box.getAttribute("data-esq") || "").replace(/\s+/g, "");
    var W = 760, H = 640;
    var s = tela(box, W, H);
    var blocos = [4, 4, 3, 3], nomes = ["1º quarteto", "2º quarteto", "1º terceto", "2º terceto"];
    var y = 10, v = 0, e = { blocos: [], letras: [], fim: 0 };
    var larg = [330, 300, 320, 290, 310, 335, 300, 320, 305, 330, 295, 315, 300, 340];
    blocos.forEach(function (n, b) {
      var g = el("g", {}, s), y0 = y;
      for (var i = 0; i < n; i++, v++) {
        var ultimo = v === 13;
        var r = el("rect", { x: 70, y: y, width: larg[v], height: 24, rx: 12, fill: ultimo ? COR.lilas2 : COR.lilas2 }, g);
        txt(g, 52, y + 21, String(v + 1), { "text-anchor": "end", "font-size": 24, "font-weight": 700, fill: COR.cinza });
        if (esq[v]) {
          var L = esq[v], c = RIMA[L] || RIMA.A, lb = el("g", { opacity: 0 }, s);
          el("rect", { x: 70 + larg[v] + 14, y: y - 3, width: 34, height: 30, rx: 9, fill: c[0] }, lb);
          txt(lb, 70 + larg[v] + 31, y + 20, L, { "text-anchor": "middle", "font-size": 23, fill: COR.branco });
          e.letras.push({ g: lb, v: v });
        }
        if (ultimo) e.ultimo = r;
        y += 34;
      }
      var meio = (y0 + y - 34 + 24) / 2;
      txt(g, 470, meio + 9, nomes[b], { "font-size": 28, fill: COR.titulo });
      e.blocos.push({ g: g, t0: b * 0.9 });
      y += 22;
    });
    var chave = el("g", { opacity: 0 }, s);
    el("rect", { x: 450, y: y - 14, width: 290, height: 50, rx: 25, fill: COR.escura }, chave);
    el("path", { d: "M470 " + (y - 14) + " L452 " + (y - 40), stroke: COR.escura, "stroke-width": 4, "stroke-linecap": "round" }, chave);
    txt(chave, 595, y + 20, "chave de ouro", { "text-anchor": "middle", "font-size": 26, fill: COR.branco });
    var total = txt(s, 70, y + 24, "4 + 4 + 3 + 3 = 14 versos", { "font-size": 30, fill: COR.escura });
    e.chave = chave; e.total = total;
    e.tL = 4 * 0.9 + 0.3;
    e.tC = e.tL + (e.letras.length ? 14 * 0.18 + 0.4 : 0.2);
    e.fim = e.tC + 1.4;
    return e;
  }, function (e, t) {
    e.blocos.forEach(function (b) {
      var a = faixa(t, b.t0, b.t0 + 0.6);
      b.g.setAttribute("opacity", a.toFixed(3));
      b.g.setAttribute("transform", "translate(0," + (-26 * (1 - a)).toFixed(1) + ")");
    });
    e.total.setAttribute("opacity", faixa(t, e.tL - 0.3, e.tL + 0.2).toFixed(3));
    e.letras.forEach(function (l) { l.g.setAttribute("opacity", faixa(t, e.tL + 0.18 * l.v, e.tL + 0.18 * l.v + 0.3).toFixed(3)); });
    var c = faixa(t, e.tC, e.tC + 0.7);
    e.chave.setAttribute("opacity", c.toFixed(3));
    if (e.ultimo) {
      e.ultimo.setAttribute("fill", c > 0.3 ? COR.creme : COR.lilas2);
      e.ultimo.setAttribute("stroke", c > 0.3 ? COR.ambar : "none");
      e.ultimo.setAttribute("stroke-width", 3);
    }
  });
})();
