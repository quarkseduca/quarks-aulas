#!/usr/bin/env python3
"""Modelo PISM I de Língua Portuguesa (215, todas em modelos/pism1/portugues/) por subcapítulo dos slides,
com a situação pelo edital atual; e os lotes próximos para os subcapítulos sem Modelo PISM I.
Só leitura do cérebro (e, se dada, da lista de códigos usados nos slides). Estudo de 12/12/2026.
Uso: python3 questoes_modelos.py [--usados por_slides.txt]"""
import collections, glob, re, sys

BASE = '/home/user/quarks-cerebro/apostilas/questoes/modelos'


def lotes(padrao):
    out = {}
    for f in sorted(glob.glob(BASE + '/' + padrao)):
        txt = open(f, encoding='utf-8').read()
        hdr = txt.split('\n=== ')[0]
        fonte = (re.search(r'^Fonte:\s*(.*)$', hdr, re.M) or [0, ''])[1]
        mod = (re.search(r'^Módulo:\s*(.*)$', hdr, re.M) or [0, ''])[1]
        for m in re.finditer(r'^=== (\S+)\n(.*?)(?=^=== |\Z)', txt, re.S | re.M):
            b = m.group(2)
            g = lambda k: (re.search(r'^' + k + r':[ \t]*(.*)$', b, re.M) or [0, ''])[1].strip()
            out[g('Código')] = dict(lote=f.split('/')[-1][:-3], id=m.group(1), sub=g('Subcapítulo'), s2=g('Subcapítulo 2'),
                                   tipo=g('Tipo'), fonte=fonte, mod=mod, gemea=g('Gêmea de'))
    return out


# Situação por lote e id (m001...). Padrão: válida no subcapítulo de mesmo nome.
FORA = {  # (lote, id) -> motivo
 **{('pism1-portugues-classes-de-palavras', f'm{i:03d}'): 'Mód. II (Preposição, PISM II 3.1)' for i in (2, 3, 5, 7, 9)},
 **{('pism1-portugues-classes-de-palavras', f'm{i:03d}'): 'nenhum (Artigo fora dos dois planos)' for i in (1, 4, 6, 8, 10)},
 **{('pism1-portugues-estrutura-e-formacao-de-palavras', f'm{i:03d}'): 'Mód. II (PISM II 3.5)' for i in range(1, 11)},
 **{('pism1-portugues-pontuacao', f'm{i:03d}'): 'Mód. II (PISM II 4.6)' for i in range(1, 11)},
 **{('pism1-portugues-verbos', f'm{i:03d}'): 'Mód. II (PISM II 3.2)' for i in range(1, 31)},
 ('pism1-portugues-coesao-e-coerencia', 'm009'): 'Mód. II (conectivos, hab. 22)',
 ('pism1-portugues-argumentacao', 'm005'): 'Mód. III (estratégias de persuasão)',
 ('pism1-portugues-argumentacao', 'm006'): 'Mód. III (estratégias de persuasão)',
 **{('pism1-portugues-intertextualidade', f'm{i:03d}'): 'Mód. II (alusão, epígrafe, paródia: hab. 23)' for i in (1, 4, 8, 9, 10)},
}
RESSALVA = {  # válidas, mas dependem de uma decisão do dono
 **{('pism1-portugues-intertextualidade', f'm{i:03d}'): 'citação, paráfrase e plágio (hab. 4, 12, 17): usar em Estilística ou Redação' for i in (2, 3, 5, 6, 7)},
 **{('pism1-portugues-estilistica', f'm{i:03d}'): 'recursos expressivos (hab. 18; o plano os pôs no Mód. II)' for i in (3, 8, 10)},
 **{('pism1-portugues-funcoes-da-linguagem', f'm{i:03d}'): 'o edital não cita as funções; o plano as pôs "a conferir"' for i in range(1, 11)},
 ('pism1-portugues-redacao', 'm005'): 'reescrita de uma frase (o plano põe Reescrita no Mód. III; é paráfrase, hab. 12)',
}
SLIDE = {  # lote -> subcapítulo dos slides
 'pism1-portugues-generos-textuais': 'Gêneros textuais', 'pism1-portugues-tipologia-textual': 'Tipologia textual',
 'pism1-portugues-coesao-e-coerencia': 'Coesão e coerência', 'pism1-portugues-inferencias-e-implicitos': 'Inferências e implícitos',
 'pism1-portugues-figuras-de-linguagem': 'Figuras de linguagem', 'pism1-portugues-variacao-linguistica': 'Variação linguística',
 'pism1-portugues-funcoes-da-linguagem': 'Funções da linguagem', 'pism1-portugues-argumentacao': 'Argumentação',
 'pism1-portugues-pronomes': 'Pronomes', 'pism1-portugues-estilistica': 'Estilística', 'pism1-portugues-redacao': 'Redação',
 'pism1-portugues-intertextualidade': 'Estilística ou Redação',
}
# Subcapítulos dos slides sem Modelo PISM I: lotes próximos (com nota)
PROXIMOS = {
 'Semântica': ['pism2/portugues/pism2-portugues-semantica.md', 'pism3/portugues/pism3-portugues-semantica.md', 'if/portugues/if-portugues-semantica.md'],
 'Acentuação gráfica': ['if/portugues/if-portugues-acentuacao-grafica.md', 'if/portugues/if-portugues-acentuacao-grafica-c2.md'],
 'Ortografia': ['if/portugues/if-portugues-ortografia.md', 'pism3/portugues/pism3-portugues-ortografia.md'],
 'Hífen': [],
 'Crase': ['if/portugues/if-portugues-crase.md'],
 'Fonologia': ['cmjf6/portugues/cmjf6-lp-fonologia.md', 'cmjf6/portugues/cmjf6-lp-fonologia-reservadas.md'],
}


