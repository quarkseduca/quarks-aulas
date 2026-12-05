/* Animações de Óxidos e Reações inorgânicas (Química, PISM I).
   Regra: só se movem na tela aberta (.slide.ativo) e depois que a figura aparece (data-anima-passo);
   com prefers-reduced-motion, cada uma mostra o quadro final, parado.
   Nomes registrados (prefixo q1g-, para não colidir com outros arquivos):
   - q1g-rearranjo (data-reacao): os átomos (ou íons) dos reagentes se soltam, trocam de parceiro e formam os produtos;
     nenhum some nem aparece. Reações: h2o, cao, co2, n2o5, al, caco3, cargas (íons que se juntam na proporção certa),
     tipos (síntese, análise, simples troca e dupla troca com A, B, C e D); data-inverte="1" faz o caminho de volta (espelhado, para a seta continuar apontando para a direita).
   - q1g-aguadecal: o sopro no canudo solta bolhas de CO2 na água de cal, que vai ficando turva (CaCO3).
   - q1g-bolhas (data-modo): garrafa (o CO2 escapa do refrigerante aberto), metais (o zinco solta H2 no ácido; o cobre não),
     marmore (o carbonato efervesce no ácido).
   - q1g-chuva: chaminé e escapamento soltam SO2 e NO2, a nuvem escurece e a chuva ácida mancha a estátua de mármore.
   - q1g-ciclocal: o ciclo da cal (calcário, cal virgem, cal hidratada e de volta ao calcário).
   - q1g-silica: a rede do quartzo, cada Si ligado a 4 O e cada O a 2 Si, vibrando de leve.
   - q1g-prego: o prego de ferro no sulfato de cobre se cobre de cobre e a solução perde o azul.
   - q1g-duplatroca: Ag+ e Cl- se encontram, formam AgCl e o sólido desce; Na+ e NO3- continuam soltos. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var parado = function () { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; };
  function el(nome, at, pai) { var e = document.createElementNS(NS, nome); for (var k in at) e.setAttribute(k, at[k]); if (pai) pai.appendChild(e); return e; }
  function sorte(semente) { var s = semente || 7; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function suave(u) { return u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; }
  function txt(pai, x, y, t, at) {
    var e = el("text", { x: x, y: y, "text-anchor": "middle", "font-family": "Figtree,'Segoe UI',sans-serif", "font-weight": 800, "font-size": 24, fill: "#3F2FA0" }, pai);
    for (var k in (at || {})) e.setAttribute(k, at[k]);
    e.textContent = t; return e;
  }

  /* motor comum: monta, passo(dt) e quadro final; para fora da tela ativa e ao sair dela (zera) */
  function motor(monta, passo, final) {
    return {
      inicia: function (box) { monta(box); },
      zera: function (box) { box._vez = (box._vez || 0) + 1; monta(box); },
      roda: function (box) {
        box._vez = (box._vez || 0) + 1;
        monta(box);
        var S = box._S, vez = box._vez, slide = box.closest(".slide");
        if (parado()) { final(S); return; }
        var antes = null;
        function quadro(agora) {
          if (box._vez !== vez) return;
          if (slide && !slide.classList.contains("ativo")) { antes = null; requestAnimationFrame(quadro); return; }
          if (antes === null) antes = agora;
          var dt = Math.min(0.05, (agora - antes) / 1000); antes = agora;
          passo(S, dt);
          requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      }
    };
  }

  /* ------------------------------------------------------------------ rearranjo */
  var COR = { H: ["#FFFFFF", "#C9C4DC", "#8C84B8"], O: ["#FF8A7A", "#C8301F", "#8E2115"], C: ["#8A8A96", "#2E2E36", "#1E1E24"],
              N: ["#7FA8FF", "#2A5BD0", "#1B3E94"], Na: ["#E3D9FF", "#8C7BEA", "#4B39B3"], Cl: ["#B8F0A8", "#4CA34A", "#2E6B2C"],
              Ca: ["#FFE2B0", "#E09A3A", "#9A5F12"], Al: ["#EEF0F5", "#9AA0B2", "#5E6375"], S: ["#FFF1A0", "#E2BE12", "#8A7000"],
              A: ["#8F7CF0", "#6551D1", "#3F2FA0"], B: ["#FFE580", "#FFD10C", "#8A6A00"], Cc: ["#FFFFFF", "#ECE8FD", "#6551D1"], D: ["#5B44C8", "#3A2196", "#22125E"] };
  var RAIO = { H: 21, O: 32, C: 32, N: 31, Na: 34, Cl: 34, Ca: 36, Al: 33, S: 34, A: 28, B: 28, Cc: 28, D: 28 };
  var ESCURO = { H: 1, Cc: 1, B: 1, Al: 1, Ca: 1, S: 1 };
  /* cada átomo: [cor, x inicial, y inicial, x final, y final, rótulo opcional, raio opcional] */
  var REACOES = {
    h2o: { w: 900, h: 300, setas: [[420, 500, 150]], at: [
      ["O", 250, 150, 690, 95], ["O", 298, 150, 690, 215],
      ["H", 80, 95, 656, 122], ["H", 116, 95, 724, 122], ["H", 80, 205, 656, 242], ["H", 116, 205, 724, 242]],
      txt: [[150, 290, "2 H₂", "ini"], [274, 290, "O₂", "ini"], [690, 290, "2 H₂O", "fim"]] },
    cao: { w: 900, h: 280, setas: [[400, 480, 140]], at: [
      ["Ca", 80, 140, 690, 140], ["O", 146, 140, 624, 140],
      ["O", 300, 150, 756, 140], ["H", 268, 122, 594, 110], ["H", 332, 122, 786, 110]],
      txt: [[113, 230, "CaO", "ini"], [300, 230, "H₂O", "ini"], [690, 230, "Ca(OH)₂", "fim"]] },
    co2: { w: 900, h: 300, setas: [[400, 480, 150]], at: [
      ["O", 60, 150, 680, 96], ["C", 120, 150, 680, 162], ["O", 180, 150, 622, 196],
      ["O", 300, 160, 738, 196], ["H", 268, 132, 594, 222], ["H", 332, 132, 766, 222]],
      txt: [[120, 250, "CO₂", "ini"], [300, 250, "H₂O", "ini"], [680, 280, "H₂CO₃", "fim"]] },
    n2o5: { w: 1000, h: 300, setas: [[440, 520, 150]], at: [
      ["N", 110, 150, 640, 150], ["N", 220, 150, 860, 150],
      ["O", 70, 104, 640, 92], ["O", 70, 196, 590, 180], ["O", 165, 150, 690, 180],
      ["O", 260, 104, 860, 92], ["O", 260, 196, 910, 180],
      ["O", 370, 150, 810, 180], ["H", 340, 122, 560, 208], ["H", 400, 122, 940, 208]],
      txt: [[165, 270, "N₂O₅", "ini"], [370, 270, "H₂O", "ini"], [750, 270, "2 HNO₃", "fim"]] },
    al: { w: 900, h: 300, setas: [[370, 450, 150]], at: [
      ["Al", 60, 80, 620, 85], ["Al", 60, 210, 760, 85], ["Al", 140, 80, 620, 215], ["Al", 140, 210, 760, 215],
      ["O", 250, 60, 556, 85], ["O", 300, 60, 690, 85], ["O", 250, 150, 824, 85],
      ["O", 300, 150, 556, 215], ["O", 250, 240, 690, 215], ["O", 300, 240, 824, 215]],
      txt: [[100, 290, "4 Al", "ini"], [275, 290, "3 O₂", "ini"], [690, 290, "2 Al₂O₃", "fim"]] },
    caco3: { w: 1000, h: 280, setas: [[360, 450, 140]], at: [
      ["Ca", 70, 140, 600, 140], ["C", 210, 140, 850, 140], ["O", 210, 76, 666, 140], ["O", 156, 176, 790, 140], ["O", 264, 176, 910, 140]],
      txt: [[180, 260, "CaCO₃", "ini"], [633, 230, "CaO", "fim"], [850, 230, "CO₂", "fim"]] },
    cargas: { w: 1000, h: 420, setas: [[435, 505, 70], [435, 505, 210], [435, 505, 350]], at: [
      ["Na", 60, 70, 560, 70, "Na⁺", 36], ["Na", 200, 70, 720, 70, "Na⁺", 36], ["O", 340, 70, 640, 70, "O²⁻", 40],
      ["Ca", 80, 210, 600, 210, "Ca²⁺", 40], ["O", 300, 210, 682, 210, "O²⁻", 40],
      ["Al", 44, 350, 624, 350, "Al³⁺", 34], ["Al", 124, 350, 782, 350, "Al³⁺", 34],
      ["O", 206, 350, 545, 350, "O²⁻", 38], ["O", 290, 350, 703, 350, "O²⁻", 38], ["O", 374, 350, 861, 350, "O²⁻", 38]],
      txt: [[950, 82, "Na₂O", "fim", 34], [950, 222, "CaO", "fim", 34], [950, 362, "Al₂O₃", "fim", 34]] },
    tipos: { w: 1200, h: 380, arco: .35, setas: [[180, 270, 80], [770, 860, 80], [210, 290, 270], [840, 910, 270]], at: [
      ["A", 40, 80, 370, 80, "A"], ["B", 120, 80, 426, 80, "B"],
      ["A", 640, 80, 960, 80, "A"], ["B", 696, 80, 1070, 80, "B"],
      ["A", 30, 270, 340, 270, "A"], ["B", 110, 270, 480, 270, "B"], ["Cc", 166, 270, 396, 270, "C"],
      ["A", 620, 270, 960, 270, "A"], ["B", 676, 270, 1136, 270, "B"], ["Cc", 750, 270, 1080, 270, "C"], ["D", 806, 270, 1016, 270, "D"]],
      txt: [[240, 150, "síntese: A + B → AB", "sempre", 24], [850, 150, "análise: AB → A + B", "sempre", 24],
            [260, 340, "simples troca: A + BC → AC + B", "sempre", 24], [880, 340, "dupla troca: AB + CD → AD + CB", "sempre", 24]] }
  };

  function gradientes() {
    if (document.getElementById("q1g-defs")) return;
    var svg = el("svg", { id: "q1g-defs", width: 0, height: 0, "aria-hidden": "true" });
    svg.style.position = "absolute";
    var defs = el("defs", {}, svg);
    Object.keys(COR).forEach(function (k) {
      var g = el("radialGradient", { id: "q1g-" + k, cx: ".35", cy: ".3", r: ".8" }, defs);
      el("stop", { offset: "0", "stop-color": COR[k][0] }, g);
      el("stop", { offset: "1", "stop-color": COR[k][1] }, g);
    });
    document.body.appendChild(svg);
  }

  function montaRe(box) {
    gradientes();
    var R = REACOES[box.dataset.reacao], inv = box.dataset.inverte === "1";
    box.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 " + R.w + " " + R.h, "aria-hidden": "true" });
    svg.style.cssText = "display:block;width:100%;height:100%;overflow:visible";
    var mx = function (x) { return inv ? R.w - x : x; };
    R.setas.forEach(function (s0) {
      var s = inv ? [R.w - s0[1], R.w - s0[0], s0[2]] : s0;
      el("path", { d: "M" + s[0] + " " + s[2] + " H" + (s[1] - 4), stroke: "#6551D1", "stroke-width": 7, "stroke-linecap": "round", fill: "none" }, svg);
      el("path", { d: "M" + (s[1] - 20) + " " + (s[2] - 16) + " L" + s[1] + " " + s[2] + " L" + (s[1] - 20) + " " + (s[2] + 16), stroke: "#6551D1", "stroke-width": 7, "stroke-linecap": "round", "stroke-linejoin": "round", fill: "none" }, svg);
    });
    var textos = (R.txt || []).map(function (t) {
      var quando = t[3];
      if (inv && quando !== "sempre") quando = quando === "ini" ? "fim" : "ini";
      return { e: txt(svg, mx(t[0]), t[1], t[2], { "font-size": t[4] || 28 }), q: quando };
    });
    var camada = el("g", {}, svg);
    var arco = R.arco || 1;
    var lista = R.at.map(function (a, i) {
      var g = el("g", {}, camada), r = a[6] || RAIO[a[0]], rot = a[5] || a[0];
      el("circle", { r: r, fill: "url(#q1g-" + a[0] + ")", stroke: COR[a[0]][2], "stroke-width": 2 }, g);
      var fs = rot.length > 2 ? (r > 33 ? 22 : 18) : (r > 25 ? (rot.length > 1 ? 24 : 28) : 21);
      var t = el("text", { "text-anchor": "middle", y: fs * .36, "font-family": "Figtree,sans-serif", "font-weight": 800, "font-size": fs, fill: ESCURO[a[0]] ? "#3F2FA0" : "#fff" }, g);
      t.textContent = rot;
      var ini = inv ? [mx(a[3]), a[4]] : [a[1], a[2]], fim = inv ? [mx(a[1]), a[2]] : [a[3], a[4]];
      return { g: g, ini: ini, fim: fim, fase: i * 1.37, arco: arco * (i % 2 ? -1 : 1) * (30 + (i % 3) * 14) };
    });
    box.appendChild(svg);
    box._S = { lista: lista, textos: textos, camada: camada, t: 0 };
    desenhaRe(box._S, false);
  }

  function desenhaRe(S, final) {
    var T = 8, t = S.t, c = final ? 5 : t % T, op = 1, u;
    if (c < 2) u = 0; else if (c < 4.2) u = suave((c - 2) / 2.2); else u = 1;
    if (!final && c >= 7) op = c < 7.5 ? 1 - (c - 7) / .5 : 0;
    if (!final && c < .5 && t >= T) op = c / .5;
    S.lista.forEach(function (a) {
      var x = a.ini[0] + (a.fim[0] - a.ini[0]) * u, y = a.ini[1] + (a.fim[1] - a.ini[1]) * u + Math.sin(Math.PI * u) * a.arco;
      if (!final && (u === 0 || u === 1)) { x += 1.5 * Math.sin(t * 5.1 + a.fase); y += 1.5 * Math.cos(t * 4.3 + a.fase * 1.7); }
      a.g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")");
    });
    S.camada.setAttribute("opacity", op.toFixed(2));
    S.textos.forEach(function (x) {
      var o = x.q === "sempre" ? 1 : (x.q === "ini" ? 1 - u : u) * op;
      x.e.setAttribute("opacity", Math.max(0, o).toFixed(2));
    });
  }

  window.QuarksAnimacoes["q1g-rearranjo"] = motor(montaRe, function (S, dt) { S.t += dt; desenhaRe(S, false); }, function (S) { desenhaRe(S, true); });

  /* ------------------------------------------------------------------ copo (usado por várias) */
  function copo(svg, x, y, w, h, corLiq, nivel) {
    var liq = el("path", { d: "M" + (x + 6) + " " + (y + h * (1 - nivel)) + " H" + (x + w - 6) + " V" + (y + h - 26) + " q0 20 -20 20 H" + (x + 26) + " q-20 0 -20 -20 Z", fill: corLiq }, svg);
    el("path", { d: "M" + x + " " + y + " V" + (y + h - 24) + " q0 24 24 24 H" + (x + w - 24) + " q24 0 24 -24 V" + y, fill: "none", stroke: "#7F7A99", "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, svg);
    return liq;
  }
  function bolha(pai, x, y, r) { return el("circle", { cx: 0, cy: 0, r: r, fill: "rgba(255,255,255,.75)", stroke: "#7FA0D8", "stroke-width": 2, transform: "translate(" + x + " " + y + ")" }, pai); }

  /* ------------------------------------------------------------------ água de cal */
  function montaCal(box) {
    var W = 560, H = 460, rnd = sorte(5);
    box.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, "aria-hidden": "true" });
    svg.style.cssText = "display:block;width:100%;height:100%";
    var x0 = 150, y0 = 120, w = 260, h = 300, sup = y0 + 60;
    copo(svg, x0, y0, w, h, "#E6F1FB", (h - 60) / h);
    var turvo = el("path", { d: "M" + (x0 + 6) + " " + sup + " H" + (x0 + w - 6) + " V" + (y0 + h - 26) + " q0 20 -20 20 H" + (x0 + 26) + " q-20 0 -20 -20 Z", fill: "#FFFFFF", opacity: 0 }, svg);
    var graos = el("g", {}, svg), camB = el("g", {}, svg);
    el("path", { d: "M300 30 V385", stroke: "#B9B0E6", "stroke-width": 16, "stroke-linecap": "round" }, svg);
    el("path", { d: "M300 30 V385", stroke: "#F4F2FD", "stroke-width": 8, "stroke-linecap": "round" }, svg);
    txt(svg, 380, 46, "sopro: CO₂", { "font-size": 24, "text-anchor": "start" });
    txt(svg, 280, 450, "Ca(OH)₂ (aq)  →  CaCO₃ turva", { "font-size": 22 });
    box.appendChild(svg);
    box._S = { rnd: rnd, t: 0, turvo: turvo, graos: graos, camB: camB, bolhas: [], esp: 0, sup: sup, n: 0 };
  }
  function passoCal(S, dt) {
    S.t += dt; S.esp -= dt;
    if (S.esp <= 0) { S.bolhas.push({ e: bolha(S.camB, 300, 380, 6 + S.rnd() * 5), x: 300, y: 380, f: S.rnd() * 6 }); S.esp = .35 + S.rnd() * .3; }
    S.bolhas = S.bolhas.filter(function (b) {
      b.y -= 60 * dt; b.x = 300 + Math.sin(S.t * 3 + b.f) * 10 + (380 - b.y) * .08 * Math.sin(b.f);
      b.e.setAttribute("transform", "translate(" + b.x.toFixed(1) + " " + b.y.toFixed(1) + ")");
      if (b.y < S.sup + 4) { b.e.remove(); return false; }
      return true;
    });
    var k = Math.min(1, S.t / 12);
    S.turvo.setAttribute("opacity", (k * .62).toFixed(2));
    if (S.n < 60 && S.rnd() < dt * 6) {
      S.n++;
      el("circle", { cx: 165 + S.rnd() * 230, cy: S.sup + 10 + S.rnd() * 220, r: 2.5 + S.rnd() * 2.5, fill: "#FFFFFF", stroke: "#CFC8EE", "stroke-width": 1 }, S.graos);
    }
    if (S.t > 16) { S.t = 0; S.n = 0; S.graos.innerHTML = ""; }
  }
  function finalCal(S) { S.turvo.setAttribute("opacity", .55); for (var i = 0; i < 40; i++) el("circle", { cx: 165 + S.rnd() * 230, cy: S.sup + 10 + S.rnd() * 220, r: 3.5, fill: "#fff", stroke: "#CFC8EE" }, S.graos); bolha(S.camB, 300, 300, 9); bolha(S.camB, 306, 240, 8); }
  window.QuarksAnimacoes["q1g-aguadecal"] = motor(montaCal, passoCal, finalCal);

  /* ------------------------------------------------------------------ bolhas */
  function montaBolhas(box) {
    var modo = box.dataset.modo || "garrafa", rnd = sorte(11);
    box.innerHTML = "";
    var W = modo === "metais" ? 700 : 460, H = 460;
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, "aria-hidden": "true" });
    svg.style.cssText = "display:block;width:100%;height:100%";
    var S = { modo: modo, rnd: rnd, t: 0, bolhas: [], fontes: [], esp: 0, cam: null, W: W };
    if (modo === "garrafa") {
      el("path", { d: "M200 40 h60 v60 q0 30 40 70 q20 20 20 50 v190 q0 24 -24 24 h-132 q-24 0 -24 -24 v-190 q0 -30 20 -50 q40 -40 40 -70 z", fill: "#F3E3C9", stroke: "#9A7B4F", "stroke-width": 5 }, svg);
      el("path", { d: "M146 230 h168 v180 q0 18 -18 18 h-132 q-18 0 -18 -18 z", fill: "#C78A3E", opacity: .55 }, svg);
      S.fontes = [[160, 300], [170, 410], [230, 380], [280, 400], [300, 320]]; S.topo = 236; S.escapa = true;
      txt(svg, 230, 30, "H₂CO₃ → H₂O + CO₂", { "font-size": 24 });
    } else if (modo === "marmore") {
      copo(svg, 100, 120, 260, 300, "#E6F1FB", .8);
      el("path", { d: "M170 412 l20 -40 l70 -10 l40 30 l-6 22 z", fill: "#F1EEF6", stroke: "#9A95AD", "stroke-width": 4 }, svg);
      S.fontes = [[200, 380], [230, 372], [260, 368], [285, 385], [215, 400]]; S.topo = 182;
      txt(svg, 230, 455, "CaCO₃ + ácido → CO₂ ↑", { "font-size": 24 });
    } else {
      copo(svg, 60, 120, 240, 300, "#E6F1FB", .8);
      copo(svg, 400, 120, 240, 300, "#E6F1FB", .8);
      el("rect", { x: 160, y: 60, width: 40, height: 330, rx: 6, fill: "#B9C0CC", stroke: "#5E6375", "stroke-width": 4 }, svg);
      el("rect", { x: 500, y: 60, width: 40, height: 330, rx: 6, fill: "#D98A55", stroke: "#8A4A22", "stroke-width": 4 }, svg);
      txt(svg, 180, 455, "Zn em HCl: H₂ ↑", { "font-size": 26 });
      txt(svg, 520, 455, "Cu em HCl: nada", { "font-size": 26 });
      S.fontes = [[166, 380], [196, 360], [166, 320], [198, 290], [168, 250], [196, 220]]; S.topo = 182;
    }
    S.cam = el("g", {}, svg);
    box.innerHTML = ""; box.appendChild(svg); box._S = S;
  }
  function passoBolhas(S, dt) {
    S.t += dt; S.esp -= dt;
    if (S.esp <= 0) {
      var f = S.fontes[Math.floor(S.rnd() * S.fontes.length)];
      S.bolhas.push({ e: bolha(S.cam, f[0], f[1], 4 + S.rnd() * 5), x0: f[0], x: f[0], y: f[1], f: S.rnd() * 6, v: 55 + S.rnd() * 30, fora: false });
      S.esp = S.modo === "garrafa" ? .18 : .16;
    }
    S.bolhas = S.bolhas.filter(function (b) {
      b.y -= b.v * dt; b.x = b.x0 + Math.sin(S.t * 2.6 + b.f) * 5;
      if (b.y < S.topo) {
        if (!S.escapa) { b.e.remove(); return false; }
        if (!b.fora) { b.fora = true; b.e.setAttribute("fill", "#C9C4DC"); b.e.setAttribute("stroke", "#6551D1"); }
        b.e.setAttribute("opacity", Math.max(0, (b.y - 40) / 190).toFixed(2));
        if (b.y < 40) { b.e.remove(); return false; }
      }
      b.e.setAttribute("transform", "translate(" + b.x.toFixed(1) + " " + b.y.toFixed(1) + ")");
      return true;
    });
  }
  function finalBolhas(S) { S.fontes.forEach(function (f, i) { bolha(S.cam, f[0], f[1] - 30 - i * 12, 7); }); }
  window.QuarksAnimacoes["q1g-bolhas"] = motor(montaBolhas, passoBolhas, finalBolhas);

  /* ------------------------------------------------------------------ chuva ácida */
  function molecula(pai, tipo) {
    var g = el("g", {}, pai);
    var cor = tipo === "no2" ? "#3D6FD6" : "#F2C400", borda = tipo === "no2" ? "#1B3E94" : "#8A6A00";
    el("circle", { cx: -12, cy: 7, r: 7.5, fill: "#E5533D", stroke: "#8E2115", "stroke-width": 1.5 }, g);
    el("circle", { cx: 12, cy: 7, r: 7.5, fill: "#E5533D", stroke: "#8E2115", "stroke-width": 1.5 }, g);
    el("circle", { cx: 0, cy: -2, r: 10, fill: cor, stroke: borda, "stroke-width": 1.5 }, g);
    return g;
  }
  function montaChuva(box) {
    var W = 820, H = 460, rnd = sorte(13);
    box.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, "aria-hidden": "true" });
    svg.style.cssText = "display:block;width:100%;height:100%";
    var chao = H - 50;
    el("rect", { x: 0, y: 0, width: W, height: H, rx: 24, fill: "#F4F2FD" }, svg);
    el("rect", { x: 0, y: chao, width: W, height: H - chao, fill: "#D9EFD3" }, svg);
    var fx = 50;
    el("rect", { x: fx, y: chao - 110, width: 150, height: 110, rx: 8, fill: "#B9B0E6", stroke: "#7F7A99", "stroke-width": 3 }, svg);
    el("rect", { x: fx + 104, y: chao - 230, width: 34, height: 125, fill: "#9A91CC", stroke: "#7F7A99", "stroke-width": 3 }, svg);
    for (var j = 0; j < 3; j++) el("rect", { x: fx + 18 + j * 30, y: chao - 70, width: 18, height: 26, rx: 3, fill: "#FFE680" }, svg);
    var cx = 270;
    el("path", { d: "M" + cx + " " + (chao - 14) + " v-26 q0-10 10-10 h26 l18-22 h56 l20 22 h18 q10 0 10 10 v26 z", fill: "#8C7BEA", stroke: "#4B39B3", "stroke-width": 3 }, svg);
    el("circle", { cx: cx + 30, cy: chao - 12, r: 13, fill: "#292B2C" }, svg);
    el("circle", { cx: cx + 118, cy: chao - 12, r: 13, fill: "#292B2C" }, svg);
    var ex = W - 160;
    el("rect", { x: ex - 10, y: chao - 40, width: 120, height: 40, rx: 4, fill: "#E9E6F2", stroke: "#9A95AD", "stroke-width": 3 }, svg);
    el("circle", { cx: ex + 50, cy: chao - 150, r: 24, fill: "#F6F4FB", stroke: "#9A95AD", "stroke-width": 3 }, svg);
    el("path", { d: "M" + (ex + 18) + " " + (chao - 40) + " l8 -86 q24 -12 48 0 l8 86 z", fill: "#F6F4FB", stroke: "#9A95AD", "stroke-width": 3 }, svg);
    var manchas = el("g", {}, svg), lista = [];
    [[ex + 40, chao - 154, 6], [ex + 60, chao - 140, 5], [ex + 34, chao - 100, 7], [ex + 64, chao - 80, 6], [ex + 44, chao - 62, 5], [ex + 58, chao - 112, 4]].forEach(function (m) {
      lista.push(el("circle", { cx: m[0], cy: m[1], r: m[2], fill: "#9A95AD", opacity: 0 }, manchas));
    });
    var nuvem = el("g", {}, svg), nx = W - 290, ny = 90, corNuvem = [];
    [[nx, ny, 50], [nx + 60, ny - 22, 58], [nx + 125, ny, 50], [nx + 60, ny + 18, 52], [nx + 175, ny + 10, 36], [nx - 40, ny + 12, 34]].forEach(function (c) {
      corNuvem.push(el("circle", { cx: c[0], cy: c[1], r: c[2], fill: "#FFFFFF", stroke: "#C9C1F2", "stroke-width": 2 }, nuvem));
    });
    txt(svg, fx + 121, chao - 246, "SO₂", { "font-size": 22, fill: "#8A6A00" });
    txt(svg, cx + 60, chao - 86, "NO₂", { "font-size": 22, fill: "#1B3E94" });
    box._S = { W: W, H: H, chao: chao, rnd: rnd, t: 0, mols: [], gotas: [], manchas: lista, nuvem: corNuvem, carga: 0,
      fontes: [{ x: fx + 121, y: chao - 236, tipo: "so2" }, { x: cx - 4, y: chao - 22, tipo: "no2" }], nx: nx + 60, ny: ny, ex: ex,
      camadaM: el("g", {}, svg), camadaG: el("g", {}, svg), espera: 0, esperaG: 0 };
    box.appendChild(svg);
  }
  function passoChuva(S, dt) {
    S.t += dt;
    var rnd = S.rnd;
    S.espera -= dt;
    if (S.espera <= 0 && S.mols.length < 14) {
      var f = S.fontes[rnd() < .6 ? 0 : 1];
      S.mols.push({ g: molecula(S.camadaM, f.tipo), x0: f.x, y0: f.y, k: 0, fase: rnd() * 6.3, dur: 5 + rnd() * 2, ax: S.nx - 70 + rnd() * 140 });
      S.espera = .7 + rnd() * .5;
    }
    S.mols = S.mols.filter(function (m) {
      m.k += dt / m.dur;
      var k = Math.min(1, m.k), x = m.x0 + (m.ax - m.x0) * k + Math.sin(S.t * 2 + m.fase) * 10, y = m.y0 + (S.ny + 10 - m.y0) * (1 - Math.pow(1 - k, 1.6));
      m.g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + (Math.sin(S.t * 3 + m.fase) * 20).toFixed(1) + ")");
      m.g.setAttribute("opacity", (k > .9 ? (1 - k) * 10 : 1).toFixed(2));
      if (k >= 1) { m.g.remove(); S.carga = Math.min(1, S.carga + .08); return false; }
      return true;
    });
    var tom = Math.round(255 - S.carga * 70);
    S.nuvem.forEach(function (c) { c.setAttribute("fill", "rgb(" + tom + "," + tom + "," + Math.min(255, tom + 14) + ")"); });
    S.esperaG -= dt;
    if (S.carga > .25 && S.esperaG <= 0) {
      var gota = el("path", { d: "M0 -12 q7 10 7 15 a7 7 0 0 1 -14 0 q0 -5 7 -15 z", fill: "#7FB2E8", stroke: "#2E6FB3", "stroke-width": 1.5 }, S.camadaG);
      S.gotas.push({ g: gota, x: S.nx - 90 + rnd() * 210, y: S.ny + 60, v: 230 + rnd() * 60 });
      S.esperaG = .16 + rnd() * .12;
    }
    S.gotas = S.gotas.filter(function (d) {
      d.y += d.v * dt;
      d.g.setAttribute("transform", "translate(" + d.x.toFixed(1) + " " + d.y.toFixed(1) + ")");
      var noAlvo = d.x > S.ex + 10 && d.x < S.ex + 92 && d.y > S.chao - 170;
      if (d.y > S.chao - 4 || noAlvo) {
        if (noAlvo) { var m = S.manchas[Math.floor(rnd() * S.manchas.length)]; m.setAttribute("opacity", Math.min(.85, +m.getAttribute("opacity") + .06).toFixed(2)); }
        d.g.remove(); return false;
      }
      return true;
    });
    if (S.t > 40) { S.t = 0; S.carga = 0; S.manchas.forEach(function (m) { m.setAttribute("opacity", 0); }); }
  }
  function finalChuva(S) {
    S.nuvem.forEach(function (c) { c.setAttribute("fill", "rgb(199,199,213)"); });
    S.manchas.forEach(function (m) { m.setAttribute("opacity", .7); });
    S.fontes.forEach(function (f) { for (var k = 1; k <= 3; k++) { var g = molecula(S.camadaM, f.tipo); g.setAttribute("transform", "translate(" + (f.x + (S.nx - f.x) * k / 4) + " " + (f.y + (S.ny - f.y) * k / 4) + ")"); } });
    for (var k = 0; k < 8; k++) { var g = el("path", { d: "M0 -12 q7 10 7 15 a7 7 0 0 1 -14 0 q0 -5 7 -15 z", fill: "#7FB2E8", stroke: "#2E6FB3", "stroke-width": 1.5 }, S.camadaG); g.setAttribute("transform", "translate(" + (S.nx - 80 + k * 26) + " " + (S.ny + 90 + (k % 3) * 70) + ")"); }
  }
  window.QuarksAnimacoes["q1g-chuva"] = motor(montaChuva, passoChuva, finalChuva);

  /* ------------------------------------------------------------------ ciclo da cal */
  function montaCiclo(box) {
    var W = 780, H = 500;
    box.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, "aria-hidden": "true" });
    svg.style.cssText = "display:block;width:100%;height:100%";
    var P = [[390, 80], [650, 400], [130, 400]];
    var nomes = [["CaCO₃", "calcário"], ["CaO", "cal virgem"], ["Ca(OH)₂", "cal hidratada"]];
    var rot = [["calor", "sai CO₂"], ["+ água", ""], ["+ CO₂ do ar", "(endurece)"]];
    var arcos = [], nos = [];
    for (var i = 0; i < 3; i++) {
      var a = P[i], b = P[(i + 1) % 3], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
      var cxp = mx + (mx - 390) * .35, cyp = my + (my - 290) * .35;
      var d = "M" + a[0] + " " + a[1] + " Q" + cxp + " " + cyp + " " + b[0] + " " + b[1];
      arcos.push({ p: el("path", { d: d, fill: "none", stroke: "#C9C0F0", "stroke-width": 8, "stroke-linecap": "round" }, svg), a: a, b: b, c: [cxp, cyp] });
      var lx = mx + (mx - 390) * .62, ly = my + (my - 290) * .62;
      txt(svg, lx, ly, rot[i][0], { "font-size": 26 });
      if (rot[i][1]) txt(svg, lx, ly + 30, rot[i][1], { "font-size": 22, fill: "#5E5A70", "font-weight": 700 });
    }
    for (i = 0; i < 3; i++) {
      var g = el("g", { transform: "translate(" + P[i][0] + " " + P[i][1] + ")" }, svg);
      el("rect", { x: -100, y: -48, width: 200, height: 96, rx: 30, fill: "#fff", stroke: "#6551D1", "stroke-width": 4 }, g);
      txt(g, 0, -6, nomes[i][0], { "font-size": 32 });
      txt(g, 0, 28, nomes[i][1], { "font-size": 22, fill: "#5E5A70", "font-weight": 700 });
      nos.push(g);
    }
    var ponto = el("circle", { r: 14, fill: "#FFD10C", stroke: "#292B2C", "stroke-width": 3 }, svg);
    box.appendChild(svg);
    box._S = { t: 0, arcos: arcos, ponto: ponto, nos: nos };
    passoCiclo(box._S, 0);
  }
  function passoCiclo(S, dt) {
    S.t += dt;
    var T = 3.4, k = Math.floor(S.t / T) % 3, u = suave(Math.min(1, (S.t % T) / 2.6)), A = S.arcos[k];
    var x = (1 - u) * (1 - u) * A.a[0] + 2 * (1 - u) * u * A.c[0] + u * u * A.b[0];
    var y = (1 - u) * (1 - u) * A.a[1] + 2 * (1 - u) * u * A.c[1] + u * u * A.b[1];
    S.ponto.setAttribute("cx", x.toFixed(1)); S.ponto.setAttribute("cy", y.toFixed(1));
    S.arcos.forEach(function (a, i) { a.p.setAttribute("stroke", i === k ? "#6551D1" : "#C9C0F0"); });
  }
  function finalCiclo(S) { S.arcos.forEach(function (a) { a.p.setAttribute("stroke", "#6551D1"); }); S.ponto.setAttribute("cx", S.arcos[0].a[0]); S.ponto.setAttribute("cy", S.arcos[0].a[1] + 64); }
  window.QuarksAnimacoes["q1g-ciclocal"] = motor(montaCiclo, passoCiclo, finalCiclo);

  /* ------------------------------------------------------------------ sílica */
  function montaSilica(box) {
    var W = 560, H = 420, passo = 120;
    box.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, "aria-hidden": "true" });
    svg.style.cssText = "display:block;width:100%;height:100%";
    var lig = el("g", {}, svg), cam = el("g", {}, svg), at = [], liga = [];
    var si = {};
    for (var i = 0; i < 5; i++) for (var j = 0; j < 4; j++) {
      var a = { x: 40 + i * passo, y: 30 + j * passo, si: true, f: i * 1.7 + j * 2.3 }; si[i + "," + j] = a; at.push(a);
    }
    function oxi(a, b) {
      var o = { x: (a.x + b.x) / 2 + 10, y: (a.y + b.y) / 2 - 10, si: false, f: a.f + b.f };
      at.push(o); liga.push([a, o]); liga.push([o, b]);
    }
    for (i = 0; i < 5; i++) for (j = 0; j < 4; j++) {
      if (i < 4) oxi(si[i + "," + j], si[(i + 1) + "," + j]);
      if (j < 3) oxi(si[i + "," + j], si[i + "," + (j + 1)]);
    }
    liga.forEach(function (l) { l.e = el("line", { stroke: "#9A95AD", "stroke-width": 5 }, lig); });
    at.forEach(function (a) {
      a.g = el("g", {}, cam);
      el("circle", { r: a.si ? 22 : 15, fill: a.si ? "#C9B79C" : "#E5533D", stroke: a.si ? "#7D6A4F" : "#8E2115", "stroke-width": 2 }, a.g);
      if (a.si) txt(a.g, 0, 7, "Si", { "font-size": 18, fill: "#3B2F1F" });
      a.px = a.x; a.py = a.y;
    });
    box.appendChild(svg);
    box._S = { t: 0, at: at, liga: liga };
    passoSilica(box._S, 0);
  }
  function passoSilica(S, dt) {
    S.t += dt;
    S.at.forEach(function (a) {
      a.px = a.x + 1.6 * Math.sin(S.t * 2.1 + a.f); a.py = a.y + 1.6 * Math.cos(S.t * 1.7 + a.f * 1.3);
      a.g.setAttribute("transform", "translate(" + a.px.toFixed(1) + " " + a.py.toFixed(1) + ")");
    });
    S.liga.forEach(function (l) { l.e.setAttribute("x1", l[0].px); l.e.setAttribute("y1", l[0].py); l.e.setAttribute("x2", l[1].px); l.e.setAttribute("y2", l[1].py); });
  }
  window.QuarksAnimacoes["q1g-silica"] = motor(montaSilica, passoSilica, function () {});

  /* ------------------------------------------------------------------ prego no sulfato de cobre */
  function montaPrego(box) {
    var W = 520, H = 470, rnd = sorte(3);
    box.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, "aria-hidden": "true" });
    svg.style.cssText = "display:block;width:100%;height:100%";
    var azul = copo(svg, 130, 130, 260, 300, "#3D7FD6", .8);
    azul.setAttribute("opacity", .55);
    el("rect", { x: 200, y: 30, width: 120, height: 22, rx: 8, fill: "#8A8F9E", stroke: "#4A4E5A", "stroke-width": 3 }, svg);
    el("path", { d: "M246 52 h28 v330 l-14 30 l-14 -30 z", fill: "#A9AEBB", stroke: "#4A4E5A", "stroke-width": 3 }, svg);
    var cobre = el("path", { d: "M244 196 h32 v186 l-16 32 l-16 -32 z", fill: "#C0602F", opacity: 0 }, svg);
    var graos = el("g", {}, svg);
    txt(svg, 260, 462, "Fe + CuSO₄ → FeSO₄ + Cu", { "font-size": 24 });
    box.appendChild(svg);
    box._S = { t: 0, rnd: rnd, azul: azul, cobre: cobre, graos: graos, n: 0 };
  }
  function passoPrego(S, dt) {
    S.t += dt;
    var k = Math.min(1, S.t / 12);
    S.azul.setAttribute("opacity", (.55 - .38 * k).toFixed(2));
    S.cobre.setAttribute("opacity", (.9 * k).toFixed(2));
    if (S.n < 40 && S.rnd() < dt * 4) { S.n++; el("circle", { cx: 242 + S.rnd() * 36, cy: 200 + S.rnd() * 190, r: 2.5 + S.rnd() * 2, fill: "#A84A1F" }, S.graos); }
    if (S.t > 16) { S.t = 0; S.n = 0; S.graos.innerHTML = ""; }
  }
  function finalPrego(S) { S.azul.setAttribute("opacity", .17); S.cobre.setAttribute("opacity", .9); }
  window.QuarksAnimacoes["q1g-prego"] = motor(montaPrego, passoPrego, finalPrego);

  /* ------------------------------------------------------------------ dupla troca com precipitado */
  function montaDupla(box) {
    var W = 620, H = 470, rnd = sorte(17);
    box.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, "aria-hidden": "true" });
    svg.style.cssText = "display:block;width:100%;height:100%";
    copo(svg, 90, 60, 440, 370, "#EEF4FC", .9);
    var cam = el("g", {}, svg), ions = [], vagas = [];
    for (var v = 0; v < 16; v++) vagas.push([150 + (v % 4) * 107 + (rnd() - .5) * 30, 140 + Math.floor(v / 4) * 64 + (rnd() - .5) * 20]);
    for (var v2 = 15; v2 > 0; v2--) { var j = Math.floor(rnd() * (v2 + 1)), tmp = vagas[v2]; vagas[v2] = vagas[j]; vagas[j] = tmp; }
    var tipos = [["Na⁺", "#8C7BEA", "#fff", 22], ["NO₃⁻", "#2A5BD0", "#fff", 24], ["Ag⁺", "#C9CCD6", "#3F2FA0", 22], ["Cl⁻", "#4CA34A", "#fff", 22]];
    for (var i = 0; i < 4; i++) tipos.forEach(function (tp, k) {
      var g = el("g", {}, cam);
      el("circle", { r: tp[3], fill: tp[1], stroke: "#3F2FA0", "stroke-width": 1.5 }, g);
      txt(g, 0, 6, tp[0], { "font-size": 15, fill: tp[2] });
      var vg = vagas[ions.length]; ions.push({ g: g, k: k, par: i, bx: vg[0], by: vg[1], f: rnd() * 6.3, v: .5 + rnd() * .5 });
    });
    var rotulo = txt(svg, 310, 462, "Ag⁺ + Cl⁻ → AgCl (s)", { "font-size": 24, opacity: 0 });
    box.appendChild(svg);
    box._S = { t: 0, ions: ions, rotulo: rotulo };
    passoDupla(box._S, 0);
  }
  function posDupla(a, t, final) {
    var x = a.bx + 24 * Math.sin(t * a.v + a.f), y = a.by + 16 * Math.cos(t * a.v * .8 + a.f * 1.3);
    if (a.k < 2) return [x, y];
    var t0 = 2 + a.par * 1.6, u1 = final ? 1 : Math.max(0, Math.min(1, (t - t0) / 1.4)), u2 = final ? 1 : Math.max(0, Math.min(1, (t - t0 - 1.4) / 1.6));
    var mx = 160 + a.par * 100, my = 200, lado = a.k === 2 ? -22 : 22;
    var px = mx + lado, py = my, fx = 250 + a.par * 46 + (a.k === 2 ? -21 : 21) * .0, fy = 400 - (a.k === 2 ? 0 : 0);
    if (u2 > 0) { fx = 190 + a.par * 90 + lado; return [px + (fx - px) * suave(u2), py + (fy - py) * suave(u2)]; }
    return [x + (px - x) * suave(u1), y + (py - y) * suave(u1)];
  }
  function passoDupla(S, dt) {
    S.t += dt;
    var T = 14, t = S.t % T;
    S.ions.forEach(function (a) { var p = posDupla(a, t, false); a.g.setAttribute("transform", "translate(" + p[0].toFixed(1) + " " + p[1].toFixed(1) + ")"); });
    S.rotulo.setAttribute("opacity", t > 6 ? 1 : 0);
  }
  function finalDupla(S) { S.ions.forEach(function (a) { var p = posDupla(a, 0, true); a.g.setAttribute("transform", "translate(" + p[0] + " " + p[1] + ")"); }); S.rotulo.setAttribute("opacity", 1); }
  window.QuarksAnimacoes["q1g-duplatroca"] = motor(montaDupla, passoDupla, finalDupla);

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-anima^='q1g-']").forEach(function (b) {
      var a = window.QuarksAnimacoes[b.dataset.anima];
      if (a) a.inicia(b);
    });
  });
})();
