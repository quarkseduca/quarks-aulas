# Química do PISM III · estudo das questões oficiais (08/12/2026)

- **Data:** 08/12/2026. Estudo só de leitura: nenhuma parte criada, `cronograma.json` sem mudança, nada gravado no sistema.
- **Fontes lidas:** `quarks-cerebro/apostilas/questoes/oficiais/pism3/<ano>/dia2-quimica.md` (2016 a 2026) e as provas de Química do PISM I e do PISM II (`dia1-quimica.md`), procurando descritor `PISM3-Q`; `apostilas/programas/quimica-pism.txt` (Módulo III, págs. 69 a 72); `apostilas/raio-x-provas.md` (PISM III · Química); `apostilas/pism3/quimica/portal/QUESTOES-PROBLEMA.md`; títulos das lições de `apostilas/pism3/quimica/cap*.md`; `apostilas/ae/pism3/quimica/ordem.md`; os lotes de `apostilas/questoes/modelos/pism3/quimica/` (sem `ae-portal` e sem gêmeas); `cronograma.json` (`pism2/quimica`, oficiais com `"prova": "PISM III"`) e os slides de `aulas/quimica/pism1` e `pism2` (o que já foi usado).
- **Banco:** códigos, gabaritos e fontes saíram dos arquivos do cérebro (fonte da gravação no banco); a cópia do sistema não foi baixada nesta etapa.
- **Contas:** 37 conferências em Python (ΔE de pilhas, leis de velocidade e ordens, Kc e Qc, Ka, pH e pOH, balanceamentos, massas), em `/tmp/claude-0/s/833791140277/scratchpad/qui3/contas.py`. Todas batem com as respostas oficiais (os erros de digitação da banca estão na seção 3).

## Resumo em 10 linhas
1. A prova do PISM III traz **110 questões de Química** (2016 a 2026, 10 por ano). **105 são do Módulo III**; 3 são do Módulo II (QUI-0200, 0152, 0095, já nos slides do PISM II) e 2 do Módulo I (QUI-0196, já nos slides do PISM I, e QUI-0125). As provas do PISM I e do PISM II não trazem Módulo III de Química.
2. Das 105, **2 foram anuladas** (QUI-0249 e QUI-0160): sobram **103** para os slides.
3. **Por capítulo do AE:** Cinética e equilíbrio 45; Eletroquímica 17; Química orgânica 39; Átomo, radioatividade e ambiente 2.
4. **Mais cobrados:** Reações orgânicas 17, Fatores que alteram a velocidade 11, Le Chatelier 11, Isomeria 11, Velocidade 9, pH e pOH 9, Pilhas 7.
5. **Sem nenhuma oficial:** Modelos atômicos (Bohr), Polímeros e Descarte e reciclagem. Só 1: Teorias ácido-base, Radioatividade, Química ambiental.
6. **Proposta: 13 blocos com 78 oficiais** (Cinética e equilíbrio 6, Eletroquímica 2, Química orgânica 5) e **25 sobras** para as partes. Átomo, radioatividade e ambiente fica **sem bloco** (2 oficiais, que viram sobras).
7. **Subcapítulos da apostila que o AE não tem:** Metalurgia (10.4, 2 oficiais), Reações orgânicas no cotidiano (11.7, 2) e Descarte e reciclagem (13.2, 0).
8. **Além do programa:** desidratação (QUI-0218), ozonólise (QUI-0189), anti-Markovnikov (QUI-0141 C), entropia e ΔG (QUI-0193 D). Nenhum duplo gabarito.
9. **Modelo para as partes:** de 23 (Descarte) a 130 (Radioatividade) por subcapítulo, mais os Modelo Livros; aperto só em Descarte e reciclagem (23 + 9) e Funções orgânicas (30 próprias, porque as 70 do lote de bioquímica estão com o subcapítulo "Funções orgânicas" no banco).
10. Falhas (só listadas, seção 5): lotes Modelo de bioquímica gravados como "Funções orgânicas"; 7 lotes de 10 de outros módulos na pasta do PISM III; AE sem Metalurgia, Reações no cotidiano e Descarte.

