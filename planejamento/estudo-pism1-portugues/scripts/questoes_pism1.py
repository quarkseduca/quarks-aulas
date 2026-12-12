#!/usr/bin/env python3
"""Oficiais de Língua Portuguesa do PISM I (84): habilidade do edital atual, subcapítulo dos slides, situação,
fronteira com a Literatura, blocos "Questões do PISM" e sobras. Só leitura do cérebro (e da cópia do banco, se dada).
Estudo de 12/12/2026. Uso: python3 questoes_pism1.py [--md] [--banco banco_por.json]"""
import collections, json, math, sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from questoes_ler import oficiais

# Subcapítulos dos slides (cronograma "pism1/portugues"): siglas
NOME = {'G': 'Gêneros textuais', 'T': 'Tipologia textual', 'C': 'Coesão e coerência', 'I': 'Inferências e implícitos',
        'F': 'Figuras de linguagem', 'V': 'Variação linguística', 'Fu': 'Funções da linguagem', 'A': 'Argumentação',
        'P': 'Pronomes', 'S': 'Semântica', 'E': 'Estilística', 'R': 'Redação', '-': '—'}
CAP = {'G': '1', 'T': '1', 'C': '1', 'I': '1', 'F': '1', 'V': '1', 'Fu': '1', 'A': '1', 'P': '3', 'S': '6', 'E': '6', 'R': '7'}

