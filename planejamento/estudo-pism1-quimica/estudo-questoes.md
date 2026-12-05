# Estudo · Questões de Química do PISM I para os slides

Data: 05/12/2026. Só estudo: nada foi criado nos repositórios, nada gravado no sistema.

**Regra das questões, mudada pelo dono em 05/12/2026** (`quarks-aulas/CLAUDE.md` e `quarks-cerebro/CLAUDE.md`): as questões dos slides **não precisam estar na apostila**. Podem ser oficiais ou Modelo do banco, do curso (na falta, de lote próximo, com nota). Gêmeas continuam proibidas e nenhuma questão se repete entre partes e blocos. As questões dos blocos "Questões do PISM" ficam reservadas.

**Fontes lidas:**
- As 11 provas em `quarks-cerebro/apostilas/questoes/oficiais/pism1/<ano>/dia1-quimica.md` (2016 a 2026) e as 10 questões com `Módulo: PISM I` de outras provas (`oficiais/pism2/<ano>/dia1-quimica.md`: 2016, 2017 (2), 2019, 2020, 2021 (2), 2022; `oficiais/pism3/<ano>/dia2-quimica.md`: 2020 e 2025).
- O raio-x (`apostilas/raio-x-provas.md`, seção "PISM I · Química").
- O programa (`apostilas/programas/quimica-pism.txt`, Módulo I, páginas 63 a 65; documento da COPESE de 05/2025), `apostilas/pism1/quimica/plano.md`, os capítulos `cap01` a `cap05` e `cap13` e `correcoes-2026-11-12.md`.
- O cronograma dos slides (`quarks-aulas/planejamento/cronograma.json`, `pism1/quimica`, 26 partes) e a parte pronta `aulas/quimica/pism1/modelos-atomicos.html`.
- Os lotes Modelo: `questoes/modelos/pism1/quimica/` (base, n1, n2, sala, ex), `questoes/modelos/ae-portal/pism1/quimica/`, `questoes/modelos/pism2|pism3/quimica/` (Modelo PISM I guardadas lá), `questoes/modelos/if/quimica/` e as questões do AE em `ae/pism1/quimica/questoes-ae-*`.

**Sistema (só leitura, 05/12/2026):** GET `importar.php?a=ler` (o banco inteiro: 54.214 questões, 11.264 de Química) e GET `a=repetidas&parecidas=1&disciplina=Química` (54 pares parecidos, 0 grupos iguais). Nenhuma escrita.

## Resumo em 10 linhas

1. **São 77 oficiais na prova do PISM I** (7 por ano: 5 objetivas e 2 discursivas, 2016 a 2026) e mais **10 do Módulo I em outras provas** (8 na prova do PISM II, 2 na do PISM III). Total: 87. Todas estão no banco, com ano e gabarito iguais aos do cérebro; nenhuma em par parecido; só a QUI-0102 está revisada.
2. **Anulada:** QUI-0010 (2025 q18, fenômenos). **Item anulado:** QUI-0028 (2023 disc., item B). **Gabarito ou enunciado discutível:** QUI-0007 (2026 q20: a conclusão da alternativa A também é verdadeira), QUI-0075 (2018 q10: "2 elétrons na camada K" vale para quase todo elemento) e QUI-0042 (2021 disc.: "similares às da água" induz a responder ligação de hidrogênio; a UFJF quer dipolo-dipolo).
3. **O programa atual (COPESE, 05/2025) e a apostila deixam de fora** propriedades periódicas, Lewis, geometria, polaridade, forças intermoleculares e força dos ácidos. **8 oficiais dependem só disso** (QUI-0068, 0033, 0071, 0031, 0025, 0070, 0042, 0023), mais a QUI-0170 (óxido anfótero). **7 discursivas têm um item fora** (QUI-0107, 0108, 0090, 0076, 0041, 0034, 0056). Todas são de 2016 a 2023: **de 2024 a 2026 a prova cabe inteira na apostila.**
4. **Por capítulo do cronograma:** Matéria e transformações 21 (+3 de outras provas), Estrutura atômica 21 (3 fora), Ligações químicas 17 (4 fora), Funções inorgânicas 11 (+7 de outras provas; 1 fora), Estequiometria e ambiente 7. **Estados físicos (9), Ligação covalente (7), Modelos atômicos, Tabela periódica e Química ambiental (6 cada)** são os que mais caem.
5. **Tendência desde 2023:** Química ambiental todo ano (6 questões em 4 anos, 3 só em 2025), modelos atômicos e conservação da massa pelo modelo de Dalton (2024, 2025, 2026), ligação iônica e covalente com fórmula (todo ano). Separação de misturas parou em 2020; propriedades periódicas, em 2022; forças intermoleculares, em 2023.
6. **Estilo:** nível médio 2,5 (nenhuma de nível 4); 59 palavras nas objetivas, 111 nas discursivas; contexto do dia a dia em 34 de 77; figura ou tabela em 23. Quase não há conta: densidade, $A = Z + N$, $e = Z - q$, leitura de PF e PE. **O formato que mais aparece é "assinale a CORRETA" (ou INCORRETA) com cinco frases**, e as discursivas pedem fórmula, nome, distribuição eletrônica ou explicação curta, em 2 a 4 itens.
7. **Blocos propostos:** Matéria 2 · Estrutura atômica 2 · Ligações 1 · Funções inorgânicas 2 · Estequiometria e ambiente 1. São **8 arquivos com 6 a 8 questões** e **55 oficiais**. Sobram **22 para as partes** (seção 3); ficam fora 10 (a anulada e as 9 fora do Módulo I).
8. **Choques entre o cronograma e a apostila** que mexem nas questões: o cronograma (vindo do AE) tem **Modelo de Bohr (2 partes), Eletronegatividade e Número de oxidação**, que a apostila do PISM I não ensina (Bohr é do Módulo III; eletronegatividade e Nox, do Módulo II). Para essas 4 partes não há oficial válida nem lote Modelo PISM I próprio (só 6 AE de Bohr, 2 de eletronegatividade e 19 de Nox). E **Tratamento de água** está no capítulo 1 do cronograma, mas na apostila e no banco é parte de Química ambiental.
9. **Modelo PISM I:** de 70 a 103 por subcapítulo, em todos os 18 subcapítulos da apostila (1.531 no banco, nenhuma gêmea). As do lote base (10, ou 20 e 30) têm `--- erradas`; as n1 e n2 são "só desenvolvimento". **Tratamento de água tem só cerca de 32** (base e n1, dentro de Química ambiental), o que basta. Faltas reais só nas partes de Bohr, Eletronegatividade e Nox.
10. **Não existe gêmea de oficial PISM I de Química** no banco (as 134 gêmeas de Química são "Gêmea IF"). Falha encontrada: a parte pronta `modelos-atomicos.html` não traz o código QUI- das três Modelo nas notas (seção 5).

## 1. Todas as oficiais de Química do PISM I (77 + 10)

Legenda: Mat. = Matéria e transformações, Est. = Estrutura atômica, Lig. = Ligações químicas, Fun. = Funções inorgânicas, Esteq. = Estequiometria, Amb. = Química ambiental. Classificação = a do cérebro (igual à do banco). Nível = 1 a 5. Fig. = figura, gráfico ou tabela no enunciado ou nas alternativas. Em 2016 as objetivas são q11 a q15; em 2017 e 2018, q06 a q10; de 2019 a 2026, q16 a q20. As discursivas são q-a1 e q-a2. **Fora** = depende de assunto que o programa atual e a apostila não põem no Módulo I.

