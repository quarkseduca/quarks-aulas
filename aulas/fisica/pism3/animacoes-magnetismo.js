/* Animações de Campo magnético (partes 1 a 4) e de Força magnética (partes 1 e 2), Física do PISM III.
   Todas as animações deste arquivo começam por "mg-". Só rodam na tela aberta, depois do clique que mostra a figura,
   e mostram a figura parada quando o sistema pede menos movimento (prefers-reduced-motion).
   Cores do curso: linhas de campo magnético B em verde-azulado (cor da Física), carga positiva em vermelho-alaranjado,
   carga negativa em roxo, corrente em amarelo com contorno carvão; ⊙ e ⊗ sempre desenhados (nunca o caractere).
   A MÃO DIREITA (regra do tapa e regra da mão envolvente) está isolada em maoEspalmada() e maoEnvolvente(), mais abaixo:
   copie as duas funções (e el()) para usar em outro arquivo. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var B = "#0F8B8D", BF = "#0B6B6D", BC = "#BFE5E5", ROXO = "#6551D1", RT = "#3F2FA0", AM = "#FFD10C", CAR = "#292B2C",
      CINZA = "#5E5A70", LIN = "#DCD6F3", LILAS = "#F1EEFD", POS = "#E4572E", NEG = "#6551D1", NORTE = "#E4572E", SUL = "#5E8FD6";
  var TAU = 2 * Math.PI;

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": 800, "font-size": 28, fill: CAR }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function reduz() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  /* Laço contínuo: desenha(estado, t) com t em segundos. Parado (voltando ou menos movimento): desenha em tParado. */
  function continuo(monta, desenha, tParado) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, tParado); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          desenha(e, (agora - t0) / 1000);
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 0); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0); }
    };
  }
  function seta(pai, x1, y1, x2, y2, cor, larg, ponta) {
    var g = el("g", {}, pai);
    var dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, p = ponta || 18;
    el("line", { x1: x1, y1: y1, x2: x2 - ux * p * 0.7, y2: y2 - uy * p * 0.7, stroke: cor, "stroke-width": larg || 6, "stroke-linecap": "round" }, g);
    el("path", { d: "M" + x2 + " " + y2 + " L" + (x2 - ux * p - uy * p * 0.55) + " " + (y2 - uy * p + ux * p * 0.55) + " L" + (x2 - ux * p + uy * p * 0.55) + " " + (y2 - uy * p - ux * p * 0.55) + " Z", fill: cor }, g);
    return g;
  }
  /* Vetor saindo do papel (⊙) e entrando (⊗) */
  function sai(pai, x, y, r, cor) {
    var g = el("g", {}, pai);
    el("circle", { cx: x, cy: y, r: r, fill: "#fff", stroke: cor, "stroke-width": Math.max(2, r / 5) }, g);
    el("circle", { cx: x, cy: y, r: r * 0.32, fill: cor }, g);
    return g;
  }
  function entra(pai, x, y, r, cor) {
    var g = el("g", {}, pai), k = r * 0.55, w = Math.max(2, r / 5);
    el("circle", { cx: x, cy: y, r: r, fill: "#fff", stroke: cor, "stroke-width": w }, g);
    el("line", { x1: x - k, y1: y - k, x2: x + k, y2: y + k, stroke: cor, "stroke-width": w }, g);
    el("line", { x1: x - k, y1: y + k, x2: x + k, y2: y - k, stroke: cor, "stroke-width": w }, g);
    return g;
  }
  /* Ímã em barra horizontal: centro (cx, cy), comprimento L, altura H; nEsq = true se o polo norte é o da esquerda */
  function ima(pai, cx, cy, L, H, nEsq, rot) {
    var g = el("g", { transform: "rotate(" + (rot || 0) + " " + cx + " " + cy + ")" }, pai);
    el("rect", { x: cx - L / 2, y: cy - H / 2, width: L / 2, height: H, rx: 6, fill: nEsq ? NORTE : SUL }, g);
    el("rect", { x: cx, y: cy - H / 2, width: L / 2, height: H, rx: 6, fill: nEsq ? SUL : NORTE }, g);
    txt(g, cx - L / 4, cy + H * 0.2, nEsq ? "N" : "S", { "text-anchor": "middle", fill: "#fff", "font-size": H * 0.55 });
    txt(g, cx + L / 4, cy + H * 0.2, nEsq ? "S" : "N", { "text-anchor": "middle", fill: "#fff", "font-size": H * 0.55 });
    return g;
  }
  /* Agulha de bússola: ponta norte vermelha. Devolve função que gira para o ângulo a (radianos, 0 = para a direita). */
  function agulha(pai, x, y, r, comAro) {
    var g = el("g", {}, pai);
    if (comAro) el("circle", { cx: x, cy: y, r: r + 6, fill: "#fff", stroke: CINZA, "stroke-width": 2.5 }, g);
    var a = el("g", {}, g);
    el("path", { d: "M" + r + " 0 L0 " + (-r * 0.26) + " L0 " + (r * 0.26) + " Z", fill: NORTE }, a);
    el("path", { d: "M" + (-r) + " 0 L0 " + (-r * 0.26) + " L0 " + (r * 0.26) + " Z", fill: "#9C93C4" }, a);
    el("circle", { cx: 0, cy: 0, r: 3, fill: CAR }, a);
    return function (ang) { a.setAttribute("transform", "translate(" + x + " " + y + ") rotate(" + (ang * 180 / Math.PI) + ")"); };
  }
  /* Campo de polos (modelo plano de "cargas magnéticas", que cai com 1/r: as linhas saem do N e chegam todas ao S, fechadas como num ímã): polos = [{x, y, q}] */
  function campo(polos, x, y) {
    var bx = 0, by = 0;
    polos.forEach(function (p) {
      var dx = x - p.x, dy = y - p.y, r2 = dx * dx + dy * dy + 30;
      bx += p.q * dx / r2; by += p.q * dy / r2;
    });
    return [bx, by];
  }
  /* Traça uma linha de campo a partir de (x, y) seguindo B; para ao chegar perto de um polo sul ou sair da caixa */
  function linha(polos, x, y, caixa, passos) {
    var pts = [[x, y]];
    for (var i = 0; i < (passos || 1400); i++) {
      var b = campo(polos, x, y), n = Math.hypot(b[0], b[1]);
      if (!n) break;
      x += 3 * b[0] / n; y += 3 * b[1] / n;
      pts.push([x, y]);
      if (x < caixa[0] || x > caixa[2] || y < caixa[1] || y > caixa[3]) break;
      var perto = polos.some(function (p) { return p.q < 0 && Math.hypot(x - p.x, y - p.y) < 10; });
      if (perto) { pts.chegou = true; break; }
    }
    return pts;
  }
  function caminho(pts) {
    return pts.map(function (p, i) { return (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" ");
  }
  function pontaNoMeio(pai, pts, cor) {
    if (pts.length < 12) return;
    var k = Math.floor(pts.length / 2), a = pts[k - 3], b = pts[k + 3];
    var ang = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;
    el("path", { d: "M8 0 L-8 -7 L-8 7 Z", fill: cor, transform: "translate(" + pts[k][0] + " " + pts[k][1] + ") rotate(" + ang + ")" }, pai);
  }

  /* =====================================================================================================
     MÃO DIREITA (desenho único, reaproveitável). Copie maoEspalmada() e maoEnvolvente() com el().
     maoEspalmada(pai, x, y, escala): mão direita aberta, palma voltada para quem olha, quatro dedos juntos
       apontando para CIMA e polegar aberto para a DIREITA. Use com: dedos = campo B, polegar = velocidade v,
       palma = força F sobre carga positiva (saindo do papel, ⊙); para carga negativa, a mesma mão, e o dorso
       empurra (F entrando, ⊗). Gire tudo junto com um <g transform="rotate(...)"> para outras orientações.
       Gire com um <g transform="rotate(...)"> para outras orientações.
     maoEnvolvente(pai, x, y, escala): punho fechado em volta de um fio vertical que passa em x; polegar para cima
       (sentido da corrente) e os dedos dobrados mostrando o sentido das linhas de campo.
     ===================================================================================================== */
  function maoEspalmada(pai, x, y, k) {
    var g = el("g", { transform: "translate(" + x + " " + y + ") scale(" + k + ")" }, pai);
    var pele = "#F6CFA9", borda = "#8A5A3C";
    /* palma */
    el("path", { d: "M-46 10 Q-50 70 -30 100 Q-6 128 28 120 Q56 112 62 80 L64 38 Q66 20 52 16 Z", fill: pele, stroke: borda, "stroke-width": 3, "stroke-linejoin": "round" }, g);
    /* quatro dedos juntos, para cima */
    [[-46, -86], [-24, -100], [-2, -96], [20, -80]].forEach(function (d, i) {
      el("rect", { x: d[0], y: d[1], width: 22, height: 112 - (i === 3 ? 16 : 0) + (d[1] + 100) * -0.2, rx: 11, fill: pele, stroke: borda, "stroke-width": 3 }, g);
    });
    /* polegar aberto, para a direita */
    el("path", { d: "M50 40 Q80 34 110 30 Q126 28 126 42 Q126 56 110 58 L60 70 Z", fill: pele, stroke: borda, "stroke-width": 3, "stroke-linejoin": "round" }, g);
    el("path", { d: "M-20 70 Q10 82 40 66", fill: "none", stroke: borda, "stroke-width": 2, "stroke-opacity": 0.5 }, g);
    return g;
  }
  function maoEnvolvente(pai, x, y, k) {
    var g = el("g", { transform: "translate(" + x + " " + y + ") scale(" + k + ")" }, pai);
    var pele = "#F6CFA9", borda = "#8A5A3C";
    /* polegar para cima, ao longo do fio */
    el("path", { d: "M-6 -20 L-6 -92 Q-6 -110 8 -110 Q22 -110 22 -92 L22 -20 Z", fill: pele, stroke: borda, "stroke-width": 3 }, g);
    /* dedos dobrados em volta do fio (vista de lado: faixas que passam pela frente do fio) */
    [0, 26, 52, 76].forEach(function (dy) {
      el("path", { d: "M-58 " + (-14 + dy) + " Q-60 " + (6 + dy) + " -34 " + (10 + dy) + " L30 " + (10 + dy) + " Q48 " + (8 + dy) + " 46 " + (-6 + dy) + " Q44 " + (-18 + dy) + " 28 " + (-16 + dy) + " L-40 " + (-16 + dy) + " Z", fill: pele, stroke: borda, "stroke-width": 3, "stroke-linejoin": "round" }, g);
    });
    return g;
  }

  /* ---------- mg-ima: ímã em barra, linhas de campo do N para o S e bússolas que se viram até ficarem tangentes.
     data-tipo="barra" (padrão), "atracao" (N diante de S) ou "repulsao" (N diante de N); data-sem-agulhas para só as linhas. */
  window.QuarksAnimacoes["mg-ima"] = (function () {
    var W = 860, H = 480;
    function polosDe(tipo) {
      if (tipo === "atracao") return { imas: [[240, 240, true], [620, 240, true]], polos: [{ x: 150, y: 240, q: 1 }, { x: 330, y: 240, q: -1 }, { x: 530, y: 240, q: 1 }, { x: 710, y: 240, q: -1 }] };
      if (tipo === "repulsao") return { imas: [[240, 240, false], [620, 240, true]], polos: [{ x: 150, y: 240, q: -1 }, { x: 330, y: 240, q: 1 }, { x: 530, y: 240, q: 1 }, { x: 710, y: 240, q: -1 }] };
      return { imas: [[430, 240, true]], polos: [{ x: 300, y: 240, q: 1 }, { x: 560, y: 240, q: -1 }] };
    }
    function monta(box) {
      var tipo = box.dataset.tipo || "barra", cfg = polosDe(tipo), svg = svgBase(box, W, H), e = { agulhas: [] };
      svg.style.overflow = "hidden";
      var cx = [-10, -10, W + 10, H + 10], gl = el("g", {}, svg);
      e.linhas = gl;
      cfg.polos.filter(function (p) { return p.q > 0; }).forEach(function (p) {
        var n = 14;
        for (var i = 0; i < n; i++) {
          var a = (i + 0.5) / n * TAU, pts = linha(cfg.polos, p.x + 14 * Math.cos(a), p.y + 14 * Math.sin(a), cx);
          if (!pts.chegou && tipo !== "repulsao") continue;
          var path = el("path", { d: caminho(pts), fill: "none", stroke: B, "stroke-width": 3, "stroke-opacity": 0.85 }, gl);
          var len = pts.length * 3;
          path.setAttribute("stroke-dasharray", len); path.setAttribute("stroke-dashoffset", len);
          path._len = len;
          pontaNoMeio(gl, pts, B);
        }
      });
      cfg.imas.forEach(function (m) { ima(svg, m[0], m[1], 180 + (tipo === "barra" ? 80 : 0), 64, m[2]); });
      if (!box.hasAttribute("data-sem-agulhas")) {
        var lugares = tipo === "barra" ? [[430, 110], [430, 370], [180, 240], [690, 240], [230, 110], [640, 110], [230, 380], [640, 380]]
          : [[430, 240], [430, 120], [430, 360], [70, 240], [790, 240]];
        lugares.forEach(function (p) {
          var b = campo(cfg.polos, p[0], p[1]);
          e.agulhas.push({ gira: agulha(svg, p[0], p[1], 24, true), alvo: Math.atan2(b[1], b[0]), ini: Math.random() * TAU });
        });
      }
      return e;
    }
    function desenha(e, t) {
      var f = Math.min(1, t / 3);
      Array.prototype.forEach.call(e.linhas.querySelectorAll("path[stroke-dasharray]"), function (p) { p.setAttribute("stroke-dashoffset", p._len * (1 - f)); });
      Array.prototype.forEach.call(e.linhas.querySelectorAll("path:not([stroke-dasharray])"), function (p) { p.setAttribute("opacity", f > 0.8 ? 1 : 0); });
      e.agulhas.forEach(function (a) {
        var u = Math.max(0, t - 0.6), d = a.ini - a.alvo;
        d = Math.atan2(Math.sin(d), Math.cos(d));
        a.gira(a.alvo + d * Math.exp(-u / 0.9) * Math.cos(u * 3.2));
      });
    }
    return continuo(monta, desenha, 20);
  })();

  /* ---------- mg-quebra: o ímã se parte; cada pedaço vira um ímã completo, com polos novos frente a frente (atraem). */
  window.QuarksAnimacoes["mg-quebra"] = (function () {
    function monta(box) {
      var svg = svgBase(box, 860, 300), e = {};
      e.esq = el("g", {}, svg); e.dir = el("g", {}, svg);
      ima(e.esq, 330, 150, 240, 70, true); ima(e.dir, 530, 150, 240, 70, true);
      e.inteiro = ima(svg, 430, 150, 400, 70, true);
      e.raio = el("path", { d: "M430 100 L418 130 L440 150 L420 175 L432 200", fill: "none", stroke: CAR, "stroke-width": 4 }, svg);
      e.dica = txt(svg, 430, 270, "cada pedaço tem N e S", { "text-anchor": "middle", fill: CINZA, "font-size": 26 });
      return e;
    }
    function desenha(e, t) {
      var c = t % 8, sep = c < 2 ? 0 : c < 4 ? (c - 2) / 2 : c < 6.5 ? 1 : 1 - (c - 6.5) / 1.5;
      sep = Math.max(0, Math.min(1, sep));
      var s = sep * sep * (3 - 2 * sep);
      e.inteiro.setAttribute("opacity", s > 0.02 ? 0 : 1);
      e.raio.setAttribute("opacity", c > 1 && c < 2.2 ? 1 : 0);
      e.esq.setAttribute("opacity", s > 0.02 ? 1 : 0); e.dir.setAttribute("opacity", s > 0.02 ? 1 : 0);
      e.esq.setAttribute("transform", "translate(" + (-70 - 90 * s + 70) + " 0)");
      e.dir.setAttribute("transform", "translate(" + (70 + 90 * s - 70) + " 0)");
      e.dica.setAttribute("opacity", s > 0.5 ? 1 : 0);
    }
    return continuo(monta, desenha, 5);
  })();

  /* ---------- mg-terra: a Terra como um ímã inclinado; polo sul magnético perto do norte geográfico; bússolas na superfície. */
  window.QuarksAnimacoes["mg-terra"] = (function () {
    var CX = 430, CY = 250, R = 130, INC = 11 * Math.PI / 180;
    var ux = Math.sin(INC), uy = -Math.cos(INC), px = -uy, py = ux; /* (ux, uy): eixo para o S magnético (no alto); (px, py): perpendicular */
    /* campo de um dipolo com momento m apontando para o N magnético (para baixo): por fora, as linhas sobem */
    function campoTerra(x, y) {
      var rx = x - CX, ry = y - CY, r = Math.hypot(rx, ry), nx = rx / r, ny = ry / r, mx = -ux, my = -uy, md = mx * nx + my * ny;
      return [(3 * md * nx - mx) / (r * r * r), (3 * md * ny - my) / (r * r * r)];
    }
    function monta(box) {
      var svg = svgBase(box, 860, 500), e = { agulhas: [] };
      svg.style.overflow = "hidden";
      var gl = el("g", {}, svg);
      [1.35, 1.8, 2.5, 3.6].forEach(function (k) {
        var L = R * k, f0 = Math.asin(Math.sqrt(R / L));
        [-1, 1].forEach(function (lado) {
          var pts = [];
          for (var f = Math.PI - f0; f >= f0 - 1e-9; f -= 0.01) {
            var r = L * Math.sin(f) * Math.sin(f), a = r * Math.sin(f) * lado, b = r * Math.cos(f);
            pts.push([CX + a * px + b * ux, CY + a * py + b * uy]);
          }
          var path = el("path", { d: caminho(pts), fill: "none", stroke: B, "stroke-width": 3, "stroke-opacity": 0.8 }, gl);
          path._len = pts.length * L * 0.012 + 50; path.setAttribute("stroke-dasharray", path._len); path.setAttribute("stroke-dashoffset", path._len);
          pontaNoMeio(gl, pts, B);
        });
      });
      e.linhas = gl;
      el("circle", { cx: CX, cy: CY, r: R, fill: "#CFE9DB", stroke: CAR, "stroke-width": 3 }, svg);
      el("path", { d: "M" + (CX - 70) + " " + (CY - 60) + " q40 -30 80 0 q20 30 -10 50 q-40 10 -70 -50 Z", fill: "#9CCB8A" }, svg);
      el("path", { d: "M" + (CX + 20) + " " + (CY + 30) + " q40 -10 60 20 q-10 40 -50 30 Z", fill: "#9CCB8A" }, svg);
      el("line", { x1: CX, y1: CY - R - 50, x2: CX, y2: CY + R + 50, stroke: CAR, "stroke-width": 3, "stroke-dasharray": "10 8" }, svg);
      el("line", { x1: CX - ux * (R + 40), y1: CY - uy * (R + 40), x2: CX + ux * (R + 40), y2: CY + uy * (R + 40), stroke: ROXO, "stroke-width": 4 }, svg);
      txt(svg, CX + 16, CY - R - 56, "norte geográfico", { "font-size": 22, fill: CAR });
      txt(svg, CX + 16, CY + R + 70, "sul geográfico", { "font-size": 22, fill: CAR });
      txt(svg, CX + ux * (R + 40) - 16, CY + uy * (R + 40) + 6, "S", { "text-anchor": "end", fill: SUL, "font-size": 34 });
      txt(svg, CX - ux * (R + 40) - 16, CY - uy * (R + 40) + 10, "N", { "text-anchor": "end", fill: NORTE, "font-size": 34 });
      txt(svg, 10, 490, "S e N em cor: polos magnéticos", { "font-size": 20, fill: ROXO });
      [-55, 55, 125, 235].forEach(function (g) {
        var a = g * Math.PI / 180 - Math.PI / 2, x = CX + (R + 30) * Math.cos(a), y = CY + (R + 30) * Math.sin(a), b = campoTerra(x, y);
        e.agulhas.push({ gira: agulha(svg, x, y, 17, true), alvo: Math.atan2(b[1], b[0]), ini: Math.random() * TAU });
      });
      return e;
    }
    function desenha(e, t) {
      var f = Math.min(1, t / 3);
      Array.prototype.forEach.call(e.linhas.querySelectorAll("path[stroke-dasharray]"), function (p) { p.setAttribute("stroke-dashoffset", p._len * (1 - f)); });
      Array.prototype.forEach.call(e.linhas.querySelectorAll("path:not([stroke-dasharray])"), function (p) { p.setAttribute("opacity", f > 0.8 ? 1 : 0); });
      e.agulhas.forEach(function (a) {
        var u = Math.max(0, t - 1), d = Math.atan2(Math.sin(a.ini - a.alvo), Math.cos(a.ini - a.alvo));
        a.gira(a.alvo + d * Math.exp(-u / 0.9) * Math.cos(u * 3.2));
      });
    }
    return continuo(monta, desenha, 20);
  })();

  /* ---------- mg-oersted: vista de cima; fio norte-sul sobre a bússola. Chave fecha: a agulha gira; abre: volta.
     No segundo ciclo a corrente é invertida e o desvio troca de lado. */
  window.QuarksAnimacoes["mg-oersted"] = (function () {
    var CX = 430, CY = 240;
    function monta(box) {
      var svg = svgBase(box, 860, 480), e = {};
      el("circle", { cx: CX, cy: CY, r: 120, fill: LILAS, stroke: CINZA, "stroke-width": 3 }, svg);
      txt(svg, CX, CY - 132, "N", { "text-anchor": "middle", fill: CINZA, "font-size": 24 });
      txt(svg, CX, CY + 152, "S", { "text-anchor": "middle", fill: CINZA, "font-size": 24 });
      txt(svg, CX + 142, CY + 8, "L", { "text-anchor": "middle", fill: CINZA, "font-size": 24 });
      txt(svg, CX - 142, CY + 8, "O", { "text-anchor": "middle", fill: CINZA, "font-size": 24 });
      e.gira = agulha(svg, CX, CY, 96, false);
      /* fio por cima da agulha (tracejado de sombra + fio) */
      el("line", { x1: CX, y1: 20, x2: CX, y2: 460, stroke: "#B9772A", "stroke-width": 12, "stroke-linecap": "round", "stroke-opacity": 0.85 }, svg);
      e.cargas = [];
      for (var i = 0; i < 9; i++) e.cargas.push(el("circle", { cx: CX, cy: 0, r: 6, fill: AM, stroke: CAR, "stroke-width": 2 }, svg));
      e.i = txt(svg, CX + 30, 60, "i", { fill: CAR, "font-size": 34, "font-style": "italic" });
      e.estado = txt(svg, 860, 470, "", { "text-anchor": "end", fill: CINZA, "font-size": 24 });
      return e;
    }
    function desenha(e, t) {
      var c = t % 14, ligado = (c > 1.5 && c < 6) || (c > 8.5 && c < 13), sentido = c < 7 ? 1 : -1;
      var alvo = ligado ? sentido * -Math.PI / 4 : 0;
      /* mola amortecida: a agulha corre para o alvo e balança um pouco */
      if (e.tl === undefined || t - e.tl > 0.5 || t < e.tl) { e.ang = alvo; e.w = 0; }
      else { var dt = t - e.tl; e.w += (-(e.ang - alvo) * 26 - e.w * 3.2) * dt; e.ang += e.w * dt; }
      e.tl = t;
      e.gira(-Math.PI / 2 + e.ang);
      e.cargas.forEach(function (k, j) {
        var y = ((j / 9 + (ligado ? sentido * t * 0.25 : 0)) % 1 + 1) % 1;
        k.setAttribute("cy", 460 - y * 440);
        k.setAttribute("opacity", ligado ? 1 : 0);
      });
      e.i.setAttribute("opacity", ligado ? 1 : 0);
      e.estado.textContent = ligado ? (sentido > 0 ? "corrente para o norte" : "corrente invertida") : "chave aberta";
    }
    return continuo(monta, desenha, 3.5);
  })();

  /* ---------- mg-fio: à esquerda, o fio em perspectiva com a corrente subindo e as linhas circulares;
     à direita, vista de cima (corrente saindo, ⊙): círculos com setas girando no sentido anti-horário,
     mais fracos (mais finos e mais espaçados) quanto mais longe. A mão envolvente aparece no fio. */
  window.QuarksAnimacoes["mg-fio"] = (function () {
    function monta(box) {
      var svg = svgBase(box, 1000, 480), e = { anel: [], setas: [], cargas: [] };
      /* perspectiva */
      var FX = 190;
      [120, 240, 360].forEach(function (y, k) {
        el("ellipse", { cx: FX, cy: y, rx: 120 - k * 0, ry: 34, fill: "none", stroke: B, "stroke-width": 3 }, svg);
      });
      el("line", { x1: FX, y1: 30, x2: FX, y2: 450, stroke: "#B9772A", "stroke-width": 12, "stroke-linecap": "round" }, svg);
      [120, 240, 360].forEach(function (y) {
        e.setas.push({ g: el("path", { d: "M8 0 L-8 -7 L-8 7 Z", fill: B }, svg), y: y });
      });
      for (var i = 0; i < 7; i++) e.cargas.push(el("circle", { cx: FX, cy: 0, r: 6, fill: AM, stroke: CAR, "stroke-width": 2 }, svg));
      txt(svg, FX + 16, 48, "i", { fill: CAR, "font-size": 32, "font-style": "italic" });
      e.mao = maoEnvolvente(svg, FX - 8, 230, 0.85);
      e.mao.setAttribute("opacity", 0);
      /* vista de cima */
      var CX = 720, CY = 240;
      [50, 100, 150, 200].forEach(function (r, k) {
        el("circle", { cx: CX, cy: CY, r: r, fill: "none", stroke: B, "stroke-width": 5 - k, "stroke-opacity": 0.9 - k * 0.12 }, svg);
        e.anel.push({ r: r, p: el("path", { d: "M9 0 L-9 -8 L-9 8 Z", fill: B }, svg) });
      });
      sai(svg, CX, CY, 18, CAR);
      txt(svg, CX, 470, "vista de cima: corrente saindo (⊙)", { "text-anchor": "middle", fill: CINZA, "font-size": 22 }).textContent = "vista de cima, corrente saindo";
      return e;
    }
    function desenha(e, t) {
      var FX = 190;
      e.cargas.forEach(function (k, j) { k.setAttribute("cy", 450 - ((j / 7 + t * 0.12) % 1) * 420); });
      e.setas.forEach(function (s, j) {
        var a = -t * 0.9 + j * 2.1, x = FX + 120 * Math.cos(a), y = s.y + 34 * Math.sin(a);
        var ang = Math.atan2(-34 * Math.cos(a), 120 * Math.sin(a)) * 180 / Math.PI;
        s.g.setAttribute("transform", "translate(" + x + " " + y + ") rotate(" + ang + ")");
        s.g.setAttribute("opacity", Math.sin(a) > -0.2 ? 1 : 0.35);
      });
      e.anel.forEach(function (a, k) {
        var w = -t * 0.9 * 100 / a.r - k * 1.3, x = 720 + a.r * Math.cos(w), y = 240 + a.r * Math.sin(w);
        a.p.setAttribute("transform", "translate(" + x + " " + y + ") rotate(" + (w * 180 / Math.PI - 90) + ")");
      });
      e.mao.setAttribute("opacity", Math.min(1, Math.max(0, (t - 2) / 1)));
    }
    return continuo(monta, desenha, 4);
  })();

  /* ---------- mg-espira: espira em perspectiva com corrente; as linhas atravessam o centro, como num ímã curto.
     Face da frente: corrente anti-horária vista de frente = polo norte (linhas saindo). */
  window.QuarksAnimacoes["mg-espira"] = (function () {
    var CX = 430, CY = 240;
    function monta(box) {
      var svg = svgBase(box, 860, 480), e = { cargas: [], linhas: [] };
      /* linhas de campo: atravessam o centro da espira da esquerda para a direita e voltam por fora */
      [0, 40, 80].forEach(function (k) {
        [-1, 1].forEach(function (s) {
          if (!k && s < 0) return;
          var d = k === 0 ? "M120 " + CY + " L740 " + CY : "M" + (CX - 260) + " " + (CY + s * k * 0.6) + " Q" + CX + " " + (CY + s * k * 0.4) + " " + (CX + 260) + " " + (CY + s * k * 0.6) + " Q" + (CX + 380) + " " + (CY + s * (k + 120)) + " " + CX + " " + (CY + s * (k + 150)) + " Q" + (CX - 380) + " " + (CY + s * (k + 120)) + " " + (CX - 260) + " " + (CY + s * k * 0.6);
          var p = el("path", { d: d, fill: "none", stroke: B, "stroke-width": 3, "stroke-dasharray": "14 12" }, svg);
          e.linhas.push(p);
        });
      });
      el("ellipse", { cx: CX, cy: CY, rx: 46, ry: 150, fill: "none", stroke: "#B9772A", "stroke-width": 12 }, svg);
      for (var i = 0; i < 10; i++) e.cargas.push(el("circle", { r: 6, fill: AM, stroke: CAR, "stroke-width": 2 }, svg));
      txt(svg, CX + 120, 60, "face norte", { fill: NORTE, "font-size": 26 });
      txt(svg, CX - 270, 60, "face sul", { fill: SUL, "font-size": 26 });
      seta(svg, CX + 60, CY - 30, CX + 200, CY - 30, B, 6);
      txt(svg, CX + 210, CY - 20, "B", { fill: BF, "font-size": 32, "font-style": "italic" });
      return e;
    }
    function desenha(e, t) {
      e.linhas.forEach(function (p) { p.setAttribute("stroke-dashoffset", -t * 30); });
      e.cargas.forEach(function (k, j) {
        var a = TAU * (j / 10) + t * 0.8;
        k.setAttribute("cx", CX + 46 * Math.cos(a)); k.setAttribute("cy", CY + 150 * Math.sin(a));
      });
    }
    return continuo(monta, desenha, 1);
  })();

  /* ---------- mg-solenoide: corte do solenoide (⊙ em cima, ⊗ embaixo); dentro, linhas retas e uniformes; fora, como um ímã em barra. */
  window.QuarksAnimacoes["mg-solenoide"] = (function () {
    var X1 = 230, X2 = 630, YT = 160, YB = 320, CY = 240;
    function monta(box) {
      var svg = svgBase(box, 860, 480), e = { linhas: [], nucleo: null };
      e.nucleo = el("rect", { x: X1 + 10, y: YT + 22, width: X2 - X1 - 20, height: YB - YT - 44, rx: 8, fill: "#C9C3D6", opacity: 0 }, svg);
      [-50, 0, 50].forEach(function (dy) {
        e.linhas.push(el("line", { x1: X1 - 60, y1: CY + dy, x2: X2 + 60, y2: CY + dy, stroke: B, "stroke-width": 4, "stroke-dasharray": "16 12" }, svg));
      });
      [-1, 1].forEach(function (s) {
        e.linhas.push(el("path", { d: "M" + (X2 + 60) + " " + (CY + s * 50) + " Q" + (X2 + 200) + " " + (CY + s * 200) + " " + ((X1 + X2) / 2) + " " + (CY + s * 210) + " Q" + (X1 - 200) + " " + (CY + s * 200) + " " + (X1 - 60) + " " + (CY + s * 50), fill: "none", stroke: B, "stroke-width": 2.5, "stroke-opacity": 0.6, "stroke-dasharray": "16 12" }, svg));
      });
      for (var x = X1 + 20; x <= X2 - 10; x += 50) { sai(svg, x, YT, 13, CAR); entra(svg, x, YB, 13, CAR); }
      txt(svg, X2 + 80, CY - 60, "N", { fill: NORTE, "font-size": 40 });
      txt(svg, X1 - 110, CY - 60, "S", { fill: SUL, "font-size": 40 });
      e.rot = txt(svg, (X1 + X2) / 2, 470, "", { "text-anchor": "middle", fill: CINZA, "font-size": 24 });
      return e;
    }
    function desenha(e, t) {
      var ferro = e.comFerro && (t % 10) > 5;
      e.linhas.forEach(function (p, i) { p.setAttribute("stroke-dashoffset", -t * (ferro ? 70 : 35)); p.setAttribute("stroke-width", i < 3 ? (ferro ? 7 : 4) : 2.5); });
      e.nucleo.setAttribute("opacity", ferro ? 1 : 0);
      e.rot.textContent = ferro ? "com núcleo de ferro: eletroímã, campo muito mais forte" : "sem núcleo: campo uniforme dentro";
    }
    return continuo(function (box) { var x = monta(box); x.comFerro = box.hasAttribute("data-ferro"); return x; }, desenha, 1);
  })();

  /* ---------- mg-tapa: a regra da mão direita espalmada. Dedos = B (para cima), polegar = v (para a direita),
     palma = F saindo do papel para carga positiva; depois, a mesma mão: o dorso empurra, F entrando no papel, para carga negativa. */
  window.QuarksAnimacoes["mg-tapa"] = (function () {
    function monta(box) {
      var svg = svgBase(box, 760, 500), e = {};
      maoEspalmada(svg, 330, 280, 1.5);
      seta(svg, 300, 110, 300, 20, B, 7); txt(svg, 316, 40, "B", { fill: BF, "font-size": 34, "font-style": "italic" });
      seta(svg, 560, 330, 700, 330, CAR, 7); txt(svg, 700, 310, "v", { fill: CAR, "font-size": 34, "font-style": "italic" });
      e.fsai = el("g", {}, svg); sai(e.fsai, 330, 300, 30, POS); txt(e.fsai, 372, 312, "F", { fill: POS, "font-size": 36, "font-style": "italic" });
      e.fent = el("g", {}, svg); entra(e.fent, 330, 300, 30, NEG); txt(e.fent, 372, 312, "F", { fill: NEG, "font-size": 36, "font-style": "italic" });
      e.rot = txt(svg, 380, 490, "", { "text-anchor": "middle", "font-size": 26 });
      return e;
    }
    function desenha(e, t) {
      var c = t % 10, pos = c < 5, pulso = 1 + 0.06 * Math.sin(t * 4);
      e.fsai.setAttribute("opacity", pos && c > 1 ? 1 : 0); e.fent.setAttribute("opacity", !pos && c > 6 ? 1 : 0);
      e.fsai.setAttribute("transform", "translate(330 300) scale(" + pulso + ") translate(-330 -300)");
      e.fent.setAttribute("transform", "translate(330 300) scale(" + pulso + ") translate(-330 -300)");
      e.rot.textContent = pos ? "carga positiva: a palma empurra (F saindo)" : "carga negativa: o dorso empurra (F entrando)";
      e.rot.setAttribute("fill", pos ? POS : NEG);
    }
    return continuo(monta, desenha, 2.5);
  })();

  /* ---------- mg-desvio: três partículas entram com a mesma velocidade num campo saindo do papel (⊙):
     a positiva curva para baixo, a negativa para cima e a neutra segue reta; v e F desenhados na partícula. */
  window.QuarksAnimacoes["mg-desvio"] = (function () {
    var X0 = 160, Y0 = 250, R = 210, V = 120;
    function monta(box) {
      var svg = svgBase(box, 860, 500), e = { p: [] };
      el("rect", { x: X0, y: 20, width: 680, height: 460, rx: 18, fill: "#E9F6F6", stroke: B, "stroke-width": 3 }, svg);
      for (var x = X0 + 50; x < 840; x += 90) for (var y = 60; y < 480; y += 90) sai(svg, x, y, 9, "#8FC9C9");
      seta(svg, 20, Y0, X0 - 10, Y0, CAR, 5); txt(svg, 40, Y0 - 16, "v", { "font-size": 30, "font-style": "italic" });
      [[1, POS, "+"], [0, CINZA, "0"], [-1, NEG, "−"]].forEach(function (c) {
        var g = el("g", {}, svg), rastro = el("path", { fill: "none", stroke: c[1], "stroke-width": 4, "stroke-opacity": 0.5 }, svg);
        el("circle", { r: 16, fill: c[1] }, g); txt(g, 0, 9, c[2], { "text-anchor": "middle", fill: "#fff", "font-size": 26 });
        var fv = el("g", {}, svg);
        e.p.push({ s: c[0], g: g, rastro: rastro, fv: fv, cor: c[1] });
      });
      return e;
    }
    function pos(s, d) { /* d = distância percorrida */
      if (!s) return [X0 + d, Y0, 0];
      var a = d / R; /* positiva: centro abaixo (sentido horário na tela) */
      return [X0 + R * Math.sin(a), Y0 + s * R * (1 - Math.cos(a)), s * a];
    }
    function desenha(e, t) {
      var d = Math.min((t % 9) * V, R * Math.PI / 2 * 0.97);
      e.p.forEach(function (p) {
        var dd = p.s ? d : Math.min((t % 9) * V, 640), q = pos(p.s, dd);
        p.g.setAttribute("transform", "translate(" + q[0] + " " + q[1] + ")");
        var pts = []; for (var k = 0; k <= 40; k++) { var r = pos(p.s, dd * k / 40); pts.push([r[0], r[1]]); }
        p.rastro.setAttribute("d", caminho(pts));
        p.fv.innerHTML = "";
        if (p.s && dd > 5) {
          var ux = Math.cos(q[2]), uy = Math.sin(q[2]);
          seta(p.fv, q[0] + 20 * ux, q[1] + 20 * uy, q[0] + 80 * ux, q[1] + 80 * uy, CAR, 4, 14);
          seta(p.fv, q[0] - uy * p.s * 20, q[1] + ux * p.s * 20, q[0] - uy * p.s * 80, q[1] + ux * p.s * 80, p.cor, 5, 16);
        }
      });
    }
    return continuo(monta, desenha, 2.2);
  })();

  /* ---------- mg-angulo: a velocidade gira de 0° a 180° em relação a B; só a parte perpendicular conta: F = |q| v B sen θ. */
  window.QuarksAnimacoes["mg-angulo"] = (function () {
    var OX = 260, OY = 300, L = 200;
    function monta(box) {
      var svg = svgBase(box, 860, 460), e = {};
      for (var y = 60; y <= 420; y += 60) el("line", { x1: 40, y1: y, x2: 480, y2: y, stroke: BC, "stroke-width": 3 }, svg);
      seta(svg, 380, 40, 470, 40, B, 5); txt(svg, 420, 30, "B", { fill: BF, "font-size": 30, "font-style": "italic" });
      e.vp = el("line", { stroke: "#9C93C4", "stroke-width": 4, "stroke-dasharray": "8 6" }, svg);
      e.v = el("g", {}, svg);
      el("circle", { cx: OX, cy: OY, r: 14, fill: POS }, svg);
      e.th = txt(svg, OX + 40, OY + 50, "", { fill: ROXO, "font-size": 28 });
      /* barra da força */
      el("rect", { x: 600, y: 60, width: 80, height: 340, rx: 10, fill: LILAS, stroke: LIN, "stroke-width": 2 }, svg);
      e.barra = el("rect", { x: 600, width: 80, rx: 10, fill: POS }, svg);
      txt(svg, 640, 440, "F", { "text-anchor": "middle", fill: POS, "font-size": 32, "font-style": "italic" });
      e.f = txt(svg, 700, 240, "", { fill: CAR, "font-size": 26 });
      return e;
    }
    function desenha(e, t) {
      var c = (t % 12) / 12, th = Math.PI * (c < 0.5 ? 2 * c : 2 - 2 * c);
      var x = OX + L * Math.cos(th), y = OY - L * Math.sin(th);
      e.v.innerHTML = ""; seta(e.v, OX, OY, x, y, CAR, 6);
      txt(e.v, x + 8, y - 8, "v", { "font-size": 30, "font-style": "italic" });
      e.vp.setAttribute("x1", x); e.vp.setAttribute("y1", y); e.vp.setAttribute("x2", x); e.vp.setAttribute("y2", OY);
      e.th.textContent = "θ = " + Math.round(th * 180 / Math.PI) + "°";
      var s = Math.sin(th);
      e.barra.setAttribute("y", 400 - 340 * s); e.barra.setAttribute("height", 340 * s);
      e.f.textContent = "sen θ = " + s.toFixed(2).replace(".", ",");
    }
    return continuo(monta, desenha, 2);
  })();

  /* ---------- mg-circular: duas cargas positivas no mesmo campo (entrando, ⊗), uma com o dobro da velocidade:
     a rápida faz o círculo maior, e as duas completam a volta no mesmo tempo (T não depende de v). */
  window.QuarksAnimacoes["mg-circular"] = (function () {
    var CX = 430, CY = 240, T = 6;
    function monta(box) {
      var svg = svgBase(box, 860, 480), e = { p: [] };
      for (var x = 40; x < 840; x += 80) for (var y = 30; y < 470; y += 80) entra(svg, x, y, 9, "#8FC9C9");
      [[90, "v"], [180, "2v"]].forEach(function (c) {
        el("circle", { cx: CX, cy: CY, r: c[0], fill: "none", stroke: LIN, "stroke-width": 3, "stroke-dasharray": "8 8" }, svg);
        var g = el("g", {}, svg);
        e.p.push({ r: c[0], g: g, rot: c[1] });
      });
      el("circle", { cx: CX, cy: CY, r: 5, fill: CINZA }, svg);
      e.rel = txt(svg, 860, 470, "", { "text-anchor": "end", fill: CINZA, "font-size": 24 });
      return e;
    }
    function desenha(e, t) {
      /* carga positiva, B entrando: giro anti-horário na tela */
      var a = -TAU * t / T;
      e.p.forEach(function (p) {
        var x = CX + p.r * Math.cos(a), y = CY + p.r * Math.sin(a), tx = Math.sin(a), ty = -Math.cos(a), k = p.r / 90;
        p.g.innerHTML = "";
        seta(p.g, x, y, x + tx * 60 * k, y + ty * 60 * k, CAR, 5, 15);
        txt(p.g, x + tx * 60 * k + 6, y + ty * 60 * k - 6, p.rot, { "font-size": 26, "font-style": "italic" });
        seta(p.g, x, y, x - Math.cos(a) * 55, y - Math.sin(a) * 55, POS, 5, 15);
        el("circle", { cx: x, cy: y, r: 14, fill: POS }, p.g);
        txt(p.g, x, y + 9, "+", { "text-anchor": "middle", fill: "#fff", "font-size": 24 });
      });
      e.rel.textContent = "voltas completas: " + Math.floor(t / T) + " e " + Math.floor(t / T);
    }
    return continuo(monta, desenha, 1);
  })();

  /* ---------- mg-helice: velocidade oblíqua: a carga gira em volta das linhas e avança ao longo delas (hélice). Além do programa. */
  window.QuarksAnimacoes["mg-helice"] = (function () {
    function monta(box) {
      var svg = svgBase(box, 860, 380), e = {};
      for (var y = 70; y <= 310; y += 60) el("line", { x1: 30, y1: y, x2: 830, y2: y, stroke: BC, "stroke-width": 3 }, svg);
      seta(svg, 720, 30, 820, 30, B, 5); txt(svg, 770, 22, "B", { fill: BF, "font-size": 28, "font-style": "italic" });
      e.tras = el("path", { fill: "none", stroke: POS, "stroke-width": 3, "stroke-opacity": 0.3 }, svg);
      e.frente = el("path", { fill: "none", stroke: POS, "stroke-width": 4 }, svg);
      e.p = el("circle", { r: 13, fill: POS }, svg);
      return e;
    }
    function ponto(s) { return [60 + s * 24 - 34 * Math.sin(s * 0.9), 190 - 90 * Math.cos(s * 0.9), -Math.sin(s * 0.9)]; }
    function desenha(e, t) {
      var smax = Math.min((t % 12) * 2.4, 28), dT = "", dF = "", ant = null;
      for (var s = 0; s <= smax; s += 0.08) {
        var p = ponto(s), seg = (ant ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1);
        if (p[2] >= 0) { dF += (ant && ant[2] >= 0 ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1); }
        else { dT += (ant && ant[2] < 0 ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1); }
        ant = p;
      }
      e.tras.setAttribute("d", dT); e.frente.setAttribute("d", dF);
      var q = ponto(smax); e.p.setAttribute("cx", q[0]); e.p.setAttribute("cy", q[1]);
    }
    return continuo(monta, desenha, 12);
  })();

  /* ---------- mg-espectrometro: seletor de velocidades (placas com E e campo B) e, depois, só o campo B:
     próton e partícula alfa saem do seletor juntos e fazem meias-voltas de raios R e 2R. */
  window.QuarksAnimacoes["mg-espectrometro"] = (function () {
    var YS = 400, XF = 420, Rp = 80;
    function monta(box) {
      var svg = svgBase(box, 860, 480), e = {};
      /* seletor */
      el("rect", { x: 20, y: 342, width: 380, height: 14, fill: POS }, svg); txt(svg, 30, 338, "+ + + + + + + +", { fill: POS, "font-size": 22 });
      el("rect", { x: 20, y: 444, width: 380, height: 14, fill: NEG }, svg); txt(svg, 30, 480, "− − − − − − − −", { fill: NEG, "font-size": 22 });
      for (var x = 50; x < 400; x += 70) entra(svg, x, YS - 25, 8, "#8FC9C9");
      txt(svg, 210, 310, "seletor: só passa v = E/B", { "text-anchor": "middle", fill: CINZA, "font-size": 22 });
      /* câmara */
      el("rect", { x: XF, y: 20, width: 420, height: 400, rx: 14, fill: "#E9F6F6", stroke: B, "stroke-width": 3 }, svg);
      for (x = XF + 40; x < 840; x += 80) for (var y = 60; y < 400; y += 80) entra(svg, x, y, 8, "#8FC9C9");
      el("line", { x1: XF, y1: 22, x2: XF, y2: YS - 18, stroke: CAR, "stroke-width": 6 }, svg);
      e.rp = el("path", { fill: "none", stroke: POS, "stroke-width": 4 }, svg);
      e.ra = el("path", { fill: "none", stroke: ROXO, "stroke-width": 4 }, svg);
      e.pp = el("circle", { r: 11, fill: POS }, svg); e.pa = el("circle", { r: 14, fill: ROXO }, svg);
      e.mp = txt(svg, XF - 12, YS - 2 * Rp + 8, "próton bate aqui", { "text-anchor": "end", fill: POS, "font-size": 22 });
      e.ma = txt(svg, XF - 12, YS - 4 * Rp + 8, "alfa: raio dobrado", { "text-anchor": "end", fill: ROXO, "font-size": 22 });
      return e;
    }
    function caminhoPart(r, d) {
      if (d <= XF - 20) return [[20, YS], [20 + d, YS]];
      var a = Math.min((d - (XF - 20)) / r, Math.PI), pts = [[20, YS], [XF, YS]];
      for (var k = 0; k <= 30; k++) { var b = a * k / 30; pts.push([XF + r * Math.sin(b), YS - r * (1 - Math.cos(b))]); }
      return pts;
    }
    function desenha(e, t) {
      var d = (t % 9) * 200;
      [[e.rp, e.pp, Rp, e.mp], [e.ra, e.pa, 2 * Rp, e.ma]].forEach(function (c) {
        var pts = caminhoPart(c[2], d); c[0].setAttribute("d", caminho(pts));
        var u = pts[pts.length - 1]; c[1].setAttribute("cx", u[0]); c[1].setAttribute("cy", u[1]);
        c[3].setAttribute("opacity", d > XF - 20 + Math.PI * c[2] ? 1 : 0);
      });
    }
    return continuo(monta, desenha, 8.9);
  })();

  document.addEventListener("DOMContentLoaded", function () {
    Object.keys(window.QuarksAnimacoes).filter(function (n) { return n.indexOf("mg-") === 0; }).forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
