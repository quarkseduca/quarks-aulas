/* Animações da Literatura do PISM I: Literaturas africanas e afro-brasileira (Literatura contemporânea, partes 1 a 4).
   Em Literatura, a figura que se move mostra uma relação do texto (o tempo da colônia, quem fala, a voz que passa de
   geração em geração), nunca enfeite. Cores da Literatura (#D62839) no COR; marca-texto em creme, porque o vermelho
   da disciplina é quase igual ao vermelho de "errado" do motor.
   Regra: só se movem na tela aberta e depois que a figura aparece; ao sair da tela, o motor chama zera.
   Cada figura se monta uma vez e fica parada no quadro final (nada de piscar em laço).
   Com prefers-reduced-motion, cada figura aparece direto no quadro final.
   Nomes com o prefixo afr- (único deste arquivo).
   - afr-marca: anima um trecho de HTML já escrito na tela. Os elementos com data-marca="1", "2"... acendem em ordem
       (marca-texto creme, como quem grifa a pista no texto); depois aparecem os com data-surge (a conclusão).
   - afr-mapa: os cinco países africanos de língua portuguesa (datas da apostila, 11.3, e da Teoria do Portal, lit08).
       Modo "historia" (padrão): Portugal liga-se às cinco colônias (até os anos de 1970); 1961, 1963 e 1964, as guerras
       de libertação em Angola, na Guiné-Bissau e em Moçambique; 1974, a Revolução dos Cravos; os laços se desfazem e
       cada país acende com o ano da independência (Guiné-Bissau 1974; Moçambique, Cabo Verde, São Tomé e Príncipe e
       Angola 1975). Modo "foco" (data-paises="ang stp moz cv gb"): só acende os países pedidos, com o nome.
       Contornos esquemáticos (longitude e latitude simplificadas); a caixa precisa de pelo menos 900 px de largura.
   - afr-raiz: o imbondeiro do exemplo "Regresso" (poema do Quarks): três galhos caem (a perda: os avós levados no
       navio, o nome trocado, os galhos cortados); depois a raiz acende ("mas a raiz ficou contigo") e brotam galhos novos
       ("canto na língua que me deste"). Mostra que o poema não é só lamento: registra a dor e afirma a resistência.
   - afr-voz: quem fala da negritude. À esquerda, falar SOBRE (de fora): o poeta observa e aponta "eles", sem nome;
       à direita, falar DE SI (de dentro): o balão "eu" vira "nós", a pessoa negra sujeito da própria voz.
   - afr-paredes: o "Emparedado" de Cruz e Sousa: "pedra sobre pedra", as gerações acumulam os anéis de pedras em volta
       do poeta negro, até fechar tudo; legenda "o emparedado de uma raça".
   - afr-vozes: "Vozes-mulheres", de Conceição Evaristo: as cinco gerações (bisavó, avó, mãe, eu, filha), cada uma com o
       que a sua voz carrega (descrição da apostila); a onda da voz cresce de uma geração para a outra. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var COR = { d: "#D62839", forte: "#B81D2D", escura: "#4D0F17", clara: "#FDE7E9", media: "#F2A7AF",
              roxo: "#6551D1", titulo: "#3F2FA0", lilas: "#F1EEFD", lilas2: "#E2DCF8", linha: "#BFB6E6",
              amarelo: "#FFD10C", creme: "#FFF4C2", ouro: "#D9A800", carvao: "#292B2C", cinza: "#5E5A70",
              cinzaClaro: "#A9A6B8", terra: "#8A5A3C", terraClara: "#C79A72", branco: "#FFFFFF" };

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": "800", "font-size": "24", fill: COR.titulo }, at || {}), pai);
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
  function mix(a, b, k) {
    function c(s, i) { return parseInt(s.substr(1 + 2 * i, 2), 16); }
    var r = [0, 1, 2].map(function (i) { return Math.round(c(a, i) + (c(b, i) - c(a, i)) * k); });
    return "rgb(" + r.join(",") + ")";
  }

  /* Fábrica: monta(box) devolve o estado; desenha(estado, t em segundos); fim = instante mostrado parado. */
  function laco(nome, monta, desenha, fim) {
    function duracao(e) { return typeof fim === "function" ? fim(e) : fim; }
    window.QuarksAnimacoes[nome] = {
      inicia: function (box) { var e = box._estado = monta(box); desenha(e, duracao(e)); },
      zera: function (box) { var e = box._estado = monta(box); desenha(e, duracao(e)); },
      roda: function (box) {
        var e = box._estado = monta(box), f = duracao(e);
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

  /* ---------- 1. Marca-texto creme: pistas que acendem no próprio texto da tela ---------- */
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
        m.style.backgroundColor = "rgba(255,235,160," + (0.95 * a).toFixed(3) + ")";
        m.style.boxShadow = a > 0 ? "0 3px 0 0 rgba(201,154,0," + (0.9 * a).toFixed(3) + ")" : "none";
      });
      var t1 = e.n * PASSO + 0.2;
      e.surgem.forEach(function (s, i) {
        var a = faixa(t, t1 + i * 0.7, t1 + i * 0.7 + 0.7);
        s.style.opacity = a.toFixed(3);
        s.style.transform = "translateY(" + (12 * (1 - a)).toFixed(1) + "px)";
      });
    }
    laco("afr-marca", monta, desenha, function (e) { return e.n * PASSO + 0.2 + e.surgem.length * 0.7 + 0.8; });
  })();

  /* ---------- 2. Mapa: os cinco países africanos de língua portuguesa ---------- */
  (function () {
    var W = 900, H = 600;
    var AFRICA = "M341 77 L367 82 L378 78 L390 72 L403 70 L428 69 L451 67 L454 71 L460 69 L456 79 L460 82 L453 88 L458 93 L462 96 L474 98 L488 102 L492 108 L504 112 L515 116 L523 111 L522 103 L532 98 L544 100 L549 104 L558 107 L571 108 L585 112 L594 108 L608 109 L610 118 L613 125 L619 133 L624 145 L630 160 L640 174 L642 181 L644 196 L652 202 L657 217 L662 223 L670 231 L678 240 L685 245 L684 248 L694 255 L708 253 L724 249 L740 245 L740 255 L735 268 L728 280 L718 296 L708 308 L693 318 L676 334 L666 346 L659 359 L656 374 L659 384 L661 398 L666 402 L666 416 L666 430 L663 440 L644 451 L634 460 L625 467 L628 477 L630 489 L629 496 L613 506 L610 510 L612 516 L610 526 L602 533 L592 546 L579 558 L567 564 L557 566 L540 566 L522 572 L514 567 L511 567 L509 560 L509 552 L503 538 L498 528 L489 517 L486 506 L484 488 L476 474 L469 460 L464 449 L465 439 L467 429 L471 420 L477 412 L478 403 L474 391 L472 377 L467 370 L466 363 L460 355 L449 345 L447 333 L448 321 L451 311 L449 303 L444 297 L432 297 L423 298 L414 284 L401 284 L389 287 L378 291 L368 294 L354 292 L341 293 L330 297 L319 294 L302 280 L292 273 L289 265 L279 254 L274 248 L265 241 L264 233 L262 225 L266 215 L269 201 L268 191 L263 181 L266 172 L271 162 L278 152 L281 144 L290 134 L302 131 L313 119 L315 107 L323 94 L334 89 L339 81Z";
    var MADA = "M727 412 L733 430 L736 436 L731 448 L728 454 L722 472 L717 485 L712 502 L700 507 L690 502 L685 483 L686 477 L693 467 L690 450 L693 441 L706 438 L716 430 L718 423 L724 416Z";
    var PORTUGAL = "M320 33 L325 33 L339 35 L334 41 L333 51 L330 52 L333 61 L330 66 L330 68 L320 69 L320 62 L316 57 L319 48 L320 41Z";
    var ESPANHA = "M325 33 L317 27 L326 22 L354 24 L369 24 L387 28 L404 32 L403 35 L388 41 L382 49 L380 52 L383 57 L377 65 L367 71 L351 71 L343 76 L337 70 L330 68 L330 66 L333 61 L330 52 L333 51 L334 41 L339 35Z";
    var PT = [326, 50];
    /* cada país: contorno (ou ilhas), ponto de ligação, rótulo (x, y, alinhamento), ano, linha-guia, ano da guerra */
    var PAISES = {
      gb:  { nome: "Guiné-Bissau", ano: "1974", guerra: 1963, d: "M265 241 L277 239 L286 239 L286 244 L287 247 L279 252 L274 248Z",
             pt: [277, 245], rot: [190, 268, "end"], guia: [196, 262, 268, 246] },
      moz: { nome: "Moçambique", ano: "1975", guerra: 1964, d: "M666 402 L666 416 L666 430 L663 440 L644 451 L634 460 L625 467 L628 477 L630 489 L629 496 L613 506 L610 510 L612 516 L607 516 L605 503 L602 485 L610 475 L612 461 L611 446 L595 439 L593 433 L614 426 L619 430 L624 430 L629 446 L631 440 L633 430 L626 422 L624 409 L630 408 L644 409 L652 407Z",
             pt: [638, 444], rot: [692, 368, "start"], guia: [690, 376, 650, 430] },
      cv:  { nome: "Cabo Verde", ano: "1975", ilhas: [[206, 209], [207, 210], [212, 212], [222, 211], [222, 215], [217, 222], [220, 221], [211, 224], [209, 224]], r: 4.2,
             pt: [215, 216], rot: [190, 196, "end"], guia: [194, 196, 206, 208] },
      stp: { nome: "São Tomé e Príncipe", ano: "1975", ilhas: [[428, 326], [434, 317]], r: 5,
             pt: [431, 322], rot: [404, 372, "end"], guia: [400, 362, 426, 330] },
      ang: { nome: "Angola", ano: "1975", guerra: 1961, d: "M464 449 L465 439 L467 429 L471 420 L477 412 L478 403 L474 391 L472 377 L467 370 L473 369 L496 369 L498 376 L505 385 L515 384 L518 378 L524 377 L534 379 L536 397 L535 405 L550 405 L550 419 L535 419 L536 441 L546 451 L528 456 L514 450 L479 450Z M460 355 L466 359 L472 362 L467 368 L466 363Z",
             pt: [505, 412], rot: [452, 472, "end"], guia: [456, 464, 488, 424] }
    };
    var ORDEM = ["gb", "moz", "cv", "stp", "ang"];          /* ordem das independências */
    var LACOS = ["cv", "gb", "stp", "ang", "moz"];          /* ordem em que os laços coloniais aparecem */
    var GUERRAS = [["ang", 1961], ["gb", 1963], ["moz", 1964]];

    function monta(box) {
      var modo = box.getAttribute("data-modo") || "historia";
      var foco = (box.getAttribute("data-paises") || "").split(/\s+/).filter(Boolean);
      var s = tela(box, W, H);
      var e = { modo: modo, foco: foco, p: {} };
      e.base = el("g", {}, s);
      el("path", { d: ESPANHA, fill: COR.lilas2, stroke: COR.linha, "stroke-width": 1.5 }, e.base);
      el("path", { d: AFRICA, fill: COR.branco, stroke: COR.linha, "stroke-width": 2, "stroke-linejoin": "round" }, e.base);
      el("path", { d: MADA, fill: COR.branco, stroke: COR.linha, "stroke-width": 2, "stroke-linejoin": "round" }, e.base);
      e.portugal = el("path", { d: PORTUGAL, fill: COR.cinza, stroke: COR.carvao, "stroke-width": 1.5 }, e.base);
      e.ptRotulo = txt(e.base, 304, 56, "Portugal", { "text-anchor": "end", fill: COR.cinza });
      e.anel = el("circle", { cx: PT[0], cy: PT[1], r: 10, fill: "none", stroke: COR.d, "stroke-width": 4, opacity: 0 }, s);
      e.lacos = el("g", {}, s);
      ORDEM.forEach(function (k) {
        var c = PAISES[k], g = el("g", {}, s), p = { g: g, c: c };
        if (c.d) p.forma = [el("path", { d: c.d, fill: COR.branco, stroke: COR.cinzaClaro, "stroke-width": 2, "stroke-linejoin": "round" }, g)];
        else {
          var cx = c.pt[0], cy = c.pt[1];
          p.forma = c.ilhas.map(function (q) {
            return el("circle", { cx: cx + (q[0] - cx) * 1.9, cy: cy + (q[1] - cy) * 1.9, r: c.r, fill: COR.cinzaClaro, stroke: COR.cinza, "stroke-width": 1 }, g);
          });
        }
        p.laco = el("line", { x1: PT[0], y1: PT[1], x2: PT[0], y2: PT[1], stroke: COR.cinza, "stroke-width": 2.5, "stroke-dasharray": "7 7", opacity: 0 }, e.lacos);
        p.rot = el("g", { opacity: 0 }, s);
        el("line", { x1: c.guia[0], y1: c.guia[1], x2: c.guia[2], y2: c.guia[3], stroke: COR.forte, "stroke-width": 2 }, p.rot);
        txt(p.rot, c.rot[0], c.rot[1], c.nome, { "text-anchor": c.rot[2], "font-size": 23 });
        p.anoT = txt(p.rot, c.rot[0], c.rot[1] + 27, c.ano, { "text-anchor": c.rot[2], "font-size": 23, fill: COR.forte });
        e.p[k] = p;
      });
      e.ano = txt(s, 886, 52, "", { "text-anchor": "end", "font-size": 44, fill: COR.titulo });
      e.leg = txt(s, 886, 86, "", { "text-anchor": "end", "font-size": 23, "font-weight": "700", fill: COR.cinza });
      if (modo === "foco") e.ano.style.display = e.leg.style.display = "none";
      return e;
    }
    function pinta(p, a) {
      p.forma.forEach(function (f) {
        f.setAttribute("fill", mix(p.c.d ? "#FFFFFF" : "#A9A6B8", COR.d, a));
        f.setAttribute("stroke", a > 0.5 ? COR.forte : (p.c.d ? COR.cinzaClaro : COR.cinza));
      });
    }
    function desenha(e, t) {
      if (e.modo === "foco") {
        e.base.setAttribute("opacity", faixa(t, 0, 0.6).toFixed(3));
        ORDEM.forEach(function (k, i) {
          var p = e.p[k], liga = e.foco.indexOf(k) >= 0;
          var a = liga ? faixa(t, 0.7 + 0.5 * e.foco.indexOf(k), 1.3 + 0.5 * e.foco.indexOf(k)) : 0;
          p.g.setAttribute("opacity", faixa(t, 0, 0.6).toFixed(3));
          pinta(p, a);
          p.rot.setAttribute("opacity", a.toFixed(3));
        });
        return;
      }
      /* A. o mapa aparece */
      var a0 = faixa(t, 0, 0.8);
      e.base.setAttribute("opacity", a0.toFixed(3));
      /* B. os laços coloniais */
      LACOS.forEach(function (k, i) {
        var p = e.p[k], a = faixa(t, 0.8 + i * 0.28, 1.5 + i * 0.28), sai = faixa(t, 5.2, 6.0);
        p.g.setAttribute("opacity", a0.toFixed(3));
        p.laco.setAttribute("x2", (PT[0] + (p.c.pt[0] - PT[0]) * a).toFixed(1));
        p.laco.setAttribute("y2", (PT[1] + (p.c.pt[1] - PT[1]) * a).toFixed(1));
        p.laco.setAttribute("opacity", (a > 0 ? 1 - sai : 0).toFixed(3));
      });
      /* D. a Revolução dos Cravos */
      var r = faixa(t, 4.5, 5.4);
      e.anel.setAttribute("r", (10 + 40 * r).toFixed(1));
      e.anel.setAttribute("opacity", (r > 0 && r < 1 ? 1 - r : 0).toFixed(3));
      e.portugal.setAttribute("fill", r > 0 && r < 1 ? COR.d : COR.cinza);
      /* E. as independências */
      ORDEM.forEach(function (k, i) {
        var p = e.p[k], a = faixa(t, 5.6 + i * 0.5, 6.2 + i * 0.5);
        pinta(p, a);
        if (p.c.d && a > 0) { p.forma[0].setAttribute("stroke-dasharray", "none"); p.forma[0].setAttribute("stroke-width", 2); }
        p.rot.setAttribute("opacity", a.toFixed(3));
      });
      /* C. as guerras de libertação */
      GUERRAS.forEach(function (gk, i) {
        var p = e.p[gk[0]], a = faixa(t, 2.9 + i * 0.5, 3.3 + i * 0.5), sai = faixa(t, 5.4, 6.0);
        if (p.c.d) {
          p.forma[0].setAttribute("stroke-width", (2 + 3 * a * (1 - sai)).toFixed(2));
          var ativa = a > 0.05 && sai < 0.95;
          p.forma[0].setAttribute("stroke-dasharray", ativa ? "6 4" : "none");
          if (ativa) p.forma[0].setAttribute("stroke", COR.d);
        }
      });
      /* o contador e a legenda */
      var ano = "", leg = "";
      if (t >= 0.8) { ano = "até 1961"; leg = "colônias de Portugal"; }
      if (t >= 2.9) { ano = "1961"; leg = "guerras de libertação"; }
      if (t >= 3.4) ano = "1963";
      if (t >= 3.9) ano = "1964";
      if (t >= 4.5) { ano = "1974"; leg = "Revolução dos Cravos"; }
      if (t >= 6.1) { ano = "1975"; leg = "independências"; }
      if (t >= 8.2) { ano = "1974 e 1975"; }
      e.ano.textContent = ano;
      e.leg.textContent = leg;
    }
    laco("afr-mapa", monta, desenha, function (e) { return e.modo === "foco" ? 2.6 : 8.4; });
  })();

  /* ---------- 3. O imbondeiro: perda e resistência ---------- */
  (function () {
    var W = 900, H = 560, CHAO = 380;
    function folhas(g, x, y, k) {
      [[0, 0, 26], [-24, 10, 18], [24, 8, 20], [-6, -20, 18]].forEach(function (f) {
        el("circle", { cx: x + f[0] * k, cy: y + f[1] * k, r: f[2] * k, fill: "#7FB069", stroke: "#4E7A3A", "stroke-width": 2 }, g);
      });
    }
    function monta(box) {
      var s = tela(box, W, H), e = {};
      e.titulos = el("g", {}, s);
      txt(e.titulos, 150, 34, "PERDA", { "text-anchor": "middle", "font-size": 24, fill: COR.cinza, "letter-spacing": "3" });
      txt(e.titulos, 760, 34, "RESISTÊNCIA", { "text-anchor": "middle", "font-size": 24, fill: COR.forte, "letter-spacing": "3" });
      el("line", { x1: 330, y1: CHAO, x2: 590, y2: CHAO, stroke: COR.terraClara, "stroke-width": 4, "stroke-linecap": "round" }, s);
      /* raízes */
      e.raiz = el("g", { fill: "none", "stroke-linecap": "round" }, s);
      ["M450 380 C445 420 410 440 380 470", "M455 380 C460 430 455 470 450 520", "M462 380 C470 420 510 445 545 470",
       "M448 380 C430 400 395 405 360 420", "M466 380 C490 400 525 405 560 418"].forEach(function (d) {
        el("path", { d: d, stroke: COR.terraClara, "stroke-width": 7 }, e.raiz);
      });
      /* galhos: os três primeiros caem (a perda) */
      e.galhos = [];
      [["M440 210 L360 120", 360, 120], ["M452 205 L420 90", 420, 90], ["M446 230 L350 190", 350, 190],
       ["M470 205 L505 92", 505, 92], ["M478 212 L560 125", 560, 125]].forEach(function (b, i) {
        var g = el("g", {}, s);
        el("path", { d: b[0], stroke: COR.terra, "stroke-width": 16, "stroke-linecap": "round" }, g);
        folhas(g, b[1], b[2], 1);
        e.galhos.push({ g: g, x: b[1], y: b[2], cai: i < 3 });
      });
      /* tronco do baobá: grosso e baixo */
      el("path", { d: "M418 380 C425 330 430 260 436 206 L486 206 C490 260 496 330 504 380 Z", fill: COR.terra, stroke: "#6B4229", "stroke-width": 3 }, s);
      /* brotos novos (a resistência) */
      e.brotos = [];
      [["M444 214 L392 140", 392, 140], ["M458 208 L448 120", 448, 120], ["M450 222 L380 200", 380, 200]].forEach(function (b) {
        var g = el("g", {}, s);
        var p = el("path", { d: b[0], stroke: COR.terra, "stroke-width": 9, "stroke-linecap": "round", "stroke-dasharray": "200", "stroke-dashoffset": "200" }, g);
        var f = el("g", {}, g);
        folhas(f, b[1], b[2], 0.7);
        e.brotos.push({ g: g, p: p, f: f, x: b[1], y: b[2] });
      });
      /* rótulos da perda (à esquerda) e da resistência (à direita) */
      e.perdas = ["o navio levou os meus avós", "o patrão trocou o meu nome", "cortaram os galhos do imbondeiro"].map(function (s2, i) {
        var g = el("g", { opacity: 0 }, s);
        txt(g, 300, 96 + i * 62, s2, { "text-anchor": "end", "font-size": 23, "font-weight": "700", fill: COR.cinza });
        return g;
      });
      e.raizRot = el("g", { opacity: 0 }, s);
      txt(e.raizRot, 600, 470, "mas a raiz ficou contigo", { "font-size": 24, fill: COR.forte });
      e.brotoRot = el("g", { opacity: 0 }, s);
      txt(e.brotoRot, 640, 96, "canto na língua", { "font-size": 24, fill: COR.forte });
      txt(e.brotoRot, 640, 126, "que me deste", { "font-size": 24, fill: COR.forte });
      e.conclusao = el("g", { opacity: 0 }, s);
      el("rect", { x: 210, y: 508, width: 480, height: 48, rx: 24, fill: COR.escura }, e.conclusao);
      txt(e.conclusao, 450, 540, "não é só lamento: dor e resistência", { "text-anchor": "middle", "font-size": 23, fill: COR.branco });
      return e;
    }
    function desenha(e, t) {
      e.galhos.forEach(function (b, i) {
        if (!b.cai) return;
        var a = faixa(t, 0.8 + i * 0.9, 1.6 + i * 0.9);
        b.g.setAttribute("transform", "translate(" + (-30 * a).toFixed(1) + " " + (170 * a * a).toFixed(1) + ") rotate(" + (-35 * a).toFixed(1) + " " + b.x + " " + b.y + ")");
        b.g.setAttribute("opacity", (1 - 0.85 * a).toFixed(3));
        e.perdas[i].setAttribute("opacity", faixa(t, 0.9 + i * 0.9, 1.5 + i * 0.9).toFixed(3));
      });
      var r = faixa(t, 3.6, 4.4);
      [].forEach.call(e.raiz.childNodes, function (p) {
        p.setAttribute("stroke", mix(COR.terraClara, COR.d, r));
        p.setAttribute("stroke-width", (7 + 3 * r).toFixed(1));
      });
      e.raizRot.setAttribute("opacity", r.toFixed(3));
      e.brotos.forEach(function (b, i) {
        var a = faixa(t, 4.6 + i * 0.4, 5.4 + i * 0.4);
        b.p.setAttribute("stroke-dashoffset", (200 * (1 - a)).toFixed(1));
        b.p.setAttribute("opacity", a > 0.01 ? 1 : 0);
        b.f.setAttribute("opacity", faixa(t, 5.2 + i * 0.4, 5.6 + i * 0.4).toFixed(3));
      });
      e.brotoRot.setAttribute("opacity", faixa(t, 5.2, 5.8).toFixed(3));
      e.conclusao.setAttribute("opacity", faixa(t, 6.3, 6.9).toFixed(3));
    }
    laco("afr-raiz", monta, desenha, 7.0);
  })();

  /* ---------- 4. Quem fala: falar sobre (de fora) × falar de si (de dentro) ---------- */
  (function () {
    var W = 1600, H = 500;
    function pessoa(g, x, y, cor, k) {
      k = k || 1;
      el("circle", { cx: x, cy: y, r: 24 * k, fill: cor }, g);
      el("path", { d: "M" + (x - 34 * k) + " " + (y + 78 * k) + " Q" + x + " " + (y + 10 * k) + " " + (x + 34 * k) + " " + (y + 78 * k) + " Z", fill: cor }, g);
    }
    function monta(box) {
      var s = tela(box, W, H), e = {};
      /* painel da esquerda: de fora */
      e.esq = el("g", {}, s);
      el("rect", { x: 0, y: 0, width: 760, height: 480, rx: 28, fill: COR.branco, stroke: COR.linha, "stroke-width": 2 }, e.esq);
      txt(e.esq, 380, 50, "Falar SOBRE (de fora)", { "text-anchor": "middle", "font-size": 30 });
      e.poeta = el("g", {}, s);
      pessoa(e.poeta, 150, 170, COR.roxo);
      txt(e.poeta, 150, 300, "o poeta observa", { "text-anchor": "middle", "font-size": 23, fill: COR.cinza, "font-weight": "700" });
      e.seta = el("path", { d: "M210 200 L430 260", stroke: COR.roxo, "stroke-width": 5, fill: "none", "stroke-linecap": "round", "stroke-dasharray": "240", "stroke-dashoffset": "240" }, s);
      e.ponta = el("path", { d: "M430 260 L404 238 M430 260 L400 268", stroke: COR.roxo, "stroke-width": 5, "stroke-linecap": "round", opacity: 0 }, s);
      e.eles = el("g", {}, s);
      [500, 580, 660].forEach(function (x) { pessoa(e.eles, x, 250, COR.cinzaClaro, 0.9); });
      e.elesRot = el("g", { opacity: 0 }, s);
      el("rect", { x: 470, y: 350, width: 220, height: 50, rx: 25, fill: COR.lilas }, e.elesRot);
      txt(e.elesRot, 580, 384, "“eles”", { "text-anchor": "middle", "font-size": 26, fill: COR.cinza });
      txt(e.elesRot, 380, 450, "vítima vista de fora, sem nome e sem voz", { "text-anchor": "middle", "font-size": 23, fill: COR.cinza, "font-weight": "700" });
      /* painel da direita: de dentro */
      e.dir = el("g", {}, s);
      el("rect", { x: 840, y: 0, width: 760, height: 480, rx: 28, fill: COR.clara, stroke: COR.media, "stroke-width": 2 }, e.dir);
      txt(e.dir, 1220, 50, "Falar DE SI (de dentro)", { "text-anchor": "middle", "font-size": 30, fill: COR.forte });
      e.nos = el("g", {}, s);
      [1080, 1220, 1360].forEach(function (x, i) { pessoa(e.nos, x, i === 1 ? 230 : 260, i === 1 ? COR.d : COR.forte, i === 1 ? 1.05 : 0.9); });
      e.balao = el("g", {}, s);
      el("path", { d: "M1150 90 h140 a28 28 0 0 1 28 28 v36 a28 28 0 0 1 -28 28 h-50 l-20 22 l-6 -22 h-64 a28 28 0 0 1 -28 -28 v-36 a28 28 0 0 1 28 -28 z", fill: COR.branco, stroke: COR.d, "stroke-width": 3 }, e.balao);
      e.balaoT = txt(e.balao, 1220, 146, "eu", { "text-anchor": "middle", "font-size": 32, fill: COR.forte });
      e.lacos = el("path", { d: "M1105 300 Q1220 360 1335 300", stroke: COR.d, "stroke-width": 4, fill: "none", "stroke-dasharray": "260", "stroke-dashoffset": "260" }, s);
      e.nosRot = el("g", { opacity: 0 }, s);
      txt(e.nosRot, 1220, 410, "nome, memória e saberes", { "text-anchor": "middle", "font-size": 24, fill: COR.titulo });
      txt(e.nosRot, 1220, 450, "sujeito da própria voz", { "text-anchor": "middle", "font-size": 24, fill: COR.forte });
      return e;
    }
    function desenha(e, t) {
      var a = faixa(t, 0, 0.6);
      e.esq.setAttribute("opacity", a.toFixed(3));
      e.poeta.setAttribute("opacity", a.toFixed(3));
      e.eles.setAttribute("opacity", a.toFixed(3));
      var s1 = faixa(t, 0.7, 1.7);
      e.seta.setAttribute("stroke-dashoffset", (240 * (1 - s1)).toFixed(1));
      e.seta.setAttribute("opacity", s1 > 0.01 ? 1 : 0);
      e.ponta.setAttribute("opacity", faixa(t, 1.6, 1.8).toFixed(3));
      e.elesRot.setAttribute("opacity", faixa(t, 1.9, 2.5).toFixed(3));
      var b = faixa(t, 2.8, 3.4);
      e.dir.setAttribute("opacity", b.toFixed(3));
      e.nos.setAttribute("opacity", b.toFixed(3));
      var c = faixa(t, 3.5, 4.0);
      e.balao.setAttribute("opacity", c.toFixed(3));
      e.balao.setAttribute("transform", "translate(1220 182) scale(" + (0.6 + 0.4 * c).toFixed(3) + ") translate(-1220 -182)");
      var d = faixa(t, 4.4, 5.2);
      e.lacos.setAttribute("stroke-dashoffset", (260 * (1 - d)).toFixed(1));
      e.lacos.setAttribute("opacity", d > 0.01 ? 1 : 0);
      e.balaoT.textContent = t >= 4.8 ? "eu e nós" : "eu";
      e.nosRot.setAttribute("opacity", faixa(t, 5.2, 5.8).toFixed(3));
    }
    laco("afr-voz", monta, desenha, 6.0);
  })();

  /* ---------- 5. O emparedado: pedra sobre pedra ---------- */
  (function () {
    var W = 640, H = 600;
    function anel(g, x0, y0, x1, y1, cor) {
      var L = 46, gap = 6, h = 26;
      function lado(xa, ya, xb, yb, vertical) {
        var comp = vertical ? yb - ya : xb - xa, n = Math.max(1, Math.round(comp / (L + gap)));
        var l = (comp - gap * (n - 1)) / n;
        for (var i = 0; i < n; i++) {
          if (vertical) el("rect", { x: xa, y: ya + i * (l + gap), width: h, height: l, rx: 6, fill: cor, stroke: COR.cinza, "stroke-width": 1.5 }, g);
          else el("rect", { x: xa + i * (l + gap), y: ya, width: l, height: h, rx: 6, fill: cor, stroke: COR.cinza, "stroke-width": 1.5 }, g);
        }
      }
      lado(x0, y0, x1, y0, false);
      lado(x0, y1 - h, x1, y1 - h, false);
      lado(x0, y0 + h + 6, x0, y1 - h - 6, true);
      lado(x1 - h, y0 + h + 6, x1 - h, y1 - h - 6, true);
    }
    function monta(box) {
      var s = tela(box, W, H), e = {};
      e.centro = el("g", {}, s);
      el("rect", { x: 230, y: 236, width: 180, height: 84, rx: 18, fill: COR.escura }, e.centro);
      txt(e.centro, 320, 272, "o poeta", { "text-anchor": "middle", "font-size": 26, fill: COR.branco });
      txt(e.centro, 320, 304, "negro", { "text-anchor": "middle", "font-size": 26, fill: COR.branco });
      e.aneis = [];
      var cores = ["#D8D2C4", "#C9C1B0", "#B9B09C", "#A89E88"];
      [[180, 186, 460, 370], [130, 136, 510, 420], [80, 86, 560, 470], [30, 36, 610, 520]].forEach(function (r, i) {
        var g = el("g", { opacity: 0 }, s);
        anel(g, r[0], r[1], r[2], r[3], cores[i]);
        e.aneis.push(g);
      });
      e.topo = txt(s, 320, 24, "pedra sobre pedra", { "text-anchor": "middle", "font-size": 24, fill: COR.cinza });
      e.leg = el("g", { opacity: 0 }, s);
      el("rect", { x: 120, y: 548, width: 400, height: 48, rx: 24, fill: COR.escura }, e.leg);
      txt(e.leg, 320, 580, "o emparedado de uma raça", { "text-anchor": "middle", "font-size": 24, fill: COR.branco });
      return e;
    }
    function desenha(e, t) {
      e.aneis.forEach(function (g, i) {
        var a = faixa(t, 0.6 + i * 1.1, 1.3 + i * 1.1);
        g.setAttribute("opacity", a.toFixed(3));
        g.setAttribute("transform", "translate(0 " + (-18 * (1 - a)).toFixed(1) + ")");
      });
      e.topo.setAttribute("opacity", faixa(t, 0.2, 0.8).toFixed(3));
      e.leg.setAttribute("opacity", faixa(t, 5.2, 5.8).toFixed(3));
    }
    laco("afr-paredes", monta, desenha, 6.0);
  })();

  /* ---------- 6. Vozes-mulheres: cinco gerações, a voz que cresce ---------- */
  (function () {
    var W = 1600, H = 440;
    var GER = [["a bisavó", "o porão do navio"], ["a avó", "obediência aos senhores"], ["a mãe", "revolta ainda abafada"],
               ["a eu lírica", "a dor vira verso"], ["a filha", "recolhe todas: liberdade"]];
    function monta(box) {
      var s = tela(box, W, H), e = { g: [] };
      GER.forEach(function (gx, i) {
        var x = 160 + i * 320, y = 250 - i * 22, eu = i === 3, cor = eu ? COR.d : (i === 4 ? COR.forte : COR.roxo);
        var g = el("g", { opacity: 0 }, s);
        el("circle", { cx: x, cy: y, r: 30, fill: cor }, g);
        el("path", { d: "M" + (x - 42) + " " + (y + 92) + " Q" + x + " " + (y + 12) + " " + (x + 42) + " " + (y + 92) + " Z", fill: cor }, g);
        txt(g, x, 384, gx[0], { "text-anchor": "middle", "font-size": 26, fill: eu ? COR.forte : COR.titulo });
        txt(g, x, 418, gx[1], { "text-anchor": "middle", "font-size": 23, "font-weight": "700", fill: COR.cinza });
        var ondas = el("g", { fill: "none", stroke: cor, "stroke-linecap": "round" }, g);
        var k = 0.7 + i * 0.22, arcos = [];
        for (var j = 0; j < 3; j++) {
          var r = (24 + j * 18) * k;
          arcos.push(el("path", { d: "M" + (x + 30 + r * 0.6) + " " + (y - 30 - r) + " Q" + (x + 30 + r * 1.2) + " " + (y - 30) + " " + (x + 30 + r * 0.6) + " " + (y - 30 + r),
                                  "stroke-width": (3 + i * 0.6).toFixed(1) }, ondas));
        }
        e.g.push({ g: g, arcos: arcos });
      });
      e.seta = el("g", { opacity: 0 }, s);
      el("path", { d: "M170 70 Q800 -10 1440 60", stroke: COR.d, "stroke-width": 4, fill: "none", "stroke-dasharray": "10 10" }, e.seta);
      el("path", { d: "M1440 60 L1414 44 M1440 60 L1416 78", stroke: COR.d, "stroke-width": 4, "stroke-linecap": "round" }, e.seta);
      txt(e.seta, 800, 64, "a voz cresce de geração em geração", { "text-anchor": "middle", "font-size": 24, fill: COR.forte });
      return e;
    }
    function desenha(e, t) {
      e.g.forEach(function (o, i) {
        var a = faixa(t, 0.3 + i * 0.9, 0.9 + i * 0.9);
        o.g.setAttribute("opacity", a.toFixed(3));
        o.arcos.forEach(function (p, j) { p.setAttribute("opacity", faixa(t, 0.7 + i * 0.9 + j * 0.15, 1.0 + i * 0.9 + j * 0.15).toFixed(3)); });
      });
      e.seta.setAttribute("opacity", faixa(t, 5.0, 5.6).toFixed(3));
    }
    laco("afr-vozes", monta, desenha, 5.8);
  })();
})();