| Ano | Nº | Código | Capítulo › subcapítulo › subcap. 2 | Gab. | Tipo | Nível | Fig. | Observação |
|---|---|---|---|---|---|---|---|---|
| 2016 | q11 | QUI-0102 | Est. › Modelos atômicos › Thomson | D | obj. | 2 | figura | 3 desenhos de modelo; "Rutherford-Bohr" no rótulo; revisada no banco |
| 2016 | q12 | QUI-0103 | Mat. › Separação de misturas › Destilação | B | obj. | 1 | — | dessalinização |
| 2016 | q13 | QUI-0104 | Mat. › Estados físicos › Mudanças de estado | A | obj. | 3 | 5 figuras | sublimação do gelo-seco em bolinhas |
| 2016 | q14 | QUI-0105 | Lig. › Ligação iônica › Propriedades | C | obj. | 2 | — | quem conduz corrente |
| 2016 | q15 | QUI-0106 | Est. › Tabela periódica › Famílias e blocos | C | obj. | 2 | — | óxidos de metais de transição; "bloco d" no texto; precisa saber o que é óxido (cap. 4) |
| 2016 | q-a1 | QUI-0107 | Est. › Distribuição eletrônica › Linus Pauling | (disc.) | disc. | 3 | figura | nitinol (Ni, Ti); **item b fora** (raio e energia de ionização); item c pede nome do NiS e ligação |
| 2016 | q-a2 | QUI-0108 | Est. › Tabela periódica › Grupos e períodos | (disc.) | disc. | 3 | tabela | charada "Irene"; **item b fora** (Lewis do I₂); item c pede KI e HI |
| 2017 | q06 | QUI-0085 | Fun. › Ácidos › Conceito de Arrhenius | A | obj. | 2 | tabela | 4 observações; papel de tornassol (indicador, fora da teoria, mas não decide) |
| 2017 | q07 | QUI-0086 | Mat. › Estados físicos › Mudanças de estado | C | obj. | 3 | — | mercúrio; as erradas pedem Z, nêutrons, período e distribuição (cap. 2) |
| 2017 | q08 | QUI-0087 | Lig. › Ligação covalente › Propriedades | A | obj. | 2 | — | S e Se; distratores dipolo-dipolo e London |
| 2017 | q09 | QUI-0088 | Fun. › Sais › Nomenclatura | D | obj. | 3 | — | KCl; a premissa do texto ("cargas ≥ 2 muito menos dissociados") é simplificação da banca |
| 2017 | q10 | QUI-0089 | Mat. › Separação de misturas › Extração | B | obj. | 3 | figura | cafeína do chá: extração e destilação |
| 2017 | q-a1 | QUI-0090 | Lig. › Ligação covalente › Estrutural e Lewis | (disc.) | disc. | 3 | — | H₂S; **itens b e c fora** (Lewis, geometria, forças); a e d são de Ácidos |
| 2017 | q-a2 | QUI-0091 | Est. › Distribuição eletrônica › Linus Pauling | (disc.) | disc. | 2 | — | Mariana: símbolos, Mn por subníveis, Al₂O₃ iônico, mistura |
| 2018 | q06 | QUI-0071 | Est. › Propriedades periódicas › Energia de ionização | E | obj. | 3 | — | **fora** (eletronegatividade e energia de ionização) |
| 2018 | q07 | QUI-0072 | Mat. › Separação de misturas › Destilação | B | obj. | 2 | — | "é correto" com 5 métodos |
| 2018 | q08 | QUI-0073 | Mat. › Substâncias e misturas › Sistemas e fases | E | obj. | 3 | figura | funil com azeite e salmoura |
| 2018 | q09 | QUI-0074 | Fun. › Bases › Nomenclatura | D | obj. | 2 | — | antiácidos; nomes de bases e sais |
| 2018 | q10 | QUI-0075 | Est. › Distribuição eletrônica › Camada de valência | A | obj. | 3 | — | hélio; **enunciado ambíguo** (seção 4) |
| 2018 | q-a1 | QUI-0076 | Lig. › Ligação covalente › Estrutural e Lewis | (disc.) | disc. | 3 | tabela | 4 cloretos; **itens b e c fora** (geometria do BCl₃, Lewis do SbCl₅) |
| 2018 | q-a2 | QUI-0077 | Mat. › Estados físicos › Mudanças de estado | (disc.) | disc. | 2 | tabela | GLP: etano, propano, butano |
| 2019 | q16 | QUI-0064 | Mat. › Estados físicos › Propriedades | E | obj. | 3 | tabela | plásticos que flutuam (densidade) |
| 2019 | q17 | QUI-0065 | Mat. › Separação de misturas › Destilação | E | obj. | 3 | figura | esquema com 5 operações |
| 2019 | q18 | QUI-0066 | Mat. › Estados físicos › Gráficos | C | obj. | 3 | gráfico | solda: mistura eutética |
| 2019 | q19 | QUI-0067 | Est. › Modelos atômicos › Dalton | B | obj. | 2 | — | postulado de Dalton × isótopos (precisa de Número atômico) |
| 2019 | q20 | QUI-0068 | Est. › Propriedades periódicas › Raio | B | obj. | 3 | tabela | **fora**; no banco "PISM II (prova do PISM I)" |
| 2019 | q-a1 | QUI-0069 | Fun. › Bases › Nomenclatura | (disc.) | disc. | 2 | — | antiácidos: fórmulas e condução |
| 2019 | q-a2 | QUI-0070 | Lig. › Forças intermoleculares › Dipolo permanente | (disc.) | disc. | 3 | — | **fora** (dipolo-dipolo, London) |
| 2020 | q16 | QUI-0050 | Est. › Número atômico e de massa › Íons | D | obj. | 3 | tabela periódica | Cr²⁺: 24 p, 28 n, 22 e |
| 2020 | q17 | QUI-0051 | Fun. › Ácidos › Ionização | C | obj. | 3 | — | HCl; "a água age como base" (Brönsted) na certa; sai por eliminação |
| 2020 | q18 | QUI-0052 | Lig. › Ligação covalente › Propriedades | E | obj. | 2 | — | "é correto" sobre os 3 tipos de ligação |
| 2020 | q19 | QUI-0053 | Mat. › Separação de misturas › Destilação | D | obj. | 1 | — | destilação: diferença de PE |
| 2020 | q20 | QUI-0054 | Mat. › Substâncias e misturas › Simples e composta | B | obj. | 2 | — | CO no Chile; 139 palavras |
| 2020 | q-a1 | QUI-0055 | Est. › Tabela periódica › Famílias | (disc.) | disc. | 3 | tabela periódica | elemento 119 |
| 2020 | q-a2 | QUI-0056 | Fun. › Ácidos › Nomenclatura | (disc.) | disc. | 2 | — | oxiácidos do cloro; **item C fora** (Brönsted-Lowry) |
| 2021 | q16 | QUI-0036 | Est. › Tabela periódica › Famílias | C | obj. | 2 | — | Z = 12; "ns²" (subníveis, que a apostila tem) |
| 2021 | q17 | QUI-0037 | Lig. › Ligação iônica › Propriedades | A | obj. | 3 | tabela | iônico, molecular, metal pela tabela |
| 2021 | q18 | QUI-0038 | Fun. › Ácidos › Força | E | obj. | 3 | figura + tabela | teste da lâmpada; ácido acético "pouco intenso" (ácido fraco) e fenolftaleína |
| 2021 | q19 | QUI-0039 | Est. › Modelos atômicos › Bohr | B | obj. | 2 | figura | átomo de Bohr 2-8-8-2 = Ca; resolve-se pela distribuição em camadas |
| 2021 | q20 | QUI-0040 | Mat. › Substâncias e misturas › Sistemas e fases | D | obj. | 3 | 5 figuras | octano, água e etanol |
| 2021 | q-a1 | QUI-0041 | Lig. › Ligação covalente › Estrutural e Lewis | (disc.) | disc. | 3 | — | fosfina: distribuição do P; **item B pede Lewis** |
| 2021 | q-a2 | QUI-0042 | Lig. › Forças intermoleculares › Dipolo permanente | (disc.) | disc. | 3 | — | **fora**; H₂S, dipolo-dipolo (enunciado induz erro) |
| 2022 | q16 | QUI-0029 | Mat. › Substâncias e misturas › Sistemas e fases | B | obj. | 3 | — | gasolina brasileira + água |
| 2022 | q17 | QUI-0030 | Est. › Modelos atômicos › Dalton | C | obj. | 2 | — | "é correto" sobre os modelos |
| 2022 | q18 | QUI-0031 | Est. › Propriedades periódicas › Raio | C | obj. | 3 | — | **fora** (raio); dá para chegar em C por eliminação |
| 2022 | q19 | QUI-0032 | Mat. › Estados físicos › Mudanças de estado | A | obj. | 3 | tabela | ar resfriado: PF e PE do N₂ e do O₂ |
| 2022 | q20 | QUI-0033 | Lig. › Geometria molecular › VSEPR | D | obj. | 3 | — | **fora**; no banco "PISM II (prova do PISM I)" |
| 2022 | q-a1 | QUI-0034 | Lig. › Ligação covalente › Estrutural e Lewis | (disc.) | disc. | 3 | — | metano; A Lewis (a UFJF aceitou a estrutural); **item B fora** (geometria e polaridade) |
| 2022 | q-a2 | QUI-0035 | Est. › Distribuição eletrônica › Íons | (disc.) | disc. | 2 | — | Ca²⁺ e nomes do CaCO₃ e Na₂CO₃ (cap. 4); erro de fato da banca sobre a pedra-sabão (resposta não muda) |
| 2023 | q16 | QUI-0022 | Est. › Tabela periódica › Grupos e períodos | C | obj. | 2 | — | "é correto" sobre a tabela atual |
| 2023 | q17 | QUI-0023 | Fun. › Ácidos › Força | D | obj. | 2 | — | **fora** (grau de ionização; Módulo III na apostila) |
| 2023 | q18 | QUI-0024 | Mat. › Substâncias e misturas › Sistemas e fases | C | obj. | 3 | 5 figuras | líquidos A, B e água |
| 2023 | q19 | QUI-0025 | Lig. › Forças intermoleculares › Ligação de hidrogênio | B | obj. | 3 | — | **fora** (polaridade, ligação de hidrogênio); 160 palavras |
| 2023 | q20 | QUI-0026 | Amb. › Poluição da água e tratamento | D | obj. | 2 | — | esgoto, N e P; INCORRETA: "fósforo é halogênio" (precisa da tabela) |
| 2023 | q-a1 | QUI-0027 | Lig. › Ligação iônica › Formação | (disc.) | disc. | 2 | — | NH₃, NaF, CCl₄: valência, ligação, fórmula |
| 2023 | q-a2 | QUI-0028 | Amb. › Ciclos biogeoquímicos | (disc.) | disc. | 2 | — | N₂, NO₃⁻, NH₄⁺; **item B anulado** |
| 2024 | q16 | QUI-0015 | Lig. › Ligação iônica › Fórmulas iônicas | E | obj. | 2 | — | íons dos sais; INCORRETA |
| 2024 | q17 | QUI-0016 | Mat. › Estados físicos › Mudanças de estado | D | obj. | 3 | — | fusão e ebulição da água; INCORRETA; **cita ligações de hidrogênio** (só o nome) |
| 2024 | q18 | QUI-0017 | Est. › Tabela periódica › Grupos e períodos | E | obj. | 2 | — | completar lacunas; fósforo no 3º período |
| 2024 | q19 | QUI-0018 | Mat. › Fenômenos › Evidências | C | obj. | 2 | — | bolo, café, gelo, ovo |
| 2024 | q20 | QUI-0019 | Mat. › Estados físicos › Propriedades | D | obj. | 3 | figura | 3 tubos de mesma massa (figura fora de escala, seção 4) |
| 2024 | q-a1 | QUI-0020 | Fun. › Sais › Neutralização | (disc.) | disc. | 2 | — | H₂SO₄ + Ca(OH)₂; acidente em Juiz de Fora |
| 2024 | q-a2 | QUI-0021 | Fun. › Reações inorgânicas › Balanceamento | (disc.) | disc. | 3 | figura | N₂ + O₂ em bolinhas; modelo de Dalton |
| 2025 | q16 | QUI-0008 | Est. › Modelos atômicos › Dalton | B | obj. | 3 | figura | reação em círculos |
| 2025 | q17 | QUI-0009 | Amb. › Poluição do ar | C | obj. | 2 | — | gases do solo; metano e efeito estufa |
| 2025 | q18 | QUI-0010 | Mat. › Fenômenos › Evidências | **anulada** | obj. | 3 | — | anulada pela banca (provável: "aquecimento global" e "destruição do ozônio") |
| 2025 | q19 | QUI-0011 | Amb. › Poluição da água e tratamento | E | obj. | 2 | — | ETA: sulfato de alumínio forma flocos |
| 2025 | q20 | QUI-0012 | Mat. › Estados físicos › Mudanças de estado | A | obj. | 3 | — | N₂ líquido × gás: energia cinética e interações |
| 2025 | q-a1 | QUI-0013 | Amb. › Poluição da água e tratamento | (disc.) | disc. | 3 | — | PE > 100 °C (mistura), potabilizar água de açude, íon bário (tabela) |
| 2025 | q-a2 | QUI-0014 | Fun. › Óxidos › Chuva ácida | (disc.) | disc. | 2 | — | CO₂ + H₂O; CaSO₄; átomos do HNO₃ |
| 2026 | q16 | QUI-0005 | Esteq. › Leis ponderais › Lavoisier | C | obj. | 2 | — | vinagre + bicarbonato em sistema fechado |
| 2026 | q17 | QUI-0001 | Lig. › Ligação iônica › Formação | B | obj. | 3 | — | NaCl e CuSO₄: cobre perde 1 ou 2 elétrons |
| 2026 | q18 | QUI-0003 | Lig. › Ligação metálica › Ligas | D | obj. | 2 | — | aço inox; as erradas são de ácidos, bases, sais e óxidos (cap. 4) |
| 2026 | q19 | QUI-0002 | Est. › Modelos atômicos › Rutherford | C | obj. | 2 | — | Dalton, Thomson e Rutherford |
| 2026 | q20 | QUI-0007 | Est. › Número atômico e de massa › Massa atômica | D | obj. | 3 | — | 10 g de Pb e de Al; **A também tem conclusão verdadeira** (seção 4) |
| 2026 | q-a1 | QUI-0004 | Lig. › Ligação covalente › Estrutural e Lewis | (disc.) | disc. | 3 | — | NH₃ estrutural, Ag⁺, fórmula unitária do NaCl |
| 2026 | q-a2 | QUI-0006 | Amb. › Ciclos biogeoquímicos | (disc.) | disc. | 2 | — | impermeabilização, poluentes, desmatamento |

