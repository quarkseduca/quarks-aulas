#!/usr/bin/env python3
"""Gera cronograma-proposta.json (valor da chave "pism2/literatura") a partir das partes abaixo e dos blocos de
questoes_pism2.py. Uso: python3 -I cronograma_pism2.py ../cronograma-proposta.json"""
import json, sys, importlib.util, os
aqui = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('q', os.path.join(aqui, 'questoes_pism2.py'))
q = importlib.util.module_from_spec(spec); spec.loader.exec_module(q)

P = lambda sub, t, *top: {"sub": sub, "t": t, "top": list(top), "st": ""}
CAPS = [
 ("6", "Romantismo", [
   P("poesia-romantica", "Poesia romântica", "O Romantismo e a nação", "Canção do exílio: a pátria pela distância", "I-Juca-Pirama e o guerreiro idealizado"),
   P("poesia-romantica", "Poesia romântica", "O indígena que lamenta a perda", "A mulher indígena na poesia", "Quem fala e quem fica em silêncio"),
 ]),
 ("7", "Realismo e Naturalismo", [
   P("realismo", "Realismo", "Do sonho à análise", "Ciência e determinismo", "Romantismo × Realismo", "Os marcos em Portugal e no Brasil"),
   P("realismo", "Realismo", "Machado e o defunto autor", "Ironia, digressão e metalinguagem", "Das negativas e o pessimismo"),
   P("realismo", "Realismo", "A crítica social em Machado", "Dom Casmurro e o narrador não confiável", "Os contos de Machado"),
   P("realismo", "Realismo", "Eça de Queirós", "Os contos e A cidade e as serras", "Eça e Machado lado a lado"),
   P("naturalismo", "Naturalismo", "O romance como laboratório", "Aluísio Azevedo e O cortiço", "O que o romance denuncia e o que reproduz"),
 ]),
 ("10", "Modernismo", [
   P("primeira-fase", "Primeira fase", "A ruptura modernista", "Bandeira contra os parnasianos: Os sapos e Poética"),
   P("primeira-fase", "Primeira fase", "Bandeira: doença, morte e humor", "O cotidiano e o olhar para o outro", "Memória e infância"),
   P("segunda-fase-poesia", "Segunda fase (poesia)", "A poesia de 30", "Drummond, o eu gauche", "No meio do caminho"),
   P("segunda-fase-poesia", "Segunda fase (poesia)", "O sentimento do mundo", "A ironia que denuncia", "Drummond e o consumo"),
   P("segunda-fase-poesia", "Segunda fase (poesia)", "Memória e Itabira", "A cidade e a serra que somem"),
   P("segunda-fase-poesia", "Segunda fase (poesia)", "Cecília Meireles", "Vinicius de Moraes", "Murilo Mendes e Mario Quintana"),
   P("terceira-fase", "Terceira fase", "Para dentro da linguagem", "Epifania e fluxo de consciência", "Clarice: o conto Amor"),
   P("terceira-fase", "Terceira fase", "A mulher, a casa e a rotina", "A hora da estrela e Macabéa", "Como achar a epifania na prova"),
   P("terceira-fase", "Terceira fase", "Lygia e o cotidiano que assusta", "O insólito e o final aberto", "Clarice e Lygia lado a lado"),
 ]),
 ("11", "Literatura contemporânea", [
   P("poesia-contemporanea", "Poesia contemporânea", "Ruptura, subjetividade e memória hoje", "Homenagem, paródia ou resposta"),
   P("poesia-contemporanea", "Poesia contemporânea", "O anjo torto na canção", "Poema curto, canção e slam", "Natureza, denúncia e memória"),
   P("literatura-indigena", "Literatura indígena", "Quem fala pelo indígena", "De personagem a autor", "Eliane Potiguara"),
   P("literatura-indigena", "Literatura indígena", "Memória, terra e outras vozes", "Indianismo e voz indígena lado a lado"),
 ]),
]

def gerar():
    out = []
    for n, t, partes in CAPS:
        cap = {"n": n, "t": t, "pism": ""}
        if n in q.BLOCOS:
            cap["questoes"] = [q.bloco_json(b) for b in q.BLOCOS[n]]
        cap["partes"] = partes
        out.append(cap)
    # conferências: cada "sub" de questão é o "t" de uma parte do mesmo capítulo
    for cap in out:
        nomes = {p["t"] for p in cap["partes"]}
        for b in cap.get("questoes", []):
            for x in b["q"]:
                if x["sub"] not in nomes:
                    # questão de outro capítulo no bloco (ex.: Poesia romântica no bloco da Literatura contemporânea)
                    print(f'aviso: {x["cod"]} no bloco do cap. {cap["n"]} tem sub "{x["sub"]}", que não é parte desse capítulo')
    return out

if __name__ == '__main__':
    dados = gerar()
    n_partes = sum(len(c["partes"]) for c in dados)
    n_blocos = sum(len(c.get("questoes", [])) for c in dados)
    print(f'{n_partes} partes, {n_blocos} blocos')
    if len(sys.argv) > 1:
        open(sys.argv[1], 'w', encoding='utf-8').write(json.dumps(dados, ensure_ascii=False, indent=1) + '\n')
