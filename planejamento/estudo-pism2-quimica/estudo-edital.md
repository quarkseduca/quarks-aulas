# Química do PISM II · estudo do edital e das partes (07/12/2026)

- **Data:** 07/12/2026. Estudo só de leitura: nenhuma parte criada, `cronograma.json` sem mudança, nada gravado no sistema nem no cérebro.
- **Fontes lidas:**
  - `quarks-cerebro/apostilas/programas/quimica-pism.txt`, págs. 66 a 68 (Módulo II: três tópicos estruturantes, 9 objetos do conhecimento, 17 descritores) e pág. 69 em diante (Módulo III, para marcar o que é dele);
  - `apostilas/ae/pism2/quimica/ordem.md` (26/10/2026) e as 21 unidades do AE;
  - `apostilas/pism2/quimica/plano.md` e a apostila: os `cap*.md` são a **versão vigente** (a teoria refeita em 09/11/2026 a partir do livro de base, já consolidada; os `novo-u-*.md` são os rascunhos dessa mesma teoria, com as mesmas unidades e diferenças de poucas palavras) e trazem também **5.2 Leis ponderais** (Proust e Dalton), **5.5 Gases** (decisão do dono de 09/11/2026) e **13.1 Química ambiental** (versão de 12/10/2026, que ficou como estava);
  - `quarks-aulas/planejamento/cronograma.json` (`pism2/quimica`: 4 capítulos, 26 partes, nenhum bloco);
  - os slides prontos de Química do PISM I e do IF (`aulas/quimica/pism1`, `aulas/quimica/if`) e os de gases da Física do PISM II.
- **Medida:** script em `/tmp/claude-0/s/833791140277/scratchpad/qui2/medir.py` (palavras sem as fórmulas, `::: exemplo`, `[IMAGEM` e `Teoria:`).

## Resumo em 10 linhas
1. A apostila vigente tem **110 blocos de teoria** em 24 subcapítulos, cerca de **54 mil palavras**, **109 exemplos** e **81 figuras**. Todos os 17 descritores do Módulo II têm teoria.
2. O cronograma atual (26 partes) foi feito antes da teoria de 09/11: **67 dos 110 blocos não têm parte**, **14 tópicos têm nome que não existe mais** (ex.: "Regra do octeto e fórmula de Lewis", "Radicais", "Alcanos e a regra dos nomes") e faltam **Leis ponderais** (Proust e Dalton) e **Gases** inteiros.
3. Proposta: **51 partes** em **5 capítulos** (Propriedades e ligações 12, Estequiometria e gases 9, Soluções 7, Termoquímica 8, Química orgânica e ambiente 15), cerca de **1 060 palavras e 2,1 exemplos por parte**, a mesma régua da Matemática do PISM II (1 070). Cada um dos 110 blocos entra em exatamente uma parte. Versão enxuta: 44 (seção 5).
4. **Gases** entram como subcapítulo próprio (4 partes) depois de Cálculo estequiométrico, como na apostila (5.5). Com eles, "Estequiometria e soluções" do AE fica com 16 partes; por isso a recomendação é **separar em dois capítulos**: Estequiometria e gases (9) e Soluções (7). Isso equilibra os blocos "Questões do PISM".
5. **Leis ponderais**: **1 parte nova** (`leis-ponderais.html`). Os slides do PISM I só têm Lavoisier e a conservação dos átomos de Dalton; a lei de Proust e a lei das proporções múltiplas de Dalton são do Módulo II e não estão em nenhum slide. Nada se repete.
6. **Ordem da orgânica**: recomendo a da apostila e do sistema (Introdução, **Nomenclatura**, Cadeias, Hidrocarbonetos, Funções, Química ambiental), não a do AE (Nomenclatura depois de Funções): o texto de Hidrocarbonetos diz "o nome segue a regra de **Nomenclatura orgânica**" e Nomenclatura usa a classificação do carbono da Introdução. Seguir o AE faria a parte de alcanos usar regras que o aluno ainda não viu.
7. **Excessos** (manter, com nota "além do programa"): oxidação e redução e agentes oxidante e redutor (Módulo III), Gases fora das CNTP (Clapeyron, pressão parcial, densidade, Graham), calorímetro com $Q = m\cdot c\cdot\Delta T$, fatores que alteram o ΔH (alotropia), geometrias de 5 e 6 regiões, coloides, carvão mineral. **Lacunas:** nenhuma.
8. **Repetição com o PISM I**: Propriedades periódicas repete 2 dos 3 blocos de `pism1/eletronegatividade.html` (acrescenta "Eletronegatividade e tipo de ligação"); Oxirredução · Parte 1 repete quase todo `pism1/numero-oxidacao.html`. Recomendo refazer as duas no PISM II reaproveitando as telas e as animações do PISM I (a turma é outra e o programa do Módulo II cobra esses itens), com a Parte 2 do Nox toda nova. Química ambiental do PISM I (ar, água, solo, ciclo) não se repete: a do PISM II é toda nova.
9. Tempo: cerca de 17 h de partes (51 × 20 min) mais os blocos.
10. Falhas encontradas (só listadas, seção 7): AE sem Gases e sem Leis ponderais, ordem da orgânica do AE contrária à apostila, 9 exemplos citados no AE que não existem na apostila, plano.md com duas versões da ordem da orgânica.