**Do Módulo I em outras provas** (fonte no banco "PISM I (prova do PISM II)" e "PISM I (prova do PISM III)"):

| Ano | Prova e nº | Código | Classificação | Gab. | Nível | Observação |
|---|---|---|---|---|---|---|
| 2016 | PISM II q12 | QUI-0229 | Fun. › Sais › Neutralização | A | 2 | nitrato de potássio: KOH + HNO₃ |
| 2017 | PISM II q06 | QUI-0221 | Fun. › Sais › Neutralização | C | 2 | carbonato de cálcio no vazamento de H₂SO₄ |
| 2017 | PISM II q09 | QUI-0224 | Fun. › Óxidos › Chuva ácida | C | 2 | 3 equações → chuva ácida |
| 2019 | PISM II q19 | QUI-0180 | Fun. › Óxidos › Ácidos e básicos | A | 2 | CaO + H₂O → Ca(OH)₂ |
| 2020 | PISM II q16 | QUI-0170 | Fun. › Óxidos › Anfóteros | D | 3 | **fora** (óxido anfótero, fora do programa) |
| 2021 | PISM II q16 | QUI-0153 | Fun. › Óxidos › Chuva ácida | D | 2 | óxidos de S e N; "ácidos fortes" (sai por eliminação) |
| 2021 | PISM II q17 | QUI-0154 | Fun. › Reações inorgânicas › Simples troca | A | 3 | Al + HCl com íons (reatividade qualitativa, que a apostila tem) |
| 2022 | PISM II q17 | QUI-0117 | Mat. › Estados físicos › Mudanças de estado | C | 3 | seringa: água ferve com pressão menor (a apostila ensina) |
| 2020 | PISM III q08 | QUI-0196 | Mat. › Separação de misturas › Centrifugação | E | 2 | indústria do açúcar |
| 2025 | PISM III q08 | QUI-0125 | Mat. › Separação de misturas › Destilação | C | 2 | etanol de cana |

