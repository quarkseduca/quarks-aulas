/* Animações de Português do IF: 1.3 Sentido e formação das palavras, 2.1 Gêneros textuais e o bloco
   de Questões do IF Sudeste de Procedimentos de leitura. Prefixo pw- (não colide com as outras animações).
   Em Português, a "figura que se move" é o próprio texto: a pista que acende, a palavra que se monta com as
   suas peças, a palavra difícil que é trocada até achar a que serve.
   Regra: só se movem na tela aberta e depois que a figura aparece; ao sair, o motor chama zera.
   Cada figura anda uma vez e fica parada no quadro final (nada de laço). Com prefers-reduced-motion,
   tudo aparece direto no quadro final.
   - pw-marca: os elementos com data-marca="1", "2"... acendem em ordem (marca-texto rosa); depois surgem
       os com data-surge (a conclusão). Cópia da lt-marca do piloto, com o prefixo pw-.
   - pw-pecas: uma palavra montada por peças. Cada span com data-peca começa afastado do centro e desliza
       até encostar nos outros; o valor de data-peca é o "tempo" da peça (peças com o mesmo número entram
       juntas, como prefixo e sufixo na parassintética). Depois surgem os data-surge.
   - pw-troca: o teste da troca. O span com data-slot recebe, uma de cada vez, as palavras de data-opcoes
       (separadas por "|"); as que não servem ficam riscadas em cinza; a de data-certa fica marcada.
       Depois surgem os data-surge. */
window.QuarksAnimacoes = window.QuarksAnimacoes || {};

(function () {
  function reduz() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function suave(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function faixa(t, a, b) { return suave((t - a) / (b - a)); }

  /* Fábrica: monta(box) devolve o estado; desenha(estado, t); duracao(estado) = instante final. */
  function registra(nome, monta, desenha, duracao) {
    window.QuarksAnimacoes[nome] = {
      inicia: function (box) { box._estado = monta(box); desenha(box._estado, 999); },
      zera: function (box) { box._estado = monta(box); desenha(box._estado, 999); },
      roda: function (box) {
        var e = box._estado = monta(box);
        var fim = duracao(e);
        if (reduz()) { desenha(e, fim); return; }
        desenha(e, 0);
        var t0 = null;
        function quadro(agora) {
          if (box._estado !== e) return;
          if (t0 === null) t0 = agora;
          var t = (agora - t0) / 1000;
          desenha(e, Math.min(t, fim));
          if (t < fim) requestAnimationFrame(quadro);
        }
        requestAnimationFrame(quadro);
      }
    };
  }

  function surgem(box) {
    var s = [].slice.call(box.querySelectorAll("[data-surge]"));
    s.forEach(function (x) { x.style.transition = "none"; });
    return s;
  }
  function mostraSurgem(lista, t, t1) {
    lista.forEach(function (s, i) {
      var a = faixa(t, t1 + i * 0.7, t1 + i * 0.7 + 0.7);
      s.style.opacity = a.toFixed(3);
      s.style.transform = "translateY(" + (12 * (1 - a)).toFixed(1) + "px)";
    });
  }

  /* ---------- 1. Marca-texto ---------- */
  var PASSO = 1.1;
  registra("pw-marca",
    function (box) {
      var marcas = [].slice.call(box.querySelectorAll("[data-marca]"));
      var n = 0;
      marcas.forEach(function (m) {
        n = Math.max(n, +m.getAttribute("data-marca"));
        m.style.borderRadius = "8px";
        m.style.padding = "0 4px";
        m.style.transition = "none";
      });
      return { marcas: marcas, surgem: surgem(box), n: n };
    },
    function (e, t) {
      e.marcas.forEach(function (m) {
        var k = +m.getAttribute("data-marca");
        var a = faixa(t, (k - 1) * PASSO, (k - 1) * PASSO + 0.6);
        m.style.backgroundColor = "rgba(247,184,210," + (0.95 * a).toFixed(3) + ")";
        m.style.boxShadow = a > 0 ? "0 3px 0 0 rgba(204,42,114," + (0.9 * a).toFixed(3) + ")" : "none";
      });
      mostraSurgem(e.surgem, t, e.n * PASSO + 0.2);
    },
    function (e) { return e.n * PASSO + 0.2 + e.surgem.length * 0.7 + 0.8; }
  );

  /* ---------- 2. A palavra que se monta com as suas peças ---------- */
  var VAI = 1.0;
  registra("pw-pecas",
    function (box) {
      var pecas = [].slice.call(box.querySelectorAll("[data-peca]"));
      var n = pecas.length, maxT = 0;
      pecas.forEach(function (p, i) {
        p.style.display = "inline-block";
        p.style.transition = "none";
        p._afasta = (i - (n - 1) / 2) * 90;
        p._t = +p.getAttribute("data-peca");
        maxT = Math.max(maxT, p._t);
      });
      return { pecas: pecas, surgem: surgem(box), maxT: maxT };
    },
    function (e, t) {
      e.pecas.forEach(function (p) {
        var a = p._t === 0 ? 1 : faixa(t, (p._t - 1) * VAI + 0.3, (p._t - 1) * VAI + 1.1);
        p.style.transform = "translateX(" + (p._afasta * (1 - a)).toFixed(1) + "px)";
        p.style.opacity = (0.35 + 0.65 * a).toFixed(3);
      });
      mostraSurgem(e.surgem, t, e.maxT * VAI + 0.5);
    },
    function (e) { return e.maxT * VAI + 0.5 + e.surgem.length * 0.7 + 0.8; }
  );

  /* ---------- 3. O teste da troca ---------- */
  var VEZ = 1.4;
  registra("pw-troca",
    function (box) {
      var slot = box.querySelector("[data-slot]");
      var ops = (slot.getAttribute("data-opcoes") || "").split("|");
      var certa = slot.getAttribute("data-certa");
      slot.style.display = "inline-block";
      slot.style.borderRadius = "10px";
      slot.style.padding = "0 10px";
      slot.style.transition = "none";
      return { slot: slot, ops: ops, certa: certa, surgem: surgem(box), ultimo: -1 };
    },
    function (e, t) {
      var k = Math.min(e.ops.length - 1, Math.floor(t / VEZ));
      var dentro = t - k * VEZ;
      var w = e.ops[k];
      if (e.ultimo !== k) { e.slot.textContent = w; e.ultimo = k; }
      var certa = (w === e.certa);
      var julgado = faixa(dentro, 0.6, 1.0);
      if (t >= 999) julgado = 1;
      e.slot.style.opacity = faixa(dentro, 0, 0.3).toFixed(3);
      if (t >= 999) e.slot.style.opacity = "1";
      if (certa) {
        e.slot.style.backgroundColor = "rgba(247,184,210," + (0.95 * julgado).toFixed(3) + ")";
        e.slot.style.textDecoration = "none";
        e.slot.style.color = "";
      } else {
        e.slot.style.backgroundColor = "transparent";
        e.slot.style.textDecoration = julgado > 0.5 ? "line-through" : "none";
        e.slot.style.color = julgado > 0.5 ? "#9A95AE" : "";
      }
      mostraSurgem(e.surgem, t, e.ops.length * VEZ);
    },
    function (e) { return e.ops.length * VEZ + e.surgem.length * 0.7 + 0.8; }
  );
})();
