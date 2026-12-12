#!/usr/bin/env python3
"""Proposta de partes da Língua Portuguesa do PISM I (estudo de 12/12/2026; só leitura do cérebro).

Uso: python3 -I cronograma_proposta.py CAMINHO_DO_CEREBRO SAIDA.json
- Mede cada parte com os blocos reais: apostila (cap*.md, texto inteiro do bloco, sem linhas de tabela)
  e Teoria do Portal (portal/lpNN/portal.md, teoria sem as caixas de exemplo, que viram questões).
- Grava SAIDA.json com duas versões do valor da chave "pism1/portugues" do cronograma.json, no formato atual
  (n, t, partes: sub, t, top, st): "sem-gramatica-normativa" e "com-gramatica-normativa".
- Imprime a tabela das partes (palavras, linhas de tabela, fontes) e avisa parte acima de 850 palavras.
"""
import importlib.util
import json
import sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location("medir_apostila", AQUI / "medir_apostila.py")
M = importlib.util.module_from_spec(spec)
spec.loader.exec_module(M)

CER = Path(sys.argv[1])
AP = CER / "apostilas/pism1/portugues"

# índice dos blocos: ("A", título) e ("P", "lpNN", título) -> (palavras, linhas de tabela)
IDX = {}
for f in sorted(AP.glob("cap*.md")):
    for sub, tit, lin in M.blocos(f.read_text(encoding="utf-8")):
        m = M.medir_bloco(lin)
        IDX[("A", tit)] = (m[0], m[4])
for d in sorted((AP / "portal").glob("lp*")):
    for sub, tit, lin in M.blocos((d / "portal.md").read_text(encoding="utf-8")):
        m = M.medir_bloco(lin)
        IDX[("P", d.name, tit)] = (m[1], m[4])


def A(t):
    return ("A", t)


def P(lp, t):
    return ("P", lp, t)


