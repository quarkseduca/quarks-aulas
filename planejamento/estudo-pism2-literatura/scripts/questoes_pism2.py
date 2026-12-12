#!/usr/bin/env python3
"""Classifica as oficiais de Literatura do PISM II (e as 2 do Módulo II na prova do PISM I),
confere blocos e sobras e gera o valor de "pism2/literatura" do cronograma.
Só leitura do cérebro. Uso: python3 questoes_pism2.py [--json SAIDA]"""
import re, sys, json, glob, collections
CER = '/home/user/quarks-cerebro/apostilas/questoes/oficiais'

def ler(f):
    txt = open(f, encoding='utf-8').read()
    for m in re.finditer(r'^=== (\S+)\n(.*?)(?=^=== |\Z)', txt, re.S | re.M):
        b = m.group(2)
        g = lambda k: (re.search(r'^' + k + r':\s*(.*)$', b, re.M) or [0, ''])[1]
        en = re.search(r'--- enunciado\n(.*?)(?=^--- |\Z)', b, re.S | re.M)
        yield dict(q=m.group(1), cod=g('Código'), sub=g('Subcapítulo'), s2=g('Subcapítulo 2'), tipo=g('Tipo'),
                   gab=g('Gabarito') or '(disc.)', niv=g('Nível'), et=g('Etiquetas'), mod=g('Módulo'),
                   pal=len(re.findall(r'\w+', en.group(1))) if en else 0)

Q = {}
for f in sorted(glob.glob(CER + '/pism2/*/dia2-literatura.md')):
    for d in ler(f):
        d['ed'] = f.split('/')[-2]; Q[d['cod']] = d
for cod, ed in (('LIT-0034', '2022'), ('LIT-0014', '2025')):
    for d in ler(f'{CER}/pism1/{ed}/dia2-literatura.md'):
        if d['cod'] == cod:
            d['ed'] = 'PISM I ' + ed; Q[cod] = d

# Situação de cada oficial (estudo de 12/12/2026). Sub = subcapítulo dos slides onde a questão é ensinada.
VAL = {  # válidas no Módulo II
 'Poesia romântica': ['LIT-0113', 'LIT-0114'],
 'Realismo': ['LIT-0216', 'LIT-0217', 'LIT-0200', 'LIT-0201', 'LIT-0177', 'LIT-0178', 'LIT-0167', 'LIT-0170',
              'LIT-0171', 'LIT-0043', 'LIT-0044', 'LIT-1208', 'LIT-1209', 'LIT-1211', 'LIT-0014'],
 'Primeira fase': ['LIT-0149', 'LIT-0150', 'LIT-0080'],
 'Segunda fase (poesia)': ['LIT-0221', 'LIT-0222', 'LIT-0213', 'LIT-0214', 'LIT-0215', 'LIT-0197', 'LIT-0198',
                           'LIT-0199', 'LIT-0168', 'LIT-0115', 'LIT-0116', 'LIT-0117', 'LIT-0108', 'LIT-0109',
                           'LIT-0110', 'LIT-0078', 'LIT-0079', 'LIT-0084', 'LIT-0057', 'LIT-0047'],
 'Terceira fase': ['LIT-0059', 'LIT-0060', 'LIT-0061', 'LIT-1206', 'LIT-1207', 'LIT-0034', 'LIT-0048'],
 'Poesia contemporânea': ['LIT-0118', 'LIT-0119', 'LIT-0081', 'LIT-1205', 'LIT-0049'],
 'Literatura indígena': ['LIT-0062', 'LIT-0063', 'LIT-1210', 'LIT-0058'],
}
FORA = {
 'Módulo I (banco já diz)': ['LIT-0224', 'LIT-0082'],
 'Módulo I (proposta)': ['LIT-0220', 'LIT-0172', 'LIT-0173', 'LIT-0174', 'LIT-0223', 'LIT-0225', 'LIT-0226', 'LIT-0152', 'LIT-0153'],
 'Módulo III (banco já diz)': ['LIT-0202', 'LIT-0203', 'LIT-0169', 'LIT-0154'],
 'Módulo III (proposta)': ['LIT-0218', 'LIT-0219', 'LIT-0165', 'LIT-0120', 'LIT-0175', 'LIT-0176', 'LIT-0121', 'LIT-0166', 'LIT-0155'],
 'nenhum módulo': ['LIT-0151', 'LIT-0111', 'LIT-0112', 'LIT-0083', 'LIT-0045', 'LIT-0046'],
}
# Blocos "Questões do PISM" (capítulo -> blocos)
BLOCOS = {
 '7': [['LIT-0167', 'LIT-0216', 'LIT-0217', 'LIT-0200', 'LIT-0201', 'LIT-0014'],
       ['LIT-0043', 'LIT-0044', 'LIT-1208', 'LIT-1209', 'LIT-1211']],
 '10': [['LIT-0149', 'LIT-0150', 'LIT-0115', 'LIT-0116', 'LIT-0117'],
        ['LIT-0078', 'LIT-0079', 'LIT-0168', 'LIT-0057', 'LIT-0047', 'LIT-0084'],
        ['LIT-0213', 'LIT-0214', 'LIT-0215', 'LIT-0197', 'LIT-0198', 'LIT-0199'],
        ['LIT-0059', 'LIT-0060', 'LIT-0061', 'LIT-1206', 'LIT-1207', 'LIT-0048']],
 '11': [['LIT-0118', 'LIT-0119', 'LIT-0081', 'LIT-1205', 'LIT-0058', 'LIT-0062']],
}
SUB = {c: s for s, cs in VAL.items() for c in cs}
SUB['LIT-0063'] = 'Literatura indígena'