## 1. Programa do Módulo II × apostila × AE × cronograma atual

| Objeto (descritor resumido) | Apostila vigente | Unidade do AE | Cronograma atual |
|---|---|---|---|
| Tabela periódica: massa molar | 5.1 Mol e massa molar | mol-e-massa-molar | parte 9 |
| Tabela periódica: eletronegatividade | 2.5 Propriedades periódicas | propriedades-periodicas | parte 1 |
| Tabela periódica: número de oxidação | 3.7 Oxirredução e número de oxidação | oxirreducao-e-nox | parte 8 |
| Orgânicos: hidrocarbonetos; funções oxigenadas, nitrogenadas e halogenadas | 11.7, 11.1, 11.2, 11.3 | introducao, cadeias, hidrocarbonetos, funcoes | partes 21 a 24 |
| Nomenclatura IUPAC até 8 carbonos | 11.8 Nomenclatura orgânica (e nomes em 11.2 e 11.3) | nomenclatura-organica | parte 25 |
| Interações intermoleculares; solvatação; micelas | 3.6 Forças intermoleculares | forcas-intermoleculares | partes 6 e 7 |
| Octeto, Lewis, iônica e covalente, geometria, polaridade | 3.1, 3.2, 3.4, 3.5 | ligacoes-e-lewis, geometria-molecular, polaridade | partes 2 a 5 |
| Soluções: coeficiente de solubilidade; modelos de solubilidade | 6.4 Solubilidade; 3.5 (Solubilidade) | solubilidade, polaridade | partes 14 e 5 |
| Concentração g/L, mol/L, %, ppm; diluição | 6.1 Concentração; 6.2 Diluição | concentracao, diluicao-e-mistura | partes 11 a 13 |
| Endo/exo; gráficos; Hess; poder calorífico; ΔH de formação e de ligação | 7.1 a 7.4 | entalpia, lei-de-hess, energia-de-ligacao, combustiveis | partes 15 a 19 |
| Quantidade de matéria | 5.1 | mol-e-massa-molar | parte 9 |
| Estequiometria: leis ponderais; massa, mol e volume nas CNTP | 5.2 Leis ponderais; 5.3 Cálculo estequiométrico | **sem unidade de Leis ponderais**; calculo-estequiometrico | **sem Leis ponderais**; parte 10 |
| (decisão do dono, 09/11/2026: a prova cobra PV = nRT) | **5.5 Gases** | **sem unidade** | **sem parte** |
| Poluição por orgânicos; concentração e poluição; fontes de energia | 13.1 Química ambiental | quimica-ambiental | partes 26 e 27 |

## 2. Medida da apostila vigente (por subcapítulo)

