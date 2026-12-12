#!/usr/bin/env python3
"""Lê as oficiais de Língua Portuguesa do PISM I no cérebro (só leitura) e mostra um resumo de cada uma.
Uso: python3 questoes_ler.py [--tudo] [--cod POR-0015]"""
import re, sys, glob
CER = '/home/user/quarks-cerebro/apostilas/questoes/oficiais'
CAMPOS = ['Código', 'Capítulo', 'Subcapítulo', 'Subcapítulo 2', 'Tipo', 'Nível', 'Descritor', 'Habilidade',
          'Recurso', 'Etiquetas', 'Gabarito', 'Módulo', 'Linhas']


def ler(f):
    txt = open(f, encoding='utf-8').read()
    for m in re.finditer(r'^=== (\S+)\n(.*?)(?=^=== |\Z)', txt, re.S | re.M):
        b = m.group(2)
        cab = b.split('\n--- ')[0]
        d = {'q': m.group(1)}
        for k in CAMPOS:
            r = re.search(r'^' + re.escape(k) + r':[ \t]*(.*)$', cab, re.M)
            d[k] = r.group(1).strip() if r else ''
        sec = {}
        for s in re.finditer(r'^--- (\S+)\n(.*?)(?=^--- |\Z)', b, re.S | re.M):
            sec[s.group(1)] = s.group(2).strip()
        d['sec'] = sec
        en = sec.get('enunciado', '')
        d['pal'] = len(re.findall(r'\w+', re.sub(r'!\[[^\]]*\]\([^)]*\)', '', en)))
        yield d


def oficiais():
    Q = {}
    for f in sorted(glob.glob(CER + '/pism1/*/dia1-portugues.md')):
        ano = f.split('/')[-2]
        for d in ler(f):
            d['ed'] = ano
            d['arq'] = f
            Q[d['Código']] = d
    return Q


if __name__ == '__main__':
    Q = oficiais()
    so = sys.argv[sys.argv.index('--cod') + 1] if '--cod' in sys.argv else None
    for c, d in sorted(Q.items(), key=lambda x: (x[1]['ed'], x[1]['q'])):
        if so and c != so:
            continue
        print(f"== {d['ed']} {d['q']} {c} | {d['Subcapítulo']} › {d['Subcapítulo 2']} | {d['Tipo']} | gab {d['Gabarito'] or '-'} "
              f"| nív {d['Nível']} | {d['Descritor']} | {d['Recurso']} | et: {d['Etiquetas']} | {d['pal']} pal.")
        if '--tudo' in sys.argv or so:
            en = d['sec'].get('enunciado', '')
            print(en[-900:] if not so else en)
            if 'alternativas' in d['sec']:
                print(d['sec']['alternativas'])
            if so:
                for k in ('resolução', 'resposta', 'erradas'):
                    if k in d['sec']:
                        print(f'--- {k}\n' + d['sec'][k])
            print()
