#!/usr/bin/env python3
"""Modelo PISM II de Literatura por subcapítulo dos slides (estudo de 12/12/2026). Só leitura do cérebro.
Confere que todo Modelo PISM II do cérebro tem situação e que nenhum código se repete."""
import re, glob, collections
BASE = '/home/user/quarks-cerebro/apostilas/questoes/modelos'

def faixa(a, b):
    return [f'LIT-{i:04d}' for i in range(a, b + 1)]

# válidas, por subcapítulo dos slides; "r" = com ressalva (autor de fora só como contraste ou forma)
VAL = {
 'Poesia romântica': faixa(473, 482) + ['LIT-1138', 'LIT-1169', 'LIT-1171', 'LIT-1177'],
 'Realismo': [c for c in faixa(418, 427) if c != 'LIT-0425'] + faixa(848, 857) +
             ['LIT-1158', 'LIT-1159', 'LIT-1160', 'LIT-1161', 'LIT-1172', 'LIT-1173', 'LIT-1141', 'LIT-1146',
              'LIT-1183', 'LIT-1185', 'LIT-1191', 'LIT-1193', 'LIT-1196', 'LIT-0825', 'LIT-0695', 'LIT-0697',
              'LIT-0700', 'LIT-0701'],
 'Naturalismo': ['LIT-1118', 'LIT-1119', 'LIT-1120', 'LIT-1121', 'LIT-1133', 'LIT-0819', 'LIT-0699'],
 'Primeira fase': faixa(625, 632) + ['LIT-1165', 'LIT-1167', 'LIT-1168'],
 'Segunda fase (poesia)': faixa(318, 347) + ['LIT-1166', 'LIT-1176'],
 'Terceira fase': faixa(663, 672) + ['LIT-0731', 'LIT-0735'] + faixa(1098, 1117) +
                  ['LIT-1162', 'LIT-1163', 'LIT-1164', 'LIT-1174', 'LIT-1175'],
 'Poesia contemporânea': ['LIT-0686', 'LIT-0688', 'LIT-0689'],
 'Literatura indígena': ['LIT-0958', 'LIT-0960', 'LIT-0961', 'LIT-0963', 'LIT-0965', 'LIT-0967', 'LIT-1170'],
}
RESSALVA = {  # válidas só se faltar, com nota
 'LIT-0425': 'Realismo: Iracema (Alencar, fora de todos) como contraste de Marcela',
 'LIT-0962': 'Literatura indígena: Carta de Caminha (fora de todos) como contraste de Kambeba',
 'LIT-0964': 'Literatura indígena: O guarani (fora de todos) contra Graça Graúna',
 'LIT-0888': 'Poesia romântica: "Ainda uma vez, adeus!" (Gonçalves Dias lírico-amoroso, fora do eixo indígena)',
 'LIT-0892': 'Poesia romântica: idem (escansão da redondilha maior)',
 'LIT-0897': 'Realismo: soneto de Machado (forma fixa, não o romance realista)',
 'LIT-1145': 'Realismo: história do romance com Alencar e Manuel Antônio no contraste',
 'LIT-1148': 'Realismo: crônica de Machado (gênero, não o romance)',
}
FORA = {
 'nenhum módulo: 2ª geração romântica': faixa(483, 491),
 'Módulo I: 3ª geração (Castro Alves) e Luiz Gama': faixa(492, 502),
 'nenhum módulo: Parnasianismo': faixa(868, 877),
 'nenhum módulo: Simbolismo': faixa(878, 887),
 'nenhum módulo: Pré-Modernismo (sem etiqueta no cérebro)': faixa(808, 817),
 'Módulo III: Oswald e Mário': faixa(603, 624),
 'Módulo III: Concretismo, Tropicália, Oswald e Mário (Poesia contemporânea)': ['LIT-0683', 'LIT-0684', 'LIT-0685', 'LIT-0687', 'LIT-0690', 'LIT-0691', 'LIT-0692'],
 'Módulo III: narrativa de autoria indígena (Krenak, Munduruku)': ['LIT-0959', 'LIT-0966'],
 'Teoria literária com texto de fora do Módulo II (Bilac, Cruz e Sousa, Alphonsus, Castro Alves, Casimiro, Álvares, Mário, Oswald, Lima Barreto, Graciliano, O Ateneu, Alencar, Senhora, negritude)': [
    'LIT-1153', 'LIT-1154', 'LIT-1156', 'LIT-1179', 'LIT-1180', 'LIT-1189', 'LIT-1190', 'LIT-1192',
    'LIT-0889', 'LIT-0890', 'LIT-0891', 'LIT-0893', 'LIT-0894', 'LIT-0895', 'LIT-0896',
    'LIT-0818', 'LIT-0820', 'LIT-0821', 'LIT-0822', 'LIT-0823', 'LIT-0824', 'LIT-0826', 'LIT-0827',
    'LIT-0693', 'LIT-0694', 'LIT-0696', 'LIT-0698', 'LIT-0702',
    'LIT-1122', 'LIT-1123', 'LIT-1124', 'LIT-1125', 'LIT-1126', 'LIT-1127', 'LIT-1128', 'LIT-1129',
    'LIT-1130', 'LIT-1131', 'LIT-1132', 'LIT-1134', 'LIT-1135', 'LIT-1136', 'LIT-1137'],
 'Teoria literária com texto do Quarks (neutras: descritor comum, sem autor; os slides do PISM II não têm esse capítulo)': [
    'LIT-1139', 'LIT-1140', 'LIT-1142', 'LIT-1143', 'LIT-1144', 'LIT-1147', 'LIT-1149', 'LIT-1150', 'LIT-1151',
    'LIT-1152', 'LIT-1155', 'LIT-1157', 'LIT-1178', 'LIT-1181', 'LIT-1182', 'LIT-1184', 'LIT-1186', 'LIT-1187',
    'LIT-1188', 'LIT-1194', 'LIT-1195', 'LIT-1197'],
}

def modelos_pism2():
    out = {}
    for f in sorted(glob.glob(BASE + '/*/literatura/*.md')):
        txt = open(f, encoding='utf-8').read()
        hdr = txt.split('\n=== ')[0]
        fmod = (re.search(r'^Módulo:\s*(.*)$', hdr, re.M) or [0, ''])[1]
        for m in re.finditer(r'^=== (\S+)\n(.*?)(?=^=== |\Z)', txt, re.S | re.M):
            b = m.group(2)
            mod = (re.search(r'^Módulo:\s*(.*)$', b, re.M) or [0, fmod])[1]
            if mod == 'PISM II':
                cod = re.search(r'^Código:\s*(\S+)', b, re.M).group(1)
                tipo = re.search(r'^Tipo:\s*(\S+)', b, re.M).group(1)
                out[cod] = (f.split('/')[-1][:-3], m.group(1), tipo)
    return out

if __name__ == '__main__':
    M = modelos_pism2()
    lst = [c for v in VAL.values() for c in v] + list(RESSALVA) + [c for v in FORA.values() for c in v]
    rep = [c for c, n in collections.Counter(lst).items() if n > 1]
    assert not rep, rep
    assert set(lst) == set(M), (sorted(set(M) - set(lst)), sorted(set(lst) - set(M)))
    print(f'Modelo PISM II no cérebro: {len(M)}')
    for s, cs in VAL.items():
        d = sum(1 for c in cs if M[c][2].startswith('disc'))
        print(f'  válidas · {s}: {len(cs)} ({len(cs)-d} obj., {d} disc.)')
    print(f'  com ressalva: {len(RESSALVA)}')
    for k, cs in FORA.items():
        print(f'  fora · {k}: {len(cs)}')