# (capítulo n, nome do capítulo, slug, subcapítulo, tópicos, fontes)
LEITURA = [
    ("generos-textuais", "Gêneros textuais",
     ["Gênero textual e objetivo comunicativo", "Notícia e reportagem", "Duas notícias do mesmo fato"],
     [A("Gênero textual e objetivo comunicativo"), A("Notícia e reportagem"), P("lp10", "Duas notícias do mesmo fato")]),
    ("generos-textuais", "Gêneros textuais",
     ["Anúncio publicitário", "Charge, tirinha e meme", "Como ler uma charge"],
     [A("Anúncio publicitário"), A("Charge, tirinha e meme"), P("lp13", "Como ler uma charge")]),
    ("generos-textuais", "Gêneros textuais",
     ["Divulgação científica, verbete e infográfico", "Como ler um infográfico", "O que o dado não permite concluir"],
     [A("Divulgação científica, verbete e infográfico"), P("lp11", "Como ler um infográfico"),
      P("lp11", "O que o dado não permite concluir")]),
    ("generos-textuais", "Gêneros textuais",
     ["Crônica, conto e poema", "Slam, rap, grafite e manifesto", "Meme e postagem nas redes"],
     [A("Crônica, conto e poema"), P("lp13", "Slam, rap, grafite e manifesto"), P("lp13", "Meme e postagem nas redes")]),
    ("tipologia-textual", "Tipologia textual",
     ["Tipo textual e gênero textual", "Narração e descrição", "Relato pessoal e comentário", "Perfil, biodata e currículo"],
     [A("Tipo textual e gênero textual"), A("Narração e descrição"), P("lp09", "Relato pessoal e comentário"),
      P("lp09", "Perfil, biodata e currículo")]),
    ("tipologia-textual", "Tipologia textual",
     ["Exposição e argumentação", "Injunção", "O imperativo nem sempre manda", "A organização do texto injuntivo"],
     [A("Exposição e argumentação"), A("Injunção"), P("lp09", "O imperativo nem sempre manda"),
      P("lp09", "A organização do texto injuntivo")]),
    ("coesao-e-coerencia", "Coesão e coerência",
     ["Coesão referencial", "Como achar o referente", "Retomada por pronomes e sinônimos", "Artigo e preposição na retomada"],
     [A("Coesão referencial"), P("lp03", "Como achar o referente"), A("Retomada por pronomes e sinônimos"),
      P("lp03", "Artigo e preposição na retomada")]),
    ("coesao-e-coerencia", "Coesão e coerência",
     ["Progressão textual e coerência", "Contradição aparente", "Composição do gênero", "Conectivos e relações de sentido"],
     [A("Progressão textual e coerência"), P("lp04", "Contradição aparente"), P("lp04", "Composição do gênero"),
      P("lp04", "Conectivos e relações de sentido")]),
    ("inferencias-e-implicitos", "Inferências e implícitos",
     ["Explícito e implícito", "Como resolver uma questão", "Inferir com as pistas do texto"],
     [A("Explícito e implícito"), P("lp02", "Como resolver uma questão"), P("lp02", "Inferir com as pistas do texto")]),
    ("inferencias-e-implicitos", "Inferências e implícitos",
     ["Pressupostos e subentendidos", "Ideia principal e secundária", "Tema, título e dois textos"],
     [A("Pressupostos e subentendidos"), A("Ideia principal e secundária"), P("lp02", "Tema, título e dois textos")]),
    ("inferencias-e-implicitos", "Inferências e implícitos",
     ["Intenção do autor", "Ironia e humor"],
     [A("Intenção do autor, ironia e humor"), P("lp02", "Intenção do autor"), P("lp02", "Ironia e humor")]),
    ("inferencias-e-implicitos", "Inferências e implícitos",
     ["Relação entre texto e imagem", "Legenda, título e capa", "Tirinha passo a passo", "Comparar dois textos"],
     [A("Relação entre texto e imagem"), P("lp07", "Legenda, título e capa"), P("lp07", "Tirinha passo a passo"),
      P("lp07", "Comparar dois textos")]),
    ("figuras-de-linguagem", "Figuras de linguagem",
     ["Metáfora e comparação", "Metonímia", "Hipérbole, eufemismo e personificação"],
     [A("Metáfora e comparação"), A("Metonímia"), A("Hipérbole, eufemismo e personificação")]),
    ("figuras-de-linguagem", "Figuras de linguagem",
     ["Antítese, paradoxo e ironia", "Figuras de som", "Figuras de construção"],
     [A("Antítese, paradoxo e ironia"), A("Figuras de som"), A("Figuras de construção")]),
    ("variacao-linguistica", "Variação linguística",
     ["A língua varia", "Gíria, jargão e fala de grupo", "A língua muda no tempo", "Registro formal e informal"],
     [A("A língua varia"), P("lp08", "Gíria, jargão e fala de grupo"), P("lp08", "A língua muda no tempo"),
      A("Registro formal e informal")]),
    ("variacao-linguistica", "Variação linguística",
     ["Norma-padrão e gramáticas de uso", "Por que a escola ensina a norma", "Preconceito linguístico"],
     [A("Norma-padrão e gramáticas de uso"), P("lp08", "Por que a escola ensina a norma"), A("Preconceito linguístico")]),
    ("funcoes-da-linguagem", "Funções da linguagem",
     ["Os elementos da comunicação", "Referencial, emotiva e conativa", "Fática, metalinguística e poética",
      "A função conativa na prova"],
     [A("Os elementos da comunicação"), A("Referencial, emotiva e conativa"), A("Fática, metalinguística e poética"),
      P("lp01", "A função conativa na prova")]),
    ("argumentacao", "Argumentação",
     ["Tema, tese e argumentos", "Fato e opinião", "Tipos de argumento", "A força do argumento"],
     [A("Tema, tese e argumentos"), A("Fato e opinião"), A("Tipos de argumento"), P("lp05", "A força do argumento")]),
]
MORFO = [
    ("pronomes", "Pronomes", ["Pronomes pessoais", "Possessivos e demonstrativos"],
     [A("Pronomes pessoais"), A("Possessivos e demonstrativos")]),
    ("pronomes", "Pronomes", ["Pronomes relativos", "Pronomes de tratamento"],
     [A("Pronomes relativos"), A("Pronomes de tratamento")]),
]
SEMEST = [
    ("semantica", "Semântica", ["Denotação e conotação", "Sinonímia e antonímia"],
     [A("Denotação e conotação"), A("Sinonímia e antonímia")]),
    ("semantica", "Semântica", ["Hiponímia e hiperonímia", "Polissemia e ambiguidade"],
     [A("Hiponímia e hiperonímia"), A("Polissemia e ambiguidade")]),
    ("estilistica", "Estilística", ["Discurso direto e indireto", "Verbos de elocução", "Aspas, travessão e parênteses"],
     [A("Discurso direto e indireto"), P("lp06", "Verbos de elocução"), P("lp06", "Aspas, travessão e parênteses")]),
    ("estilistica", "Estilística", ["Discurso indireto livre", "Tempos verbais e seus efeitos", "Paráfrase e referenciação"],
     [A("Discurso indireto livre"), P("lp06", "Tempos verbais e seus efeitos"), P("lp06", "Paráfrase e referenciação")]),
]
PRODUCAO = [
    ("redacao", "Redação", ["Selecionar e hierarquizar informações", "Comparar fontes"],
     [A("Selecionar e hierarquizar informações"), P("lp14", "Comparar fontes")]),
    ("redacao", "Redação", ["Resumo", "Como responder às discursivas"],
     [A("Resumo"), P("lp14", "Como responder às discursivas")]),
]
GRAMATICA = [
    ("acentuacao-grafica", "Acentuação gráfica", ["Sílaba tônica, oxítonas e proparoxítonas", "Paroxítonas"],
     [A("Sílaba tônica, oxítonas e proparoxítonas"), A("Paroxítonas")]),
    ("acentuacao-grafica", "Acentuação gráfica", ["Ditongos abertos e hiatos", "Acento diferencial e o Novo Acordo"],
     [A("Ditongos abertos e hiatos"), A("Acento diferencial e o Novo Acordo")]),
    ("ortografia", "Ortografia", ["S, Z, SS, Ç e X", "G e J"], [A("S, Z, SS, Ç e X"), A("G e J")]),
    ("ortografia", "Ortografia", ["Porquês, mal e mau", "Parônimos e homônimos"],
     [A("Porquês, mal e mau"), A("Parônimos e homônimos")]),
    ("hifen", "Hífen", ["Prefixos", "Palavras compostas"], [A("Prefixos"), A("Palavras compostas")]),
    ("crase", "Crase", ["Crase e casos obrigatórios", "Casos proibidos", "Casos facultativos"],
     [A("Crase e casos obrigatórios"), A("Casos proibidos"), A("Casos facultativos")]),
    ("fonologia", "Fonologia", ["Fonema e letra", "Encontros vocálicos"], [A("Fonema e letra"), A("Encontros vocálicos")]),
    ("fonologia", "Fonologia", ["Encontros consonantais e dígrafos", "Divisão silábica e tonicidade"],
     [A("Encontros consonantais e dígrafos"), A("Divisão silábica e tonicidade")]),
]

