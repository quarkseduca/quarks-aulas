#!/usr/bin/env python3
"""Confere as telas de leitura (texto-base) do Português do IF no navegador: zona da câmera, transbordo e letra.
Só lê os arquivos de saida/ (gerados); não grava nada no repositório."""
import json, sys
from pathlib import Path
from playwright.sync_api import sync_playwright

PASTA = Path(sys.argv[1])
JS = r"""
() => {
  const S = window.QuarksSlides, out = [];
  const palco = document.getElementById('palco');
  for (let i = 0; i < S.total; i++) {
    S.mostra(i, S.max(i));
    const sec = document.querySelectorAll('#palco .slide')[i];
    const tbs = sec.querySelectorAll('.texto-base');
    if (!tbs.length) continue;
    const pr = palco.getBoundingClientRect(), k = pr.width / 1920;
    const r = [];
    tbs.forEach(tb => {
      const b = tb.getBoundingClientRect();
      const x0 = (b.left - pr.left) / k, y0 = (b.top - pr.top) / k, x1 = (b.right - pr.left) / k, y1 = (b.bottom - pr.top) / k;
      const fs = parseFloat(getComputedStyle(tb).fontSize);
      const transb = tb.scrollHeight > tb.clientHeight + 2 || tb.scrollWidth > tb.clientWidth + 2;
      r.push({x0: Math.round(x0), y0: Math.round(y0), x1: Math.round(x1), y1: Math.round(y1), fs, transb,
              palavras: (tb.innerText.match(/\p{L}+/gu) || []).length, duas: tb.classList.contains('duas')});
    });
    // qualquer elemento visível com texto na zona da câmera
    let cam = 0;
    sec.querySelectorAll('.conteudo *').forEach(el => {
      if (!el.childNodes.length) return;
      const b = el.getBoundingClientRect();
      if (!b.width || getComputedStyle(el).opacity === '0' || getComputedStyle(el).visibility === 'hidden') return;
      const x0 = (b.left - pr.left) / k, y1 = (b.bottom - pr.top) / k;
      if (x0 < 620 && y1 > 722 && el.children.length === 0 && el.textContent.trim()) cam++;
    });
    out.push({i, nome: S.nome(i), tb: r, cam});
  }
  return out;
}
"""
res = []
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": 1920, "height": 1080})
    for f in sorted(PASTA.glob("*.html")):
        if f.name.endswith("-professor.html"):
            continue
        pg.goto(f.resolve().as_uri())
        pg.wait_for_timeout(400)
        try:
            for t in pg.evaluate(JS):
                t["arq"] = f.name
                res.append(t)
        except Exception as e:
            print("erro", f.name, e)
    b.close()
json.dump(res, open(sys.argv[2], "w"), ensure_ascii=False, indent=1)
tbs = [x for t in res for x in t["tb"]]
print("telas de leitura:", len(res), "caixas:", len(tbs))
print("caixa começa à esquerda de x=620 e desce abaixo de 720:", sum(1 for x in tbs if x["x0"] < 620 and x["y1"] > 720))
print("telas com texto na zona da câmera:", [(t["arq"], t["nome"]) for t in res if t["cam"]])
print("caixas que transbordam:", [(t["arq"], t["nome"]) for t in res for x in t["tb"] if x["transb"]])
print("caixa abaixo de y=1020:", sum(1 for x in tbs if x["y1"] > 1020))
import statistics as st
print("letra (px): min", min(x["fs"] for x in tbs), "mediana", st.median(x["fs"] for x in tbs))
for lim in (150, 250, 350, 450):
    sel = [x["fs"] for x in tbs if x["palavras"] >= lim]
    if sel:
        print(f"  caixas com {lim}+ palavras: {len(sel)}, letra min {min(sel)}, mediana {st.median(sel)}; em duas colunas: {sum(1 for x in tbs if x['palavras']>=lim and x['duas'])}")
print("largura das caixas (x0 mediano):", st.median(x["x0"] for x in tbs), "x0 min:", min(x["x0"] for x in tbs))