def main():
    M = lotes('pism1/portugues/*.md')
    assert len(M) == 215, len(M)
    assert all(x['mod'] == 'PISM I' for x in M.values())
    assert not any(x['gemea'] for x in M.values())
    chaves = {(x['lote'], x['id']) for x in M.values()}
    assert set(FORA) <= chaves and set(RESSALVA) <= chaves and not (set(FORA) & set(RESSALVA))
    val = collections.defaultdict(lambda: [0, 0, 0])  # obj, disc, ressalva
    fora = collections.defaultdict(list)
    for c, x in sorted(M.items()):
        k = (x['lote'], x['id'])
        if k in FORA:
            fora[FORA[k]].append(c)
            continue
        s = val[SLIDE[x['lote']]]
        s[1 if x['tipo'].startswith('disc') else 0] += 1
        if k in RESSALVA:
            s[2] += 1
    nv = sum(a + b for a, b, _ in val.values())
    print(f'Modelo PISM I: {len(M)}; válidas: {nv} (com ressalva: {sum(r for *_, r in val.values())}); fora: {sum(len(v) for v in fora.values())}')
    for s, (a, b, r) in sorted(val.items()):
        print(f'  {s}: {a + b} ({a} obj., {b} disc.{", " + str(r) + " com ressalva" if r else ""})')
    for k, cs in fora.items():
        print(f'  fora · {k}: {len(cs)}: {cs[0]} a {cs[-1]}' if len(cs) > 3 else f'  fora · {k}: {", ".join(cs)}')
    usados = set()
    if '--usados' in sys.argv:
        usados = {l.strip() for l in open(sys.argv[sys.argv.index('--usados') + 1]) if l.strip()}
    print('Lotes próximos (subcapítulos sem Modelo PISM I):')
    for s, fs in PROXIMOS.items():
        if not fs:
            print(f'  {s}: nenhum lote em nenhuma pasta')
        for f in fs:
            L = lotes(f)
            u = sorted(set(L) & usados)
            print(f'  {s}: {f.split("/")[-1]} ({next(iter(L.values()))["fonte"]} {next(iter(L.values()))["mod"]}): {len(L)}, '
                  f'{sum(1 for x in L.values() if x["tipo"].startswith("disc"))} disc.; já nos slides do IF: {len(u)} {u}')


if __name__ == '__main__':
    main()