**Como os códigos foram conferidos (GET `a=ler`, 05/12/2026):**
- Os 87 códigos existem no banco, com fonte, ano e gabarito iguais aos dos arquivos do cérebro. A QUI-0010 está com gabarito vazio (anulada).
- Só a QUI-0102 está revisada (bloqueada).
- No banco: 75 com fonte "PISM I", 2 "PISM II (prova do PISM I)" (QUI-0068 e QUI-0033), 8 "PISM I (prova do PISM II)" e 2 "PISM I (prova do PISM III)".
- O GET `a=repetidas&parecidas=1&disciplina=Química` (54 pares) não traz nenhuma das 87.
- Não há gêmea de oficial PISM I de Química: as gêmeas de Química no banco são 134, todas "Gêmea IF". Nenhuma questão dos lotes do PISM I tem `Gêmea de`.

## 2. Raio-x

### 2.1 Quantas por subcapítulo e por ano (77 da prova do PISM I)

Subcapítulos na ordem do cronograma dos slides. "Out." = do Módulo I em outras provas. "Fora" = quantas da linha dependem só de assunto fora do Módulo I atual.

| Capítulo (cronograma) › subcapítulo | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | Total | disc. | Out. | Fora |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| Mat. › Estados físicos | 1 | 1 | 1 | 2 | · | · | 1 | · | 2 | 1 | · | **9** | 1 | 1 | · |
| Mat. › Substâncias e misturas | · | · | 1 | · | 1 | 1 | 1 | 1 | · | · | · | **5** | · | · | · |
| Mat. › Separação de misturas | 1 | 1 | 1 | 1 | 1 | · | · | · | · | · | · | **5** | · | 2 | · |
| Mat. › Tratamento de água (no banco: Amb.) | · | · | · | · | · | · | · | · | · | 1 | · | (1) | · | · | · |
| Mat. › Fenômenos físicos e químicos | · | · | · | · | · | · | · | · | 1 | 1 | · | **2** | · | · | 1 anul. |
| Est. › Modelos atômicos (com Bohr) | 1 | · | · | 1 | · | 1 | 1 | · | · | 1 | 1 | **6** | · | · | · |
| Est. › Número atômico e de massa | · | · | · | · | 1 | · | · | · | · | · | 1 | **2** | · | · | · |
| Est. › Distribuição eletrônica | 1 | 1 | 1 | · | · | · | 1 | · | · | · | · | **4** | 3 | · | · |
| Est. › Tabela periódica | 2 | · | · | · | 1 | 1 | · | 1 | 1 | · | · | **6** | 2 | · | · |
| Est. › Eletronegatividade (prop. periódicas) | · | · | 1 | 1 | · | · | 1 | · | · | · | · | **3** | · | · | 3 |
| Lig. › Ligação iônica | 1 | · | · | · | · | 1 | · | 1 | 1 | · | 1 | **5** | 1 | · | · |
| Lig. › Ligação covalente | · | 2 | 1 | · | 1 | 1 | 1 | · | · | · | 1 | **7** | 5 | · | · |
| Lig. › Ligação metálica | · | · | · | · | · | · | · | · | · | · | 1 | **1** | · | · | · |
| Lig. › (Forças intermoleculares, fora do cronograma) | · | · | · | 1 | · | 1 | · | 1 | · | · | · | **3** | 2 | · | 3 |
| Lig. › (Geometria molecular, fora do cronograma) | · | · | · | · | · | · | 1 | · | · | · | · | **1** | · | · | 1 |
| Fun. › Número de oxidação | · | · | · | · | · | · | · | · | · | · | · | **0** | · | · | · |
| Fun. › Ácidos | · | 1 | · | · | 2 | 1 | · | 1 | · | · | · | **5** | 1 | · | 1 |
| Fun. › Bases | · | · | 1 | 1 | · | · | · | · | · | · | · | **2** | 1 | · | · |
| Fun. › Sais | · | 1 | · | · | · | · | · | · | 1 | · | · | **2** | 1 | 2 | · |
| Fun. › Óxidos | · | · | · | · | · | · | · | · | · | 1 | · | **1** | 1 | 4 | 1 (out.) |
| Fun. › Reações inorgânicas | · | · | · | · | · | · | · | · | 1 | · | · | **1** | 1 | 1 | · |
| Esteq. › Leis ponderais | · | · | · | · | · | · | · | · | · | · | 1 | **1** | · | · | · |
| Amb. › Química ambiental | · | · | · | · | · | · | · | 2 | · | 3 | 1 | **6** | 3 | · | · |

(A linha "Tratamento de água" conta a QUI-0011, que já está em Química ambiental.)

- **Cada prova:** 5 objetivas e 2 discursivas. As 22 discursivas: Ligação covalente 5, Química ambiental 3, Distribuição eletrônica 3, Tabela periódica 2, Forças intermoleculares 2, e 1 em Estados, Iônica, Ácidos, Bases, Sais, Óxidos e Reações.
- **Mais cobrados:** Estados físicos 9; Ligação covalente 7; Modelos atômicos, Tabela periódica e Química ambiental 6 cada; Ligação iônica, Substâncias e misturas, Separação de misturas e Ácidos 5 cada.
- **Mudança de programa:** os descritores Q.10 a Q.16 (reações, conservação da massa pelo modelo de Dalton, ciclo e tratamento da água) só aparecem de 2024 em diante, e de 2024 a 2026 nenhuma questão sai da apostila atual. As 9 "fora" são de 2016 a 2023 (o próprio arquivo de 2016 avisa que o triênio 2015-2017 cobrava subníveis, bloco d, raio, energia de ionização e Lewis).
- **Níveis:** 2 de nível 1, 34 de nível 2, 41 de nível 3, nenhuma de 4 ou 5 (média 2,5; a da Física é 2,8 e a da Matemática, 3,0).
- **Gabaritos das objetivas:** C 14, D 13, B 11, E 9, A 7 (e 1 anulada).
- **Descritores mais citados:** Q.07 (valências, cátions, ânions, fórmulas, 20), Q.08 (misturas e substâncias, 20), Q.03 (Z e massa atômica pela tabela, 18), Q.06 (metais, ligas, ácidos, bases, óxidos, sais, 17). Todos os 16 descritores já caíram.