| Subcapítulo | Palavras | Exemplos | Figuras | Blocos | Partes propostas |
|---|---|---|---|---|---|
| 2.5 Propriedades periódicas | 1 434 | 4 | 2 | 3 | 1 |
| 3.1 + 3.2 Octeto e Lewis | 2 963 | 8 | 8 | 5 | 3 |
| 3.4 Geometria molecular | 1 957 | 5 | 2 | 3 | 2 |
| 3.5 Polaridade | 2 051 | 5 | 4 | 3 | 2 |
| 3.6 Forças intermoleculares | 2 012 | 4 | 7 | 5 | 2 |
| 3.7 Oxirredução e Nox | 2 330 | 4 | 2 | 6 | 2 |
| 5.1 Mol e massa molar | 2 130 | 5 | 3 | 4 | 2 |
| 5.2 Leis ponderais | 1 229 | 3 | 2 | 2 | 1 |
| 5.3 Cálculo estequiométrico | 2 065 | 5 | 2 | 3 | 2 |
| 5.5 Gases | 4 484 | 6 | 4 | 7 | 4 |
| 6.1 Concentração | 3 505 | 7 | 3 | 8 | 3 |
| 6.2 Diluição | 1 508 | 5 | 2 | 3 | 2 |
| 6.4 Solubilidade | 2 762 | 4 | 4 | 5 | 2 |
| 7.1 Entalpia | 3 740 | 6 | 5 | 9 | 3 |
| 7.2 Lei de Hess | 1 593 | 3 | 1 | 3 | 2 |
| 7.3 Energia de ligação | 1 528 | 3 | 3 | 3 | 1 |
| 7.4 Combustíveis | 1 812 | 4 | 2 | 4 | 2 |
| 11.7 Introdução | 1 814 | 4 | 4 | 4 | 2 |
| 11.8 Nomenclatura orgânica | 1 889 | 5 | 4 | 4 | 2 |
| 11.1 Cadeias carbônicas | 1 659 | 4 | 5 | 4 | 2 |
| 11.2 Hidrocarbonetos | 2 881 | 5 | 5 | 8 | 3 |
| 11.3 Funções orgânicas | 4 555 | 6 | 6 | 10 | 4 |
| 13.1 Química ambiental | 1 925 | 4 | 1 | 4 | 2 |
| **Total** | **~54 000** | **109** | **81** | **110** | **51** |

## 3. Partes propostas (ordem do AE, com Gases, Leis ponderais e a orgânica na ordem da apostila)

Palavras, exemplos e figuras somados dos blocos de cada parte (sem o "O essencial"). Arquivo: `<sub>.html` quando o subcapítulo tem uma parte só; `<sub>-N.html` nos outros. Subcapítulo de uma parte só leva o nome do capítulo na capa e o do subcapítulo no h1.

**1. Propriedades e ligações** (12 partes)

| # | Arquivo | Capa | Tópicos (blocos da apostila) | Palavras | Ex. | Fig. |
|---|---|---|---|---|---|---|
| 1 | `propriedades-periodicas.html` | Propriedades periódicas | Eletronegatividade; Variação na tabela periódica; Eletronegatividade e tipo de ligação | 1450 | 4 | 2 |
| 2 | `ligacoes-e-lewis-1.html` | Regra do octeto e fórmula de Lewis · Parte 1 de 3 | Regra do octeto; Fórmula de Lewis dos compostos iônicos | 1078 | 3 | 3 |
| 3 | `ligacoes-e-lewis-2.html` | Regra do octeto e fórmula de Lewis · Parte 2 de 3 | Fórmula de Lewis das moléculas; Ligação dativa | 1238 | 3 | 4 |
| 4 | `ligacoes-e-lewis-3.html` | Regra do octeto e fórmula de Lewis · Parte 3 de 3 | Quando o octeto não fecha | 676 | 2 | 1 |
| 5 | `geometria-molecular-1.html` | Geometria molecular · Parte 1 de 2 | Teoria da repulsão dos pares eletrônicos; As geometrias mais comuns | 1302 | 3 | 1 |
| 6 | `geometria-molecular-2.html` | Geometria molecular · Parte 2 de 2 | Íons e octeto expandido | 657 | 2 | 1 |
| 7 | `polaridade-1.html` | Polaridade · Parte 1 de 2 | Polaridade das ligações; Polaridade das moléculas | 1337 | 3 | 3 |
| 8 | `polaridade-2.html` | Polaridade · Parte 2 de 2 | Solubilidade | 718 | 2 | 1 |
| 9 | `forcas-intermoleculares-1.html` | Forças intermoleculares · Parte 1 de 2 | Dipolo permanente; Ligação de hidrogênio; Dipolo induzido | 1059 | 2 | 5 |
| 10 | `forcas-intermoleculares-2.html` | Forças intermoleculares · Parte 2 de 2 | Ponto de ebulição e fusão; Solvatação e micelas | 953 | 2 | 2 |
| 11 | `oxirreducao-e-nox-1.html` | Oxirredução e número de oxidação · Parte 1 de 2 | Perda e ganho de elétrons; Número de oxidação; Cálculo do Nox; Nox em íons compostos | 1383 | 2 | 1 |
| 12 | `oxirreducao-e-nox-2.html` | Oxirredução e número de oxidação · Parte 2 de 2 | Oxidação e redução; Agente oxidante e agente redutor | 963 | 2 | 1 |