def main():
    todos = set(Q)
    val = set(SUB); fora = {c for cs in FORA.values() for c in cs}
    assert not (val & fora), val & fora
    falta = todos - val - fora
    assert not falta, f'sem situação: {sorted(falta)}'
    assert len(todos) == 86, len(todos)
    usados = [c for cap in BLOCOS.values() for b in cap for c in b]
    rep = [c for c, n in collections.Counter(usados).items() if n > 1]
    assert not rep, rep
    assert set(usados) <= val, set(usados) - val
    for cap in BLOCOS.values():
        for b in cap:
            assert 5 <= len(b) <= 6, b
    sobras = sorted(val - set(usados))
    print(f'oficiais: {len(todos)}; válidas: {len(val)}; fora: {len(fora)}; nos blocos: {len(usados)}; sobras: {len(sobras)}')
    for k, cs in FORA.items():
        print(f'  fora · {k}: {len(cs)}')
    for cap, bl in BLOCOS.items():
        for i, b in enumerate(bl, 1):
            disc = sum(1 for c in b if Q[c]['tipo'].startswith('disc'))
            print(f'  cap {cap} bloco {i}: {len(b)} questões, {disc} discursivas: ' + ', '.join(b))
    print('  sobras: ' + ', '.join(f"{c} ({SUB[c]})" for c in sobras))
    pal = [Q[c]['pal'] for c in val]
    print(f'  palavras do enunciado (válidas): média {sum(pal)/len(pal):.0f}, máx. {max(pal)}')
    return sobras

def bloco_json(b):
    out = []
    for c in b:
        d = Q[c]
        out.append({'ed': d['ed'], 'q': d['q'], 'cod': c, 'sub': SUB[c]})
    return {'q': out}

if __name__ == '__main__':
    main()
    if '--json' in sys.argv:
        dest = sys.argv[sys.argv.index('--json') + 1]
        json.dump({k: [bloco_json(b) for b in v] for k, v in BLOCOS.items()}, open(dest, 'w', encoding='utf-8'),
                  ensure_ascii=False, indent=1)
