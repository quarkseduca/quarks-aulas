/* Animações das partes de Fluidos (Física, PISM II): densidade, pressão, Stevin, Pascal, empuxo e hidrodinâmica.
   Todas as animações deste arquivo começam por "flu-". Só rodam na tela aberta, depois do clique que mostra a figura,
   e mostram a figura parada quando o sistema pede menos movimento (prefers-reduced-motion). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FONTE = "font-family:Figtree,'Segoe UI',sans-serif";
  var D = "#0F8B8D", DF = "#0B6B6D", ROXO = "#6551D1", RT = "#3F2FA0", AM = "#FFD10C", CAR = "#292B2C", CINZA = "#5E5A70", LIN = "#DCD6F3";
  var FERRO = "#5E5A70", ALU = "#B9B4CC";

  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) {
    var t = el("text", Object.assign({ x: x, y: y, "font-weight": 800, "font-size": 28 }, at || {}), pai);
    t.textContent = s;
    return t;
  }
  function reduz() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function fmt(n, casas) { return n.toFixed(casas || 0).replace(".", ","); }
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
  function svgBase(box, w, h) {
    box.innerHTML = "";
    return el("svg", { viewBox: "0 0 " + w + " " + h, width: "100%", height: "100%", style: "display:block;overflow:visible;" + FONTE }, box);
  }
  /* Laço padrão: desenha(estado, t) com t em segundos de tela; com PAUSA > 0, recomeça depois de parar no fim.
     Com idaVolta, t vai de 0 a DUR, espera PAUSA e volta. */
  function anima(monta, desenha, DUR, PAUSA, idaVolta) {
    return {
      roda: function (box, direto) {
        var e = box._estado = monta(box);
        if (direto || reduz()) { desenha(e, DUR); return; }
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var t = (agora - t0) / 1000, ciclo = idaVolta ? 2 * (DUR + PAUSA) : DUR + PAUSA;
          if (PAUSA && t > ciclo) { t0 = agora; t = 0; }
          var u = t;
          if (idaVolta) u = t < DUR + PAUSA ? Math.min(DUR, t) : Math.max(0, DUR - (t - DUR - PAUSA));
          desenha(e, Math.min(DUR, u), t);
          if (PAUSA || t < DUR) requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); },
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 0, 0); }
    };
  }

  /* ---------- flu-massa-por-volume: dois blocos maciços de mesmo volume, divididos em cubinhos de 1 cm³, um de ferro e um de alumínio.
     Os cubinhos se acendem um a um e o contador soma a massa: o ferro junta 7,9 g por cubinho, o alumínio 2,7 g (tabela da apostila).
     As "partículas" de cada cubinho vibram de leve: é a massa que cabe em cada pedaço de volume. */
  window.QuarksAnimacoes["flu-massa-por-volume"] = (function () {
    var N = 3, L = 92, MAT = [
      { nome: "ferro", cor: FERRO, pontos: 9, dens: 7.9, x: 40 },
      { nome: "alumínio", cor: "#9C93C4", pontos: 3, dens: 2.7, x: 470 }
    ];
    function monta(box) {
      var svg = svgBase(box, 860, 520), e = { blocos: [] };
      MAT.forEach(function (m) {
        var g = el("g", {}, svg), b = { cel: [], pts: [], m: m };
        txt(g, m.x + N * L / 2, 40, m.nome, { "text-anchor": "middle", fill: m.nome === "ferro" ? CAR : RT, "font-size": 32 });
        for (var i = 0; i < N; i++) for (var j = 0; j < N; j++) {
          var x = m.x + j * L, y = 70 + i * L;
          var c = el("rect", { x: x, y: y, width: L, height: L, fill: "#fff", stroke: LIN, "stroke-width": 3 }, g);
          b.cel.push(c);
          var grupo = el("g", {}, g), lista = [];
          for (var k = 0; k < m.pontos; k++) {
            var px = x + 18 + (k % 3) * 28, py = m.pontos === 3 ? y + L / 2 : y + 18 + Math.floor(k / 3) * 28;
            lista.push(el("circle", { cx: px, cy: py, r: 9, fill: m.cor, opacity: 0 }, grupo));
          }
          b.pts.push(lista);
        }
        el("rect", { x: m.x, y: 70, width: N * L, height: N * L, fill: "none", stroke: CAR, "stroke-width": 4, rx: 6 }, g);
        b.massa = txt(g, m.x + N * L / 2, 400, "", { "text-anchor": "middle", fill: CAR, "font-size": 30, style: "font-variant-numeric:tabular-nums" });
        b.por = txt(g, m.x + N * L / 2, 446, m.nome === "ferro" ? "7,9 g em cada 1 cm³" : "2,7 g em cada 1 cm³", { "text-anchor": "middle", fill: m.nome === "ferro" ? DF : RT, "font-size": 26, opacity: 0 });
        e.blocos.push(b);
      });
      txt(svg, 430, 505, "mesmo volume: 27 cm³", { "text-anchor": "middle", fill: CINZA, "font-size": 26 });
      return e;
    }
    function desenha(e, t, tt) {
      var n = Math.max(0, Math.min(N * N, Math.floor(t / 0.45)));
      e.blocos.forEach(function (b) {
        b.cel.forEach(function (c, i) { c.setAttribute("fill", i < n ? "#F1EEFD" : "#fff"); });
        b.pts.forEach(function (lista, i) {
          lista.forEach(function (p, k) {
            p.setAttribute("opacity", i < n ? 1 : 0);
            var f = (tt || 0) * 2.2 + i * 1.7 + k * 0.9;
            p.setAttribute("transform", "translate(" + (1.5 * Math.sin(f)).toFixed(2) + " " + (1.5 * Math.cos(1.3 * f)).toFixed(2) + ")");
          });
        });
        var m = n * b.m.dens;
        b.massa.textContent = n + " cm³ → " + fmt(m, 1) + " g";
        b.por.setAttribute("opacity", n >= N * N ? 1 : 0);
      });
    }
    return anima(monta, desenha, 5.5, 4);
  })();

  /* ---------- flu-oco: um cubo de alumínio de 10 cm³ vai ficando oco por dentro. O volume externo não muda,
     a massa cai e a densidade cai junto; a massa específica do alumínio (2,7 g/cm³) continua a mesma. */
  window.QuarksAnimacoes["flu-oco"] = (function () {
    var X = 60, Y = 60, S = 300;
    function monta(box) {
      var svg = svgBase(box, 820, 470), e = {};
      el("rect", { x: X, y: Y, width: S, height: S, rx: 10, fill: ALU, stroke: CAR, "stroke-width": 5 }, svg);
      e.buraco = el("rect", { x: X + S / 2, y: Y + S / 2, width: 0, height: 0, rx: 8, fill: "#fff", stroke: CINZA, "stroke-width": 3, "stroke-dasharray": "8 6" }, svg);
      e.ar = txt(svg, X + S / 2, Y + S / 2 + 10, "", { "text-anchor": "middle", fill: CINZA, "font-size": 26 });
      txt(svg, X + S / 2, Y + S + 50, "volume externo: 10 cm³", { "text-anchor": "middle", fill: CAR, "font-size": 26 });
      var x0 = 430;
      e.m = txt(svg, x0, 120, "", { fill: CAR, "font-size": 34, style: "font-variant-numeric:tabular-nums" });
      e.v = txt(svg, x0, 180, "V = 10 cm³", { fill: CAR, "font-size": 34 });
      e.d = txt(svg, x0, 250, "", { fill: DF, "font-size": 40, style: "font-variant-numeric:tabular-nums" });
      txt(svg, x0, 330, "μ do alumínio = 2,7 g/cm³", { fill: RT, "font-size": 28 });
      txt(svg, x0, 372, "(não muda: é do material)", { fill: CINZA, "font-size": 24, "font-weight": 700 });
      return e;
    }
    function desenha(e, t) {
      var u = suave((t - 1) / 3.5), f = 0.5 * u; // fração oca: 0 a 0,5 do volume
      var lado = S * Math.cbrt(f) * 0.98;
      e.buraco.setAttribute("x", X + (S - lado) / 2); e.buraco.setAttribute("y", Y + (S - lado) / 2);
      e.buraco.setAttribute("width", lado); e.buraco.setAttribute("height", lado);
      e.ar.textContent = lado > 120 ? "ar" : "";
      var m = 27 * (1 - f);
      e.m.textContent = "m = " + fmt(m, 1) + " g";
      e.d.textContent = "d = " + fmt(m / 10, 2) + " g/cm³";
    }
    return anima(monta, desenha, 5, 2.5, true);
  })();

  document.addEventListener("DOMContentLoaded", function () {
    ["flu-massa-por-volume", "flu-oco"].forEach(function (nome) {
      document.querySelectorAll('[data-anima="' + nome + '"]').forEach(function (b) { window.QuarksAnimacoes[nome].inicia(b); });
    });
  });
})();