**2. Estequiometria e gases** (9 partes)

| # | Arquivo | Capa | Tópicos (blocos da apostila) | Palavras | Ex. | Fig. |
|---|---|---|---|---|---|---|
| 1 | `mol-e-massa-molar-1.html` | Mol e massa molar · Parte 1 de 2 | Massa molecular; Mol e constante de Avogadro | 1056 | 3 | 1 |
| 2 | `mol-e-massa-molar-2.html` | Mol e massa molar · Parte 2 de 2 | Massa molar e quantidade de matéria; Volume molar | 1093 | 2 | 2 |
| 3 | `leis-ponderais.html` | Leis ponderais | Lei de Proust; Lei de Dalton | 1239 | 3 | 2 |
| 4 | `calculo-estequiometrico-1.html` | Cálculo estequiométrico · Parte 1 de 2 | Relações em mol e em massa; Relações massa-massa | 1419 | 4 | 2 |
| 5 | `calculo-estequiometrico-2.html` | Cálculo estequiométrico · Parte 2 de 2 | Relações com partículas e volume de gases | 725 | 1 | 0 |
| 6 | `gases-1.html` | Gases · Parte 1 de 4 | Estado de um gás; Transformações gasosas | 1253 | 1 | 2 |
| 7 | `gases-2.html` | Gases · Parte 2 de 4 | Equação geral dos gases; Equação de Clapeyron | 1076 | 2 | 0 |
| 8 | `gases-3.html` | Gases · Parte 3 de 4 | Misturas gasosas e pressão parcial | 921 | 1 | 1 |
| 9 | `gases-4.html` | Gases · Parte 4 de 4 | Densidade dos gases; Difusão e efusão | 1289 | 2 | 1 |

**3. Soluções** (7 partes)

| # | Arquivo | Capa | Tópicos (blocos da apostila) | Palavras | Ex. | Fig. |
|---|---|---|---|---|---|---|
| 1 | `concentracao-1.html` | Concentração das soluções · Parte 1 de 3 | Soluções e dispersões; Concentração comum; Concentração e densidade | 1302 | 2 | 2 |
| 2 | `concentracao-2.html` | Concentração das soluções · Parte 2 de 3 | Concentração em mol/L; Concentração dos íons | 830 | 2 | 0 |
| 3 | `concentracao-3.html` | Concentração das soluções · Parte 3 de 3 | Título e porcentagem; Partes por milhão; Relações entre as concentrações | 1388 | 3 | 1 |
| 4 | `diluicao-e-mistura-1.html` | Diluição de soluções · Parte 1 de 2 | Diluição | 597 | 2 | 1 |
| 5 | `diluicao-e-mistura-2.html` | Diluição de soluções · Parte 2 de 2 | Diluição no laboratório e fator de diluição; Concentração por evaporação | 911 | 3 | 1 |
| 6 | `solubilidade-1.html` | Solubilidade · Parte 1 de 2 | Por que uns dissolvem e outros não; Coeficiente de solubilidade; Insaturada, saturada e supersaturada | 1355 | 2 | 1 |
| 7 | `solubilidade-2.html` | Solubilidade · Parte 2 de 2 | Curvas de solubilidade; Solubilidade dos gases | 1419 | 2 | 3 |

**4. Termoquímica** (8 partes)