# código: (habilidades do edital atual, subcapítulo dos slides, situação, texto-base literário?, nota)
# situação: I = Módulo I atual; II = Módulo II (slides do PISM II); nenhum = em nenhum módulo
D = {
 # 2016: blog sobre procrastinação (q01-q05); crônica de Antonio Prata (lp-a1, lp-a2)
 'POR-0102': ('1, 7', 'T', 'I', '', ''),
 'POR-0103': ('3, 5', 'I', 'I', '', 'nível 1'),
 'POR-0104': ('2', 'C', 'I', '', 'gabarito alterado após recurso (D); a 1ª leitura vai para "recompensa"'),
 'POR-0105': ('6', 'Fu', 'I', '', 'discutível: C ("chamar a atenção") próxima de B'),
 'POR-0106': ('1, 7', 'T', 'I', '', 'banco: Verbos (subcap. do Mód. II); cobra o valor do imperativo no gênero'),
 'POR-0107': ('5', 'I', 'I', 'crônica', ''),
 'POR-0108': ('5, 7, 19', 'G', 'I', 'crônica', 'contraste de sentimentos do narrador'),
 # 2017: texto de saúde + tabela de treino; crônica de Verissimo
 'POR-0085': ('7, 1', 'C', 'I', '', 'função da pergunta inicial (progressão)'),
 'POR-0086': ('21', '-', 'II', '', 'locução verbal, auxiliar, sujeito e complemento: Verbos (PISM II 3.2)'),
 'POR-0087': ('5, 7', 'I', 'I', '', ''),
 'POR-0088': ('17, 5', 'G', 'I', '', 'tabela'),
 'POR-0089': ('5, 17', 'I', 'I', '', ''),
 'POR-0090': ('5, 6', 'I', 'I', 'crônica', 'contexto: Lacerda e a política dos anos 1950-60'),
 'POR-0091': ('22 (7)', '-', 'II', 'crônica', 'relação de causa + conector: coesão sequencial (PISM II 1.3)'),
 # 2018: gírias (texto + figuras); Carl Sagan
 'POR-0071': ('5, 9', 'V', 'I', '', ''),
 'POR-0072': ('4, 5', 'V', 'I', '', ''),
 'POR-0073': ('8, 9', 'V', 'I', '', ''),
 'POR-0074': ('18, 5', 'F', 'I', '', 'eufemismo definido no enunciado'),
 'POR-0075': ('22 (21)', '-', 'II', '', 'gerúndio com valor adverbial: formas nominais (fora do plano) e relação lógica (hab. 22)'),
 'POR-0076': ('5, 4', 'I', 'I', '', 'resposta UFJF escreve "Carl Segan"'),
 'POR-0077': ('2, 9', 'P', 'I', '', '"onde" pela norma-padrão: pronome relativo (PISM I 3.3)'),
 # 2019: entrevista sobre silêncios (lp); Yoko Ono, Grapefruit (q)
 'POR-0064': ('6, 1', 'T', 'I', 'instruções poéticas', 'imperativo = sugestão'),
 'POR-0065': ('21 (9)', '-', 'II', 'instruções poéticas', 'formação do imperativo (tu × você): Verbos (PISM II 3.2)'),
 'POR-0066': ('18, 5', 'F', 'I', 'instruções poéticas', 'discutível: C defensável (nota do Quarks no cérebro)'),
 'POR-0067': ('2? (20)', '-', 'nenhum', 'instruções poéticas', 'artigo definido × indefinido: Artigo está fora dos dois planos'),
 'POR-0068': ('22, 20', '-', 'II', 'instruções poéticas', 'valor das preposições "de" × "para": Preposição (PISM II 3.1)'),
 'POR-0069': ('7? (21)', '-', 'II', '', 'ponto e vírgula na enumeração: Pontuação (PISM II 4.6)'),
 'POR-0070': ('17, 12', 'R', 'I', '', 'síntese com paráfrase'),
 # 2020: memes (q); biografia de Júlia Lopes de Almeida (lp)
 'POR-0050': ('5', 'I', 'I', '', ''),
 'POR-0051': ('1, 7', 'T', 'I', '', 'listagem de características (não é injunção pura)'),
 'POR-0052': ('6, 9', 'V', 'I', '', ''),
 'POR-0053': ('5', 'I', 'I', '', ''),
 'POR-0054': ('5, 7', 'I', 'I', '', ''),
 'POR-0055': ('21 (4)', '-', 'II', '', 'presente histórico: Verbos (PISM II 3.2 ensina)'),
 'POR-0056': ('3, 5, 6', 'A', 'I', '', ''),
 # 2021: wikiHow ativista; post e tirinha; fala de Paloma; panfleto
 'POR-0036': ('5', 'I', 'I', '', ''),
 'POR-0037': ('1', 'T', 'I', '', ''),
 'POR-0038': ('5', 'I', 'I', '', 'pressuposto de "até"'),
 'POR-0039': ('1, 7', 'T', 'I', '', 'banco: Verbos (subcap. do Mód. II); cobra o imperativo no tutorial'),
 'POR-0040': ('8, 13', 'I', 'I', '', ''),
 'POR-0041': ('2', 'P', 'I', '', 'referência de "nós" e "vocês" (banco: Coesão referencial)'),
 'POR-0042': ('1, 7', 'T', 'I', '', 'produção: panfleto com lacunas (figura)'),
 # 2022: post sobre plágio; El País "plagiável"; print da live; tuíte
 'POR-0029': ('1, 16', 'G', 'I', '', ''),
 'POR-0030': ('7, 1', 'T', 'I', '', 'V/F, nível 4'),
 'POR-0031': ('5, 15', 'I', 'I', '', 'banco: Estrutura e formação (Mód. II); o enunciado dá o sentido do sufixo'),
 'POR-0032': ('2', 'P', 'I', '', 'referente de "ele" (banco: Coesão)'),
 'POR-0033': ('8, 13', 'I', 'I', '', ''),
 'POR-0034': ('17, 12', 'R', 'I', '', 'banco: Intertextualidade › Paródia e paráfrase (Mód. II); é paráfrase como síntese'),
 'POR-0035': ('8, 13, 14', 'I', 'I', '', ''),
 # 2023: palestra de Darcilia Simões; tirinha; postagens @academique
 'POR-0022': ('5, 16', 'R', 'I', '', 'pesquisa e tomada de notas (estudo e pesquisa)'),
 'POR-0023': ('8, 7', 'I', 'I', '', ''),
 'POR-0024': ('1, 14', 'T', 'I', '', ''),
 'POR-0025': ('5, 17', 'R', 'I', '', 'revisão do rascunho (processo de escrita)'),
 'POR-0026': ('1, 7', 'T', 'I', '', ''),
 'POR-0027': ('16, 17', 'R', 'I', '', ''),
 'POR-0028': ('17, 16, 8', 'R', 'I', '', ''),
 # 2024: notícia e ofício do Vasco; poema de Conceição Evaristo; Djamila Ribeiro; charge de Benett
 'POR-0015': ('14, 1', 'G', 'I', '', ''),
 'POR-0016': ('9, 6', 'V', 'I', '', 'variação histórica (grafias de 1924)'),
 'POR-0017': ('3, 5', 'A', 'I', '', ''),
 'POR-0018': ('18, 7', 'F', 'I', 'poema (C. Evaristo)', 'banco: Estilística › Recursos expressivos (plano: Mód. II); hab. 18 é do Mód. I'),
 'POR-0019': ('18', 'F', 'I', 'poema (C. Evaristo)', ''),
 'POR-0020': ('1, 7, 6', 'Fu', 'I', '', 'efeito do imperativo nos títulos'),
 'POR-0021': ('8, 13', 'G', 'I', '', 'charge'),
 # 2025: canção de Emicida; post; mães solo; Marcuschi e relatos de domésticas
 'POR-0008': ('5, 13', 'I', 'I', 'canção (Emicida)', ''),
 'POR-0009': ('4, 12', 'E', 'I', 'canção (Emicida)', 'discurso direto'),
 'POR-0010': ('18, 8', 'F', 'I', 'canção (Emicida)', ''),
 'POR-0011': ('9, 6', 'V', 'I', '', 'fala × escrita (Marcuschi), nível 4'),
 'POR-0012': ('18 (20)', 'E', 'I', '', 'diminutivo pejorativo; plano põe Recursos expressivos no Mód. II'),
 'POR-0013': ('5, 12', 'I', 'I', '', '"babysitter às avessas"'),
 'POR-0014': ('5, 3', 'I', 'I', '', ''),
 # 2026: reportagem sobre IA; notícia de Alaina; charge do Cerrado; charge e foto; tabela
 'POR-0001': ('4, 15', 'G', 'I', '', 'banco: Pontuação (Mód. II); cobra aspas, pergunta e discurso direto na notícia'),
 'POR-0002': ('8, 13', 'I', 'I', '', 'charge'),
 'POR-0003': ('5, 14', 'I', 'I', '', ''),
 'POR-0004': ('17, 7', 'R', 'I', '', 'síntese do quadro de orientações'),
 'POR-0005': ('17, 5', 'G', 'I', '', 'tabela'),
 'POR-0006': ('8, 13', 'I', 'I', '', 'alt. D "Iinteligência", B e D "demostrando": conferir no PDF'),
 'POR-0007': ('8, 5, 17', 'I', 'I', '', ''),
 # 2027 (gabarito preliminar): brain rot; charge do gato e do cachorro; canção de Céu; detox
 'POR-3112': ('5, 14', 'I', 'I', '', 'gabarito preliminar'),
 'POR-3113': ('12, 4, 7', 'E', 'I', '', 'banco: Intertextualidade (Mód. II); função da citação; E tentadora; gabarito preliminar'),
 'POR-3114': ('18, 8', 'F', 'I', '', 'gabarito preliminar'),
 'POR-3115': ('13, 8', 'I', 'I', '', 'gabarito preliminar'),
 'POR-3116': ('18, 19', 'S', 'I', 'canção (Céu)', 'metáfora "amor pixelado"; gabarito preliminar'),
 'POR-3117': ('18, 2', 'S', 'I', 'canção (Céu)', '"nós" substantivo × pronome; gabarito preliminar'),
 'POR-3118': ('18, 8, 5', 'S', 'I', '', '"detox" sentido original × figurado; gabarito preliminar'),
}
# Fronteira: a situação proposta depende de uma leitura do edital (decisão do dono)
FRONTEIRA = {
 'POR-0091': 'hab. 22 (Mód. II, coesão sequencial: causa) × hab. 7 (Mód. I, "relações lógico-discursivas")',
 'POR-0055': 'hab. 21 (Mód. II, tempo verbal) × hab. 4 (Mód. I, "marcadores de tempo verbal" no discurso do outro)',
 'POR-0069': 'Pontuação não é citada no edital; o plano do PISM II a pôs no Mód. II (hab. 21 e 4); a hab. 7 do Mód. I também serviria',
 'POR-0075': 'formas nominais estão fora dos dois planos; a relação de modo é coesão sequencial (hab. 22, Mód. II)',
 'POR-0067': 'artigo está fora dos dois planos; a determinação pode ser lida como coesão referencial (hab. 2, Mód. I)',
 'POR-0012': 'hab. 18 (Mód. I, "outros recursos linguísticos expressivos") × hab. 20 (Mód. II, seleção lexical); o plano pôs Recursos expressivos no Mód. II',
 'POR-0018': 'idem (recurso gráfico num poema: hab. 18 do Mód. I, sem dúvida maior)',
}
# Blocos "Questões do PISM" (capítulo -> blocos), recentes primeiro, texto compartilhado junto
BLOCOS = {
 '1': [['POR-3112', 'POR-3114', 'POR-3115', 'POR-0002', 'POR-0006'],
       ['POR-0003', 'POR-0001', 'POR-0005', 'POR-0007', 'POR-0008', 'POR-0010'],
       ['POR-0015', 'POR-0016', 'POR-0017', 'POR-0011', 'POR-0013', 'POR-0014'],
       ['POR-0018', 'POR-0019', 'POR-0021', 'POR-0024', 'POR-0026'],
       ['POR-0029', 'POR-0030', 'POR-0031', 'POR-0033', 'POR-0035'],
       ['POR-0036', 'POR-0037', 'POR-0038', 'POR-0039', 'POR-0040', 'POR-0042']],
 '3': [['POR-0104', 'POR-0105', 'POR-0032', 'POR-0041', 'POR-0077']],
 '6': [['POR-0009', 'POR-0012', 'POR-3113', 'POR-3116', 'POR-3117', 'POR-3118']],
 '7': [['POR-0022', 'POR-0025', 'POR-0027', 'POR-0028', 'POR-0004']],
}
TITULO = {
 ('1', 0): 'charge, reportagem e texto e imagem (2027 e 2026)',
 ('1', 1): 'reportagem, notícia, tabela e canção (2026 e 2025)',
 ('1', 2): 'notícia e ofício, relatos e reportagem (2024 e 2025)',
 ('1', 3): 'poema, charge e postagem (2024 e 2023)',
 ('1', 4): 'plágio: post, reportagem e redes (2022)',
 ('1', 5): 'tutorial, post e tirinha (2021)',
 ('3', 0): 'a quem o pronome se refere',
 ('6', 0): 'sentidos, discurso do outro e recursos expressivos (2025 e 2027)',
 ('7', 0): 'estudo e pesquisa: tomada de notas, síntese e revisão (2023 e 2026)',
}
CAPNOME = {'1': 'Leitura e interpretação', '3': 'Morfologia', '6': 'Semântica e estilística', '7': 'Produção de texto'}