## 1. Todas as oficiais da prova do PISM III (110)
| Ano | Item | Código | Tipo | Gab. | Subcapítulo no banco | Subcapítulo (slides) | Destino |
|---|---|---|---|---|---|---|---|
| 2016 | q-a1 | QUI-0260 | dis | (disc.) | Pilhas | Pilhas | bloco Eletroquímica 1 |
| 2016 | q-a2 | QUI-0261 | dis | (disc.) | Reações orgânicas | Reações orgânicas | bloco Química 2 |
| 2016 | q-a3 | QUI-0262 | dis | (disc.) | Reações orgânicas | Reações orgânicas | bloco Química 2 |
| 2016 | q-a4 | QUI-0263 | dis | (disc.) | Fatores que alteram a velocidade | Fatores que alteram a velocidade | bloco Cinética 2 |
| 2016 | q-a5 | QUI-0264 | dis | (disc.) | Princípio de Le Chatelier | Princípio de Le Chatelier | bloco Cinética 4 |
| 2016 | q06 | QUI-0255 | obj | A | Eletrólise | Eletrólise | bloco Eletroquímica 2 |
| 2016 | q07 | QUI-0256 | obj | B | Indicadores ácido-base | pH e pOH | sobra |
| 2016 | q08 | QUI-0257 | obj | B | Fatores que alteram a velocidade | Fatores que alteram a velocidade | sobra |
| 2016 | q09 | QUI-0258 | obj | D | Reações orgânicas | Reações orgânicas | sobra |
| 2016 | q10 | QUI-0259 | obj | C | Reações orgânicas | Reações orgânicas | bloco Química 3 |
| 2017 | q-a1 | QUI-0250 | dis | (disc.) | Constante de equilíbrio | Constante de equilíbrio | bloco Cinética 3 |
| 2017 | q-a2 | QUI-0251 | dis | (disc.) | Pilhas | Pilhas | bloco Eletroquímica 1 |
| 2017 | q-a3 | QUI-0252 | dis | (disc.) | Reações orgânicas | Reações orgânicas | bloco Química 3 |
| 2017 | q-a4 | QUI-0253 | dis | (disc.) | pH e pOH | pH e pOH | bloco Cinética 5 |
| 2017 | q-a5 | QUI-0254 | dis | (disc.) | Reações orgânicas | Reações orgânicas | bloco Química 3 |
| 2017 | q06 | QUI-0245 | obj | A | Constante de equilíbrio | Constante de equilíbrio | bloco Cinética 3 |
| 2017 | q07 | QUI-0246 | obj | D | Princípio de Le Chatelier | Princípio de Le Chatelier | bloco Cinética 4 |
| 2017 | q08 | QUI-0247 | obj | C | Isomeria | Isomeria | bloco Química 1 |
| 2017 | q09 | QUI-0248 | obj | E | Reações orgânicas | Reações orgânicas | bloco Química 3 |
| 2017 | q10 | QUI-0249 | obj | anulada | Princípio de Le Chatelier | — | fora: anulada pela banca |
| 2018 | q-a1 | QUI-0240 | dis | (disc.) | pH e pOH | pH e pOH | bloco Cinética 5 |
| 2018 | q-a2 | QUI-0241 | dis | (disc.) | Reações orgânicas | Reações orgânicas | bloco Química 3 |
| 2018 | q-a3 | QUI-0242 | dis | (disc.) | Oxirredução | Oxirredução | bloco Eletroquímica 1 |
| 2018 | q-a4 | QUI-0243 | dis | (disc.) | pH e pOH | pH e pOH | bloco Cinética 6 |
| 2018 | q-a5 | QUI-0244 | dis | (disc.) | Reações orgânicas | Reações orgânicas | bloco Química 3 |
| 2018 | q06 | QUI-0235 | obj | D | Oxirredução | Oxirredução | bloco Eletroquímica 1 |
| 2018 | q07 | QUI-0236 | obj | B | Isomeria | Isomeria | bloco Química 1 |
| 2018 | q08 | QUI-0237 | obj | E | Constante de equilíbrio | Constante de equilíbrio | sobra |
| 2018 | q09 | QUI-0238 | obj | C | Fatores que alteram a velocidade | Fatores que alteram a velocidade | bloco Cinética 2 |
| 2018 | q10 | QUI-0239 | obj | B | Funções orgânicas | Funções orgânicas | bloco Química 1 |
| 2019 | q-a1 | QUI-0216 | dis | (disc.) | Velocidade das reações | Velocidade das reações | bloco Cinética 1 |
| 2019 | q-a2 | QUI-0217 | dis | (disc.) | Isomeria | Isomeria | bloco Química 1 |
| 2019 | q-a3 | QUI-0218 | dis | (disc.) | Reações orgânicas | Reações orgânicas | bloco Química 4 |
| 2019 | q-a4 | QUI-0219 | dis | (disc.) | Metalurgia | Metalurgia | sobra |
| 2019 | q-a5 | QUI-0220 | dis | (disc.) | pH e pOH | pH e pOH | sobra |
| 2019 | q06 | QUI-0211 | obj | D | Eletrólise | Eletrólise | sobra |
| 2019 | q07 | QUI-0212 | obj | A | Pilhas | Pilhas | bloco Eletroquímica 1 |
| 2019 | q08 | QUI-0213 | obj | A | Fatores que alteram a velocidade | Fatores que alteram a velocidade | bloco Cinética 2 |
| 2019 | q09 | QUI-0214 | obj | C | Princípio de Le Chatelier | Princípio de Le Chatelier | sobra |
| 2019 | q10 | QUI-0215 | obj | D | Velocidade das reações | Velocidade das reações | bloco Cinética 1 |
| 2020 | q-a1 | QUI-0199 | dis | (disc.) | pH e pOH | pH e pOH | bloco Cinética 6 |
| 2020 | q-a2 | QUI-0200 | dis | (disc.) | Cadeias carbônicas | — | fora: Módulo II, já nos slides do PISM II |
| 2020 | q-a3 | QUI-0201 | dis | (disc.) | Funções orgânicas | Bioquímica | bloco Química 5 |
| 2020 | q-a4 | QUI-0202 | dis | (disc.) | Velocidade das reações | Velocidade das reações | sobra |
| 2020 | q-a5 | QUI-0203 | dis | (disc.) | Oxirredução | Oxirredução | bloco Eletroquímica 1 |
| 2020 | q06 | QUI-0194 | obj | C | Princípio de Le Chatelier | Princípio de Le Chatelier | bloco Cinética 4 |
| 2020 | q07 | QUI-0195 | obj | B | Reações orgânicas | Reações orgânicas | bloco Química 4 |
| 2020 | q08 | QUI-0196 | obj | E | Separação de misturas | — | fora: Módulo I (separação de misturas), já nos slides do PISM I |
| 2020 | q09 | QUI-0197 | obj | C | Fatores que alteram a velocidade | Fatores que alteram a velocidade | bloco Cinética 2 |
| 2020 | q10 | QUI-0198 | obj | D | Pilhas | Pilhas | sobra |
| 2021 | q-a1 | QUI-0189 | dis | (disc.) | Isomeria | Isomeria | bloco Química 1 |
| 2021 | q-a2 | QUI-0190 | dis | (disc.) | pH e pOH | pH e pOH | bloco Cinética 6 |
| 2021 | q-a3 | QUI-0191 | dis | (disc.) | Pilhas | Pilhas | bloco Eletroquímica 2 |
| 2021 | q-a4 | QUI-0192 | dis | (disc.) | Velocidade das reações | Velocidade das reações | bloco Cinética 1 |
| 2021 | q-a5 | QUI-0193 | dis | (disc.) | Princípio de Le Chatelier | Princípio de Le Chatelier | bloco Cinética 4 |
| 2021 | q06 | QUI-0184 | obj | B | Princípio de Le Chatelier | Princípio de Le Chatelier | bloco Cinética 4 |
| 2021 | q07 | QUI-0185 | obj | B | Oxirredução | Oxirredução | bloco Eletroquímica 1 |
| 2021 | q08 | QUI-0186 | obj | A | Velocidade das reações | Velocidade das reações | sobra |
| 2021 | q09 | QUI-0187 | obj | D | Isomeria | Isomeria | bloco Química 1 |
| 2021 | q10 | QUI-0188 | obj | E | Reações orgânicas | Reações orgânicas | bloco Química 4 |
| 2022 | q-a1 | QUI-0165 | dis | (disc.) | Isomeria | Isomeria | bloco Química 2 |
| 2022 | q-a2 | QUI-0166 | dis | (disc.) | Reações orgânicas | Reações orgânicas no cotidiano | bloco Química 5 |
| 2022 | q-a3 | QUI-0167 | dis | (disc.) | Reações orgânicas | Reações orgânicas | bloco Química 4 |
| 2022 | q-a4 | QUI-0168 | dis | (disc.) | Fatores que alteram a velocidade | Fatores que alteram a velocidade | sobra |
| 2022 | q-a5 | QUI-0169 | dis | (disc.) | Princípio de Le Chatelier | Princípio de Le Chatelier | bloco Cinética 5 |
| 2022 | q06 | QUI-0160 | obj | anulada | Metalurgia | — | fora: anulada pela banca |
| 2022 | q07 | QUI-0161 | obj | B | Isomeria | Isomeria | bloco Química 2 |
| 2022 | q08 | QUI-0162 | obj | D | Propriedades dos compostos orgânicos | Propriedades dos compostos orgânicos | bloco Química 5 |
| 2022 | q09 | QUI-0163 | obj | C | Reações orgânicas | Reações orgânicas | sobra |
| 2022 | q10 | QUI-0164 | obj | D | Velocidade das reações | Velocidade das reações | bloco Cinética 1 |
| 2023 | q-a1 | QUI-0148 | dis | (disc.) | Velocidade das reações | Velocidade das reações | bloco Cinética 1 |
| 2023 | q-a2 | QUI-0149 | dis | (disc.) | Pilhas | Pilhas | bloco Eletroquímica 2 |
| 2023 | q-a3 | QUI-0150 | dis | (disc.) | Reações orgânicas | Reações orgânicas | bloco Química 4 |
| 2023 | q-a4 | QUI-0151 | dis | (disc.) | pH e pOH | pH e pOH | bloco Cinética 6 |
| 2023 | q-a5 | QUI-0152 | dis | (disc.) | Hidrocarbonetos | — | fora: Módulo II, já nos slides do PISM II |
| 2023 | q06 | QUI-0143 | obj | C | Velocidade das reações | Velocidade das reações | bloco Cinética 1 |
| 2023 | q07 | QUI-0144 | obj | C | Princípio de Le Chatelier | Princípio de Le Chatelier | bloco Cinética 5 |
| 2023 | q08 | QUI-0145 | obj | D | Isomeria | Isomeria | bloco Química 2 |
| 2023 | q09 | QUI-0146 | obj | A | Pilhas | Pilhas | bloco Eletroquímica 2 |
| 2023 | q10 | QUI-0147 | obj | B | Cadeias carbônicas | Bioquímica | bloco Química 5 |
| 2024 | q-a1 | QUI-0138 | dis | (disc.) | Fatores que alteram a velocidade | Fatores que alteram a velocidade | bloco Cinética 2 |
| 2024 | q-a2 | QUI-0139 | dis | (disc.) | pH e pOH | pH e pOH | bloco Cinética 6 |
| 2024 | q-a3 | QUI-0140 | dis | (disc.) | Constante de equilíbrio | Constante de equilíbrio | bloco Cinética 4 |
| 2024 | q-a4 | QUI-0141 | dis | (disc.) | Reações orgânicas | Reações orgânicas | bloco Química 4 |
| 2024 | q-a5 | QUI-0142 | dis | (disc.) | Funções orgânicas | Bioquímica | bloco Química 5 |
| 2024 | q06 | QUI-0133 | obj | C | Produto de solubilidade | Princípio de Le Chatelier | sobra |
| 2024 | q07 | QUI-0134 | obj | C | Funções orgânicas | Bioquímica | sobra |
| 2024 | q08 | QUI-0135 | obj | D | Fatores que alteram a velocidade | Fatores que alteram a velocidade | bloco Cinética 3 |
| 2024 | q09 | QUI-0136 | obj | E | Hidrocarbonetos | Propriedades dos compostos orgânicos | bloco Química 5 |
| 2024 | q10 | QUI-0137 | obj | D | Eletrólise | Eletrólise | bloco Eletroquímica 2 |
| 2025 | q-a1 | QUI-0128 | dis | (disc.) | Metalurgia | Metalurgia | bloco Eletroquímica 2 |
| 2025 | q-a2 | QUI-0129 | dis | (disc.) | Princípio de Le Chatelier | Princípio de Le Chatelier | bloco Cinética 5 |
| 2025 | q-a3 | QUI-0130 | dis | (disc.) | Fatores que alteram a velocidade | Fatores que alteram a velocidade | bloco Cinética 3 |
| 2025 | q-a4 | QUI-0131 | dis | (disc.) | Isomeria | Isomeria | sobra |
| 2025 | q-a5 | QUI-0132 | dis | (disc.) | Isomeria | Isomeria | bloco Química 2 |
| 2025 | q06 | QUI-0123 | obj | D | Óxidos | Química ambiental | sobra |
| 2025 | q07 | QUI-0124 | obj | A | Princípio de Le Chatelier | Princípio de Le Chatelier | bloco Cinética 5 |
| 2025 | q08 | QUI-0125 | obj | C | Separação de misturas | — | fora: Módulo I (separação de misturas) |
| 2025 | q09 | QUI-0126 | obj | D | Funções orgânicas | Funções orgânicas | sobra |
| 2025 | q10 | QUI-0127 | obj | A | Velocidade das reações | Velocidade das reações | bloco Cinética 2 |
| 2026 | q-a1 | QUI-0097 | dis | (disc.) | Reações orgânicas no cotidiano | Reações orgânicas no cotidiano | sobra |
| 2026 | q-a2 | QUI-0098 | dis | (disc.) | Radioatividade | Radioatividade | sobra |
| 2026 | q-a3 | QUI-0099 | dis | (disc.) | Teorias ácido-base | Teorias ácido-base | sobra |
| 2026 | q-a4 | QUI-0100 | dis | (disc.) | Reações orgânicas | Reações orgânicas | sobra |
| 2026 | q-a5 | QUI-0101 | dis | (disc.) | Propriedades dos compostos orgânicos | Propriedades dos compostos orgânicos | sobra |
| 2026 | q06 | QUI-0092 | obj | B | Fatores que alteram a velocidade | Fatores que alteram a velocidade | bloco Cinética 3 |
| 2026 | q07 | QUI-0093 | obj | C | Oxirredução | Oxirredução | sobra |
| 2026 | q08 | QUI-0094 | obj | B | Fatores que alteram a velocidade | Fatores que alteram a velocidade | bloco Cinética 3 |
| 2026 | q09 | QUI-0095 | obj | B | Ligação covalente | — | fora: Módulo II, já nos slides do PISM II |
| 2026 | q10 | QUI-0096 | obj | A | Isomeria | Isomeria | sobra |