| # | Arquivo | Capa | Tópicos (blocos da apostila) | Palavras | Ex. | Fig. |
|---|---|---|---|---|---|---|
| 1 | `entalpia-1.html` | Entalpia · Parte 1 de 3 | Reações exotérmicas e endotérmicas; Calor, temperatura e o calorímetro; Variação de entalpia | 1418 | 1 | 2 |
| 2 | `entalpia-2.html` | Entalpia · Parte 2 de 3 | Gráficos de entalpia; Equação termoquímica; Fatores que alteram o ΔH | 1052 | 2 | 2 |
| 3 | `entalpia-3.html` | Entalpia · Parte 3 de 3 | Entalpia de formação; ΔH pelas entalpias de formação; Entalpia de combustão | 1397 | 3 | 1 |
| 4 | `lei-de-hess-1.html` | Lei de Hess · Parte 1 de 2 | O ΔH não depende do caminho; Operações com equações termoquímicas | 816 | 0 | 1 |
| 5 | `lei-de-hess-2.html` | Lei de Hess · Parte 2 de 2 | Soma de equações termoquímicas | 871 | 3 | 0 |
| 6 | `energia-de-ligacao.html` | Energia de ligação | Energia de ligação; Cálculo do ΔH por energia de ligação; Três caminhos para o ΔH | 1579 | 3 | 3 |
| 7 | `combustiveis-1.html` | Combustíveis · Parte 1 de 2 | Poder calorífico; Etanol ou gasolina? | 921 | 3 | 1 |
| 8 | `combustiveis-2.html` | Combustíveis · Parte 2 de 2 | Combustíveis fósseis e renováveis; Hidrogênio e queima incompleta | 927 | 1 | 1 |

**5. Química orgânica e ambiente** (15 partes)

| # | Arquivo | Capa | Tópicos (blocos da apostila) | Palavras | Ex. | Fig. |
|---|---|---|---|---|---|---|
| 1 | `introducao-a-organica-1.html` | Introdução à química orgânica · Parte 1 de 2 | O que é a Química orgânica; Postulados de Kekulé | 930 | 0 | 2 |
| 2 | `introducao-a-organica-2.html` | Introdução à química orgânica · Parte 2 de 2 | Ligações simples, duplas e triplas; Classificação do carbono | 894 | 4 | 2 |
| 3 | `nomenclatura-organica-1.html` | Nomenclatura orgânica · Parte 1 de 2 | Regras IUPAC: prefixo, infixo e sufixo; Grupos substituintes, os antigos radicais | 1001 | 2 | 2 |
| 4 | `nomenclatura-organica-2.html` | Nomenclatura orgânica · Parte 2 de 2 | Regras IUPAC para cadeias ramificadas; Insaturações e funções na numeração | 888 | 3 | 2 |
| 5 | `cadeias-carbonicas-1.html` | Cadeias carbônicas · Parte 1 de 2 | Fórmulas estruturais; Fórmula de linhas | 739 | 2 | 2 |
| 6 | `cadeias-carbonicas-2.html` | Cadeias carbônicas · Parte 2 de 2 | Classificação das cadeias; Cadeias fechadas e aromáticas | 945 | 2 | 3 |
| 7 | `hidrocarbonetos-1.html` | Hidrocarbonetos · Parte 1 de 3 | Alcanos; Alcenos; Alcinos e alcadienos | 890 | 2 | 1 |
| 8 | `hidrocarbonetos-2.html` | Hidrocarbonetos · Parte 2 de 3 | Ciclanos e ciclenos; Hidrocarbonetos aromáticos; Propriedades gerais dos hidrocarbonetos | 1076 | 3 | 2 |
| 9 | `hidrocarbonetos-3.html` | Hidrocarbonetos · Parte 3 de 3 | Petróleo e gás natural; Carvão mineral e derivados | 954 | 0 | 2 |
| 10 | `funcoes-organicas-1.html` | Funções orgânicas · Parte 1 de 4 | Grupo funcional; Álcoois | 1144 | 1 | 2 |
| 11 | `funcoes-organicas-2.html` | Funções orgânicas · Parte 2 de 4 | Fenóis; Éteres; Aldeídos e cetonas | 1322 | 2 | 2 |
| 12 | `funcoes-organicas-3.html` | Funções orgânicas · Parte 3 de 4 | Ácidos carboxílicos; Ésteres | 807 | 2 | 1 |
| 13 | `funcoes-organicas-4.html` | Funções orgânicas · Parte 4 de 4 | Aminas e amidas; Nitrocompostos; Haletos orgânicos | 1282 | 1 | 1 |
| 14 | `quimica-ambiental-1.html` | Química ambiental · Parte 1 de 2 | Compostos orgânicos na água e no solo; Compostos orgânicos no ar | 731 | 0 | 0 |
| 15 | `quimica-ambiental-2.html` | Química ambiental · Parte 2 de 2 | Concentração e poluição; Fontes de energia | 1230 | 4 | 1 |