### 2.2 Temas que se repetem
- **Densidade e fases:** funil de decantação (2018, 2021, 2022, 2023: azeite e salmoura, octano/água/etanol, gasolina brasileira, líquidos A e B), plásticos que flutuam (2019), tubos com a mesma massa (2024). Sempre: quem é miscível com quem e quem fica em cima.
- **PF e PE em tabela:** em que estado está a substância a tal temperatura e qual solidifica ou liquefaz primeiro (GLP 2018, ar 2022, mercúrio 2017, charada 2016).
- **Gráfico de aquecimento:** mistura eutética (solda, 2019), patamar.
- **Estados no modelo de partículas:** sublimação do gelo-seco em bolinhas (2016), energia cinética e interações no N₂ (2025), fusão e ebulição da água (2024).
- **Separação de misturas:** destilação simples na dessalinização (2016, 2018), esquema com várias operações (2017, 2019), "baseia-se na diferença de" (2020).
- **Modelos atômicos:** "é correto" sobre Dalton, Thomson e Rutherford (2016, 2022, 2026), Dalton e a conservação da massa (2019 isótopos, 2024 disc., 2025, 2026 q16).
- **Partículas e íons pela tabela:** prótons, nêutrons e elétrons de átomo e íon (2020), massa no núcleo (2026), Ca²⁺ (2022), Ag⁺ (2026).
- **Tabela periódica:** grupo, período, família e elétrons de valência (2021, 2023, 2024), elemento 119 (2020).
- **Ligações:** iônico × molecular × metal pelas propriedades (2016, 2020, 2021), fórmula estrutural (2026; antes, Lewis), cátion e ânion pela perda ou ganho de elétrons (2023, 2024, 2026).
- **Funções:** teste da lâmpada (2017, 2019, 2020, 2021), nomes de ácidos, bases e sais do cotidiano (antiácidos 2018 e 2019, oxiácidos do cloro 2020, carbonatos 2022), neutralização com equação (2024; acidente em Juiz de Fora), chuva ácida com equação (2025; e 3 vezes na prova do PISM II).
- **Química ambiental:** tratamento de água (2025 obj. e disc.), ciclo da água e do nitrogênio (2023, 2026), poluição do solo e do ar (2023, 2025).

### 2.3 Estilo da banca
- **Tamanho:** objetivas com 59 palavras em média (de 13 a 160); discursivas com 111. Há objetivas só com o comando (2022 q18, 13 palavras; 2018 q07, 18).
- **Contexto do dia a dia** em 34 de 77: antiácidos, gás de cozinha, xampu, Mariana, vazamento de ácido em Juiz de Fora, monóxido de carbono, vinagre e bicarbonato, filtro de água.
- **Figura ou tabela** em 23 de 77. Em 2 as alternativas são desenhos (2016 q13, bolinhas; 2023 q18, frascos). A tabela periódica vem na prova desde 2018 e é usada para Z, massa atômica e grupo.
- **Quase sem conta:** densidade e volume, $A = Z + N$, $e = Z - q$, leitura de PF e PE, contagem de átomos; nunca mol nem massa molar.
- **Formato das objetivas:** "assinale a CORRETA" (ou INCORRETA) com cinco frases sobre temas diferentes em cerca de metade; associação de colunas (modelos e desenhos, fenômenos); afirmativas I a V uma vez (2023 q19).
- **Discursivas:** 2 a 4 itens independentes sobre um contexto, pedindo fórmula, nome, distribuição eletrônica, equação balanceada, tipo de ligação ou explicação curta ("Justifique").

### 2.4 Armadilhas típicas (das 220 justificativas de alternativas erradas)
- Trocar as ideias dos modelos (núcleo em Thomson, esfera maciça em Rutherford, cargas em Dalton).
- Sinal da carga: quem ganha elétron vira ânion (negativo); valência "positiva" ou "negativa" trocada.
- Fases invertidas: o mais denso fica embaixo; o etanol vai para a água, não para a gasolina.
- PF e PE: entre PF e PE é líquido; trocar quem solidifica primeiro; confundir o que muda na mudança de estado (interações, não ligações covalentes).
- Iônico conduz fundido ou em água, nunca sólido; HCl líquido puro não conduz; molecular tem PE menor.
- Tabela: ordenar por massa (Mendeleev) em vez de Z; trocar grupo e período; trocar Z com massa atômica.
- Nomes de funções: chamar NaOH de óxido, NH₃ de ácido, CO₂ de sal; hidróxido × óxido nos antiácidos.
- Generalizar demais ("exclusivamente", "sempre", "todos").

### 2.5 O que isso pede dos slides
1. **Densidade e fases como fio da Matéria:** uma tela com o funil e a regra "imiscível + menos denso em cima; miscível vira uma fase só", com animação das camadas deslizando. É o tema que mais aparece em Estados e Substâncias.
2. **Tabela de PF e PE lida numa reta de temperatura** (sólido | líquido | gás), com exemplos de "qual solidifica primeiro".
3. **Modelo de partículas** nas mudanças de estado: o que se rompe são as interações entre moléculas, nunca as ligações dentro delas (2016, 2024, 2025). Dar o nome "ligação de hidrogênio" para a água numa nota (a QUI-0016 o usa).
4. **Modelos atômicos com Dalton puxado para a conservação da massa** (bolinhas antes e depois): caiu em 2019, 2024, 2025 e 2026.
5. **Tabela periódica da prova na tela:** os exemplos devem usar a tabela como a prova dá (Z, massa atômica, grupo e período), com $A = Z + N$ e $e = Z - q$.
6. **Fórmula estrutural** e, se o dono aceitar, uma tela de fórmula de Lewis para moléculas simples (seção 6): a banca pediu Lewis 5 vezes até 2022, e a resposta oficial de 2026 desenha o par não ligante do NH₃.
7. **Teste da lâmpada** em Ligações e em Funções: iônico, molecular, metal, ácido (ionização) e base (dissociação).
8. **Nomes e fórmulas do cotidiano** (antiácidos, cal, soda, ácido muriático, bicarbonato, mármore), com equação balanceada de neutralização e de chuva ácida: as discursivas de 2024 e 2025 pedem isso.
9. **Química ambiental com discursiva:** tratamento de água (operação × processo, sulfato de alumínio), ciclo da água e intervenção humana, com o molde de resposta curta e justificada.
10. **Molde de discursiva de itens independentes** (A, B, C), como na Física, já que 22 das 77 são assim.

## 3. Blocos "Questões do PISM" por capítulo e sobras para as partes

**Critério** (o mesmo da Física e da Matemática):
- só oficiais válidas, uma por tela;
- cada arquivo com cerca de 20 min: 6 a 8 questões, até 3 discursivas (as de Química são curtas: nível 2,5 e pouca conta);
- pelo menos uma de cada subcapítulo que tem oficial, com as mais recentes e as mais típicas primeiro;
- questão que depende de um assunto posterior vai para o bloco de um capítulo posterior, nunca para uma parte anterior a esse assunto;
- as sobras vão para as partes, sem repetir questão entre partes e blocos.

Fora de tudo: QUI-0010 (anulada) e as 9 fora do Módulo I atual (QUI-0068, 0033, 0071, 0031, 0025, 0070, 0042, 0023, 0170). As 7 discursivas com um item fora entram só nas sobras, com os itens válidos (decisão do dono, seção 6).

### Matéria e suas transformações (19 válidas da prova + 3 de outras provas): **2 blocos**
| Bloco | Questões (ano) |
|---|---|
| Parte 1 de 2: estados físicos e propriedades | QUI-0012 (2025 q20), QUI-0016 (2024 q17)\*, QUI-0019 (2024 q20), QUI-0032 (2022 q19), QUI-0066 (2019 q18), QUI-0064 (2019 q16), QUI-0104 (2016 q13), QUI-0077 (2018, disc.) |
| Parte 2 de 2: substâncias, misturas e separação | QUI-0024 (2023 q18), QUI-0029 (2022 q16), QUI-0040 (2021 q20), QUI-0073 (2018 q08), QUI-0065 (2019 q17), QUI-0072 (2018 q07), QUI-0089 (2017 q10) |

\*Com nota: "ligação de hidrogênio" é o nome da interação entre moléculas de água (os tipos de interação são do PISM II).