def conferir(Q):
    assert set(Q) == set(D), (set(Q) ^ set(D))
    assert len(Q) == 84
    usados = [c for bl in BLOCOS.values() for b in bl for c in b]
    rep = [c for c, n in collections.Counter(usados).items() if n > 1]
    assert not rep, rep
    for c in usados:
        assert D[c][2] == 'I', c
    for cap, bl in BLOCOS.items():
        for b in bl:
            assert 5 <= len(b) <= 6, b
    return usados


def main():
    Q = oficiais()
    usados = conferir(Q)
    val = [c for c in D if D[c][2] == 'I']
    sobras = [c for c in val if c not in usados]
    disc = lambda cs: sum(1 for c in cs if Q[c]['Tipo'].startswith('disc'))
    print(f'oficiais: {len(Q)} ({sum(1 for c in Q if not Q[c]["Tipo"].startswith("disc"))} obj., {disc(Q)} disc.)')
    print(f'válidas Mód. I: {len(val)} ({disc(val)} disc.); ' + '; '.join(f'{k}: {v}' for k, v in collections.Counter(D[c][2] for c in D).items()))
    print(f'fronteira: {len(FRONTEIRA)}; texto literário: {sum(1 for c in D if D[c][3])} ({sum(1 for c in val if D[c][3])} válidas)')
    print('por subcapítulo dos slides (válidas):', dict(collections.Counter(NOME[D[c][1]] for c in val)))
    print(f'nos blocos: {len(usados)} ({disc(usados)} disc.); sobras: {len(sobras)} ({disc(sobras)} disc.)')
    for cap, bl in BLOCOS.items():
        for i, b in enumerate(bl):
            print(f'  cap {cap} ({CAPNOME[cap]}) bloco {i+1}/{len(bl)}: {len(b)} q., {disc(b)} disc.: ' + ', '.join(f"{c} ({Q[c]['ed']} {Q[c]['q']})" for c in b))
    porsub = collections.defaultdict(list)
    for c in sobras:
        porsub[NOME[D[c][1]]].append(c)
    for s, cs in porsub.items():
        print(f'  sobra {s}: ' + ', '.join(f"{c} ({Q[c]['ed']} {Q[c]['q']}{', disc.' if Q[c]['Tipo'].startswith('disc') else ''})" for c in cs))
    if '--banco' in sys.argv:
        B = {q['cod']: q for q in json.load(open(sys.argv[sys.argv.index('--banco') + 1]))['questoes']}
        dif = []
        for c, x in Q.items():
            b = B.get(c)
            g = b['gabarito'] if b else None
            g = 'ABCDE'[g] if isinstance(g, int) else (g or '')
            if not b or b['fonte'] != 'PISM I' or str(b['ano']) != x['ed'] or g != x['Gabarito'] or str(b['nivel']) != x['Nível']:
                dif.append(c)
        print(f'banco: {len(Q) - len(dif)} de {len(Q)} iguais ao cérebro (fonte, ano, gabarito, nível); diferentes: {dif}; '
              f'revisadas: {sum(1 for c in Q if B.get(c, {}).get("bloqueada"))}')
    if '--md' in sys.argv:
        print()
        for c, x in sorted(Q.items(), key=lambda kv: (kv[1]['ed'], kv[1]['q'].startswith('lp'), kv[1]['q'])):
            h, s, sit, lit, nota = D[c]
            uso = next((f'bloco {cap}.{i+1}' for cap, bl in BLOCOS.items() for i, b in enumerate(bl) if c in b), 'sobra (parte)' if sit == 'I' else '—')
            st = {'I': 'Mód. I', 'II': '**Mód. II**', 'nenhum': '**nenhum**'}[sit] + (' (fronteira)' if c in FRONTEIRA else '')
            print(f"| {x['ed']} | {x['q']} | {c} | {x['Subcapítulo']} › {x['Subcapítulo 2']} | {x['Gabarito'] or '(disc.)'} | "
                  f"{'disc.' if x['Tipo'].startswith('disc') else 'obj.'} | {x['Nível']} | {x['pal']} | {h} | {NOME[s]} | {st} | {lit or '—'} | {uso} | {nota} |")


if __name__ == '__main__':
    main()