CAPS_SEM = [("1", "Leitura e interpretação", LEITURA), ("3", "Morfologia", MORFO),
            ("6", "Semântica e estilística", SEMEST), ("7", "Produção de texto", PRODUCAO)]
# Com a gramática: o capítulo 2 vai por último (coluna "Ordem" do plano.md da apostila: revisão gramatical = 5).
CAPS_COM = CAPS_SEM + [("2", "Fonologia e ortografia", GRAMATICA)]


def medir(fontes):
    pal = tab = 0
    det = []
    for f in fontes:
        if f not in IDX:
            raise SystemExit(f"bloco não achado: {f}")
        p, t = IDX[f]
        pal += p
        tab += t
        det.append(("P " + f[1] + ": " if f[0] == "P" else "A: ") + f[-1] + f" {p}")
    return pal, tab, det


def montar(caps, rotulo):
    out, n_partes, linhas = [], 0, []
    for n, nome, partes in caps:
        cap = {"n": n, "t": nome, "partes": []}
        por_sub = {}
        for sub, t, top, fontes in partes:
            por_sub[t] = por_sub.get(t, 0) + 1
        vistos = {}
        for sub, t, top, fontes in partes:
            vistos[t] = vistos.get(t, 0) + 1
            pal, tab, det = medir(fontes)
            n_partes += 1
            rot = f"Parte {vistos[t]} de {por_sub[t]}" if por_sub[t] > 1 else "Parte única"
            alerta = "  << acima de 850" if pal > 850 else ""
            linhas.append(f"{n_partes:2d}. {t} · {rot}: {pal} pal.{f' + {tab} lin. de tabela' if tab else ''}{alerta}\n      " + " · ".join(det))
            cap["partes"].append({"sub": sub, "t": t, "top": top, "st": ""})
        out.append(cap)
    print(f"\n## {rotulo}: {n_partes} partes (cerca de {n_partes * 20 // 60} h {n_partes * 20 % 60:02d} min)")
    print("\n".join(linhas))
    return out


res = {
    "sem-gramatica-normativa": montar(CAPS_SEM, "Versão A · sem a gramática normativa (só o edital)"),
    "com-gramatica-normativa": montar(CAPS_COM, "Versão B · com a gramática normativa (decisão de 12/10/2026)"),
}
Path(sys.argv[2]).write_text(json.dumps(res, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
print(f"\ngravado: {sys.argv[2]}")
