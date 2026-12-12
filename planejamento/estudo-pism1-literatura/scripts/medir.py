#!/usr/bin/env python3
"""Mede o padrão das partes de slides (só leitura). Uso: python3 medir.py PASTA [PASTA...]"""
import re, sys, statistics as st
from pathlib import Path
from html import unescape

RX_SEC = r'<section class="slide([^"]*)"([^>]*)>(.*?)</section>'
COD = re.compile(r'\b(POR|LIT|FIS|QUI|MAT)-\d{3,5}\b')


def sem_tags(h):
    h = re.sub(r'<aside class="(notas|resolucao)">.*?</aside>', ' ', h, flags=re.S)
    h = re.sub(r'<svg\b.*?</svg>', ' ', h, flags=re.S)
    h = re.sub(r'<style\b.*?</style>|<script\b.*?</script>', ' ', h, flags=re.S)
    h = re.sub(r'\\\((.*?)\\\)|\$(.*?)\$', ' F ', h, flags=re.S)
    return unescape(re.sub(r'<[^>]+>', ' ', h))


def palavras(t):
    return len(re.findall(r'\w+', t))


def media(x):
    return f"{st.mean(x):.1f}" if x else "-"


def faixa(x):
    return f"{min(x)} a {max(x)} (média {media(x)}; mediana {st.median(x):g})" if x else "-"


