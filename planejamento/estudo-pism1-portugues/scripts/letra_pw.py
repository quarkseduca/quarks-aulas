#!/usr/bin/env python3
"""Procura texto visível abaixo de 22 px nas telas (último clique), fora das notas e da resolução.
Uso: python3 -I letra_pw.py PASTA_SAIDA SAIDA.json   (só lê saida/; não grava no repositório)"""
import json, sys, collections
from pathlib import Path
from playwright.sync_api import sync_playwright

JS = r"""
() => {
  const S = window.QuarksSlides, out = [];
  const palco = document.getElementById('palco');
  const pr = palco.getBoundingClientRect(), k = pr.width / 1920;
  for (let i = 0; i < S.total; i++) {
    S.mostra(i, S.max(i));
    const sec = document.querySelectorAll('#palco .slide')[i];
    sec.querySelectorAll('*').forEach(el => {
      if (el.closest('aside, .resolucao, svg, .logo-capa, .pilula-pausa')) return;
      const txt = [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').trim();
      if (!txt) return;
      const cs = getComputedStyle(el);
      if (cs.visibility === 'hidden' || cs.display === 'none' || parseFloat(cs.opacity) === 0) return;
      const b = el.getBoundingClientRect(); if (!b.width) return;
      const fs = parseFloat(cs.fontSize) / (k || 1) * k; // px CSS do palco 1920
      if (fs < 22) out.push({i, nome: S.nome(i), cls: el.className && el.className.baseVal === undefined ? el.className : '', tag: el.tagName, fs, txt: txt.slice(0, 40)});
    });
  }
  return out;
}
"""
pasta, saida = Path(sys.argv[1]), sys.argv[2]
res = []
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": 1920, "height": 1080})
    for f in sorted(pasta.glob("*.html")):
        if f.name.endswith("-professor.html"):
            continue
        pg.goto(f.resolve().as_uri()); pg.wait_for_timeout(300)
        try:
            for t in pg.evaluate(JS):
                t["arq"] = f.name; res.append(t)
        except Exception as e:
            print("erro", f.name, e)
    b.close()
json.dump(res, open(saida, "w"), ensure_ascii=False, indent=1)
print("textos abaixo de 22 px:", len(res), "em", len({r['arq'] for r in res}), "arquivos")
c = collections.Counter((r['tag'], r['cls'], r['fs']) for r in res)
for (tag, cls, fs), n in c.most_common(15):
    print(f"  {n:4d}  {tag}.{cls}  {fs}px")