Sobras para as partes:
- **Estados físicos, parte 2:** QUI-0117 (prova do PISM II 2022, ebulição com pressão menor; a apostila ensina que o PE cai com a pressão).
- **Substâncias e misturas:** QUI-0054 (2020 q20, substância simples e composta).
- **Separação de misturas:** QUI-0103 (2016 q12) e QUI-0196 (prova do PISM III 2020, centrifugação); de reserva, QUI-0053 (2020 q19) e QUI-0125 (prova do PISM III 2025).
- **Fenômenos físicos e químicos:** QUI-0018 (2024 q19), a única válida.
- **Tratamento de água:** nenhuma sobra (QUI-0011 e QUI-0013 estão no bloco de Estequiometria e ambiente); a parte usa Modelo.

A QUI-0086 (2017, mercúrio) foi para Estrutura atômica, porque as alternativas erradas pedem Z, nêutrons, período e distribuição.

### Estrutura atômica (14 válidas sem dependência posterior): **2 blocos**
| Bloco | Questões |
|---|---|
| Parte 1 de 2: modelos atômicos e partículas | QUI-0002 (2026 q19), QUI-0008 (2025 q16), QUI-0030 (2022 q17), QUI-0067 (2019 q19), QUI-0102 (2016 q11), QUI-0007 (2026 q20)\* |
| Parte 2 de 2: distribuição e tabela periódica | QUI-0039 (2021 q19), QUI-0075 (2018 q10)\*, QUI-0017 (2024 q18), QUI-0022 (2023 q16), QUI-0086 (2017 q07), QUI-0055 (2020, disc.) |

\*QUI-0007 e QUI-0075 entram com a nota da seção 4.

Por que esta divisão:
- A QUI-0067 (isótopos) precisa de Número atômico, e a QUI-0039 (átomo de Bohr 2-8-8-2) da distribuição em camadas: as duas ficam no bloco, não na parte de Modelos atômicos (que já está pronta, só com Modelo).
- A QUI-0075 tem alternativas sobre grupo e período, que vêm depois da Distribuição.

Sobras para as partes:
- **Número atômico e de massa, parte 1 (Íons):** QUI-0050 (2020 q16, Cr²⁺ com a tabela).
- **Tabela periódica:** QUI-0036 (2021 q16, Z = 12; usa "ns²", que a Distribuição já ensinou).
- **Distribuição eletrônica, parte 2 (Linus Pauling):** QUI-0107 (2016 disc., só o item a: Ni e Ti por subníveis), se o dono aceitar discursiva com itens cortados.
- **Modelos atômicos e Modelo de Bohr:** nenhuma sobra (a parte pronta usa só Modelo; as partes de Bohr dependem da decisão da seção 6).
- **Eletronegatividade:** nenhuma oficial válida (QUI-0071, 0068 e 0031 são do PISM II).

### Ligações químicas (11 válidas sem dependência posterior): **1 bloco**
| Bloco | Questões |
|---|---|
| Ligações químicas · Questões do PISM | QUI-0001 (2026 q17), QUI-0015 (2024 q16), QUI-0037 (2021 q17), QUI-0052 (2020 q18), QUI-0087 (2017 q08), QUI-0105 (2016 q14), QUI-0004 (2026, disc.), QUI-0027 (2023, disc.) |

Sobras para as partes:
- **Ligação iônica:** QUI-0091 (2017 disc.: Mn por subníveis, Al₂O₃ iônico, mistura heterogênea; tudo já ensinado).
- **Ligação covalente:** QUI-0108 (2016 disc., itens a, c e d: charada, KI e HI com PF e PE, família do Ne) e, se o dono aceitar a tela de Lewis, QUI-0041 (2021 disc., fosfina); de reserva, QUI-0034 (2022 disc., só o item A).
- **Ligação metálica:** nenhuma sobra (a QUI-0003 depende de Funções e vai para lá).

### Funções inorgânicas (11 da prova + 7 de outras provas; 16 válidas, mais as que juntam capítulos anteriores): **2 blocos**
| Bloco | Questões |
|---|---|
| Parte 1 de 2: ácidos, bases e sais | QUI-0003 (2026 q18), QUI-0038 (2021 q18)\*, QUI-0051 (2020 q17)\*, QUI-0074 (2018 q09), QUI-0088 (2017 q09), QUI-0221 (prova do PISM II 2017 q06), QUI-0056 (2020 disc., itens A e B)\*, QUI-0020 (2024, disc.) |
| Parte 2 de 2: óxidos, reações e revisão | QUI-0153 (prova do PISM II 2021 q16), QUI-0224 (prova do PISM II 2017 q09), QUI-0106 (2016 q15), QUI-0014 (2025, disc.), QUI-0021 (2024, disc.), QUI-0035 (2022, disc.) |

\*QUI-0038: nota sobre ácido fraco (conduz pouco) e fenolftaleína (rosa em base). QUI-0051: a palavra "base" para a água é de Brönsted (PISM III); a resposta sai por eliminação. QUI-0056: o item C (Brönsted-Lowry) fica fora, se o dono aceitar o corte.

Por que esta divisão:
- QUI-0003 (ligas, com alternativas de ácidos, bases, sais e óxidos), QUI-0106 (óxidos de metais de transição) e QUI-0035 (Ca²⁺ e nomes de carbonatos) juntam capítulos: ficam no bloco de Funções.
- O Número de oxidação não tem oficial.

Sobras para as partes:
- **Ácidos:** QUI-0085 (2017 q06, as 4 observações) e QUI-0090 (2017 disc., itens a e d: função do H₂S e condução), se o dono aceitar o corte.
- **Bases:** QUI-0069 (2019 disc., antiácidos).
- **Sais:** QUI-0229 (prova do PISM II 2016, KNO₃) e QUI-0076 (2018 disc., itens a e d: fórmulas dos cloretos e mistura homogênea), se o dono aceitar o corte.
- **Óxidos:** QUI-0180 (prova do PISM II 2019, CaO + H₂O).
- **Reações inorgânicas:** QUI-0154 (prova do PISM II 2021, Al + HCl).

### Estequiometria e ambiente (7): **1 bloco**
| Bloco | Questões |
|---|---|
| Estequiometria e ambiente · Questões do PISM | QUI-0005 (2026 q16), QUI-0009 (2025 q17), QUI-0011 (2025 q19), QUI-0026 (2023 q20), QUI-0006 (2026, disc.), QUI-0013 (2025, disc.) |

Sobra: **QUI-0028** (2023 disc., só o item A, porque a UFJF anulou o B) para a parte de Química ambiental.

A QUI-0026 (fósforo não é halogênio) e a QUI-0013 (íon bário) usam a tabela, e a QUI-0011 é de tratamento de água: por isso as três ficam aqui, no fim, mesmo que o dono mantenha Tratamento de água no capítulo 1.

**Somando tudo:** 8 arquivos de bloco com 55 oficiais (6 a 8 por arquivo; 13 discursivas). Vão para as sobras 22: QUI-0117, 0054, 0103, 0196, 0053, 0125, 0018, 0050, 0036, 0107, 0091, 0108, 0041, 0034, 0085, 0090, 0069, 0229, 0076, 0180, 0154 e 0028 (6 delas dependem de decisão do dono: 0107, 0108, 0041, 0034, 0090 e 0076). Fora: 10.

### Modelo por subcapítulo e cobertura das partes

Colunas:
- "Base" é o lote feito para a apostila (`pism1-quimica-<sub>.md`), com `--- erradas` nas objetivas (7 objetivas e 3 discursivas em cada 10).
- "n1" e "n2" são os lotes grandes (60 e 20 por subcapítulo), "só desenvolvimento", sem `--- erradas` (para a resolução do professor, o porquê de cada errada terá de ser escrito na hora).
- "AE" são as de `ae-portal`: o cabeçalho diz "Gêmeas do portal do AE", mas a fonte é Modelo PISM I e nenhuma tem `Gêmea de` (não são gêmeas de oficial; têm `--- erradas`).
- "Outras pastas" são Modelo PISM I guardadas nos lotes do PISM II e III.
- "Sala" e "Ex" são do livro de base (Modelo Livros): exercícios em sala (resolvidos, discursivos) e exercícios do livro (objetivos com erradas, quase todos).
- "IF" é o lote Modelo IF do mesmo assunto.
- As questões do AE em `ae/pism1/quimica/questoes-ae-*` (Autoral Quarks, treino rápido de uma linha) não servem para slide de questão.

