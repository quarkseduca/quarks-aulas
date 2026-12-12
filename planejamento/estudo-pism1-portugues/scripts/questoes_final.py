#!/usr/bin/env python3
"""Gera cronograma-final.json (valor final de "pism1/portugues": a versão "sem-gramatica-normativa" do
cronograma-proposta.json com "pism" e "questoes" em cada capítulo) e sobras.json, e confere que as 49 dos blocos
e as 27 sobras não se repetem. Não mexe no cronograma.json. Uso: python3 questoes_final.py"""
import collections, json, os, sys
AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, AQUI)
from questoes_ler import oficiais
import questoes_pism1 as m

PASTA = os.path.dirname(AQUI)


# No bloco, o "sub" é sempre um subcapítulo do capítulo (como na Literatura). O bloco de Morfologia junta questões de
# referente de pronome que o banco põe em Coesão (0104, 0032) e em Funções (0105): ligam-se à parte de Pronomes.
SUB_NO_BLOCO = {'POR-0104': 'Pronomes', 'POR-0105': 'Pronomes'}


def item(Q, c, bloco=False):
    s = SUB_NO_BLOCO.get(c) if bloco else None
    return {'ed': Q[c]['ed'], 'q': Q[c]['q'], 'cod': c, 'sub': s or m.NOME[m.D[c][1]]}


def main():
    Q = oficiais()
    m.conferir(Q)
    base = json.load(open(os.path.join(PASTA, 'cronograma-proposta.json'), encoding='utf-8'))['sem-gramatica-normativa']
    subs_por_cap = {c['n']: {p['t'] for p in c['partes']} for c in base}
    final = []
    for cap in base:
        n = cap['n']
        blocos = [{'q': [item(Q, c, True) for c in b]} for b in m.BLOCOS.get(n, [])]
        for b in blocos:
            for it in b['q']:
                assert it['sub'] in subs_por_cap[n], (n, it)
        novo = {'n': n, 't': cap['t'], 'pism': ''}
        if blocos:
            novo['questoes'] = blocos
        novo['partes'] = cap['partes']
        final.append(novo)
    assert len(final) == 4 and sum(len(c['partes']) for c in final) == 26
    usados = [it['cod'] for c in final for b in c.get('questoes', []) for it in b['q']]
    sob = collections.OrderedDict()
    val = [c for c in sorted(Q, key=lambda c: (Q[c]['ed'], Q[c]['q'].startswith('lp'), Q[c]['q'])) if m.D[c][2] == 'I']
    todas_subs = {p['t'] for c in final for p in c['partes']}
    for c in val:
        if c in usados:
            continue
        s = m.NOME[m.D[c][1]]
        assert s in todas_subs, (c, s)
        sob.setdefault(s, []).append(item(Q, c))
    sobras = [it['cod'] for v in sob.values() for it in v]
    tudo = usados + sobras
    rep = [c for c, k in collections.Counter(tudo).items() if k > 1]
    assert not rep, rep
    assert len(usados) == 49 and len(sobras) == 27 and set(tudo) == set(val), (len(usados), len(sobras))
    json.dump(final, open(os.path.join(PASTA, 'cronograma-final.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    json.dump(sob, open(os.path.join(PASTA, 'sobras.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(f'blocos: {sum(len(c.get("questoes", [])) for c in final)} arquivos, {len(usados)} questões; sobras: {len(sobras)}; '
          f'repetidas: 0; válidas cobertas: {len(set(tudo))} de {len(val)}')
    for c in final:
        print(f'  cap {c["n"]} {c["t"]}: {len(c["partes"])} partes, blocos ' + str([len(b["q"]) for b in c.get("questoes", [])]))


if __name__ == '__main__':
    main()