Observações:
- **Diluição**: a capa fica "Diluição de soluções" (não "Diluição e mistura"), porque mistura de soluções e titulação estão fora do programa e não estão na apostila; o `sub` continua `diluicao-e-mistura`, o nome da unidade do AE.
- Partes leves (cerca de 650 a 730 palavras): Lewis · Parte 3, Geometria · Parte 2, Polaridade · Parte 2, Cálculo · Parte 2. Ficam assim porque o bloco é inteiro e o seguinte é de outro subcapítulo; recebem mais questões (as sobras do PISM).
- Partes pesadas (1 380 a 1 450): Propriedades periódicas, Oxirredução · Parte 1 (repetem o PISM I, então andam mais rápido) e Cálculo · Parte 1.

## 4. Decisões recomendadas
1. **51 partes, 5 capítulos** (enxuta 44, seção 5).
2. **Gases** depois de Cálculo estequiométrico, 4 partes, no capítulo "Estequiometria e gases"; Soluções vira capítulo próprio. Se o dono preferir os 4 volumes do AE, "Estequiometria e soluções" fica com 16 partes e precisa de 3 ou 4 blocos.
3. **Leis ponderais** depois de Mol e massa molar (ordem da apostila, 5.2), 1 parte, sem repetir Lavoisier (que está no PISM I e é só lembrado numa tela).
4. **Orgânica** na ordem da apostila: Introdução, Nomenclatura, Cadeias, Hidrocarbonetos, Funções, Química ambiental.
5. **Excessos mantidos com nota "além do programa"** (seção 6), como na Física e na Matemática do PISM II.
6. **Propriedades periódicas e Nox · Parte 1** refeitas aproveitando as telas e animações do PISM I.

## 5. Versão enxuta (44 partes)
Juntar em uma parte: Lewis 2 e 3; Geometria 1 e 2; Polaridade 1 e 2; Cálculo 1 e 2; Diluição 1 e 2; Lei de Hess 1 e 2; Cadeias 1 e 2. Custo: sete partes de 1 650 a 2 100 palavras, acima de 25 minutos.

## 6. Além do programa (nota nas notas do professor)
| Onde | O quê | Por quê |
|---|---|---|
| Oxirredução · Parte 2 | Oxidação e redução; agente oxidante e agente redutor | O Módulo II só pede o número de oxidação; oxirredução com agentes é descritor do Módulo III (pág. 69 em diante) |
| Gases · Partes 1 a 4 | Transformações, equação geral, Clapeyron, pressão parcial, densidade, difusão e efusão (Graham) | O programa fala só de "volume nas CNTP"; o dono pôs Gases no PISM II em 09/11/2026 porque a prova cobra PV = nRT. Graham e densidade dos gases vão além da prova |
| Entalpia · Parte 1 | Calorímetro e $Q = m\cdot c\cdot\Delta T$ | Calorimetria é da Física; serve de ponte |
| Entalpia · Parte 2 | Fatores que alteram o ΔH (estado físico, forma alotrópica) | Não está no descritor, mas cai em gráfico |
| Geometria · Parte 2 | Bipirâmide trigonal e octaedro (PCl₅, SF₆) | O programa liga a geometria ao octeto |
| Concentração · Parte 1 | Soluções, coloides e suspensões | Classificação das dispersões não está no Módulo II |
| Hidrocarbonetos · Parte 3 | Carvão mineral e derivados | Ponte com Fontes de energia |

Lacunas (programa sem teoria): nenhuma.