## 2. Por subcapítulo (103 do Módulo III, sem as anuladas)
| Capítulo | Subcapítulo | Oficiais | Nos blocos | Sobras | Modelo PISM III | Modelo Livros |
|---|---|---|---|---|---|---|
| Cinética e equilíbrio | Velocidade das reações | 9 | 7 | 2 | 90 | 30 |
| Cinética e equilíbrio | Fatores que alteram a velocidade | 11 | 9 | 2 | 110 | 22 |
| Cinética e equilíbrio | Teorias ácido-base | 1 | 0 | 1 | 70 | 6 |
| Cinética e equilíbrio | Constante de equilíbrio | 4 | 3 | 1 | 70 | 52 |
| Cinética e equilíbrio | Princípio de Le Chatelier | 11 | 9 | 2 | 66 | 40 |
| Cinética e equilíbrio | pH e pOH | 9 | 7 | 2 | 94 | 93 |
| Eletroquímica | Oxirredução | 5 | 4 | 1 | 53 | 37 |
| Eletroquímica | Pilhas | 7 | 6 | 1 | 101 | 52 |
| Eletroquímica | Eletrólise | 3 | 2 | 1 | 51 | 19 |
| Eletroquímica | Metalurgia | 2 | 1 | 1 | 62 | 16 |
| Química orgânica | Funções orgânicas | 2 | 1 | 1 | 30 | 2 |
| Química orgânica | Isomeria | 11 | 9 | 2 | 70 | 71 |
| Química orgânica | Reações orgânicas | 17 | 14 | 3 | 85 | 111 |
| Química orgânica | Polímeros | 0 | 0 | 0 | 60 | 34 |
| Química orgânica | Reações orgânicas no cotidiano | 2 | 1 | 1 | 45 | 17 |
| Química orgânica | Propriedades dos compostos orgânicos | 3 | 2 | 1 | 70 | 70 |
| Química orgânica | Bioquímica | 4 | 3 | 1 | 70 | 70 |
| Átomo, radioatividade e ambiente | Modelos atômicos | 0 | 0 | 0 | 40 | 14 |
| Átomo, radioatividade e ambiente | Radioatividade | 1 | 0 | 1 | 130 | 74 |
| Átomo, radioatividade e ambiente | Química ambiental | 1 | 0 | 1 | 60 | 5 |
| Átomo, radioatividade e ambiente | Descarte e reciclagem | 0 | 0 | 0 | 23 | 9 |

