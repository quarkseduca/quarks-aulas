/* Animações de Funções inorgânicas I (Química, PISM I): Número de oxidação, Ácidos, Bases e Sais.
   Regra: só se movem na tela aberta e depois que a figura aparece (data-anima-passo); com
   prefers-reduced-motion, cada uma mostra direto o quadro final, parado.
   - qf-ions: partículas na água. data-modo:
       ionizacao     moléculas de HCl entram na água; o H+ passa para uma água, que vira H3O+; sobra o Cl−.
       dissociacao   o cristal iônico (NaCl, ou NaOH com data-an="OH") se desfaz: os íons, que já existiam, só se separam.
       neutralizacao gotas de base caem numa solução de ácido (H3O+ e Cl−); cada OH− que encontra um H3O+ vira água.
                     data-cat="Mg": cada gota traz um Mg2+ e dois OH− (leite de magnésia).
       amonia        moléculas de NH3 entram na água e tiram um H+ de uma água: formam NH4+ e OH−.
       precipitado   gotas de AgNO3 caem numa solução de NaCl; Ag+ e Cl− se juntam e o AgCl desce para o fundo.
     data-pronto="1": a solução já aparece pronta. data-contador (id) e data-texto ("{k} de {n}") acompanham a conta.
     Base: o motor "ions" da Química do IF (animacoes-acidos-bases.js), copiado aqui com nome novo.
   - qf-ruptura: a ruptura imaginária do Nox. Os pares das ligações vão para o átomo mais eletronegativo
     (ou se dividem, em átomos iguais) e aparecem os Nox. data-mol: HCl, H2O, CO2, Cl2, CH4.
   - qf-soma: a soma dos Nox. Fichas com o Nox de cada átomo entram, uma a uma, no total, que termina na carga q.
     data-itens='[["K","+1"],["Cl","+5"],...]', data-q="0".
   - qf-escada: os oxiácidos do cloro perdem um oxigênio por vez: perclórico, clórico, cloroso, hipocloroso.
   - qf-bolhas: no refrigerante, o H2CO3 se desfaz em água e gás carbônico, que sobe em bolhas e escapa. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var parado = function () { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; };
  function el(nome, at, pai) { var e = document.createElementNS(NS, nome); for (var k in at) e.setAttribute(k, at[k]); if (pai) pai.appendChild(e); return e; }
  function txt(pai, x, y, s, at) { var t = el("text", Object.assign({ x: x, y: y }, at || {}), pai); t.textContent = s; return t; }
  function sorte(semente) { var s = semente || 7; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  var FONTE = "Figtree,'Segoe UI',sans-serif";

  /* laço de quadros comum: chama passo(dt) até a figura ser zerada */
  function laco(box, passo) {
    box._vez = (box._vez || 0) + 1;
    var vez = box._vez, antes = null;
    function quadro(agora) {
      if (box._vez !== vez) return;
      if (antes === null) antes = agora;
      var dt = Math.min(0.05, (agora - antes) / 1000); antes = agora;
      passo(dt);
      requestAnimationFrame(quadro);
    }
    requestAnimationFrame(quadro);
  }

  /* ================= qf-ions ================= */
  window.QuarksAnimacoes["qf-ions"] = (function () {
    var COR = { Cl: ["url(#gCl)", "#1E7A3C"], F: ["url(#gF)", "#7A7A12"], Na: ["url(#gNa)", "#3A2196"], Mg: ["url(#gMg)", "#3F6B12"], Ag: ["url(#gAg)", "#6E6E80"], N: ["url(#gN)", "#1D3F99"] };

    function desenhaEspecie(p, R) {
      var g = p.g; while (g.firstChild) g.removeChild(g.firstChild);
      var rot = el("g", {}, g); p.rot = rot;
      function atomo(x, y, r, c) { el("circle", { cx: x.toFixed(1), cy: y.toFixed(1), r: r.toFixed(1), fill: c[0], stroke: c[1], "stroke-width": 1.5 }, rot); }
      var H = R * 0.6, sinal = "", cH = ["url(#gH)", "#8C84B8"], cO = ["url(#gO)", "#8E2115"];
      var t = p.tipo;
      if (t === "w") { atomo(-R * .82, R * .62, H, cH); atomo(R * .82, R * .62, H, cH); atomo(0, 0, R, cO); }
      else if (t === "hx") { atomo(R * 1.3, 0, H, cH); atomo(0, 0, R * 1.18, COR.Cl); }
      else if (t === "h3o") { atomo(-R * .86, R * .58, H, cH); atomo(R * .86, R * .58, H, cH); atomo(0, -R * 1.02, H, cH); atomo(0, 0, R, cO); sinal = "+"; }
      else if (t === "x") { atomo(0, 0, R * 1.18, COR.Cl); sinal = "−"; }
      else if (t === "na") { atomo(0, 0, R * 1.05, COR.Na); sinal = "+"; }
      else if (t === "mg") { atomo(0, 0, R * 1.0, COR.Mg); sinal = "2+"; }
      else if (t === "ag") { atomo(0, 0, R * 1.12, COR.Ag); sinal = "+"; }
      else if (t === "oh") { atomo(R * 1.02, 0, H, cH); atomo(0, 0, R, cO); sinal = "−"; }
      else if (t === "nh3") { atomo(-R * .95, R * .55, H, cH); atomo(R * .95, R * .55, H, cH); atomo(0, -R * 1.05, H, cH); atomo(0, 0, R * 1.02, COR.N); }
      else if (t === "nh4") { atomo(-R * .95, R * .55, H, cH); atomo(R * .95, R * .55, H, cH); atomo(0, -R * 1.05, H, cH); atomo(0, R * 1.08, H, cH); atomo(0, 0, R * 1.02, COR.N); sinal = "+"; }
      else if (t === "no3") { var r3 = R * .62; atomo(0, -R * 1.05, r3, cO); atomo(-R * .92, R * .55, r3, cO); atomo(R * .92, R * .55, r3, cO); atomo(0, 0, R * .78, COR.N); sinal = "−"; }
      if (sinal) { // o sinal da carga não gira com a partícula
        var pos = sinal === "−" ? "#1F6FB3" : "#C63C28";
        var b = el("g", { transform: "translate(" + (R * .95).toFixed(1) + " " + (-R * 1.05).toFixed(1) + ")" }, g);
        el("circle", { r: (R * (sinal.length > 1 ? .62 : .52)).toFixed(1), fill: "#fff", stroke: pos, "stroke-width": 2 }, b);
        txt(b, 0, (R * (sinal.length > 1 ? .24 : .3)).toFixed(1), sinal, { "text-anchor": "middle", "font-family": FONTE, "font-weight": 800, "font-size": (R * (sinal.length > 1 ? .66 : .95)).toFixed(1), fill: pos });
      }
      p.raio = (t === "w" || t === "oh" || t === "h3o" || t === "nh3" || t === "nh4" || t === "no3") ? R * 1.45 : R * 1.4;
    }

    function monta(box) {
      var W = +box.dataset.w || 700, H = +box.dataset.h || 400, R = +(box.dataset.r || 11);
      var svg = el("svg", { viewBox: "0 0 " + W + " " + H, width: W, height: H, "aria-hidden": "true" });
      svg.style.display = "block";
      var camada = el("g", {}, svg), frente = el("g", {}, svg);
      var S = { W: W, H: H, R: R, modo: box.dataset.modo, ps: [], t: 0, rnd: sorte(+(box.dataset.semente || 13)), camada: camada, frente: frente, efeitos: [], box: box };
      S.v = +(box.dataset.v || 26);
      S.nAc = +(box.dataset.nAcido || 8);
      S.X = box.dataset.an || "Cl";
      S.cat = box.dataset.cat || "Na";
      var nW = +(box.dataset.nAgua || 20);
      for (var i = 0; i < nW; i++) nova(S, "w", R * 1.6 + S.rnd() * (W - R * 3.2), R * 1.6 + S.rnd() * (H - R * 3.2));
      if (S.modo === "ionizacao" || S.modo === "amonia") {
        S.int = +(box.dataset.intervalo || 1.2); S.solto = 0; S.fim = S.nAc * S.int + 9;
      } else if (S.modo === "dissociacao") {
        var cols = +(box.dataset.cols || 4), lin = +(box.dataset.linhas || 3), esp = R * 2.7;
        var x0 = W / 2 - (cols - 1) * esp / 2, y0 = H - R * 2.2;
        S.rede = [];
        for (var j = 0; j < lin; j++) for (var c = 0; c < cols; c++) {
          var tipo = (c + j) % 2 ? (S.X === "OH" ? "oh" : "x") : "na";
          var q = nova(S, tipo, x0 + c * esp, y0 - j * esp); q.preso = true; q.hx = q.x; q.hy = q.y; q.ang = 0; q.va = 0;
          S.rede.push(q);
        }
        S.ps.forEach(function (p) { if (p.tipo === "w" && p.y > y0 - lin * esp - R && Math.abs(p.x - W / 2) < cols * esp / 2 + R) p.y = R * 2 + S.rnd() * (y0 - lin * esp - R * 3); });
        S.rede.slice().sort(function (a, b) { return (a.y - b.y) * 3 - Math.abs(a.x - W / 2) + Math.abs(b.x - W / 2); }).forEach(function (q, n) { q.ordem = n; });
        S.fim = S.rede.length * 0.9 + 8;
      } else if (S.modo === "neutralizacao") {
        var nH = S.cat === "Mg" ? S.nAc * 2 : S.nAc;
        for (var a = 0; a < nH; a++) {
          nova(S, "h3o", R * 2 + S.rnd() * (W - R * 4), H * .35 + S.rnd() * (H * .6 - R * 2));
          nova(S, "x", R * 2 + S.rnd() * (W - R * 4), H * .35 + S.rnd() * (H * .6 - R * 2));
        }
        S.solto = 0; S.fim = S.nAc * (S.cat === "Mg" ? 2.2 : 1.5) + 8;
      } else if (S.modo === "precipitado") {
        for (var b2 = 0; b2 < S.nAc; b2++) {
          nova(S, "na", R * 2 + S.rnd() * (W - R * 4), R * 2 + S.rnd() * (H * .75 - R * 2));
          nova(S, "x", R * 2 + S.rnd() * (W - R * 4), R * 2 + S.rnd() * (H * .75 - R * 2));
        }
        S.fundo = 0; S.solto = 0; S.fim = S.nAc * 1.6 + 9;
      }
      S.svg = svg;
      box.innerHTML = ""; box.appendChild(svg); box._S = S;
      if (box.dataset.pronto === "1") { for (var n = 0; n < (S.fim - 2) / 0.02; n++) passo(S, 0.02, true); S.pronto = true; }
      desenha(S); conta(S);
      return S;
    }

    function nova(S, tipo, x, y) {
      var p = { tipo: tipo, x: x, y: y, vx: (S.rnd() - .5) * S.v, vy: (S.rnd() - .5) * S.v, ang: S.rnd() * 360, va: (S.rnd() - .5) * 60, g: el("g", {}), idade: 0 };
      S.camada.appendChild(p.g); desenhaEspecie(p, S.R); S.ps.push(p); return p;
    }
    function vira(S, p, tipo) { p.tipo = tipo; desenhaEspecie(p, S.R); }
    function anel(S, x, y) {
      var c = el("circle", { cx: x.toFixed(1), cy: y.toFixed(1), r: S.R, fill: "none", stroke: "#FFD10C", "stroke-width": 5 }, S.frente);
      S.efeitos.push({ c: c, t: 0, tipo: "anel" });
    }
    function proton(S, de, para, depois) { // o H+ viaja de um ponto até uma partícula
      var c = el("circle", { cx: de.x, cy: de.y, r: S.R * .6, fill: "url(#gH)", stroke: "#C63C28", "stroke-width": 2.5 }, S.frente);
      S.efeitos.push({ tipo: "proton", c: c, t: 0, a: { x: de.x, y: de.y }, b: para, depois: depois });
    }

    function passo(S, dt, mudo) {
      S.t += dt;
      var R = S.R, W = S.W, H = S.H, rnd = S.rnd;
      if (S.modo === "ionizacao") ioniza(S, mudo);
      if (S.modo === "amonia") amonia(S, mudo);
      if (S.modo === "dissociacao") dissocia(S);
      if (S.modo === "neutralizacao") neutraliza(S, dt, mudo);
      if (S.modo === "precipitado") precipita(S, dt, mudo);
      S.ps.forEach(function (p) {
        p.idade += dt;
        if (p.cai) { // AgCl descendo até o seu lugar no fundo
          p.x += (p.hx - p.x) * Math.min(1, dt * 2.2); p.y += (p.hy - p.y) * Math.min(1, dt * 2.2);
          if (Math.abs(p.y - p.hy) < .5) { p.cai = false; p.preso = true; }
          return;
        }
        if (p.preso) return;
        p.vx += (rnd() - .5) * S.v * 9 * dt; p.vy += (rnd() - .5) * S.v * 9 * dt;
        var vel = Math.hypot(p.vx, p.vy), lim = S.v * (p.entrando || (p.rapido && p.tipo === "oh") ? 3 : 1.3);
        if (vel > lim) { p.vx *= lim / vel; p.vy *= lim / vel; }
        if (p.entrando) { p.vy += 40 * dt; if (p.y > R * 6) p.entrando = false; }
        p.x += p.vx * dt; p.y += p.vy * dt; p.ang += p.va * dt;
        var m = p.raio * .8, chao = S.modo === "precipitado" ? H - R * 2.4 * (1 + Math.ceil(S.fundo / 7)) : H;
        if (p.x < m) { p.x = m; p.vx = Math.abs(p.vx); } if (p.x > W - m) { p.x = W - m; p.vx = -Math.abs(p.vx); }
        if (p.y < m) { p.y = m; p.vy = Math.abs(p.vy); } if (p.y > chao - m) { p.y = chao - m; p.vy = -Math.abs(p.vy); }
      });
      for (var i = 0; i < S.ps.length; i++) for (var j = i + 1; j < S.ps.length; j++) {
        var a = S.ps[i], b = S.ps[j];
        if (a.cai || b.cai || (a.preso && b.preso)) continue;
        var dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), min = (a.raio + b.raio) * .78;
        if (d < min && d > 1e-3) {
          var s = (min - d) / 2, nx = dx / d, ny = dy / d, fa = a.preso ? 0 : 1, fb = b.preso ? 0 : 1, tt = fa + fb || 1;
          a.x -= nx * s * 2 * fa / tt; a.y -= ny * s * 2 * fa / tt; b.x += nx * s * 2 * fb / tt; b.y += ny * s * 2 * fb / tt;
        }
      }
      var vivos = S.efeitos; S.efeitos = [];
      vivos = vivos.filter(function (e) {
        e.t += dt;
        if (e.tipo === "anel") { e.c.setAttribute("r", (R + e.t * 60).toFixed(1)); e.c.setAttribute("opacity", Math.max(0, 1 - e.t / .7).toFixed(2)); if (e.t > .7) { e.c.remove(); return false; } }
        else if (e.tipo === "proton") {
          var k = Math.min(1, e.t / .55), x = e.a.x + (e.b.x - e.a.x) * k, y = e.a.y + (e.b.y - e.a.y) * k;
          e.c.setAttribute("cx", x.toFixed(1)); e.c.setAttribute("cy", y.toFixed(1));
          if (k >= 1) { e.c.remove(); e.depois(); if (!mudo) anel(S, e.b.x, e.b.y); conta(S); return false; }
        }
        return true;
      });
      S.efeitos = vivos.concat(S.efeitos);
      if (!S.pronto && S.t > S.fim) reinicia(S);
    }

    function entra(S, tipo) {
      var p = nova(S, tipo, S.R * 3 + S.rnd() * (S.W - S.R * 6), S.R * 1.6);
      p.vy = 70; p.entrando = true; p.k = S.solto; S.solto++; return p;
    }
    function maisPerto(S, p, tipo, raio) {
      var alvo = null, dmin = raio;
      S.ps.forEach(function (q) { if (q.tipo === tipo && !q.ocupado && !q.preso) { var d = Math.hypot(q.x - p.x, q.y - p.y); if (d < dmin) { dmin = d; alvo = q; } } });
      return alvo;
    }

    function ioniza(S, mudo) {
      while (S.solto < S.nAc && S.t > 0.6 + S.solto * S.int) { entra(S, "hx"); if (!mudo) conta(S); }
      S.ps.forEach(function (p) {
        if (p.tipo !== "hx" || p.idade < 0.8 || p.ocupado) return;
        var alvo = maisPerto(S, p, "w", S.R * (p.idade > 2.5 ? 12 : 6));
        if (!alvo) return;
        var ang = p.ang * Math.PI / 180, de = { x: p.x + Math.cos(ang) * S.R * 1.3, y: p.y + Math.sin(ang) * S.R * 1.3 };
        vira(S, p, "x"); alvo.ocupado = true;
        proton(S, de, alvo, function () { vira(S, alvo, "h3o"); alvo.ocupado = false; });
        p.vx += (p.x - alvo.x) * .8; p.vy += (p.y - alvo.y) * .8;
      });
    }

    function amonia(S, mudo) {
      while (S.solto < S.nAc && S.t > 0.6 + S.solto * S.int) { entra(S, "nh3"); if (!mudo) conta(S); }
      S.ps.forEach(function (p) {
        if (p.tipo !== "nh3" || p.idade < 0.9 || p.ocupado) return;
        var agua = maisPerto(S, p, "w", S.R * (p.idade > 2.5 ? 12 : 6));
        if (!agua) return;
        p.ocupado = true; vira(S, agua, "oh"); // a água perde um H+ e vira OH−
        proton(S, { x: agua.x + S.R, y: agua.y }, p, function () { vira(S, p, "nh4"); });
        agua.vx += (agua.x - p.x) * .8; agua.vy += (agua.y - p.y) * .8;
      });
    }

    function dissocia(S) {
      S.rede.forEach(function (q) {
        if (q.preso && S.t > 1 + q.ordem * 0.9) {
          q.preso = false; var a = -Math.PI / 2 + (q.x - S.W / 2) / S.W * 2.4 + (S.rnd() - .5) * .6;
          q.vx = Math.cos(a) * S.v * 2.5; q.vy = Math.sin(a) * S.v * 2.5; q.va = (S.rnd() - .5) * 60; conta(S);
        }
        if (q.preso) { q.x = q.hx + Math.sin(S.t * 8 + q.ordem) * 1.2; q.y = q.hy + Math.cos(S.t * 7 + q.ordem * 1.7) * 1.2; }
      });
    }

    function neutraliza(S, dt, mudo) {
      var mg = S.cat === "Mg", int = mg ? 2.2 : 1.5;
      while (S.solto < S.nAc && S.t > 1 + S.solto * int) {
        var x = S.R * 5 + S.rnd() * (S.W - S.R * 10);
        var o = nova(S, "oh", x, S.R * 1.6); o.vy = 70; o.entrando = true;
        if (mg) { var o2 = nova(S, "oh", x + S.R * 5, S.R * 1.6); o2.vy = 70; o2.entrando = true; }
        var n = nova(S, mg ? "mg" : "na", x + S.R * 2.5, S.R * 1.6); n.vy = 60; n.entrando = true; S.solto++;
      }
      S.ps.forEach(function (o) {
        if (o.tipo !== "oh" || o.entrando) return;
        var alvo = null, dmin = 1e9;
        S.ps.forEach(function (h) { if (h.tipo === "h3o") { var d = Math.hypot(h.x - o.x, h.y - o.y); if (d < dmin) { dmin = d; alvo = h; } } });
        if (alvo) { o.rapido = true; o.vx += (alvo.x - o.x) / dmin * 160 * dt; o.vy += (alvo.y - o.y) / dmin * 160 * dt; }
      });
      S.ps.forEach(function (o) {
        if (o.tipo !== "oh" || o.idade < .6) return;
        S.ps.forEach(function (h) {
          if (o.tipo !== "oh" || h.tipo !== "h3o") return;
          if (Math.hypot(h.x - o.x, h.y - o.y) < S.R * 4) { vira(S, h, "w"); vira(S, o, "w"); if (!mudo) anel(S, (h.x + o.x) / 2, (h.y + o.y) / 2); conta(S); }
        });
      });
    }

    function precipita(S, dt, mudo) {
      while (S.solto < S.nAc && S.t > 1 + S.solto * 1.6) { // cada gota traz um Ag+ e um NO3−
        var x = S.R * 5 + S.rnd() * (S.W - S.R * 10);
        var a = nova(S, "ag", x, S.R * 1.6); a.vy = 70; a.entrando = true;
        var n = nova(S, "no3", x + S.R * 3, S.R * 1.6); n.vy = 60; n.entrando = true; S.solto++;
      }
      S.ps.forEach(function (ag) { // Ag+ e Cl− se atraem
        if (ag.tipo !== "ag" || ag.entrando || ag.preso || ag.cai) return;
        var alvo = maisPerto(S, ag, "x", 1e9);
        if (!alvo) return;
        var d = Math.hypot(alvo.x - ag.x, alvo.y - ag.y);
        ag.vx += (alvo.x - ag.x) / d * 120 * dt; ag.vy += (alvo.y - ag.y) / d * 120 * dt;
        if (d < S.R * 3.2) { // forma o AgCl, que desce para o fundo
          var k = S.fundo++, col = k % 7, lin = Math.floor(k / 7), esp = S.R * 2.5;
          var x0 = S.W / 2 - 3 * esp * 2 / 2 - esp / 2;
          ag.hx = x0 + col * esp * 2 + (lin % 2) * esp; ag.hy = S.H - S.R * 1.3 - lin * esp * .95;
          alvo.hx = ag.hx + esp; alvo.hy = ag.hy;
          ag.cai = alvo.cai = true; ag.ang = alvo.ang = 0;
          if (!mudo) anel(S, (ag.x + alvo.x) / 2, (ag.y + alvo.y) / 2);
          conta(S);
        }
      });
    }

    function conta(S) {
      var id = S.box.dataset.contador, alvo = id && document.getElementById(id);
      if (!alvo) return;
      var k = 0, n = S.nAc;
      if (S.modo === "ionizacao") { k = S.ps.filter(function (p) { return p.tipo === "x"; }).length; n = S.solto || 0; }
      else if (S.modo === "amonia") { k = S.ps.filter(function (p) { return p.tipo === "nh4"; }).length; n = S.solto || 0; }
      else if (S.modo === "dissociacao") { k = S.rede.filter(function (q) { return !q.preso; }).length; n = S.rede.length; }
      else if (S.modo === "precipitado") { k = S.fundo; n = S.solto || 0; }
      else { k = S.ps.filter(function (p) { return p.tipo === "h3o"; }).length; }
      alvo.textContent = n === 0 ? " " : (S.box.dataset.texto || "{k} de {n}").replace("{k}", k).replace("{n}", n);
    }

    function desenha(S) {
      S.ps.forEach(function (p) { p.g.setAttribute("transform", "translate(" + p.x.toFixed(1) + " " + p.y.toFixed(1) + ")"); p.rot.setAttribute("transform", "rotate(" + p.ang.toFixed(1) + ")"); });
    }
    function reinicia(S) { monta(S.box); }

    return {
      inicia: function (box) { monta(box); },
      zera: function (box) { box._vez = (box._vez || 0) + 1; monta(box); },
      roda: function (box) {
        if (!box._S) monta(box);
        if (parado()) { box._vez = (box._vez || 0) + 1; var S0 = box._S; if (!S0.pronto) { for (var n = 0; n < (S0.fim - 2) / 0.02; n++) passo(S0, 0.02, true); } desenha(S0); conta(S0); return; }
        laco(box, function (dt) { passo(box._S, dt / 2); passo(box._S, dt / 2); desenha(box._S); });
      }
    };
  })();

  /* ================= qf-ruptura ================= */
  window.QuarksAnimacoes["qf-ruptura"] = (function () {
    var G = { H: ["url(#gH)", "#8C84B8", "#3F2FA0"], Cl: ["url(#gCl)", "#1E7A3C", "#fff"], O: ["url(#gO)", "#8E2115", "#fff"], C: ["url(#gC)", "#1E1E26", "#fff"] };
    // átomos: [símbolo, x, y, raio, Nox]; ligações: [a, b, ordem, quem fica com os pares (-1: dividem)]
    var MOL = {
      HCl: { w: 480, h: 260, at: [["H", 150, 130, 34, "+1"], ["Cl", 320, 130, 52, "−1"]], lig: [[0, 1, 1, 1]] },
      H2O: { w: 480, h: 260, at: [["O", 240, 110, 48, "−2"], ["H", 120, 190, 32, "+1"], ["H", 360, 190, 32, "+1"]], lig: [[0, 1, 1, 0], [0, 2, 1, 0]] },
      CO2: { w: 480, h: 260, at: [["O", 85, 130, 44, "−2"], ["C", 240, 130, 42, "+4"], ["O", 395, 130, 44, "−2"]], lig: [[1, 0, 2, 1], [1, 2, 2, 1]] },
      Cl2: { w: 480, h: 260, at: [["Cl", 150, 130, 52, "0"], ["Cl", 330, 130, 52, "0"]], lig: [[0, 1, 1, -1]] },
      CH4: { w: 480, h: 260, at: [["C", 240, 130, 42, "−4"], ["H", 240, 35, 28, "+1"], ["H", 240, 225, 28, "+1"], ["H", 120, 130, 28, "+1"], ["H", 360, 130, 28, "+1"]], lig: [[0, 1, 1, 0], [0, 2, 1, 0], [0, 3, 1, 0], [0, 4, 1, 0]] }
    };
    var T1 = 1.4, T2 = 3.4, T3 = 4.2, CICLO = 10;

    function monta(box) {
      var m = MOL[box.dataset.mol || "HCl"];
      var svg = el("svg", { viewBox: "0 0 " + m.w + " " + m.h, width: "100%", height: "100%", "aria-hidden": "true", style: "display:block;overflow:visible" });
      var lig = el("g", {}, svg), ats = el("g", {}, svg), els = el("g", {}, svg), cart = el("g", {}, svg);
      var S = { m: m, e: [], cart: [], t: 0 };
      m.lig.forEach(function (L) {
        var a = m.at[L[0]], b = m.at[L[1]], dx = b[1] - a[1], dy = b[2] - a[2], d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d, px = -uy, py = ux;
        var mx = (a[1] + b[1]) / 2, my = (a[2] + b[2]) / 2;
        el("line", { x1: a[1], y1: a[2], x2: b[1], y2: b[2], stroke: "#C9C0F0", "stroke-width": 6, "stroke-linecap": "round" }, lig);
        for (var k = 0; k < L[2]; k++) {
          var off = (k - (L[2] - 1) / 2) * 30;
          for (var s = -1; s <= 1; s += 2) {
            var x0 = mx + px * (off + s * 9), y0 = my + py * (off + s * 9), dono;
            if (L[3] === -1) dono = s < 0 ? a : b; else dono = m.at[L[3]];
            var outro = dono === a ? b : a, vx = outro[1] - dono[1], vy = outro[2] - dono[2], vd = Math.hypot(vx, vy);
            var x1 = dono[1] + vx / vd * (dono[3] + 12) + px * (off + s * 9) * .9, y1 = dono[2] + vy / vd * (dono[3] + 12) + py * (off + s * 9) * .9;
            var c = el("circle", { cx: x0, cy: y0, r: 7.5, fill: "#FFD10C", stroke: "#8A6A00", "stroke-width": 2 }, els);
            S.e.push({ c: c, x0: x0, y0: y0, x1: x1, y1: y1, f: S.e.length });
          }
        }
      });
      m.at.forEach(function (a) {
        var g = G[a[0]];
        el("circle", { cx: a[1], cy: a[2], r: a[3], fill: g[0], stroke: g[1], "stroke-width": 2 }, ats);
        txt(ats, a[1], a[2] + a[3] * .36, a[0], { "text-anchor": "middle", "font-family": FONTE, "font-weight": 800, "font-size": a[3] * .95, fill: g[2] });
        var y = a[2] - a[3] - 16, cx = a[1];
        var b = el("g", { opacity: 0 }, cart);
        el("rect", { x: cx - 34, y: y - 30, width: 68, height: 38, rx: 19, fill: a[4] === "0" ? "#EFEBFF" : (a[4].charAt(0) === "+" ? "#FFE3DD" : "#DDEBFA"), stroke: a[4] === "0" ? "#6551D1" : (a[4].charAt(0) === "+" ? "#C63C28" : "#1F6FB3"), "stroke-width": 2.5 }, b);
        txt(b, cx, y - 2, a[4], { "text-anchor": "middle", "font-family": FONTE, "font-weight": 800, "font-size": 26, fill: "#292B2C" });
        S.cart.push(b);
      });
      box.innerHTML = ""; box.appendChild(svg); box._S = S;
      return S;
    }
    function suave(k) { return k < 0 ? 0 : k > 1 ? 1 : k * k * (3 - 2 * k); }
    function quadro(S, t) {
      var k = suave((t - T1) / (T2 - T1));
      S.e.forEach(function (e) {
        var tremor = k < 1 ? Math.sin(t * 6 + e.f) * 1.5 * (1 - k) : 0;
        e.c.setAttribute("cx", (e.x0 + (e.x1 - e.x0) * k + tremor).toFixed(1));
        e.c.setAttribute("cy", (e.y0 + (e.y1 - e.y0) * k).toFixed(1));
      });
      var o = suave((t - T2) / (T3 - T2));
      S.cart.forEach(function (b) { b.setAttribute("opacity", o.toFixed(2)); });
    }
    return {
      inicia: function (box) { monta(box); quadro(box._S, 0); },
      zera: function (box) { box._vez = (box._vez || 0) + 1; monta(box); quadro(box._S, 0); },
      roda: function (box) {
        if (!box._S) monta(box);
        if (parado()) { box._vez = (box._vez || 0) + 1; quadro(box._S, T3); return; }
        var S = box._S; S.t = 0;
        laco(box, function (dt) { S.t += dt; if (S.t > CICLO) S.t = 0; quadro(S, S.t); });
      }
    };
  })();

  /* ================= qf-soma ================= */
  window.QuarksAnimacoes["qf-soma"] = (function () {
    function num(s) { return +String(s).replace("−", "-").replace("+", ""); }
    function sinal(v) { return v > 0 ? "+" + v : v < 0 ? "−" + (-v) : "0"; }
    function monta(box) {
      var itens = JSON.parse(box.dataset.itens || "[]"), q = num(box.dataset.q || "0");
      box.innerHTML = "";
      var linha = document.createElement("div"); linha.className = "qf-soma-linha"; box.appendChild(linha);
      var fichas = itens.map(function (it) {
        var f = document.createElement("div"); f.className = "qf-ficha";
        f.innerHTML = "<b>" + it[0] + "</b><span>" + it[1] + "</span>";
        linha.appendChild(f); return { el: f, v: num(it[1]) };
      });
      var tot = document.createElement("div"); tot.className = "qf-total";
      tot.innerHTML = "Σ Nox = <span>0</span>"; box.appendChild(tot);
      box._S = { fichas: fichas, tot: tot, q: q, t: 0 };
      return box._S;
    }
    function quadro(S, t) {
      var n = S.fichas.length, soma = 0, dt = 0.9;
      S.fichas.forEach(function (f, i) {
        var dentro = t > 0.6 + i * dt;
        f.el.classList.toggle("entrou", dentro);
        if (dentro) soma += f.v;
      });
      S.tot.querySelector("span").textContent = sinal(soma) + (t > 0.6 + n * dt ? (soma === S.q ? "  ✓" : "") : "");
      S.tot.classList.toggle("fecha", t > 0.6 + n * dt);
    }
    return {
      inicia: function (box) { monta(box); },
      zera: function (box) { box._vez = (box._vez || 0) + 1; monta(box); },
      roda: function (box) {
        if (!box._S) monta(box);
        var S = box._S;
        if (parado()) { box._vez = (box._vez || 0) + 1; quadro(S, 99); return; }
        var ciclo = 0.6 + S.fichas.length * 0.9 + 4; S.t = 0;
        laco(box, function (dt) { S.t += dt; if (S.t > ciclo) S.t = 0; quadro(S, S.t); });
      }
    };
  })();

  /* ================= qf-escada ================= */
  window.QuarksAnimacoes["qf-escada"] = (function () {
    var NOMES = [["HClO₄", "per", "clór", "ico", "+7"], ["HClO₃", "", "clór", "ico", "+5"], ["HClO₂", "", "clor", "oso", "+3"], ["HClO", "hipo", "clor", "oso", "+1"]];
    var EXTRA = [[300, 62], [408, 170], [300, 278]]; // os oxigênios que saem, um por vez (do último para o primeiro)
    var ETAPA = 2.8;
    function monta(box) {
      var svg = el("svg", { viewBox: "0 0 600 470", width: "100%", height: "100%", "aria-hidden": "true", style: "display:block" });
      var g = el("g", {}, svg), S = { os: [], t: 0 };
      EXTRA.forEach(function (p) { var l = el("line", { x1: 300, y1: 170, x2: p[0], y2: p[1], stroke: "#C9C0F0", "stroke-width": 7, "stroke-linecap": "round" }, g); S.os.push({ l: l }); });
      el("line", { x1: 110, y1: 170, x2: 300, y2: 170, stroke: "#C9C0F0", "stroke-width": 7, "stroke-linecap": "round" }, g);
      EXTRA.forEach(function (p, i) {
        var c = el("g", {}, g);
        el("circle", { cx: p[0], cy: p[1], r: 36, fill: "url(#gO)", stroke: "#8E2115", "stroke-width": 2 }, c);
        txt(c, p[0], p[1] + 12, "O", { "text-anchor": "middle", "font-family": FONTE, "font-weight": 800, "font-size": 34, fill: "#fff" });
        S.os[i].c = c;
      });
      el("circle", { cx: 192, cy: 170, r: 36, fill: "url(#gO)", stroke: "#8E2115", "stroke-width": 2 }, g);
      txt(g, 192, 182, "O", { "text-anchor": "middle", "font-family": FONTE, "font-weight": 800, "font-size": 34, fill: "#fff" });
      el("circle", { cx: 100, cy: 170, r: 26, fill: "url(#gH)", stroke: "#8C84B8", "stroke-width": 2 }, g);
      txt(g, 100, 180, "H", { "text-anchor": "middle", "font-family": FONTE, "font-weight": 800, "font-size": 28, fill: "#3F2FA0" });
      el("circle", { cx: 300, cy: 170, r: 46, fill: "url(#gCl)", stroke: "#1E7A3C", "stroke-width": 2 }, g);
      txt(g, 300, 183, "Cl", { "text-anchor": "middle", "font-family": FONTE, "font-weight": 800, "font-size": 36, fill: "#fff" });
      S.form = txt(svg, 300, 368, "", { "text-anchor": "middle", "font-family": FONTE, "font-weight": 800, "font-size": 44, fill: "#3A2196" });
      S.nome = txt(svg, 300, 418, "", { "text-anchor": "middle", "font-family": FONTE, "font-weight": 700, "font-size": 34, fill: "#292B2C" });
      S.nox = txt(svg, 300, 458, "", { "text-anchor": "middle", "font-family": FONTE, "font-weight": 700, "font-size": 26, fill: "#5E5A70" });
      box.innerHTML = ""; box.appendChild(svg); box._S = S;
      return S;
    }
    function rotulo(S, i) {
      var n = NOMES[i];
      S.form.textContent = n[0];
      while (S.nome.firstChild) S.nome.removeChild(S.nome.firstChild);
      function parte(s, cor) { if (!s) return; var t = el("tspan", cor ? { fill: cor, "font-weight": 800 } : {}, S.nome); t.textContent = s; }
      parte("ácido "); parte(n[1], "#C63C28"); parte(n[2]); parte(n[3], "#6551D1");
      S.nox.textContent = (4 - i) + " oxigênios · Nox do Cl: " + n[4];
    }
    function quadro(S, t) {
      var i = Math.min(3, Math.floor(t / ETAPA)), k = Math.min(1, (t - i * ETAPA) / 0.8);
      rotulo(S, i);
      S.os.forEach(function (o, j) { // j = 0,1,2; o oxigênio j some na etapa 3 - j
        var some = 3 - j, op = i > some ? 0 : i === some ? 1 - k : 1;
        if (i < some) op = 1;
        o.c.setAttribute("opacity", op.toFixed(2)); o.l.setAttribute("opacity", op.toFixed(2));
      });
    }
    return {
      inicia: function (box) { monta(box); quadro(box._S, 0); },
      zera: function (box) { box._vez = (box._vez || 0) + 1; monta(box); quadro(box._S, 0); },
      roda: function (box) {
        if (!box._S) monta(box);
        var S = box._S;
        if (parado()) { box._vez = (box._vez || 0) + 1; quadro(S, 0); return; }
        S.t = 0;
        laco(box, function (dt) { S.t += dt; if (S.t > ETAPA * 4 + 1.5) S.t = 0; quadro(S, S.t); });
      }
    };
  })();

  /* ================= qf-bolhas ================= */
  window.QuarksAnimacoes["qf-bolhas"] = (function () {
    function molecula(pai, tipo) {
      var g = el("g", {}, pai);
      function a(x, y, r, f, s) { el("circle", { cx: x, cy: y, r: r, fill: f, stroke: s, "stroke-width": 1.5 }, g); }
      if (tipo === "h2co3") { a(-15, -12, 9, "url(#gO)", "#8E2115"); a(15, -12, 9, "url(#gO)", "#8E2115"); a(0, 14, 9, "url(#gO)", "#8E2115"); a(-25, -20, 5.5, "url(#gH)", "#8C84B8"); a(25, -20, 5.5, "url(#gH)", "#8C84B8"); a(0, 0, 10, "url(#gC)", "#1E1E26"); }
      else if (tipo === "co2") { a(-17, 0, 9, "url(#gO)", "#8E2115"); a(17, 0, 9, "url(#gO)", "#8E2115"); a(0, 0, 10, "url(#gC)", "#1E1E26"); }
      else { a(-9, 7, 5.5, "url(#gH)", "#8C84B8"); a(9, 7, 5.5, "url(#gH)", "#8C84B8"); a(0, 0, 9, "url(#gO)", "#8E2115"); }
      return g;
    }
    function monta(box) {
      var W = 360, H = 460, svg = el("svg", { viewBox: "0 0 " + W + " " + H, width: "100%", height: "100%", "aria-hidden": "true", style: "display:block" });
      el("path", { d: "M40 60 L60 440 Q62 452 76 452 H284 Q298 452 300 440 L320 60", fill: "#FBFAFF", stroke: "#7F7A99", "stroke-width": 5, "stroke-linejoin": "round" }, svg);
      el("path", { d: "M47 120 L59 436 Q61 446 76 446 H284 Q299 446 301 436 L313 120 Z", fill: "#E9DCC8" }, svg);
      var mol = el("g", {}, svg), bol = el("g", {}, svg);
      var S = { W: W, H: H, rnd: sorte(11), ms: [], bs: [], t: 0, prox: 1.2, mol: mol, bol: bol };
      for (var i = 0; i < 9; i++) S.ms.push(nova(S, "h2co3", 80 + S.rnd() * 200, 160 + S.rnd() * 260));
      box.innerHTML = ""; box.appendChild(svg); box._S = S;
      desenha(S);
      return S;
    }
    function nova(S, tipo, x, y) { return { tipo: tipo, x: x, y: y, vx: (S.rnd() - .5) * 20, vy: (S.rnd() - .5) * 20, g: molecula(S.mol, tipo), ang: S.rnd() * 360 }; }
    function passo(S, dt) {
      S.t += dt;
      if (S.t > S.prox) { // um H2CO3 se desfaz: fica a água, e o CO2 vira bolha
        var cand = S.ms.filter(function (m) { return m.tipo === "h2co3"; });
        if (cand.length) {
          var m = cand[Math.floor(S.rnd() * cand.length)];
          m.g.remove(); m.tipo = "h2o"; m.g = molecula(S.mol, "h2o");
          var b = { x: m.x + 14, y: m.y, r: 16, g: el("g", {}, S.bol) };
          el("circle", { r: 22, fill: "#fff", "fill-opacity": .35, stroke: "#9CC3E6", "stroke-width": 3 }, b.g);
          b.g.appendChild(molecula(S.bol, "co2"));
          S.bs.push(b);
        } else { // recomeça: o gás carbônico volta a se dissolver (o ciclo da garrafa fechada)
          S.ms.forEach(function (m) { m.g.remove(); }); S.ms = [];
          for (var i = 0; i < 9; i++) S.ms.push(nova(S, "h2co3", 80 + S.rnd() * 200, 160 + S.rnd() * 260));
        }
        S.prox = S.t + 1.6;
      }
      S.ms.forEach(function (m) {
        m.vx += (S.rnd() - .5) * 60 * dt; m.vy += (S.rnd() - .5) * 60 * dt;
        var v = Math.hypot(m.vx, m.vy); if (v > 18) { m.vx *= 18 / v; m.vy *= 18 / v; }
        m.x += m.vx * dt; m.y += m.vy * dt; m.ang += 12 * dt;
        if (m.x < 85) { m.x = 85; m.vx = Math.abs(m.vx); } if (m.x > 275) { m.x = 275; m.vx = -Math.abs(m.vx); }
        if (m.y < 150) { m.y = 150; m.vy = Math.abs(m.vy); } if (m.y > 425) { m.y = 425; m.vy = -Math.abs(m.vy); }
      });
      S.bs = S.bs.filter(function (b) {
        b.y -= 55 * dt; b.x += Math.sin(b.y / 18) * .4;
        if (b.y < 30) { b.g.remove(); return false; }
        b.g.setAttribute("opacity", b.y < 120 ? Math.max(0, (b.y - 30) / 90).toFixed(2) : 1);
        return true;
      });
    }
    function desenha(S) {
      S.ms.forEach(function (m) { m.g.setAttribute("transform", "translate(" + m.x.toFixed(1) + " " + m.y.toFixed(1) + ") rotate(" + m.ang.toFixed(1) + ")"); });
      S.bs.forEach(function (b) { b.g.setAttribute("transform", "translate(" + b.x.toFixed(1) + " " + b.y.toFixed(1) + ")"); });
    }
    return {
      inicia: function (box) { monta(box); },
      zera: function (box) { box._vez = (box._vez || 0) + 1; monta(box); },
      roda: function (box) {
        if (!box._S) monta(box);
        if (parado()) { box._vez = (box._vez || 0) + 1; return; }
        laco(box, function (dt) { passo(box._S, dt); desenha(box._S); });
      }
    };
  })();

  document.addEventListener("DOMContentLoaded", function () {
    ["qf-ions", "qf-ruptura", "qf-soma", "qf-escada", "qf-bolhas"].forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
