/* Animações de Geometria molecular, Química do PISM II. Nomes com o prefixo "gm-".
   Regra: só se movem na tela aberta e depois que a figura aparece (data-anima-passo); respeitam prefers-reduced-motion
   (com o movimento reduzido, a figura fica parada num ângulo que mostra a forma).
   - gm-3d: a molécula em 3D girando devagar em volta do eixo vertical (uma volta em ~26 s; as formas planas balançam de frente), com o átomo central (amarelo),
     os ligantes, as ligações e os pares não ligantes (lobos amarelos claros). data-geo = linear, trigonal, angular3,
     tetra, piramidal, angular4, bipiramide, octaedro; balao2, balao3 e balao4 desenham só os balões (as regiões);
     data-central, data-lig (símbolo dos ligantes; lista separada por vírgula para ligantes diferentes), data-r (tamanho),
     data-ang (texto do ângulo, mostrado embaixo), data-nome (nome da forma, embaixo). */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  function el(tag, at, pai) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (pai) pai.appendChild(e);
    return e;
  }
  function txt(pai, x, y, s, at) { var t = el("text", Object.assign({ x: x, y: y }, at || {}), pai); t.textContent = s; return t; }
  function parado() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function laco(box, desenha) {
    box._vez = (box._vez || 0) + 1;
    var vez = box._vez, t0 = null, ultimo = 0;
    if (parado()) { desenha(0); return; }
    function quadro(agora) {
      if (box._vez !== vez) return;
      if (t0 === null) t0 = agora;
      if (agora - ultimo > 33) { ultimo = agora; desenha((agora - t0) / 1000); }
      requestAnimationFrame(quadro);
    }
    requestAnimationFrame(quadro);
  }
  function para(box) { box._vez = (box._vez || 0) + 1; }

  var T = Math.sqrt(8) / 3;
  function anel(n, y, r, a0) { var o = []; for (var i = 0; i < n; i++) { var a = a0 + 2 * Math.PI * i / n; o.push([r * Math.cos(a), y, r * Math.sin(a)]); } return o; }
  var TET = [[0, 1, 0]].concat(anel(3, -1 / 3, T, Math.PI / 2));
  var TRI = [[0, 1, 0], [Math.sin(2 * Math.PI / 3), -.5, 0], [-Math.sin(2 * Math.PI / 3), -.5, 0]];
  // cada forma: lista de [vetor, "L" (ligante) ou "P" (par não ligante)]
  var GEO = {
    linear: [[[1, 0, 0], "L"], [[-1, 0, 0], "L"]],
    trigonal: TRI.map(function (v) { return [v, "L"]; }),
    angular3: [[TRI[0], "P"], [TRI[1], "L"], [TRI[2], "L"]],
    tetra: TET.map(function (v) { return [v, "L"]; }),
    piramidal: [[TET[0], "P"], [TET[1], "L"], [TET[2], "L"], [TET[3], "L"]],
    angular4: [[TET[0], "P"], [TET[1], "P"], [TET[2], "L"], [TET[3], "L"]],
    bipiramide: [[[0, 1, 0], "L"], [[0, -1, 0], "L"]].concat(anel(3, 0, 1, Math.PI / 2).map(function (v) { return [v, "L"]; })),
    octaedro: [[[0, 1, 0], "L"], [[0, -1, 0], "L"], [[1, 0, 0], "L"], [[-1, 0, 0], "L"], [[0, 0, 1], "L"], [[0, 0, -1], "L"]],
    balao2: [[[1, 0, 0], "B"], [[-1, 0, 0], "B"]],
    balao3: TRI.map(function (v) { return [v, "B"]; }),
    balao4: TET.map(function (v) { return [v, "B"]; })
  };

  // as formas planas balançam de frente (±40°, ciclo de 7 s) em vez de girar: girando, ficariam de perfil
  var PLANAS = { linear: 1, trigonal: 1, angular3: 1, balao2: 1, balao3: 1 };

  window.QuarksAnimacoes["gm-3d"] = (function () {
    function monta(box) {
      var d = box.dataset, W = +d.w || 520, H = +d.h || 480, R = +(d.r || 150), geo = GEO[d.geo] || GEO.tetra;
      var ligs = (d.lig || "H").split(","), rotY = d.nome || d.ang ? 40 : 0;
      box.innerHTML = "";
      var s = el("svg", { viewBox: "0 0 " + W + " " + H, width: W, height: H, "aria-hidden": "true",
        style: "display:block;overflow:visible;font-family:Figtree,'Segoe UI',sans-serif" }, box);
      var cena = el("g", {}, s), itens = [], li = 0;
      geo.forEach(function (g) {
        var it = { v: g[0], tipo: g[1] };
        if (g[1] === "L") {
          var sim = ligs[Math.min(li, ligs.length - 1)]; li++;
          it.lin = el("line", { stroke: "#5E5A70", "stroke-width": 9, "stroke-linecap": "round" }, cena);
          it.bola = el("g", {}, cena);
          var h = sim === "H";
          it.c = el("circle", { r: h ? R * .2 : R * .26, fill: h ? "#fff" : "#8C7BEA", stroke: h ? "#8C7BEA" : "#5340B8", "stroke-width": 3 }, it.bola);
          txt(it.bola, 0, (h ? R * .2 : R * .26) * .38, sim, { "text-anchor": "middle", "font-size": h ? R * .22 : R * .24, "font-weight": 800, fill: h ? "#3F2FA0" : "#fff" });
          it.r = h ? R * .2 : R * .26;
        } else {
          it.bola = el("g", {}, cena);
          it.lobo = el("ellipse", { fill: g[1] === "B" ? "#B7A8F5" : "#FFE574", "fill-opacity": g[1] === "B" ? .78 : .7, stroke: g[1] === "B" ? "#6551D1" : "#E0A800", "stroke-width": 2.5 }, it.bola);
          if (g[1] === "P") { it.p1 = el("circle", { r: 5.5, fill: "#3F2FA0" }, it.bola); it.p2 = el("circle", { r: 5.5, fill: "#3F2FA0" }, it.bola); }
        }
        itens.push(it);
      });
      var centro = el("g", {}, cena);
      if (d.geo && d.geo.indexOf("balao") === 0) el("circle", { r: R * .1, fill: "#5340B8" }, centro);
      else {
        el("circle", { r: R * .3, fill: "#FFD10C", stroke: "#B88A00", "stroke-width": 3 }, centro);
        txt(centro, 0, R * .11, d.central || "A", { "text-anchor": "middle", "font-size": R * .28, "font-weight": 800, fill: "#5A4300" });
      }
      var cy = (H - rotY) / 2;
      if (d.nome) txt(s, W / 2, H - (d.ang ? 40 : 8), d.nome, { "text-anchor": "middle", "font-size": 30, "font-weight": 800, fill: "#3F2FA0", "font-family": "Bricolage Grotesque,Figtree,sans-serif" });
      if (d.ang) txt(s, W / 2, H - 6, d.ang, { "text-anchor": "middle", "font-size": 24, "font-weight": 700, fill: "#5E5A70" });
      box._e = { itens: itens, centro: centro, cena: cena, R: R, cx: W / 2, cy: cy, a0: d.a0 !== undefined ? +d.a0 : (PLANAS[d.geo] ? 0 : .45), plana: !!PLANAS[d.geo] };
      desenha(box, 0);
    }
    function desenha(box, t) {
      var o = box._e, th = o.plana ? o.a0 + .7 * Math.sin(t * 2 * Math.PI / 7) : o.a0 + t * 2 * Math.PI / 26;
      var ct = Math.cos(th), st = Math.sin(th), inc = o.plana ? -.2 : -.45, ci = Math.cos(inc), si = Math.sin(inc);
      var lista = [];
      o.itens.forEach(function (it) {
        var v = it.v, x = v[0] * ct + v[2] * st, z = -v[0] * st + v[2] * ct, y = v[1];
        var y2 = y * ci - z * si, z2 = y * si + z * ci, esc = 1 + z2 * .12;
        var X = o.cx + x * o.R * esc, Y = o.cy - y2 * o.R * esc;
        if (it.tipo === "L") {
          it.lin.setAttribute("x1", o.cx); it.lin.setAttribute("y1", o.cy); it.lin.setAttribute("x2", X.toFixed(1)); it.lin.setAttribute("y2", Y.toFixed(1));
          it.bola.setAttribute("transform", "translate(" + X.toFixed(1) + " " + Y.toFixed(1) + ") scale(" + esc.toFixed(3) + ")");
          lista.push([Math.min(z2, 0) - .01, it.lin]); lista.push([z2, it.bola]);
        } else {
          var f = it.tipo === "B" ? .62 : .5, LX = o.cx + x * o.R * f * esc, LY = o.cy - y2 * o.R * f * esc;
          var ang = Math.atan2(-y2, x) * 180 / Math.PI, comp = Math.hypot(x, y2);
          var rx = o.R * (it.tipo === "B" ? .5 : .42) * (.45 + .55 * comp), ry = o.R * (it.tipo === "B" ? .3 : .25);
          it.lobo.setAttribute("rx", rx.toFixed(1)); it.lobo.setAttribute("ry", ry.toFixed(1));
          it.lobo.setAttribute("transform", "rotate(" + ang.toFixed(1) + ")");
          if (it.p1) {
            var px = -Math.sin(ang * Math.PI / 180) * 9, py = Math.cos(ang * Math.PI / 180) * 9;
            it.p1.setAttribute("cx", px.toFixed(1)); it.p1.setAttribute("cy", py.toFixed(1));
            it.p2.setAttribute("cx", (-px).toFixed(1)); it.p2.setAttribute("cy", (-py).toFixed(1));
          }
          it.bola.setAttribute("transform", "translate(" + LX.toFixed(1) + " " + LY.toFixed(1) + ")");
          lista.push([Math.min(z2 * f, 0) - .005, it.bola]); // o lobo sai do central: fica sempre atrás dele, para não cobrir a letra
        }
      });
      o.centro.setAttribute("transform", "translate(" + o.cx + " " + o.cy + ")");
      lista.push([0, o.centro]);
      lista.sort(function (a, b) { return a[0] - b[0]; });
      lista.forEach(function (p) { o.cena.appendChild(p[1]); });
    }
    return {
      inicia: monta,
      zera: function (b) { para(b); monta(b); },
      roda: function (b) { if (!b._e) monta(b); laco(b, function (t) { desenha(b, t); }); }
    };
  })();

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll('[data-anima="gm-3d"]').forEach(function (b) { window.QuarksAnimacoes["gm-3d"].inicia(b); });
  });
})();