Modelo contadas pelo campo `Subcapítulo` dos lotes (bioquímica pelo nome do lote, porque o banco grava como "Funções orgânicas"). Fora do edital ou de outro módulo na mesma pasta: 7 lotes de 10 (cadeias carbônicas, hidrocarbonetos, ligação covalente, óxidos, separação de misturas, produto de solubilidade, indicadores ácido-base).

## 3. Problemas das oficiais (vão para as notas)
- QUI-0098 (2026, q-a2): única oficial de Radioatividade
- QUI-0099 (2026, q-a3): única oficial de Teorias ácido-base
- QUI-0123 (2025, q06): banco: Óxidos (Módulo I); o descritor principal é chuva ácida (PISM3-Q.26): entra em Química ambiental
- QUI-0128 (2025, q-a1): a tabela da prova traz o potencial do cobre como -0,34 V (o real é +0,34 V)
- QUI-0133 (2024, q06): equilíbrio de solubilidade qualitativo (sem Kps, que a apostila não traz): entra em Le Chatelier (sistemas abertos)
- QUI-0134 (2024, q07): banco: Funções orgânicas › Carboidratos: entra em Bioquímica
- QUI-0136 (2024, q09): banco: Hidrocarbonetos; o descritor é interações e ponto de ebulição (PISM3-Q.05): entra em Propriedades dos compostos orgânicos
- QUI-0137 (2024, q10): a semirreação i traz os estados trocados ("2 Cl-(g) -> Cl2(aq)"): explicar na resolução
- QUI-0141 (2024, q-a4): item C pede Markovnikov e anti-Markovnikov (este fora da apostila); fator de mmol já anotado no gabarito
- QUI-0142 (2024, q-a5): banco: Funções orgânicas › Proteínas e aminoácidos: entra em Bioquímica
- QUI-0147 (2023, q10): banco: Cadeias carbônicas; o assunto é proteína e aminoácidos (PISM3-Q.28): entra em Bioquímica
- QUI-0150 (2023, q-a3): nome 2,4-dimetilpent-2-eno: aviso já no banco
- QUI-0166 (2022, q-a2): sabonete e higiene (PISM3-Q.34): entra em Reações orgânicas no cotidiano; resposta oficial retificada
- QUI-0167 (2022, q-a3): resposta oficial retificada pela UFJF
- QUI-0184 (2021, q06): a prova usa seta única num equilíbrio (aviso no banco)
- QUI-0189 (2021, q-a1): item com ozonólise ("ozonólize" na prova): reação fora do edital e da apostila, com nota
- QUI-0191 (2021, q-a3): erros da banca: "Cd(OH)2(s) 2e-" (falta o "+") e "Ni(OH)3(aq)" nos dados
- QUI-0192 (2021, q-a4): item C não dá o volume; a resposta oficial supõe 1 L; resposta oficial em "mol" sem "/L"
- QUI-0193 (2021, q-a5): item D (entropia, ΔS e ΔG) além da apostila e do edital: nota "além do programa"; entropias em "cal" na prova (os valores são de J/(K·mol))
- QUI-0195 (2020, q07): a banca escreveu "clorotolueno" também nas alternativas com X = NO2 (seria cloronitrobenzeno)
- QUI-0201 (2020, q-a3): banco: Funções orgânicas › Proteínas e aminoácidos: entra em Bioquímica
- QUI-0218 (2019, q-a3): reação de eliminação (desidratação de álcool, H2SO4 a 170 °C): fora do edital e da apostila; nota "além do programa"
- QUI-0243 (2018, q-a4): item d: a banca escreveu "(0,8-10)" sem o sinal de menos; a conta certa dá pKa = 9,2
- QUI-0250 (2017, q-a1): item sobre a lei da velocidade junto com Qc: junta cinética e equilíbrio
- QUI-0256 (2016, q07): indicador (hortênsias e pH do solo): entra em pH e pOH (lição "Indicadores e a medida do pH")
- QUI-0263 (2016, q-a4): item c: a segunda expressão da resposta oficial não é lei da velocidade (o gabarito já avisa)
- QUI-0264 (2016, q-a5): mistura Le Chatelier com combustão e velocidade média; conta 6 mol de octano em 2 h = 3 mol/h

