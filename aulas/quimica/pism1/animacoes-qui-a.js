/* Animações de Matéria e transformações, lote A (Química, PISM I): Estados físicos e Substâncias e misturas.
   Regra: só se movem na tela aberta e depois que a figura aparece (data-anima-passo); com prefers-reduced-motion,
   cada uma mostra um quadro parado que já conta a história.
   - qa-particulas: o modelo de partículas, com o modo em data-modo:
       solido (presas, só vibram), liquido (juntas, deslizando), gas (afastadas e livres), seringa (o êmbolo comprime o gás),
       evaporacao (só as mais agitadas da superfície escapam), ebulicao (bolhas no líquido todo),
       aquecimento (a água pura do gráfico da apostila: o gelo derrete no patamar de 0 °C e a água ferve no de 100 °C;
       se a tela tiver [data-ponto], [data-leitura] e [data-estado-agua], o ponto corre a curva e os rótulos acompanham).
     Copiado de aulas/quimica/if/animacoes-estados.js ("particulas"), com a curva da apostila do PISM I.
   - qa-afunda: cada objeto cai na coluna de líquidos e para no nível que a sua densidade manda (os que boiam balançam 2 px).
     Copiado de aulas/quimica/if/animacoes-propriedades.js ("afunda-flutua").
   - qa-faixas: um termômetro percorre a reta de temperatura e cada substância mostra o seu estado (sólido abaixo do PF,
     líquido entre o PF e o PE, gás acima do PE); com o movimento desligado, fica em 40 °C (o exemplo da apostila).
   - qa-moleculas: moléculas de um gás andando devagar numa caixa, com os átomos vibrando de leve:
     data-tipo="o2" (substância simples), "h2o" (substância composta) ou "mistura" (3 de O2 e 4 de N2, como na apostila). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  function parado() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function el(nome, at) { var e = document.createElementNS(NS, nome); for (var k in at) e.setAttribute(k, at[k]); return e; }
  function sorte(semente) { var s = semente || 7; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function suave(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function laco(box, desenha) { // ~30 quadros por segundo; para quando box._vez muda (zera ou nova volta)
    box._vez = (box._vez || 0) + 1;
    var vez = box._vez, t0 = null, ultimo = 0;
    function quadro(agora) {
      if (box._vez !== vez) return;
      if (t0 === null) t0 = agora;
      if (agora - ultimo > 33) { ultimo = agora; desenha((agora - t0) / 1000); }
      requestAnimationFrame(quadro);
    }
    requestAnimationFrame(quadro);
  }
  function para(box) { box._vez = (box._vez || 0) + 1; }

  /* ================= qa-particulas ================= */
  /* curva da água pura da apostila (tempo em min, temperatura em °C): fusão de 2 a 7 min, ebulição de 12 a 19 min */
  var CURVA = [[0, -20], [2, 0], [7, 0], [12, 100], [19, 100], [21, 120]], TFIM = 21;
  function tempAgua(t) {
    for (var i = 1; i < CURVA.length; i++) if (t <= CURVA[i][0]) {
      var a = CURVA[i - 1], b = CURVA[i]; return a[1] + (b[1] - a[1]) * (t - a[0]) / (b[0] - a[0]);
    }
    return CURVA[CURVA.length - 1][1];
  }

  function monta(box) {
    var W = +box.dataset.w || box.clientWidth || 400, H = +box.dataset.h || box.clientHeight || 300;
    var modo = box.dataset.modo, r = +(box.dataset.r || 13), rnd = sorte(+(box.dataset.semente || 11));
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, "aria-hidden": "true", width: W, height: H });
    svg.style.display = "block";
    var camada = el("g", {}), frente = el("g", {});
    svg.appendChild(camada); svg.appendChild(frente);
    var S = { W: W, H: H, r: r, modo: modo, ps: [], rnd: rnd, t: 0, chao: H - 6, teto: 6, dir: W - 6, esq: 6 };

    function particula(x, y, f) {
      var c = el("circle", { r: r, fill: "url(#qaPart)", stroke: "#3A2196", "stroke-width": 1.5 });
      camada.appendChild(c);
      var p = { x: x, y: y, hx: x, hy: y, vx: 0, vy: 0, f: f, c: c, fase: rnd() * 6.3 };
      S.ps.push(p); return p;
    }
    var passo = r * 2.15;
    if (modo === "solido" || modo === "aquecimento") {
      var cols = +(box.dataset.cols || 6), lin = +(box.dataset.linhas || 4), larg = (cols - 0.5) * passo;
      for (var j = 0; j < lin; j++) for (var i = 0; i < cols; i++)
        particula((W - larg) / 2 + r + i * passo + (j % 2) * passo / 2, S.chao - r - 2 - j * passo * 0.88, "s");
      if (modo === "aquecimento") {
        S.ps.slice().sort(function (a, b) { return a.hy - b.hy + (rnd() - .5) * passo; }).forEach(function (p, k) { p.ordF = k; });
        S.ps.slice().sort(function () { return rnd() - .5; }).forEach(function (p, k) { p.ordE = k; });
        var raiz = box.closest(".slide") || box.parentNode;
        S.rotulo = raiz.querySelector("[data-estado-agua]");
        S.ponto = raiz.querySelector("[data-ponto]");
        S.leitura = raiz.querySelector("[data-leitura]");
      }
    } else if (modo === "liquido" || modo === "evaporacao" || modo === "ebulicao") {
      var n = +(box.dataset.n || 22), porLinha = Math.floor((W - 12) / (passo * 0.98));
      for (var k = 0; k < n; k++) {
        var p = particula(10 + r + (k % porLinha) * passo * 0.98 + rnd() * 3, S.chao - r - Math.floor(k / porLinha) * passo * 0.9, "l");
        p.vx = (rnd() - .5) * 30;
      }
      if (modo === "ebulicao") {
        S.bolhas = [];
        for (var b = 0; b < 6; b++) {
          var bo = el("circle", { r: 4, fill: "#fff", "fill-opacity": .55, stroke: "#8C7BEA", "stroke-width": 2, opacity: 0 });
          frente.appendChild(bo); S.bolhas.push({ c: bo, x: 20 + rnd() * (W - 40), y: S.chao, v: 40 + rnd() * 30, rr: 3, vivo: false, espera: b * 0.45 });
        }
      }
    } else if (modo === "gas" || modo === "seringa") {
      var ng = +(box.dataset.n || 10);
      for (var g = 0; g < ng; g++) {
        var q = particula(r + 4 + rnd() * (W * (modo === "seringa" ? .55 : 1) - 2 * r - 8), r + 4 + rnd() * (H - 2 * r - 8), "g");
        var ang = rnd() * 6.283, v = +(box.dataset.v || 120);
        q.vx = Math.cos(ang) * v; q.vy = Math.sin(ang) * v;
      }
      if (modo === "seringa") {
        S.x0 = +(box.dataset.x0 || 30); S.x1 = +(box.dataset.x1 || W - 30);
        S.emb = el("g", {});
        S.emb.appendChild(el("rect", { x: 0, y: 6, width: 16, height: H - 12, rx: 6, fill: "#8C7BEA", stroke: "#4B39B3", "stroke-width": 2 }));
        S.haste = el("rect", { x: 16, y: H / 2 - 8, width: 1, height: 16, rx: 8, fill: "#C9C1F2", stroke: "#8C7BEA", "stroke-width": 2 });
        S.emb.appendChild(S.haste);
        frente.appendChild(S.emb);
        svg.style.overflow = "hidden"; // a haste do êmbolo some ao sair do tubo
        S.dir = S.x1;
      }
    }
    box.innerHTML = "";
    box.appendChild(svg);
    box._S = S;
    desenha(S);
  }

  function desenha(S) {
    S.ps.forEach(function (p) {
      var x = p.x, y = p.y;
      if (p.f === "s") { x = p.hx + Math.sin(S.t * 9 + p.fase) * (S.vib || 1.6); y = p.hy + Math.cos(S.t * 7.3 + p.fase * 1.7) * (S.vib || 1.6); }
      p.c.setAttribute("cx", x.toFixed(1)); p.c.setAttribute("cy", y.toFixed(1));
    });
  }

  function paredes(S, p, e) {
    var r = S.r;
    if (p.x < S.esq + r) { p.x = S.esq + r; p.vx = Math.abs(p.vx) * e; }
    if (p.x > S.dir - r) { p.x = S.dir - r; p.vx = -Math.abs(p.vx) * e; }
    if (p.y > S.chao - r) { p.y = S.chao - r; p.vy = -Math.abs(p.vy) * e; }
    if (p.y < S.teto + r && !S.aberto) { p.y = S.teto + r; p.vy = Math.abs(p.vy) * e; }
  }

  function empurra(S, lista) {
    var d2 = (S.r * 2) * (S.r * 2);
    for (var i = 0; i < lista.length; i++) for (var j = i + 1; j < lista.length; j++) {
      var a = lista[i], b = lista[j], dx = b.x - a.x, dy = b.y - a.y, q = dx * dx + dy * dy;
      if (q < d2 && q > 1e-6) {
        var d = Math.sqrt(q), sobra = (S.r * 2 - d) / 2, nx = dx / d, ny = dy / d;
        var fa = a.f === "s" ? 0 : 1, fb = b.f === "s" ? 0 : 1, t = fa + fb || 1;
        a.x -= nx * sobra * 2 * fa / t; a.y -= ny * sobra * 2 * fa / t;
        b.x += nx * sobra * 2 * fb / t; b.y += ny * sobra * 2 * fb / t;
        var vr = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
        if (vr < 0) { a.vx += vr * nx * .5 * fa; a.vy += vr * ny * .5 * fa; b.vx -= vr * nx * .5 * fb; b.vy -= vr * ny * .5 * fb; }
      }
    }
  }

  function passo(S, dt) {
    S.t += dt;
    var rnd = S.rnd, G = 260;
    if (S.modo === "seringa") { // o êmbolo vai e volta (6 s): o gás ocupa menos espaço quando é apertado
      var k = (1 - Math.cos(S.t * 2 * Math.PI / 6)) / 2;
      S.dir = S.x1 - (S.x1 - S.x0) * 0.55 * k;
      S.emb.setAttribute("transform", "translate(" + S.dir.toFixed(1) + " 0)");
      S.haste.setAttribute("width", Math.max(1, S.W - S.dir - 16).toFixed(1));
    }
    if (S.modo === "aquecimento") aquece(S);
    if (S.modo === "evaporacao" || S.modo === "ebulicao") escapa(S, dt);
    var liq = [];
    S.ps.forEach(function (p) {
      if (p.f === "s") return;
      if (p.f === "l") {
        var agita = S.agita || 1;
        p.vy += G * dt;
        p.vx += (rnd() - .5) * 220 * agita * dt * 6; p.vy += (rnd() - .5) * 160 * agita * dt * 6;
        p.vx *= .96; p.vy *= .96;
        liq.push(p);
      } else if (p.f === "g" && p.sobe) p.vy -= 30 * dt;
      p.x += p.vx * dt; p.y += p.vy * dt;
      paredes(S, p, p.f === "g" ? 1 : .3);
    });
    if (liq.length) empurra(S, S.modo === "aquecimento" ? S.ps.filter(function (p) { return p.f !== "g"; }) : liq);
    if (S.bolhas) S.bolhas.forEach(function (b) {
      if (!b.vivo) { b.espera -= dt; if (b.espera <= 0) { b.vivo = true; b.x = 20 + rnd() * (S.W - 40); b.y = S.chao - 4; b.rr = 3; } else return; }
      b.y -= b.v * dt; b.rr = Math.min(11, b.rr + 9 * dt);
      var topo = S.nivel || S.H * .45;
      b.c.setAttribute("cx", b.x.toFixed(1)); b.c.setAttribute("cy", b.y.toFixed(1)); b.c.setAttribute("r", b.rr.toFixed(1));
      b.c.setAttribute("opacity", b.y < topo ? 0 : 1);
      if (b.y < topo) { b.vivo = false; b.espera = rnd() * 1.2; }
    });
    desenha(S);
  }

  function escapa(S, dt) {
    var liq = S.ps.filter(function (p) { return p.f === "l"; });
    var topo = liq.reduce(function (m, p) { return Math.min(m, p.y); }, S.H);
    S.nivel = topo;
    S.agita = S.modo === "ebulicao" ? 2.4 : 1;
    S.espera = (S.espera || 0) - dt;
    if (S.espera <= 0 && liq.length > 6) { // uma das mais agitadas da superfície escapa
      var sup = liq.filter(function (p) { return p.y < topo + S.r * 1.5; });
      var p = sup[Math.floor(S.rnd() * sup.length)];
      if (p) { p.f = "g"; p.vy = -(S.modo === "ebulicao" ? 150 : 90); p.vx = (S.rnd() - .5) * 60; p.sobe = true; }
      S.espera = S.modo === "ebulicao" ? 0.35 + S.rnd() * .3 : 1.6 + S.rnd() * 1.4;
    }
    S.aberto = true;
    S.ps.forEach(function (p) { // saiu pelo alto: volta ao líquido por baixo (a quantidade do desenho não acaba)
      if (p.f === "g" && p.y < -S.r * 2) { p.f = "l"; p.sobe = false; p.y = S.chao - S.r; p.x = S.r + 8 + S.rnd() * (S.W - 2 * S.r - 16); p.vx = 0; p.vy = 0; }
    });
  }

  function aquece(S) {
    var dur = 21, ciclo = dur + 3, tc = S.t % ciclo;
    if (S.ultimo !== undefined && tc < S.ultimo) reinicia(S);
    S.ultimo = tc;
    var t = Math.min(TFIM, tc / dur * TFIM), T = tempAgua(t), N = S.ps.length;
    var fs = t < 2 ? 1 : t < 7 ? 1 - (t - 2) / 5 : 0, fg = t < 12 ? 0 : t < 19 ? (t - 12) / 7 : 1;
    S.vib = 1.2 + Math.max(0, T + 20) / 20 * 1.6; // mais quente, mais agitado
    S.agita = .7 + Math.max(0, T) / 100 * 1.3;
    S.ps.forEach(function (p) {
      if (p.f === "s" && p.ordF < (1 - fs) * N - 0.5) { p.f = "l"; p.x = p.hx; p.y = p.hy; p.vx = (S.rnd() - .5) * 40; }
      if (p.f === "l" && p.ordE < fg * N - 0.5) { p.f = "g"; var a = S.rnd() * 6.283; p.vx = Math.cos(a) * 170; p.vy = -Math.abs(Math.sin(a)) * 170 - 40; }
    });
    var nome = fs === 1 ? "sólido" : fs > 0 ? "sólido + líquido" : fg === 0 ? "líquido" : fg < 1 ? "líquido + gás" : "gás";
    if (S.rotulo && S.rotulo.textContent !== nome) S.rotulo.textContent = nome;
    if (S.ponto) { // o ponto corre sobre a curva do gráfico
      var X = +S.ponto.dataset.x0 + t * +S.ponto.dataset.kx, Y = +S.ponto.dataset.y0 - (T - +S.ponto.dataset.t0) * +S.ponto.dataset.ky;
      S.ponto.setAttribute("transform", "translate(" + X.toFixed(1) + " " + Y.toFixed(1) + ")");
    }
    if (S.leitura) S.leitura.textContent = Math.round(t) + " min · " + String(Math.round(T)).replace("-", "−") + " °C";
  }

  function reinicia(S) { S.ps.forEach(function (p) { p.f = "s"; p.x = p.hx; p.y = p.hy; p.vx = 0; p.vy = 0; }); }

  window.QuarksAnimacoes["qa-particulas"] = {
    inicia: function (box) { monta(box); },
    zera: function (box) { para(box); monta(box); if (box.dataset.modo === "aquecimento") aquece(box._S); },
    roda: function (box) {
      box._vez = (box._vez || 0) + 1;
      if (!box._S) monta(box);
      var S = box._S;
      if (parado()) { if (S.modo === "aquecimento") { S.t = 9; aquece(S); } desenha(S); return; }
      var vez = box._vez, antes = null;
      function quadro(agora) {
        if (box._vez !== vez) return;
        if (antes === null) antes = agora;
        var dt = Math.min(0.05, (agora - antes) / 1000); antes = agora;
        passo(S, dt / 2); passo(S, dt / 2); // dois meios passos: as partículas não atravessam umas as outras
        requestAnimationFrame(quadro);
      }
      requestAnimationFrame(quadro);
    }
  };

  /* ================= qa-afunda ================= */
  var Y0 = 20; // todos começam acima do frasco
  function objs(box) { return Array.prototype.slice.call(box.querySelectorAll("[data-obj]")); }
  function poe(g, y) { g.setAttribute("transform", "translate(" + g.dataset.x + " " + y.toFixed(1) + ")"); }
  window.QuarksAnimacoes["qa-afunda"] = {
    inicia: function (box) { objs(box).forEach(function (g) { poe(g, +(g.dataset.y0 || Y0)); g.style.opacity = 0; }); },
    zera: function (box) { para(box); this.inicia(box); },
    roda: function (box) {
      var lista = objs(box);
      if (parado()) { lista.forEach(function (g) { poe(g, +g.dataset.y1); g.style.opacity = 1; }); return; }
      laco(box, function (t) {
        lista.forEach(function (g) {
          var ini = +g.dataset.ini, T = +g.dataset.t, y1 = +g.dataset.y1, s = (t - ini) / T;
          if (s <= 0) { g.style.opacity = 0; return; }
          var y0 = +(g.dataset.y0 || Y0), y = y0 + (y1 - y0) * suave(s);
          if (s >= 1 && g.dataset.boia) y += 2 * Math.sin((t - ini - T) * 2 * Math.PI / 4); // balança 2 px a cada 4 s
          g.style.opacity = 1; poe(g, y);
        });
      });
    }
  };

  /* ================= qa-faixas ================= */
  function faixas(box, T) {
    var x0 = +box.dataset.x0, x1 = +box.dataset.x1, t0 = +box.dataset.t0, t1 = +box.dataset.t1;
    var x = x0 + (T - t0) / (t1 - t0) * (x1 - x0);
    var cur = box.querySelector("[data-cursor]");
    if (cur) cur.setAttribute("transform", "translate(" + x.toFixed(1) + " 0)");
    var tt = box.querySelector("[data-temp]");
    if (tt) tt.textContent = String(Math.round(T)).replace("-", "−") + " °C";
    box.querySelectorAll("[data-est]").forEach(function (e) {
      var pf = +e.dataset.pf, pe = +e.dataset.pe, nome = T < pf ? "sólido" : T < pe ? "líquido" : "gás";
      if (e.textContent !== nome) e.textContent = nome;
    });
  }
  window.QuarksAnimacoes["qa-faixas"] = {
    inicia: function (box) { faixas(box, +(box.dataset.fim || 40)); },
    zera: function (box) { para(box); faixas(box, +(box.dataset.fim || 40)); },
    roda: function (box) {
      var fim = +(box.dataset.fim || 40), a = +box.dataset.t0 + 10, b = +box.dataset.t1 - 10, P = 16;
      if (parado()) { faixas(box, fim); return; }
      // uma volta devagar (16 s) em torno de 40 °C: sobe até o fim da reta, desce até o começo e para em 40 °C por 8 s
      laco(box, function (t) {
        var tc = t % (P + 8), s = tc < P ? Math.sin(tc * 2 * Math.PI / P) : 0;
        faixas(box, s >= 0 ? fim + (b - fim) * s : fim + (fim - a) * s);
      });
    }
  };

  /* ================= qa-moleculas ================= */
  var COR = { O: ["url(#qaO)", "#3A2196"], H: ["#FFFFFF", "#5E5A70"], N: ["url(#qaN)", "#8A6A00"], C: ["#4A4C57", "#292B2C"], He: ["#F1EEFD", "#8C7BEA"] };
  var FORMA = {
    o2: [[-0.85, 0, "O", 1], [0.85, 0, "O", 1]],
    n2: [[-0.85, 0, "N", 1], [0.85, 0, "N", 1]],
    h2: [[-0.6, 0, "H", 0.8], [0.6, 0, "H", 0.8]],
    h2o: [[0, -0.2, "O", 1], [-1.1, 0.75, "H", 0.72], [1.1, 0.75, "H", 0.72]],
    o3: [[-1.25, 0.45, "O", 1], [0, -0.35, "O", 1], [1.25, 0.45, "O", 1]],
    co2: [[-1.55, 0, "O", 1], [0, 0, "C", 1], [1.55, 0, "O", 1]],
    he: [[0, 0, "He", 1]]
  };
  // data-tipo="mistura" (3 O2 para 4 N2) ou data-mix="o2:3,n2:4,h2o:2" (lista explícita)
  function listaMol(box, n) {
    var mix = box.dataset.mix, tipo = box.dataset.tipo || "o2", l = [];
    if (mix) mix.split(",").forEach(function (p) { var q = p.split(":"); for (var k = 0; k < +(q[1] || 1); k++) l.push(q[0]); });
    else for (var i = 0; i < n; i++) l.push(tipo === "mistura" ? (i % 3 === 0 ? "o2" : "n2") : tipo);
    return l;
  }
  function montaMol(box) {
    var W = +box.dataset.w || 300, H = +box.dataset.h || 300, r = +(box.dataset.r || 14), tipo = box.dataset.tipo || "o2";
    var n = +(box.dataset.n || 7), rnd = sorte(+(box.dataset.semente || 5)), v = +(box.dataset.v || 32);
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, width: W, height: H, "aria-hidden": "true" });
    svg.style.display = "block";
    var lista = listaMol(box, n); n = lista.length;
    if (box.dataset.mix) for (var z = lista.length - 1; z > 0; z--) { var y = Math.floor(rnd() * (z + 1)), tmp = lista[z]; lista[z] = lista[y]; lista[y] = tmp; }
    var cols = Math.ceil(Math.sqrt(n * W / H)), lins = Math.ceil(n / cols), ms = [];
    for (var i = 0; i < n; i++) {
      var f = lista[i];
      var g = el("g", {}), at = [];
      FORMA[f].forEach(function (a) {
        var c = el("circle", { r: (r * a[3]).toFixed(1), fill: COR[a[2]][0], stroke: COR[a[2]][1], "stroke-width": 2 });
        g.appendChild(c); at.push({ c: c, dx: a[0] * r, dy: a[1] * r, fase: rnd() * 6.3 });
      });
      svg.appendChild(g);
      var cx = (i % cols + 0.5) * W / cols + (rnd() - .5) * W / cols * .3, cy = (Math.floor(i / cols) + 0.5) * H / lins + (rnd() - .5) * H / lins * .3;
      var ang = rnd() * 6.283;
      ms.push({ g: g, at: at, x: cx, y: cy, a: rnd() * 360, w: (rnd() - .5) * 30, vx: Math.cos(ang) * v, vy: Math.sin(ang) * v });
    }
    box.innerHTML = ""; box.appendChild(svg);
    box._M = { W: W, H: H, r: r, ms: ms, t: 0 };
    desenhaMol(box._M);
  }
  function desenhaMol(M) {
    M.ms.forEach(function (m) {
      m.g.setAttribute("transform", "translate(" + m.x.toFixed(1) + " " + m.y.toFixed(1) + ") rotate(" + m.a.toFixed(1) + ")");
      m.at.forEach(function (a) { // cada átomo vibra 1,5 px
        a.c.setAttribute("cx", (a.dx + 1.5 * Math.sin(M.t * 5 + a.fase)).toFixed(1));
        a.c.setAttribute("cy", (a.dy + 1.5 * Math.cos(M.t * 4.3 + a.fase * 1.3)).toFixed(1));
      });
    });
  }
  function passoMol(M, dt) {
    M.t += dt;
    var b = M.r * 2.2, d0 = M.r * 3.6;
    M.ms.forEach(function (m) {
      m.x += m.vx * dt; m.y += m.vy * dt; m.a += m.w * dt;
      if (m.x < b) { m.x = b; m.vx = Math.abs(m.vx); } if (m.x > M.W - b) { m.x = M.W - b; m.vx = -Math.abs(m.vx); }
      if (m.y < b) { m.y = b; m.vy = Math.abs(m.vy); } if (m.y > M.H - b) { m.y = M.H - b; m.vy = -Math.abs(m.vy); }
    });
    for (var i = 0; i < M.ms.length; i++) for (var j = i + 1; j < M.ms.length; j++) { // choque entre moléculas
      var p = M.ms[i], q = M.ms[j], dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy);
      if (d < d0 && d > 1e-6) {
        var nx = dx / d, ny = dy / d, vr = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny, s = (d0 - d) / 2;
        p.x -= nx * s; p.y -= ny * s; q.x += nx * s; q.y += ny * s;
        if (vr < 0) { p.vx += vr * nx; p.vy += vr * ny; q.vx -= vr * nx; q.vy -= vr * ny; }
      }
    }
  }
  window.QuarksAnimacoes["qa-moleculas"] = {
    inicia: montaMol,
    zera: function (box) { para(box); montaMol(box); },
    roda: function (box) {
      if (!box._M) montaMol(box);
      var M = box._M;
      if (parado()) return;
      var antes = 0;
      laco(box, function (t) { var dt = Math.min(0.06, t - antes); antes = t; passoMol(M, dt); desenhaMol(M); });
    }
  };

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll('[data-anima="qa-particulas"]').forEach(function (b) { window.QuarksAnimacoes["qa-particulas"].inicia(b); });
    document.querySelectorAll('[data-anima="qa-afunda"]').forEach(function (b) { window.QuarksAnimacoes["qa-afunda"].inicia(b); });
    document.querySelectorAll('[data-anima="qa-faixas"]').forEach(function (b) { window.QuarksAnimacoes["qa-faixas"].inicia(b); });
    document.querySelectorAll('[data-anima="qa-moleculas"]').forEach(function (b) { window.QuarksAnimacoes["qa-moleculas"].inicia(b); });
  });
})();