Todos os códigos foram conferidos no banco (GET `a=ler`): 1.500 dos lotes PISM I estão como "Modelo PISM I", menos o lote base de Geometria molecular (10, "Modelo PISM II") e 3 do de Propriedades periódicas ("Modelo PISM II"); 44 "Modelo PISM I" estão em pastas do PISM II e III. Os 334 do livro estão como "Modelo Livros" e os 344 do IF, "Modelo IF". **Nenhuma Modelo de Química do PISM I é gêmea de oficial.**

| Subcapítulo (cronograma) | Partes | Modelo PISM I: base / n1+n2 / AE / outras pastas | Total PISM I | Sala / Ex | IF | Oficiais nas sobras | Cobre 2–4 por parte? |
|---|--:|---|--:|--:|--:|--:|---|
| Estados físicos | 2 | 10 / 60+20 / 2 / 10 | 102 | 7 / 36 | 15 | 1 | sim |
| Substâncias e misturas | 1 | 10 / 60+20 / 2 / 0 | 92 | 1 / 22 | 10 | 1 | sim |
| Separação de misturas | 1 | 10 / 60 / 3 / 10 | 83 | 0 / 14 | 13 | 2 (+2) | sim |
| Tratamento de água | 1 | 12 / ~20 / 0 / 0 (em Química ambiental › Poluição da água e tratamento) | ~32 | 0 / 3 | 10 | 0 | sim |
| Fenômenos físicos e químicos | 1 | 10 / 60 / 10 / 0 | 80 | 1 / 14 | 17 | 1 | sim |
| Modelos atômicos (pronta) | 1 | 10 / 60 / 4 / 0 | 74 | 0 / 15 | 16 | 0 | já usou QUI-0638, 0633 e 0637 |
| Modelo de Bohr | 2 | 0 / 0 / 6 / 0 | **6** | 0 / 0 | 3 | 0 | **não**: só 6 AE; o resto viria de Modelo PISM III (`pism3-quimica-modelos-atomicos-n1`) |
| Número atômico e de massa | 2 | 10 / 60+20 / 5 / 0 | 95 | 4 / 26 | 10 | 1 | sim |
| Distribuição eletrônica | 2 | 20 (10 de Pauling) / 60+20 / 3 / 0 | 103 | 4 / 14 | 19 | 0 (1) | sim |
| Tabela periódica | 1 | 10 / 60 / 0 / 0 | 70 | 0 / 23 | 25 | 1 | sim |
| Eletronegatividade | 1 | 3 (no lote de Propriedades periódicas) / 0 / 2 / 0 | **5** | 0 / 0 | 10 (prop. periódicas) | 0 | **não**: Modelo PISM II (`pism2-quimica-propriedades-periodicas-n1`) |
| Ligação iônica | 1 | 10 / 60 / 2 / 0 | 72 | 4 / 17 | 10 | 1 | sim |
| Ligação covalente | 1 | 10 / 60 / 9 / 0 | 79 | 1 / 6 | 18 | 1–2 (+1) | sim (os lotes não usam pontos de Lewis) |
| Ligação metálica | 1 | 10 / 40 / 20 / 0 | 70 | 0 / 8 | 0 | 0 | sim |
| Número de oxidação | 1 | 0 / 0 / 19 / 0 | 19 | 0 / 0 | 0 | 0 | sim, só objetivas AE (e Modelo PISM II de oxirredução); sem teoria no PISM I |
| Ácidos | 1 | 10 / 60 / 4 / 0 | 74 | 2 / 15 | 14 | 1–2 | sim (**evitar as 2 do base de Força dos ácidos**) |
| Bases | 1 | 10 / 60 / 14 / 0 | 84 | 0 / 10 | 19 | 1 | sim (evitar a de Força e solubilidade) |
| Sais | 1 | 10 / 60 / 0 / 10 | 80 | 1 / 22 | 17 | 1–2 | sim |
| Óxidos | 1 | 10 / 60 / 0 / 7 | 77 | 0 / 23 | 15 | 1 | sim |
| Reações inorgânicas | 1 | 10 / 60 / 4 / 7 | 81 | 1 / 36 | 16 | 1 | sim |
| Leis ponderais | 1 | 10 / 60 / 11 / 0 | 81 | 0 / 4 | 18 | 0 | sim |
| Química ambiental | 1 | 30 / 60 / 0 / 0 | 90 | 0 / 3 | 10 | 1 | sim |

Fora do cronograma, mas com lote base no PISM I: Forças intermoleculares (10, Modelo PISM I) e Geometria molecular (10, Modelo PISM II). Servem ao PISM II.

**Conclusão:** nos 18 subcapítulos da apostila sobram Modelo PISM I (de 70 a 103; Tratamento de água, cerca de 32), e dá para escolher por parte as do lote base (com erradas e figuras) e depois as n1, n2 e AE. **Só faltam questões nas partes que o cronograma tem e a apostila não: Modelo de Bohr (6 AE), Eletronegatividade (5) e Número de oxidação (19 AE).** Se o dono mantiver essas partes, a regra de 05/12/2026 permite completar com Modelo PISM II ou III, com nota; nunca gêmeas.

## 4. Gabaritos conferidos com conta

Todas as 55 objetivas válidas foram relidas; as abaixo pediam conta ou leitura cuidadosa.

- **QUI-0007 (2026 q20), gabarito D.** Com 10,0 g de cada metal, o número de núcleons é praticamente o mesmo: $10{,}0 / 1{,}66 \cdot 10^{-24} \approx 6{,}0 \cdot 10^{24}$, nos dois. **Mas a alternativa A também termina numa frase verdadeira:** prótons em 10 g de Al $= 10/26{,}98 \cdot 13 \approx 4{,}82$ mol; em 10 g de Pb $= 10/207{,}2 \cdot 82 \approx 3{,}96$ mol. O alumínio tem cerca de 22% mais prótons por grama. O que está errado em A é o "o que significa" (a causa). A resolução do cérebro já diz isso. **Recomendação:** usar com o gabarito D e a nota "A tem conclusão verdadeira, mas a causa está errada".
- **QUI-0075 (2018 q10), gabarito A.** "Possui 2 elétrons na camada K" vale para todo elemento com Z ≥ 2; a banca quis dizer "só na camada K" (hélio). Com essa leitura: 2 prótons, 2 elétrons (A); B falha (o He tem 2 de valência, os outros gases nobres, 8); C falha (o 1º período tem 2 elementos); E falha ($N = 4 - 2 = 2$). **Recomendação:** usar com a nota "entenda: todos os elétrons na camada K".
- **QUI-0050 (2020 q16), D:** Cr²⁺: Z = 24, $N = 52 - 24 = 28$, $e = 24 - 2 = 22$. Confere.
- **QUI-0032 (2022 q19), A:** o N₂ solidifica a −210 °C e o O₂ a −219 °C: na descida, N₂ primeiro. B, C, D e E erram o estado. Confere.
- **QUI-0019 (2024 q20), D:** volumes de 1 g: anidro $1/0{,}789 = 1{,}267$ mL; hidratado $1/0{,}812 = 1{,}232$ mL; água $1/0{,}998 = 1{,}002$ mL. Tubo mais cheio = anidro, depois hidratado, depois água. Confere. A figura exagera a diferença entre os tubos 1 e 2 (3% na conta): avisar na resolução.
- **QUI-0064 (2019 q16), E:** PS (1,05) afunda na água (1,00) e flutua na salmoura (1,14): o copo. Confere.
- **QUI-0073 (2018 q08), E:** a fase B, de baixo, é a solução aquosa (1,0 > 0,889), com água e NaCl: 2 componentes. A falha porque o sistema tem 3 componentes. Confere.
- **QUI-0040 (2021 q20), D:** octano (0,70) em cima; água e etanol, miscíveis, embaixo (figura conferida). Confere.
- **QUI-0071 (2018 q06), E** (fora): energia de ionização Zn 9,39 eV > Co 7,88 > Cu 7,73; a D erra a distribuição do Mo (falta o 5s). Confere, mas a questão fica fora.
- **QUI-0086 (2017 q07), C:** Hg (Z = 80, massa 200,6, cerca de 121 nêutrons; 6º período; 5d¹⁰, não 4d¹⁰). Só C é verdadeira. Confere.
- **QUI-0088 (2017 q09), D:** pela premissa do texto, só o KCl tem cátion e ânion de carga 1. A premissa é uma simplificação (o Na₂SO₄ também se dissocia bem e libera 2 Na⁺), mas a questão pede para usá-la. Confere com o texto; vale uma nota.
- **QUI-0042 (2021 disc.):** a resposta oficial (dipolo-dipolo) está certa, mas "interações similares às da água" leva o aluno à ligação de hidrogênio. Fica fora do Módulo I de qualquer jeito.