## 4. Blocos e sobras
Lista pronta em `planejamento/questoes-pism3-quimica.md` e no formato do campo `questoes` em `estudo-pism3-quimica/questoes-cronograma.json`. Critério das sobras: 1 ou 2 por subcapítulo com 3 ou mais oficiais (preferindo objetivas de um assunto só, que cabem numa parte), e a única oficial dos subcapítulos com 1 ou 2 (Teorias ácido-base, Funções orgânicas, Propriedades, Reações no cotidiano, Metalurgia, Radioatividade, Química ambiental) quando o bloco não perde o subcapítulo.

## 5. Falhas (só listadas, nada corrigido)
- Banco: os 70 Modelo do lote `pism3-quimica-bioquimica` estão com Subcapítulo "Funções orgânicas" (o certo é "Bioquímica"); QUI-0201, 0142, 0134 (oficiais de bioquímica) também estão em Funções orgânicas, e QUI-0147 em Cadeias carbônicas.
- Banco: QUI-0256 em "Indicadores ácido-base" (Módulo I) e QUI-0133 em "Produto de solubilidade" (Kps não está na apostila do PISM III); QUI-0123 em "Óxidos" e QUI-0136 em "Hidrocarbonetos", com descritor principal do Módulo III de outro subcapítulo.
- Pasta `modelos/pism3/quimica`: 7 lotes de 10 de assuntos de outros módulos (lista na seção 2).
- AE (`apostilas/ae/pism3/quimica/ordem.md`): não tem Metalurgia (10.4), Reações orgânicas no cotidiano (11.7) nem Descarte e reciclagem (13.2), que a apostila tem e a prova cobra (Metalurgia 2 oficiais; cotidiano 2).