def medir(pasta):
    pasta = Path(pasta)
    partes, blocos = [], []
    js = sorted(pasta.glob("animacoes-*.js"))
    nomes_anima = set()
    for f in js:
        nomes_anima |= set(re.findall(r'''["']([a-z0-9]+-[a-z0-9-]+)["']''', f.read_text(encoding="utf-8")))
    usados = set()
    R = dict(telas=[], pal=[], pal_leit=[], fs_leit=[], quest=[], passos=[], rot={}, dnome=[0, 0], cod=[0, 0], lit=0,
             disc=0, larga=0, compacta=0, enun_peq=0, com_anima=0, smil=0, fonte=[], sem_notas=0, n_telas=0,
             leitura_por_parte=[], versos=0, estrofes=0, fonte_ref=0, vocab=0, keyframes=0, num_linhas=0)
    for a in sorted(pasta.glob("*.html")):
        txt = a.read_text(encoding="utf-8")
        meta = re.search(r'<!--aula\s*(\{.*?\})\s*-->', txt, re.S)
        bloco = bool(meta and re.search(r'"parte":\s*"Questões do', meta.group(1)))
        (blocos if bloco else partes).append(a.name)
        fonte = re.search(r'<!--\s*Fonte:(.*?)-->', txt, re.S)
        if fonte and not bloco:
            R["fonte"].append(len(fonte.group(1).strip()))
        if "<animate" in txt:
            R["smil"] += 1
        if "@keyframes" in txt:
            R["keyframes"] += 1
        an = set(re.findall(r'data-anima="([^"]+)"', txt))
        usados |= an
        if an and not bloco:
            R["com_anima"] += 1
        secs = re.findall(RX_SEC, txt, re.S)
        if not bloco:
            R["telas"].append(len(secs))
        nq, nleit = 0, 0
        for cls, attrs, corpo in secs:
            R["n_telas"] += 1
            classes = cls.split()
            nome = (re.search(r'data-nome="([^"]*)"', attrs) or [None, ""])[1]
            if '<aside class="notas">' not in corpo:
                R["sem_notas"] += 1
            if "questao" in classes:
                nq += 1
                R["dnome"][1] += 1
                if re.match(r'.*(Questão|Discursiva) \d+ · .+', nome) or re.match(r'.+ · (Questão|Discursiva|Q)\s*\d+', nome):
                    R["dnome"][0] += 1
                notas = (re.search(r'<aside class="notas">(.*?)</aside>', corpo, re.S) or [None, ""])[1]
                R["cod"][1] += 1
                if COD.search(notas):
                    R["cod"][0] += 1
                if "LIT-" in notas:
                    R["lit"] += 1
                olho = re.search(r'class="olho"[^>]*>(.*?)</p>', corpo, re.S)
                if olho:
                    r = re.sub(r'\d{4}', 'AAAA', re.sub(r'(Questão|Discursiva) \d+', r'\1 N', sem_tags(olho.group(1)).strip()))
                    r = " ".join(r.split())
                    R["rot"][r] = R["rot"].get(r, 0) + 1
                if 'class="itens"' in corpo or "Discursiva" in corpo:
                    R["disc"] += 1
                if re.search(r'conteudo[^"]*\blarga\b|questao[^"]*\blarga\b', cls + corpo):
                    R["larga"] += 1
                if "compacta" in corpo or "compacta" in cls:
                    R["compacta"] += 1
                for fs in re.findall(r'class="enunciado"[^>]*style="[^"]*font-size:\s*(\d+)px', corpo):
                    if int(fs) < 22:
                        R["enun_peq"] += 1
                res = re.search(r'<ol class="passos">(.*?)</ol>', corpo, re.S)
                if res:
                    for li in re.findall(r'<li[^>]*>(.*?)</li>', res.group(1), re.S):
                        R["passos"].append(len(" ".join(sem_tags(li).split())))
            elif "capa" in classes:
                pass
            elif "texto-base" in corpo:
                nleit += 1
                tb = re.findall(r'<div class="texto-base[^"]*"[^>]*>(.*?)</div>', corpo, re.S)
                R["pal_leit"].append(sum(palavras(sem_tags(t)) for t in tb))
                R["fs_leit"] += [int(x) for x in re.findall(r'class="texto-base[^"]*"[^>]*style="[^"]*font-size:\s*(\d+)px', corpo)]
            else:
                R["pal"].append(palavras(sem_tags(corpo)))
            R["versos"] += corpo.count('class="verso"')
            R["estrofes"] += corpo.count('class="estrofe"')
            R["vocab"] += corpo.count('class="vocab"')
            R["fonte_ref"] += len(re.findall(r'class="fonte"', corpo))
            R["num_linhas"] += len(re.findall(r'class="(ln|num)"', corpo))
        if not bloco:
            R["quest"].append(nq)
            R["leitura_por_parte"].append(nleit)
    print(f"\n### {pasta}")
    print(f"- arquivos: {len(partes)} partes + {len(blocos)} blocos; {len(js)} js; nomes de animação usados nas telas: {len(usados)}")
    print(f"- partes com data-anima: {R['com_anima']} de {len(partes)}; com @keyframes: {R['keyframes']}; com SMIL: {R['smil']}")
    print(f"- telas por parte: {faixa(R['telas'])}")
    print(f"- palavras por tela de conteúdo: {faixa(R['pal'])}")
    print(f"- telas de leitura (texto-base): {sum(R['leitura_por_parte'])} nas partes, {faixa(R['leitura_por_parte'])} por parte; palavras por tela de leitura: {faixa(R['pal_leit'])}; letra do texto-base (inline): {faixa(R['fs_leit'])}")
    print(f"- questões por parte: {faixa(R['quest'])}")
    print(f"- passos da resolução: {len(R['passos'])}, letras {faixa(R['passos'])}; acima de 40: {sum(1 for x in R['passos'] if x > 40)}")
    print(f"- data-nome com assunto: {R['dnome'][0]} de {R['dnome'][1]}; código do banco nas notas: {R['cod'][0]} de {R['cod'][1]}; LIT- nas notas: {R['lit']}")
    print(f"- discursivas: {R['disc']}; .larga: {R['larga']}; .compacta: {R['compacta']}; enunciado < 22 px: {R['enun_peq']}")
    print(f"- versos: {R['versos']}, estrofes: {R['estrofes']}, linhas numeradas (ln/num): {R['num_linhas']}, .fonte: {R['fonte_ref']}, .vocab: {R['vocab']}")
    print(f"- Fonte no topo (letras): {faixa(R['fonte'])}; telas sem notas: {R['sem_notas']} de {R['n_telas']}")
    top = sorted(R["rot"].items(), key=lambda x: -x[1])[:8]
    print("- rótulos mais comuns: " + "; ".join(f'"{k}" ({v})' for k, v in top))


for p in sys.argv[1:]:
    medir(p)