## 7. Reaproveitamento dos slides já feitos
| Parte nova | O que aproveitar | De onde |
|---|---|---|
| Propriedades periódicas | Telas de eletronegatividade e variação na tabela; animações `qd-barras`, `qd-cabo`, `qd-serra` | `pism1/eletronegatividade.html`, `pism1/animacoes-qui-d.js` |
| Lewis 1 e 2 | Transferência de elétrons e par compartilhado (`qe-transfere`, `qe-par`); fórmulas iônicas | `pism1/ligacao-ionica-*`, `ligacao-covalente-*`, `animacoes-qui-e.js`; IF `animacoes-ligacoes.js` |
| Geometria molecular | Giro 3D das moléculas (molde do `rede-3d` e do `qe-reticulo`) | IF `animacoes-materia.js`, `pism1/animacoes-qui-e.js` |
| Polaridade 2 e Solubilidade | Animação `solubilidade` (semelhante dissolve semelhante) | IF `animacoes-propriedades.js` |
| Forças intermoleculares 2 | Água fervendo com as moléculas inteiras (`qe-ferve`) | `pism1/animacoes-qui-e.js` |
| Oxirredução 1 e 2 | Telas de Nox; `qf-ruptura`, `qf-soma`; o prego no sulfato de cobre (`q1g-prego`) para oxidação e redução | `pism1/numero-oxidacao.html`, `animacoes-qui-f.js`, `animacoes-qui-g.js` |
| Leis ponderais | Frasco fechado na balança (`qh-sobra`) e arranjo dos átomos (`qh-dalton`) para Proust | `pism1/animacoes-qui-h.js`, `leis-ponderais-*` |
| Gases 1 a 4 | Seringa, transformações e Clapeyron (`gt-gas-*`); ar como mistura (`qh-ar`) para pressão parcial; moléculas de gás andando (`qa-moleculas`) | Física PISM II `animacoes-gases.js` e `gases-1/2/3.html`; `pism1/animacoes-qui-h.js`, `animacoes-qui-a.js` |
| Concentração e Solubilidade | Íons na água (`qf-ions`, `ions`) para a concentração dos íons | `pism1/animacoes-qui-f.js`, IF `animacoes-acidos-bases.js` |
| Entalpia 1 | Calorímetro (molde) | Física PISM II `animacoes-calorimetria.js` |
| Hidrocarbonetos 3 | Destilação fracionada do petróleo (molde do `qb-destila`) | `pism1/animacoes-qui-b.js` |
| Química ambiental | Chuva ácida e efeito estufa (`q1g-chuva`, `estufa`) como molde para smog e ozônio | `pism1/animacoes-qui-g.js`, IF `animacoes-oxidos.js` |

Nenhuma parte de Química tem ainda: gráfico de entalpia se desenhando, ciclo de Hess, curva de solubilidade, fórmula de linhas se montando, molécula orgânica girando. São as animações novas que mais rendem.

## 8. Falhas encontradas (só listadas; nada corrigido)
- **AE `ordem.md` (26/10/2026)** sem a unidade **Gases** (decisão do dono de 09/11/2026) e sem **Leis ponderais** do Módulo II (Proust e Dalton): o arquivo diz que "Leis ponderais já estão no AE do 1º ano", mas lá só está Lavoisier.
- **Ordem da orgânica**: o AE põe Nomenclatura depois de Funções; a apostila (e o `plano.md`, decisão de 09/11) põe logo depois da Introdução. O próprio `plano.md` ainda traz, na seção antiga, a ordem 11.1, 11.2, 11.3, 11.7, 11.8 e a "proposta para a revisão da lista".
- **AE citando exemplos que não existem na apostila vigente** (9): funcoes-organicas ("Nome de um éster", "Encontrando as funções"), geometria-molecular ("Mesma fórmula, formas diferentes"), hidrocarbonetos ("Dando nome a um alceno"), mol-e-massa-molar ("Ácido sulfúrico e cal hidratada", "Um copo de água"), nomenclatura-organica ("Uma cadeia disfarçada"), oxirreducao-e-nox ("O enxofre e o nitrogênio", "Dois átomos do mesmo elemento").
- **`plano.md`, seção "O que já foi ensinado"**, descreve a versão de 12/10 (ex.: 3.7 "agente oxidante e redutor não entraram"; hoje há o bloco "Agente oxidante e agente redutor").
- **Cronograma atual**: 14 tópicos com nomes que não existem na apostila e 67 blocos sem parte (seção do resumo).
- **Pastas duplicadas**: `novo-u-*.md` e `cap*.md` com a mesma teoria (diferenças de até 1% nas palavras); não está escrito qual vale. Pela data e pelo `plano.md`, os `cap*.md`.