Nenhum gabarito oficial está errado pela conta. O banco e o cérebro concordam em todos.

## 5. Falhas encontradas (não corrigidas: estudo só de leitura)

1. **`quarks-aulas/aulas/quimica/pism1/modelos-atomicos.html`:** as notas das três questões não trazem o código do banco, contra a regra "sempre com o código do banco na nota" (`quarks-aulas/CLAUDE.md`). Só o comentário do cabeçalho cita o lote (m009, m004 e m008). Os códigos são **QUI-0638 (m009), QUI-0633 (m004) e QUI-0637 (m008)**. A Física do PISM I põe "Questão Modelo PISM I: lote …, m001, FIS-1227." em cada nota.
2. **Lote base `pism1-quimica-propriedades-periodicas.md`:** está na pasta do PISM I, mas 3 das 10 estão no banco como "Modelo PISM II" e o assunto (raio, energia de ionização, eletronegatividade) não é do Módulo I. O lote base `pism1-quimica-geometria-molecular.md` está todo como "Modelo PISM II" na pasta do PISM I. Não estraga nada, mas confunde a contagem; o melhor seria levá-los para `modelos/pism2/quimica/`.
3. **Lotes base de Ácidos e Bases** têm 3 Modelo PISM I de "Força dos ácidos" e "Força e solubilidade das bases", assunto que o plano da apostila põe no Módulo III.
4. **Raio-x (`raio-x-provas.md`):** conta a QUI-0068 e a QUI-0033 entre as 77 do PISM I, mas no banco elas são "PISM II (prova do PISM I)", e o arquivo oficial as marca `Módulo: PISM II`. O raio-x não separa as questões fora do Módulo I atual.
5. **Classificações que vale ajustar no banco** (não impedem o uso):
   - QUI-0039 em Modelos atômicos › Bohr: é distribuição em camadas;
   - QUI-0013 em Química ambiental: o item A é PE de mistura e o C, íon bário;
   - QUI-0016 (2024 q17) em Estados físicos, mas as alternativas falam de ligações de hidrogênio;
   - QUI-0106 em "Famílias e blocos": os blocos estão fora do programa.

## 6. Decisões do dono (cada uma com recomendação)

1. **Questões de 2016 a 2023 sobre assuntos que saíram do Módulo I** (propriedades periódicas, geometria, forças intermoleculares, força dos ácidos, óxido anfótero): QUI-0068, 0033, 0071, 0031, 0025, 0070, 0042, 0023 e 0170.
   **Recomendação:** fora dos slides do PISM I. Vão para os blocos do PISM II (propriedades periódicas, geometria, forças) e do PISM III (força dos ácidos), onde a apostila ensina esses assuntos. Desde 2024 a prova não cobra nada disso.
2. **Discursivas com um item fora** (QUI-0107 b, QUI-0108 b, QUI-0090 b e c, QUI-0076 b e c, QUI-0041 B, QUI-0034 B, QUI-0056 C).
   **Recomendação:** usar só os itens válidos, com a nota "itens … fora do Módulo I atual". São 6 sobras e uma questão de bloco (QUI-0056); sem o corte, elas ficam de fora e as partes de Distribuição, Covalente, Ácidos e Sais usam Modelo.
3. **Fórmula de Lewis:** a apostila do PISM I só ensina a fórmula estrutural (Lewis é do Módulo II), mas a banca pediu Lewis em 2016, 2017, 2018, 2021 e 2022, e a resposta oficial de 2026 desenha o par não ligante do NH₃.
   **Recomendação:** uma tela "Atenção: fórmula eletrônica (de Lewis)" na parte de Ligação covalente, só para moléculas simples (H₂O, NH₃, CH₄, PH₃), sem octeto expandido nem dativa. Assim a QUI-0041 e o item A da QUI-0034 podem ser usados.
4. **Partes do cronograma sem teoria no PISM I:** Modelo de Bohr (2 partes), Eletronegatividade (1) e Número de oxidação (1), vindas da ordem do AE. Não têm oficial válida e quase não têm Modelo PISM I (6, 5 e 19 AE).
   **Recomendação:** tirar as 4 partes dos slides do PISM I. Bohr fica no PISM III; eletronegatividade e Nox, no PISM II, como na apostila. Se o dono mantiver, completar com Modelo PISM III ou II, anotado nas notas (permitido pela regra de 05/12/2026).
5. **Tratamento de água no capítulo 1 do cronograma** × Química ambiental na apostila e no banco.
   **Recomendação:** passar a parte para o capítulo 5, logo depois de Química ambiental, como na apostila. As oficiais dela (QUI-0011, QUI-0013) já estão no bloco de Estequiometria e ambiente, que serve nos dois casos.
6. **QUI-0007** (2026 q20; a conclusão de A também é verdadeira) e **QUI-0075** (2018 q10; enunciado ambíguo).
   **Recomendação:** usar as duas nos blocos, com o gabarito oficial e a nota da seção 4 na resolução do professor (como a FIS-0242 da Física).
7. **QUI-0010** (anulada) e **QUI-0028** (item B anulado).
   **Recomendação:** QUI-0010 fora. QUI-0028 só com o item A, como sobra da parte de Química ambiental.
8. **Questões do Módulo I nas provas do PISM II e III** (QUI-0229, 0221, 0224, 0180, 0153, 0154, 0117, 0196, 0125).
   **Recomendação:** usar (menos a QUI-0170, anfótero): 3 entram nos blocos e 6 vão para as sobras. A QUI-0125 fica de reserva.
9. **Notas sobre o que a apostila não nomeia:** "ligação de hidrogênio" (QUI-0016), ácido fraco que conduz pouco e fenolftaleína (QUI-0038), "água como base" (QUI-0051).
   **Recomendação:** nota de uma linha na resolução, sem tela de teoria nova.
10. **Modelo Livros nos slides:** os exercícios do livro (Ex) têm erradas e servem bem.
    **Recomendação:** nas partes, preferir Modelo PISM I (base, depois n1, n2 e AE); Modelo Livros e Modelo IF só se faltar, com nota. Nunca as Gêmea IF.
11. **Passar os blocos para o `cronograma.json`** (campo `questoes`, como na Física) e criar `planejamento/questoes-pism1-quimica.md` (ou uma seção da Química no `questoes-pism1.md`).
    **Recomendação:** fazer isso depois das decisões 1 a 5, quando a lista de partes ficar fechada.
