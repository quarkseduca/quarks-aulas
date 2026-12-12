#!/usr/bin/env python3
"""Mede a apostila e a Teoria do Portal de Língua Portuguesa do PISM I (só leitura).
Uso: python3 -I medir_apostila.py CAMINHO_DO_CEREBRO
Palavras = texto de cada bloco "Teoria:" (títulos e caixas incluídos, sem linhas de tabela e sem [IMAGEM]).
"Teoria sem exemplos" = o mesmo, sem o conteúdo das caixas ::: exemplo."""
import re, sys
from pathlib import Path

AP = None  # definido em main (caminho do cérebro)


def pal(t):
    return len(re.findall(r"\w+", t))


def blocos(txt):
    """Devolve [(subcap, titulo, linhas)]"""
    sub, out, cur = None, [], None
    for ln in txt.splitlines():
        m = re.match(r"^(\d+\.\d+) (.+)$", ln)
        if m and not ln.startswith("Teoria:"):
            sub = m.group(1) + " " + m.group(2).strip()
            continue
        if ln.startswith("Teoria:"):
            cur = [sub, ln[7:].strip(), []]
            out.append(cur)
            continue
        if cur is not None:
            cur[2].append(ln)
    return out


def medir_bloco(linhas):
    pal_all = pal_sem_ex = ex = fig = tab = trecho = 0
    em_ex = False
    for ln in linhas:
        s = ln.strip()
        if s.startswith("::: exemplo"):
            ex += 1
            em_ex = True
        elif s == ":::":
            em_ex = False
        if s.startswith("::: trecho") or s.startswith("::: citacao"):
            trecho += 1
        if s.startswith("[IMAGEM") or "[IMAGEM" in s:
            fig += 1
            continue
        if s.startswith("|"):
            tab += 1
            continue
        n = pal(re.sub(r"^:::\s*\w+", "", s))
        pal_all += n
        if not em_ex:
            pal_sem_ex += n
    return pal_all, pal_sem_ex, ex, fig, tab, trecho


def relatorio_apostila():
    print("## Apostila (cap*.md)")
    tot = [0] * 6
    por_sub = {}
    for f in sorted(AP.glob("cap*.md")):
        for sub, tit, lin in blocos(f.read_text(encoding="utf-8")):
            m = medir_bloco(lin)
            d = por_sub.setdefault((f.name, sub), [0, 0, 0, 0, 0, 0, 0, []])
            for i in range(6):
                d[i] += m[i]
            d[6] += 1
            d[7].append(f"{tit} {m[0]}" + (f" ({m[2]} ex.)" if m[2] else "") + (f" [{m[4]} lin. tab.]" if m[4] else ""))
    for (arq, sub), d in por_sub.items():
        print(f"- {sub} ({arq}): {d[6]} blocos, {d[0]} pal. ({d[1]} sem exemplos), {d[2]} exemplos, {d[3]} figuras, {d[4]} linhas de tabela, {d[5]} trechos")
        print("    " + " · ".join(d[7]))
        for i in range(6):
            tot[i] += d[i]
    print(f"- TOTAL: {tot[0]} pal. ({tot[1]} sem exemplos), {tot[2]} exemplos, {tot[3]} figuras, {tot[4]} linhas de tabela")


def relatorio_portal():
    print("\n## Teoria do Portal (portal/lpNN/portal.md)")
    tot = [0, 0, 0, 0, 0]
    for d in sorted((AP / "portal").glob("lp*")):
        f = d / "portal.md"
        if not f.exists():
            continue
        bl = blocos(f.read_text(encoding="utf-8"))
        a = [medir_bloco(l) for _, _, l in bl]
        s = [sum(x[i] for x in a) for i in range(6)]
        print(f"- {d.name}: {len(bl)} blocos, {s[0]} pal. ({s[1]} sem exemplos), {s[2]} exemplos, {s[3]} figuras")
        print("    " + " · ".join(f"{t} {x[1]}" for (_, t, _), x in zip(bl, a)))
        tot[0] += len(bl); tot[1] += s[0]; tot[2] += s[1]; tot[3] += s[2]; tot[4] += s[3]
    print(f"- TOTAL: {tot[0]} blocos, {tot[1]} pal. ({tot[2]} sem exemplos), {tot[3]} exemplos, {tot[4]} figuras")


if __name__ == "__main__":
    AP = Path(sys.argv[1]) / "apostilas/pism1/portugues"
    relatorio_apostila()
    relatorio_portal()
